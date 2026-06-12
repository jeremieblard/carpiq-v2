/**
 * track_v2.ts — Tracking comportemental CarPIQ V2
 * ----------------------------------------------------------------------------
 * Port TypeScript du socle V1 (carpiq-layer1-v64, suffixe `_v64`) + ajouts V2.
 *
 * Fidèle à V1 :
 *   - double-track Mixpanel (immédiat) + Supabase (bufferisé 10 events / 5 s) ;
 *   - anonymous_user_id  : 'anon_' + uuid en localStorage (clé carpiq_anon_id) ;
 *   - session_id         : 'sess_' + uuid en sessionStorage, timeout 30 min ;
 *   - table              : user_behavioral_events ;
 *   - flush sur visibilitychange/pagehide.
 *
 * Principe 2 du spec (NON négociable) : ce module est PUREMENT passif. Il LIT
 * l'état applicatif et l'envoie ; il n'écrit JAMAIS vers le moteur de reco.
 *
 * Le client Supabase est INJECTÉ via initTracking({ client }) au démarrage —
 * aucune dépendance sur un chemin d'import, aucune clé en dur.
 */

/* ============================================================================
 * Types
 * ========================================================================== */

/** Sous-ensemble du client Supabase réellement utilisé (insert seul). */
export interface SupabaseLike {
  from(table: string): { insert(rows: unknown[]): Promise<{ error: unknown }> };
}

export type MpTrackFn = (eventType: string, props?: Record<string, unknown>) => void;

export type ParcoursMode = 'technique' | 'novice' | null;

/** Events connus (V1 conservés + V2). `string` reste accepté (forward-compat). */
export type TrackEventType =
  // ── Conservés V1 ──
  | 'page_view'
  | 'consent_given'
  | 'criteria_modified'
  | 'funnel_abandoned'
  | 'vehicle_card_viewed'
  | 'subjective_completed'
  // ── Nouveaux V2 ──
  | 'inline_criteria_modified'
  | 'geolocation_detected'
  | 'parcours_mode_switched'
  | 'age_class_navigated'
  | 'external_marketplace_clicked'
  | 'subjective_completed_with_context'
  | (string & {});

export interface TrackContextData {
  page_path?: string | null;
  user_agent?: string | null;
  viewport_width?: number | null;
  viewport_height?: number | null;
  referrer?: string | null;
  utm?: Record<string, unknown>;
  step?: number | string | null;
  // ── Ajouts V2 ──
  device_os?: string;
  parcours_mode?: ParcoursMode;
  version_app?: string;
  country_detection_method?: string;
  session_duration_seconds?: number;
  is_authenticated?: boolean;
  is_returning_user?: boolean;
  [k: string]: unknown;
}

interface TrackingConfig {
  /** Client Supabase V2 (obligatoire pour l'envoi ; sinon events bufferisés). */
  client?: SupabaseLike | null;
  /** Fonction Mixpanel existante (mpTrack). Optionnelle. */
  mpTrack?: MpTrackFn | null;
  /** Renvoie true si l'utilisateur a consenti au tracking (RGPD). */
  consentGetter?: () => boolean;
  /** Renvoie le mode de parcours courant ('technique' | 'novice' | null). */
  parcoursMode?: () => ParcoursMode;
  /** Renvoie l'id utilisateur connecté, ou null. */
  getUserId?: () => string | null;
  /** Renvoie { country, method } détectés, ou null. */
  getCountry?: () => { country: string | null; method: string } | null;
  /** Renvoie la langue courante ('fr' | 'en' | …). */
  getLanguage?: () => string | null;
  /** Version applicative (défaut 'v2'). */
  versionApp?: string;
  /** Active les logs console de debug. */
  debug?: boolean;
}

/* ============================================================================
 * Constantes (identiques V1)
 * ========================================================================== */

const TRACK_LS_ANON_KEY = 'carpiq_anon_id';
const TRACK_SS_SESSION_KEY = 'carpiq_session_v64';
const TRACK_SESSION_TIMEOUT_MS = 30 * 60 * 1000; // 30 min
const TRACK_BUFFER_MAX = 10;
const TRACK_BUFFER_FLUSH_MS = 5000; // 5 s
const TRACK_TABLE = 'user_behavioral_events';
const TRACK_CONSENT_LS_KEY = 'carpiq_tracking_consent';

/* ============================================================================
 * Config (injectée via initTracking)
 * ========================================================================== */

