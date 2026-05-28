/**
 * Store du parcours principal CarPIQ (Phase 3).
 *
 * Décision archi (2026-05-28) : store PARCOURS RICHE qui DÉRIVE le ScoringStateRef.
 * Raison : le moteur consomme un ScoringStateRef plat (10 champs, défauts sur null),
 * mais le parcours doit distinguer « pas répondu » de « répondu » pour piloter
 * ProgressBar / StepNav / divulgation progressive — info qu'un champ `null` ne porte
 * pas. La dérivation centralise aussi la règle §3.4 du contrat (awd → bodyMod),
 * évitant le piège silencieux de la synchro dispersée dans chaque CardChoice.
 *
 * Le store n'importe AUCUNE logique moteur (getBodySegs, getKm, KMM…). Il émet
 * les enums bruts ; toute conversion reste côté serveur via /api/recommend.
 *
 * Persistance : localStorage clé `carpiq_session` (spec annexe B §10).
 * Dépendance : @nanostores/vue (cohérence stack Vue 3 Phase 2, pas React).
 */

import { atom, computed } from 'nanostores';
import type { ScoringStateRef } from '@/lib/scoring';
import type {
  KmCategory,
  TripsCategory,
  Charging,
  Pref,
  Urban,
  AgeRange,
  DeptCode,
  BodySelection,
  BodyModifier,
  Country,
} from '@/lib/types';
import { translateBodyForEngine } from '@/stores/body-compat';

// ─────────────────────────────────────────────────────────────────────────────
// Modèle d'état du parcours (riche)
// ─────────────────────────────────────────────────────────────────────────────

/** Les 4 classes sémantiques, dans l'ordre de présentation. */
export type ClassId = 'budget' | 'usage' | 'vehicle' | 'context';
export const CLASS_ORDER: readonly ClassId[] = ['budget', 'usage', 'vehicle', 'context'] as const;

/**
 * Réponses brutes du parcours. Chaque champ est `undefined` tant que l'utilisateur
 * n'a rien renseigné (distinct de la valeur `null` que certains champs moteur
 * acceptent). `budget` reste undefined jusqu'au premier contact avec SliderBudget.
 */
export interface ParcoursAnswers {
  // Classe 1 — Budget & priorité
  budget?: number; // prix d'achat €, jamais une mensualité (contrat §4.1)
  pref?: Pref;
  // Classe 2 — Usage quotidien
  km?: KmCategory;
  trips?: TripsCategory;
  charging?: Charging;
  // Classe 3 — Type de véhicule (bases + modifiers mélangés, contrat §3)
  body?: BodySelection[];
  // Classe 4 — Contexte personnel
  urban?: Exclude<Urban, null>; // 'city' | 'rural' ; null = non renseigné via undefined
  age?: Exclude<AgeRange, null>;
  dept?: string;
}

/** Pays : hors questionnaire, vient du sélecteur i18n (contrat §0). */
export const $country = atom<Country>('fr');

/** L'état riche du parcours. */
export const $answers = atom<ParcoursAnswers>({});

/** Classe actuellement affichée (divulgation progressive). */
export const $currentClass = atom<ClassId>('budget');

// ─────────────────────────────────────────────────────────────────────────────
// Validité / complétude par classe (pour ProgressBar + StepNav)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Une classe est « complète » quand ses champs requis sont renseignés.
 * Choix produit : seul le budget (Classe 1) est strictement requis pour lancer
 * le moteur ; les autres ont des défauts moteur. Mais pour la PROGRESSION on
 * exige au moins une réponse par classe afin d'éviter qu'un utilisateur saute
 * tout. À ajuster selon UX souhaitée (cf. point ouvert plus bas).
 */
export function isClassComplete(a: ParcoursAnswers, c: ClassId): boolean {
  switch (c) {
    case 'budget':
      return typeof a.budget === 'number'; // pref optionnel
    case 'usage':
      return a.km !== undefined; // trips/charging optionnels (défauts moteur)
    case 'vehicle':
      return Array.isArray(a.body) && a.body.length > 0;
    case 'context':
      return a.urban !== undefined || a.age !== undefined || a.dept !== undefined;
  }
}

export const $progress = computed($answers, (a) => {
  const done = CLASS_ORDER.filter((c) => isClassComplete(a, c)).length;
  return { done, total: CLASS_ORDER.length, ratio: done / CLASS_ORDER.length };
});

/** Le parcours est-il prêt à être envoyé au moteur ? (budget seul est bloquant) */
export const $canSubmit = computed($answers, (a) => typeof a.budget === 'number');

// ─────────────────────────────────────────────────────────────────────────────
// Dérivation : ParcoursAnswers → ScoringStateRef (plat, pour le moteur)
// ─────────────────────────────────────────────────────────────────────────────

const BODY_MODIFIERS: readonly BodyModifier[] = ['suv', 'break', 'awd'];

