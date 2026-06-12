// src/lib/compareVisuals.ts
// ─────────────────────────────────────────────────────────────────────────────
// Visuels de la comparaison garage (§13/§20) — port fidèle de V1 :
//   - costBarsSvg     : _renderCompareSection4 (barres empilées des postes)
//   - decoteCurveSvg  : _renderCompareSection5 (courbes de valeur résiduelle)
//
// Fonctions PURES renvoyant une chaîne SVG (comme V1, qui construisait le SVG
// en string). Le composant Vue les injecte via v-html. Aucune dépendance moteur.
// ─────────────────────────────────────────────────────────────────────────────

/** Palette véhicules (V1 _COMPARE_COLORS). Jusqu'à 4. */
export const COMPARE_COLORS = ['#147763', '#E9921A', '#5DADE2', '#9B59B6'] as const;

/** Postes de coût (couleurs/labels V1, section 4). */
export const COST_COMPONENTS = [
  { key: 'dep', color: '#147763', label: 'Dépréciation' },
  { key: 'fuel', color: '#E9921A', label: 'Carburant' },
  { key: 'maint', color: '#5DADE2', label: 'Entretien' },
  { key: 'ins', color: '#9B59B6', label: 'Assurance' },
  { key: 'tax', color: '#7F8C8D', label: 'Taxes' },
] as const;

/** Décomposition mensuelle (sortie moteur) → 5 postes V1. */
export interface CostBreakdown {
  depr: number;
  energy: number;
  maint: number;
  rep: number;
  ins: number;
  tax: number;
}

export interface CostBarsVehicle {
  name: string;
  breakdown: CostBreakdown;
  monthly: number;
  currency: string;
}

const esc = (s: string): string =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Mappe les 6 postes moteur vers les 5 buckets V1 (maint = maint + rep). */
function toBuckets(b: CostBreakdown): Record<string, number> {
  return { dep: b.depr, fuel: b.energy, maint: b.maint + b.rep, ins: b.ins, tax: b.tax };
}

/**
 * Barres empilées des postes de coût, côte à côte. Port de _renderCompareSection4.
 * Le véhicule le moins cher (mensuel mini) est mis en évidence (teal).
 */
export function costBarsSvg(vehicles: CostBarsVehicle[]): string {
  if (vehicles.length === 0) return '';
  const buckets = vehicles.map((v) => toBuckets(v.breakdown));
  const totals = buckets.map((bk) => COST_COMPONENTS.reduce((s, c) => s + (bk[c.key] || 0), 0));
  const maxTotal = Math.max(...totals, 1);
  const minMonthly = Math.min(...vehicles.map((v) => v.monthly));
  const SVG_W = Math.max(360, 142 * vehicles.length + 40);

  const bars = vehicles
    .map((v, i) => {
      const xCenter = 30 + 142 * i + 32;
      const total = totals[i];
      const isMin = v.monthly === minMonthly;
      let yStack = 250;
      const segs = COST_COMPONENTS.map((comp) => {
        const val = buckets[i][comp.key] || 0;
        if (val <= 0) return '';
        const h = (val / maxTotal) * 220;
        yStack -= h;
        return `<rect x="${xCenter - 32}" y="${yStack.toFixed(1)}" width="64" height="${h.toFixed(1)}" fill="${comp.color}" opacity="0.92"><title>${comp.label}: ${v.currency} ${Math.round(val)}/mois</title></rect>`;
      }).join('');
      const parts = v.name.split(' ');
      const line1 = esc(parts.slice(0, 2).join(' '));
      const line2 = esc(parts.slice(2, 4).join(' '));
      const nameColor = isMin ? '#147763' : '#666';
      const t1 = `<text x="${xCenter}" y="266" font-size="11" fill="${nameColor}" font-weight="${isMin ? '600' : '500'}" text-anchor="middle">${line1}</text>`;
      const t2 = line2
        ? `<text x="${xCenter}" y="280" font-size="10" fill="${isMin ? '#147763' : '#888'}" text-anchor="middle">${line2}</text>`
        : '';
      const tt = `<text x="${xCenter}" y="${250 + (line2 ? 44 : 30)}" font-size="11" fill="#999" font-weight="600" text-anchor="middle">${v.currency} ${Math.round(total)}</text>`;
      return segs + t1 + t2 + tt;
    })
    .join('');

  return `<svg width="${SVG_W}" height="284" viewBox="0 0 ${SVG_W} 284" xmlns="http://www.w3.org/2000/svg" font-family="inherit">${bars}</svg>`;
}

export interface DecoteVehicle {
  name: string;
  /** Valeur résiduelle en % du neuf, indexée par âge 0..12 (13 valeurs). */
  curve: number[];
  /** Âge actuel (point sur la courbe), ou null. */
  currentAge: number | null;
}

/**
 * Courbes de valeur résiduelle (% du prix neuf) sur 0-12 ans, point à l'âge
 * actuel. Port de _renderCompareSection5.
 */
export function decoteCurveSvg(vehicles: DecoteVehicle[]): string {
  const xScale = (v: number) => 40 + (v / 12) * 482;
  const yScale = (v: number) => 18 + 170 * (1 - v / 100);

  const yTicks = [0, 25, 50, 75, 100]
    .map(
      (v) =>
        `<line x1="40" y1="${yScale(v).toFixed(1)}" x2="522" y2="${yScale(v).toFixed(1)}" stroke="#e8e6df" stroke-width="1"/><text x="34" y="${(yScale(v) + 3).toFixed(1)}" font-size="9" fill="#999" text-anchor="end">${v}%</text>`,
    )
    .join('');
  const xTicks = [0, 2, 5, 7, 10, 12]
    .map((v) => `<text x="${xScale(v).toFixed(1)}" y="204" font-size="9" fill="#999" text-anchor="middle">${v} ans</text>`)
    .join('');

  const curvesHtml = vehicles
    .map((d, i) => {
      const color = COMPARE_COLORS[i % COMPARE_COLORS.length];
      if (!d.curve || d.curve.length === 0) return '';
      const pts = d.curve.map((pct, age) => ({ x: age, y: Math.max(0, Math.min(100, pct)) }));
      const pathD = pts
        .map((p, j) => `${j === 0 ? 'M' : 'L'} ${xScale(p.x).toFixed(1)} ${yScale(p.y).toFixed(1)}`)
        .join(' ');
      let marker = '';
      if (d.currentAge != null) {
        const cp = pts.find((p) => p.x === d.currentAge);
        if (cp) marker = `<circle cx="${xScale(cp.x).toFixed(1)}" cy="${yScale(cp.y).toFixed(1)}" r="5" fill="${color}" stroke="#fff" stroke-width="2"/>`;
      }
      return `<path d="${pathD}" stroke="${color}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${marker}`;
    })
    .join('');

  return `<svg width="540" height="220" viewBox="0 0 540 220" xmlns="http://www.w3.org/2000/svg" font-family="inherit">${yTicks}${xTicks}${curvesHtml}</svg>`;
}
