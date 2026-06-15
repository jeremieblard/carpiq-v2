/**
 * Définitions des choix du parcours (Classes 1, 2, 4).
 *
 * Source unique reliant chaque champ du store à ses `value` enum moteur et aux
 * clés i18n de libellé. Les pages consomment ceci pour alimenter CardChoiceSingle.
 *
 * RÈGLE : `value` = enum exact du moteur (types.ts). `labelKey`/`hintKey` =
 * chemins i18n à résoudre via useT(lang) dans fr.ts/en.ts. Le composant n'émet
 * que la value ; le libellé est traduit à l'affichage.
 *
 * Valeurs vérifiées contre types.ts le 2026-05-28 :
 *   Pref     : cost ratio premium sport eco family
 *   KmCategory: u10 m20 m35 o35
 *   Trips    : short mixed long vlong
 *   Charging : no maybe socket
 *   Urban    : city rural   (null = non répondu)
 *   AgeRange : u22 u26 u30 30 40 45 60 70
 */

import type {
  Pref,
  KmCategory,
  TripsCategory,
  Charging,
} from '@/lib/types';
import type { OriginCountry } from '@/lib/origin';

export interface ChoiceDef<V extends string> {
  value: V;
  labelKey: string;
  hintKey?: string;
}

// ── Classe 1 — priorité (pref) ───────────────────────────────────────────────
export const PREF_CHOICES: readonly ChoiceDef<Pref>[] = [
  { value: 'cost', labelKey: 'parcours.pref.cost.title', hintKey: 'parcours.pref.cost.hint' },
  { value: 'ratio', labelKey: 'parcours.pref.ratio.title', hintKey: 'parcours.pref.ratio.hint' },
  { value: 'premium', labelKey: 'parcours.pref.premium.title', hintKey: 'parcours.pref.premium.hint' },
] as const;

// ── Classe 2 — usage (km, trips, charging) ───────────────────────────────────
export const KM_CHOICES: readonly ChoiceDef<KmCategory>[] = [
  { value: 'u10', labelKey: 'parcours.km.u10.title', hintKey: 'parcours.km.u10.hint' },
  { value: 'm20', labelKey: 'parcours.km.m20.title', hintKey: 'parcours.km.m20.hint' },
  { value: 'm35', labelKey: 'parcours.km.m35.title', hintKey: 'parcours.km.m35.hint' },
] as const;

export const TRIPS_CHOICES: readonly ChoiceDef<TripsCategory>[] = [
  { value: 'short', labelKey: 'parcours.trips.short.title', hintKey: 'parcours.trips.short.hint' },
  { value: 'mixed', labelKey: 'parcours.trips.mixed.title', hintKey: 'parcours.trips.mixed.hint' },
  { value: 'long', labelKey: 'parcours.trips.long.title', hintKey: 'parcours.trips.long.hint' },
] as const;

export const CHARGING_CHOICES: readonly ChoiceDef<Charging>[] = [
  { value: 'no', labelKey: 'parcours.charging.no.title', hintKey: 'parcours.charging.no.hint' },
  { value: 'maybe', labelKey: 'parcours.charging.maybe.title', hintKey: 'parcours.charging.maybe.hint' },
  { value: 'socket', labelKey: 'parcours.charging.socket.title', hintKey: 'parcours.charging.socket.hint' },
] as const;

// ── Classe 4 — contexte (urban, age ; dept = Input libre, pas ici) ───────────
// urban : 'city' | 'rural' (null = non répondu → géré par désélection)
export const URBAN_CHOICES: readonly ChoiceDef<'city' | 'rural'>[] = [
  { value: 'city', labelKey: 'parcours.urban.city.title', hintKey: 'parcours.urban.city.hint' },
  { value: 'rural', labelKey: 'parcours.urban.rural.title', hintKey: 'parcours.urban.rural.hint' },
] as const;

// age : 8 tranches (libellés humains via i18n)
export const AGE_CHOICES: readonly ChoiceDef<'u22' | 'u26' | 'u30' | '30' | '40' | '45' | '60' | '70'>[] = [
  { value: 'u22', labelKey: 'parcours.age.u22.title' },
  { value: 'u26', labelKey: 'parcours.age.u26.title' },
  { value: 'u30', labelKey: 'parcours.age.u30.title' },
  { value: '30', labelKey: 'parcours.age.30.title' },
  { value: '40', labelKey: 'parcours.age.40.title' },
  { value: '45', labelKey: 'parcours.age.45.title' },
  { value: '60', labelKey: 'parcours.age.60.title' },
  { value: '70', labelKey: 'parcours.age.70.title' },
] as const;

