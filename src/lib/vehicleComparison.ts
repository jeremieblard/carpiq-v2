// src/lib/vehicleComparison.ts
// ─────────────────────────────────────────────────────────────────────────────
// Phase 6 — incrément 6.1 : construction d'une comparaison 2 véhicules (§13).
//
// Logique PURE (faits + TCO + subjectif → lignes comparatives + vainqueur par
// ligne/catégorie + forces/faiblesses). Réutilise l'infra 4.x (mêmes inputs que
// l'éditorial). Le rendu (table, hero, accordions) est dans la route .astro.
// ─────────────────────────────────────────────────────────────────────────────

import type { SubjectiveScores } from './types';

export interface ComparisonInput {
  slug: string;
  displayName: string;
  segmentLabel: string;
  tco?: {
    monthly: number;
    price: number;
    isNew: boolean;
    breakdown: { depr: number; energy: number; maint: number; rep: number; ins: number; tax: number };
  } | null;
  engines: Array<{ co2_wltp?: number | null; fuel_l_100?: number | null; elec_wh_km?: number | null }>;
  reliabilityScore?: number | null;
  subjective?: SubjectiveScores;
}

export interface ComparisonRow {
  key: string;
  label: string;
  v1: string;
  v2: string;
  /** 1 = véhicule 1 gagne, 2 = véhicule 2, 0 = égalité/non comparable. */
  winner: 1 | 2 | 0;
  /** Info seulement (pas de vainqueur affiché), ex. prix d'achat brut. */
  info?: boolean;
}

export interface ComparisonData {
  rows: ComparisonRow[];
  /** Vainqueurs des catégories « phares » pour le hero. */
  headline: { key: string; label: string; winner: 1 | 2 | 0 }[];
  wins1: number;
  wins2: number;
  /** Forces synthétiques (les catégories où chacun gagne). */
  strengths1: string[];
  strengths2: string[];
  comparable: boolean; // false si l'un des deux n'a pas de TCO/données
}

const chf = (n: number) => new Intl.NumberFormat('fr-CH').format(Math.round(n));

function minOr(arr: Array<number | null | undefined>): number | null {
  const xs = arr.filter((x): x is number => x != null);
  return xs.length ? Math.min(...xs) : null;
}

/** Compare deux nombres selon le sens « meilleur ». Retourne 1|2|0 avec marge. */
function pick(a: number | null, b: number | null, betterIsHigher: boolean, margin = 0.0001): 1 | 2 | 0 {
  if (a == null || b == null) return 0;
  if (Math.abs(a - b) <= margin) return 0;
  const aWins = betterIsHigher ? a > b : a < b;
  return aWins ? 1 : 2;
}

