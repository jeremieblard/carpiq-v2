/**
 * Trichotomie V1 réécrite (spec §11.6 + alignement V1 v62.x — 2026-05-29).
 *
 * Mécanique exacte (lignes V1 21034-21270 + 26207 confirmées) :
 *
 *   1. **5 âges au total** : new / used2y / used5y / used7y / used10y
 *   2. **Fenêtre 3-sur-5 visible** simultanément, centrée sur `topColumn`
 *      (= âge au meilleur TCO mensuel global). Si topColumn est aux bornes,
 *      la fenêtre se décale (idx 0 → [0,1,2] ; idx 4 → [2,3,4]).
 *   3. **Chaque colonne = 1 âge** avec une liste de véhicules de cet âge,
 *      groupés par PowertrainGroup pour les filtres E/H/T par colonne.
 *   4. **Labels positionnels** déterminés à l'affichage selon position +
 *      comparaison segment vs colonne 0 visible :
 *        - colonne == topColumn → 'best_budget' (mise en valeur, badge)
 *        - colonne 0 visible → 'same_category'
 *        - top.vehicle == colonne0.top.vehicle → 'same_model_lower_price'
 *        - SEG_RANK[col.top] > SEG_RANK[col0.top] → 'segment_upgrade'
 *        - sinon → 'more_car'
 *   5. **"Aussi top en X ans"** : si le même modèle apparaît comme top dans
 *      plusieurs âges, on l'indique sur les colonnes secondaires.
 *
 * Apport V2 vs V1 strict : on conserve les filtres motorisation par colonne
 * (E/H/T en pills) avec une liste de véhicules par groupe — la V1 affiche
 * juste un véhicule par colonne, la V2 en propose plusieurs.
 */

import type { Vehicle, Country, Powertrain, TcoResult, Segment, SubjectiveScores, TripsCategory } from './types';
import { calcTco } from './tco-engine';
import { purchAtAge, newPFor } from './pricing';
import { incForCar } from './incentives';
import { rankWithRelaxation, type RankedVehicle } from './recommendation';
import { dbForAge } from './db-builder';
import { getKm, carPrefScore, segRankBoost, calcMonthlyTotal, calcMonthlyBreakdown } from './scoring';
import { originExcluded } from './origin';
import { getBodySegs, _expandSegments, wantsAWD, carHasAWD } from './body-segments';
import { SEG_RANK } from './constants/segments-meta';
import type { ScoringStateRef } from './scoring';
import type { FilterStateRef } from './filters';
import {
  computeMatchLevel,
  carMatchesSegs,
  type MatchLevelResult,
  type LabelLang,
} from './match-level';
import { relationshipAlignment, subjectiveAlignment } from './novice-axis';

/**
 * Alignement « qualitatif » d'un véhicule avec les réponses du parcours qui ne
 * sont PAS déjà capturées par carPrefScore : rapport au véhicule (transport/
 * plaisir) + thèmes subjectifs (archétypes novice). Miroir exact du calcul
 * d'alignement de `reorderAlignedFirst` (recommendation.ts) → cohérence inter-moteur.
 * Retourne 0 si le véhicule n'a pas de subjective_scores (aucun effet).
 */
function subjectiveAlignmentOf(v: Vehicle, stRef: ScoringStateRef): number {
  const s = (v as Vehicle & { subjective_scores?: SubjectiveScores }).subjective_scores;
  if (!s) return 0;
  const themes = stRef.subjectiveThemes ?? [];
  return (
    themes.reduce((acc, t) => acc + subjectiveAlignment(t, s), 0) +
    relationshipAlignment(stRef.vehicle_relationship, s)
  );
}

/**
 * Autonomie BEV : quand l'usage demande de l'autonomie (trajets longs/très longs
 * — la question « je veux de l'autonomie » relève déjà trips à 'long'), un BEV
 * dont l'autonomie WLTP réelle est sous le seuil de confort pour cet usage est
 * pénalisé dans le score de pertinence → il sort du bucket au profit des BEV
 * mieux autonomes. N'affecte QUE les BEV ; renvoie 0 si autonomie inconnue ou
 * usage non exigeant. Pénalité proportionnelle au déficit (km manquants).
 * Seuils pilotés par l'USAGE (pas le segment) : le besoin de km vient des trajets.
 * MIN_BEV_RANGE_KM et BEV_RANGE_PENALTY_PER_KM sont réglables.
 */
const MIN_BEV_RANGE_KM: Partial<Record<TripsCategory, number>> = {
  long: 450,
  vlong: 550,
};

/**
 * Exclusion BEV (remplace le malus) : pour un usage longue distance
 * (trips long/vlong), une BEV avec une autonomie WLTP sous le seuil est
 * ECARTEE du pool (pas proposee). Autonomie inconnue -> conservee (neutre).
 * Affecte UNIQUEMENT les BEV. Seuils MIN_BEV_RANGE_KM reglables ci-dessus.
 */
function bevExcludedForRange(v: Vehicle, trips: TripsCategory | null): boolean {
  if (v.pt !== 'bev') return false;
  if (trips !== 'long' && trips !== 'vlong') return false;
  const need = MIN_BEV_RANGE_KM[trips] ?? 0;
  if (need <= 0) return false;
  const range = v.wltp_range_km;
  if (typeof range !== 'number' || range <= 0) return false; // inconnue -> on garde
  return range < need;
}
const BEV_RANGE_PENALTY_PER_KM = 0.6;
function bevRangePenalty(v: Vehicle, trips: TripsCategory | null): number {
  if (v.pt !== 'bev') return 0;
  const need = trips ? (MIN_BEV_RANGE_KM[trips] ?? 0) : 0;
  if (need <= 0) return 0;
  const range = v.wltp_range_km;
  if (typeof range !== 'number' || range <= 0) return 0; // autonomie inconnue → neutre
  return range >= need ? 0 : Math.round((need - range) * BEV_RANGE_PENALTY_PER_KM);
}

/** Ages testés (spec §11.7 — sélecteur 5 pills). */
export const AGE_GRID: readonly number[] = [0, 2, 5, 7, 10] as const;

