// src/lib/vehicleEditorial.ts
// ─────────────────────────────────────────────────────────────────────────────
// Phase 4 — incrément 4.4 : génération d'éditorial unique par véhicule (~800+ mots).
//
// Compose la prose FR à partir de la donnée structurée (faits catalogue,
// 18 dimensions subjectives v2 + cultural_evocations, TCO). Programmatique : la
// variété vient du fait qu'on décrit CHAQUE dimension selon sa bande (haut/moyen/
// bas), donc deux voitures aux profils différents produisent un texte différent.
// Un éditorial rédigé par LLM pourra le remplacer plus tard (track contenu).
// ─────────────────────────────────────────────────────────────────────────────

import type { SubjectiveScores } from './types';

export interface EditorialSection {
  heading: string;
  paragraphs: string[];
}

export interface EditorialInput {
  displayName: string;
  brandLabel: string;
  modelLabel: string;
  segmentLabel: string;
  year: number | null;
  yearEnd?: number | null;
  isCurrent: boolean;
  powertrainLabels: string[];
  subjective?: SubjectiveScores;
  reliabilityScore?: number | null;
  tco?: {
    monthly: number;
    price: number;
    isNew: boolean;
    age: number;
    breakdown: { depr: number; energy: number; maint: number; rep: number; ins: number; tax: number };
  } | null;
  engines: Array<{ co2_wltp?: number | null; fuel_l_100?: number | null; elec_wh_km?: number | null }>;
  similarNames: string[];
}

const chf = (n: number) => new Intl.NumberFormat('fr-CH').format(Math.round(n));

function frList(items: string[]): string {
  const xs = items.filter(Boolean);
  if (xs.length === 0) return '';
  if (xs.length === 1) return xs[0];
  return `${xs.slice(0, -1).join(', ')} et ${xs[xs.length - 1]}`;
}

/** Renvoie la formule correspondant à la bande du score (≥7 / ≥4.5 / sinon). */
function pick(v: number | undefined, hi: string, mid: string, lo: string): string {
  const x = v ?? 0;
  return x >= 7 ? hi : x >= 4.5 ? mid : lo;
}
const isHi = (v?: number) => (v ?? 0) >= 7;

function sectionIntro(i: EditorialInput): EditorialSection {
  const s = i.subjective;
  const periode = i.isCurrent
    ? `commercialisée depuis ${i.year ?? 'récemment'}`
    : i.yearEnd
      ? `produite de ${i.year} à ${i.yearEnd}`
      : `de la génération ${i.year ?? ''}`.trim();
  const motor =
    i.powertrainLabels.length === 1
      ? `en motorisation ${i.powertrainLabels[0].toLowerCase()}`
      : `déclinée en ${frList(i.powertrainLabels.map((p) => p.toLowerCase()))}`;
  const p1 =
    `La ${i.displayName} est une ${i.segmentLabel.toLowerCase()} ${motor}, ${periode}. ` +
    `Cette page CarPIQ va au-delà du prix d'affichage : elle détaille ce que ce modèle coûte réellement sur la durée ` +
    `de détention, tous postes confondus, et ce qu'il vaut au quotidien selon le profil de conducteur.`;
  const evoc = (s?.cultural_evocations ?? []).slice(0, 6);
  const p2 = evoc.length
    ? `Dans l'imaginaire automobile, la ${i.modelLabel} évoque ${frList(evoc)} — autant de signaux qui, ` +
      `au-delà de la fiche technique, dessinent le type d'acheteur auquel elle parle vraiment. ` +
      `C'est cette personnalité que CarPIQ croise avec votre usage pour juger de la pertinence du modèle.`
    : `Au-delà de la fiche technique, c'est l'usage réel — kilométrage annuel, type de trajets, durée de détention, ` +
      `valeur de revente — qui détermine si ce modèle vous correspond, et c'est précisément ce que CarPIQ met en avant.`;
  return { heading: `La ${i.displayName} en bref`, paragraphs: [p1, p2] };
}

