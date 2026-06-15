<script setup lang="ts">
/**
 * TrichotomyCard — une colonne âge de la trichotomie V1 (spec §11.6 réécrite).
 *
 * Une colonne représente UN âge avec sa liste de véhicules. Le label en haut
 * dépend de la position de la colonne dans la fenêtre visible (calculé en
 * amont par `labelForColumn`) :
 *   - 'best_budget'              → badge ✓ MEILLEUR BUDGET, mise en valeur teal
 *   - 'same_category'            → "Même catégorie" (1ère colonne référence)
 *   - 'same_model_lower_price'   → "Même modèle — prix réduit"
 *   - 'segment_upgrade'          → "Plus de voiture — segment supérieur"
 *   - 'more_car'                 → "✓ Plus de voiture pour votre budget"
 *
 * 2026-05-29 — ajustements UX user feedback :
 *   - Filtre pt désactivé par défaut (selectedGroup = null) : la liste affiche
 *     le top 3 toutes motorisations confondues. Cliquer une pill active le
 *     filtre, re-cliquer la pill active le désactive (toggle).
 *   - Sous-titre âge de la colonne ("occasion 7 ans" / "neuf") sous le tag
 *     positionnel — repère explicite de quelle colonne on lit.
 *   - Année effective du véhicule (currentYear - age) à côté du nom.
 */
import { ref, computed, onUnmounted } from 'vue';
import { observeCardView } from '@/lib/tracking/track_v2';
import type {
  AgeColumn,
  TrichotomyOption,
  PowertrainGroup,
  ColumnLabel,
} from '@/lib/trichotomy';

const props = defineProps<{
  column: AgeColumn;
  label: ColumnLabel;
  availableGroups: readonly PowertrainGroup[];
  labels: {
    columnTags: Record<ColumnLabel, string>;
    bestBudgetBadge: string;
    investmentLabel: string;
    savePerMonthTpl: string;
    saveTotalTpl: string;
    alsoTopInTpl: string;
    ageLabels: Record<number, string>;
    /** Libellés longs de l'âge ("neuf", "occasion 2 ans"...) — sous-titre colonne. */
    ageLongLabels: Record<number, string>;
    ptGroupLabels: Record<PowertrainGroup, string>;
    ptGroupEmojis: Record<PowertrainGroup, string>;
    newRefTpl: string;
    perMonth: string;
    allInclusive: string;
    addToGarage: string;
    columnEmpty: string;
    /** §8.3 : bouton déployant les alternatives ({n} = nb de véhicules cachés). */
    seeAlternativesTpl: string;
    hideAlternatives: string;
    argumentsByGroup: Record<PowertrainGroup, readonly string[]>;
    /** Label affiché au-dessus de la liste véhicules quand la colonne est en
     *  fallback budget (= « Hors budget strict — plus proches disponibles : »).
     *  Portage V1 v64.0.4 ligne 26295. */
    outOfStrictBudgetIntro: string;
    /** Sous-label remplaçant « investissement » sur le prix en gros quand la
     *  colonne est en fallback budget. Portage V1 v64.0.4 ligne 26258. */
    outOfStrictBudgetLabel: string;
  };
  formatCurrency?: (v: number) => string;
  selectedId?: string;
  selected?: boolean;
}>();

const emit = defineEmits<{
  (e: 'add-to-garage', vehicleId: string): void;
  (e: 'select-vehicle', vehicleId: string): void;
}>();

const fmt = (v: number): string =>
  props.formatCurrency ? props.formatCurrency(v) : `${Math.round(v).toLocaleString()} €`;

const isHighlighted = computed(() => props.column.isTopColumn);

function hasGroup(g: PowertrainGroup): boolean {
  return !!props.column.byPtGroup[g] && (props.column.byPtGroup[g]?.length ?? 0) > 0;
}

/**
 * Groupe sélectionné par l'utilisateur. `null` = pas de filtre actif (défaut).
 * Permet d'afficher le top 3 toutes motorisations confondues sans filtre,
 * et de filtrer uniquement quand l'user clique explicitement une pill.
 */
const selectedGroup = ref<PowertrainGroup | null>(null);