let _client: SupabaseLike | null = null;
let _mp: MpTrackFn | null = null;
let _consentGetter: () => boolean = _defaultConsent;
let _parcoursModeGetter: () => ParcoursMode = () => null;
let _getUserId: () => string | null = () => null;
let _getCountry: () => { country: string | null; method: string } | null = () => null;
let _getLanguage: () => string | null = _defaultLanguage;
let _versionApp = 'v2';
let _debug = false;
let _hooksInstalled = false;

export function initTracking(cfg: TrackingConfig = {}): void {
  if (cfg.client !== undefined) _client = cfg.client;
  if (cfg.mpTrack !== undefined) _mp = cfg.mpTrack;
  if (cfg.consentGetter) _consentGetter = cfg.consentGetter;
  if (cfg.parcoursMode) _parcoursModeGetter = cfg.parcoursMode;
  if (cfg.getUserId) _getUserId = cfg.getUserId;
  if (cfg.getCountry) _getCountry = cfg.getCountry;
  if (cfg.getLanguage) _getLanguage = cfg.getLanguage;
  if (cfg.versionApp) _versionApp = cfg.versionApp;
  if (typeof cfg.debug === 'boolean') _debug = cfg.debug;
  _installLifecycleHooks();
}

/** Permet d'attacher le client après coup (ex. quand l'auth est prête). */
export function setTrackingClient(client: SupabaseLike | null): void {
  _client = client;
}

/** Consentement par défaut : localStorage > variable globale (fallback V1). */
function _defaultConsent(): boolean {
  try {
    if (localStorage.getItem(TRACK_CONSENT_LS_KEY) === 'true') return true;
  } catch (e) { /* localStorage indispo */ }
  const g = globalThis as unknown as { _trackingConsented?: boolean };
  return g._trackingConsented === true;
}

function _defaultLanguage(): string | null {
  try {
    const p = location.pathname;
    if (p.startsWith('/en')) return 'en';
    if (p.startsWith('/fr')) return 'fr';
  } catch (e) { /* noop */ }
  return (typeof navigator !== 'undefined' && navigator.language) ? navigator.language.slice(0, 2) : null;
}

function _log(...args: unknown[]): void {
  if (_debug) console.log('[track_v2]', ...args);
}

/* ============================================================================
 * 1. Identité : anonymous_user_id (localStorage) + session_id (sessionStorage)
 * ========================================================================== */

let _isReturningUser = false;

