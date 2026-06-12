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
import { computed } from 'vue';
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
}>();

const emit = defineEmits<{
  (e: 'select-bucket', idx: number): void;
  (e: 'shift', direction: 'prev' | 'next'): void;
  (e: 'reset'): void;
  (e: 'add-to-garage', vehicleId: string): void;
}>();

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

// §8.2 : swipe horizontal mobile → décale la fenêtre (même effet que les flèches).
// Détection discrète (touchstart/touchend), sans drag suivant-le-doigt : fluide,
// sans jank. shiftView clampe déjà aux bornes côté store.
let touchStartX = 0;
function onTouchStart(e: TouchEvent): void {
  touchStartX = e.changedTouches[0]?.clientX ?? 0;
}
function onTouchEnd(e: TouchEvent): void {
  const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX;
  const THRESHOLD = 40; // px : évite les déclenchements sur un simple tap
  if (dx <= -THRESHOLD) emit('shift', 'next'); // swipe gauche → classe suivante
  else if (dx >= THRESHOLD) emit('shift', 'prev'); // swipe droite → précédente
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
        :visible-ages="visibleAges"
        :labels="{ ageLabels: labels.ageLabels }"
        @select-age="(a) => {
          const idx = allColumns.findIndex((c) => c.age === a);
          if (idx >= 0) emit('select-bucket', idx);
        }"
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
        :disabled="visibleIdx[0] === 0"
        :aria-label="labels.shiftPrev"
        @click="emit('shift', 'prev')"
      >‹</button>
      <button
        type="button"
        class="tri__arrow"
        :disabled="visibleIdx[visibleIdx.length - 1] === 4"
        :aria-label="labels.shiftNext"
        @click="emit('shift', 'next')"
      >›</button>
    </div>

    <!-- 3 colonnes visibles -->
    <div class="tri__grid" @touchstart.passive="onTouchStart" @touchend="onTouchEnd">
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
          @add-to-garage="(id) => emit('add-to-garage', id)"
        />
      </div>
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
</style>
