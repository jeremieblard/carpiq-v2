/**
 * Client de l'API de recommandation (Phase 3, décision Q2 = API route SSR).
 *
 * Le moteur (getRec) tourne côté serveur car ses données pèsent ~8.5 MB
 * (vehicle_catalog 1.75 MB + price_grid 6.6 MB + depr_curves 211 KB) — non
 * expédiables au navigateur. Le client POST { stRef, country }, reçoit RecResult.
 *
 * RecResult est self-contained : un seul refCar (Vehicle complet, bilingue),
 * deux TcoResult, et ptComp. Aucun catalogue exposé.
 */

import { atom } from 'nanostores';
import type { ScoringStateRef } from '@/lib/scoring';
import type { RecResult } from '@/lib/recommendation';
import type { Country } from '@/lib/types';

export interface RecommendRequest {
  stRef: ScoringStateRef;
  country: Country;
}

export type RecStatus = 'idle' | 'loading' | 'success' | 'error';

export const $recResult = atom<RecResult | null>(null);
export const $recStatus = atom<RecStatus>('idle');
export const $recError = atom<string | null>(null);

/**
 * Appelle /api/recommend. Met à jour les atoms d'état pour que HeroResult /
 * ResultCard réagissent (loading → success/error).
 */
export async function fetchRecommendation(req: RecommendRequest): Promise<void> {
  $recStatus.set('loading');
  $recError.set(null);
  try {
    const res = await fetch('/api/recommend', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req),
    });
    if (!res.ok) {
      throw new Error(`Recommend HTTP ${res.status}`);
    }
    const data = (await res.json()) as RecResult;
    $recResult.set(data);
    $recStatus.set('success');
  } catch (e) {
    $recError.set(e instanceof Error ? e.message : String(e));
    $recStatus.set('error');
  }
}
