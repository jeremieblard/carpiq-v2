/**
 * Préférence pays du constructeur (Classe 4 contexte, optionnelle).
 *
 * Mapping `marque (catalogue, lowercase) → pays d'origine`. Règle : pays du
 * siège/identité de la MARQUE (pas le pays d'assemblage). 3 cas pragmatiques
 * suivent le GROUPE quand le pays réel n'est pas proposé dans la liste UI
 * (cohérent avec Opel→DE, MG→CN du cahier des charges) :
 *   - dacia  → fr  (héritage RO, groupe Renault)   ← flip ici si besoin
 *   - skoda  → de  (héritage CZ, groupe VW)         ← flip ici si besoin
 *   - smart  → de  (origine Mercedes)               ← flip ici si besoin
 *
 * Comportement moteur : si une ou plusieurs préférences sont posées, les
 * marques HORS sélection sont EXCLUES du pool (cf. originExcluded, appelé dans
 * `passes`). Aucune préférence → neutre. Marque non mappée → conservée (jamais
 * exclue par oubli). Garde-fou anti-écran-vide : repli global dans
 * getRecWithTrichotomy si la sélection ne laisse aucun résultat.
 */
export type OriginCountry =
  | 'fr' | 'de' | 'it' | 'se' | 'es' | 'gb' | 'jp' | 'kr' | 'us' | 'cn';

/** Ordre d'affichage UI (drapeau + libellé i18n). */
export const ORIGIN_COUNTRY_ORDER: readonly OriginCountry[] = [
  'fr', 'de', 'it', 'se', 'es', 'gb', 'jp', 'kr', 'us', 'cn',
] as const;

/** Drapeau emoji par pays (zéro asset). */
export const ORIGIN_FLAG: Record<OriginCountry, string> = {
  fr: '🇫🇷', de: '🇩🇪', it: '🇮🇹', se: '🇸🇪', es: '🇪🇸',
  gb: '🇬🇧', jp: '🇯🇵', kr: '🇰🇷', us: '🇺🇸', cn: '🇨🇳',
};

/** Marque (lowercase, telle qu'en catalogue) → pays. */
export const BRAND_COUNTRY: Record<string, OriginCountry> = {
  // France
  renault: 'fr', peugeot: 'fr', citroen: 'fr', ds: 'fr', alpine: 'fr',
  dacia: 'fr',
  // Allemagne
  bmw: 'de', mercedes: 'de', audi: 'de', vw: 'de', porsche: 'de', opel: 'de',
  skoda: 'de', smart: 'de',
  // Italie
  alfa: 'it', fiat: 'it', lancia: 'it', maserati: 'it',
  // Suède
  volvo: 'se', polestar: 'se',
  // Espagne
  seat: 'es', cupra: 'es',
  // Royaume-Uni
  jaguar: 'gb', landrover: 'gb', mini: 'gb',
  // Japon
  toyota: 'jp', honda: 'jp', nissan: 'jp', mazda: 'jp', subaru: 'jp',
  lexus: 'jp', mitsubishi: 'jp', suzuki: 'jp',
  // Corée du Sud
  hyundai: 'kr', kia: 'kr', genesis: 'kr',
  // USA
  ford: 'us', tesla: 'us', jeep: 'us', cadillac: 'us', chevrolet: 'us',
  // Chine
  byd: 'cn', mg: 'cn', nio: 'cn', xpeng: 'cn',
};

/** Pays d'origine d'une marque, ou null si inconnue. */
export function brandCountry(brand: string | null | undefined): OriginCountry | null {
  if (!brand) return null;
  return BRAND_COUNTRY[brand.toLowerCase()] ?? null;
}

/**
 * true si une préférence d'origine est posée ET que la marque n'en fait pas
 * partie (→ exclusion du pool). Aucune préférence → false (neutre). Marque non
 * mappée → false (conservée, jamais exclue par oubli).
 */
export function originExcluded(
  brand: string | null | undefined,
  prefs: readonly string[] | null | undefined,
): boolean {
  if (!prefs || prefs.length === 0) return false;
  const c = brandCountry(brand);
  if (!c) return false;
  return !prefs.includes(c);
}
