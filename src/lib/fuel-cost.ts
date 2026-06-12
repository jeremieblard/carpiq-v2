/**
 * Calcul du coût annuel d'énergie (carburant ou électricité) d'un véhicule.
 *
 * Portage de `fuelCost(pt, trips, km)` depuis `carpiq-layer1-v64_0_4.html`,
 * avec une amélioration V2 sur la branche PHEV : la part électrique/essence
 * est estimée par un **Utility Factor** (UF) dépendant de la recharge ET de
 * l'autonomie réelle du modèle (cf. données réelles ICCT/Fraunhofer), au lieu
 * d'une part fixe + multiplicateur forfaitaire.
 *
 * Refactor V2 : toutes les fonctions sont pures, les dépendances V1
 * (st.charging, st.urban, st.dept, activeCountry) sont passées en
 * paramètres explicites.
 */
import type { Powertrain, TripsCategory, Charging, Country, Urban, DeptCode } from './types';
import { CONS, WLTP } from './constants/consumption';
import { COUNTRY_ENERGY, DIESEL_PRICE } from './constants/country-data';
import { DD, DD_DEF, COUNTRY_WP } from './constants/dept-data';
// ─────────────────────────────────────────────────────────────────────────────
// Constantes globales
// ─────────────────────────────────────────────────────────────────────────────
const FP_BASE = 1.72;
// ─────────────────────────────────────────────────────────────────────────────
// Helpers — prix énergie par pays
// ─────────────────────────────────────────────────────────────────────────────
/** Retourne les données énergie pour un pays (fallback FR si pays inconnu). */
function getEnergyData(country: Country) {
  return COUNTRY_ENERGY[country] ?? COUNTRY_ENERGY.fr;
}
/** Prix essence (€/L) pour le pays donné. */
export function getFP(country: Country): number {
  return getEnergyData(country).fp;
}
/** Prix diesel (€/L) pour le pays donné. */
export function getDP(country: Country): number {
  return DIESEL_PRICE[country] ?? DIESEL_PRICE.fr;
}
/** Prix électricité à domicile (€/kWh) pour le pays donné. */
export function getEP(country: Country): number {
  return getEnergyData(country).ep;
}
/** Prix électricité en borne publique (€/kWh) pour le pays donné. */
export function getEPU(country: Country): number {
  return getEnergyData(country).epu;
}
/** Prix essence "fallback" constant 1.72 €/L (conservé inerte). */
function fp(): number {
  return FP_BASE;
}
void fp;
// ─────────────────────────────────────────────────────────────────────────────
// Helpers — modificateurs de consommation
// ─────────────────────────────────────────────────────────────────────────────
/** Indique si le conducteur peut charger à domicile (BEV/PHEV). */
function home(charging: Charging): boolean {
  return charging === 'socket' || charging === 'maybe';
}
void home;
/**
 * Utility Factor PHEV : part des km roulés en électrique (0..1).
 *
 * Modèle à deux facteurs, calibré sur les données réelles ICCT/Fraunhofer
 * (part élec réelle ~45-49 % en privé selon le pays, vs ~70-85 % WLTP) :
 *
 *   UF = dispo_recharge(charging) × couverture_trajets(trips, autonomie)
 *
 *   - dispo_recharge : à quelle fréquence la batterie démarre pleine.
 *       socket 0.70 (charge la plupart des jours), maybe 0.40, no 0.05.
 *   - couverture_trajets : fraction des km couverte par l'autonomie élec, en
 *       séparant trajets quotidiens (couverts par l'autonomie) et longue
 *       distance (couverture = autonomie / distance du trajet).
 *
 * L'autonomie réelle du modèle (`wltp_range_km`) est l'entrée clé : un PHEV
 * 80 km bat un PHEV 30 km sur les longs trajets. Fallback générique ~45 km.
 *
 * Coefficients ajustables (tuning produit).
 */
function phevUtilityFactor(
  charging: Charging,
  trips: TripsCategory,
  evRangeKm?: number,
): number {
  const range = evRangeKm && evRangeKm > 0 ? evRangeKm : 45;
  const chargeAvail = charging === 'socket' ? 0.7 : charging === 'maybe' ? 0.4 : 0.05;
  const P: Record<TripsCategory, { longShare: number; daily: number; longTrip: number }> = {
    short: { longShare: 0.05, daily: 20, longTrip: 120 },
    mixed: { longShare: 0.2, daily: 35, longTrip: 250 },
    long: { longShare: 0.45, daily: 55, longTrip: 350 },
    vlong: { longShare: 0.65, daily: 70, longTrip: 500 },
  };
  const p = P[trips] ?? P.mixed;
  const dailyCov = Math.min(1, range / p.daily);
  const longCov = Math.min(1, range / p.longTrip);
  const tripCov = (1 - p.longShare) * dailyCov + p.longShare * longCov;
  return Math.max(0, Math.min(1, chargeAvail * tripCov));
}
/**
 * Pénalité de consommation BEV en hiver, basée sur le département.
 * Formule V1 : 1 + (wp / 100) × 4 / 12.
 */
