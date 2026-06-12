<script setup lang="ts">
/**
 * ResultCostPanel — panneau « Comprendre votre coût » PARTAGÉ par les pages
 * résultats novice ET standard. Contient : le camembert (CostDonut) et les
 * 3 actions ALIGNÉES (Ajouter au garage · AutoScout · Voir l'analyse complète).
 *
 * Purement présentationnel : reçoit ses données en props, émet `add-to-garage`
 * et `view-detailed` ; chaque page décide quoi en faire.
 */
import CostDonut from './CostDonut.vue';
import type { DonutSegment } from '@/lib/tco-breakdown-ui';

const props = defineProps<{
  segments: DonutSegment[];
  currency: string;
  costTitle: string;
  /** suffixe optionnel « — {label} » (ex. l'axe novice). */
  costFor?: string;
  /** id moteur du véhicule (cible « Ajouter au garage »). */
  vehicleId?: string;
  /** URL annonces marché (AutoScout…) ou null si pays non couvert. */
  marketUrl?: string | null;
  /** libellé du marché (ex. « Voir sur AutoScout24 »). */
  marketLabel?: string;
  labels: {
    addToGarage: string;
    viewListings: string;
    viewDetailed: string;
    viewDetailedSub?: string;
  };
}>();

const emit = defineEmits<{
  (e: 'add-to-garage', vehicleId: string): void;
  (e: 'view-detailed'): void;
}>();
</script>

<template>
  <section v-if="segments.length" class="rcp">
    <h2 class="rcp__title">
      {{ costTitle }}<span v-if="costFor" class="rcp__for"> — {{ costFor }}</span>
    </h2>

    <CostDonut :segments="segments" :currency="currency" />

    <!-- 3 actions alignées, même gabarit -->
    <div class="rcp__actions">
      <button
        v-if="labels.addToGarage && vehicleId"
        type="button"
        class="rcp__btn rcp__btn--primary"
        @click="emit('add-to-garage', vehicleId)"
      >{{ labels.addToGarage }}</button>

      <a
        v-if="marketUrl && labels.viewListings"
        class="rcp__btn rcp__btn--ghost"
        :href="marketUrl"
        target="_blank"
        rel="noopener noreferrer"
      >🔍 {{ marketLabel || labels.viewListings }}</a>

      <button
        v-if="labels.viewDetailed"
        type="button"
        class="rcp__btn rcp__btn--ghost"
        @click="emit('view-detailed')"
      >{{ labels.viewDetailed }}</button>
    </div>
    <p v-if="labels.viewDetailedSub" class="rcp__sub">{{ labels.viewDetailedSub }}</p>
  </section>
</template>

<style scoped>
.rcp {
  margin: 1.5rem auto;
  max-width: 640px;
  text-align: center;
}
.rcp__title {
  font-family: var(--font-display, serif);
  font-size: 1.25rem;
  font-weight: 700;
  margin: 0 0 1rem;
  color: var(--color-ink, #1c1917);
}
.rcp__for {
  font-weight: 400;
  color: var(--color-muted, #78716c);
}

/* Rangée des 3 actions — alignées, même hauteur, wrap propre en mobile */
.rcp__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  justify-content: center;
  align-items: stretch;
  margin-top: 1.25rem;
}
/* Gabarit commun aux 3 boutons */
.rcp__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  min-height: 2.75rem;
  padding: 0 1.15rem;
  border-radius: 0.6rem;
  font: inherit;
  font-weight: 600;
  font-size: 0.95rem;
  line-height: 1;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 150ms ease, border-color 150ms ease, color 150ms ease;
}
/* Action principale = pleine (garage) */
.rcp__btn--primary {
  background: var(--color-teal-700, #0f766e);
  color: #fff;
  border: 1.5px solid var(--color-teal-700, #0f766e);
}
.rcp__btn--primary:hover {
  background: var(--color-teal-800, #115e59);
  border-color: var(--color-teal-800, #115e59);
}
/* Actions secondaires = contour (AutoScout + analyse) */
.rcp__btn--ghost {
  background: #fff;
  color: var(--color-teal-700, #0f766e);
  border: 1.5px solid var(--color-teal-200, #99f6e4);
}
.rcp__btn--ghost:hover {
  border-color: var(--color-teal-700, #0f766e);
  background: var(--color-teal-50, #f0fdfa);
}
.rcp__sub {
  color: var(--color-muted, #78716c);
  font-size: 0.85rem;
  margin: 0.6rem 0 0;
}
</style>
