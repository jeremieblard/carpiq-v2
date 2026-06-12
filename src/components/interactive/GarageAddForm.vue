<script setup lang="ts">
/**
 * GarageAddForm — formulaire « Ajouter mon véhicule » (§20, incrément 5.4).
 *
 * Port fidèle de `renderGarageForm` + `saveGarageForm` (v64.0.4 l.27106-27260) :
 * cascade marque → modèle → motorisation → version, puis critères perso
 * (année, km, prix, année d'achat, pays, km/an), validation, ajout au garage.
 *
 * Source unique = l'index catalogue léger (cf. garageCatalog.ts).
 */
import { ref, computed, watch } from 'vue';
import {
  BRANDS,
  modelsFor,
  fuelsFor,
  versionsFor,
  fuelLabel,
  brandLabel,
  modelLabel,
  type VersionOption,
} from '@/lib/garageCatalog';
import { addManualVehicle } from '@/stores/garage';

const emit = defineEmits<{ (e: 'added'): void; (e: 'cancel'): void }>();

const CURRENT_YEAR = new Date().getFullYear();
const COUNTRIES: Array<{ value: string; label: string }> = [
  { value: 'fr', label: 'France' },
  { value: 'ch', label: 'Suisse' },
  { value: 'de', label: 'Deutschland' },
  { value: 'be', label: 'Belgique' },
  { value: 'nl', label: 'Nederland' },
  { value: 'it', label: 'Italia' },
  { value: 'es', label: 'España' },
];

// ── État du formulaire ───────────────────────────────────────────────────────
const brand = ref('');
const slug = ref('');
const pt = ref('');
const engineCode = ref('');
const year = ref<number | null>(null);
const km = ref<number | null>(null);
const price = ref<number | null>(null);
const pYear = ref<number | null>(null);
const country = ref('ch');
const annualKm = ref<number>(15000);
const error = ref('');

// ── Cascade (réactive) ───────────────────────────────────────────────────────
const models = computed(() => modelsFor(brand.value));
const fuels = computed(() => fuelsFor(brand.value, slug.value));
const versions = computed<VersionOption[]>(() =>
  versionsFor(brand.value, slug.value, pt.value, year.value),
);

// Réinitialiser les niveaux en aval quand un niveau amont change.
watch(brand, () => {
  slug.value = '';
  pt.value = '';
  engineCode.value = '';
});
watch(slug, () => {
  pt.value = '';
  engineCode.value = '';
});
watch(pt, () => {
  engineCode.value = '';
});
// Si la version sélectionnée n'est plus compatible avec l'année saisie, on la vide.
watch([year, versions], () => {
  if (engineCode.value && !versions.value.some((v) => v.code === engineCode.value)) {
    engineCode.value = '';
  }
});

// ── Validation + soumission (port saveGarageForm V1) ─────────────────────────
function submit(): void {
  error.value = '';
  if (!brand.value) return void (error.value = 'Veuillez choisir une marque.');
  if (!slug.value) return void (error.value = 'Veuillez choisir un modèle.');
  if (!pt.value) return void (error.value = 'Veuillez choisir une motorisation.');
  const y = year.value;
  if (!y || y < 1990 || y > CURRENT_YEAR)
    return void (error.value = `Année invalide (1990–${CURRENT_YEAR}).`);
  const k = km.value;
  if (k == null || k < 0 || k > 800000)
    return void (error.value = 'Kilométrage invalide (0–800 000 km).');
  const p = price.value;
  if (p == null || p < 0 || p > 500000)
    return void (error.value = "Prix d'achat invalide (0–500 000).");

  const selectedVersion = versions.value.find((v) => v.code === engineCode.value) ?? null;
  addManualVehicle({
    brand: brand.value,
    slug: slug.value,
    pt: pt.value,
    engineCode: engineCode.value || null,
    engineLabel: selectedVersion?.label ?? null,
    brandLabel: brandLabel(brand.value),
    modelLabel: modelLabel(brand.value, slug.value),
    fuelLabel: fuelLabel(pt.value),
    year: y,
    km: k,
    purchasePrice: p,
    purchaseYear: pYear.value ?? null,
    country: country.value,
    annualKm: annualKm.value || 15000,
  });
  emit('added');
}
</script>

