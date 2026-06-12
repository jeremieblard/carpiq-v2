/**
 * Détection automatique du pays — port strict de V1 (`carpiq-layer1-v64_0_4.html`,
 * `let activeCountry = function(){…}()` ligne 10589).
 *
 * V1 NE fait PAS de géolocalisation GPS (pas de prompt de permission). Il déduit
 * le pays de :
 *   1. le fuseau horaire (`Intl.DateTimeFormat().resolvedOptions().timeZone`)
 *   2. à défaut, `navigator.languages`
 *   3. défaut final : 'fr'
 *
 * Le résultat est destiné à pré-sélectionner le pays dans le funnel (l'utilisateur
 * peut toujours le changer). Conforme RGPD : aucune donnée de localisation précise.
 */
import type { Country } from './types';

/** Fuseau → pays. Source V1 l.10592-10606. */
const TZ_MAP: Record<string, Country> = {
  'Europe/Paris': 'fr',
  'Europe/Brussels': 'be',
  'Europe/Bruxelles': 'be',
  'Europe/Amsterdam': 'nl',
  'Europe/Zurich': 'ch',
  'Europe/Bern': 'ch',
  'Europe/Berlin': 'de',
  'Europe/Frankfurt': 'de',
  'Europe/Munich': 'de',
  'Europe/Madrid': 'es',
  'Europe/Rome': 'it',
  'Europe/Lisbon': 'pt',
  'Europe/Luxembourg': 'lu',
};

/** Locale → pays. Source V1 l.10611-10624. */
const LANG_MAP: Record<string, Country> = {
  'fr-fr': 'fr',
  'fr-be': 'be',
  'fr-ch': 'ch',
  'fr-lu': 'lu',
  'nl-nl': 'nl',
  'nl-be': 'be',
  'de-de': 'de',
  'de-at': 'de',
  'de-ch': 'ch',
  'es-es': 'es',
  'it-it': 'it',
  'it-ch': 'it',
  'pt-pt': 'pt',
};

/**
 * Déduit le pays utilisateur. Sans effet de bord, sûr en SSR (try/catch +
 * garde sur `navigator`). Défaut 'fr' comme V1.
 */
export function detectCountry(): Country {
  // 1. Fuseau horaire
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    const c = TZ_MAP[tz];
    if (c) return c;
  } catch {
    /* Intl indisponible (SSR / vieux moteur) → on continue */
  }

  // 2. Langues du navigateur
  if (typeof navigator !== 'undefined') {
    const langs = navigator.languages ?? [navigator.language];
    for (const l of langs) {
      const c = LANG_MAP[(l || '').toLowerCase()];
      if (c) return c;
    }
  }

  // 3. Défaut
  return 'fr';
}
