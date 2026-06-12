<script setup lang="ts">
/**
 * CardChoiceTransportPlaisir — Classe 3 : question binaire « rapport au véhicule »
 * (lot refonte parcours subjectif §2.4). Posée à TOUS (technique + novice), sous
 * la question véhicule.
 *
 * Choix binaire FORCÉ : exactement une option (transport | plaisir), pas de neutre,
 * pas de « les deux ». Re-cliquer l'option sélectionnée ne la désélectionne pas
 * (on ne peut que basculer). La complétude de la classe l'exige (cf. parcours.ts).
 *
 * Calqué visuellement sur CardChoiceArchetype : cards à illustration, bordure teal
 * + fond teinté à la sélection. Illustrations (URLs résolues astro:assets) en prop.
 */
import { computed } from 'vue';
import { useStore } from '@nanostores/vue';
import { $answers, setAnswer } from '@/stores/parcours';
import type { VehicleRelationship } from '@/lib/types';

interface RelOption {
  value: VehicleRelationship;
  label: string;
  illustration: string;
}

const props = defineProps<{
  heading: string;
  options: RelOption[];
}>();

const answers = useStore($answers);
const selected = computed<VehicleRelationship | undefined>(
  () => answers.value.vehicle_relationship,
);

function select(v: VehicleRelationship): void {
  // Binaire forcé : on SET (jamais de toggle-off). Re-cliquer la même = no-op.
  if (selected.value !== v) setAnswer('vehicle_relationship', v);
}
</script>

<template>
  <fieldset class="tp">
    <legend class="tp__heading">{{ props.heading }}</legend>
    <div class="tp__grid" role="radiogroup" :aria-label="props.heading">
      <button
        v-for="o in props.options"
        :key="o.value"
        type="button"
        role="radio"
        :aria-checked="selected === o.value"
        class="tp__card"
        :class="{ 'tp__card--sel': selected === o.value }"
        @click="select(o.value)"
      >
        <span class="tp__imgwrap">
          <img :src="o.illustration" :alt="''" class="tp__img" loading="lazy" decoding="async" />
        </span>
        <span class="tp__label">{{ o.label }}</span>
        <span v-if="selected === o.value" class="tp__check" aria-hidden="true">✓</span>
      </button>
    </div>
  </fieldset>
</template>

<style scoped>
.tp {
  border: none;
  padding: 0;
  margin: 0;
}
.tp__heading {
  font-family: var(--font-display, serif);
  font-size: var(--text-xl, 1.25rem);
  color: var(--color-ink, #1a1a1a);
  margin-bottom: 0.75rem;
}
.tp__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.75rem;
}
@media (min-width: 640px) {
  .tp__grid { grid-template-columns: repeat(2, 1fr); }
}
.tp__card {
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
.tp__card:hover {
  border-color: var(--color-teal-300, #5fb098);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}
.tp__card--sel {
  border-color: var(--color-teal-500, #0f6e56);
  background: var(--color-teal-50, #e6f2ee);
}
.tp__imgwrap {
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: var(--radius-md, 0.5rem);
  background: var(--color-cream, #faf7f2);
}
.tp__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 200ms ease;
}
.tp__card:hover .tp__img {
  transform: scale(1.04);
}
.tp__label {
  font-family: var(--font-display, serif);
  font-size: var(--text-base, 1rem);
  color: var(--color-ink, #1a1a1a);
  margin-top: 0.375rem;
}
.tp__check {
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