<template>
  <form class="gf" @submit.prevent="submit">
    <h3 class="gf__title">Ajouter mon véhicule</h3>

    <div class="gf__row">
      <label class="gf__label" for="gf-brand">Marque</label>
      <select id="gf-brand" v-model="brand" class="gf__select">
        <option value="">Choisissez une marque…</option>
        <option v-for="b in BRANDS" :key="b.value" :value="b.value">{{ b.label }}</option>
      </select>
    </div>

    <div class="gf__row">
      <label class="gf__label" for="gf-model">Modèle</label>
      <select id="gf-model" v-model="slug" class="gf__select" :disabled="!brand">
        <option value="">Choisissez un modèle…</option>
        <option v-for="m in models" :key="m.slug" :value="m.slug">{{ m.label }}</option>
      </select>
    </div>

    <div class="gf__row">
      <label class="gf__label" for="gf-fuel">Motorisation</label>
      <select id="gf-fuel" v-model="pt" class="gf__select" :disabled="!slug">
        <option value="">Choisissez une motorisation…</option>
        <option v-for="f in fuels" :key="f" :value="f">{{ fuelLabel(f) }}</option>
      </select>
    </div>

    <div class="gf__row">
      <label class="gf__label" for="gf-version">
        Version <span class="gf__opt">(optionnel — affine la prédiction)</span>
      </label>
      <select id="gf-version" v-model="engineCode" class="gf__select" :disabled="!pt || versions.length === 0">
        <option value="">Je ne sais pas / Toutes versions</option>
        <option v-for="v in versions" :key="v.code" :value="v.code">
          {{ v.label }}<template v-if="v.hint"> · {{ v.hint }}</template>
        </option>
      </select>
    </div>

    <div class="gf__grid">
      <div class="gf__row">
        <label class="gf__label" for="gf-year">Année</label>
        <input id="gf-year" v-model.number="year" type="number" class="gf__input"
          min="1990" :max="CURRENT_YEAR" placeholder="ex : 2021" />
      </div>
      <div class="gf__row">
        <label class="gf__label" for="gf-km">Kilométrage</label>
        <input id="gf-km" v-model.number="km" type="number" class="gf__input"
          min="0" max="800000" placeholder="ex : 45000" />
      </div>
    </div>

    <div class="gf__grid">
      <div class="gf__row">
        <label class="gf__label" for="gf-price">Prix d'achat</label>
        <input id="gf-price" v-model.number="price" type="number" class="gf__input"
          min="0" max="500000" placeholder="ex : 22000" />
      </div>
      <div class="gf__row">
        <label class="gf__label" for="gf-pyear">Année d'achat</label>
        <input id="gf-pyear" v-model.number="pYear" type="number" class="gf__input"
          min="1990" :max="CURRENT_YEAR" placeholder="ex : 2022" />
      </div>
    </div>

    <div class="gf__grid">
      <div class="gf__row">
        <label class="gf__label" for="gf-country">Pays</label>
        <select id="gf-country" v-model="country" class="gf__select">
          <option v-for="c in COUNTRIES" :key="c.value" :value="c.value">{{ c.label }}</option>
        </select>
      </div>
      <div class="gf__row">
        <label class="gf__label" for="gf-akm">Km / an</label>
        <input id="gf-akm" v-model.number="annualKm" type="number" class="gf__input"
          min="1000" max="80000" step="1000" />
      </div>
    </div>

    <p v-if="error" class="gf__error">{{ error }}</p>

    <div class="gf__actions">
      <button type="button" class="gf__btn" @click="emit('cancel')">Annuler</button>
      <button type="submit" class="gf__btn gf__btn--primary">Enregistrer</button>
    </div>
  </form>
</template>

<style scoped>
.gf { border: 1px solid var(--color-border, #e5e7eb); border-radius: 0.9rem; padding: 1.5rem; background: var(--color-card, #fff); display: flex; flex-direction: column; gap: 0.9rem; }
.gf__title { font-family: var(--font-display, serif); font-size: var(--text-xl, 1.25rem); font-weight: 700; margin: 0 0 0.25rem; color: var(--color-ink, #1c1917); }
.gf__row { display: flex; flex-direction: column; gap: 0.3rem; }
.gf__grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.9rem; }
.gf__label { font-size: var(--text-sm, 0.8rem); font-weight: 600; color: var(--color-muted, #6b7280); text-transform: uppercase; letter-spacing: 0.04em; }
.gf__opt { text-transform: none; font-weight: 400; }
.gf__select, .gf__input { padding: 0.6rem 0.7rem; border: 1.5px solid var(--color-border, #e5e7eb); border-radius: 0.55rem; font: inherit; background: #fff; color: var(--color-ink, #1c1917); }
.gf__select:disabled { background: var(--color-bg, #f7f6f2); color: var(--color-muted, #9ca3af); cursor: not-allowed; }
.gf__select:focus, .gf__input:focus { outline: none; border-color: var(--color-teal-500, #0f6e56); }
.gf__error { margin: 0; color: #c0392b; font-size: var(--text-sm, 0.85rem); }
.gf__actions { display: flex; gap: 0.6rem; justify-content: flex-end; margin-top: 0.3rem; }
.gf__btn { padding: 0.6rem 1.1rem; border-radius: 0.55rem; border: 1.5px solid var(--color-border, #e5e7eb); background: #fff; font-weight: 600; cursor: pointer; color: var(--color-ink, #1c1917); }
.gf__btn:hover { border-color: var(--color-teal-500, #0f6e56); }
.gf__btn--primary { background: var(--color-teal-500, #0f6e56); color: #fff; border-color: transparent; }
.gf__btn--primary:hover { background: var(--color-teal-700, #0a4f3e); }
@media (max-width: 520px) { .gf__grid { grid-template-columns: 1fr; } }
</style>
