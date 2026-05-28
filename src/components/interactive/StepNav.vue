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
  CLASS_ORDER,
  nextClass,
  prevClass,
} from '@/stores/parcours';
import { fetchRecommendation, $recStatus } from '@/stores/recommend';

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
const stRef = useStore($scoringStateRef);
const country = useStore($country);

const isFirst = computed(() => current.value === CLASS_ORDER[0]);
const isLast = computed(() => current.value === CLASS_ORDER[CLASS_ORDER.length - 1]);
const isSubmitting = computed(() => recStatus.value === 'loading');

const nextDisabled = computed(() =>
  isLast.value ? !canSubmit.value || isSubmitting.value : !canAdvance.value,
);

async function onNext(): Promise<void> {
  if (isLast.value) {
    if (!canSubmit.value || isSubmitting.value) return;
    await fetchRecommendation({ stRef: stRef.value, country: country.value });
    if ($recStatus.get() === 'success') props.onSubmitted?.();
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
  padding: 0.75rem 1.5rem;
  border-radius: 0.625rem;
  font-weight: 600;
  font-size: 0.95rem;
  cursor: pointer;
  border: 1.5px solid transparent;
  transition: background 0.15s ease, border-color 0.15s ease, opacity 0.15s ease;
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
.sn__btn--primary {
  background: var(--sn-accent, #1f6feb);
  color: #fff;
  margin-left: auto;
}
.sn__btn--primary:not(:disabled):hover {
  background: var(--sn-accent-hover, #1a5fd0);
}
</style>