function bevWinterPen(dept: DeptCode, country: Country): number {
  const wp = dept && DD[dept] ? DD[dept].wp : (COUNTRY_WP[country] ?? DD_DEF.wp);
  return 1 + (wp / 100) * 4 / 12;
}
/**
 * Modificateur urbain selon zone de résidence et powertrain.
 *   city : ICE ×1.14, HEV ×0.92, PHEV ×0.85, BEV ×1.02, DIE ×1
 *   rural ou null → ×1
 */
function urbanMod(pt: Powertrain, urban: Urban): number {
  if (urban !== 'city') return 1;
  if (pt === 'ice') return 1.14;
  if (pt === 'hev') return 0.92;
  if (pt === 'phev') return 0.85;
  if (pt === 'bev') return 1.02;
  return 1;
}
/**
 * Multiplicateur WLTP en fonction du type de trajet et du powertrain.
 * (Conservé pour ICE/HEV/DIE/BEV. La branche PHEV ne l'utilise plus :
 *  l'Utility Factor capte déjà l'effet du type de trajet sur la part élec.)
 */
function wltpMult(pt: Powertrain, trip: TripsCategory): number {
  const m: Record<Powertrain, Record<TripsCategory, number>> = {
    ice: { short: 1.2, mixed: 1.05, long: 0.95, vlong: 0.88 },
    hev: { short: 0.75, mixed: 0.92, long: 1.08, vlong: 1.2 },
    phev: { short: 0.3, mixed: 0.8, long: 1.8, vlong: 2.5 },
    bev: { short: 1.15, mixed: 1, long: 0.95, vlong: 1.3 },
    die: { short: 1.3, mixed: 1.1, long: 0.95, vlong: 0.88 },
  };
  return (m[pt] ?? m.ice)[trip] ?? 1;
}
// ─────────────────────────────────────────────────────────────────────────────
// fuelCost — fonction principale
// ─────────────────────────────────────────────────────────────────────────────
/**
 * Coût annuel d'énergie (carburant ou électricité), en €.
 *
 * @param pt        Powertrain du véhicule.
 * @param trips     Catégorie de trajet (short/mixed/long/vlong).
 * @param km        Kilométrage annuel.
 * @param charging  Type de chargement disponible (socket/maybe/no).
 * @param urban     Type d'urbanité du conducteur (city/rural/null).
 * @param dept      Code département (pour winter penalty BEV).
 * @param country   Pays (pour prix énergie).
 * @param evRangeKm Autonomie électrique WLTP du modèle (PHEV) — pour l'UF.
 */
export function fuelCost(
  pt: Powertrain,
  trips: TripsCategory,
  km: number,
  charging: Charging,
  urban: Urban,
  dept: DeptCode,
  country: Country,
  evRangeKm?: number,
): number {
  const c = CONS[trips] ?? CONS.mixed;
  const fEss = getFP(country); // vrai prix essence pays
  const um = urbanMod(pt, urban);
  const wm = wltpMult(pt, trips);
  if (pt === 'ice') {
    return (km / 100) * c.ice * WLTP.ice * wm * fEss * um;
  }
  if (pt === 'die') {
    const fp_die = getDP(country);
    return (km / 100) * (c.die ?? c.ice) * WLTP.die * wm * fp_die * um;
  }
  if (pt === 'hev') {
    return (km / 100) * c.hev * WLTP.hev * wm * fEss * um;
  }
  if (pt === 'phev') {
    // Part élec/essence via Utility Factor (recharge × couverture des trajets,
    // pondérée par l'autonomie réelle). Pas de `wm` ici : l'UF capte déjà
    // l'effet du type de trajet sur la part élec (sinon double comptage).
    const uf = phevUtilityFactor(charging, trips, evRangeKm);
    const elecCost = ((km * uf) / 100) * c.pon * WLTP.phev * getEP(country);
    const fuelPart = ((km * (1 - uf)) / 100) * c.poff * WLTP.phev * fEss;
    return (elecCost + fuelPart) * um;
  }
  if (pt === 'bev') {
    const ep_home = getEP(country);
    const ep_pub = getEPU(country);
    let r: number;
    if (charging === 'socket') {
      r = 0.85 * ep_home + 0.15 * ep_pub;
    } else if (charging === 'maybe') {
      r = 0.5 * ep_home + 0.5 * ep_pub;
    } else if (urban === 'city') {
      r = 0.5 * ep_pub + 0.5 * ep_home;
    } else {
      r = 0.7 * ep_pub + 0.3 * ep_home;
    }
    return (km / 100) * c.bev * WLTP.bev * bevWinterPen(dept, country) * r * um;
  }
  return 0;
}
