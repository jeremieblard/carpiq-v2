/**
 * it.ts — Dizionario italiano (IT).
 *
 * Traduzione del dizionario FR (fonte di verità). Struttura e chiavi
 * IDENTICHE a fr.ts. ⚠️ DA RILEGGERE DA UN MADRELINGUA prima del lancio:
 * sezioni legal.* (GDPR/diritto), methodology.*, about.bio e marketing.
 * Termini tecnici conservati: TCO, WLTP, BEV/PHEV/HEV/MHEV/ICE, ADAC,
 * Spritmonitor, IMD, Innosuisse, Plausible, Mixpanel, Vercel.
 * Apostrofi tipografici ’ (U+2019) per non rompere le stringhe.
 */
const it = {
  common: {
    site_name: 'CarPIQ',
    tagline: 'Comparatore auto europeo indipendente',
    tagline_short: 'Comparatore auto europeo',
    skip_to_content: 'Vai al contenuto principale',
  },
  consent: {
    message: 'CarPIQ utilizza cookie e raccoglie dati per migliorare la tua esperienza.',
    essential: 'Cookie essenziali (sempre attivi)',
    analytics: 'Analisi e miglioramento del prodotto',
    b2b: 'Dati aggregati per partner B2B',
    reject: 'Rifiuta tutto',
    customize: 'Salva le mie scelte',
    accept: 'Accetta tutto',
    privacy_link: 'Informativa sulla privacy',
  },
  parcours: {
    class: {
      budget: 'Priorità',
      usage: 'Utilizzo',
      vehicle: 'Veicolo',
      context: 'Contesto',
    },
    banner: {
      budget: 'La tua priorità',
      usage: 'Il tuo utilizzo',
      vehicle: 'Il tuo veicolo',
      context: 'Il tuo contesto',
    },
    progress: {
      step: 'Passo',
    },
    budget: {
      heading: 'Il tuo budget',
      hint: 'Il prezzo d’acquisto del veicolo, nuovo o recente. Poi calcoliamo il costo mensile reale su 5 anni.',
    },
    pref: {
      heading: 'Che cosa conta di più per te?',
      cost: {
        title: 'Costo minimo',
        hint: 'Il più economico nel tempo, tutte le spese incluse.',
      },
      ratio: {
        title: 'Rapporto qualità-prezzo',
        hint: 'Il miglior equilibrio tra prezzo, affidabilità e dotazioni.',
      },
      premium: {
        title: 'Prestigio',
        hint: 'Finitura, marchio e comfort di alta gamma.',
      },
      sport: {
        title: 'Piacere di guida',
        hint: 'Carattere, dinamismo ed emozioni.',
      },
      eco: {
        title: 'Impatto ridotto',
        hint: 'Basse emissioni ed efficienza energetica.',
      },
      family: {
        title: 'Praticità familiare',
        hint: 'Spazio, modularità e sicurezza quotidiana.',
      },
      idk: {
        title: 'Non lo so',
        hint: 'Lasciati guidare da qualche domanda semplice.',
      },
    },
    nv: {
      usage: {
        heading: 'Con quale frequenza guidi?',
        occasional: { title: 'Occasionalmente', hint: 'Weekend, spesa' },
        regular: { title: 'Regolarmente', hint: 'Tragitti casa-lavoro, scuola' },
        intensive: { title: 'Intensivamente', hint: 'Grandi percorrenze, lunghe distanze' },
      },
      archetype: {
        heading: 'Quale stile di auto ti attira?',
        hint: 'Seleziona 1 o 2 stili che ti rappresentano.',
        limit: 'Hai raggiunto il limite di 2 stili.',
        sportif: { title: 'Sportivo', hint: 'Linee decise, piacere di guida' },
        elegant: { title: 'Elegante', hint: 'Berlina raffinata, sofisticatezza' },
        moderne: { title: 'Moderno', hint: 'Futuristico, elettrico, high-tech' },
        robuste: { title: 'Robusto', hint: 'SUV imponente, spirito d’avventura' },
        epure: { title: 'Essenziale', hint: 'Design sobrio e funzionale' },
        pratique: { title: 'Pratico', hint: 'Spazio, modularità, sicurezza' },
      },
      family: {
        heading: 'Quante persone viaggiano di solito con te?',
        solo: { title: 'Da solo o in coppia', hint: '2 persone in media' },
        family: { title: 'Con la mia famiglia', hint: 'Bambini da trasportare (2-4 persone)' },
        large: { title: 'Famiglia numerosa', hint: '5 persone o più' },
      },
      constraint: {
        heading: 'Hai esigenze particolari?',
        hint: 'Facoltativo — seleziona ciò che si applica.',
        charging_socket: 'Garage con presa elettrica',
        bulky_cargo: 'Famiglia numerosa 4+',
        ecology: 'L’ecologia è importante per me',
        long_autonomy: 'Autonomia per i lunghi tragitti',
      },
      axis: {
        statut: { prestige: 'Il più prestigioso', balanced: 'Status equilibrato', accessible: 'Il più accessibile' },
        innovation: { hightech: 'Il più tecnologico', balanced: 'Tecnologia equilibrata', conventional: 'Più convenzionale' },
        robustesse: { rugged: 'Il più robusto', balanced: 'Polivalente equilibrato', urban: 'Più urbano' },
        sobriete: { purest: 'Design più essenziale', balanced: 'Ben equilibrato', expressive: 'Più espressivo' },
        praticite: { versatile: 'Il più versatile', balanced: 'Ben equilibrato', minimal: 'Più minimalista' },
        eco: { min: 'Impronta minima', balanced: 'Buon compromesso ecologico', accessible: 'Il più accessibile' },
        family: { roomiest: 'Il più spazioso', balanced: 'Equilibrato per la famiglia', compact: 'Compatto e funzionale' },
        sport: { sportiest: 'Il più sportivo', balanced: 'Equilibrato dinamico', comfort: 'Comfort prioritario' },
        mileage: { cheapest: 'Massimo risparmio al km', balanced: 'Compromesso autonomia/costo', comfort: 'Comfort sui lunghi tragitti' },
        pt: {
          electric: 'Tutto elettrico', hybrid: 'Ibrido flessibile', thermal: 'Termico collaudato',
          hybrid_eco: 'Ibrido economico', thermal_recent: 'Termico recente', thermal_proven: 'Termico collaudato',
        },
        budget: {
          small: 'Economico', mid: 'Equilibrato', large: 'Confortevole',
          eco_small: 'Piccolo budget eco', eco_mid: 'Budget medio eco', eco_large: 'Ampio budget eco',
          family_small: 'Piccolo budget familiare', family_mid: 'Medio familiare', family_large: 'Ampio familiare',
          sport_small: 'Piccolo budget sportivo', sport_mid: 'Medio sportivo', sport_large: 'Ampio sportivo',
          mileage_small: 'Piccolo budget redditizio', mileage_mid: 'Medio costo/comfort', mileage_large: 'Ampio tutto comfort',
        },
      },
      results: {
        heading: 'Ecco 3 opzioni adatte al tuo profilo',
        subtitle_tpl: 'In base alle tue risposte, 3 opzioni di pari livello.',
        recommended: 'La nostra raccomandazione',
        per_month: '/mese',
        all_inclusive: 'tutto incluso',
        choose: 'Aggiungi al garage',
        empty: 'Nessuna opzione entro questo budget.',
        at_purchase: 'all’acquisto',
        cost_title: 'Capire il tuo costo',
        view_listings: 'Vedi gli annunci',
        view_detailed_label: 'Vedi l’analisi dettagliata',
        view_detailed_sub: 'Esplora il confronto completo, tutte le età e tutte le motorizzazioni.',
        modify: 'Modifica i miei criteri',
      },
      cost: {
        perte_valeur: 'Perdita di valore',
        energie: 'Energia',
        entretien_rep: 'Manutenzione e riparazioni',
        assurance_taxes: 'Assicurazione e tasse',
      },
      reasoning: {
        answers_title: 'Le tue risposte',
        rationale_title: 'Il nostro ragionamento',
        rationale: 'Abbiamo incrociato il tuo utilizzo, il tuo profilo e il tuo budget per proporti tre opzioni equilibrate.',
        cat_usage: 'Utilizzo',
        cat_family: 'Famiglia',
        cat_constraint: 'Esigenza',
      },
    },
    km: {
      heading: 'Quanti chilometri all’anno?',
      u10: { title: 'Meno di 10.000 km', hint: 'Utilizzo occasionale o tragitti brevi.' },
      m20: { title: 'Da 10.000 a 20.000 km', hint: 'Utilizzo regolare, casa-lavoro.' },
      m35: { title: 'Da 20.000 a 35.000 km', hint: 'Grandi percorrenze, lunghi tragitti frequenti.' },
      o35: { title: 'Più di 35.000 km', hint: 'Utilizzo molto intensivo.' },
    },
    trips: {
      heading: 'Che tipo di tragitti fai più spesso?',
      short: { title: 'Brevi', hint: 'Città e dintorni, meno di 30 km.' },
      mixed: { title: 'Vari', hint: 'Un mix di città e strada.' },
      long: { title: 'Lunghi', hint: 'Spesso in autostrada, più di 80 km.' },
      vlong: { title: 'Molto lunghi', hint: 'Grandi tragitti regolari, lunga distanza.' },
    },
    charging: {
      heading: 'Potresti ricaricare a casa?',
      no: { title: 'No', hint: 'Nessun punto di ricarica accessibile.' },
      maybe: { title: 'Forse', hint: 'Ipotizzabile ma non ancora disponibile.' },
      socket: { title: 'Sì', hint: 'Presa o colonnina disponibile a casa.' },
    },
    vehicle: {
      heading: 'Che tipo di veicolo cerchi?',
      subtitle: 'Seleziona fino a 2 carrozzerie.',
      modifiers: 'Opzioni',
      modifiers_hint: 'Facoltativo — affina la ricerca.',
      limit: 'Hai raggiunto il limite di 2 carrozzerie.',
      relationship: {
        heading: 'Per te, la tua auto è piuttosto…',
        transport: 'Trasporto',
        plaisir: 'Piacere',
      },
    },
    body: {
      mini: 'Microcittadina',
      mini_hint: 'Molto compatta, ideale in città.',
      small: 'Citycar',
      small_hint: 'Versatile e maneggevole.',
      compact: 'Compatta',
      compact_hint: 'Berlina di tutti i giorni, buon compromesso.',
      saloon: 'Berlina',
      saloon_hint: 'Spaziosa, confortevole su strada.',
      executive: 'Ammiraglia da viaggio',
      executive_hint: 'Alta gamma, lunghe distanze.',
      coupe: 'Coupé / sportiva',
      coupe_hint: 'Profilo basso, vocazione dinamica.',
    },
    bodytype: {
      citadine:     { title: 'Citycar',          hint: 'Compatta, maneggevole, ideale in città.' },
      compact:      { title: 'Compatta',         hint: 'Versatile, equilibrio città/strada.' },
      berline:      { title: 'Berlina',          hint: 'Baule chiuso, comfort su strada.' },
      break:        { title: 'Station wagon',    hint: 'Baule lungo, massimo volume di carico.' },
      suv_urbain:   { title: 'SUV urbano',       hint: 'Posizione rialzata, dimensioni compatte.' },
      suv_familial: { title: 'SUV familiare',    hint: 'Posizione rialzata, spazio per la famiglia.' },
      coupe:        { title: 'Coupé / sportiva', hint: 'Profilo basso, vocazione dinamica.' },
      monospace:    { title: 'Monovolume',       hint: 'Massima modularità, 5-7 posti.' },
    },
    mod: {
      suv: 'Versione SUV',
      suv_hint: 'Posizione di guida rialzata.',
      break: 'Versione station wagon',
      break_hint: 'Baule allungato, più carico.',
      awd: 'Trazione integrale',
      awd_hint: '4 ruote motrici, utile in condizioni difficili.',
    },
    urban: {
      heading: 'Dove guidi principalmente?',
      city: { title: 'In città', hint: 'Area urbana, tragitti brevi e frequenti.' },
      rural: { title: 'In campagna', hint: 'Area rurale, più strada.' },
    },
    age: {
      heading: 'La tua fascia d’età',
      u22: { title: '18-21 anni' },
      u26: { title: '22-25 anni' },
      u30: { title: '26-29 anni' },
      '30': { title: '30-39 anni' },
      '40': { title: '40-44 anni' },
      '45': { title: '45-59 anni' },
      '60': { title: '60-69 anni' },
      '70': { title: '70 anni e oltre' },
    },
    dept: {
      heading: 'La tua provincia (facoltativo)',
      hint: 'Affina il calcolo (assicurazione, condizioni invernali per l’elettrico).',
      invalid: 'Codice provincia non riconosciuto — il calcolo userà una media nazionale.',
    },
    // Preferenza di origine del costruttore (Classe 4 contesto, opzionale)
    origin: {
      heading: 'La tua preferenza per l\u2019origine del marchio',
      hint: 'Opzionale',
      fr: 'Francia',
      de: 'Germania',
      it: 'Italia',
      se: 'Svezia',
      es: 'Spagna',
      gb: 'Regno Unito',
      jp: 'Giappone',
      kr: 'Corea del Sud',
      us: 'Stati Uniti',
      cn: 'Cina',
      relaxed_note: 'Nessun veicolo del/dei paese/i scelto/i corrisponde agli altri criteri — ecco le opzioni più vicine.',
    },
    bev: {
      range_note: 'Per un uso a lunga percorrenza, i veicoli elettrici a bassa autonomia sono stati esclusi.',
    },
    country: {
      heading: 'Il tuo paese',
      hint: 'Determina la fiscalità, gli incentivi e il mercato di riferimento.',
      ch: 'Svizzera',
      fr: 'Francia',
      de: 'Germania',
      be: 'Belgio',
      nl: 'Paesi Bassi',
      it: 'Italia',
      es: 'Spagna',
    },
    region: {
      heading: 'La tua regione',
      hint: 'Affina assicurazione e condizioni locali.',
      placeholder: 'Seleziona…',
      fr_invalid: 'Codice provincia non riconosciuto.',
    },
    geo: {
      label: 'Rileva automaticamente il mio paese',
      detecting: 'Rilevamento in corso…',
      detected: 'Ti trovi in: {country}',
      confirm: 'Ti trovi in {country}?',
      yes: 'Sì',
      no: 'No',
      unavailable: 'Rilevamento non disponibile — seleziona il tuo paese manualmente.',
    },
    why: {
      label: 'Perché queste domande?',
      budget: 'Il tuo budget orienta la selezione dei veicoli. La priorità (costo, piacere, famiglia…) fa la differenza tra modelli equivalenti e influenza il marchio scelto.',
      usage: 'Chilometraggio, tipo di tragitti e possibilità di ricarica determinano la motorizzazione più economica per il tuo caso. Un’elettrica senza presa a casa costa più di una benzina con consumi elevati.',
      vehicle: 'La carrozzeria filtra i modelli compatibili con il tuo utilizzo. Le opzioni (SUV, station wagon, integrale) affinano ulteriormente la ricerca.',
      context: 'Paese e regione influenzano fiscalità, prezzo dell’energia e costo dell’assicurazione. L’età del conducente incide fortemente sul premio assicurativo.',
    },
    nav: {
      prev: 'Indietro',
      next: 'Continua',
      submit: 'Vedi la mia raccomandazione',
      submitting: 'Calcolo in corso…',
    },
    segment: {
      mini: 'Citycar',
      small: 'Compatta',
      compact: 'Compatta',
      saloon: 'Berlina',
      executive: 'Berlina da viaggio',
      coupe_sport: 'Coupé sportiva',
      mono: 'Monovolume',
      compact_break: 'Station wagon compatta',
      saloon_break: 'Station wagon',
      suv_urban: 'SUV urbano',
      suv_compact: 'SUV compatto',
      suv_family: 'SUV familiare',
      suv_large: 'SUV grande',
    },
    result: {
      best_option: 'LA TUA OPZIONE MIGLIORE',
      per_month: '/ mese',
      all_inclusive: 'tutto incluso',
      see_details: 'Vedi i dettagli →',
      modify_criteria: 'Modifica i miei criteri',
      add_to_garage: 'Aggiungi al garage',
      see_alternatives_tpl: 'Vedi {n} alternative',
      hide_alternatives: 'Riduci',
      compare_with: 'Confronta con un’altra',
      purchase_price: 'Prezzo d’acquisto',
      age_new: 'Nuova',
      age_2: '2 anni',
      age_5: '5 anni',
      age_7: '7 anni',
      age_10: '10 anni',
      strict_badge: 'Rispetta tutti i tuoi criteri',
      no_match_title_tpl: 'Nessuna {requestedSeg} rispetta i tuoi criteri con {budget}',
      no_match_alternative_tpl: 'È una {actualSeg}, non una {requestedSeg}',
      no_match_advice: 'Aumenta il budget, esplora un’altra età o amplia i tuoi criteri.',
      age_comparator_title: 'Lo stesso budget, età diverse',
      age_comparator_subtitle: 'Ecco cosa consente il tuo budget in base all’età del veicolo',
      age_col_new: 'NUOVA',
      age_col_2: 'USATO 2 ANNI',
      age_col_5: 'USATO 5 ANNI',
      age_col_7: 'USATO 7 ANNI',
      age_col_10: 'USATO 10 ANNI',
      recommended_badge: 'CONSIGLIATA',
      no_match: 'Nessun veicolo disponibile a questa età entro il tuo budget',
      scroll_hint: '→ scorri per vedere tutte le età',
      why_title: 'Perché questa raccomandazione',
      why_synthesis: 'La scelta ottimale per il tuo budget e il tuo profilo.',
      why_savings:
        'Con il tuo profilo ({pref}), la motorizzazione {pt} offre il miglior ' +
        'rapporto di costo totale. Risparmi {savings}/mese rispetto a una ' +
        'benzina equivalente. Questa raccomandazione tiene conto del tuo ' +
        'chilometraggio, del tipo di tragitti e degli incentivi fiscali applicabili.',
      why_overpay:
        'Con il tuo profilo ({pref}), la motorizzazione {pt} resta pertinente ' +
        'nonostante un sovrapprezzo di circa {savings}/mese rispetto alla benzina. ' +
        'Questo sovrapprezzo è compensato dai vantaggi in autonomia, piacere di guida o ' +
        'ambiente, secondo le priorità che hai indicato.',
      why_closing:
        'Esplora le età qui sopra per vedere l’impatto sul veicolo ' +
        'consigliato, oppure consulta il dettaglio dei costi qui sotto.',
      alternatives_title: 'Altre opzioni pertinenti',
      alternatives_subtitle: 'In base ai tuoi criteri, anche questi veicoli sono buone alternative',
      delta_more: '+ {amount}/mese',
      delta_less: '− {amount}/mese',
      reason_more: 'Passa a {pt} per {amount}/mese in più',
      reason_less: 'Risparmia {amount}/mese con {pt}',
      reason_equal: 'Costo equivalente con {pt}',
      details_monthly: 'Dettaglio del costo mensile',
      details_pt_compare: 'Confronto per motorizzazione',
      details_methodology: 'Metodologia applicata',
      details_sources: 'Fonti dei dati',
      details_methodology_soon:
        'La descrizione dettagliata della metodologia CarPIQ ' +
        '(calcoli, ipotesi, perimetro dei costi inclusi) sarà pubblicata a breve.',
      details_sources_soon:
        'Le fonti dei dati (prezzi di listino, curve di deprezzamento, ' +
        'tabelle assicurative, statistiche di manutenzione) saranno dettagliate a breve.',
      comparison_title: 'Confronto per motorizzazione',
      breakdown_title: 'Dettaglio del costo mensile',
      col_pt: 'Motorizzazione',
      col_entry: 'Prezzo di partenza',
      col_monthly: 'Costo mensile',
      tag: 'Consigliata',
      depr5: 'Deprezzamento a 5 anni',
      energy: 'Energia / anno',
      maint: 'Manutenzione / anno',
      rep: 'Riparazioni / anno',
      monthly_total: 'Costo mensile totale',
      question_tpl: 'Con {budget}, cosa puoi acquistare?',
      question_subtitle:
        'Nuova, 2, 5, 7 o 10 anni: auto diverse per lo stesso budget.',
      reset_view: 'Torna al miglior budget',
      shift_prev: 'Età precedente',
      shift_next: 'Età successiva',
      age_new_long: 'nuova',
      age_2_long: 'usato 2 anni',
      age_5_long: 'usato 5 anni',
      age_7_long: 'usato 7 anni',
      age_10_long: 'usato 10 anni',
      best_budget_tag: 'MIGLIOR COSTO MENSILE',
      best_budget_badge: 'Rispetta tutti i tuoi criteri',
      tag_best_budget: 'MIGLIOR BUDGET',
      tag_same_category: 'Stessa categoria',
      tag_same_model_lower_price: 'Stesso modello — prezzo ridotto',
      tag_segment_upgrade: '✓ Più auto — segmento superiore',
      tag_more_car: '✓ Più auto per il tuo budget',
      investment_label: 'investimento',
      out_of_strict_budget_label: 'fuori budget stretto',
      out_of_strict_budget_intro: 'Fuori budget stretto — le più vicine disponibili:',
      save_per_month_vs_new: '{amount}/mese rispetto al nuovo',
      save_total_vs_new: '−{amount} risparmiati rispetto al nuovo',
      also_top_in_tpl: 'Anche top a: {ages}',
      new_ref_tpl: '(nuovo {price})',
      column_empty: 'Nessun veicolo disponibile con questo budget per questa età.',
      pt_group: {
        electric: 'Elettrico',
        hybrid: 'Ibrido',
        thermal: 'Termico',
      },
      arg: {
        electric_1: 'Nessuna emissione diretta',
        electric_2: 'Ricarica a casa possibile',
        hybrid_1: 'Nessuna ricarica necessaria',
        hybrid_2: 'Consumo ridotto in città',
        thermal_1: 'Rete di stazioni capillare',
        thermal_2: 'Nessun vincolo di ricarica',
      },
    },
    pt: {
      ice: 'Benzina',
      hev: 'Ibrido',
      phev: 'Ibrido plug-in',
      bev: 'Elettrico',
      die: 'Diesel',
    },
    error: 'Il calcolo non è riuscito. Riprova tra un istante.',
  },
  meta: {
    home_title: 'CarPIQ: comparatore auto europeo indipendente',
    home_description:
      'Calcola il costo mensile reale di un’auto in 3 minuti. Metodologia trasparente, senza pubblicità, senza distorsioni commerciali. 7 paesi europei.',
    methodology_title:
      'Metodologia CarPIQ: come calcoliamo il TCO delle auto',
    methodology_description:
      'Scopri la nostra metodologia trasparente: fonti dei dati, algoritmi TCO, validazione accademica con IMD. Un approccio rigoroso per decisioni consapevoli.',
    about_title: 'Su CarPIQ: chi siamo',
    about_description:
      'Scopri la storia e il team dietro CarPIQ, il comparatore auto europeo indipendente. Visione, valori, fondatore.',
    contact_title: 'Contatto CarPIQ',
    contact_description:
      'Contatta il team CarPIQ: supporto utenti, stampa, partnership. Risposta entro 48 ore lavorative.',
    legal_title: 'Note legali e privacy | CarPIQ',
    legal_description:
      'Note legali, informativa sulla privacy, condizioni generali e gestione dei cookie di CarPIQ.',
    glossary_title: 'Glossario auto CarPIQ: TCO, deprezzamento, WLTP…',
    glossary_description:
      'Tutti i termini chiave per capire il costo reale di un’auto in Europa: TCO, deprezzamento, WLTP, bonus/malus, BEV, PHEV, segmenti e carrozzerie.',
    parcours_title: 'Trova la tua auto ideale | CarPIQ',
    parcours_description:
      'Rispondi a qualche domanda e scopri la motorizzazione e il veicolo con il miglior costo mensile per il tuo utilizzo. Senza pubblicità, senza distorsioni.',
  },
  nav: {
    home: 'Home',
    methodology: 'Metodologia',
    about: 'Chi siamo',
    glossary: 'Glossario',
    contact: 'Contatto',
    tokens: 'Design token',
    components: 'Componenti',
    open_menu: 'Apri il menu',
    close_menu: 'Chiudi il menu',
  },
  language: {
    label: 'Lingua',
    current: 'Italiano',
    switch_to: 'Cambia lingua',
    fr: 'Francese',
    en: 'Inglese',
  },
  home: {
    hero: {
      title: 'Trova la tua auto.',
      subtitle: 'Costo reale personalizzato.',
      image_alt:
        'Vista panoramica di una strada europea con automobili, che illustra la scelta dell’auto',
    },
    intro: {
      heading: 'Scegliere un’auto è diventato un rompicapo.',
      questions: 'Elettrica o ibrida? Nuova o usata?',
      promise: 'CarPIQ ti dà LA risposta:',
      point_1:
        'Modelli che corrispondono davvero alle tue esigenze, con il costo totale più basso per il tuo utilizzo.',
      point_2:
        'Confronta il costo reale della tua auto attuale con quello della prossima.',
      point_3:
        'Database unico che offre la stima del costo totale più precisa del mercato europeo.',
    },
    ctas: {
      question: 'Cosa vuoi fare?',
      find: {
        title: 'Trovare la mia futura auto',
        description:
          'Analisi personalizzata in base al tuo budget e alle tue esigenze',
        duration: '~3 minuti',
        button: 'Inizia',
        image_alt:
          'Illustrazione di uno showroom auto con diversi modelli da confrontare',
      },
      analyze: {
        title: 'Analizzare la mia auto attuale',
        description: 'Capisci il costo reale della tua auto oggi',
        duration: '~2 minuti',
        button: 'Inizia',
        image_alt:
          'Illustrazione di un’auto analizzata con dati finanziari visualizzati',
      },
      hesitating: 'Non so da dove iniziare → Guidami',
    },
    process: {
      section_title: 'Come funziona',
      step_1: {
        title: 'I tuoi criteri',
        description:
          'Qualche domanda sul tuo budget, i tuoi tragitti, le tue preferenze',
      },
      step_2: {
        title: 'La nostra analisi',
        description:
          'Metodologia rigorosa applicata a oltre 500 modelli europei',
      },
      step_3: {
        title: 'La tua raccomandazione',
        description:
          'L’auto che fa per te, con il suo costo mensile reale',
      },
    },
    values: {
      section_title: 'Perché CarPIQ',
      independent: {
        title: 'Indipendente e neutrale',
        description:
          'Nessuna pubblicità, nessun legame commerciale con i costruttori',
      },
      transparent: {
        title: 'Metodologia trasparente',
        description:
          'Fonti dei dati aperte, calcoli verificabili, ipotesi esplicite',
      },
      european: {
        title: 'Visione europea',
        description: '7 paesi analizzati, fiscalità inclusa, prezzi reali di mercato',
      },
    },
    methodology_preview: {
      section_title: 'La nostra metodologia',
      preview:
        'Il costo mensile di un’auto comprende deprezzamento, carburante, assicurazione, tassa e manutenzione. CarPIQ calcola ciascuna di queste voci in base al tuo profilo e confronta oltre 500 modelli europei in 7 paesi.',
      link: 'Scopri la metodologia completa',
    },
  },
  methodology: {
    hero: {
      title: 'La nostra metodologia: il rigore al servizio della tua decisione',
      subtitle:
        'Capisci come CarPIQ calcola il costo reale di un’auto. Fonti, algoritmi e validazioni trasparenti.',
    },
    approach: {
      section_title: 'Il nostro approccio',
      principle_1: {
        title: 'Solo dati primari',
        description:
          'Nessuna media di settore. Ogni cifra proviene da una fonte verificabile: costruttori, ADAC, Spritmonitor, autorità fiscali nazionali.',
      },
      principle_2: {
        title: 'Metodologia pubblica',
        description:
          'Tutti i nostri calcoli sono documentati e riproducibili. Puoi mettere in discussione le nostre ipotesi e le nostre fonti.',
      },
      principle_3: {
        title: 'Neutralità commerciale',
        description:
          'Nessuna pubblicità, nessun link di affiliazione, nessuna distorsione a favore di un costruttore o di un tipo di motorizzazione.',
      },
    },
    sources: {
      section_title: 'Fonti dei dati',
      intro:
        'CarPIQ si basa su fonti primarie europee, verificabili e regolarmente aggiornate.',
      price_label: 'Prezzo d’acquisto',
      price_desc:
        'Costruttori (cataloghi ufficiali), DAT (Germania), L\u2019Argus (Francia)',
      consumption_label: 'Consumo reale',
      consumption_desc: 'Spritmonitor.de (3 mln di utenti europei)',
      maintenance_label: 'Costi di manutenzione',
      maintenance_desc: 'ADAC Cost Calculator (riferimento europeo)',
      depreciation_label: 'Deprezzamento',
      depreciation_desc:
        'Dati di rivendita certificati per mercato nazionale',
      tax_label: 'Fiscalità',
      tax_desc: 'Autorità fiscali nazionali (7 paesi)',
    },
    algorithms: {
      section_title: 'Algoritmi TCO',
      intro:
        'Il costo totale di proprietà (TCO) integra 6 componenti principali. Clicca su ciascuna per capire la nostra metodologia.',
      price_title: 'Prezzo d’acquisto',
      price_body:
        'Prezzo di listino ufficiale del costruttore per paese e configurazione. Aggiornamento mensile. Dotazioni di serie incluse, optional esclusi.',
      depreciation_title: 'Deprezzamento',
      depreciation_body:
        'Modellizzazione tramite una curva a 5 livelli (1, 2, 5, 7, 10 anni) basata su dati di rivendita certificati. Specifica per ogni modello e ogni mercato nazionale.',
      fuel_title: 'Carburante o energia',
      fuel_body:
        'Consumo Spritmonitor (reale degli utenti) anziché WLTP (teorico). Prezzi energetici medi annuali per paese. Modulazione secondo il profilo di tragitto.',
      maintenance_title: 'Manutenzione e riparazioni',
      maintenance_body:
        'Costi ADAC per marchio e categoria di veicolo. Modulazione secondo età e chilometraggio cumulato.',
      insurance_title: 'Assicurazione',
      insurance_body:
        'Stima per categoria di rischio, segmento e profilo utente. Fonti: Allianz, AXA, dati nazionali.',
      tax_title: 'Fiscalità',
      tax_body:
        'Calcolo nazionale per ciascun paese target: malus, tasse annuali, deducibilità professionale se applicabile.',
    },
    academic: {
      section_title: 'Validazione accademica',
      paragraph_1:
        'La nostra metodologia è in corso di validazione accademica con l’IMD Losanna, nell’ambito di una partnership di ricerca finanziata da Innosuisse.',
      paragraph_2:
        'Il white paper metodologico sarà pubblicato a breve. Descrive nel dettaglio le nostre ipotesi, fonti, algoritmi e limiti.',
      cta_label: 'Scarica il white paper',
      cta_unavailable: 'Presto disponibile',
    },
    cta_section: {
      see_sources: 'Vedi le fonti dettagliate',
      start_analysis: 'Inizia un’analisi',
    },
  },
  about: {
    hero: {
      title: 'Il team dietro CarPIQ',
      subtitle:
        'CarPIQ esiste per rendere le decisioni sull’auto più consapevoli, più razionali e più in linea con le esigenze reali degli automobilisti europei.',
    },
    mission: {
      section_title: 'La nostra missione',
      paragraph_1:
        'CarPIQ esiste per rendere le decisioni sull’auto più consapevoli, più razionali e più in linea con le esigenze reali degli automobilisti europei.',
      paragraph_2:
        'La nostra convinzione: i comparatori auto attuali servono interessi commerciali anziché quelli degli acquirenti. CarPIQ cambia tutto questo.',
    },
    founder: {
      section_title: 'Il fondatore',
      name: 'Jérémie Blard',
      title: 'Fondatore di CarPIQ',
      bio: 'Jérémie ha 17 anni di esperienza industriale in ruoli tecnici e strategici. Laureato all’IMD Losanna (Strategy & Digital Acceleration, con menzione eccezionale, 2026) e certificato PMP, ha lanciato CarPIQ nel 2026 per rispondere a una domanda che lo frustrava personalmente: come scegliere davvero un’auto in Europa?',
      commitment:
        'CarPIQ è un progetto a tempo pieno guidato personalmente da Jérémie. Nessun team di marketing, nessun investitore con agenda commerciale. Solo un’ossessione: il rigore metodologico al servizio dell’utente.',
      photo_placeholder_alt: 'Foto profilo (in arrivo)',
      linkedin_label: 'Profilo LinkedIn',
    },
    history: {
      section_title: 'La nostra storia',
      milestone_2025: 'Idea iniziale, ricerca metodologica',
      milestone_2026_01: 'Diploma IMD CAS, inizio dello sviluppo',
      milestone_2026_06: 'Lancio pubblico di CarPIQ',
      milestone_2026_09: 'Partnership accademica con IMD',
      milestone_2027: 'Visione europea completa',
    },
    values: {
      section_title: 'I nostri valori',
      independence_title: 'Indipendenza',
      independence_desc:
        'Nessuna pubblicità. Nessuna partnership commerciale che influenzi le nostre analisi.',
      transparency_title: 'Trasparenza',
      transparency_desc:
        'Metodologia pubblica. Fonti verificabili. Limiti dichiarati.',
      rigor_title: 'Rigore',
      rigor_desc:
        'Validazione accademica. Aggiornamento continuo dei dati. Iterazione basata sui riscontri.',
      european_title: 'Europeità',
      european_desc:
        '7 paesi analizzati. Visione autenticamente europea, non un prodotto francese tradotto.',
    },
    contact_cta: {
      section_title: 'Contatto e collaborazione',
      intro:
        'Sei un giornalista, un ricercatore o un potenziale partner?',
      press: 'Contatto stampa',
      general: 'Contatto generale',
      partnerships: 'Partnership',
    },
  },
  contact: {
    hero: {
      title: 'Contatto',
      subtitle:
        'Una domanda, un suggerimento, un tema da approfondire? Leggiamo e rispondiamo a tutti i messaggi.',
    },
    topics: {
      section_title: 'Come possiamo aiutarti?',
      support_title: 'Supporto utenti',
      support_desc: 'Una domanda su un’analisi? Hai riscontrato un bug?',
      press_title: 'Stampa e media',
      press_desc: 'Intervista, comunicato, dati per un articolo',
      partnerships_title: 'Partnership',
      partnerships_desc: 'Collaborazione accademica o istituzionale',
    },
    section_form: 'Inviaci un messaggio',
    field_name: 'Il tuo nome',
    placeholder_name: 'Mario Rossi',
    field_email: 'La tua email',
    field_topic: 'Categoria',
    field_subject: 'Oggetto',
    placeholder_subject: 'In poche parole…',
    field_message: 'Il tuo messaggio',
    placeholder_message: 'Descrivi la tua richiesta (minimo 50 caratteri)…',
    help_message: '50 caratteri minimo, 5000 massimo.',
    topic_support: 'Supporto utenti',
    topic_press: 'Stampa e media',
    topic_partnerships: 'Partnership',
    error_name: 'Inserisci il tuo nome (minimo 2 caratteri).',
    error_email: 'Inserisci un indirizzo email valido.',
    error_subject: 'L’oggetto deve contenere almeno 3 caratteri.',
    error_message_short: 'Il tuo messaggio deve contenere almeno 50 caratteri.',
    error_send:
      'Si è verificato un errore durante l’invio. Riprova tra qualche istante.',
    error_network: 'Errore di rete. Verifica la tua connessione.',
    error_title: 'Invio non riuscito',
    success_title: 'Messaggio inviato',
    success_message:
      'Grazie per il tuo messaggio. Ti risponderemo entro 48 ore lavorative.',
    submit: 'Invia il messaggio',
    submit_loading: 'Invio in corso…',
    gdpr_notice:
      'Inviando questo modulo, accetti che CarPIQ tratti i tuoi dati al solo scopo di risponderti. Nessun uso di marketing, nessuna rivendita.',
    coordinates: {
      section_title: 'Recapiti',
      email_general: 'Email generale',
      email_press: 'Stampa',
      email_partnerships: 'Partnership',
      response_label: 'Tempo di risposta',
      response_value: 'Entro 48 ore lavorative in media',
      location_label: 'Sede',
      location_value: 'Svizzera (regione del Lemano)',
    },
  },
  legal: {
    hero: {
      title: 'Note legali e privacy',
      subtitle:
        'Informazioni legali, informativa sulla privacy, condizioni generali e gestione dei cookie.',
    },
    nav: {
      mentions: 'Note legali',
      privacy: 'Privacy',
      cgu: 'Condizioni d’uso',
      cookies: 'Cookie',
    },
    mentions: {
      section_title: 'Note legali',
      editor_title: 'Editore del sito',
      editor_body:
        'Il sito CarPIQ è edito da Jérémie Blard, fondatore, con sede in Svizzera (regione del Lemano). Contatto: contact@carpiq.eu.',
      hosting_title: 'Hosting',
      hosting_body:
        'Il sito è ospitato da Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA. Maggiori informazioni su vercel.com.',
      ip_title: 'Proprietà intellettuale',
      ip_body:
        'Tutti i contenuti del sito (testi, metodologia, illustrazioni, codice sorgente) sono protetti dal diritto d’autore. Qualsiasi riproduzione senza autorizzazione è vietata.',
    },
    privacy: {
      section_title: 'Informativa sulla privacy',
      intro:
        'CarPIQ rispetta il Regolamento generale sulla protezione dei dati (GDPR) e la legge svizzera sulla protezione dei dati. Raccogliamo solo i dati strettamente necessari al funzionamento del servizio.',
      data_collected_title: 'Dati raccolti',
      data_collected_body:
        'Quando utilizzi CarPIQ, raccogliamo: (1) le risposte che fornisci ai questionari (budget, chilometraggio, ecc.) — memorizzate solo nel tuo browser, mai sui nostri server senza il tuo consenso; (2) il tuo indirizzo email se crei un account; (3) statistiche anonime di navigazione (pagine visitate, durata).',
      no_sale_title: 'Nessuna vendita di dati',
      no_sale_body:
        'CarPIQ non vende, non affitta né condivide i tuoi dati personali con terzi a fini commerciali. Nessuna pubblicità mirata. Nessun retargeting.',
      rights_title: 'I tuoi diritti',
      rights_body:
        'In conformità al GDPR, disponi del diritto di accesso, rettifica, cancellazione, limitazione, portabilità e opposizione riguardo ai tuoi dati personali. Per esercitare questi diritti: contact@carpiq.eu.',
      retention_title: 'Periodo di conservazione',
      retention_body:
        'I messaggi inviati tramite il modulo di contatto sono conservati al massimo 24 mesi. Gli account utente inattivi vengono eliminati dopo 36 mesi senza accesso.',
    },
    cgu: {
      section_title: 'Condizioni generali d’uso',
      intro:
        'L’uso di CarPIQ è gratuito e soggetto alle condizioni indicate di seguito. Accedendo al sito, accetti queste condizioni.',
      service_title: 'Natura del servizio',
      service_body:
        'CarPIQ fornisce una stima del costo totale di proprietà (TCO) di un veicolo a titolo indicativo. I risultati si basano su fonti pubbliche e ipotesi esplicitate nella metodologia. Non costituiscono una consulenza finanziaria o d’acquisto personalizzata.',
      liability_title: 'Limitazione di responsabilità',
      liability_body:
        'CarPIQ non può essere ritenuto responsabile delle decisioni d’acquisto prese sulla base delle analisi fornite. Prezzi, tasse e costi evolvono: spetta all’utente verificare i dati presso le fonti primarie prima di qualsiasi impegno finanziario.',
      conduct_title: 'Condotta accettabile',
      conduct_body:
        'L’accesso automatizzato (scraping, bot) al sito è vietato senza autorizzazione preventiva. I tentativi di sovraccarico, intrusione o uso improprio comporteranno un blocco immediato.',
    },
    cookies: {
      section_title: 'Politica dei cookie',
      intro:
        'CarPIQ utilizza un numero limitato di cookie per garantire il funzionamento del sito e misurarne l’uso in modo anonimo.',
      essential_title: 'Cookie essenziali',
      essential_body:
        'Questi cookie sono necessari al funzionamento del sito (preferenza di lingua, persistenza della sessione). Non possono essere disattivati.',
      analytics_title: 'Cookie analitici (facoltativi)',
      analytics_body:
        'Con il tuo consenso, utilizziamo Plausible Analytics e Mixpanel per capire come viene utilizzato il sito (pagine popolari, tassi di completamento). Questi strumenti non utilizzano identificatori personali e non tracciano le tue attività su altri siti.',
      optout_title: 'Rifiuto e revoca del consenso',
      optout_body:
        'Puoi rifiutare o revocare in qualsiasi momento il tuo consenso ai cookie analitici tramite le impostazioni del tuo browser o contattandoci: contact@carpiq.eu.',
    },
    last_updated: 'Ultimo aggiornamento: ',
  },
  glossary: {
    hero: {
      title: 'Glossario auto',
      subtitle:
        'I 15 termini essenziali per capire il costo reale di un’auto in Europa.',
    },
    nav_label: 'Naviga per lettera',
    entries: {
      tco: {
        title: 'TCO — Costo totale di proprietà',
        body: 'Il TCO (Total Cost of Ownership) è la somma di tutte le spese legate al possesso di un veicolo nel corso della sua vita utile: prezzo d’acquisto, deprezzamento, carburante o energia, assicurazione, manutenzione e fiscalità. È l’indicatore centrale di CarPIQ, espresso in euro al mese per facilitare il confronto tra modelli. Rivela spesso che l’auto più economica all’acquisto non è la più economica nell’uso.',
      },
      depreciation: {
        title: 'Deprezzamento',
        body: 'Perdita di valore di un veicolo nel tempo. Di solito la componente maggioritaria del TCO nei primi anni: un veicolo nuovo può perdere il 20-30 % del suo valore già nel primo anno, poi si stabilizza su una curva decrescente. Il deprezzamento dipende dal modello, dal mercato nazionale, dal chilometraggio e dallo stato. CarPIQ modellizza questa curva per livelli a 1, 2, 5, 7 e 10 anni a partire da dati di rivendita certificati.',
      },
      wltp: {
        title: 'WLTP',
        body: 'Worldwide Harmonised Light Vehicles Test Procedure. Norma europea di omologazione per misurare il consumo e le emissioni di CO₂ dei veicoli leggeri, in vigore dal 2017. Più rappresentativa della vecchia norma NEDC, ma resta sottostimata rispetto al consumo reale (in media il 15-25 % al di sotto). CarPIQ utilizza il consumo Spritmonitor (reale degli utenti) anziché WLTP per i suoi calcoli.',
      },
      spritmonitor: {
        title: 'Spritmonitor',
        body: 'Piattaforma tedesca in cui oltre 3 milioni di automobilisti europei inseriscono i propri consumi reali. Fonte di riferimento per CarPIQ: riflette l’uso reale sul campo, clima europeo incluso, a differenza del WLTP misurato in laboratorio. Spritmonitor consente di cogliere le differenze tra costruttori e tra motorizzazioni in condizioni di guida reali.',
      },
      adac: {
        title: 'ADAC',
        body: 'Allgemeiner Deutscher Automobil-Club. Il più grande automobile club d’Europa (21 milioni di soci). Pubblica ogni anno l’ADAC Cost Calculator, riferimento europeo per i costi di manutenzione per marchio, modello e categoria. CarPIQ utilizza questi dati per stimare manutenzione e riparazioni, modulandoli in base all’età e al chilometraggio cumulato del veicolo.',
      },
      bev: {
        title: 'BEV — Veicolo 100 % elettrico',
        body: 'Battery Electric Vehicle. Veicolo alimentato unicamente da un motore elettrico, alimentato da una batteria ricaricabile alla rete o a una colonnina. Nessun motore termico, nessuna emissione diretta di CO₂. Costo d’uso generalmente più basso del termico (carburante, manutenzione), ma prezzo d’acquisto più elevato e talvolta deprezzamento più marcato. Esempi: Renault 5 E-Tech, Tesla Model Y, Volkswagen ID.4.',
      },
      phev: {
        title: 'PHEV — Veicolo ibrido plug-in',
        body: 'Plug-in Hybrid Electric Vehicle. Combinazione di un motore termico e di un motore elettrico con batteria ricaricabile alla rete (autonomia elettrica tipica: 40-80 km). Permette un uso 100 % elettrico per i tragitti brevi e termico per quelli lunghi. L’interesse dipende fortemente dall’uso reale: un PHEV mai ricaricato consuma più di un termico equivalente a causa del peso aggiuntivo della batteria.',
      },
      hev: {
        title: 'HEV — Veicolo ibrido (non ricaricabile)',
        body: 'Hybrid Electric Vehicle. Ibrido classico: motore termico principale assistito da un motore elettrico alimentato da una piccola batteria ricaricata tramite recupero di energia in frenata. Nessuna presa di ricarica. Consumo ridotto (15-25 %) rispetto a un termico equivalente, soprattutto in città. Esempi: Toyota Yaris Hybrid, Honda Jazz e:HEV.',
      },
      mhev: {
        title: 'MHEV — Ibrido leggero',
        body: 'Mild Hybrid Electric Vehicle. Sistema a 48 V che assiste un motore termico senza poter procedere in elettrico puro. Riduce leggermente il consumo (5-10 %) in città e facilita la partenza. Spesso presente come opzione di base sui veicoli termici moderni.',
      },
      body_type: {
        title: 'Carrozzeria',
        body: 'Tipo morfologico di un veicolo, che ne determina la silhouette e l’uso tipico. Categorie principali: citycar (compatta, urbana), berlina (3 volumi, lunghe distanze), station wagon (spazio di carico), SUV (rialzato, polivalente), monovolume (interno modulabile, familiare), coupé (sportiva, 2 porte). La carrozzeria influisce direttamente su comfort, consumo e prezzo.',
      },
      segment: {
        title: 'Segmento',
        body: 'Classificazione europea dei veicoli per dimensione e posizionamento, da A (microcittadina, es.: Fiat 500) a F (grande ammiraglia premium, es.: Mercedes Classe S), con sottosegmenti J (SUV) e M (monovolume). Permette un confronto coerente tra concorrenti. CarPIQ utilizza i segmenti per proporre alternative pertinenti a un modello dato.',
      },
      malus: {
        title: 'Malus ecologico',
        body: 'Tassa all’acquisto o all’immatricolazione applicata ai veicoli più emettitori di CO₂. La tabella varia secondo i paesi: in Francia, il malus 2026 parte da 113 g CO₂/km e può superare i 60.000 € per i veicoli più inquinanti. In Svizzera esiste sotto forma di tassa cantonale sui veicoli a motore. Questa tassa pesa sul TCO e favorisce le motorizzazioni sobrie.',
      },
      bonus: {
        title: 'Bonus ecologico',
        body: 'Aiuto economico all’acquisto di veicoli a basse emissioni, principalmente BEV nuovi e talvolta PHEV o usati recenti. Importi e condizioni variabili secondo paesi e anni: in Francia, il bonus BEV 2026 può raggiungere i 4.000 €. In Svizzera non esiste a livello federale, ma alcuni cantoni offrono aiuti. Da detrarre dal prezzo d’acquisto per valutare il costo reale di un veicolo.',
      },
      ice: {
        title: 'ICE — Motore termico',
        body: 'Internal Combustion Engine. Indica le motorizzazioni a combustione interna classiche (benzina, diesel). Rappresenta ancora la maggioranza del parco europeo, ma la sua quota di mercato nelle vendite di veicoli nuovi diminuisce a favore delle motorizzazioni elettrificate. Costo d’uso molto dipendente dal prezzo del carburante. CarPIQ tratta benzina e diesel separatamente date le loro differenze di prezzo e fiscalità.',
      },
      monthly_cost: {
        title: 'Costo mensile',
        body: 'Indicatore sintetico espresso in euro al mese, ottenuto dividendo il TCO totale previsto su un periodo di possesso dato (tipicamente 5 anni) per il numero di mesi. Permette una lettura immediata del costo e un confronto diretto con un finanziamento o un noleggio. Da non confondere con la rata di un finanziamento, che copre solo l’acquisto e non i costi d’uso.',
      },
    },
  },
  tokens: {
    title: 'Design Token CarPIQ V2',
    intro: 'Riferimento visivo dei token definiti in global.css',
    primary_colors: 'Colori primari',
    semantic_colors: 'Colori semantici',
    typography: 'Tipografia',
    typography_display: 'Display (Playfair Display)',
    typography_body: 'Body (DM Sans)',
    typography_sample_brand: 'CarPIQ',
    typography_sample_h1: 'Comparatore',
    typography_sample_h2: 'Comparatore auto',
    typography_sample_h3: 'Quale auto comprare?',
    typography_sample_body:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    buttons_prototype: 'Pulsanti (prototipi — restyling Fase 2)',
    button_primary_teal: 'Primario teal',
    button_accent_amber: 'Accento amber',
    button_secondary: 'Secondario',
    button_tertiary: 'Link terziario',
    teal_label: 'Teal (primario)',
    amber_label: 'Amber (accento)',
    back_home: 'Torna alla home',
  },
  components: {
    title: 'Componenti atomici',
    intro:
      'Riferimento visivo dei 5 componenti atomici della Fase 2: Button, Input, Badge, Icon, Card.',
    variants: 'Varianti',
    sizes: 'Dimensioni',
    states: 'Stati',
    with_icons: 'Con icone',
    full_width: 'Larghezza piena',
    paddings: 'Padding',
    catalog: 'Catalogo',
    section_button: 'Button',
    section_button_desc:
      '3 varianti × 3 dimensioni + stati disabled / loading + icone.',
    section_input: 'Input',
    section_input_desc:
      'Campo di testo o select con label, aiuto, stato di errore.',
    section_badge: 'Badge',
    section_badge_desc:
      '6 varianti semantiche × 2 dimensioni. Icona facoltativa.',
    section_icon: 'Icon',
    section_icon_desc_pre: 'Wrapper leggero attorno a lucide-vue-next.',
    section_icon_desc_post: 'icone mappate.',
    section_card: 'Card',
    section_card_desc: '3 varianti × 4 padding. Componente statico.',
    button_primary: 'Primario',
    button_secondary: 'Secondario',
    button_ghost: 'Ghost',
    button_small: 'Small',
    button_medium: 'Medium (predefinito)',
    button_large: 'Large',
    button_normal: 'Normale',
    button_disabled: 'Disattivato',
    button_loading: 'Caricamento…',
    button_next: 'Avanti',
    button_prev: 'Indietro',
    button_validate: 'Conferma',
    button_close: 'Chiudi',
    button_fullwidth: 'Pulsante larghezza piena',
    input_email_label: 'Indirizzo email',
    input_email_help: 'Non condivideremo mai la tua email.',
    input_budget_label: 'Budget mensile (€)',
    input_budget_help: 'Rata mensile massima accettabile.',
    input_country_label: 'Paese',
    input_country_placeholder: '— Seleziona —',
    input_email_error: 'Formato email non valido.',
    input_disabled_label: 'Campo disattivato',
    input_disabled_value: 'Valore fisso',
    input_ref_label: 'Riferimento',
    input_ref_help: 'Sola lettura.',
    badge_default: 'Default',
    badge_recommended: 'Consigliato',
    badge_new: 'Nuovo',
    badge_validated: 'Convalidato',
    badge_warning: 'Attenzione',
    badge_error: 'Errore',
    badge_small: 'Small',
    badge_medium: 'Medium',
    badge_electric: 'Elettrico',
    badge_petrol: 'Benzina',
    badge_verified: 'Verificato',
    badge_info: 'Info',
    card_default_title: 'Default',
    card_default_desc: 'Bordo leggero + ombra sottile. Uso comune.',
    card_elevated_title: 'Elevated',
    card_elevated_desc:
      'Ombra più marcata. Card prominenti (hero, risultato).',
    card_outlined_title: 'Outlined',
    card_outlined_desc: 'Solo bordo, nessuna ombra. Più discreto.',
    card_padding_none: 'padding="none"',
    card_padding_sm: 'padding="sm" (16px)',
    card_padding_md: 'padding="md" (24px, predefinito)',
    card_padding_lg: 'padding="lg" (32px)',
    footer_label: 'CarPIQ V2 — Componenti atomici',
  },
  countries: {
    fr: 'Francia',
    be: 'Belgio',
    ch: 'Svizzera',
    de: 'Germania',
    nl: 'Paesi Bassi',
    it: 'Italia',
    es: 'Spagna',
  },
  footer: {
    methodology: 'Metodologia',
    about: 'Chi siamo',
    contact: 'Contatto',
    legal: 'Note legali',
    privacy: 'Privacy',
    glossary: 'Glossario',
    copyright: 'CarPIQ — Comparatore auto europeo indipendente',
    no_ads:
      'Nessuna pubblicità, nessuna partnership commerciale, nessuna commissione.',
  },
};
export default it;
