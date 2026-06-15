<script setup lang="ts">
/**
 * ResultCard — organism (page résultats). Détail et comparaison.
 *
 * Consomme RecResult. Deux blocs :
 *   1. Grille comparative ptComp : une ligne par motorisation (5), avec son coût
 *      mensuel (mo) et son prix d'entrée net (gp). La motorisation `best` est
 *      mise en évidence.
 *   2. Décomposition TCO du véhicule recommandé (bTco) : dépréciation 5 ans,
 *      énergie/an, entretien/an, réparations/an, et le mensuel total.
 *
 * Range : components/interactive/. Libellés i18n en props. Aucune logique de
 * calcul ici : tout vient de RecResult (calculé côté moteur).
 */
import { computed } from 'vue';
import type { RecResult } from '@/lib/recommendation';
import type { Powertrain } from '@/lib/types';

const props = defineProps<{
  result: RecResult;
  labels: {
    powertrains: Record<Powertrain, string>;
    comparisonTitle: string; // « Comparaison par motorisation »
    breakdownTitle: string; // « Détail du coût »
    colPowertrain: string; // « Motorisation »
    colEntryPrice: string; // « Prix d'entrée »
    colMonthly: string; // « Coût mensuel »
    recommendedTag: string; // « Recommandé »
    depr5: string; // « Dépréciation 5 ans »
    energy: string; // « Énergie / an »
    maint: string; // « Entretien / an »
    rep: string; // « Réparations / an »
    monthlyTotal: string; // « Coût mensuel total »
  };
  formatCurrency?: (v: number) => string;
}>();

const fmt = (v: number): string =>
  props.formatCurrency ? props.formatCurrency(v) : `${Math.round(v).toLocaleString()} €`;

const best = computed(() => props.result.best);
const bTco = computed(() => props.result.bTco);
const refCar = computed(() => props.result.refCar);

/** ptComp trié par coût mensuel croissant (le moins cher en haut). */
const rows = computed(() =>
  [...props.result.ptComp].sort((a, b) => a.mo - b.mo),
);

// ── Détail Énergie (§9) : type de motorisation + conso (thermique) / autonomie (EV) ──
const nf1 = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 });

/** Libellé du type de motorisation recommandé (i18n). */
const energyType = computed(() => props.labels.powertrains[best.value]);

/** Métrique : autonomie (EV) ou consommation (thermique/hybride). `null` si absente. */
const energyDetail = computed<string | null>(() => {
  const car = refCar.value;
  if (!car) return null;
  if ((best.value === 'bev' || best.value === 'phev') && car.wltp_range_km) {
    return `${Math.round(car.wltp_range_km)} km`;
  }
  return car.fuel_l_100 ? `${nf1.format(car.fuel_l_100)} L/100 km` : null;
});
</script>

<template>
  <div class="rc">
    <!-- Bloc 1 : grille comparative -->
    <section class="rc__section">
      <h3 class="rc__title">{{ props.labels.comparisonTitle }}</h3>
      <table class="rc__table">
        <thead>
          <tr>
            <th scope="col">{{ props.labels.colPowertrain }}</th>
            <th scope="col" class="rc__num">{{ props.labels.colEntryPrice }}</th>
            <th scope="col" class="rc__num">{{ props.labels.colMonthly }}</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="row in rows"
            :key="row.pt"
            :class="{ 'rc__row--best': row.pt === best }"
          >
            <td>
              <span class="rc__pt-name">{{ props.labels.powertrains[row.pt] }}</span>
              <span v-if="row.pt === best" class="rc__tag">{{ props.labels.recommendedTag }}</span>
            </td>
            <td class="rc__num">{{ fmt(row.gp) }}</td>
            <td class="rc__num rc__num--mo">{{ fmt(row.mo) }}</td>
          </tr>
        </tbody>
      </table>
    </section>

    <!-- Bloc 2 : décomposition TCO du véhicule recommandé -->
    <section class="rc__section">
      <h3 class="rc__title">{{ props.labels.breakdownTitle }}</h3>
      <dl class="rc__breakdown">
        <div class="rc__line">
          <dt>{{ props.labels.depr5 }}</dt>
          <dd>{{ fmt(bTco.depr5) }}</dd>
        </div>
        <div class="rc__line">
          <dt>{{ props.labels.energy }}</dt>
          <dd>
            {{ fmt(bTco.yf) }}
            <span class="rc__energy-detail"
              >{{ energyType }}<template v-if="energyDetail"> · {{ energyDetail }}</template></span
            >
          </dd>
        </div>
        <div class="rc__line">
          <dt>{{ props.labels.maint }}</dt>
          <dd>{{ fmt(bTco.maint) }}</dd>
        </div>
        <div class="rc__line">
          <dt>{{ props.labels.rep }}</dt>
          <dd>{{ fmt(bTco.rep) }}</dd>
        </div>
        <div class="rc__line rc__line--total">
          <dt>{{ props.labels.monthlyTotal }}</dt>
          <dd>{{ fmt(bTco.mo) }}</dd>
        </div>
      </dl>
    </section>
  </div>
</template>

<style scoped>
.rc {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}
.rc__title {
  font-size: 1.05rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  margin: 0 0 0.75rem;
}
.rc__table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9rem;
}
.rc__table th,
.rc__table td {
  padding: 0.7rem 0.75rem;
  text-align: left;
  border-bottom: 1px solid var(--rc-border, #ececf1);
}
.rc__table th {
  font-size: 0.78rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--rc-muted, #6b6b7b);
  font-weight: 600;
}
.rc__num {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
.rc__num--mo {
  font-weight: 700;
}
.rc__row--best {
  background: var(--rc-accent-soft, #eef4ff);
}
.rc__row--best td:first-child {
  border-left: 3px solid var(--rc-accent, #1f6feb);
}
.rc__pt-name {
  font-weight: 600;
}
.rc__tag {
  display: inline-block;
  margin-left: 0.5rem;
  padding: 0.1rem 0.45rem;
  font-size: 0.68rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  color: #fff;
  background: var(--rc-accent, #1f6feb);
  border-radius: 0.4rem;
  vertical-align: middle;
}
.rc__breakdown {
  margin: 0;
}
.rc__line {
  display: flex;
  justify-content: space-between;
  padding: 0.55rem 0;
  border-bottom: 1px solid var(--rc-border, #ececf1);
  font-size: 0.9rem;
}
.rc__line dt {
  color: var(--rc-muted, #4a4a58);
}
.rc__line dd {
  margin: 0;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  text-align: right;
}
.rc__energy-detail {
  display: block;
  margin-top: 0.1rem;
  font-size: 0.78rem;
  font-weight: 500;
  color: var(--rc-muted, #6b6b7b);
}
.rc__line--total {
  border-bottom: none;
  border-top: 2px solid var(--rc-fg, #1a1a24);
  margin-top: 0.25rem;
  padding-top: 0.7rem;
  font-size: 1rem;
}
.rc__line--total dt,
.rc__line--total dd {
  font-weight: 800;
  color: var(--rc-fg, #1a1a24);
}
</style>