// ─────────────────────────────────────────────────────────────────────────────
// SPEC ANNEXE A — définitions conformes à la spec UX (à partir du 2026-05-28).
// Ces définitions remplacent l'usage des bases brutes côté UI : la spec présente
// 8 types de carrosserie pré-combinés (Classe 3) et 4 tranches d'âge (Classe 4),
// puis on dérive vers les enums moteur via body-compat / age-compat.
// ─────────────────────────────────────────────────────────────────────────────

/** 7 types de carrosserie alignés V1 v64.0.4 (lignes 6524-6535).
 *  V2 raffinement 2026-05-29 : ajout de `compact` (= « Compacte » V1 b_compact,
 *  distincte de `berline` saloon V2) ; retrait de `tous` (V1 n'a pas de choix
 *  « pas de préférence » — laisser l'utilisateur ne rien cocher est équivalent
 *  et plus honnête). Multi-sélection max 3. */
export type BodyTypeUX =
  | 'citadine' | 'compact' | 'berline' | 'break' | 'suv_urbain'
  | 'suv_familial' | 'coupe' | 'monospace';

export interface BodyTypeDef {
  value: BodyTypeUX;
  labelKey: string;
  hintKey: string;
  /** Nom de fichier silhouette (archétype) sous illustrations/guide-me/archetypes/. */
  silhouette: string;
}

export const BODY_TYPE_CHOICES: readonly BodyTypeDef[] = [
  { value: 'citadine',     labelKey: 'parcours.bodytype.citadine.title',     hintKey: 'parcours.bodytype.citadine.hint',     silhouette: 'archetype-epure' },
  { value: 'compact',      labelKey: 'parcours.bodytype.compact.title',      hintKey: 'parcours.bodytype.compact.hint',      silhouette: 'archetype-moderne' },
  { value: 'berline',      labelKey: 'parcours.bodytype.berline.title',      hintKey: 'parcours.bodytype.berline.hint',      silhouette: 'archetype-elegant' },
  { value: 'break',        labelKey: 'parcours.bodytype.break.title',        hintKey: 'parcours.bodytype.break.hint',        silhouette: 'archetype-familial' },
  { value: 'suv_urbain',   labelKey: 'parcours.bodytype.suv_urbain.title',   hintKey: 'parcours.bodytype.suv_urbain.hint',   silhouette: 'archetype-moderne' },
  { value: 'suv_familial', labelKey: 'parcours.bodytype.suv_familial.title', hintKey: 'parcours.bodytype.suv_familial.hint', silhouette: 'archetype-robuste' },
  { value: 'coupe',        labelKey: 'parcours.bodytype.coupe.title',        hintKey: 'parcours.bodytype.coupe.hint',        silhouette: 'archetype-sportif' },
  { value: 'monospace',    labelKey: 'parcours.bodytype.monospace.title',    hintKey: 'parcours.bodytype.monospace.hint',    silhouette: 'archetype-familial' },
] as const;

/** Modificateurs (toggles) de la Classe 3, affichage conditionnel (annexe A §9.3). */
export const MODIFIER_CHOICES: readonly ChoiceDef<'awd' | 'break'>[] = [
  { value: 'awd', labelKey: 'parcours.mod.awd', hintKey: 'parcours.mod.awd_hint' },
  { value: 'break', labelKey: 'parcours.mod.break', hintKey: 'parcours.mod.break_hint' },
] as const;

/** 7 pays cibles (Classe 4, annexe A §10.3). value = Country enum moteur. */
export const COUNTRY_CHOICES: readonly ChoiceDef<'ch' | 'fr' | 'de' | 'be' | 'nl' | 'it' | 'es'>[] = [
  { value: 'ch', labelKey: 'parcours.country.ch' },
  { value: 'fr', labelKey: 'parcours.country.fr' },
  { value: 'de', labelKey: 'parcours.country.de' },
  { value: 'be', labelKey: 'parcours.country.be' },
  { value: 'nl', labelKey: 'parcours.country.nl' },
  { value: 'it', labelKey: 'parcours.country.it' },
  { value: 'es', labelKey: 'parcours.country.es' },
] as const;

