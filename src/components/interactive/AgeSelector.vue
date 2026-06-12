<script setup lang="ts">
/**
 * AgeSelector — 5 pills d'âge avec 3 états distincts (V1 spec §11.7 +
 * confirmation user 2026-05-29).
 *
 * États :
 *   - **Recommandée** (= topColumn, mo le plus bas) : fond teal plein + ✓
 *   - **Visible dans la fenêtre courante** : outline teal
 *   - **Hors fenêtre** : outline gris neutre
 *
 * Clic sur une pill → emit('select-age', age) → le parent recentre la fenêtre.
 */
import { computed } from 'vue';

const props = defineProps<{
  ages: readonly number[];
  /** Âge de la pill recommandée par le moteur. */
  recommendedAge: number;
  /** Âges actuellement dans la fenêtre 3-sur-5 visible. */
  visibleAges: readonly number[];
  labels: {
    ageLabels: Record<number, string>;
  };
}>();

const emit = defineEmits<{
  (e: 'select-age', age: number): void;
}>();

const visibleSet = computed(() => new Set(props.visibleAges));

function isRecommended(age: number): boolean {
  return age === props.recommendedAge;
}
function isVisible(age: number): boolean {
  return visibleSet.value.has(age);
}

function onClick(age: number): void {
  emit('select-age', age);
}
</script>

<template>
  <div class="as">
    <ul class="as__list" role="tablist">
      <li v-for="age in ages" :key="age" class="as__item">
        <button
          type="button"
          class="as__pill"
          :class="{
            'as__pill--recommended': isRecommended(age),
            'as__pill--visible': isVisible(age) && !isRecommended(age),
          }"
          role="tab"
          :aria-selected="isVisible(age)"
          @click="onClick(age)"
        >
          <span>{{ labels.ageLabels[age] ?? `${age} ans` }}</span>
          <span v-if="isRecommended(age)" class="as__check" aria-hidden="true">✓</span>
        </button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.as {
  display: flex;
  justify-content: center;
}

.as__list {
  list-style: none;
  padding: 0.25rem 1rem;
  margin: 0;
  display: flex;
  gap: 0.5rem;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
}
@media (min-width: 768px) {
  .as__list {
    gap: 0.5rem;
    overflow-x: visible;
    padding: 0.25rem 0;
  }
}

.as__item {
  flex: 0 0 auto;
  scroll-snap-align: start;
}

/* État par défaut : hors fenêtre — outline gris neutre, opacité légère */
.as__pill {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 40px;
  padding: 0.5rem 0.95rem;
  font-family: inherit;
  font-size: 0.92rem;
  font-weight: 500;
  background: #fff;
  color: var(--color-muted, #6b7280);
  border: 1.5px solid var(--color-border, #e5e7eb);
  border-radius: 999px;
  cursor: pointer;
  transition: all 0.18s ease;
  white-space: nowrap;
  opacity: 0.75;
}
.as__pill:hover {
  border-color: var(--color-teal-300, #5fb098);
  color: var(--color-teal-700, #0a5040);
  opacity: 1;
}
.as__pill:focus-visible {
  outline: 2px solid var(--color-teal-500, #0f6e56);
  outline-offset: 2px;
}

/* État visible : pill dans la fenêtre courante mais pas recommandée */
.as__pill--visible {
  border-color: var(--color-teal-500, #0f6e56);
  color: var(--color-teal-700, #0a5040);
  font-weight: 600;
  opacity: 1;
}

/* État recommandée : fond plein teal + ✓ — prime sur visible */
.as__pill--recommended {
  background: var(--color-teal-600, #0d6650);
  color: #faf6f0;
  border-color: var(--color-teal-600, #0d6650);
  font-weight: 600;
  opacity: 1;
  box-shadow: 0 2px 8px rgba(15, 76, 74, 0.20);
}
.as__pill--recommended:hover {
  background: var(--color-teal-700, #0a5040);
  border-color: var(--color-teal-700, #0a5040);
  color: #fff;
}

.as__check {
  font-size: 0.9em;
  font-weight: 700;
}
</style>
