/**
 * market-links.ts — Génération de liens vers les annonces du marché local (§11.15).
 *
 * `getMarketSearchUrl(input, country)` construit une URL de recherche pré-filtrée
 * (marque, modèle, année cible, fourchette de prix) sur le marché de référence du
 * pays sélectionné en Classe 4. Aucune donnée personnelle n'est transmise : seule
 * l'URL pré-remplie est ouverte (conforme RGPD, cf. §11.15 note légale).
 *
 * Statut des marchés :
 *   - CH : URL conforme à l'exemple de la spec §11.15 (AutoScout24.ch).
 *   - BE/NL/IT/ES : même plateforme AutoScout24, mêmes paramètres ; chemin de
 *     locale best-effort (à vérifier sur chaque domaine).
 *   - FR (La Centrale) / DE (Mobile.de) : format propriétaire ; URL best-effort
 *     marquée `verified:false` — à valider avant prod (cf. §11.15 « le format exact
 *     de chaque URL marché varie »).
 */

export type MarketCountry = 'ch' | 'fr' | 'de' | 'be' | 'nl' | 'it' | 'es';

export interface MarketSearchInput {
  /** Marque moteur (Vehicle.brand), ex. 'vw', 'tesla', 'byd'. */
  brand: string;
  /** Famille / nom de modèle, ex. 'Golf', 'Model Y'. */
  model: string;
  /** Année de génération cible (option.modelYear). */
  year?: number;
  /** Borne basse de prix (ex. net - marge). */
  priceFrom?: number;
  /** Borne haute de prix (ex. net + marge). */
  priceTo?: number;
}

export interface MarketSearchLink {
  /** URL absolue à ouvrir dans un nouvel onglet. */
  url: string;
  /** Nom du marché pour le wording du bouton (« 🔍 AutoScout24 »). */
  marketLabel: string;
  /** false si le format d'URL reste à vérifier pour ce marché. */
  verified: boolean;
}

/**
 * Marque moteur → slug attendu par les marchés. Par défaut on minuscule la marque ;
 * seuls les cas où le slug diffère sont listés ici.
 */
const MAKE_SLUG: Record<string, string> = {
  vw: 'volkswagen',
  mercedes: 'mercedes-benz',
  landrover: 'land-rover',
  alfa: 'alfa-romeo',
  ds: 'ds-automobiles',
};

function makeSlug(brand: string): string {
  const b = (brand || '').trim().toLowerCase();
  return MAKE_SLUG[b] ?? b;
}

/** Slug de modèle : minuscules, espaces compactés (le séparateur est appliqué au format). */
function modelTokens(model: string): string[] {
  return (model || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .split(' ')
    .filter(Boolean);
}

/** Paramètres communs AutoScout24 (CH/BE/NL/IT/ES), séparateur '+' pour le modèle. */
function buildAutoScout24(
  origin: string,
  localePath: string,
  input: MarketSearchInput,
): string {
  const params = new URLSearchParams();
  params.set('make', makeSlug(input.brand));
  params.set('model', modelTokens(input.model).join('+'));
  if (input.year != null) {
    params.set('year_from', String(input.year));
    params.set('year_to', String(input.year));
  }
  if (input.priceFrom != null) params.set('price_from', String(Math.round(input.priceFrom)));
  if (input.priceTo != null) params.set('price_to', String(Math.round(input.priceTo)));
  // URLSearchParams encode l'espace en '%20' puis '+' via le set ci-dessus ; on garde '+'
  // littéral pour le modèle conformément à l'exemple de la spec.
  return `${origin}${localePath}?${params.toString().replace(/%2B/g, '+')}`;
}

interface MarketConfig {
  label: string;
  verified: boolean;
  build: (input: MarketSearchInput) => string;
}

const MARKETS: Record<MarketCountry, MarketConfig> = {
  // Conforme à l'exemple §11.15.
  ch: {
    label: 'AutoScout24',
    verified: true,
    build: (i) => buildAutoScout24('https://www.autoscout24.ch', '/fr/recherche', i),
  },
  // Même plateforme AutoScout24, chemin de locale best-effort.
  be: {
    label: 'AutoScout24',
    verified: false,
    build: (i) => buildAutoScout24('https://www.autoscout24.be', '/fr/voitures', i),
  },
  nl: {
    label: 'AutoScout24',
    verified: false,
    build: (i) => buildAutoScout24('https://www.autoscout24.nl', '/auto', i),
  },
  it: {
    label: 'AutoScout24',
    verified: false,
    build: (i) => buildAutoScout24('https://www.autoscout24.it', '/auto', i),
  },
  es: {
    label: 'AutoScout24',
    verified: false,
    build: (i) => buildAutoScout24('https://www.autoscout24.es', '/coches', i),
  },
  // Formats propriétaires — best-effort, à vérifier avant prod.
  fr: {
    label: 'La Centrale',
    verified: false,
    build: (i) => {
      const params = new URLSearchParams();
      params.set('makesModelsCommercialNames', `${makeSlug(i.brand)}:${modelTokens(i.model).join(' ')}`);
      if (i.year != null) {
        params.set('yearMin', String(i.year));
        params.set('yearMax', String(i.year));
      }
      if (i.priceFrom != null) params.set('priceMin', String(Math.round(i.priceFrom)));
      if (i.priceTo != null) params.set('priceMax', String(Math.round(i.priceTo)));
      return `https://www.lacentrale.fr/listing?${params.toString()}`;
    },
  },
  de: {
    label: 'Mobile.de',
    verified: false,
    build: (i) => {
      const params = new URLSearchParams();
      params.set('makeModelVariant1.make', makeSlug(i.brand));
      params.set('makeModelVariant1.model', modelTokens(i.model).join(' '));
      if (i.year != null) {
        params.set('minFirstRegistrationDate', String(i.year));
        params.set('maxFirstRegistrationDate', String(i.year));
      }
      if (i.priceFrom != null) params.set('minPrice', String(Math.round(i.priceFrom)));
      if (i.priceTo != null) params.set('maxPrice', String(Math.round(i.priceTo)));
      return `https://suchen.mobile.de/fahrzeuge/search.html?${params.toString()}`;
    },
  },
};

/** Pays (Classe 4) → marché. Renvoie null si le pays n'est pas couvert. */
export function getMarketSearchUrl(
  input: MarketSearchInput,
  country: string,
): MarketSearchLink | null {
  const key = (country || '').trim().toLowerCase() as MarketCountry;
  const cfg = MARKETS[key];
  if (!cfg) return null;
  return { url: cfg.build(input), marketLabel: cfg.label, verified: cfg.verified };
}

/** Libellé du marché pour un pays (wording bouton « 🔍 [Nom du marché] »), ou null. */
export function getMarketLabel(country: string): string | null {
  const cfg = MARKETS[(country || '').trim().toLowerCase() as MarketCountry];
  return cfg ? cfg.label : null;
}
