/**
 * Construction du DB plat (style V1) depuis vehicle_catalog.json.
 *
 * Deux chemins (2026-06-01) :
 *   • CANONICAL — entrées tarifées (`price_base_eur`) : bâties depuis le schéma
 *     propre `available_configs` × `engines` × `bodies` × `drivetrains` + pricing
 *     deltas + `subjective_scores`. `source = 'canonical'`.
 *   • LEGACY_FALLBACK — entrées pas encore tarifées : bâties depuis `_legacy_db`
 *     (comportement historique) + `subjective_scores`. `source = 'legacy_fallback'`.
 *
 * La bascule vers le canonical se fait entrée par entrée au fur et à mesure que
 * le pipeline renseigne `price_base_eur` (24/319 au 2026-06-01).
 */

import type { Vehicle, Powertrain, Segment, SubjectiveScores } from './types';
import { getCatalogData } from './catalog';
import type { CatalogEntry } from './catalog';
import { DB_ORDER_V1 } from './constants/db-order-v1';

/**
 * Index ID → position canonique V1 (pré-calculé pour O(1) lookup).
 */
const _idToOrderIndex: Map<string, number> = new Map(
  DB_ORDER_V1.map((id, idx) => [id, idx]),
);

/** Fallback index pour IDs absents de DB_ORDER_V1. */
const _UNKNOWN_INDEX = 10000;

/**
 * Entrée _legacy_db imbriquée dans une CatalogEntry.
 * Préfixes `db_*` reflètent les noms V1 originaux.
 */
interface LegacyDbItem {
  db_id: string;
  db_name: string;
  db_pt: Powertrain;
  db_seg: Segment[];
  db_newP: number;
  db_co2_wltp?: number | null;
  db_fuel_l_100?: number | null;
  db_elec_wh_km?: number | null;
  db_battery_kwh?: number | null;
  db_wltp_range_km?: number | null;
  db_length_cm?: number | null;
  db_genYear?: number | null;
  db_isHistorical?: boolean;
  db_uncertain?: boolean;
  engine_id?: string;
  body_id?: string;
  drivetrain_id?: string;
}

// ── Schéma PROPRE du catalog (par génération) ──────────────────────────────
interface CatalogEngine {
  label: string;
  powertrain: Powertrain;
  fuel_l_100?: number | null;
  co2_wltp?: number | null;
  battery_kwh?: number | null;
  wltp_range_km?: number | null;
}
interface CatalogBody {
  label?: string;
  seg?: Segment[];
}
interface CatalogDrivetrain {
  label?: string;
  awd?: boolean;
}
interface CatalogConfig {
  engine: string;
  body: string;
  drivetrain: string;
}
interface CatalogEntryFull extends CatalogEntry {
  brand: string;
  brand_label?: string;
  model_label?: string;
  model_family?: string;
  gen_year_start?: number | null;
  current_generation?: boolean;
  seg?: Segment[];
  engines?: Record<string, CatalogEngine>;
  bodies?: Record<string, CatalogBody>;
  drivetrains?: Record<string, CatalogDrivetrain>;
  available_configs?: CatalogConfig[];
  price_base_eur?: number | null;
  price_base_by_market_eur?: Record<string, number> | null;
  price_base_by_market?: Record<string, number> | null;
  engine_delta_eur?: Record<string, number> | null;
  body_delta_eur?: Record<string, number> | null;
  drivetrain_delta_eur?: Record<string, number> | null;
  subjective_scores?: SubjectiveScores;
  _legacy_db?: Record<string, LegacyDbItem>;
}

/**
 * Répare le mojibake UTF-8 lu en Latin-1 (« CitroÃ«n » → « Citroën »,
 * « Å koda » → « Škoda », « CoupÃ© » → « Coupé »). Conservateur : ne s'applique
 * que si des marqueurs de mojibake sont présents, et rejette le résultat s'il
 * introduit un caractère de remplacement.
 *
 * NOTE : le fix propre appartient au pipeline (ré-encodage UTF-8 une fois pour
 * toutes, cf. recommandation du dev V1). Cette réparation défensive évite
 * seulement d'afficher du mojibake en attendant, et restera utile si le pipeline
 * régénère depuis des sources externes corrompues.
 */