/** Année courante (utilisée pour le clamp gen_year_start V1). */
const CURRENT_YEAR = new Date().getFullYear();

/** Libellés de motorisation prêts à afficher (dérivés de `pt`). */
const FUEL_LABELS: Record<string, string> = {
  ice: 'Essence',
  die: 'Diesel',
  hev: 'Hybride',
  phev: 'Hybride rechargeable',
  bev: 'Électrique',
};

/**
 * Nettoie un nom de véhicule pour l'affichage et la clé de dédup :
 * retire TOUT groupe entre parenthèses (plages d'années « (2019-2022) », année
 * « (2021) », qualificatifs « (essence) »…) et ramène les blancs à un espace
 * simple (ce qui re-sépare aussi l'espace insécable du mojibake « Å\xa0koda »).
 *   « Ford Mondeo HEV (2019-2022) » → « Ford Mondeo HEV »
 *   « Škoda Octavia (essence) »     → « Škoda Octavia »
 * Pour l'affichage, la card accole ensuite `modelYear` → « Modèle (2021) ».
 */
function cleanVehicleName(name: string): string {
  return (name ?? '')
    .replace(/\([^)]*\)/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Clamp l'âge demandé à l'âge maximum possible pour ce véhicule, basé sur
 * `genYear` (= `gen_year_start` côté catalogue).
 *
 * Logique V1 (v64.0.4, portée dans `recommendation.ts:rankWithRelaxation`) :
 *   - Si le véhicule a un `genYear` défini ET qu'il est plus jeune que `age`
 *     (i.e. `CURRENT_YEAR - genYear < age`), retourner `max(0, CURRENT_YEAR - genYear)`.
 *   - Sinon retourner `age` tel quel.
 *
 * Exemple : MG 5 Estate BEV (genYear=2021). Colonne « occasion 10 ans » en 2026.
 *   - sans clamp : age = 10 → purchAtAge(MG5, 10) = 5 233 € (totalement fictif,
 *     ce modèle n'existait pas en 2016)
 *   - avec clamp : effectiveAge = min(10, 2026-2021) = 5 → purchAtAge(MG5, 5)
 *     = 11 926 € (prix réaliste, version "la plus vieille possible" du modèle)
 *
 * Ce clamp était présent dans V1 pour les rankings stricts mais avait été oublié
 * dans `buildExtendedPool` lors du portage V2. Ajouté 2026-05-29.
 */
export function effectiveAgeFor(car: Vehicle, age: number): number {
  const genYear = (car as Vehicle & { genYear?: number | null }).genYear;
  if (genYear == null) return age;
  const maxAge = CURRENT_YEAR - genYear;
  return maxAge < age ? Math.max(0, maxAge) : age;
}

/**
 * Fenêtres de production par bucket d'âge (portage V1 v64.0.4, lignes
 * 20940-20952 et 21636-21646).
 *
 * `minAge`/`maxAge` bornent l'âge attendu d'un véhicule pour la colonne. La
 * traduction en bornes de `genYear` se fait dans `isInProductionWindow` :
 *   - `winProdMax = CURRENT_YEAR - minAge` → borne MAX dure sur `genYear`.
 *   - `winProdMin = CURRENT_YEAR - maxAge` → borne MIN, appliquée laxistement
 *     (seulement si le nom encode une plage `(YYYY-YYYY)`). Cf. A5.
 *
 * Exemple en 2026, bucket 10 ans → minAge 8 / maxAge 12 → `winProdMax = 2018`,
 *   `winProdMin = 2014`. Un genYear 2020+ (MG 5, BYD Seal) est exclu (trop
 *   récent). Un genYear bas n'est PAS coupé d'office : il ne l'est que si son
 *   nom porte « (…-2012) » ou antérieur (production terminée avant la fenêtre).
 *
 * La colonne neuf (age = 0) n'a pas de fenêtre — tout véhicule actuel passe.
 *
 * Ajouté 2026-05-29 ; borne min alignée V1 (lax) en Phase 3 (A5).
 */
const AGE_WINDOWS: Readonly<Record<number, { minAge: number; maxAge: number }>> = {
  2:  { minAge: 1, maxAge: 2 },
  5:  { minAge: 3, maxAge: 5 },
  7:  { minAge: 6, maxAge: 8 },
  10: { minAge: 8, maxAge: 12 },
};

/**
 * Teste si un véhicule est éligible au bucket d'âge demandé.
 *
 * **Port A5 (2026-05-29, Phase 3)** — alignement strict sur V1 v64.0.4.
 * Les DEUX occurrences V1 (`_applyFilters_v53` lignes 20945-20952 et
 * `carsForBudget` lignes 21636-21646) appliquent la même règle **laxiste** :
 *
 *   1. Borne MAX dure sur `genYear` : exclu si `genYear > winProdMax`
 *      (= véhicule trop récent pour la colonne ; ex. MG 5 genYear 2021 hors
 *      colonne 10 ans).
 *   2. Borne MIN UNIQUEMENT si le nom encode une plage de production
 *      `(YYYY-YYYY)` : exclu si l'année de fin `< winProdMin - 1`
 *      (= modèle dont on sait, par le nom, qu'il a cessé d'être produit avant
 *      la fenêtre). Pas de plage dans le nom → pas de borne min.
 *
 * ⚠ Différence avec l'implémentation initiale (2026-05-29, avant audit) : elle
 * appliquait une **bande stricte** `genYear ∈ [winProdMin, winProdMax]`, ce qui
 * excluait à tort des véhicules anciens dont le `genYear` seul est bas mais qui
 * restent pertinents (V1 ne coupe le bas que via la plage de nom). Le
 * decisions-log avait flaggé ce point comme A5 (P1) « trop strict vs V1 ».
 *
 * `age = 0` (neuf) → toujours `true` (pas de fenêtre). Véhicule sans `genYear`
 * ni plage de nom → `true` (on ne perd pas de candidat sur catalog incomplet).
 */
export function isInProductionWindow(car: Vehicle, age: number): boolean {
  if (age === 0) return true;
  const win = AGE_WINDOWS[age];
  if (!win) return true; // âge hors grille V1 (sécurité, ne devrait pas arriver)
  const c = car as Vehicle & { genYear?: number | null; name?: string };
  const winProdMin = CURRENT_YEAR - win.maxAge;
  const winProdMax = CURRENT_YEAR - win.minAge;

  // 1. Borne MAX sur genYear (V1 : `genYear > winProdMax` → exclu).
  if (c.genYear != null && c.genYear > winProdMax) return false;

  // 2. Borne MIN laxiste : seulement via la plage `(YYYY-YYYY)` du nom.
  const m = c.name ? c.name.match(/\((\d{4})-(\d{4})\)/) : null;
  if (m && parseInt(m[2], 10) < winProdMin - 1) return false;

  // Sinon éligible (pas de borne min dure sur genYear — alignement V1).
  return true;
}

/** Bucket-key V1-compatible pour chaque âge. */
export const AGE_BUCKETS: readonly AgeBucket[] = ['new', 'used2y', 'used5y', 'used7y', 'used10y'] as const;
export type AgeBucket = 'new' | 'used2y' | 'used5y' | 'used7y' | 'used10y';

/** Conversion âge ↔ bucket key. */
export function ageToBucket(age: number): AgeBucket {
  switch (age) {
    case 0: return 'new';
    case 2: return 'used2y';
    case 5: return 'used5y';
    case 7: return 'used7y';
    case 10: return 'used10y';
    default: return 'used5y';
  }
}

/** Groupes motorisation V2 UX (pills filtres E/H/T par card). */
export type PowertrainGroup = 'electric' | 'hybrid' | 'thermal';

export function powertrainToGroup(pt: Powertrain): PowertrainGroup {
  if (pt === 'bev') return 'electric';
  if (pt === 'hev' || pt === 'phev') return 'hybrid';
  return 'thermal';
}

/** Labels positionnels possibles pour une colonne visible. */
export type ColumnLabel =
  | 'best_budget'             // = topColumn (mise en valeur, badge ✓)
  | 'same_category'           // 1ère colonne visible (référence)
  | 'same_model_lower_price'  // top.vehicle == colonne 0 visible (même modèle, plus ancien)
  | 'segment_upgrade'         // segment supérieur à colonne 0 visible
  | 'more_car';               // segment ≤ colonne 0, "plus de voiture pour budget"

/** Une option véhicule (véhicule × motorisation × âge). */
export interface TrichotomyOption {
  pt: Powertrain;
  ptGroup: PowertrainGroup;
  vehicle: Vehicle;
  purchaseP: number;
  /**
   * Prix NET = `purchaseP − incForCar` (bonus écologique soustrait). **Port A3
   * (2026-05-29).** C'est ce montant que V1 affiche comme « investissement »
   * (ligne 26110 : `net = pp - inc`, bloc prix ligne 26258). Égal à `purchaseP`
   * pour toute colonne occasion (incForCar = 0 dès age > 0) ; ne diffère que sur
   * la colonne neuf pour les BEV/PHEV éligibles au bonus. La card doit afficher
   * `net` (et non `purchaseP`) pour l'investissement — wiring `TrichotomyCard.vue`
   * à faire côté UI, hors de ce fichier moteur.
   */
  net: number;
  newP: number;
  savedAcquisition: number;
  mo: number;
  moNew: number;
  savedPerMonth: number;
  tco: TcoResult;
  /**
   * Âge effectif retenu pour les calculs de prix/TCO. Égal à l'âge de la
   * colonne si le véhicule existait à cet âge ; sinon clampé à
   * `CURRENT_YEAR - genYear` (= âge maximum possible du modèle). Utilisé par
   * la card pour afficher l'année réaliste du véhicule (« MG 5 (2021) »
   * en colonne 10 ans plutôt qu'un fictif « (2016) »).
   */
  effectiveAge: number;

  /**
   * Nom prêt à afficher : `vehicle.name` débarrassé de toute année ou plage
   * d'années entre parenthèses (« (2019-2022) », « (2021) »). La card y accole
   * `modelYear` → affichage cohérent « Modèle (2021) » partout. (2026-06-01)
   */
  displayName: string;
  /**
   * Année réelle utilisée pour le calcul prix/TCO = `CURRENT_YEAR − effectiveAge`.
   * C'est CETTE année (et pas la plage de gamme) que la card doit afficher.
   */
  modelYear: number;
  /**
   * Libellé de motorisation prêt à afficher (Essence / Diesel / Hybride /
   * Hybride rechargeable / Électrique), dérivé de `pt`. Permet de « préciser la
   * motorisation » dans la card sans qu'elle remappe `pt`.
   */
  fuelLabel: string;
}

/** Une colonne complète = un âge. */
export interface AgeColumn {
  age: number;
  bucket: AgeBucket;
  /** True si cet âge a le meilleur mo global (= âge recommandé pour le hero). */
  isTopColumn: boolean;
  /** Top véhicule de cet âge (= meilleur TCO). Null si aucun véhicule à ce budget. */
  top: TrichotomyOption | null;
  /** Toutes les options de cet âge, groupées par motorisation pour les filtres. */
  byPtGroup: Partial<Record<PowertrainGroup, TrichotomyOption[]>>;
  /** Liste plate de toutes les options (3-5 véhicules visibles), classées par TCO. */
  options: TrichotomyOption[];
  /** Si le top.vehicle apparaît AUSSI comme top dans d'autres âges. */
  alsoTopInAges: number[];
  /** Level d'assouplissement atteint par rankWithRelaxation (0-3 = match, 4 = abandon). */
  level: number;
  /** Match level du top vs bodySegs utilisateur (D-65). */
  matchLevel: MatchLevelResult;
  /**
   * True si tous les véhicules de cette colonne sont au-dessus du budget strict
   * (l'utilisateur a dit 25 k mais les options à 25 k n'existaient pas, donc on
   * affiche les plus proches au-dessus). Portage V1 v64.0.4 ligne 26258 où la
   * card affiche « hors budget strict » au lieu d'« investissement » et préfixe
   * le prix d'un tilde. Ajouté 2026-05-29.
   */
  isFallback: boolean;
}

/** Résultat global du moteur. */
export interface RecResultWithTrichotomy {
  /** Toujours 5 entrées, dans l'ordre d'AGE_GRID. */
  byAge: AgeColumn[];
  /** true si le filtre origine a ete relache faute de match (note UI). */
  originRelaxed: boolean;
  /** true si des VE faible autonomie ont ete ecartes (profil longue distance). */
  bevRangeExcluded: boolean;
  /** Index 0-4 de la colonne topColumn (= âge recommandé). */
  topColumnIdx: number;
  /** Indices 0-4 des 3 colonnes visibles par défaut (centrées sur topColumnIdx). */
  defaultVisibleIdx: readonly [number, number, number];
  hasUserSegment: boolean;
  refSegment: Segment | null;
}

// ─── Helpers internes ────────────────────────────────────────────────────────

function primarySeg(v: Vehicle): Segment | null {
  return (v.seg && v.seg.length > 0) ? v.seg[0] : null;
}

/**
 * Prix NET d'un véhicule à un âge = prix d'achat brut moins le bonus
 * écologique applicable. **Port A3 (2026-05-29)** : V1 raisonne en NET pour
 * toute comparaison budget, pas en brut.
 *
 * Source V1 v64.0.4 :
 *   - `carsForBudget` ligne 21566 : `net = purchAtAge(car, age) - incForCar(car, age)`
 *     puis filtre `net > budget` (et `net < budget - gap`, = A2, hors scope ici).
 *   - tri fallback ultime ligne 26140 : `Math.abs(netA - budget)`.
 *   - `_applyFilters_v53` ligne 20933 : même filtre NET (déjà porté côté
 *     `recommendation.ts` via `applyFilters`).
 *
 * ⚠ Rappel V1 `incForCar` (ligne 11217) : le bonus ne vaut que pour `age === 0`
 * (BEV → `bevBonus(newP)`, PHEV ≤ 50 000 € → 1 000 €). Pour `age > 0` il retourne
 * 0, donc NET == brut sur toutes les colonnes occasion. A3 ne modifie donc le
 * comportement que sur la colonne neuf.
 *
 * `incForCar(car, age)` ne dépend pas du pays (interface V2 identique à V1 et à
 * l'usage déjà en place dans `recommendation.ts`).
 */
function netPriceAtAge(car: Vehicle, age: number, country: Country): number {
  return purchAtAge(car, age, country) - incForCar(car, age);
}

/** Construit une TrichotomyOption à partir d'un RankedVehicle. */
function buildOption(
  rv: RankedVehicle,
  stRef: ScoringStateRef & FilterStateRef,
  country: Country,
): TrichotomyOption {
  const km = getKm(stRef.km);
  const trips = stRef.trips ?? 'mixed';

  const tco = calcTco({
    pt: rv.car.pt, newP: newPFor(rv.car, country), brand: rv.car.brand,
    age: rv.effectiveAge, km, trips,
    charging: stRef.charging ?? 'no',
    urban: stRef.urban, dept: stRef.dept, country,
    driverAge: stRef.age,
  });

  const newP = purchAtAge(rv.car, 0, country);
  const tcoNew = calcTco({
    pt: rv.car.pt, newP: newPFor(rv.car, country), brand: rv.car.brand,
    age: 0, km, trips,
    charging: stRef.charging ?? 'no',
    urban: stRef.urban, dept: stRef.dept, country,
    driverAge: stRef.age,
  });

  const purchaseP = purchAtAge(rv.car, rv.effectiveAge, country);
  // A3 : NET affiché = brut − bonus (= purchaseP pour age > 0). Aligne l'âge sur
  // celui de purchaseP ; incForCar ne valant que pour age 0 (= effectiveAge 0
  // sur la colonne neuf), le résultat est identique quel que soit l'âge choisi.
  const net = purchaseP - incForCar(rv.car, rv.effectiveAge);

  return {
    pt: rv.car.pt,
    ptGroup: powertrainToGroup(rv.car.pt),
    vehicle: rv.car,
    purchaseP,
    net,
    newP,
    savedAcquisition: Math.max(0, newP - purchaseP),
    mo: calcMonthlyBreakdown(rv.car, rv.effectiveAge, stRef, country).total,
    moNew: tcoNew.mo,
    savedPerMonth: tcoNew.mo - tco.mo,
    tco,
    effectiveAge: rv.effectiveAge,
    displayName: cleanVehicleName(rv.car.name ?? ''),
    modelYear: Math.max(0, CURRENT_YEAR - rv.effectiveAge),
    fuelLabel: FUEL_LABELS[rv.car.pt] ?? String(rv.car.pt),
  };
}

/**
 * Construit le pool LISTE d'une colonne = port de `carsForBudget` (V1 l. 21562-21671),
 * en pool UNIQUE (B) : `buildColumn` prend `top = options[0]` (cohérence headline↔liste).
 * Appelé avec le budget RÉEL (≤ budget), pas 1.3× (divergence assumée vs le two-pool V1).
 *
 * Séquence (fidèle carsForBudget, hors budget liste) :
 *   1. `src = dbForAge(DB, age)` (A1).
 *   2. `passes()` = segOk (match segment + A4 exclusion break + A6 AWD) +
 *      passFilters (brand_prefs.excluded + fenêtre prod ; les 5 autres dims V1
 *      absentes de la state V2 = no-op).
 *   3. FENÊTRE prix `[budget − gap, budget]` sur le NET, gap croissant
 *      (gap0 = budget ≤ 30k ? 5000 : 10000), élargi par paliers SI vide,
 *      plafonné à 0.6 × budget (A2/A3).
 *   4. Fallback si fenêtre vide : NET ≤ 1.3 × budget (`isFallback`), puis ≤ 2 ×,
 *      puis DB-wide proximité (segments expand 2, tri |NET − budget|, top 10).
 *   5. TRI : `carPrefScore + (age>0 ? segRankBoost : 0)` décroissant, tiebreak
 *      `calcMonthlyTotal` croissant (B1).
 *   6. DÉDUP 2 passes : `seen`(id) + `seenNamePt`(3 mots du nom NORMALISÉ + pt),
 *      top 12. Normalisation V2 = retire les qualificatifs trim « (essence) »… .
 *
 * Trade-off assumé : précision > richesse (segments stricts en N0/N1/N2).
 */
function buildExtendedPool(
  DB: readonly Vehicle[],
  age: number,
  budget: number,
  bodySegs: readonly Segment[],
  stRef: ScoringStateRef & FilterStateRef,
  country: Country,
): { options: TrichotomyOption[]; isFallback: boolean } {
  const hasSegs = bodySegs.length > 0;
  // A6 (port V1, Phase 3 bis / P1) : filtre AWD du pool. V1 `carsForBudget`
  // (segOk, l. 21655) exclut `wantsAWD() && !carHasAWD(car)` dans la branche
  // « body sélectionné ». On réplique : si AWD demandé ET segments demandés,
  // on ne garde que les véhicules réellement AWD. (Orthogonal à C1 qui élargit
  // les segments aux SUV dans getBodySegs ; ici c'est le filtre car-level.)
  const awdWanted = wantsAWD(stRef.bodyMod);

  // A1 (port V1, Phase 3 / SSOT) : sélectionne la vue du DB pour cet âge.
  // Les générations historiques (flag `isHistorical`, source unique) ne sont
  // éligibles que pour les colonnes occasion ; la colonne neuf (age 0) ne voit
  // que les générations courantes. Équivaut au `age > 0 ? [...DB, ...DB_HIST] : DB`
  // de V1, sans duplication de source.
  const src = dbForAge(DB, age);

  // segOk + passFilters de V1 carsForBudget (l. 21566-21636), hors fenêtre prix.
  //   passFilters DISPONIBLES en V2 : brand_prefs.excluded + fenêtre prod
  //     (isInProductionWindow / A5).
  //   passFilters ABSENTS de V2 (FilterStateRef ne les a pas → no-op, filtres
  //     avancés non encore branchés) : originFilter, relFilter, networkFilter,
  //     physical_constraints, age_equip_tradeoff.
  //   segOk : match segment (carMatchesSegs, sans expansion — V1 utilise
  //     `.some(in bodySegs)`) + EXCLUSION BREAK par défaut (A4) + filtre AWD (A6).
  const BREAK_SEGS = new Set<Segment>([
    'compact_break',
    'saloon_break',
    'small_break' as Segment,
    'executive_break' as Segment,
  ]);
  // V1 : wantsBreak = bodyMod|body inclut 'break'. En V2 'break' est un mod
  // (cf. body-segments getBodySegs), détecté comme wantsAWD via bodyMod.
  const wantsBreak = (stRef.bodyMod ?? []).includes('break');
  const excludedBrands = new Set(
    (stRef.brand_prefs?.excluded ?? []).map((b) => String(b).toLowerCase()),
  );
  const passes = (c: Vehicle): boolean => {
    if (!c || !c.id) return false;
    if (originExcluded(c.brand, stRef.origin_prefs)) return false; // exclusion preference pays constructeur
    if (bevExcludedForRange(c, stRef.trips)) return false; // exclusion BEV autonomie longue distance
    if (!isInProductionWindow(c, age)) return false; // passFilters: fenêtre prod (A5)
    if (excludedBrands.size > 0 && excludedBrands.has((c.brand ?? '').toLowerCase()))
      return false; // passFilters: brand_prefs.excluded
    const segs = c.seg ?? [];
    const allBreak = segs.length > 0 && segs.every((s) => BREAK_SEGS.has(s));
    // AWD : priorite au flag catalogue (drivetrains.*.awd, pose par db-builder) ;
    // repli sur l heuristique nom/pros pour les entrees sans donnee drivetrain.
    const carAwd = (c as { awd?: boolean }).awd ?? carHasAWD(c);
    if (hasSegs) {
      if (!carMatchesSegs(c, bodySegs)) return false; // segOk: match segment
      if (!wantsBreak && allBreak) return false; // segOk: A4 exclusion break
      if (awdWanted && !carAwd) return false; // segOk: A6 AWD (flag catalogue)
    } else {
      if (!wantsBreak && allBreak) return false; // segOk: A4 break par défaut
      // Fix bug "B" (2026-06-15) : modificateurs (break/AWD) coches SANS
      // carrosserie de base => getBodySegs renvoie [] => hasSegs=false, donc
      // ni break ni AWD n etaient imposes (une e-C3 traction passait en
      // "break + AWD"). On impose les modificateurs ici, via les flags.
      if (wantsBreak && !segs.some((sg) => BREAK_SEGS.has(sg))) return false;
      if (awdWanted && !carAwd) return false;
    }
    return true;
  };

  // Niveau 0 : FENÊTRE budget V1 [budget − gap, budget] (port A2, 2026-06-01).
  // Exclut le trop haut (net > budget) ET le trop bas (net < budget − gap).
  // gap0 = 5 000 € (budget ≤ 30k) sinon 10 000 € ; s'élargit par paliers de gap0
  // QUE si la fenêtre est vide, plafonné à 0.6 × budget (V1 l. 21639-21650).
  // NET = brut − bonus écolo (A3).
  const gap0 = budget <= 30000 ? 5000 : 10000;
  let pool: Vehicle[] = [];
  for (let gap = gap0; pool.length === 0 && gap <= 0.6 * budget; gap += gap0) {
    pool = src.filter((c) => {
      const net = netPriceAtAge(c, age, country);
      if (net > budget || net < budget - gap) return false; // A2 fenêtre + A3 NET
      return passes(c);
    });
  }
  let isFallback = false;

  // Niveau 1 : 1.3 × budget si N0 vide. Fallback signalé.
  if (pool.length === 0) {
    isFallback = true;
    pool = src.filter((c) => netPriceAtAge(c, age, country) <= 1.3 * budget && passes(c));
  }

  // Niveau 2 : 2 × budget si N1 vide.
  if (pool.length === 0) {
    pool = src.filter((c) => netPriceAtAge(c, age, country) <= 2 * budget && passes(c));
  }

  // Niveau 3 : DB entier trié par proximité budget si toujours vide.
  // Ici on accepte la relaxation segments (expand 2) ET la relaxation fenêtre
  // production (pas de filtre) pour ne jamais retourner une colonne vide.
  if (pool.length === 0) {
    pool = src.filter((c) => {
      if (!c || !c.id) return false;
      if (hasSegs && !carMatchesSegs(c, _expandSegments([...bodySegs], 2))) return false;
      return true;
    })
      .slice()
      .sort((a, b) => {
        // A3 : proximité au budget mesurée en NET, cf. V1 ligne 26140
        // (`Math.abs(netA - budget) - Math.abs(netB - budget)`).
        const netA = netPriceAtAge(a, age, country);
        const netB = netPriceAtAge(b, age, country);
        return Math.abs(netA - budget) - Math.abs(netB - budget);
      })
      .slice(0, 10);
  }

  // Convertit les véhicules retenus en TrichotomyOption (calcule TCO réel)
  // en simulant un RankedVehicle minimal — buildOption recalcule le TCO via calcTco.
  // Le clamp `effectiveAgeFor` aligne ce pool sur la logique V1 (présente dans
  // rankWithRelaxation) : un véhicule trop récent pour l'âge demandé voit son
  // âge clampé au max possible (CURRENT_YEAR - genYear). Sans ce clamp, on
  // affichait des prix fictifs (MG 5 BEV « 2016 » à 5 233 €).
  const options = pool.map((v) => {
    const effAge = effectiveAgeFor(v, age);
    const rv: RankedVehicle = {
      car: v,
      effectiveAge: effAge,
      tcoMonthly: 0,
      age,
      purchPrice: 0,
      net: 0,
      level: 0,
    };
    return buildOption(rv, stRef, country);
  });
  // B1 (port V1, 2026-05-29) : tri par score multifactoriel, pas par TCO seul.
  // V1 `carsForBudget` (l. 21651-21654) trie par
  //   `carPrefScore(car, preferredPt) + (age > 0 ? segRankBoost(car, budget, age) : 0)`
  // décroissant, départage par `calcMonthlyTotal(car, age)` croissant — soit la
  // mensualité TOTALE (TCO + assurance/12 + taxe/12), PAS `.mo` (TCO seul).
  // Scores et mensualités totales précalculés une fois par option.
  const scoreOf = new Map<TrichotomyOption, number>();
  const moTotalOf = new Map<TrichotomyOption, number>();
  // ALIGN_WEIGHT : poids des questions QUALITATIVES (transport/plaisir + thèmes
  // subjectifs novice) dans le score de pertinence qui DÉFINIT le bucket. Les
  // questions priorité (cost/ratio/premium/sport/eco) + segment sont déjà dans
  // carPrefScore ; ici on ajoute les signaux qui en étaient absents pour qu'ils
  // comptent eux aussi. Réglable : plus grand => ces réponses pèsent davantage
  // sur QUI entre dans le bucket (avant que le coût ne départage à l'intérieur).
  const ALIGN_WEIGHT = 10;
  for (const opt of options) {
    const base = carPrefScore(opt.vehicle, opt.pt, stRef);
    const boost = age > 0 ? segRankBoost(opt.vehicle, budget, age, country) : 0;
    const align = ALIGN_WEIGHT * subjectiveAlignmentOf(opt.vehicle, stRef);
    void bevRangePenalty; // malus remplace par exclusion (cf. bevExcludedForRange)
    scoreOf.set(opt, base + boost + align);
    moTotalOf.set(opt, calcMonthlyTotal(opt.vehicle, age, stRef, country) || 0);
  }
  // Départage = COÛT dans un BUCKET DE PERTINENCE (demande Jeremie 2026-06-08 ;
  // divergence assumée vs V1 carsForBudget qui triait le score d'abord).
  //   1) Le score (carPrefScore + segRankBoost) définit QUI CORRESPOND à la demande
  //      (segment / priorité / marque) : bucket = options dont le score est à
  //      <= RELEVANCE_MARGIN du meilleur. Le score ne CLASSE plus, il QUALIFIE.
  //   2) DANS ce bucket, classement par mensualité TOTALE croissante → le top est
  //      la voiture LA MOINS CHÈRE parmi celles qui correspondent au choix.
  //   3) Les options hors bucket (moins pertinentes) suivent, aussi triées par coût,
  //      pour conserver le spectre / les alternatives (aucune option supprimée).
  // RELEVANCE_MARGIN = le curseur d'arbitrage « pertinence <-> prix » (réglable :
  // plus grand => le bucket s'élargit et le prix prime davantage ; plus petit =>
  // on colle au meilleur score avant de regarder le prix).
  const RELEVANCE_MARGIN = 80;
  const maxScore = options.reduce((m, o) => Math.max(m, scoreOf.get(o) ?? 0), -Infinity);
  const corresponds = (o: TrichotomyOption): boolean =>
    (scoreOf.get(o) ?? 0) >= maxScore - RELEVANCE_MARGIN;
  // ── Étage 2 : PORTE STYLE (filtre dur, modulé par la relation au véhicule) ───
  // Filtre sur l'alignement subjectif PUR (thèmes archétypes + relation), SANS le
  // prix : le prix ne départage qu'À L'INTÉRIEUR (étage 3). « plaisir » = porte
  // stricte ; « transport » = porte large (pragmatique, le TCO prime). Clé de tri
  // PRIORITAIRE et non une suppression : alignés devant, autres en repli dessous
  // (jamais de colonne vide). Inactif si aucun style exprimé → tri identique à avant.
  const rel = stRef.vehicle_relationship;
  const styleThemes = stRef.subjectiveThemes ?? [];
  const styleActive = styleThemes.length > 0 || rel === 'plaisir' || rel === 'transport';
  const alignOf = new Map<TrichotomyOption, number>();
  let alignMax = -Infinity;
  if (styleActive) {
    for (const opt of options) {
      const a = subjectiveAlignmentOf(opt.vehicle, stRef);
      alignOf.set(opt, a);
      if (a > alignMax) alignMax = a;
    }
  }
  // STYLE_TOL : tolérance en POINTS sous le mieux aligné. Plus petit = plus strict.
  // À RÉGLER sur tests réels (plaisir strict < neutre < transport).
  const STYLE_TOL_PLAISIR = 4;
  const STYLE_TOL_NEUTRAL = 8;
  const STYLE_TOL_TRANSPORT = 16;
  const styleTol =
    rel === 'plaisir' ? STYLE_TOL_PLAISIR : rel === 'transport' ? STYLE_TOL_TRANSPORT : STYLE_TOL_NEUTRAL;
  const stylePass = (o: TrichotomyOption): boolean =>
    !styleActive || (alignOf.get(o) ?? 0) >= alignMax - styleTol;

  options.sort((a, b) => {
    // 1) PORTE STYLE (dure, modulée par plaisir/transport) : les alignés d'abord.
    const sa = stylePass(a);
    const sb = stylePass(b);
    if (sa !== sb) return sa ? -1 : 1;
    // 2) Bucket de pertinence existant (carPrefScore + segment).
    const ca = corresponds(a);
    const cb = corresponds(b);
    if (ca !== cb) return ca ? -1 : 1; // pertinents (bucket) d'abord
    // 3) COÛT croissant — le prix ne départage qu'ICI, à l'intérieur de la porte.
    return (moTotalOf.get(a) ?? 0) - (moTotalOf.get(b) ?? 0);
  });

  // Déduplication (port V1 2 passes + renforcement V2 2026-06-01) :
  //   1) `seen` par id exact.
  //   2) `seenNamePt` par clé = 3 mots du nom NORMALISÉ + '_' + pt + '_' + engine_id.
  // L'`engine_id` (propagé par db-builder depuis le catalog) garde les moteurs
  // RÉELLEMENT différents : « BMW Série 3 320i » ≠ « …340i », « Classe C C200 »
  // ≠ « Classe C 220d » (même clé nom+pt, engine_id distinct → tous gardés).
  // La normalisation du nom (retrait des qualificatifs « (essence) »…) fusionne
  // les vrais doublons même-moteur (les 3 Octavia ICE, engine_id=octavia → 1).
  // `pt` dans la clé empêche de fusionner deux motorisations ; `name` empêche de
  // fusionner deux modèles partageant un engine_id générique (« base »).
  const seen = new Set<string>();
  const seenNamePt = new Set<string>();
  const deduped: TrichotomyOption[] = [];
  for (const opt of options) {
    const v = opt.vehicle as { name?: string; id?: string; engine_id?: string };
    const id = v.id ?? '';
    if (!id || seen.has(id)) continue;
    seen.add(id);
    const cleanName = cleanVehicleName(v.name ?? '');
    const nameKey =
      cleanName.split(' ').slice(0, 3).join(' ').toLowerCase() +
      '_' + opt.pt +
      '_' + (v.engine_id ?? '');
    if (seenNamePt.has(nameKey)) continue;
    seenNamePt.add(nameKey);
    deduped.push(opt);
  }

  return { options: deduped.slice(0, 12), isFallback };
}

/**
 * Clé modèle pour la déduplication d'AFFICHAGE — port V1 `_dedupKeyChip`
 * (l.25408) : `brand/model_family` (ex. "skoda/octavia"), ou à défaut l'id sans
 * suffixe variante/pt/digit. Toutes les variantes d'un même modèle (Octavia iV,
 * TDI, base) tombent sur la même clé → une seule survit dans une liste affichée.
 */
function modelKey(v: { brand?: string; model_family?: string; id?: string }): string {
  if (v.model_family) return (v.brand ?? '') + '/' + v.model_family;
  const baseId = (v.id ?? '')
    .split('__')[0]
    .replace(/_(xdrive|awd|quattro|4matic|phev|bev|hev|ice|die|tdi|tfsi|tsi)$/i, '')
    .replace(/_[0-9]+$/, '');
  return (v.brand ?? '') + '/' + baseId;
}

/** Garde une seule option par modèle (la 1ʳᵉ rencontrée = la mieux classée). */
function dedupByModel(opts: TrichotomyOption[]): TrichotomyOption[] {
  const seen = new Set<string>();
  const out: TrichotomyOption[] = [];
  for (const o of opts) {
    const k = modelKey(o.vehicle as { brand?: string; model_family?: string; id?: string });
    if (seen.has(k)) continue;
    seen.add(k);
    out.push(o);
  }
  return out;
}

/** Construit une AgeColumn à partir du ranking d'un âge + DB pour le pool étendu. */
function buildColumn(
  age: number,
  ranking: RankedVehicle[],
  level: number,
  stRef: ScoringStateRef & FilterStateRef,
  country: Country,
  bodySegs: Segment[],
  lang: LabelLang,
  DB: readonly Vehicle[],
): AgeColumn {
  const bucket = ageToBucket(age);

  // Pool unique (B, 2026-06-01) — retour mono-pool après retour Jeremie : le
  // two-pool V1 (top = rank ≤ budget, liste = 1.3×) produit un gros-titre dont
  // le prix n'a « aucun rapport » avec la 1ʳᵉ voiture listée. On collapse :
  // `top = options[0]`, donc le gros-titre EST la 1ʳᵉ voiture de la liste →
  // cohérence prix headline ↔ liste. Pool windowé [budget−gap, budget] (≤ budget,
  // pas de voiture trop basse type MG 5 à 10k, pas de dépassement 1.3×).
  // Divergence assumée vs V1 (qui sépare les deux pools) au profit de la cohérence.
  const budget = (stRef as { budget?: number }).budget ?? 0;
  const poolResult = budget > 0
    ? buildExtendedPool(DB, age, budget, bodySegs, stRef, country)
    : { options: [] as TrichotomyOption[], isFallback: false };
  const extendedPool = poolResult.options;
  const isFallback = poolResult.isFallback;

  const top = extendedPool.length > 0 ? extendedPool[0] : null;

  // Groupe le pool étendu par PowertrainGroup, max 3 par groupe (V1 align)
  const byPtGroup: Partial<Record<PowertrainGroup, TrichotomyOption[]>> = {};
  for (const opt of extendedPool) {
    if (!byPtGroup[opt.ptGroup]) byPtGroup[opt.ptGroup] = [];
    byPtGroup[opt.ptGroup]!.push(opt);
  }
  for (const g of Object.keys(byPtGroup) as PowertrainGroup[]) {
    byPtGroup[g] = dedupByModel(byPtGroup[g]!).slice(0, 3);
  }

  // Liste plate (toutes options classées par TCO) — utilisée si on affiche
  // sans filtre pt. Dédup par modèle (V1 _dedupKeyChip) puis max 5 pour la card.
  const options = dedupByModel(extendedPool).slice(0, 5);

  return {
    age, bucket, isTopColumn: false,
    top, byPtGroup, options,
    alsoTopInAges: [], level,
    matchLevel: computeMatchLevel(top?.vehicle ?? null, bodySegs, lang),
    isFallback,
  };
}

/**
 * Calcule la fenêtre 3 visibles centrée sur l'index donné (V1 algo).
 * idx 0 → [0,1,2] ; idx 4 → [2,3,4] ; sinon → [idx-1, idx, idx+1].
 */
export function getVisibleWindow(centerIdx: number): readonly [number, number, number] {
  if (centerIdx <= 0) return [0, 1, 2];
  if (centerIdx >= 4) return [2, 3, 4];
  return [centerIdx - 1, centerIdx, centerIdx + 1];
}

/**
 * Détermine le label positionnel d'une colonne visible (V1 algo, ligne 26207).
 *
 * @param column         La colonne en cours de classification
 * @param position       Sa position dans visibleColumns (0, 1 ou 2)
 * @param visibleColumns Les 3 AgeColumn visibles dans l'ordre
 */
export function labelForColumn(
  column: AgeColumn,
  position: number,
  visibleColumns: readonly AgeColumn[],
): ColumnLabel {
  // 1. topColumn → mise en valeur (badge "MEILLEUR BUDGET")
  if (column.isTopColumn) return 'best_budget';
  // 2. Si pas de top (colonne vide), on retourne 'more_car' par défaut (le rendu UI filtrera)
  if (!column.top) return 'more_car';
  // 3. 1ère colonne visible (la plus jeune) → référence "Même catégorie"
  if (position === 0) return 'same_category';

  // 4. Mêmes véhicule que colonne 0 visible → "Même modèle — prix réduit"
  const col0 = visibleColumns[0];
  if (col0 && col0.top && col0.top.vehicle.id === column.top.vehicle.id) {
    return 'same_model_lower_price';
  }

  // 5. Comparaison segment : si segment supérieur → "Upgrade"
  const col0Seg = col0?.top ? primarySeg(col0.top.vehicle) : null;
  const colSeg = primarySeg(column.top.vehicle);
  if (col0Seg && colSeg) {
    const col0Rank = SEG_RANK[col0Seg] ?? 0;
    const colRank = SEG_RANK[colSeg] ?? 0;
    if (colRank > col0Rank) return 'segment_upgrade';
  }

  // 6. Sinon → "Plus de voiture pour votre budget"
  return 'more_car';
}

// ─── Moteur principal ────────────────────────────────────────────────────────

/**
 * Calcule la trichotomie complète : 5 colonnes (une par âge) + détermine
 * topColumn (âge recommandé pour le hero) + fenêtre visible par défaut.
 */
export function getRecWithTrichotomy(
  DB: readonly Vehicle[],
  stRef: ScoringStateRef & FilterStateRef,
  country: Country,
  lang: LabelLang = 'fr',
): RecResultWithTrichotomy {
  const bodySegs = getBodySegs(stRef.body);
  const hasUserSegment = bodySegs.length > 0;

  // Étape 1 : calcule 5 colonnes (une par âge)
  const buildAllAges = (sr: ScoringStateRef & FilterStateRef): AgeColumn[] =>
    AGE_GRID.map((age) => {
      const r = rankWithRelaxation(DB, sr, age, country);
      return buildColumn(age, r.rankings, r.level, sr, country, bodySegs, lang, DB);
    });
  let byAge: AgeColumn[] = buildAllAges(stRef);
  // Repli anti-ecran-vide : si une preference d'origine est posee et qu'AUCUNE
  // colonne ne ressort (zero match), on relache le filtre origine + flag UI.
  let originRelaxed = false;
  if ((stRef.origin_prefs?.length ?? 0) > 0 && byAge.every((c) => !c.top)) {
    byAge = buildAllAges({ ...stRef, origin_prefs: [] });
    originRelaxed = true;
  }
  // Note BEV : des VE faible autonomie ont-ils ete ecartes pour ce profil ?
  const bevRangeExcluded =
    (stRef.trips === 'long' || stRef.trips === 'vlong') &&
    DB.some((c) => bevExcludedForRange(c, stRef.trips));

  // Étape 2 : trouve topColumnIdx = colonne avec le meilleur top.mo
  let topColumnIdx = -1;
  let bestMo = Infinity;
  for (let i = 0; i < byAge.length; i++) {
    const col = byAge[i];
    if (col.top && col.top.mo > 0 && col.top.mo < bestMo) {
      bestMo = col.top.mo;
      topColumnIdx = i;
    }
  }
  if (topColumnIdx < 0) topColumnIdx = 0; // fallback
  byAge[topColumnIdx].isTopColumn = true;

  // Étape 3 : calcule "alsoTopInAges" — si le top.vehicle d'une colonne
  // apparaît aussi comme top dans d'autres colonnes, on liste leurs âges.
  for (let i = 0; i < byAge.length; i++) {
    const colI = byAge[i];
    if (!colI.top) continue;
    const sharedAges: number[] = [];
    for (let j = 0; j < byAge.length; j++) {
      if (i === j) continue;
      const colJ = byAge[j];
      if (colJ.top && colJ.top.vehicle.id === colI.top.vehicle.id) {
        sharedAges.push(colJ.age);
      }
    }
    colI.alsoTopInAges = sharedAges;
  }

  // refSegment = segment user si bodySegs non vide, sinon segment du topColumn.top
  const refSegment: Segment | null = hasUserSegment
    ? (bodySegs[0] ?? null)
    : (byAge[topColumnIdx].top ? primarySeg(byAge[topColumnIdx].top!.vehicle) : null);

  return {
    byAge,
    topColumnIdx,
    defaultVisibleIdx: getVisibleWindow(topColumnIdx),
    originRelaxed,
    bevRangeExcluded,
    hasUserSegment,
    refSegment,
  };
}