function sectionCharacter(i: EditorialInput): EditorialSection {
  const s = i.subjective;
  if (!s) {
    return {
      heading: 'Caractère et conduite',
      paragraphs: [
        `La ${i.modelLabel} se positionne comme une ${i.segmentLabel.toLowerCase()} d'usage, dont l'intérêt tient ` +
          `davantage à son rapport coût/prestations qu'à un tempérament marqué.`,
      ],
    };
  }
  // Conduite
  const driving =
    `Au volant, la ${i.modelLabel} ${pick(s.engagement_score,
      'se montre vive et engageante, avec un réel plaisir de conduite',
      'offre un agrément de conduite équilibré, sans excès',
      'privilégie la facilité et la douceur à la sportivité')}. ` +
    `${pick(s.power_score,
      'Les performances sont généreuses',
      'La motorisation reste suffisante pour tous les usages',
      'La vocation n\'est pas la performance pure')}, ` +
    `et le comportement se veut ${pick(s.precision_score, 'précis et soigné', 'sain et prévisible', 'avant tout confortable')}. ` +
    `Son tempérament est ${pick(s.character_score, 'affirmé, avec une vraie personnalité', 'cohérent et sans surprise', 'discret, orienté usage')}.`;
  // Confort
  const comfort =
    `À bord, on retrouve ${pick(s.comfort_opulence_score, 'un habitacle cossu et soigné', 'une présentation correcte pour la catégorie', 'un aménagement fonctionnel et sobre')}, ` +
    `${pick(s.comfort_tech_score, 'une dotation technologique fournie', 'un équipement dans la moyenne', 'une approche technologique minimale')} ` +
    `et ${pick(s.comfort_refined_score, 'un confort feutré appréciable sur long trajet', 'un confort suffisant au quotidien', 'un confort orienté trajets courts')}.`;
  // Image + esthétique
  const image =
    `Sur le plan de l'image, la ${i.modelLabel} ${pick(s.prestige_score, 'porte une vraie valeur de statut', 'renvoie une image neutre et consensuelle', 'reste discrète socialement')}` +
    `${isHi(s.attention_grabber_score) ? ' et ne passe pas inaperçue' : isHi(s.discretion_score) ? ', dans un registre volontiers discret' : ''}. ` +
    `Stylistiquement, elle affiche ${pick(s.modernity_score, 'un design résolument moderne', 'une ligne dans l\'air du temps', 'une esthétique classique et intemporelle')}, ` +
    `${pick(s.elegance_score, 'avec une finition élégante', 'sans fausse note', 'dans un esprit fonctionnel')}` +
    `${isHi(s.sportiness_visual_score) ? ' et une allure dynamique' : ''}.`;
  return { heading: 'Caractère et conduite', paragraphs: [driving, comfort, image] };
}

function sectionCost(i: EditorialInput): EditorialSection {
  const out: string[] = [];
  if (i.tco) {
    const b = i.tco.breakdown;
    const postes: Array<[string, number]> = ([
      ['la dépréciation', b.depr],
      ["l'énergie", b.energy],
      ["l'entretien et les réparations", b.maint + b.rep],
      ["l'assurance", b.ins],
      ['les taxes de circulation', b.tax],
    ] as Array<[string, number]>).sort((a, z) => z[1] - a[1]);
    const prix = i.tco.isNew
      ? `neuve (environ ${chf(i.tco.price)} CHF)`
      : `d'occasion d'environ ${i.tco.age} ans (autour de ${chf(i.tco.price)} CHF)`;
    out.push(
      `Achetée ${prix}, la ${i.modelLabel} revient à environ ${chf(i.tco.monthly)} CHF par mois, tout compris, ` +
        `pour un profil type en Suisse (environ 15 000 km par an). Ce coût total de possession agrège l'ensemble des postes ` +
        `et non le seul carburant : c'est la mesure honnête de ce que le véhicule coûte vraiment, mois après mois.`,
    );
    out.push(
      `Le poste le plus lourd est ${postes[0][0]} (environ ${chf(postes[0][1])} CHF par mois), ce qui est caractéristique ` +
        `de sa catégorie et de sa motorisation. Suivent ${frList(postes.slice(1, 4).map((p) => `${p[0]} (~${chf(p[1])} CHF)`))}. ` +
        `La dépréciation, souvent invisible à l'achat, pèse généralement plus que le carburant sur la durée — c'est l'un des ` +
        `points que CarPIQ met systématiquement en lumière.`,
    );
    out.push(
      `Ces montants ne sont pas figés : votre kilométrage réel, votre canton et la durée de détention les font varier ` +
        `sensiblement. L'analyse personnalisée recalcule le tout à partir de vos réponses, et compare ce modèle à des ` +
        `alternatives au coût d'usage plus favorable lorsqu'il en existe.`,
    );
  } else {
    out.push(
      `Le coût total de possession de la ${i.modelLabel} dépend fortement de son prix de marché, de sa motorisation et ` +
        `de votre usage. CarPIQ intègre la dépréciation, l'énergie, l'entretien, l'assurance et la fiscalité pour donner ` +
        `une vision complète du budget réel, là où la plupart des comparateurs s'arrêtent au prix affiché.`,
    );
    out.push(
      `Sur ce type de modèle, c'est généralement la dépréciation qui constitue le premier poste de dépense sur cinq ans, ` +
        `devant le carburant. Le rapport entre prix d'achat et valeur de revente est donc déterminant, et il varie ` +
        `fortement d'une motorisation et d'une finition à l'autre.`,
    );
    out.push(
      `Dès que ce modèle sera pleinement tarifé dans notre base, l'analyse personnalisée affichera son coût mensuel exact ` +
        `selon votre kilométrage et votre canton, et le confrontera à des alternatives au budget réel plus favorable ` +
        `lorsqu'il en existe. En attendant, retenez que le budget réel se joue bien au-delà du prix affiché.`,
    );
  }
  return { heading: 'Combien elle coûte vraiment', paragraphs: out };
}

