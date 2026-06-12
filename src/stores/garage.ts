// src/stores/garage.ts
// ─────────────────────────────────────────────────────────────────────────────
// Phase 5 — garage virtuel (§20). Incrément 5.1 (base) + 5.4 (saisie manuelle).
//
// Persistance 100% locale (localStorage, clé `carpiq_garage`), sans
// authentification pour la V2 — même pattern SSR-safe que parcours.ts.
//
// Deux origines d'item :
//   - kind 'slug'   : ajouté depuis les résultats / une page véhicule
//                     (autosuffisant : slug + nom + TCO).
//   - kind 'manual' : saisi par l'utilisateur via le formulaire « Ajouter mon
//                     véhicule » (port de renderGarageForm V1) : marque, modèle,
//                     motorisation, version + année/km/prix/pays/km-an.
// ─────────────────────────────────────────────────────────────────────────────

import { atom } from 'nanostores';

export interface GarageItem {
  /** Clé d'unicité. Pour 'slug' = slug de page véhicule ; pour 'manual' = clé synthétique. */
  slug: string;
  displayName: string;
  /** Coût mensuel CHF si connu au moment de l'ajout (null = à calculer). */
  monthlyTco?: number | null;
  segment?: string;
  /** Timestamp d'ajout (tri antéchronologique). */
  addedAt: number;

  // ── Origine ────────────────────────────────────────────────────────────────
  /** 'slug' (résultats/page) par défaut, 'manual' (formulaire). */
  kind?: 'slug' | 'manual';

  // ── Champs saisie manuelle (kind 'manual') — port renderGarageForm V1 ───────
  gridBrand?: string;
  gridSlug?: string;
  gridPt?: string;
  engineCode?: string | null;
  engineLabel?: string | null;
  year?: number;
  km?: number;
  purchasePrice?: number;
  purchaseYear?: number | null;
  country?: string;
  annualKm?: number;
}

const STORAGE_KEY = 'carpiq_garage';
/** Garde-fou anti-dérive ; un garage utilisateur reste petit. */
const MAX_ITEMS = 12;

export const $garage = atom<GarageItem[]>([]);

function persist(items: GarageItem[]): void {
  if (typeof localStorage === 'undefined') return; // SSR-safe
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    /* quota / mode privé : on ignore, le garage reste en mémoire de session */
  }
}

/** À appeler au montage (page garage, et init app) pour recharger l'état. */
export function hydrateGarage(): void {
  if (typeof localStorage === 'undefined') return;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      $garage.set(
        (parsed as GarageItem[]).filter(
          (x) => x && typeof x.slug === 'string' && typeof x.displayName === 'string',
        ),
      );
    }
  } catch {
    /* JSON corrompu : on repart d'un garage vide */
  }
}

export function isInGarage(slug: string): boolean {
  return $garage.get().some((x) => x.slug === slug);
}

/** Ajoute un véhicule (origine résultats/page). False s'il y était déjà. */
export function addToGarage(item: GarageItem): boolean {
  const cur = $garage.get();
  if (!item.slug || cur.some((x) => x.slug === item.slug)) return false;
  const next = [
    { kind: 'slug' as const, ...item, addedAt: item.addedAt || Date.now() },
    ...cur,
  ].slice(0, MAX_ITEMS);
  $garage.set(next);
  persist(next);
  return true;
}

/** Données du formulaire « Ajouter mon véhicule » (port renderGarageForm V1). */
export interface ManualVehicleInput {
  brand: string;
  slug: string;
  pt: string;
  engineCode?: string | null;
  engineLabel?: string | null;
  /** Libellés pré-résolus pour l'affichage (marque/modèle/motorisation). */
  brandLabel: string;
  modelLabel: string;
  fuelLabel: string;
  year: number;
  km: number;
  purchasePrice: number;
  purchaseYear?: number | null;
  country: string;
  annualKm: number;
}

/**
 * Ajoute un véhicule saisi manuellement. Construit le nom d'affichage et une
 * clé synthétique unique (on autorise plusieurs saisies du même modèle avec des
 * critères différents, comme V1). Le TCO est laissé à null ici : il sera calculé
 * à l'affichage (incrément TCO manuel, cf. moteur).
 */
export function addManualVehicle(input: ManualVehicleInput): GarageItem {
  const base = `${input.brandLabel} ${input.modelLabel} ${input.fuelLabel}`;
  const displayName = input.engineLabel ? `${base} (${input.engineLabel})` : base;
  const addedAt = Date.now();
  const slug = `manual-${input.brand}-${input.slug}-${input.pt}-${input.year}-${addedAt}`;
  const item: GarageItem = {
    slug,
    displayName,
    monthlyTco: null,
    kind: 'manual',
    gridBrand: input.brand,
    gridSlug: input.slug,
    gridPt: input.pt,
    engineCode: input.engineCode ?? null,
    engineLabel: input.engineLabel ?? null,
    year: input.year,
    km: input.km,
    purchasePrice: input.purchasePrice,
    purchaseYear: input.purchaseYear ?? null,
    country: input.country,
    annualKm: input.annualKm,
    addedAt,
  };
  const next = [item, ...$garage.get()].slice(0, MAX_ITEMS);
  $garage.set(next);
  persist(next);
  return item;
}

export function removeFromGarage(slug: string): void {
  const next = $garage.get().filter((x) => x.slug !== slug);
  $garage.set(next);
  persist(next);
}

export function clearGarage(): void {
  $garage.set([]);
  persist([]);
}

/** Remplace tout le garage (set + persist). Utilise par la synchro Supabase. */
export function replaceGarage(items: GarageItem[]): void {
  $garage.set(items);
  persist(items);
}
