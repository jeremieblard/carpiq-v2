/**
 * auth.ts — Authentification Supabase (port de l'AuthService V1).
 * ----------------------------------------------------------------------------
 * Port fidèle de V1 (carpiq-layer1-v64.0.4) :
 *   - Magic link  : signInWithOtp(email)
 *   - Google OAuth: signInWithOAuth({ provider: 'google' })
 *   - signOut, getSession + onAuthStateChange
 *
 * Côté client uniquement (spec V2 §3 : « les pages utilisateur sont rendues
 * côté client après authentification »). La session est persistée par le client
 * Supabase (persistSession: true dans supabase-client.ts) et reprise au retour
 * du magic link / OAuth (detectSessionInUrl par défaut).
 *
 * État exposé via nanostores ($user, $authReady) → consommable dans les îlots
 * Vue avec @nanostores/vue, exactement comme les autres stores.
 */
import { atom } from 'nanostores';
import type { User } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabase-client';

/** Utilisateur courant (null = déconnecté). */
export const $user = atom<User | null>(null);
/** Passe à true une fois la session initiale résolue (évite le flash « déconnecté »). */
export const $authReady = atom<boolean>(false);

/** Visibilité de la modale de connexion/compte (pilotée par le header). */
export const $authModalOpen = atom<boolean>(false);
export function openAuthModal(): void { $authModalOpen.set(true); }
export function closeAuthModal(): void { $authModalOpen.set(false); }

let _inited = false;

/**
 * À appeler une fois au montage (header / layout). Résout la session courante
 * puis écoute les changements (login, logout, refresh token, retour OAuth).
 * SSR-safe : ne fait rien côté serveur.
 */
export function initAuth(): void {
  if (_inited || typeof window === 'undefined') return;
  _inited = true;
  void supabase.auth.getSession().then(({ data }) => {
    $user.set(data.session?.user ?? null);
    $authReady.set(true);
  });
  supabase.auth.onAuthStateChange((_event, session) => {
    $user.set(session?.user ?? null);
  });
}

/** URL de retour après magic link / OAuth = la page courante. */
function currentRedirect(): string | undefined {
  return typeof window !== 'undefined'
    ? window.location.origin + window.location.pathname
    : undefined;
}

/** Magic link (lien de connexion par email). Lève en cas d'erreur. */
export async function signInMagicLink(email: string): Promise<void> {
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: { emailRedirectTo: currentRedirect() },
  });
  if (error) throw error;
}

/** Connexion Google (OAuth). Redirige hors de la page. */
export async function signInGoogle(): Promise<void> {
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: currentRedirect() },
  });
  if (error) throw error;
}

/** Déconnexion. */
export async function signOut(): Promise<void> {
  await supabase.auth.signOut();
}
