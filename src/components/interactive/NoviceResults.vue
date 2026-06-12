<script setup lang="ts">
/**
 * NoviceResults — page de résultats novice (spec annexe A §14.10).
 *
 * 3 options de NIVEAU ÉGAL sur l'axe d'arbitrage déterminé par le profil
 * (novice-axis.ts). Pas de reco principale + alternatives : la card centrale
 * porte un marqueur DISCRET « Notre recommandation » (§14.10.3).
 *
 * Sections §14.10.3 :
 *   - 3 cards égales (axe adaptatif)
 *   - « Comprendre votre coût » : camembert (CostDonut) 4 postes novice pour la
 *     recommandation centrale + lien annonces marché sous le donut (§11.14/§11.15)
 *   - « Comment nous avons choisi » : récap réponses + raisonnement (prop, construit
 *     en amont comme le sous-titre)
 *   - Porte « Voir l'analyse détaillée » → trichotomie (§11), actions secondaires
 *
 * Données : $noviceAxisResults (options), $scoringStateRef + $country (breakdown
 * coût et marché). Le breakdown réutilise le MÊME calcul que le « tout compris »
 * affiché (scoring.ts), donc la somme des postes = le mensuel de la card.
 */
import { computed, ref } from 'vue';
import { useStore } from '@nanostores/vue';
import { $noviceAxisResults } from '@/stores/recommend';
import { $scoringStateRef, $country } from '@/stores/parcours';
import { monthlyBreakdownSafe } from '@/lib/scoring';
import { noviceSegments } from '@/lib/tco-breakdown-ui';
import type { DonutSegment } from '@/lib/tco-breakdown-ui';
import { getMarketSearchUrl, getMarketLabel } from '@/lib/market-links';
import type { PowertrainGroup } from '@/lib/trichotomy';
import type { Vehicle, Country } from '@/lib/types';
import ResultCostPanel from './ResultCostPanel.vue';

const props = defineProps<{
  /** Titre pédagogique adaptatif (« Voici 3 options qui correspondent… »). */
  heading: string;
  /** Sous-titre récapitulatif (« Pour [usage] avec [famille]… »). */
  subtitle: string;
  /** URL du bandeau hero (astro:assets .src). */
  bannerSrc: string;
  labels: {
    /** labelKey d'option (issu de novice-axis) → texte résolu. */
    optionLabels: Record<string, string>;
    /** Marqueur discret sur la card centrale. */
    recommendedMarker: string;
    perMonth: string; // « /mois »
    allInclusive: string; // « tout compris »
    choose: string; // « Ajouter au garage »
    emptyOption: string; // texte si aucune option à cette fourchette
    /** Libellé sous le prix d'achat. Ex « à l'achat ». */
    atPurchase: string;
    ptGroupEmojis: Record<PowertrainGroup, string>;
    /** 1-3 arguments par groupe de motorisation (✓). */
    argumentsByGroup: Record<PowertrainGroup, readonly string[]>;
    /** §14.10.3 — Section « Comprendre votre coût ». */
    costTitle?: string;
    /** Libellés des 4 postes novice du camembert (§11.14). */
    costLabels?: {
      perteValeur: string;
      energie: string;
      entretienReparations: string;
      assuranceTaxes: string;
    };
    /** Bouton annonces sur les cards (« Voir les annonces »). */
    viewListings?: string;
    /** §14.10.3 — Porte vers la profondeur. */
    viewDetailed?: { label: string; sub: string };
    /** §14.10.3 — Actions secondaires. */
    modifyCriteria?: string;
    share?: string;
  };
  /** §14.10.3 — « Comment nous avons choisi » (construit en amont, comme subtitle). */
  reasoning?: {
    answersTitle: string; // « Vos réponses : »
    answers: { context: string; value: string }[]; // [{context:"Utilisation", value:"Régulièrement"}, …]
    rationaleTitle: string; // « Notre raisonnement : »
    rationale: string; // texte conversationnel personnalisé
  } | null;
  formatCurrency?: (v: number) => string;
}>();

const emit = defineEmits<{
  (e: 'choose', vehicleId: string): void;
  (e: 'viewDetailed', vehicleId: string): void;
  (e: 'modifyCriteria'): void;
  (e: 'share'): void;
}>();

