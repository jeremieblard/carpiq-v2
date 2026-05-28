<script setup lang="ts">
/**
 * SliderBudget — Classe 1, budget.
 *
 * Émet un PRIX D'ACHAT en € (contrat §4.1, vérifié code : filters.ts compare
 * `purch - inc <= budget`). PAS une mensualité. Plage 8000–80000, pas de 500,
 * défaut 25000. `budget: number` requis non-null côté moteur — le slider produit
 * toujours une valeur dès qu'il est touché.
 *
 * Tant que l'utilisateur n'a pas touché le slider, le store reste `undefined`
 * (distinct de 25000) pour que isClassComplete('budget') détecte le non-réponse.
 * Au premier mouvement, on matérialise la valeur.
 */
import { computed } from 'vue';
import { useStore } from '@nanostores/vue';
import { $answers, setAnswer } from '@/stores/parcours';

const MIN = 8000;
const MAX = 80000;
const STEP = 500;
const DEFAULT_DISPLAY = 25000; // position visuelle avant interaction

const props = defineProps<{
  heading: string;
  hint?: string;
  /** Formateur de devise injecté (dépend de la locale i18n). */
  formatCurrency?: (v: number) => string;
}>();

const answers = useStore($answers);

/** Valeur affichée : la vraie si renseignée, sinon le défaut visuel. */
const displayValue = computed(() =>
  typeof answers.value.budget === 'number' ? answers.value.budget : DEFAULT_DISPLAY,
);
const isSet = computed(() => typeof answers.value.budget === 'number');

const fmt = (v: number): string =>
  props.formatCurrency ? props.formatCurrency(v) : `${v.toLocaleString()} €`;

const pct = computed(() => ((displayValue.value - MIN) / (MAX - MIN)) * 100);

function onInput(e: Event): void {
  const v = Number((e.target as HTMLInputElement).value);
  setAnswer('budget', v);
}
</script>

<template>
  <div class="sb">
    <label class="sb__heading" for="sb-range">{{ props.heading }}</label>
    <p v-if="props.hint" class="sb__hint">{{ props.hint }}</p>

    <output class="sb__value" :class="{ 'sb__value--muted': !isSet }" for="sb-range">
      {{ fmt(displayValue) }}
    </output>

    <input
      id="sb-range"
      class="sb__range"
      type="range"
      :min="MIN"
      :max="MAX"
      :step="STEP"
      :value="displayValue"
      :aria-valuetext="fmt(displayValue)"
      :style="{ '--sb-pct': pct + '%' }"
      @input="onInput"
    />

    <div class="sb__bounds">
      <span>{{ fmt(MIN) }}</span>
      <span>{{ fmt(MAX) }}+</span>
    </div>
  </div>
</template>

<style scoped>
.sb {
  display: flex;
  flex-direction: column;
}
.sb__heading {
  font-size: 1.25rem;
  font-weight: 600;
  letter-spacing: -0.01em;
}
.sb__hint {
  font-size: 0.85rem;
  color: var(--sb-muted, #6b6b7b);
  margin: 0.25rem 0 0.5rem;
}
.sb__value {
  font-size: 2rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  margin: 0.5rem 0 1rem;
  font-variant-numeric: tabular-nums;
}
.sb__value--muted {
  color: var(--sb-muted, #9a9aab);
}
.sb__range {
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: 6px;
  border-radius: 999px;
  background: linear-gradient(
    to right,
    var(--sb-accent, #1f6feb) 0%,
    var(--sb-accent, #1f6feb) var(--sb-pct, 0%),
    var(--sb-track, #e3e3ea) var(--sb-pct, 0%),
    var(--sb-track, #e3e3ea) 100%
  );
  cursor: pointer;
}
.sb__range:focus-visible {
  outline: 2px solid var(--sb-accent, #1f6feb);
  outline-offset: 4px;
}
.sb__range::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: #fff;
  border: 2.5px solid var(--sb-accent, #1f6feb);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.18);
  cursor: pointer;
}
.sb__range::-moz-range-thumb {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: #fff;
  border: 2.5px solid var(--sb-accent, #1f6feb);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.18);
  cursor: pointer;
}
.sb__bounds {
  display: flex;
  justify-content: space-between;
  font-size: 0.8rem;
  color: var(--sb-muted, #6b6b7b);
  margin-top: 0.5rem;
  font-variant-numeric: tabular-nums;
}
</style>