function sectionDaily(i: EditorialInput): EditorialSection {
  const out: string[] = [];
  const co2 = i.engines.map((e) => e.co2_wltp).filter((x): x is number => x != null);
  const conso = i.engines.map((e) => e.fuel_l_100).filter((x): x is number => x != null);
  const elec = i.engines.map((e) => e.elec_wh_km).filter((x): x is number => x != null);
  const isElec = i.powertrainLabels.some((p) => /lectrique/.test(p));
  let p1 =
    i.powertrainLabels.length > 1
      ? `Le choix de motorisation pèse lourd sur l'usage et le budget : la ${i.modelLabel} se décline en ` +
        `${frList(i.powertrainLabels.map((p) => p.toLowerCase()))}, chacune adaptée à un profil de trajets différent. `
      : `Proposée ${i.powertrainLabels[0] ? `en ${i.powertrainLabels[0].toLowerCase()}` : 'dans sa motorisation unique'}, la ${i.modelLabel} `;
  if (isElec && elec.length) {
    p1 += `Sa consommation électrique, de l'ordre de ${(Math.min(...elec) / 10).toFixed(1)} kWh aux 100 km, ` +
      `joue en sa faveur sur les coûts d'énergie et en zone urbaine, à condition de disposer d'une solution de recharge adaptée.`;
  } else if (conso.length) {
    p1 += `affiche une consommation annoncée autour de ${Math.min(...conso)} L aux 100 km en cycle mixte, ` +
      `un repère utile pour estimer le budget carburant selon votre kilométrage.`;
  } else {
    p1 += `couvre les usages courants, de la ville aux trajets périurbains.`;
  }
  out.push(p1);
  if (co2.length) {
    const minCo2 = Math.min(...co2);
    out.push(
      minCo2 <= 50
        ? `Ses émissions très basses (${minCo2} g CO₂/km au mieux) la rendent éligible aux dispositifs fiscaux les plus ` +
            `favorables et lui ouvrent l'accès aux zones à faibles émissions, un avantage croissant en ville.`
        : minCo2 <= 120
          ? `Avec ${minCo2} g CO₂/km dans sa version la plus sobre, elle reste dans une fourchette raisonnable pour sa ` +
              `catégorie, sans malus rédhibitoire dans la plupart des pays.`
          : `Ses émissions (${minCo2} g CO₂/km) méritent attention : selon votre pays, elles peuvent entraîner un malus ` +
              `à l'achat ou des restrictions de circulation à terme.`,
    );
  } else {
    out.push(
      `Au quotidien, l'essentiel se joue sur l'adéquation entre la motorisation, votre kilométrage et vos trajets : ` +
        `c'est ce croisement qui fait la différence sur le budget réel, davantage que les chiffres d'homologation.`,
    );
  }
  return { heading: 'Au quotidien', paragraphs: out };
}

