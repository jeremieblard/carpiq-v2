<script setup lang="ts">
/**
 * ProgressBar — îlot Vue (parcours).
 *
 * Range : components/interactive/ (et non molecules/ comme l'annexe B le
 * suggère pour un ProgressBar.astro statique) car il est RÉACTIF au store :
 * il reflète en continu $progress, $currentClass et la complétude par classe.
 *
 * Navigation LINÉAIRE STRICTE (décision 2026-05-28) : une étape n'est cliquable
 * que si elle est atteignable (toutes les précédentes complètes). goToClass
 * applique déjà ce garde côté store ; ici on reflète l'état visuellement.
 */
import { computed } from 'vue';
import { useStore } from '@nanostores/vue';
import {
  $answers,
  $currentClass,
  $progress,
  CLASS_ORDER,
  isClassComplete,
  isClassReachable,
  goToClass,
  type ClassId,
} from '@/stores/parcours';

const props = defineProps<{
  /** Libellés des 4 classes (i18n), indexés par ClassId. */
  labels: Record<ClassId, string>;
}>();

const answers = useStore($answers);
const current = useStore($currentClass);
const progress = useStore($progress);

interface StepView {
  id: ClassId;
  index: number;
  label: string;
  complete: boolean;
  reachable: boolean;
  isCurrent: boolean;
}

const steps = computed<StepView[]>(() =>
  CLASS_ORDER.map((id, index) => ({
    id,
    index,
    label: props.labels[id],
    complete: isClassComplete(answers.value, id),
    reachable: isClassReachable(answers.value, id),
    isCurrent: current.value === id,
  })),
);

function onStepClick(s: StepView): void {
  if (s.reachable) goToClass(s.id);
}
</script>

<template>
  <nav class="pb" :aria-label="`Étape ${progress.done} sur ${progress.total}`">
    <ol class="pb__steps">
      <li
        v-for="s in steps"
        :key="s.id"
        class="pb__step"
        :class="{
          'pb__step--current': s.isCurrent,
          'pb__step--complete': s.complete,
          'pb__step--locked': !s.reachable,
        }"
      >
        <button
          type="button"
          class="pb__dot"
          :disabled="!s.reachable"
          :aria-current="s.isCurrent ? 'step' : undefined"
          @click="onStepClick(s)"
        >
          <span v-if="s.complete && !s.isCurrent" class="pb__check" aria-hidden="true">✓</span>
          <span v-else>{{ s.index + 1 }}</span>
        </button>
        <span class="pb__label">{{ s.label }}</span>
      </li>
    </ol>
    <div class="pb__track" aria-hidden="true">
      <div class="pb__fill" :style="{ width: `${progress.ratio * 100}%` }" />
    </div>
  </nav>
</template>

<style scoped>
.pb {
  width: 100%;
}
.pb__steps {
  display: flex;
  justify-content: space-between;
  list-style: none;
  margin: 0 0 0.75rem;
  padding: 0;
}
.pb__step {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
  flex: 1;
  min-width: 0;
}
.pb__dot {
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  border: 2px solid var(--pb-border, #d9d9e0);
  background: var(--pb-bg, #fff);
  color: var(--pb-muted, #6b6b7b);
  font-weight: 600;
  font-size: 0.85rem;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: border-color 0.15s ease, background 0.15s ease, color 0.15s ease;
}
.pb__dot:disabled {
  cursor: not-allowed;
  opacity: 0.55;
}
.pb__dot:focus-visible {
  outline: 2px solid var(--pb-accent, #1f6feb);
  outline-offset: 2px;
}
.pb__step--complete .pb__dot {
  border-color: var(--pb-accent, #1f6feb);
  background: var(--pb-accent, #1f6feb);
  color: #fff;
}
.pb__step--current .pb__dot {
  border-color: var(--pb-accent, #1f6feb);
  color: var(--pb-accent, #1f6feb);
  box-shadow: 0 0 0 4px var(--pb-accent-soft, #eef4ff);
}
.pb__label {
  font-size: 0.78rem;
  color: var(--pb-muted, #6b6b7b);
  text-align: center;
  line-height: 1.2;
}
.pb__step--current .pb__label {
  color: var(--pb-fg, #1a1a24);
  font-weight: 600;
}
.pb__track {
  height: 4px;
  border-radius: 999px;
  background: var(--pb-track, #e3e3ea);
  overflow: hidden;
}
.pb__fill {
  height: 100%;
  background: var(--pb-accent, #1f6feb);
  border-radius: 999px;
  transition: width 0.3s ease;
}
@media (max-width: 520px) {
  .pb__label {
    font-size: 0.68rem;
  }
}
</style>
