/**
 * consent.ts — Consentement RGPD CarPIQ V2 (cf. spec §6.2)
 * ----------------------------------------------------------------------------
 * 3 catégories :
 *   - essential : cookies techniques (session, auth) — toujours actifs.
 *   - analytics : Mixpanel + Supabase pour amélioration interne (togglable).
 *   - b2b       : agrégation/anonymisation pour partenaires (togglable).
 *
 * Le tracking comportemental démarre si `analytics` OU `b2b` est accepté.
 *
 * Stockage : un objet structuré en localStorage (`carpiq_consent_v2`) + un
 * miroir booléen (`carpiq_tracking_consent`) que track_v2 lit par défaut.
 * Aucune capture tant qu'aucune décision n'a été prise.
 */

export interface ConsentChoice {
  essential: true;
  analytics: boolean;
  b2b: boolean;
  ts: string; // ISO date de la décision
  v: number; // version du schéma de consentement
}

const CONSENT_KEY = 'carpiq_consent_v2';
const TRACKING_FLAG_KEY = 'carpiq_tracking_consent'; // miroir lu par track_v2 (défaut)
const CONSENT_VERSION = 1;

/** Décision stockée, ou null si l'utilisateur n'a pas encore choisi. */
export function getConsent(): ConsentChoice | null {
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const c = JSON.parse(raw) as ConsentChoice;
    if (!c || typeof c.analytics !== 'boolean' || c.v !== CONSENT_VERSION) return null;
    return c;
  } catch (e) {
    return null;
  }
}

/** L'utilisateur a-t-il déjà fait un choix (→ ne plus afficher la bannière) ? */
export function hasDecided(): boolean {
  return getConsent() !== null;
}

/** Tracking comportemental autorisé (analytics OU b2b). */
export function hasTrackingConsent(): boolean {
  const c = getConsent();
  return !!c && (c.analytics || c.b2b);
}

/** Partage B2B (données agrégées) autorisé. */
export function hasB2BConsent(): boolean {
  const c = getConsent();
  return !!c && c.b2b;
}

/** Enregistre le choix + met à jour le miroir booléen lu par track_v2. */
export function setConsent(analytics: boolean, b2b: boolean): ConsentChoice {
  const choice: ConsentChoice = {
    essential: true,
    analytics,
    b2b,
    ts: new Date().toISOString(),
    v: CONSENT_VERSION,
  };
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify(choice));
    localStorage.setItem(TRACKING_FLAG_KEY, String(analytics || b2b));
  } catch (e) {
    // localStorage indispo → fallback global (track_v2 lit aussi _trackingConsented)
    (globalThis as unknown as { _trackingConsented?: boolean })._trackingConsented = analytics || b2b;
  }
  return choice;
}

export function acceptAll(): ConsentChoice {
  return setConsent(true, true);
}

export function rejectAll(): ConsentChoice {
  return setConsent(false, false);
}
