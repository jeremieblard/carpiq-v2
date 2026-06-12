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
  VehicleRelationship,
  Urban,
  AgeRange,
  DeptCode,
  BodySelection,
  BodyModifier,
  Country,
} from '@/lib/types';
import { translateBodyForEngine, bodyTypesToEngine, ageBandToEngine } from '@/stores/body-compat';
import type { BodyTypeUX, AgeBandUX } from '@/stores/choice-defs';
import type {
  NoviceUsage,
  NoviceArchetype,
  NoviceFamily,
  NoviceConstraint,
} from '@/lib/novice-mapping';
import { mapNoviceToCriteria, noviceShapeGroupBodies, noviceUnionSegs, maxTrips, BULKY_BODY } from '@/lib/novice-mapping';
import type { OriginCountry } from '@/lib/origin';
import { detectCountry } from '@/lib/country';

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
  budget?: number | null; // prix d'achat €, jamais une mensualité (contrat §4.1).
  // 3 états (§7.5 maj) : number = renseigné ; undefined = non touché (→ défaut
  // 25000) ; null = "Je ne sais pas mon budget" explicite (→ mode découverte §11.13).
  pref?: Pref;
  // Classe 2 — Usage quotidien
  km?: KmCategory;
  trips?: TripsCategory;
  charging?: Charging;
  // Classe 3 — Type de véhicule
  //  - bodyTypes : 8 types UX spec (annexe A §9.3), multi-sélection max 3
  //  - modifiers : toggles conditionnels (awd, break)
  //  - body : (legacy/dérivé) BodySelection brut, conservé pour compat tests
  bodyTypes?: BodyTypeUX[];
  modifiers?: ('awd' | 'break')[];
  body?: BodySelection[];
  vehicle_relationship?: VehicleRelationship; // Classe 3 — Transport/Plaisir (§2.4)
  // Classe 4 — Contexte personnel (spec : pays + âge)
  country?: Country;
  ageBand?: AgeBandUX;
  // (urban/dept : hors écran spec ; dérivés/optionnels pour le moteur)
  urban?: Exclude<Urban, null>;
  age?: Exclude<AgeRange, null>;
  dept?: string;
  // ── Saisies novices (approche unifiée §14) — brutes, traduites en critères
  //    moteur par mapNoviceToCriteria. Renseignées quand $entryMode === 'novice'.
  nvUsage?: NoviceUsage; // Classe 2 novice (§8.6)
  nvArchetypes?: NoviceArchetype[]; // Classe 3 novice — archétypes (1-2, §9.4)
  nvFamily?: NoviceFamily; // Classe 3 novice — famille (§9.4)
  nvConstraints?: NoviceConstraint[]; // Classe 4 novice — contraintes (§10.5)
  originPrefs?: OriginCountry[]; // Classe 4 contexte — preference pays constructeur (optionnel)
}

/** Pays : hors questionnaire, vient du sélecteur i18n (contrat §0). */
export const $country = atom<Country>('fr');

/** L'état riche du parcours. */
export const $answers = atom<ParcoursAnswers>({});

/** Classe actuellement affichée (divulgation progressive). */
export const $currentClass = atom<ClassId>('budget');

/**
 * Le parcours novice est désormais une fonction à part entière (3.2 livré :
 * page /guidez-moi + 3 étapes + mapping). La carte « Je ne sais pas » (priorité)
 * est donc AFFICHÉE. (Le lien « Je ne sais pas mon budget » reste, lui, derrière
 * BUDGET_DISCOVERY_ENABLED tant que la page 3-fourchettes / §11.13 n'existe pas.)
 */
export const NOVICE_ENABLED = true;

/**
 * Affiche le lien « Je ne sais pas mon budget » (SliderBudget) et active la
 * dimension budget=null de la matrice §7.2. ⚠ La page 3-fourchettes (§11.13,
 * sous-chantier 3.3) n'existe pas encore : budget=null retombe sur le défaut
 * 25000 (résultat normal). Importé par SliderBudget — NE PAS retirer.
 */
export const BUDGET_DISCOVERY_ENABLED = true;

/** Intention de priorité sélectionnée en Classe 1 : 'technique' = une des 6
 *  priorités ; 'novice' = carte « Je ne sais pas » (priorité). C'est une
 *  SÉLECTION, pas encore une bascule. */
export const $entryMode = atom<'technique' | 'novice'>('technique');
export const $view = atom<'step' | 'results'>('step');

