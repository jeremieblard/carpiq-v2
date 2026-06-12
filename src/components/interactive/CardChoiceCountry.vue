<script setup lang="ts">
/**
 * CardChoiceCountry — Classe 4, sélection du pays (spec annexe A §10.3).
 *
 * 7 pays cibles. Écrit via setCountry (answers.country + $country pour le moteur).
 * Style aligné sur CardChoiceSingle (premium).
 */
import { computed } from 'vue';
import { useStore } from '@nanostores/vue';
import { $answers, setCountry } from '@/stores/parcours';
import { COUNTRY_CHOICES } from '@/stores/choice-defs';
import type { Country } from '@/lib/types';

const props = defineProps<{
  heading: string;
  hint?: string;
  /** value pays → libellé traduit */
  titles: Record<string, string>;
}>();

const answers = useStore($answers);
const selected = computed(() => answers.value.country);

function select(c: Country): void {
  setCountry(c);
}
</script>

<template>
  <fieldset class="cc">
    <legend class="cc__heading">{{ heading }}</legend>
    <p v-if="hint" class="cc__hint">{{ hint }}</p>
    <div class="cc__grid">
      <button
        v-for="c in COUNTRY_CHOICES"
        :key="c.value"
        type="button"
        class="cc__card"
        :class="{ 'cc__card--active': selected === c.value }"
        :aria-pressed="selected === c.value"
        @click="select(c.value as Country)"
      >
        {{ titles[c.value] }}
      </button>
    </div>
  </fieldset>
</template>

<style scoped>
.cc { border: 0; margin: 0; padding: 0; }
.cc__heading {
  font-family: var(--font-display, serif);
  font-size: var(--text-2xl, 1.5rem);
  font-weight: 600;
  color: var(--color-ink, #1a1a1a);
}
.cc__hint {
  font-size: var(--text-sm, 0.875rem);
  color: var(--color-muted, #6b7280);
  margin: 0.35rem 0 1rem;
}
.cc__grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.625rem;
  max-width: 920px;
}
@media (min-width: 640px) { .cc__grid { grid-template-columns: repeat(4, minmax(0, 220px)); } }
.cc__card {
  min-height: 44px;
  padding: 0.85rem 0.75rem;
  font-size: var(--text-sm, 0.9rem);
  font-weight: 600;
  color: var(--color-ink, #1a1a1a);
  background: var(--color-card, #fff);
  border: 1.5px solid var(--color-border, #e5e7eb);
  border-radius: var(--radius-xl, 1rem);
  box-shadow: var(--shadow-sm, 0 1px 2px rgba(0,0,0,.04));
  cursor: pointer;
  transition: border-color 200ms ease, background-color 200ms ease, box-shadow 200ms ease, transform 200ms ease;
}
.cc__card:hover {
  border-color: var(--color-teal-300, #5fb098);
  box-shadow: var(--shadow-md, 0 2px 8px rgba(0,0,0,.06));
  transform: translateY(-1px);
}
.cc__card:focus-visible {
  outline: 2px solid var(--color-teal-500, #0f6e56);
  outline-offset: 2px;
}
.cc__card--active {
  border-color: var(--color-teal-500, #0f6e56);
  background: var(--color-teal-50, #e6f2ee);
  box-shadow: var(--shadow-md, 0 2px 8px rgba(0,0,0,.06));
}
</style>
