/**
 * garage-sync.ts — synchronisation du garage avec Supabase (par utilisateur).
 * ----------------------------------------------------------------------------
 * Réalise la promesse « votre garage est synchronisé sur tous vos appareils ».
 *
 *   - Login  : on tire le garage distant (user_garages.data) et on le FUSIONNE
 *              avec le garage local (union par slug), puis on repousse l'union.
 *   - Change : tout ajout/retrait local est poussé vers Supabase (si connecté).
 *   - Logout : on vide le garage LOCAL (le distant reste, et se restaure au
 *              re-login) — évite qu'un garage « fuite » entre deux comptes sur
 *              le même navigateur.
 *
 * Dégradation propre : si la table/RLS n'est pas encore en place, les appels
 * échouent en silence (warning console), le garage local continue de marcher.
 *
 * Client uniquement. Idempotent (appelable plusieurs fois sans effet de bord).
 */
import { supabase } from '@/lib/supabase-client';
import { $user } from './auth';
import { $garage, replaceGarage, hydrateGarage, clearGarage, type GarageItem } from './garage';

const MAX_ITEMS = 12;

let _inited = false;
let _currentUserId: string | null = null;

/** Union par slug, tri antéchronologique, plafonné. Le local gagne en cas d'égalité de slug. */
function mergeGarages(local: GarageItem[], remote: GarageItem[]): GarageItem[] {
  const bySlug = new Map<string, GarageItem>();
  for (const it of [...local, ...remote]) {
    if (it && typeof it.slug === 'string' && !bySlug.has(it.slug)) {
      bySlug.set(it.slug, it);
    }
  }
  return Array.from(bySlug.values())
    .sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0))
    .slice(0, MAX_ITEMS);
}

async function pullRemote(userId: string): Promise<GarageItem[]> {
  try {
    const { data, error } = await supabase
      .from('user_garages')
      .select('data')
      .eq('user_id', userId)
      .maybeSingle();
    if (error) {
      console.warn('[garage-sync] pull:', error.message);
      return [];
    }
    const d = (data as { data?: unknown } | null)?.data;
    return Array.isArray(d) ? (d as GarageItem[]) : [];
  } catch (e) {
    console.warn('[garage-sync] pull exception:', e);
    return [];
  }
}

async function pushRemote(userId: string, items: GarageItem[]): Promise<void> {
  try {
    const { error } = await supabase
      .from('user_garages')
      .upsert(
        { user_id: userId, data: items, updated_at: new Date().toISOString() },
        { onConflict: 'user_id' },
      );
    if (error) console.warn('[garage-sync] push:', error.message);
  } catch (e) {
    console.warn('[garage-sync] push exception:', e);
  }
}

/** À appeler une fois au montage (header). SSR-safe, idempotent. */
export function initGarageSync(): void {
  if (_inited || typeof window === 'undefined') return;
  _inited = true;

  // S'assure que le garage local est chargé avant toute fusion.
  hydrateGarage();

  // Pousse vers Supabase à chaque changement local (uniquement si connecté).
  $garage.listen((items) => {
    if (!_currentUserId) return;
    void pushRemote(_currentUserId, items);
  });

  // Réagit au login / logout.
  $user.subscribe((user) => {
    const uid = user?.id ?? null;
    if (uid === _currentUserId) return;
    const wasLoggedIn = _currentUserId !== null;
    _currentUserId = uid;

    if (!uid) {
      // Déconnexion réelle : on vide le local (le distant est conservé).
      if (wasLoggedIn) clearGarage();
      return;
    }

    // Login : pull distant -> fusion avec local -> set+persist (le listen repousse l'union).
    void (async () => {
      const remote = await pullRemote(uid);
      const merged = mergeGarages($garage.get(), remote);
      replaceGarage(merged);
    })();
  });
}
