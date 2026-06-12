/**
 * Helpers et scoring pour la recommandation.
 *
 * Source v64.0.4 :
 *   - home (ligne 7489) : helper home charging
 *   - getKm (ligne 11246) : conversion KmCategory → km/an réel
 *   - calcMonthlyTotal (ligne 11234) : TCO + insurance + tax → mensualité
 *   - tcoMonthly_v51 (ligne 20879) : wrapper try/catch
 *   - scorePt (ligne 21683) : scoring d'un powertrain
 *   - carPrefScore (ligne 21478) : scoring d'un véhicule selon pref
 *
 * Refactor V2 : toutes les globales V1 (`st.*`, `activeCountry`) sont passées
 * en params explicites via un `stRef`.
 */

import type {
  Vehicle,
  Powertrain,
  Country,
  KmCategory,
  TripsCategory,
  Charging,
  Urban,
  AgeRange,
  DeptCode,
  Pref,
  VehicleRelationship,
  BodySelection,
} from './types';
import { KMM } from './constants/km';
import { calcTco } from './tco-engine';
import { purchAtAge } from './pricing';
import { incForCar } from './incentives';
import { calcInsurance } from './insurance';
import { calcAnnualTax } from './tax';
import { segRank } from './body-segments';
import type { AxisTheme } from './novice-axis'; // source unique du type (incr 3)

// ─────────────────────────────────────────────────────────────────────────────
// Référence d'état utilisateur (sous-ensemble de UserState)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Référence d'état utilisateur pour les fonctions de scoring.
 * Plus complet que TcoInputs car le scoring lit aussi pref, body, age conducteur.
 */
export interface ScoringStateRef {
  budget: number;
  km: KmCategory | null;
  trips: TripsCategory | null;
  charging: Charging | null;
  body: readonly BodySelection[];
  bodyMod?: readonly string[] | null;
  pref: Pref | null;
  /** Rapport au véhicule (transport|plaisir, lot parcours subjectif §2.4/§4).
   *  Lu par l'alignement subjectif. `null`/absent → no-op. */
  vehicle_relationship?: VehicleRelationship | null;
  /** Contrainte « Écologie » active (lot Classe 2 §5.2, Option C) : applique une
   *  prime électrification ADDITIVE par-dessus `pref`, sans l'écraser. Absent ou
   *  false → aucun effet (sans régression). */
  eco_bias?: boolean;
  /** Preference pays constructeur (Classe 4 contexte). Vide/absent = neutre.
   *  Non vide = marques hors selection EXCLUES du pool (cf. originExcluded). */
  origin_prefs?: readonly string[] | null;
  urban: Urban;
  age: AgeRange;
  dept: DeptCode;
  /**
   * Préférences de marque (favoris / exclusions). Lu par `carPrefScore`
   * (port V1 : `st.brand_prefs.favorites` → +80). **Non peuplé avant Phase 4**
   * (parcours subjectif) : actuellement toujours `undefined`, donc la branche
   * dégrade en no-op. Présent ici pour que le port V1 type-check sans attendre
   * le câblage upstream `parcours.ts:toScoringStateRef`.
   */
  brand_prefs?: { favorites?: readonly string[]; excluded?: readonly string[] } | null;
  /**
   * Préférence de style (sporty/elegant/modern/rugged/minimal/practical). Lu
   * par `carPrefScore` (port V1). **Non peuplé avant Phase 4** (parcours
   * subjectif) → branche dégrade en no-op tant que `undefined`.
   */
  style_preference?: string | null;
  /**
   * Incrément 3 (option B) : thèmes subjectifs de l'archétype (novice). Si non
   * vide, `rankWithRelaxation` réordonne pour que le top soit l'optimum TCO
   * PARMI les alignés (liste complète conservée). Absent → tri TCO pur = parité V1.
   */
  subjectiveThemes?: readonly AxisTheme[];
}

