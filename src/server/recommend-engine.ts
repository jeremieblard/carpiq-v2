/**
 * Bootstrap du moteur de recommandation côté serveur (Phase 3, décision Q2).
 *
 * 2026-05-28 (v3) — refonte spec §11 réécrite :
 * `runRecommendation` retourne désormais RecResultWithTrichotomy (RecResult +
 * byAgeTricho). La trichotomie (Même catégorie / Meilleur budget / Plus de
 * voiture) remplace l'ancien comparateur 5 colonnes par âge.
 *
 * Cycle de vie : charge les 3 fichiers de données UNE FOIS au cold-start de la
 * fonction serverless, injecte dans les singletons module-level du moteur, et
 * expose `runRecommendation` prêt à l'emploi. Mémoïsé.
 *
 * Note cascade pricing (D-77) : `calcTco` reste apatride côté country (la
 * sensibilité pays vit dans `fuelCost` + `purchAtAge`). La cascade complète
 * 3 niveaux (price_grid_q.json → depr_curves.json → DEPR statique) n'est
 * appelée que via `purchAtAge`.
 */

import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { getRec } from '@/lib/recommendation';
import {
  getRecWithTrichotomy,
  type RecResultWithTrichotomy,
} from '@/lib/trichotomy';
import type { LabelLang } from '@/lib/match-level';
import { buildDbFromCatalog } from '@/lib/db-builder';
import {
  _setCatalogData,
  catalogReady,
  type VehicleCatalogData,
} from '@/lib/catalog';
import {
  _setPriceGridData,
  _setDeprCurvesData,
  priceGridReady,
  deprCurvesReady,
  type PriceGridData,
  type DeprCurvesData,
} from '@/lib/data-loaders';
import type { ScoringStateRef } from '@/lib/scoring';
import type { Country } from '@/lib/types';
import type { RecResult } from '@/lib/recommendation';

const DATA_DIR =
  process.env.CARPIQ_DATA_DIR ?? join(process.cwd(), 'src', 'data');

let booted = false;
let bootPromise: Promise<void> | null = null;
let DB: ReturnType<typeof buildDbFromCatalog> = [];

async function loadJson<T>(file: string): Promise<T> {
  const raw = await readFile(join(DATA_DIR, file), 'utf-8');
  return JSON.parse(raw) as T;
}

async function boot(): Promise<void> {
  if (booted) return;
  if (bootPromise) return bootPromise;

  bootPromise = (async () => {
    const [catalog, priceGrid, deprCurves] = await Promise.all([
      loadJson<VehicleCatalogData>('vehicle_catalog.json'),
      loadJson<PriceGridData>('price_grid.json'),
      loadJson<DeprCurvesData>('depr_curves.json'),
    ]);

    _setCatalogData(catalog);
    _setPriceGridData(priceGrid);
    _setDeprCurvesData(deprCurves);

    if (!catalogReady() || !priceGridReady() || !deprCurvesReady()) {
      throw new Error(
        `[recommend] données incomplètes — catalog:${catalogReady()} ` +
          `priceGrid:${priceGridReady()} deprCurves:${deprCurvesReady()}`,
      );
    }

    DB = buildDbFromCatalog();
    if (DB.length === 0) {
      throw new Error('[recommend] DB vide après buildDbFromCatalog');
    }

    booted = true;
  })();

  return bootPromise;
}

/**
 * Recommandation de base (conservée pour compatibilité hypothétique).
 * En pratique, l'API route appelle `runRecommendationWithTrichotomy`.
 */
export async function runRecommendation(
  stRef: ScoringStateRef,
  country: Country,
): Promise<RecResult> {
  await boot();
  return getRec(DB, stRef, country);
}

/** Type composé pour la réponse API. */
export type RecResultFull = RecResult & RecResultWithTrichotomy;

/**
 * Recommandation enrichie : RecResult + trichotomie (spec §11.6 réécrite).
 *
 * Combine `getRec` (pour ptComp, best, refCar, iceTco) avec
 * `getRecWithTrichotomy` qui calcule pour chaque âge {0, 2, 5, 7, 10} les
 * 3 logiques de choix (Même catégorie / Meilleur budget / Plus de voiture).
 *
 * @param stRef    État utilisateur
 * @param country  Pays
 * @param lang     Langue pour les labels du matchLevel (défaut 'fr')
 */
export async function runRecommendationWithTrichotomy(
  stRef: ScoringStateRef,
  country: Country,
  lang: LabelLang = 'fr',
): Promise<RecResultFull> {
  await boot();
  const rec = getRec(DB, stRef, country);
  const tricho = getRecWithTrichotomy(
    DB,
    stRef as ScoringStateRef & Parameters<typeof getRecWithTrichotomy>[1],
    country,
    lang,
  );
  return { ...rec, ...tricho };
}
