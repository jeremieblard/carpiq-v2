<script setup lang="ts" generic="K extends keyof ParcoursAnswers">
/**
 * CardChoiceSingle — choix unique générique (Classes 1, 2, 4).
 *
 * Réutilisable pour tous les champs à valeur unique du parcours : pref, km,
 * trips, charging, urban, age. Émet TOUJOURS la `value` enum du moteur (jamais
 * le libellé) dans le store, via setAnswer(storeKey, value). Règle d'or contrat §2.
 *
 * Le libellé traduit (title + hint) vient des dictionnaires i18n (fr.ts/en.ts)
 * et est passé via `options`. La value reste l'enum.
 *
 * Usage :
 *   <CardChoiceSingle
 *     store-key="km"
 *     :heading="t('parcours.usage.km.heading')"
 *     :options="[{ value: 'u10', title: t('...'), hint: t('...') }, ...]" />
 */
import { computed } from 'vue';
import { useStore } from '@nanostores/vue';
import { $answers, setAnswer, type ParcoursAnswers } from '@/stores/parcours';

interface ChoiceOption {
  value: NonNullable<ParcoursAnswers[K]>;
  title: string;
  hint?: string;
}

const props = defineProps<{
  storeKey: K;
  heading: string;
  /** Ligne d'explication optionnelle sous le titre (meme style que localisation). */
  hint?: string;
  options: ChoiceOption[];
  /** Disposition : 'grid' (cartes) ou 'row' (pilules compactes). Défaut grid. */
  layout?: 'grid' | 'row';
  /** Nombre de colonnes desktop (spec Action 3). Défaut auto-fit. */
  cols?: number;
}>();

const answers = useStore($answers);
const selected = computed(() => answers.value[props.storeKey]);

function select(value: NonNullable<ParcoursAnswers[K]>): void {
  // Re-cliquer la valeur déjà sélectionnée la désélectionne (retour à undefined).
  setAnswer(
    props.storeKey,
    selected.value === value ? (undefined as ParcoursAnswers[K]) : value,
  );
}
</script>

<template>
  <fieldset class="ccs" :class="`ccs--${props.layout ?? 'grid'}`">
    <legend class="ccs__heading">{{ props.heading }}</legend>
    <p v-if="props.hint" class="ccs__subhint">{{ props.hint }}</p>
    <div
      class="ccs__opts"
      role="radiogroup"
      :aria-label="props.heading"
      :style="props.cols && (props.layout ?? 'grid') === 'grid' ? { '--ccs-cols': props.cols } : undefined"
    >
      <button
        v-for="opt in props.options"
        :key="String(opt.value)"
        type="button"
        role="radio"
        :aria-checked="selected === opt.value"
        class="ccs__card"
        :class="{ 'ccs__card--active': selected === opt.value }"
        @click="select(opt.value)"
      >
        <span class="ccs__title">{{ opt.title }}</span>
        <span v-if="opt.hint" class="ccs__hint">{{ opt.hint }}</span>
      </button>
    </div>
  </fieldset>
</template>

<style scoped>
.ccs {
  border: none;
  margin: 0;
  padding: 0;
}
.ccs__heading {
  font-family: var(--font-display, serif);
  color: var(--color-ink, #1a1a1a);
  font-size: 1.25rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  margin-bottom: 1rem;
  padding: 0;
}
.ccs__subhint {
  font-size: var(--text-sm, 0.875rem);
  color: var(--color-muted, #6b7280);
  margin: -0.6rem 0 1rem;
  line-height: 1.35;
}
.ccs__opts {
  display: grid;
  gap: 0.75rem;
}
.ccs--grid .ccs__opts {
  grid-template-columns: repeat(2, 1fr);
}
@media (min-width: 1024px) {
  .ccs--grid .ccs__opts {
    grid-template-columns: repeat(var(--ccs-cols, 3), minmax(0, 280px));
  }
}
.ccs--row .ccs__opts {
  grid-auto-flow: column;
  grid-auto-columns: 1fr;
}
.ccs__card {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  align-items: flex-start;
  padding: 1.1rem 1.1rem 1.15rem;
  border: 1.5px solid var(--color-border, #e5e7eb);
  border-radius: var(--radius-2xl, 1.25rem);
  background: var(--color-card, #fff);
  box-shadow: var(--shadow-sm, 0 1px 2px rgba(0,0,0,.04));
  cursor: pointer;
  text-align: left;
  transition: border-color 200ms ease, box-shadow 200ms ease,
    background-color 200ms ease, transform 200ms ease;
  min-height: 44px;
}
.ccs__card:hover {
  border-color: var(--color-teal-300, #5fb098);
  box-shadow: var(--shadow-md, 0 2px 8px rgba(0,0,0,.06));
  transform: translateY(-1px);
}
.ccs__card:focus-visible {
  outline: 2px solid var(--color-teal-500, #0f6e56);
  outline-offset: 2px;
}
.ccs__card--active {
  border-color: var(--color-teal-500, #0f6e56);
  background: var(--color-teal-50, #e6f2ee);
  box-shadow: var(--shadow-md, 0 2px 8px rgba(0,0,0,.06));
}
.ccs__title {
  font-weight: 600;
  font-size: var(--text-base, 0.95rem);
  color: var(--color-ink, #1a1a1a);
  line-height: 1.25;
}
.ccs__hint {
  font-size: var(--text-sm, 0.8rem);
  color: var(--color-muted, #6b7280);
  line-height: 1.3;
}
@media (max-width: 520px) {
  .ccs--row .ccs__opts {
    grid-auto-flow: row;
  }
}
</style>
