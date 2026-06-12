<script setup lang="ts">
/**
 * InlineCriteriaEditor — éditeur de critères déployable sur la page résultats
 * (lot refonte V2 §8.4-8.7). Placé entre les cards résultat et le détail coût.
 *
 * - §8.5 : champs modifiables = budget (slider) + priorité/carrosserie/contraintes
 *   (technique) OU archétypes/famille (novice) + Transport/Plaisir. PAS la
 *   localisation. Style strict : pas d'icônes, cases/sliders sobres.
 * - §8.6 : les champs s'adaptent au parcours d'origine (entryMode).
 * - §8.7 : rafraîchissement INSTANT — chaque modif relance la reco (debounced),
 *   exactement comme la soumission de StepNav.
 *
 * Ouverture pilotée par le parent (v-model:open) : le bouton « Modifier mes
 * critères » du Hero et l'en-tête de l'accordéon basculent le même état.
 */
import { computed, onBeforeUnmount, watch } from 'vue';
import { useStore } from '@nanostores/vue';
import {
  $answers,
  $entryMode,
  $scoringStateRef,
  $country,
  setAnswer,
  toggleBodyType,
  toggleNoviceArchetype,
  toggleNoviceConstraint,
} from '@/stores/parcours';
import {
  PREF_CHOICES,
  KM_CHOICES,
  TRIPS_CHOICES,
  NOVICE_USAGE_CHOICES,
  BODY_TYPE_CHOICES,
  ARCHETYPE_CHOICES,
  NOVICE_CONSTRAINT_CHOICES,
  type BodyTypeUX,
} from '@/stores/choice-defs';
import {
  fetchRecommendation,
  fetchNoviceResults,
  $recResult,
  $topColumn,
  $noviceAxisResults,
} from '@/stores/recommend';
import { determineNoviceAxis } from '@/lib/novice-axis';
import type { Pref, VehicleRelationship, KmCategory, TripsCategory } from '@/lib/types';
import type { NoviceArchetype, NoviceConstraint, NoviceUsage } from '@/lib/novice-mapping';
import { trackV2 } from '@/lib/tracking/track_v2';

const props = defineProps<{
  open: boolean;
  /** Map i18n à plat (mêmes clés que QuestionnaireFlow). */
  labels: Record<string, string>;
}>();
const emit = defineEmits<{ (e: 'update:open', v: boolean): void }>();

const t = (key: string): string => props.labels[key] ?? key;

const answers = useStore($answers);
const entryMode = useStore($entryMode);

const BUDGET_MIN = 8000;
const BUDGET_MAX = 80000;
const BUDGET_STEP = 500;
const budgetValue = computed(() =>
  typeof answers.value.budget === 'number' ? answers.value.budget : 25000,
);

// ── Tracking inline_criteria_modified (spec B3) ──────────────────────────────
// On note la modif (avec le top recommandé AVANT), puis quand la reco s'est
// rafraîchie (watch sur les stores résultat) on compare pour renseigner
// recommendation_changed. Champs alignés sur agg_criteria_modifications (SQL).
const _recResult = useStore($recResult);
const _noviceAxisResults = useStore($noviceAxisResults);
function currentTopId(): string | null {
  if ($entryMode.get() === 'novice') {
    const rs = ($noviceAxisResults.get() ?? []) as Array<{
      slot?: string;
      option?: { vehicle?: { id?: string } };
    }>;
    const center = rs.find((r) => r.slot === 'center') ?? rs[Math.floor(rs.length / 2)];
    return center?.option?.vehicle?.id ?? null;
  }
  return ($topColumn.get()?.top as { vehicle?: { id?: string } } | null | undefined)?.vehicle?.id ?? null;
}
let _pendingMod: { criterion: string; old_value: unknown; new_value: unknown; prevTop: string | null } | null = null;
function noteMod(criterion: string, oldVal: unknown, newVal: unknown): void {
  _pendingMod = { criterion, old_value: oldVal, new_value: newVal, prevTop: currentTopId() };
}
watch([_recResult, _noviceAxisResults], () => {
  if (!_pendingMod) return;
  const m = _pendingMod;
  _pendingMod = null;
  const newTop = currentTopId();
  trackV2.inlineCriteriaModified({
    criterion_modified: m.criterion,
    old_value: m.old_value,
    new_value: m.new_value,
    recommendation_changed: m.prevTop !== newTop,
    previous_top_recommendation: m.prevTop,
    new_top_recommendation: newTop,
  });
});
let _lastBudget = budgetValue.value;

