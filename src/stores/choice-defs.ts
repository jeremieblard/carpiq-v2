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
  { value: 'sport', labelKey: 'parcours.pref.sport.title', hintKey: 'parcours.pref.sport.hint' },
  { value: 'eco', labelKey: 'parcours.pref.eco.title', hintKey: 'parcours.pref.eco.hint' },
  { value: 'family', labelKey: 'parcours.pref.family.title', hintKey: 'parcours.pref.family.hint' },
] as const;

// ── Classe 2 — usage (km, trips, charging) ───────────────────────────────────
export const KM_CHOICES: readonly ChoiceDef<KmCategory>[] = [
  { value: 'u10', labelKey: 'parcours.km.u10.title', hintKey: 'parcours.km.u10.hint' },
  { value: 'm20', labelKey: 'parcours.km.m20.title', hintKey: 'parcours.km.m20.hint' },
  { value: 'm35', labelKey: 'parcours.km.m35.title', hintKey: 'parcours.km.m35.hint' },
  { value: 'o35', labelKey: 'parcours.km.o35.title', hintKey: 'parcours.km.o35.hint' },
] as const;

export const TRIPS_CHOICES: readonly ChoiceDef<TripsCategory>[] = [
  { value: 'short', labelKey: 'parcours.trips.short.title', hintKey: 'parcours.trips.short.hint' },
  { value: 'mixed', labelKey: 'parcours.trips.mixed.title', hintKey: 'parcours.trips.mixed.hint' },
  { value: 'long', labelKey: 'parcours.trips.long.title', hintKey: 'parcours.trips.long.hint' },
  { value: 'vlong', labelKey: 'parcours.trips.vlong.title', hintKey: 'parcours.trips.vlong.hint' },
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
