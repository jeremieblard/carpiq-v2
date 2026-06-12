/**
 * novice-axis.ts — détermination de l'axe d'arbitrage de la page résultats
 * novice (spec annexe A §14.10.2). Fonction PURE : profil novice → axe + 3 options
 * de niveau égal (gauche / centre « Notre reco » / droite).
 *
 * L'axe n'impose pas un cadre rigide : il reflète la priorité ou l'incertitude
 * principale déduite des réponses (§14.10 Principe 2). La SÉLECTION des véhicules
 * pour chaque option relève du moteur/API (étape suivante) ; ici on ne produit que
 * la STRUCTURE de l'axe (dimension, thème, 3 libellés + indice de sélection).
 */

import type { NoviceArchetype, NoviceFamily, NoviceConstraint, NoviceUsage } from '@/lib/novice-mapping';
import type { SubjectiveScores, VehicleRelationship } from '@/lib/types';

/** Critère qualitatif dominant retenu (hiérarchie §14.10.2). */
export type DominantCriterion = 'family' | 'mileage' | 'sport' | 'eco' | 'none';

/** Dimension le long de laquelle varient les 3 options. */
export type AxisDimension = 'criterion' | 'budget';

/**
 * Thème de l'axe. Pour `dimension: 'criterion'`, l'axe varie SUR ce thème.
 * Pour `dimension: 'budget'` (budget non renseigné), les 3 options sont 3
 * fourchettes de budget, `theme` n'étant qu'une teinte de cadrage.
 * `powertrain` = échelle de motorisation (cas « aucun critère fort, budget OK »).
 */
export type AxisTheme =
  | 'eco' | 'family' | 'sport' | 'mileage' | 'powertrain' | 'none'
  // Axes subjectifs pilotés par l'archétype (spec a-2 §14.10.2)
  | 'statut' | 'innovation' | 'robustesse' | 'sobriete' | 'praticite';

/** Une des 3 options de l'axe. `slot` = position (centre = « Notre reco »). */
export interface AxisOption {
  slot: 'left' | 'center' | 'right';
  labelKey: string;
  /**
   * Indice machine pour la sélection véhicule par le moteur/API :
   *  - axe `criterion` : 'extreme' (pôle du critère), 'balanced', 'opposite'
   *  - axe `budget`    : 'low' | 'mid' | 'high' (fourchette)
   *  - axe `powertrain`: 'electric' | 'hybrid' | 'thermal'
   */
  pick: string;
}

export interface NoviceAxis {
  budgetKnown: boolean;
  dimension: AxisDimension;
  theme: AxisTheme;
  /** Axe subjectif de l'archétype primaire (a-2). Sert au spectre de l'axe critère. */
  subjectiveTheme?: AxisTheme;
  /** Axes subjectifs de TOUS les archétypes sélectionnés (1-2). L'axe budget somme
   *  leurs scores → 2 archétypes différents (ex. épuré vs sportif) donnent des
   *  voitures différentes même à archétype primaire identique. */
  subjectiveThemes: AxisTheme[];
  dominant: DominantCriterion;
  /** Contraintes éliminatrices actives (§14.10.2). */
  excludeStrictSportCoupe: boolean; // famille avec enfants
  excludeElectricAsPrimary: boolean; // pas de garage avec prise
  options: readonly [AxisOption, AxisOption, AxisOption];
}

export interface NoviceAxisInput {
  budgetKnown: boolean;
  usage?: NoviceUsage;
  archetypes: readonly NoviceArchetype[];
  family?: NoviceFamily;
  constraints: readonly NoviceConstraint[];
}

/**
 * Critère qualitatif dominant (§14.10.2, hiérarchie) :
 *  1. Grande famille  2. Gros rouleur  3. Conduite plaisir  4. Écologie  5. (aucun)
 */
export function determineDominantCriterion(input: NoviceAxisInput): DominantCriterion {
  if (input.family === 'large') return 'family';
  if (input.usage === 'intensive') return 'mileage';
  if (input.archetypes.includes('sportif')) return 'sport';
  const eco = input.constraints.includes('ecology') || input.archetypes.includes('moderne');
  if (eco) return 'eco';
  return 'none';
}