// ── Rafraîchissement instant (§8.7) — debounce léger pour les drags de slider ──
let timer: ReturnType<typeof setTimeout> | null = null;
function scheduleRefresh(): void {
  if (timer) clearTimeout(timer);
  timer = setTimeout(doRefresh, 250);
}
function doRefresh(): void {
  const stRef = $scoringStateRef.get();
  const country = $country.get();
  if ($entryMode.get() === 'novice') {
    const a = $answers.get();
    const axis = determineNoviceAxis({
      budgetKnown: typeof a.budget === 'number',
      usage: a.nvUsage,
      archetypes: a.nvArchetypes ?? [],
      family: a.nvFamily,
      constraints: a.nvConstraints ?? [],
    });
    void fetchNoviceResults({ stRef, country, axis });
  } else {
    void fetchRecommendation({ stRef, country });
  }
}
onBeforeUnmount(() => {
  if (timer) clearTimeout(timer);
});

// ── Handlers (chaque modif : on écrit le store puis on relance la reco) ──
function onBudgetInput(e: Event): void {
  // Pendant le drag : on met juste à jour la valeur affichée, PAS de refresh
  // (sinon on a l'impression que ça recalcule à chaque pixel du curseur).
  setAnswer('budget', Number((e.target as HTMLInputElement).value));
}
function onBudgetCommit(): void {
  // Au relâchement du curseur (ou commit clavier) : on relance la reco.
  noteMod('budget', _lastBudget, budgetValue.value);
  _lastBudget = budgetValue.value;
  scheduleRefresh();
}
function onPref(p: Pref): void {
  noteMod('priorite', pref.value, p);
  setAnswer('pref', p);
  scheduleRefresh();
}
function onRelationship(v: VehicleRelationship): void {
  noteMod('transport_plaisir', rel.value, v);
  setAnswer('vehicle_relationship', v);
  scheduleRefresh();
}
function onKm(k: KmCategory): void {
  noteMod('km', km.value, k);
  setAnswer('km', k);
  scheduleRefresh();
}
function onTrips(tr: TripsCategory): void {
  noteMod('trips', trips.value, tr);
  setAnswer('trips', tr);
  scheduleRefresh();
}
function onUsage(u: NoviceUsage): void {
  noteMod('usage', usage.value, u);
  setAnswer('nvUsage', u);
  scheduleRefresh();
}
function onBody(b: BodyTypeUX): void {
  noteMod('body', [...bodyTypes.value], b);
  toggleBodyType(b);
  scheduleRefresh();
}
function onConstraint(c: NoviceConstraint): void {
  noteMod('constraint', [...constraints.value], c);
  toggleNoviceConstraint(c);
  scheduleRefresh();
}
function onArchetype(a: NoviceArchetype): void {
  noteMod('archetype', [...archetypes.value], a);
  toggleNoviceArchetype(a);
  scheduleRefresh();
}
// ── Sélections courantes (pour l'état checked/coché) ──
const rel = computed<VehicleRelationship | undefined>(() => answers.value.vehicle_relationship);
const km = computed<KmCategory | undefined>(() => answers.value.km);
const trips = computed<TripsCategory | undefined>(() => answers.value.trips);
const usage = computed<NoviceUsage | undefined>(() => answers.value.nvUsage);
const pref = computed<Pref | undefined>(() => answers.value.pref);
const bodyTypes = computed<readonly BodyTypeUX[]>(() => answers.value.bodyTypes ?? []);
const constraints = computed<readonly NoviceConstraint[]>(() => answers.value.nvConstraints ?? []);
const archetypes = computed<readonly NoviceArchetype[]>(() => answers.value.nvArchetypes ?? []);

