<script setup lang="ts">
/**
 * Trichotomy — section centrale de la page résultats (V1 réécrite 2026-05-29).
 *
 * Affiche : question centrale + AgeSelector (5 pills) + flèches mobile +
 * 3 colonnes (fenêtre 3-sur-5) + bouton ↺ si override actif.
 *
 * Chaque colonne reçoit son label positionnel calculé via labelForColumn,
 * en tenant compte de visibleColumns (référence = colonne 0).
 */
import { computed, ref, onMounted, onBeforeUnmount, watch } from 'vue';
import type { AgeColumn, PowertrainGroup, ColumnLabel } from '@/lib/trichotomy';
import { labelForColumn } from '@/lib/trichotomy';
import AgeSelector from './AgeSelector.vue';
import TrichotomyCard from './TrichotomyCard.vue';

const props = defineProps<{
  /** Les 5 colonnes (une par âge). */
  allColumns: readonly AgeColumn[];
  /** Indices 0-4 des 3 colonnes visibles dans la fenêtre courante. */
  visibleIdx: readonly [number, number, number] | readonly number[];
  /** Index 0-4 de la pill recommandée (= topColumn). */
  topColumnIdx: number;
  /** True si l'user a override la fenêtre par défaut (afficher bouton ↺). */
  isOverridden: boolean;
  /** Budget user pour la question centrale. */
  budget: number;
  labels: {
    questionTpl: string;
    questionSubtitle: string;
    resetView: string;
    /** Flèches mobile. */
    shiftPrev: string;
    shiftNext: string;
    /** Libellés courts par âge pour AgeSelector. */
    ageLabels: Record<number, string>;
    /** Labels passés tels quels à TrichotomyCard. */
    cardLabels: {
      columnTags: Record<ColumnLabel, string>;
      bestBudgetBadge: string;
      investmentLabel: string;
      outOfStrictBudgetLabel: string;
      outOfStrictBudgetIntro: string;
      savePerMonthTpl: string;
      saveTotalTpl: string;
      alsoTopInTpl: string;
      ageLabels: Record<number, string>;
      ageLongLabels: Record<number, string>;
      ptGroupLabels: Record<PowertrainGroup, string>;
      ptGroupEmojis: Record<PowertrainGroup, string>;
      newRefTpl: string;
      perMonth: string;
      allInclusive: string;
      addToGarage: string;
      columnEmpty: string;
      argumentsByGroup: Record<PowertrainGroup, readonly string[]>;
    };
  };
  formatCurrency?: (v: number) => string;
  /** id de la voiture sélectionnée (descend vers les cartes pour surlignage). */
  selectedId?: string;
}>();

const emit = defineEmits<{
  (e: 'select-bucket', idx: number): void;
  (e: 'shift', direction: 'prev' | 'next'): void;
  (e: 'reset'): void;
  (e: 'add-to-garage', vehicleId: string): void;
  (e: 'select-vehicle', vehicleId: string): void;
}>();

function colHasSelected(col: { options?: ReadonlyArray<{ vehicle?: { id?: string } }>; top?: { vehicle?: { id?: string } } | null }): boolean {
  const id = props.selectedId;
  if (!id) return false;
  return (col.options ?? []).some((o) => o.vehicle?.id === id) || col.top?.vehicle?.id === id;
}
const fmt = (v: number): string =>
  props.formatCurrency ? props.formatCurrency(v) : `${Math.round(v).toLocaleString()} €`;

const questionText = computed(() =>
  props.labels.questionTpl.replace('{budget}', fmt(props.budget)),
);

/** Les 3 AgeColumn visibles dans l'ordre. */
const visibleColumns = computed(() =>
  props.visibleIdx.map((i) => props.allColumns[i]).filter((c): c is AgeColumn => !!c),
);

/** Calcule le label positionnel de chaque colonne visible. */
const columnLabels = computed<ColumnLabel[]>(() =>
  visibleColumns.value.map((col, pos) =>
    labelForColumn(col, pos, visibleColumns.value),
  ),
);

const AVAILABLE_GROUPS: readonly PowertrainGroup[] = ['electric', 'hybrid', 'thermal'];

/** Les âges accessibles via les pills (= les 5 âges, par leur valeur). */
const ageValues = computed(() => props.allColumns.map((c) => c.age));

/** Indices visibles dans une représentation visuelle pour les pills (= visibleIdx). */
const visibleAges = computed(() => visibleColumns.value.map((c) => c.age));