const results = useStore($noviceAxisResults);
const country = useStore($country);
const stRef = useStore($scoringStateRef);

const fmt = (v: number): string =>
  props.formatCurrency ? props.formatCurrency(v) : `${Math.round(v).toLocaleString()} €`;

/** Devise du donut (CHF en Suisse, € ailleurs). */
const currency = computed(() => (country.value === 'ch' ? 'CHF' : '€'));

/** displayName = « Marque Modèle… » → on retire le 1er mot (la marque) pour le marché. */
function modelForMarket(displayName: string, fallback: string): string {
  const parts = (displayName || fallback || '').trim().split(/\s+/);
  return parts.length > 1 ? parts.slice(1).join(' ') : displayName || fallback;
}

/** URL annonces marché pré-filtrée pour une option (ou null si pays non couvert). */
function marketUrlFor(o: unknown): string | null {
  if (!o) return null;
  const opt = o as {
    vehicle?: { brand?: string; name?: string };
    displayName?: string;
    modelYear?: number;
    net?: number;
  };
  const net = typeof opt.net === 'number' ? opt.net : 0;
  const link = getMarketSearchUrl(
    {
      brand: opt.vehicle?.brand ?? '',
      model: modelForMarket(opt.displayName ?? '', opt.vehicle?.name ?? ''),
      year: opt.modelYear,
      priceFrom: net > 0 ? Math.round(net * 0.85) : undefined,
      priceTo: net > 0 ? Math.round(net * 1.15) : undefined,
    },
    country.value,
  );
  return link?.url ?? null;
}

/** Card sélectionnée pour le détail de coût (défaut centre). Sélectionner
 * n'ajoute PAS au garage — c'est uniquement pour observer le breakdown (§14.10). */
const selectedSlot = ref<'left' | 'center' | 'right'>('center');

/** Breakdown mensuel d'une option (réutilise le calcul du « tout compris »). */
function breakdownFor(o: unknown) {
  const opt = o as { vehicle?: Vehicle; effectiveAge?: number } | null | undefined;
  if (!opt || !opt.vehicle) return null;
  return monthlyBreakdownSafe(opt.vehicle, opt.effectiveAge ?? 0, stRef.value, country.value as Country);
}

/** Vue d'affichage prête à rendre (résout libellés, emoji, arguments, lien marché). */
const cards = computed(() =>
  (results.value ?? []).map((r) => {
    const o = r.option;
    const v = o?.vehicle as { id?: string } | undefined;
    const grp = o?.ptGroup;
    // « tout compris » = total du breakdown (incl. assurance + taxes) → identique au camembert.
    const bd = breakdownFor(o);
    const total = bd && bd.total > 0 ? bd.total : (o?.mo ?? 0);
    return {
      slot: r.slot,
      isCenter: r.slot === 'center',
      axisLabel: props.labels.optionLabels[r.labelKey] ?? r.labelKey,
      empty: !o,
      vehicleId: v?.id ?? '',
      name: o ? `${o.displayName} (${o.modelYear})` : '',
      emoji: grp ? (props.labels.ptGroupEmojis[grp] ?? '') : '',
      fuelLabel: o?.fuelLabel ?? '',
      monthly: o ? fmt(total) : '',
      price: o ? fmt(o.net) : '', // prix d'achat net du véhicule proposé
      args: grp ? (props.labels.argumentsByGroup[grp] ?? []).slice(0, 3) : [],
      marketUrl: marketUrlFor(o),
    };
  }),
);

/** Résultat/option SÉLECTIONNÉ (défaut centre) pour le détail de coût. */
const selectedResult = computed(
  () => (results.value ?? []).find((r) => r.slot === selectedSlot.value) ?? null,
);
const selectedOption = computed(() => selectedResult.value?.option ?? null);
const selectedAxisLabel = computed(() =>
  selectedResult.value ? (props.labels.optionLabels[selectedResult.value.labelKey] ?? '') : '',
);

