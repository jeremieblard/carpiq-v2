<script setup lang="ts">
/**
 * GarageView — îlot garage (§20, Phases 5 & 6).
 *  - liste + suppression + lien analyse (5.1)
 *  - ajout manuel (5.4, GarageAddForm)
 *  - comparaison 2 à 4 véhicules (6.x) AVEC les paramètres du parcours :
 *    sélection → POST /api/garage-compare (calcul moteur au profil) → tableau N
 *    colonnes + barres de coût + courbes de décote (port V1 renderCompareView).
 *    Les véhicules saisis main sont inclus (résolus au catalogue côté serveur).
 */
import { ref, computed, watch, onMounted } from 'vue';
import { useStore } from '@nanostores/vue';
import { $garage, removeFromGarage, hydrateGarage, type GarageItem } from '@/stores/garage';
import GarageAddForm from '@/components/interactive/GarageAddForm.vue';
import {
  buildComparisonN,
  type ComparisonInput,
  type ComparisonDataN,
} from '@/lib/vehicleComparison';
import { costBarsSvg, decoteCurveSvg, COST_COMPONENTS } from '@/lib/compareVisuals';
import { toScoringStateRef } from '@/stores/parcours';
import { BRANDS, modelsFor, fuelsFor, fuelLabel, brandLabel, modelLabel } from '@/lib/garageCatalog';

interface Labels {
  subtitle: string; emptyText: string; emptyCta: string;
  view: string; remove: string; compare: string; perMonth: string;
}
const props = defineProps<{ lang: string; labels: Labels; startHref: string }>();

const garage = useStore($garage);
const showForm = ref(false);

type CompareMode = 'none' | 'select' | 'loading' | 'result';
const compareMode = ref<CompareMode>('none');
const selected = ref<string[]>([]);
const resultN = ref<ComparisonDataN | null>(null);
const barsSvg = ref('');
const curveSvg = ref('');
const curveLegend = ref<Array<{ name: string; color: string }>>([]);
const compareError = ref('');

const COLORS = ['#147763', '#E9921A', '#5DADE2', '#9B59B6'];

onMounted(() => {
  hydrateGarage();
  fillManualTcos();
});

const vehicleHref = (slug: string) => `/${props.lang}/voiture/${slug}`;
const fmt = (n: number) => new Intl.NumberFormat('fr-CH').format(Math.round(n));

// ── TCO des véhicules manuels (calculé à la volée via l'endpoint, au profil) ──
// undefined = pas encore calculé ; null = non calculable ; number = CHF/mois.
const manualTcos = ref<Record<string, number | null>>({});
const tcoInFlight = new Set<string>();

/** Coût mensuel à afficher : catalogue (stocké) ou manuel (calculé). */
function monthlyFor(v: GarageItem): number | null | undefined {
  return v.kind === 'manual' ? manualTcos.value[v.slug] : v.monthlyTco;
}

/** Calcule le TCO des véhicules manuels encore sans chiffre (un appel groupé). */
async function fillManualTcos(): Promise<void> {
  const pending = garage.value.filter(
    (v) => v.kind === 'manual' && manualTcos.value[v.slug] === undefined && !tcoInFlight.has(v.slug),
  );
  if (pending.length === 0) return;
  pending.forEach((v) => tcoInFlight.add(v.slug));
  const { profile, country } = readSession();
  try {
    const res = await fetch('/api/garage-compare', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ vehicles: pending.map(reqVehicleFor), profile, country }),
    });
    if (res.ok) {
      const json = (await res.json()) as { vehicles: Array<{ slug: string; tco?: { monthly: number } | null }> };
      const next = { ...manualTcos.value };
      for (const d of json.vehicles ?? []) next[d.slug] = d.tco?.monthly ?? null;
      // marquer aussi ceux sans retour comme null (évite de reboucler indéfiniment)
      for (const v of pending) if (next[v.slug] === undefined) next[v.slug] = null;
      manualTcos.value = next;
    } else {
      const next = { ...manualTcos.value };
      for (const v of pending) next[v.slug] = null;
      manualTcos.value = next;
    }
  } catch {
    const next = { ...manualTcos.value };
    for (const v of pending) next[v.slug] = null;
    manualTcos.value = next;
  } finally {
    pending.forEach((v) => tcoInFlight.delete(v.slug));
  }
}

// Recalcule quand le garage change (hydratation, ajout d'un véhicule manuel).
watch(garage, () => fillManualTcos());

