// ─────────────────────────────────────────────────────────────────────────────
// Bloc à insérer dans src/i18n/en.ts, scope `parcours` (structure IDENTIQUE à fr.ts).
// ─────────────────────────────────────────────────────────────────────────────

  parcours: {
    class: {
      budget: 'Budget',
      usage: 'Usage',
      vehicle: 'Vehicle',
      context: 'Context',
    },

    // ── Class 1 — Budget & priority ───────────────────────────────────────────
    budget: {
      heading: 'What purchase budget do you have in mind?',
      hint: 'The vehicle\u2019s purchase price, new or recent. We then compute the real 5-year cost.',
    },
    pref: {
      heading: 'What matters most to you?',
      cost: { title: 'Lowest cost', hint: 'The most economical over time, all expenses included.' },
      ratio: { title: 'Value for money', hint: 'The best balance of price, reliability and features.' },
      premium: { title: 'Premium feel', hint: 'High-end finish, brand and comfort.' },
      sport: { title: 'Driving pleasure', hint: 'Character, agility and sensations.' },
      eco: { title: 'Low impact', hint: 'Low emissions and energy efficiency.' },
      family: { title: 'Family practicality', hint: 'Space, versatility and everyday safety.' },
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
      modifiers: 'Options',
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
      invalid: 'Department code not recognised — a national average will be used.',
    },

    nav: {
      prev: 'Back',
      next: 'Continue',
      submit: 'See my recommendation',
      submitting: 'Calculating\u2026',
    },

    result: {
      recommended: 'Our recommendation',
      per_month: '/month',
      saves_vs_ice: 'saved per month vs petrol',
      costs_more_vs_ice: 'more per month vs petrol',
      ref_car: 'Reference vehicle',
      comparison_title: 'Comparison by powertrain',
      breakdown_title: 'Monthly cost breakdown',
      col_pt: 'Powertrain',
      col_entry: 'Entry price',
      col_monthly: 'Monthly cost',
      tag: 'Recommended',
      depr5: 'Depreciation over 5 years',
      energy: 'Energy / year',
      maint: 'Maintenance / year',
      rep: 'Repairs / year',
      monthly_total: 'Total monthly cost',
    },

    pt: {
      ice: 'Petrol',
      hev: 'Hybrid',
      phev: 'Plug-in hybrid',
      bev: 'Electric',
      die: 'Diesel',
    },

    error: 'The calculation failed. Please try again in a moment.',
  },

// ── À AJOUTER dans le scope `meta` de en.ts :
//   parcours_title: 'Find your ideal car | CarPIQ',
//   parcours_description:
//     'Answer a few questions and discover the powertrain and vehicle with the best real cost for your usage. No ads, no bias.',
