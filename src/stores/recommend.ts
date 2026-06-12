/**
 * Client de l'API de recommandation (Phase 3 — alignement V1 v62.x 2026-05-29).
 *
 * 2026-05-29 (v4) — refonte mécanique V1 :
 * Le store gère désormais une **fenêtre 3-sur-5** au lieu d'un âge unique
 * sélectionné. L'utilisateur clique une pill → la fenêtre se recentre sur
 * cette pill. Le hero, lui, reste sur `topColumn` (âge au meilleur TCO global)
 * indépendamment de la fenêtre — sauf à ce que l'user clique explicitement.
 *
 * État exposé :
 *   - $recResult         : réponse complète /api/recommend (5 colonnes byAge)
 *   - $recStatus         : idle/loading/success/error
 *   - $bucketOverrideIdx : index 0-4 si l'user a cliqué une pill, sinon null
 *   - $visibleIdx        : 3 indices visibles (override sinon defaultVisibleIdx)
 *   - $visibleColumns    : 3 AgeColumn correspondants
 *   - $topColumn         : AgeColumn du topColumn (= âge recommandé) pour hero
 *   - $isOverridden      : true si l'user a override (afficher bouton ↺)
 */

import { atom, computed } from 'nanostores';
import type { ScoringStateRef } from '@/lib/scoring';
import type { RecResult } from '@/lib/recommendation';
import type {
  RecResultWithTrichotomy,
  AgeColumn,
  TrichotomyOption,
} from '@/lib/trichotomy';
import { getVisibleWindow } from '@/lib/trichotomy';
import type { LabelLang } from '@/lib/match-level';
import type { Country, Powertrain, SubjectiveScores } from '@/lib/types';
import type { NoviceAxis } from '@/lib/novice-axis';
import { subjectiveAlignment } from '@/lib/novice-axis';
import { $noviceShapeGroups } from '@/stores/parcours';

export type RecResultFull = RecResult & RecResultWithTrichotomy;

export interface RecommendRequest {
  stRef: ScoringStateRef;
  country: Country;
  lang?: LabelLang;
}

export type RecStatus = 'idle' | 'loading' | 'success' | 'error';

export const $recResult = atom<RecResultFull | null>(null);
export const $recStatus = atom<RecStatus>('idle');
export const $recError = atom<string | null>(null);

/** Index 0-4 cliqué par l'user pour centrer la fenêtre. null = utilise defaut. */
export const $bucketOverrideIdx = atom<number | null>(null);

/** L'user a-t-il override la fenêtre par défaut ? (= afficher bouton ↺). */
export const $isOverridden = computed($bucketOverrideIdx, (o) => o !== null);

/** 3 indices visibles dans la fenêtre courante (override ou défaut). */
export const $visibleIdx = computed(
  [$recResult, $bucketOverrideIdx],
  (rec, override): readonly [number, number, number] => {
    if (!rec) return [0, 1, 2];
    if (override !== null) return getVisibleWindow(override);
    return rec.defaultVisibleIdx;
  },
);

/** Les 3 AgeColumn visibles dans l'ordre. */
export const $visibleColumns = computed(
  [$recResult, $visibleIdx],
  (rec, idx): readonly AgeColumn[] => {
    if (!rec) return [];
    return idx.map((i) => rec.byAge[i]).filter((c): c is AgeColumn => !!c);
  },
);

/** Colonne topColumn (= âge recommandé pour le hero). */
export const $topColumn = computed(
  $recResult,
  (rec): AgeColumn | null => rec ? (rec.byAge[rec.topColumnIdx] ?? null) : null,
);

/**
 * Appelle /api/recommend. Reset l'override à chaque nouvelle reco.
 */