function manualMeta(v: GarageItem): string {
  const parts: string[] = [];
  if (v.year) parts.push(String(v.year));
  if (v.km != null) parts.push(`${fmt(v.km)} km`);
  if (v.country) parts.push(v.country.toUpperCase());
  return parts.join(' · ');
}

function onRemove(slug: string): void {
  removeFromGarage(slug);
  selected.value = selected.value.filter((s) => s !== slug);
}

// — Profil du parcours (session) → moteur —
function readSession(): { profile: ReturnType<typeof toScoringStateRef>; country: string } {
  try {
    const raw = localStorage.getItem('carpiq_session');
    if (raw) {
      const s = JSON.parse(raw);
      return { profile: toScoringStateRef(s.answers ?? {}), country: s.country ?? 'fr' };
    }
  } catch {
    /* ignore */
  }
  return { profile: toScoringStateRef({}), country: 'fr' };
}

// — Sélection (2 à 4) —
function startCompare(): void {
  compareError.value = '';
  selected.value = [];
  resultN.value = null;
  compareMode.value = 'select';
}

/** Raccourci « comparer depuis ma voiture » : ouvre la sélection avec cette
 *  voiture déjà cochée (port de l'esprit V1 renderCustomCompare, version garage). */
function toggleSelect(slug: string): void {
  const i = selected.value.indexOf(slug);
  if (i >= 0) selected.value.splice(i, 1);
  else if (selected.value.length < 4) selected.value.push(slug);
}
const canCompare = computed(() => selected.value.length >= 2 && selected.value.length <= 4);

function reqVehicleFor(v: GarageItem) {
  if (v.kind === 'manual') {
    return {
      kind: 'manual', displayName: v.displayName, slug: v.slug,
      brand: v.gridBrand, model: v.gridSlug, pt: v.gridPt,
      year: v.year, country: v.country, annualKm: v.annualKm,
    };
  }
  return { kind: 'slug', displayName: v.displayName, slug: v.slug };
}

async function doCompare(): Promise<void> {
  compareError.value = '';
  const items = garage.value.filter((v) => selected.value.includes(v.slug));
  if (items.length < 2) {
    compareError.value = 'Sélectionnez au moins 2 véhicules.';
    return;
  }
  const { profile, country } = readSession();
  compareMode.value = 'loading';
  try {
    const res = await fetch('/api/garage-compare', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ vehicles: items.map(reqVehicleFor), profile, country }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = (await res.json()) as { vehicles: ComparisonInput[] & Array<any> };
    const vs = json.vehicles ?? [];
    if (vs.length < 2) throw new Error('Données insuffisantes');
    renderComparison(vs as ComparisonInput[]);
    compareMode.value = 'result';
  } catch (e) {
    compareError.value = "La comparaison a échoué. Réessayez.";
    compareMode.value = 'select';
  }
}

/** Construit tableau + barres + courbes depuis les véhicules renvoyés. */
function renderComparison(vs: ComparisonInput[]): void {
  resultN.value = buildComparisonN(vs);
  barsSvg.value = costBarsSvg(
    (vs as any[]).map((d) => ({
      name: d.displayName,
      breakdown: d.tco?.breakdown ?? { depr: 0, energy: 0, maint: 0, rep: 0, ins: 0, tax: 0 },
      monthly: d.tco?.monthly ?? 0,
      currency: d.currency ?? 'CHF',
    })),
  );
  curveSvg.value = decoteCurveSvg(
    (vs as any[]).map((d) => ({ name: d.displayName, curve: d.residualCurve ?? [], currentAge: d.age ?? null })),
  );
  curveLegend.value = (vs as any[]).map((d, i) => ({ name: d.displayName, color: COLORS[i % COLORS.length] }));
}

// ── « Comparer avec… » : depuis une voiture du garage, choisir un adversaire en
//    cascade (sans l'ajouter au garage). Port V1 renderCustomCompare. ──────────
const customSourceSlug = ref('');
const pickBrand = ref('');
const pickModel = ref('');
const pickPt = ref('');
const pickAge = ref(5);
const CUSTOM_AGES = [0, 2, 5, 7, 10];

