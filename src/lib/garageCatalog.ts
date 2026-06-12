// src/lib/garageCatalog.ts
// ─────────────────────────────────────────────────────────────────────────────
// Helpers de cascade pour le formulaire « Ajouter mon véhicule » (§20, incr 5.4).
//
// Port fidèle des helpers V1 `garageBrandList` / `garageModelList` /
// `garageFuelLabel` / `updateGarageEngineOptions` (v64.0.4 l.26974-27193),
// mais branchés sur la SOURCE UNIQUE V2 : le catalogue. Pour ne pas embarquer
// les 2 Mo du catalogue dans l'îlot client, on lit un index léger pré-construit
// au build (`src/data/garage-form-index.json`, ~254 Ko).
// ─────────────────────────────────────────────────────────────────────────────

import indexData from '@/data/garage-form-index.json';

export interface BrandOption {
  value: string;
  label: string;
}
export interface ModelOption {
  slug: string;
  label: string;
  /** Motorisations disponibles pour ce modèle (powertrains observés). */
  fuels: string[];
}
export interface VersionOption {
  code: string;
  label: string;
  yearMin: number | null;
  yearMax: number | null;
  /** Indice lisible : « 150 ch · +2.1% · 2016-2026 ». */
  hint: string;
}

interface FormIndex {
  brands: BrandOption[];
  modelsByBrand: Record<string, ModelOption[]>;
  versionsByKey: Record<string, VersionOption[]>;
}

const INDEX = indexData as unknown as FormIndex;

/** Liste des marques (triées), comme `garageBrandList` V1. */
export const BRANDS: readonly BrandOption[] = INDEX.brands;

/** Modèles d'une marque (triés par label), comme `garageModelList` V1. */
export function modelsFor(brand: string): ModelOption[] {
  if (!brand) return [];
  return INDEX.modelsByBrand[brand] ?? [];
}

/** Motorisations d'un modèle (powertrains), comme les clés priceGrid V1. */
export function fuelsFor(brand: string, slug: string): string[] {
  if (!brand || !slug) return [];
  const m = modelsFor(brand).find((x) => x.slug === slug);
  return m?.fuels ?? [];
}

/**
 * Versions (motorisations observées) pour un modèle + powertrain, filtrées par
 * année si fournie. Reproduit `updateGarageEngineOptions` V1 : on garde les
 * versions compatibles avec l'année (±1 an) ; si aucune, on les montre toutes.
 */
export function versionsFor(
  brand: string,
  slug: string,
  pt: string,
  year?: number | null,
): VersionOption[] {
  if (!brand || !slug || !pt) return [];
  const all = INDEX.versionsByKey[`${brand}|${slug}|${pt}`] ?? [];
  if (!year || year < 1990 || year > 2030) return all;
  const compat = all.filter(
    (e) =>
      e.yearMin == null ||
      e.yearMax == null ||
      (e.yearMin - 1 <= year && year <= e.yearMax + 1),
  );
  return compat.length > 0 ? compat : all;
}

/** Label FR d'une motorisation. Port de `garageFuelLabel` V1 (branche FR). */
export function fuelLabel(pt: string): string {
  const FR: Record<string, string> = {
    ice: 'Essence',
    die: 'Diesel',
    hev: 'Hybride',
    phev: 'Hybride rechargeable',
    bev: 'Électrique',
  };
  return FR[pt] ?? pt.toUpperCase();
}

/** Label d'une marque depuis l'index (déjà calculé, SPECIAL map V1). */
export function brandLabel(brand: string): string {
  return BRANDS.find((b) => b.value === brand)?.label ?? brand;
}

/** Label d'un modèle depuis l'index. */
export function modelLabel(brand: string, slug: string): string {
  return modelsFor(brand).find((m) => m.slug === slug)?.label ?? slug;
}
