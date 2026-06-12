/**
 * i18n CarPIQ V2 — helpers et types pour l'internationalisation.
 *
 * Stack : Astro i18n natif (pas de lib tierce).
 *
 * Usage typique dans une page :
 *
 *   ---
 *   import { getLangFromUrl, useT } from '../../i18n';
 *   const lang = getLangFromUrl(Astro.url);
 *   const t = useT(lang);
 *   ---
 *   <h1>{t('home.title')}</h1>
 *
 * Usage typique dans un composant Vue (avec props.lang) :
 *
 *   <script setup lang="ts">
 *   import { useT, type Lang } from '../../i18n';
 *   const props = defineProps<{ lang: Lang }>();
 *   const t = useT(props.lang);
 *   </script>
 *   <template><h1>{{ t('home.title') }}</h1></template>
 *
 * Note : les composants Vue ne peuvent pas appeler `Astro.url`, donc la
 * langue doit leur être passée en prop depuis la page Astro parent.
 */
import fr from './fr';
import en from './en';
import de from './de';
import nl from './nl';
import es from './es';
import it from './it';
// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────
/** Langues supportées. FR/EN au lancement ; DE/NL/ES/IT héritent du FR tant que
 *  les traductions ne sont pas fournies (cf. i18n/{de,nl,es,it}.ts). */
export const LANGUAGES = ['fr', 'en', 'de', 'nl', 'es', 'it'] as const;
export type Lang = (typeof LANGUAGES)[number];
/** Langue par défaut. */
export const DEFAULT_LANG: Lang = 'fr';
/** Noms natifs des langues (pour le sélecteur — pas besoin de traduction). */
export const LANGUAGE_NAMES: Record<Lang, string> = {
  fr: 'Français',
  en: 'English',
  de: 'Deutsch',
  nl: 'Nederlands',
  es: 'Español',
  it: 'Italiano',
};
/**
 * Langue par défaut selon le pays (auto-sélection). Marchés couverts : be/ch/de/es/fr/it/nl.
 * Pays multilingues : CH (FR/DE/IT) et BE (FR/NL) → défaut FR, l'utilisateur peut
 * changer manuellement (choix mémorisé par l'URL). Pays non listé → DEFAULT_LANG.
 */
export const LANG_FOR_COUNTRY: Record<string, Lang> = {
  fr: 'fr',
  ch: 'fr', // Suisse : multilingue → défaut FR
  be: 'fr', // Belgique : multilingue → défaut FR
  de: 'de',
  at: 'de', // Autriche
  nl: 'nl',
  es: 'es',
  it: 'it',
};
/** Résout la langue par défaut d'un code pays (ISO-2, ex. 'ch'). Fallback DEFAULT_LANG. */
export function langForCountry(country: string | undefined | null): Lang {
  if (!country) return DEFAULT_LANG;
  return LANG_FOR_COUNTRY[country.toLowerCase()] ?? DEFAULT_LANG;
}
/**
 * Le dictionnaire FR est la source de vérité du type Dictionary.
 * Les autres langues doivent matcher exactement ces clés (TypeScript râle sinon).
 */
export type Dictionary = typeof fr;
export type TranslationKey = NestedKeyOf<Dictionary>;
/** Génère un type union de toutes les clés imbriquées en notation `a.b.c`. */
type NestedKeyOf<T> = T extends object
  ? {
      [K in keyof T]: K extends string
        ? T[K] extends object
          ? `${K}` | `${K}.${NestedKeyOf<T[K]>}`
          : `${K}`
        : never;
    }[keyof T]
  : never;
// ─────────────────────────────────────────────────────────────────────────────
// Registry des dictionnaires
// ─────────────────────────────────────────────────────────────────────────────
const dictionaries: Record<Lang, Dictionary> = {
  fr,
  en,
  de,
  nl,
  es,
  it,
};
// ─────────────────────────────────────────────────────────────────────────────
// Helpers publics
// ─────────────────────────────────────────────────────────────────────────────
/**
 * Extrait la langue depuis l'URL Astro (`Astro.url`).
 *
 * Exemples :
 *   /fr/tokens → 'fr'
 *   /en/components → 'en'
 *   / → 'fr' (default)
 *   /unknown/foo → 'fr' (fallback car 'unknown' n'est pas dans LANGUAGES)
 */
export function getLangFromUrl(url: URL): Lang {
  const seg = url.pathname.split('/')[1];
  return LANGUAGES.includes(seg as Lang) ? (seg as Lang) : DEFAULT_LANG;
}
/**
 * Retourne une fonction `t(key)` qui résout une clé de traduction
 * (notation `a.b.c`) dans la langue donnée.
 *
 * Avec fallback automatique sur la default locale si la clé n'existe pas
 * dans la langue demandée. Si elle n'existe pas non plus dans la default
 * locale, retourne la clé elle-même (utile pour identifier les manques en dev).
 */
export function useT(lang: Lang): (key: TranslationKey) => string {
  const dict = dictionaries[lang] ?? dictionaries[DEFAULT_LANG];
  const fallback = dictionaries[DEFAULT_LANG];
  return (key: TranslationKey): string => {
    const value = resolveKey(dict, key) ?? resolveKey(fallback, key);
    return value ?? key;
  };
}
/** Résout une clé dot-notée dans un objet. */
function resolveKey(obj: unknown, key: string): string | undefined {
  const parts = key.split('.');
  let current: unknown = obj;
  for (const p of parts) {
    if (current && typeof current === 'object' && p in current) {
      current = (current as Record<string, unknown>)[p];
    } else {
      return undefined;
    }
  }
  return typeof current === 'string' ? current : undefined;
}
/**
 * Convertit un path actuel vers son équivalent dans une autre langue.
 *
 * Exemples :
 *   pathInLang('/fr/tokens', 'en') → '/en/tokens'
 *   pathInLang('/fr/', 'en') → '/en/'
 *   pathInLang('/', 'en') → '/en/'
 *
 * Utilisé par LanguageSwitcher pour générer le lien vers l'autre langue.
 */
export function pathInLang(currentPath: string, targetLang: Lang): string {
  // Retire le préfixe de langue actuel s'il existe
  const segments = currentPath.split('/').filter(Boolean);
  const firstSeg = segments[0];
  if (firstSeg && LANGUAGES.includes(firstSeg as Lang)) {
    segments.shift();
  }
  return `/${targetLang}/${segments.join('/')}` + (currentPath.endsWith('/') ? '' : '');
}
