const fr = {
  common: {
    site_name: "CarPIQ",
    tagline: "Comparateur automobile europ\xE9en ind\xE9pendant",
    skip_to_content: "Aller au contenu principal"
  },
  parcours: {
    // Libellés des 4 classes (barre de progression)
    class: {
      budget: "Budget",
      usage: "Usage",
      vehicle: "V\xE9hicule",
      context: "Contexte"
    },
    // Bandeau titre par classe (spec annexe A : H1 par classe)
    banner: {
      budget: "Votre budget",
      usage: "Votre usage",
      vehicle: "Votre v\xE9hicule",
      context: "Votre contexte"
    },
    // Barre de progression
    progress: {
      step: "\xC9tape"
    },
    // ── Classe 1 — Budget & priorité ──────────────────────────────────────────
    budget: {
      heading: "Quel budget d\u2019achat envisagez-vous ?",
      hint: "Le prix d\u2019achat du v\xE9hicule, neuf ou r\xE9cent. Nous calculons ensuite le budget mensuel r\xE9el sur 5 ans."
    },
    pref: {
      heading: "Qu\u2019est-ce qui compte le plus pour vous ?",
      cost: {
        title: "Co\xFBt minimal",
        hint: "Le plus \xE9conomique sur la dur\xE9e, toutes d\xE9penses comprises."
      },
      ratio: {
        title: "Rapport qualit\xE9-prix",
        hint: "Le meilleur \xE9quilibre entre prix, fiabilit\xE9 et prestations."
      },
      premium: {
        title: "Standing",
        hint: "Finition, marque et confort haut de gamme."
      },
      sport: {
        title: "Plaisir de conduite",
        hint: "Caract\xE8re, dynamisme et sensations."
      },
      eco: {
        title: "Impact r\xE9duit",
        hint: "Faibles \xE9missions et sobri\xE9t\xE9 \xE9nerg\xE9tique."
      },
      family: {
        title: "Praticit\xE9 familiale",
        hint: "Espace, modularit\xE9 et s\xE9curit\xE9 au quotidien."
      },
      idk: {
        title: "Je ne sais pas",
        hint: "Laissez-vous guider par quelques questions simples."
      }
    },
    nv: {
      usage: {
        heading: "\xC0 quelle fr\xE9quence conduisez-vous ?",
        occasional: { title: "Occasionnellement", hint: "Week-ends, courses" },
        regular: { title: "R\xE9guli\xE8rement", hint: "Trajets travail, \xE9cole" },
        intensive: { title: "Intensivement", hint: "Gros rouleur, longues distances" }
      },
      archetype: {
        heading: "Quel style de voiture vous parle ?",
        hint: "S\xE9lectionnez 1 ou 2 styles qui vous correspondent.",
        limit: "Vous avez atteint la limite de 2 styles.",
        sportif: { title: "Sportif", hint: "Lignes affirm\xE9es, plaisir de conduite" },
        elegant: { title: "\xC9l\xE9gant", hint: "Berline raffin\xE9e, sophistication" },
        moderne: { title: "Moderne", hint: "Futuriste, \xE9lectrique, high-tech" },
        robuste: { title: "Robuste", hint: "SUV imposant, esprit aventure" },
        epure: { title: "\xC9pur\xE9", hint: "Design sobre et fonctionnel" },
        pratique: { title: "Pratique", hint: "Espace, modularit\xE9, s\xE9curit\xE9" }
      },
      family: {
        heading: "Combien de personnes voyagent avec vous habituellement ?",
        solo: { title: "Seul ou en couple", hint: "2 personnes en moyenne" },
        family: { title: "Avec ma famille", hint: "Enfants \xE0 transporter (2-4 personnes)" },
        large: { title: "Grande famille", hint: "5 personnes ou plus" }
      },
      constraint: {
        heading: "Avez-vous des contraintes particuli\xE8res ?",
        hint: "Optionnel \u2014 cochez ce qui s\u2019applique.",
        charging_socket: "Garage avec prise \xE9lectrique",
        bulky_cargo: "Transport d\u2019objets volumineux",
        ecology: "L\u2019\xE9cologie est importante pour moi",
        long_autonomy: "Autonomie pour les longs trajets"
      },
      axis: {
        eco: { min: "Empreinte minimale", balanced: "Bon compromis \xE9cologique", accessible: "Le plus accessible" },
        family: { roomiest: "Le plus spacieux", balanced: "\xC9quilibr\xE9 famille", compact: "Compact fonctionnel" },
        sport: { sportiest: "Le plus sportif", balanced: "\xC9quilibr\xE9 dynamique", comfort: "Confort prioritaire" },
        mileage: { cheapest: "\xC9conomie au km maximale", balanced: "Compromis autonomie/co\xFBt", comfort: "Confort long trajet" },
        pt: {
          electric: "Tout \xE9lectrique",
          hybrid: "Hybride flexible",
          thermal: "Thermique \xE9prouv\xE9",
          hybrid_eco: "Hybride \xE9conomique",
          thermal_recent: "Thermique r\xE9cente",
          thermal_proven: "Thermique \xE9prouv\xE9e"
        },
        budget: {
          small: "\xC9conomique",
          mid: "\xC9quilibr\xE9",
          large: "Confortable",
          eco_small: "Petit budget \xE9colo",
          eco_mid: "Budget moyen \xE9colo",
          eco_large: "Budget large \xE9colo",
          family_small: "Petit budget familial",
          family_mid: "Moyen familial",
          family_large: "Large familial",
          sport_small: "Petit budget sportif",
          sport_mid: "Moyen sportif",
          sport_large: "Large sportif",
          mileage_small: "Petit budget rentable",
          mileage_mid: "Moyen confort/co\xFBt",
          mileage_large: "Large tout confort"
        }
      },
      results: {
        heading: "Voici 3 options qui correspondent \xE0 votre profil",
        subtitle_tpl: "D\u2019apr\xE8s vos r\xE9ponses, voici 3 options de niveau \xE9gal.",
        recommended: "Notre recommandation",
        per_month: "/mois",
        all_inclusive: "tout compris",
        choose: "Ajouter au garage",
        empty: "Aucune option \xE0 ce budget.",
        at_purchase: "\xE0 l\u2019achat",
        cost_title: "Comprendre votre co\xFBt",
        view_listings: "Voir les annonces",
        view_detailed_label: "Voir l\u2019analyse d\xE9taill\xE9e",
        view_detailed_sub: "Explorez la trichotomie compl\xE8te, tous les \xE2ges et motorisations",
        modify: "Modifier mes crit\xE8res"
      },
      cost: {
        perte_valeur: "Perte de valeur",
        energie: "\xC9nergie",
        entretien_rep: "Entretien et r\xE9parations",
        assurance_taxes: "Assurance et taxes"
      },
      reasoning: {
        answers_title: "Vos r\xE9ponses",
        rationale_title: "Notre raisonnement :",
        rationale: "Nous avons crois\xE9 vos r\xE9ponses pour vous proposer trois options de niveaux diff\xE9rents \u2014 \xE0 vous de choisir celle qui vous correspond."
      }
    },
    // ── Classe 2 — Usage quotidien ────────────────────────────────────────────
    km: {
      heading: "Combien de kilom\xE8tres par an ?",
      u10: { title: "Moins de 10 000 km", hint: "Usage occasionnel ou trajets courts." },
      m20: { title: "10 000 \xE0 20 000 km", hint: "Usage r\xE9gulier, domicile-travail." },
      m35: { title: "20 000 \xE0 35 000 km", hint: "Gros rouleur, longs trajets fr\xE9quents." },
      o35: { title: "Plus de 35 000 km", hint: "Usage tr\xE8s intensif." }
    },
    trips: {
      heading: "Quel type de trajets, le plus souvent ?",
      short: { title: "Courts", hint: "Ville et alentours, moins de 30 km." },
      mixed: { title: "Vari\xE9s", hint: "Un m\xE9lange de ville et de route." },
      long: { title: "Longs", hint: "Souvent sur autoroute, plus de 80 km." },
      vlong: { title: "Tr\xE8s longs", hint: "Grands trajets r\xE9guliers, longue distance." }
    },
    charging: {
      heading: "Pourriez-vous recharger \xE0 domicile ?",
      no: { title: "Non", hint: "Pas de point de charge accessible." },
      maybe: { title: "Peut-\xEAtre", hint: "Envisageable mais pas encore en place." },
      socket: { title: "Oui", hint: "Prise ou borne disponible \xE0 domicile." }
    },
    // ── Classe 3 — Type de véhicule ───────────────────────────────────────────
    vehicle: {
      heading: "Quel type de v\xE9hicule recherchez-vous ?",
      subtitle: "S\xE9lectionnez jusqu\u2019\xE0 2 carrosseries.",
      modifiers: "Options",
      modifiers_hint: "Optionnel \u2014 affine la recherche.",
      limit: "Vous avez atteint la limite de 2 carrosseries."
    },
    body: {
      mini: "Mini-citadine",
      mini_hint: "Tr\xE8s compacte, id\xE9ale en ville.",
      small: "Citadine",
      small_hint: "Polyvalente et maniable.",
      compact: "Compacte",
      compact_hint: "Berline du quotidien, bon compromis.",
      saloon: "Berline",
      saloon_hint: "Spacieuse, confortable sur route.",
      executive: "Grande routi\xE8re",
      executive_hint: "Haut de gamme, longues distances.",
      coupe: "Coup\xE9 / sportive",
      coupe_hint: "Profil bas, vocation dynamique."
    },
    bodytype: {
      citadine: { title: "Citadine", hint: "Compacte, maniable, id\xE9ale en ville." },
      compact: { title: "Compacte", hint: "Polyvalente, \xE9quilibre ville/route." },
      berline: { title: "Berline", hint: "Coffre ferm\xE9, confort sur route." },
      break: { title: "Break", hint: "Coffre long, volume de chargement maximum." },
      suv_urbain: { title: "SUV urbain", hint: "Position haute, taille compacte." },
      suv_familial: { title: "SUV familial", hint: "Position haute, espace pour la famille." },
      coupe: { title: "Coup\xE9 / sportif", hint: "Profil bas, vocation dynamique." },
      monospace: { title: "Monospace", hint: "Modularit\xE9 maximale, 5-7 places." }
    },
    mod: {
      suv: "Version SUV",
      suv_hint: "Position de conduite sur\xE9lev\xE9e.",
      break: "Version break",
      break_hint: "Coffre allong\xE9, plus de chargement.",
      awd: "Transmission int\xE9grale",
      awd_hint: "4 roues motrices, utile en conditions difficiles."
    },
    // ── Classe 4 — Contexte personnel ─────────────────────────────────────────
    urban: {
      heading: "O\xF9 conduisez-vous principalement ?",
      city: { title: "En ville", hint: "Zone urbaine, trajets courts et fr\xE9quents." },
      rural: { title: "\xC0 la campagne", hint: "Zone rurale, plus de route." }
    },
    age: {
      heading: "Votre tranche d\u2019\xE2ge",
      u22: { title: "18-21 ans" },
      u26: { title: "22-25 ans" },
      u30: { title: "26-29 ans" },
      "30": { title: "30-39 ans" },
      "40": { title: "40-44 ans" },
      "45": { title: "45-59 ans" },
      "60": { title: "60-69 ans" },
      "70": { title: "70 ans et +" }
    },
    dept: {
      heading: "Votre d\xE9partement (optionnel)",
      hint: "Affine le calcul (assurance, conditions hivernales pour l\u2019\xE9lectrique).",
      invalid: "Code d\xE9partement non reconnu \u2014 le calcul utilisera une moyenne nationale."
    },
    country: {
      heading: "Votre pays",
      hint: "D\xE9termine la fiscalit\xE9, les incitations et le march\xE9 de r\xE9f\xE9rence.",
      ch: "Suisse",
      fr: "France",
      de: "Allemagne",
      be: "Belgique",
      nl: "Pays-Bas",
      it: "Italie",
      es: "Espagne"
    },
    region: {
      heading: "Votre r\xE9gion",
      hint: "Affine assurance et conditions locales.",
      placeholder: "S\xE9lectionner\u2026",
      fr_invalid: "Code d\xE9partement non reconnu."
    },
    geo: {
      label: "D\xE9tecter mon pays automatiquement",
      detecting: "D\xE9tection en cours\u2026",
      confirm: "\xCAtes-vous en {country} ?",
      yes: "Oui",
      no: "Non",
      unavailable: "D\xE9tection indisponible \u2014 s\xE9lectionnez votre pays manuellement."
    },
    // ── « Pourquoi ces questions ? » (mini-accordions sous chaque classe) ─────
    why: {
      label: "Pourquoi ces questions ?",
      budget: "Votre budget oriente la s\xE9lection des v\xE9hicules. La priorit\xE9 (co\xFBt, plaisir, famille\u2026) d\xE9partage les mod\xE8les \xE9quivalents et fait varier la marque retenue.",
      usage: "Kilom\xE9trage, type de trajets et possibilit\xE9 de recharge d\xE9terminent la motorisation la plus \xE9conomique pour votre cas. Une \xE9lectrique sans prise \xE0 domicile co\xFBte plus cher qu\u2019une essence en grande consommation.",
      vehicle: "La carrosserie filtre les mod\xE8les compatibles avec votre usage. Les options (SUV, break, AWD) affinent encore la recherche.",
      context: "Le pays et la r\xE9gion influencent fiscalit\xE9, prix de l\u2019\xE9nergie et co\xFBt d\u2019assurance. L\u2019\xE2ge du conducteur impacte fortement la prime d\u2019assurance."
    },
    // ── Navigation ────────────────────────────────────────────────────────────
    nav: {
      prev: "Pr\xE9c\xE9dent",
      next: "Continuer",
      submit: "Voir ma recommandation",
      submitting: "Calcul en cours\u2026"
    },
    // ── Segments véhicule (libellés du Hero + no_match action card D-65) ──────
    segment: {
      mini: "Citadine",
      small: "Compacte",
      compact: "Compacte",
      saloon: "Berline",
      executive: "Berline routi\xE8re",
      coupe_sport: "Coup\xE9 sport",
      mono: "Monospace",
      compact_break: "Break compact",
      saloon_break: "Break",
      suv_urban: "SUV urbain",
      suv_compact: "SUV compact",
      suv_family: "SUV familial",
      suv_large: "Grand SUV"
    },
    // ── Résultats (spec §11 réécrite + D-65 strict matching + v62.5 terminology) ──
    // Note terminology : « budget mensuel » dans les textes user-facing, pas « TCO ».
    result: {
      // Hero (spec §11.7)
      best_option: "VOTRE MEILLEURE OPTION",
      per_month: "/ mois",
      all_inclusive: "tout compris",
      see_details: "Voir les d\xE9tails \u2192",
      modify_criteria: "Modifier mes crit\xE8res",
      add_to_garage: "Ajouter au garage",
      compare_with: "Comparer avec autre",
      purchase_price: "Prix d\u2019achat",
      age_new: "Neuf",
      age_2: "Occasion 2 ans",
      age_5: "Occasion 5 ans",
      age_7: "Occasion 7 ans",
      age_10: "Occasion 10 ans",
      // Strict segment matching (D-65, V1 v62.13)
      strict_badge: "Respecte tous vos crit\xE8res",
      no_match_title_tpl: "Aucune {requestedSeg} ne respecte vos crit\xE8res \xE0 {budget}",
      no_match_alternative_tpl: "C\u2019est une {actualSeg}, pas une {requestedSeg}",
      no_match_advice: "Augmentez votre budget, explorez un autre \xE2ge, ou \xE9largissez vos crit\xE8res.",
      // Comparateur par âge (spec §11.6)
      age_comparator_title: "Le m\xEAme budget, diff\xE9rents \xE2ges",
      age_comparator_subtitle: "Voici ce que votre budget permet selon l\u2019\xE2ge du v\xE9hicule",
      age_col_new: "NEUF",
      age_col_2: "OCCASION 2 ANS",
      age_col_5: "OCCASION 5 ANS",
      age_col_7: "OCCASION 7 ANS",
      age_col_10: "OCCASION 10 ANS",
      recommended_badge: "RECOMMAND\xC9",
      no_match: "Pas de v\xE9hicule disponible \xE0 cet \xE2ge dans votre budget",
      scroll_hint: "\u2192 glissez pour voir tous les \xE2ges",
      // « Pourquoi cette recommandation » (visible par défaut, spec §11.7)
      why_title: "Pourquoi cette recommandation",
      why_synthesis: "Le choix optimal pour votre budget et votre profil.",
      why_savings: "Avec votre profil ({pref}), la motorisation {pt} offre le meilleur ratio budget total. Vous \xE9conomisez {savings}/mois par rapport \xE0 une essence \xE9quivalente. Cette recommandation tient compte de votre kilom\xE9trage, type de trajets et des incitations fiscales applicables.",
      why_overpay: "Avec votre profil ({pref}), la motorisation {pt} reste pertinente malgr\xE9 un surco\xFBt d\u2019environ {savings}/mois vs essence. Ce surco\xFBt est compens\xE9 par les b\xE9n\xE9fices en autonomie, agr\xE9ment ou environnementaux selon vos priorit\xE9s d\xE9clar\xE9es.",
      why_closing: "Explorez les \xE2ges ci-dessus pour voir l\u2019impact sur le v\xE9hicule recommand\xE9, ou consultez le d\xE9tail des co\xFBts ci-dessous.",
      // Alternatives (spec §11.7)
      alternatives_title: "D\u2019autres options pertinentes",
      alternatives_subtitle: "Selon vos crit\xE8res, ces v\xE9hicules sont aussi de bonnes pistes",
      delta_more: "+ {amount}/mois",
      delta_less: "\u2212 {amount}/mois",
      reason_more: "Passez \xE0 {pt} pour {amount}/mois suppl\xE9mentaires",
      reason_less: "\xC9conomisez {amount}/mois en {pt}",
      reason_equal: "Co\xFBt \xE9quivalent en {pt}",
      // Sections déroulables (spec §11.7) — terminology « budget » pas « TCO »
      details_monthly: "D\xE9tail du budget mensuel",
      details_pt_compare: "Comparaison par motorisation",
      details_methodology: "M\xE9thodologie appliqu\xE9e",
      details_sources: "Sources des donn\xE9es",
      details_methodology_soon: "La description d\xE9taill\xE9e de la m\xE9thodologie CarPIQ (calculs, hypoth\xE8ses, p\xE9rim\xE8tre des co\xFBts inclus) sera publi\xE9e prochainement.",
      details_sources_soon: "Les sources de donn\xE9es (prix catalogue, courbes de d\xE9pr\xE9ciation, grilles d\u2019assurance, statistiques d\u2019entretien) seront d\xE9taill\xE9es prochainement.",
      // Clés conservées du baseline (utilisées par ResultCard)
      comparison_title: "Comparaison par motorisation",
      breakdown_title: "D\xE9tail du budget mensuel",
      col_pt: "Motorisation",
      col_entry: "Prix d\u2019entr\xE9e",
      col_monthly: "Budget mensuel",
      tag: "Recommand\xE9",
      depr5: "D\xE9pr\xE9ciation sur 5 ans",
      energy: "\xC9nergie / an",
      maint: "Entretien / an",
      rep: "R\xE9parations / an",
      monthly_total: "Budget mensuel total",
      // ── Trichotomie (spec §11.6 réécrite 2026-05-29 — V1 align) ──────────
      // Question centrale + sous-titre
      question_tpl: "Avec {budget}, que pouvez-vous acheter ?",
      question_subtitle: "Neuf, 2 ans, 5 ans, 7 ans ou 10 ans : des voitures diff\xE9rentes pour le m\xEAme budget.",
      // Contrôles fenêtre 3-sur-5
      reset_view: "Revenir au meilleur budget",
      shift_prev: "\xC2ge pr\xE9c\xE9dent",
      shift_next: "\xC2ge suivant",
      // Libellés âge longs (Hero sous-titre)
      age_new_long: "neuf",
      age_2_long: "occasion 2 ans",
      age_5_long: "occasion 5 ans",
      age_7_long: "occasion 7 ans",
      age_10_long: "occasion 10 ans",
      // Tag colonne mise en valeur (= topColumn)
      best_budget_tag: "MEILLEUR BUDGET MENSUEL",
      best_budget_badge: "Respecte tous vos crit\xE8res",
      // Tags positionnels par colonne (V1 ligne 26207)
      tag_best_budget: "MEILLEUR BUDGET",
      tag_same_category: "M\xEAme cat\xE9gorie",
      tag_same_model_lower_price: "M\xEAme mod\xE8le \u2014 prix r\xE9duit",
      tag_segment_upgrade: "\u2713 Plus de voiture \u2014 segment sup\xE9rieur",
      tag_more_car: "\u2713 Plus de voiture pour votre budget",
      // Card véhicule
      investment_label: "investissement",
      // V1 align v64.0.4 (lignes 26258, 26295) : labels affichés quand tous les
      // véhicules de la colonne sont au-dessus du budget strict de l'utilisateur.
      out_of_strict_budget_label: "hors budget strict",
      out_of_strict_budget_intro: "Hors budget strict \u2014 plus proches disponibles :",
      save_per_month_vs_new: "{amount}/mois vs neuf",
      save_total_vs_new: "\u2212{amount} \xE9conomis\xE9 vs neuf",
      also_top_in_tpl: "Aussi top en : {ages}",
      new_ref_tpl: "(neuf {price})",
      column_empty: "Pas de v\xE9hicule disponible \xE0 ce budget pour cet \xE2ge.",
      // Groupes motorisation (filtres E/H/T par card)
      pt_group: {
        electric: "\xC9lectrique",
        hybrid: "Hybride",
        thermal: "Thermique"
      },
      // Arguments génériques par groupe motorisation (Phase 3 — sera enrichi
      // par véhicule en Phase 4 via le catalogue)
      arg: {
        electric_1: "Aucune \xE9mission directe",
        electric_2: "Recharge \xE0 domicile possible",
        hybrid_1: "Pas besoin de recharger",
        hybrid_2: "Consommation r\xE9duite en ville",
        thermal_1: "R\xE9seau de stations dense",
        thermal_2: "Pas de contrainte de recharge"
      }
    },
    // ── Motorisations (v62.5 : termes user-friendly) ──────────────────────────
    pt: {
      ice: "Essence",
      hev: "Hybride",
      phev: "Hybride rechargeable",
      bev: "\xC9lectrique",
      die: "Diesel"
    },
    error: "Le calcul a \xE9chou\xE9. Veuillez r\xE9essayer dans un instant."
  },
  meta: {
    home_title: "CarPIQ : comparateur automobile europ\xE9en ind\xE9pendant",
    home_description: "Calculez le co\xFBt mensuel r\xE9el d'une voiture en 3 minutes. M\xE9thodologie transparente, sans publicit\xE9, sans biais commercial. 7 pays europ\xE9ens.",
    methodology_title: "M\xE9thodologie CarPIQ : comment nous calculons le TCO automobile",
    methodology_description: "D\xE9couvrez notre m\xE9thodologie transparente : sources de donn\xE9es, algorithmes TCO, validation acad\xE9mique IMD. Approche rigoureuse pour des d\xE9cisions \xE9clair\xE9es.",
    about_title: "\xC0 propos de CarPIQ : qui sommes-nous",
    about_description: "D\xE9couvrez l'histoire et l'\xE9quipe derri\xE8re CarPIQ, le comparateur automobile europ\xE9en ind\xE9pendant. Vision, valeurs, fondateur.",
    contact_title: "Contact CarPIQ",
    contact_description: "Contactez l'\xE9quipe CarPIQ : support utilisateur, presse, partenariats. R\xE9ponse sous 48 heures ouvr\xE9es.",
    legal_title: "Mentions l\xE9gales et confidentialit\xE9 | CarPIQ",
    legal_description: "Mentions l\xE9gales, politique de confidentialit\xE9, conditions g\xE9n\xE9rales et gestion des cookies CarPIQ.",
    glossary_title: "Glossaire automobile CarPIQ : TCO, d\xE9pr\xE9ciation, WLTP\u2026",
    glossary_description: "Tous les termes cl\xE9s pour comprendre le vrai co\xFBt d'une voiture en Europe : TCO, d\xE9pr\xE9ciation, WLTP, bonus/malus, BEV, PHEV, segments et carrosseries.",
    parcours_title: "Trouvez votre voiture id\xE9ale | CarPIQ",
    parcours_description: "R\xE9pondez \xE0 quelques questions et d\xE9couvrez la motorisation et le v\xE9hicule au meilleur budget mensuel pour votre usage. Sans publicit\xE9, sans biais."
  },
  nav: {
    home: "Accueil",
    methodology: "M\xE9thodologie",
    about: "\xC0 propos",
    glossary: "Glossaire",
    contact: "Contact",
    tokens: "Design tokens",
    components: "Composants",
    open_menu: "Ouvrir le menu",
    close_menu: "Fermer le menu"
  },
  language: {
    label: "Langue",
    current: "Fran\xE7ais",
    switch_to: "Changer de langue",
    fr: "Fran\xE7ais",
    en: "Anglais"
  },
  // ───────────────────────────────────────────────────────────────────────────
  // HOME
  // ───────────────────────────────────────────────────────────────────────────
  home: {
    hero: {
      title: "Quelle voiture acheter, et combien va-t-elle vraiment co\xFBter ?",
      subtitle: "3 minutes. Calcul personnalis\xE9 selon vos trajets et l'\xE2ge du v\xE9hicule.",
      image_alt: "Vue panoramique d'une route europ\xE9enne avec des voitures, illustrant le choix automobile"
    },
    ctas: {
      question: "Que souhaitez-vous faire ?",
      find: {
        title: "Trouver ma future voiture",
        description: "Analyse personnalis\xE9e selon votre budget et vos besoins",
        duration: "~3 minutes",
        button: "Commencer",
        image_alt: "Illustration d'un showroom automobile avec plusieurs mod\xE8les \xE0 comparer"
      },
      analyze: {
        title: "Analyser ma voiture actuelle",
        description: "Comprenez le vrai co\xFBt de votre voiture aujourd'hui",
        duration: "~2 minutes",
        button: "Commencer",
        image_alt: "Illustration d'une voiture analys\xE9e avec des donn\xE9es financi\xE8res affich\xE9es"
      },
      hesitating: "Je ne sais pas par o\xF9 commencer \u2192 Guide-moi"
    },
    process: {
      section_title: "Comment \xE7a marche",
      step_1: {
        title: "Vos crit\xE8res",
        description: "Quelques questions sur votre budget, vos trajets, vos pr\xE9f\xE9rences"
      },
      step_2: {
        title: "Notre analyse",
        description: "M\xE9thodologie rigoureuse appliqu\xE9e \xE0 500+ mod\xE8les europ\xE9ens"
      },
      step_3: {
        title: "Votre recommandation",
        description: "La voiture qui vous correspond, avec son vrai co\xFBt mensuel"
      }
    },
    values: {
      section_title: "Pourquoi CarPIQ",
      independent: {
        title: "Ind\xE9pendant et neutre",
        description: "Aucune publicit\xE9, aucun lien commercial avec les constructeurs"
      },
      transparent: {
        title: "M\xE9thodologie transparente",
        description: "Sources de donn\xE9es ouvertes, calculs v\xE9rifiables, hypoth\xE8ses explicites"
      },
      european: {
        title: "Vision europ\xE9enne",
        description: "7 pays analys\xE9s, fiscalit\xE9 incluse, prix r\xE9els du march\xE9"
      }
    },
    methodology_preview: {
      section_title: "Notre m\xE9thodologie",
      preview: "Le co\xFBt mensuel d'une voiture int\xE8gre la d\xE9pr\xE9ciation, le carburant, l'assurance, la taxe et l'entretien. CarPIQ calcule chacun de ces postes selon votre profil et compare 500+ mod\xE8les europ\xE9ens dans 7 pays.",
      link: "D\xE9couvrir la m\xE9thodologie compl\xE8te"
    }
  },
  // ───────────────────────────────────────────────────────────────────────────
  // METHODOLOGY
  // ───────────────────────────────────────────────────────────────────────────
  methodology: {
    hero: {
      title: "Notre m\xE9thodologie : la rigueur au service de votre d\xE9cision",
      subtitle: "Comprenez comment CarPIQ calcule le vrai co\xFBt d'une voiture. Sources, algorithmes et validations transparentes."
    },
    approach: {
      section_title: "Notre approche",
      principle_1: {
        title: "Donn\xE9es primaires uniquement",
        description: "Pas de moyennes industrielles. Chaque chiffre vient d'une source v\xE9rifiable : constructeurs, ADAC, Spritmonitor, autorit\xE9s fiscales nationales."
      },
      principle_2: {
        title: "M\xE9thodologie publique",
        description: "Tous nos calculs sont document\xE9s et reproductibles. Vous pouvez challenger nos hypoth\xE8ses et nos sources."
      },
      principle_3: {
        title: "Neutralit\xE9 commerciale",
        description: "Aucune publicit\xE9, aucun lien d'affiliation, aucun biais en faveur d'un constructeur ou d'un type de motorisation."
      }
    },
    sources: {
      section_title: "Sources de donn\xE9es",
      intro: "CarPIQ s'appuie sur des sources primaires europ\xE9ennes, v\xE9rifiables et r\xE9guli\xE8rement mises \xE0 jour.",
      price_label: "Prix d'achat",
      price_desc: "Constructeurs (catalogues officiels), DAT (Allemagne), L\u2019Argus (France)",
      consumption_label: "Consommation r\xE9elle",
      consumption_desc: "Spritmonitor.de (3M utilisateurs europ\xE9ens)",
      maintenance_label: "Co\xFBts d'entretien",
      maintenance_desc: "ADAC Cost Calculator (r\xE9f\xE9rence europ\xE9enne)",
      depreciation_label: "D\xE9pr\xE9ciation",
      depreciation_desc: "Donn\xE9es de revente certifi\xE9es par march\xE9 national",
      tax_label: "Fiscalit\xE9",
      tax_desc: "Autorit\xE9s fiscales nationales (7 pays)"
    },
    algorithms: {
      section_title: "Algorithmes TCO",
      intro: "Le Co\xFBt Total de Possession (TCO) int\xE8gre 6 composantes principales. Cliquez sur chacune pour comprendre notre m\xE9thodologie.",
      price_title: "Prix d'achat",
      price_body: "Prix catalogue constructeur officiel par pays et configuration. Mise \xE0 jour mensuelle. Inclus options de s\xE9rie, exclus options optionnelles.",
      depreciation_title: "D\xE9pr\xE9ciation",
      depreciation_body: "Mod\xE9lisation par courbe \xE0 5 paliers (1, 2, 5, 7, 10 ans) bas\xE9e sur les donn\xE9es de revente certifi\xE9es. Sp\xE9cifique \xE0 chaque mod\xE8le et chaque march\xE9 national.",
      fuel_title: "Carburant ou \xE9nergie",
      fuel_body: "Consommation Spritmonitor (r\xE9elle utilisateurs) plut\xF4t que WLTP (th\xE9orique). Prix \xE9nerg\xE9tiques moyens annuels par pays. Modulation selon profil de trajet.",
      maintenance_title: "Entretien et r\xE9parations",
      maintenance_body: "Co\xFBts ADAC par marque et cat\xE9gorie de v\xE9hicule. Modulation selon \xE2ge et kilom\xE9trage cumul\xE9.",
      insurance_title: "Assurance",
      insurance_body: "Estimation par cat\xE9gorie de risque, segment, et profil utilisateur. Sources : Allianz, AXA, donn\xE9es nationales.",
      tax_title: "Fiscalit\xE9",
      tax_body: "Calcul national pour chaque pays cible : malus, taxes annuelles, d\xE9ductibilit\xE9 professionnelle si applicable."
    },
    academic: {
      section_title: "Validation acad\xE9mique",
      paragraph_1: "Notre m\xE9thodologie est en cours de validation acad\xE9mique avec l\u2019IMD Lausanne dans le cadre d\u2019un partenariat de recherche financ\xE9 par Innosuisse.",
      paragraph_2: "Le white paper m\xE9thodologique sera publi\xE9 prochainement. Il d\xE9taille nos hypoth\xE8ses, sources, algorithmes et limitations.",
      cta_label: "T\xE9l\xE9charger le white paper",
      cta_unavailable: "Disponible prochainement"
    },
    cta_section: {
      see_sources: "Voir les sources d\xE9taill\xE9es",
      start_analysis: "Commencer une analyse"
    }
  },
  // ───────────────────────────────────────────────────────────────────────────
  // ABOUT
  // ───────────────────────────────────────────────────────────────────────────
  about: {
    hero: {
      title: "L\u2019\xE9quipe derri\xE8re CarPIQ",
      subtitle: "CarPIQ existe pour rendre les d\xE9cisions automobiles plus \xE9clair\xE9es, plus rationnelles, et plus align\xE9es avec les besoins r\xE9els des conducteurs europ\xE9ens."
    },
    mission: {
      section_title: "Notre mission",
      paragraph_1: "CarPIQ existe pour rendre les d\xE9cisions automobiles plus \xE9clair\xE9es, plus rationnelles, et plus align\xE9es avec les besoins r\xE9els des conducteurs europ\xE9ens.",
      paragraph_2: "Notre conviction : les comparateurs automobiles actuels servent les int\xE9r\xEAts commerciaux plut\xF4t que ceux des acheteurs. CarPIQ change cela."
    },
    founder: {
      section_title: "Le fondateur",
      name: "J\xE9r\xE9mie Blard",
      title: "Fondateur de CarPIQ",
      bio: "J\xE9r\xE9mie a 17 ans d'exp\xE9rience industrielle dans des fonctions techniques et strat\xE9giques. Dipl\xF4m\xE9 du IMD Lausanne (Strategy & Digital Acceleration, mention exceptionnelle, 2026) et certifi\xE9 PMP, il a lanc\xE9 CarPIQ en 2026 pour r\xE9pondre \xE0 une question qui le frustrait personnellement : comment vraiment choisir une voiture en Europe ?",
      commitment: "CarPIQ est un projet \xE0 temps plein dirig\xE9 personnellement par J\xE9r\xE9mie. Pas d'\xE9quipe marketing, pas d'investisseurs avec agenda commercial. Juste une obsession : la rigueur m\xE9thodologique au service de l'utilisateur.",
      photo_placeholder_alt: "Photo de profil (\xE0 venir)",
      linkedin_label: "Profil LinkedIn"
    },
    history: {
      section_title: "Notre histoire",
      milestone_2025: "Id\xE9e initiale, recherche m\xE9thodologique",
      milestone_2026_01: "Dipl\xF4me IMD CAS, d\xE9but du d\xE9veloppement",
      milestone_2026_06: "Lancement public CarPIQ",
      milestone_2026_09: "Partenariat acad\xE9mique IMD",
      milestone_2027: "Vision europ\xE9enne compl\xE8te"
    },
    values: {
      section_title: "Nos valeurs",
      independence_title: "Ind\xE9pendance",
      independence_desc: "Aucune publicit\xE9. Aucun partenariat commercial influen\xE7ant nos analyses.",
      transparency_title: "Transparence",
      transparency_desc: "M\xE9thodologie publique. Sources v\xE9rifiables. Limitations assum\xE9es.",
      rigor_title: "Rigueur",
      rigor_desc: "Validation acad\xE9mique. Mise \xE0 jour continue des donn\xE9es. It\xE9ration bas\xE9e sur les retours.",
      european_title: "Europ\xE9anit\xE9",
      european_desc: "7 pays analys\xE9s. Vision europ\xE9enne authentique, pas un produit fran\xE7ais traduit."
    },
    contact_cta: {
      section_title: "Contact et collaboration",
      intro: "Vous \xEAtes journaliste, chercheur, partenaire potentiel ?",
      press: "Contact presse",
      general: "Contact g\xE9n\xE9ral",
      partnerships: "Partenariats"
    }
  },
  // ───────────────────────────────────────────────────────────────────────────
  // CONTACT
  // ───────────────────────────────────────────────────────────────────────────
  contact: {
    hero: {
      title: "Contact",
      subtitle: "Une question, une suggestion, un sujet \xE0 explorer ? Nous lisons et r\xE9pondons \xE0 tous les messages."
    },
    topics: {
      section_title: "Comment pouvons-nous aider ?",
      support_title: "Support utilisateur",
      support_desc: "Une question sur une analyse ? Un bug rencontr\xE9 ?",
      press_title: "Presse et m\xE9dias",
      press_desc: "Interview, communiqu\xE9, donn\xE9es pour article",
      partnerships_title: "Partenariats",
      partnerships_desc: "Collaboration commerciale ou acad\xE9mique"
    },
    section_form: "Envoyez-nous un message",
    field_name: "Votre nom",
    placeholder_name: "Jean Dupont",
    field_email: "Votre email",
    field_topic: "Cat\xE9gorie",
    field_subject: "Sujet",
    placeholder_subject: "En quelques mots\u2026",
    field_message: "Votre message",
    placeholder_message: "D\xE9taillez votre demande (minimum 50 caract\xE8res)\u2026",
    help_message: "50 caract\xE8res minimum, 5000 maximum.",
    topic_support: "Support utilisateur",
    topic_press: "Presse et m\xE9dias",
    topic_partnerships: "Partenariats",
    error_name: "Veuillez saisir votre nom (2 caract\xE8res minimum).",
    error_email: "Veuillez saisir une adresse email valide.",
    error_subject: "Le sujet doit faire au moins 3 caract\xE8res.",
    error_message_short: "Votre message doit faire au moins 50 caract\xE8res.",
    error_send: "Une erreur est survenue lors de l'envoi. Merci de r\xE9essayer dans quelques instants.",
    error_network: "Erreur r\xE9seau. Merci de v\xE9rifier votre connexion.",
    error_title: "Envoi impossible",
    success_title: "Message envoy\xE9",
    success_message: "Merci de votre message. Nous vous r\xE9pondrons sous 48 heures ouvr\xE9es.",
    submit: "Envoyer le message",
    submit_loading: "Envoi en cours\u2026",
    gdpr_notice: "En envoyant ce formulaire, vous acceptez que CarPIQ traite vos donn\xE9es dans le seul but de vous r\xE9pondre. Aucun usage marketing, aucune revente.",
    coordinates: {
      section_title: "Coordonn\xE9es",
      email_general: "Email g\xE9n\xE9ral",
      email_press: "Presse",
      email_partnerships: "Partenariats",
      response_label: "D\xE9lai de r\xE9ponse",
      response_value: "Sous 48 heures ouvr\xE9es en moyenne",
      location_label: "Localisation",
      location_value: "Suisse (R\xE9gion l\xE9manique)"
    }
  },
  // ───────────────────────────────────────────────────────────────────────────
  // LEGAL
  // ───────────────────────────────────────────────────────────────────────────
  legal: {
    hero: {
      title: "Mentions l\xE9gales et confidentialit\xE9",
      subtitle: "Informations l\xE9gales, politique de confidentialit\xE9, conditions g\xE9n\xE9rales et gestion des cookies."
    },
    nav: {
      mentions: "Mentions l\xE9gales",
      privacy: "Confidentialit\xE9",
      cgu: "Conditions d'utilisation",
      cookies: "Cookies"
    },
    mentions: {
      section_title: "Mentions l\xE9gales",
      editor_title: "\xC9diteur du site",
      editor_body: "Le site CarPIQ est \xE9dit\xE9 par J\xE9r\xE9mie Blard, fondateur, situ\xE9 en Suisse (R\xE9gion l\xE9manique). Contact : contact@carpiq.eu.",
      hosting_title: "H\xE9bergement",
      hosting_body: "Le site est h\xE9berg\xE9 par Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA. Plus d'informations sur vercel.com.",
      ip_title: "Propri\xE9t\xE9 intellectuelle",
      ip_body: "L'ensemble du contenu du site (textes, m\xE9thodologie, illustrations, code source) est prot\xE9g\xE9 par le droit d'auteur. Toute reproduction sans autorisation est interdite."
    },
    privacy: {
      section_title: "Politique de confidentialit\xE9",
      intro: "CarPIQ respecte le R\xE8glement G\xE9n\xE9ral sur la Protection des Donn\xE9es (RGPD) et la loi suisse sur la protection des donn\xE9es. Nous collectons uniquement les donn\xE9es strictement n\xE9cessaires au fonctionnement du service.",
      data_collected_title: "Donn\xE9es collect\xE9es",
      data_collected_body: "Lorsque vous utilisez CarPIQ, nous collectons : (1) les r\xE9ponses que vous fournissez aux questionnaires (budget, kilom\xE9trage, etc.) \u2014 uniquement stock\xE9es dans votre navigateur, jamais sur nos serveurs sans votre consentement ; (2) votre adresse email si vous cr\xE9ez un compte ; (3) des statistiques anonymes de navigation (pages visit\xE9es, dur\xE9e).",
      no_sale_title: "Pas de vente de donn\xE9es",
      no_sale_body: "CarPIQ ne vend, ne loue, ni ne partage vos donn\xE9es personnelles \xE0 des tiers \xE0 des fins commerciales. Aucune publicit\xE9 cibl\xE9e. Aucun retargeting.",
      rights_title: "Vos droits",
      rights_body: "Conform\xE9ment au RGPD, vous disposez d'un droit d'acc\xE8s, de rectification, d'effacement, de limitation, de portabilit\xE9 et d'opposition concernant vos donn\xE9es personnelles. Pour exercer ces droits : contact@carpiq.eu.",
      retention_title: "Dur\xE9e de conservation",
      retention_body: "Les messages envoy\xE9s via le formulaire de contact sont conserv\xE9s au maximum 24 mois. Les comptes utilisateurs inactifs sont supprim\xE9s apr\xE8s 36 mois sans connexion."
    },
    cgu: {
      section_title: "Conditions g\xE9n\xE9rales d'utilisation",
      intro: "L'utilisation de CarPIQ est gratuite et soumise aux conditions ci-dessous. En acc\xE9dant au site, vous acceptez ces conditions.",
      service_title: "Nature du service",
      service_body: "CarPIQ fournit une estimation du co\xFBt total de possession (TCO) d'un v\xE9hicule \xE0 titre indicatif. Les r\xE9sultats sont bas\xE9s sur des sources publiques et des hypoth\xE8ses explicit\xE9es dans la m\xE9thodologie. Ils ne constituent pas un conseil financier ou d'achat personnalis\xE9.",
      liability_title: "Limitation de responsabilit\xE9",
      liability_body: "CarPIQ ne peut \xEAtre tenu responsable de d\xE9cisions d'achat prises sur la base des analyses fournies. Les prix, taxes et co\xFBts \xE9voluent : il appartient \xE0 l'utilisateur de v\xE9rifier les donn\xE9es aupr\xE8s des sources primaires avant tout engagement financier.",
      conduct_title: "Conduite acceptable",
      conduct_body: "L'acc\xE8s automatis\xE9 (scraping, bots) au site est interdit sans autorisation pr\xE9alable. Les tentatives de surcharge, d'intrusion ou de d\xE9tournement entra\xEEneront un blocage imm\xE9diat."
    },
    cookies: {
      section_title: "Politique cookies",
      intro: "CarPIQ utilise un nombre limit\xE9 de cookies pour assurer le fonctionnement du site et mesurer son usage de mani\xE8re anonyme.",
      essential_title: "Cookies essentiels",
      essential_body: "Ces cookies sont n\xE9cessaires au fonctionnement du site (pr\xE9f\xE9rence de langue, persistance de session). Ils ne peuvent pas \xEAtre d\xE9sactiv\xE9s.",
      analytics_title: "Cookies analytiques (optionnels)",
      analytics_body: "Avec votre consentement, nous utilisons Plausible Analytics et Mixpanel pour comprendre comment le site est utilis\xE9 (pages populaires, taux de compl\xE9tion). Ces outils n'utilisent pas d'identifiants personnels et ne suivent pas vos activit\xE9s sur d'autres sites.",
      optout_title: "Refus et retrait du consentement",
      optout_body: "Vous pouvez \xE0 tout moment refuser ou retirer votre consentement aux cookies analytiques via les param\xE8tres de votre navigateur ou en nous contactant : contact@carpiq.eu."
    },
    last_updated: "Derni\xE8re mise \xE0 jour : "
  },
  // ───────────────────────────────────────────────────────────────────────────
  // GLOSSARY (Livrable 5) — 15 termes automobile / TCO / Europe
  // ───────────────────────────────────────────────────────────────────────────
  glossary: {
    hero: {
      title: "Glossaire automobile",
      subtitle: "Les 15 termes essentiels pour comprendre le vrai co\xFBt d'une voiture en Europe."
    },
    nav_label: "Naviguer par lettre",
    entries: {
      tco: {
        title: "TCO \u2014 Co\xFBt Total de Possession",
        body: "Le TCO (Total Cost of Ownership) est la somme de toutes les d\xE9penses li\xE9es \xE0 la possession d'un v\xE9hicule sur sa dur\xE9e d'usage : prix d'achat, d\xE9pr\xE9ciation, carburant ou \xE9nergie, assurance, entretien et fiscalit\xE9. C'est l'indicateur central de CarPIQ, exprim\xE9 en euros par mois pour faciliter la comparaison entre mod\xE8les. Il r\xE9v\xE8le r\xE9guli\xE8rement que la voiture la moins ch\xE8re \xE0 l'achat n'est pas la moins ch\xE8re \xE0 l'usage."
      },
      depreciation: {
        title: "D\xE9pr\xE9ciation",
        body: "Perte de valeur d'un v\xE9hicule au fil du temps. Composante g\xE9n\xE9ralement majoritaire du TCO sur les premi\xE8res ann\xE9es : un v\xE9hicule neuf peut perdre 20-30 % de sa valeur d\xE8s la premi\xE8re ann\xE9e, puis se stabilise sur une courbe d\xE9croissante. La d\xE9pr\xE9ciation d\xE9pend du mod\xE8le, du march\xE9 national, du kilom\xE9trage et de l'\xE9tat. CarPIQ mod\xE9lise cette courbe par paliers \xE0 1, 2, 5, 7 et 10 ans \xE0 partir de donn\xE9es de revente certifi\xE9es."
      },
      wltp: {
        title: "WLTP",
        body: "Worldwide Harmonised Light Vehicles Test Procedure. Norme europ\xE9enne d'homologation pour mesurer la consommation et les \xE9missions de CO\u2082 des v\xE9hicules l\xE9gers, en vigueur depuis 2017. Plus repr\xE9sentative que l'ancienne norme NEDC, mais reste sous-estim\xE9e par rapport \xE0 la consommation r\xE9elle (en moyenne 15-25 % en dessous). CarPIQ utilise la consommation Spritmonitor (r\xE9elle utilisateurs) plut\xF4t que WLTP pour ses calculs."
      },
      spritmonitor: {
        title: "Spritmonitor",
        body: "Plateforme allemande o\xF9 plus de 3 millions d'automobilistes europ\xE9ens renseignent leurs consommations r\xE9elles. Source de r\xE9f\xE9rence pour CarPIQ : elle refl\xE8te l'usage r\xE9el sur le terrain, climat europ\xE9en inclus, contrairement \xE0 WLTP qui est mesur\xE9e en laboratoire. Spritmonitor permet de capter les \xE9carts entre constructeurs et entre motorisations dans les conditions r\xE9elles de conduite."
      },
      adac: {
        title: "ADAC",
        body: "Allgemeiner Deutscher Automobil-Club. Plus grand automobile-club d'Europe (21 millions de membres). Publie chaque ann\xE9e le ADAC Cost Calculator, r\xE9f\xE9rence europ\xE9enne pour les co\xFBts d'entretien par marque, mod\xE8le et cat\xE9gorie. CarPIQ utilise ces donn\xE9es pour estimer l'entretien et les r\xE9parations, en les modulant selon l'\xE2ge et le kilom\xE9trage cumul\xE9 du v\xE9hicule."
      },
      bev: {
        title: "BEV \u2014 V\xE9hicule 100 % \xE9lectrique",
        body: "Battery Electric Vehicle. V\xE9hicule propuls\xE9 uniquement par un moteur \xE9lectrique, aliment\xE9 par une batterie rechargeable sur secteur ou borne. Pas de moteur thermique, pas d'\xE9missions directes de CO\u2082. Co\xFBt d'usage g\xE9n\xE9ralement plus bas que thermique (carburant, entretien), mais prix d'achat plus \xE9lev\xE9 et d\xE9pr\xE9ciation parfois plus forte. Exemples : Renault 5 E-Tech, Tesla Model Y, Volkswagen ID.4."
      },
      phev: {
        title: "PHEV \u2014 V\xE9hicule hybride rechargeable",
        body: "Plug-in Hybrid Electric Vehicle. Combinaison d'un moteur thermique et d'un moteur \xE9lectrique avec batterie rechargeable sur secteur (autonomie \xE9lectrique typique : 40-80 km). Permet une utilisation 100 % \xE9lectrique pour les trajets courts et thermique pour les longs. Int\xE9r\xEAt fortement d\xE9pendant de l'usage r\xE9el : un PHEV jamais recharg\xE9 consomme plus qu'un thermique \xE9quivalent \xE0 cause du surpoids de la batterie."
      },
      hev: {
        title: "HEV \u2014 V\xE9hicule hybride (non rechargeable)",
        body: "Hybrid Electric Vehicle. Hybride classique : moteur thermique principal assist\xE9 par un moteur \xE9lectrique aliment\xE9 par une petite batterie recharg\xE9e par r\xE9cup\xE9ration d'\xE9nergie au freinage. Pas de prise de recharge. Consommation r\xE9duite (15-25 %) par rapport \xE0 un thermique \xE9quivalent, surtout en ville. Exemples : Toyota Yaris Hybrid, Honda Jazz e:HEV."
      },
      mhev: {
        title: "MHEV \u2014 Hybride l\xE9ger",
        body: "Mild Hybrid Electric Vehicle. Syst\xE8me 48V qui assiste un moteur thermique sans pouvoir rouler en \xE9lectrique pur. R\xE9duit l\xE9g\xE8rement la consommation (5-10 %) en ville et facilite le d\xE9marrage. Souvent pr\xE9sent en option d'entr\xE9e de gamme sur les v\xE9hicules thermiques modernes."
      },
      body_type: {
        title: "Carrosserie",
        body: "Type morphologique d'un v\xE9hicule, d\xE9terminant sa silhouette et son usage typique. Cat\xE9gories principales : citadine (compacte, urbain), berline (3 volumes, longues distances), break (espace de chargement), SUV (rehauss\xE9, polyvalent), monospace (int\xE9rieur modulable, familial), coup\xE9 (sportif 2 portes). La carrosserie influence directement le confort, la consommation et le prix."
      },
      segment: {
        title: "Segment",
        body: "Classification europ\xE9enne des v\xE9hicules par taille et positionnement, allant de A (mini-citadine, ex : Fiat 500) \xE0 F (grande routi\xE8re premium, ex : Mercedes Classe S), avec sous-segments J (SUV) et M (monospace). Permet une comparaison coh\xE9rente entre concurrents. CarPIQ utilise les segments pour proposer des alternatives pertinentes \xE0 un mod\xE8le donn\xE9."
      },
      malus: {
        title: "Malus \xE9cologique",
        body: "Taxe \xE0 l'achat ou \xE0 l'immatriculation appliqu\xE9e aux v\xE9hicules les plus \xE9metteurs de CO\u2082. Le bar\xE8me varie selon les pays : en France, le malus 2026 d\xE9marre \xE0 113 g CO\u2082/km et peut d\xE9passer 60 000 \u20AC pour les v\xE9hicules les plus polluants. En Suisse, il existe sous forme de taxe sur les v\xE9hicules \xE0 moteur cantonale. Cette taxe p\xE8se sur le TCO et favorise les motorisations sobres."
      },
      bonus: {
        title: "Bonus \xE9cologique",
        body: "Aide financi\xE8re \xE0 l'achat de v\xE9hicules \xE0 faibles \xE9missions, principalement BEV neufs et parfois PHEV ou occasions r\xE9centes. Montants et conditions variables selon les pays et ann\xE9es : en France, le bonus BEV 2026 peut atteindre 4 000 \u20AC. En Suisse, il n'existe pas au niveau f\xE9d\xE9ral mais certains cantons proposent des aides. \xC0 d\xE9duire du prix d'achat pour \xE9valuer le vrai co\xFBt d'un v\xE9hicule."
      },
      ice: {
        title: "ICE \u2014 Moteur thermique",
        body: "Internal Combustion Engine. D\xE9signe les motorisations \xE0 combustion interne classiques (essence, diesel). Repr\xE9sente encore la majorit\xE9 du parc europ\xE9en mais sa part de march\xE9 des ventes neuves diminue au profit des motorisations \xE9lectrifi\xE9es. Co\xFBt d'usage tr\xE8s d\xE9pendant du prix du carburant. CarPIQ traite l'essence et le diesel s\xE9par\xE9ment vu leurs \xE9carts de prix et de fiscalit\xE9."
      },
      monthly_cost: {
        title: "Co\xFBt de revient mensuel",
        body: "Indicateur synth\xE9tique exprim\xE9 en euros par mois, obtenu en divisant le TCO total pr\xE9vu sur une dur\xE9e de d\xE9tention donn\xE9e (typiquement 5 ans) par le nombre de mois. Permet une lecture imm\xE9diate du co\xFBt et une comparaison directe avec un cr\xE9dit ou une LLD. \xC0 ne pas confondre avec la mensualit\xE9 d'un cr\xE9dit, qui ne couvre que l'achat et pas les co\xFBts d'usage."
      }
    }
  },
  // ───────────────────────────────────────────────────────────────────────────
  // TOKENS / COMPONENTS
  // ───────────────────────────────────────────────────────────────────────────
  tokens: {
    title: "Design Tokens CarPIQ V2",
    intro: "R\xE9f\xE9rence visuelle des tokens d\xE9finis dans global.css",
    primary_colors: "Couleurs primaires",
    semantic_colors: "Couleurs s\xE9mantiques",
    typography: "Typographie",
    typography_display: "Display (Playfair Display)",
    typography_body: "Body (DM Sans)",
    typography_sample_brand: "CarPIQ",
    typography_sample_h1: "Comparateur",
    typography_sample_h2: "Comparateur automobile",
    typography_sample_h3: "Quelle voiture acheter ?",
    typography_sample_body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    buttons_prototype: "Boutons (prototypes \u2014 refonte Phase 2)",
    button_primary_teal: "Primaire teal",
    button_accent_amber: "Accent amber",
    button_secondary: "Secondaire",
    button_tertiary: "Lien tertiaire",
    teal_label: "Teal (primaire)",
    amber_label: "Amber (accent)",
    back_home: "Retour \xE0 l'accueil"
  },
  components: {
    title: "Composants atomiques",
    intro: "R\xE9f\xE9rence visuelle des 5 composants atomiques de la Phase 2 : Button, Input, Badge, Icon, Card.",
    variants: "Variantes",
    sizes: "Tailles",
    states: "\xC9tats",
    with_icons: "Avec ic\xF4nes",
    full_width: "Pleine largeur",
    paddings: "Paddings",
    catalog: "Catalogue",
    section_button: "Button",
    section_button_desc: "3 variantes \xD7 3 tailles + \xE9tats disabled / loading + ic\xF4nes.",
    section_input: "Input",
    section_input_desc: "Champ texte ou select avec label, help, error state.",
    section_badge: "Badge",
    section_badge_desc: "6 variantes s\xE9mantiques \xD7 2 tailles. Ic\xF4ne optionnelle.",
    section_icon: "Icon",
    section_icon_desc_pre: "Wrapper l\xE9ger autour de lucide-vue-next.",
    section_icon_desc_post: "ic\xF4nes mapp\xE9es.",
    section_card: "Card",
    section_card_desc: "3 variantes \xD7 4 paddings. Composant statique.",
    button_primary: "Primaire",
    button_secondary: "Secondaire",
    button_ghost: "Ghost",
    button_small: "Small",
    button_medium: "Medium (d\xE9faut)",
    button_large: "Large",
    button_normal: "Normal",
    button_disabled: "D\xE9sactiv\xE9",
    button_loading: "Chargement\u2026",
    button_next: "Suivant",
    button_prev: "Pr\xE9c\xE9dent",
    button_validate: "Valider",
    button_close: "Fermer",
    button_fullwidth: "Bouton pleine largeur",
    input_email_label: "Adresse email",
    input_email_help: "Nous ne partagerons jamais votre email.",
    input_budget_label: "Budget mensuel (\u20AC)",
    input_budget_help: "Mensualit\xE9 maximale acceptable.",
    input_country_label: "Pays",
    input_country_placeholder: "\u2014 S\xE9lectionnez \u2014",
    input_email_error: "Format d'email invalide.",
    input_disabled_label: "Champ d\xE9sactiv\xE9",
    input_disabled_value: "Valeur fig\xE9e",
    input_ref_label: "R\xE9f\xE9rence",
    input_ref_help: "Lecture seule.",
    badge_default: "Default",
    badge_recommended: "Recommand\xE9",
    badge_new: "Nouveau",
    badge_validated: "Valid\xE9",
    badge_warning: "Attention",
    badge_error: "Erreur",
    badge_small: "Small",
    badge_medium: "Medium",
    badge_electric: "\xC9lectrique",
    badge_petrol: "Essence",
    badge_verified: "V\xE9rifi\xE9",
    badge_info: "Info",
    card_default_title: "Default",
    card_default_desc: "Bordure l\xE9g\xE8re + ombre subtile. Usage courant.",
    card_elevated_title: "Elevated",
    card_elevated_desc: "Ombre plus marqu\xE9e. Cards prominentes (hero, r\xE9sultat).",
    card_outlined_title: "Outlined",
    card_outlined_desc: "Bordure seule, pas d'ombre. Plus discret.",
    card_padding_none: 'padding="none"',
    card_padding_sm: 'padding="sm" (16px)',
    card_padding_md: 'padding="md" (24px, d\xE9faut)',
    card_padding_lg: 'padding="lg" (32px)',
    footer_label: "CarPIQ V2 \u2014 Composants atomiques"
  },
  countries: {
    fr: "France",
    be: "Belgique",
    ch: "Suisse",
    de: "Allemagne",
    nl: "Pays-Bas",
    it: "Italie",
    es: "Espagne"
  },
  footer: {
    methodology: "M\xE9thodologie",
    about: "\xC0 propos",
    contact: "Contact",
    legal: "Mentions l\xE9gales",
    privacy: "Confidentialit\xE9",
    glossary: "Glossaire",
    copyright: "CarPIQ \u2014 Comparateur automobile europ\xE9en ind\xE9pendant",
    no_ads: "Aucune publicit\xE9, aucun partenariat commercial, aucune commission."
  }
};
var fr_default = fr;
export {
  fr_default as default
};
