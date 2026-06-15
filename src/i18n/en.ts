/**
 * Dictionnaire anglais — doit matcher fr.ts structurellement (typage strict).
 */

import type { Dictionary } from './index';

const en: Dictionary = {
  common: {
    site_name: 'CarPIQ',
    tagline: 'Independent European car comparison platform',
    tagline_short: 'European car comparison',
    skip_to_content: 'Skip to main content',
  },
  consent: {
    message: 'CarPIQ uses cookies and collects data to improve your experience.',
    essential: 'Essential cookies (always on)',
    analytics: 'Product analytics & improvement',
    b2b: 'Aggregated data for B2B partners',
    reject: 'Reject all',
    customize: 'Save my choices',
    accept: 'Accept all',
    privacy_link: 'Privacy policy',
  },
  parcours: {
    // 4 class labels (progress bar)
    class: {
      budget: 'Priority',
      usage: 'Usage',
      vehicle: 'Vehicle',
      context: 'Context',
    },

    // Banner title per class (spec annexe A: H1 per class)
    banner: {
      budget: 'Your priority',
      usage: 'Your usage',
      vehicle: 'Your vehicle',
      context: 'Your context',
    },

    progress: {
      step: 'Step',
    },

    // ── Class 1 — Budget & priority ───────────────────────────────────────────
    budget: {
      heading: 'Your budget',
      hint: 'The vehicle\u2019s purchase price, new or recent. We then compute the real 5-year monthly budget.',
    },
    pref: {
      heading: 'What matters most to you?',
      cost: { title: 'Lowest cost', hint: 'The most economical over time, all expenses included.' },
      ratio: { title: 'Value for money', hint: 'The best balance of price, reliability and features.' },
      premium: { title: 'Premium feel', hint: 'High-end finish, brand and comfort.' },
      sport: { title: 'Driving pleasure', hint: 'Character, agility and sensations.' },
      eco: { title: 'Low impact', hint: 'Low emissions and energy efficiency.' },
      family: { title: 'Family practicality', hint: 'Space, versatility and everyday safety.' },
      idk: { title: 'I don\u2019t know', hint: 'Let a few simple questions guide you.' },
    },
    nv: {
      usage: {
        heading: 'How often do you drive?',
        occasional: { title: 'Occasionally', hint: 'Weekends, errands' },
        regular: { title: 'Regularly', hint: 'Commute, school runs' },
        intensive: { title: 'Intensively', hint: 'High mileage, long trips' },
      },
      archetype: {
        heading: 'Which car style speaks to you?',
        hint: 'Pick 1 or 2 styles that suit you.',
        limit: 'You have reached the limit of 2 styles.',
        sportif: { title: 'Sporty', hint: 'Bold lines, driving pleasure' },
        elegant: { title: 'Elegant', hint: 'Refined saloon, sophistication' },
        moderne: { title: 'Modern', hint: 'Futuristic, electric, high-tech' },
        robuste: { title: 'Rugged', hint: 'Imposing SUV, adventure spirit' },
        epure: { title: 'Minimalist', hint: 'Clean, functional design' },
        pratique: { title: 'Practical', hint: 'Space, modularity, safety' },
      },
      family: {
        heading: 'How many people usually travel with you?',
        solo: { title: 'Solo or couple', hint: '2 people on average' },
        family: { title: 'With my family', hint: 'Children to carry (2-4 people)' },
        large: { title: 'Large family', hint: '5 people or more' },
      },
      constraint: {
        heading: 'Any particular constraints?',
        hint: 'Optional \u2014 tick what applies.',
        charging_socket: 'Garage with a power socket',
        bulky_cargo: 'Large family 4+',
        ecology: 'Ecology matters to me',
        long_autonomy: 'Range for long trips',
      },
      axis: {
        statut: { prestige: 'Most prestigious', balanced: 'Balanced status', accessible: 'Most accessible' },
        innovation: { hightech: 'Most high-tech', balanced: 'Balanced tech', conventional: 'More conventional' },
        robustesse: { rugged: 'Most rugged', balanced: 'Balanced all-rounder', urban: 'More urban' },
        sobriete: { purest: 'Purest design', balanced: 'Well balanced', expressive: 'More expressive' },
        praticite: { versatile: 'Most versatile', balanced: 'Well balanced', minimal: 'More minimal' },
        eco: { min: 'Minimal footprint', balanced: 'Good eco balance', accessible: 'Most affordable' },
        family: { roomiest: 'Roomiest', balanced: 'Family balanced', compact: 'Functional compact' },
        sport: { sportiest: 'Sportiest', balanced: 'Dynamic balance', comfort: 'Comfort first' },
        mileage: { cheapest: 'Lowest cost per km', balanced: 'Range/cost balance', comfort: 'Long-trip comfort' },
        pt: {
          electric: 'Fully electric', hybrid: 'Flexible hybrid', thermal: 'Proven combustion',
          hybrid_eco: 'Economical hybrid', thermal_recent: 'Recent combustion', thermal_proven: 'Proven combustion',
        },
        budget: {
          small: 'Economical', mid: 'Balanced', large: 'Comfortable',
          eco_small: 'Small eco budget', eco_mid: 'Mid eco budget', eco_large: 'Large eco budget',
          family_small: 'Small family budget', family_mid: 'Mid family', family_large: 'Large family',
          sport_small: 'Small sporty budget', sport_mid: 'Mid sporty', sport_large: 'Large sporty',
          mileage_small: 'Small value budget', mileage_mid: 'Mid cost/comfort', mileage_large: 'Large all-comfort',
        },
      },
      results: {
        heading: 'Here are 3 options that match your profile',
        subtitle_tpl: 'Based on your answers, here are 3 equal-level options.',
        recommended: 'Our recommendation',
        per_month: '/month',
        all_inclusive: 'all-inclusive',
        choose: 'Add to garage',
        empty: 'No option at this budget.',
        at_purchase: 'purchase price',
        cost_title: 'Understand your cost',
        view_listings: 'View listings',
        view_detailed_label: 'See the detailed analysis',
        view_detailed_sub: 'Explore the full spectrum \u2014 every age and powertrain.',
        modify: 'Edit my criteria',
      },
      cost: {
        perte_valeur: 'Depreciation',
        energie: 'Energy',
        entretien_rep: 'Maintenance & repairs',
        assurance_taxes: 'Insurance & taxes',
      },
      reasoning: {
        answers_title: 'Your answers',
        rationale_title: 'Our reasoning',
        rationale: 'We combined your usage, profile and budget to suggest three balanced options.',
        cat_usage: 'Usage',
        cat_family: 'Family',
        cat_constraint: 'Constraint',
      },
    },

    // ── Class 2 — Daily usage ─────────────────────────────────────────────────
    km: {
      heading: 'How many kilometres per year?',
      u10: { title: 'Under 10,000 km', hint: 'Occasional use or short trips.' },
      m20: { title: '10,000 to 20,000 km', hint: 'Regular use, commuting.' },
      m35: { title: '20,000 to 35,000 km', hint: 'High mileage, frequent long trips.' },
      o35: { title: 'Over 35,000 km', hint: 'Very intensive use.' },
    },
    trips: {
      heading: 'What kind of trips, most often?',
      short: { title: 'Short', hint: 'City and surroundings, under 30 km.' },
      mixed: { title: 'Mixed', hint: 'A blend of city and road.' },
      long: { title: 'Long', hint: 'Often motorway, over 80 km.' },
      vlong: { title: 'Very long', hint: 'Regular long-distance journeys.' },
    },
    charging: {
      heading: 'Could you charge at home?',
      no: { title: 'No', hint: 'No accessible charging point.' },
      maybe: { title: 'Maybe', hint: 'Possible but not set up yet.' },
      socket: { title: 'Yes', hint: 'Socket or charger available at home.' },
    },

    // ── Class 3 — Vehicle type ────────────────────────────────────────────────
    vehicle: {
      heading: 'What type of vehicle are you looking for?',
      subtitle: 'Pick up to 2 body types.',
      modifiers: 'Options',
      modifiers_hint: 'Optional \u2014 refines the search.',
      limit: 'You have reached the limit of 2 body types.',
      relationship: {
        heading: 'For you, a car is mainly\u2026',
        transport: 'Transport',
        plaisir: 'Pleasure',
      },
    },
    body: {
      mini: 'City car (mini)',
      mini_hint: 'Very compact, ideal in town.',
      small: 'Supermini',
      small_hint: 'Versatile and easy to handle.',
      compact: 'Compact',
      compact_hint: 'Everyday hatchback, good all-rounder.',
      saloon: 'Saloon',
      saloon_hint: 'Roomy, comfortable on the road.',
      executive: 'Executive',
      executive_hint: 'High-end, long distances.',
      coupe: 'Coupé / sports',
      coupe_hint: 'Low profile, dynamic intent.',
    },
    bodytype: {
      citadine:     { title: 'City car',          hint: 'Compact, nimble, ideal in town.' },
      compact:      { title: 'Compact',           hint: 'Versatile, balances city and road use.' },
      berline:      { title: 'Saloon',            hint: 'Closed boot, comfort on the road.' },
      break:        { title: 'Estate',            hint: 'Long boot, maximum loading volume.' },
      suv_urbain:   { title: 'Urban SUV',         hint: 'Raised seating, compact size.' },
      suv_familial: { title: 'Family SUV',        hint: 'Raised seating, family-friendly space.' },
      coupe:        { title: 'Coupé / sports',    hint: 'Low profile, dynamic intent.' },
      monospace:    { title: 'MPV',               hint: 'Maximum modularity, 5-7 seats.' },
    },
    mod: {
      suv: 'SUV version',
      suv_hint: 'Raised driving position.',
      break: 'Estate version',
      break_hint: 'Extended boot, more loading space.',
      awd: 'All-wheel drive',
      awd_hint: 'Four driven wheels, useful in tough conditions.',
    },

    // ── Class 4 — Personal context ────────────────────────────────────────────
    urban: {
      heading: 'Where do you mainly drive?',
      city: { title: 'In the city', hint: 'Urban area, short frequent trips.' },
      rural: { title: 'In the countryside', hint: 'Rural area, more road driving.' },
    },
    age: {
      heading: 'Your age range',
      u22: { title: '18-21' },
      u26: { title: '22-25' },
      u30: { title: '26-29' },
      '30': { title: '30-39' },
      '40': { title: '40-44' },
      '45': { title: '45-59' },
      '60': { title: '60-69' },
      '70': { title: '70 and over' },
    },
    dept: {
      heading: 'Your department (optional)',
      hint: 'Refines the calculation (insurance, winter conditions for electric).',
      invalid: 'Department code not recognised \u2014 a national average will be used.',
    },
    // Manufacturer country preference (Class 4 context, optional)
    origin: {
      heading: 'Your preferred brand origin',
      hint: 'Optional',
      fr: 'France',
      de: 'Germany',
      it: 'Italy',
      se: 'Sweden',
      es: 'Spain',
      gb: 'United Kingdom',
      jp: 'Japan',
      kr: 'South Korea',
      us: 'United States',
      cn: 'China',
      relaxed_note: 'No vehicle from your chosen country matches your other criteria — here are the closest options.',
    },
    bev: {
      range_note: 'For long-distance use, low-range electric vehicles have been set aside.',
    },
    country: {
      heading: 'Your country',
      hint: 'Determines taxation, incentives and reference market.',
      ch: 'Switzerland',
      fr: 'France',
      de: 'Germany',
      be: 'Belgium',
      nl: 'Netherlands',
      it: 'Italy',
      es: 'Spain',
    },
    region: {
      heading: 'Your region',
      hint: 'Refines insurance and local conditions.',
      placeholder: 'Select\u2026',
      fr_invalid: 'Department code not recognised.',
    },
    geo: {
      label: 'Detect my country automatically',
      detecting: 'Detecting\u2026',
      detected: 'You are in: {country}',
      confirm: 'Are you in {country}?',
      yes: 'Yes',
      no: 'No',
      unavailable: 'Detection unavailable \u2014 please pick your country manually.',
    },

    // ── « Why these questions? » (mini accordions under each class) ───────────
    why: {
      label: 'Why these questions?',
      budget: 'Your budget shapes the vehicle selection. The priority (cost, fun, family\u2026) breaks ties between equivalent models and changes which brand is picked.',
      usage: 'Mileage, trip patterns and home charging determine the most economical powertrain. An EV without a home plug can cost more than petrol if you drive a lot.',
      vehicle: 'Body type filters models compatible with your use. The modifiers (SUV, estate, AWD) further refine the search.',
      context: 'Country and region drive taxation, energy prices and insurance cost. Driver age strongly affects the insurance premium.',
    },

    // ── Navigation ────────────────────────────────────────────────────────────
    nav: {
      prev: 'Back',
      next: 'Continue',
      submit: 'See my recommendation',
      submitting: 'Calculating\u2026',
    },

    // ── Vehicle segments (Hero subtitle + D-65 no_match action card) ──────────
    segment: {
      mini: 'City car',
      small: 'Subcompact',
      compact: 'Compact',
      saloon: 'Saloon',
      executive: 'Executive saloon',
      coupe_sport: 'Sport coupé',
      mono: 'MPV',
      compact_break: 'Compact estate',
      saloon_break: 'Estate',
      suv_urban: 'Urban SUV',
      suv_compact: 'Compact SUV',
      suv_family: 'Family SUV',
      suv_large: 'Large SUV',
    },

    // ── Results (spec §11 rewritten + D-65 strict matching + v62.5 terminology) ──
    // V1 consistency: "monthly budget" not "TCO" in user-facing text.
    result: {
      // Hero (spec §11.7)
      best_option: 'YOUR BEST OPTION',
      per_month: '/ month',
      all_inclusive: 'all-in',
      see_details: 'See details \u2192',
      modify_criteria: 'Modify my criteria',
      add_to_garage: 'Add to garage',
      see_alternatives_tpl: 'See {n} alternatives',
      hide_alternatives: 'Hide',
      compare_with: 'Compare with another',
      purchase_price: 'Purchase price',
      age_new: 'New',
      age_2: '2 yrs',
      age_5: '5 yrs',
      age_7: '7 yrs',
      age_10: '10 yrs',

      // Strict segment matching (D-65, V1 v62.13)
      strict_badge: 'Matches all your criteria',
      no_match_title_tpl: 'No {requestedSeg} matches your criteria at {budget}',
      no_match_alternative_tpl: 'It\u2019s a {actualSeg}, not a {requestedSeg}',
      no_match_advice: 'Increase your budget, explore a different age, or broaden your criteria.',

      // Age comparator (spec §11.6)
      age_comparator_title: 'Same budget, different ages',
      age_comparator_subtitle: 'See what your budget gets you depending on vehicle age',
      age_col_new: 'NEW',
      age_col_2: '2-YEAR-OLD',
      age_col_5: '5-YEAR-OLD',
      age_col_7: '7-YEAR-OLD',
      age_col_10: '10-YEAR-OLD',
      recommended_badge: 'RECOMMENDED',
      no_match: 'No vehicle available at this age within your budget',
      scroll_hint: '\u2192 swipe to see all ages',

      // « Why this recommendation » (visible by default, spec §11.7)
      why_title: 'Why this recommendation',
      why_synthesis: 'The optimal choice for your budget and profile.',
      why_savings:
        'For your profile ({pref}), {pt} offers the best total budget ratio. ' +
        'You save {savings}/month compared to an equivalent petrol model. ' +
        'This recommendation factors in your mileage, trip patterns and ' +
        'applicable tax incentives.',
      why_overpay:
        'For your profile ({pref}), {pt} remains relevant despite ' +
        'a roughly {savings}/month premium vs petrol. ' +
        'This premium is offset by gains in range, driving experience or ' +
        'environmental impact depending on your stated priorities.',
      why_closing:
        'Explore the ages above to see the impact on the recommended vehicle, ' +
        'or check the cost breakdown below.',

      // Alternatives (spec §11.7)
      alternatives_title: 'Other relevant options',
      alternatives_subtitle: 'Based on your criteria, these vehicles are also worth considering',
      delta_more: '+ {amount}/month',
      delta_less: '\u2212 {amount}/month',
      reason_more: 'Switch to {pt} for an extra {amount}/month',
      reason_less: 'Save {amount}/month with {pt}',
      reason_equal: 'Equivalent cost with {pt}',

      // Collapsible sections (spec §11.7) — "budget" terminology, not "TCO"
      details_monthly: 'Monthly budget breakdown',
      details_pt_compare: 'Powertrain comparison',
      details_methodology: 'Methodology',
      details_sources: 'Data sources',
      details_methodology_soon:
        'A detailed description of the CarPIQ methodology ' +
        '(calculations, assumptions, cost scope) will be published shortly.',
      details_sources_soon:
        'Data sources (catalog prices, depreciation curves, insurance grids, ' +
        'maintenance statistics) will be detailed shortly.',

      // Baseline keys kept (used by ResultCard)
      comparison_title: 'Comparison by powertrain',
      breakdown_title: 'Monthly budget breakdown',
      col_pt: 'Powertrain',
      col_entry: 'Entry price',
      col_monthly: 'Monthly budget',
      tag: 'Recommended',
      depr5: 'Depreciation over 5 years',
      energy: 'Energy / year',
      maint: 'Maintenance / year',
      rep: 'Repairs / year',
      monthly_total: 'Total monthly budget',

      // ── Trichotomy (spec §11.6 rewritten 2026-05-29 — V1 align) ─────────
      // Central question + subtitle
      question_tpl: 'With {budget}, what can you afford?',
      question_subtitle:
        'New, 2, 5, 7 or 10 years old: different cars for the same budget.',

      // Window controls
      reset_view: 'Back to best budget',
      shift_prev: 'Previous age',
      shift_next: 'Next age',

      // Long age labels (Hero subtitle)
      age_new_long: 'new',
      age_2_long: '2-year-old',
      age_5_long: '5-year-old',
      age_7_long: '7-year-old',
      age_10_long: '10-year-old',

      // Tag for highlighted column (topColumn)
      best_budget_tag: 'BEST MONTHLY BUDGET',
      best_budget_badge: 'Matches all your criteria',

      // Positional tags per column (V1 line 26207)
      tag_best_budget: 'BEST BUDGET',
      tag_same_category: 'Same category',
      tag_same_model_lower_price: 'Same model — lower price',
      tag_segment_upgrade: '✓ More car — upgraded segment',
      tag_more_car: '✓ More car for your budget',

      // Vehicle card
      investment_label: 'investment',
      // V1 align v64.0.4 (lines 26258, 26295) — labels shown when all vehicles
      // in the column are above the user's strict budget.
      out_of_strict_budget_label: 'over strict budget',
      out_of_strict_budget_intro: 'Over strict budget — closest available:',
      save_per_month_vs_new: '{amount}/month vs new',
      save_total_vs_new: '−{amount} saved vs new',
      also_top_in_tpl: 'Also top in: {ages}',
      new_ref_tpl: '(new {price})',
      column_empty: 'No vehicle available at this budget for this age.',

      // Powertrain groups (V2 UX filters)
      pt_group: {
        electric: 'Electric',
        hybrid: 'Hybrid',
        thermal: 'Petrol/Diesel',
      },

      // Generic arguments per powertrain group (Phase 3 — to be enriched per
      // vehicle in Phase 4 from the catalog)
      arg: {
        electric_1: 'Zero tailpipe emissions',
        electric_2: 'Home charging available',
        hybrid_1: 'No need to plug in',
        hybrid_2: 'Lower city consumption',
        thermal_1: 'Dense fuel station network',
        thermal_2: 'No charging constraint',
      },
    },

    // ── Powertrains (v62.5: user-friendly labels) ─────────────────────────────
    pt: {
      ice: 'Petrol',
      hev: 'Hybrid',
      phev: 'Plug-in hybrid',
      bev: 'Electric',
      die: 'Diesel',
    },

    error: 'The calculation failed. Please try again in a moment.',
  },
  meta: {
    home_title: 'CarPIQ: independent European car comparison platform',
    home_description:
      'Calculate the real monthly cost of a car in 3 minutes. Transparent methodology, no advertising, no commercial bias. 7 European countries.',
    methodology_title: 'CarPIQ methodology: how we calculate car TCO',
    methodology_description:
      'Discover our transparent methodology: data sources, TCO algorithms, IMD academic validation. Rigorous approach for informed decisions.',
    about_title: 'About CarPIQ: who we are',
    about_description:
      'Discover the story and team behind CarPIQ, the independent European car comparison platform. Vision, values, founder.',
    contact_title: 'Contact CarPIQ',
    contact_description:
      'Contact the CarPIQ team: user support, press, partnerships. Response within 48 working hours.',
    legal_title: 'Legal notice and privacy | CarPIQ',
    legal_description:
      'Legal notice, privacy policy, terms of service and cookie management for CarPIQ.',
    glossary_title: 'CarPIQ automotive glossary: TCO, depreciation, WLTP…',
    glossary_description:
      'All the key terms to understand the true cost of a car in Europe: TCO, depreciation, WLTP, eco bonus/penalty, BEV, PHEV, segments and body types.',
    parcours_title: 'Find your ideal car | CarPIQ',
    parcours_description:
      'Answer a few questions and discover the powertrain and vehicle with the best monthly budget for your usage. No ads, no bias.',
  },

  nav: {
    home: 'Home',
    methodology: 'Methodology',
    about: 'About',
    glossary: 'Glossary',
    contact: 'Contact',
    tokens: 'Design tokens',
    components: 'Components',
    open_menu: 'Open menu',
    close_menu: 'Close menu',
  },

  language: {
    label: 'Language',
    current: 'English',
    switch_to: 'Switch language',
    fr: 'French',
    en: 'English',
  },

  home: {
    hero: {
      title: 'Find your car.',
      subtitle: 'Your real, personalised cost.',
      image_alt:
        'Panoramic view of a European road with cars, illustrating the choice of a car',
    },
    intro: {
      heading: 'Choosing a car has become a headache.',
      questions: 'Electric or hybrid? New or used?',
      promise: 'CarPIQ gives you THE answer:',
      point_1:
        'Models that truly match your needs, with the lowest total cost for your usage.',
      point_2:
        'Compare the real cost of your current car with that of your next one.',
      point_3:
        'A unique database offering the most accurate total cost estimate on the European market.',
    },
    ctas: {
      question: 'What would you like to do?',
      find: {
        title: 'Find my next car',
        description:
          'Personalised analysis based on your budget and your needs',
        duration: '~3 minutes',
        button: 'Start',
        image_alt:
          'Illustration of a car showroom with several models to compare',
      },
      analyze: {
        title: 'Analyse my current car',
        description: 'Understand the real cost of your current car today',
        duration: '~2 minutes',
        button: 'Start',
        image_alt:
          'Illustration of a car being analysed with financial data displayed',
      },
      hesitating: "I don't know where to start → Guide me",
    },
    process: {
      section_title: 'How it works',
      step_1: {
        title: 'Your criteria',
        description:
          'A few questions about your budget, your trips, your preferences',
      },
      step_2: {
        title: 'Our analysis',
        description:
          'Rigorous methodology applied to 500+ European models',
      },
      step_3: {
        title: 'Your recommendation',
        description: 'The car that fits you, with its real monthly cost',
      },
    },
    values: {
      section_title: 'Why CarPIQ',
      independent: {
        title: 'Independent and neutral',
        description:
          'No advertising, no commercial ties with manufacturers',
      },
      transparent: {
        title: 'Transparent methodology',
        description:
          'Open data sources, verifiable calculations, explicit assumptions',
      },
      european: {
        title: 'European vision',
        description: '7 countries analysed, tax included, real market prices',
      },
    },
    methodology_preview: {
      section_title: 'Our methodology',
      preview:
        'The monthly cost of a car includes depreciation, fuel, insurance, tax and maintenance. CarPIQ calculates each of these items based on your profile and compares 500+ European models across 7 countries.',
      link: 'Discover the full methodology',
    },
  },

  methodology: {
    hero: {
      title: 'Our methodology: rigour at the service of your decision',
      subtitle:
        'Understand how CarPIQ calculates the true cost of a car. Sources, algorithms and transparent validations.',
    },
    approach: {
      section_title: 'Our approach',
      principle_1: {
        title: 'Primary data only',
        description:
          'No industry averages. Each number comes from a verifiable source: manufacturers, ADAC, Spritmonitor, national tax authorities.',
      },
      principle_2: {
        title: 'Public methodology',
        description:
          'All our calculations are documented and reproducible. You can challenge our assumptions and our sources.',
      },
      principle_3: {
        title: 'Commercial neutrality',
        description:
          'No advertising, no affiliate links, no bias towards any manufacturer or powertrain type.',
      },
    },
    sources: {
      section_title: 'Data sources',
      intro:
        'CarPIQ relies on primary European sources, verifiable and regularly updated.',
      price_label: 'Purchase price',
      price_desc:
        'Manufacturers (official catalogues), DAT (Germany), L’Argus (France)',
      consumption_label: 'Real-world consumption',
      consumption_desc: 'Spritmonitor.de (3M European users)',
      maintenance_label: 'Maintenance costs',
      maintenance_desc: 'ADAC Cost Calculator (European reference)',
      depreciation_label: 'Depreciation',
      depreciation_desc: 'Certified resale data by national market',
      tax_label: 'Taxation',
      tax_desc: 'National tax authorities (7 countries)',
    },
    algorithms: {
      section_title: 'TCO algorithms',
      intro:
        'Total Cost of Ownership (TCO) includes 6 main components. Click on each to understand our methodology.',
      price_title: 'Purchase price',
      price_body:
        'Official manufacturer catalogue price by country and configuration. Monthly update. Includes standard options, excludes optional equipment.',
      depreciation_title: 'Depreciation',
      depreciation_body:
        '5-step curve modelling (1, 2, 5, 7, 10 years) based on certified resale data. Specific to each model and each national market.',
      fuel_title: 'Fuel or energy',
      fuel_body:
        'Spritmonitor consumption (real user data) rather than WLTP (theoretical). Average annual energy prices by country. Modulation based on trip profile.',
      maintenance_title: 'Maintenance and repairs',
      maintenance_body:
        'ADAC costs by brand and vehicle category. Modulation based on age and cumulative mileage.',
      insurance_title: 'Insurance',
      insurance_body:
        'Estimate by risk category, segment and user profile. Sources: Allianz, AXA, national data.',
      tax_title: 'Taxation',
      tax_body:
        'National calculation for each target country: penalty taxes, annual taxes, business deductibility if applicable.',
    },
    academic: {
      section_title: 'Academic validation',
      paragraph_1:
        'Our methodology is undergoing academic validation with IMD Lausanne as part of a research partnership funded by Innosuisse.',
      paragraph_2:
        'The methodological white paper will be published soon. It details our assumptions, sources, algorithms and limitations.',
      cta_label: 'Download the white paper',
      cta_unavailable: 'Coming soon',
    },
    cta_section: {
      see_sources: 'See detailed sources',
      start_analysis: 'Start an analysis',
    },
  },

  about: {
    hero: {
      title: 'The team behind CarPIQ',
      subtitle:
        'CarPIQ exists to make automotive decisions more informed, more rational, and better aligned with the real needs of European drivers.',
    },
    mission: {
      section_title: 'Our mission',
      paragraph_1:
        'CarPIQ exists to make automotive decisions more informed, more rational, and better aligned with the real needs of European drivers.',
      paragraph_2:
        'Our conviction: current car comparison platforms serve commercial interests rather than buyers. CarPIQ changes that.',
    },
    founder: {
      section_title: 'The founder',
      name: 'Jérémie Blard',
      title: 'Founder of CarPIQ',
      bio: 'Jérémie has 17 years of industrial experience in technical and strategic roles. A graduate of IMD Lausanne (Strategy & Digital Acceleration, with distinction, 2026) and PMP certified, he launched CarPIQ in 2026 to answer a question that frustrated him personally: how do you really choose a car in Europe?',
      commitment:
        'CarPIQ is a full-time project run personally by Jérémie. No marketing team, no investors with a commercial agenda. Just one obsession: methodological rigour at the service of the user.',
      photo_placeholder_alt: 'Profile photo (coming soon)',
      linkedin_label: 'LinkedIn profile',
    },
    history: {
      section_title: 'Our history',
      milestone_2025: 'Initial idea, methodological research',
      milestone_2026_01: 'IMD CAS graduation, start of development',
      milestone_2026_06: 'Public launch of CarPIQ',
      milestone_2026_09: 'IMD academic partnership',
      milestone_2027: 'Full European vision',
    },
    values: {
      section_title: 'Our values',
      independence_title: 'Independence',
      independence_desc:
        'No advertising. No commercial partnership influencing our analysis.',
      transparency_title: 'Transparency',
      transparency_desc:
        'Public methodology. Verifiable sources. Honest limitations.',
      rigor_title: 'Rigour',
      rigor_desc:
        'Academic validation. Continuous data updates. Iteration based on feedback.',
      european_title: 'European',
      european_desc:
        '7 countries analysed. Authentic European vision, not a translated French product.',
    },
    contact_cta: {
      section_title: 'Contact and collaboration',
      intro: 'Are you a journalist, researcher, potential partner?',
      press: 'Press contact',
      general: 'General contact',
      partnerships: 'Partnerships',
    },
  },

  contact: {
    hero: {
      title: 'Contact',
      subtitle:
        'A question, a suggestion, a topic to explore? We read and respond to every message.',
    },
    topics: {
      section_title: 'How can we help?',
      support_title: 'User support',
      support_desc: 'A question about an analysis? A bug encountered?',
      press_title: 'Press and media',
      press_desc: 'Interview, press release, data for an article',
      partnerships_title: 'Partnerships',
      partnerships_desc: 'Academic or institutional collaboration',
    },
    section_form: 'Send us a message',
    field_name: 'Your name',
    placeholder_name: 'John Doe',
    field_email: 'Your email',
    field_topic: 'Category',
    field_subject: 'Subject',
    placeholder_subject: 'In a few words…',
    field_message: 'Your message',
    placeholder_message: 'Describe your request (minimum 50 characters)…',
    help_message: 'Minimum 50 characters, maximum 5000.',
    topic_support: 'User support',
    topic_press: 'Press and media',
    topic_partnerships: 'Partnerships',
    error_name: 'Please enter your name (minimum 2 characters).',
    error_email: 'Please enter a valid email address.',
    error_subject: 'Subject must be at least 3 characters.',
    error_message_short: 'Your message must be at least 50 characters.',
    error_send:
      'An error occurred while sending. Please try again in a few moments.',
    error_network: 'Network error. Please check your connection.',
    error_title: 'Unable to send',
    success_title: 'Message sent',
    success_message:
      'Thank you for your message. We will respond within 48 working hours.',
    submit: 'Send message',
    submit_loading: 'Sending…',
    gdpr_notice:
      'By sending this form, you agree that CarPIQ processes your data solely to respond to you. No marketing use, no resale.',
    coordinates: {
      section_title: 'Contact details',
      email_general: 'General email',
      email_press: 'Press',
      email_partnerships: 'Partnerships',
      response_label: 'Response time',
      response_value: 'Within 48 working hours on average',
      location_label: 'Location',
      location_value: 'Switzerland (Lake Geneva Region)',
    },
  },

  legal: {
    hero: {
      title: 'Legal notice and privacy',
      subtitle:
        'Legal information, privacy policy, terms of service and cookie management.',
    },
    nav: {
      mentions: 'Legal notice',
      privacy: 'Privacy',
      cgu: 'Terms of service',
      cookies: 'Cookies',
    },
    mentions: {
      section_title: 'Legal notice',
      editor_title: 'Site publisher',
      editor_body:
        'The CarPIQ site is published by Jérémie Blard, founder, based in Switzerland (Lake Geneva Region). Contact: contact@carpiq.eu.',
      hosting_title: 'Hosting',
      hosting_body:
        'The site is hosted by Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA. More information at vercel.com.',
      ip_title: 'Intellectual property',
      ip_body:
        'All content on the site (text, methodology, illustrations, source code) is protected by copyright. Any reproduction without authorisation is prohibited.',
    },
    privacy: {
      section_title: 'Privacy policy',
      intro:
        'CarPIQ complies with the General Data Protection Regulation (GDPR) and the Swiss Federal Act on Data Protection. We collect only the data strictly necessary for the operation of the service.',
      data_collected_title: 'Data collected',
      data_collected_body:
        'When you use CarPIQ, we collect: (1) the answers you provide to the questionnaires (budget, mileage, etc.) — stored only in your browser, never on our servers without your consent; (2) your email address if you create an account; (3) anonymous browsing statistics (pages visited, duration).',
      no_sale_title: 'No data resale',
      no_sale_body:
        'CarPIQ does not sell, rent, or share your personal data with third parties for commercial purposes. No targeted advertising. No retargeting.',
      rights_title: 'Your rights',
      rights_body:
        'Under GDPR, you have the right to access, rectification, erasure, restriction, portability and objection regarding your personal data. To exercise these rights: contact@carpiq.eu.',
      retention_title: 'Retention period',
      retention_body:
        'Messages sent via the contact form are kept for a maximum of 24 months. Inactive user accounts are deleted after 36 months without login.',
    },
    cgu: {
      section_title: 'Terms of service',
      intro:
        'Using CarPIQ is free and subject to the conditions below. By accessing the site, you accept these conditions.',
      service_title: 'Nature of the service',
      service_body:
        'CarPIQ provides an estimate of the Total Cost of Ownership (TCO) of a vehicle for indicative purposes. Results are based on public sources and assumptions detailed in the methodology. They do not constitute personalised financial or purchase advice.',
      liability_title: 'Limitation of liability',
      liability_body:
        'CarPIQ cannot be held liable for purchase decisions made based on the analyses provided. Prices, taxes and costs change: it is the user’s responsibility to verify data against primary sources before any financial commitment.',
      conduct_title: 'Acceptable conduct',
      conduct_body:
        'Automated access (scraping, bots) to the site is prohibited without prior authorisation. Attempts to overload, intrude or hijack will result in immediate blocking.',
    },
    cookies: {
      section_title: 'Cookie policy',
      intro:
        'CarPIQ uses a limited number of cookies to ensure the operation of the site and to anonymously measure its usage.',
      essential_title: 'Essential cookies',
      essential_body:
        'These cookies are necessary for the site to function (language preference, session persistence). They cannot be disabled.',
      analytics_title: 'Analytics cookies (optional)',
      analytics_body:
        'With your consent, we use Plausible Analytics and Mixpanel to understand how the site is used (popular pages, completion rates). These tools do not use personal identifiers and do not track your activities on other sites.',
      optout_title: 'Refusal and withdrawal of consent',
      optout_body:
        'You can at any time refuse or withdraw your consent for analytics cookies via your browser settings or by contacting us: contact@carpiq.eu.',
    },
    last_updated: 'Last updated: ',
  },

  // ───────────────────────────────────────────────────────────────────────────
  // GLOSSARY
  // ───────────────────────────────────────────────────────────────────────────
  glossary: {
    hero: {
      title: 'Automotive glossary',
      subtitle:
        'The 15 essential terms to understand the true cost of a car in Europe.',
    },
    nav_label: 'Browse by letter',
    entries: {
      tco: {
        title: 'TCO — Total Cost of Ownership',
        body: 'TCO is the sum of all expenses related to owning a vehicle over its usage period: purchase price, depreciation, fuel or energy, insurance, maintenance and taxation. It is the central indicator of CarPIQ, expressed in euros per month to facilitate comparison between models. It regularly reveals that the cheapest car to buy is not the cheapest to own.',
      },
      depreciation: {
        title: 'Depreciation',
        body: 'Loss of value of a vehicle over time. Usually the largest component of TCO in the first years: a new vehicle can lose 20-30% of its value in the first year, then stabilise on a decreasing curve. Depreciation depends on the model, the national market, mileage and condition. CarPIQ models this curve in steps at 1, 2, 5, 7 and 10 years based on certified resale data.',
      },
      wltp: {
        title: 'WLTP',
        body: 'Worldwide Harmonised Light Vehicles Test Procedure. European homologation standard for measuring fuel consumption and CO₂ emissions of light vehicles, in force since 2017. More representative than the previous NEDC standard, but still underestimates real-world consumption (typically by 15-25%). CarPIQ uses Spritmonitor consumption (real user data) rather than WLTP for its calculations.',
      },
      spritmonitor: {
        title: 'Spritmonitor',
        body: 'German platform where more than 3 million European drivers report their real-world fuel consumption. CarPIQ’s reference source: it reflects actual on-the-road usage, European climate included, unlike WLTP which is measured in a lab. Spritmonitor captures gaps between manufacturers and powertrains under real driving conditions.',
      },
      adac: {
        title: 'ADAC',
        body: 'Allgemeiner Deutscher Automobil-Club. The largest motoring club in Europe (21 million members). Publishes the ADAC Cost Calculator each year, the European reference for maintenance costs by brand, model and category. CarPIQ uses this data to estimate maintenance and repairs, modulating it according to vehicle age and cumulative mileage.',
      },
      bev: {
        title: 'BEV — Battery Electric Vehicle',
        body: 'Vehicle powered only by an electric motor, fed by a battery rechargeable from the grid or a charging station. No combustion engine, no direct CO₂ emissions. Generally lower running costs (energy, maintenance), but higher purchase price and sometimes faster depreciation. Examples: Renault 5 E-Tech, Tesla Model Y, Volkswagen ID.4.',
      },
      phev: {
        title: 'PHEV — Plug-in Hybrid Electric Vehicle',
        body: 'Combination of a combustion engine and an electric motor with a battery rechargeable from the grid (typical electric range: 40-80 km). Allows 100% electric use for short trips and combustion for long ones. The benefit depends heavily on actual usage: a PHEV that is never recharged consumes more than an equivalent ICE vehicle due to the battery weight.',
      },
      hev: {
        title: 'HEV — Hybrid Electric Vehicle (non plug-in)',
        body: 'Classic hybrid: main combustion engine assisted by an electric motor powered by a small battery recharged through regenerative braking. No charging plug. Reduces consumption by 15-25% compared to an equivalent ICE, especially in city driving. Examples: Toyota Yaris Hybrid, Honda Jazz e:HEV.',
      },
      mhev: {
        title: 'MHEV — Mild Hybrid Electric Vehicle',
        body: '48V system that assists a combustion engine without being able to drive on electricity alone. Slightly reduces consumption (5-10%) in city driving and helps with start-up. Often available as an entry-level option on modern combustion vehicles.',
      },
      body_type: {
        title: 'Body type',
        body: 'Morphological type of a vehicle, defining its silhouette and typical usage. Main categories: city car (compact, urban), saloon (three-box, long distances), estate (cargo space), SUV (raised, versatile), MPV (modular interior, family), coupé (sporty 2-door). Body type directly influences comfort, fuel consumption and price.',
      },
      segment: {
        title: 'Segment',
        body: 'European classification of vehicles by size and positioning, ranging from A (mini city car, e.g. Fiat 500) to F (large premium saloon, e.g. Mercedes S-Class), with sub-segments J (SUV) and M (MPV). Enables consistent comparison between competitors. CarPIQ uses segments to propose relevant alternatives to a given model.',
      },
      malus: {
        title: 'Eco penalty (malus)',
        body: 'Purchase or registration tax applied to the most CO₂-emitting vehicles. The scale varies by country: in France, the 2026 penalty starts at 113 g CO₂/km and can exceed €60,000 for the most polluting vehicles. In Switzerland, it exists as a cantonal vehicle tax. This tax weighs on the TCO and favours fuel-efficient powertrains.',
      },
      bonus: {
        title: 'Eco bonus',
        body: 'Financial aid for the purchase of low-emission vehicles, mainly new BEVs and sometimes PHEVs or recent used vehicles. Amounts and conditions vary by country and year: in France, the BEV bonus in 2026 can reach €4,000. In Switzerland, there is no federal bonus but some cantons offer aid. To be deducted from the purchase price to assess the true cost of a vehicle.',
      },
      ice: {
        title: 'ICE — Internal Combustion Engine',
        body: 'Refers to classic internal combustion powertrains (petrol, diesel). Still represents the majority of the European fleet, but its share of new sales is declining in favour of electrified powertrains. Running cost is highly dependent on fuel price. CarPIQ treats petrol and diesel separately given their differences in price and taxation.',
      },
      monthly_cost: {
        title: 'Monthly cost',
        body: 'Synthetic indicator expressed in euros per month, obtained by dividing the total TCO projected over a given holding period (typically 5 years) by the number of months. Enables immediate reading of the cost and direct comparison with a loan or a long-term lease. Not to be confused with a loan instalment, which only covers the purchase and not running costs.',
      },
    },
  },

  tokens: {
    title: 'CarPIQ V2 Design Tokens',
    intro: 'Visual reference of the tokens defined in global.css',
    primary_colors: 'Primary colors',
    semantic_colors: 'Semantic colors',
    typography: 'Typography',
    typography_display: 'Display (Playfair Display)',
    typography_body: 'Body (DM Sans)',
    typography_sample_brand: 'CarPIQ',
    typography_sample_h1: 'Comparator',
    typography_sample_h2: 'Car comparison',
    typography_sample_h3: 'Which car should I buy?',
    typography_sample_body:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    buttons_prototype: 'Buttons (prototypes — Phase 2 refactor)',
    button_primary_teal: 'Primary teal',
    button_accent_amber: 'Amber accent',
    button_secondary: 'Secondary',
    button_tertiary: 'Tertiary link',
    teal_label: 'Teal (primary)',
    amber_label: 'Amber (accent)',
    back_home: 'Back to home',
  },

  components: {
    title: 'Atomic components',
    intro:
      'Visual reference of the 5 atomic components for Phase 2: Button, Input, Badge, Icon, Card.',
    variants: 'Variants',
    sizes: 'Sizes',
    states: 'States',
    with_icons: 'With icons',
    full_width: 'Full width',
    paddings: 'Paddings',
    catalog: 'Catalog',
    section_button: 'Button',
    section_button_desc:
      '3 variants × 3 sizes + disabled / loading states + icons.',
    section_input: 'Input',
    section_input_desc:
      'Text or select field with label, help and error state.',
    section_badge: 'Badge',
    section_badge_desc: '6 semantic variants × 2 sizes. Optional icon.',
    section_icon: 'Icon',
    section_icon_desc_pre: 'Lightweight wrapper around lucide-vue-next.',
    section_icon_desc_post: 'mapped icons.',
    section_card: 'Card',
    section_card_desc: '3 variants × 4 paddings. Static component.',
    button_primary: 'Primary',
    button_secondary: 'Secondary',
    button_ghost: 'Ghost',
    button_small: 'Small',
    button_medium: 'Medium (default)',
    button_large: 'Large',
    button_normal: 'Normal',
    button_disabled: 'Disabled',
    button_loading: 'Loading…',
    button_next: 'Next',
    button_prev: 'Previous',
    button_validate: 'Validate',
    button_close: 'Close',
    button_fullwidth: 'Full width button',
    input_email_label: 'Email address',
    input_email_help: 'We will never share your email.',
    input_budget_label: 'Monthly budget (€)',
    input_budget_help: 'Maximum acceptable monthly payment.',
    input_country_label: 'Country',
    input_country_placeholder: '— Select —',
    input_email_error: 'Invalid email format.',
    input_disabled_label: 'Disabled field',
    input_disabled_value: 'Frozen value',
    input_ref_label: 'Reference',
    input_ref_help: 'Read only.',
    badge_default: 'Default',
    badge_recommended: 'Recommended',
    badge_new: 'New',
    badge_validated: 'Validated',
    badge_warning: 'Warning',
    badge_error: 'Error',
    badge_small: 'Small',
    badge_medium: 'Medium',
    badge_electric: 'Electric',
    badge_petrol: 'Petrol',
    badge_verified: 'Verified',
    badge_info: 'Info',
    card_default_title: 'Default',
    card_default_desc: 'Light border + subtle shadow. Common usage.',
    card_elevated_title: 'Elevated',
    card_elevated_desc:
      'Stronger shadow. Prominent cards (hero, results).',
    card_outlined_title: 'Outlined',
    card_outlined_desc: 'Border only, no shadow. More discreet.',
    card_padding_none: 'padding="none"',
    card_padding_sm: 'padding="sm" (16px)',
    card_padding_md: 'padding="md" (24px, default)',
    card_padding_lg: 'padding="lg" (32px)',
    footer_label: 'CarPIQ V2 — Atomic components',
  },

  countries: {
    fr: 'France',
    be: 'Belgium',
    ch: 'Switzerland',
    de: 'Germany',
    nl: 'Netherlands',
    it: 'Italy',
    es: 'Spain',
  },

  footer: {
    methodology: 'Methodology',
    about: 'About',
    contact: 'Contact',
    legal: 'Legal notice',
    privacy: 'Privacy',
    glossary: 'Glossary',
    copyright: 'CarPIQ — Independent European car comparison platform',
    no_ads: 'No advertising, no commercial partnerships, no commissions.',
  },
};

export default en;