/** 4 tranches d'âge de la spec (annexe A §10.3). value = clé UX, dérivée vers AgeRange. */
export type AgeBandUX = 'u25' | '25_40' | '40_65' | 'o65';
export const AGE_BAND_CHOICES: readonly ChoiceDef<AgeBandUX>[] = [
  { value: 'u25', labelKey: 'parcours.ageband.u25.title' },
  { value: '25_40', labelKey: 'parcours.ageband.25_40.title' },
  { value: '40_65', labelKey: 'parcours.ageband.40_65.title' },
  { value: 'o65', labelKey: 'parcours.ageband.o65.title' },
] as const;

// ─────────────────────────────────────────────────────────────────────────────
// SPEC §10 — région conditionnelle par pays (2026-05-28).
// Le moteur n'a de modulateur régional QUE pour FR (départements), CH (cantons),
// DE (Länder). Les autres pays → moyenne nationale (pas de sélecteur).
// value = clé EXACTE attendue par REGION_INS_* (vérifié dans insurance-data).
// ─────────────────────────────────────────────────────────────────────────────

export interface RegionDef {
  value: string; // clé moteur (dept FR / canton CH / land DE)
  label: string; // libellé affiché (pas d'i18n : noms propres identiques FR/EN)
}

/** Cantons suisses (26) — clés REGION_INS_CH. */
export const REGIONS_CH: readonly RegionDef[] = [
  { value: 'ZH', label: 'Zurich' }, { value: 'BE', label: 'Berne' }, { value: 'LU', label: 'Lucerne' },
  { value: 'UR', label: 'Uri' }, { value: 'SZ', label: 'Schwytz' }, { value: 'OW', label: 'Obwald' },
  { value: 'NW', label: 'Nidwald' }, { value: 'GL', label: 'Glaris' }, { value: 'ZG', label: 'Zoug' },
  { value: 'FR', label: 'Fribourg' }, { value: 'SO', label: 'Soleure' }, { value: 'BS', label: 'Bâle-Ville' },
  { value: 'BL', label: 'Bâle-Campagne' }, { value: 'SH', label: 'Schaffhouse' }, { value: 'AR', label: 'Appenzell Rh.-Ext.' },
  { value: 'AI', label: 'Appenzell Rh.-Int.' }, { value: 'SG', label: 'Saint-Gall' }, { value: 'GR', label: 'Grisons' },
  { value: 'AG', label: 'Argovie' }, { value: 'TG', label: 'Thurgovie' }, { value: 'TI', label: 'Tessin' },
  { value: 'VD', label: 'Vaud' }, { value: 'VS', label: 'Valais' }, { value: 'NE', label: 'Neuchâtel' },
  { value: 'GE', label: 'Genève' }, { value: 'JU', label: 'Jura' },
] as const;

/** Länder allemands (16) — clés REGION_INS_DE. */
export const REGIONS_DE: readonly RegionDef[] = [
  { value: 'BW', label: 'Bade-Wurtemberg' }, { value: 'Bayern', label: 'Bavière' }, { value: 'Berlin', label: 'Berlin' },
  { value: 'Brandenburg', label: 'Brandebourg' }, { value: 'Bremen', label: 'Brême' }, { value: 'Hamburg', label: 'Hambourg' },
  { value: 'Hessen', label: 'Hesse' }, { value: 'Mecklenburg', label: 'Mecklembourg-P.-Occ.' }, { value: 'NRW', label: 'Rhénanie-du-N.-Westphalie' },
  { value: 'Niedersachsen', label: 'Basse-Saxe' }, { value: 'Rheinland-Pfalz', label: 'Rhénanie-Palatinat' }, { value: 'Saarland', label: 'Sarre' },
  { value: 'Sachsen', label: 'Saxe' }, { value: 'Sachsen-Anhalt', label: 'Saxe-Anhalt' }, { value: 'Schleswig-Holstein', label: 'Schleswig-Holstein' },
  { value: 'Thüringen', label: 'Thuringe' },
] as const;

/** Pays ayant un sélecteur de région (les autres → moyenne nationale). */
export type RegionCountry = 'fr' | 'ch' | 'de';
export function hasRegionSelector(country: string): country is RegionCountry {
  return country === 'fr' || country === 'ch' || country === 'de';
}

// ─────────────────────────────────────────────────────────────────────────────
// VARIANTES NOVICES (approche unifiée §14) — Classes 2/3/4.
// Définitions consommées par les variantes novices ; les `value` sont les enums
// UX de novice-mapping.ts, traduits vers le moteur par mapNoviceToCriteria.
// ─────────────────────────────────────────────────────────────────────────────
import type {
  NoviceUsage,
  NoviceArchetype,
  NoviceFamily,
  NoviceConstraint,
} from '@/lib/novice-mapping';

