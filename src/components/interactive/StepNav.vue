<script setup lang="ts">
/**
 * StepNav — îlot Vue (parcours). Boutons Précédent / Suivant.
 *
 * Navigation LINÉAIRE STRICTE : « Suivant » est désactivé tant que la classe
 * courante n'est pas complète ($canAdvance). « Précédent » est toujours actif
 * (sauf sur la 1re classe). Sur la DERNIÈRE classe, « Suivant » devient l'action
 * de soumission (« Voir mes résultats ») et déclenche fetchRecommendation.
 *
 * La soumission requiert au minimum un budget ($canSubmit) — garde-fou en plus
 * de la complétude de classe.
 */
import { computed } from 'vue';
import { useStore } from '@nanostores/vue';
import {
  $currentClass,
  $canAdvance,
  $canSubmit,
  $scoringStateRef,
  $country,
  $entryMode,
  $answers,
  CLASS_ORDER,
  nextClass,
  prevClass,
} from '@/stores/parcours';
import { fetchRecommendation, $recStatus, fetchNoviceResults, $noviceAxisStatus } from '@/stores/recommend';
import { determineNoviceAxis } from '@/lib/novice-axis';

const props = defineProps<{
  labels: {
    prev: string;
    next: string;
    submit: string;
    submitting: string;
  };
  /** Callback après soumission réussie (ex: router vers la page résultats). */
  onSubmitted?: () => void;
}>();

const current = useStore($currentClass);
const canAdvance = useStore($canAdvance);
const canSubmit = useStore($canSubmit);
const recStatus = useStore($recStatus);
const noviceAxisStatus = useStore($noviceAxisStatus);
const entryMode = useStore($entryMode);
const answers = useStore($answers);
const stRef = useStore($scoringStateRef);
const country = useStore($country);


const isFirst = computed(() => current.value === CLASS_ORDER[0]);
const isLast = computed(() => current.value === CLASS_ORDER[CLASS_ORDER.length - 1]);
const isSubmitting = computed(
  () => recStatus.value === 'loading' || noviceAxisStatus.value === 'loading',
);

const nextDisabled = computed(() =>
  isLast.value
    ? !canAdvance.value || !canSubmit.value || isSubmitting.value
    : !canAdvance.value,
);

async function onNext(): Promise<void> {
  if (isLast.value) {
    if (!canAdvance.value || !canSubmit.value || isSubmitting.value) return;
    if (entryMode.value === 'novice') {
      // §14.10 — résultats novices : axe d'arbitrage déduit du profil, puis
      // sélection des 3 options (budget renseigné = typeof number).
      const a = answers.value;
      const axis = determineNoviceAxis({
        budgetKnown: typeof a.budget === 'number',
        usage: a.nvUsage,
        archetypes: a.nvArchetypes ?? [],
        family: a.nvFamily,
        constraints: a.nvConstraints ?? [],
      });
      await fetchNoviceResults({ stRef: stRef.value, country: country.value, axis });
      if ($noviceAxisStatus.get() === 'success') props.onSubmitted?.();
    } else {
      await fetchRecommendation({ stRef: stRef.value, country: country.value });
      if ($recStatus.get() === 'success') props.onSubmitted?.();
    }
  } else {
    nextClass();
  }
}
</script>

<template>
  <div class="sn">
    <button
      type="button"
      class="sn__btn sn__btn--ghost"
      :disabled="isFirst"
      @click="prevClass"
    >
      {{ props.labels.prev }}
    </button>

    <button
      type="button"
      class="sn__btn sn__btn--primary"
      :disabled="nextDisabled"
      @click="onNext"
    >
      <template v-if="isLast">
        {{ isSubmitting ? props.labels.submitting : props.labels.submit }}
      </template>
      <template v-else>{{ props.labels.next }}</template>
    </button>
  </div>
</template>

<style scoped>
.sn {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 2rem;
}
.sn__btn {
  padding: 0.8rem 1.6rem;
  border-radius: var(--radius-lg, 0.75rem);
  font-weight: 600;
  font-size: var(--text-base, 0.95rem);
  min-height: 48px;
  cursor: pointer;
  border: 1.5px solid transparent;
  transition: background 0.15s ease, border-color 0.15s ease, opacity 0.15s ease, box-shadow 0.15s ease;
}
.sn__btn--primary {
  background: var(--sn-accent, #0f6e56);
  color: #fff;
  margin-left: auto;
  box-shadow: var(--shadow-sm, 0 1px 2px rgba(0,0,0,.04));
}
.sn__btn--primary:not(:disabled):hover {
  background: var(--sn-accent-hover, #0a5040);
  box-shadow: var(--shadow-md, 0 2px 8px rgba(0,0,0,.06));
}
.sn__btn:disabled {
  cursor: not-allowed;
  opacity: 0.45;
}
.sn__btn:focus-visible {
  outline: 2px solid var(--sn-accent, #1f6feb);
  outline-offset: 2px;
}
.sn__btn--ghost {
  background: transparent;
  border-color: var(--sn-border, #d9d9e0);
  color: var(--sn-fg, #1a1a24);
}
.sn__btn--ghost:not(:disabled):hover {
  border-color: var(--sn-border-hover, #a6a6b8);
}
</style>