/**
 * Liste à afficher (max 3) :
 *   - si selectedGroup = null → top 3 du pool étendu, toutes motorisations
 *   - sinon → top 3 du groupe sélectionné
 */
const filteredOptions = computed<TrichotomyOption[]>(() => {
  if (selectedGroup.value === null) {
    return props.column.options.slice(0, 3);
  }
  const list = props.column.byPtGroup[selectedGroup.value] ?? [];
  return list.slice(0, 3);
});

// §8.3 : par défaut on n'affiche que le 1er véhicule ; « Voir N alternatives »
// déploie les suivants (même colonne = même classe d'âge).
const expanded = ref(false);
const hiddenCount = computed(() => Math.max(0, filteredOptions.value.length - 1));
const shownOptions = computed<TrichotomyOption[]>(() =>
  expanded.value ? filteredOptions.value : filteredOptions.value.slice(0, 1),
);

/** Toggle filtre pt : re-cliquer la pill active la désactive (retour à null). */
function selectGroup(g: PowertrainGroup): void {
  if (!hasGroup(g)) return;
  selectedGroup.value = selectedGroup.value === g ? null : g;
}

/** Année effective du véhicule à l'âge de la colonne. Null si non-affichable. */
const CURRENT_YEAR = new Date().getFullYear();
function vehicleYearStr(opt: TrichotomyOption): string | null {
  // Pas d'année sur la colonne « neuf » : l'âge 0 = currentYear est redondant
  // avec le sous-titre « neuf » déjà visible sous le tag de la colonne.
  if (props.column.age === 0) return null;
  // Si le nom commercial contient déjà une année 4 chiffres entre parenthèses
  // (ex : « Kia Niro HEV (2022) »), on garde celle du nom (= millésime de
  // génération du modèle, plus informative que l'année de circulation).
  const name = (opt.vehicle as { name?: string }).name ?? '';
  if (/\(\d{4}/.test(name)) return null;
  // On utilise `effectiveAge` (et pas `column.age`) pour respecter le clamp V1 :
  // un véhicule trop récent pour la colonne demandée affiche son année max
  // possible (ex : MG 5 BEV 2021 en colonne « 10 ans » → affiche 2021, pas 2016).
  return String(CURRENT_YEAR - opt.effectiveAge);
}

function vehicleName(opt: TrichotomyOption): string {
  const v = opt.vehicle as { name?: string; id?: string };
  return v.name || v.id || '';
}

const tagText = computed(() => props.labels.columnTags[props.label] ?? '');

/** Libellé long de l'âge de la colonne ("neuf" / "occasion 7 ans"). */
const ageLongText = computed(
  () => props.labels.ageLongLabels[props.column.age] ?? `${props.column.age} ans`,
);

/** Arguments par groupe motorisation — utilisé pour chaque véhicule listé. */
function argsFor(g: PowertrainGroup): readonly string[] {
  return props.labels.argumentsByGroup[g] ?? [];
}

/* ── Tracking vehicle_card_viewed (spec A1) ────────────────────────────────
 * Une carte = un véhicule affiché dans la colonne. On observe chaque <li> une
 * seule fois (guard par id). card_class = âge de la colonne. */
const cardClass = computed(() => (props.column.age === 0 ? 'neuf' : `${props.column.age}_ans`));
const _observedIds = new Set<string>();
const _cardStops: Array<() => void> = [];
function registerCard(el: Element | null, opt: TrichotomyOption, index: number): void {
  if (!el) return;
  const id = (opt.vehicle as { id?: string }).id;
  if (!id || _observedIds.has(id)) return;
  _observedIds.add(id);
  _cardStops.push(
    observeCardView(el, {
      vehicle_id: id,
      position_in_list: index,
      card_class: cardClass.value,
      is_recommended: props.column.isTopColumn,
    }),
  );
}
onUnmounted(() => {
  _cardStops.forEach((stop) => stop());
});
</script>

<template>
  <article class="tc" :class="{ 'tc--highlighted': isHighlighted, 'tc--selected': props.selected }">
    <!-- Header — badge si highlighted, sinon tag positionnel -->
    <header class="tc__head">
      <p v-if="isHighlighted && !column.isFallback" class="tc__badge" aria-label="Recommandation principale">
        ✓ {{ labels.bestBudgetBadge }}
      </p>
      <p v-else class="tc__tag">{{ tagText }}</p>
      <!-- Sous-titre âge de la colonne — repère explicite (neuf / occasion 2 ans / ...) -->
      <p class="tc__age">{{ ageLongText }}</p>
    </header>

    <!-- Colonne vide : top null = aucun véhicule -->
    <div v-if="!column.top" class="tc__empty">
      <p class="tc__empty-text">{{ labels.columnEmpty }}</p>
    </div>

    <template v-else>
      <!-- Bloc « investissement / économisé vs neuf » retiré (demande Jeremie
           2026-06-08) : faisait doublon avec le prix/mensualité du 1ᵉʳ modèle. -->

      <!-- Filtres motorisation E/H/T — optionnels (aucun actif par défaut) -->
      <div class="tc__pt-filters" role="tablist">
        <button
          v-for="g in availableGroups"
          :key="g"
          type="button"
          class="tc__pt-pill"
          :class="{
            'tc__pt-pill--active': g === selectedGroup,
            'tc__pt-pill--disabled': !hasGroup(g),
          }"
          :disabled="!hasGroup(g)"
          :aria-pressed="g === selectedGroup"
          @click="selectGroup(g)"
        >
          <span aria-hidden="true">{{ labels.ptGroupEmojis[g] }}</span>
          <span>{{ labels.ptGroupLabels[g] }}</span>
        </button>
      </div>

      <!-- Liste de véhicules : top 3 (toutes pt confondues si pas de filtre) -->
      <!-- V1 align : intro « Hors budget strict — plus proches disponibles : »
           si la colonne est en fallback budget (V1 v64.0.4 ligne 26295). -->
      <p v-if="column.isFallback && filteredOptions.length > 0" class="tc__fallback-intro">
        {{ labels.outOfStrictBudgetIntro }}
      </p>
      <ul v-if="filteredOptions.length > 0" class="tc__vehicles">
        <li
          v-for="(opt, i) in shownOptions"
          :key="opt.vehicle.id || i"
          :ref="(el) => registerCard(el as Element | null, opt, i)"
          class="tc__vehicle"
          :class="{ 'tc__vehicle--first': i === 0, 'tc__vehicle--selected': props.selectedId !== undefined && opt.vehicle.id === props.selectedId }"
          @click="emit('select-vehicle', opt.vehicle.id || '')"
        >
          <div class="tc__v-head">
            <p class="tc__v-name">
              <span class="tc__v-emoji" aria-hidden="true">{{ labels.ptGroupEmojis[opt.ptGroup] }}</span>
              {{ vehicleName(opt) }}
              <span v-if="vehicleYearStr(opt)" class="tc__v-year">({{ vehicleYearStr(opt) }})</span>
            </p>
          </div>
          <p class="tc__v-price">
            <span class="tc__v-price-main">{{ fmt(opt.purchaseP) }}</span>
            <span v-if="opt.newP > opt.purchaseP + 100" class="tc__v-price-new">
              {{ labels.newRefTpl.replace('{price}', fmt(opt.newP)) }}
            </span>
          </p>

          <ul v-if="argsFor(opt.ptGroup).length" class="tc__args">
            <li v-for="(arg, j) in argsFor(opt.ptGroup)" :key="j" class="tc__arg">
              <span class="tc__arg-tick" aria-hidden="true">✓</span> {{ arg }}
            </li>
          </ul>

          <p class="tc__v-mo">
            <span class="tc__v-mo-num">{{ fmt(opt.mo) }}</span>
            <span class="tc__v-mo-unit">{{ labels.perMonth }}</span>
            <span class="tc__v-mo-legend">· {{ labels.allInclusive }}</span>
          </p>

          <button
            type="button"
            class="tc__cta"
            @click="emit('add-to-garage', opt.vehicle.id || '')"
          >
            + {{ labels.addToGarage }}
          </button>
        </li>
      </ul>
      <button
        v-if="hiddenCount > 0"
        type="button"
        class="tc__alts"
        @click="expanded = !expanded"
      >
        {{ expanded ? labels.hideAlternatives : labels.seeAlternativesTpl.replace('{n}', String(hiddenCount)) }}
      </button>
    </template>
  </article>
