<script setup lang="ts">
/**
 * SliderBudget — Classe 1, budget.
 *
 * Émet un PRIX D'ACHAT en € (contrat §4.1, vérifié code : filters.ts compare
 * `purch - inc <= budget`). PAS une mensualité. Plage 8000–140000, pas de 500,
 * défaut 25000. `budget: number` requis non-null côté moteur — le slider produit
 * toujours une valeur dès qu'il est touché.
 *
 * Tant que l'utilisateur n'a pas touché le slider, le store reste `undefined`
 * (distinct de 25000) pour que isClassComplete('budget') détecte le non-réponse.
 * Au premier mouvement, on matérialise la valeur.
 */
import { computed } from 'vue';
import { useStore } from '@nanostores/vue';
import { $answers, setAnswer, BUDGET_DISCOVERY_ENABLED } from '@/stores/parcours';
const MIN = 8000;
const MAX = 140000;
const STEP = 500;
const DEFAULT_DISPLAY = 25000; // position visuelle avant interaction
const PRESETS = [10000, 20000, 30000, 40000, 50000, 75000, 100000]; // §7.4 — paliers redécoupés
const props = defineProps<{
  heading: string;
  hint?: string;
  /** Formateur de devise injecté (dépend de la locale i18n). */
  formatCurrency?: (v: number) => string;
  /** Libellés i18n (§7.5). Défauts FR si non fournis par le parent. */
  optionalNote?: string;
  unknownLabel?: string;
  revertLabel?: string;
}>();
const optionalNote = computed(() => props.optionalNote ?? '(Optionnel)');
const unknownLabel = computed(() => props.unknownLabel ?? 'Je ne sais pas');
const revertLabel = computed(() => props.revertLabel ?? '↩ Revenir');
const answers = useStore($answers);
/** Valeur affichée : la vraie si renseignée, sinon le défaut visuel. */
const displayValue = computed(() =>
  typeof answers.value.budget === 'number' ? answers.value.budget : DEFAULT_DISPLAY,
);
const isSet = computed(() => typeof answers.value.budget === 'number');
/** « Je ne sais pas mon budget » explicite (§7.5) : budget=null, distinct du non-touché. */
const isUnknown = computed(() => answers.value.budget === null);
const fmt = (v: number): string =>
  props.formatCurrency ? props.formatCurrency(v) : `${v.toLocaleString()} €`;
const pct = computed(() => ((displayValue.value - MIN) / (MAX - MIN)) * 100);
function onInput(e: Event): void {
  const v = Number((e.target as HTMLInputElement).value);
  setAnswer('budget', v);
}
function setPreset(v: number): void {
  setAnswer('budget', v);
}
/** Clic « Je ne sais pas mon budget » (§7.7) → budget=null, slider grisé. */
function markUnknown(): void {
  setAnswer('budget', null);
}
/** Clic « ← Revenir au slider » → retour à l'état non-touché (slider réactivé). */
function revertToSlider(): void {
  setAnswer('budget', undefined);
}
const discoveryEnabled = BUDGET_DISCOVERY_ENABLED;
const fmtShort = (v: number): string => `${Math.round(v / 1000)}K`;
</script>
<template>
  <div class="sb" :class="{ 'sb--unknown': isUnknown }">
    <label class="sb__heading" for="sb-range">{{ props.heading }}</label>
    <p class="sb__optional">{{ optionalNote }}</p>
    <p v-if="props.hint" class="sb__hint">{{ props.hint }}</p>
    <output
      class="sb__value"
      :class="{ 'sb__value--muted': !isSet || isUnknown }"
      for="sb-range"
    >
      {{ isUnknown ? '—' : fmt(displayValue) }}
    </output>
    <input
      id="sb-range"
      class="sb__range"
      type="range"
      :min="MIN"
      :max="MAX"
      :step="STEP"
      :value="displayValue"
      :disabled="isUnknown"
      :aria-valuetext="fmt(displayValue)"
      :style="{ '--sb-pct': pct + '%' }"
      @input="onInput"
    />
    <div class="sb__bounds">
      <span>{{ fmt(MIN) }}</span>
      <span>{{ fmt(MAX) }}+</span>
    </div>
    <div class="sb__presets" role="group" aria-label="Budgets rapides">
      <button
        v-for="p in PRESETS"
        :key="p"
        type="button"
        class="sb__preset"
        :class="{ 'sb__preset--active': isSet && displayValue === p }"
        :disabled="isUnknown"
        @click="setPreset(p)"
      >
        {{ fmtShort(p) }}
      </button>
    </div>
    <!-- §7.5/7.7 — « Je ne sais pas mon budget » : bouton PLEINE LARGEUR sous les
         paliers (même disposition que « Je ne sais pas » des priorités, → budget=null).
         MASQUÉ via BUDGET_DISCOVERY_ENABLED tant que la page 3-fourchettes (3.3)
         n'est pas livrée. Reste cliquable même slider grisé (pour revenir). -->
    <button
      v-if="discoveryEnabled"
      type="button"
      class="sb__idk"
      :class="{ 'sb__idk--active': isUnknown }"
      @click="isUnknown ? revertToSlider() : markUnknown()"
    >
      {{ isUnknown ? revertLabel : unknownLabel }}
    </button>
  </div>