// ── Mobile : UNE seule colonne d'âge à la fois (0-4), pilotée par pills / flèches
//    / swipe, avec transition slide. Desktop : fenêtre 3 colonnes inchangée. ──
const isMobile = ref(false);
let mq: MediaQueryList | null = null;
const onMq = (e: MediaQueryListEvent): void => { isMobile.value = e.matches; };
onMounted(() => {
  mq = window.matchMedia('(max-width: 767px)');
  isMobile.value = mq.matches;
  mq.addEventListener('change', onMq);
});
onBeforeUnmount(() => mq?.removeEventListener('change', onMq));

const mobileIdx = ref(props.topColumnIdx ?? 0);
// Quand la reco change (édition critères / reset) → on recadre sur l'âge recommandé.
watch(() => props.topColumnIdx, (v) => { mobileIdx.value = v; });
const slideDir = ref<'next' | 'prev'>('next');
const lastIdx = computed(() => props.allColumns.length - 1);
const mobileCol = computed<AgeColumn | undefined>(() => props.allColumns[mobileIdx.value]);
const mobileLabel = computed<ColumnLabel>(() =>
  mobileCol.value ? labelForColumn(mobileCol.value, mobileIdx.value, props.allColumns) : 'same_category',
);
// Pills : sur mobile on n'en surligne qu'une (l'âge courant) ; desktop = les 3 visibles.
const highlightAges = computed<number[]>(() =>
  isMobile.value && mobileCol.value ? [mobileCol.value.age] : [...visibleAges.value],
);

function goMobile(dir: 'prev' | 'next'): void {
  slideDir.value = dir;
  const next = dir === 'next' ? mobileIdx.value + 1 : mobileIdx.value - 1;
  mobileIdx.value = Math.min(lastIdx.value, Math.max(0, next));
}
function onSelectAge(a: number): void {
  const idx = props.allColumns.findIndex((c) => c.age === a);
  if (idx < 0) return;
  if (isMobile.value) {
    slideDir.value = idx >= mobileIdx.value ? 'next' : 'prev';
    mobileIdx.value = idx;
  } else {
    emit('select-bucket', idx);
  }
}
function onShift(dir: 'prev' | 'next'): void {
  if (isMobile.value) goMobile(dir);
  else emit('shift', dir);
}
const prevDisabled = computed(() =>
  isMobile.value ? mobileIdx.value === 0 : props.visibleIdx[0] === 0,
);
const nextDisabled = computed(() =>
  isMobile.value ? mobileIdx.value === lastIdx.value : props.visibleIdx[props.visibleIdx.length - 1] === 4,
);

// Swipe horizontal → onShift (mobile : change d'âge ; desktop : décale la fenêtre).
let touchStartX = 0;
function onTouchStart(e: TouchEvent): void {
  touchStartX = e.changedTouches[0]?.clientX ?? 0;
}
function onTouchEnd(e: TouchEvent): void {
  const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX;
  const THRESHOLD = 40; // px : évite les déclenchements sur un simple tap
  if (dx <= -THRESHOLD) onShift('next'); // swipe gauche → âge suivant
  else if (dx >= THRESHOLD) onShift('prev'); // swipe droite → précédent
}
</script>

<template>
  <section class="tri">
    <!-- Question centrale -->
    <header class="tri__head">
      <h2 class="tri__question">{{ questionText }}</h2>
    </header>

    <!-- Sélecteur d'âge + bouton reset -->
    <div class="tri__controls">
      <AgeSelector
        :ages="ageValues"
        :recommended-age="allColumns[topColumnIdx]?.age ?? 0"
        :visible-ages="highlightAges"
        :labels="{ ageLabels: labels.ageLabels }"
        @select-age="onSelectAge"
      />
      <button
        v-if="isOverridden"
        type="button"
        class="tri__reset"
        :title="labels.resetView"
        @click="emit('reset')"
      >↺</button>
    </div>

    <!-- Flèches navigation (mobile + accessibility) -->
    <div class="tri__nav">
      <button
        type="button"
        class="tri__arrow"
        :disabled="prevDisabled"
        :aria-label="labels.shiftPrev"
        @click="onShift('prev')"
      >‹</button>
      <button
        type="button"
        class="tri__arrow"
        :disabled="nextDisabled"
        :aria-label="labels.shiftNext"
        @click="onShift('next')"
      >›</button>
    </div>

    <!-- Desktop : fenêtre 3 colonnes. Mobile : 1 seule colonne d'âge, slide. -->
    <div
      class="tri__grid"
      :class="{ 'tri__grid--mobile': isMobile }"
      @touchstart.passive="onTouchStart"
      @touchend="onTouchEnd"
    >
      <template v-if="!isMobile">
        <div
          v-for="(col, pos) in visibleColumns"
          :key="col.age"
          class="tri__col"
          :class="{ 'tri__col--main': col.isTopColumn }"
        >
          <TrichotomyCard
            :column="col"
            :label="columnLabels[pos]"
            :available-groups="AVAILABLE_GROUPS"
            :labels="labels.cardLabels"
            :format-currency="formatCurrency"
            :selected="colHasSelected(col)"
          :selected-id="selectedId"
          @add-to-garage="(id) => emit('add-to-garage', id)"
          @select-vehicle="(id) => emit('select-vehicle', id)"
          />
        </div>
      </template>
      <transition v-else :name="`tri-slide-${slideDir}`">
        <div
          v-if="mobileCol"
          :key="mobileCol.age"
          class="tri__col"
          :class="{ 'tri__col--main': mobileCol.isTopColumn }"
        >
          <TrichotomyCard
            :column="mobileCol"
            :label="mobileLabel"
            :available-groups="AVAILABLE_GROUPS"
            :labels="labels.cardLabels"
            :format-currency="formatCurrency"
            @add-to-garage="(id) => emit('add-to-garage', id)"
          />
        </div>
      </transition>
    </div>
  </section>
