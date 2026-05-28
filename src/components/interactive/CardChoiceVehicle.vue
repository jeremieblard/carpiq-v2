<script setup lang="ts">
/**
 * CardChoice Classe 3 — Type de véhicule.
 *
 * Modèle d'interaction (décision 2026-05-28) : UNE base unique (radio) +
 * modifiers cochables (checkboxes). Les modifiers de forme (suv/break) affichés
 * sont filtrés selon la base via SHAPE_MODS_BY_BASE (table dérivée du moteur,
 * cf. body-compat.ts). AWD est une option distincte, toujours disponible.
 *
 * Le composant n'écrit QUE des `value` enum dans body[] (via le store). Il ne
 * calcule pas les segments : getBodySegs (moteur) s'en charge. La remontée
 * awd → bodyMod est faite par la dérivation du store, pas ici.
 *
 * Libellés : passés via props `labels` (issus de fr.ts/en.ts). La value reste
 * l'enum moteur — règle d'or du contrat §2.
 */
import { computed } from 'vue';
import { useStore } from '@nanostores/vue';
import type { BodyBase } from '@/lib/types';
import { $answers, setAnswer, toggleBody } from '@/stores/parcours';
import { BODY_BASES, SHAPE_MODIFIERS } from '@/stores/body-compat';

interface ModifierLabel {
  title: string;
  hint?: string;
}
interface BaseLabel {
  title: string;
  hint?: string;
}

const props = defineProps<{
  labels: {
    heading: string;
    bases: Record<BodyBase, BaseLabel>;
    suv: ModifierLabel;
    break: ModifierLabel;
    awd: ModifierLabel;
    modifiersHeading: string;
  };
}>();

const answers = useStore($answers);

const body = computed(() => answers.value.body ?? []);
const selectedBase = computed<BodyBase | null>(
  () =>
    (body.value.find((b) => (BODY_BASES as readonly string[]).includes(b)) as
      | BodyBase
      | undefined) ?? null,
);
const allowedShapeMods = computed(() => SHAPE_MODIFIERS); // option C : tous, toujours
const hasSuv = computed(() => body.value.includes('suv'));
const hasBreak = computed(() => body.value.includes('break'));
const hasAwd = computed(() => body.value.includes('awd'));

/** Sélection d'une base : remplace l'ancienne base, conserve les modifiers. */
function selectBase(base: BodyBase): void {
  const withoutBase = body.value.filter(
    (b) => !(BODY_BASES as readonly string[]).includes(b),
  );
  setAnswer('body', [...withoutBase, base]);
}

function toggleShapeMod(mod: 'suv' | 'break'): void {
  toggleBody(mod);
}
function toggleAwd(): void {
  toggleBody('awd');
}
</script>

<template>
  <fieldset class="cc3">
    <legend class="cc3__heading">{{ props.labels.heading }}</legend>

    <!-- Bases : radio (sélection unique) -->
    <div class="cc3__bases" role="radiogroup" :aria-label="props.labels.heading">
      <button
        v-for="base in BODY_BASES"
        :key="base"
        type="button"
        role="radio"
        :aria-checked="selectedBase === base"
        class="cc3__card"
        :class="{ 'cc3__card--active': selectedBase === base }"
        @click="selectBase(base)"
      >
        <span class="cc3__card-title">{{ props.labels.bases[base].title }}</span>
        <span v-if="props.labels.bases[base].hint" class="cc3__card-hint">
          {{ props.labels.bases[base].hint }}
        </span>
      </button>
    </div>

    <!-- Modifiers : checkboxes, visibles selon la base -->
    <div v-if="selectedBase" class="cc3__mods">
      <p class="cc3__mods-heading">{{ props.labels.modifiersHeading }}</p>

      <label
        class="cc3__check"
        :class="{ 'cc3__check--on': hasSuv }"
      >
        <input type="checkbox" :checked="hasSuv" @change="toggleShapeMod('suv')" />
        <span class="cc3__check-title">{{ props.labels.suv.title }}</span>
        <span v-if="props.labels.suv.hint" class="cc3__check-hint">{{ props.labels.suv.hint }}</span>
      </label>

      <label
        class="cc3__check"
        :class="{ 'cc3__check--on': hasBreak }"
      >
        <input type="checkbox" :checked="hasBreak" @change="toggleShapeMod('break')" />
        <span class="cc3__check-title">{{ props.labels.break.title }}</span>
        <span v-if="props.labels.break.hint" class="cc3__check-hint">{{ props.labels.break.hint }}</span>
      </label>

      <!-- AWD : toujours disponible, séparé visuellement -->
      <label class="cc3__check cc3__check--awd" :class="{ 'cc3__check--on': hasAwd }">
        <input type="checkbox" :checked="hasAwd" @change="toggleAwd" />
        <span class="cc3__check-title">{{ props.labels.awd.title }}</span>
        <span v-if="props.labels.awd.hint" class="cc3__check-hint">{{ props.labels.awd.hint }}</span>
      </label>
    </div>
  </fieldset>
</template>

<style scoped>
.cc3 {
  border: none;
  margin: 0;
  padding: 0;
}
.cc3__heading {
  font-size: 1.25rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  margin-bottom: 1rem;
  padding: 0;
}
.cc3__bases {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 0.75rem;
}
.cc3__card {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  align-items: flex-start;
  padding: 1rem;
  border: 1.5px solid var(--cc3-border, #d9d9e0);
  border-radius: 0.75rem;
  background: var(--cc3-bg, #fff);
  cursor: pointer;
  text-align: left;
  transition: border-color 0.15s ease, box-shadow 0.15s ease, transform 0.1s ease;
}
.cc3__card:hover {
  border-color: var(--cc3-border-hover, #a6a6b8);
}
.cc3__card:focus-visible {
  outline: 2px solid var(--cc3-accent, #1f6feb);
  outline-offset: 2px;
}
.cc3__card--active {
  border-color: var(--cc3-accent, #1f6feb);
  box-shadow: inset 0 0 0 1px var(--cc3-accent, #1f6feb);
}
.cc3__card-title {
  font-weight: 600;
  font-size: 0.95rem;
}
.cc3__card-hint {
  font-size: 0.8rem;
  color: var(--cc3-muted, #6b6b7b);
}
.cc3__mods {
  margin-top: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.cc3__mods-heading {
  font-size: 0.85rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--cc3-muted, #6b6b7b);
  margin: 0 0 0.25rem;
}
.cc3__check {
  display: grid;
  grid-template-columns: auto 1fr;
  grid-template-rows: auto auto;
  column-gap: 0.6rem;
  align-items: center;
  padding: 0.75rem 1rem;
  border: 1.5px solid var(--cc3-border, #d9d9e0);
  border-radius: 0.625rem;
  cursor: pointer;
  transition: border-color 0.15s ease, background 0.15s ease;
}
.cc3__check--on {
  border-color: var(--cc3-accent, #1f6feb);
  background: var(--cc3-accent-soft, #eef4ff);
}
.cc3__check--awd {
  margin-top: 0.5rem;
  border-style: dashed;
}
.cc3__check input {
  grid-row: 1 / 3;
  width: 1.1rem;
  height: 1.1rem;
  accent-color: var(--cc3-accent, #1f6feb);
}
.cc3__check-title {
  font-weight: 600;
  font-size: 0.9rem;
}
.cc3__check-hint {
  grid-column: 2;
  font-size: 0.8rem;
  color: var(--cc3-muted, #6b6b7b);
}
</style>
