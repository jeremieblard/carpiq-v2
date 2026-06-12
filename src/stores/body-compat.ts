/**
 * Compatibilité & traduction base × modifier — CardChoice Classe 3.
 *
 * DÉCISION 2026-05-28 (Jérémie) — Option C :
 *   - UI : TOUT est cliquable. Toute base accepte suv, break, awd. Capturer le
 *     souhait réel de l'utilisateur (même non résolu tel quel par le moteur) EST
 *     la valeur de CarPIQ. On n'affiche aucune restriction.
 *   - Moteur : INTACT. getBodySegs n'est pas modifié. Il ne sait résoudre suv que
 *     pour mini/small/saloon, et break que pour small/compact/saloon.
 *   - Pont : une couche de TRADUCTION (translateBodyForEngine) convertit, au
 *     moment de l'appel moteur, chaque combinaison non résolue vers la plus
 *     PROCHE que getBodySegs sait traiter. SUV se replie sur SUV, break sur
 *     break — jamais l'un vers l'autre.
 *
 * Séparation stricte :
 *   - `body` stocké dans le store = choix BRUT de l'utilisateur (affichage +
 *     persistance : l'écran montre ce qu'il a vraiment cliqué).
 *   - translateBodyForEngine(body) = version traduite, passée à getRec via la
 *     dérivation ScoringStateRef. L'utilisateur ne voit jamais la traduction.
 */

import type { BodyBase, BodyModifier, BodySelection } from '@/lib/types';

export const BODY_BASES: readonly BodyBase[] = [
  'mini',
  'small',
  'compact',
  'saloon',
  'executive',
  'coupe',
] as const;

export const SHAPE_MODIFIERS: readonly Extract<BodyModifier, 'suv' | 'break'>[] = [
  'suv',
  'break',
] as const;

/** Option C : tous les modifiers proposés sur toutes les bases (UI ne masque rien). */
export const SHAPE_MODS_BY_BASE: Record<
  BodyBase,
  readonly Extract<BodyModifier, 'suv' | 'break'>[]
