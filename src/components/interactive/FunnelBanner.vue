<script setup lang="ts">
/**
 * FunnelBanner — bandeau image pleine largeur, titre superposé.
 * Conforme à carpiq-spec-layout-parcours.md (Action 2) :
 *  - hauteur 440px desktop / 340px tablet / 300px mobile (variable CSS)
 *  - background-size: cover, background-position ajustable par classe
 *  - overlay gradient teal (0F4C4A) pour lisibilité du titre
 *  - background-image (pas <img>) pour contrôle du cadrage
 */
import { computed } from 'vue';

const props = defineProps<{
  srcDesktop: string;
  srcMobile: string;
  title: string;
  /** background-position CSS, ajustable par classe (Action 2 spec). */
  position?: string;
}>();

const pos = computed(() => props.position ?? 'center center');
</script>

<template>
  <div class="fb">
    <div
      class="fb__img"
      :style="{
        '--fb-img-d': `url(${srcDesktop})`,
        '--fb-img-m': `url(${srcMobile})`,
        '--fb-pos': pos,
      }"
      aria-hidden="true"
    />
    <h1 class="fb__title">{{ title }}</h1>
  </div>
</template>

<style scoped>
.fb {
  /* Full-width : sort du conteneur */
  width: 100vw;
  margin-left: 50%;
  transform: translateX(-50%);
}
/* Bandeau image propre, SANS overlay (cible refonte bandeaux) */
.fb__img {
  width: 100%;
  height: 300px; /* mobile */
  background-image: var(--fb-img-m);
  background-size: cover;
  background-position: var(--fb-pos, center center);
  background-repeat: no-repeat;
}
@media (min-width: 640px) {
  .fb__img { height: 340px; }
}
@media (min-width: 1024px) {
  .fb__img {
    height: var(--parcours-banner-height-desktop, 440px);
    background-image: var(--fb-img-d);
  }
}
/* Titre SOUS le bandeau, sur fond cream, sans surcouche ni ombre */
.fb__title {
  margin: 0;
  padding: 1.5rem 1.5rem 0;
  font-family: var(--font-display, serif);
  font-size: clamp(1.8rem, 4vw, 2.6rem);
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.01em;
  text-align: center;
  color: var(--color-ink, #1a1a1a);
}
</style>