export async function fetchRecommendation(req: RecommendRequest): Promise<void> {
  $recStatus.set('loading');
  $recError.set(null);
  $bucketOverrideIdx.set(null);
  try {
    const payload = { stRef: req.stRef, country: req.country, lang: req.lang ?? 'fr' };
    const res = await fetch('/api/recommend', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Recommend HTTP ${res.status}`);
    const data = (await res.json()) as RecResultFull;
    $recResult.set(data);
    $recStatus.set('success');
  } catch (e) {
    $recError.set(e instanceof Error ? e.message : String(e));
    $recStatus.set('error');
  }
}

/**
 * Clic sur une pill d'âge — recentre la fenêtre sur cet index.
 * @param idx 0-4
 */
export function setVisibleBucket(idx: number): void {
  if (idx < 0 || idx > 4) return;
  $bucketOverrideIdx.set(idx);
}

/**
 * Décale la fenêtre d'un cran (flèches mobiles).
 * @param direction 'prev' (← gauche) ou 'next' (→ droite)
 */
export function shiftView(direction: 'prev' | 'next'): void {
  const rec = $recResult.get();
  if (!rec) return;
  const current = $visibleIdx.get();
  const firstIdx = current[0];
  let newFirst = direction === 'prev' ? firstIdx - 1 : firstIdx + 1;
  if (newFirst < 0) newFirst = 0;
  if (newFirst > 2) newFirst = 2; // 5 - 3 = 2 max pour newFirst
  if (newFirst === firstIdx) return;
  // Override = centerIdx = newFirst + 1 (centre de la fenêtre)
  $bucketOverrideIdx.set(newFirst + 1);
}

/** Bouton ↺ — revient à la fenêtre par défaut (centrée sur topColumn). */
export function resetView(): void {
  $bucketOverrideIdx.set(null);
}

/** Réinitialise complètement (retour au questionnaire). */
export function resetRecommendation(): void {
  $recResult.set(null);
  $recStatus.set('idle');
  $recError.set(null);
  $bucketOverrideIdx.set(null);
}

// ─────────────────────────────────────────────────────────────────────────────
// RÉSULTATS NOVICES (§14.10) — 3 options de niveau égal sur un axe adaptatif.
// Axe BUDGET (budget non renseigné) = « mode découverte budget » (§11.13/§14.5)
// → 3 appels /api/recommend à 3 fourchettes en parallèle. Axe motorisation →
// 1 véhicule par groupe. Axe critère → 3 options du pool (tri par critère = 2c).
// On réutilise l'API telle quelle ; aucun changement serveur.
// ─────────────────────────────────────────────────────────────────────────────

/** Fourchettes du mode découverte (budget non renseigné). À affiner per-marché. */
export const NOVICE_DISCOVERY_BUDGETS: readonly [number, number, number] = [15000, 25000, 40000];

/** Une des 3 options affichées sur la page résultats novice. */
export interface NoviceAxisOptionResult {
  labelKey: string;
  slot: 'left' | 'center' | 'right';
  pick: string;
  budget: number;
  option: TrichotomyOption | null;
  rec: RecResultFull;
}

export const $noviceAxisResults = atom<NoviceAxisOptionResult[] | null>(null);
export const $noviceAxisStatus = atom<RecStatus>('idle');
export const $noviceAxisError = atom<string | null>(null);

/** Appel unitaire à /api/recommend (factorisé). */
async function callRecommend(
  stRef: ScoringStateRef,
  country: Country,
  lang: LabelLang,
): Promise<RecResultFull> {
  const res = await fetch('/api/recommend', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ stRef, country, lang }),
  });
  if (!res.ok) throw new Error(`Recommend HTTP ${res.status}`);
  return (await res.json()) as RecResultFull;
}

/**
 * Multi-forme novice (§14.10 maj) : si le profil agrège plusieurs formes (cas
 * famille = SUV + berline + break), `getBodySegs` côté moteur écrase tout en SUV
 * sur un body mixte. On contourne en appelant /recommend UNE FOIS PAR GROUPE de
 * forme (SUV / non-SUV) puis en fusionnant les options. Renvoie le rec fusionné +
 * l'UNION réelle des segments (calculée forme par forme par `noviceUnionSegs`) pour
 * le filtrage des picks. Le moteur partagé et la parité V1 du technique restent intacts.
 */
async function callRecommendMerged(
  stRef: ScoringStateRef,
  country: Country,
  lang: LabelLang,
): Promise<{ rec: RecResultFull; unionSegs: readonly string[] }> {
  const sg = $noviceShapeGroups.get();
  const fallback = stRef.bodySegs ?? [];
  if (!sg || sg.groups.length <= 1) {
    const rec = await callRecommend(stRef, country, lang);
    return { rec, unionSegs: sg && sg.unionSegs.length ? sg.unionSegs : fallback };
  }
  const recs = await Promise.all(
    sg.groups.map((g) => callRecommend({ ...stRef, body: g }, country, lang)),
  );
  return { rec: mergeRecs(recs), unionSegs: sg.unionSegs };
}

/** Fusionne plusieurs RecResultFull : structure du 1er rec + options de chaque
 *  colonne = concaténation dédupliquée (par véhicule) sur tous les recs. */
function mergeRecs(recs: RecResultFull[]): RecResultFull {
  const base = recs[0];
  const vid = (o: TrichotomyOption): string =>
    (o.vehicle as { id?: string } | undefined)?.id ?? o.displayName;
  const byAge = base.byAge.map((col, i) => {
    if (!col) return col;
    const seen = new Set<string>();
    const options: TrichotomyOption[] = [];
    for (const r of recs) {
      for (const o of r.byAge[i]?.options ?? []) {
        const k = vid(o);
        if (!seen.has(k)) { seen.add(k); options.push(o); }
      }
    }
    return { ...col, options };
  });
  return { ...base, byAge };
}

/**
 * Motorisations nécessitant une prise pour avoir du sens : 100% électrique (bev)
 * ET hybride rechargeable (phev — sans recharge, on traîne la batterie et la
 * conso réelle explose). Sans prise → on privilégie hev/ice/die (§10.5).
 */
function needsPlug(pt: Powertrain): boolean {
  return pt === 'bev' || pt === 'phev';
}

/**
 * Sélection d'option respectant l'élimination §14.10.2 : si l'utilisateur n'a
 * pas de prise (`excludeElectric`), on écarte le groupe ÉLECTRIQUE comme option
 * principale (une BEV sans recharge à domicile ne correspond pas au besoin —
 * cf. §10.5 « pas de prise → ICE/HEV privilégiés »). Repli sur le top si aucune
 * alternative non-électrique n'existe à ce budget/âge.
 */
function pickRespectingPt(
  col: AgeColumn | undefined,
  excludeElectric: boolean,
): TrichotomyOption | null {
  if (!col) return null;
  const pool: readonly TrichotomyOption[] =
    col.options && col.options.length ? col.options : col.top ? [col.top] : [];
  if (!excludeElectric) return col.top ?? pool[0] ?? null;
  const noPlug = pool.find((o) => !needsPlug(o.pt));
  return noPlug ?? col.top ?? pool[0] ?? null;
}

/**
 * Sélection consciente du SEGMENT et de l'ÂGE (§14.10 + logique trichotomie).
 *
 * Le moteur, par fourchette, place un segment ADJACENT (plus petit) sur les
 * colonnes jeunes quand le segment voulu n'y est pas encore abordable, et le
 * VRAI segment sur les colonnes plus âgées (5/7/10 ans). Prendre `topColumn`
 * aveuglément récupère parfois l'adjacent (ex. compacte pour un profil famille).
 * Ici, si l'utilisateur a un segment, on choisit la colonne dont le `top` est un
 * match STRICT du segment (matchLevel.level === 'strict'), au plus proche de
 * l'âge recommandé (tiebreak meilleur TCO). Repli sur topColumn sinon.
 */
function pickBodyAware(
  rec: RecResultFull,
  excludeElectric: boolean,
  bodySegs: readonly string[],
): TrichotomyOption | null {
  const topIdx = rec.topColumnIdx;
  const topCol = rec.byAge[topIdx];
  // Pas de segment demandé → comportement historique (meilleur TCO global).
  if (!bodySegs || bodySegs.length === 0) return pickRespectingPt(topCol, excludeElectric);

  // Scan de TOUTES les options de TOUTES les colonnes : on cherche un véhicule
  // dont le segment matche réellement le besoin (le vrai familial, souvent en
  // 5/7/10 ans), sans se limiter au `top` (qui peut être une compacte d'étoffage
  // mieux notée en éco). On respecte aussi l'élimination motorisation.
  const matches: { opt: TrichotomyOption; i: number }[] = [];
  rec.byAge.forEach((c, i) => {
    if (!c) return;
    for (const opt of c.options ?? []) {
      if (excludeElectric && needsPlug(opt.pt)) continue;
      const segs = (opt.vehicle as { seg?: readonly string[] } | undefined)?.seg ?? [];
      if (segs.some((sg) => bodySegs.includes(sg))) matches.push({ opt, i });
    }
  });
  if (matches.length === 0) return pickRespectingPt(topCol, excludeElectric); // aucune familiale → repli

  // Plus proche de l'âge recommandé, puis meilleur TCO.
  matches.sort(
    (a, b) =>
      Math.abs(a.i - topIdx) - Math.abs(b.i - topIdx) || (a.opt.mo - b.opt.mo),
  );
  return matches[0].opt;
}

/**
 * Score d'axe SUBJECTIF (spec a-2 §14.10.2) : position d'un véhicule sur l'axe de
 * l'archétype, du pôle archétype (score élevé) vers l'opposé (score bas). Basé sur
 * `subjective_scores` (peuplés par le pipeline). Heuristiques pondérées, ajustables.
 *   - sport       : plaisir de conduite + tags sportif/performance
 *   - statut      : image sociale + tags classique/raffinement
 *   - innovation  : design moderne + marque tech + éco
 *   - robustesse  : design utilitaire + marque aventurier
 *   - sobriete    : image basse + classique, pénalise sporty/modern/utilitarian (chargé)
 *   - praticite   : marque pragmatique/fiable + confort
 */
function axisScore(theme: string, o: TrichotomyOption): number {
  // Source unique : même définition que l'engine (incr 3). Cf. novice-axis.ts.
  return subjectiveAlignment(
    theme,
    (o.vehicle as { subjective_scores?: SubjectiveScores } | undefined)?.subjective_scores,
  );
}

/**
 * Axe SUBJECTIF (§14.10.2) : 3 options DISTINCTES tirées du pool
 * trichotomie (donc cohérentes avec le parcours technique), filtrées par segment
 * (body-aware) et différenciées selon le pôle demandé :
 *   - 'extreme'  → pôle du critère (éco : empreinte minimale = plus « vert ») ;
 *   - 'opposite' → pôle accessible (le moins cher à l'usage) ;
 *   - 'balanced' → meilleur compromis (top body-aware, proche âge recommandé).
 * Dédup par véhicule. Repli body-aware si le pool est trop maigre.
 */
function pickSubjectiveTrio(
  rec: RecResultFull,
  axis: NoviceAxis,
  bodySegs: readonly string[],
  budget: number,
): (TrichotomyOption | null)[] {
  const excludeElectric = axis.excludeElectricAsPrimary;
  const vid = (o: TrichotomyOption): string =>
    (o.vehicle as { id?: string } | undefined)?.id ?? o.displayName;

  // Pool body-aware dédupliqué par véhicule (garde la 1re occurrence = plus proche).
  const seen = new Set<string>();
  const pool: TrichotomyOption[] = [];
  rec.byAge.forEach((c) => {
    if (!c) return;
    for (const opt of c.options ?? []) {
      if (excludeElectric && needsPlug(opt.pt)) continue;
      if (bodySegs.length) {
        const segs = (opt.vehicle as { seg?: readonly string[] } | undefined)?.seg ?? [];
        if (!segs.some((sg) => bodySegs.includes(sg))) continue;
      }
      const id = vid(opt);
      if (seen.has(id)) continue;
      seen.add(id);
      pool.push(opt);
    }
  });
  if (pool.length === 0) {
    const t = pickBodyAware(rec, excludeElectric, bodySegs);
    return [t, t, t];
  }
  // Plafond budget : on privilégie les véhicules dont le prix d'achat ≤ budget
  // (la colonne « neuf » remonte sinon une référence bien au-dessus). Repli sur tout
  // le pool si aucun candidat sous le budget.
  const inBudget = pool.filter((o) => o.net <= budget);
  const capped = inBudget.length ? inBudget : pool;

  const sc = (o: TrichotomyOption): number => axisScore(axis.theme, o);

  // Chaque pôle = « le moins cher PARMI ce qui correspond » (demande Jeremie
  // 2026-06-08, comme la trichotomie technique). On classe le pool par alignement,
  // on garde le BUCKET correspondant au pôle, puis le TCO départage DEDANS.
  //   - extreme  : bucket le PLUS aligné (top POLE_FRAC) → moins cher dedans
  //   - opposite : bucket le PLUS opposé (top POLE_FRAC côté bas) → moins cher dedans
  //   - balanced : moitié alignée (BAL_FRAC) → moins cher dedans (centre, inchangé)
  // POLE_FRAC = curseur « pertinence <-> prix » des pôles latéraux (réglable :
  //   petit => on reste sur l'extrême pur ; grand => le prix prime davantage).
  const POLE_FRAC = 1 / 3;
  const BAL_FRAC = 1 / 2;
  const cheapestWithin = (sorted: TrichotomyOption[], frac: number): TrichotomyOption[] =>
    sorted
      .slice(0, Math.max(1, Math.ceil(sorted.length * frac)))
      .sort((a, b) => a.mo - b.mo);

  const byScoreDesc = [...capped].sort((a, b) => sc(b) - sc(a)); // pôle archétype en tête
  const byScoreAsc = [...capped].sort((a, b) => sc(a) - sc(b)); // pôle opposé en tête
  const byPole = cheapestWithin(byScoreDesc, POLE_FRAC); // moins cher parmi les + alignés
  const byOpposite = cheapestWithin(byScoreAsc, POLE_FRAC); // moins cher parmi les + opposés
  const byBalanced = cheapestWithin(byScoreDesc, BAL_FRAC); // moins cher parmi la moitié alignée
  const ranked = (pick: string): TrichotomyOption[] =>
    pick === 'extreme' ? byPole : pick === 'opposite' ? byOpposite : byBalanced;

  // Sélection distincte dans l'ordre des slots.
  const used = new Set<string>();
  return axis.options.map((o) => {
    const list = ranked(o.pick);
    const chosen = list.find((x) => !used.has(vid(x))) ?? list[0] ?? null;
    if (chosen) used.add(vid(chosen));
    return chosen;
  });
}

/**
 * Axe MOTORISATION (§14.10) : 1 véhicule par slot, body-aware, distinct.
 *  - 'hybrid'   → meilleur hybride ; sans prise on EXCLUT le PHEV (HEV auto-rechargeable
 *                 only, sinon TCO absurde batterie jamais rechargée) ;
 *  - 'electric' → meilleur BEV (uniquement si prise) ;
 *  - 'thermal'  → thermique ; les deux slots thermiques sont différenciés par ÂGE
 *                 via le labelKey ('thermal_recent' = jeune, 'thermal_proven' = âgé).
 * Pioche dans le pool trichotomie (cohérent avec le technique). Dédup par véhicule.
 */
function pickPowertrainTrio(
  rec: RecResultFull,
  axis: NoviceAxis,
  bodySegs: readonly string[],
  budget: number,
): (TrichotomyOption | null)[] {
  const topIdx = rec.topColumnIdx;
  const vid = (o: TrichotomyOption): string =>
    (o.vehicle as { id?: string } | undefined)?.id ?? o.displayName;
  const bodyOk = (o: TrichotomyOption): boolean => {
    if (!bodySegs.length) return true;
    const segs = (o.vehicle as { seg?: readonly string[] } | undefined)?.seg ?? [];
    return segs.some((sg) => bodySegs.includes(sg));
  };

  // Pool body-aware avec index de colonne (âge), dédupliqué par (véhicule+âge).
  const pool: { opt: TrichotomyOption; i: number }[] = [];
  rec.byAge.forEach((c, i) => {
    if (!c) return;
    for (const opt of c.options ?? []) {
      if (!bodyOk(opt)) continue;
      pool.push({ opt, i });
    }
  });

  const used = new Set<string>();
  return axis.options.map((o) => {
    const grp = o.pick; // 'electric' | 'hybrid' | 'thermal'
    let cand = pool.filter((x) => x.opt.ptGroup === grp);
    if (grp === 'hybrid' && axis.excludeElectricAsPrimary) {
      cand = cand.filter((x) => !needsPlug(x.opt.pt)); // HEV only (pas de PHEV sans prise)
    }
    // Plafond budget : « récente » ne doit pas remonter le neuf de référence
    // au-dessus du budget. Repli sur tous les candidats si rien sous le budget.
    const within = cand.filter((x) => x.opt.net <= budget);
    if (within.length) cand = within;
    // Différenciation récente/éprouvée par âge (sinon proche topColumn, meilleur TCO).
    const recent = o.labelKey.includes('recent');
    const proven = o.labelKey.includes('proven');
    cand = [...cand].sort((a, b) => {
      if (recent) return a.i - b.i || a.opt.mo - b.opt.mo;          // jeune d'abord
      if (proven) return b.i - a.i || a.opt.mo - b.opt.mo;          // âgé d'abord
      return Math.abs(a.i - topIdx) - Math.abs(b.i - topIdx) || a.opt.mo - b.opt.mo;
    });
    const chosen =
      cand.find((x) => !used.has(vid(x.opt)))?.opt ?? cand[0]?.opt ?? null;
    if (chosen) used.add(vid(chosen));
    return chosen;
  });
}
export interface NoviceAxisRequest {
  stRef: ScoringStateRef;
  country: Country;
  lang?: LabelLang;
  axis: NoviceAxis;
}

/**
 * Pick body-aware ARCHÉTYPE-AWARE pour l'axe budget : dans une BANDE de prix
 * (lo, hi] (la fourchette du tier), renvoie le véhicule le mieux aligné avec l'axe
 * subjectif de l'archétype (`axisScore`), départage par coût mensuel. La bande
 * garantit des tiers distincts et budget-appropriés. Replis successifs : ≤ hi, puis
 * pickBodyAware (meilleur TCO) si l'archétype est absent / pool vide.
 */
function pickBySubjectiveBand(
  rec: RecResultFull,
  excludeElectric: boolean,
  bodySegs: readonly string[],
  themes: readonly string[],
  lo: number,
  hi: number,
): TrichotomyOption | null {
  // Score combiné = somme des axes des archétypes sélectionnés (1-2).
  const combined = (o: TrichotomyOption): number =>
    themes.reduce((acc, t) => acc + axisScore(t, o), 0);
  const vid = (o: TrichotomyOption): string =>
    (o.vehicle as { id?: string } | undefined)?.id ?? o.displayName;
  const bodyOk = (o: TrichotomyOption): boolean => {
    if (!bodySegs.length) return true;
    const segs = (o.vehicle as { seg?: readonly string[] } | undefined)?.seg ?? [];
    return segs.some((sg) => bodySegs.includes(sg));
  };
  const seen = new Set<string>();
  const all: TrichotomyOption[] = [];
  rec.byAge.forEach((c) => {
    if (!c) return;
    for (const o of c.options ?? []) {
      if (excludeElectric && needsPlug(o.pt)) continue;
      if (!bodyOk(o)) continue;
      const id = vid(o);
      if (seen.has(id)) continue;
      seen.add(id);
      all.push(o);
    }
  });
  if (all.length === 0) return pickBodyAware(rec, excludeElectric, bodySegs);
  const inBand = all.filter((o) => o.net > lo && o.net <= hi);
  const pool = inBand.length ? inBand : all.filter((o) => o.net <= hi);
  if (pool.length === 0) return pickBodyAware(rec, excludeElectric, bodySegs);
  // Filtre-puis-TCO : sous-ensemble aligné (moitié haute par score combiné des
  // archétypes), puis le TCO départage dans ce sous-ensemble.
  const _aligned = [...pool].sort((a, b) => combined(b) - combined(a));
  const _keep = _aligned.slice(0, Math.max(1, Math.ceil(_aligned.length / 2)));
  _keep.sort((a, b) => a.mo - b.mo);
  return _keep[0];
}

/** Axe BUDGET : 3 recommandations en parallèle sur 3 fourchettes (§14.10). */
export async function fetchNoviceBudgetAxis(req: NoviceAxisRequest): Promise<void> {
  $noviceAxisStatus.set('loading');
  $noviceAxisError.set(null);
  try {
    const lang = req.lang ?? 'fr';
    const budgets = NOVICE_DISCOVERY_BUDGETS;
    const merged = await Promise.all(
      budgets.map((b) =>
        callRecommendMerged(
          { ...req.stRef, budget: b, subjectiveThemes: req.axis.subjectiveThemes },
          req.country,
          lang,
        ),
      ),
    );
    const themes = req.axis.subjectiveThemes ?? [];
    const results: NoviceAxisOptionResult[] = merged.map(({ rec, unionSegs }, i) => {
      const o = req.axis.options[i];
      // Archétype-aware : la voiture la mieux alignée dans la bande de prix du tier
      // (lo, hi]. Sans archétype → repli meilleur TCO.
      const lo = i === 0 ? 0 : budgets[i - 1];
      const option = themes.length
        ? pickBySubjectiveBand(rec, req.axis.excludeElectricAsPrimary, unionSegs, themes, lo, budgets[i])
        : pickBodyAware(rec, req.axis.excludeElectricAsPrimary, unionSegs);
      return { labelKey: o.labelKey, slot: o.slot, pick: o.pick, budget: budgets[i], option, rec };
    });
    $noviceAxisResults.set(results);
    $noviceAxisStatus.set('success');
  } catch (e) {
    $noviceAxisError.set(e instanceof Error ? e.message : String(e));
    $noviceAxisStatus.set('error');
  }
}

/**
 * Dispatcher des résultats novices selon l'axe (§14.10) :
 *  - `budget`               → fetchNoviceBudgetAxis (3 appels) ;
 *  - `criterion`/powertrain → 1 appel, 1 véhicule par groupe de motorisation ;
 *  - `criterion`/autre      → 1 appel, 3 options du pool (tri par critère = 2c).
 */
export async function fetchNoviceResults(req: NoviceAxisRequest): Promise<void> {
  if (req.axis.dimension === 'budget') {
    return fetchNoviceBudgetAxis(req);
  }
  $noviceAxisStatus.set('loading');
  $noviceAxisError.set(null);
  try {
    const lang = req.lang ?? 'fr';
    const { rec, unionSegs } = await callRecommendMerged(
      { ...req.stRef, subjectiveThemes: req.axis.subjectiveThemes },
      req.country,
      lang,
    );
    const budget = req.stRef.budget;

    let results: NoviceAxisOptionResult[];
    if (req.axis.theme === 'powertrain') {
      const trio = pickPowertrainTrio(rec, req.axis, unionSegs, budget ?? Number.POSITIVE_INFINITY);
      results = req.axis.options.map((o, i) => ({
        labelKey: o.labelKey, slot: o.slot, pick: o.pick, budget, option: trio[i] ?? null, rec,
      }));
    } else {
      // §14.10 (2c) : 3 options distinctes, body-aware, issues du pool trichotomie.
      const trio = pickSubjectiveTrio(rec, req.axis, unionSegs, budget ?? Number.POSITIVE_INFINITY);
      results = req.axis.options.map((o, i) => ({
        labelKey: o.labelKey,
        slot: o.slot,
        pick: o.pick,
        budget,
        option: trio[i] ?? null,
        rec,
      }));
    }
    $noviceAxisResults.set(results);
    $noviceAxisStatus.set('success');
  } catch (e) {
    $noviceAxisError.set(e instanceof Error ? e.message : String(e));
    $noviceAxisStatus.set('error');
  }
}

/** Réinitialise l'état des résultats novices. */
export function resetNoviceAxis(): void {
  $noviceAxisResults.set(null);
  $noviceAxisStatus.set('idle');
  $noviceAxisError.set(null);
}