/**
 * Clic carte « Je ne sais pas » (priorité, §7.2) : marque le profil novice et
 * désélectionne toute priorité. Approche unifiée (§14) : pas de flux séparé — ce
 * profil change le CONTENU des classes 2/3/4 (variantes novices), le parcours
 * reste les mêmes 4 classes. Profil figé pendant la session sauf retour Classe 1.
 */
export function selectNoviceIntent(): void {
  if (!NOVICE_ENABLED) return;
  $entryMode.set('novice');
  setAnswer('pref', undefined);
}

/** Sélection d'une des 6 priorités → repasse en profil technique (appelé par l'UI
 *  en complément du setAnswer('pref', …) de CardChoiceSingle). */
export function clearNoviceIntent(): void {
  if ($entryMode.get() !== 'technique') $entryMode.set('technique');
}

/**
 * Décision de bascule — matrice 2×2 de la spec §7.2/§7.7 :
 *   priorité (6 connues vs « Je ne sais pas » = $entryMode novice)
 *   × budget (renseigné/non-touché vs « Je ne sais pas » = null)
 *
 *   technique           : priorité connue + budget connu/défaut
 *   technique_discovery : priorité connue + budget null  (résultats §11.13)
 *   novice              : priorité idk    + budget connu (§14, budget conservé)
 *   novice_discovery    : priorité idk    + budget null  (§14.5 découverte complète)
 *
 * Renvoie la décision BRUTE ; l'application des flags (NOVICE_ENABLED,
 * BUDGET_DISCOVERY_ENABLED) au routage est faite par l'UI/StepNav, pour
 * retomber proprement sur `technique` tant que les cibles ne sont pas livrées.
 */
export type EntryDecision =
  | 'technique'
  | 'technique_discovery'
  | 'novice'
  | 'novice_discovery';

export const $entryDecision = computed(
  [$answers, $entryMode],
  (a, mode): EntryDecision => {
    const budgetUnknown = a.budget === null; // null = "je ne sais pas" explicite
    const novice = mode === 'novice';
    if (novice) return budgetUnknown ? 'novice_discovery' : 'novice';
    return budgetUnknown ? 'technique_discovery' : 'technique';
  },
);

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
      // Spec annexe A §7.2 (maj Phase 4) : budget OPTIONNEL. Seule la priorité
      // est requise pour "Continuer" — si budget non renseigné, le moteur prend
      // le défaut (25000, cf. toScoringStateRef). "Je ne sais pas" bascule en
      // amont vers le parcours novice (chooseNovice), hors de cette validation.
      return a.pref !== undefined;
    case 'usage':
      // Spec §8 : les 3 sous-décisions ; km bloquant, trips/charging ont défauts moteur.
      return a.km !== undefined;
    case 'vehicle':
      // Spec §9 : au moins une carrosserie sélectionnée (max 3) + le rapport au
      // véhicule (Transport/Plaisir) renseigné (lot parcours subjectif §7.1).
      return (
        Array.isArray(a.bodyTypes) &&
        a.bodyTypes.length > 0 &&
        a.vehicle_relationship !== undefined
      );
    case 'context':
      // Spec §10 : pays ET âge requis pour "Voir mes résultats". Région optionnelle.
      return a.country !== undefined && a.age !== undefined;
  }
}

export const $progress = computed($answers, (a) => {
  const done = CLASS_ORDER.filter((c) => isClassComplete(a, c)).length;
  return { done, total: CLASS_ORDER.length, ratio: done / CLASS_ORDER.length };
});

/** Le parcours est-il prêt à être envoyé au moteur ? Budget désormais optionnel
 *  (§7.2 maj) : une priorité suffit, le moteur applique le budget défaut. */
/** Le parcours est-il prêt à être envoyé au moteur ? Profil technique : une
 *  priorité suffit (budget optionnel). Profil novice : au moins 1 archétype +
 *  la famille (Classe 3 novice complète) ; le reste a des défauts moteur. */
