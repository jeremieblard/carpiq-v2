/**
 * novice-mapping.ts — couche de traduction « variantes novices → moteur ».
 *
 * Approche UNIFIÉE (annexe A §14, réécrite) : pas de parcours séparé. Le profil
 * novice (déterminé en Classe 1 via « Je ne sais pas ») change le CONTENU des
 * classes 2/3/4. Cette couche traduit ces saisies novices en enums moteur
 * EXISTANTS (port §14.5 / §9.4). Aucun ajout moteur.
 *
 * Sortie en représentation UX (`bodyTypes: BodyTypeUX[]`, km/trips/charging/pref)
 * → réutilise `toScoringStateRef`→`bodyTypesToEngine` (un seul chemin moteur).
 */

import type { KmCategory, TripsCategory, Charging, Pref, BodySelection, Segment } from '@/lib/types';
import { bodyTypesToEngine } from '@/stores/body-compat';
import { getBodySegs } from '@/lib/body-segments';
import type { BodyTypeUX } from '@/stores/choice-defs';

// ── Saisies novices par classe (langage utilisateur, §8.6/§9.4/§10.5) ─────────

/** Classe 2 — usage quotidien (sélection unique). */
export type NoviceUsage = 'occasional' | 'regular' | 'intensive';

/** Classe 3 — archétypes émotionnels V1 (multi 1-2). */
export type NoviceArchetype =
  | 'sportif'
  | 'elegant'
  | 'moderne'
  | 'robuste'
  | 'epure'
  | 'pratique';

/** Classe 3 — vie de famille (sélection unique). */
export type NoviceFamily = 'solo' | 'family' | 'large';

/** Classe 4 — contraintes pratiques (multi, optionnel). */
export type NoviceConstraint =
  | 'easy_park'
  | 'charging_socket'
  | 'bulky_cargo'
  | 'ecology'
  | 'long_autonomy';

export interface NoviceInputs {
  usage?: NoviceUsage;
  archetypes: readonly NoviceArchetype[];
  family?: NoviceFamily;
  constraints: readonly NoviceConstraint[];
}

export interface NoviceMappedCriteria {
  km: KmCategory;
  trips: TripsCategory;
  charging: Charging;
  pref: Pref;
  bodyTypes: BodyTypeUX[];
}

// ── Classe 2 : usage → km + trajets (§14.5) ──────────────────────────────────
const USAGE_TO_KM: Record<NoviceUsage, KmCategory> = {
  occasional: 'u10',
  regular: 'm20',
  intensive: 'o35',
};
const USAGE_TO_TRIPS: Record<NoviceUsage, TripsCategory> = {
  occasional: 'short',
  regular: 'mixed',
  intensive: 'long',
};

// ── Classe 3 : archétypes → segments UX + indice priorité/recharge (§9.4) ─────
interface ArchetypeMap {
  segments: readonly BodyTypeUX[];
  pref?: Pref; // indice de priorité (sport/premium/eco) ; undefined = neutre
  electric?: boolean; // Moderne high-tech → BEV/PHEV privilégiés
}
const ARCHETYPE: Record<NoviceArchetype, ArchetypeMap> = {
  sportif: { segments: ['coupe', 'berline', 'compact'], pref: 'sport' },
  elegant: { segments: ['berline', 'compact'], pref: 'premium' },
  moderne: { segments: [], pref: 'eco', electric: true }, // style transverse → recharge/éco
  robuste: { segments: ['suv_urbain', 'suv_familial'] },
  epure: { segments: ['compact', 'citadine'] },
  pratique: { segments: ['suv_familial', 'break', 'monospace'] },
};

// ── Classe 3 : famille → segments UX (contrainte de taille, §14.5) ───────────
// ⚠ Déviation spec assumée (demande Jeremie 2026-06-03) : « Avec ma famille »
// exclut désormais les petites (compact/citadine), et « Grande famille » se
// resserre sur grand SUV / monospace. La distinction fine 5008-vs-3008 (nb de
// places + coffre) nécessite un champ dimensionnel non présent dans le catalogue
// → filtre dimensionnel à ajouter ultérieurement (TODO seats).
const FAMILY_TO_BODY: Record<NoviceFamily, readonly BodyTypeUX[]> = {
  // Table spec annexe-a (maj 2026-06) §famille→segment. L'archétype NE contraint
  // PAS le segment : la taille vient UNIQUEMENT de la famille (+ contraintes).
  solo: ['citadine', 'compact', 'coupe', 'berline', 'suv_urbain'], // small, compact, coupe_sport, berline, suv_urban
  family: ['suv_urbain', 'suv_familial', 'break', 'berline', 'monospace'], // suv_urban, suv_family, break, berline, mono (compact EXCLU, spec a-2)
  large: ['suv_familial', 'monospace', 'break'], // suv_family, mono, break
};

// « Grande famille 4+ » : bucket = FUSION des segments « famille » + « grande
// famille » (la question famille ayant été retirée du parcours novice, cette
// contrainte définit seule le bucket grande-famille — demande Jeremie 2026-06).
export const BULKY_BODY: readonly BodyTypeUX[] = [
  ...new Set<BodyTypeUX>([...FAMILY_TO_BODY.family, ...FAMILY_TO_BODY.large]),
];

const TRIPS_ORDER: readonly TripsCategory[] = ['short', 'mixed', 'long', 'vlong'];
export function maxTrips(a: TripsCategory, b: TripsCategory): TripsCategory {
  return TRIPS_ORDER.indexOf(a) >= TRIPS_ORDER.indexOf(b) ? a : b;
}
function uniq<T>(xs: readonly T[]): T[] {
  return [...new Set(xs)];
}