const customSource = computed(() => garage.value.find((v) => v.slug === customSourceSlug.value) ?? null);
const pickModels = computed(() => (pickBrand.value ? modelsFor(pickBrand.value) : []));
const pickFuels = computed(() =>
  pickBrand.value && pickModel.value ? fuelsFor(pickBrand.value, pickModel.value) : [],
);
const canCustomCompare = computed(
  () => !!customSourceSlug.value && !!pickBrand.value && !!pickModel.value && !!pickPt.value,
);

function openCustom(slug: string): void {
  compareError.value = '';
  customSourceSlug.value = slug;
  pickBrand.value = '';
  pickModel.value = '';
  pickPt.value = '';
  pickAge.value = 5;
  resultN.value = null;
  compareMode.value = 'custom';
}
function onPickBrand(v: string): void {
  pickBrand.value = v;
  pickModel.value = '';
  pickPt.value = '';
}
function onPickModel(v: string): void {
  pickModel.value = v;
  pickPt.value = '';
}

async function doCustomCompare(): Promise<void> {
  const src = customSource.value;
  if (!src || !canCustomCompare.value) return;
  const { profile, country } = readSession();
  const year = new Date().getFullYear() - pickAge.value;
  const opponent = {
    kind: 'manual',
    displayName: `${brandLabel(pickBrand.value)} ${modelLabel(pickBrand.value, pickModel.value)}`,
    slug: `custom-${pickBrand.value}-${pickModel.value}-${pickPt.value}-${pickAge.value}`,
    brand: pickBrand.value,
    model: pickModel.value,
    pt: pickPt.value,
    year,
    country,
  };
  compareError.value = '';
  compareMode.value = 'loading';
  try {
    const res = await fetch('/api/garage-compare', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ vehicles: [reqVehicleFor(src), opponent], profile, country }),
    });
    if (!res.ok) throw new Error();
    const json = (await res.json()) as { vehicles: ComparisonInput[] & Array<any> };
    const vs = json.vehicles ?? [];
    if (vs.length < 2) throw new Error();
    renderComparison(vs as ComparisonInput[]);
    compareMode.value = 'result';
  } catch {
    compareError.value = "La comparaison a échoué. Réessayez.";
    compareMode.value = 'custom';
  }
}

function backToList(): void {
  compareMode.value = 'none';
  selected.value = [];
  resultN.value = null;
  customSourceSlug.value = '';
  compareError.value = '';
}

const verdict = computed(() => {
  const r = resultN.value;
  if (!r) return '';
  const max = Math.max(...r.winsByIndex);
  const leaders = r.names.filter((_, i) => r.winsByIndex[i] === max);
  if (leaders.length > 1) return 'Match serré : pas de gagnant net.';
  return `${leaders[0]} l\u2019emporte (${max} critères sur ${r.rows.filter((x) => !x.info).length}).`;
});
</script>

