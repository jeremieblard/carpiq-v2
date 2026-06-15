<script setup lang="ts">
/**
 * CardChoiceOrigin — Classe 4 contexte, « Une préférence d'origine ? » (OPTIONNEL).
 *
 * Question intégrée comme les autres (titre + sous-titre, sans contour de carte),
 * mais repliable : un clic sur le titre/chevron déplie la grille des pays.
 * Drapeaux = vraies images (flagcdn.com) car les emojis-drapeaux ne s'affichent
 * pas sous Windows. Code pays = 2 lettres (la `value`). Après dépliage, la grille
 * s'étale sur toute la largeur (auto-fit).
 *
 * Comportement moteur : pays cochés → marques hors sélection EXCLUES du pool
 * (repli global anti-écran-vide si zéro match).
 */
import { ref, computed } from 'vue';
import { useStore } from '@nanostores/vue';
import { $answers, toggleOriginPref } from '@/stores/parcours';
import { ORIGIN_CHOICES } from '@/stores/choice-defs';
import type { OriginCountry } from '@/lib/origin';

defineProps<{
  heading: string;
  hint: string;
  titles?: Record<OriginCountry, string>;
}>();

const answers = useStore($answers);
const selected = computed<readonly OriginCountry[]>(() => answers.value.originPrefs ?? []);
const open = ref(false);

function isSel(v: OriginCountry): boolean {
  return selected.value.includes(v);
}
function onToggle(v: OriginCountry): void {
  toggleOriginPref(v);
}
function code(v: OriginCountry): string {
  return v.toUpperCase();
}
function flagUrl(v: OriginCountry): string {
  return `https://flagcdn.com/${v}.svg`;
}
</script>

<template>
  <div class="oc">
    <button
      type="button"
      class="oc__summary"
      :aria-expanded="open"
      @click="open = !open"
    >
      <span class="oc__text">
        <span class="oc__heading">{{ heading }}</span>
        <span class="oc__hint">{{ hint }}</span>
      </span>
      <span v-if="selected.length && !open" class="oc__selflags" aria-hidden="true">
        <img
          v-for="v in selected"
          :key="v"
          :src="flagUrl(v)"
          class="oc__selflag"
          width="22" height="16" loading="lazy" decoding="async" alt=""
        />
      </span>
      <svg
        class="oc__chev"
        :class="{ 'oc__chev--open': open }"
        width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"
      >
        <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </button>

    <div v-if="open" class="oc__grid">
      <button
        v-for="c in ORIGIN_CHOICES"
        :key="c.value"
        type="button"
        class="oc__chip"
        :class="{ 'oc__chip--sel': isSel(c.value) }"
        :aria-pressed="isSel(c.value)"
        @click="onToggle(c.value)"
      >
        <img :src="flagUrl(c.value)" class="oc__flag" width="34" height="24" loading="lazy" decoding="async" alt="" />
        <span class="oc__code">{{ code(c.value) }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.oc { width: 100%; }

/* En-tête repliable, SANS contour (intégré comme les autres questions) */
.oc__summary {
  width: 100%;
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  background: transparent;
  border: 0;
  padding: 0;
  cursor: pointer;
  text-align: left;
}
.oc__summary:focus-visible {
  outline: 2px solid var(--color-teal-500, #0f6e56);
  outline-offset: 4px;
  border-radius: 0.5rem;
}
.oc__text { display: flex; flex-direction: column; gap: 0.35rem; flex: 1 1 auto; min-width: 0; }
.oc__heading {
  font-family: var(--font-display, serif);
  font-size: var(--text-2xl, 1.5rem);
  font-weight: 600;
  color: var(--color-ink, #1a1a1a);
  line-height: 1.2;
}
.oc__hint { font-size: var(--text-sm, 0.875rem); color: var(--color-muted, #6b7280); }

.oc__selflags { display: flex; gap: 0.2rem; flex: 0 0 auto; align-self: center; }
.oc__selflag { border-radius: 2px; box-shadow: 0 0 0 1px rgba(0,0,0,.08); object-fit: cover; }
.oc__chev { color: var(--color-muted, #6b7280); flex: 0 0 auto; margin-top: 0.25rem; transition: transform 200ms ease; }
.oc__chev--open { transform: rotate(180deg); }

/* Grille pleine largeur après dépliage */
.oc__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(76px, 1fr));
  gap: 0.6rem;
  width: 100%;
  margin-top: 1rem;
}
.oc__chip {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
  padding: 0.7rem 0.4rem;
  background: var(--color-card, #fff);
  border: 1.5px solid var(--color-border, #e5e7eb);
  border-radius: var(--radius-lg, 0.75rem);
  cursor: pointer;
  transition: border-color 150ms ease, background-color 150ms ease;
  min-height: 44px;
}
.oc__chip:hover { border-color: var(--color-teal-300, #5fb098); }
.oc__chip:focus-visible {
  outline: 2px solid var(--color-teal-500, #0f6e56);
  outline-offset: 2px;
}
.oc__chip--sel {
  border-color: var(--color-teal-500, #0f6e56);
  background: var(--color-teal-50, #e6f2ee);
}
.oc__flag {
  border-radius: 3px;
  box-shadow: 0 0 0 1px rgba(0,0,0,.08);
  object-fit: cover;
}
.oc__code {
  font-size: var(--text-sm, 0.8rem);
  font-weight: 700;
  letter-spacing: 0.03em;
  color: var(--color-ink, #1a1a1a);
}
</style>
