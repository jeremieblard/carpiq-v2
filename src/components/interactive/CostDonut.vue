<script setup lang="ts">
/**
 * CostDonut.vue — Camembert (donut) du coût mensuel (§11.14).
 *
 * Composant PRÉSENTATIONNEL pur : reçoit des segments déjà mis en forme
 * (`tco-breakdown-ui.ts`) et les rend. Algorithme d'arcs porté du V1
 * (v64.0.4 `renderTcoDonutSvg`) : viewBox 220×220, rayon ext. 90 / int. 60,
 * départ à −90°, chemins SVG `A`. Couleurs fournies par l'appelant (palette
 * CarPIQ). Total au centre (police d'affichage), légende avec % + montants,
 * légende sous le donut en mobile.
 */
import { computed } from 'vue';
import type { DonutSegment } from '@/lib/tco-breakdown-ui';

const props = defineProps<{
  segments: DonutSegment[];
  /** Devise affichée ('CHF' ou '€'). */
  currency: string;
  /** Libellé central, défaut « Total/mois ». */
  centerLabel?: string;
  /** Libellé suffixe des montants, défaut « /mois ». */
  perMonthSuffix?: string;
  /** Ligne récap optionnelle (« Coût total annuel : … »). */
  annualNote?: string;
}>();

const CX = 110;
const CY = 110;
const R_OUT = 90;
const R_IN = 60;
const TAU = Math.PI * 2;

/** Segments visibles (montant > 0). */
const visible = computed(() => props.segments.filter((s) => s.monthly > 0));

/** Total = somme des segments visibles (auto-cohérent avec la légende). */
const total = computed(() => visible.value.reduce((acc, s) => acc + s.monthly, 0));

/** Un seul poste → anneau plein (l'algo d'arc dégénère à 360°). */
const isFullRing = computed(() => visible.value.length === 1 && total.value > 0);

interface Arc {
  key: string;
  d: string;
  color: string;
}

/** Chemins d'arcs (donut), port fidèle du V1. */
const arcs = computed<Arc[]>(() => {
  const t = total.value;
  if (t <= 0 || isFullRing.value) return [];
  let cum = -Math.PI / 2;
  return visible.value.map((s) => {
    const angle = (s.monthly / t) * TAU;
    const a0 = cum;
    const a1 = cum + angle;
    cum = a1;
    const x0O = CX + R_OUT * Math.cos(a0);
    const y0O = CY + R_OUT * Math.sin(a0);
    const x1O = CX + R_OUT * Math.cos(a1);
    const y1O = CY + R_OUT * Math.sin(a1);
    const x0I = CX + R_IN * Math.cos(a0);
    const y0I = CY + R_IN * Math.sin(a0);
    const x1I = CX + R_IN * Math.cos(a1);
    const y1I = CY + R_IN * Math.sin(a1);
    const large = angle > Math.PI ? 1 : 0;
    const d =
      `M ${x0O} ${y0O} A ${R_OUT} ${R_OUT} 0 ${large} 1 ${x1O} ${y1O} ` +
      `L ${x1I} ${y1I} A ${R_IN} ${R_IN} 0 ${large} 0 ${x0I} ${y0I} Z`;
    return { key: s.key, d, color: s.color };
  });
});

/** Légende : segments visibles + pourcentage arrondi. */
const legend = computed(() =>
  visible.value.map((s) => ({
    ...s,
    pct: total.value > 0 ? Math.round((s.monthly / total.value) * 100) : 0,
  })),
);

const center = computed(() => props.centerLabel ?? 'Total/mois');
const suffix = computed(() => props.perMonthSuffix ?? '/mois');
const ringColor = computed(() => (isFullRing.value ? visible.value[0].color : 'transparent'));
</script>

