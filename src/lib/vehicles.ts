// src/lib/vehicles.ts
// ─────────────────────────────────────────────────────────────────────────────
// Phase 4 — Pages véhicules individuelles : couche data.
// Source UNIQUE : le catalogue réaligné src/data/vehicle_catalog.json
// (annexe C §236 : pages véhicules générées depuis le catalogue, pas DB_V1).
//
// Slug = `${brand}-${model_family}` slugifié. Pour les modèles présents en
// plusieurs générations (20 collisions sur 319 entrées), la génération courante
// (current_generation:true) garde le slug propre ; les générations historiques
// reçoivent un suffixe d'année (ex. citroen-c3 / citroen-c3-2019).
//
// Tout est résolu au BUILD (Astro getStaticPaths) : import JSON direct, pas de
// fetch runtime (≠ getCatalogData de db-builder qui est le cache client).
// ─────────────────────────────────────────────────────────────────────────────

import catalogJson from '@/data/vehicle_catalog.json';

// ── Types (sous-ensemble des champs catalogue utiles aux pages) ──────────────

export interface CatalogEngine {
  label?: string;
  powertrain?: string;            // 'ice' | 'hybrid' | 'phev' | 'bev' | 'mhev' | ...
  co2_wltp?: number | null;
  fuel_l_100?: number | null;
  elec_wh_km?: number | null;
  battery_kwh?: number | null;
  power_hp?: number | null;
  sport_flag?: boolean;
}

// Schéma des scores subjectifs : SOURCE UNIQUE = types.ts (v2 enrichi).
export type { SubjectiveScores } from './types';
import type { SubjectiveScores } from './types';

export interface CatalogEntry {
  id: string;
  canonical_name?: string;
  brand: string;
  brand_label?: string;
  model_family?: string;
  model_label?: string;
  generation?: string;
  gen_year_start?: number | null;
  gen_year_end?: number | null;
  current_generation?: boolean;
  seg?: string[] | string;
  seg_rank?: number;
  reliability_score?: number | null;
  country_of_origin?: string;
  engines?: Record<string, CatalogEngine>;
  subjective_scores?: SubjectiveScores;
  price_base_eur?: number | null;
  [k: string]: unknown;
}

/** Données prêtes à l'affichage pour une page véhicule. */
export interface VehiclePageData {
  slug: string;
  id: string;
  entry: CatalogEntry;
  brandLabel: string;            // libellé propre (mojibake réparé)
  modelLabel: string;
  displayName: string;           // "Citroën C3"
  segment: string;               // segment principal (premier de la liste)
  segRank: number | null;
  year: number | null;
  isCurrent: boolean;
  country: string | null;
  powertrains: string[];         // motorisations distinctes ('ice', 'bev', ...)
  subjective?: SubjectiveScores;
}

// ── Catalogue ────────────────────────────────────────────────────────────────

const CATALOG: Record<string, CatalogEntry> =
  ((catalogJson as { catalog?: Record<string, CatalogEntry> }).catalog ??
    (catalogJson as Record<string, CatalogEntry>)) as Record<string, CatalogEntry>;

// ── Helpers ──────────────────────────────────────────────────────────────────

/** Réparation défensive du double-encodage UTF-8 (ex. "CitroÃ«n" → "Citroën"). */
function repairMojibake(s: string): string {
  if (!s || !/Ã|Â|â€/.test(s)) return s;
  const map: Record<string, string> = {
    'Ã©': 'é', 'Ã¨': 'è', 'Ã«': 'ë', 'Ãª': 'ê',
    'Ã ': 'à', 'Ã¢': 'â', 'Ã¤': 'ä',
    'Ã®': 'î', 'Ã¯': 'ï', 'Ã´': 'ô', 'Ã¶': 'ö',
    'Ã»': 'û', 'Ã¹': 'ù', 'Ã¼': 'ü', 'Ã§': 'ç',
    'Ã‰': 'É', 'Ãœ': 'Ü', 'Ã–': 'Ö', 'Ã„': 'Ä',
    'â€™': '’', 'â€“': '–', 'â€”': '—',
  };
  let out = s;
  for (const [bad, good] of Object.entries(map)) out = out.split(bad).join(good);
  return out;
}

/** NFKD → ascii → [a-z0-9]+ en tirets, trim/collapse. */
export function slugify(input: string): string {
  return (input ?? '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')          // diacritiques
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-+/g, '-')
    .toLowerCase();
}

function baseSlug(e: CatalogEntry): string {
  const family = e.model_family || e.model_label || '';
  return slugify(`${e.brand || ''}-${family}`);
}

function firstSeg(seg: CatalogEntry['seg']): string {
  if (Array.isArray(seg)) return seg[0] ?? '';
  return seg ?? '';
}

function distinctPowertrains(engines?: Record<string, CatalogEngine>): string[] {
  if (!engines) return [];
  const set = new Set<string>();
  for (const eng of Object.values(engines)) {
    if (eng.powertrain) set.add(eng.powertrain);
  }
  return [...set];
}

function brandLabelOf(e: CatalogEntry): string {
  const raw = e.brand_label ? repairMojibake(e.brand_label) : '';
  if (raw) return raw;
  // repli : capitaliser le brand technique
  return (e.brand || '').replace(/\b\w/g, (c) => c.toUpperCase());
}

