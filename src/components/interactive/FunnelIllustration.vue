<script setup lang="ts">
/**
 * FunnelIllustration — image responsive d'illustration de classe.
 *
 * Reçoit les URLs DÉJÀ RÉSOLUES (desktop + mobile) en props. Les images sont
 * importées statiquement dans la page Astro (parcours.astro) via astro:assets —
 * comme la page d'accueil — puis leurs `.src` sont passées ici. On ne construit
 * AUCUN chemin dynamique (astro:assets ne le permet pas) et on ne dépend pas du
 * dossier public/.
 *
 * Pattern <picture> identique à CTABlock.astro (source mobile < 768px + img
 * desktop par défaut).
 */
defineProps<{
  srcDesktop: string;
  srcMobile: string;
  alt?: string;
  maxHeight?: number;
}>();
</script>

<template>
  <picture class="fi">
    <source media="(max-width: 767px)" :srcset="srcMobile" />
    <img
      :src="srcDesktop"
      :alt="alt ?? ''"
      class="fi__img"
      :style="{ maxHeight: (maxHeight ?? 14) + 'rem' }"
      loading="lazy"
      decoding="async"
    />
  </picture>
</template>

<style scoped>
.fi {
  display: block;
  text-align: center;
  margin: 0 auto 1.5rem;
}
.fi__img {
  width: auto;
  max-width: 100%;
  height: auto;
  object-fit: contain;
  display: inline-block;
  border-radius: var(--radius-xl, 1rem);
}
</style>