/**
 * Construit le ScoringStateRef exact attendu par getRec.
 *
 * Points vérifiés contre le code Phase 1 :
 *  - `budget` requis non-null : défaut 25000 si jamais touché (cohérent moteur).
 *  - `bodyMod` (contrat §3.4) : DOIT contenir `awd` quand `awd` ∈ body, sinon
 *    wantsAWD() l'ignore silencieusement. On copie l'ensemble des modifiers
 *    présents dans body — harmless pour suv/break (que getBodySegs lit dans body),
 *    load-bearing pour awd.
 *  - `urban`/`age`/`dept` : le type inclut déjà null ; on mappe undefined → null.
 *  - On NE résout PAS les segments ici (getBodySegs reste côté moteur).
 */
export function toScoringStateRef(a: ParcoursAnswers): ScoringStateRef {
  // body BRUT = choix utilisateur (conservé dans $answers pour affichage).
  // body MOTEUR = traduit vers ce que getBodySegs sait résoudre (option C).
  const rawBody: BodySelection[] = a.body ?? [];
  const body = translateBodyForEngine(rawBody);
  const bodyMod = body.filter((b): b is BodyModifier =>
    (BODY_MODIFIERS as readonly string[]).includes(b),
  );

  return {
    budget: a.budget ?? 25000,
    km: a.km ?? null,
    trips: a.trips ?? null,
    charging: a.charging ?? null,
    body,
    bodyMod: bodyMod.length ? bodyMod : null,
    pref: a.pref ?? null,
    urban: a.urban ?? null,
    age: a.age ?? null,
    dept: (a.dept as DeptCode) ?? null,
  };
}

export const $scoringStateRef = computed($answers, toScoringStateRef);

// ─────────────────────────────────────────────────────────────────────────────
// Mutations (appelées par les composants)
// ─────────────────────────────────────────────────────────────────────────────

export function setAnswer<K extends keyof ParcoursAnswers>(
  key: K,
  value: ParcoursAnswers[K],
): void {
  $answers.set({ ...$answers.get(), [key]: value });
  persist();
}

/** Toggle d'une sélection body (base ou modifier) pour CardChoice multi Classe 3. */
export function toggleBody(sel: BodySelection): void {
  const cur = $answers.get().body ?? [];
  const next = cur.includes(sel) ? cur.filter((b) => b !== sel) : [...cur, sel];
  setAnswer('body', next);
}

/** Peut-on avancer depuis la classe courante ? (linéaire strict : classe complète) */
export const $canAdvance = computed([$answers, $currentClass], (a, c) =>
  isClassComplete(a, c),
);

/**
 * Une classe est ATTEIGNABLE si toutes les classes qui la précèdent sont
 * complètes (navigation linéaire stricte). La classe courante et toute classe
 * antérieure restent toujours atteignables (retour arrière libre).
 */
export function isClassReachable(a: ParcoursAnswers, target: ClassId): boolean {
  const ti = CLASS_ORDER.indexOf(target);
  for (let i = 0; i < ti; i++) {
    if (!isClassComplete(a, CLASS_ORDER[i])) return false;
  }
  return true;
}

export function goToClass(c: ClassId): void {
  // Linéaire strict : on ne saute vers une classe que si elle est atteignable.
  if (isClassReachable($answers.get(), c)) $currentClass.set(c);
}

export function nextClass(): void {
  const i = CLASS_ORDER.indexOf($currentClass.get());
  // N'avance que si la classe courante est complète.
  if (i < CLASS_ORDER.length - 1 && isClassComplete($answers.get(), CLASS_ORDER[i])) {
    $currentClass.set(CLASS_ORDER[i + 1]);
  }
}

export function prevClass(): void {
  const i = CLASS_ORDER.indexOf($currentClass.get());
  if (i > 0) $currentClass.set(CLASS_ORDER[i - 1]); // retour toujours libre
}

// ─────────────────────────────────────────────────────────────────────────────
// Persistance localStorage (clé `carpiq_session`, spec annexe B §10)
// ─────────────────────────────────────────────────────────────────────────────

const STORAGE_KEY = 'carpiq_session';

interface PersistedSession {
  answers: ParcoursAnswers;
  currentClass: ClassId;
  country: Country;
  v: 1; // version de schéma, pour migration future
}

function persist(): void {
  if (typeof localStorage === 'undefined') return; // SSR-safe
  const payload: PersistedSession = {
    answers: $answers.get(),
    currentClass: $currentClass.get(),
    country: $country.get(),
    v: 1,
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    /* quota / mode privé : on ignore, le parcours reste fonctionnel en mémoire */
  }
}

/** À appeler au montage de la première page parcours (client only). */
export function hydrate(): void {
  if (typeof localStorage === 'undefined') return;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as PersistedSession;
    if (parsed.v !== 1) return; // schéma incompatible : repart de zéro
    $answers.set(parsed.answers ?? {});
    $currentClass.set(parsed.currentClass ?? 'budget');
    if (parsed.country) $country.set(parsed.country);
  } catch {
    /* JSON corrompu : on ignore */
  }
}

export function resetParcours(): void {
  $answers.set({});
  $currentClass.set('budget');
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  }
}
