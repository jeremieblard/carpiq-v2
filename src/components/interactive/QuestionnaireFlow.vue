<script setup lang="ts">
/**
 * QuestionnaireFlow — orchestrateur du parcours (îlot Vue unique, client:load).
 *
 * 2026-05-28 (v3) — refonte spec §11 réécrite :
 *   - Section résultats restructurée : Hero compact → Trichotomy (question +
 *     AgeSelector + 3 cards de logiques) → WhyThisChoice → ResultDetailsAccordions
 *   - AgeComparator et Alternatives SUPPRIMÉS (remplacés par Trichotomy)
 *   - HeroResult v4 : compact 380-440px, sous-titre simplifié, économie vs neuf
 *   - Store consomme désormais byAgeTricho au lieu de byAge
 *
 * Divulgation progressive sur le parcours : UNE classe à la fois selon $currentClass.
 * Quand recStatus === 'success', bascule sur les résultats — pas de changement
 * d'URL (session déjà persistée en localStorage carpiq_session).
 */
import { onMounted, computed, watch, ref } from 'vue';
import { useStore } from '@nanostores/vue';
import {
  $currentClass,
  $country,
  $answers,
  $scoringStateRef,
  $view,
  pushResultsView,
  $canSubmit,
  setCountry,
  hydrate,
  initHistory,
  resetParcours,
  NOVICE_ENABLED,
  $entryMode,
  selectNoviceIntent,
  clearNoviceIntent,
  type ClassId,
} from '@/stores/parcours';
import {
  $recStatus,
  $recResult,
  $isOverridden,
  $visibleIdx,
  $topColumn,
  setVisibleBucket,
  shiftView,
  resetView,
  $noviceAxisStatus,
  $noviceAxisResults,
  fetchRecommendation,
  fetchNoviceResults,
} from '@/stores/recommend';
import { determineNoviceAxis } from '@/lib/novice-axis';
import { type PowertrainGroup, type ColumnLabel } from '@/lib/trichotomy';
import type { Country, Powertrain, Segment, VehicleRelationship } from '@/lib/types';
import ProgressBar from './ProgressBar.vue';
import StepNav from './StepNav.vue';
import SliderBudget from './SliderBudget.vue';
import CardChoiceSingle from './CardChoiceSingle.vue';
import CardChoiceBodyType from './CardChoiceBodyType.vue';
import CardChoiceModifiers from './CardChoiceModifiers.vue';
import CardChoiceCountry from './CardChoiceCountry.vue';
import CardChoiceRegion from './CardChoiceRegion.vue';
import GeoCountryDetect from './GeoCountryDetect.vue';
import WhyAccordion from './WhyAccordion.vue';
import Trichotomy from './Trichotomy.vue';
import InlineCriteriaEditor from './InlineCriteriaEditor.vue';
import FunnelBanner from './FunnelBanner.vue';
import CardChoiceArchetype from './CardChoiceArchetype.vue';
import CardChoiceTransportPlaisir from './CardChoiceTransportPlaisir.vue';
import CardChoiceConstraints from './CardChoiceConstraints.vue';
import CardChoiceOrigin from './CardChoiceOrigin.vue';
import NoviceResults from './NoviceResults.vue';
import ResultCostPanel from './ResultCostPanel.vue';
import { noviceSegments } from '@/lib/tco-breakdown-ui';
import { monthlyBreakdownSafe } from '@/lib/scoring';
import { getMarketSearchUrl, getMarketLabel } from '@/lib/market-links';
import {
  PREF_CHOICES, KM_CHOICES, TRIPS_CHOICES,
  AGE_CHOICES, BODY_TYPE_CHOICES, COUNTRY_CHOICES,
  NOVICE_USAGE_CHOICES, ARCHETYPE_CHOICES, NOVICE_FAMILY_CHOICES, NOVICE_CONSTRAINT_CHOICES,
  ORIGIN_CHOICES,
  hasRegionSelector, type RegionCountry,
  type BodyTypeUX,
} from '@/stores/choice-defs';
import type { NoviceArchetype, NoviceConstraint } from '@/lib/novice-mapping';
import type { OriginCountry } from '@/lib/origin';
import { addToGarage } from '@/stores/garage';
import { resolveVehicleRef } from '@/lib/vehicleSlugMap';
import { initTracking, trackV2, trackBehavioralEvent_v2, flushTracking } from '@/lib/tracking/track_v2';
const props = defineProps<{
  lang: string;
  country: Country;
  labels: Record<string, string>;
  illustrations: Record<string, { d: string; m: string }>;
  silhouettes: Record<BodyTypeUX, string>;
  /** value archétype → URL illustration résolue (Classe 3 novice, §9.4) */
  archetypeIllustrations: Record<NoviceArchetype, string>;
  /** value rapport (transport|plaisir) → URL illustration (Classe 3, §2.4) */
  relationshipIllustrations: Record<VehicleRelationship, string>;
  /** value contrainte (Classe 4, §10.5) → URL illustration résolue */
  constraintIllustrations: Record<NoviceConstraint, string>;
}>();
const t = (key: string): string => props.labels[key] ?? key;
const currentClass = useStore($currentClass);
const recStatus = useStore($recStatus);
const recResult = useStore($recResult);
const noviceAxisStatus = useStore($noviceAxisStatus);
const noviceAxisResults = useStore($noviceAxisResults);
const visibleIdx = useStore($visibleIdx);
const topColumn = useStore($topColumn);
const isOverridden = useStore($isOverridden);
const view = useStore($view);
const showResults = computed(() =>
  view.value === 'results' && (
    entryMode.value === 'novice'
      ? noviceAxisStatus.value === 'success' && (noviceAxisResults.value?.length ?? 0) > 0
      : recStatus.value === 'success' && recResult.value !== null
  ),
);
function opts<T extends string>(defs: readonly { value: T; labelKey: string; hintKey?: string }[]) {
  return defs.map((d) => ({
    value: d.value,
    title: t(d.labelKey),
    hint: d.hintKey ? t(d.hintKey) : undefined,
  }));
}
const classLabels = computed<Record<ClassId, string>>(() => ({
  budget: t('parcours.class.budget'),
  usage: t('parcours.class.usage'),
  vehicle: t('parcours.class.vehicle'),
  context: t('parcours.class.context'),
}));
const powertrainLabels = computed<Record<Powertrain, string>>(() => ({
  ice: t('parcours.pt.ice'),
  hev: t('parcours.pt.hev'),
  phev: t('parcours.pt.phev'),
  bev: t('parcours.pt.bev'),
  die: t('parcours.pt.die'),
}));
/** Émojis motorisation par groupe (UX V2 — pills filtres trichotomie + hero préfixe). */
const ptGroupEmojis: Record<PowertrainGroup, string> = {
  electric: '⚡',
  hybrid: '🌿',
  thermal: '⛽',
};
const ptGroupLabels = computed<Record<PowertrainGroup, string>>(() => ({
  electric: t('parcours.result.pt_group.electric'),
  hybrid: t('parcours.result.pt_group.hybrid'),
  thermal: t('parcours.result.pt_group.thermal'),
}));
const segmentLabels = computed<Record<Segment, string>>(() => ({
  mini: t('parcours.segment.mini'),
  small: t('parcours.segment.small'),
  compact: t('parcours.segment.compact'),
  saloon: t('parcours.segment.saloon'),
  executive: t('parcours.segment.executive'),
  coupe_sport: t('parcours.segment.coupe_sport'),
  mono: t('parcours.segment.mono'),
  compact_break: t('parcours.segment.compact_break'),
  saloon_break: t('parcours.segment.saloon_break'),
  suv_urban: t('parcours.segment.suv_urban'),
  suv_compact: t('parcours.segment.suv_compact'),
  suv_family: t('parcours.segment.suv_family'),
  suv_large: t('parcours.segment.suv_large'),
}));
const ageLongLabels = computed<Record<number, string>>(() => ({
  0: t('parcours.result.age_new_long'),
  2: t('parcours.result.age_2_long'),
  5: t('parcours.result.age_5_long'),
  7: t('parcours.result.age_7_long'),
  10: t('parcours.result.age_10_long'),
}));
const ageShortLabels = computed<Record<number, string>>(() => ({
  0: t('parcours.result.age_new'),
  2: t('parcours.result.age_2'),
  5: t('parcours.result.age_5'),
  7: t('parcours.result.age_7'),
  10: t('parcours.result.age_10'),
}));
const stepNavLabels = computed(() => ({
  prev: t('parcours.nav.prev'),
  next: t('parcours.nav.next'),
  submit: t('parcours.nav.submit'),
  submitting: t('parcours.nav.submitting'),
}));
const argumentsByGroup = computed<Record<PowertrainGroup, readonly string[]>>(() => ({
  electric: [
    t('parcours.result.arg.electric_1'),
    t('parcours.result.arg.electric_2'),
  ],
  hybrid: [
    t('parcours.result.arg.hybrid_1'),
    t('parcours.result.arg.hybrid_2'),
  ],
  thermal: [
    t('parcours.result.arg.thermal_1'),
    t('parcours.result.arg.thermal_2'),
  ],
}));
const trichotomyLabels = computed(() => ({
  questionTpl: t('parcours.result.question_tpl'),
  questionSubtitle: t('parcours.result.question_subtitle'),
  resetView: t('parcours.result.reset_view'),
  shiftPrev: t('parcours.result.shift_prev'),
  shiftNext: t('parcours.result.shift_next'),
  ageLabels: ageShortLabels.value,
  cardLabels: {
    // Labels positionnels (V1 align)
    columnTags: {
      best_budget: t('parcours.result.tag_best_budget'),
      same_category: t('parcours.result.tag_same_category'),
      same_model_lower_price: t('parcours.result.tag_same_model_lower_price'),
      segment_upgrade: t('parcours.result.tag_segment_upgrade'),
      more_car: t('parcours.result.tag_more_car'),
    } as Record<ColumnLabel, string>,
    bestBudgetBadge: t('parcours.result.best_budget_badge'),
    investmentLabel: t('parcours.result.investment_label'),
    outOfStrictBudgetLabel: t('parcours.result.out_of_strict_budget_label'),
    outOfStrictBudgetIntro: t('parcours.result.out_of_strict_budget_intro'),
    savePerMonthTpl: t('parcours.result.save_per_month_vs_new'),
    saveTotalTpl: t('parcours.result.save_total_vs_new'),
    alsoTopInTpl: t('parcours.result.also_top_in_tpl'),
    ageLabels: ageShortLabels.value,
    ageLongLabels: ageLongLabels.value,
    ptGroupLabels: ptGroupLabels.value,
    ptGroupEmojis,
    newRefTpl: t('parcours.result.new_ref_tpl'),
    perMonth: t('parcours.result.per_month'),
    allInclusive: t('parcours.result.all_inclusive'),
    addToGarage: t('parcours.result.add_to_garage'),
    seeAlternativesTpl: t('parcours.result.see_alternatives_tpl'),
    hideAlternatives: t('parcours.result.hide_alternatives'),
    columnEmpty: t('parcours.result.column_empty'),
    argumentsByGroup: argumentsByGroup.value,
  },
}));
const whyChoiceLabels = computed(() => ({
  title: t('parcours.result.why_title'),
  synthesis: t('parcours.result.why_synthesis'),
  powertrains: powertrainLabels.value,
  savingsTpl: t('parcours.result.why_savings'),
  overpayTpl: t('parcours.result.why_overpay'),
  prefLabels: {
    cost: t('parcours.pref.cost.title'),
    ratio: t('parcours.pref.ratio.title'),
    premium: t('parcours.pref.premium.title'),
    sport: t('parcours.pref.sport.title'),
    eco: t('parcours.pref.eco.title'),
    family: t('parcours.pref.family.title'),
  },
  closing: t('parcours.result.why_closing'),
}));
const detailsLabels = computed(() => ({
  monthlyDetailTitle: t('parcours.result.details_monthly'),
  powertrainCompareTitle: t('parcours.result.details_pt_compare'),
  methodologyTitle: t('parcours.result.details_methodology'),
  sourcesTitle: t('parcours.result.details_sources'),
  methodologyPlaceholder: t('parcours.result.details_methodology_soon'),
  sourcesPlaceholder: t('parcours.result.details_sources_soon'),
  powertrains: powertrainLabels.value,
  monthlyBreakdown: {
    title: t('parcours.result.breakdown_title'),
    depreciation: t('parcours.result.depr5'),
    energy: t('parcours.result.energy'),
    maintenance: t('parcours.result.maint'),
    insurance: t('parcours.result.rep'),
    total: t('parcours.result.monthly_total'),
  },
}));
const bodyTypeTitles = computed(() =>
  Object.fromEntries(BODY_TYPE_CHOICES.map((c) => [c.value, t(c.labelKey)])) as Record<BodyTypeUX, string>,
);
// ── Résultats novices (§14.10) ───────────────────────────────────────────────
const noviceResultsLabels = computed(() => ({
  optionLabels: props.labels, // labelKey → texte (les clés parcours.nv.axis.* y sont)
  recommendedMarker: t('parcours.nv.results.recommended'),
  perMonth: t('parcours.nv.results.per_month'),
  allInclusive: t('parcours.nv.results.all_inclusive'),
  choose: t('parcours.nv.results.choose'),
  emptyOption: t('parcours.nv.results.empty'),
  atPurchase: t('parcours.nv.results.at_purchase'),
  ptGroupEmojis,
  argumentsByGroup: argumentsByGroup.value,
  // §14.10.3 — section « Comprendre votre coût » (camembert 4 postes).
  costTitle: t('parcours.nv.results.cost_title'),
  costLabels: {
    perteValeur: t('parcours.nv.cost.perte_valeur'),
    energie: t('parcours.nv.cost.energie'),
    entretienReparations: t('parcours.nv.cost.entretien_rep'),
    assuranceTaxes: t('parcours.nv.cost.assurance_taxes'),
  },
  // §11.15 — bouton annonces marché.
  viewListings: t('parcours.nv.results.view_listings'),
  // §14.10.3 — porte vers la profondeur + actions secondaires.
  viewDetailed: {
    label: t('parcours.nv.results.view_detailed_label'),
    sub: t('parcours.nv.results.view_detailed_sub'),
  },
  modifyCriteria: t('parcours.nv.results.modify'),
}));
// §14.10.3 — « Comment nous avons choisi » : récap des réponses + raisonnement.
const noviceReasoning = computed(() => {
  const a = answers.value;
  const items: { context: string; value: string }[] = [];
  if (a.nvUsage) items.push({ context: t('parcours.nv.reasoning.cat_usage'), value: t(`parcours.nv.usage.${a.nvUsage}.title`) });
  if (a.nvFamily) items.push({ context: t('parcours.nv.reasoning.cat_family'), value: t(`parcours.nv.family.${a.nvFamily}.title`) });
  for (const cstr of a.nvConstraints ?? []) items.push({ context: t('parcours.nv.reasoning.cat_constraint'), value: constraintTitles.value[cstr] });
  return {
    answersTitle: t('parcours.nv.reasoning.answers_title'),
    answers: items,
    rationaleTitle: t('parcours.nv.reasoning.rationale_title'),
    rationale: t('parcours.nv.reasoning.rationale'),
  };
});
function onNoviceChoose(vehicleId: string): void {
  onAddToGarage(vehicleId);
}
const bodyTypeHints = computed(() =>
  Object.fromEntries(BODY_TYPE_CHOICES.map((c) => [c.value, t(c.hintKey)])) as Record<BodyTypeUX, string>,
);
const countryTitles = computed(() =>
  Object.fromEntries(COUNTRY_CHOICES.map((c) => [c.value, t(c.labelKey)])) as Record<string, string>,
);
const archetypeTitles = computed(() =>
  Object.fromEntries(ARCHETYPE_CHOICES.map((c) => [c.value, t(c.labelKey)])) as Record<NoviceArchetype, string>,
);
const archetypeHints = computed(() =>
  Object.fromEntries(ARCHETYPE_CHOICES.map((c) => [c.value, t(c.hintKey)])) as Record<NoviceArchetype, string>,
);
const relationshipOptions = computed(() => [
  {
    value: 'transport' as VehicleRelationship,
    label: t('parcours.vehicle.relationship.transport'),
    illustration: props.relationshipIllustrations.transport,
  },
  {
    value: 'plaisir' as VehicleRelationship,
    label: t('parcours.vehicle.relationship.plaisir'),
    illustration: props.relationshipIllustrations.plaisir,
  },
]);
const constraintTitles = computed(() =>
  Object.fromEntries(NOVICE_CONSTRAINT_CHOICES.map((c) => [c.value, t(c.labelKey)])) as Record<NoviceConstraint, string>,
);
const originTitles = computed(() =>
  Object.fromEntries(ORIGIN_CHOICES.map((c) => [c.value, t(c.labelKey)])) as Record<OriginCountry, string>,
);
const bannerTitle = computed(() => t(`parcours.banner.${currentClass.value}`));
const BANNER_POSITIONS: Record<ClassId, string> = {
  budget: 'center 40%',
  usage: 'center 45%',
  vehicle: 'center 50%',
  context: 'center 40%',
};
const bannerPosition = computed(() => BANNER_POSITIONS[currentClass.value]);
const country = useStore($country);
const answers = useStore($answers);
const entryMode = useStore($entryMode);
// Exclusivité mutuelle : sélectionner une des 6 priorités annule l'intention
// novice « Je ne sais pas » (et inversement, géré par selectNoviceIntent).
watch(
  () => answers.value.pref,
  (p) => {
    if (p !== undefined) {
      const from = $entryMode.get();
      clearNoviceIntent();
      const to = $entryMode.get();
      if (to !== from) trackBehavioralEvent_v2('parcours_mode_switched', { from, to });
    }
  },
);
// subjective_completed_with_context : émis UNE fois au passage sur les résultats.
// Champs alignés sur agg_subjective_profiles (SQL) ET sur le store $answers réel
// (noms confirmés via InlineCriteriaEditor : nvArchetypes, vehicle_relationship,
//  nvFamily, budget).
let _subjectiveTracked = false;
watch(showResults, (now, prev) => {
  if (now && !prev && !_subjectiveTracked) {
    _subjectiveTracked = true;
    const a = answers.value as Record<string, unknown>;
    trackV2.subjectiveCompletedWithContext({
      archetypes_selected: (a.nvArchetypes as unknown[]) ?? [],
      vehicle_relationship: (a.vehicle_relationship as unknown) ?? null,
      family_situation: (a.nvFamily as unknown) ?? null,
      budget: (a.budget as unknown) ?? null,
    });
  }
});
// funnel_abandoned : quitter la page AVANT d'atteindre les résultats. Émis au
// plus une fois, sur pagehide (les résultats sont sur la même URL → quitter =
// abandon réel ; on ne compte pas les simples bascules d'onglet).
const _funnelStart = Date.now();
let _funnelReported = false;
function reportFunnelAbandon(): void {
  if (_funnelReported || showResults.value) return;
  _funnelReported = true;
  const a = answers.value as Record<string, unknown>;
  const filled = Object.values(a).filter(
    (v) => v !== undefined && v !== null && !(Array.isArray(v) && v.length === 0),
  ).length;
  trackBehavioralEvent_v2('funnel_abandoned', {
    last_step_completed: currentClass.value,
    parcours_mode: $entryMode.get(),
    time_in_funnel_seconds: Math.round((Date.now() - _funnelStart) / 1000),
    criteria_filled_count: filled,
  });
  flushTracking();
}
const showRegion = computed(() => hasRegionSelector(country.value));
const regionCountry = computed<RegionCountry>(() =>
  (hasRegionSelector(country.value) ? country.value : 'fr') as RegionCountry,
);
function onGeoConfirm(c: Country): void { setCountry(c); }
const editorOpen = ref(false);
// Sélection d'une voiture dans la trichotomie (technique) : pilote le camembert
// + « analyse détaillée ». null = défaut (tête de la colonne centrée).
const selectedTechnicalId = ref<string | null>(null);
function onSelectVehicle(vehicleId: string): void {
  selectedTechnicalId.value = vehicleId || null;
}
function onModifyCriteria(): void {
  // §8.4 : « Modifier mes critères » bascule l'éditeur inline (plus de retour au
  // début du parcours — l'édition se fait sur place avec refresh instant).
  editorOpen.value = !editorOpen.value;
}
function onBackFromResults(): void {
  if (typeof window === 'undefined') return;
  if (_resultsPushedThisSession) { window.history.back(); return; }
  $view.set('step');
  const url = new URL(window.location.href);
  url.searchParams.delete('vue');
  window.history.replaceState(window.history.state, '', url.toString());
}
// #4 — TCO coherent : au moment d'ouvrir la page vehicule, on stocke le TCO
// calcule avec le profil utilisateur (memes chiffres que les resultats). La
// page vehicule lit cette cle et remplace le generique si le slug correspond.
function storeVehicleTco(
  slug: string,
  vehicle: Parameters<typeof monthlyBreakdownSafe>[0] | undefined,
  effectiveAge?: number,
): void {
  try {
    if (typeof window === 'undefined' || !vehicle) return;
    const bd = monthlyBreakdownSafe(vehicle, effectiveAge ?? 0, $scoringStateRef.get(), country.value as Country);
    if (!bd || bd.total <= 0) return;
    window.localStorage.setItem(
      'carpiq_vehicle_tco',
      JSON.stringify({
        slug,
        country: country.value,
        monthly: bd.total,
        breakdown: { depr: bd.depr, energy: bd.energy, maint: bd.maint, rep: bd.rep, ins: bd.ins, tax: bd.tax },
        ts: Date.now(),
      }),
    );
  } catch {
    /* localStorage indisponible -> on ignore, la page reste en generique */
  }
}
function onNoviceSeeDetails(vehicleId: string): void {
  // Novice : « analyse détaillée » suit la carte sélectionnée (gauche/centre/droite),
  // exactement comme le camembert (NoviceResults émet l'id de l'option choisie).
  const ref = resolveVehicleRef(vehicleId);
  if (ref) {
    const rs = (noviceAxisResults.value ?? []) as Array<{ option?: { vehicle?: unknown; effectiveAge?: number } }>;
    const opt = rs.find((r) => (r.option?.vehicle as { id?: string } | undefined)?.id === vehicleId)?.option;
    storeVehicleTco(ref.slug, opt?.vehicle as Parameters<typeof monthlyBreakdownSafe>[0] | undefined, opt?.effectiveAge);
  }
  if (ref) window.location.href = `/${props.lang}/voiture/${ref.slug}`;
}
function onSeeDetails(): void {
  // Résultats → page véhicule. Pas d'argument émis : on résout le véhicule « du
  // haut » (centre novice / top trichotomie) en slug via la map légère.
  let id: string | undefined;
  if (entryMode.value === 'novice') {
    const rs = (noviceAxisResults.value ?? []) as Array<{
      slot?: string;
      option?: { vehicle?: { id?: string } };
    }>;
    const center = rs.find((r) => r.slot === 'center') ?? rs[Math.floor(rs.length / 2)];
    id = center?.option?.vehicle?.id;
  } else {
    id = (effectiveTechnicalOption.value as { vehicle?: { id?: string } } | null | undefined)?.vehicle?.id;
  }
  const ref = resolveVehicleRef(id);
  if (ref && entryMode.value !== 'novice') {
    const opt = effectiveTechnicalOption.value as { vehicle?: unknown; effectiveAge?: number } | null;
    storeVehicleTco(ref.slug, opt?.vehicle as Parameters<typeof monthlyBreakdownSafe>[0] | undefined, opt?.effectiveAge);
  }
  if (ref) window.location.href = `/${props.lang}/voiture/${ref.slug}`;
}
function onAddToGarage(vehicleId: string): void {
  // vehicleId moteur → {slug,name} via la map légère, puis ajout au store garage
  // (persistance localStorage). monthlyTco non capté ici (profil utilisateur) ;
  // la page véhicule, elle, le renseigne.
  const ref = resolveVehicleRef(vehicleId);
  if (!ref) return;
  addToGarage({ slug: ref.slug, displayName: ref.name, monthlyTco: null, addedAt: Date.now() });
  trackBehavioralEvent_v2('vehicle_garage_added', { vehicle_id: vehicleId });
}
// Âges de la trichotomie : mapping index → âge pour age_class_navigated.
const TRICHO_AGES = [0, 2, 5, 7, 10];
const ageAt = (idx: number): number =>
  TRICHO_AGES[Math.max(0, Math.min(TRICHO_AGES.length - 1, idx))];