function repairMojibake(s: string): string {
  if (!s || !/[ÃÂÅ]/.test(s)) return s;
  try {
    const bytes = Uint8Array.from(Array.from(s, (c) => c.charCodeAt(0) & 0xff));
    const decoded = new TextDecoder('utf-8', { fatal: false }).decode(bytes);
    return decoded.includes('\uFFFD') ? s : decoded;
  } catch {
    return s;
  }
}

/**
 * Construit le DB plat depuis le catalog chargé.
 *
 * **Deux chemins (2026-06-01)** :
 *
 *   • CANONICAL — si l'entrée est tarifée (`price_base_eur != null`) : on
 *     construit un Vehicle par `available_config` (engine × body × drivetrain),
 *     avec `newP = price_base_eur + engine_delta + body_delta + drivetrain_delta`,
 *     `pt = engine.powertrain` (jamais le legacy), `seg = body.seg`, AWD suffixé
 *     au nom depuis `drivetrain.label`, et `subjective_scores` de la génération.
 *     `source = 'canonical'`. On N'AJOUTE PAS le `_legacy_db` de cette entrée.
 *
 *   • LEGACY_FALLBACK — sinon (entrée pas encore tarifée, 93 % au 2026-06-01) :
 *     on construit depuis `_legacy_db` (comportement historique), en propageant
 *     malgré tout `subjective_scores` (niveau génération) et `source = 'legacy_fallback'`.
 *
 * À mesure que le pipeline tarifie les 295 entrées restantes, elles basculent
 * automatiquement du fallback vers le canonical. Quand `price_base_eur` est
 * renseigné partout, plus aucun véhicule n'a `source = 'legacy_fallback'`.
 *
 * @returns Tableau Vehicle[]. Vide si le catalog n'est pas chargé.
 */
