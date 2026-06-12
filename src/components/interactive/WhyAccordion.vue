<script setup lang="ts">
/**
 * WhyAccordion — « Pourquoi ces questions ? » (spec annexe A §7-10).
 *
 * Bouton accordion collapsed par défaut qui révèle une explication. Mécanisme 1
 * de divulgation progressive (annexe B §3) : ligne cliquable, déploiement doux,
 * transition 200-300ms.
 */
import { ref } from 'vue';

defineProps<{
  label: string;
  body: string;
}>();

const open = ref(false);
</script>

<template>
  <div class="why">
    <button
      type="button"
      class="why__toggle"
      :aria-expanded="open"
      @click="open = !open"
    >
      <span>{{ label }}</span>
      <span class="why__chevron" :class="{ 'why__chevron--open': open }" aria-hidden="true">⌄</span>
    </button>
    <div v-show="open" class="why__body">
      <p>{{ body }}</p>
    </div>
  </div>
</template>

<style scoped>
.why {
  border: 1px solid var(--color-border, #e5e7eb);
  border-radius: var(--radius-lg, 0.75rem);
  background: var(--color-card, #fff);
  overflow: hidden;
}
.why__toggle {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.85rem 1rem;
  background: transparent;
  border: 0;
  cursor: pointer;
  font-size: var(--text-sm, 0.9rem);
  font-weight: 600;
  color: var(--color-teal-600, #0d6650);
  text-align: left;
  min-height: 44px;
}
.why__toggle:focus-visible {
  outline: 2px solid var(--color-teal-500, #0f6e56);
  outline-offset: -2px;
}
.why__chevron {
  transition: transform 250ms ease;
  font-size: 1rem;
}
.why__chevron--open { transform: rotate(180deg); }
.why__body {
  padding: 0 1rem 1rem;
  font-size: var(--text-sm, 0.875rem);
  line-height: var(--leading-relaxed, 1.625);
  color: var(--color-muted, #6b7280);
  animation: whyfade 250ms ease-out;
}
.why__body p { margin: 0; }
@keyframes whyfade {
  from { opacity: 0; transform: translateY(-4px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