export const $canSubmit = computed([$answers, $entryMode], (a, mode) =>
  mode === 'novice'
    ? (a.nvArchetypes?.length ?? 0) >= 1
    : a.pref !== undefined,
);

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
  // Carrosserie : 8 types UX spec → BodySelection moteur, + modifiers (awd/break).
  // Fallback sur `a.body` brut si présent (compat tests/legacy).
  const fromTypes = a.bodyTypes ? bodyTypesToEngine(a.bodyTypes) : (a.body ?? []);
  const mods = a.modifiers ?? [];
  const rawBody: BodySelection[] = [...new Set<BodySelection>([...fromTypes, ...mods])];
  const body = translateBodyForEngine(rawBody);
  const bodyMod = body.filter((b): b is BodyModifier =>
    (BODY_MODIFIERS as readonly string[]).includes(b),
  );

  // Âge : 8 tranches fines du moteur (spec UX revue 2026-05-28 : on expose les 8,
  // plus de perte de précision via 4 tranches grossières).
  const age = a.age ?? null;

  return {
    budget: a.budget ?? 25000,
    km: a.km ?? null,
    trips: a.trips ?? null,
    charging: a.charging ?? null,
    body,
    bodyMod: bodyMod.length ? bodyMod : null,
    pref: a.pref ?? null,
    vehicle_relationship: a.vehicle_relationship ?? null,
    urban: a.urban ?? null, // hors écran spec ; null = défaut moteur
    age,
    dept: (a.dept as DeptCode) ?? null, // hors écran spec ; optionnel
    origin_prefs: a.originPrefs ?? [], // Classe 4 contexte (les 2 modes via {...a})
  };
}

export const $scoringStateRef = computed([$answers, $entryMode], (a, mode) => {
  if (mode === 'novice') {
    // Approche unifiée §14 : les saisies novices brutes (nv*) sont traduites en
    // critères techniques, puis le ScoringStateRef est bâti par le MÊME chemin.
    const crit = mapNoviceToCriteria({
      usage: a.nvUsage,
      archetypes: a.nvArchetypes ?? [],
      family: a.nvFamily,
      constraints: a.nvConstraints ?? [],
    });
    return toScoringStateRef({
      ...a,
      km: crit.km,
      trips: crit.trips,
      charging: crit.charging,
      pref: crit.pref,
      bodyTypes: crit.bodyTypes,
    });
  }
  // Technique : les « contraintes particulières » (Classe 2, §5.2) raffinent les
  // critères de façon ADDITIVE — elles n'écrasent jamais les réponses explicites.
  const cons = a.nvConstraints ?? [];
  const ref = toScoringStateRef({
    ...a,
    // §5.1/§5.3 : la question « recharger à domicile » est retirée du technique →
    // la recharge vient de « Garage avec prise » ; sinon 'no' (bornes publiques).
    charging: a.charging ?? (cons.includes('charging_socket') ? 'socket' : 'no'),
    // « Autonomie longs trajets » : relève les trajets (additif).
    trips: cons.includes('long_autonomy') ? maxTrips(a.trips ?? 'mixed', 'long') : a.trips,
    // « Grande famille 4+ » : garantit au moins les carrosseries familiales (additif).
    bodyTypes: cons.includes('bulky_cargo')
      ? [...new Set<BodyTypeUX>([...(a.bodyTypes ?? []), ...BULKY_BODY])]
      : a.bodyTypes,
  });
  // §5.2 (Option C) : « Écologie » = prime électrification additive par-dessus pref.
  ref.eco_bias = cons.includes('ecology');
  return ref;
});

/**
 * Groupes de forme + union des segments pour la SÉLECTION novice multi-forme
 * (§14.10 maj). Lu par `recommend.ts` (callRecommendMerged) pour appeler /recommend
 * une fois par forme et fusionner — contourne le collapse SUV de getBodySegs sur un
 * body mixte (famille). `null` hors mode novice. Source unique : crit.bodyTypes.
 */
export const $noviceShapeGroups = computed([$answers, $entryMode], (a, mode) => {
  if (mode !== 'novice') return null;
  const crit = mapNoviceToCriteria({
    usage: a.nvUsage,
    archetypes: a.nvArchetypes ?? [],
    family: a.nvFamily,
    constraints: a.nvConstraints ?? [],
  });
  const bt = crit.bodyTypes;
  return { groups: noviceShapeGroupBodies(bt), unionSegs: noviceUnionSegs(bt) };
});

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

/** Nombre max de carrosseries sélectionnables (spec annexe A §9.4). */
export const MAX_BODY_TYPES = 3;

/**
 * Toggle d'un type de carrosserie UX (Classe 3). Respecte la limite de 3.
 * 'tous' est exclusif : le sélectionner vide les autres, et sélectionner un
 * autre type retire 'tous'.
 */
