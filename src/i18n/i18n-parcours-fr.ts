// ─────────────────────────────────────────────────────────────────────────────
// Bloc à insérer dans src/i18n/fr.ts, comme nouveau scope `parcours` au même
// niveau que `common`, `meta`, `nav`, etc. (objet imbriqué).
//
//   const fr = {
//     common: { ... },
//     meta: { ... },
//     parcours: { ...COLLER CE BLOC... },
//     ...
//   }
//
// Les meta du parcours vont dans le scope `meta` existant (voir tout en bas).
// ─────────────────────────────────────────────────────────────────────────────

  parcours: {
    // Libellés des 4 classes (barre de progression)
    class: {
      budget: 'Budget',
      usage: 'Usage',
      vehicle: 'Véhicule',
      context: 'Contexte',
    },

    // ── Classe 1 — Budget & priorité ──────────────────────────────────────────
    budget: {
      heading: 'Quel budget d\u2019achat envisagez-vous ?',
      hint: 'Le prix d\u2019achat du véhicule, neuf ou récent. Nous calculons ensuite le coût réel sur 5 ans.',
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
      modifiers: 'Options',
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
      invalid: 'Code département non reconnu — le calcul utilisera une moyenne nationale.',
    },

    // ── Navigation ────────────────────────────────────────────────────────────
    nav: {
      prev: 'Précédent',
      next: 'Continuer',
      submit: 'Voir ma recommandation',
      submitting: 'Calcul en cours\u2026',
    },

    // ── Résultats ─────────────────────────────────────────────────────────────
    result: {
      recommended: 'Notre recommandation',
      per_month: '/mois',
      saves_vs_ice: 'd\u2019économie par mois vs essence',
      costs_more_vs_ice: 'de plus par mois vs essence',
      ref_car: 'Véhicule de référence',
      comparison_title: 'Comparaison par motorisation',
      breakdown_title: 'Détail du coût mensuel',
      col_pt: 'Motorisation',
      col_entry: 'Prix d\u2019entrée',
      col_monthly: 'Coût mensuel',
      tag: 'Recommandé',
      depr5: 'Dépréciation sur 5 ans',
      energy: 'Énergie / an',
      maint: 'Entretien / an',
      rep: 'Réparations / an',
      monthly_total: 'Coût mensuel total',
    },

    // ── Motorisations ─────────────────────────────────────────────────────────
    pt: {
      ice: 'Essence',
      hev: 'Hybride',
      phev: 'Hybride rechargeable',
      bev: 'Électrique',
      die: 'Diesel',
    },

    error: 'Le calcul a échoué. Veuillez réessayer dans un instant.',
  },

// ─────────────────────────────────────────────────────────────────────────────
// À AJOUTER dans le scope `meta` existant (pour le <title> et la description) :
//
//   meta: {
//     ...existant...
//     parcours_title: 'Trouvez votre voiture idéale | CarPIQ',
//     parcours_description:
//       'Répondez à quelques questions et découvrez la motorisation et le véhicule au meilleur coût réel pour votre usage. Sans publicité, sans biais.',
//   }
// ─────────────────────────────────────────────────────────────────────────────
