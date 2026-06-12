/**
 * Recommendation engine V2 — bestPt + getRec + _rankWithRelaxation_v53.
 *
 * Source v64.0.4 :
 *   - bestPt (ligne 21725) : meilleur powertrain pour l'utilisateur
 *   - getRec (ligne 21928) : recommandation complète (best + refCar + ptComp)
 *   - _rankWithRelaxation_v53 (ligne 20995) : ranking avec assouplissement progressif
 *
 * Refactor V2 : pas de globale, tout passé en params. Retourne un objet DONNÉES
 * pur (pas de HTML). La couche UI génère le HTML séparément.
 */

import type {
  Vehicle,
  Powertrain,
  Country,
  Segment,
  TcoResult,
} from './types';
import { calcTco } from './tco-engine';
import { purchAtAge, newPFor } from './pricing';
import { incForCar } from './incentives';
import {
  getBodySegs,
  wantsAWD,
  carHasAWD,
  carHasAWD_v609,
} from './body-segments';
import { carHasAWDFromCatalog } from './catalog';
import { dbForAge } from './db-builder';
import { applyFilters } from './filters';
import type { FilterStateRef } from './filters';
import {
  scorePt,
  carPrefScore,
  tcoMonthly,
  getKm,
  home,
} from './scoring';
import type { ScoringStateRef } from './scoring';
import type { SubjectiveScores, VehicleRelationship } from './types';
import { subjectiveAlignment, relationshipAlignment } from './novice-axis';
import type { AxisTheme } from './novice-axis';

// ─────────────────────────────────────────────────────────────────────────────
// Types des outputs Palier 3c
// ─────────────────────────────────────────────────────────────────────────────

/** Élément de la grille comparative ptComp. */
export interface PtCompItem {
  pt: Powertrain;
  mo: number;
  gp: number;
  name: string;
}

/** Résultat agrégé pour ranking individuel d'un véhicule (level 0-3). */
export interface RankedVehicle {
  car: Vehicle;
  tcoMonthly: number;
  age: number;
  effectiveAge: number;
  purchPrice: number;
  net: number;
  level: number;
}

/** Résultat de _rankWithRelaxation_v53. */
export interface RankingResult {
  rankings: RankedVehicle[];
  /** Level atteint (0-3 = match, 4 = abandon). */
  level: number;
}

/** Résultat brut de getRec (données pures, sans HTML). */
export interface RecResult {
  best: Powertrain;
  refCar: Vehicle;
  bTco: TcoResult;
  iceTco: TcoResult;
  bodySegs: Segment[];
  ptComp: PtCompItem[];
}

// ─────────────────────────────────────────────────────────────────────────────
// Constantes
// ─────────────────────────────────────────────────────────────────────────────

/** Année courante V2 (utilisée pour effectiveAge). */
const CURRENT_YEAR = 2026;

/** Ages testés par bestPt et ptComp. */
const TEST_AGES: readonly number[] = [0, 2, 5];

/** Tous les powertrains dans l'ordre de présentation. */
const ALL_POWERTRAINS: readonly Powertrain[] = ['ice', 'hev', 'phev', 'bev', 'die'];

// ─────────────────────────────────────────────────────────────────────────────
// bestPt — meilleur powertrain pour l'utilisateur
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Sélectionne le meilleur powertrain pour l'utilisateur.
 *
 * Source : v64.0.4 ligne 21725.
 *
 * Algorithme :
 *   1. Trie les 5 PT par scorePt(pt) décroissant
 *   2. Premier passage : prend le premier PT ayant ≥1 véhicule (age 0/2/5)
 *      sous budget ET matchant body+AWD
 *   3. Second passage : prend le premier PT sous budget (sans contrainte body/AWD)
 *   4. Sinon retourne le top scorePt brut
 *
 * @param DB      Pool de véhicules
 * @param stRef   État utilisateur
 * @param country Pays
 */
