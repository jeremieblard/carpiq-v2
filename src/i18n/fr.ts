/**
 * Dictionnaire français — source de vérité du type Dictionary.
 *
 * Conventions :
 *   - Clés en camelCase ou snake_case selon contexte
 *   - Organisation par scope (common, nav, home, methodology, about, etc.)
 *   - Contenu conforme à la spec annexe A sections 1-5 + glossaire Livrable 5
 */

const fr = {
  common: {
    site_name: 'CarPIQ',
    tagline: 'Comparateur automobile européen indépendant',
    tagline_short: 'Comparateur automobile européen',
    skip_to_content: 'Aller au contenu principal',
  },
  consent: {
    message: 'CarPIQ utilise des cookies et collecte des données pour améliorer votre expérience.',
    essential: 'Cookies essentiels (toujours actifs)',
    analytics: 'Analyse et amélioration produit',
    b2b: 'Données agrégées pour partenaires B2B',
    reject: 'Refuser tout',
    customize: 'Enregistrer mes choix',
    accept: 'Accepter tout',
    privacy_link: 'Politique de confidentialité',
  },
  parcours: {
    // Libellés des 4 classes (barre de progression)
    class: {
      budget: 'Priorité',
      usage: 'Usage',
      vehicle: 'Véhicule',
      context: 'Contexte',
    },

    // Bandeau titre par classe (spec annexe A : H1 par classe)
    banner: {
      budget: 'Votre priorité',
      usage: 'Votre usage',
      vehicle: 'Votre véhicule',
      context: 'Votre contexte',
    },

    // Barre de progression
    progress: {
      step: 'Étape',
    },

    // ── Classe 1 — Budget & priorité ──────────────────────────────────────────
    budget: {
      heading: 'Votre budget',
      hint: 'Le prix d\u2019achat du véhicule, neuf ou récent. Nous calculons ensuite le budget mensuel réel sur 5 ans.',
    },
    pref: {
      heading: 'Qu\u2019est-ce qui compte le plus pour vous ?',
      cost: {
        title: 'Coût minimal',
        hint: 'Le plus économique sur la durée, toutes dépenses comprises.',
      },
      ratio: {
        title: 'Rapport qualité-prix',
        hint: 'Le meilleur équilibre entre prix, fiabilité et prestations.',
      },
      premium: {
        title: 'Standing',
        hint: 'Finition, marque et confort haut de gamme.',
      },
      sport: {
        title: 'Plaisir de conduite',
        hint: 'Caractère, dynamisme et sensations.',
      },
      eco: {
        title: 'Impact réduit',
        hint: 'Faibles émissions et sobriété énergétique.',
      },
      family: {
        title: 'Praticité familiale',
        hint: 'Espace, modularité et sécurité au quotidien.',
      },
      idk: {
        title: 'Je ne sais pas',
        hint: 'Laissez-vous guider par quelques questions simples.',
      },
    },
    nv: {
      usage: {
        heading: 'À quelle fréquence conduisez-vous ?',
        occasional: { title: 'Occasionnellement', hint: 'Week-ends, courses' },
        regular: { title: 'Régulièrement', hint: 'Trajets travail, école' },
        intensive: { title: 'Intensivement', hint: 'Gros rouleur, longues distances' },
      },
      archetype: {
        heading: 'Quel style de voiture vous parle ?',
        hint: 'Sélectionnez 1 ou 2 styles qui vous correspondent.',
        limit: 'Vous avez atteint la limite de 2 styles.',
        sportif: { title: 'Sportif', hint: 'Lignes affirmées, plaisir de conduite' },
        elegant: { title: 'Élégant', hint: 'Berline raffinée, sophistication' },
        moderne: { title: 'Moderne', hint: 'Futuriste, électrique, high-tech' },
        robuste: { title: 'Robuste', hint: 'SUV imposant, esprit aventure' },
        epure: { title: 'Épuré', hint: 'Design sobre et fonctionnel' },
        pratique: { title: 'Pratique', hint: 'Espace, modularité, sécurité' },
      },
      family: {
        heading: 'Combien de personnes voyagent avec vous habituellement ?',
        solo: { title: 'Seul ou en couple', hint: '2 personnes en moyenne' },
        family: { title: 'Avec ma famille', hint: 'Enfants à transporter (2-4 personnes)' },
        large: { title: 'Grande famille', hint: '5 personnes ou plus' },
      },
      constraint: {
        heading: 'Une situation particulière ?',
        hint: 'Optionnel',
        easy_park: 'Petite voiture facile à garer',
        charging_socket: 'Garage avec prise électrique',
        bulky_cargo: 'Grande famille 4+',
        ecology: 'Écologie importante',
        long_autonomy: 'Autonomie pour longs trajets',
        exclusive_note: 'Les deux premières options (taille du véhicule) sont mutuellement exclusives : choisir l\u2019une désélectionne l\u2019autre.',
      },
      axis: {
        statut: { prestige: 'Le plus prestigieux', balanced: 'Bon compromis statut', accessible: 'Le plus accessible' },
        innovation: { hightech: 'Le plus high-tech', balanced: 'Bon compromis techno', conventional: 'Plus conventionnel' },
        robustesse: { rugged: 'Le plus robuste', balanced: 'Bon compromis polyvalent', urban: 'Plutôt urbain' },
        sobriete: { purest: 'Design le plus épuré', balanced: 'Bon équilibre', expressive: 'Plus expressif' },
        praticite: { versatile: 'Le plus polyvalent', balanced: 'Bon compromis', minimal: 'Plus minimaliste' },
        eco: { min: 'Empreinte minimale', balanced: 'Bon compromis écologique', accessible: 'Le plus accessible' },
        family: { roomiest: 'Le plus spacieux', balanced: 'Équilibré famille', compact: 'Compact fonctionnel' },
        sport: { sportiest: 'Le plus sportif', balanced: 'Équilibré dynamique', comfort: 'Confort prioritaire' },
        mileage: { cheapest: 'Économie au km maximale', balanced: 'Compromis autonomie/coût', comfort: 'Confort long trajet' },
        pt: {
          electric: 'Tout électrique', hybrid: 'Hybride flexible', thermal: 'Thermique éprouvé',
          hybrid_eco: 'Hybride économique', thermal_recent: 'Thermique récente', thermal_proven: 'Thermique éprouvée',
        },
        budget: {
          small: 'Économique', mid: 'Équilibré', large: 'Confortable',
          eco_small: 'Petit budget écolo', eco_mid: 'Budget moyen écolo', eco_large: 'Budget large écolo',
          family_small: 'Petit budget familial', family_mid: 'Moyen familial', family_large: 'Large familial',
          sport_small: 'Petit budget sportif', sport_mid: 'Moyen sportif', sport_large: 'Large sportif',
          mileage_small: 'Petit budget rentable', mileage_mid: 'Moyen confort/coût', mileage_large: 'Large tout confort',
        },
      },
      results: {
        heading: 'Voici 3 options qui correspondent à votre profil',
        subtitle_tpl: 'D\u2019après vos réponses, voici 3 options de niveau égal.',
        recommended: 'Notre recommandation',
        per_month: '/mois',
        all_inclusive: 'tout compris',
        choose: 'Ajouter au garage',
        empty: 'Aucune option à ce budget.',
        at_purchase: 'à l\u2019achat',
        cost_title: 'Comprendre votre coût',
        view_listings: 'Voir les annonces',
        view_detailed_label: 'Voir l\u2019analyse détaillée',
        view_detailed_sub: 'Explorez le comparatif complet, tous les âges et toutes les motorisations.',
        modify: 'Modifier mes critères',
      },
      cost: {
        perte_valeur: 'Perte de valeur',
        energie: 'Énergie',
        entretien_rep: 'Entretien et réparations',
        assurance_taxes: 'Assurance et taxes',
      },
      reasoning: {
        answers_title: 'Vos réponses',
        rationale_title: 'Notre raisonnement',
        rationale: 'Nous avons croisé votre usage, votre profil et votre budget pour vous proposer trois options équilibrées.',
        cat_usage: 'Usage',
        cat_family: 'Famille',
        cat_constraint: 'Contrainte',
      },
    },

    // ── Classe 2 — Usage quotidien ────────────────────────────────────────────
    km: {
      heading: 'Combien de kilomètres par an ?',
      u10: { title: 'Moins de 10 000 km', hint: 'Usage occasionnel ou trajets courts.' },
      m20: { title: '10 000 à 20 000 km', hint: 'Usage régulier, domicile-travail.' },
      m35: { title: '20 000 à 35 000 km', hint: 'Gros rouleur, longs trajets fréquents.' },
      o35: { title: 'Plus de 35 000 km', hint: 'Usage très intensif.' },
    },
    trips: {
      heading: 'Quel type de trajets, le plus souvent ?',
      short: { title: 'Courts', hint: 'Ville et alentours, moins de 30 km.' },
      mixed: { title: 'Variés', hint: 'Un mélange de ville et de route.' },
      long: { title: 'Longs', hint: 'Souvent sur autoroute, plus de 80 km.' },
      vlong: { title: 'Très longs', hint: 'Grands trajets réguliers, longue distance.' },
    },
    charging: {
      heading: 'Pourriez-vous recharger à domicile ?',
      no: { title: 'Non', hint: 'Pas de point de charge accessible.' },
      maybe: { title: 'Peut-être', hint: 'Envisageable mais pas encore en place.' },
      socket: { title: 'Oui', hint: 'Prise ou borne disponible à domicile.' },
    },

    // ── Classe 3 — Type de véhicule ───────────────────────────────────────────
    vehicle: {
      heading: 'Quel type de véhicule recherchez-vous ?',
      subtitle: 'Sélectionnez jusqu\u2019à 2 carrosseries.',
      modifiers: 'Options',
      modifiers_hint: 'Optionnel \u2014 affine la recherche.',
      limit: 'Vous avez atteint la limite de 2 carrosseries.',
      relationship: {
        heading: 'Pour vous, votre voiture est plut\u00f4t\u2026',
        transport: 'Transport',
        plaisir: 'Plaisir',
      },
    },
    body: {
      mini: 'Mini-citadine',
      mini_hint: 'Très compacte, idéale en ville.',
      small: 'Citadine',
      small_hint: 'Polyvalente et maniable.',
      compact: 'Compacte',
      compact_hint: 'Berline du quotidien, bon compromis.',
      saloon: 'Berline',
      saloon_hint: 'Spacieuse, confortable sur route.',
      executive: 'Grande routière',
      executive_hint: 'Haut de gamme, longues distances.',
      coupe: 'Coupé / sportive',
      coupe_hint: 'Profil bas, vocation dynamique.',
    },
    bodytype: {
      citadine:     { title: 'Citadine',         hint: 'Compacte, maniable, idéale en ville.' },
      compact:      { title: 'Compacte',         hint: 'Polyvalente, équilibre ville/route.' },
      berline:      { title: 'Berline',          hint: 'Coffre fermé, confort sur route.' },
      break:        { title: 'Break',            hint: 'Coffre long, volume de chargement maximum.' },
      suv_urbain:   { title: 'SUV urbain',       hint: 'Position haute, taille compacte.' },
      suv_familial: { title: 'SUV familial',     hint: 'Position haute, espace pour la famille.' },
      coupe:        { title: 'Coupé / sportif',  hint: 'Profil bas, vocation dynamique.' },
      monospace:    { title: 'Monospace',        hint: 'Modularité maximale, 5-7 places.' },
    },
    mod: {
      suv: 'Version SUV',
      suv_hint: 'Position de conduite surélevée.',
      break: 'Version break',
      break_hint: 'Coffre allongé, plus de chargement.',
      awd: 'Transmission intégrale',
      awd_hint: '4 roues motrices, utile en conditions difficiles.',
    },

    // ── Classe 4 — Contexte personnel ─────────────────────────────────────────
    urban: {
      heading: 'Où conduisez-vous principalement ?',
      city: { title: 'En ville', hint: 'Zone urbaine, trajets courts et fréquents.' },
      rural: { title: 'À la campagne', hint: 'Zone rurale, plus de route.' },
    },
    age: {
      heading: 'Votre tranche d\u2019âge',
      hint: 'Votre âge influe sur le coût de l\u2019assurance, et donc sur votre budget mensuel total.',
      u22: { title: '18-21 ans' },
      u26: { title: '22-25 ans' },
      u30: { title: '26-29 ans' },
      '30': { title: '30-39 ans' },
      '40': { title: '40-44 ans' },
      '45': { title: '45-59 ans' },
      '60': { title: '60-69 ans' },
      '70': { title: '70 ans et +' },
    },
    dept: {
      heading: 'Votre département (optionnel)',
      hint: 'Affine le calcul (assurance, conditions hivernales pour l\u2019électrique).',
      invalid: 'Code département non reconnu \u2014 le calcul utilisera une moyenne nationale.',
    },
    // Préférence pays constructeur (Classe 4 contexte, optionnel)
    origin: {
      heading: 'Votre préférence d\u2019origine de la marque',
      hint: 'Optionnel',
      fr: 'France',
      de: 'Allemagne',
      it: 'Italie',
      se: 'Suède',
      es: 'Espagne',
      gb: 'Royaume-Uni',
      jp: 'Japon',
      kr: 'Corée du Sud',
      us: 'États-Unis',
      cn: 'Chine',
      relaxed_note: 'Aucun véhicule du/des pays choisi(s) ne correspond à vos autres critères — voici les plus proches.',
    },
    bev: {
      range_note: 'Pour un usage longue distance, les véhicules électriques à faible autonomie ont été écartés.',
    },
    country: {
      heading: 'Votre pays',
      hint: 'Détermine la fiscalité, les incitations et le marché de référence.',
      ch: 'Suisse',
      fr: 'France',
      de: 'Allemagne',
      be: 'Belgique',
      nl: 'Pays-Bas',
      it: 'Italie',
      es: 'Espagne',
    },
    region: {
      heading: 'Votre région',
      hint: 'Affine assurance et conditions locales.',
      placeholder: 'Sélectionner\u2026',
      fr_invalid: 'Code département non reconnu.',
    },
    geo: {
      label: 'Détecter mon pays automatiquement',
      detecting: 'Détection en cours\u2026',
      detected: 'Vous êtes en : {country}',
      confirm: 'Êtes-vous en {country} ?',
      yes: 'Oui',
      no: 'Non',
      unavailable: 'Détection indisponible \u2014 sélectionnez votre pays manuellement.',
    },

    // ── « Pourquoi ces questions ? » (mini-accordions sous chaque classe) ─────
    why: {
      label: 'Pourquoi ces questions ?',
      budget: 'Votre budget oriente la sélection des véhicules. La priorité (coût, plaisir, famille\u2026) départage les modèles équivalents et fait varier la marque retenue.',
      usage: 'Kilométrage, type de trajets et possibilité de recharge déterminent la motorisation la plus économique pour votre cas. Une électrique sans prise à domicile coûte plus cher qu\u2019une essence en grande consommation.',
      vehicle: 'La carrosserie filtre les modèles compatibles avec votre usage. Les options (SUV, break, AWD) affinent encore la recherche.',
      context: 'Le pays et la région influencent fiscalité, prix de l\u2019énergie et coût d\u2019assurance. L\u2019âge du conducteur impacte fortement la prime d\u2019assurance.',
    },

    // ── Navigation ────────────────────────────────────────────────────────────
    nav: {
      prev: 'Précédent',
      next: 'Continuer',
      submit: 'Voir ma recommandation',
      submitting: 'Calcul en cours\u2026',
    },

    // ── Segments véhicule (libellés du Hero + no_match action card D-65) ──────
    segment: {
      mini: 'Citadine',
      small: 'Compacte',
      compact: 'Compacte',
      saloon: 'Berline',
      executive: 'Berline routière',
      coupe_sport: 'Coupé sport',
      mono: 'Monospace',
      compact_break: 'Break compact',
      saloon_break: 'Break',
      suv_urban: 'SUV urbain',
      suv_compact: 'SUV compact',
      suv_family: 'SUV familial',
      suv_large: 'Grand SUV',
    },

    // ── Résultats (spec §11 réécrite + D-65 strict matching + v62.5 terminology) ──
    // Note terminology : « budget mensuel » dans les textes user-facing, pas « TCO ».
    result: {
      // Hero (spec §11.7)
      best_option: 'VOTRE MEILLEURE OPTION',
      per_month: '/ mois',
      all_inclusive: 'tout compris',
      see_details: 'Voir les détails \u2192',
      modify_criteria: 'Modifier mes critères',
      add_to_garage: 'Ajouter au garage',
      go_to_garage: 'Accéder à mon garage',
      see_alternatives_tpl: 'Voir {n} alternatives',
      hide_alternatives: 'Réduire',
      compare_with: 'Comparer avec autre',
      purchase_price: 'Prix d\u2019achat',
      age_new: 'Neuf',
      age_2: '2 ans',
      age_5: '5 ans',
      age_7: '7 ans',
      age_10: '10 ans',

      // Strict segment matching (D-65, V1 v62.13)
      strict_badge: 'Respecte tous vos critères',
      no_match_title_tpl: 'Aucune {requestedSeg} ne respecte vos critères à {budget}',
      no_match_alternative_tpl: 'C\u2019est une {actualSeg}, pas une {requestedSeg}',
      no_match_advice: 'Augmentez votre budget, explorez un autre âge, ou élargissez vos critères.',

      // Comparateur par âge (spec §11.6)
      age_comparator_title: 'Le même budget, différents âges',
      age_comparator_subtitle: 'Voici ce que votre budget permet selon l\u2019âge du véhicule',
      age_col_new: 'NEUF',
      age_col_2: 'OCCASION 2 ANS',
      age_col_5: 'OCCASION 5 ANS',
      age_col_7: 'OCCASION 7 ANS',
      age_col_10: 'OCCASION 10 ANS',
      recommended_badge: 'RECOMMANDÉ',
      no_match: 'Pas de véhicule disponible à cet âge dans votre budget',
      scroll_hint: '\u2192 glissez pour voir tous les âges',

      // « Pourquoi cette recommandation » (visible par défaut, spec §11.7)
      why_title: 'Pourquoi cette recommandation',
      why_synthesis: 'Le choix optimal pour votre budget et votre profil.',
      why_savings:
        'Avec votre profil ({pref}), la motorisation {pt} offre le meilleur ' +
        'ratio budget total. Vous économisez {savings}/mois par rapport à une ' +
        'essence équivalente. Cette recommandation tient compte de votre ' +
        'kilométrage, type de trajets et des incitations fiscales applicables.',
      why_overpay:
        'Avec votre profil ({pref}), la motorisation {pt} reste pertinente ' +
        'malgré un surcoût d\u2019environ {savings}/mois vs essence. ' +
        'Ce surcoût est compensé par les bénéfices en autonomie, agrément ou ' +
        'environnementaux selon vos priorités déclarées.',
      why_closing:
        'Explorez les âges ci-dessus pour voir l\u2019impact sur le véhicule ' +
        'recommandé, ou consultez le détail des coûts ci-dessous.',

      // Alternatives (spec §11.7)
      alternatives_title: 'D\u2019autres options pertinentes',
      alternatives_subtitle: 'Selon vos critères, ces véhicules sont aussi de bonnes pistes',
      delta_more: '+ {amount}/mois',
      delta_less: '\u2212 {amount}/mois',
      reason_more: 'Passez à {pt} pour {amount}/mois supplémentaires',
      reason_less: 'Économisez {amount}/mois en {pt}',
      reason_equal: 'Coût équivalent en {pt}',

      // Sections déroulables (spec §11.7) — terminology « budget » pas « TCO »
      details_monthly: 'Détail du budget mensuel',
      details_pt_compare: 'Comparaison par motorisation',
      details_methodology: 'Méthodologie appliquée',
      details_sources: 'Sources des données',
      details_methodology_soon:
        'La description détaillée de la méthodologie CarPIQ ' +
        '(calculs, hypothèses, périmètre des coûts inclus) sera publiée prochainement.',
      details_sources_soon:
        'Les sources de données (prix catalogue, courbes de dépréciation, ' +
        'grilles d\u2019assurance, statistiques d\u2019entretien) seront détaillées prochainement.',

      // Clés conservées du baseline (utilisées par ResultCard)
      comparison_title: 'Comparaison par motorisation',
      breakdown_title: 'Détail du budget mensuel',
      col_pt: 'Motorisation',
      col_entry: 'Prix d\u2019entrée',
      col_monthly: 'Budget mensuel',
      tag: 'Recommandé',
      depr5: 'Dépréciation sur 5 ans',
      energy: 'Énergie / an',
      maint: 'Entretien / an',
      rep: 'Réparations / an',
      monthly_total: 'Budget mensuel total',

      // ── Trichotomie (spec §11.6 réécrite 2026-05-29 — V1 align) ──────────
      // Question centrale + sous-titre
      question_tpl: 'Avec {budget}, que pouvez-vous acheter ?',
      question_subtitle:
        'Neuf, 2 ans, 5 ans, 7 ans ou 10 ans : des voitures différentes pour le même budget.',

      // Contrôles fenêtre 3-sur-5
      reset_view: 'Revenir au meilleur budget',
      shift_prev: 'Âge précédent',
      shift_next: 'Âge suivant',

      // Libellés âge longs (Hero sous-titre)
      age_new_long: 'neuf',
      age_2_long: 'occasion 2 ans',
      age_5_long: 'occasion 5 ans',
      age_7_long: 'occasion 7 ans',
      age_10_long: 'occasion 10 ans',

      // Tag colonne mise en valeur (= topColumn)
      best_budget_tag: 'MEILLEUR BUDGET MENSUEL',
      best_budget_badge: 'Respecte tous vos critères',

      // Tags positionnels par colonne (V1 ligne 26207)
      tag_best_budget: 'MEILLEUR BUDGET',
      tag_same_category: 'Même catégorie',
      tag_same_model_lower_price: 'Même modèle — prix réduit',
      tag_segment_upgrade: '✓ Plus de voiture — segment supérieur',
      tag_more_car: '✓ Plus de voiture pour votre budget',

      // Card véhicule
      investment_label: 'investissement',
      // V1 align v64.0.4 (lignes 26258, 26295) : labels affichés quand tous les
      // véhicules de la colonne sont au-dessus du budget strict de l'utilisateur.
      out_of_strict_budget_label: 'hors budget strict',
      out_of_strict_budget_intro: 'Hors budget strict — plus proches disponibles :',
      save_per_month_vs_new: '{amount}/mois vs neuf',
      save_total_vs_new: '−{amount} économisé vs neuf',
      also_top_in_tpl: 'Aussi top en : {ages}',
      new_ref_tpl: '(neuf {price})',
      column_empty: 'Pas de véhicule disponible à ce budget pour cet âge.',

      // Groupes motorisation (filtres E/H/T par card)
      pt_group: {
        electric: 'Électrique',
        hybrid: 'Hybride',
        thermal: 'Thermique',
      },

      // Arguments génériques par groupe motorisation (Phase 3 — sera enrichi
      // par véhicule en Phase 4 via le catalogue)
      arg: {
        electric_1: 'Aucune émission directe',
        electric_2: 'Recharge à domicile possible',
        hybrid_1: 'Pas besoin de recharger',
        hybrid_2: 'Consommation réduite en ville',
        thermal_1: 'Réseau de stations dense',
        thermal_2: 'Pas de contrainte de recharge',
      },
    },

    // ── Motorisations (v62.5 : termes user-friendly) ──────────────────────────
    pt: {
      ice: 'Essence',
      hev: 'Hybride',
      phev: 'Hybride rechargeable',
      bev: 'Électrique',
      die: 'Diesel',
    },

    error: 'Le calcul a échoué. Veuillez réessayer dans un instant.',
  },
  meta: {
    home_title: 'CarPIQ : comparateur automobile européen indépendant',
    home_description:
      "Calculez le coût mensuel réel d'une voiture en 3 minutes. Méthodologie transparente, sans publicité, sans biais commercial. 7 pays européens.",
    methodology_title:
      'Méthodologie CarPIQ : comment nous calculons le TCO automobile',
    methodology_description:
      'Découvrez notre méthodologie transparente : sources de données, algorithmes TCO, validation académique IMD. Approche rigoureuse pour des décisions éclairées.',
    about_title: 'À propos de CarPIQ : qui sommes-nous',
    about_description:
      "Découvrez l'histoire et l'équipe derrière CarPIQ, le comparateur automobile européen indépendant. Vision, valeurs, fondateur.",
    contact_title: 'Contact CarPIQ',
    contact_description:
      "Contactez l'équipe CarPIQ : support utilisateur, presse, partenariats. Réponse sous 48 heures ouvrées.",
    legal_title: 'Mentions légales et confidentialité | CarPIQ',
    legal_description:
      'Mentions légales, politique de confidentialité, conditions générales et gestion des cookies CarPIQ.',
    glossary_title: 'Glossaire automobile CarPIQ : TCO, dépréciation, WLTP…',
    glossary_description:
      "Tous les termes clés pour comprendre le vrai coût d'une voiture en Europe : TCO, dépréciation, WLTP, bonus/malus, BEV, PHEV, segments et carrosseries.",
    parcours_title: 'Trouvez votre voiture idéale | CarPIQ',
    parcours_description:
      'Répondez à quelques questions et découvrez la motorisation et le véhicule au meilleur budget mensuel pour votre usage. Sans publicité, sans biais.',
  },

  nav: {
    home: 'Accueil',
    methodology: 'Méthodologie',
    about: 'À propos',
    glossary: 'Glossaire',
    contact: 'Contact',
    tokens: 'Design tokens',
    components: 'Composants',
    open_menu: 'Ouvrir le menu',
    close_menu: 'Fermer le menu',
  },

  language: {
    label: 'Langue',
    current: 'Français',
    switch_to: 'Changer de langue',
    fr: 'Français',
    en: 'Anglais',
  },

  // ───────────────────────────────────────────────────────────────────────────
  // HOME
  // ───────────────────────────────────────────────────────────────────────────
  home: {
    hero: {
      title: 'Trouvez votre voiture.',
      subtitle: 'Coût réel personnalisé.',
      image_alt:
        "Vue panoramique d'une route européenne avec des voitures, illustrant le choix automobile",
    },
    intro: {
      heading: 'Choisir une voiture est devenu un casse-tête.',
      questions: 'Électrique ou hybride ? Neuve ou d’occasion ?',
      promise: 'CarPIQ vous offre LA réponse :',
      point_1:
        'Des modèles qui correspondent vraiment à vos besoins, avec le coût total le plus bas pour votre utilisation.',
      point_2:
        'Comparez le coût réel de votre voiture actuelle avec celui de votre prochaine.',
      point_3:
        'Base de données unique offrant l’estimation du coût total la plus précise du marché européen.',
    },
    ctas: {
      question: 'Que souhaitez-vous faire ?',
      find: {
        title: 'Trouver ma future voiture',
        description:
          'Analyse personnalisée selon votre budget et vos besoins',
        duration: '~3 minutes',
        button: 'Commencer',
        image_alt:
          "Illustration d'un showroom automobile avec plusieurs modèles à comparer",
      },
      analyze: {
        title: 'Analyser ma voiture actuelle',
        description: "Comprenez le vrai coût de votre voiture aujourd'hui",
        duration: '~2 minutes',
        button: 'Commencer',
        image_alt:
          "Illustration d'une voiture analysée avec des données financières affichées",
      },
      hesitating: 'Je ne sais pas par où commencer → Guide-moi',
    },
    process: {
      section_title: 'Comment ça marche',
      step_1: {
        title: 'Vos critères',
        description:
          'Quelques questions sur votre budget, vos trajets, vos préférences',
      },
      step_2: {
        title: 'Notre analyse',
        description:
          'Méthodologie rigoureuse appliquée à 500+ modèles européens',
      },
      step_3: {
        title: 'Votre recommandation',
        description:
          'La voiture qui vous correspond, avec son vrai coût mensuel',
      },
    },
    values: {
      section_title: 'Pourquoi CarPIQ',
      independent: {
        title: 'Indépendant et neutre',
        description:
          'Aucune publicité, aucun lien commercial avec les constructeurs',
      },
      transparent: {
        title: 'Méthodologie transparente',
        description:
          'Sources de données ouvertes, calculs vérifiables, hypothèses explicites',
      },
      european: {
        title: 'Vision européenne',
        description: '7 pays analysés, fiscalité incluse, prix réels du marché',
      },
    },
    methodology_preview: {
      section_title: 'Notre méthodologie',
      preview:
        "Le coût mensuel d'une voiture intègre la dépréciation, le carburant, l'assurance, la taxe et l'entretien. CarPIQ calcule chacun de ces postes selon votre profil et compare 500+ modèles européens dans 7 pays.",
      link: 'Découvrir la méthodologie complète',
    },
  },

  // ───────────────────────────────────────────────────────────────────────────
  // METHODOLOGY
  // ───────────────────────────────────────────────────────────────────────────
  methodology: {
    hero: {
      title: 'Notre méthodologie : la rigueur au service de votre décision',
      subtitle:
        "Comprenez comment CarPIQ calcule le vrai coût d'une voiture. Sources, algorithmes et validations transparentes.",
    },
    approach: {
      section_title: 'Notre approche',
      principle_1: {
        title: 'Données primaires uniquement',
        description:
          "Pas de moyennes industrielles. Chaque chiffre vient d'une source vérifiable : constructeurs, ADAC, Spritmonitor, autorités fiscales nationales.",
      },
      principle_2: {
        title: 'Méthodologie publique',
        description:
          'Tous nos calculs sont documentés et reproductibles. Vous pouvez challenger nos hypothèses et nos sources.',
      },
      principle_3: {
        title: 'Neutralité commerciale',
        description:
          "Aucune publicité, aucun lien d'affiliation, aucun biais en faveur d'un constructeur ou d'un type de motorisation.",
      },
    },
    sources: {
      section_title: 'Sources de données',
      intro:
        "CarPIQ s'appuie sur des sources primaires européennes, vérifiables et régulièrement mises à jour.",
      price_label: "Prix d'achat",
      price_desc:
        'Constructeurs (catalogues officiels), DAT (Allemagne), L’Argus (France)',
      consumption_label: 'Consommation réelle',
      consumption_desc: 'Spritmonitor.de (3M utilisateurs européens)',
      maintenance_label: "Coûts d'entretien",
      maintenance_desc: 'ADAC Cost Calculator (référence européenne)',
      depreciation_label: 'Dépréciation',
      depreciation_desc:
        'Données de revente certifiées par marché national',
      tax_label: 'Fiscalité',
      tax_desc: 'Autorités fiscales nationales (7 pays)',
    },
    algorithms: {
      section_title: 'Algorithmes TCO',
      intro:
        'Le Coût Total de Possession (TCO) intègre 6 composantes principales. Cliquez sur chacune pour comprendre notre méthodologie.',
      price_title: "Prix d'achat",
      price_body:
        'Prix catalogue constructeur officiel par pays et configuration. Mise à jour mensuelle. Inclus options de série, exclus options optionnelles.',
      depreciation_title: 'Dépréciation',
      depreciation_body:
        'Modélisation par courbe à 5 paliers (1, 2, 5, 7, 10 ans) basée sur les données de revente certifiées. Spécifique à chaque modèle et chaque marché national.',
      fuel_title: 'Carburant ou énergie',
      fuel_body:
        'Consommation Spritmonitor (réelle utilisateurs) plutôt que WLTP (théorique). Prix énergétiques moyens annuels par pays. Modulation selon profil de trajet.',
      maintenance_title: 'Entretien et réparations',
      maintenance_body:
        'Coûts ADAC par marque et catégorie de véhicule. Modulation selon âge et kilométrage cumulé.',
      insurance_title: 'Assurance',
      insurance_body:
        'Estimation par catégorie de risque, segment, et profil utilisateur. Sources : Allianz, AXA, données nationales.',
      tax_title: 'Fiscalité',
      tax_body:
        'Calcul national pour chaque pays cible : malus, taxes annuelles, déductibilité professionnelle si applicable.',
    },
    academic: {
      section_title: 'Validation académique',
      paragraph_1:
        'Notre méthodologie est en cours de validation académique avec l’IMD Lausanne dans le cadre d’un partenariat de recherche financé par Innosuisse.',
      paragraph_2:
        'Le white paper méthodologique sera publié prochainement. Il détaille nos hypothèses, sources, algorithmes et limitations.',
      cta_label: 'Télécharger le white paper',
      cta_unavailable: 'Disponible prochainement',
    },
    cta_section: {
      see_sources: 'Voir les sources détaillées',
      start_analysis: 'Commencer une analyse',
    },
  },

  // ───────────────────────────────────────────────────────────────────────────
  // ABOUT
  // ───────────────────────────────────────────────────────────────────────────
  about: {
    hero: {
      title: 'L’équipe derrière CarPIQ',
      subtitle:
        'CarPIQ existe pour rendre les décisions automobiles plus éclairées, plus rationnelles, et plus alignées avec les besoins réels des conducteurs européens.',
    },
    mission: {
      section_title: 'Notre mission',
      paragraph_1:
        'CarPIQ existe pour rendre les décisions automobiles plus éclairées, plus rationnelles, et plus alignées avec les besoins réels des conducteurs européens.',
      paragraph_2:
        'Notre conviction : les comparateurs automobiles actuels servent les intérêts commerciaux plutôt que ceux des acheteurs. CarPIQ change cela.',
    },
    founder: {
      section_title: 'Le fondateur',
      name: 'Jérémie Blard',
      title: 'Fondateur de CarPIQ',
      bio: "Jérémie a 17 ans d'expérience industrielle dans des fonctions techniques et stratégiques. Diplômé du IMD Lausanne (Strategy & Digital Acceleration, mention exceptionnelle, 2026) et certifié PMP, il a lancé CarPIQ en 2026 pour répondre à une question qui le frustrait personnellement : comment vraiment choisir une voiture en Europe ?",
      commitment:
        "CarPIQ est un projet à temps plein dirigé personnellement par Jérémie. Pas d'équipe marketing, pas d'investisseurs avec agenda commercial. Juste une obsession : la rigueur méthodologique au service de l'utilisateur.",
      photo_placeholder_alt: 'Photo de profil (à venir)',
      linkedin_label: 'Profil LinkedIn',
    },
    history: {
      section_title: 'Notre histoire',
      milestone_2025: 'Idée initiale, recherche méthodologique',
      milestone_2026_01: 'Diplôme IMD CAS, début du développement',
      milestone_2026_06: 'Lancement public CarPIQ',
      milestone_2026_09: 'Partenariat académique IMD',
      milestone_2027: 'Vision européenne complète',
    },
    values: {
      section_title: 'Nos valeurs',
      independence_title: 'Indépendance',
      independence_desc:
        'Aucune publicité. Aucun partenariat commercial influençant nos analyses.',
      transparency_title: 'Transparence',
      transparency_desc:
        'Méthodologie publique. Sources vérifiables. Limitations assumées.',
      rigor_title: 'Rigueur',
      rigor_desc:
        'Validation académique. Mise à jour continue des données. Itération basée sur les retours.',
      european_title: 'Européanité',
      european_desc:
        '7 pays analysés. Vision européenne authentique, pas un produit français traduit.',
    },
    contact_cta: {
      section_title: 'Contact et collaboration',
      intro:
        'Vous êtes journaliste, chercheur, partenaire potentiel ?',
      press: 'Contact presse',
      general: 'Contact général',
      partnerships: 'Partenariats',
    },
  },

  // ───────────────────────────────────────────────────────────────────────────
  // CONTACT
  // ───────────────────────────────────────────────────────────────────────────
  contact: {
    hero: {
      title: 'Contact',
      subtitle:
        'Une question, une suggestion, un sujet à explorer ? Nous lisons et répondons à tous les messages.',
    },
    topics: {
      section_title: 'Comment pouvons-nous aider ?',
      support_title: 'Support utilisateur',
      support_desc: 'Une question sur une analyse ? Un bug rencontré ?',
      press_title: 'Presse et médias',
      press_desc: 'Interview, communiqué, données pour article',
      partnerships_title: 'Partenariats',
      partnerships_desc: 'Collaboration académique ou institutionnelle',
    },
    section_form: 'Envoyez-nous un message',
    field_name: 'Votre nom',
    placeholder_name: 'Jean Dupont',
    field_email: 'Votre email',
    field_topic: 'Catégorie',
    field_subject: 'Sujet',
    placeholder_subject: 'En quelques mots…',
    field_message: 'Votre message',
    placeholder_message: 'Détaillez votre demande (minimum 50 caractères)…',
    help_message: '50 caractères minimum, 5000 maximum.',
    topic_support: 'Support utilisateur',
    topic_press: 'Presse et médias',
    topic_partnerships: 'Partenariats',
    error_name: 'Veuillez saisir votre nom (2 caractères minimum).',
    error_email: 'Veuillez saisir une adresse email valide.',
    error_subject: 'Le sujet doit faire au moins 3 caractères.',
    error_message_short: 'Votre message doit faire au moins 50 caractères.',
    error_send:
      "Une erreur est survenue lors de l'envoi. Merci de réessayer dans quelques instants.",
    error_network: 'Erreur réseau. Merci de vérifier votre connexion.',
    error_title: 'Envoi impossible',
    success_title: 'Message envoyé',
    success_message:
      "Merci de votre message. Nous vous répondrons sous 48 heures ouvrées.",
    submit: 'Envoyer le message',
    submit_loading: 'Envoi en cours…',
    gdpr_notice:
      'En envoyant ce formulaire, vous acceptez que CarPIQ traite vos données dans le seul but de vous répondre. Aucun usage marketing, aucune revente.',
    coordinates: {
      section_title: 'Coordonnées',
      email_general: 'Email général',
      email_press: 'Presse',
      email_partnerships: 'Partenariats',
      response_label: 'Délai de réponse',
      response_value: 'Sous 48 heures ouvrées en moyenne',
      location_label: 'Localisation',
      location_value: 'Suisse (Région lémanique)',
    },
  },

  // ───────────────────────────────────────────────────────────────────────────
  // LEGAL
  // ───────────────────────────────────────────────────────────────────────────
  legal: {
    hero: {
      title: 'Mentions légales et confidentialité',
      subtitle:
        'Informations légales, politique de confidentialité, conditions générales et gestion des cookies.',
    },
    nav: {
      mentions: 'Mentions légales',
      privacy: 'Confidentialité',
      cgu: "Conditions d'utilisation",
      cookies: 'Cookies',
    },
    mentions: {
      section_title: 'Mentions légales',
      editor_title: "Éditeur du site",
      editor_body:
        "Le site CarPIQ est édité par Jérémie Blard, fondateur, situé en Suisse (Région lémanique). Contact : contact@carpiq.eu.",
      hosting_title: 'Hébergement',
      hosting_body:
        "Le site est hébergé par Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA. Plus d'informations sur vercel.com.",
      ip_title: 'Propriété intellectuelle',
      ip_body:
        "L'ensemble du contenu du site (textes, méthodologie, illustrations, code source) est protégé par le droit d'auteur. Toute reproduction sans autorisation est interdite.",
    },
    privacy: {
      section_title: 'Politique de confidentialité',
      intro:
        "CarPIQ respecte le Règlement Général sur la Protection des Données (RGPD) et la loi suisse sur la protection des données. Nous collectons uniquement les données strictement nécessaires au fonctionnement du service.",
      data_collected_title: 'Données collectées',
      data_collected_body:
        "Lorsque vous utilisez CarPIQ, nous collectons : (1) les réponses que vous fournissez aux questionnaires (budget, kilométrage, etc.) — uniquement stockées dans votre navigateur, jamais sur nos serveurs sans votre consentement ; (2) votre adresse email si vous créez un compte ; (3) des statistiques anonymes de navigation (pages visitées, durée).",
      no_sale_title: 'Pas de vente de données',
      no_sale_body:
        'CarPIQ ne vend, ne loue, ni ne partage vos données personnelles à des tiers à des fins commerciales. Aucune publicité ciblée. Aucun retargeting.',
      rights_title: 'Vos droits',
      rights_body:
        "Conformément au RGPD, vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation, de portabilité et d'opposition concernant vos données personnelles. Pour exercer ces droits : contact@carpiq.eu.",
      retention_title: 'Durée de conservation',
      retention_body:
        "Les messages envoyés via le formulaire de contact sont conservés au maximum 24 mois. Les comptes utilisateurs inactifs sont supprimés après 36 mois sans connexion.",
    },
    cgu: {
      section_title: "Conditions générales d'utilisation",
      intro:
        "L'utilisation de CarPIQ est gratuite et soumise aux conditions ci-dessous. En accédant au site, vous acceptez ces conditions.",
      service_title: 'Nature du service',
      service_body:
        "CarPIQ fournit une estimation du coût total de possession (TCO) d'un véhicule à titre indicatif. Les résultats sont basés sur des sources publiques et des hypothèses explicitées dans la méthodologie. Ils ne constituent pas un conseil financier ou d'achat personnalisé.",
      liability_title: 'Limitation de responsabilité',
      liability_body:
        "CarPIQ ne peut être tenu responsable de décisions d'achat prises sur la base des analyses fournies. Les prix, taxes et coûts évoluent : il appartient à l'utilisateur de vérifier les données auprès des sources primaires avant tout engagement financier.",
      conduct_title: 'Conduite acceptable',
      conduct_body:
        "L'accès automatisé (scraping, bots) au site est interdit sans autorisation préalable. Les tentatives de surcharge, d'intrusion ou de détournement entraîneront un blocage immédiat.",
    },
    cookies: {
      section_title: 'Politique cookies',
      intro:
        "CarPIQ utilise un nombre limité de cookies pour assurer le fonctionnement du site et mesurer son usage de manière anonyme.",
      essential_title: 'Cookies essentiels',
      essential_body:
        "Ces cookies sont nécessaires au fonctionnement du site (préférence de langue, persistance de session). Ils ne peuvent pas être désactivés.",
      analytics_title: 'Cookies analytiques (optionnels)',
      analytics_body:
        "Avec votre consentement, nous utilisons Plausible Analytics et Mixpanel pour comprendre comment le site est utilisé (pages populaires, taux de complétion). Ces outils n'utilisent pas d'identifiants personnels et ne suivent pas vos activités sur d'autres sites.",
      optout_title: 'Refus et retrait du consentement',
      optout_body:
        "Vous pouvez à tout moment refuser ou retirer votre consentement aux cookies analytiques via les paramètres de votre navigateur ou en nous contactant : contact@carpiq.eu.",
    },
    last_updated: 'Dernière mise à jour : ',
  },

  // ───────────────────────────────────────────────────────────────────────────
  // GLOSSARY (Livrable 5) — 15 termes automobile / TCO / Europe
  // ───────────────────────────────────────────────────────────────────────────
  glossary: {
    hero: {
      title: 'Glossaire automobile',
      subtitle:
        "Les 15 termes essentiels pour comprendre le vrai coût d'une voiture en Europe.",
    },
    nav_label: 'Naviguer par lettre',
    entries: {
      tco: {
        title: 'TCO — Coût Total de Possession',
        body: "Le TCO (Total Cost of Ownership) est la somme de toutes les dépenses liées à la possession d'un véhicule sur sa durée d'usage : prix d'achat, dépréciation, carburant ou énergie, assurance, entretien et fiscalité. C'est l'indicateur central de CarPIQ, exprimé en euros par mois pour faciliter la comparaison entre modèles. Il révèle régulièrement que la voiture la moins chère à l'achat n'est pas la moins chère à l'usage.",
      },
      depreciation: {
        title: 'Dépréciation',
        body: "Perte de valeur d'un véhicule au fil du temps. Composante généralement majoritaire du TCO sur les premières années : un véhicule neuf peut perdre 20-30 % de sa valeur dès la première année, puis se stabilise sur une courbe décroissante. La dépréciation dépend du modèle, du marché national, du kilométrage et de l'état. CarPIQ modélise cette courbe par paliers à 1, 2, 5, 7 et 10 ans à partir de données de revente certifiées.",
      },
      wltp: {
        title: 'WLTP',
        body: "Worldwide Harmonised Light Vehicles Test Procedure. Norme européenne d'homologation pour mesurer la consommation et les émissions de CO₂ des véhicules légers, en vigueur depuis 2017. Plus représentative que l'ancienne norme NEDC, mais reste sous-estimée par rapport à la consommation réelle (en moyenne 15-25 % en dessous). CarPIQ utilise la consommation Spritmonitor (réelle utilisateurs) plutôt que WLTP pour ses calculs.",
      },
      spritmonitor: {
        title: 'Spritmonitor',
        body: "Plateforme allemande où plus de 3 millions d'automobilistes européens renseignent leurs consommations réelles. Source de référence pour CarPIQ : elle reflète l'usage réel sur le terrain, climat européen inclus, contrairement à WLTP qui est mesurée en laboratoire. Spritmonitor permet de capter les écarts entre constructeurs et entre motorisations dans les conditions réelles de conduite.",
      },
      adac: {
        title: 'ADAC',
        body: "Allgemeiner Deutscher Automobil-Club. Plus grand automobile-club d'Europe (21 millions de membres). Publie chaque année le ADAC Cost Calculator, référence européenne pour les coûts d'entretien par marque, modèle et catégorie. CarPIQ utilise ces données pour estimer l'entretien et les réparations, en les modulant selon l'âge et le kilométrage cumulé du véhicule.",
      },
      bev: {
        title: 'BEV — Véhicule 100 % électrique',
        body: "Battery Electric Vehicle. Véhicule propulsé uniquement par un moteur électrique, alimenté par une batterie rechargeable sur secteur ou borne. Pas de moteur thermique, pas d'émissions directes de CO₂. Coût d'usage généralement plus bas que thermique (carburant, entretien), mais prix d'achat plus élevé et dépréciation parfois plus forte. Exemples : Renault 5 E-Tech, Tesla Model Y, Volkswagen ID.4.",
      },
      phev: {
        title: 'PHEV — Véhicule hybride rechargeable',
        body: "Plug-in Hybrid Electric Vehicle. Combinaison d'un moteur thermique et d'un moteur électrique avec batterie rechargeable sur secteur (autonomie électrique typique : 40-80 km). Permet une utilisation 100 % électrique pour les trajets courts et thermique pour les longs. Intérêt fortement dépendant de l'usage réel : un PHEV jamais rechargé consomme plus qu'un thermique équivalent à cause du surpoids de la batterie.",
      },
      hev: {
        title: 'HEV — Véhicule hybride (non rechargeable)',
        body: "Hybrid Electric Vehicle. Hybride classique : moteur thermique principal assisté par un moteur électrique alimenté par une petite batterie rechargée par récupération d'énergie au freinage. Pas de prise de recharge. Consommation réduite (15-25 %) par rapport à un thermique équivalent, surtout en ville. Exemples : Toyota Yaris Hybrid, Honda Jazz e:HEV.",
      },
      mhev: {
        title: 'MHEV — Hybride léger',
        body: "Mild Hybrid Electric Vehicle. Système 48V qui assiste un moteur thermique sans pouvoir rouler en électrique pur. Réduit légèrement la consommation (5-10 %) en ville et facilite le démarrage. Souvent présent en option d'entrée de gamme sur les véhicules thermiques modernes.",
      },
      body_type: {
        title: 'Carrosserie',
        body: "Type morphologique d'un véhicule, déterminant sa silhouette et son usage typique. Catégories principales : citadine (compacte, urbain), berline (3 volumes, longues distances), break (espace de chargement), SUV (rehaussé, polyvalent), monospace (intérieur modulable, familial), coupé (sportif 2 portes). La carrosserie influence directement le confort, la consommation et le prix.",
      },
      segment: {
        title: 'Segment',
        body: "Classification européenne des véhicules par taille et positionnement, allant de A (mini-citadine, ex : Fiat 500) à F (grande routière premium, ex : Mercedes Classe S), avec sous-segments J (SUV) et M (monospace). Permet une comparaison cohérente entre concurrents. CarPIQ utilise les segments pour proposer des alternatives pertinentes à un modèle donné.",
      },
      malus: {
        title: 'Malus écologique',
        body: "Taxe à l'achat ou à l'immatriculation appliquée aux véhicules les plus émetteurs de CO₂. Le barème varie selon les pays : en France, le malus 2026 démarre à 113 g CO₂/km et peut dépasser 60 000 € pour les véhicules les plus polluants. En Suisse, il existe sous forme de taxe sur les véhicules à moteur cantonale. Cette taxe pèse sur le TCO et favorise les motorisations sobres.",
      },
      bonus: {
        title: 'Bonus écologique',
        body: "Aide financière à l'achat de véhicules à faibles émissions, principalement BEV neufs et parfois PHEV ou occasions récentes. Montants et conditions variables selon les pays et années : en France, le bonus BEV 2026 peut atteindre 4 000 €. En Suisse, il n'existe pas au niveau fédéral mais certains cantons proposent des aides. À déduire du prix d'achat pour évaluer le vrai coût d'un véhicule.",
      },
      ice: {
        title: 'ICE — Moteur thermique',
        body: "Internal Combustion Engine. Désigne les motorisations à combustion interne classiques (essence, diesel). Représente encore la majorité du parc européen mais sa part de marché des ventes neuves diminue au profit des motorisations électrifiées. Coût d'usage très dépendant du prix du carburant. CarPIQ traite l'essence et le diesel séparément vu leurs écarts de prix et de fiscalité.",
      },
      monthly_cost: {
        title: 'Coût de revient mensuel',
        body: "Indicateur synthétique exprimé en euros par mois, obtenu en divisant le TCO total prévu sur une durée de détention donnée (typiquement 5 ans) par le nombre de mois. Permet une lecture immédiate du coût et une comparaison directe avec un crédit ou une LLD. À ne pas confondre avec la mensualité d'un crédit, qui ne couvre que l'achat et pas les coûts d'usage.",
      },
    },
  },

  // ───────────────────────────────────────────────────────────────────────────
  // TOKENS / COMPONENTS
  // ───────────────────────────────────────────────────────────────────────────
  tokens: {
    title: 'Design Tokens CarPIQ V2',
    intro: 'Référence visuelle des tokens définis dans global.css',
    primary_colors: 'Couleurs primaires',
    semantic_colors: 'Couleurs sémantiques',
    typography: 'Typographie',
    typography_display: 'Display (Playfair Display)',
    typography_body: 'Body (DM Sans)',
    typography_sample_brand: 'CarPIQ',
    typography_sample_h1: 'Comparateur',
    typography_sample_h2: 'Comparateur automobile',
    typography_sample_h3: 'Quelle voiture acheter ?',
    typography_sample_body:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    buttons_prototype: 'Boutons (prototypes — refonte Phase 2)',
    button_primary_teal: 'Primaire teal',
    button_accent_amber: 'Accent amber',
    button_secondary: 'Secondaire',
    button_tertiary: 'Lien tertiaire',
    teal_label: 'Teal (primaire)',
    amber_label: 'Amber (accent)',
    back_home: "Retour à l'accueil",
  },

  components: {
    title: 'Composants atomiques',
    intro:
      'Référence visuelle des 5 composants atomiques de la Phase 2 : Button, Input, Badge, Icon, Card.',
    variants: 'Variantes',
    sizes: 'Tailles',
    states: 'États',
    with_icons: 'Avec icônes',
    full_width: 'Pleine largeur',
    paddings: 'Paddings',
    catalog: 'Catalogue',
    section_button: 'Button',
    section_button_desc:
      '3 variantes × 3 tailles + états disabled / loading + icônes.',
    section_input: 'Input',
    section_input_desc:
      'Champ texte ou select avec label, help, error state.',
    section_badge: 'Badge',
    section_badge_desc:
      '6 variantes sémantiques × 2 tailles. Icône optionnelle.',
    section_icon: 'Icon',
    section_icon_desc_pre: 'Wrapper léger autour de lucide-vue-next.',
    section_icon_desc_post: 'icônes mappées.',
    section_card: 'Card',
    section_card_desc: '3 variantes × 4 paddings. Composant statique.',
    button_primary: 'Primaire',
    button_secondary: 'Secondaire',
    button_ghost: 'Ghost',
    button_small: 'Small',
    button_medium: 'Medium (défaut)',
    button_large: 'Large',
    button_normal: 'Normal',
    button_disabled: 'Désactivé',
    button_loading: 'Chargement…',
    button_next: 'Suivant',
    button_prev: 'Précédent',
    button_validate: 'Valider',
    button_close: 'Fermer',
    button_fullwidth: 'Bouton pleine largeur',
    input_email_label: 'Adresse email',
    input_email_help: 'Nous ne partagerons jamais votre email.',
    input_budget_label: 'Budget mensuel (€)',
    input_budget_help: 'Mensualité maximale acceptable.',
    input_country_label: 'Pays',
    input_country_placeholder: '— Sélectionnez —',
    input_email_error: "Format d'email invalide.",
    input_disabled_label: 'Champ désactivé',
    input_disabled_value: 'Valeur figée',
    input_ref_label: 'Référence',
    input_ref_help: 'Lecture seule.',
    badge_default: 'Default',
    badge_recommended: 'Recommandé',
    badge_new: 'Nouveau',
    badge_validated: 'Validé',
    badge_warning: 'Attention',
    badge_error: 'Erreur',
    badge_small: 'Small',
    badge_medium: 'Medium',
    badge_electric: 'Électrique',
    badge_petrol: 'Essence',
    badge_verified: 'Vérifié',
    badge_info: 'Info',
    card_default_title: 'Default',
    card_default_desc: 'Bordure légère + ombre subtile. Usage courant.',
    card_elevated_title: 'Elevated',
    card_elevated_desc:
      'Ombre plus marquée. Cards prominentes (hero, résultat).',
    card_outlined_title: 'Outlined',
    card_outlined_desc: "Bordure seule, pas d'ombre. Plus discret.",
    card_padding_none: 'padding="none"',
    card_padding_sm: 'padding="sm" (16px)',
    card_padding_md: 'padding="md" (24px, défaut)',
    card_padding_lg: 'padding="lg" (32px)',
    footer_label: 'CarPIQ V2 — Composants atomiques',
  },

  countries: {
    fr: 'France',
    be: 'Belgique',
    ch: 'Suisse',
    de: 'Allemagne',
    nl: 'Pays-Bas',
    it: 'Italie',
    es: 'Espagne',
  },

  footer: {
    methodology: 'Méthodologie',
    about: 'À propos',
    contact: 'Contact',
    legal: 'Mentions légales',
    privacy: 'Confidentialité',
    glossary: 'Glossaire',
    copyright: 'CarPIQ — Comparateur automobile européen indépendant',
    no_ads:
      'Aucune publicité, aucun partenariat commercial, aucune commission.',
  },
};

export default fr;
