/**
 * tco-breakdown-ui.ts — Adaptation UI du breakdown TCO pour le camembert (§11.14).
 *
 * La donnée (postes mensuels) vient de `calcMonthlyBreakdown` (scoring.ts).
 * Ici on ne fait que la MISE EN FORME : fusion des postes selon la variante
 * (novice 4 / technique 6) + palette CarPIQ. Aucune logique de calcul.
 *
 * Palette §11.14 (dérivée de la palette principale, pas de couleurs arbitraires) :
 *   - Perte de valeur          : teal foncé   #0F4C4A
 *   - Énergie                  : amber        #D4A574
 *   - Entretien (+ réparations): teal moyen   #2F8F7C
 *   - Assurance (+ taxes)      : cream foncé  #C9B68F
 *   - (technique) Réparations  : amber clair  #E3C9A8
 *   - (technique) Taxes        : teal clair   #5FB098
 */

import type { MonthlyBreakdown } from './scoring';

export interface DonutSegment {
  key: string;
  label: string;
  monthly: number;
  color: string;
}

/** Couleurs des postes, alignées palette CarPIQ (§11.14). */
export const TCO_COLORS = {
  depr: '#0F4C4A', // teal foncé
  energy: '#D4A574', // amber
  maintRep: '#2F8F7C', // teal moyen (entretien + réparations)
  insTax: '#C9B68F', // cream foncé (assurance + taxes)
  maint: '#2F8F7C',
  rep: '#E3C9A8', // amber clair
  ins: '#C9B68F',
  tax: '#5FB098', // teal clair
} as const;

/** Libellés des 4 postes novice (à fournir via i18n). */
export interface NoviceTcoLabels {
  perteValeur: string; // « Perte de valeur »
  energie: string; // « Énergie »
  entretienReparations: string; // « Entretien et réparations »
  assuranceTaxes: string; // « Assurance et taxes »
}

/**
 * Variante NOVICE — 4 segments : fusion (entretien + réparations) et
 * (assurance + taxes), pour réduire la charge cognitive (§11.14 variante novice).
 * Les segments à 0 € sont conservés ici ; le donut filtre `monthly > 0`.
 */
export function noviceSegments(b: MonthlyBreakdown, labels: NoviceTcoLabels): DonutSegment[] {
  return [
    { key: 'depr', label: labels.perteValeur, monthly: b.depr, color: TCO_COLORS.depr },
    { key: 'energy', label: labels.energie, monthly: b.energy, color: TCO_COLORS.energy },
    {
      key: 'maintRep',
      label: labels.entretienReparations,
      monthly: b.maint + b.rep,
      color: TCO_COLORS.maintRep,
    },
    {
      key: 'insTax',
      label: labels.assuranceTaxes,
      monthly: b.ins + b.tax,
      color: TCO_COLORS.insTax,
    },
  ];
}

/** Libellés des 6 postes technique. */
export interface TechnicalTcoLabels {
  depreciation: string;
  energie: string;
  entretien: string;
  reparations: string;
  assurance: string;
  taxes: string;
}

/** Variante TECHNIQUE — 6 segments (§11.14 variante expert). */
export function technicalSegments(b: MonthlyBreakdown, labels: TechnicalTcoLabels): DonutSegment[] {
  return [
    { key: 'depr', label: labels.depreciation, monthly: b.depr, color: TCO_COLORS.depr },
    { key: 'energy', label: labels.energie, monthly: b.energy, color: TCO_COLORS.energy },
    { key: 'maint', label: labels.entretien, monthly: b.maint, color: TCO_COLORS.maint },
    { key: 'rep', label: labels.reparations, monthly: b.rep, color: TCO_COLORS.rep },
    { key: 'ins', label: labels.assurance, monthly: b.ins, color: TCO_COLORS.ins },
    { key: 'tax', label: labels.taxes, monthly: b.tax, color: TCO_COLORS.tax },
  ];
}