export function bestPt(
  DB: readonly Vehicle[],
  stRef: ScoringStateRef,
  country: Country,
): Powertrain {
  const ranked = [...ALL_POWERTRAINS].sort(
    (a, b) => scorePt(b, DB, stRef, country) - scorePt(a, DB, stRef, country),
  );
  const bodySegs = getBodySegs(stRef.body);
  const awdWanted = wantsAWD(stRef.bodyMod);

  // Premier passage : strict
  for (const pt of ranked) {
    const hasMatch = TEST_AGES.some((age) =>
      // A1 : historiques exclus du neuf (age 0), inclus en occasion.
      dbForAge(DB, age).some((c) => {
        if (c.pt !== pt) return false;
        const net = purchAtAge(c, age, country) - incForCar(c, age);
        const segOk =
          bodySegs.length === 0 ||
          (c.seg ?? []).some((s) => bodySegs.includes(s));
        const awdOk = !awdWanted || carHasAWD(c);
        return net <= stRef.budget && segOk && awdOk;
      }),
    );
    if (hasMatch) return pt;
  }

  // Second passage : sans contrainte body/AWD
  for (const pt of ranked) {
    const hasMatch = TEST_AGES.some((age) =>
      // A1 : historiques exclus du neuf (age 0), inclus en occasion.
      dbForAge(DB, age).some(
        (c) =>
          c.pt === pt &&
          purchAtAge(c, age, country) - incForCar(c, age) <= stRef.budget,
      ),
    );
    if (hasMatch) return pt;
  }

  // Aucun fallback : top scorePt brut
  return ranked[0];
}

// ─────────────────────────────────────────────────────────────────────────────
// _rankWithRelaxation_v53 — ranking avec assouplissement progressif
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Effectue le ranking d'un pool en tentant chaque niveau d'assouplissement (0-3).
 *
 * Source : v64.0.4 ligne 20995.
 *
 * Logique :
 *   - Pour chaque level 0..3 : applique applyFilters, scorePar tcoMonthly
 *   - Retourne le premier level non vide
 *   - Si tous vides : retourne level=4 (abandon)
 *
 * Inclut le clamp `effectiveAge` v64.0.4 : si la génération du véhicule
 * (genYear) est postérieure à `age` années en arrière, force l'âge effectif
 * à `CURRENT_YEAR - genYear`.
 *
 * @param DB      Pool de véhicules
 * @param stRef   État utilisateur (FilterStateRef + age + dept + etc.)
 * @param age     Catégorie d'âge demandée
 * @param country Pays
 */
/**
 * Incrément 3 (option B) — réordonne un classement DÉJÀ trié par TCO pour que le
 * top soit l'optimum TCO PARMI les véhicules alignés avec l'archétype (thèmes),
 * en CONSERVANT toute la liste derrière (le spectre du trio novice survit).
 *
 * Sous-ensemble aligné = moitié haute par score d'alignement (somme sur les
 * thèmes) — même seuil que le tri novice. Repli : pool <= 3 ou aucun thème →
 * pas de réordonnancement (déjà TCO pur). Ne supprime jamais de véhicule.
 */
function reorderAlignedFirst(
  scored: RankedVehicle[],
  themes: readonly AxisTheme[],
  rel?: VehicleRelationship | null,
): RankedVehicle[] {
  const MIN = 3;
  // Réordonne si thèmes subjectifs (novice) OU réponse Transport/Plaisir (tous
  // parcours, §6.1). Sinon tri TCO pur = parité V1.
  if (scored.length <= MIN || (themes.length === 0 && !rel)) return scored;
  const align = (r: RankedVehicle): number => {
    const s = (r.car as Vehicle & { subjective_scores?: SubjectiveScores }).subjective_scores;
    return (
      themes.reduce((acc, t) => acc + subjectiveAlignment(t, s), 0) +
      relationshipAlignment(rel, s)
    );
  };
  const byAlign = [...scored].sort((a, b) => align(b) - align(a));
  const cut = Math.max(MIN, Math.ceil(byAlign.length / 2));
  const alignedSet = new Set(byAlign.slice(0, cut));
  // `scored` est déjà trié par TCO → on préserve cet ordre dans chaque groupe.
  const aligned = scored.filter((r) => alignedSet.has(r));
  const rest = scored.filter((r) => !alignedSet.has(r));
  return [...aligned, ...rest];
}

export function rankWithRelaxation(
  DB: readonly Vehicle[],
  stRef: FilterStateRef & ScoringStateRef,
  age: number,
  country: Country,
): RankingResult {
  for (let level = 0; level <= 3; level++) {
    // A1 : historiques exclus du neuf (age 0), inclus en occasion (SSOT, flag).
    const pool = applyFilters(dbForAge(DB, age), stRef, age, level, country);
    if (pool.length === 0) continue;

    const scored: RankedVehicle[] = pool
      .map((car) => {
        // v64.0.4 : effectiveAge clamp si génération trop récente
        const effectiveAge =
          (car as Vehicle & { genYear?: number }).genYear &&
          CURRENT_YEAR - (car as Vehicle & { genYear?: number }).genYear! < age
            ? Math.max(0, CURRENT_YEAR - (car as Vehicle & { genYear?: number }).genYear!)
            : age;
        const purch = purchAtAge(car, effectiveAge, country);
        const inc = incForCar(car, effectiveAge);
        return {
          car,
          tcoMonthly: tcoMonthly(car, effectiveAge, stRef, country),
          age,
          effectiveAge,
          purchPrice: purch,
          net: purch - inc,
          level,
        };
      })
      .filter((s) => s.tcoMonthly > 0);

    if (scored.length > 0) {
      scored.sort((a, b) => a.tcoMonthly - b.tcoMonthly);
      // Incr 3 (option B) : thèmes subjectifs déclarés (novice) → réordonne
      // aligné-d'abord (top = TCO-best parmi alignés), liste complète conservée.
      // Sans thèmes (expert/standard) → tri TCO pur = parité V1 stricte.
      const themes = (stRef as ScoringStateRef).subjectiveThemes;
      const rel = (stRef as ScoringStateRef).vehicle_relationship;
      const rankings =
        (themes && themes.length > 0) || rel
          ? reorderAlignedFirst(scored, themes ?? [], rel)
          : scored;
      return { rankings, level };
    }
  }

  return { rankings: [], level: 4 };
}