function _uuid(): string {
  try {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  } catch (e) { /* noop */ }
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

function getOrCreateAnonymousId(): string {
  try {
    let id = localStorage.getItem(TRACK_LS_ANON_KEY);
    if (!id) {
      id = 'anon_' + _uuid();
      localStorage.setItem(TRACK_LS_ANON_KEY, id);
      _isReturningUser = false;
    } else {
      _isReturningUser = true;
    }
    return id;
  } catch (e) {
    // localStorage bloqué (mode privé strict) → id volatil en mémoire
    const g = globalThis as unknown as { _track_v2_volatile_anon?: string };
    if (!g._track_v2_volatile_anon) g._track_v2_volatile_anon = 'anon_vol_' + _uuid();
    return g._track_v2_volatile_anon;
  }
}

interface SessionInfo { id: string; startTime: number; lastActivity: number; }

function getOrCreateSession(): SessionInfo {
  const now = Date.now();
  try {
    const raw = sessionStorage.getItem(TRACK_SS_SESSION_KEY);
    if (raw) {
      const s = JSON.parse(raw) as SessionInfo;
      if (s && s.id && s.lastActivity && now - s.lastActivity < TRACK_SESSION_TIMEOUT_MS) {
        s.lastActivity = now;
        sessionStorage.setItem(TRACK_SS_SESSION_KEY, JSON.stringify(s));
        return s;
      }
    }
    const fresh: SessionInfo = { id: 'sess_' + _uuid(), startTime: now, lastActivity: now };
    sessionStorage.setItem(TRACK_SS_SESSION_KEY, JSON.stringify(fresh));
    return fresh;
  } catch (e) {
    const g = globalThis as unknown as { _track_v2_volatile_sess?: SessionInfo };
    if (!g._track_v2_volatile_sess) {
      g._track_v2_volatile_sess = { id: 'sess_vol_' + _uuid(), startTime: now, lastActivity: now };
    }
    return g._track_v2_volatile_sess;
  }
}

/* ============================================================================
 * 2. Helpers de capture contextuelle (V1 + ajouts V2, cf. spec §5.2)
 * ========================================================================== */

function getDeviceType(): 'mobile' | 'tablet' | 'desktop' {
  const w = (typeof window !== 'undefined' && window.innerWidth) || 1024;
  const ua = (typeof navigator !== 'undefined' && navigator.userAgent) || '';
  if (/iPad|Tablet/i.test(ua) || (w >= 768 && w < 1024)) return 'tablet';
  if (w < 768 || /Mobi|Android|iPhone/i.test(ua)) return 'mobile';
  return 'desktop';
}

function getDeviceOS(): string {
  const ua = (typeof navigator !== 'undefined' && navigator.userAgent) || '';
  if (/iPhone|iPad|iPod/.test(ua)) return 'iOS';
  if (/Android/.test(ua)) return 'Android';
  if (/Windows/.test(ua)) return 'Windows';
  if (/Mac/.test(ua)) return 'macOS';
  if (/Linux/.test(ua)) return 'Linux';
  return 'Unknown';
}

/* ============================================================================
 * 3. Buffer + flush (10 events / 5 s) — identique V1
 * ========================================================================== */

interface BufferState {
  events: unknown[];
  flushTimer: ReturnType<typeof setTimeout> | null;
  flushing: boolean;
  totalQueued: number;
}
const _buffer: BufferState = { events: [], flushTimer: null, flushing: false, totalQueued: 0 };

function _scheduleFlush(): void {
  if (_buffer.flushTimer) return;
  _buffer.flushTimer = setTimeout(() => {
    _buffer.flushTimer = null;
    void _flush('timer');
  }, TRACK_BUFFER_FLUSH_MS);
}

function _clearFlushTimer(): void {
  if (_buffer.flushTimer) {
    clearTimeout(_buffer.flushTimer);
    _buffer.flushTimer = null;
  }
}

async function _flush(reason: string): Promise<void> {
  if (_buffer.flushing) return;
  if (_buffer.events.length === 0) return;
  _buffer.flushing = true;
  _clearFlushTimer();

  if (!_client) {
    // Pas de client → on garde en queue jusqu'à initTracking({ client }) (cf. V1)
    _buffer.flushing = false;
    _log('flush abort : no supabase client');
    return;
  }

  const batch = _buffer.events.splice(0, _buffer.events.length);
  try {
    const { error } = await _client.from(TRACK_TABLE).insert(batch);
    if (error) {
      // échec → on remet le batch en tête de queue pour réessai
      _buffer.events.unshift(...batch);
      _log('flush error, requeued', batch.length, error);
    } else {
      _log('flushed', batch.length, '(reason:', reason + ')');
    }
  } catch (e) {
    _buffer.events.unshift(...batch);
    _log('flush exception', (e as Error)?.message);
  } finally {
    _buffer.flushing = false;
    if (_buffer.events.length > 0) _scheduleFlush();
  }
}

/** Flush immédiat exposé (ex. avant une navigation SPA volontaire). */
export function flushTracking(): void {
  void _flush('manual');
}

/* ============================================================================
 * 4. Fonction principale
 * ========================================================================== */

export function trackBehavioralEvent_v2(
  eventType: TrackEventType,
  eventData?: Record<string, unknown>,
  contextData?: TrackContextData,
): void {
  // RGPD : aucun envoi sans consentement (Principe 1 du spec).
  if (!_consentGetter()) return;
  if (!eventType || typeof eventType !== 'string') return;

  const anonId = getOrCreateAnonymousId();
  const session = getOrCreateSession();
  const now = Date.now();

  // 1. Mixpanel : immédiat (si dispo)
  try {
    if (_mp) {
      _mp(eventType, Object.assign({ session_id_v2: session.id, anon_id_v2: anonId }, eventData || {}));
    }
  } catch (e) { /* silent */ }

  // 2. Supabase : bufferisé
  const country = _getCountry();
  const ctx: TrackContextData = Object.assign(
    {
      page_path: typeof location !== 'undefined' ? location.pathname : null,
      user_agent: typeof navigator !== 'undefined' && navigator.userAgent ? navigator.userAgent.substring(0, 200) : null,
      viewport_width: (typeof window !== 'undefined' && window.innerWidth) || null,
      viewport_height: (typeof window !== 'undefined' && window.innerHeight) || null,
      referrer: typeof document !== 'undefined' && document.referrer ? document.referrer.substring(0, 200) : null,
      utm: _readUtm(),
      // ── Ajouts V2 ──
      device_os: getDeviceOS(),
      parcours_mode: _parcoursModeGetter(),
      version_app: _versionApp,
      country_detection_method: country?.method ?? 'unknown',
      session_duration_seconds: Math.round((now - session.startTime) / 1000),
      is_authenticated: _getUserId() != null,
      is_returning_user: _isReturningUser,
    },
    contextData || {},
  );

  const evt = {
    anonymous_user_id: anonId,
    session_id: session.id,
    user_id: _getUserId(),
    event_type: eventType,
    event_data: eventData || {},
    context_data: ctx,
    country: country?.country ?? null,
    language: _getLanguage(),
    device_type: getDeviceType(),
    timestamp_client: new Date(now).toISOString(),
  };

  _buffer.events.push(evt);
  _buffer.totalQueued++;

  if (_buffer.events.length >= TRACK_BUFFER_MAX) {
    void _flush('full');
  } else {
    _scheduleFlush();
  }
}

function _readUtm(): Record<string, unknown> {
  const g = globalThis as unknown as { _utmParams?: Record<string, unknown> };
  return g._utmParams && typeof g._utmParams === 'object' ? g._utmParams : {};
}

/* ============================================================================
 * 5. Helpers typés pour les 6 nouveaux events V2 (cf. spec)
 *    → l'instrumentation par page appellera ceux-là (signatures explicites).
 * ========================================================================== */

export const trackV2 = {
  inlineCriteriaModified(data: {
    criterion_modified: string;
    old_value?: unknown;
    new_value?: unknown;
    recommendation_changed?: boolean;
    previous_top_recommendation?: string | null;
    new_top_recommendation?: string | null;
  }): void {
    trackBehavioralEvent_v2('inline_criteria_modified', data as Record<string, unknown>);
  },
  geolocationDetected(data: {
    country_detected: string | null;
    region_detected?: string | null;
    detection_method: 'geolocation_api' | 'ip_inference';
    detection_confidence?: 'high' | 'medium' | 'low';
    user_modified_after?: boolean;
  }): void {
    trackBehavioralEvent_v2('geolocation_detected', data as Record<string, unknown>);
  },
  parcoursModeSwitched(data: { from: ParcoursMode; to: ParcoursMode }): void {
    trackBehavioralEvent_v2('parcours_mode_switched', data as Record<string, unknown>);
  },
  ageClassNavigated(data: { from_age?: number; to_age: number; method: 'swipe' | 'click' }): void {
    trackBehavioralEvent_v2('age_class_navigated', data as Record<string, unknown>);
  },
  externalMarketplaceClicked(data: { marketplace: string; vehicle_id?: string; url?: string }): void {
    trackBehavioralEvent_v2('external_marketplace_clicked', data as Record<string, unknown>);
  },
  subjectiveCompletedWithContext(data: Record<string, unknown>): void {
    trackBehavioralEvent_v2('subjective_completed_with_context', data);
  },
};

/* ============================================================================
 * 6. Helper vehicle_card_viewed (spec A1) — IntersectionObserver réutilisable
 * ========================================================================== */

export interface CardViewData {
  vehicle_id: string;
  position_in_list?: number;
  card_class?: string; // 'neuf' | '2_ans' | '5_ans' | '7_ans' | '10_ans'
  is_recommended?: boolean;
  is_in_garage?: boolean;
}

/**
 * Observe une carte véhicule et émet `vehicle_card_viewed` UNE seule fois,
 * quand l'élément est > 50 % visible pendant > 500 ms (spec A1).
 * Retourne une fonction de nettoyage à appeler dans onUnmounted().
 */
export function observeCardView(el: Element, data: CardViewData): () => void {
  if (typeof IntersectionObserver === 'undefined') return () => {};
  let fired = false;
  let timer: ReturnType<typeof setTimeout> | null = null;
  const clearTimer = () => { if (timer) { clearTimeout(timer); timer = null; } };

  const obs = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (fired) return;
        if (e.isIntersecting && e.intersectionRatio > 0.5) {
          if (!timer) {
            timer = setTimeout(() => {
              fired = true;
              trackBehavioralEvent_v2('vehicle_card_viewed', data as Record<string, unknown>);
              obs.disconnect();
            }, 500);
          }
        } else {
          clearTimer();
        }
      }
    },
    { threshold: [0, 0.5, 1] },
  );
  obs.observe(el);
  return () => { clearTimer(); obs.disconnect(); };
}

/* ============================================================================
 * 7. Hooks cycle de vie de page (flush prioritaire) — identique V1
 * ========================================================================== */

function _installLifecycleHooks(): void {
  if (_hooksInstalled || typeof window === 'undefined') return;
  _hooksInstalled = true;

  // visibilitychange → hidden : flush async (le plus fiable, best practice moderne)
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') void _flush('hidden');
  });

  // pagehide / beforeunload : tentative best-effort (peut être interrompue)
  const onLeave = () => { void _flush('unload'); };
  window.addEventListener('pagehide', onLeave);
  window.addEventListener('beforeunload', onLeave);
}
