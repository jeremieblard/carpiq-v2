// src/lib/vehicleSlugMap.ts
// ─────────────────────────────────────────────────────────────────────────────
// Phase 5 — incr 5.3 : résolution LÉGÈRE côté client d'un vehicleId moteur en
// slug de page véhicule (+ nom d'affichage). Importe une petite map générée au
// build (`vehicle-slugs.json`, ~40 Ko) plutôt que le catalogue complet (~2 Mo) :
// l'îlot du parcours reste léger.
//
// La map est produite depuis la MÊME logique de slug que vehicles.ts (source
// unique) : clés = id catalogue canonical (préfixe avant `__`) ET db_id legacy.
// ─────────────────────────────────────────────────────────────────────────────

import slugMap from '@/data/vehicle-slugs.json';

export interface VehicleRef {
  slug: string;
  name: string;
}

const MAP = slugMap as Record<string, VehicleRef>;

/**
 * Résout un vehicleId moteur en {slug, name}.
 *  - canonical : `entryId__engine__body__drivetrain` → on prend le préfixe `entryId`
 *  - legacy    : `db_id` → clé directe
 * Retourne null si introuvable (l'appelant ne fait alors rien).
 */
export function resolveVehicleRef(vehicleId: string | null | undefined): VehicleRef | null {
  if (!vehicleId) return null;
  const entryPart = vehicleId.includes('__') ? vehicleId.split('__')[0] : vehicleId;
  return MAP[entryPart] ?? MAP[vehicleId] ?? null;
}