export function buildComparison(a: ComparisonInput, b: ComparisonInput): ComparisonData {
  const rows: ComparisonRow[] = [];
  const sa = a.subjective;
  const sb = b.subjective;

  // — TCO mensuel (plus bas = mieux) —
  const tcoA = a.tco?.monthly ?? null;
  const tcoB = b.tco?.monthly ?? null;
  rows.push({
    key: 'tco',
    label: 'Coût mensuel tout compris',
    v1: tcoA != null ? `${chf(tcoA)} CHF/mois` : '—',
    v2: tcoB != null ? `${chf(tcoB)} CHF/mois` : '—',
    winner: pick(tcoA, tcoB, false, 5),
  });

  // — Prix d'achat (info : contexte, pas un « gagnant ») —
  rows.push({
    key: 'price',
    label: "Prix d'achat indicatif",
    v1: a.tco ? `${chf(a.tco.price)} CHF` : '—',
    v2: b.tco ? `${chf(b.tco.price)} CHF` : '—',
    winner: 0,
    info: true,
  });

  // — Coût énergie (poste TCO, comparable thermique/élec ; plus bas = mieux) —
  const enA = a.tco?.breakdown.energy ?? null;
  const enB = b.tco?.breakdown.energy ?? null;
  rows.push({
    key: 'energy',
    label: "Coût d'énergie",
    v1: enA != null ? `${chf(enA)} CHF/mois` : '—',
    v2: enB != null ? `${chf(enB)} CHF/mois` : '—',
    winner: pick(enA, enB, false, 3),
  });

  // — CO₂ (plus bas = mieux) —
  const co2A = minOr(a.engines.map((e) => e.co2_wltp));
  const co2B = minOr(b.engines.map((e) => e.co2_wltp));
  rows.push({
    key: 'co2',
    label: 'Émissions CO₂ (mini)',
    v1: co2A != null ? `${co2A} g/km` : '—',
    v2: co2B != null ? `${co2B} g/km` : '—',
    winner: pick(co2A, co2B, false, 2),
  });

  // — Fiabilité (plus haut = mieux) —
  rows.push({
    key: 'reliability',
    label: 'Fiabilité estimée',
    v1: a.reliabilityScore != null ? `${a.reliabilityScore}/10` : '—',
    v2: b.reliabilityScore != null ? `${b.reliabilityScore}/10` : '—',
    winner: pick(a.reliabilityScore ?? null, b.reliabilityScore ?? null, true, 0.5),
  });

  // — Dimensions subjectives (plus haut = mieux) —
  const subjRows: Array<[string, string, keyof SubjectiveScores]> = [
    ['pleasure', 'Plaisir de conduite', 'engagement_score'],
    ['comfort', 'Confort', 'comfort_refined_score'],
    ['tech', 'Technologie', 'comfort_tech_score'],
    ['prestige', 'Prestige', 'prestige_score'],
  ];
  for (const [key, label, dim] of subjRows) {
    const va = (sa?.[dim] as number | undefined) ?? null;
    const vb = (sb?.[dim] as number | undefined) ?? null;
    rows.push({
      key,
      label,
      v1: va != null ? `${va}/10` : '—',
      v2: vb != null ? `${vb}/10` : '—',
      winner: pick(va, vb, true, 0.5),
    });
  }

  // — Agrégats —
  const scored = rows.filter((r) => !r.info);
  const wins1 = scored.filter((r) => r.winner === 1).length;
  const wins2 = scored.filter((r) => r.winner === 2).length;
  const strengths1 = scored.filter((r) => r.winner === 1).map((r) => r.label);
  const strengths2 = scored.filter((r) => r.winner === 2).map((r) => r.label);

  const headline = ['tco', 'energy', 'reliability', 'pleasure'].map((k) => {
    const r = rows.find((x) => x.key === k)!;
    return { key: k, label: r.label, winner: r.winner };
  });

  return {
    rows,
    headline,
    wins1,
    wins2,
    strengths1,
    strengths2,
    comparable: a.tco != null && b.tco != null,
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// Comparaison à N véhicules (2-4) — garage (§13/§20). Port du flux V1
// renderCompareView qui comparait 2 à 4 véhicules. Même métriques que
// buildComparison ; vainqueur = meilleur parmi N (−1 si ex æquo au sommet).
// ─────────────────────────────────────────────────────────────────────────────

export interface ComparisonRowN {
  key: string;
  label: string;
  /** Valeur formatée par véhicule (même ordre que `inputs`). */
  values: string[];
  /** Index du véhicule gagnant (0-based), ou −1 si égalité/non comparable/info. */
  winner: number;
  info?: boolean;
}

export interface ComparisonDataN {
  names: string[];
  rows: ComparisonRowN[];
  /** Nombre de catégories gagnées par véhicule (même ordre que `names`). */
  winsByIndex: number[];
  comparable: boolean;
}

/** Index du meilleur parmi N (sens `higher`), −1 si sommet ex æquo (marge). */
function bestIdx(
  vals: Array<number | null>,
  higher: boolean,
  margin: number,
): number {
  const present = vals.map((v, i) => ({ v, i })).filter((x): x is { v: number; i: number } => x.v != null);
  if (present.length < 2) return -1;
  const sorted = [...present].sort((a, b) => (higher ? b.v - a.v : a.v - b.v));
  if (Math.abs(sorted[0].v - sorted[1].v) <= margin) return -1;
  return sorted[0].i;
}

export function buildComparisonN(inputs: ComparisonInput[]): ComparisonDataN {
  const rows: ComparisonRowN[] = [];

  const metric = (
    key: string,
    label: string,
    getVal: (x: ComparisonInput) => number | null,
    higher: boolean,
    margin: number,
    unit: string,
    info = false,
  ): void => {
    const vals = inputs.map(getVal);
    rows.push({
      key,
      label,
      values: vals.map((v) => (v != null ? `${key === 'price' || key === 'tco' || key === 'energy' ? chf(v) : v}${unit}` : '—')),
      winner: info ? -1 : bestIdx(vals, higher, margin),
      info,
    });
  };

  metric('tco', 'Coût mensuel tout compris', (x) => x.tco?.monthly ?? null, false, 5, ' CHF/mois');
  metric('price', "Prix d'achat indicatif", (x) => x.tco?.price ?? null, false, 0, ' CHF', true);
  metric('energy', "Coût d'énergie", (x) => x.tco?.breakdown.energy ?? null, false, 3, ' CHF/mois');
  metric('co2', 'Émissions CO₂ (mini)', (x) => minOr(x.engines.map((e) => e.co2_wltp)), false, 2, ' g/km');
  metric('reliability', 'Fiabilité estimée', (x) => x.reliabilityScore ?? null, true, 0.5, '/10');

  const subjRows: Array<[string, string, keyof SubjectiveScores]> = [
    ['pleasure', 'Plaisir de conduite', 'engagement_score'],
    ['comfort', 'Confort', 'comfort_refined_score'],
    ['tech', 'Technologie', 'comfort_tech_score'],
    ['prestige', 'Prestige', 'prestige_score'],
  ];
  for (const [key, label, dim] of subjRows) {
    metric(key, label, (x) => (x.subjective?.[dim] as number | undefined) ?? null, true, 0.5, '/10');
  }

  const winsByIndex = new Array(inputs.length).fill(0);
  for (const r of rows) if (!r.info && r.winner >= 0) winsByIndex[r.winner]++;

  return {
    names: inputs.map((i) => i.displayName),
    rows,
    winsByIndex,
    comparable: inputs.every((i) => i.tco != null),
  };
}
