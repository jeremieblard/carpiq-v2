<script setup lang="ts">
/**
 * WhyThisChoice — section « Pourquoi cette recommandation » (spec §11.7 RÉÉCRITE).
 *
 * VISIBLE PAR DÉFAUT, plus en accordion. Sur cette page la transparence
 * méthodologique prime sur la divulgation progressive : cacher l'information
 * qui justifie la recommandation derrière un accordion serait contre-productif
 * (spec §11.2 — arbitrage clé).
 *
 * Desktop : layout 2 colonnes (40% titre+synthèse / 60% paragraphe factuel).
 * Mobile : empilé.
 *
 * Génère un paragraphe factuel de 3-4 phrases citant les critères utilisateur
 * (budget, priorité, usage) et le résultat moteur (économie vs alternatives,
 * motorisation optimale, alignement avec priorité).
 */
import { computed } from 'vue';
import type { RecResult } from '@/lib/recommendation';
import type { Powertrain, Pref } from '@/lib/types';

const props = defineProps<{
  result: RecResult;
  /** Priorité utilisateur (cost/ratio/premium/sport/eco/family), si dispo. */
  pref: Pref | null;
  labels: {
    /** Titre de section (ex "Pourquoi cette recommandation"). */
    title: string;
    /** Phrase de synthèse courte affichée à gauche en desktop (ex "Le choix optimal pour votre profil"). */
    synthesis: string;
    powertrains: Record<Powertrain, string>;
    /** Template avec {pt} {savings} {pref}, ex: « Avec votre profil, {pt} économise {savings}/mois… ». */
    savingsTpl: string;
    overpayTpl: string;
    prefLabels: Record<Pref, string>;
    /** Phrase de clôture (ex "Vous pouvez explorer d'autres âges ci-dessus ou voir le détail des coûts."). */
    closing: string;
  };
  formatCurrency?: (v: number) => string;
}>();

const fmt = (v: number): string =>
  props.formatCurrency ? props.formatCurrency(v) : `${Math.round(v).toLocaleString()} €`;

// `result` est un RecResultFull : les champs plats (best/iceTco/bTco) sont au
// premier niveau (la trichotomie `byAge` cohabite mais n'est pas lue ici).
// Gardes : si un TCO manque, on dégrade (économie 0) plutôt que de planter.
const best = computed<Powertrain | undefined>(() => props.result?.best);
const delta = computed(() => {
  const ice = props.result?.iceTco?.mo;
  const b = props.result?.bTco?.mo;
  return typeof ice === 'number' && typeof b === 'number' ? Math.round(ice - b) : 0;
});
const saves = computed(() => delta.value > 0);

/** Texte généré factuellement à partir des données. */
const explanation = computed(() => {
  const ptName = best.value ? props.labels.powertrains[best.value] : '';
  const prefName = props.pref ? props.labels.prefLabels[props.pref] : '';
  const tpl = saves.value ? props.labels.savingsTpl : props.labels.overpayTpl;
  return tpl
    .replace('{pt}', ptName)
    .replace('{savings}', fmt(Math.abs(delta.value)))
    .replace('{pref}', prefName);
});
</script>

<template>
  <section class="wtc">
    <div class="wtc__cols">
      <div class="wtc__left">
        <h2 class="wtc__title">{{ labels.title }}</h2>
        <p class="wtc__synthesis">{{ labels.synthesis }}</p>
      </div>
      <div class="wtc__right">
        <p class="wtc__explanation">{{ explanation }}</p>
        <p class="wtc__closing">{{ labels.closing }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.wtc {
  background: var(--color-card, #fff);
  border: 1px solid var(--color-border, #e5e7eb);
  border-radius: var(--radius-lg, 0.75rem);
  padding: 1.75rem 1.5rem;
}
@media (min-width: 1024px) {
  .wtc { padding: 2.25rem 2.5rem; }
}

.wtc__cols {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}
@media (min-width: 1024px) {
  .wtc__cols {
    flex-direction: row;
    gap: 3rem;
    align-items: flex-start;
  }
  .wtc__left { flex: 0 0 36%; }
  .wtc__right { flex: 1; }
}

.wtc__title {
  margin: 0 0 0.5rem;
  font-family: var(--font-display, serif);
  font-size: clamp(1.35rem, 2.5vw, 1.75rem);
  font-weight: 600;
  color: var(--color-ink, #1a1a1a);
  letter-spacing: -0.01em;
}

.wtc__synthesis {
  margin: 0;
  font-size: var(--text-base, 1rem);
  color: var(--color-teal-600, #0d6650);
  font-weight: 500;
  line-height: 1.5;
}

.wtc__explanation {
  margin: 0 0 0.85rem;
  font-size: var(--text-base, 1rem);
  line-height: var(--leading-relaxed, 1.65);
  color: var(--color-ink, #1a1a1a);
}

.wtc__closing {
  margin: 0;
  font-size: var(--text-sm, 0.9rem);
  color: var(--color-muted, #6b7280);
  font-style: italic;
  line-height: 1.5;
}
</style>