function sectionWhoFor(i: EditorialInput): EditorialSection {
  const s = i.subjective;
  const profils: string[] = [];
  if (s) {
    if (isHi(s.engagement_score) || isHi(s.sportiness_visual_score)) profils.push('conducteurs en quête de plaisir et de caractère');
    if (isHi(s.comfort_refined_score) || isHi(s.comfort_opulence_score)) profils.push('adeptes du confort et des longs trajets');
    if (isHi(s.prestige_score)) profils.push('acheteurs attachés à l\'image et au statut');
    if (isHi(s.modernity_score) || isHi(s.comfort_tech_score)) profils.push('amateurs de technologie et de modernité');
    if (isHi(s.eco_emission_score) || i.powertrainLabels.some((p) => /lectrique|ybride/.test(p))) profils.push('conducteurs soucieux de leur empreinte');
    if (isHi(s.discretion_score)) profils.push('ceux qui préfèrent la sobriété à l\'ostentation');
  }
  const lead = profils.length
    ? `La ${i.modelLabel} conviendra particulièrement aux ${frList(profils.slice(0, 3))}.`
    : `La ${i.modelLabel} s'adresse avant tout aux acheteurs pragmatiques, attentifs au coût d'usage global.`;
  const close =
    `À l'inverse, si vos priorités penchent ailleurs — budget serré, usage très spécifique, autre type de plaisir — ` +
    `l'analyse CarPIQ vous orientera en quelques questions vers un modèle plus adapté, sans présupposé.`;
  return { heading: 'Pour qui ?', paragraphs: [lead + ' ' + close] };
}

function sectionVerdict(i: EditorialInput): EditorialSection {
  const out: string[] = [];
  out.push(
    i.tco
      ? `En résumé, la ${i.displayName} se juge autant sur son coût d'usage que sur ses qualités propres : à environ ` +
          `${chf(i.tco.monthly)} CHF par mois pour un usage type, elle gagne à être comparée à ses rivales directes plutôt ` +
          `qu'évaluée sur son seul prix d'achat.`
      : `En résumé, la ${i.displayName} mérite d'être évaluée sur son coût d'usage complet — dépréciation comprise — ` +
          `et pas seulement sur son prix d'achat, qui ne raconte qu'une partie de l'histoire.`,
  );
  if (i.similarNames.length) {
    out.push(
      `Si vous l'envisagez, il est pertinent de regarder aussi ${frList(i.similarNames.slice(0, 4))}, qui jouent sur le ` +
        `même terrain. CarPIQ vous permet de les confronter sur le coût total de possession et sur leur caractère, ` +
        `pas sur de simples impressions.`,
    );
  }
  out.push(
    `Quel que soit votre profil, la promesse reste la même : vous aider à décider en connaissance du coût réel sur ` +
      `toute la durée de détention, et pas seulement du prix affiché en vitrine. C'est là que se gagnent, ou se perdent, ` +
      `plusieurs milliers de francs sur la vie d'une voiture.`,
  );
  return { heading: 'Le verdict CarPIQ', paragraphs: out };
}

const DT_FR: Record<string, string> = {
  classic: 'classique', modern: 'moderne', sporty: 'sportif',
  utilitarian: 'utilitaire', elegant: 'élégant', robust: 'robuste',
};

function sectionDesign(i: EditorialInput): EditorialSection {
  const s = i.subjective;
  if (!s) return { heading: 'Style et design', paragraphs: [] };
  const tags = (s.design_tags ?? []).map((t) => DT_FR[t] ?? t);
  const p1 =
    `Côté style, la ${i.modelLabel} ${pick(s.modernity_score,
      'mise sur un design avant-gardiste qui la distingue immédiatement',
      'adopte des lignes contemporaines dans l\'air du temps',
      'conserve une esthétique classique et intemporelle')}, ` +
    `${pick(s.elegance_score, 'avec un soin marqué porté aux finitions', 'sans fausse note notable', 'dans une logique avant tout fonctionnelle')}.` +
    `${isHi(s.sportiness_visual_score) ? ' Son allure assume une sportivité visuelle assumée.' : ''}` +
    `${tags.length ? ` Ses codes stylistiques la rattachent à un registre ${frList(tags)}.` : ''}`;
  const p2 =
    `Dans le segment ${i.segmentLabel.toLowerCase()}, ce parti pris ${pick(s.modernity_score,
      'la démarque des références les plus consensuelles',
      'la situe dans la moyenne du marché',
      'lui assure un vieillissement esthétique maîtrisé')}. ` +
    `Le design influe aussi sur la désirabilité à la revente, un paramètre que l'on sous-estime souvent à l'achat.`;
  return { heading: 'Style et design', paragraphs: [p1, p2] };
}

