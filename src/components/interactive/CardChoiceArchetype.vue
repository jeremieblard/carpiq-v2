<script setup lang="ts">
/**
 * CardChoiceArchetype — Classe 3 novice : grille des 6 archétypes émotionnels V1
 * (Sportif / Élégant / Moderne / Robuste / Épuré / Pratique), spec annexe A §9.4.
 *
 * Multi-sélection 1-2 (priorisation). Calqué sur CardChoiceBodyType : cards avec
 * illustration, bordure teal + fond teinté à la sélection. Les illustrations
 * (URLs résolues astro:assets) arrivent en prop `illustrations` (clé = value de
 * l'archétype). Libellés via `titles`/`hints`.
 */
import { computed } from 'vue';
import { useStore } from '@nanostores/vue';
import { $answers, toggleNoviceArchetype, MAX_ARCHETYPES } from '@/stores/parcours';
import { ARCHETYPE_CHOICES } from '@/stores/choice-defs';
import type { NoviceArchetype } from '@/lib/novice-mapping';

const props = defineProps<{
  heading: string;
  hint: string;
  titles: Record<NoviceArchetype, string>;
  hints: Record<NoviceArchetype, string>;
  illustrations: Record<NoviceArchetype, string>;
  limitReachedLabel: string;
}>();

const answers = useStore($answers);
const selected = computed<NoviceArchetype[]>(() => answers.value.nvArchetypes ?? []);
const limitReached = computed(() => selected.value.length >= MAX_ARCHETYPES);

function isSel(a: NoviceArchetype): boolean {
  return selected.value.includes(a);
}
function onToggle(a: NoviceArchetype): void {
  toggleNoviceArchetype(a);
}
</script>

<template>
  <fieldset class="ca">
    <legend class="ca__heading">{{ props.heading }}</legend>
    <p class="ca__hint">{{ props.hint }}</p>
    <p v-if="limitReached" class="ca__limit" role="status">{{ props.limitReachedLabel }}</p>

    <div class="ca__grid">
      <button
        v-for="c in ARCHETYPE_CHOICES"
        :key="c.value"
        type="button"
        class="ca__card"
        :class="{
          'ca__card--sel': isSel(c.value),
          'ca__card--dim': limitReached && !isSel(c.value),
        }"
        :aria-pressed="isSel(c.value)"
        @click="onToggle(c.value)"
      >
        <span class="ca__imgwrap">
          <img :src="props.illustrations[c.value]" :alt="''" class="ca__img" loading="lazy" decoding="async" />
        </span>
        <span class="ca__label">{{ props.titles[c.value] }}</span>
        <span v-if="isSel(c.value)" class="ca__check" aria-hidden="true">✓</span>
      </button>
    </div>
  </fieldset>
</template>

<style scoped>
.ca {
  border: none;
  padding: 0;
  margin: 0;
}
.ca__heading {
  font-family: var(--font-display, serif);
  font-size: var(--text-2xl, 1.5rem);
  color: var(--color-ink, #1a1a1a);
}
.ca__hint {
  color: var(--color-muted, #6b7280);
  margin: 0.25rem 0 0.75rem;
}
.ca__limit {
  font-size: var(--text-sm, 0.875rem);
  color: var(--color-teal-700, #0a4a3a);
  margin: 0 0 0.5rem;
}
.ca__grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.75rem;
}
@media (min-width: 768px) {
  .ca__grid { grid-template-columns: repeat(3, 1fr); }
}
.ca__card {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.25rem;
  text-align: left;
  padding: 0.75rem;
  border: 1.5px solid var(--color-border, #e5e7eb);
  border-radius: var(--radius-lg, 0.75rem);
  background: var(--color-card, #fff);
  cursor: pointer;
  transition: border-color 150ms ease, background-color 150ms ease, box-shadow 150ms ease;
}
.ca__card:hover {
  border-color: var(--color-teal-300, #5fb098);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}
.ca__card--sel {
  border-color: var(--color-teal-500, #0f6e56);
  background: var(--color-teal-50, #e6f2ee);
}
.ca__card--dim {
  opacity: 0.5;
}
.ca__imgwrap {
  width: 100%;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: var(--radius-md, 0.5rem);
  background: var(--color-cream, #faf7f2);
}
.ca__img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: transform 200ms ease;
}
.ca__card:hover .ca__img {
  transform: scale(1.04);
}
.ca__label {
  font-family: var(--font-display, serif);
  font-size: var(--text-base, 1rem);
  color: var(--color-ink, #1a1a1a);
  margin-top: 0.375rem;
}
.ca__sub {
  font-size: var(--text-sm, 0.8125rem);
  color: var(--color-muted, #6b7280);
}
.ca__check {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  width: 1.25rem;
  height: 1.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  color: #fff;
  background: var(--color-teal-600, #0d5c48);
  border-radius: 50%;
}
</style>