// ─────────────────────────────────────────────────────────────────────────────
// Helpers V1
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Indique si l'utilisateur a la possibilité de recharger à domicile.
 *
 * Source : v64.0.4 ligne 7489 (helper inline).
 *
 * V1 utilise `st.charging === 'socket'` comme proxy.
 */
export function home(charging: Charging | null | undefined): boolean {
  return charging === 'socket';
}

/**
 * Convertit la catégorie km utilisateur en km annuels réels.
 *
 * Source : v64.0.4 ligne 11246.
 *
 *   u10 → ~8 000 km, m20 → ~15 000 km, m35 → ~27 000 km, o35 → ~42 000 km
 *   null/inconnu → 15 000 km (default)
 */
export function getKm(kmCategory: KmCategory | null | undefined): number {
  if (!kmCategory) return 15000;
  return KMM[kmCategory] ?? 15000;
}

// ─────────────────────────────────────────────────────────────────────────────
// calcMonthlyTotal — TCO + insurance + tax → mensualité
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Coût mensuel total d'un véhicule : TCO calc + assurance / 12 + taxe / 12.
 *
 * Source : v64.0.4 ligne 11234.
 *
 * Refactor V2 : prend `stRef` et `country` explicites au lieu de globales.
 */
export function calcMonthlyTotal(
  car: Vehicle,
  age: number,
  stRef: ScoringStateRef,
  country: Country,
): number {
  const km = getKm(stRef.km);
  const net = purchAtAge(car, age, country) - incForCar(car, age);
  const tco = calcTco({
    pt: car.pt,
    newP: car.newP,
    evRangeKm: car.wltp_range_km,
    brand: car.brand,
    age,
    km,
    trips: stRef.trips ?? 'mixed',
    charging: stRef.charging ?? 'no',
    urban: stRef.urban,
    dept: stRef.dept,
    country,
    driverAge: stRef.age,
  });
  const ins = calcInsurance(
    car,
    net,
    age,
    stRef.age,
    stRef.dept,
    stRef.urban,
    stRef.charging,
    country,
  );
  const tax = calcAnnualTax(car, net, age, stRef.dept, country);
  return Math.round(tco.mo + ins / 12 + tax / 12);
}

/**
 * Wrapper try/catch autour de calcMonthlyTotal.
 *
 * Source : v64.0.4 ligne 20879 (`tcoMonthly_v51`).
 *
 * V1 retourne 0 si calcul échoue (pour ne pas casser le ranking).
 */
export function tcoMonthly(
  car: Vehicle,
  age: number | null | undefined,
  stRef: ScoringStateRef,
  country: Country,
): number {
  const safeAge = age ?? 0;
  try {
    return calcMonthlyTotal(car, safeAge, stRef, country) || 0;
  } catch {
    return 0;
  }
}

/**
 * Postes mensuels du coût total (€/mois arrondis). La somme des 6 postes vaut
 * `total` — c'est le total auto-cohérent du camembert (port V1 : V1 fait
 * `total = depr+fuel+maint+ins+tax`, somme des postes arrondis).
 */
export interface MonthlyBreakdown {
  /** Perte de valeur (dépréciation), €/mois. */
  depr: number;
  /** Énergie (carburant ou électricité), €/mois. */
  energy: number;
  /** Entretien, €/mois. */
  maint: number;
  /** Réparations, €/mois. */
  rep: number;
  /** Assurance, €/mois. */
  ins: number;
  /** Taxes, €/mois. */
  tax: number;
  /** Total = somme des postes (auto-cohérent pour le donut). */
  total: number;
}