</template>

<style scoped>
.tri {
  width: 100%;
}

.tri__head {
  text-align: center;
  margin-bottom: 1.5rem;
}
.tri__question {
  margin: 0 0 0.5rem;
  font-family: var(--font-display, serif);
  font-size: clamp(1.5rem, 3.5vw, 2.25rem);
  font-weight: 600;
  color: var(--color-ink, #1a1a1a);
  letter-spacing: -0.015em;
  line-height: 1.2;
}
.tri__question-subtitle {
  margin: 0;
  font-size: var(--text-base, 1rem);
  color: var(--color-muted, #6b7280);
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.5;
}

.tri__controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  margin-bottom: 0.75rem;
  flex-wrap: wrap;
}
.tri__reset {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  font-size: 1.05rem;
  background: #fff;
  color: var(--color-teal-700, #0a5040);
  border: 1.5px solid var(--color-teal-500, #0f6e56);
  border-radius: 999px;
  cursor: pointer;
  font-family: inherit;
}
.tri__reset:hover {
  background: var(--color-teal-50, #e6f2ee);
}

.tri__nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  padding: 0 0.25rem;
}
@media (min-width: 1024px) {
  .tri__nav { display: none; } /* sur desktop, on s'appuie sur les pills */
}
.tri__arrow {
  width: 36px;
  height: 36px;
  border-radius: 999px;
  background: #fff;
  color: var(--color-teal-700, #0a5040);
  border: 1.5px solid var(--color-border, #e5e7eb);
  font-size: 1.4rem;
  font-weight: 500;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: inherit;
  padding: 0;
  line-height: 1;
}
.tri__arrow:hover:not(:disabled) {
  border-color: var(--color-teal-500, #0f6e56);
  background: var(--color-teal-50, #e6f2ee);
}
.tri__arrow:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.tri__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}
@media (min-width: 768px) {
  .tri__grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
    align-items: start;
  }
}
@media (min-width: 1024px) {
  .tri__grid {
    grid-template-columns: 1fr 1.08fr 1fr; /* colonne centrale ~10% plus large */
    gap: 1.1rem;
  }
}

.tri__col { display: flex; }
.tri__col > * { width: 100%; }

/* ── Mobile : 1 colonne d'âge + transition slide fluide entre les âges ── */
.tri__grid--mobile {
  position: relative;
  overflow: hidden;
}
.tri-slide-next-enter-active,
.tri-slide-next-leave-active,
.tri-slide-prev-enter-active,
.tri-slide-prev-leave-active {
  transition: transform 0.26s ease, opacity 0.26s ease;
}
/* L'élément SORTANT passe en absolu et glisse par-dessus → l'entrant (en flux)
   définit la hauteur, pas de collapse, le slide reste fluide. */
.tri-slide-next-leave-active,
.tri-slide-prev-leave-active {
  position: absolute;
  inset: 0;
}
.tri-slide-next-enter-from { transform: translateX(100%); opacity: 0; }
.tri-slide-next-leave-to { transform: translateX(-100%); opacity: 0; }
.tri-slide-prev-enter-from { transform: translateX(-100%); opacity: 0; }
.tri-slide-prev-leave-to { transform: translateX(100%); opacity: 0; }
</style>