</template>

<style scoped>
.tc {
  background: #fff;
  border: 1.5px solid var(--color-border, #e5e7eb);
  border-radius: var(--radius-lg, 0.75rem);
  padding: 1.25rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  transition: border-color 0.18s ease, box-shadow 0.18s ease;
}
.tc:hover {
  border-color: var(--color-teal-300, #5fb098);
}

.tc--highlighted {
  border: 2px solid var(--color-teal-600, #0d6650);
  padding: 1.15rem 0.9rem;
  background: linear-gradient(180deg, #fff 0%, var(--color-teal-50, #e6f2ee) 100%);
  box-shadow: 0 4px 18px rgba(15, 76, 74, 0.16);
}

.tc__head {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
}
.tc__tag {
  margin: 0;
  font-family: var(--font-display, serif);
  font-size: 0.74rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.10em;
  color: var(--color-muted, #6b7280);
  text-align: center;
}
.tc__badge {
  margin: 0;
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.3rem 0.8rem;
  background: var(--color-teal-600, #0d6650);
  color: #fff;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
/* Sous-titre âge — sous le tag, en italic muted pour ne pas surcharger */
.tc__age {
  margin: 0;
  font-size: 0.78rem;
  color: var(--color-muted, #6b7280);
  font-style: italic;
  text-align: center;
}
.tc--highlighted .tc__age {
  color: var(--color-teal-700, #0a5040);
  font-weight: 500;
  font-style: normal;
}
.tc__subtag {
  margin: 0;
  font-size: 0.7rem;
  color: var(--color-muted, #6b7280);
  font-style: italic;
  text-align: center;
}

.tc__empty {
  padding: 1.5rem 0.5rem;
  text-align: center;
}
.tc__empty-text {
  margin: 0;
  color: var(--color-muted, #6b7280);
  font-style: italic;
  font-size: var(--text-sm, 0.875rem);
}

.tc__invest {
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}
.tc__invest-amount {
  margin: 0;
  font-family: var(--font-display, serif);
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--color-ink, #1a1a1a);
  font-variant-numeric: tabular-nums;
  line-height: 1.1;
}
.tc__invest-label {
  margin: 0;
  font-size: var(--text-sm, 0.875rem);
  color: var(--color-muted, #6b7280);
}
/* Style fallback budget (V1 align v64.0.4) — couleur ambre discrète pour
   signaler que les véhicules sont au-dessus du budget strict, sans alarmer. */
.tc__invest--fallback .tc__invest-amount {
  color: var(--color-amber-700, #b45309);
}
.tc__invest--fallback .tc__invest-label {
  color: var(--color-amber-700, #b45309);
  font-style: italic;
}
.tc__invest-approx {
  font-weight: 400;
  margin-right: 0.05em;
}
.tc__fallback-intro {
  margin: 0 0 0.5rem;
  font-size: 0.75rem;
  font-style: italic;
  color: var(--color-amber-700, #b45309);
  line-height: 1.3;
  padding: 0.25rem 0;
}
.tc__save-total {
  margin: 0.4rem 0 0;
  font-size: 0.85rem;
  color: var(--color-teal-700, #0a5040);
  font-weight: 500;
}
.tc__save-mo {
  margin: 0.1rem 0 0;
  font-size: 0.85rem;
  color: var(--color-teal-700, #0a5040);
  font-weight: 500;
  font-variant-numeric: tabular-nums;
}
.tc__also-top {
  margin: 0.4rem 0 0;
  font-size: 0.75rem;
  color: var(--color-muted, #6b7280);
  font-style: italic;
}

.tc__pt-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  justify-content: center;
  padding-top: 0.4rem;
  border-top: 1px solid var(--color-border, #e5e7eb);
}
.tc__pt-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  min-height: 32px;
  padding: 0.3rem 0.65rem;
  font-size: 0.78rem;
  font-weight: 500;
  background: #fff;
  color: var(--color-muted, #6b7280);
  border: 1.5px solid var(--color-border, #e5e7eb);
  border-radius: 999px;
  cursor: pointer;
  font-family: inherit;
  transition: all 0.15s ease;
}
.tc__pt-pill:hover:not(:disabled) {
  border-color: var(--color-teal-300, #5fb098);
}
.tc__pt-pill--active {
  background: var(--color-teal-50, #e6f2ee);
  border-color: var(--color-teal-500, #0f6e56);
  color: var(--color-teal-700, #0a5040);
  font-weight: 600;
}
.tc__pt-pill--disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.tc__vehicles {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.tc__vehicle {
  background: var(--color-bg-subtle, #fafafa);
  border-radius: var(--radius-md, 0.5rem);
  padding: 0.7rem 0.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  border-left: 2px solid transparent;
}
.tc--highlighted .tc__vehicle {
  background: #fff;
}
.tc__vehicle--first {
  border-left-color: var(--color-teal-500, #0f6e56);
}

.tc__v-head { display: flex; justify-content: space-between; }
.tc__v-name {
  margin: 0;
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--color-ink, #1a1a1a);
  line-height: 1.3;
}
.tc__v-emoji { font-size: 0.95em; margin-right: 0.2rem; }
/* Année du véhicule à droite du nom, en muted régulier */
.tc__v-year {
  font-weight: 400;
  color: var(--color-muted, #6b7280);
  font-size: 0.85em;
  margin-left: 0.25rem;
}
.tc__v-price {
  margin: 0;
  display: flex;
  align-items: baseline;
  gap: 0.4rem;
  flex-wrap: wrap;
}
.tc__v-price-main {
  font-family: var(--font-display, serif);
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--color-ink, #1a1a1a);
  font-variant-numeric: tabular-nums;
}
.tc__v-price-new {
  font-size: 0.72rem;
  color: var(--color-muted, #6b7280);
  font-style: italic;
}

.tc__args { list-style: none; margin: 0.2rem 0; padding: 0; }
.tc__arg {
  display: flex;
  gap: 0.3rem;
  font-size: 0.78rem;
  color: var(--color-ink, #1a1a1a);
  line-height: 1.4;
}
.tc__arg-tick {
  color: var(--color-teal-600, #0d6650);
  font-weight: 700;
  flex-shrink: 0;
}

.tc__v-mo {
  margin: 0.2rem 0 0;
  display: flex;
  align-items: baseline;
  gap: 0.3rem;
  flex-wrap: wrap;
}
.tc__v-mo-num {
  font-family: var(--font-display, serif);
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--color-teal-700, #0a5040);
  font-variant-numeric: tabular-nums;
}
.tc__v-mo-unit { font-size: 0.78rem; color: var(--color-muted, #6b7280); }
.tc__v-mo-legend { font-size: 0.72rem; color: var(--color-muted, #6b7280); font-style: italic; }

.tc__cta {
  margin-top: 0.35rem;
  min-height: 34px;
  padding: 0.4rem 0.7rem;
  background: transparent;
  color: var(--color-teal-700, #0a5040);
  border: 1.5px solid var(--color-teal-500, #0f6e56);
  border-radius: var(--radius-md, 0.5rem);
  font-family: inherit;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}
.tc__cta:hover {
  background: var(--color-teal-500, #0f6e56);
  color: #fff;
}
.tc__cta:focus-visible {
  outline: 2px solid var(--color-teal-500, #0f6e56);
  outline-offset: 2px;
}
.tc__alts {
  align-self: flex-start;
  margin-top: 0.25rem;
  padding: 0.3rem 0;
  background: none;
  border: none;
  cursor: pointer;
  font-family: inherit;
  font-size: var(--text-sm, 0.8125rem);
  color: var(--color-teal-700, #0a4a3a);
  text-decoration: underline;
  text-underline-offset: 2px;
}
.tc__alts:hover { color: var(--color-teal-600, #0d5c48); }

.tc__vehicle {
  cursor: pointer;
}
.tc__vehicle--selected {
  border-left-color: var(--color-teal-600, #0d6650);
  border-left-width: 4px;
}
.tc--selected {
  border-color: var(--color-teal-600, #0d6650);
  border-width: 2px;
  background: var(--color-teal-50, #e6f2ee);
}
</style>
