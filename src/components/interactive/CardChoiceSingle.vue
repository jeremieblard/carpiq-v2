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
  options: ChoiceOption[];
  /** Disposition : 'grid' (cartes) ou 'row' (pilules compactes). Défaut grid. */
  layout?: 'grid' | 'row';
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
    <div class="ccs__opts" role="radiogroup" :aria-label="props.heading">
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
  font-size: 1.25rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  margin-bottom: 1rem;
  padding: 0;
}
.ccs__opts {
  display: grid;
  gap: 0.75rem;
}
.ccs--grid .ccs__opts {
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
}
.ccs--row .ccs__opts {
  grid-auto-flow: column;
  grid-auto-columns: 1fr;
}
.ccs__card {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  align-items: flex-start;
  padding: 1rem;
  border: 1.5px solid var(--ccs-border, #d9d9e0);
  border-radius: 0.75rem;
  background: var(--ccs-bg, #fff);
  cursor: pointer;
  text-align: left;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}
.ccs__card:hover {
  border-color: var(--ccs-border-hover, #a6a6b8);
}
.ccs__card:focus-visible {
  outline: 2px solid var(--ccs-accent, #1f6feb);
  outline-offset: 2px;
}
.ccs__card--active {
  border-color: var(--ccs-accent, #1f6feb);
  box-shadow: inset 0 0 0 1px var(--ccs-accent, #1f6feb);
  background: var(--ccs-accent-soft, #eef4ff);
}
.ccs__title {
  font-weight: 600;
  font-size: 0.95rem;
}
.ccs__hint {
  font-size: 0.8rem;
  color: var(--ccs-muted, #6b6b7b);
}
@media (max-width: 520px) {
  .ccs--row .ccs__opts {
    grid-auto-flow: row;
  }
}
</style>