/** Segments du camembert pour l'option SÉLECTIONNÉE (mise à jour interactive §11.14). */
const selectedSegments = computed<DonutSegment[]>(() => {
  const o = selectedOption.value as { vehicle?: Vehicle; effectiveAge?: number } | null;
  if (!o || !o.vehicle || !props.labels.costLabels) return [];
  const b = monthlyBreakdownSafe(o.vehicle, o.effectiveAge ?? 0, stRef.value, country.value as Country);
  return noviceSegments(b, props.labels.costLabels);
});

const selectedMarketUrl = computed(() => marketUrlFor(selectedOption.value));
const selectedMarketLabel = computed(() => getMarketLabel(country.value) ?? '');

/** id du véhicule sélectionné (cible du bouton « Ajouter au garage » sous le donut). */
const selectedVehicleId = computed(() => {
  const o = selectedOption.value as { vehicle?: { id?: string } } | null;
  return o?.vehicle?.id ?? '';
});
</script>

<template>
  <section class="nr">
    <header class="nr__hero">
      <h1 class="nr__title">{{ props.heading }}</h1>
      <p v-if="props.subtitle" class="nr__subtitle">{{ props.subtitle }}</p>
    </header>

    <div class="nr__grid">
      <article
        v-for="(c, i) in cards"
        :key="i"
        class="nr__card"
        :class="{ 'nr__card--center': c.isCenter, 'nr__card--selected': c.slot === selectedSlot }"
        @click="selectedSlot = c.slot"
      >
        <span v-if="c.isCenter" class="nr__marker">{{ props.labels.recommendedMarker }}</span>
        <p class="nr__axis">{{ c.axisLabel }}</p>

        <template v-if="!c.empty">
          <p class="nr__name">
            <span v-if="c.emoji" class="nr__emoji" aria-hidden="true">{{ c.emoji }}</span>
            {{ c.name }}
          </p>
          <p v-if="c.fuelLabel" class="nr__fuel">{{ c.fuelLabel }}</p>

          <p class="nr__price">
            <strong class="nr__mo">{{ c.monthly }}</strong>
            <span class="nr__permonth">{{ props.labels.perMonth }}</span>
            <span class="nr__allin">{{ props.labels.allInclusive }}</span>
          </p>
          <p class="nr__purchase">{{ c.price }} <span class="nr__purchase-lbl">{{ props.labels.atPurchase }}</span></p>

          <ul class="nr__args">
            <li v-for="(a, j) in c.args" :key="j" class="nr__arg">
              <span class="nr__check" aria-hidden="true">✓</span>{{ a }}
            </li>
          </ul>

        </template>

        <p v-else class="nr__empty">{{ props.labels.emptyOption }}</p>
      </article>
    </div>

    <!-- Éditeur de critères inline (injecté par le parent) — parité avec le technique :
         cards -> modifier mes critères -> camembert. -->
    <slot name="editor" />

    <!-- §14.10.3 — Comprendre votre coût (panneau PARTAGÉ avec la page standard) -->
    <ResultCostPanel
      v-if="props.labels.costTitle"
      :segments="selectedSegments"
      :currency="currency"
      :cost-title="props.labels.costTitle"
      :cost-for="selectedAxisLabel"
      :vehicle-id="selectedVehicleId"
      :market-url="selectedMarketUrl"
      :market-label="selectedMarketLabel"
      :labels="{
        addToGarage: props.labels.choose,
        viewListings: props.labels.viewListings ?? '',
        viewDetailed: props.labels.viewDetailed?.label ?? '',
        viewDetailedSub: props.labels.viewDetailed?.sub,
      }"
      @add-to-garage="emit('choose', $event)"
      @view-detailed="emit('viewDetailed', selectedVehicleId)"
    />

    <!-- §14.10.3 — Comment nous avons choisi -->
    <section v-if="props.reasoning" class="nr__why">
      <h2 class="nr__section-title">{{ props.reasoning.answersTitle }}</h2>
      <ul class="nr__why-answers">
        <li v-for="(a, i) in props.reasoning.answers" :key="i" class="nr__why-answer">
          <span class="nr__check" aria-hidden="true">✓</span><span class="nr__why-ctx">{{ a.context }}</span>{{ a.value }}
        </li>
      </ul>
      <p class="nr__why-rationale">
        <strong>{{ props.reasoning.rationaleTitle }}</strong> {{ props.reasoning.rationale }}
      </p>
    </section>

    <!-- §14.10.3 — Le bouton « Voir l'analyse » est maintenant dans ResultCostPanel ci-dessus -->

    <!-- §14.10.3 — Actions secondaires -->
    <div v-if="props.labels.modifyCriteria || props.labels.share" class="nr__secondary">
      <button v-if="props.labels.modifyCriteria" type="button" class="nr__sec-btn" @click="emit('modifyCriteria')">
        {{ props.labels.modifyCriteria }}
      </button>
      <button v-if="props.labels.share" type="button" class="nr__sec-btn" @click="emit('share')">
        {{ props.labels.share }}
      </button>
    </div>
  </section>