function onSelectBucket(idx: number): void {
  const from = $visibleIdx.get();
  setVisibleBucket(idx);
  selectedTechnicalId.value = null;
  trackV2.ageClassNavigated({ from_age: ageAt(from), to_age: ageAt(idx), method: 'click' });
}
function onShift(direction: 'prev' | 'next'): void {
  const from = $visibleIdx.get();
  shiftView(direction);
  selectedTechnicalId.value = null;
  // NB : flèches ET swipe passent par 'shift' ; on étiquette 'swipe'. Pour
  // distinguer le clic-flèche il faudrait que Trichotomy.vue passe la méthode.
  trackV2.ageClassNavigated({ from_age: ageAt(from), to_age: ageAt($visibleIdx.get()), method: 'swipe' });
}
function onReset(): void {
  resetView();
}
// Devise pilotée par le PAYS (pas la langue) : CHF en Suisse, € ailleurs.
// computed → quand $country change, une nouvelle fonction est produite, donc les
// composants enfants (SliderBudget, Hero, Trichotomy…) re-render avec la bonne devise.
const fmtCurrency = computed(() => {
  const nf = new Intl.NumberFormat(props.lang === 'fr' ? 'fr-FR' : 'en-GB', {
    style: 'currency',
    currency: country.value === 'ch' ? 'CHF' : 'EUR',
    maximumFractionDigits: 0,
  });
  return (v: number): string => nf.format(Math.round(v));
});
// Colonne « sélectionnée » = centre de la fenêtre visible (ce que l'user a
// navigué/cliqué dans la trichotomie). Fallback : colonne recommandée.
const selectedTopColumn = computed(() => {
  const rec = recResult.value;
  const centerIdx = visibleIdx.value[1];
  return rec?.byAge?.[centerIdx] ?? topColumn.value;
});
// Option effective : voiture sélectionnée (cherchée par id dans toutes les
// colonnes), sinon tête de la colonne centrée.
const effectiveTechnicalOption = computed(() => {
  const rec = recResult.value;
  const id = selectedTechnicalId.value;
  if (rec && id) {
    for (const col of rec.byAge) {
      const inList = (col.options ?? []).find((o) => o.vehicle?.id === id);
      if (inList) return inList;
      if (col.top?.vehicle?.id === id) return col.top;
    }
  }
  return selectedTopColumn.value?.top ?? null;
});
// ── Camembert de coût sur la page technique (unifié avec le novice) ──
// Segments TCO du véhicule de tête (colonne recommandée), mêmes 4 postes/libellés
// que le novice → réutilise noviceSegments + costLabels.
const technicalCostSegments = computed(() => {
  const top = effectiveTechnicalOption.value;
  if (!top?.vehicle) return [];
  const bd = monthlyBreakdownSafe(
    top.vehicle,
    top.effectiveAge ?? 0,
    $scoringStateRef.get(),
    country.value as Country,
  );
  return noviceSegments(bd, noviceResultsLabels.value.costLabels);
});
// ── Panneau de coût PARTAGÉ (technique) : id véhicule de tête + URL AutoScout ──
const technicalVehicleId = computed(
  () => (effectiveTechnicalOption.value as { vehicle?: { id?: string } } | null | undefined)?.vehicle?.id ?? '',
);
const technicalMarketLabel = computed(() => getMarketLabel(country.value) ?? '');
const technicalMarketUrl = computed<string | null>(() => {
  const top = effectiveTechnicalOption.value as
    | { vehicle?: { brand?: string; name?: string }; net?: number; modelYear?: number }
    | null
    | undefined;
  const v = top?.vehicle;
  if (!v) return null;
  const name = String(v.name ?? '');
  const model = name.split(/\s+/).slice(1).join(' ') || name; // retire la marque
  const net = typeof top?.net === 'number' ? top.net : 0;
  const link = getMarketSearchUrl(
    {
      brand: v.brand ?? '',
      model,
      year: top?.modelYear,
      priceFrom: net > 0 ? Math.round(net * 0.85) : undefined,
      priceTo: net > 0 ? Math.round(net * 1.15) : undefined,
    },
    country.value,
  );
  return link?.url ?? null;
});
const resultCurrency = computed(() => (country.value === 'ch' ? 'CHF' : '\u20ac'));
// Titre unifié des 2 pages : « Avec {budget}, que pouvez-vous acheter ? ».
// Sans budget (novice « je ne sais pas » sans budget) → on retire « Avec {budget}, »
// du template localisé (marche fr+en, pas de nouvelle clé i18n).
const unifiedResultsHeading = computed(() => {
  const tpl = t('parcours.result.question_tpl');
  const b = answers.value.budget;
  if (typeof b === 'number' && b > 0) return tpl.replace('{budget}', fmtCurrency.value(b));
  const i = tpl.indexOf(', ');
  const rest = (i >= 0 ? tpl.slice(i + 2) : tpl).trim();
  return rest.charAt(0).toUpperCase() + rest.slice(1);
});
// Clic carte « Je ne sais pas » (priorité) : fixe le profil novice (§14.2). Pas
// de navigation — les classes 2/3/4 rendront leurs variantes novices selon
// $entryMode. Un retour Classe 1 + choix d'une priorité repasse en technique.
function onChooseNovice(): void {
  const from = $entryMode.get();
  selectNoviceIntent();
  const to = $entryMode.get();
  if (to !== from) trackBehavioralEvent_v2('parcours_mode_switched', { from, to });
}
// Reset du parcours : efface answers + localStorage (carpiq_session) et revient
// à la Classe 1. Utile pour repartir d'un état propre (test + usage réel).
function onResetParcours(): void {
  resetParcours();
}
// Suivi : entrée résultats poussée dans cette session (pour « Précédent »).
let _resultsPushedThisSession = false;
// Bascule vue résultats quand la reco réussit (submit) → entrée d'historique + URL.
// En replay (déjà sur ?vue=resultats), on fixe la vue sans repousser d'entrée.
watch(
  () => recStatus.value === 'success' || noviceAxisStatus.value === 'success',
  (ok, was) => {
    if (!ok || was) return;
    if ($view.get() === 'results') return;
    const onResultsUrl =
      typeof window !== 'undefined' &&
      new URLSearchParams(window.location.search).get('vue') === 'resultats';
    if (onResultsUrl) $view.set('results');
    else { pushResultsView(); _resultsPushedThisSession = true; }
  },
);
// Retour sur ?vue=resultats après reload : rejoue la reco depuis la session.
async function maybeReplayResults(): Promise<void> {
  if (typeof window === 'undefined') return;
  if (new URLSearchParams(window.location.search).get('vue') !== 'resultats') return;
  if (!$canSubmit.get()) return;
  if (entryMode.value === 'novice') {
    const a = answers.value;
    const axis = determineNoviceAxis({
      budgetKnown: typeof a.budget === 'number',
      usage: a.nvUsage,
      archetypes: a.nvArchetypes ?? [],
      family: a.nvFamily,
      constraints: a.nvConstraints ?? [],
    });
    await fetchNoviceResults({ stRef: $scoringStateRef.get(), country: country.value, axis });
  } else {
    await fetchRecommendation({ stRef: $scoringStateRef.get(), country: country.value });
  }
}
onMounted(() => {
  // baseline depuis l'URL (SSR / 1er paint), puis hydrate raffine le pays :
  // persisté (choix explicite Classe 4) > détecté (timezone/langue) > baseline URL.
  // On NE remet PAS props.country après hydrate (sinon on écrase la détection :
  // un Suisse romand est sur /fr/ mais paie en CHF).
  $country.set(props.country);
  hydrate();
  // §3.1 : retour navigateur = étape précédente (après hydrate, qui fixe la
  // classe courante restaurée).
  initHistory();
  void maybeReplayResults();
  // Enrichit l'init tracking global (BaseLayout) avec le mode de parcours.
  initTracking({ parcoursMode: () => ($entryMode.get() === 'novice' ? 'novice' : 'technique') });
  // funnel_abandoned : sortie avant résultats.
  window.addEventListener('pagehide', reportFunnelAbandon);
});
</script>
<template>
  <!-- RÉSULTATS — novice (§14.10, 3 options) ou technique (trichotomie §11). -->
  <section v-if="showResults" class="qf qf--results">
    <!-- Bandeau full-width propre, PARTAGÉ par les 2 parcours (même niveau DOM →
         même rendu full-width). Le titre « que pouvez-vous acheter ? » est juste
         dessous (Trichotomy au technique, NoviceResults au novice). -->
    <div
      class="qf__banner"
      :style="{ backgroundImage: `url(${props.illustrations.results.d})` }"
      aria-hidden="true"
    />
    <p
      v-if="recResult?.originRelaxed"
      role="status"
      style="margin:0 0 1rem;padding:.7rem 1rem;border-radius:.75rem;background:var(--color-amber-50,#fef3c7);border:1px solid var(--color-amber-200,#fde68a);color:var(--color-ink,#1a1a1a);font-size:var(--text-sm,.9rem);line-height:1.4;"
    >
      {{ t('parcours.origin.relaxed_note') }}
    </p>
    <p
      v-if="recResult?.bevRangeExcluded"
      role="status"
      style="margin:0 0 1rem;padding:.7rem 1rem;border-radius:.75rem;background:var(--color-sky-50,#e0f2fe);border:1px solid var(--color-sky-200,#bae6fd);color:var(--color-ink,#1a1a1a);font-size:var(--text-sm,.9rem);line-height:1.4;"
    >
      {{ t('parcours.bev.range_note') }}
    </p>
    <NoviceResults
      v-if="entryMode === 'novice'"
      :heading="unifiedResultsHeading"
      :subtitle="''"
      :labels="noviceResultsLabels"
      :reasoning="noviceReasoning"
      :format-currency="fmtCurrency"
      @choose="onNoviceChoose"
      @view-detailed="onNoviceSeeDetails"
      @modify-criteria="onModifyCriteria"
    >
      <template #editor>
        <InlineCriteriaEditor v-model:open="editorOpen" :labels="labels" />
      </template>
    </NoviceResults>
    <template v-else>
      <div class="qf__results-secondary">
        <Trichotomy
          :all-columns="recResult!.byAge"
          :visible-idx="visibleIdx"
          :top-column-idx="recResult!.topColumnIdx"
          :is-overridden="isOverridden"
          :budget="answers.budget ?? 25000"
          :labels="trichotomyLabels"
          :format-currency="fmtCurrency"
          :selected-id="technicalVehicleId"
          @select-bucket="onSelectBucket"
          @shift="onShift"
          @reset="onReset"
          @add-to-garage="onAddToGarage"
          @select-vehicle="onSelectVehicle"
        />
        <div class="qf__gap" />
        <InlineCriteriaEditor v-model:open="editorOpen" :labels="labels" />
        <div class="qf__gap" />
        <ResultCostPanel
          v-if="technicalCostSegments.length"
          :segments="technicalCostSegments"
          :currency="resultCurrency"
          :cost-title="noviceResultsLabels.costTitle ?? ''"
          :vehicle-id="technicalVehicleId"
          :market-url="technicalMarketUrl"
          :market-label="technicalMarketLabel"
          :labels="{
            addToGarage: noviceResultsLabels.choose,
            viewListings: noviceResultsLabels.viewListings ?? '',
            viewDetailed: noviceResultsLabels.viewDetailed?.label ?? '',
            viewDetailedSub: noviceResultsLabels.viewDetailed?.sub,
          }"
          @add-to-garage="onAddToGarage"
          @view-detailed="onSeeDetails"
        />
      </div>
    </template>
    <div class="qf__results-actions">
      <button type="button" class="qf__back-btn" @click="onBackFromResults"><span aria-hidden="true">&#8592;</span> {{ t('parcours.nav.prev') }}</button>
      <a class="qf__garage-link" :href="'/' + props.lang + '/garage'">{{ t('parcours.result.go_to_garage') }}</a>
    </div>
  </section>
  <!-- PARCOURS UNIFIÉ (§14) — 4 classes pour tous. Le CONTENU des classes 2/3/4
       s'adapte selon le profil ($entryMode, déterminé en Classe 1). -->
  <section v-else class="qf">
    <FunnelBanner
      :src-desktop="props.illustrations[currentClass].d"
      :src-mobile="props.illustrations[currentClass].m"
      :title="bannerTitle"
      :position="bannerPosition"
    />
    <div class="qf__gap-sm" />
    <div class="qf__steprow">
      <div class="qf__stepbar">
        <ProgressBar :labels="classLabels" :step-label="t('parcours.progress.step')" />
      </div>
      <button type="button" class="qf__reset" @click="onResetParcours">Recommencer</button>
    </div>
    <div class="qf__gap" />
    <template v-if="currentClass === 'budget'">
      <!-- 1. BUDGET en haut (curseur) -->
      <SliderBudget
        :heading="t('parcours.budget.heading')"
        :format-currency="fmtCurrency"
      />
      <div class="qf__gap" />
      <!-- 2. PRIORITÉ : 3 cartes + « Je ne sais pas » (bascule novice) -->
      <div class="qf__pref-wrap">
        <CardChoiceSingle
          store-key="pref"
          :heading="t('parcours.pref.heading')"
          :options="opts(PREF_CHOICES)"
          :cols="3"
        />
        <!-- Refonte §4.1/§4.2 — bascule novice « Je ne sais pas » : carte distincte
             EN DESSOUS de la grille des 3 priorités, pleine largeur (accueillante,
             pas marginalisée). Affichée selon NOVICE_ENABLED. -->
        <button
          v-if="NOVICE_ENABLED"
          type="button"
          class="qf__idk"
          :class="{ 'qf__idk--active': entryMode === 'novice' }"
          :aria-pressed="entryMode === 'novice'"
          @click="onChooseNovice"
        >
          <span class="qf__idk-title">{{ t('parcours.pref.idk.title') }}</span>
          <span class="qf__idk-hint">{{ t('parcours.pref.idk.hint') }}</span>
        </button>
      </div>
      <div class="qf__gap" />
      <WhyAccordion :label="t('parcours.why.label')" :body="t('parcours.why.budget')" />
    </template>
    <template v-if="currentClass === 'usage'">
      <template v-if="entryMode !== 'novice'">
        <CardChoiceSingle store-key="km" :heading="t('parcours.km.heading')" :options="opts(KM_CHOICES)" />
        <div class="qf__gap" />
        <CardChoiceSingle store-key="trips" :heading="t('parcours.trips.heading')" :options="opts(TRIPS_CHOICES)" />
        <div class="qf__gap" />
        <CardChoiceConstraints
          :heading="t('parcours.nv.constraint.heading')"
          :hint="t('parcours.nv.constraint.hint')"
          :titles="constraintTitles"
          :exclude="['easy_park','bulky_cargo']"
          :illustrations="constraintIllustrations"
          :exclusive-note="t('parcours.nv.constraint.exclusive_note')"
        />
      </template>
      <template v-else>
        <CardChoiceSingle
          store-key="nvUsage"
          :heading="t('parcours.nv.usage.heading')"
          :options="opts(NOVICE_USAGE_CHOICES)"
        />
        <div class="qf__gap" />
        <CardChoiceConstraints
          :heading="t('parcours.nv.constraint.heading')"
          :hint="t('parcours.nv.constraint.hint')"
          :titles="constraintTitles"
          :illustrations="constraintIllustrations"
          :exclusive-note="t('parcours.nv.constraint.exclusive_note')"
        />
      </template>
      <div class="qf__gap" />
      <WhyAccordion :label="t('parcours.why.label')" :body="t('parcours.why.usage')" />
    </template>
    <template v-if="currentClass === 'vehicle'">
      <template v-if="entryMode !== 'novice'">
        <CardChoiceBodyType
          :heading="t('parcours.vehicle.heading')"
          :hint="t('parcours.vehicle.subtitle')"
          :titles="bodyTypeTitles"
          :hints="bodyTypeHints"
          :silhouettes="props.silhouettes"
          :limit-reached-label="t('parcours.vehicle.limit')"
        />
        <div class="qf__gap" />
        <CardChoiceModifiers
          :heading="t('parcours.vehicle.modifiers')"
          :hint="t('parcours.vehicle.modifiers_hint')"
          :titles="{ awd: t('parcours.mod.awd'), break: t('parcours.mod.break') }"
          :hints="{ awd: t('parcours.mod.awd_hint'), break: t('parcours.mod.break_hint') }"
        />
      </template>
      <template v-else>
        <CardChoiceArchetype
          :heading="t('parcours.nv.archetype.heading')"
          :hint="t('parcours.nv.archetype.hint')"
          :titles="archetypeTitles"
          :hints="archetypeHints"
          :illustrations="props.archetypeIllustrations"
          :limit-reached-label="t('parcours.nv.archetype.limit')"
        />
      </template>
      <div class="qf__gap" />
      <CardChoiceTransportPlaisir
        :heading="t('parcours.vehicle.relationship.heading')"
        :options="relationshipOptions"
      />
      <div class="qf__gap" />
      <WhyAccordion :label="t('parcours.why.label')" :body="t('parcours.why.vehicle')" />
    </template>
    <template v-if="currentClass === 'context'">
      <GeoCountryDetect
        :detecting="t('parcours.geo.detecting')"
        :detected-tpl="t('parcours.geo.detected')"
        :unavailable="t('parcours.geo.unavailable')"
        :country-names="countryTitles"
        @confirm="onGeoConfirm"
      />
      <CardChoiceCountry
        :heading="t('parcours.country.heading')"
        :hint="t('parcours.country.hint')"
        :titles="countryTitles"
      />
      <template v-if="showRegion">
        <div class="qf__gap" />
        <CardChoiceRegion
          :country="regionCountry"
          :heading="t('parcours.region.heading')"
          :hint="t('parcours.region.hint')"
          :placeholder="t('parcours.region.placeholder')"
          :fr-invalid="t('parcours.region.fr_invalid')"
        />
      </template>
      <div class="qf__gap" />
      <CardChoiceOrigin
        :heading="t('parcours.origin.heading')"
        :hint="t('parcours.origin.hint')"
        :titles="originTitles"
      />
      <div class="qf__gap" />
      <!-- Âge demandé dans TOUS les modes (impacte assurance/TCO) — §10.5 maj. -->
      <CardChoiceSingle
        store-key="age"
        :heading="t('parcours.age.heading')"
        :hint="t('parcours.age.hint')"
        :options="opts(AGE_CHOICES)"
        :cols="4"
      />
      <div class="qf__gap" />
      <WhyAccordion :label="t('parcours.why.label')" :body="t('parcours.why.context')" />
    </template>
    <StepNav :labels="stepNavLabels" />
    <p v-if="recStatus === 'error'" class="qf__error" role="alert">
      {{ t('parcours.error') }}
    </p>
  </section>