<template>
  <div class="cd">
    <div class="cd__donut" role="img" :aria-label="`${center}: ${currency} ${total}`">
      <svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
        <!-- Anneau plein si un seul poste -->
        <circle
          v-if="isFullRing"
          :cx="CX"
          :cy="CY"
          :r="(R_OUT + R_IN) / 2"
          fill="none"
          :stroke="ringColor"
          :stroke-width="R_OUT - R_IN"
        />
        <!-- Arcs -->
        <path
          v-for="a in arcs"
          :key="a.key"
          :d="a.d"
          :fill="a.color"
          stroke="#fff"
          stroke-width="1.5"
        />
        <text :x="CX" :y="CY - 8" text-anchor="middle" class="cd__center-label">{{ center }}</text>
        <text :x="CX" :y="CY + 18" text-anchor="middle" class="cd__center-total">
          {{ currency }} {{ total }}
        </text>
      </svg>
    </div>

    <ul class="cd__legend">
      <li v-for="l in legend" :key="l.key" class="cd__row">
        <span class="cd__pill" :style="{ background: l.color }" aria-hidden="true"></span>
        <span class="cd__label">{{ l.label }}</span>
        <span class="cd__pct">{{ l.pct }}%</span>
        <span class="cd__value">{{ currency }}{{ l.monthly }}<span class="cd__per">{{ suffix }}</span></span>
      </li>
      <li class="cd__row cd__row--total">
        <span class="cd__pill cd__pill--empty" aria-hidden="true"></span>
        <span class="cd__label"><strong>Total</strong></span>
        <span class="cd__pct"></span>
        <span class="cd__value"><strong>{{ currency }}{{ total }}<span class="cd__per">{{ suffix }}</span></strong></span>
      </li>
    </ul>

    <p v-if="annualNote" class="cd__annual">{{ annualNote }}</p>
  </div>
</template>

<style scoped>
.cd {
  display: grid;
  grid-template-columns: minmax(160px, 220px) 1fr;
  gap: 1.5rem;
  align-items: center;
}

.cd__donut {
  width: 100%;
  max-width: 220px;
}
.cd__donut svg {
  width: 100%;
  height: auto;
  display: block;
}

.cd__center-label {
  font-size: 11px;
  fill: var(--color-muted, #6b7280);
  font-family: var(--font-body, system-ui, sans-serif);
}
.cd__center-total {
  font-size: 22px;
  font-weight: 600;
  fill: var(--color-teal-700, #0a5040);
  font-family: var(--font-display, serif);
}

.cd__legend {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}

.cd__row {
  display: grid;
  grid-template-columns: 14px 1fr auto auto;
  align-items: center;
  gap: 0.6rem;
  font-size: var(--text-sm, 0.875rem);
  color: var(--color-ink, #1a1a1a);
}

.cd__pill {
  width: 12px;
  height: 12px;
  border-radius: 3px;
}
.cd__pill--empty {
  background: transparent;
}

.cd__label {
  color: var(--color-ink, #1a1a1a);
}

.cd__pct {
  color: var(--color-muted, #6b7280);
  font-variant-numeric: tabular-nums;
  font-size: 0.78rem;
  background: var(--color-teal-50, #e6f2ee);
  border-radius: 999px;
  padding: 1px 8px;
}

.cd__value {
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.cd__per {
  color: var(--color-muted, #6b7280);
  font-size: 0.72rem;
  margin-left: 1px;
}

.cd__row--total {
  border-top: 1px solid var(--color-border, #e5e7eb);
  padding-top: 0.55rem;
  margin-top: 0.15rem;
}

.cd__annual {
  grid-column: 1 / -1;
  margin: 0.25rem 0 0;
  font-size: 0.8rem;
  color: var(--color-muted, #6b7280);
  font-style: italic;
}

/* Mobile : légende sous le donut (§11.14 responsive). */
@media (max-width: 640px) {
  .cd {
    grid-template-columns: 1fr;
    justify-items: center;
  }
  .cd__legend {
    width: 100%;
    max-width: 360px;
  }
}
</style>