// Libellés d'axe (clés i18n). Budget renseigné → axe = critère.
const K = 'parcours.nv.axis.';
// Aucun critère fort + budget OK → échelle de motorisation.
// Axe d'arbitrage piloté par l'ARCHÉTYPE (spec a-2 §14.10.2). L'archétype primaire
// (1er sélectionné) détermine l'axe ; les 3 options sont ordonnées par score subjectif
// (calculé côté recommend via subjective_scores) du pôle archétype à son opposé.
const ARCHETYPE_AXIS: Record<NoviceArchetype, AxisTheme> = {
  sportif: 'sport',
  elegant: 'statut',
  moderne: 'innovation',
  robuste: 'robustesse',
  epure: 'sobriete',
  pratique: 'praticite',
};
// Libellés des 3 pôles [extreme=pôle archétype, balanced=reco, opposite].
const SUBJECTIVE_OPTIONS: Record<
  'sport' | 'statut' | 'innovation' | 'robustesse' | 'sobriete' | 'praticite',
  [string, string, string]
> = {
  sport: [K + 'sport.sportiest', K + 'sport.balanced', K + 'sport.comfort'],
  statut: [K + 'statut.prestige', K + 'statut.balanced', K + 'statut.accessible'],
  innovation: [K + 'innovation.hightech', K + 'innovation.balanced', K + 'innovation.conventional'],
  robustesse: [K + 'robustesse.rugged', K + 'robustesse.balanced', K + 'robustesse.urban'],
  sobriete: [K + 'sobriete.purest', K + 'sobriete.balanced', K + 'sobriete.expressive'],
  praticite: [K + 'praticite.versatile', K + 'praticite.balanced', K + 'praticite.minimal'],
};

const PT_WITH_SOCKET: [string, string, string] = [K + 'pt.electric', K + 'pt.hybrid', K + 'pt.thermal'];
const PT_NO_SOCKET: [string, string, string] = [K + 'pt.hybrid_eco', K + 'pt.thermal_recent', K + 'pt.thermal_proven'];
// Budget NON renseigné → 3 fourchettes (teintées par le critère dominant).
const BUDGET_LADDER: Record<DominantCriterion, [string, string, string]> = {
  eco: [K + 'budget.eco_small', K + 'budget.eco_mid', K + 'budget.eco_large'],
  family: [K + 'budget.family_small', K + 'budget.family_mid', K + 'budget.family_large'],
  sport: [K + 'budget.sport_small', K + 'budget.sport_mid', K + 'budget.sport_large'],
  mileage: [K + 'budget.mileage_small', K + 'budget.mileage_mid', K + 'budget.mileage_large'],
  none: [K + 'budget.small', K + 'budget.mid', K + 'budget.large'],
};

function opts(
  labels: [string, string, string],
  picks: [string, string, string],
): readonly [AxisOption, AxisOption, AxisOption] {
  return [
    { slot: 'left', labelKey: labels[0], pick: picks[0] },
    { slot: 'center', labelKey: labels[1], pick: picks[1] },
    { slot: 'right', labelKey: labels[2], pick: picks[2] },
  ];
}

/**
 * Détermine l'axe d'arbitrage et les 3 options (§14.10.2).
 */
