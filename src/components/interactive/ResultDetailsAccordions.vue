<script setup lang="ts">
/**
 * ResultDetailsAccordions — Sections déroulables de la page de résultats
 * (spec annexe A §11.5 / §11.7).
 *
 * Ce qui RESTE en accordion (sections "Analyse détaillée") :
 *   - Détail du coût mensuel (breakdown TCO : dépréciation, énergie, entretien…)
 *   - Comparaison par motorisation (la grille ptComp détaillée)
 *   - Méthodologie appliquée (texte explicatif)
 *   - Sources des données (texte avec liens)
 *
 * Ce qui n'est PLUS en accordion (déplacé en sections visibles) :
 *   - "Pourquoi cette recommandation" → WhyThisChoice.vue (visible par défaut)
 *   - Comparateur par âge → AgeComparator.vue (visible immédiatement)
 *   - Alternatives → Alternatives.vue (visible immédiatement)
 *
 * Phase 3 itérative : pour l'instant on wrap ResultCard existant (qui contient
 * le breakdown + ptComp). Méthodologie + Sources sont des placeholders à
 * remplir Phase 4 (le texte précis sera fourni par Jérémie). On affiche
 * "Bientôt disponible" plutôt qu'un texte inventé.
 */
import { ref } from 'vue';
import type { RecResult } from '@/lib/recommendation';
import type { Powertrain } from '@/lib/types';
import ResultCard from './ResultCard.vue';

const props = defineProps<{
  result: RecResult;
  labels: {
    // Titres des accordions
    monthlyDetailTitle: string;     // « Détail du coût mensuel »
    powertrainCompareTitle: string; // « Comparaison par motorisation »
    methodologyTitle: string;       // « Méthodologie appliquée »
    sourcesTitle: string;           // « Sources des données »
    // Placeholders Phase 4
    methodologyPlaceholder: string; // « Méthodologie détaillée à venir »
    sourcesPlaceholder: string;     // « Sources détaillées à venir »
    // Pour ResultCard
    powertrains: Record<Powertrain, string>;
    monthlyBreakdown: {
      title: string;
      depreciation: string;
      energy: string;
      maintenance: string;
      insurance: string;
      total: string;
    };
  };
  formatCurrency?: (v: number) => string;
}>();

/** État ouvert/fermé de chaque accordion (indépendants). */
const openMonthly = ref(false);
const openPtComp = ref(false);
const openMethodology = ref(false);
const openSources = ref(false);
</script>

<template>
  <section class="rda">
    <!-- Accordion 1 : Détail du coût mensuel (+ comparaison motorisations dans ResultCard) -->
    <details class="rda__item" :open="openMonthly" @toggle="openMonthly = ($event.target as HTMLDetailsElement).open">
      <summary class="rda__summary">
        <span>{{ labels.monthlyDetailTitle }}</span>
        <span class="rda__chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="rda__body">
        <ResultCard
          :result="result"
          :labels="{
            powertrains: labels.powertrains,
            monthlyBreakdown: labels.monthlyBreakdown,
          }"
          :format-currency="formatCurrency"
        />
      </div>
    </details>

    <!-- Accordion 2 : Méthodologie (placeholder Phase 4) -->
    <details class="rda__item" :open="openMethodology" @toggle="openMethodology = ($event.target as HTMLDetailsElement).open">
      <summary class="rda__summary">
        <span>{{ labels.methodologyTitle }}</span>
        <span class="rda__chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="rda__body">
        <p class="rda__placeholder">{{ labels.methodologyPlaceholder }}</p>
      </div>
    </details>

    <!-- Accordion 3 : Sources (placeholder Phase 4) -->
    <details class="rda__item" :open="openSources" @toggle="openSources = ($event.target as HTMLDetailsElement).open">
      <summary class="rda__summary">
        <span>{{ labels.sourcesTitle }}</span>
        <span class="rda__chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="rda__body">
        <p class="rda__placeholder">{{ labels.sourcesPlaceholder }}</p>
      </div>
    </details>
  </section>
</template>

<style scoped>
.rda {
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
}

.rda__item {
  border: 1px solid var(--color-border, #e5e7eb);
  border-radius: var(--radius-lg, 0.75rem);
  background: var(--color-card, #fff);
  overflow: hidden;
}

.rda__summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 1rem 1.25rem;
  cursor: pointer;
  list-style: none;
  font-family: var(--font-display, serif);
  font-size: var(--text-base, 1rem);
  font-weight: 600;
  color: var(--color-ink, #1a1a1a);
  min-height: 48px;
  user-select: none;
}
.rda__summary::-webkit-details-marker { display: none; }
.rda__summary:focus-visible {
  outline: 2px solid var(--color-teal-500, #0f6e56);
  outline-offset: -2px;
}
.rda__summary:hover { background: var(--color-bg-subtle, #fafafa); }

.rda__chevron {
  transition: transform 220ms ease;
  font-size: 1.1rem;
  color: var(--color-teal-600, #0d6650);
}
.rda__item[open] .rda__chevron { transform: rotate(180deg); }

.rda__body {
  padding: 0 1.25rem 1.25rem;
  font-size: var(--text-base, 1rem);
  line-height: var(--leading-relaxed, 1.65);
  color: var(--color-ink, #1a1a1a);
  animation: rdafade 220ms ease-out;
}

.rda__placeholder {
  margin: 0;
  font-size: var(--text-sm, 0.9rem);
  color: var(--color-muted, #6b7280);
  font-style: italic;
  padding: 0.5rem 0;
}

@keyframes rdafade {
  from { opacity: 0; transform: translateY(-4px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