/**
 * Décompose le coût mensuel total en postes, pour le camembert TCO (§11.14).
 *
 * Réutilise EXACTEMENT les mêmes calculs que `calcMonthlyTotal` (`calcTco` +
 * `calcInsurance` + `calcAnnualTax`), de sorte que la somme des postes
 * corresponde au coût « tout compris » affiché (au centime d'arrondi près).
 *
 * Port de la fonction de breakdown du V1 (v64.0.4 ligne 27406, `result.lines`),
 * adaptée aux signatures V2 (`stRef`/`country` explicites).
 *
 * Variante NOVICE (4 postes, §11.14) : fusionner côté UI (maint+rep) et (ins+tax).
 * Variante TECHNIQUE (6 postes) : afficher les 6 tels quels.
 */
export function calcMonthlyBreakdown(
  car: Vehicle,
  age: number,
  stRef: ScoringStateRef,
  country: Country,
): MonthlyBreakdown {
  const km = getKm(stRef.km);
  const net = purchAtAge(car, age, country) - incForCar(car, age);
  const tco = calcTco({
    pt: car.pt,
    newP: car.newP,
    evRangeKm: car.wltp_range_km,
    brand: car.brand,
    age,
    km,
    trips: stRef.trips ?? 'mixed',
    charging: stRef.charging ?? 'no',
    urban: stRef.urban,
    dept: stRef.dept,
    country,
    driverAge: stRef.age,
  });
  const insAnnual = calcInsurance(
    car,
    net,
    age,
    stRef.age,
    stRef.dept,
    stRef.urban,
    stRef.charging,
    country,
  );
  const taxAnnual = calcAnnualTax(car, net, age, stRef.dept, country);

  // tco.mo = depr5/60 + (yf+maint+rep)/12 (cf. types.ts). On éclate chaque poste.
  const depr = Math.round(tco.depr5 / 60);
  const energy = Math.round(tco.yf / 12);
  const maint = Math.round(tco.maint / 12);
  const rep = Math.round(tco.rep / 12);
  const ins = Math.round(insAnnual / 12);
  const tax = Math.round(taxAnnual / 12);
  const total = depr + energy + maint + rep + ins + tax;

  return { depr, energy, maint, rep, ins, tax, total };
}

/**
 * Wrapper try/catch (comme `tcoMonthly`) : renvoie un breakdown nul plutôt que
 * de casser le rendu si un calcul échoue.
 */
