/**
 * nl.ts — Nederlands woordenboek (NL).
 *
 * Vertaling van het FR-woordenboek (bron van waarheid). Structuur en sleutels
 * IDENTIEK aan fr.ts (anders klaagt TypeScript).
 *
 * ⚠️ NA TE LEZEN DOOR EEN MOEDERTAALSPREKER vóór lancering: secties legal.*
 * (AVG/recht), methodology.*, about.bio en institutionele marketing.
 * Technische termen behouden: TCO, WLTP, BEV/PHEV/HEV/MHEV/ICE, ADAC,
 * Spritmonitor, IMD, Innosuisse, Plausible, Mixpanel, Vercel.
 */
const nl = {
  common: {
    site_name: 'CarPIQ',
    tagline: 'Onafhankelijke Europese autovergelijker',
    tagline_short: 'Europese autovergelijker',
    skip_to_content: 'Naar hoofdinhoud gaan',
  },
  consent: {
    message: 'CarPIQ gebruikt cookies en verzamelt gegevens om uw ervaring te verbeteren.',
    essential: 'Essentiële cookies (altijd actief)',
    analytics: 'Analyse en productverbetering',
    b2b: 'Geaggregeerde gegevens voor B2B-partners',
    reject: 'Alles weigeren',
    customize: 'Mijn keuzes opslaan',
    accept: 'Alles accepteren',
    privacy_link: 'Privacybeleid',
  },
  parcours: {
    class: {
      budget: 'Prioriteit',
      usage: 'Gebruik',
      vehicle: 'Voertuig',
      context: 'Context',
    },
    banner: {
      budget: 'Uw prioriteit',
      usage: 'Uw gebruik',
      vehicle: 'Uw voertuig',
      context: 'Uw context',
    },
    progress: {
      step: 'Stap',
    },
    budget: {
      heading: 'Uw budget',
      hint: 'De aankoopprijs van het voertuig, nieuw of jong. Vervolgens berekenen wij de werkelijke maandkosten over 5 jaar.',
    },
    pref: {
      heading: 'Wat is voor u het belangrijkst?',
      cost: {
        title: 'Minimale kosten',
        hint: 'Het voordeligst op termijn, alle uitgaven inbegrepen.',
      },
      ratio: {
        title: 'Prijs-kwaliteit',
        hint: 'De beste balans tussen prijs, betrouwbaarheid en uitrusting.',
      },
      premium: {
        title: 'Prestige',
        hint: 'Hoogwaardige afwerking, merk en comfort.',
      },
      sport: {
        title: 'Rijplezier',
        hint: 'Karakter, dynamiek en sensatie.',
      },
      eco: {
        title: 'Lage impact',
        hint: 'Lage uitstoot en energiezuinigheid.',
      },
      family: {
        title: 'Gezinsvriendelijkheid',
        hint: 'Ruimte, flexibiliteit en dagelijkse veiligheid.',
      },
      idk: {
        title: 'Ik weet het niet',
        hint: 'Laat u leiden door een paar eenvoudige vragen.',
      },
    },
    nv: {
      usage: {
        heading: 'Hoe vaak rijdt u?',
        occasional: { title: 'Af en toe', hint: 'Weekenden, boodschappen' },
        regular: { title: 'Regelmatig', hint: 'Woon-werkverkeer, school' },
        intensive: { title: 'Intensief', hint: 'Veelrijder, lange afstanden' },
      },
      archetype: {
        heading: 'Welke autostijl spreekt u aan?',
        hint: 'Kies 1 of 2 stijlen die bij u passen.',
        limit: 'U heeft de limiet van 2 stijlen bereikt.',
        sportif: { title: 'Sportief', hint: 'Sprekende lijnen, rijplezier' },
        elegant: { title: 'Elegant', hint: 'Verfijnde sedan, raffinement' },
        moderne: { title: 'Modern', hint: 'Futuristisch, elektrisch, high-tech' },
        robuste: { title: 'Robuust', hint: 'Imposante SUV, avontuurlijke geest' },
        epure: { title: 'Strak', hint: 'Sober en functioneel ontwerp' },
        pratique: { title: 'Praktisch', hint: 'Ruimte, flexibiliteit, veiligheid' },
      },
      family: {
        heading: 'Met hoeveel personen reist u doorgaans?',
        solo: { title: 'Alleen of met z\u2019n tweeën', hint: 'Gemiddeld 2 personen' },
        family: { title: 'Met mijn gezin', hint: 'Kinderen te vervoeren (2-4 personen)' },
        large: { title: 'Groot gezin', hint: '5 personen of meer' },
      },
      constraint: {
        heading: 'Heeft u bijzondere eisen?',
        hint: 'Optioneel — vink aan wat van toepassing is.',
        charging_socket: 'Garage met stopcontact',
        bulky_cargo: 'Groot gezin 4+',
        ecology: 'Ecologie is belangrijk voor mij',
        long_autonomy: 'Actieradius voor lange ritten',
      },
      axis: {
        statut: { prestige: 'Meest prestigieus', balanced: 'Gebalanceerde status', accessible: 'Meest toegankelijk' },
        innovation: { hightech: 'Meest hightech', balanced: 'Gebalanceerde techniek', conventional: 'Conventioneler' },
        robustesse: { rugged: 'Meest robuust', balanced: 'Gebalanceerd veelzijdig', urban: 'Stedelijker' },
        sobriete: { purest: 'Puurste design', balanced: 'Goed gebalanceerd', expressive: 'Expressiever' },
        praticite: { versatile: 'Meest veelzijdig', balanced: 'Goed gebalanceerd', minimal: 'Minimalistischer' },
        eco: { min: 'Minimale voetafdruk', balanced: 'Goed ecologisch compromis', accessible: 'Het meest betaalbaar' },
        family: { roomiest: 'Het ruimst', balanced: 'Gebalanceerd voor het gezin', compact: 'Compact en functioneel' },
        sport: { sportiest: 'Het sportiefst', balanced: 'Gebalanceerd dynamisch', comfort: 'Comfort voorop' },
        mileage: { cheapest: 'Maximale besparing per km', balanced: 'Compromis actieradius/kosten', comfort: 'Comfort op lange ritten' },
        pt: {
          electric: 'Volledig elektrisch', hybrid: 'Flexibele hybride', thermal: 'Beproefde benzine/diesel',
          hybrid_eco: 'Zuinige hybride', thermal_recent: 'Jonge benzine/diesel', thermal_proven: 'Beproefde benzine/diesel',
        },
        budget: {
          small: 'Zuinig', mid: 'Gebalanceerd', large: 'Comfortabel',
          eco_small: 'Klein eco-budget', eco_mid: 'Gemiddeld eco-budget', eco_large: 'Groot eco-budget',
          family_small: 'Klein gezinsbudget', family_mid: 'Gemiddeld gezinsbudget', family_large: 'Groot gezinsbudget',
          sport_small: 'Klein sportbudget', sport_mid: 'Gemiddeld sportbudget', sport_large: 'Groot sportbudget',
          mileage_small: 'Klein rendabel budget', mileage_mid: 'Gemiddeld kosten/comfort', mileage_large: 'Groot vol comfort',
        },
      },
      results: {
        heading: 'Hier zijn 3 opties die bij uw profiel passen',
        subtitle_tpl: 'Op basis van uw antwoorden: 3 gelijkwaardige opties.',
        recommended: 'Onze aanbeveling',
        per_month: '/maand',
        all_inclusive: 'alles inbegrepen',
        choose: 'Aan garage toevoegen',
        empty: 'Geen optie binnen dit budget.',
        at_purchase: 'bij aankoop',
        cost_title: 'Uw kosten begrijpen',
        view_listings: 'Aanbiedingen bekijken',
        view_detailed_label: 'Gedetailleerde analyse bekijken',
        view_detailed_sub: 'Ontdek de volledige vergelijking, alle leeftijden en alle aandrijvingen.',
        modify: 'Mijn criteria wijzigen',
      },
      cost: {
        perte_valeur: 'Waardeverlies',
        energie: 'Energie',
        entretien_rep: 'Onderhoud en reparaties',
        assurance_taxes: 'Verzekering en belastingen',
      },
      reasoning: {
        answers_title: 'Uw antwoorden',
        rationale_title: 'Onze redenering',
        rationale: 'We hebben uw gebruik, uw profiel en uw budget gecombineerd om u drie evenwichtige opties voor te stellen.',
        cat_usage: 'Gebruik',
        cat_family: 'Gezin',
        cat_constraint: 'Eis',
      },
    },
    km: {
      heading: 'Hoeveel kilometer per jaar?',
      u10: { title: 'Minder dan 10.000 km', hint: 'Incidenteel gebruik of korte ritten.' },
      m20: { title: '10.000 tot 20.000 km', hint: 'Regelmatig gebruik, woon-werkverkeer.' },
      m35: { title: '20.000 tot 35.000 km', hint: 'Veelrijder, vaak lange ritten.' },
      o35: { title: 'Meer dan 35.000 km', hint: 'Zeer intensief gebruik.' },
    },
    trips: {
      heading: 'Welk soort ritten meestal?',
      short: { title: 'Kort', hint: 'Stad en omgeving, minder dan 30 km.' },
      mixed: { title: 'Gemengd', hint: 'Een mix van stad en weg.' },
      long: { title: 'Lang', hint: 'Vaak op de snelweg, meer dan 80 km.' },
      vlong: { title: 'Zeer lang', hint: 'Regelmatig grote ritten, lange afstand.' },
    },
    charging: {
      heading: 'Zou u thuis kunnen laden?',
      no: { title: 'Nee', hint: 'Geen oplaadpunt beschikbaar.' },
      maybe: { title: 'Misschien', hint: 'Denkbaar maar nog niet aanwezig.' },
      socket: { title: 'Ja', hint: 'Stopcontact of laadpaal thuis beschikbaar.' },
    },
    vehicle: {
      heading: 'Welk soort voertuig zoekt u?',
      subtitle: 'Kies tot 2 carrosserievormen.',
      modifiers: 'Opties',
      modifiers_hint: 'Optioneel — verfijnt de zoekopdracht.',
      limit: 'U heeft de limiet van 2 carrosserievormen bereikt.',
      relationship: {
        heading: 'Voor u is uw auto eerder…',
        transport: 'Vervoer',
        plaisir: 'Plezier',
      },
    },
    body: {
      mini: 'Microauto',
      mini_hint: 'Zeer compact, ideaal in de stad.',
      small: 'Stadsauto',
      small_hint: 'Veelzijdig en wendbaar.',
      compact: 'Compacte klasse',
      compact_hint: 'Dagelijkse sedan, goed compromis.',
      saloon: 'Sedan',
      saloon_hint: 'Ruim, comfortabel op de weg.',
      executive: 'Grote tourer',
      executive_hint: 'Hoogwaardig, lange afstanden.',
      coupe: 'Coupé / sportief',
      coupe_hint: 'Laag profiel, dynamische inslag.',
    },
    bodytype: {
      citadine:     { title: 'Stadsauto',         hint: 'Compact, wendbaar, ideaal in de stad.' },
      compact:      { title: 'Compacte klasse',   hint: 'Veelzijdig, balans stad/weg.' },
      berline:      { title: 'Sedan',             hint: 'Gesloten kofferbak, comfort op de weg.' },
      break:        { title: 'Stationwagen',      hint: 'Lange kofferbak, maximaal laadvolume.' },
      suv_urbain:   { title: 'Stads-SUV',         hint: 'Hoge zit, compact formaat.' },
      suv_familial: { title: 'Gezins-SUV',        hint: 'Hoge zit, ruimte voor het gezin.' },
      coupe:        { title: 'Coupé / sportief',  hint: 'Laag profiel, dynamische inslag.' },
      monospace:    { title: 'MPV',               hint: 'Maximale flexibiliteit, 5-7 zitplaatsen.' },
    },
    mod: {
      suv: 'SUV-versie',
      suv_hint: 'Verhoogde rijpositie.',
      break: 'Stationversie',
      break_hint: 'Langere kofferbak, meer lading.',
      awd: 'Vierwielaandrijving',
      awd_hint: '4 aangedreven wielen, handig bij lastige omstandigheden.',
    },
    urban: {
      heading: 'Waar rijdt u voornamelijk?',
      city: { title: 'In de stad', hint: 'Stedelijk gebied, korte en frequente ritten.' },
      rural: { title: 'Op het platteland', hint: 'Landelijk gebied, meer wegkilometers.' },
    },
    age: {
      heading: 'Uw leeftijdsgroep',
      u22: { title: '18-21 jaar' },
      u26: { title: '22-25 jaar' },
      u30: { title: '26-29 jaar' },
      '30': { title: '30-39 jaar' },
      '40': { title: '40-44 jaar' },
      '45': { title: '45-59 jaar' },
      '60': { title: '60-69 jaar' },
      '70': { title: '70 jaar en ouder' },
    },
    dept: {
      heading: 'Uw regio (optioneel)',
      hint: 'Verfijnt de berekening (verzekering, winteromstandigheden voor elektrisch).',
      invalid: 'Regiocode niet herkend — de berekening gebruikt een nationaal gemiddelde.',
    },
    // Herkomstvoorkeur fabrikant (Klasse 4 context, optioneel)
    origin: {
      heading: 'Uw voorkeur voor de herkomst van het merk',
      hint: 'Optioneel',
      fr: 'Frankrijk',
      de: 'Duitsland',
      it: 'Italië',
      se: 'Zweden',
      es: 'Spanje',
      gb: 'Verenigd Koninkrijk',
      jp: 'Japan',
      kr: 'Zuid-Korea',
      us: 'VS',
      cn: 'China',
      relaxed_note: 'Geen voertuig uit het/de gekozen land(en) voldoet aan uw overige criteria — hier de dichtstbijzijnde opties.',
    },
    bev: {
      range_note: 'Voor langeafstandsgebruik zijn elektrische voertuigen met beperkt bereik weggelaten.',
    },
    country: {
      heading: 'Uw land',
      hint: 'Bepaalt belastingen, stimuleringsmaatregelen en referentiemarkt.',
      ch: 'Zwitserland',
      fr: 'Frankrijk',
      de: 'Duitsland',
      be: 'België',
      nl: 'Nederland',
      it: 'Italië',
      es: 'Spanje',
    },
    region: {
      heading: 'Uw regio',
      hint: 'Verfijnt verzekering en lokale omstandigheden.',
      placeholder: 'Selecteren…',
      fr_invalid: 'Regiocode niet herkend.',
    },
    geo: {
      label: 'Mijn land automatisch detecteren',
      detecting: 'Detectie bezig…',
      detected: 'U bevindt zich in: {country}',
      confirm: 'Bevindt u zich in {country}?',
      yes: 'Ja',
      no: 'Nee',
      unavailable: 'Detectie niet beschikbaar — selecteer uw land handmatig.',
    },
    why: {
      label: 'Waarom deze vragen?',
      budget: 'Uw budget stuurt de voertuigselectie. De prioriteit (kosten, plezier, gezin…) maakt het verschil tussen gelijkwaardige modellen en beïnvloedt het gekozen merk.',
      usage: 'Kilometrage, soort ritten en laadmogelijkheid bepalen de voordeligste aandrijving voor uw situatie. Een elektrische auto zonder stopcontact thuis kost meer dan een benzineauto bij hoog verbruik.',
      vehicle: 'De carrosserievorm filtert de modellen die bij uw gebruik passen. De opties (SUV, station, vierwielaandrijving) verfijnen de zoekopdracht verder.',
      context: 'Land en regio beïnvloeden belastingen, energieprijzen en verzekeringskosten. De leeftijd van de bestuurder heeft een grote invloed op de verzekeringspremie.',
    },
    nav: {
      prev: 'Vorige',
      next: 'Doorgaan',
      submit: 'Mijn aanbeveling bekijken',
      submitting: 'Berekening bezig…',
    },
    segment: {
      mini: 'Stadsauto',
      small: 'Compacte klasse',
      compact: 'Compacte klasse',
      saloon: 'Sedan',
      executive: 'Sedan tourer',
      coupe_sport: 'Sportcoupé',
      mono: 'MPV',
      compact_break: 'Compacte stationwagen',
      saloon_break: 'Stationwagen',
      suv_urban: 'Stads-SUV',
      suv_compact: 'Compacte SUV',
      suv_family: 'Gezins-SUV',
      suv_large: 'Grote SUV',
    },
    result: {
      best_option: 'UW BESTE OPTIE',
      per_month: '/ maand',
      all_inclusive: 'alles inbegrepen',
      see_details: 'Details bekijken →',
      modify_criteria: 'Mijn criteria wijzigen',
      add_to_garage: 'Aan garage toevoegen',
      see_alternatives_tpl: '{n} alternatieven bekijken',
      hide_alternatives: 'Inklappen',
      compare_with: 'Vergelijken met andere',
      purchase_price: 'Aankoopprijs',
      age_new: 'Nieuw',
      age_2: '2 jaar',
      age_5: '5 jaar',
      age_7: '7 jaar',
      age_10: '10 jaar',
      strict_badge: 'Voldoet aan al uw criteria',
      no_match_title_tpl: 'Geen {requestedSeg} voldoet aan uw criteria bij {budget}',
      no_match_alternative_tpl: 'Dit is een {actualSeg}, geen {requestedSeg}',
      no_match_advice: 'Verhoog uw budget, bekijk een andere leeftijd of verruim uw criteria.',
      age_comparator_title: 'Hetzelfde budget, verschillende leeftijden',
      age_comparator_subtitle: 'Zo veel maakt uw budget mogelijk afhankelijk van de leeftijd van het voertuig',
      age_col_new: 'NIEUW',
      age_col_2: 'GEBRUIKT 2 JAAR',
      age_col_5: 'GEBRUIKT 5 JAAR',
      age_col_7: 'GEBRUIKT 7 JAAR',
      age_col_10: 'GEBRUIKT 10 JAAR',
      recommended_badge: 'AANBEVOLEN',
      no_match: 'Geen voertuig beschikbaar in deze leeftijd binnen uw budget',
      scroll_hint: '→ veeg om alle leeftijden te zien',
      why_title: 'Waarom deze aanbeveling',
      why_synthesis: 'De optimale keuze voor uw budget en uw profiel.',
      why_savings:
        'Met uw profiel ({pref}) biedt de aandrijving {pt} de beste ' +
        'totale-kostenverhouding. U bespaart {savings}/maand ten opzichte van een ' +
        'vergelijkbare benzineauto. Deze aanbeveling houdt rekening met uw ' +
        'kilometrage, soort ritten en de toepasselijke fiscale stimulansen.',
      why_overpay:
        'Met uw profiel ({pref}) blijft de aandrijving {pt} relevant, ' +
        'ondanks een meerkost van ongeveer {savings}/maand t.o.v. benzine. ' +
        'Deze meerkost wordt gecompenseerd door voordelen op het vlak van actieradius, ' +
        'rijbeleving of milieu, afhankelijk van uw opgegeven prioriteiten.',
      why_closing:
        'Verken de leeftijden hierboven om de impact op het aanbevolen ' +
        'voertuig te zien, of bekijk de kostenuitsplitsing hieronder.',
      alternatives_title: 'Andere relevante opties',
      alternatives_subtitle: 'Op basis van uw criteria zijn ook deze voertuigen goede opties',
      delta_more: '+ {amount}/maand',
      delta_less: '− {amount}/maand',
      reason_more: 'Stap over naar {pt} voor {amount}/maand extra',
      reason_less: 'Bespaar {amount}/maand met {pt}',
      reason_equal: 'Gelijke kosten met {pt}',
      details_monthly: 'Uitsplitsing maandkosten',
      details_pt_compare: 'Vergelijking per aandrijving',
      details_methodology: 'Toegepaste methodologie',
      details_sources: 'Gegevensbronnen',
      details_methodology_soon:
        'De gedetailleerde beschrijving van de CarPIQ-methodologie ' +
        '(berekeningen, aannames, omvang van de inbegrepen kosten) wordt binnenkort gepubliceerd.',
      details_sources_soon:
        'De gegevensbronnen (catalogusprijzen, afschrijvingscurves, ' +
        'verzekeringstabellen, onderhoudsstatistieken) worden binnenkort uiteengezet.',
      comparison_title: 'Vergelijking per aandrijving',
      breakdown_title: 'Uitsplitsing maandkosten',
      col_pt: 'Aandrijving',
      col_entry: 'Instapprijs',
      col_monthly: 'Maandkosten',
      tag: 'Aanbevolen',
      depr5: 'Afschrijving over 5 jaar',
      energy: 'Energie / jaar',
      maint: 'Onderhoud / jaar',
      rep: 'Reparaties / jaar',
      monthly_total: 'Totale maandkosten',
      question_tpl: 'Wat kunt u kopen voor {budget}?',
      question_subtitle:
        'Nieuw, 2, 5, 7 of 10 jaar: verschillende auto\u2019s voor hetzelfde budget.',
      reset_view: 'Terug naar het beste budget',
      shift_prev: 'Vorige leeftijd',
      shift_next: 'Volgende leeftijd',
      age_new_long: 'nieuw',
      age_2_long: 'gebruikt 2 jaar',
      age_5_long: 'gebruikt 5 jaar',
      age_7_long: 'gebruikt 7 jaar',
      age_10_long: 'gebruikt 10 jaar',
      best_budget_tag: 'BESTE MAANDKOSTEN',
      best_budget_badge: 'Voldoet aan al uw criteria',
      tag_best_budget: 'BESTE BUDGET',
      tag_same_category: 'Zelfde categorie',
      tag_same_model_lower_price: 'Zelfde model — lagere prijs',
      tag_segment_upgrade: '✓ Meer auto — hoger segment',
      tag_more_car: '✓ Meer auto voor uw budget',
      investment_label: 'investering',
      out_of_strict_budget_label: 'buiten strikt budget',
      out_of_strict_budget_intro: 'Buiten strikt budget — dichtstbijzijnde beschikbaar:',
      save_per_month_vs_new: '{amount}/maand t.o.v. nieuw',
      save_total_vs_new: '−{amount} bespaard t.o.v. nieuw',
      also_top_in_tpl: 'Ook top bij: {ages}',
      new_ref_tpl: '(nieuw {price})',
      column_empty: 'Geen voertuig beschikbaar binnen dit budget voor deze leeftijd.',
      pt_group: {
        electric: 'Elektrisch',
        hybrid: 'Hybride',
        thermal: 'Benzine/diesel',
      },
      arg: {
        electric_1: 'Geen directe uitstoot',
        electric_2: 'Thuis laden mogelijk',
        hybrid_1: 'Geen laden nodig',
        hybrid_2: 'Lager verbruik in de stad',
        thermal_1: 'Dicht tankstationnetwerk',
        thermal_2: 'Geen laadbeperking',
      },
    },
    pt: {
      ice: 'Benzine',
      hev: 'Hybride',
      phev: 'Plug-in hybride',
      bev: 'Elektrisch',
      die: 'Diesel',
    },
    error: 'De berekening is mislukt. Probeer het zo meteen opnieuw.',
  },
  meta: {
    home_title: 'CarPIQ: onafhankelijke Europese autovergelijker',
    home_description:
      'Bereken de werkelijke maandkosten van een auto in 3 minuten. Transparante methodologie, zonder reclame, zonder commerciële vertekening. 7 Europese landen.',
    methodology_title:
      'CarPIQ-methodologie: zo berekenen wij de TCO van auto\u2019s',
    methodology_description:
      'Ontdek onze transparante methodologie: gegevensbronnen, TCO-algoritmes, academische validatie met IMD. Een rigoureuze aanpak voor weloverwogen beslissingen.',
    about_title: 'Over CarPIQ: wie zijn wij',
    about_description:
      'Ontdek de geschiedenis en het team achter CarPIQ, de onafhankelijke Europese autovergelijker. Visie, waarden, oprichter.',
    contact_title: 'CarPIQ Contact',
    contact_description:
      'Neem contact op met het CarPIQ-team: gebruikersondersteuning, pers, partnerschappen. Antwoord binnen 48 werkuren.',
    legal_title: 'Juridische informatie en privacy | CarPIQ',
    legal_description:
      'Juridische informatie, privacybeleid, algemene voorwaarden en cookiebeheer van CarPIQ.',
    glossary_title: 'CarPIQ auto-glossarium: TCO, afschrijving, WLTP…',
    glossary_description:
      'Alle kernbegrippen om de werkelijke kosten van een auto in Europa te begrijpen: TCO, afschrijving, WLTP, bonus/malus, BEV, PHEV, segmenten en carrosserievormen.',
    parcours_title: 'Vind uw ideale auto | CarPIQ',
    parcours_description:
      'Beantwoord een paar vragen en ontdek de aandrijving en het voertuig met de beste maandkosten voor uw gebruik. Zonder reclame, zonder vertekening.',
  },
  nav: {
    home: 'Home',
    methodology: 'Methodologie',
    about: 'Over ons',
    glossary: 'Glossarium',
    contact: 'Contact',
    tokens: 'Design tokens',
    components: 'Componenten',
    open_menu: 'Menu openen',
    close_menu: 'Menu sluiten',
  },
  language: {
    label: 'Taal',
    current: 'Nederlands',
    switch_to: 'Taal wijzigen',
    fr: 'Frans',
    en: 'Engels',
  },
  home: {
    hero: {
      title: 'Vind uw auto.',
      subtitle: 'Werkelijke, persoonlijke kosten.',
      image_alt:
        'Panoramisch zicht op een Europese weg met auto\u2019s, ter illustratie van de autokeuze',
    },
    intro: {
      heading: 'Een auto kiezen is een hoofdpijndossier geworden.',
      questions: 'Elektrisch of hybride? Nieuw of gebruikt?',
      promise: 'CarPIQ geeft u HET antwoord:',
      point_1:
        'Modellen die echt bij uw behoeften passen, met de laagste totale kosten voor uw gebruik.',
      point_2:
        'Vergelijk de werkelijke kosten van uw huidige auto met die van uw volgende.',
      point_3:
        'Unieke database met de nauwkeurigste totale-kostenraming van de Europese markt.',
    },
    ctas: {
      question: 'Wat wilt u doen?',
      find: {
        title: 'Mijn toekomstige auto vinden',
        description:
          'Persoonlijke analyse op basis van uw budget en behoeften',
        duration: '~3 minuten',
        button: 'Beginnen',
        image_alt:
          'Illustratie van een autoshowroom met meerdere te vergelijken modellen',
      },
      analyze: {
        title: 'Mijn huidige auto analyseren',
        description: 'Begrijp de werkelijke kosten van uw auto vandaag',
        duration: '~2 minuten',
        button: 'Beginnen',
        image_alt:
          'Illustratie van een geanalyseerde auto met weergegeven financiële gegevens',
      },
      hesitating: 'Ik weet niet waar ik moet beginnen → Leid mij',
    },
    process: {
      section_title: 'Hoe het werkt',
      step_1: {
        title: 'Uw criteria',
        description:
          'Een paar vragen over uw budget, uw ritten, uw voorkeuren',
      },
      step_2: {
        title: 'Onze analyse',
        description:
          'Rigoureuze methodologie toegepast op meer dan 500 Europese modellen',
      },
      step_3: {
        title: 'Uw aanbeveling',
        description:
          'De auto die bij u past, met zijn werkelijke maandkosten',
      },
    },
    values: {
      section_title: 'Waarom CarPIQ',
      independent: {
        title: 'Onafhankelijk en neutraal',
        description:
          'Geen reclame, geen commerciële banden met de fabrikanten',
      },
      transparent: {
        title: 'Transparante methodologie',
        description:
          'Open gegevensbronnen, controleerbare berekeningen, expliciete aannames',
      },
      european: {
        title: 'Europese visie',
        description: '7 geanalyseerde landen, belastingen inbegrepen, werkelijke marktprijzen',
      },
    },
    methodology_preview: {
      section_title: 'Onze methodologie',
      preview:
        'De maandkosten van een auto omvatten afschrijving, brandstof, verzekering, belasting en onderhoud. CarPIQ berekent elk van deze posten volgens uw profiel en vergelijkt meer dan 500 Europese modellen in 7 landen.',
      link: 'Ontdek de volledige methodologie',
    },
  },
  methodology: {
    hero: {
      title: 'Onze methodologie: nauwkeurigheid in dienst van uw beslissing',
      subtitle:
        'Begrijp hoe CarPIQ de werkelijke kosten van een auto berekent. Bronnen, algoritmes en transparante validaties.',
    },
    approach: {
      section_title: 'Onze aanpak',
      principle_1: {
        title: 'Uitsluitend primaire gegevens',
        description:
          'Geen branchegemiddelden. Elk cijfer komt uit een controleerbare bron: fabrikanten, ADAC, Spritmonitor, nationale belastingautoriteiten.',
      },
      principle_2: {
        title: 'Openbare methodologie',
        description:
          'Al onze berekeningen zijn gedocumenteerd en reproduceerbaar. U kunt onze aannames en bronnen in vraag stellen.',
      },
      principle_3: {
        title: 'Commerciële neutraliteit',
        description:
          'Geen reclame, geen affiliatielinks, geen vertekening ten gunste van een fabrikant of aandrijftype.',
      },
    },
    sources: {
      section_title: 'Gegevensbronnen',
      intro:
        'CarPIQ steunt op Europese primaire bronnen, controleerbaar en regelmatig bijgewerkt.',
      price_label: 'Aankoopprijs',
      price_desc:
        'Fabrikanten (officiële catalogi), DAT (Duitsland), L\u2019Argus (Frankrijk)',
      consumption_label: 'Werkelijk verbruik',
      consumption_desc: 'Spritmonitor.de (3 mln Europese gebruikers)',
      maintenance_label: 'Onderhoudskosten',
      maintenance_desc: 'ADAC Cost Calculator (Europese referentie)',
      depreciation_label: 'Afschrijving',
      depreciation_desc:
        'Gecertificeerde wederverkoopgegevens per nationale markt',
      tax_label: 'Belastingen',
      tax_desc: 'Nationale belastingautoriteiten (7 landen)',
    },
    algorithms: {
      section_title: 'TCO-algoritmes',
      intro:
        'De totale eigendomskosten (TCO) omvatten 6 hoofdcomponenten. Klik op elk om onze methodologie te begrijpen.',
      price_title: 'Aankoopprijs',
      price_body:
        'Officiële catalogusprijs van de fabrikant per land en configuratie. Maandelijks bijgewerkt. Standaarduitrusting inbegrepen, optionele uitrusting uitgesloten.',
      depreciation_title: 'Afschrijving',
      depreciation_body:
        'Modellering via een curve met 5 stappen (1, 2, 5, 7, 10 jaar) op basis van gecertificeerde wederverkoopgegevens. Specifiek voor elk model en elke nationale markt.',
      fuel_title: 'Brandstof of energie',
      fuel_body:
        'Spritmonitor-verbruik (werkelijke gebruikers) in plaats van WLTP (theoretisch). Jaarlijkse gemiddelde energieprijzen per land. Aanpassing volgens ritprofiel.',
      maintenance_title: 'Onderhoud en reparaties',
      maintenance_body:
        'ADAC-kosten per merk en voertuigcategorie. Aanpassing volgens leeftijd en cumulatief kilometrage.',
      insurance_title: 'Verzekering',
      insurance_body:
        'Raming per risicocategorie, segment en gebruikersprofiel. Bronnen: Allianz, AXA, nationale gegevens.',
      tax_title: 'Belastingen',
      tax_body:
        'Nationale berekening voor elk doelland: malus, jaarlijkse belastingen, professionele aftrekbaarheid indien van toepassing.',
    },
    academic: {
      section_title: 'Academische validatie',
      paragraph_1:
        'Onze methodologie wordt momenteel academisch gevalideerd met IMD Lausanne, in het kader van een door Innosuisse gefinancierd onderzoekspartnerschap.',
      paragraph_2:
        'Het methodologische white paper wordt binnenkort gepubliceerd. Het beschrijft onze aannames, bronnen, algoritmes en beperkingen.',
      cta_label: 'White paper downloaden',
      cta_unavailable: 'Binnenkort beschikbaar',
    },
    cta_section: {
      see_sources: 'Gedetailleerde bronnen bekijken',
      start_analysis: 'Een analyse starten',
    },
  },
  about: {
    hero: {
      title: 'Het team achter CarPIQ',
      subtitle:
        'CarPIQ bestaat om autobeslissingen weloverwogener, rationeler en beter afgestemd op de werkelijke behoeften van Europese bestuurders te maken.',
    },
    mission: {
      section_title: 'Onze missie',
      paragraph_1:
        'CarPIQ bestaat om autobeslissingen weloverwogener, rationeler en beter afgestemd op de werkelijke behoeften van Europese bestuurders te maken.',
      paragraph_2:
        'Onze overtuiging: de huidige autovergelijkers dienen commerciële belangen in plaats van die van de kopers. CarPIQ verandert dat.',
    },
    founder: {
      section_title: 'De oprichter',
      name: 'Jérémie Blard',
      title: 'Oprichter van CarPIQ',
      bio: 'Jérémie heeft 17 jaar industriële ervaring in technische en strategische functies. Afgestudeerd aan IMD Lausanne (Strategy & Digital Acceleration, met grote onderscheiding, 2026) en PMP-gecertificeerd, lanceerde hij CarPIQ in 2026 om een vraag te beantwoorden die hem persoonlijk frustreerde: hoe kies je in Europa echt een auto?',
      commitment:
        'CarPIQ is een voltijds project dat Jérémie persoonlijk leidt. Geen marketingteam, geen investeerders met een commerciële agenda. Slechts één obsessie: methodologische nauwkeurigheid in dienst van de gebruiker.',
      photo_placeholder_alt: 'Profielfoto (volgt)',
      linkedin_label: 'LinkedIn-profiel',
    },
    history: {
      section_title: 'Onze geschiedenis',
      milestone_2025: 'Oorspronkelijk idee, methodologisch onderzoek',
      milestone_2026_01: 'IMD-CAS-diploma, start van de ontwikkeling',
      milestone_2026_06: 'Publieke lancering van CarPIQ',
      milestone_2026_09: 'Academisch partnerschap met IMD',
      milestone_2027: 'Volledige Europese visie',
    },
    values: {
      section_title: 'Onze waarden',
      independence_title: 'Onafhankelijkheid',
      independence_desc:
        'Geen reclame. Geen commercieel partnerschap dat onze analyses beïnvloedt.',
      transparency_title: 'Transparantie',
      transparency_desc:
        'Openbare methodologie. Controleerbare bronnen. Erkende beperkingen.',
      rigor_title: 'Nauwkeurigheid',
      rigor_desc:
        'Academische validatie. Doorlopende gegevensupdate. Iteratie op basis van feedback.',
      european_title: 'Europees karakter',
      european_desc:
        '7 geanalyseerde landen. Authentiek Europese visie, geen vertaald Frans product.',
    },
    contact_cta: {
      section_title: 'Contact en samenwerking',
      intro:
        'Bent u journalist, onderzoeker of potentiële partner?',
      press: 'Perscontact',
      general: 'Algemeen contact',
      partnerships: 'Partnerschappen',
    },
  },
  contact: {
    hero: {
      title: 'Contact',
      subtitle:
        'Een vraag, een suggestie, een onderwerp om te verkennen? Wij lezen en beantwoorden elk bericht.',
    },
    topics: {
      section_title: 'Hoe kunnen wij helpen?',
      support_title: 'Gebruikersondersteuning',
      support_desc: 'Een vraag over een analyse? Een bug tegengekomen?',
      press_title: 'Pers en media',
      press_desc: 'Interview, persbericht, gegevens voor een artikel',
      partnerships_title: 'Partnerschappen',
      partnerships_desc: 'Academische of institutionele samenwerking',
    },
    section_form: 'Stuur ons een bericht',
    field_name: 'Uw naam',
    placeholder_name: 'Jan Jansen',
    field_email: 'Uw e-mail',
    field_topic: 'Categorie',
    field_subject: 'Onderwerp',
    placeholder_subject: 'In een paar woorden…',
    field_message: 'Uw bericht',
    placeholder_message: 'Licht uw vraag toe (minimaal 50 tekens)…',
    help_message: 'Minimaal 50 tekens, maximaal 5000.',
    topic_support: 'Gebruikersondersteuning',
    topic_press: 'Pers en media',
    topic_partnerships: 'Partnerschappen',
    error_name: 'Voer uw naam in (minimaal 2 tekens).',
    error_email: 'Voer een geldig e-mailadres in.',
    error_subject: 'Het onderwerp moet minstens 3 tekens bevatten.',
    error_message_short: 'Uw bericht moet minstens 50 tekens bevatten.',
    error_send:
      'Er is een fout opgetreden bij het verzenden. Probeer het zo meteen opnieuw.',
    error_network: 'Netwerkfout. Controleer uw verbinding.',
    error_title: 'Verzenden niet mogelijk',
    success_title: 'Bericht verzonden',
    success_message:
      'Bedankt voor uw bericht. Wij antwoorden binnen 48 werkuren.',
    submit: 'Bericht verzenden',
    submit_loading: 'Verzenden bezig…',
    gdpr_notice:
      'Door dit formulier te verzenden, stemt u ermee in dat CarPIQ uw gegevens uitsluitend verwerkt om u te antwoorden. Geen marketinggebruik, geen doorverkoop.',
    coordinates: {
      section_title: 'Contactgegevens',
      email_general: 'Algemene e-mail',
      email_press: 'Pers',
      email_partnerships: 'Partnerschappen',
      response_label: 'Reactietijd',
      response_value: 'Gemiddeld binnen 48 werkuren',
      location_label: 'Locatie',
      location_value: 'Zwitserland (regio Genfermeer)',
    },
  },
  legal: {
    hero: {
      title: 'Juridische informatie en privacy',
      subtitle:
        'Juridische informatie, privacybeleid, algemene voorwaarden en cookiebeheer.',
    },
    nav: {
      mentions: 'Juridische informatie',
      privacy: 'Privacy',
      cgu: 'Gebruiksvoorwaarden',
      cookies: 'Cookies',
    },
    mentions: {
      section_title: 'Juridische informatie',
      editor_title: 'Uitgever van de website',
      editor_body:
        'De website CarPIQ wordt uitgegeven door Jérémie Blard, oprichter, gevestigd in Zwitserland (regio Genfermeer). Contact: contact@carpiq.eu.',
      hosting_title: 'Hosting',
      hosting_body:
        'De website wordt gehost door Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, VS. Meer informatie op vercel.com.',
      ip_title: 'Intellectueel eigendom',
      ip_body:
        'De volledige inhoud van de website (teksten, methodologie, illustraties, broncode) is auteursrechtelijk beschermd. Elke reproductie zonder toestemming is verboden.',
    },
    privacy: {
      section_title: 'Privacybeleid',
      intro:
        'CarPIQ leeft de Algemene Verordening Gegevensbescherming (AVG) en de Zwitserse wet op de gegevensbescherming na. Wij verzamelen uitsluitend de gegevens die strikt noodzakelijk zijn voor de werking van de dienst.',
      data_collected_title: 'Verzamelde gegevens',
      data_collected_body:
        'Wanneer u CarPIQ gebruikt, verzamelen wij: (1) de antwoorden die u in de vragenlijsten geeft (budget, kilometrage enz.) — uitsluitend opgeslagen in uw browser, nooit op onze servers zonder uw toestemming; (2) uw e-mailadres als u een account aanmaakt; (3) anonieme navigatiestatistieken (bezochte pagina\u2019s, duur).',
      no_sale_title: 'Geen verkoop van gegevens',
      no_sale_body:
        'CarPIQ verkoopt, verhuurt of deelt uw persoonsgegevens niet met derden voor commerciële doeleinden. Geen gerichte reclame. Geen retargeting.',
      rights_title: 'Uw rechten',
      rights_body:
        'Conform de AVG heeft u recht op inzage, rectificatie, wissing, beperking, overdraagbaarheid en bezwaar met betrekking tot uw persoonsgegevens. Om deze rechten uit te oefenen: contact@carpiq.eu.',
      retention_title: 'Bewaartermijn',
      retention_body:
        'Via het contactformulier verzonden berichten worden maximaal 24 maanden bewaard. Inactieve gebruikersaccounts worden na 36 maanden zonder aanmelding verwijderd.',
    },
    cgu: {
      section_title: 'Algemene gebruiksvoorwaarden',
      intro:
        'Het gebruik van CarPIQ is gratis en onderworpen aan de onderstaande voorwaarden. Door de website te bezoeken, aanvaardt u deze voorwaarden.',
      service_title: 'Aard van de dienst',
      service_body:
        'CarPIQ levert een raming van de totale eigendomskosten (TCO) van een voertuig ter informatie. De resultaten zijn gebaseerd op openbare bronnen en op in de methodologie toegelichte aannames. Ze vormen geen financieel of persoonlijk aankoopadvies.',
      liability_title: 'Beperking van aansprakelijkheid',
      liability_body:
        'CarPIQ kan niet aansprakelijk worden gesteld voor aankoopbeslissingen op basis van de geleverde analyses. Prijzen, belastingen en kosten veranderen: het is aan de gebruiker om de gegevens bij de primaire bronnen te controleren vóór elke financiële verbintenis.',
      conduct_title: 'Aanvaardbaar gedrag',
      conduct_body:
        'Geautomatiseerde toegang (scraping, bots) tot de website is verboden zonder voorafgaande toestemming. Pogingen tot overbelasting, inbraak of misbruik leiden tot een onmiddellijke blokkering.',
    },
    cookies: {
      section_title: 'Cookiebeleid',
      intro:
        'CarPIQ gebruikt een beperkt aantal cookies om de werking van de website te verzekeren en het gebruik ervan anoniem te meten.',
      essential_title: 'Essentiële cookies',
      essential_body:
        'Deze cookies zijn noodzakelijk voor de werking van de website (taalvoorkeur, sessiepersistentie). Ze kunnen niet worden uitgeschakeld.',
      analytics_title: 'Analytische cookies (optioneel)',
      analytics_body:
        'Met uw toestemming gebruiken wij Plausible Analytics en Mixpanel om te begrijpen hoe de website wordt gebruikt (populaire pagina\u2019s, voltooiingspercentages). Deze tools gebruiken geen persoonlijke identificatoren en volgen uw activiteiten op andere websites niet.',
      optout_title: 'Weigering en intrekking van toestemming',
      optout_body:
        'U kunt uw toestemming voor analytische cookies op elk moment weigeren of intrekken via de instellingen van uw browser of door contact met ons op te nemen: contact@carpiq.eu.',
    },
    last_updated: 'Laatst bijgewerkt: ',
  },
  glossary: {
    hero: {
      title: 'Auto-glossarium',
      subtitle:
        'De 15 essentiële begrippen om de werkelijke kosten van een auto in Europa te begrijpen.',
    },
    nav_label: 'Navigeren per letter',
    entries: {
      tco: {
        title: 'TCO — Totale eigendomskosten',
        body: 'De TCO (Total Cost of Ownership) is de som van alle uitgaven rond het bezit van een voertuig gedurende zijn gebruiksduur: aankoopprijs, afschrijving, brandstof of energie, verzekering, onderhoud en belastingen. Het is de centrale indicator van CarPIQ, uitgedrukt in euro per maand om de vergelijking tussen modellen te vergemakkelijken. Hij toont regelmatig aan dat de goedkoopste auto bij aankoop niet de goedkoopste is in gebruik.',
      },
      depreciation: {
        title: 'Afschrijving',
        body: 'Waardevermindering van een voertuig in de loop van de tijd. In de eerste jaren doorgaans de grootste post van de TCO: een nieuwe auto kan al in het eerste jaar 20-30 % van zijn waarde verliezen en stabiliseert daarna op een dalende curve. De afschrijving hangt af van het model, de nationale markt, het kilometrage en de staat. CarPIQ modelleert deze curve in stappen op 1, 2, 5, 7 en 10 jaar op basis van gecertificeerde wederverkoopgegevens.',
      },
      wltp: {
        title: 'WLTP',
        body: 'Worldwide Harmonised Light Vehicles Test Procedure. Europese homologatienorm om het verbruik en de CO₂-uitstoot van lichte voertuigen te meten, van kracht sinds 2017. Representatiever dan de oude NEDC-norm, maar blijft onderschat ten opzichte van het werkelijke verbruik (gemiddeld 15-25 % eronder). CarPIQ gebruikt voor zijn berekeningen het Spritmonitor-verbruik (werkelijke gebruikers) in plaats van WLTP.',
      },
      spritmonitor: {
        title: 'Spritmonitor',
        body: 'Duits platform waar meer dan 3 miljoen Europese automobilisten hun werkelijke verbruik invoeren. Referentiebron voor CarPIQ: het weerspiegelt het werkelijke gebruik in de praktijk, Europees klimaat inbegrepen, anders dan WLTP dat in het laboratorium wordt gemeten. Spritmonitor maakt het mogelijk de verschillen tussen fabrikanten en aandrijvingen onder werkelijke rijomstandigheden vast te leggen.',
      },
      adac: {
        title: 'ADAC',
        body: 'Allgemeiner Deutscher Automobil-Club. Grootste automobielclub van Europa (21 miljoen leden). Publiceert jaarlijks de ADAC Cost Calculator, Europese referentie voor onderhoudskosten per merk, model en categorie. CarPIQ gebruikt deze gegevens om onderhoud en reparaties te ramen, aangepast aan de leeftijd en het cumulatieve kilometrage van het voertuig.',
      },
      bev: {
        title: 'BEV — 100 % elektrisch voertuig',
        body: 'Battery Electric Vehicle. Voertuig dat uitsluitend wordt aangedreven door een elektromotor, gevoed door een via het net of een laadpaal oplaadbare batterij. Geen verbrandingsmotor, geen directe CO₂-uitstoot. Gebruikskosten doorgaans lager dan bij benzine/diesel (brandstof, onderhoud), maar hogere aankoopprijs en soms sterkere afschrijving. Voorbeelden: Renault 5 E-Tech, Tesla Model Y, Volkswagen ID.4.',
      },
      phev: {
        title: 'PHEV — Plug-in hybride voertuig',
        body: 'Plug-in Hybrid Electric Vehicle. Combinatie van een verbrandingsmotor en een elektromotor met een via het net oplaadbare batterij (typische elektrische actieradius: 40-80 km). Maakt 100 % elektrisch rijden op korte ritten en benzine/diesel op lange ritten mogelijk. Het nut hangt sterk af van het werkelijke gebruik: een nooit opgeladen PHEV verbruikt door het extra batterijgewicht meer dan een vergelijkbare benzine/diesel.',
      },
      hev: {
        title: 'HEV — Hybride voertuig (niet oplaadbaar)',
        body: 'Hybrid Electric Vehicle. Klassieke hybride: verbrandingsmotor als hoofdaandrijving, ondersteund door een elektromotor die wordt gevoed door een kleine batterij, opgeladen via energierecuperatie bij het remmen. Geen laadaansluiting. Verminderd verbruik (15-25 %) ten opzichte van een vergelijkbare benzine/diesel, vooral in de stad. Voorbeelden: Toyota Yaris Hybrid, Honda Jazz e:HEV.',
      },
      mhev: {
        title: 'MHEV — Milde hybride',
        body: 'Mild Hybrid Electric Vehicle. 48V-systeem dat een verbrandingsmotor ondersteunt zonder zuiver elektrisch te kunnen rijden. Vermindert het verbruik licht (5-10 %) in de stad en vergemakkelijkt het wegrijden. Vaak aanwezig als instapoptie op moderne benzine-/dieselvoertuigen.',
      },
      body_type: {
        title: 'Carrosserievorm',
        body: 'Morfologisch type van een voertuig, bepalend voor zijn silhouet en typische gebruik. Hoofdcategorieën: stadsauto (compact, stedelijk), sedan (3 volumes, lange afstanden), stationwagen (laadruimte), SUV (verhoogd, veelzijdig), MPV (modulair interieur, gezinsgericht), coupé (sportief, 2 deuren). De carrosserievorm beïnvloedt rechtstreeks het comfort, het verbruik en de prijs.',
      },
      segment: {
        title: 'Segment',
        body: 'Europese classificatie van voertuigen naar grootte en positionering, van A (microauto, bv. Fiat 500) tot F (grote premium tourer, bv. Mercedes S-Klasse), met subsegmenten J (SUV) en M (MPV). Maakt een coherente vergelijking tussen concurrenten mogelijk. CarPIQ gebruikt de segmenten om relevante alternatieven voor een bepaald model voor te stellen.',
      },
      malus: {
        title: 'Ecologische malus',
        body: 'Belasting bij aankoop of inschrijving voor de meest CO₂-uitstotende voertuigen. Het tarief verschilt per land: in Frankrijk begint de malus 2026 bij 113 g CO₂/km en kan voor de meest vervuilende voertuigen 60.000 € overschrijden. In Zwitserland bestaat hij in de vorm van een kantonnale motorrijtuigenbelasting. Deze belasting weegt op de TCO en bevoordeelt zuinige aandrijvingen.',
      },
      bonus: {
        title: 'Ecologische bonus',
        body: 'Financiële steun bij aankoop van emissiearme voertuigen, voornamelijk nieuwe BEV en soms PHEV of jonge tweedehands. Bedragen en voorwaarden variëren per land en jaar: in Frankrijk kan de BEV-bonus 2026 oplopen tot 4.000 €. In Zwitserland bestaat hij niet op federaal niveau, maar sommige kantons bieden steun. Af te trekken van de aankoopprijs om de werkelijke kosten van een voertuig te beoordelen.',
      },
      ice: {
        title: 'ICE — Verbrandingsmotor',
        body: 'Internal Combustion Engine. Verwijst naar de klassieke verbrandingsaandrijvingen (benzine, diesel). Vormt nog de meerderheid van het Europese wagenpark, maar zijn marktaandeel in de nieuwverkoop daalt ten gunste van geëlektrificeerde aandrijvingen. Gebruikskosten sterk afhankelijk van de brandstofprijs. CarPIQ behandelt benzine en diesel apart vanwege hun prijs- en belastingverschillen.',
      },
      monthly_cost: {
        title: 'Maandelijkse totale kosten',
        body: 'Samenvattende indicator in euro per maand, verkregen door de over een bepaalde bezitsduur (typisch 5 jaar) verwachte totale TCO te delen door het aantal maanden. Maakt een onmiddellijke lezing van de kosten en een directe vergelijking met een krediet of lease mogelijk. Niet te verwarren met de kredietaflossing, die alleen de aankoop dekt en niet de gebruikskosten.',
      },
    },
  },
  tokens: {
    title: 'Design Tokens CarPIQ V2',
    intro: 'Visuele referentie van de in global.css gedefinieerde tokens',
    primary_colors: 'Primaire kleuren',
    semantic_colors: 'Semantische kleuren',
    typography: 'Typografie',
    typography_display: 'Display (Playfair Display)',
    typography_body: 'Body (DM Sans)',
    typography_sample_brand: 'CarPIQ',
    typography_sample_h1: 'Vergelijker',
    typography_sample_h2: 'Autovergelijker',
    typography_sample_h3: 'Welke auto kopen?',
    typography_sample_body:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    buttons_prototype: 'Buttons (prototypes — herontwerp Fase 2)',
    button_primary_teal: 'Primair teal',
    button_accent_amber: 'Accent amber',
    button_secondary: 'Secundair',
    button_tertiary: 'Tertiaire link',
    teal_label: 'Teal (primair)',
    amber_label: 'Amber (accent)',
    back_home: 'Terug naar home',
  },
  components: {
    title: 'Atomaire componenten',
    intro:
      'Visuele referentie van de 5 atomaire componenten van Fase 2: Button, Input, Badge, Icon, Card.',
    variants: 'Varianten',
    sizes: 'Maten',
    states: 'Toestanden',
    with_icons: 'Met iconen',
    full_width: 'Volledige breedte',
    paddings: 'Paddings',
    catalog: 'Catalogus',
    section_button: 'Button',
    section_button_desc:
      '3 varianten × 3 maten + toestanden disabled / loading + iconen.',
    section_input: 'Input',
    section_input_desc:
      'Tekst- of selectveld met label, hulp, foutstatus.',
    section_badge: 'Badge',
    section_badge_desc:
      '6 semantische varianten × 2 maten. Optioneel icoon.',
    section_icon: 'Icon',
    section_icon_desc_pre: 'Lichte wrapper rond lucide-vue-next.',
    section_icon_desc_post: 'gemapte iconen.',
    section_card: 'Card',
    section_card_desc: '3 varianten × 4 paddings. Statische component.',
    button_primary: 'Primair',
    button_secondary: 'Secundair',
    button_ghost: 'Ghost',
    button_small: 'Small',
    button_medium: 'Medium (standaard)',
    button_large: 'Large',
    button_normal: 'Normaal',
    button_disabled: 'Uitgeschakeld',
    button_loading: 'Laden…',
    button_next: 'Volgende',
    button_prev: 'Vorige',
    button_validate: 'Bevestigen',
    button_close: 'Sluiten',
    button_fullwidth: 'Button volledige breedte',
    input_email_label: 'E-mailadres',
    input_email_help: 'Wij delen uw e-mail nooit.',
    input_budget_label: 'Maandbudget (€)',
    input_budget_help: 'Maximaal aanvaardbare maandaflossing.',
    input_country_label: 'Land',
    input_country_placeholder: '— Selecteren —',
    input_email_error: 'Ongeldig e-mailformaat.',
    input_disabled_label: 'Uitgeschakeld veld',
    input_disabled_value: 'Vaste waarde',
    input_ref_label: 'Referentie',
    input_ref_help: 'Alleen-lezen.',
    badge_default: 'Default',
    badge_recommended: 'Aanbevolen',
    badge_new: 'Nieuw',
    badge_validated: 'Bevestigd',
    badge_warning: 'Let op',
    badge_error: 'Fout',
    badge_small: 'Small',
    badge_medium: 'Medium',
    badge_electric: 'Elektrisch',
    badge_petrol: 'Benzine',
    badge_verified: 'Geverifieerd',
    badge_info: 'Info',
    card_default_title: 'Default',
    card_default_desc: 'Lichte rand + subtiele schaduw. Gangbaar gebruik.',
    card_elevated_title: 'Elevated',
    card_elevated_desc:
      'Sterkere schaduw. Prominente cards (hero, resultaat).',
    card_outlined_title: 'Outlined',
    card_outlined_desc: 'Alleen rand, geen schaduw. Discreter.',
    card_padding_none: 'padding="none"',
    card_padding_sm: 'padding="sm" (16px)',
    card_padding_md: 'padding="md" (24px, standaard)',
    card_padding_lg: 'padding="lg" (32px)',
    footer_label: 'CarPIQ V2 — Atomaire componenten',
  },
  countries: {
    fr: 'Frankrijk',
    be: 'België',
    ch: 'Zwitserland',
    de: 'Duitsland',
    nl: 'Nederland',
    it: 'Italië',
    es: 'Spanje',
  },
  footer: {
    methodology: 'Methodologie',
    about: 'Over ons',
    contact: 'Contact',
    legal: 'Juridische informatie',
    privacy: 'Privacy',
    glossary: 'Glossarium',
    copyright: 'CarPIQ — Onafhankelijke Europese autovergelijker',
    no_ads:
      'Geen reclame, geen commercieel partnerschap, geen commissie.',
  },
};
export default nl;