/**
 * Traduit les saisies novices (§14.5 / §9.4) en critères techniques.
 *
 * Combinaisons / conflits assumés (la spec ne tranche pas tout) :
 *  - Segments : on combine archétype × famille. La famille = contrainte de TAILLE
 *    (dure), l'archétype = STYLE (souple). On prend l'intersection ; si elle est
 *    vide (ex. Sportif + Grande famille), la taille l'emporte → segments famille
 *    (+ archétypes sans segment comme « Moderne » n'ajoutent rien aux segments).
 *  - Priorité : eco (Moderne ou contrainte écologie) > premium (Élégant) >
 *    sport (Sportif) > défaut `ratio`.
 *  - Recharge : prise garage OU archétype Moderne → `socket` ; sinon `no`.
 *  - Trajets : usage de base, relevé à `long` si « autonomie longs trajets ».
 */
export function mapNoviceToCriteria(input: NoviceInputs): NoviceMappedCriteria {
  const c = new Set(input.constraints);
  const archs = input.archetypes;

  // Kilométrage + trajets (usage ; défauts médians si non renseigné).
  const km: KmCategory = input.usage ? USAGE_TO_KM[input.usage] : 'm20';
  let trips: TripsCategory = input.usage ? USAGE_TO_TRIPS[input.usage] : 'mixed';
  if (c.has('long_autonomy')) trips = maxTrips(trips, 'long');

  // Recharge.
  const electricArch = archs.some((a) => ARCHETYPE[a].electric);
  const charging: Charging = c.has('charging_socket') || electricArch ? 'socket' : 'no';

  // Priorité (précédence : éco > premium > sport > ratio).
  const archPrefs = new Set(archs.map((a) => ARCHETYPE[a].pref).filter(Boolean) as Pref[]);
  // L'archétype PRIMAIRE (1er sélectionné) pilote la priorité, pour rester
  // cohérent avec l'axe de la page résultats (lui aussi piloté par archetypes[0]).
  // La contrainte « écologie » explicite reste prioritaire.
  const primaryPref = archs.length ? ARCHETYPE[archs[0]].pref : undefined;
  let pref: Pref = 'ratio';
  if (c.has('ecology')) pref = 'eco';
  else if (primaryPref) pref = primaryPref;
  else if (archPrefs.has('eco')) pref = 'eco';
  else if (archPrefs.has('premium')) pref = 'premium';
  else if (archPrefs.has('sport')) pref = 'sport';

  // Segments : déterminés UNIQUEMENT par la famille (taille) + contraintes pratiques.
  // §spec maj : l'archétype N'IMPOSE PAS de segment — il pilotera l'axe + le subjectif
  // (incréments 2/3). Famille non renseignée → aucune contrainte (= []).
  let bodyTypes: BodyTypeUX[] = input.family ? [...FAMILY_TO_BODY[input.family]] : [];
  if (c.has('bulky_cargo')) bodyTypes = uniq([...bodyTypes, ...BULKY_BODY]);

  return { km, trips, charging, pref, bodyTypes };
}

// ─────────────────────────────────────────────────────────────────────────────
// Multi-forme novice (§14.10 maj) — découpage par forme pour éviter le collapse
// SUV de getBodySegs sur un body mixte (ex. famille = SUV + berline + break).
// ─────────────────────────────────────────────────────────────────────────────

/** Types UX « SUV » : mélangés à des formes non-SUV, ils provoquent le collapse
 *  de getBodySegs (tout devient SUV). On les isole donc dans leur propre groupe. */
const SUV_UX: readonly BodyTypeUX[] = ['suv_urbain', 'suv_familial'];

/**
 * Découpe les bodyTypes UX en GROUPES DE FORME résolubles sans collapse : un groupe
 * SUV + un groupe non-SUV (berline/break/citadine…). Chaque groupe est un body
 * moteur prêt pour un appel /recommend. 1 seul groupe si pas de mélange → mono-appel.
 */
export function noviceShapeGroupBodies(
  bodyTypes: readonly BodyTypeUX[],
): BodySelection[][] {
  if (!bodyTypes.length) return [];
  const suv = bodyTypes.filter((t) => SUV_UX.includes(t));
  const other = bodyTypes.filter((t) => !SUV_UX.includes(t));
  const groups: BodySelection[][] = [];
  if (suv.length) groups.push(bodyTypesToEngine(suv));
  if (other.length) {
    const body = bodyTypesToEngine(other);
    // monospace atteint mono/minivan via la base additive 'mono' (isolée du technique :
    // bodyTypesToEngine reste inchangé, seul ce helper novice émet 'mono').
    if (other.includes('monospace') && !body.includes('mono')) body.push('mono');
    groups.push(body);
  }
  return groups.length ? groups : [bodyTypesToEngine(bodyTypes)];
}

/**
 * Union des segments réellement atteignables, calculée FORME PAR FORME (sans le
 * collapse SUV). Sert au filtrage body-aware de la sélection novice quand le profil
 * agrège plusieurs formes. NB : `monospace` ne mappe pas encore vers `mono`
 * (BodyBase n'a pas de base van) → mono atteignable seulement après l'additif moteur.
 */
export function noviceUnionSegs(bodyTypes: readonly BodyTypeUX[]): Segment[] {
  const segs = noviceShapeGroupBodies(bodyTypes).flatMap((g) => getBodySegs(g));
  return uniq(segs);
}