> = {
  mini: ['suv', 'break'],
  small: ['suv', 'break'],
  compact: ['suv', 'break'],
  saloon: ['suv', 'break'],
  executive: ['suv', 'break'],
  coupe: ['suv', 'break'],
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// Couche de traduction : choix utilisateur → choix résolu par le moteur
// ─────────────────────────────────────────────────────────────────────────────

/** Bases que getBodySegs résout pour `suv` (mini/small/saloon). */
const SUV_RESOLVED_BASES: ReadonlySet<BodyBase> = new Set(['mini', 'small', 'saloon']);

/** Bases que getBodySegs résout pour `break` (small/compact/saloon). */
const BREAK_RESOLVED_BASES: ReadonlySet<BodyBase> = new Set([
  'small',
  'compact',
  'saloon',
]);

/**
 * Proximité quand `suv` est demandé sur une base non résolue. SUV → SUV du genre
 * le plus proche (segments réels catalogue : suv_urban 19, suv_compact 98,
 * suv_family 64, suv_large 4).
 */
const SUV_NEAREST_BASE: Partial<Record<BodyBase, BodyBase>> = {
  // compact+suv (X1, Q3, GLA = suv_compact/family) → saloon donne
  // [suv_compact, suv_family], le bon registre. (Correction 2026-05-28 : mappait
  // vers 'small' = [suv_urban, suv_compact], qui tirait vers le petit SUV citadin.)
  compact: 'saloon',
  executive: 'saloon', // SUV haut de gamme (GLE, X5) → [suv_compact, suv_family]
  coupe: 'saloon', // SUV coupé (GLC Coupé, X4) → [suv_compact, suv_family]
};

/** Proximité quand `break` est demandé sur une base non résolue (jamais vers SUV). */
const BREAK_NEAREST_BASE: Partial<Record<BodyBase, BodyBase>> = {
  mini: 'small', // mini-break ≈ small_break
  executive: 'saloon', // break executive ≈ saloon_break
  coupe: 'compact', // pas de break coupé → repli compact_break
};

/**
 * Traduit le body[] BRUT vers un body[] que getBodySegs résout.
 *
 * On ne change la base que si un modifier demandé n'est pas résolu dessus, en
 * prenant la base la plus proche qui le résout. Priorité suv > break (le SUV est
 * un choix de carrosserie plus structurant). awd toujours conservé tel quel.
 * Sans base sélectionnée : renvoyé tel quel (getBodySegs → []).
 */
export function translateBodyForEngine(
  body: readonly BodySelection[],
): BodySelection[] {
  const base = body.find((b): b is BodyBase =>
    (BODY_BASES as readonly string[]).includes(b),
  );
  if (!base) return [...body];

  const mods = body.filter(
    (b): b is BodyModifier => b === 'suv' || b === 'break' || b === 'awd',
  );
  const wantsSuv = mods.includes('suv');
  const wantsBreak = mods.includes('break');

  let targetBase: BodyBase = base;

  if (wantsSuv && !SUV_RESOLVED_BASES.has(base)) {
    targetBase = SUV_NEAREST_BASE[base] ?? base;
  } else if (wantsBreak && !BREAK_RESOLVED_BASES.has(base)) {
    targetBase = BREAK_NEAREST_BASE[base] ?? base;
  }

  return [targetBase, ...mods];
}

// ─────────────────────────────────────────────────────────────────────────────
// SPEC ANNEXE A — dérivation des 8 types UX (Classe 3) vers BodySelection moteur.
// Mapping validé avec le produit le 2026-05-28 :
//   citadine→small, berline→saloon, break→saloon+break, suv_urbain→small+suv,
//   suv_familial→saloon+suv, coupe→coupe, monospace→saloon+break (pas de MPV
//   moteur → grand break/familial le plus proche), tous→[] (aucun filtre).
// Multi-sélection (max 3) : on agrège les BodySelection, dédupliqués.
// ─────────────────────────────────────────────────────────────────────────────
import type { BodyTypeUX, AgeBandUX } from './choice-defs';
import type { AgeRange } from '@/lib/types';

const BODY_TYPE_TO_ENGINE: Record<BodyTypeUX, BodySelection[]> = {
  citadine: ['small'],
  compact: ['compact'],         // V1 align : « Compacte » → segment moteur `compact`
  berline: ['saloon'],
  break: ['saloon', 'break'],
  suv_urbain: ['small', 'suv'],
  suv_familial: ['saloon', 'suv'],
  coupe: ['coupe'],
  monospace: ['saloon', 'break'],
};

/**
 * Convertit une sélection de types UX (1 à 3) en BodySelection[] pour le moteur.
 * Dédupliqué. Sélection vide → [] (= pas de contrainte de carrosserie, équivalent
 * au V1 où l'utilisateur ne coche rien).
 */
export function bodyTypesToEngine(selected: readonly BodyTypeUX[]): BodySelection[] {
  if (selected.length === 0) return [];
  const out = new Set<BodySelection>();
  for (const t of selected) {
    for (const b of BODY_TYPE_TO_ENGINE[t]) out.add(b);
  }
  return [...out];
}

/**
 * Dérive les 4 tranches d'âge UX (spec) vers l'AgeRange fin du moteur.
 * Lossy par conception (4 → 8) : on choisit la tranche moteur représentative.
 *   <25 → u22 (jeune conducteur, surprime assurance max)
 *   25-40 → 30   40-65 → 45   +65 → 60
 */
const AGE_BAND_TO_ENGINE: Record<AgeBandUX, AgeRange> = {
  u25: 'u22',
  '25_40': '30',
  '40_65': '45',
  o65: '60',
};

export function ageBandToEngine(band: AgeBandUX | null): AgeRange {
  return band ? AGE_BAND_TO_ENGINE[band] : null;
}