</template>
<style scoped>
.sb {
  display: flex;
  flex-direction: column;
}
.sb__heading {
  font-family: var(--font-display, serif);
  font-size: var(--text-2xl, 1.5rem);
  font-weight: 600;
  letter-spacing: -0.01em;
  color: var(--color-ink, #1a1a1a);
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
.sb__presets {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.5rem;
  margin-top: 1rem;
}
@media (min-width: 560px) {
  .sb__presets { grid-template-columns: repeat(7, 1fr); }
}
.sb__preset {
  min-width: 0;
  min-height: 44px;
  padding: 0.5rem 0.75rem;
  font-size: var(--text-sm, 0.875rem);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--color-ink, #1a1a1a);
  background: var(--color-card, #fff);
  border: 1.5px solid var(--color-border, #e5e7eb);
  border-radius: var(--radius-lg, 0.75rem);
  cursor: pointer;
  transition: border-color 150ms ease, background-color 150ms ease, color 150ms ease;
}
.sb__preset:hover {
  border-color: var(--color-teal-300, #5fb098);
}
.sb__preset:focus-visible {
  outline: 2px solid var(--color-teal-500, #0f6e56);
  outline-offset: 2px;
}
.sb__preset--active {
  background: var(--color-teal-500, #0f6e56);
  border-color: var(--color-teal-500, #0f6e56);
  color: #fff;
}
.sb__optional {
  font-size: var(--text-sm, 0.875rem);
  color: var(--color-muted, #6b7280);
  margin: 0.125rem 0 0.5rem;
}
/* §7.7 — état budget=null : slider + presets grisés, SAUF le bouton « Je ne sais
   pas » pleine largeur (qui doit rester cliquable pour revenir). */
.sb--unknown .sb__range,
.sb--unknown .sb__preset {
  opacity: 0.4;
  pointer-events: none;
}
/* « Je ne sais pas mon budget » : bouton pleine largeur sous les paliers. */
.sb__idk {
  width: 100%;
  margin-top: 0.75rem;
  min-height: 44px;
  padding: 0.75rem 1rem;
  font-size: var(--text-sm, 0.875rem);
  font-weight: 500;
  color: var(--color-teal-700, #0a4a3a);
  background: var(--color-cream, #faf7f2);
  border: 1.5px solid var(--color-teal-200, #a7d3c6);
  border-radius: var(--radius-lg, 0.75rem);
  cursor: pointer;
  transition: border-color 150ms ease, background-color 150ms ease;
}
.sb__idk:hover {
  border-color: var(--color-teal-500, #0f6e56);
}
.sb__idk--active {
  background: var(--color-teal-50, #e6f2ee);
  border-color: var(--color-teal-500, #0f6e56);
}
</style>
