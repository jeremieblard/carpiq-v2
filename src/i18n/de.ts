/**
 * de.ts — Deutsches Wörterbuch (DE).
 *
 * Übersetzung des FR-Wörterbuchs (Quelle der Wahrheit). Struktur und Schlüssel
 * IDENTISCH zu fr.ts (sonst meckert TypeScript).
 *
 * ⚠️ À RELIRE PAR UN NATIF avant lancement : sections legal.* (DSGVO/Recht),
 * methodology.*, about.* (bio fondateur) et marketing institutionnel.
 * Termes techniques conservés : TCO, WLTP, BEV/PHEV/HEV/MHEV/ICE, ADAC,
 * Spritmonitor, IMD, Innosuisse, Plausible, Mixpanel, Vercel.
 */
const de = {
  common: {
    site_name: 'CarPIQ',
    tagline: 'Unabhängiger europäischer Auto-Vergleich',
    tagline_short: 'Europäischer Auto-Vergleich',
    skip_to_content: 'Zum Hauptinhalt springen',
  },
  consent: {
    message: 'CarPIQ verwendet Cookies und erhebt Daten, um Ihr Erlebnis zu verbessern.',
    essential: 'Essenzielle Cookies (immer aktiv)',
    analytics: 'Analyse und Produktverbesserung',
    b2b: 'Aggregierte Daten für B2B-Partner',
    reject: 'Alles ablehnen',
    customize: 'Auswahl speichern',
    accept: 'Alles akzeptieren',
    privacy_link: 'Datenschutzerklärung',
  },
  parcours: {
    class: {
      budget: 'Priorität',
      usage: 'Nutzung',
      vehicle: 'Fahrzeug',
      context: 'Kontext',
    },
    banner: {
      budget: 'Ihre Priorität',
      usage: 'Ihre Nutzung',
      vehicle: 'Ihr Fahrzeug',
      context: 'Ihr Kontext',
    },
    progress: {
      step: 'Schritt',
    },
    budget: {
      heading: 'Ihr Budget',
      hint: 'Der Kaufpreis des Fahrzeugs, neu oder jung. Wir berechnen anschließend die realen monatlichen Kosten über 5 Jahre.',
    },
    pref: {
      heading: 'Was ist Ihnen am wichtigsten?',
      cost: {
        title: 'Minimale Kosten',
        hint: 'Am günstigsten auf Dauer, alle Ausgaben inbegriffen.',
      },
      ratio: {
        title: 'Preis-Leistung',
        hint: 'Das beste Gleichgewicht aus Preis, Zuverlässigkeit und Ausstattung.',
      },
      premium: {
        title: 'Prestige',
        hint: 'Hochwertige Verarbeitung, Marke und Komfort.',
      },
      sport: {
        title: 'Fahrspaß',
        hint: 'Charakter, Dynamik und Emotion.',
      },
      eco: {
        title: 'Geringe Auswirkung',
        hint: 'Niedrige Emissionen und Energieeffizienz.',
      },
      family: {
        title: 'Familientauglichkeit',
        hint: 'Platz, Variabilität und Alltagssicherheit.',
      },
      idk: {
        title: 'Ich weiß es nicht',
        hint: 'Lassen Sie sich von ein paar einfachen Fragen leiten.',
      },
    },
    nv: {
      usage: {
        heading: 'Wie oft fahren Sie?',
        occasional: { title: 'Gelegentlich', hint: 'Wochenenden, Einkäufe' },
        regular: { title: 'Regelmäßig', hint: 'Weg zur Arbeit, Schule' },
        intensive: { title: 'Intensiv', hint: 'Vielfahrer, lange Strecken' },
      },
      archetype: {
        heading: 'Welcher Fahrzeugstil spricht Sie an?',
        hint: 'Wählen Sie 1 oder 2 Stile, die zu Ihnen passen.',
        limit: 'Sie haben das Limit von 2 Stilen erreicht.',
        sportif: { title: 'Sportlich', hint: 'Markante Linien, Fahrspaß' },
        elegant: { title: 'Elegant', hint: 'Edle Limousine, Raffinesse' },
        moderne: { title: 'Modern', hint: 'Futuristisch, elektrisch, High-Tech' },
        robuste: { title: 'Robust', hint: 'Imposanter SUV, Abenteuergeist' },
        epure: { title: 'Schlicht', hint: 'Nüchternes, funktionales Design' },
        pratique: { title: 'Praktisch', hint: 'Platz, Variabilität, Sicherheit' },
      },
      family: {
        heading: 'Wie viele Personen fahren üblicherweise mit Ihnen?',
        solo: { title: 'Allein oder zu zweit', hint: 'Durchschnittlich 2 Personen' },
        family: { title: 'Mit meiner Familie', hint: 'Kinder zu befördern (2-4 Personen)' },
        large: { title: 'Große Familie', hint: '5 Personen oder mehr' },
      },
      constraint: {
        heading: 'Haben Sie besondere Anforderungen?',
        hint: 'Optional — kreuzen Sie an, was zutrifft.',
        charging_socket: 'Garage mit Steckdose',
        bulky_cargo: 'Große Familie 4+',
        ecology: 'Ökologie ist mir wichtig',
        long_autonomy: 'Reichweite für lange Strecken',
      },
      axis: {
        statut: { prestige: 'Am prestigeträchtigsten', balanced: 'Ausgewogener Status', accessible: 'Am zugänglichsten' },
        innovation: { hightech: 'Am hightechsten', balanced: 'Ausgewogene Technik', conventional: 'Eher konventionell' },
        robustesse: { rugged: 'Am robustesten', balanced: 'Ausgewogen vielseitig', urban: 'Eher urban' },
        sobriete: { purest: 'Puristisches Design', balanced: 'Gut ausgewogen', expressive: 'Ausdrucksstärker' },
        praticite: { versatile: 'Am vielseitigsten', balanced: 'Gut ausgewogen', minimal: 'Minimalistischer' },
        eco: { min: 'Minimaler Fußabdruck', balanced: 'Guter ökologischer Kompromiss', accessible: 'Am erschwinglichsten' },
        family: { roomiest: 'Am geräumigsten', balanced: 'Ausgewogen für die Familie', compact: 'Kompakt und funktional' },
        sport: { sportiest: 'Am sportlichsten', balanced: 'Ausgewogen dynamisch', comfort: 'Komfort an erster Stelle' },
        mileage: { cheapest: 'Maximale Ersparnis pro km', balanced: 'Kompromiss Reichweite/Kosten', comfort: 'Komfort auf langer Strecke' },
        pt: {
          electric: 'Voll elektrisch', hybrid: 'Flexibler Hybrid', thermal: 'Bewährter Verbrenner',
          hybrid_eco: 'Sparsamer Hybrid', thermal_recent: 'Junger Verbrenner', thermal_proven: 'Bewährter Verbrenner',
        },
        budget: {
          small: 'Sparsam', mid: 'Ausgewogen', large: 'Komfortabel',
          eco_small: 'Kleines Öko-Budget', eco_mid: 'Mittleres Öko-Budget', eco_large: 'Großes Öko-Budget',
          family_small: 'Kleines Familienbudget', family_mid: 'Mittleres Familienbudget', family_large: 'Großes Familienbudget',
          sport_small: 'Kleines Sport-Budget', sport_mid: 'Mittleres Sport-Budget', sport_large: 'Großes Sport-Budget',
          mileage_small: 'Kleines rentables Budget', mileage_mid: 'Mittleres Kosten/Komfort', mileage_large: 'Großes Voll-Komfort',
        },
      },
      results: {
        heading: 'Hier sind 3 Optionen, die zu Ihrem Profil passen',
        subtitle_tpl: 'Basierend auf Ihren Antworten: 3 gleichwertige Optionen.',
        recommended: 'Unsere Empfehlung',
        per_month: '/Monat',
        all_inclusive: 'alles inklusive',
        choose: 'Zur Garage hinzufügen',
        empty: 'Keine Option in diesem Budget.',
        at_purchase: 'beim Kauf',
        cost_title: 'Ihre Kosten verstehen',
        view_listings: 'Angebote ansehen',
        view_detailed_label: 'Detaillierte Analyse ansehen',
        view_detailed_sub: 'Entdecken Sie den vollständigen Vergleich, alle Altersstufen und alle Antriebe.',
        modify: 'Meine Kriterien ändern',
      },
      cost: {
        perte_valeur: 'Wertverlust',
        energie: 'Energie',
        entretien_rep: 'Wartung und Reparaturen',
        assurance_taxes: 'Versicherung und Steuern',
      },
      reasoning: {
        answers_title: 'Ihre Antworten',
        rationale_title: 'Unsere Überlegung',
        rationale: 'Wir haben Ihre Nutzung, Ihr Profil und Ihr Budget kombiniert, um Ihnen drei ausgewogene Optionen vorzuschlagen.',
        cat_usage: 'Nutzung',
        cat_family: 'Familie',
        cat_constraint: 'Anforderung',
      },
    },
    km: {
      heading: 'Wie viele Kilometer pro Jahr?',
      u10: { title: 'Weniger als 10.000 km', hint: 'Gelegentliche Nutzung oder kurze Strecken.' },
      m20: { title: '10.000 bis 20.000 km', hint: 'Regelmäßige Nutzung, Weg zur Arbeit.' },
      m35: { title: '20.000 bis 35.000 km', hint: 'Vielfahrer, häufige lange Strecken.' },
      o35: { title: 'Mehr als 35.000 km', hint: 'Sehr intensive Nutzung.' },
    },
    trips: {
      heading: 'Welche Art von Strecken meistens?',
      short: { title: 'Kurz', hint: 'Stadt und Umgebung, weniger als 30 km.' },
      mixed: { title: 'Gemischt', hint: 'Eine Mischung aus Stadt und Landstraße.' },
      long: { title: 'Lang', hint: 'Oft auf der Autobahn, mehr als 80 km.' },
      vlong: { title: 'Sehr lang', hint: 'Regelmäßige große Fahrten, Langstrecke.' },
    },
    charging: {
      heading: 'Könnten Sie zu Hause laden?',
      no: { title: 'Nein', hint: 'Kein Ladepunkt verfügbar.' },
      maybe: { title: 'Vielleicht', hint: 'Denkbar, aber noch nicht vorhanden.' },
      socket: { title: 'Ja', hint: 'Steckdose oder Wallbox zu Hause vorhanden.' },
    },
    vehicle: {
      heading: 'Welche Fahrzeugart suchen Sie?',
      subtitle: 'Wählen Sie bis zu 2 Karosserieformen.',
      modifiers: 'Optionen',
      modifiers_hint: 'Optional — verfeinert die Suche.',
      limit: 'Sie haben das Limit von 2 Karosserieformen erreicht.',
      relationship: {
        heading: 'Für Sie ist Ihr Auto eher…',
        transport: 'Transport',
        plaisir: 'Vergnügen',
      },
    },
    body: {
      mini: 'Kleinstwagen',
      mini_hint: 'Sehr kompakt, ideal in der Stadt.',
      small: 'Kleinwagen',
      small_hint: 'Vielseitig und wendig.',
      compact: 'Kompaktklasse',
      compact_hint: 'Alltagslimousine, guter Kompromiss.',
      saloon: 'Limousine',
      saloon_hint: 'Geräumig, komfortabel auf der Straße.',
      executive: 'Oberklasse-Reiselimousine',
      executive_hint: 'Hochwertig, lange Strecken.',
      coupe: 'Coupé / Sportwagen',
      coupe_hint: 'Flache Linie, dynamische Ausrichtung.',
    },
    bodytype: {
      citadine:     { title: 'Kleinwagen',        hint: 'Kompakt, wendig, ideal in der Stadt.' },
      compact:      { title: 'Kompaktklasse',     hint: 'Vielseitig, Gleichgewicht Stadt/Land.' },
      berline:      { title: 'Limousine',         hint: 'Geschlossener Kofferraum, Komfort auf der Straße.' },
      break:        { title: 'Kombi',             hint: 'Langer Kofferraum, maximales Ladevolumen.' },
      suv_urbain:   { title: 'Stadt-SUV',         hint: 'Erhöhte Sitzposition, kompakte Größe.' },
      suv_familial: { title: 'Familien-SUV',      hint: 'Erhöhte Sitzposition, Platz für die Familie.' },
      coupe:        { title: 'Coupé / Sportwagen', hint: 'Flache Linie, dynamische Ausrichtung.' },
      monospace:    { title: 'Van',               hint: 'Maximale Variabilität, 5-7 Sitze.' },
    },
    mod: {
      suv: 'SUV-Version',
      suv_hint: 'Erhöhte Sitzposition.',
      break: 'Kombi-Version',
      break_hint: 'Verlängerter Kofferraum, mehr Ladung.',
      awd: 'Allradantrieb',
      awd_hint: 'Vierradantrieb, nützlich bei schwierigen Bedingungen.',
    },
    urban: {
      heading: 'Wo fahren Sie hauptsächlich?',
      city: { title: 'In der Stadt', hint: 'Städtisches Gebiet, kurze und häufige Strecken.' },
      rural: { title: 'Auf dem Land', hint: 'Ländliches Gebiet, mehr Landstraße.' },
    },
    age: {
      heading: 'Ihre Altersgruppe',
      u22: { title: '18-21 Jahre' },
      u26: { title: '22-25 Jahre' },
      u30: { title: '26-29 Jahre' },
      '30': { title: '30-39 Jahre' },
      '40': { title: '40-44 Jahre' },
      '45': { title: '45-59 Jahre' },
      '60': { title: '60-69 Jahre' },
      '70': { title: '70 Jahre und älter' },
    },
    dept: {
      heading: 'Ihr Bezirk (optional)',
      hint: 'Verfeinert die Berechnung (Versicherung, Winterbedingungen für Elektro).',
      invalid: 'Bezirkscode nicht erkannt — die Berechnung verwendet einen nationalen Durchschnitt.',
    },
    // Herkunftspraeferenz Hersteller (Klasse 4 Kontext, optional)
    origin: {
      heading: 'Ihre bevorzugte Markenherkunft',
      hint: 'Optional',
      fr: 'Frankreich',
      de: 'Deutschland',
      it: 'Italien',
      se: 'Schweden',
      es: 'Spanien',
      gb: 'Vereinigtes Königreich',
      jp: 'Japan',
      kr: 'Südkorea',
      us: 'USA',
      cn: 'China',
      relaxed_note: 'Kein Fahrzeug aus dem/den gewählten Land/Ländern passt zu Ihren übrigen Kriterien — hier die nächstgelegenen Optionen.',
    },
    bev: {
      range_note: 'Für Langstreckennutzung wurden Elektrofahrzeuge mit geringer Reichweite ausgeschlossen.',
    },
    country: {
      heading: 'Ihr Land',
      hint: 'Bestimmt Steuern, Förderungen und Referenzmarkt.',
      ch: 'Schweiz',
      fr: 'Frankreich',
      de: 'Deutschland',
      be: 'Belgien',
      nl: 'Niederlande',
      it: 'Italien',
      es: 'Spanien',
    },
    region: {
      heading: 'Ihre Region',
      hint: 'Verfeinert Versicherung und lokale Bedingungen.',
      placeholder: 'Auswählen…',
      fr_invalid: 'Bezirkscode nicht erkannt.',
    },
    geo: {
      label: 'Mein Land automatisch erkennen',
      detecting: 'Erkennung läuft…',
      detected: 'Sie sind in: {country}',
      confirm: 'Sind Sie in {country}?',
      yes: 'Ja',
      no: 'Nein',
      unavailable: 'Erkennung nicht verfügbar — wählen Sie Ihr Land manuell.',
    },
    why: {
      label: 'Warum diese Fragen?',
      budget: 'Ihr Budget steuert die Fahrzeugauswahl. Die Priorität (Kosten, Vergnügen, Familie…) entscheidet zwischen gleichwertigen Modellen und beeinflusst die gewählte Marke.',
      usage: 'Kilometerleistung, Streckenart und Lademöglichkeit bestimmen den günstigsten Antrieb für Ihren Fall. Ein Elektroauto ohne Steckdose zu Hause kostet mehr als ein Benziner bei hohem Verbrauch.',
      vehicle: 'Die Karosserieform filtert die zu Ihrer Nutzung passenden Modelle. Die Optionen (SUV, Kombi, Allrad) verfeinern die Suche weiter.',
      context: 'Land und Region beeinflussen Steuern, Energiepreise und Versicherungskosten. Das Alter des Fahrers wirkt sich stark auf die Versicherungsprämie aus.',
    },
    nav: {
      prev: 'Zurück',
      next: 'Weiter',
      submit: 'Meine Empfehlung ansehen',
      submitting: 'Berechnung läuft…',
    },
    segment: {
      mini: 'Kleinwagen',
      small: 'Kompaktklasse',
      compact: 'Kompaktklasse',
      saloon: 'Limousine',
      executive: 'Reiselimousine',
      coupe_sport: 'Sportcoupé',
      mono: 'Van',
      compact_break: 'Kompaktkombi',
      saloon_break: 'Kombi',
      suv_urban: 'Stadt-SUV',
      suv_compact: 'Kompakt-SUV',
      suv_family: 'Familien-SUV',
      suv_large: 'Großer SUV',
    },
    result: {
      best_option: 'IHRE BESTE OPTION',
      per_month: '/ Monat',
      all_inclusive: 'alles inklusive',
      see_details: 'Details ansehen →',
      modify_criteria: 'Meine Kriterien ändern',
      add_to_garage: 'Zur Garage hinzufügen',
      see_alternatives_tpl: '{n} Alternativen ansehen',
      hide_alternatives: 'Einklappen',
      compare_with: 'Mit anderem vergleichen',
      purchase_price: 'Kaufpreis',
      age_new: 'Neu',
      age_2: '2 Jahre',
      age_5: '5 Jahre',
      age_7: '7 Jahre',
      age_10: '10 Jahre',
      strict_badge: 'Erfüllt alle Ihre Kriterien',
      no_match_title_tpl: 'Kein {requestedSeg} erfüllt Ihre Kriterien bei {budget}',
      no_match_alternative_tpl: 'Das ist ein {actualSeg}, kein {requestedSeg}',
      no_match_advice: 'Erhöhen Sie Ihr Budget, prüfen Sie ein anderes Alter oder erweitern Sie Ihre Kriterien.',
      age_comparator_title: 'Gleiches Budget, verschiedene Altersstufen',
      age_comparator_subtitle: 'So viel ermöglicht Ihr Budget je nach Fahrzeugalter',
      age_col_new: 'NEU',
      age_col_2: '2 JAHRE GEBRAUCHT',
      age_col_5: '5 JAHRE GEBRAUCHT',
      age_col_7: '7 JAHRE GEBRAUCHT',
      age_col_10: '10 JAHRE GEBRAUCHT',
      recommended_badge: 'EMPFOHLEN',
      no_match: 'Kein Fahrzeug in diesem Alter innerhalb Ihres Budgets verfügbar',
      scroll_hint: '→ wischen, um alle Altersstufen zu sehen',
      why_title: 'Warum diese Empfehlung',
      why_synthesis: 'Die optimale Wahl für Ihr Budget und Ihr Profil.',
      why_savings:
        'Mit Ihrem Profil ({pref}) bietet der Antrieb {pt} das beste ' +
        'Gesamtkosten-Verhältnis. Sie sparen {savings}/Monat gegenüber einem ' +
        'vergleichbaren Benziner. Diese Empfehlung berücksichtigt Ihre ' +
        'Kilometerleistung, Streckenart und die geltenden steuerlichen Anreize.',
      why_overpay:
        'Mit Ihrem Profil ({pref}) bleibt der Antrieb {pt} relevant, ' +
        'trotz Mehrkosten von rund {savings}/Monat gegenüber Benzin. ' +
        'Diese Mehrkosten werden durch Vorteile bei Reichweite, Fahrgefühl oder ' +
        'Umwelt je nach Ihren angegebenen Prioritäten ausgeglichen.',
      why_closing:
        'Erkunden Sie die Altersstufen oben, um die Auswirkung auf das ' +
        'empfohlene Fahrzeug zu sehen, oder lesen Sie die Kostenaufstellung unten.',
      alternatives_title: 'Weitere relevante Optionen',
      alternatives_subtitle: 'Nach Ihren Kriterien sind auch diese Fahrzeuge gute Optionen',
      delta_more: '+ {amount}/Monat',
      delta_less: '− {amount}/Monat',
      reason_more: 'Wechseln Sie zu {pt} für {amount}/Monat mehr',
      reason_less: 'Sparen Sie {amount}/Monat mit {pt}',
      reason_equal: 'Gleiche Kosten mit {pt}',
      details_monthly: 'Aufschlüsselung der Monatskosten',
      details_pt_compare: 'Vergleich nach Antrieb',
      details_methodology: 'Angewandte Methodik',
      details_sources: 'Datenquellen',
      details_methodology_soon:
        'Die detaillierte Beschreibung der CarPIQ-Methodik ' +
        '(Berechnungen, Annahmen, Umfang der enthaltenen Kosten) wird in Kürze veröffentlicht.',
      details_sources_soon:
        'Die Datenquellen (Listenpreise, Wertverlustkurven, ' +
        'Versicherungstabellen, Wartungsstatistiken) werden in Kürze ausführlich dargestellt.',
      comparison_title: 'Vergleich nach Antrieb',
      breakdown_title: 'Aufschlüsselung der Monatskosten',
      col_pt: 'Antrieb',
      col_entry: 'Einstiegspreis',
      col_monthly: 'Monatskosten',
      tag: 'Empfohlen',
      depr5: 'Wertverlust über 5 Jahre',
      energy: 'Energie / Jahr',
      maint: 'Wartung / Jahr',
      rep: 'Reparaturen / Jahr',
      monthly_total: 'Monatskosten gesamt',
      question_tpl: 'Was können Sie für {budget} kaufen?',
      question_subtitle:
        'Neu, 2, 5, 7 oder 10 Jahre: unterschiedliche Autos für dasselbe Budget.',
      reset_view: 'Zurück zum besten Budget',
      shift_prev: 'Vorheriges Alter',
      shift_next: 'Nächstes Alter',
      age_new_long: 'neu',
      age_2_long: '2 Jahre gebraucht',
      age_5_long: '5 Jahre gebraucht',
      age_7_long: '7 Jahre gebraucht',
      age_10_long: '10 Jahre gebraucht',
      best_budget_tag: 'BESTE MONATSKOSTEN',
      best_budget_badge: 'Erfüllt alle Ihre Kriterien',
      tag_best_budget: 'BESTES BUDGET',
      tag_same_category: 'Gleiche Kategorie',
      tag_same_model_lower_price: 'Gleiches Modell — reduzierter Preis',
      tag_segment_upgrade: '✓ Mehr Auto — höheres Segment',
      tag_more_car: '✓ Mehr Auto für Ihr Budget',
      investment_label: 'Investition',
      out_of_strict_budget_label: 'über striktem Budget',
      out_of_strict_budget_intro: 'Über striktem Budget — nächstgelegene verfügbar:',
      save_per_month_vs_new: '{amount}/Monat gegenüber neu',
      save_total_vs_new: '−{amount} gespart gegenüber neu',
      also_top_in_tpl: 'Auch top bei: {ages}',
      new_ref_tpl: '(neu {price})',
      column_empty: 'Kein Fahrzeug in diesem Budget für dieses Alter verfügbar.',
      pt_group: {
        electric: 'Elektrisch',
        hybrid: 'Hybrid',
        thermal: 'Verbrenner',
      },
      arg: {
        electric_1: 'Keine direkten Emissionen',
        electric_2: 'Laden zu Hause möglich',
        hybrid_1: 'Kein Laden nötig',
        hybrid_2: 'Geringerer Verbrauch in der Stadt',
        thermal_1: 'Dichtes Tankstellennetz',
        thermal_2: 'Keine Ladeeinschränkung',
      },
    },
    pt: {
      ice: 'Benzin',
      hev: 'Hybrid',
      phev: 'Plug-in-Hybrid',
      bev: 'Elektrisch',
      die: 'Diesel',
    },
    error: 'Die Berechnung ist fehlgeschlagen. Bitte versuchen Sie es gleich erneut.',
  },
  meta: {
    home_title: 'CarPIQ: unabhängiger europäischer Auto-Vergleich',
    home_description:
      'Berechnen Sie die realen Monatskosten eines Autos in 3 Minuten. Transparente Methodik, ohne Werbung, ohne kommerzielle Verzerrung. 7 europäische Länder.',
    methodology_title:
      'CarPIQ-Methodik: So berechnen wir die TCO von Autos',
    methodology_description:
      'Entdecken Sie unsere transparente Methodik: Datenquellen, TCO-Algorithmen, akademische Validierung mit IMD. Ein rigoroser Ansatz für fundierte Entscheidungen.',
    about_title: 'Über CarPIQ: wer wir sind',
    about_description:
      'Entdecken Sie die Geschichte und das Team hinter CarPIQ, dem unabhängigen europäischen Auto-Vergleich. Vision, Werte, Gründer.',
    contact_title: 'CarPIQ Kontakt',
    contact_description:
      'Kontaktieren Sie das CarPIQ-Team: Nutzersupport, Presse, Partnerschaften. Antwort innerhalb von 48 Werkstunden.',
    legal_title: 'Impressum und Datenschutz | CarPIQ',
    legal_description:
      'Impressum, Datenschutzerklärung, allgemeine Geschäftsbedingungen und Cookie-Verwaltung von CarPIQ.',
    glossary_title: 'CarPIQ Auto-Glossar: TCO, Wertverlust, WLTP…',
    glossary_description:
      'Alle Schlüsselbegriffe, um die wahren Kosten eines Autos in Europa zu verstehen: TCO, Wertverlust, WLTP, Bonus/Malus, BEV, PHEV, Segmente und Karosserieformen.',
    parcours_title: 'Finden Sie Ihr ideales Auto | CarPIQ',
    parcours_description:
      'Beantworten Sie ein paar Fragen und entdecken Sie den Antrieb und das Fahrzeug mit den besten Monatskosten für Ihre Nutzung. Ohne Werbung, ohne Verzerrung.',
  },
  nav: {
    home: 'Startseite',
    methodology: 'Methodik',
    about: 'Über uns',
    glossary: 'Glossar',
    contact: 'Kontakt',
    tokens: 'Design Tokens',
    components: 'Komponenten',
    open_menu: 'Menü öffnen',
    close_menu: 'Menü schließen',
  },
  language: {
    label: 'Sprache',
    current: 'Deutsch',
    switch_to: 'Sprache wechseln',
    fr: 'Französisch',
    en: 'Englisch',
  },
  home: {
    hero: {
      title: 'Finden Sie Ihr Auto.',
      subtitle: 'Reale, persönliche Kosten.',
      image_alt:
        'Panoramablick auf eine europäische Straße mit Autos, der die Autowahl veranschaulicht',
    },
    intro: {
      heading: 'Ein Auto zu wählen ist zum Kopfzerbrechen geworden.',
      questions: 'Elektrisch oder hybrid? Neu oder gebraucht?',
      promise: 'CarPIQ gibt Ihnen DIE Antwort:',
      point_1:
        'Modelle, die wirklich zu Ihren Bedürfnissen passen, mit den niedrigsten Gesamtkosten für Ihre Nutzung.',
      point_2:
        'Vergleichen Sie die realen Kosten Ihres aktuellen Autos mit denen Ihres nächsten.',
      point_3:
        'Einzigartige Datenbank mit der genauesten Gesamtkosten-Schätzung des europäischen Marktes.',
    },
    ctas: {
      question: 'Was möchten Sie tun?',
      find: {
        title: 'Mein künftiges Auto finden',
        description:
          'Persönliche Analyse nach Ihrem Budget und Ihren Bedürfnissen',
        duration: '~3 Minuten',
        button: 'Starten',
        image_alt:
          'Illustration eines Autohauses mit mehreren Modellen zum Vergleichen',
      },
      analyze: {
        title: 'Mein aktuelles Auto analysieren',
        description: 'Verstehen Sie die wahren Kosten Ihres Autos heute',
        duration: '~2 Minuten',
        button: 'Starten',
        image_alt:
          'Illustration eines analysierten Autos mit angezeigten Finanzdaten',
      },
      hesitating: 'Ich weiß nicht, wo ich anfangen soll → Leite mich',
    },
    process: {
      section_title: 'So funktioniert es',
      step_1: {
        title: 'Ihre Kriterien',
        description:
          'Ein paar Fragen zu Ihrem Budget, Ihren Strecken, Ihren Vorlieben',
      },
      step_2: {
        title: 'Unsere Analyse',
        description:
          'Rigorose Methodik, angewandt auf über 500 europäische Modelle',
      },
      step_3: {
        title: 'Ihre Empfehlung',
        description:
          'Das Auto, das zu Ihnen passt, mit seinen wahren Monatskosten',
      },
    },
    values: {
      section_title: 'Warum CarPIQ',
      independent: {
        title: 'Unabhängig und neutral',
        description:
          'Keine Werbung, keine kommerziellen Verbindungen zu den Herstellern',
      },
      transparent: {
        title: 'Transparente Methodik',
        description:
          'Offene Datenquellen, nachvollziehbare Berechnungen, explizite Annahmen',
      },
      european: {
        title: 'Europäische Vision',
        description: '7 analysierte Länder, Steuern inklusive, reale Marktpreise',
      },
    },
    methodology_preview: {
      section_title: 'Unsere Methodik',
      preview:
        'Die Monatskosten eines Autos umfassen Wertverlust, Kraftstoff, Versicherung, Steuer und Wartung. CarPIQ berechnet jeden dieser Posten nach Ihrem Profil und vergleicht über 500 europäische Modelle in 7 Ländern.',
      link: 'Die vollständige Methodik entdecken',
    },
  },
  methodology: {
    hero: {
      title: 'Unsere Methodik: Sorgfalt im Dienst Ihrer Entscheidung',
      subtitle:
        'Verstehen Sie, wie CarPIQ die wahren Kosten eines Autos berechnet. Quellen, Algorithmen und transparente Validierungen.',
    },
    approach: {
      section_title: 'Unser Ansatz',
      principle_1: {
        title: 'Ausschließlich Primärdaten',
        description:
          'Keine Branchendurchschnitte. Jede Zahl stammt aus einer überprüfbaren Quelle: Hersteller, ADAC, Spritmonitor, nationale Steuerbehörden.',
      },
      principle_2: {
        title: 'Öffentliche Methodik',
        description:
          'Alle unsere Berechnungen sind dokumentiert und reproduzierbar. Sie können unsere Annahmen und Quellen hinterfragen.',
      },
      principle_3: {
        title: 'Kommerzielle Neutralität',
        description:
          'Keine Werbung, keine Affiliate-Links, keine Verzerrung zugunsten eines Herstellers oder einer Antriebsart.',
      },
    },
    sources: {
      section_title: 'Datenquellen',
      intro:
        'CarPIQ stützt sich auf europäische Primärquellen, überprüfbar und regelmäßig aktualisiert.',
      price_label: 'Kaufpreis',
      price_desc:
        'Hersteller (offizielle Kataloge), DAT (Deutschland), L\u2019Argus (Frankreich)',
      consumption_label: 'Realer Verbrauch',
      consumption_desc: 'Spritmonitor.de (3 Mio. europäische Nutzer)',
      maintenance_label: 'Wartungskosten',
      maintenance_desc: 'ADAC Kostenrechner (europäische Referenz)',
      depreciation_label: 'Wertverlust',
      depreciation_desc:
        'Zertifizierte Wiederverkaufsdaten je nationalem Markt',
      tax_label: 'Steuern',
      tax_desc: 'Nationale Steuerbehörden (7 Länder)',
    },
    algorithms: {
      section_title: 'TCO-Algorithmen',
      intro:
        'Die Gesamtkosten (TCO) umfassen 6 Hauptkomponenten. Klicken Sie auf jede, um unsere Methodik zu verstehen.',
      price_title: 'Kaufpreis',
      price_body:
        'Offizieller Listenpreis des Herstellers je Land und Konfiguration. Monatlich aktualisiert. Serienausstattung enthalten, Sonderausstattung ausgeschlossen.',
      depreciation_title: 'Wertverlust',
      depreciation_body:
        'Modellierung über eine 5-Stufen-Kurve (1, 2, 5, 7, 10 Jahre) auf Basis zertifizierter Wiederverkaufsdaten. Spezifisch für jedes Modell und jeden nationalen Markt.',
      fuel_title: 'Kraftstoff oder Energie',
      fuel_body:
        'Spritmonitor-Verbrauch (reale Nutzer) statt WLTP (theoretisch). Jährliche durchschnittliche Energiepreise je Land. Anpassung nach Streckenprofil.',
      maintenance_title: 'Wartung und Reparaturen',
      maintenance_body:
        'ADAC-Kosten je Marke und Fahrzeugkategorie. Anpassung nach Alter und kumulierter Kilometerleistung.',
      insurance_title: 'Versicherung',
      insurance_body:
        'Schätzung nach Risikoklasse, Segment und Nutzerprofil. Quellen: Allianz, AXA, nationale Daten.',
      tax_title: 'Steuern',
      tax_body:
        'Nationale Berechnung für jedes Zielland: Malus, Jahressteuern, gewerbliche Abzugsfähigkeit, sofern zutreffend.',
    },
    academic: {
      section_title: 'Akademische Validierung',
      paragraph_1:
        'Unsere Methodik wird derzeit gemeinsam mit dem IMD Lausanne im Rahmen einer von Innosuisse geförderten Forschungspartnerschaft akademisch validiert.',
      paragraph_2:
        'Das methodische White Paper wird in Kürze veröffentlicht. Es beschreibt unsere Annahmen, Quellen, Algorithmen und Grenzen.',
      cta_label: 'White Paper herunterladen',
      cta_unavailable: 'Demnächst verfügbar',
    },
    cta_section: {
      see_sources: 'Detaillierte Quellen ansehen',
      start_analysis: 'Eine Analyse starten',
    },
  },
  about: {
    hero: {
      title: 'Das Team hinter CarPIQ',
      subtitle:
        'CarPIQ existiert, um Autoentscheidungen fundierter, rationaler und stärker an den realen Bedürfnissen europäischer Fahrer ausgerichtet zu machen.',
    },
    mission: {
      section_title: 'Unsere Mission',
      paragraph_1:
        'CarPIQ existiert, um Autoentscheidungen fundierter, rationaler und stärker an den realen Bedürfnissen europäischer Fahrer ausgerichtet zu machen.',
      paragraph_2:
        'Unsere Überzeugung: Heutige Auto-Vergleichsportale dienen kommerziellen Interessen statt denen der Käufer. CarPIQ ändert das.',
    },
    founder: {
      section_title: 'Der Gründer',
      name: 'Jérémie Blard',
      title: 'Gründer von CarPIQ',
      bio: 'Jérémie hat 17 Jahre Industrieerfahrung in technischen und strategischen Funktionen. Absolvent des IMD Lausanne (Strategy & Digital Acceleration, mit Auszeichnung, 2026) und zertifizierter PMP, gründete er CarPIQ 2026, um eine Frage zu beantworten, die ihn persönlich frustrierte: Wie wählt man in Europa wirklich ein Auto?',
      commitment:
        'CarPIQ ist ein Vollzeitprojekt, das Jérémie persönlich leitet. Kein Marketingteam, keine Investoren mit kommerzieller Agenda. Nur eine Obsession: methodische Sorgfalt im Dienst des Nutzers.',
      photo_placeholder_alt: 'Profilfoto (folgt)',
      linkedin_label: 'LinkedIn-Profil',
    },
    history: {
      section_title: 'Unsere Geschichte',
      milestone_2025: 'Ursprüngliche Idee, methodische Recherche',
      milestone_2026_01: 'IMD-CAS-Abschluss, Beginn der Entwicklung',
      milestone_2026_06: 'Öffentlicher Start von CarPIQ',
      milestone_2026_09: 'Akademische Partnerschaft mit IMD',
      milestone_2027: 'Vollständige europäische Vision',
    },
    values: {
      section_title: 'Unsere Werte',
      independence_title: 'Unabhängigkeit',
      independence_desc:
        'Keine Werbung. Keine kommerzielle Partnerschaft, die unsere Analysen beeinflusst.',
      transparency_title: 'Transparenz',
      transparency_desc:
        'Öffentliche Methodik. Überprüfbare Quellen. Eingeräumte Grenzen.',
      rigor_title: 'Sorgfalt',
      rigor_desc:
        'Akademische Validierung. Laufende Datenaktualisierung. Iteration auf Basis von Rückmeldungen.',
      european_title: 'Europäischer Charakter',
      european_desc:
        '7 analysierte Länder. Authentisch europäische Vision, kein übersetztes französisches Produkt.',
    },
    contact_cta: {
      section_title: 'Kontakt und Zusammenarbeit',
      intro:
        'Sind Sie Journalist, Forscher oder potenzieller Partner?',
      press: 'Pressekontakt',
      general: 'Allgemeiner Kontakt',
      partnerships: 'Partnerschaften',
    },
  },
  contact: {
    hero: {
      title: 'Kontakt',
      subtitle:
        'Eine Frage, ein Vorschlag, ein Thema zum Vertiefen? Wir lesen und beantworten jede Nachricht.',
    },
    topics: {
      section_title: 'Wie können wir helfen?',
      support_title: 'Nutzersupport',
      support_desc: 'Eine Frage zu einer Analyse? Einen Fehler entdeckt?',
      press_title: 'Presse und Medien',
      press_desc: 'Interview, Pressemitteilung, Daten für einen Artikel',
      partnerships_title: 'Partnerschaften',
      partnerships_desc: 'Akademische oder institutionelle Zusammenarbeit',
    },
    section_form: 'Senden Sie uns eine Nachricht',
    field_name: 'Ihr Name',
    placeholder_name: 'Max Mustermann',
    field_email: 'Ihre E-Mail',
    field_topic: 'Kategorie',
    field_subject: 'Betreff',
    placeholder_subject: 'In wenigen Worten…',
    field_message: 'Ihre Nachricht',
    placeholder_message: 'Beschreiben Sie Ihr Anliegen (mindestens 50 Zeichen)…',
    help_message: 'Mindestens 50 Zeichen, höchstens 5000.',
    topic_support: 'Nutzersupport',
    topic_press: 'Presse und Medien',
    topic_partnerships: 'Partnerschaften',
    error_name: 'Bitte geben Sie Ihren Namen ein (mindestens 2 Zeichen).',
    error_email: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
    error_subject: 'Der Betreff muss mindestens 3 Zeichen haben.',
    error_message_short: 'Ihre Nachricht muss mindestens 50 Zeichen haben.',
    error_send:
      'Beim Senden ist ein Fehler aufgetreten. Bitte versuchen Sie es gleich erneut.',
    error_network: 'Netzwerkfehler. Bitte prüfen Sie Ihre Verbindung.',
    error_title: 'Senden nicht möglich',
    success_title: 'Nachricht gesendet',
    success_message:
      'Danke für Ihre Nachricht. Wir antworten innerhalb von 48 Werkstunden.',
    submit: 'Nachricht senden',
    submit_loading: 'Senden läuft…',
    gdpr_notice:
      'Mit dem Absenden dieses Formulars stimmen Sie zu, dass CarPIQ Ihre Daten ausschließlich zur Beantwortung Ihrer Anfrage verarbeitet. Keine Marketingnutzung, kein Weiterverkauf.',
    coordinates: {
      section_title: 'Kontaktdaten',
      email_general: 'Allgemeine E-Mail',
      email_press: 'Presse',
      email_partnerships: 'Partnerschaften',
      response_label: 'Antwortzeit',
      response_value: 'Durchschnittlich innerhalb von 48 Werkstunden',
      location_label: 'Standort',
      location_value: 'Schweiz (Genferseeregion)',
    },
  },
  legal: {
    hero: {
      title: 'Impressum und Datenschutz',
      subtitle:
        'Rechtliche Informationen, Datenschutzerklärung, allgemeine Geschäftsbedingungen und Cookie-Verwaltung.',
    },
    nav: {
      mentions: 'Impressum',
      privacy: 'Datenschutz',
      cgu: 'Nutzungsbedingungen',
      cookies: 'Cookies',
    },
    mentions: {
      section_title: 'Impressum',
      editor_title: 'Betreiber der Website',
      editor_body:
        'Die Website CarPIQ wird von Jérémie Blard, Gründer, mit Sitz in der Schweiz (Genferseeregion), betrieben. Kontakt: contact@carpiq.eu.',
      hosting_title: 'Hosting',
      hosting_body:
        'Die Website wird von Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA, gehostet. Weitere Informationen unter vercel.com.',
      ip_title: 'Geistiges Eigentum',
      ip_body:
        'Der gesamte Inhalt der Website (Texte, Methodik, Illustrationen, Quellcode) ist urheberrechtlich geschützt. Jede Vervielfältigung ohne Genehmigung ist untersagt.',
    },
    privacy: {
      section_title: 'Datenschutzerklärung',
      intro:
        'CarPIQ beachtet die Datenschutz-Grundverordnung (DSGVO) und das Schweizer Datenschutzgesetz. Wir erheben ausschließlich die für den Betrieb des Dienstes unbedingt notwendigen Daten.',
      data_collected_title: 'Erhobene Daten',
      data_collected_body:
        'Wenn Sie CarPIQ nutzen, erheben wir: (1) die Antworten, die Sie in den Fragebögen geben (Budget, Kilometerleistung usw.) — nur in Ihrem Browser gespeichert, niemals auf unseren Servern ohne Ihre Einwilligung; (2) Ihre E-Mail-Adresse, falls Sie ein Konto erstellen; (3) anonyme Nutzungsstatistiken (besuchte Seiten, Dauer).',
      no_sale_title: 'Kein Verkauf von Daten',
      no_sale_body:
        'CarPIQ verkauft, vermietet oder teilt Ihre personenbezogenen Daten nicht zu kommerziellen Zwecken an Dritte. Keine gezielte Werbung. Kein Retargeting.',
      rights_title: 'Ihre Rechte',
      rights_body:
        'Gemäß DSGVO haben Sie ein Recht auf Auskunft, Berichtigung, Löschung, Einschränkung, Übertragbarkeit und Widerspruch hinsichtlich Ihrer personenbezogenen Daten. Zur Ausübung dieser Rechte: contact@carpiq.eu.',
      retention_title: 'Speicherdauer',
      retention_body:
        'Über das Kontaktformular gesendete Nachrichten werden höchstens 24 Monate aufbewahrt. Inaktive Nutzerkonten werden nach 36 Monaten ohne Anmeldung gelöscht.',
    },
    cgu: {
      section_title: 'Allgemeine Nutzungsbedingungen',
      intro:
        'Die Nutzung von CarPIQ ist kostenlos und unterliegt den nachstehenden Bedingungen. Mit dem Zugriff auf die Website akzeptieren Sie diese Bedingungen.',
      service_title: 'Art des Dienstes',
      service_body:
        'CarPIQ liefert eine Schätzung der Gesamtkosten (TCO) eines Fahrzeugs zu Informationszwecken. Die Ergebnisse beruhen auf öffentlichen Quellen und in der Methodik dargelegten Annahmen. Sie stellen keine Finanz- oder persönliche Kaufberatung dar.',
      liability_title: 'Haftungsbeschränkung',
      liability_body:
        'CarPIQ haftet nicht für Kaufentscheidungen, die auf Grundlage der bereitgestellten Analysen getroffen werden. Preise, Steuern und Kosten ändern sich: Es obliegt dem Nutzer, die Daten vor jeder finanziellen Verpflichtung bei den Primärquellen zu prüfen.',
      conduct_title: 'Akzeptables Verhalten',
      conduct_body:
        'Der automatisierte Zugriff (Scraping, Bots) auf die Website ist ohne vorherige Genehmigung untersagt. Versuche der Überlastung, des Eindringens oder des Missbrauchs führen zu einer sofortigen Sperrung.',
    },
    cookies: {
      section_title: 'Cookie-Richtlinie',
      intro:
        'CarPIQ verwendet eine begrenzte Anzahl von Cookies, um den Betrieb der Website sicherzustellen und ihre Nutzung anonym zu messen.',
      essential_title: 'Essenzielle Cookies',
      essential_body:
        'Diese Cookies sind für den Betrieb der Website notwendig (Sprachpräferenz, Sitzungspersistenz). Sie können nicht deaktiviert werden.',
      analytics_title: 'Analyse-Cookies (optional)',
      analytics_body:
        'Mit Ihrer Einwilligung verwenden wir Plausible Analytics und Mixpanel, um zu verstehen, wie die Website genutzt wird (beliebte Seiten, Abschlussquoten). Diese Tools verwenden keine persönlichen Kennungen und verfolgen Ihre Aktivitäten nicht auf anderen Websites.',
      optout_title: 'Ablehnung und Widerruf der Einwilligung',
      optout_body:
        'Sie können Ihre Einwilligung in Analyse-Cookies jederzeit über die Einstellungen Ihres Browsers oder durch Kontaktaufnahme ablehnen oder widerrufen: contact@carpiq.eu.',
    },
    last_updated: 'Zuletzt aktualisiert: ',
  },
  glossary: {
    hero: {
      title: 'Auto-Glossar',
      subtitle:
        'Die 15 wesentlichen Begriffe, um die wahren Kosten eines Autos in Europa zu verstehen.',
    },
    nav_label: 'Nach Buchstaben navigieren',
    entries: {
      tco: {
        title: 'TCO — Gesamtkosten der Fahrzeughaltung',
        body: 'Der TCO (Total Cost of Ownership) ist die Summe aller Ausgaben rund um den Besitz eines Fahrzeugs über seine Nutzungsdauer: Kaufpreis, Wertverlust, Kraftstoff oder Energie, Versicherung, Wartung und Steuern. Es ist die zentrale Kennzahl von CarPIQ, ausgedrückt in Euro pro Monat, um den Vergleich zwischen Modellen zu erleichtern. Sie zeigt regelmäßig, dass das günstigste Auto beim Kauf nicht das günstigste im Betrieb ist.',
      },
      depreciation: {
        title: 'Wertverlust',
        body: 'Wertminderung eines Fahrzeugs im Laufe der Zeit. In den ersten Jahren meist der größte Posten des TCO: Ein Neuwagen kann schon im ersten Jahr 20-30 % seines Wertes verlieren und stabilisiert sich danach auf einer abnehmenden Kurve. Der Wertverlust hängt vom Modell, vom nationalen Markt, von der Kilometerleistung und vom Zustand ab. CarPIQ modelliert diese Kurve in Stufen bei 1, 2, 5, 7 und 10 Jahren auf Basis zertifizierter Wiederverkaufsdaten.',
      },
      wltp: {
        title: 'WLTP',
        body: 'Worldwide Harmonised Light Vehicles Test Procedure. Europäische Zulassungsnorm zur Messung von Verbrauch und CO₂-Emissionen leichter Fahrzeuge, in Kraft seit 2017. Repräsentativer als die alte NEDC-Norm, bleibt aber gegenüber dem realen Verbrauch unterschätzt (im Schnitt 15-25 % darunter). CarPIQ verwendet für seine Berechnungen den Spritmonitor-Verbrauch (reale Nutzer) statt WLTP.',
      },
      spritmonitor: {
        title: 'Spritmonitor',
        body: 'Deutsche Plattform, auf der über 3 Millionen europäische Autofahrer ihren realen Verbrauch eintragen. Referenzquelle für CarPIQ: Sie spiegelt die reale Nutzung im Alltag wider, europäisches Klima inklusive, anders als WLTP, das im Labor gemessen wird. Spritmonitor erlaubt es, die Unterschiede zwischen Herstellern und Antrieben unter realen Fahrbedingungen zu erfassen.',
      },
      adac: {
        title: 'ADAC',
        body: 'Allgemeiner Deutscher Automobil-Club. Größter Automobilclub Europas (21 Millionen Mitglieder). Veröffentlicht jährlich den ADAC Kostenrechner, europäische Referenz für Wartungskosten nach Marke, Modell und Kategorie. CarPIQ verwendet diese Daten, um Wartung und Reparaturen zu schätzen, und passt sie an Alter und kumulierte Kilometerleistung des Fahrzeugs an.',
      },
      bev: {
        title: 'BEV — Vollelektrisches Fahrzeug',
        body: 'Battery Electric Vehicle. Fahrzeug, das ausschließlich von einem Elektromotor angetrieben wird, gespeist aus einer am Netz oder an einer Ladesäule aufladbaren Batterie. Kein Verbrennungsmotor, keine direkten CO₂-Emissionen. Betriebskosten meist niedriger als beim Verbrenner (Energie, Wartung), aber höherer Kaufpreis und teils stärkerer Wertverlust. Beispiele: Renault 5 E-Tech, Tesla Model Y, Volkswagen ID.4.',
      },
      phev: {
        title: 'PHEV — Plug-in-Hybridfahrzeug',
        body: 'Plug-in Hybrid Electric Vehicle. Kombination aus einem Verbrennungs- und einem Elektromotor mit am Netz aufladbarer Batterie (typische elektrische Reichweite: 40-80 km). Ermöglicht rein elektrisches Fahren auf Kurzstrecken und Verbrennerbetrieb auf Langstrecken. Der Nutzen hängt stark von der realen Nutzung ab: Ein nie geladener PHEV verbraucht wegen des Batteriegewichts mehr als ein vergleichbarer Verbrenner.',
      },
      hev: {
        title: 'HEV — Hybridfahrzeug (nicht aufladbar)',
        body: 'Hybrid Electric Vehicle. Klassischer Hybrid: Verbrennungsmotor als Hauptantrieb, unterstützt von einem Elektromotor, der von einer kleinen, durch Bremsenergierückgewinnung geladenen Batterie gespeist wird. Kein Ladeanschluss. Reduzierter Verbrauch (15-25 %) gegenüber einem vergleichbaren Verbrenner, vor allem in der Stadt. Beispiele: Toyota Yaris Hybrid, Honda Jazz e:HEV.',
      },
      mhev: {
        title: 'MHEV — Mild-Hybrid',
        body: 'Mild Hybrid Electric Vehicle. 48-V-System, das einen Verbrennungsmotor unterstützt, ohne rein elektrisch fahren zu können. Reduziert den Verbrauch leicht (5-10 %) in der Stadt und erleichtert das Anfahren. Oft als Einstiegsoption bei modernen Verbrennern vorhanden.',
      },
      body_type: {
        title: 'Karosserieform',
        body: 'Morphologische Art eines Fahrzeugs, die seine Silhouette und typische Nutzung bestimmt. Hauptkategorien: Kleinwagen (kompakt, urban), Limousine (3 Volumen, Langstrecke), Kombi (Laderaum), SUV (erhöht, vielseitig), Van (modularer Innenraum, familiengerecht), Coupé (sportlich, 2 Türen). Die Karosserieform beeinflusst direkt Komfort, Verbrauch und Preis.',
      },
      segment: {
        title: 'Segment',
        body: 'Europäische Klassifizierung der Fahrzeuge nach Größe und Positionierung, von A (Kleinstwagen, z. B. Fiat 500) bis F (große Premium-Reiselimousine, z. B. Mercedes S-Klasse), mit Untersegmenten J (SUV) und M (Van). Ermöglicht einen kohärenten Vergleich zwischen Wettbewerbern. CarPIQ nutzt die Segmente, um relevante Alternativen zu einem bestimmten Modell vorzuschlagen.',
      },
      malus: {
        title: 'Ökologischer Malus',
        body: 'Steuer beim Kauf oder bei der Zulassung, die für die emissionsstärksten Fahrzeuge erhoben wird. Der Tarif variiert je nach Land: In Frankreich beginnt der Malus 2026 bei 113 g CO₂/km und kann für die umweltschädlichsten Fahrzeuge 60.000 € übersteigen. In der Schweiz existiert er als kantonale Motorfahrzeugsteuer. Diese Steuer belastet den TCO und begünstigt sparsame Antriebe.',
      },
      bonus: {
        title: 'Ökologischer Bonus',
        body: 'Finanzielle Förderung beim Kauf emissionsarmer Fahrzeuge, vor allem neuer BEV und teils PHEV oder junger Gebrauchter. Beträge und Bedingungen variieren je nach Land und Jahr: In Frankreich kann der BEV-Bonus 2026 bis zu 4.000 € erreichen. In der Schweiz gibt es ihn auf Bundesebene nicht, einige Kantone bieten jedoch Förderungen an. Vom Kaufpreis abzuziehen, um die wahren Kosten eines Fahrzeugs zu beurteilen.',
      },
      ice: {
        title: 'ICE — Verbrennungsmotor',
        body: 'Internal Combustion Engine. Bezeichnet die klassischen Verbrennungsantriebe (Benzin, Diesel). Macht noch die Mehrheit des europäischen Bestands aus, doch sein Anteil an den Neuwagenverkäufen sinkt zugunsten elektrifizierter Antriebe. Betriebskosten stark vom Kraftstoffpreis abhängig. CarPIQ behandelt Benzin und Diesel wegen ihrer Preis- und Steuerunterschiede getrennt.',
      },
      monthly_cost: {
        title: 'Monatliche Gesamtkosten',
        body: 'Zusammenfassende Kennzahl in Euro pro Monat, ermittelt durch Division des über eine bestimmte Haltedauer (typischerweise 5 Jahre) erwarteten Gesamt-TCO durch die Anzahl der Monate. Ermöglicht eine sofortige Lesbarkeit der Kosten und einen direkten Vergleich mit einem Kredit oder Leasing. Nicht zu verwechseln mit der Kreditrate, die nur den Kauf und nicht die Betriebskosten abdeckt.',
      },
    },
  },
  tokens: {
    title: 'Design Tokens CarPIQ V2',
    intro: 'Visuelle Referenz der in global.css definierten Tokens',
    primary_colors: 'Primärfarben',
    semantic_colors: 'Semantische Farben',
    typography: 'Typografie',
    typography_display: 'Display (Playfair Display)',
    typography_body: 'Body (DM Sans)',
    typography_sample_brand: 'CarPIQ',
    typography_sample_h1: 'Vergleich',
    typography_sample_h2: 'Auto-Vergleich',
    typography_sample_h3: 'Welches Auto kaufen?',
    typography_sample_body:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    buttons_prototype: 'Buttons (Prototypen — Überarbeitung Phase 2)',
    button_primary_teal: 'Primär teal',
    button_accent_amber: 'Akzent amber',
    button_secondary: 'Sekundär',
    button_tertiary: 'Tertiärer Link',
    teal_label: 'Teal (primär)',
    amber_label: 'Amber (Akzent)',
    back_home: 'Zurück zur Startseite',
  },
  components: {
    title: 'Atomare Komponenten',
    intro:
      'Visuelle Referenz der 5 atomaren Komponenten der Phase 2: Button, Input, Badge, Icon, Card.',
    variants: 'Varianten',
    sizes: 'Größen',
    states: 'Zustände',
    with_icons: 'Mit Icons',
    full_width: 'Volle Breite',
    paddings: 'Innenabstände',
    catalog: 'Katalog',
    section_button: 'Button',
    section_button_desc:
      '3 Varianten × 3 Größen + Zustände disabled / loading + Icons.',
    section_input: 'Input',
    section_input_desc:
      'Text- oder Select-Feld mit Label, Hilfe, Fehlerzustand.',
    section_badge: 'Badge',
    section_badge_desc:
      '6 semantische Varianten × 2 Größen. Optionales Icon.',
    section_icon: 'Icon',
    section_icon_desc_pre: 'Leichter Wrapper um lucide-vue-next.',
    section_icon_desc_post: 'gemappte Icons.',
    section_card: 'Card',
    section_card_desc: '3 Varianten × 4 Innenabstände. Statische Komponente.',
    button_primary: 'Primär',
    button_secondary: 'Sekundär',
    button_ghost: 'Ghost',
    button_small: 'Small',
    button_medium: 'Medium (Standard)',
    button_large: 'Large',
    button_normal: 'Normal',
    button_disabled: 'Deaktiviert',
    button_loading: 'Laden…',
    button_next: 'Weiter',
    button_prev: 'Zurück',
    button_validate: 'Bestätigen',
    button_close: 'Schließen',
    button_fullwidth: 'Button volle Breite',
    input_email_label: 'E-Mail-Adresse',
    input_email_help: 'Wir geben Ihre E-Mail niemals weiter.',
    input_budget_label: 'Monatsbudget (€)',
    input_budget_help: 'Maximal akzeptable Monatsrate.',
    input_country_label: 'Land',
    input_country_placeholder: '— Auswählen —',
    input_email_error: 'Ungültiges E-Mail-Format.',
    input_disabled_label: 'Deaktiviertes Feld',
    input_disabled_value: 'Fester Wert',
    input_ref_label: 'Referenz',
    input_ref_help: 'Schreibgeschützt.',
    badge_default: 'Default',
    badge_recommended: 'Empfohlen',
    badge_new: 'Neu',
    badge_validated: 'Bestätigt',
    badge_warning: 'Achtung',
    badge_error: 'Fehler',
    badge_small: 'Small',
    badge_medium: 'Medium',
    badge_electric: 'Elektrisch',
    badge_petrol: 'Benzin',
    badge_verified: 'Verifiziert',
    badge_info: 'Info',
    card_default_title: 'Default',
    card_default_desc: 'Leichte Umrandung + dezenter Schatten. Üblicher Einsatz.',
    card_elevated_title: 'Elevated',
    card_elevated_desc:
      'Stärkerer Schatten. Prominente Cards (Hero, Ergebnis).',
    card_outlined_title: 'Outlined',
    card_outlined_desc: 'Nur Umrandung, kein Schatten. Dezenter.',
    card_padding_none: 'padding="none"',
    card_padding_sm: 'padding="sm" (16px)',
    card_padding_md: 'padding="md" (24px, Standard)',
    card_padding_lg: 'padding="lg" (32px)',
    footer_label: 'CarPIQ V2 — Atomare Komponenten',
  },
  countries: {
    fr: 'Frankreich',
    be: 'Belgien',
    ch: 'Schweiz',
    de: 'Deutschland',
    nl: 'Niederlande',
    it: 'Italien',
    es: 'Spanien',
  },
  footer: {
    methodology: 'Methodik',
    about: 'Über uns',
    contact: 'Kontakt',
    legal: 'Impressum',
    privacy: 'Datenschutz',
    glossary: 'Glossar',
    copyright: 'CarPIQ — Unabhängiger europäischer Auto-Vergleich',
    no_ads:
      'Keine Werbung, keine kommerzielle Partnerschaft, keine Provision.',
  },
};
export default de;