</template>
<style scoped>
.qf {
  display: flex;
  flex-direction: column;
}
.qf__results-actions {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.75rem;
  max-width: 1080px;
  margin: 1.5rem auto 0.5rem;
  padding: 0 1rem;
}
.qf__garage-link {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.5rem 0.9rem;
  font-size: var(--text-sm, 0.875rem);
  font-weight: 600;
  color: var(--color-teal-700, #0b5443);
  background: var(--color-teal-50, #e6f2ee);
  border: 1.5px solid var(--color-teal-200, #b9ddd0);
  border-radius: var(--radius-lg, 0.75rem);
  text-decoration: none;
  transition: background-color 150ms ease, border-color 150ms ease;
}
.qf__garage-link:hover {
  background: var(--color-teal-100, #d3e9e1);
  border-color: var(--color-teal-300, #5fb098);
}
.qf__results-topbar {
  max-width: var(--container-main, 1200px);
  margin: 1rem auto 0;
  padding: 0 1.5rem;
}
.qf__back-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.8rem 1.6rem;
  border-radius: var(--radius-lg, 0.75rem);
  font-weight: 600;
  font-size: var(--text-base, 0.95rem);
  background: transparent;
  border: 1.5px solid var(--sn-border, #d9d9e0);
  color: var(--sn-fg, #1a1a24);
  cursor: pointer;
  transition: border-color 0.15s ease;
}
.qf__back-btn:hover { border-color: var(--sn-border-hover, #a6a6b8); }
.qf__banner {
  width: 100vw;
  margin-left: 50%;
  transform: translateX(-50%);
  height: 220px;
  background-color: var(--color-cream, #faf6f0);
  background-size: cover;
  background-position: center 60%;
  background-repeat: no-repeat;
}
@media (min-width: 1024px) {
  .qf__banner { height: 300px; }
}
.qf__results-secondary {
  width: 100%;
  max-width: var(--container-main, 1200px);
  margin: 0 auto;
  padding: 3rem 1.5rem 4rem;
  background: var(--color-bg, #fafafa);
  --rc-accent: var(--color-teal-500, #0f6e56);
  --rc-accent-soft: var(--color-teal-50, #e6f2ee);
  --rc-fg: var(--color-ink, #1a1a1a);
  --rc-muted: var(--color-muted, #6b7280);
  --rc-border: var(--color-border, #e5e7eb);
}
@media (min-width: 1024px) {
  .qf__results-secondary { padding: 4rem 2.5rem 5rem; }
}
.qf :deep(.ccs__heading),
.qf :deep(.bt__heading),
.qf :deep(.bt__hint),
.qf :deep(.cc__heading),
.qf :deep(.cc__hint),
.qf :deep(.cm__heading),
.qf :deep(.cm__hint),
.qf :deep(.sb__heading),
.qf :deep(.sb__hint),
.qf :deep(.why) {
  max-width: var(--container-text, 720px);
}
.qf__gap { height: 1.75rem; }
.qf__gap-sm { height: 1rem; }
.qf__error {
  margin-top: 1rem;
  color: #b91c1c;
  font-size: 0.9rem;
  text-align: center;
}
/* §7.6 — carte « Je ne sais pas » (priorité) : à droite de la grille des 6, sur
   toute la hauteur, fond distinct accueillant. Empilée sous la grille en mobile. */
.qf__pref-wrap {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  align-items: stretch;
}
.qf__pref-wrap :deep(.ccs) {
  flex: 1 1 auto;
  min-width: 0;
}
.qf__idk {
  flex: 0 0 auto;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.375rem;
  text-align: left;
  padding: 1rem 1.25rem;
  border: 1.5px solid var(--color-teal-200, #a7d3c6);
  border-radius: var(--radius-lg, 0.75rem);
  background: var(--color-cream, #faf7f2);
  cursor: pointer;
  transition: border-color 150ms ease, background-color 150ms ease;
}
.qf__idk:hover {
  border-color: var(--color-teal-500, #0f6e56);
}
.qf__idk--active {
  border-color: var(--color-teal-500, #0f6e56);
  background: var(--color-teal-50, #e6f2ee);
}
.qf__idk-title {
  font-family: var(--font-display, serif);
  font-size: var(--text-lg, 1.125rem);
  color: var(--color-ink, #1a1a1a);
}
.qf__idk-hint {
  font-size: var(--text-sm, 0.875rem);
  color: var(--color-muted, #6b7280);
}
@media (max-width: 767px) {
  .qf__pref-wrap { flex-direction: column; }
  .qf__idk { flex-basis: auto; }
}
.qf__steprow {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
}
.qf__stepbar {
  flex: 1 1 auto;
  min-width: 0;
}
.qf__reset {
  align-self: flex-start;
  flex: 0 0 auto;
  margin: 0;
  white-space: nowrap;
  background: none;
  border: none;
  padding: 0.25rem 0;
  font-size: var(--text-sm, 0.875rem);
  color: var(--color-muted, #6b7280);
  text-decoration: underline;
  cursor: pointer;
}
.qf__reset:hover {
  color: var(--color-ink, #1a1a1a);
}
@media (max-width: 520px) {
  /* Mobile : on décale « Recommencer » sur sa propre ligne pour ne pas gêner
     l'alignement des pastilles d'étape avec « Étape ». */
  .qf__steprow {
    flex-wrap: wrap;
  }
  .qf__reset {
    order: 3;
    width: 100%;
    text-align: right;
    padding-top: 0.5rem;
  }
}
</style>
