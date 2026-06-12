<script setup lang="ts">
/**
 * CardChoiceBodyType — Classe 3, sélection de carrosserie (spec annexe A §9).
 *
 * 8 cards avec silhouettes (bibliothèque archétypes), multi-sélection max 3.
 * 'tous' est exclusif. Style premium aligné sur CTABlock (rounded, ombre, hover,
 * group-hover scale sur la silhouette, bordure teal + fond teinté à la sélection).
 *
 * Les silhouettes (URLs résolues astro:assets) arrivent en prop `silhouettes`
 * (clé = value du type, valeur = .src). Les libellés via `labels`.
 */
import { computed } from 'vue';
import { useStore } from '@nanostores/vue';
import { $answers, toggleBodyType, MAX_BODY_TYPES } from '@/stores/parcours';
import { BODY_TYPE_CHOICES, type BodyTypeUX } from '@/stores/choice-defs';

const props = defineProps<{
  heading: string;
  hint: string;
  /** value → libellé traduit */
  titles: Record<BodyTypeUX, string>;
  /** value → sous-libellé traduit */
  hints: Record<BodyTypeUX, string>;
  /** value → URL silhouette résolue */
  silhouettes: Record<BodyTypeUX, string>;
  limitReachedLabel: string;
}>();

const answers = useStore($answers);
const selected = computed<BodyTypeUX[]>(() => answers.value.bodyTypes ?? []);
const count = computed(() => selected.value.filter((t) => t !== 'tous').length);
const limitReached = computed(() => count.value >= MAX_BODY_TYPES);

function isSel(t: BodyTypeUX): boolean {
  return selected.value.includes(t);
}
function onToggle(t: BodyTypeUX): void {
  toggleBodyType(t);
}
</script>

<template>
  <fieldset class="bt">
    <legend class="bt__heading">{{ heading }}</legend>
    <p class="bt__hint">{{ hint }}</p>
    <p v-if="limitReached" class="bt__limit" role="status">{{ limitReachedLabel }}</p>

    <div class="bt__grid">
      <button
        v-for="c in BODY_TYPE_CHOICES"
        :key="c.value"
        type="button"
        class="bt__card"
        :class="{ 'bt__card--sel': isSel(c.value), 'bt__card--dim': limitReached && !isSel(c.value) && c.value !== 'tous' }"
        :aria-pressed="isSel(c.value)"
        @click="onToggle(c.value)"
      >
        <span class="bt__imgwrap">
          <img :src="silhouettes[c.value]" :alt="''" class="bt__img" loading="lazy" decoding="async" />
        </span>
        <span class="bt__label">{{ titles[c.value] }}</span>
        <span class="bt__sub">{{ hints[c.value] }}</span>
        <span v-if="isSel(c.value)" class="bt__check" aria-hidden="true">✓</span>
      </button>
    </div>
  </fieldset>
</template>

<style scoped>
.bt { border: 0; padding: 0; margin: 0; }
.bt__heading {
  font-family: var(--font-display, serif);
  font-size: var(--text-2xl, 1.5rem);
  font-weight: 600;
  color: var(--color-ink, #1a1a1a);
  padding: 0;
}
.bt__hint {
  font-size: var(--text-sm, 0.875rem);
  color: var(--color-muted, #6b7280);
  margin: 0.35rem 0 1rem;
}
.bt__limit {
  font-size: var(--text-sm, 0.875rem);
  color: var(--color-amber-700, #8b5510);
  margin: 0 0 0.75rem;
}
.bt__grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.875rem;
  max-width: 960px;
}
@media (min-width: 640px) {
  .bt__grid { grid-template-columns: repeat(4, minmax(0, 220px)); }
}
.bt__card {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.4rem;
  padding: 1rem 0.75rem 1.1rem;
  background: var(--color-card, #fff);
  border: 1.5px solid var(--color-border, #e5e7eb);
  border-radius: var(--radius-2xl, 1.25rem);
  box-shadow: var(--shadow-sm, 0 1px 2px rgba(0,0,0,.04));
  cursor: pointer;
  transition: border-color 200ms ease, box-shadow 200ms ease, background-color 200ms ease, transform 200ms ease;
  min-height: 44px;
}
.bt__card:hover {
  box-shadow: var(--shadow-md, 0 2px 8px rgba(0,0,0,.06));
  border-color: var(--color-teal-300, #5fb098);
}
.bt__card:focus-visible {
  outline: 2px solid var(--color-teal-500, #0f6e56);
  outline-offset: 2px;
}
.bt__card--sel {
  border-color: var(--color-teal-500, #0f6e56);
  background: var(--color-teal-50, #e6f2ee);
  box-shadow: var(--shadow-md, 0 2px 8px rgba(0,0,0,.06));
}
.bt__card--dim { opacity: 0.5; }
.bt__imgwrap {
  width: 100%;
  aspect-ratio: 1 / 1;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-radius: var(--radius-lg, 0.75rem);
}
.bt__img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: transform 300ms ease;
}
.bt__card:hover .bt__img { transform: scale(1.05); }
.bt__label {
  font-weight: 600;
  font-size: var(--text-sm, 0.9rem);
  color: var(--color-ink, #1a1a1a);
  line-height: 1.2;
}
.bt__sub {
  font-size: var(--text-xs, 0.75rem);
  color: var(--color-muted, #6b7280);
  line-height: 1.25;
}
.bt__check {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  width: 1.25rem;
  height: 1.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-teal-500, #0f6e56);
  color: #fff;
  border-radius: 9999px;
  font-size: 0.7rem;
  font-weight: 700;
}
</style>
