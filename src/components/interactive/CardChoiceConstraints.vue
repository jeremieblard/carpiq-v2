<script setup lang="ts">
/**
 * CardChoiceConstraints — Classe 4 novice, « Une situation particulière ? »
 * (spec annexe A §10.5, refonte grille visuelle 2026-06).
 *
 * 5 cartes illustrées, OPTIONNELLES (aucune sélection requise ; « Continuer » reste
 * actif sans rien cocher). Logique hybride :
 *   - Les 2 premières (taille : easy_park / bulky_cargo) sont MUTUELLEMENT
 *     EXCLUSIVES — cocher l'une décoche l'autre (géré dans `toggleNoviceConstraint`).
 *   - Les 3 suivantes (garage / écologie / autonomie) sont multi-sélection libre,
 *     compatibles entre elles ET avec une carte taille.
 *
 * Style calqué sur CardChoiceBodyType (cartes premium, bordure teal à la sélection).
 * `illustrations` (URLs résolues astro:assets, clé = value contrainte) est FACULTATIF :
 * le composant rend sans image tant qu'il n'est pas branché. Libellés via `titles`.
 */
import { computed } from 'vue';
import { useStore } from '@nanostores/vue';
import { $answers, toggleNoviceConstraint } from '@/stores/parcours';
import { NOVICE_CONSTRAINT_CHOICES } from '@/stores/choice-defs';
import type { NoviceConstraint } from '@/lib/novice-mapping';

const props = defineProps<{
  heading: string;
  /** Sous-titre (« Optionnel »). */
  hint: string;
  /** value → libellé traduit */
  titles: Record<NoviceConstraint, string>;
  /** value → URL illustration résolue (facultatif tant que non branché). */
  illustrations?: Partial<Record<NoviceConstraint, string>>;
  /** Texte lecteur d'écran : exclusivité des 2 premières (facultatif). */
  exclusiveNote?: string;
  /** Contraintes à NE PAS afficher (technique : tailles redondantes avec segments). */
  exclude?: NoviceConstraint[];
}>();

/** Les 2 cartes de TAILLE, mutuellement exclusives (pour l'annonce a11y). */
const SIZE_EXCLUSIVE: readonly NoviceConstraint[] = ['easy_park', 'bulky_cargo'];

const answers = useStore($answers);
const selected = computed<NoviceConstraint[]>(() => answers.value.nvConstraints ?? []);

const visibleChoices = computed(() =>
  NOVICE_CONSTRAINT_CHOICES.filter((c) => !(props.exclude ?? []).includes(c.value)),
);
const showExclusiveNote = computed(
  () => !!props.exclusiveNote && visibleChoices.value.filter((c) => isSize(c.value)).length >= 2,
);

function isSel(v: NoviceConstraint): boolean {
  return selected.value.includes(v);
}
function isSize(v: NoviceConstraint): boolean {
  return SIZE_EXCLUSIVE.includes(v);
}
function imgFor(v: NoviceConstraint): string | undefined {
  return props.illustrations ? props.illustrations[v] : undefined;
}
function onToggle(v: NoviceConstraint): void {
  toggleNoviceConstraint(v);
}
</script>

<template>
  <fieldset class="cc">
    <legend class="cc__heading">{{ heading }}</legend>
    <p class="cc__optional">{{ hint }}</p>
    <p v-if="showExclusiveNote" id="cc-excl" class="cc__sr">{{ exclusiveNote }}</p>

    <div class="cc__grid">
      <button
        v-for="c in visibleChoices"
        :key="c.value"
        type="button"
        class="cc__card"
        :class="{ 'cc__card--sel': isSel(c.value) }"
        :aria-pressed="isSel(c.value)"
        :aria-describedby="showExclusiveNote && isSize(c.value) ? 'cc-excl' : undefined"
        @click="onToggle(c.value)"
      >
        <span v-if="imgFor(c.value)" class="cc__imgwrap">
          <img :src="imgFor(c.value)" :alt="titles[c.value]" class="cc__img" loading="lazy" decoding="async" />
        </span>
        <span class="cc__label">{{ titles[c.value] }}</span>
        <span v-if="isSel(c.value)" class="cc__check" aria-hidden="true">✓</span>
      </button>
    </div>
  </fieldset>
</template>

<style scoped>
.cc { border: 0; padding: 0; margin: 0; }
.cc__heading {
  font-family: var(--font-display, serif);
  font-size: var(--text-2xl, 1.5rem);
  font-weight: 600;
  color: var(--color-ink, #1a1a1a);
  padding: 0;
}
.cc__optional {
  font-size: var(--text-sm, 0.875rem);
  color: var(--color-muted, #6b7280);
  margin: 0.35rem 0 1rem;
}
.cc__sr {
  position: absolute;
  width: 1px; height: 1px;
  padding: 0; margin: -1px;
  overflow: hidden; clip: rect(0,0,0,0);
  white-space: nowrap; border: 0;
}
.cc__grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.875rem;
  max-width: 760px;
}
@media (min-width: 640px) {
  .cc__grid { grid-template-columns: repeat(3, minmax(0, 240px)); }
}
.cc__card {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.4rem;
  padding: 1rem 0.75rem 1.1rem;
  background: var(--color-card, #fff);
  border: 1.5px solid var(--color-border, #e5e7eb);
  border-radius: var(--radius-2xl, 1.25rem);
  box-shadow: var(--shadow-sm, 0 1px 2px rgba(0,0,0,.04));
  cursor: pointer;
  transition: border-color 200ms ease, box-shadow 200ms ease, background-color 200ms ease, transform 200ms ease;
  min-height: 44px;
}
.cc__card:hover {
  box-shadow: var(--shadow-md, 0 2px 8px rgba(0,0,0,.06));
  border-color: var(--color-teal-300, #5fb098);
}
.cc__card:focus-visible {
  outline: 2px solid var(--color-teal-500, #0f6e56);
  outline-offset: 2px;
}
.cc__card--sel {
  border-color: var(--color-teal-500, #0f6e56);
  background: var(--color-teal-50, #e6f2ee);
  box-shadow: var(--shadow-md, 0 2px 8px rgba(0,0,0,.06));
}
.cc__imgwrap {
  width: 100%;
  aspect-ratio: 16 / 9;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-radius: var(--radius-lg, 0.75rem);
}
.cc__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 300ms ease;
}
.cc__card:hover .cc__img { transform: scale(1.05); }
.cc__label {
  font-weight: 600;
  font-size: var(--text-sm, 0.9rem);
  color: var(--color-ink, #1a1a1a);
  line-height: 1.2;
}
.cc__check {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  width: 1.25rem;
  height: 1.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-teal-500, #0f6e56);
  color: #fff;
  border-radius: 9999px;
  font-size: 0.7rem;
  font-weight: 700;
}
</style>