// ─────────────────────────────────────────────────────────────────────────────
// getRec — recommandation complète
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Recommandation complète : best + refCar + bTco + iceTco + bodySegs + ptComp.
 *
 * Source : v64.0.4 ligne 21928 (partie données pures, sans HTML).
 *
 * Logique :
 *   1. best = bestPt(DB, stRef, country)
 *   2. bodySegs = getBodySegs(stRef.body)
 *   3. refCar = premier véhicule du DB matchant best + body + AWD
 *      fallback : premier du best, sinon DB[0]
 *   4. bTco = calcTco sur refCar à age=0
 *   5. iceRef = premier véhicule ICE du DB
 *   6. iceTco = calcTco sur iceRef à age=0
 *   7. ptComp = pour chaque PT, le véhicule représentatif sous budget+segOk
 *      (fallback wider si pool vide)
 *
 * Le HTML (warns, why, localBar, beHtml) NE FAIT PAS PARTIE de cette fonction
 * en V2. Il sera généré par la couche UI à partir de l'objet RecResult.
 */
export function getRec(
  DB: readonly Vehicle[],
  stRef: ScoringStateRef,
  country: Country,
): RecResult {
  const best = bestPt(DB, stRef, country);
  const bodySegs = getBodySegs(stRef.body);
  const km = getKm(stRef.km);
  const trips = stRef.trips ?? 'mixed';
  const awdWanted = wantsAWD(stRef.bodyMod);

  // A1 : tout ce que getRec construit ici est au neuf (refCar, bTco, iceRef,
  // ptComp à age 0) → on travaille sur la vue sans générations historiques.
  // bestPt (ci-dessus) gère son propre gate par âge en interne.
  const DB0 = dbForAge(DB, 0);

  // refCar : cascade de 3 niveaux
  const refCar: Vehicle =
    DB0.find(
      (c) =>
        c.pt === best &&
        (bodySegs.length === 0 ||
          (c.seg ?? []).some((s) => bodySegs.includes(s))) &&
        (!awdWanted || carHasAWD(c)),
    ) ??
    DB0.find((c) => c.pt === best) ??
    DB[0];

  // TCO sur refCar (age 0)
  const bTco: TcoResult = calcTco({
    pt: best,
    newP: newPFor(refCar, country),
    brand: refCar.brand,
    age: 0,
    km,
    trips,
    charging: stRef.charging ?? 'no',
    urban: stRef.urban,
    dept: stRef.dept,
    country,
    driverAge: stRef.age,
  });

  // ICE reference (pour comparaison)
  const iceRef: Vehicle = DB0.find((c) => c.pt === 'ice') ?? DB[0];
  const iceTco: TcoResult = calcTco({
    pt: 'ice',
    newP: newPFor(iceRef, country),
    brand: iceRef.brand,
    age: 0,
    km,
    trips,
    charging: stRef.charging ?? 'no',
    urban: stRef.urban,
    dept: stRef.dept,
    country,
    driverAge: stRef.age,
  });

  // ptComp : grille comparative par powertrain
  // Inclut 'die' si best=die OU trips long/vlong, sinon exclut
  const ptList: Powertrain[] =
    best === 'die' || trips === 'long' || trips === 'vlong'
      ? ['ice', 'hev', 'phev', 'bev', 'die']
      : ['ice', 'hev', 'phev', 'bev'];

  const ptComp: PtCompItem[] = ptList
    .map((pt): PtCompItem | null => {
      const pool = DB0.filter((car) => {
        if (car.pt !== pt) return false;
        const net = purchAtAge(car, 0, country) - incForCar(car, 0);
        const segOk =
          bodySegs.length === 0 ||
          (car.seg ?? []).some((s) => bodySegs.includes(s));
        return net <= stRef.budget && segOk;
      });
      const wider = DB0.filter((c) => c.pt === pt);
      const candidates = pool.length > 0 ? pool : wider;
      if (candidates.length === 0) return null;

      const ref = [...candidates].sort(
        (a, b) => carPrefScore(b, pt, stRef) - carPrefScore(a, pt, stRef),
      )[0];

      if (!ref) return null;

      const tc = calcTco({
        pt,
        newP: newPFor(ref, country),
        brand: ref.brand,
        age: 0,
        km,
        trips,
        charging: stRef.charging ?? 'no',
        urban: stRef.urban,
        dept: stRef.dept,
        country,
        driverAge: stRef.age,
      });

      return {
        pt,
        mo: tc.mo,
        gp: purchAtAge(ref, 0, country) - incForCar(ref, 0),
        name: ref.name,
      };
    })
    .filter((x): x is PtCompItem => x !== null);

  return {
    best,
    refCar,
    bTco,
    iceTco,
    bodySegs,
    ptComp,
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// #4 — Alternatives budget + alternative de motorisation (port V1)
// ─────────────────────────────────────────────────────────────────────────────

/** Mode d'affichage de la reco (port V1 `determineDisplayMode`, l.21789). */
export type DisplayMode =
  | 'main_with_pt_confirmation'
  | 'main_with_alternative'
  | 'main_only';

/** Alternative de motorisation retenue (port V1 `getPtAlternative`). */
export interface PtAlternative {
  car: Vehicle;
  score: number;
  pt: Powertrain;
}

/**
 * Pool d'alternatives budget — port V1 (l.26459) : neuf (age 0) + occasions
 * récentes (2 et 5 ans), chacune plafonnée à 1.3× budget, segment utilisateur
 * respecté, dédupé par id (1ʳᵉ occurrence = âge le plus bas). Sert de base à
 * `getPtAlternative` (et peut alimenter une liste « autres options »).
 */
export function buildBudgetAltPool(
  DB: readonly Vehicle[],
  stRef: ScoringStateRef,
  country: Country,
): Vehicle[] {
  const bodySegs = getBodySegs(stRef.body);
  const cap = Math.round(1.3 * (stRef.budget ?? 0));
  const segOk = (c: Vehicle): boolean =>
    bodySegs.length === 0 || (c.seg ?? []).some((s) => bodySegs.includes(s));
  const seen = new Set<string>();
  const out: Vehicle[] = [];
  for (const age of [0, 2, 5]) {
    for (const c of dbForAge(DB, age)) {
      if (!c?.id || seen.has(c.id)) continue;
      const net = purchAtAge(c, age, country) - incForCar(c, age);
      if (net > 0 && net <= cap && segOk(c)) {
        seen.add(c.id);
        out.push(c);
      }
    }
  }
  return out;
}

/**
 * Meilleure alternative de motorisation préférée — port V1 `getPtAlternative`
 * (l.21746). Filtre le pool sur `preferredPt`, score via `carPrefScore`, renvoie
 * le mieux scoré PAS déjà présent dans la reco principale (`mainTopIds`).
 *
 * @param mainTopIds ids des véhicules déjà affichés en tête (tops de colonnes
 *   trichotomie) — à fournir par l'orchestration (store), pas par getRec dont le
 *   refCar est forcé au pt `best`.
 */
export function getPtAlternative(
  cars: readonly Vehicle[],
  preferredPt: Powertrain | null,
  mainTopIds: readonly string[],
  stRef: ScoringStateRef,
): PtAlternative | null {
  if (cars.length === 0 || !preferredPt) return null;
  const exclude = new Set(mainTopIds);
  const matching = cars.filter((c) => c.pt === preferredPt);
  if (matching.length === 0) return null;
  const scored = matching
    .map((car) => ({ car, score: carPrefScore(car, preferredPt, stRef), pt: preferredPt }))
    .sort((a, b) => b.score - a.score);
  return scored.find((s) => s.car.id != null && !exclude.has(s.car.id)) ?? null;
}

/**
 * Décide le mode d'affichage — port V1 `determineDisplayMode` (l.21789).
 *   - reco principale contient déjà la motorisation préférée → confirmation
 *   - sinon, une alternative existe → on l'affiche
 *   - sinon → reco seule
 */
export function determineDisplayMode(
  mainTopCars: readonly Vehicle[],
  ptAlternative: PtAlternative | null,
  preferredPt: Powertrain | null,
): DisplayMode {
  if (!preferredPt) return 'main_only';
  if (mainTopCars.some((c) => c && c.pt === preferredPt)) {
    return 'main_with_pt_confirmation';
  }
  return ptAlternative ? 'main_with_alternative' : 'main_only';
}