export function determineNoviceAxis(input: NoviceAxisInput): NoviceAxis {
  const dominant = determineDominantCriterion(input);
  const hasSocket = input.constraints.includes('charging_socket');
  const excludeElectricAsPrimary = !hasSocket;
  const excludeStrictSportCoupe = input.family === 'family' || input.family === 'large';

  const primary = input.archetypes[0];
  const subjectiveTheme = primary ? ARCHETYPE_AXIS[primary] : undefined;
  const subjectiveThemes = input.archetypes.map((a) => ARCHETYPE_AXIS[a]);

  const base = {
    budgetKnown: input.budgetKnown,
    dominant,
    subjectiveTheme,
    subjectiveThemes,
    excludeStrictSportCoupe,
    excludeElectricAsPrimary,
  };

  // Budget NON renseigné → axe budget (3 fourchettes), teinté par le critère.
  if (!input.budgetKnown) {
    return {
      ...base,
      dimension: 'budget',
      theme: dominant === 'none' ? 'none' : dominant,
      options: opts(BUDGET_LADDER[dominant], ['low', 'mid', 'high']),
    };
  }

  // Budget renseigné → axe d'arbitrage piloté par l'ARCHÉTYPE PRIMAIRE (spec a-2
  // §14.10.2). L'archétype ne contraint pas le segment (famille s'en charge) mais
  // définit l'axe + les dimensions subjectives. Les 3 options sont ordonnées par
  // score subjectif côté recommend (pickSubjectiveTrio).
  if (primary && subjectiveTheme) {
    const theme = subjectiveTheme;
    return {
      ...base,
      dimension: 'criterion',
      theme,
      options: opts(SUBJECTIVE_OPTIONS[theme], ['extreme', 'balanced', 'opposite']),
    };
  }

  // Aucun archétype (cas limite) → échelle de motorisation
  // (garage avec prise → électrique en option principale possible).
  return {
    ...base,
    dimension: 'criterion',
    theme: 'powertrain',
    options: hasSocket
      ? opts(PT_WITH_SOCKET, ['electric', 'hybrid', 'thermal'])
      : opts(PT_NO_SOCKET, ['hybrid', 'thermal', 'thermal']),
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// subjectiveAlignment — score d'alignement d'un véhicule sur un thème subjectif
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Score d'alignement d'un véhicule (via ses `subjective_scores`) sur un thème
 * d'axe. Plus haut = plus aligné avec l'archétype. SOURCE UNIQUE partagée par
 * le novice (`axisScore` dans recommend.ts) ET l'engine (`reorderAlignedFirst`
 * dans recommendation.ts, incrément 3). Heuristiques portées du tri novice.
 *
 * Retourne 0 si le véhicule n'a pas de `subjective_scores` (parité : aucun effet).
 */
export function subjectiveAlignment(
  theme: AxisTheme | string,
  s: SubjectiveScores | null | undefined,
): number {
  // La sportivité, le statut, etc. viennent des SIGNAUX SUBJECTIFS (driving_pleasure,
  // tags design/marque), JAMAIS de la carrosserie : un hard filter par segment raterait
  // les sportives non-coupé (M, CUPRA, AMG, Abarth, hot hatches). C'est tout l'intérêt
  // d'avoir des scores subjectifs.
  if (!s) return 0;
  const dt = (t: string): boolean => (s.design_tags ?? []).includes(t);
  const bc = (t: string): boolean => (s.brand_character_tags ?? []).includes(t);
  switch (theme) {
    case 'sport':
      return s.driving_pleasure_score + (dt('sporty') ? 2 : 0) + (bc('driving_performance') ? 2 : 0);
    case 'statut':
      return s.image_score + (dt('classic') ? 1.5 : 0) + (bc('raffinement_elegance') ? 2 : 0);
    case 'innovation':
      return (dt('modern') ? 3 : 0) + (bc('tech_innovation') ? 3 : 0) + s.eco_score * 0.3;
    case 'robustesse':
      return (dt('utilitarian') ? 3 : 0) + (bc('aventurier') ? 3 : 0);
    case 'sobriete':
      return -s.image_score + (dt('classic') ? 2 : 0) - (dt('sporty') ? 2 : 0)
        - (dt('modern') ? 1 : 0) - (dt('utilitarian') ? 1 : 0);
    case 'praticite':
      return (bc('pragmatique_fiable') ? 3 : 0) + s.comfort_score * 0.5;
    default:
      return 0;
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// relationshipAlignment — alignement Transport/Plaisir (lot parcours subjectif §4.1)
// ─────────────────────────────────────────────────────────────────────────────
/**
 * Score d'alignement de la réponse Transport/Plaisir sur un véhicule. Même idiome
 * additif que subjectiveAlignment ; lit les champs v2 de SubjectiveScores cités
 * par la spec §4.1. Retourne 0 si pas de réponse ou pas de subjective_scores
 * (parité : aucun effet).
 *
 * Magnitudes calquées sur subjectiveAlignment (ajustables) :
 *   « pondération forte » = +3 · « bonus » = +2 · « pénalisation légère » = -1.5.
 */
const REL_STRONG = 3;
const REL_BONUS = 2;
const REL_PENALTY = 1.5;

export function relationshipAlignment(
  rel: VehicleRelationship | null | undefined,
  s: SubjectiveScores | null | undefined,
): number {
  if (!rel || !s) return 0;
  const bc = (t: string): boolean => (s.brand_character_tags ?? []).includes(t);
  if (rel === 'transport') {
    let v = 0;
    // Pondération forte : tags pragmatique_fiable | raffinement_elegance.
    if (bc('pragmatique_fiable') || bc('raffinement_elegance')) v += REL_STRONG;
    // Bonus : confort raffiné >= 7.
    if (s.comfort_refined_score >= 7) v += REL_BONUS;
    // Pénalisation légère : caractère >= 8 (trop typé pour un simple outil).
    if (s.character_score >= 8) v -= REL_PENALTY;
    return v;
  }
  // rel === 'plaisir'
  let v = 0;
  // Pondération forte : engagement >= 7 OU caractère >= 7.
  if (s.engagement_score >= 7 || s.character_score >= 7) v += REL_STRONG;
  // Bonus : tags driving_performance | alternative_culturelle.
  if (bc('driving_performance') || bc('alternative_culturelle')) v += REL_BONUS;
  // Bonus : visuellement marquant (attention_grabber >= 6).
  if (s.attention_grabber_score >= 6) v += REL_BONUS;
  return v;
}