export function monthlyBreakdownSafe(
  car: Vehicle,
  age: number | null | undefined,
  stRef: ScoringStateRef,
  country: Country,
): MonthlyBreakdown {
  try {
    return calcMonthlyBreakdown(car, age ?? 0, stRef, country);
  } catch {
    return { depr: 0, energy: 0, maint: 0, rep: 0, ins: 0, tax: 0, total: 0 };
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// scorePt — scoring d'un powertrain
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Score d'un powertrain donné l'état utilisateur. Plus haut = meilleur.
 *
 * Source : v64.0.4 ligne 21683.
 *
 * Logique :
 *   1. Trouve un véhicule représentatif (refPrice/refBrand) du PT sous budget
 *   2. Score de base = 5000 - 3 × tco.mo (calculé sur le véhicule représentatif)
 *   3. Cascade de bonus/malus selon trips × pt × home charging
 *   4. Modifications selon pref utilisateur
 *
 * @param pt          Powertrain à scorer
 * @param DB          Pool de véhicules disponibles
 * @param stRef       État utilisateur
 * @param country     Pays
 */
export function scorePt(
  pt: Powertrain,
  DB: readonly Vehicle[],
  stRef: ScoringStateRef,
  country: Country,
): number {
  const budget = stRef.budget || 25000;
  const km = getKm(stRef.km);
  const tr = stRef.trips ?? 'mixed';
  const h = home(stRef.charging);

  // Cars du PT compatibles budget (à age=0 OU age=2)
  const carsOfPt = DB.filter((car) => {
    if (car.pt !== pt) return false;
    const pp0 = purchAtAge(car, 0, country);
    const pp2 = purchAtAge(car, 2, country);
    return pp0 <= budget || pp2 <= budget;
  });

  let refPrice: number;
  let refBrand: string;

  if (carsOfPt.length > 0) {
    const sorted = [...carsOfPt].sort((a, b) => a.newP - b.newP);
    const median = sorted[Math.floor(sorted.length / 2)];
    refPrice = Math.min(budget, median.newP);
    refBrand = median.brand;
  } else {
    // Fallback : refPrice par défaut selon pt
    const defaults: Record<Powertrain, number> = {
      ice: 22000,
      hev: 26000,
      phev: 38000,
      bev: 34000,
      die: 24000,
    };
    refPrice = defaults[pt] ?? 25000;
    refBrand = 'toyota';
  }

  // TCO de base
  const tc = calcTco({
    pt,
    newP: refPrice,
    brand: refBrand || 'toyota',
    age: 0,
    km,
    trips: tr,
    charging: stRef.charging ?? 'no',
    urban: stRef.urban,
    dept: stRef.dept,
    country,
    driverAge: stRef.age,
  });

  let s = 5000 - 3 * tc.mo;

  // Bonus/malus selon trips × pt
  if (pt === 'hev' && (tr === 'short' || tr === 'mixed')) s += 120;
  if (pt === 'die' && (tr === 'long' || tr === 'vlong')) s += 80;
  if (pt === 'die' && tr === 'short') s -= 100;
  if (pt === 'bev' && h && tr !== 'vlong') s += 100;
  if (pt === 'bev' && !h) s -= 180;
  if (pt === 'phev' && !h && (tr === 'long' || tr === 'vlong')) s -= 160;
  if (pt === 'phev' && !h) s -= 80;
  if (pt === 'ice' && tr === 'short') s -= 80;

  // Modifications selon pref
  if (stRef.pref === 'cost') {
    s = 5000 - 4 * tc.mo;
  } else if (stRef.pref === 'ratio') {
    const ratioBonus: Record<string, number> = {
      toyota: 60,
      lexus: 60,
      honda: 50,
      mazda: 40,
      hyundai: 20,
      kia: 20,
    };
    s += ratioBonus[refBrand] ?? 20;
  } else if (stRef.pref === 'premium') {
    if (pt === 'bev') s += 150;
    if (pt === 'phev') s += 80;
    if (pt === 'ice') s -= 100;
  } else if (stRef.pref === 'sport') {
    if (pt === 'bev') s += 120;
    if (pt === 'phev') s += 60;
    if (pt === 'hev') s -= 40;
  } else if (stRef.pref === 'eco') {
    if (pt === 'bev') s += 200;
    if (pt === 'phev') s += 100;
    if (pt === 'hev') s += 80;
    if (pt === 'die') s -= 150;
    if (pt === 'ice') s -= 50;
  } else if (stRef.pref === 'family') {
    if (pt === 'hev') s += 40;
    if (pt === 'phev' && h) s += 30;
  }

  // §5.2 (Option C) : contrainte « Écologie » EN PLUS de la priorité → prime
  // électrification additive (par-dessus pref). Pas si pref === 'eco' (la branche
  // ci-dessus l'a déjà appliquée → éviterait un double comptage).
  if (stRef.eco_bias && stRef.pref !== 'eco') {
    if (pt === 'bev') s += 200;
    else if (pt === 'phev') s += 100;
    else if (pt === 'hev') s += 80;
    else if (pt === 'die') s -= 150;
    else if (pt === 'ice') s -= 50;
  }

  return s;
}

// ─────────────────────────────────────────────────────────────────────────────
// carPrefScore — scoring d'un véhicule selon pref (port V1 réel, Phase 3 / B1)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Sets de marques V1 (v64.0.4 ligne 20858). Portés à l'identique.
 */
const PREMIUM_BRANDS: ReadonlySet<string> = new Set([
  'bmw', 'mercedes', 'audi', 'volvo', 'lexus', 'porsche',
]);
const SPORT_BRANDS: ReadonlySet<string> = new Set([
  'bmw', 'cupra', 'tesla', 'audi', 'porsche', 'mg',
]);

/**
 * Bonus « plus de voiture pour le budget » : favorise les véhicules dont le
 * prix d'origine (`newP`) est élevé relativement à leur prix NET actuel.
 *
 * Source V1 v64.0.4 ligne ~21680 :
 *   `valueRatio = (newP − net) / budget ; min(3 × valueRatio, 3)`
 *   avec `net = purchAtAge(car, age) − incForCar(car, age)`.
 *
 * V1 ne l'applique que pour `age > 0` (cf. tri `carsForBudget`). Petit additif
 * (0..3) qui départage les véhicules de `carPrefScore` proche.
 *
 * Refactor V2 : `country` passé explicitement (V1 lisait `activeCountry`).
 */
export function segRankBoost(
  car: Vehicle,
  budget: number,
  age: number,
  country: Country,
): number {
  const net = purchAtAge(car, age, country) - incForCar(car, age);
  if (net <= 0 || budget <= 0) return 0;
  const valueRatio = (car.newP - net) / budget;
  return Math.min(3 * valueRatio, 3);
}

/**
 * Score un véhicule selon la pref utilisateur. Plus haut = meilleur.
 *
 * **Port V1 réel (v64.0.4 ligne 21478), Phase 3 / B1 (2026-05-29).**
 * Remplace le placeholder « distance au budget » qui n'utilisait ni `segRank`
 * ni les favoris de marque (= divergence B1 de l'audit : « V2 ignore st.pref,
 * segment rank, brand favorites »).
 *
 * Base : `20 × segRank(car)`. Puis branche selon `pref` (cost / ratio / premium
 * / sport / eco / family), puis favoris de marque, puis `style_preference`.
 *
 * Dégradations vs V1 (sur données absentes en V2, **fidèles aux fallbacks V1**) :
 *   - `ratio` : la fiabilité (V1 `MODEL_REL`/`BREL_BRAND`) défaut à `rel = 1`
 *     si non disponible sur le véhicule runtime → terme `60×(1.5−1) = 30`
 *     constant, = exactement le fallback « pas de donnée » de V1. Si V2 expose
 *     une map de fiabilité, brancher `car.id → rel` ici.
 *   - `eco` : utilise `co2_wltp` si présent (comme V1), sinon fallback par `pt`
 *     (V1 a déjà ce fallback intégré).
 *   - `brand_prefs` / `style_preference` : non peuplés avant Phase 4 → branches
 *     gardées, no-op tant que `undefined` (le câblage upstream les activera).
 *
 * Le paramètre `pt` est conservé pour compat d'appel (ptComp) mais **n'est pas
 * utilisé** — comme dans V1, où `preferredPt` est passé mais jamais lu.
 */
export function carPrefScore(
  car: Vehicle,
  pt: Powertrain,
  stRef: ScoringStateRef,
): number {
  void pt; // non utilisé (parité V1 : preferredPt passé mais jamais lu)
  let s = 20 * segRank(car);
  const brand = (car.brand ?? '').toLowerCase();
  const segs = car.seg ?? [];

  if (stRef.pref === 'cost') {
    s -= car.newP / 700;
  } else if (stRef.pref === 'ratio') {
    // V1 : rel via MODEL_REL[id] ?? BREL_BRAND[brand] ?? 1. Faute de map de
    // fiabilité V2 accessible, fallback `rel = 1` (= cas « pas de donnée » V1).
    const rel = (car as Vehicle & { reliability?: number }).reliability ?? 1;
    s += Math.round(60 * (1.5 - rel));
    s -= Math.round(car.newP / 1500);
  } else if (stRef.pref === 'premium') {
    if (PREMIUM_BRANDS.has(brand)) s += 80;
    if (car.pt === 'bev' || car.pt === 'phev') s += 40;
  } else if (stRef.pref === 'sport') {
    if (SPORT_BRANDS.has(brand)) s += 80;
    if (car.pt === 'bev') s += 60;
    if (car.pt === 'phev') s += 30;
  } else if (stRef.pref === 'eco') {
    const co2 = (car as Vehicle & { co2_wltp?: number }).co2_wltp;
    if (typeof co2 === 'number') {
      s += Math.max(-40, Math.round(0.8 * (200 - co2)));
    } else if (car.pt === 'bev') s += 120;
    else if (car.pt === 'phev') s += 70;
    else if (car.pt === 'hev') s += 60;
    else if (car.pt === 'die') s -= 100;
    if (car.pt === 'ice' && car.newP > 45000 && segs.includes('sport' as never)) s -= 50;
  } else if (stRef.pref === 'family') {
    const familySegs = [
      'suv_compact', 'suv_family', 'suv_large', 'suv_premium',
      'small_break', 'compact_break', 'saloon_break', 'executive_break',
      'wagon', 'mpv', 'break',
    ];
    const breakSegs = ['small_break', 'compact_break', 'saloon_break', 'executive_break'];
    if (segs.some((sg) => familySegs.includes(sg as string))) s += 80;
    if (segs.some((sg) => breakSegs.includes(sg as string))) s += 20;
    if (segs.some((sg) => (['sport', 'city', 'coupe'] as string[]).includes(sg as string))) s -= 80;
    if (new Set(['toyota', 'lexus', 'honda', 'kia', 'hyundai', 'mazda', 'skoda']).has(brand)) s += 40;
  }

  // §5.2 (Option C) : contrainte « Écologie » par-dessus la priorité → même prime
  // bas-CO2 / électrification que la branche eco, en ADDITIF. Pas si pref === 'eco'.
  if (stRef.eco_bias && stRef.pref !== 'eco') {
    const co2 = (car as Vehicle & { co2_wltp?: number }).co2_wltp;
    if (typeof co2 === 'number') {
      s += Math.max(-40, Math.round(0.8 * (200 - co2)));
    } else if (car.pt === 'bev') s += 120;
    else if (car.pt === 'phev') s += 70;
    else if (car.pt === 'hev') s += 60;
    else if (car.pt === 'die') s -= 100;
  }

  // Favoris de marque (V1 : st.brand_prefs.favorites → +80). Phase 4 upstream.
  if (stRef.brand_prefs?.favorites?.includes(car.brand)) s += 80;

  // Préférence de style (V1 switch). Phase 4 upstream → no-op tant qu'absent.
  if (stRef.style_preference) {
    switch (stRef.style_preference) {
      case 'sporty':
        if (SPORT_BRANDS.has(brand)) s += 50;
        if (car.pt === 'bev') s += 30;
        if (segs.some((sg) => (['sport', 'coupe'] as string[]).includes(sg as string))) s += 60;
        break;
      case 'elegant':
        if (PREMIUM_BRANDS.has(brand)) s += 50;
        if (segs.includes('saloon' as never)) s += 50;
        break;
      case 'modern':
        if (car.pt === 'bev') s += 70;
        if (car.pt === 'phev') s += 40;
        if (brand === 'tesla' || brand === 'polestar' || brand === 'byd') s += 30;
        break;
      case 'rugged':
        if (segs.some((sg) => (['suv_compact', 'suv_family', 'suv_large'] as string[]).includes(sg as string))) s += 70;
        break;
      case 'minimal':
        if (segs.some((sg) => (['city', 'small', 'compact'] as string[]).includes(sg as string))) s += 50;
        if (car.newP && car.newP < 22000) s += 30;
        break;
      case 'practical':
        if (segs.some((sg) => (['compact_break', 'break', 'wagon', 'mpv'] as string[]).includes(sg as string))) s += 70;
        if (segs.includes('suv_family' as never)) s += 40;
        break;
    }
  }

  return s;
}
