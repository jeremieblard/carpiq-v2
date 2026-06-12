// src/lib/vehicleTco.ts
// ─────────────────────────────────────────────────────────────────────────────
// Phase 4 — incrément 4.3 : TCO build-time des pages véhicules.
//
// Réutilise EXACTEMENT le moteur du parcours (db-builder + scoring), avec un
// profil "type" et le marché CH, pour afficher un coût mensuel représentatif
// dans le HTML statique (SEO). L'utilisateur affine ensuite via le parcours.
//
// Pas de fetch (on est au build Astro) : on amorce le cache catalogue avec le
// JSON importé directement, via `_setCatalogData` (exporté par catalog.ts).
// ─────────────────────────────────────────────────────────────────────────────

import catalogJson from '@/data/vehicle_catalog.json';
import { _setCatalogData, type VehicleCatalogData } from './catalog';
import { buildDbFromCatalog } from './db-builder';
import {
  tcoMonthly,
  monthlyBreakdownSafe,
  type ScoringStateRef,
  type MonthlyBreakdown,
} from './scoring';
import { effectiveAgeFor } from './trichotomy';
import { purchAtAge } from './pricing';
import type { Vehicle, Country } from './types';

/** Marché de référence des pages (cohérent avec l'affichage CHF de la spec §12). */
const DEFAULT_COUNTRY: Country = 'ch';

/**
 * Profil "type" pour un chiffre représentatif. Aucune de ces valeurs n'engage
 * l'utilisateur : le parcours recalcule selon ses vraies réponses. Choix neutres
 * (≈15 000 km/an, trajets mixtes, pas de recharge à domicile, conducteur ~40 ans).
 */
const DEFAULT_PROFILE: ScoringStateRef = {
  budget: 0,
  km: 'm20',
  trips: 'mixed',
  charging: 'no',
  body: [],
  bodyMod: null,
  pref: null,
  urban: null,
  age: '40',
  dept: null,
};

let _db: Vehicle[] | null = null;
let _byEntry: Map<string, Vehicle[]> | null = null;

/** Construit le DB une seule fois (catalogue amorcé sans fetch). */
function ensureDb(): Vehicle[] {
  if (_db) return _db;
  _setCatalogData(catalogJson as unknown as VehicleCatalogData);
  _db = buildDbFromCatalog();
  return _db;
}

/**
 * Index entrée catalogue → véhicules moteur. Canonical : l'id véhicule est
 * `${entryId}__…`. Legacy : on relie via les `db_id` de `_legacy_db`.
 */
function byEntry(): Map<string, Vehicle[]> {
  if (_byEntry) return _byEntry;
  const cat = (catalogJson as {
    catalog: Record<string, { _legacy_db?: Record<string, { db_id?: string }> }>;
  }).catalog;
  const legacyToEntry = new Map<string, string>();
  for (const eid in cat) {
    const leg = cat[eid]._legacy_db;
    if (leg) for (const k in leg) {
      const di = leg[k]?.db_id;
      if (di) legacyToEntry.set(di, eid);
    }
  }
  const m = new Map<string, Vehicle[]>();
  for (const v of ensureDb()) {
    const eid = v.id.includes('__') ? v.id.split('__')[0] : legacyToEntry.get(v.id);
    if (!eid) continue;
    const arr = m.get(eid);
    if (arr) arr.push(v);
    else m.set(eid, [v]);
  }
  _byEntry = m;
  return m;
}

export interface VehicleTco {
  /** Coût mensuel tout compris (CHF/mois, marché CH, profil type). */
  monthly: number;
  /** Postes mensuels (dépréciation / énergie / entretien / réparations / assurance / taxes). */
  breakdown: MonthlyBreakdown;
  /** Prix à l'âge affiché (CHF). */
  price: number;
  /** Prix neuf de référence (CHF) — pour « économie vs neuf ». */
  priceNew: number;
  /** Âge effectif utilisé pour le calcul. */
  age: number;
  /** true si calcul au neuf (génération courante). */
  isNew: boolean;
  country: Country;
  /** Config représentative retenue (la moins chère). */
  vehicleName: string;
}

/**
 * TCO représentatif d'une page véhicule (par id d'entrée catalogue).
 * Profil type CH (SEO, build-time). Délègue à `getVehicleTcoForProfile`.
 *
 * @returns null si l'entrée n'a pas de données moteur (ni prix canonical ni
 *   `_legacy_db`) — 113/319 entrées au 2026-06, en attente de tarification
 *   pipeline. La page se rabat alors sur les specs sans chiffre de coût.
 */