export function toggleBodyType(t: BodyTypeUX): boolean {
  const cur = $answers.get().bodyTypes ?? [];
  let next: BodyTypeUX[];
  if (cur.includes(t)) {
    next = cur.filter((x) => x !== t);
  } else if (t === 'tous') {
    next = ['tous']; // exclusif
  } else {
    const withoutJoker = cur.filter((x) => x !== 'tous');
    if (withoutJoker.length >= MAX_BODY_TYPES) return false; // limite atteinte
    next = [...withoutJoker, t];
  }
  setAnswer('bodyTypes', next);
  return true;
}

/** Nombre max d'archétypes sélectionnables en Classe 3 novice (§9.4 : 1-2). */
export const MAX_ARCHETYPES = 2;

/** Toggle d'un archétype (Classe 3 novice). Respecte la limite de 2. */
export function toggleNoviceArchetype(a: NoviceArchetype): boolean {
  const cur = $answers.get().nvArchetypes ?? [];
  let next: NoviceArchetype[];
  if (cur.includes(a)) {
    next = cur.filter((x) => x !== a);
  } else {
    if (cur.length >= MAX_ARCHETYPES) return false;
    next = [...cur, a];
  }
  setAnswer('nvArchetypes', next);
  return true;
}

/** Toggle d'une contrainte pratique (Classe 4 novice, §10.5). Multi, illimité. */
const NV_SIZE_EXCLUSIVE: readonly NoviceConstraint[] = ['easy_park', 'bulky_cargo'];
export function toggleNoviceConstraint(c: NoviceConstraint): void {
  const cur = $answers.get().nvConstraints ?? [];
  let next: NoviceConstraint[];
  if (cur.includes(c)) {
    next = cur.filter((x) => x !== c);
  } else {
    next = [...cur, c];
    // Taille mutuellement exclusive : cocher l'une decoche l'autre.
    if (NV_SIZE_EXCLUSIVE.includes(c)) {
      const other = NV_SIZE_EXCLUSIVE.find((x) => x !== c);
      next = next.filter((x) => x !== other);
    }
  }
  setAnswer('nvConstraints', next);
}

/** Toggle preference pays constructeur (Classe 4 contexte). Multi, illimite. */
export function toggleOriginPref(c: OriginCountry): void {
  const cur = $answers.get().originPrefs ?? [];
  const next = cur.includes(c) ? cur.filter((x) => x !== c) : [...cur, c];
  setAnswer('originPrefs', next);
}

/** Toggle d'un modificateur (awd/break) — Classe 3, conditionnel. */
export function toggleModifier(m: 'awd' | 'break'): void {
  const cur = $answers.get().modifiers ?? [];
  const next = cur.includes(m) ? cur.filter((x) => x !== m) : [...cur, m];
  setAnswer('modifiers', next);
}

/** Choix du pays (Classe 4) : écrit answers.country + $country, et réinitialise
 * la région (dept) car ses valeurs valides dépendent du pays (canton CH ≠ dept FR). */
export function setCountry(c: Country): void {
  const cur = $answers.get();
  $answers.set({ ...cur, country: c, dept: undefined });
  $country.set(c);
  persist();
}

/** Peut-on avancer depuis la classe courante ? (linéaire strict : classe
 *  complète). Cas Classe 1 : la priorité OU l'intention novice suffit (budget
 *  optionnel, §7.7). */
export const $canAdvance = computed(
  [$answers, $currentClass, $entryMode],
  (a, c, mode) => {
    if (c === 'budget') return a.pref !== undefined || mode === 'novice';
    if (mode === 'novice') {
      // Complétude des variantes novices (§8.6/§9.4/§10.5).
      switch (c) {
        case 'usage':
          return a.nvUsage !== undefined;
        case 'vehicle':
          return (
            (a.nvArchetypes?.length ?? 0) >= 1 &&
            a.vehicle_relationship !== undefined
          );
        case 'context':
          return a.country !== undefined; // contraintes optionnelles
        default:
          return true;
      }
    }
    return isClassComplete(a, c);
  },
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
  if (!isClassReachable($answers.get(), c)) return;
  $currentClass.set(c);
  pushClassHistory(c);
}

export function nextClass(): void {
  const i = CLASS_ORDER.indexOf($currentClass.get());
  // N'avance que si la classe courante autorise l'avance. On lit $canAdvance
  // (et non isClassComplete) pour tenir compte des variantes novices : en profil
  // novice, la complétude dépend de nvUsage / nvArchetypes+nvFamily, pas de pref.
  if (i < CLASS_ORDER.length - 1 && $canAdvance.get()) {
    const next = CLASS_ORDER[i + 1];
    $currentClass.set(next);
    pushClassHistory(next);
  }
}

