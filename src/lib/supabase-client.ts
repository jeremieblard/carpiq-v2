/**
 * supabase-client.ts — Client Supabase V2 (singleton)
 * ----------------------------------------------------------------------------
 * V1 utilisait le CDN `window.supabase` + clés en dur. V2 (bundlé) utilise le
 * package `@supabase/supabase-js`.
 *
 * Projet repris du V1 (même backend → continuité du tracking et des tables).
 * Surchargeable par variables d'environnement Astro (recommandé en prod) :
 *   PUBLIC_SUPABASE_URL=...
 *   PUBLIC_SUPABASE_ANON_KEY=...
 * (préfixe PUBLIC_ obligatoire pour être exposé côté client).
 *
 * La clé est une clé *publishable / anon* (publique par conception) : la
 * sécurité repose sur les politiques RLS côté Supabase (INSERT-only sur
 * user_behavioral_events, cf. spec §12.2), pas sur le secret de la clé.
 *
 * Prérequis : npm install @supabase/supabase-js
 */

import { createClient } from '@supabase/supabase-js';

const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env ?? {};

const SUPABASE_URL = env.PUBLIC_SUPABASE_URL ?? 'https://kymhdhuviezuhsmgpkyy.supabase.co';
const SUPABASE_ANON_KEY =
  env.PUBLIC_SUPABASE_ANON_KEY ?? 'sb_publishable_2s0G73l4MPs9CykgzoP4DQ_Q6WiqjZC';

/** Client unique partagé dans toute l'app. */
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});

export default supabase;
