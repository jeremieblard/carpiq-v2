<script setup lang="ts">
/**
 * CardChoiceModifiers — Classe 3, modificateurs optionnels (spec annexe A §9.3).
 *
 * 2026-05-29 — `break` retiré du panel. Depuis la V2, break est une carrosserie
 * à part entière de BODY_TYPE_CHOICES (Classe 3 principale). Le garder ici
 * doublonnait l'option et créait une incohérence sémantique avec le bodyType.
 * Seul `awd` (transmission intégrale) reste comme modifier orthogonal au body.
 *
 * Toggles multi-sélection écrits via toggleModifier.
 */
import { computed } from 'vue';
import { useStore } from '@nanostores/vue';
import { $answers, toggleModifier } from '@/stores/parcours';
import { MODIFIER_CHOICES } from '@/stores/choice-defs';

const props = defineProps<{
  heading: string;
  hint?: string;
  titles: Record<'awd' | 'break', string>;
  hints: Record<'awd' | 'break', string>;
}>();

const answers = useStore($answers);
const selected = computed(() => answers.value.modifiers ?? []);
function isSel(m: 'awd' | 'break'): boolean { return selected.value.includes(m); }

/** Modifiers réellement affichés (filtre `break` qui est désormais un body type). */
const visibleModifiers = computed(() =>
  MODIFIER_CHOICES.filter((m) => m.value !== 'break'),
);
</script>

<template>
  <fieldset class="cm">
    <legend class="cm__heading">{{ heading }}</legend>
    <p v-if="hint" class="cm__hint">{{ hint }}</p>
    <div class="cm__list">
      <button
        v-for="m in visibleModifiers"
        :key="m.value"
        type="button"
        class="cm__row"
        :class="{ 'cm__row--active': isSel(m.value) }"
        :aria-pressed="isSel(m.value)"
        @click="toggleModifier(m.value)"
      >
        <span class="cm__box" aria-hidden="true">{{ isSel(m.value) ? '✓' : '' }}</span>
        <span class="cm__text">
          <span class="cm__title">{{ titles[m.value] }}</span>
          <span class="cm__sub">{{ hints[m.value] }}</span>
        </span>
      </button>
    </div>
  </fieldset>
</template>

<style scoped>
.cm { border: 0; margin: 0; padding: 0; }
.cm__heading {
  font-family: var(--font-display, serif);
  font-size: var(--text-xl, 1.25rem);
  font-weight: 600;
  color: var(--color-ink, #1a1a1a);
}
.cm__hint { font-size: var(--text-sm, 0.875rem); color: var(--color-muted, #6b7280); margin: 0.35rem 0 0.85rem; }
.cm__list { display: flex; flex-direction: column; gap: 0.625rem; }
.cm__row {
  display: flex; align-items: center; gap: 0.75rem;
  width: 100%; padding: 0.9rem 1rem; min-height: 44px;
  background: var(--color-card, #fff);
  border: 1.5px solid var(--color-border, #e5e7eb);
  border-radius: var(--radius-xl, 1rem);
  box-shadow: var(--shadow-sm, 0 1px 2px rgba(0,0,0,.04));
  cursor: pointer; text-align: left;
  transition: border-color 200ms ease, background-color 200ms ease, box-shadow 200ms ease;
}
.cm__row:hover { border-color: var(--color-teal-300, #5fb098); box-shadow: var(--shadow-md, 0 2px 8px rgba(0,0,0,.06)); }
.cm__row:focus-visible { outline: 2px solid var(--color-teal-500, #0f6e56); outline-offset: 2px; }
.cm__row--active { border-color: var(--color-teal-500, #0f6e56); background: var(--color-teal-50, #e6f2ee); }
.cm__box {
  flex: 0 0 auto; width: 1.4rem; height: 1.4rem;
  display: flex; align-items: center; justify-content: center;
  border: 1.5px solid var(--color-border, #d1d5db); border-radius: 0.4rem;
  font-size: 0.8rem; font-weight: 700; color: #fff;
  background: transparent; transition: background-color 150ms ease, border-color 150ms ease;
}
.cm__row--active .cm__box { background: var(--color-teal-500, #0f6e56); border-color: var(--color-teal-500, #0f6e56); }
.cm__text { display: flex; flex-direction: column; gap: 0.1rem; }
.cm__title { font-weight: 600; font-size: var(--text-sm, 0.9rem); color: var(--color-ink, #1a1a1a); }
.cm__sub { font-size: var(--text-xs, 0.75rem); color: var(--color-muted, #6b7280); }
</style>