const headingLabel = computed(() =>
  entryMode.value === 'novice'
    ? t('parcours.nv.results.modify')
    : t('parcours.result.modify_criteria'),
);

const relOptions: { value: VehicleRelationship; key: string }[] = [
  { value: 'transport', key: 'parcours.vehicle.relationship.transport' },
  { value: 'plaisir', key: 'parcours.vehicle.relationship.plaisir' },
];
</script>

<template>
  <section class="ed">
    <button
      type="button"
      class="ed__toggle"
      :aria-expanded="props.open"
      @click="emit('update:open', !props.open)"
    >
      <span>{{ headingLabel }}</span>
      <span class="ed__chev" :class="{ 'ed__chev--open': props.open }" aria-hidden="true">▾</span>
    </button>

    <div v-if="props.open" class="ed__body">
      <!-- Budget (tous parcours) -->
      <div class="ed__field">
        <label class="ed__label" for="ed-budget">{{ t('parcours.banner.budget') }}</label>
        <div class="ed__sliderrow">
          <input
            id="ed-budget"
            class="ed__slider"
            type="range"
            :min="BUDGET_MIN"
            :max="BUDGET_MAX"
            :step="BUDGET_STEP"
            :value="budgetValue"
            @input="onBudgetInput"
            @change="onBudgetCommit"
          />
          <output class="ed__val">{{ budgetValue.toLocaleString('fr-FR') }} €</output>
        </div>
      </div>

      <!-- TECHNIQUE -->
      <template v-if="entryMode !== 'novice'">
        <fieldset class="ed__field">
          <legend class="ed__label">{{ t('parcours.km.heading') }}</legend>
          <div class="ed__opts">
            <label v-for="c in KM_CHOICES" :key="c.value" class="ed__opt">
              <input type="radio" name="ed-km" :checked="km === c.value" @change="onKm(c.value)" />
              <span>{{ t(c.labelKey) }}</span>
            </label>
          </div>
        </fieldset>

        <fieldset class="ed__field">
          <legend class="ed__label">{{ t('parcours.trips.heading') }}</legend>
          <div class="ed__opts">
            <label v-for="c in TRIPS_CHOICES" :key="c.value" class="ed__opt">
              <input type="radio" name="ed-trips" :checked="trips === c.value" @change="onTrips(c.value)" />
              <span>{{ t(c.labelKey) }}</span>
            </label>
          </div>
        </fieldset>

        <fieldset class="ed__field">
          <legend class="ed__label">{{ t('parcours.pref.heading') }}</legend>
          <div class="ed__opts">
            <label v-for="c in PREF_CHOICES" :key="c.value" class="ed__opt">
              <input type="radio" name="ed-pref" :checked="pref === c.value" @change="onPref(c.value)" />
              <span>{{ t(c.labelKey) }}</span>
            </label>
          </div>
        </fieldset>

        <fieldset class="ed__field">
          <legend class="ed__label">{{ t('parcours.vehicle.heading') }}</legend>
          <div class="ed__opts">
            <label v-for="c in BODY_TYPE_CHOICES" :key="c.value" class="ed__opt">
              <input type="checkbox" :checked="bodyTypes.includes(c.value)" @change="onBody(c.value)" />
              <span>{{ t(c.labelKey) }}</span>
            </label>
          </div>
        </fieldset>

        <fieldset class="ed__field">
          <legend class="ed__label">{{ t('parcours.nv.constraint.heading') }}</legend>
          <div class="ed__opts">
            <label v-for="c in NOVICE_CONSTRAINT_CHOICES" :key="c.value" class="ed__opt">
              <input type="checkbox" :checked="constraints.includes(c.value)" @change="onConstraint(c.value)" />
              <span>{{ t(c.labelKey) }}</span>
            </label>
          </div>
        </fieldset>
      </template>

      <!-- NOVICE -->
      <template v-else>
        <fieldset class="ed__field">
          <legend class="ed__label">{{ t('parcours.nv.usage.heading') }}</legend>
          <div class="ed__opts">
            <label v-for="c in NOVICE_USAGE_CHOICES" :key="c.value" class="ed__opt">
              <input type="radio" name="ed-usage" :checked="usage === c.value" @change="onUsage(c.value)" />
              <span>{{ t(c.labelKey) }}</span>
            </label>
          </div>
        </fieldset>

        <fieldset class="ed__field">
          <legend class="ed__label">{{ t('parcours.nv.archetype.heading') }}</legend>
          <div class="ed__opts">
            <label v-for="c in ARCHETYPE_CHOICES" :key="c.value" class="ed__opt">
              <input type="checkbox" :checked="archetypes.includes(c.value)" @change="onArchetype(c.value)" />
              <span>{{ t(c.labelKey) }}</span>
            </label>
          </div>
        </fieldset>

        <fieldset class="ed__field">
          <legend class="ed__label">{{ t('parcours.nv.constraint.heading') }}</legend>
          <div class="ed__opts">
            <label v-for="c in NOVICE_CONSTRAINT_CHOICES" :key="c.value" class="ed__opt">
              <input type="checkbox" :checked="constraints.includes(c.value)" @change="onConstraint(c.value)" />
              <span>{{ t(c.labelKey) }}</span>
            </label>
          </div>
        </fieldset>
      </template>

      <!-- Transport / Plaisir (tous parcours) -->
      <fieldset class="ed__field">
        <legend class="ed__label">{{ t('parcours.vehicle.relationship.heading') }}</legend>
        <div class="ed__opts">
          <label v-for="o in relOptions" :key="o.value" class="ed__opt">
            <input type="radio" name="ed-rel" :checked="rel === o.value" @change="onRelationship(o.value)" />
            <span>{{ t(o.key) }}</span>
          </label>
        </div>
      </fieldset>
    </div>
  </section>