<template>
  <section class="gr">
    <header class="gr__hero">
      <h1 class="gr__title">Mon garage</h1>
      <p class="gr__subtitle">
        {{ garage.length > 0
          ? `${garage.length} ${garage.length > 1 ? 'véhicules sauvegardés' : 'véhicule sauvegardé'}`
          : props.labels.subtitle }}
      </p>
    </header>

    <!-- RÉSULTAT -->
    <template v-if="compareMode === 'result' && resultN">
      <div class="cmp">
        <div class="cmp__head">
          <button class="cmp__back" type="button" @click="backToList">← Retour au garage</button>
          <button class="cmp__back" type="button" @click="startCompare">Changer la sélection</button>
        </div>
        <h2 class="cmp__title">Comparaison de {{ resultN.names.length }} véhicules</h2>
        <p class="cmp__verdict">{{ verdict }}</p>

        <!-- Tableau N colonnes -->
        <div class="cmp__scroll">
          <table class="cmp__table">
            <thead>
              <tr><th></th><th v-for="(n, i) in resultN.names" :key="i">{{ n }}</th></tr>
            </thead>
            <tbody>
              <tr v-for="row in resultN.rows" :key="row.key" :class="{ 'cmp__info': row.info }">
                <td class="cmp__label">{{ row.label }}</td>
                <td v-for="(val, i) in row.values" :key="i" :class="{ 'cmp__win': row.winner === i }">{{ val }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Barres de décomposition du coût -->
        <h3 class="cmp__h3">Décomposition visuelle du coût</h3>
        <p class="cmp__sub">Comparaison des postes de coût côte à côte.</p>
        <div class="cmp__chart" v-html="barsSvg"></div>
        <div class="cmp__legend">
          <span v-for="c in COST_COMPONENTS" :key="c.key" class="cmp__leg">
            <span class="cmp__sw" :style="{ background: c.color }"></span>{{ c.label }}
          </span>
        </div>

        <!-- Courbes de décote -->
        <h3 class="cmp__h3">Courbes de décote</h3>
        <p class="cmp__sub">Valeur résiduelle en % du prix neuf. Le point indique l'âge actuel.</p>
        <div class="cmp__chart" v-html="curveSvg"></div>
        <div class="cmp__legend">
          <span v-for="(l, i) in curveLegend" :key="i" class="cmp__leg">
            <span class="cmp__line" :style="{ background: l.color }"></span>{{ l.name.split(' ').slice(0, 3).join(' ') }}
          </span>
        </div>
      </div>
    </template>

    <!-- LOADING -->
    <template v-else-if="compareMode === 'loading'">
      <p class="cmp__loading">Calcul de la comparaison selon votre profil…</p>
    </template>

    <!-- SÉLECTION -->
    <template v-else-if="compareMode === 'select'">
      <div class="cmp__head">
        <button class="cmp__back" type="button" @click="backToList">← Annuler</button>
      </div>
      <h2 class="cmp__title">Sélectionnez 2 à 4 véhicules</h2>
      <ul class="gr__list">
        <li v-for="v in garage" :key="v.slug" class="gr__card">
          <label class="gr__pick">
            <input
              type="checkbox"
              :disabled="selected.length >= 4 && !selected.includes(v.slug)"
              :checked="selected.includes(v.slug)"
              @change="toggleSelect(v.slug)"
            />
            <span class="gr__name">{{ v.displayName }}</span>
          </label>
        </li>
      </ul>
      <p v-if="compareError" class="cmp__err">{{ compareError }}</p>
      <button class="gr__compare" type="button" :disabled="!canCompare" @click="doCompare">
        Comparer la sélection ({{ selected.length }})
      </button>
    </template>

    <!-- COMPARER AVEC… (cascade, sans ajout au garage) -->
    <template v-else-if="compareMode === 'custom'">
      <div class="cmp__head">
        <button class="cmp__back" type="button" @click="backToList">← Annuler</button>
      </div>
      <h2 class="cmp__title">Comparer avec un autre modèle</h2>
      <p v-if="customSource" class="cmp__sub">
        Face à <strong>{{ customSource.displayName }}</strong>, selon vos paramètres. Le modèle choisi n'est pas ajouté au garage.
      </p>
      <div class="pick">
        <label class="pick__lab">1. Marque</label>
        <select class="pick__sel" :value="pickBrand" @change="onPickBrand(($event.target as HTMLSelectElement).value)">
          <option value="">Choisir une marque…</option>
          <option v-for="b in BRANDS" :key="b.value" :value="b.value">{{ b.label }}</option>
        </select>
        <label class="pick__lab">2. Modèle</label>
        <select class="pick__sel" :value="pickModel" :disabled="!pickBrand" @change="onPickModel(($event.target as HTMLSelectElement).value)">
          <option value="">Choisir un modèle…</option>
          <option v-for="m in pickModels" :key="m.slug" :value="m.slug">{{ m.label }}</option>
        </select>
        <label class="pick__lab">3. Motorisation</label>
        <select class="pick__sel" :value="pickPt" :disabled="!pickModel" @change="pickPt = ($event.target as HTMLSelectElement).value">
          <option value="">Motorisation…</option>
          <option v-for="p in pickFuels" :key="p" :value="p">{{ fuelLabel(p) }}</option>
        </select>
        <label class="pick__lab">Âge du modèle à comparer</label>
        <div class="pick__ages">
          <button
            v-for="a in CUSTOM_AGES"
            :key="a"
            type="button"
            class="pick__age"
            :class="{ 'pick__age--on': pickAge === a }"
            @click="pickAge = a"
          >{{ a === 0 ? 'Neuf' : a + ' ans' }}</button>
        </div>
      </div>
      <p v-if="compareError" class="cmp__err">{{ compareError }}</p>
      <button class="gr__compare" type="button" :disabled="!canCustomCompare" @click="doCustomCompare">Comparer</button>
    </template>

    <!-- LISTE -->
    <template v-else>
      <GarageAddForm v-if="showForm" class="gr__form" @added="showForm = false" @cancel="showForm = false" />
      <button v-else class="gr__add" type="button" @click="showForm = true">+ Ajouter mon véhicule</button>

      <div v-if="garage.length === 0 && !showForm" class="gr__empty">
        <p>{{ props.labels.emptyText }}</p>
        <a class="gr__cta" :href="props.startHref">{{ props.labels.emptyCta }}</a>
      </div>

      <template v-if="garage.length > 0">
        <ul class="gr__list">
          <li v-for="v in garage" :key="v.slug" class="gr__card">
            <div class="gr__card-main">
              <span class="gr__name">{{ v.displayName }}</span>
              <span v-if="v.kind === 'manual'" class="gr__meta">{{ manualMeta(v) }}</span>
              <span v-if="monthlyFor(v) != null" class="gr__tco">
                {{ v.kind === 'manual' ? '≈ ' : 'dès ' }}{{ fmt(monthlyFor(v) as number) }} <small>{{ props.labels.perMonth }}</small>
              </span>
              <span v-else-if="v.kind === 'manual' && manualTcos[v.slug] === undefined" class="gr__meta gr__meta--calc">calcul du coût…</span>
            </div>
            <div class="gr__actions">
              <a v-if="v.kind !== 'manual'" class="gr__btn gr__btn--primary" :href="vehicleHref(v.slug)">{{ props.labels.view }}</a>
              <button class="gr__btn" type="button" @click="openCustom(v.slug)">Comparer avec…</button>
              <button class="gr__btn" type="button" @click="onRemove(v.slug)">{{ props.labels.remove }}</button>
            </div>
          </li>
        </ul>
        <button v-if="garage.length >= 2" class="gr__compare" type="button" @click="startCompare">{{ props.labels.compare }}</button>
      </template>
    </template>
  </section>
</template>

<style scoped>
.gr { max-width: 820px; margin: 0 auto; padding: 2rem 1.5rem 4rem; }
.gr__hero { text-align: center; margin-bottom: 2rem; }
.gr__title { font-family: var(--font-display, serif); font-size: clamp(1.8rem, 5vw, 2.4rem); font-weight: 700; margin: 0 0 0.3rem; color: var(--color-ink, #1c1917); }
.gr__subtitle { color: var(--color-muted, #6b7280); margin: 0; }
.gr__add { display: block; margin: 0 auto 1.5rem; padding: 0.7rem 1.3rem; border-radius: 0.6rem; border: 1.5px dashed var(--color-teal-500, #0f6e56); background: var(--color-teal-50, #e6f4f0); color: var(--color-teal-700, #0a4f3e); font-weight: 600; cursor: pointer; }
.gr__add:hover { background: #d9ede7; }
.gr__form { margin-bottom: 1.5rem; }
.gr__empty { text-align: center; padding: 3rem 1rem; border: 1px dashed var(--color-border, #e5e7eb); border-radius: 1rem; color: var(--color-muted, #6b7280); }
.gr__cta { display: inline-block; margin-top: 1.25rem; padding: 0.75rem 1.4rem; border-radius: 0.6rem; background: var(--color-teal-500, #0f6e56); color: #fff; font-weight: 600; text-decoration: none; }
.gr__cta:hover { background: var(--color-teal-700, #0a4f3e); }
.gr__list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 0.75rem; }
.gr__card { display: flex; align-items: center; justify-content: space-between; gap: 1rem; flex-wrap: wrap; padding: 1rem 1.25rem; border: 1px solid var(--color-border, #e5e7eb); border-radius: 0.75rem; background: var(--color-card, #fff); }
.gr__pick { display: flex; align-items: center; gap: 0.6rem; cursor: pointer; }
.gr__pick input { width: 1.1rem; height: 1.1rem; accent-color: var(--color-teal-500, #0f6e56); }
.gr__card-main { display: flex; flex-direction: column; gap: 0.15rem; }
.gr__name { font-weight: 600; color: var(--color-ink, #1c1917); }
.gr__tco { font-size: var(--text-sm, 0.9rem); color: var(--color-teal-700, #0a4f3e); font-weight: 600; }
.gr__tco small { color: var(--color-muted, #6b7280); font-weight: 500; }
.gr__meta { font-size: var(--text-sm, 0.85rem); color: var(--color-muted, #6b7280); }
.gr__meta--calc { font-style: italic; opacity: 0.8; }
.gr__actions { display: flex; gap: 0.5rem; }
.gr__btn { padding: 0.5rem 0.9rem; border-radius: 0.5rem; border: 1px solid var(--color-border, #e5e7eb); background: #fff; font-weight: 600; font-size: var(--text-sm, 0.85rem); cursor: pointer; text-decoration: none; color: var(--color-ink, #1c1917); }
.gr__btn:hover { border-color: var(--color-teal-500, #0f6e56); }
.gr__btn--primary { background: var(--color-teal-50, #e6f4f0); color: var(--color-teal-700, #0a4f3e); border-color: transparent; }
.gr__compare { display: block; margin: 1.5rem auto 0; padding: 0.75rem 1.4rem; border-radius: 0.6rem; border: 1px solid var(--color-teal-500, #0f6e56); background: #fff; color: var(--color-teal-700, #0a4f3e); font-weight: 600; cursor: pointer; }
.gr__compare:disabled { opacity: 0.5; cursor: not-allowed; }
.cmp__head { display: flex; justify-content: space-between; gap: 1rem; margin-bottom: 1rem; }
.cmp__back { background: none; border: none; color: var(--color-teal-700, #0a4f3e); cursor: pointer; font: inherit; font-size: var(--text-sm, 0.85rem); font-weight: 600; padding: 0.3rem 0; }
.cmp__title { font-family: var(--font-display, serif); font-size: var(--text-2xl, 1.4rem); font-weight: 700; margin: 0 0 0.3rem; }
.cmp__verdict { color: var(--color-teal-700, #0a4f3e); font-weight: 600; margin: 0 0 1.2rem; }
.cmp__scroll { overflow-x: auto; }
.cmp__table { width: 100%; border-collapse: collapse; font-size: var(--text-sm, 0.9rem); min-width: 420px; }
.cmp__table th, .cmp__table td { text-align: left; padding: 0.55rem 0.7rem; border-bottom: 1px solid var(--color-border, #eee); }
.cmp__table thead th { color: var(--color-muted, #6b7280); font-weight: 700; }
.cmp__label { color: var(--color-muted, #6b7280); }
.cmp__win { background: var(--color-teal-50, #e6f4f0); color: var(--color-teal-700, #0a4f3e); font-weight: 700; }
.cmp__info td { color: var(--color-muted, #9ca3af); }
.cmp__h3 { font-family: var(--font-display, serif); font-size: 1.05rem; margin: 1.8rem 0 0.2rem; }
.cmp__sub { font-size: var(--text-sm, 0.8rem); color: var(--color-muted, #6b7280); margin: 0 0 0.6rem; }
.cmp__chart { overflow-x: auto; background: #fafaf7; border-radius: 10px; padding: 10px; }
.cmp__legend { margin-top: 0.5rem; display: flex; flex-wrap: wrap; gap: 0.4rem 1rem; }
.cmp__leg { display: inline-flex; align-items: center; gap: 5px; font-size: 11px; color: var(--color-muted, #6b7280); }
.cmp__sw { width: 10px; height: 10px; border-radius: 2px; display: inline-block; }
.cmp__line { width: 18px; height: 2.5px; display: inline-block; }
.cmp__err { color: #c0392b; font-size: var(--text-sm, 0.85rem); margin: 0.5rem 0; }
.cmp__loading { text-align: center; color: var(--color-muted, #6b7280); padding: 2rem; }
.pick { display: flex; flex-direction: column; margin: 0.5rem 0 1rem; }
.pick__lab { font-size: 11px; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase; color: var(--color-muted, #6b7280); margin: 0.6rem 0 0.25rem; }
.pick__sel { width: 100%; box-sizing: border-box; padding: 0.7rem 0.85rem; border: 1.5px solid var(--color-border, #e5e7eb); border-radius: 0.6rem; font: inherit; font-size: 0.92rem; background: #fff; color: var(--color-ink, #1c1917); cursor: pointer; }
.pick__sel:disabled { opacity: 0.5; cursor: not-allowed; background: var(--color-bg, #faf9f6); }
.pick__ages { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-top: 0.3rem; }
.pick__age { padding: 0.4rem 0.8rem; border-radius: 0.5rem; border: 1px solid var(--color-border, #e5e7eb); background: #fff; font: inherit; font-size: 0.85rem; font-weight: 600; color: var(--color-ink, #1c1917); cursor: pointer; }
.pick__age--on { border-color: var(--color-teal-500, #0f6e56); background: var(--color-teal-50, #e6f4f0); color: var(--color-teal-700, #0a4f3e); }
</style>