export function buildDbFromCatalog(): Vehicle[] {
  const cat = getCatalogData();
  if (!cat || !cat.catalog) return [];

  const db: Vehicle[] = [];
  for (const cid in cat.catalog) {
    const entry = cat.catalog[cid] as CatalogEntryFull;

    // ── Chemin CANONICAL ───────────────────────────────────────────────────
    if (
      entry.price_base_eur != null &&
      entry.engines &&
      entry.available_configs &&
      entry.available_configs.length > 0
    ) {
      const base = entry.price_base_eur;
      const ed = entry.engine_delta_eur ?? {};
      const bd = entry.body_delta_eur ?? {};
      const dd = entry.drivetrain_delta_eur ?? {};
      const baseByMarketEur = entry.price_base_by_market_eur ?? null;
      const baseByMarketLocal = entry.price_base_by_market ?? null;
      const brandLabel = repairMojibake(entry.brand_label ?? entry.brand ?? '');
      const modelLabel = repairMojibake(entry.model_label ?? '');
      const isHistorical = entry.current_generation === false;
      for (const cfg of entry.available_configs) {
        const eng = entry.engines[cfg.engine];
        if (!eng || !eng.powertrain) continue;
        const body = entry.bodies?.[cfg.body];
        const dt = entry.drivetrains?.[cfg.drivetrain];
        const deltaSum = (ed[cfg.engine] ?? 0) + (bd[cfg.body] ?? 0) + (dd[cfg.drivetrain] ?? 0);
        const newP = base + deltaSum;
        // Prix neuf PAR MARCHÉ : même structure de deltas appliquée à la base de
        // chaque marché (CH reste à son vrai niveau). Clés en code pays minuscule.
        let newP_by_market: Record<string, number> | undefined;
        if (baseByMarketEur) {
          newP_by_market = {};
          for (const m in baseByMarketEur) {
            const beur = baseByMarketEur[m];
            if (beur == null) continue;
            // Prix config en EUR, puis converti dans la devise LOCALE du marché.
            // ratio local/eur = 1 pour les pays €, ≈0.92 pour CH (amount CHF < eur_normalized).
            const eurPrice = beur + deltaSum;
            const loc = baseByMarketLocal?.[m];
            const ratio = loc != null && beur ? loc / beur : 1;
            newP_by_market[m.toLowerCase()] = Math.round(eurPrice * ratio);
          }
        }
        // AWD : suffixe le label de transmission (4MATIC / xDrive / Quattro…) au
        // nom pour que carHasAWD (basé nom/seg) le détecte ; fwd → pas de suffixe.
        const awdSuffix = dt?.awd && dt.label ? ` ${repairMojibake(dt.label)}` : '';
        const engLabel = repairMojibake(eng.label ?? '');
        // `engine.label` inclut souvent déjà le modèle (« CLA 180 », « AMG CLA 35 ») :
        // dans ce cas on ne re-préfixe pas `model_label` (évite « CLA CLA 180 »).
        const includesModel =
          modelLabel.length > 0 && engLabel.toLowerCase().includes(modelLabel.toLowerCase());
        const name =
          (includesModel
            ? `${brandLabel} ${engLabel}`
            : `${brandLabel} ${modelLabel} ${engLabel}`
          )
            .replace(/\s+/g, ' ')
            .trim() + awdSuffix;
        const seg = (body?.seg && body.seg.length > 0 ? body.seg : entry.seg ?? []) as Segment[];
        db.push({
          id: `${entry.id}__${cfg.engine}__${cfg.body}__${cfg.drivetrain}`,
          name,
          brand: entry.brand,
          pt: eng.powertrain,
          seg,
          newP,
          newP_by_market,
          co2_wltp: eng.co2_wltp ?? undefined,
          wltp_range_km: eng.wltp_range_km ?? undefined,
          fuel_l_100: eng.fuel_l_100 ?? undefined,
          genYear: entry.gen_year_start ?? undefined,
          isHistorical,
          engine_id: cfg.engine,
          model_family: entry.model_family,
          subjective_scores: entry.subjective_scores,
          awd: Boolean(dt?.awd),
          source: 'canonical',
        });
      }
      continue; // entrée traitée en propre → on saute son _legacy_db
    }

    // ── Chemin LEGACY_FALLBACK ───────────────────────────────────────────────
    const legacy = entry._legacy_db;
    if (!legacy || typeof legacy !== 'object') continue;
    for (const dbId in legacy) {
      const item = legacy[dbId];
      if (!item || !item.db_id || !item.db_pt) continue;
      db.push({
        id: item.db_id,
        name: repairMojibake(item.db_name),
        brand: entry.brand,
        pt: item.db_pt,
        seg: item.db_seg ?? [],
        newP: item.db_newP,
        co2_wltp: item.db_co2_wltp ?? undefined,
        fuel_l_100: item.db_fuel_l_100 ?? undefined,
        length_cm: item.db_length_cm ?? undefined,
        genYear: item.db_genYear ?? undefined,
        isHistorical: item.db_isHistorical ?? false,
        engine_id: item.engine_id ?? undefined,
        model_family: entry.model_family,
        subjective_scores: entry.subjective_scores,
        awd: Object.values(entry.drivetrains ?? {}).some((d) => d && d.awd),
        source: 'legacy_fallback',
      });
    }
  }

  // Trier selon l'ordre canonique V1 (les ids legacy matchent ; les ids
  // canoniques composés tombent en fin via _UNKNOWN_INDEX — divergence attendue
  // sur les 24 entrées tarifées, à re-snapshoter, cf. sous-option α).
  db.sort((a, b) => {
    const ia = _idToOrderIndex.get(a.id) ?? _UNKNOWN_INDEX;
    const ib = _idToOrderIndex.get(b.id) ?? _UNKNOWN_INDEX;
    return ia - ib;
  });

  return db;
}

/**
 * Vue du DB filtrée pour un bucket d'âge donné — **port A1 (Phase 3, SSOT).**
 *
 * Reproduit le comportement V1 `age > 0 ? [...DB, ...DB_HIST] : DB` SANS
 * dupliquer de source : les générations historiques vivent dans le **même** DB
 * (flag `isHistorical`, posé par `buildDbFromCatalog`). On les inclut pour les
 * colonnes occasion (`age > 0`) et on les exclut de la colonne neuf (`age === 0`)
 * — une génération discontinuée ne peut pas être vendue « neuve ».
 *
 * Avant ce gate, les 83 entrées `isHistorical` polluaient toutes les colonnes,
 * y compris le neuf (ex. Golf mk7 2014 affichée en `age = 0`).
 *
 * @param DB   Le DB unique (courantes + historiques).
 * @param age  Bucket d'âge de la colonne.
 */
export function dbForAge(DB: readonly Vehicle[], age: number): readonly Vehicle[] {
  if (age > 0) return DB; // occasion : toutes générations
  return DB.filter((c) => !(c as Vehicle & { isHistorical?: boolean }).isHistorical);
}