</template>

<style scoped>
.ed {
  border-top: 1px solid var(--color-border, #e5e7eb);
  border-bottom: 1px solid var(--color-border, #e5e7eb);
}
.ed__toggle {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.9rem 0.25rem;
  background: none;
  border: none;
  cursor: pointer;
  font-family: var(--font-display, serif);
  font-size: var(--text-base, 1rem);
  color: var(--color-ink, #1a1a1a);
}
.ed__chev {
  transition: transform 150ms ease;
  color: var(--color-muted, #6b7280);
}
.ed__chev--open { transform: rotate(180deg); }
.ed__body {
  padding: 0.25rem 0.25rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
}
.ed__field { border: none; padding: 0; margin: 0; }
.ed__label {
  display: block;
  font-size: var(--text-sm, 0.875rem);
  font-weight: 600;
  color: var(--color-ink, #1a1a1a);
  margin-bottom: 0.4rem;
}
.ed__sliderrow { display: flex; align-items: center; gap: 0.75rem; }
.ed__slider { flex: 1; accent-color: var(--color-teal-600, #0d5c48); }
.ed__val {
  font-variant-numeric: tabular-nums;
  font-size: var(--text-sm, 0.875rem);
  color: var(--color-muted, #6b7280);
  min-width: 5.5rem;
  text-align: right;
}
.ed__opts {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 1.1rem;
}
.ed__opt {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: var(--text-sm, 0.875rem);
  color: var(--color-ink, #1a1a1a);
  cursor: pointer;
}
.ed__opt input { accent-color: var(--color-teal-600, #0d5c48); }
</style>