function sectionReliabilityResale(i: EditorialInput): EditorialSection {
  const s = i.subjective;
  const pt = i.powertrainLabels.map((p) => p.toLowerCase());
  const maint = pt.some((p) => /lectrique/.test(p))
    ? `l'entretien d'un véhicule électrique est généralement plus léger — pas de vidange, freinage régénératif qui préserve les plaquettes`
    : pt.some((p) => /rechargeable|hybride/.test(p))
      ? `une hybride demande un entretien proche du thermique, avec une batterie dont l'état se surveille sur le long terme`
      : pt.some((p) => /diesel/.test(p))
        ? `un diesel récent impose une vigilance sur le système de dépollution (FAP, AdBlue), surtout en usage urbain`
        : `l'entretien reste celui d'un thermique classique, sans surprise majeure si le carnet est suivi`;
  const rel =
    i.reliabilityScore != null
      ? `L'indice de fiabilité estimé de ce modèle s'établit à ${i.reliabilityScore}/10`
      : `La fiabilité dépend ici surtout de la motorisation retenue et de la rigueur de l'entretien`;
  const p1 = `Sur la durée, deux facteurs pèsent autant que le prix d'achat : la fiabilité et la tenue de la valeur. ${rel}, et ${maint}.`;
  const heritage = s
    ? pick(s.brand_heritage_score,
        'une marque au patrimoine fort, ce qui aide généralement à mieux retenir la valeur',
        'une notoriété correcte qui soutient la cote',
        'une décote davantage dictée par l\'offre et la demande du segment que par l\'image')
    : 'une décote dictée par l\'offre et la demande du segment';
  const p2 =
    `Quant à la revente, la ${i.modelLabel} bénéficie de ${heritage}. C'est exactement ce que le calcul de dépréciation ` +
    `de CarPIQ intègre — sur la base de courbes de valeur réelles — plutôt qu'une estimation approximative.`;
  return { heading: 'Fiabilité, entretien et revente', paragraphs: [p1, p2] };
}

function sectionMethodology(i: EditorialInput): EditorialSection {
  const p1 =
    `Pour cette ${i.segmentLabel.toLowerCase()}, l'évaluation CarPIQ repose sur deux piliers. D'abord le coût total de ` +
    `possession : dépréciation, énergie, entretien, réparations, assurance et fiscalité sont calculés sur la durée de ` +
    `détention, pour votre pays et votre kilométrage réel, et non recopiés d'un tarif constructeur.`;
  const p2 =
    `Ensuite le caractère : plutôt que de réduire le modèle à une fiche technique, CarPIQ tient compte de sa personnalité ` +
    `— plaisir de conduite, confort, image, style, sobriété — pour juger s'il correspond à vos attentes réelles. ` +
    `Ces deux lectures combinées évitent les deux pièges classiques de l'achat automobile : se décider sur le seul prix ` +
    `affiché, ou sur le seul coup de cœur.`;
  return { heading: 'La méthode CarPIQ pour ce modèle', paragraphs: [p1, p2] };
}

export function buildVehicleEditorial(i: EditorialInput): EditorialSection[] {
  return [
    sectionIntro(i),
    sectionCharacter(i),
    sectionDesign(i),
    sectionCost(i),
    sectionDaily(i),
    sectionReliabilityResale(i),
    sectionMethodology(i),
    sectionWhoFor(i),
    sectionVerdict(i),
  ].filter((s) => s.paragraphs.length > 0);
}

export function editorialWordCount(sections: EditorialSection[]): number {
  return sections.reduce(
    (n, s) => n + s.heading.split(/\s+/).length + s.paragraphs.join(' ').split(/\s+/).filter(Boolean).length,
    0,
  );
}
