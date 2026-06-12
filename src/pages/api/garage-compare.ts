// src/pages/api/garage-compare.ts
// ─────────────────────────────────────────────────────────────────────────────
// Endpoint SSR (§13/§20) — comparaison garage de 2 à 4 véhicules avec les VRAIS
// paramètres du parcours (âge/lieu/usage). Reçoit les véhicules + le profil,
// calcule via le moteur (getVehicleTcoForProfile + getResidualCurve), renvoie
// les données prêtes pour buildComparisonN + les visuels (barres + décote).
//
// SSR explicite (pas de prerender) : calcul dépendant de l'utilisateur.
// ─────────────────────────────────────────────────────────────────────────────

export const prerender = false;

import type { APIRoute } from 'astro';
import { getVehicleBySlug } from '@/lib/vehicles';
import {
  getVehicleTcoForProfile,
  getResidualCurve,
  resolveEntryId,
} from '@/lib/vehicleTco';
import catalogJson from '@/data/vehicle_catalog.json';
import type { ComparisonInput } from '@/lib/vehicleComparison';
import type { ScoringStateRef } from '@/lib/scoring';
import type { Country, KmCategory } from '@/lib/types';

interface ReqVehicle {
  kind: 'slug' | 'manual';
  displayName: string;
  slug?: string;
  // manuel :
  brand?: string;
  model?: string;
  pt?: string;
  year?: number;
  country?: string;
  annualKm?: number;
}
interface ReqBody {
  vehicles: ReqVehicle[];
  profile: ScoringStateRef;
  country: Country;
}

/** Donnée par véhicule pour la vue comparaison (table + visuels). */
export interface GarageCompareVehicle extends ComparisonInput {
  residualCurve: number[] | null;
  age: number | null;
  currency: string;
}

const SEG_FR: Record<string, string> = {
  mini: 'Citadine', small: 'Citadine', compact: 'Compacte', saloon: 'Berline',
  saloon_break: 'Break', compact_break: 'Break compact', executive: 'Berline executive',
  coupe_sport: 'Coupé sport', suv_urban: 'SUV urbain', suv_compact: 'SUV compact',
  suv_family: 'SUV familial', suv_large: 'Grand SUV', mono: 'Monospace', minivan: 'Ludospace',
};
const cur = (c: string) => (c === 'ch' ? 'CHF' : '€');
function kmCategory(annual: number): KmCategory {
  return annual < 11500 ? 'u10' : annual < 21000 ? 'm20' : annual < 34500 ? 'm35' : 'o35';
}

const CAT = (catalogJson as { catalog: Record<string, any> }).catalog;
function entryFields(entryId: string) {
  const e = CAT[entryId];
  if (!e) return { engines: [], reliabilityScore: null, subjective: undefined, segment: '' };
  return {
    engines: Object.values(e.engines ?? {}).map((x: any) => ({
      co2_wltp: x.co2_wltp, fuel_l_100: x.fuel_l_100, elec_wh_km: x.elec_wh_km,
    })),
    reliabilityScore: (e.reliability_score as number | null) ?? null,
    subjective: e.subjective_scores,
    segment: (e.seg ?? [])[0] ?? '',
  };
}

export const POST: APIRoute = async ({ request }) => {
  let body: ReqBody;
  try {
    body = (await request.json()) as ReqBody;
  } catch {
    return new Response(JSON.stringify({ error: 'bad json' }), { status: 400 });
  }
  if (!Array.isArray(body.vehicles)) {
    return new Response(JSON.stringify({ error: 'no vehicles' }), { status: 400 });
  }

  const out: GarageCompareVehicle[] = [];
  for (const rv of body.vehicles.slice(0, 4)) {
    // ── Véhicule catalogue (depuis un slug) ──────────────────────────────────
    if (rv.kind === 'slug' && rv.slug) {
      const v = getVehicleBySlug(rv.slug);
      if (!v) continue;
      const t = getVehicleTcoForProfile(v.id, v.isCurrent, body.profile, body.country);
      out.push({
        slug: rv.slug,
        displayName: v.displayName,
        segmentLabel: SEG_FR[v.segment] ?? 'voiture',
        tco: t ? { monthly: t.monthly, price: t.price, isNew: t.isNew, breakdown: t.breakdown } : null,
        engines: Object.values(v.entry.engines ?? {}).map((e: any) => ({
          co2_wltp: e.co2_wltp, fuel_l_100: e.fuel_l_100, elec_wh_km: e.elec_wh_km,
        })),
        reliabilityScore: (v.entry.reliability_score as number | null | undefined) ?? null,
        subjective: v.subjective,
        residualCurve: getResidualCurve(v.id, body.country),
        age: t?.age ?? null,
        currency: cur(body.country),
      });
      continue;
    }

    // ── Véhicule saisi à la main ─────────────────────────────────────────────
    if (rv.kind === 'manual' && rv.brand && rv.model && rv.pt) {
      const country = ((rv.country as Country) ?? body.country) as Country;
      const entryId = resolveEntryId(rv.brand, rv.model, rv.pt);
      if (!entryId) {
        // Modèle introuvable au catalogue : on renvoie une entrée sans coût
        // (affichée mais non comparable sur les postes TCO).
        out.push({
          slug: rv.slug ?? rv.displayName, displayName: rv.displayName, segmentLabel: 'voiture',
          tco: null, engines: [], reliabilityScore: null,
          residualCurve: null, age: rv.year ? Math.max(0, new Date().getFullYear() - rv.year) : null,
          currency: cur(country),
        });
        continue;
      }
      const age = rv.year ? Math.max(0, new Date().getFullYear() - rv.year) : 5;
      // Usage = profil parcours, mais km/an et pays propres au véhicule saisi.
      const prof: ScoringStateRef = {
        ...body.profile,
        km: rv.annualKm ? kmCategory(rv.annualKm) : body.profile.km,
      };
      const t = getVehicleTcoForProfile(entryId, age === 0, prof, country, age);
      const f = entryFields(entryId);
      out.push({
        slug: rv.slug ?? rv.displayName,
        displayName: rv.displayName,
        segmentLabel: SEG_FR[f.segment] ?? 'voiture',
        tco: t ? { monthly: t.monthly, price: t.price, isNew: t.isNew, breakdown: t.breakdown } : null,
        engines: f.engines,
        reliabilityScore: f.reliabilityScore,
        subjective: f.subjective,
        residualCurve: getResidualCurve(entryId, country),
        age: t?.age ?? age,
        currency: cur(country),
      });
    }
  }

  return new Response(JSON.stringify({ vehicles: out }), {
    headers: { 'content-type': 'application/json' },
  });
};
