/**
 * Bootstrap du moteur de recommandation côté serveur (Phase 3, décision Q2).
 *
 * Charge les 3 fichiers de données UNE FOIS au cold-start de la fonction
 * serverless, les injecte dans les singletons module-level du moteur, et expose
 * un getRec prêt à l'emploi. Mémoïsé : sur une instance chaude, les fichiers ne
 * sont pas rechargés entre invocations (pas de fetch no-cache par requête).
 *
 * SOURCE DU DB : `buildDbFromCatalog()` depuis vehicle_catalog.json RÉALIGNÉ.
 * Bascule effectuée le 2026-05-28 après réalignement (annexe C, chantiers 1-3) :
 *   - 14 segments divergents corrigés vers les valeurs canoniques (tous `small`)
 *   - baseline 47/47 validée sur le catalogue réaligné (= DB_V1 sur le commun)
 *   - 383 véhicules exposés (293 communs validés + 83 nouveaux, cohérence testée)
 * DB_V1 n'est PLUS source de production : c'est désormais une FIXTURE DE TEST
 * exclusive (validation non-régression des 57 cas baseline historiques).
 *
 * Le catalogue est chargé une fois au cold-start (injection singletons), le DB
 * plat est construit une fois et mémoïsé.
 *
 * Health-check : si un des 3 fichiers n'est pas chargé, on throw au lieu de
 * laisser le fallback DEPR statique masquer un déploiement incomplet (le moteur
 * tolère l'absence de données mais produit alors des TCO faux sans erreur).
 */

import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { getRec } from '@/lib/recommendation';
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

/**
 * Emplacement des fichiers de données. Adapter selon le déploiement Vercel :
 * placer vehicle_catalog.json / price_grid.json / depr_curves.json dans un
 * dossier bundlé avec la fonction (ex: src/data/ ou public/data/).
 */
const DATA_DIR = process.env.CARPIQ_DATA_DIR ?? join(process.cwd(), 'src', 'data');

let booted = false;
let bootPromise: Promise<void> | null = null;
let DB: ReturnType<typeof buildDbFromCatalog> = [];

async function loadJson<T>(file: string): Promise<T> {
  const raw = await readFile(join(DATA_DIR, file), 'utf-8');
  return JSON.parse(raw) as T;
}

/**
 * Charge et injecte les 3 fichiers une fois. Idempotent : les appels suivants
 * sur une instance chaude ne rechargent rien.
 */
async function boot(): Promise<void> {
  if (booted) return;
  if (bootPromise) return bootPromise; // évite le double-boot en cas de requêtes concurrentes

  bootPromise = (async () => {
    const [catalog, priceGrid, deprCurves] = await Promise.all([
      loadJson<VehicleCatalogData>('vehicle_catalog.json'),
      loadJson<PriceGridData>('price_grid.json'),
      loadJson<DeprCurvesData>('depr_curves.json'),
    ]);

    _setCatalogData(catalog);
    _setPriceGridData(priceGrid);
    _setDeprCurvesData(deprCurves);

    // Health-check : refuse de servir si une source manque (annexe C : ne pas
    // masquer un déploiement incomplet derrière le fallback DEPR statique).
    if (!catalogReady() || !priceGridReady() || !deprCurvesReady()) {
      throw new Error(
        `[recommend] données incomplètes — catalog:${catalogReady()} ` +
          `priceGrid:${priceGridReady()} deprCurves:${deprCurvesReady()}`,
      );
    }

    // DB construit depuis le catalogue réaligné, une fois (annexe C : SSOT).
    DB = buildDbFromCatalog();
    if (DB.length === 0) {
      throw new Error('[recommend] DB vide après buildDbFromCatalog');
    }

    booted = true;
  })();

  return bootPromise;
}

/**
 * Exécute une recommandation. Garantit le boot avant l'appel moteur.
 * DB = buildDbFromCatalog() (catalogue réaligné, annexe C — bascule 2026-05-28).
 */
export async function runRecommendation(
  stRef: ScoringStateRef,
  country: Country,
): Promise<RecResult> {
  await boot();
  return getRec(DB, stRef, country);
}