</template>

<style scoped>
.nr {
  max-width: 1200px;
  margin: 0 auto;
}
.nr__hero {
  text-align: center;
  padding: 2.5rem 1rem 2rem;
}
.nr__banner {
  display: block;
  /* Full-width : sort de l'encart 1200px (cible refonte bandeaux) */
  width: 100vw;
  margin-left: 50%;
  transform: translateX(-50%);
  height: 220px;
  max-height: 300px;
  object-fit: cover;
  border-radius: 0;
  margin-bottom: 1.5rem;
}
@media (min-width: 1024px) {
  .nr__banner { height: 300px; }
}
.nr__title {
  margin: 0 0 0.5rem;
  font-family: var(--font-display, serif);
  font-size: clamp(1.5rem, 3.5vw, 2.25rem);
  font-weight: 600;
  color: var(--color-ink, #1a1a1a);
  letter-spacing: -0.015em;
  line-height: 1.2;
}
.nr__subtitle {
  color: var(--color-muted, #6b7280);
  margin: 0.5rem 0 0;
}
.nr__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}
@media (min-width: 768px) {
  .nr__grid { grid-template-columns: repeat(3, 1fr); }
}
.nr__card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1.25rem;
  border: 1px solid var(--color-border, #e5e7eb);
  border-radius: var(--radius-lg, 0.75rem);
  background: var(--color-card, #fff);
  cursor: pointer;
}
.nr__card--selected {
  border-color: var(--color-teal-500, #0f6e56);
  box-shadow: 0 0 0 2px var(--color-teal-100, #cde9e0) inset;
}
.nr__cost-for {
  font-size: var(--text-sm, 0.875rem);
  color: var(--color-muted, #6b7280);
  font-style: italic;
  font-family: var(--font-body, system-ui, sans-serif);
}
.nr__cost-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-top: 1rem;
}
/* Centre = marqueur DISCRET, pas de mise en valeur écrasante (§14.10.3). */
.nr__card--center {
  border-color: var(--color-teal-300, #5fb098);
}
.nr__marker {
  align-self: flex-start;
  font-size: var(--text-xs, 0.75rem);
  color: var(--color-amber-700, #b45309); /* amber, pas teal foncé (§14.10.4) */
  background: var(--color-amber-50, #fdf3e7);
  padding: 0.125rem 0.5rem;
  border-radius: 999px;
}
.nr__axis {
  font-family: var(--font-display, serif);
  font-size: var(--text-lg, 1.125rem);
  color: var(--color-ink, #1a1a1a);
  margin: 0;
}
.nr__purchase {
  font-size: var(--text-sm, 0.8125rem);
  color: var(--color-ink, #1a1a1a);
  font-weight: 600;
  margin: -0.25rem 0 0.25rem;
}
.nr__purchase-lbl {
  color: var(--color-muted, #6b7280);
  font-weight: 400;
}
.nr__name {
  font-weight: 600;
  color: var(--color-ink, #1a1a1a);
  margin: 0.25rem 0 0;
}
.nr__fuel {
  font-size: var(--text-sm, 0.8125rem);
  color: var(--color-muted, #6b7280);
  margin: 0;
}
.nr__price {
  margin: 0.5rem 0;
}
.nr__mo {
  font-size: var(--text-2xl, 1.5rem);
  color: var(--color-ink, #1a1a1a);
}
.nr__permonth {
  color: var(--color-muted, #6b7280);
}
.nr__allin {
  display: block;
  font-size: var(--text-xs, 0.75rem);
  color: var(--color-muted, #6b7280);
}
.nr__args {
  list-style: none;
  padding: 0;
  margin: 0.25rem 0;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}
.nr__arg {
  font-size: var(--text-sm, 0.875rem);
  color: var(--color-ink, #1a1a1a);
}
.nr__check {
  color: var(--color-teal-600, #0d5c48);
  margin-right: 0.375rem;
}
.nr__choose {
  padding: 0.625rem 1rem;
  border: 1px solid var(--color-teal-500, #0f6e56);
  border-radius: var(--radius-md, 0.5rem);
  background: var(--color-teal-500, #0f6e56);
  color: #fff;
  font-weight: 600;
  cursor: pointer;
}
.nr__choose:hover {
  background: var(--color-teal-600, #0d5c48);
}
/* §11.15 — bouton annonces secondaire, style outline teal. */
.nr__listings {
  text-align: center;
  padding: 0.5rem 1rem;
  border: 1px solid var(--color-teal-500, #0f6e56);
  border-radius: var(--radius-md, 0.5rem);
  background: transparent;
  color: var(--color-teal-700, #0a5040);
  font-weight: 600;
  font-size: var(--text-sm, 0.875rem);
  text-decoration: none;
}
.nr__listings:hover {
  background: var(--color-teal-50, #e6f2ee);
}
.nr__empty {
  color: var(--color-muted, #6b7280);
  font-size: var(--text-sm, 0.875rem);
}

/* §14.10.3 — Sections pédagogiques sous les cards */
.nr__section-title {
  font-family: var(--font-display, serif);
  font-size: var(--text-xl, 1.25rem);
  color: var(--color-ink, #1a1a1a);
  margin: 0 0 1rem;
}
.nr__cost,
.nr__why {
  margin-top: 2rem;
  padding: 1.5rem;
  border: 1px solid var(--color-border, #e5e7eb);
  border-radius: var(--radius-lg, 0.75rem);
  background: var(--color-card, #fff);
}
/* §11.15 — lien marché discret sous le camembert */
.nr__market-under {
  display: inline-block;
  margin-top: 1rem;
  font-size: var(--text-sm, 0.875rem);
  color: var(--color-teal-700, #0a5040);
  text-decoration: none;
}
.nr__market-under:hover {
  text-decoration: underline;
}
.nr__why-ctx {
  color: var(--color-muted, #6b7280);
  font-weight: 600;
}
.nr__why-ctx::after {
  content: ' · ';
  font-weight: 400;
}
.nr__why-answers {
  list-style: none;
  padding: 0;
  margin: 0 0 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}
.nr__why-answer {
  color: var(--color-ink, #1a1a1a);
}
.nr__why-rationale {
  color: var(--color-ink, #1a1a1a);
  font-style: italic;
  margin: 0;
}
.nr__depth {
  margin-top: 2rem;
  text-align: center;
}
.nr__depth-btn {
  padding: 0.625rem 1.25rem;
  border: 1px solid var(--color-teal-500, #0f6e56);
  border-radius: var(--radius-md, 0.5rem);
  background: transparent;
  color: var(--color-teal-700, #0a5040);
  font-weight: 600;
  cursor: pointer;
}
.nr__depth-btn:hover {
  background: var(--color-teal-50, #e6f2ee);
}
.nr__depth-sub {
  font-size: var(--text-sm, 0.875rem);
  color: var(--color-muted, #6b7280);
  margin: 0.5rem 0 0;
}
.nr__secondary {
  margin: 2rem 0 1rem;
  display: flex;
  gap: 1rem;
  justify-content: center;
}
.nr__sec-btn {
  padding: 0.5rem 1rem;
  border: none;
  background: transparent;
  color: var(--color-muted, #6b7280);
  font-size: var(--text-sm, 0.875rem);
  text-decoration: underline;
  cursor: pointer;
}
.nr__sec-btn:hover {
  color: var(--color-ink, #1a1a1a);
}
</style>