/** Classe 2 novice — usage en langage concret (§8.6). */
export const NOVICE_USAGE_CHOICES: readonly ChoiceDef<NoviceUsage>[] = [
  { value: 'occasional', labelKey: 'parcours.nv.usage.occasional.title', hintKey: 'parcours.nv.usage.occasional.hint' },
  { value: 'regular', labelKey: 'parcours.nv.usage.regular.title', hintKey: 'parcours.nv.usage.regular.hint' },
  { value: 'intensive', labelKey: 'parcours.nv.usage.intensive.title', hintKey: 'parcours.nv.usage.intensive.hint' },
] as const;

/** Classe 3 novice — archétypes émotionnels V1 (§9.4). Multi-sélection 1-2.
 *  `illustration` = nom de fichier sous illustrations/guide-me/archetypes/
 *  (⚠ « pratique » → fichier `archetype-familial`). */
export interface ArchetypeDef {
  value: NoviceArchetype;
  labelKey: string;
  hintKey: string;
  illustration: string;
}
export const ARCHETYPE_CHOICES: readonly ArchetypeDef[] = [
  { value: 'sportif',  labelKey: 'parcours.nv.archetype.sportif.title',  hintKey: 'parcours.nv.archetype.sportif.hint',  illustration: 'archetype-sportif' },
  { value: 'elegant',  labelKey: 'parcours.nv.archetype.elegant.title',  hintKey: 'parcours.nv.archetype.elegant.hint',  illustration: 'archetype-elegant' },
  { value: 'moderne',  labelKey: 'parcours.nv.archetype.moderne.title',  hintKey: 'parcours.nv.archetype.moderne.hint',  illustration: 'archetype-moderne' },
  { value: 'robuste',  labelKey: 'parcours.nv.archetype.robuste.title',  hintKey: 'parcours.nv.archetype.robuste.hint',  illustration: 'archetype-robuste' },
  { value: 'epure',    labelKey: 'parcours.nv.archetype.epure.title',    hintKey: 'parcours.nv.archetype.epure.hint',    illustration: 'archetype-epure' },
  { value: 'pratique', labelKey: 'parcours.nv.archetype.pratique.title', hintKey: 'parcours.nv.archetype.pratique.hint', illustration: 'archetype-familial' },
] as const;

/** Classe 3 novice — question famille (§9.4). Sélection unique. */
export const NOVICE_FAMILY_CHOICES: readonly ChoiceDef<NoviceFamily>[] = [
  { value: 'solo', labelKey: 'parcours.nv.family.solo.title', hintKey: 'parcours.nv.family.solo.hint' },
  { value: 'family', labelKey: 'parcours.nv.family.family.title', hintKey: 'parcours.nv.family.family.hint' },
  { value: 'large', labelKey: 'parcours.nv.family.large.title', hintKey: 'parcours.nv.family.large.hint' },
] as const;

/** Classe 4 novice — contraintes pratiques (§10.5). Multi-sélection optionnelle. */
export const NOVICE_CONSTRAINT_CHOICES: readonly ChoiceDef<NoviceConstraint>[] = [
  { value: 'easy_park', labelKey: 'parcours.nv.constraint.easy_park' },
  { value: 'bulky_cargo', labelKey: 'parcours.nv.constraint.bulky_cargo' },
  { value: 'charging_socket', labelKey: 'parcours.nv.constraint.charging_socket' },
  { value: 'ecology', labelKey: 'parcours.nv.constraint.ecology' },
  { value: 'long_autonomy', labelKey: 'parcours.nv.constraint.long_autonomy' },
] as const;

// ── Classe 4 contexte — préférence pays constructeur (optionnel) ─────────────
export const ORIGIN_CHOICES: readonly ChoiceDef<OriginCountry>[] = [
  { value: 'fr', labelKey: 'parcours.origin.fr' },
  { value: 'de', labelKey: 'parcours.origin.de' },
  { value: 'it', labelKey: 'parcours.origin.it' },
  { value: 'se', labelKey: 'parcours.origin.se' },
  { value: 'es', labelKey: 'parcours.origin.es' },
  { value: 'gb', labelKey: 'parcours.origin.gb' },
  { value: 'jp', labelKey: 'parcours.origin.jp' },
  { value: 'kr', labelKey: 'parcours.origin.kr' },
  { value: 'us', labelKey: 'parcours.origin.us' },
  { value: 'cn', labelKey: 'parcours.origin.cn' },
] as const;