export function getVehicleTco(entryId: string, isCurrent: boolean): VehicleTco | null {
  return getVehicleTcoForProfile(entryId, isCurrent, DEFAULT_PROFILE, DEFAULT_COUNTRY);
}

/**
 * TCO d'une entrée catalogue pour UN PROFIL DONNÉ (âge conducteur, pays, usage…).
 *
 * Réutilise EXACTEMENT le même moteur que `getVehicleTco` (mêmes `tcoMonthly` /
 * `monthlyBreakdownSafe` / `purchAtAge`), garantissant la cohérence avec les
 * pages véhicules — seul le profil change. Utilisé par le garage pour calculer
 * la comparaison avec les vrais paramètres du parcours (§20, point #3).
 *
 * @param profile     Profil de scoring (issu du parcours : km, trips, charging,
 *                    urban, age conducteur, dept…). `budget`/`body`/`pref` sans
 *                    effet sur le TCO d'un véhicule donné.
 * @param country     Pays de l'utilisateur (prix énergie, assurance, taxe).
 * @param ageOverride Âge véhicule explicite (occasion saisie main). Si absent,
 *                    0 (génération courante) ou 5 ans (modèle ancien), comme V1.
 */
export function getVehicleTcoForProfile(
  entryId: string,
  isCurrent: boolean,
  profile: ScoringStateRef,
  country: Country,
  ageOverride?: number,
): VehicleTco | null {
  const vs = byEntry().get(entryId);
  if (!vs || vs.length === 0) return null;

  // Config représentative = la moins chère (cohérent avec « dès … »).
  const rep = vs.reduce((a, b) => (b.newP < a.newP ? b : a));
  const targetAge = ageOverride != null ? ageOverride : isCurrent ? 0 : 5;
  const age = effectiveAgeFor(rep, targetAge);

  return {
    monthly: tcoMonthly(rep, age, profile, country),
    breakdown: monthlyBreakdownSafe(rep, age, profile, country),
    price: Math.round(purchAtAge(rep, age, country)),
    priceNew: Math.round(purchAtAge(rep, 0, country)),
    age,
    isNew: isCurrent && age === 0,
    country,
    vehicleName: rep.name,
  };
}

/**
 * Courbe de valeur résiduelle (% du prix neuf) par âge 0..maxAge, pour les
 * « courbes de décote » de la comparaison (port _renderCompareSection5 V1).
 * Réutilise `purchAtAge` (clamp à 10 ans comme V1 ; au-delà la courbe est plate).
 */
export function getResidualCurve(
  entryId: string,
  country: Country,
  maxAge = 12,
): number[] | null {
  const vs = byEntry().get(entryId);
  if (!vs || vs.length === 0) return null;
  const rep = vs.reduce((a, b) => (b.newP < a.newP ? b : a));
  const p0 = purchAtAge(rep, 0, country);
  if (!p0) return null;
  const curve: number[] = [];
  for (let a = 0; a <= maxAge; a++) {
    const pct = (purchAtAge(rep, a, country) / p0) * 100;
    curve.push(Math.max(0, Math.min(100, Math.round(pct * 10) / 10)));
  }
  return curve;
}

/** Résout une entrée catalogue depuis (marque, model_family, powertrain). */
export function resolveEntryId(brand: string, modelFamily: string, pt: string): string | null {
  const cat = (catalogJson as {
    catalog: Record<string, { brand?: string; model_family?: string; engines?: Record<string, { powertrain?: string }>; current_generation?: boolean; gen_year_start?: number }>;
  }).catalog;
  const matches: Array<[string, { current_generation?: boolean; gen_year_start?: number }]> = [];
  for (const eid in cat) {
    const e = cat[eid];
    if (e.brand !== brand || e.model_family !== modelFamily) continue;
    const pts = Object.values(e.engines ?? {}).map((x) => x.powertrain);
    if (pt && !pts.includes(pt)) continue;
    matches.push([eid, e]);
  }
  if (matches.length === 0) return null;
  // Préférer la génération courante, sinon la plus récente.
  matches.sort((a, b) =>
    (b[1].current_generation ? 1 : 0) - (a[1].current_generation ? 1 : 0) ||
    (b[1].gen_year_start ?? 0) - (a[1].gen_year_start ?? 0),
  );
  return matches[0][0];
}
