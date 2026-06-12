/**
 * src/pages/api/recommend.ts — Route API de recommandation (SSR, POST).
 *
 * RECONSTRUCTION fidèle au contrat (le fichier d'origine n'était pas dans git
 * et son contenu n'était pas récupérable). Contrat vérifié côté client
 * (`callRecommend` dans src/stores/recommend.ts) :
 *
 *     POST /api/recommend   body = { stRef, country, lang }
 *     → 200 JSON = RecResultFull (= RecResult plat + RecResultWithTrichotomy)
 *
 * ⚠️ La réponse DOIT porter les DEUX parties :
 *   - les champs plats de `getRec` (best / bTco / iceTco / ptComp / bodySegs…),
 *     consommés par WhyThisChoice + ResultCard ;
 *   - la trichotomie de `getRecWithTrichotomy` (byAge / topColumnIdx / …),
 *     consommée par AgeSelector + les colonnes d'âge.
 * (Une version précédente ne renvoyait que la trichotomie → les cartes qui
 * lisent les champs plats plantaient « Cannot read 'mo'/'ptComp' of undefined ».)
 *
 * Le `stRef` est transmis ENTIER à l'engine (donc `subjectiveThemes` passe).
 * L'engine tourne côté serveur : on amorce le cache catalogue depuis le JSON
 * importé (pas de fetch au runtime serveur) puis on construit le DB une fois.
 *
 * ⚠️ NE PAS confondre avec src/stores/recommend.ts (le STORE client). Ce
 * fichier-ci exporte `POST` ; le store exporte `$recResult`, `fetchRecommendation`…
 */
import type { APIRoute } from 'astro';
import catalogJson from '@/data/vehicle_catalog.json';
import { _setCatalogData, type VehicleCatalogData } from '@/lib/catalog';
import { buildDbFromCatalog } from '@/lib/db-builder';
import { getRec } from '@/lib/recommendation';
import { getRecWithTrichotomy } from '@/lib/trichotomy';
import type { Vehicle, Country } from '@/lib/types';

export const prerender = false;

// DB construit une seule fois (catalogue amorcé sans fetch, côté serveur).
let _db: Vehicle[] | null = null;
function getDb(): Vehicle[] {
  if (!_db) {
    _setCatalogData(catalogJson as unknown as VehicleCatalogData);
    _db = buildDbFromCatalog();
  }
  return _db;
}

type TrichoParams = Parameters<typeof getRecWithTrichotomy>;
type RecParams = Parameters<typeof getRec>;

export const POST: APIRoute = async ({ request }) => {
  const json = (data: unknown, status = 200): Response =>
    new Response(JSON.stringify(data), {
      status,
      headers: { 'Content-Type': 'application/json' },
    });

  try {
    const body = (await request.json()) as {
      stRef?: unknown;
      country?: string;
      lang?: string;
    };
    if (!body || !body.stRef) {
      return json({ error: 'stRef manquant' }, 400);
    }

    const country = (body.country ?? 'fr') as Country;
    const lang = (body.lang ?? 'fr') as TrichoParams[3];
    const db = getDb();

    // stRef forwardé ENTIER (ScoringStateRef & FilterStateRef), sans whitelist.
    // Partie PLATE (best/bTco/iceTco/ptComp…) — lue par WhyThisChoice & ResultCard.
    const flat = getRec(db, body.stRef as RecParams[1], country);
    // Partie TRICHOTOMIE (byAge/topColumnIdx/…) — lue par le sélecteur d'âges.
    const tricho = getRecWithTrichotomy(db, body.stRef as TrichoParams[1], country, lang);

    // Réponse = RecResultFull : les deux fusionnés (la trichotomie prime en cas
    // de chevauchement de clé).
    return json({ ...flat, ...tricho });
  } catch (e) {
    return json(
      { error: e instanceof Error ? e.message : String(e) },
      500,
    );
  }
};
