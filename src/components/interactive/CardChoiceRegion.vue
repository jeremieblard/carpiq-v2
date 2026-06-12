<script setup lang="ts">
/**
 * CardChoiceRegion — Classe 4, région conditionnelle (spec §10, 2026-05-28).
 *
 * Affiché UNIQUEMENT pour les pays où le moteur a un modulateur régional :
 * France (départements), Suisse (cantons), Allemagne (Länder). Pour les autres
 * pays, ce composant n'est pas monté (le parent gère via hasRegionSelector) et
 * le moteur applique la moyenne nationale.
 *
 * OPTIONNEL : si non renseigné, le calcul utilise la moyenne nationale. Écrit
 * `dept` dans le store (clé exacte attendue par REGION_INS_*).
 *
 * France : 77 départements → champ texte 2 chiffres (comme l'ancien InputDept).
 * Suisse / Allemagne : liste fermée → <select> natif.
 */
import { computed } from 'vue';
import { useStore } from '@nanostores/vue';
import { $answers, setAnswer } from '@/stores/parcours';
import { REGIONS_CH, REGIONS_DE, type RegionCountry } from '@/stores/choice-defs';
import { DD } from '@/lib/constants/dept-data';

const props = defineProps<{
  country: RegionCountry;
  heading: string;
  hint?: string;
  placeholder: string; // libellé "— Sélectionnez —" / "Optionnel"
  frInvalid?: string;   // message code dept FR hors liste (non bloquant)
}>();

const answers = useStore($answers);
const value = computed(() => answers.value.dept ?? '');

// Liste fermée selon le pays (CH/DE). FR = champ texte séparé.
const options = computed(() => {
  const list = props.country === 'ch' ? REGIONS_CH : props.country === 'de' ? REGIONS_DE : [];
  // §7.1 : régions triées par ordre alphabétique (libellé) ; `value` moteur intact.
  return [...list].sort((a, b) => a.label.localeCompare(b.label, 'fr'));
});

const isFR = computed(() => props.country === 'fr');
const frKnown = computed(() => value.value === '' || value.value in DD);

function onSelect(e: Event): void {
  const v = (e.target as HTMLSelectElement).value;
  setAnswer('dept', v === '' ? undefined : v);
}
function onFRInput(e: Event): void {
  const raw = (e.target as HTMLInputElement).value.replace(/\D/g, '').slice(0, 2);
  setAnswer('dept', raw === '' ? undefined : raw);
}
</script>

<template>
  <div class="rg">
    <label class="rg__heading" :for="isFR ? 'rg-fr' : 'rg-sel'">{{ heading }}</label>
    <p v-if="hint" class="rg__hint">{{ hint }}</p>

    <!-- France : code département 2 chiffres -->
    <input
      v-if="isFR"
      id="rg-fr"
      class="rg__input"
      type="text"
      inputmode="numeric"
      autocomplete="off"
      maxlength="2"
      :value="value"
      :placeholder="'75'"
      :aria-invalid="!frKnown"
      @input="onFRInput"
    />
    <p v-if="isFR && !frKnown && frInvalid" class="rg__invalid" role="status">{{ frInvalid }}</p>

    <!-- Suisse / Allemagne : liste fermée -->
    <select v-else id="rg-sel" class="rg__select" :value="value" @change="onSelect">
      <option value="">{{ placeholder }}</option>
      <option v-for="o in options" :key="o.value" :value="o.value">{{ o.label }}</option>
    </select>
  </div>
</template>

<style scoped>
.rg { display: flex; flex-direction: column; }
.rg__heading {
  font-family: var(--font-display, serif);
  font-size: var(--text-xl, 1.25rem);
  font-weight: 600;
  color: var(--color-ink, #1a1a1a);
}
.rg__hint { font-size: var(--text-sm, 0.875rem); color: var(--color-muted, #6b7280); margin: 0.35rem 0 0.75rem; }
.rg__input {
  width: 6rem; padding: 0.7rem 0.9rem; font-size: 1.1rem; font-variant-numeric: tabular-nums;
  border: 1.5px solid var(--color-border, #d1d5db); border-radius: 0.625rem; background: #fff;
  transition: border-color 0.15s ease;
}
.rg__select {
  width: 100%; max-width: 22rem; padding: 0.75rem 0.9rem; font-size: var(--text-base, 1rem);
  border: 1.5px solid var(--color-border, #d1d5db); border-radius: var(--radius-lg, 0.75rem);
  background: var(--color-card, #fff); cursor: pointer; color: var(--color-ink, #1a1a1a);
  transition: border-color 0.15s ease;
}
.rg__input:focus-visible, .rg__select:focus-visible {
  outline: 2px solid var(--color-teal-500, #0f6e56); outline-offset: 2px;
  border-color: var(--color-teal-500, #0f6e56);
}
.rg__input[aria-invalid='true'] { border-color: #d97706; }
.rg__invalid { margin: 0.4rem 0 0; font-size: 0.8rem; color: #b45309; }
</style>