export function prevClass(): void {
  const i = CLASS_ORDER.indexOf($currentClass.get());
  if (i <= 0) return;
  // §3.1 : le « Précédent » in-app passe par l'historique navigateur (popstate
  // repositionne la classe), pour rester synchro avec le bouton « retour » du
  // navigateur. Fallback direct hors navigateur (SSR/tests).
  if (typeof window !== 'undefined') window.history.back();
  else $currentClass.set(CLASS_ORDER[i - 1]);
}

// ─────────────────────────────────────────────────────────────────────────────
// Synchronisation historique navigateur (§3.1) — « retour » = étape précédente
// ─────────────────────────────────────────────────────────────────────────────
interface ClassHistoryState {
  carpiqClass?: ClassId;
  carpiqView?: 'step' | 'results';
  carpiqMode?: 'technique' | 'novice';
}

function pushClassHistory(c: ClassId): void {
  if (typeof window === 'undefined') return;
  window.history.pushState(
    { carpiqClass: c, carpiqView: 'step', carpiqMode: $entryMode.get() } as ClassHistoryState, '');
}
/** Bascule vers la vue résultats : entrée d'historique + URL dédiée (?vue=resultats). */
export function pushResultsView(): void {
  $view.set('results');
  if (typeof window === 'undefined') return;
  const url = new URL(window.location.href);
  url.searchParams.set('vue', 'resultats');
  window.history.pushState(
    { carpiqClass: $currentClass.get(), carpiqView: 'results', carpiqMode: $entryMode.get() } as ClassHistoryState,
    '', url.toString());
}

function onPopState(e: PopStateEvent): void {
  const st = e.state as ClassHistoryState | null;
  if (st?.carpiqMode) $entryMode.set(st.carpiqMode);
  $view.set(st?.carpiqView === 'results' ? 'results' : 'step');
  const t = st?.carpiqClass;
  // Navigation pilotée par l'historique : on positionne la classe SANS repousser
  // d'entrée (sinon boucle). Pas de garde reachability : « retour » est toujours
  // libre, et « avance » navigateur ne mène qu'à des classes déjà atteintes.
  if (t && (CLASS_ORDER as readonly string[]).includes(t)) {
    $currentClass.set(t as ClassId);
  }
}

/** À appeler une fois au montage de la page parcours (APRÈS hydrate). Reconstruit
 *  une entrée d'historique par classe jusqu'à la classe courante (robuste au
 *  reload en cours de parcours), puis écoute les retours/avances navigateur. */
export function initHistory(): void {
  if (typeof window === 'undefined') return;
  const mode = $entryMode.get();
  const idx = CLASS_ORDER.indexOf($currentClass.get());
  window.history.replaceState(
    { carpiqClass: CLASS_ORDER[0], carpiqView: 'step', carpiqMode: mode } as ClassHistoryState, '');
  for (let i = 1; i <= idx; i++) {
    window.history.pushState(
      { carpiqClass: CLASS_ORDER[i], carpiqView: 'step', carpiqMode: mode } as ClassHistoryState, '');
  }
  window.removeEventListener('popstate', onPopState);
  window.addEventListener('popstate', onPopState);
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
    entryMode: $entryMode.get(),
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
  let countryRestored = false;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as PersistedSession;
      if (parsed.v === 1) {
        $answers.set(parsed.answers ?? {});
        $currentClass.set(parsed.currentClass ?? 'budget');
    const _pm = (parsed as { entryMode?: string }).entryMode;
    if (_pm === 'novice' || _pm === 'technique') $entryMode.set(_pm);
        if (parsed.country) {
          $country.set(parsed.country);
          countryRestored = true;
        }
      }
    }
  } catch {
    /* JSON corrompu : on ignore */
  }

  // Auto-détection du pays (#2) si aucune session ne l'a fixé : timezone + langue
  // (detectCountry, port V1). Pré-sélectionne aussi answers.country pour que le
  // sélecteur Classe 4 s'ouvre sur le bon pays. L'utilisateur garde la main.
  if (!countryRestored) {
    const detected = detectCountry();
    $country.set(detected);
    if ($answers.get().country === undefined) {
      $answers.set({ ...$answers.get(), country: detected });
      persist();
    }
  }
}

export function resetParcours(): void {
  $answers.set({});
  $currentClass.set('budget');
  $entryMode.set('technique');
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  }
}