// ── Index slug ↔ id (mémoïsé, construit une fois au build) ───────────────────

interface SlugIndex {
  slugToId: Map<string, string>;
  idToSlug: Map<string, string>;
}

let _index: SlugIndex | null = null;

function buildIndex(): SlugIndex {
  const groups = new Map<string, string[]>();
  for (const [id, e] of Object.entries(CATALOG)) {
    const b = baseSlug(e);
    const arr = groups.get(b);
    if (arr) arr.push(id);
    else groups.set(b, [id]);
  }

  const slugToId = new Map<string, string>();
  const idToSlug = new Map<string, string>();

  for (const [base, ids] of groups) {
    if (ids.length === 1) {
      slugToId.set(base, ids[0]);
      idToSlug.set(ids[0], base);
      continue;
    }
    // Collision multi-générations : la génération courante garde le slug propre.
    const currents = ids.filter((i) => CATALOG[i].current_generation);
    const keeper = currents.length === 1 ? currents[0] : null;
    for (const id of ids) {
      let slug: string;
      if (id === keeper) {
        slug = base;
      } else {
        const e = CATALOG[id];
        const suffix = e.gen_year_start
          ? String(e.gen_year_start)
          : slugify(e.generation || id);
        slug = `${base}-${suffix}`;
      }
      // garde-fou : si malgré tout deux slugs identiques, suffixer par id
      if (slugToId.has(slug)) slug = `${slug}-${slugify(id)}`;
      slugToId.set(slug, id);
      idToSlug.set(id, slug);
    }
  }

  return { slugToId, idToSlug };
}

function index(): SlugIndex {
  if (!_index) _index = buildIndex();
  return _index;
}

// ── API publique ─────────────────────────────────────────────────────────────

/** Tous les slugs de pages véhicules (1 par entrée catalogue). Pour getStaticPaths. */
export function getAllVehicleSlugs(): string[] {
  return [...index().slugToId.keys()];
}

function toPageData(slug: string, id: string): VehiclePageData {
  const e = CATALOG[id];
  return {
    slug,
    id,
    entry: e,
    brandLabel: brandLabelOf(e),
    modelLabel: e.model_label || e.model_family || '',
    displayName: `${brandLabelOf(e)} ${e.model_label || e.model_family || ''}`.trim(),
    segment: firstSeg(e.seg),
    segRank: typeof e.seg_rank === 'number' ? e.seg_rank : null,
    year: typeof e.gen_year_start === 'number' ? e.gen_year_start : null,
    isCurrent: Boolean(e.current_generation),
    country: e.country_of_origin || null,
    powertrains: distinctPowertrains(e.engines),
    subjective: e.subjective_scores,
  };
}

/** Page véhicule par slug. null si inconnu (→ 404 côté route). */
export function getVehicleBySlug(slug: string): VehiclePageData | null {
  const id = index().slugToId.get(slug);
  if (!id) return null;
  return toPageData(slug, id);
}

/** Slug canonique pour un id catalogue (pour brancher les liens depuis les résultats). */
export function getSlugForId(id: string): string | null {
  return index().idToSlug.get(id) ?? null;
}

/**
 * Résout le slug de page depuis un VÉHICULE de résultat moteur (≠ entrée catalogue).
 * Le moteur produit soit un id canonical composé `${entryId}__engine__body__drivetrain`,
 * soit un `db_id` legacy sans lien direct. On résout dans cet ordre :
 *   1. id composé → préfixe = id d'entrée → slug.
 *   2. sinon brand + model_family (+ genYear pour départager les générations).
 */
export function getSlugForVehicle(v: {
  id?: string;
  brand?: string;
  model_family?: string;
  genYear?: number | null;
}): string | null {
  // 1. id canonical composé
  if (v.id && v.id.includes('__')) {
    const s = getSlugForId(v.id.split('__')[0]);
    if (s) return s;
  }
  // 2. match brand + model_family
  if (!v.brand || !v.model_family) return null;
  const fam = v.model_family;
  const cands = Object.values(CATALOG).filter(
    (e) => e.brand === v.brand && (e.model_family ?? '') === fam,
  );
  if (cands.length === 0) return null;
  let chosen: CatalogEntry | undefined;
  if (cands.length === 1) {
    chosen = cands[0];
  } else if (v.genYear != null) {
    // exact, sinon la génération la plus récente démarrée avant/à genYear
    chosen =
      cands.find((e) => e.gen_year_start === v.genYear) ??
      cands
        .filter((e) => (e.gen_year_start ?? 0) <= v.genYear!)
        .sort((a, b) => (b.gen_year_start ?? 0) - (a.gen_year_start ?? 0))[0];
  }
  chosen = chosen ?? cands.find((e) => e.current_generation) ?? cands[0];
  return chosen ? getSlugForId(chosen.id) : null;
}

/** Toutes les pages (pratique pour sitemap / véhicules similaires). */
export function getAllVehicles(): VehiclePageData[] {
  return getAllVehicleSlugs().map((s) => toPageData(s, index().slugToId.get(s)!));
}
