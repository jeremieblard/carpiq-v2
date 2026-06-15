/**
 * es.ts — Diccionario español (ES).
 *
 * Traducción del diccionario FR (fuente de verdad). Estructura y claves
 * IDÉNTICAS a fr.ts (de lo contrario TypeScript se queja).
 *
 * ⚠️ A REVISAR POR UN HABLANTE NATIVO antes del lanzamiento: secciones legal.*
 * (RGPD/derecho), methodology.*, about.bio y marketing institucional.
 * Términos técnicos conservados: TCO, WLTP, BEV/PHEV/HEV/MHEV/ICE, ADAC,
 * Spritmonitor, IMD, Innosuisse, Plausible, Mixpanel, Vercel.
 */
const es = {
  common: {
    site_name: 'CarPIQ',
    tagline: 'Comparador de coches europeo independiente',
    tagline_short: 'Comparador de coches europeo',
    skip_to_content: 'Ir al contenido principal',
  },
  consent: {
    message: 'CarPIQ utiliza cookies y recopila datos para mejorar tu experiencia.',
    essential: 'Cookies esenciales (siempre activas)',
    analytics: 'Análisis y mejora del producto',
    b2b: 'Datos agregados para socios B2B',
    reject: 'Rechazar todo',
    customize: 'Guardar mis preferencias',
    accept: 'Aceptar todo',
    privacy_link: 'Política de privacidad',
  },
  parcours: {
    class: {
      budget: 'Prioridad',
      usage: 'Uso',
      vehicle: 'Vehículo',
      context: 'Contexto',
    },
    banner: {
      budget: 'Tu prioridad',
      usage: 'Tu uso',
      vehicle: 'Tu vehículo',
      context: 'Tu contexto',
    },
    progress: {
      step: 'Paso',
    },
    budget: {
      heading: 'Tu presupuesto',
      hint: 'El precio de compra del vehículo, nuevo o reciente. Luego calculamos el coste mensual real a 5 años.',
    },
    pref: {
      heading: '¿Qué es lo que más te importa?',
      cost: {
        title: 'Coste mínimo',
        hint: 'Lo más económico a largo plazo, con todos los gastos incluidos.',
      },
      ratio: {
        title: 'Relación calidad-precio',
        hint: 'El mejor equilibrio entre precio, fiabilidad y prestaciones.',
      },
      premium: {
        title: 'Categoría',
        hint: 'Acabado, marca y confort de alta gama.',
      },
      sport: {
        title: 'Placer de conducción',
        hint: 'Carácter, dinamismo y sensaciones.',
      },
      eco: {
        title: 'Impacto reducido',
        hint: 'Bajas emisiones y eficiencia energética.',
      },
      family: {
        title: 'Practicidad familiar',
        hint: 'Espacio, modularidad y seguridad en el día a día.',
      },
      idk: {
        title: 'No lo sé',
        hint: 'Déjate guiar por unas preguntas sencillas.',
      },
    },
    nv: {
      usage: {
        heading: '¿Con qué frecuencia conduces?',
        occasional: { title: 'Ocasionalmente', hint: 'Fines de semana, compras' },
        regular: { title: 'Regularmente', hint: 'Trayectos al trabajo, colegio' },
        intensive: { title: 'Intensivamente', hint: 'Gran kilometraje, largas distancias' },
      },
      archetype: {
        heading: '¿Qué estilo de coche te atrae?',
        hint: 'Selecciona 1 o 2 estilos que encajen contigo.',
        limit: 'Has alcanzado el límite de 2 estilos.',
        sportif: { title: 'Deportivo', hint: 'Líneas marcadas, placer de conducción' },
        elegant: { title: 'Elegante', hint: 'Berlina refinada, sofisticación' },
        moderne: { title: 'Moderno', hint: 'Futurista, eléctrico, alta tecnología' },
        robuste: { title: 'Robusto', hint: 'SUV imponente, espíritu aventurero' },
        epure: { title: 'Sobrio', hint: 'Diseño limpio y funcional' },
        pratique: { title: 'Práctico', hint: 'Espacio, modularidad, seguridad' },
      },
      family: {
        heading: '¿Cuántas personas viajan habitualmente contigo?',
        solo: { title: 'Solo o en pareja', hint: '2 personas de media' },
        family: { title: 'Con mi familia', hint: 'Niños a transportar (2-4 personas)' },
        large: { title: 'Familia numerosa', hint: '5 personas o más' },
      },
      constraint: {
        heading: '¿Tienes alguna necesidad particular?',
        hint: 'Opcional — marca lo que corresponda.',
        charging_socket: 'Garaje con enchufe eléctrico',
        bulky_cargo: 'Familia numerosa 4+',
        ecology: 'La ecología es importante para mí',
        long_autonomy: 'Autonomía para trayectos largos',
      },
      axis: {
        statut: { prestige: 'El más prestigioso', balanced: 'Estatus equilibrado', accessible: 'El más accesible' },
        innovation: { hightech: 'El más tecnológico', balanced: 'Tecnología equilibrada', conventional: 'Más convencional' },
        robustesse: { rugged: 'El más robusto', balanced: 'Polivalente equilibrado', urban: 'Más urbano' },
        sobriete: { purest: 'Diseño más sobrio', balanced: 'Bien equilibrado', expressive: 'Más expresivo' },
        praticite: { versatile: 'El más polivalente', balanced: 'Bien equilibrado', minimal: 'Más minimalista' },
        eco: { min: 'Huella mínima', balanced: 'Buen equilibrio ecológico', accessible: 'Lo más asequible' },
        family: { roomiest: 'El más espacioso', balanced: 'Equilibrado para la familia', compact: 'Compacto y funcional' },
        sport: { sportiest: 'El más deportivo', balanced: 'Equilibrado dinámico', comfort: 'Confort prioritario' },
        mileage: { cheapest: 'Máximo ahorro por km', balanced: 'Equilibrio autonomía/coste', comfort: 'Confort en trayectos largos' },
        pt: {
          electric: 'Totalmente eléctrico', hybrid: 'Híbrido flexible', thermal: 'Combustión probada',
          hybrid_eco: 'Híbrido económico', thermal_recent: 'Combustión reciente', thermal_proven: 'Combustión probada',
        },
        budget: {
          small: 'Económico', mid: 'Equilibrado', large: 'Cómodo',
          eco_small: 'Presupuesto eco pequeño', eco_mid: 'Presupuesto eco medio', eco_large: 'Presupuesto eco amplio',
          family_small: 'Presupuesto familiar pequeño', family_mid: 'Familiar medio', family_large: 'Familiar amplio',
          sport_small: 'Presupuesto deportivo pequeño', sport_mid: 'Deportivo medio', sport_large: 'Deportivo amplio',
          mileage_small: 'Presupuesto rentable pequeño', mileage_mid: 'Medio coste/confort', mileage_large: 'Amplio todo confort',
        },
      },
      results: {
        heading: 'Aquí tienes 3 opciones que se ajustan a tu perfil',
        subtitle_tpl: 'Según tus respuestas, 3 opciones de nivel equivalente.',
        recommended: 'Nuestra recomendación',
        per_month: '/mes',
        all_inclusive: 'todo incluido',
        choose: 'Añadir al garaje',
        empty: 'Ninguna opción dentro de este presupuesto.',
        at_purchase: 'en la compra',
        cost_title: 'Entender tu coste',
        view_listings: 'Ver anuncios',
        view_detailed_label: 'Ver análisis detallado',
        view_detailed_sub: 'Explora la comparativa completa, todas las edades y todas las motorizaciones.',
        modify: 'Modificar mis criterios',
      },
      cost: {
        perte_valeur: 'Pérdida de valor',
        energie: 'Energía',
        entretien_rep: 'Mantenimiento y reparaciones',
        assurance_taxes: 'Seguro e impuestos',
      },
      reasoning: {
        answers_title: 'Tus respuestas',
        rationale_title: 'Nuestro razonamiento',
        rationale: 'Hemos cruzado tu uso, tu perfil y tu presupuesto para proponerte tres opciones equilibradas.',
        cat_usage: 'Uso',
        cat_family: 'Familia',
        cat_constraint: 'Necesidad',
      },
    },
    km: {
      heading: '¿Cuántos kilómetros al año?',
      u10: { title: 'Menos de 10.000 km', hint: 'Uso ocasional o trayectos cortos.' },
      m20: { title: '10.000 a 20.000 km', hint: 'Uso regular, casa-trabajo.' },
      m35: { title: '20.000 a 35.000 km', hint: 'Gran kilometraje, trayectos largos frecuentes.' },
      o35: { title: 'Más de 35.000 km', hint: 'Uso muy intensivo.' },
    },
    trips: {
      heading: '¿Qué tipo de trayectos sueles hacer?',
      short: { title: 'Cortos', hint: 'Ciudad y alrededores, menos de 30 km.' },
      mixed: { title: 'Variados', hint: 'Una mezcla de ciudad y carretera.' },
      long: { title: 'Largos', hint: 'A menudo en autopista, más de 80 km.' },
      vlong: { title: 'Muy largos', hint: 'Grandes trayectos regulares, larga distancia.' },
    },
    charging: {
      heading: '¿Podrías recargar en casa?',
      no: { title: 'No', hint: 'Sin punto de carga accesible.' },
      maybe: { title: 'Quizás', hint: 'Posible pero aún no instalado.' },
      socket: { title: 'Sí', hint: 'Enchufe o punto de carga disponible en casa.' },
    },
    vehicle: {
      heading: '¿Qué tipo de vehículo buscas?',
      subtitle: 'Selecciona hasta 2 carrocerías.',
      modifiers: 'Opciones',
      modifiers_hint: 'Opcional — afina la búsqueda.',
      limit: 'Has alcanzado el límite de 2 carrocerías.',
      relationship: {
        heading: 'Para ti, tu coche es más bien…',
        transport: 'Transporte',
        plaisir: 'Placer',
      },
    },
    body: {
      mini: 'Microurbano',
      mini_hint: 'Muy compacto, ideal en ciudad.',
      small: 'Urbano',
      small_hint: 'Versátil y manejable.',
      compact: 'Compacto',
      compact_hint: 'Berlina del día a día, buen compromiso.',
      saloon: 'Berlina',
      saloon_hint: 'Espacioso, cómodo en carretera.',
      executive: 'Gran turismo',
      executive_hint: 'Alta gama, largas distancias.',
      coupe: 'Cupé / deportivo',
      coupe_hint: 'Perfil bajo, vocación dinámica.',
    },
    bodytype: {
      citadine:     { title: 'Urbano',           hint: 'Compacto, manejable, ideal en ciudad.' },
      compact:      { title: 'Compacto',         hint: 'Versátil, equilibrio ciudad/carretera.' },
      berline:      { title: 'Berlina',          hint: 'Maletero cerrado, confort en carretera.' },
      break:        { title: 'Familiar',         hint: 'Maletero largo, máximo volumen de carga.' },
      suv_urbain:   { title: 'SUV urbano',       hint: 'Posición elevada, tamaño compacto.' },
      suv_familial: { title: 'SUV familiar',     hint: 'Posición elevada, espacio para la familia.' },
      coupe:        { title: 'Cupé / deportivo', hint: 'Perfil bajo, vocación dinámica.' },
      monospace:    { title: 'Monovolumen',      hint: 'Máxima modularidad, 5-7 plazas.' },
    },
    mod: {
      suv: 'Versión SUV',
      suv_hint: 'Posición de conducción elevada.',
      break: 'Versión familiar',
      break_hint: 'Maletero alargado, más carga.',
      awd: 'Tracción total',
      awd_hint: '4 ruedas motrices, útil en condiciones difíciles.',
    },
    urban: {
      heading: '¿Dónde conduces principalmente?',
      city: { title: 'En ciudad', hint: 'Zona urbana, trayectos cortos y frecuentes.' },
      rural: { title: 'En el campo', hint: 'Zona rural, más carretera.' },
    },
    age: {
      heading: 'Tu franja de edad',
      u22: { title: '18-21 años' },
      u26: { title: '22-25 años' },
      u30: { title: '26-29 años' },
      '30': { title: '30-39 años' },
      '40': { title: '40-44 años' },
      '45': { title: '45-59 años' },
      '60': { title: '60-69 años' },
      '70': { title: '70 años o más' },
    },
    dept: {
      heading: 'Tu provincia (opcional)',
      hint: 'Afina el cálculo (seguro, condiciones invernales para el eléctrico).',
      invalid: 'Código de provincia no reconocido — el cálculo usará una media nacional.',
    },
    // Preferencia de origen del fabricante (Clase 4 contexto, opcional)
    origin: {
      heading: 'Tu preferencia de origen de la marca',
      hint: 'Opcional',
      fr: 'Francia',
      de: 'Alemania',
      it: 'Italia',
      se: 'Suecia',
      es: 'España',
      gb: 'Reino Unido',
      jp: 'Japón',
      kr: 'Corea del Sur',
      us: 'EE. UU.',
      cn: 'China',
      relaxed_note: 'Ningún vehículo del país/países elegido(s) cumple tus otros criterios — estas son las opciones más cercanas.',
    },
    bev: {
      range_note: 'Para uso de larga distancia, se han excluido los vehículos eléctricos de baja autonomía.',
    },
    country: {
      heading: 'Tu país',
      hint: 'Determina la fiscalidad, los incentivos y el mercado de referencia.',
      ch: 'Suiza',
      fr: 'Francia',
      de: 'Alemania',
      be: 'Bélgica',
      nl: 'Países Bajos',
      it: 'Italia',
      es: 'España',
    },
    region: {
      heading: 'Tu región',
      hint: 'Afina el seguro y las condiciones locales.',
      placeholder: 'Seleccionar…',
      fr_invalid: 'Código de provincia no reconocido.',
    },
    geo: {
      label: 'Detectar mi país automáticamente',
      detecting: 'Detección en curso…',
      detected: 'Te encuentras en: {country}',
      confirm: '¿Te encuentras en {country}?',
      yes: 'Sí',
      no: 'No',
      unavailable: 'Detección no disponible — selecciona tu país manualmente.',
    },
    why: {
      label: '¿Por qué estas preguntas?',
      budget: 'Tu presupuesto orienta la selección de vehículos. La prioridad (coste, placer, familia…) desempata entre modelos equivalentes y hace variar la marca elegida.',
      usage: 'El kilometraje, el tipo de trayectos y la posibilidad de recarga determinan la motorización más económica para tu caso. Un eléctrico sin enchufe en casa cuesta más que un gasolina con alto consumo.',
      vehicle: 'La carrocería filtra los modelos compatibles con tu uso. Las opciones (SUV, familiar, tracción total) afinan aún más la búsqueda.',
      context: 'El país y la región influyen en la fiscalidad, el precio de la energía y el coste del seguro. La edad del conductor afecta mucho a la prima del seguro.',
    },
    nav: {
      prev: 'Anterior',
      next: 'Continuar',
      submit: 'Ver mi recomendación',
      submitting: 'Calculando…',
    },
    segment: {
      mini: 'Urbano',
      small: 'Compacto',
      compact: 'Compacto',
      saloon: 'Berlina',
      executive: 'Berlina de gran turismo',
      coupe_sport: 'Cupé deportivo',
      mono: 'Monovolumen',
      compact_break: 'Familiar compacto',
      saloon_break: 'Familiar',
      suv_urban: 'SUV urbano',
      suv_compact: 'SUV compacto',
      suv_family: 'SUV familiar',
      suv_large: 'SUV grande',
    },
    result: {
      best_option: 'TU MEJOR OPCIÓN',
      per_month: '/ mes',
      all_inclusive: 'todo incluido',
      see_details: 'Ver detalles →',
      modify_criteria: 'Modificar mis criterios',
      add_to_garage: 'Añadir al garaje',
      see_alternatives_tpl: 'Ver {n} alternativas',
      hide_alternatives: 'Contraer',
      compare_with: 'Comparar con otro',
      purchase_price: 'Precio de compra',
      age_new: 'Nuevo',
      age_2: '2 años',
      age_5: '5 años',
      age_7: '7 años',
      age_10: '10 años',
      strict_badge: 'Cumple todos tus criterios',
      no_match_title_tpl: 'Ningún {requestedSeg} cumple tus criterios con {budget}',
      no_match_alternative_tpl: 'Es un {actualSeg}, no un {requestedSeg}',
      no_match_advice: 'Aumenta tu presupuesto, explora otra edad o amplía tus criterios.',
      age_comparator_title: 'El mismo presupuesto, distintas edades',
      age_comparator_subtitle: 'Esto es lo que permite tu presupuesto según la edad del vehículo',
      age_col_new: 'NUEVO',
      age_col_2: 'OCASIÓN 2 AÑOS',
      age_col_5: 'OCASIÓN 5 AÑOS',
      age_col_7: 'OCASIÓN 7 AÑOS',
      age_col_10: 'OCASIÓN 10 AÑOS',
      recommended_badge: 'RECOMENDADO',
      no_match: 'No hay vehículo disponible a esta edad dentro de tu presupuesto',
      scroll_hint: '→ desliza para ver todas las edades',
      why_title: 'Por qué esta recomendación',
      why_synthesis: 'La elección óptima para tu presupuesto y tu perfil.',
      why_savings:
        'Con tu perfil ({pref}), la motorización {pt} ofrece la mejor ' +
        'relación de coste total. Ahorras {savings}/mes frente a un ' +
        'gasolina equivalente. Esta recomendación tiene en cuenta tu ' +
        'kilometraje, tipo de trayectos y los incentivos fiscales aplicables.',
      why_overpay:
        'Con tu perfil ({pref}), la motorización {pt} sigue siendo pertinente ' +
        'a pesar de un sobrecoste de unos {savings}/mes frente al gasolina. ' +
        'Este sobrecoste se compensa con los beneficios en autonomía, agrado o ' +
        'medioambiente según las prioridades que has indicado.',
      why_closing:
        'Explora las edades de arriba para ver el impacto en el vehículo ' +
        'recomendado, o consulta el desglose de costes a continuación.',
      alternatives_title: 'Otras opciones pertinentes',
      alternatives_subtitle: 'Según tus criterios, estos vehículos también son buenas alternativas',
      delta_more: '+ {amount}/mes',
      delta_less: '− {amount}/mes',
      reason_more: 'Pásate a {pt} por {amount}/mes adicionales',
      reason_less: 'Ahorra {amount}/mes con {pt}',
      reason_equal: 'Coste equivalente con {pt}',
      details_monthly: 'Desglose del coste mensual',
      details_pt_compare: 'Comparación por motorización',
      details_methodology: 'Metodología aplicada',
      details_sources: 'Fuentes de los datos',
      details_methodology_soon:
        'La descripción detallada de la metodología CarPIQ ' +
        '(cálculos, hipótesis, alcance de los costes incluidos) se publicará próximamente.',
      details_sources_soon:
        'Las fuentes de datos (precios de catálogo, curvas de depreciación, ' +
        'tablas de seguros, estadísticas de mantenimiento) se detallarán próximamente.',
      comparison_title: 'Comparación por motorización',
      breakdown_title: 'Desglose del coste mensual',
      col_pt: 'Motorización',
      col_entry: 'Precio de entrada',
      col_monthly: 'Coste mensual',
      tag: 'Recomendado',
      depr5: 'Depreciación a 5 años',
      energy: 'Energía / año',
      maint: 'Mantenimiento / año',
      rep: 'Reparaciones / año',
      monthly_total: 'Coste mensual total',
      question_tpl: 'Con {budget}, ¿qué puedes comprar?',
      question_subtitle:
        'Nuevo, 2, 5, 7 o 10 años: coches distintos por el mismo presupuesto.',
      reset_view: 'Volver al mejor presupuesto',
      shift_prev: 'Edad anterior',
      shift_next: 'Edad siguiente',
      age_new_long: 'nuevo',
      age_2_long: 'ocasión 2 años',
      age_5_long: 'ocasión 5 años',
      age_7_long: 'ocasión 7 años',
      age_10_long: 'ocasión 10 años',
      best_budget_tag: 'MEJOR COSTE MENSUAL',
      best_budget_badge: 'Cumple todos tus criterios',
      tag_best_budget: 'MEJOR PRESUPUESTO',
      tag_same_category: 'Misma categoría',
      tag_same_model_lower_price: 'Mismo modelo — precio reducido',
      tag_segment_upgrade: '✓ Más coche — segmento superior',
      tag_more_car: '✓ Más coche por tu presupuesto',
      investment_label: 'inversión',
      out_of_strict_budget_label: 'fuera de presupuesto estricto',
      out_of_strict_budget_intro: 'Fuera de presupuesto estricto — los más cercanos disponibles:',
      save_per_month_vs_new: '{amount}/mes frente a nuevo',
      save_total_vs_new: '−{amount} ahorrado frente a nuevo',
      also_top_in_tpl: 'También top en: {ages}',
      new_ref_tpl: '(nuevo {price})',
      column_empty: 'No hay vehículo disponible con este presupuesto para esta edad.',
      pt_group: {
        electric: 'Eléctrico',
        hybrid: 'Híbrido',
        thermal: 'Combustión',
      },
      arg: {
        electric_1: 'Sin emisiones directas',
        electric_2: 'Recarga en casa posible',
        hybrid_1: 'Sin necesidad de recargar',
        hybrid_2: 'Consumo reducido en ciudad',
        thermal_1: 'Red de estaciones densa',
        thermal_2: 'Sin limitación de recarga',
      },
    },
    pt: {
      ice: 'Gasolina',
      hev: 'Híbrido',
      phev: 'Híbrido enchufable',
      bev: 'Eléctrico',
      die: 'Diésel',
    },
    error: 'El cálculo ha fallado. Vuelve a intentarlo en un momento.',
  },
  meta: {
    home_title: 'CarPIQ: comparador de coches europeo independiente',
    home_description:
      'Calcula el coste mensual real de un coche en 3 minutos. Metodología transparente, sin publicidad, sin sesgo comercial. 7 países europeos.',
    methodology_title:
      'Metodología CarPIQ: cómo calculamos el TCO de los coches',
    methodology_description:
      'Descubre nuestra metodología transparente: fuentes de datos, algoritmos TCO, validación académica con IMD. Un enfoque riguroso para decisiones informadas.',
    about_title: 'Sobre CarPIQ: quiénes somos',
    about_description:
      'Descubre la historia y el equipo detrás de CarPIQ, el comparador de coches europeo independiente. Visión, valores, fundador.',
    contact_title: 'Contacto CarPIQ',
    contact_description:
      'Contacta con el equipo de CarPIQ: soporte al usuario, prensa, colaboraciones. Respuesta en 48 horas laborables.',
    legal_title: 'Aviso legal y privacidad | CarPIQ',
    legal_description:
      'Aviso legal, política de privacidad, condiciones generales y gestión de cookies de CarPIQ.',
    glossary_title: 'Glosario del automóvil CarPIQ: TCO, depreciación, WLTP…',
    glossary_description:
      'Todos los términos clave para entender el coste real de un coche en Europa: TCO, depreciación, WLTP, bonus/malus, BEV, PHEV, segmentos y carrocerías.',
    parcours_title: 'Encuentra tu coche ideal | CarPIQ',
    parcours_description:
      'Responde a unas preguntas y descubre la motorización y el vehículo con el mejor coste mensual para tu uso. Sin publicidad, sin sesgo.',
  },
  nav: {
    home: 'Inicio',
    methodology: 'Metodología',
    about: 'Sobre nosotros',
    glossary: 'Glosario',
    contact: 'Contacto',
    tokens: 'Design tokens',
    components: 'Componentes',
    open_menu: 'Abrir el menú',
    close_menu: 'Cerrar el menú',
  },
  language: {
    label: 'Idioma',
    current: 'Español',
    switch_to: 'Cambiar de idioma',
    fr: 'Francés',
    en: 'Inglés',
  },
  home: {
    hero: {
      title: 'Encuentra tu coche.',
      subtitle: 'Coste real personalizado.',
      image_alt:
        'Vista panorámica de una carretera europea con coches, que ilustra la elección de automóvil',
    },
    intro: {
      heading: 'Elegir un coche se ha convertido en un quebradero de cabeza.',
      questions: '¿Eléctrico o híbrido? ¿Nuevo o de ocasión?',
      promise: 'CarPIQ te da LA respuesta:',
      point_1:
        'Modelos que se ajustan de verdad a tus necesidades, con el coste total más bajo para tu uso.',
      point_2:
        'Compara el coste real de tu coche actual con el de tu próximo.',
      point_3:
        'Base de datos única que ofrece la estimación de coste total más precisa del mercado europeo.',
    },
    ctas: {
      question: '¿Qué quieres hacer?',
      find: {
        title: 'Encontrar mi futuro coche',
        description:
          'Análisis personalizado según tu presupuesto y tus necesidades',
        duration: '~3 minutos',
        button: 'Empezar',
        image_alt:
          'Ilustración de un concesionario con varios modelos para comparar',
      },
      analyze: {
        title: 'Analizar mi coche actual',
        description: 'Comprende el coste real de tu coche hoy',
        duration: '~2 minutos',
        button: 'Empezar',
        image_alt:
          'Ilustración de un coche analizado con datos financieros mostrados',
      },
      hesitating: 'No sé por dónde empezar → Guíame',
    },
    process: {
      section_title: 'Cómo funciona',
      step_1: {
        title: 'Tus criterios',
        description:
          'Unas preguntas sobre tu presupuesto, tus trayectos, tus preferencias',
      },
      step_2: {
        title: 'Nuestro análisis',
        description:
          'Metodología rigurosa aplicada a más de 500 modelos europeos',
      },
      step_3: {
        title: 'Tu recomendación',
        description:
          'El coche que se ajusta a ti, con su coste mensual real',
      },
    },
    values: {
      section_title: 'Por qué CarPIQ',
      independent: {
        title: 'Independiente y neutral',
        description:
          'Sin publicidad, sin vínculos comerciales con los fabricantes',
      },
      transparent: {
        title: 'Metodología transparente',
        description:
          'Fuentes de datos abiertas, cálculos verificables, hipótesis explícitas',
      },
      european: {
        title: 'Visión europea',
        description: '7 países analizados, fiscalidad incluida, precios reales del mercado',
      },
    },
    methodology_preview: {
      section_title: 'Nuestra metodología',
      preview:
        'El coste mensual de un coche incluye la depreciación, el combustible, el seguro, el impuesto y el mantenimiento. CarPIQ calcula cada uno de estos conceptos según tu perfil y compara más de 500 modelos europeos en 7 países.',
      link: 'Descubrir la metodología completa',
    },
  },
  methodology: {
    hero: {
      title: 'Nuestra metodología: el rigor al servicio de tu decisión',
      subtitle:
        'Comprende cómo CarPIQ calcula el coste real de un coche. Fuentes, algoritmos y validaciones transparentes.',
    },
    approach: {
      section_title: 'Nuestro enfoque',
      principle_1: {
        title: 'Solo datos primarios',
        description:
          'Sin medias del sector. Cada cifra procede de una fuente verificable: fabricantes, ADAC, Spritmonitor, autoridades fiscales nacionales.',
      },
      principle_2: {
        title: 'Metodología pública',
        description:
          'Todos nuestros cálculos están documentados y son reproducibles. Puedes cuestionar nuestras hipótesis y fuentes.',
      },
      principle_3: {
        title: 'Neutralidad comercial',
        description:
          'Sin publicidad, sin enlaces de afiliación, sin sesgo a favor de un fabricante o de un tipo de motorización.',
      },
    },
    sources: {
      section_title: 'Fuentes de datos',
      intro:
        'CarPIQ se apoya en fuentes primarias europeas, verificables y actualizadas con regularidad.',
      price_label: 'Precio de compra',
      price_desc:
        'Fabricantes (catálogos oficiales), DAT (Alemania), L\u2019Argus (Francia)',
      consumption_label: 'Consumo real',
      consumption_desc: 'Spritmonitor.de (3 M de usuarios europeos)',
      maintenance_label: 'Costes de mantenimiento',
      maintenance_desc: 'ADAC Cost Calculator (referencia europea)',
      depreciation_label: 'Depreciación',
      depreciation_desc:
        'Datos de reventa certificados por mercado nacional',
      tax_label: 'Fiscalidad',
      tax_desc: 'Autoridades fiscales nacionales (7 países)',
    },
    algorithms: {
      section_title: 'Algoritmos TCO',
      intro:
        'El coste total de propiedad (TCO) integra 6 componentes principales. Haz clic en cada uno para entender nuestra metodología.',
      price_title: 'Precio de compra',
      price_body:
        'Precio de catálogo oficial del fabricante por país y configuración. Actualización mensual. Equipamiento de serie incluido, opcionales excluidos.',
      depreciation_title: 'Depreciación',
      depreciation_body:
        'Modelización mediante una curva de 5 tramos (1, 2, 5, 7, 10 años) basada en datos de reventa certificados. Específica para cada modelo y cada mercado nacional.',
      fuel_title: 'Combustible o energía',
      fuel_body:
        'Consumo Spritmonitor (real de usuarios) en lugar de WLTP (teórico). Precios energéticos medios anuales por país. Ajuste según el perfil de trayecto.',
      maintenance_title: 'Mantenimiento y reparaciones',
      maintenance_body:
        'Costes ADAC por marca y categoría de vehículo. Ajuste según la edad y el kilometraje acumulado.',
      insurance_title: 'Seguro',
      insurance_body:
        'Estimación por categoría de riesgo, segmento y perfil de usuario. Fuentes: Allianz, AXA, datos nacionales.',
      tax_title: 'Fiscalidad',
      tax_body:
        'Cálculo nacional para cada país objetivo: malus, impuestos anuales, deducibilidad profesional si procede.',
    },
    academic: {
      section_title: 'Validación académica',
      paragraph_1:
        'Nuestra metodología está en proceso de validación académica con el IMD Lausana, en el marco de una colaboración de investigación financiada por Innosuisse.',
      paragraph_2:
        'El white paper metodológico se publicará próximamente. Detalla nuestras hipótesis, fuentes, algoritmos y limitaciones.',
      cta_label: 'Descargar el white paper',
      cta_unavailable: 'Disponible próximamente',
    },
    cta_section: {
      see_sources: 'Ver las fuentes detalladas',
      start_analysis: 'Empezar un análisis',
    },
  },
  about: {
    hero: {
      title: 'El equipo detrás de CarPIQ',
      subtitle:
        'CarPIQ existe para que las decisiones sobre automóviles sean más informadas, más racionales y más alineadas con las necesidades reales de los conductores europeos.',
    },
    mission: {
      section_title: 'Nuestra misión',
      paragraph_1:
        'CarPIQ existe para que las decisiones sobre automóviles sean más informadas, más racionales y más alineadas con las necesidades reales de los conductores europeos.',
      paragraph_2:
        'Nuestra convicción: los comparadores de coches actuales sirven a intereses comerciales en lugar de a los de los compradores. CarPIQ cambia eso.',
    },
    founder: {
      section_title: 'El fundador',
      name: 'Jérémie Blard',
      title: 'Fundador de CarPIQ',
      bio: 'Jérémie tiene 17 años de experiencia industrial en funciones técnicas y estratégicas. Graduado del IMD Lausana (Strategy & Digital Acceleration, con mención excepcional, 2026) y certificado PMP, lanzó CarPIQ en 2026 para responder a una pregunta que le frustraba personalmente: ¿cómo elegir de verdad un coche en Europa?',
      commitment:
        'CarPIQ es un proyecto a tiempo completo dirigido personalmente por Jérémie. Sin equipo de marketing, sin inversores con agenda comercial. Solo una obsesión: el rigor metodológico al servicio del usuario.',
      photo_placeholder_alt: 'Foto de perfil (próximamente)',
      linkedin_label: 'Perfil de LinkedIn',
    },
    history: {
      section_title: 'Nuestra historia',
      milestone_2025: 'Idea inicial, investigación metodológica',
      milestone_2026_01: 'Título IMD CAS, inicio del desarrollo',
      milestone_2026_06: 'Lanzamiento público de CarPIQ',
      milestone_2026_09: 'Colaboración académica con IMD',
      milestone_2027: 'Visión europea completa',
    },
    values: {
      section_title: 'Nuestros valores',
      independence_title: 'Independencia',
      independence_desc:
        'Sin publicidad. Sin colaboración comercial que influya en nuestros análisis.',
      transparency_title: 'Transparencia',
      transparency_desc:
        'Metodología pública. Fuentes verificables. Limitaciones asumidas.',
      rigor_title: 'Rigor',
      rigor_desc:
        'Validación académica. Actualización continua de los datos. Iteración basada en el feedback.',
      european_title: 'Europeísmo',
      european_desc:
        '7 países analizados. Visión europea auténtica, no un producto francés traducido.',
    },
    contact_cta: {
      section_title: 'Contacto y colaboración',
      intro:
        '¿Eres periodista, investigador o socio potencial?',
      press: 'Contacto de prensa',
      general: 'Contacto general',
      partnerships: 'Colaboraciones',
    },
  },
  contact: {
    hero: {
      title: 'Contacto',
      subtitle:
        '¿Una pregunta, una sugerencia, un tema que explorar? Leemos y respondemos todos los mensajes.',
    },
    topics: {
      section_title: '¿Cómo podemos ayudarte?',
      support_title: 'Soporte al usuario',
      support_desc: '¿Una pregunta sobre un análisis? ¿Un error encontrado?',
      press_title: 'Prensa y medios',
      press_desc: 'Entrevista, comunicado, datos para un artículo',
      partnerships_title: 'Colaboraciones',
      partnerships_desc: 'Colaboración académica o institucional',
    },
    section_form: 'Envíanos un mensaje',
    field_name: 'Tu nombre',
    placeholder_name: 'Juan Pérez',
    field_email: 'Tu correo electrónico',
    field_topic: 'Categoría',
    field_subject: 'Asunto',
    placeholder_subject: 'En pocas palabras…',
    field_message: 'Tu mensaje',
    placeholder_message: 'Detalla tu solicitud (mínimo 50 caracteres)…',
    help_message: '50 caracteres mínimo, 5000 máximo.',
    topic_support: 'Soporte al usuario',
    topic_press: 'Prensa y medios',
    topic_partnerships: 'Colaboraciones',
    error_name: 'Introduce tu nombre (mínimo 2 caracteres).',
    error_email: 'Introduce una dirección de correo válida.',
    error_subject: 'El asunto debe tener al menos 3 caracteres.',
    error_message_short: 'Tu mensaje debe tener al menos 50 caracteres.',
    error_send:
      'Se ha producido un error al enviar. Vuelve a intentarlo en unos instantes.',
    error_network: 'Error de red. Comprueba tu conexión.',
    error_title: 'Envío imposible',
    success_title: 'Mensaje enviado',
    success_message:
      'Gracias por tu mensaje. Te responderemos en 48 horas laborables.',
    submit: 'Enviar el mensaje',
    submit_loading: 'Enviando…',
    gdpr_notice:
      'Al enviar este formulario, aceptas que CarPIQ trate tus datos con el único fin de responderte. Sin uso de marketing, sin reventa.',
    coordinates: {
      section_title: 'Datos de contacto',
      email_general: 'Correo general',
      email_press: 'Prensa',
      email_partnerships: 'Colaboraciones',
      response_label: 'Plazo de respuesta',
      response_value: 'En 48 horas laborables de media',
      location_label: 'Ubicación',
      location_value: 'Suiza (región lemánica)',
    },
  },
  legal: {
    hero: {
      title: 'Aviso legal y privacidad',
      subtitle:
        'Información legal, política de privacidad, condiciones generales y gestión de cookies.',
    },
    nav: {
      mentions: 'Aviso legal',
      privacy: 'Privacidad',
      cgu: 'Condiciones de uso',
      cookies: 'Cookies',
    },
    mentions: {
      section_title: 'Aviso legal',
      editor_title: 'Editor del sitio',
      editor_body:
        'El sitio CarPIQ está editado por Jérémie Blard, fundador, situado en Suiza (región lemánica). Contacto: contact@carpiq.eu.',
      hosting_title: 'Alojamiento',
      hosting_body:
        'El sitio está alojado por Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, EE. UU. Más información en vercel.com.',
      ip_title: 'Propiedad intelectual',
      ip_body:
        'Todo el contenido del sitio (textos, metodología, ilustraciones, código fuente) está protegido por derechos de autor. Queda prohibida toda reproducción sin autorización.',
    },
    privacy: {
      section_title: 'Política de privacidad',
      intro:
        'CarPIQ cumple el Reglamento General de Protección de Datos (RGPD) y la ley suiza de protección de datos. Solo recopilamos los datos estrictamente necesarios para el funcionamiento del servicio.',
      data_collected_title: 'Datos recopilados',
      data_collected_body:
        'Cuando utilizas CarPIQ, recopilamos: (1) las respuestas que proporcionas en los cuestionarios (presupuesto, kilometraje, etc.) — almacenadas únicamente en tu navegador, nunca en nuestros servidores sin tu consentimiento; (2) tu dirección de correo si creas una cuenta; (3) estadísticas anónimas de navegación (páginas visitadas, duración).',
      no_sale_title: 'Sin venta de datos',
      no_sale_body:
        'CarPIQ no vende, alquila ni comparte tus datos personales con terceros con fines comerciales. Sin publicidad dirigida. Sin retargeting.',
      rights_title: 'Tus derechos',
      rights_body:
        'Conforme al RGPD, dispones de derecho de acceso, rectificación, supresión, limitación, portabilidad y oposición respecto a tus datos personales. Para ejercer estos derechos: contact@carpiq.eu.',
      retention_title: 'Plazo de conservación',
      retention_body:
        'Los mensajes enviados a través del formulario de contacto se conservan un máximo de 24 meses. Las cuentas de usuario inactivas se eliminan tras 36 meses sin conexión.',
    },
    cgu: {
      section_title: 'Condiciones generales de uso',
      intro:
        'El uso de CarPIQ es gratuito y está sujeto a las condiciones que se indican a continuación. Al acceder al sitio, aceptas estas condiciones.',
      service_title: 'Naturaleza del servicio',
      service_body:
        'CarPIQ proporciona una estimación del coste total de propiedad (TCO) de un vehículo a título indicativo. Los resultados se basan en fuentes públicas e hipótesis explicadas en la metodología. No constituyen un asesoramiento financiero ni de compra personalizado.',
      liability_title: 'Limitación de responsabilidad',
      liability_body:
        'CarPIQ no se hace responsable de las decisiones de compra tomadas a partir de los análisis facilitados. Los precios, impuestos y costes evolucionan: corresponde al usuario verificar los datos en las fuentes primarias antes de cualquier compromiso financiero.',
      conduct_title: 'Conducta aceptable',
      conduct_body:
        'El acceso automatizado (scraping, bots) al sitio está prohibido sin autorización previa. Los intentos de sobrecarga, intrusión o uso indebido conllevarán un bloqueo inmediato.',
    },
    cookies: {
      section_title: 'Política de cookies',
      intro:
        'CarPIQ utiliza un número limitado de cookies para garantizar el funcionamiento del sitio y medir su uso de forma anónima.',
      essential_title: 'Cookies esenciales',
      essential_body:
        'Estas cookies son necesarias para el funcionamiento del sitio (preferencia de idioma, persistencia de sesión). No pueden desactivarse.',
      analytics_title: 'Cookies analíticas (opcionales)',
      analytics_body:
        'Con tu consentimiento, utilizamos Plausible Analytics y Mixpanel para entender cómo se usa el sitio (páginas populares, tasas de finalización). Estas herramientas no utilizan identificadores personales ni siguen tu actividad en otros sitios.',
      optout_title: 'Rechazo y retirada del consentimiento',
      optout_body:
        'Puedes rechazar o retirar en cualquier momento tu consentimiento a las cookies analíticas a través de la configuración de tu navegador o contactándonos: contact@carpiq.eu.',
    },
    last_updated: 'Última actualización: ',
  },
  glossary: {
    hero: {
      title: 'Glosario del automóvil',
      subtitle:
        'Los 15 términos esenciales para entender el coste real de un coche en Europa.',
    },
    nav_label: 'Navegar por letra',
    entries: {
      tco: {
        title: 'TCO — Coste total de propiedad',
        body: 'El TCO (Total Cost of Ownership) es la suma de todos los gastos relacionados con la posesión de un vehículo durante su vida útil: precio de compra, depreciación, combustible o energía, seguro, mantenimiento y fiscalidad. Es el indicador central de CarPIQ, expresado en euros al mes para facilitar la comparación entre modelos. Revela con frecuencia que el coche más barato en la compra no es el más barato en el uso.',
      },
      depreciation: {
        title: 'Depreciación',
        body: 'Pérdida de valor de un vehículo con el tiempo. Suele ser el componente mayoritario del TCO en los primeros años: un vehículo nuevo puede perder un 20-30 % de su valor ya en el primer año y luego se estabiliza en una curva descendente. La depreciación depende del modelo, del mercado nacional, del kilometraje y del estado. CarPIQ modeliza esta curva por tramos a 1, 2, 5, 7 y 10 años a partir de datos de reventa certificados.',
      },
      wltp: {
        title: 'WLTP',
        body: 'Worldwide Harmonised Light Vehicles Test Procedure. Norma europea de homologación para medir el consumo y las emisiones de CO₂ de los vehículos ligeros, en vigor desde 2017. Más representativa que la antigua norma NEDC, pero sigue subestimando el consumo real (de media, un 15-25 % por debajo). CarPIQ utiliza el consumo Spritmonitor (real de usuarios) en lugar de WLTP para sus cálculos.',
      },
      spritmonitor: {
        title: 'Spritmonitor',
        body: 'Plataforma alemana donde más de 3 millones de automovilistas europeos registran sus consumos reales. Fuente de referencia para CarPIQ: refleja el uso real sobre el terreno, clima europeo incluido, a diferencia de WLTP que se mide en laboratorio. Spritmonitor permite captar las diferencias entre fabricantes y entre motorizaciones en condiciones reales de conducción.',
      },
      adac: {
        title: 'ADAC',
        body: 'Allgemeiner Deutscher Automobil-Club. El mayor club automovilístico de Europa (21 millones de socios). Publica cada año el ADAC Cost Calculator, referencia europea para los costes de mantenimiento por marca, modelo y categoría. CarPIQ utiliza estos datos para estimar el mantenimiento y las reparaciones, ajustándolos según la edad y el kilometraje acumulado del vehículo.',
      },
      bev: {
        title: 'BEV — Vehículo 100 % eléctrico',
        body: 'Battery Electric Vehicle. Vehículo propulsado únicamente por un motor eléctrico, alimentado por una batería recargable en la red o en un punto de carga. Sin motor de combustión, sin emisiones directas de CO₂. Coste de uso generalmente más bajo que el de combustión (combustible, mantenimiento), pero mayor precio de compra y, a veces, mayor depreciación. Ejemplos: Renault 5 E-Tech, Tesla Model Y, Volkswagen ID.4.',
      },
      phev: {
        title: 'PHEV — Vehículo híbrido enchufable',
        body: 'Plug-in Hybrid Electric Vehicle. Combinación de un motor de combustión y un motor eléctrico con batería recargable en la red (autonomía eléctrica típica: 40-80 km). Permite un uso 100 % eléctrico en trayectos cortos y de combustión en los largos. Su interés depende mucho del uso real: un PHEV nunca recargado consume más que un combustión equivalente por el sobrepeso de la batería.',
      },
      hev: {
        title: 'HEV — Vehículo híbrido (no enchufable)',
        body: 'Hybrid Electric Vehicle. Híbrido clásico: motor de combustión principal asistido por un motor eléctrico alimentado por una pequeña batería recargada mediante la recuperación de energía en el frenado. Sin toma de recarga. Consumo reducido (15-25 %) frente a un combustión equivalente, sobre todo en ciudad. Ejemplos: Toyota Yaris Hybrid, Honda Jazz e:HEV.',
      },
      mhev: {
        title: 'MHEV — Híbrido ligero',
        body: 'Mild Hybrid Electric Vehicle. Sistema de 48 V que asiste a un motor de combustión sin poder circular en modo eléctrico puro. Reduce ligeramente el consumo (5-10 %) en ciudad y facilita el arranque. A menudo presente como opción de entrada de gama en los vehículos de combustión modernos.',
      },
      body_type: {
        title: 'Carrocería',
        body: 'Tipo morfológico de un vehículo, que determina su silueta y su uso típico. Categorías principales: urbano (compacto, ciudad), berlina (3 volúmenes, largas distancias), familiar (espacio de carga), SUV (elevado, polivalente), monovolumen (interior modulable, familiar), cupé (deportivo, 2 puertas). La carrocería influye directamente en el confort, el consumo y el precio.',
      },
      segment: {
        title: 'Segmento',
        body: 'Clasificación europea de los vehículos por tamaño y posicionamiento, de A (microurbano, ej.: Fiat 500) a F (gran berlina premium, ej.: Mercedes Clase S), con subsegmentos J (SUV) y M (monovolumen). Permite una comparación coherente entre competidores. CarPIQ utiliza los segmentos para proponer alternativas pertinentes a un modelo dado.',
      },
      malus: {
        title: 'Malus ecológico',
        body: 'Impuesto en la compra o matriculación aplicado a los vehículos más emisores de CO₂. El baremo varía según el país: en Francia, el malus 2026 empieza en 113 g CO₂/km y puede superar los 60.000 € en los vehículos más contaminantes. En Suiza existe como impuesto cantonal sobre los vehículos de motor. Este impuesto pesa sobre el TCO y favorece las motorizaciones sobrias.',
      },
      bonus: {
        title: 'Bonus ecológico',
        body: 'Ayuda económica a la compra de vehículos de bajas emisiones, principalmente BEV nuevos y a veces PHEV u ocasiones recientes. Importes y condiciones variables según el país y el año: en Francia, el bonus BEV 2026 puede alcanzar los 4.000 €. En Suiza no existe a nivel federal, pero algunos cantones ofrecen ayudas. Se descuenta del precio de compra para evaluar el coste real de un vehículo.',
      },
      ice: {
        title: 'ICE — Motor de combustión',
        body: 'Internal Combustion Engine. Designa las motorizaciones de combustión interna clásicas (gasolina, diésel). Todavía representa la mayoría del parque europeo, pero su cuota de mercado en las ventas de vehículos nuevos disminuye en favor de las motorizaciones electrificadas. Coste de uso muy dependiente del precio del combustible. CarPIQ trata la gasolina y el diésel por separado dadas sus diferencias de precio y fiscalidad.',
      },
      monthly_cost: {
        title: 'Coste mensual',
        body: 'Indicador sintético expresado en euros al mes, obtenido al dividir el TCO total previsto durante un periodo de posesión determinado (típicamente 5 años) entre el número de meses. Permite una lectura inmediata del coste y una comparación directa con un crédito o un renting. No confundir con la cuota de un crédito, que solo cubre la compra y no los costes de uso.',
      },
    },
  },
  tokens: {
    title: 'Design Tokens CarPIQ V2',
    intro: 'Referencia visual de los tokens definidos en global.css',
    primary_colors: 'Colores primarios',
    semantic_colors: 'Colores semánticos',
    typography: 'Tipografía',
    typography_display: 'Display (Playfair Display)',
    typography_body: 'Body (DM Sans)',
    typography_sample_brand: 'CarPIQ',
    typography_sample_h1: 'Comparador',
    typography_sample_h2: 'Comparador de coches',
    typography_sample_h3: '¿Qué coche comprar?',
    typography_sample_body:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    buttons_prototype: 'Botones (prototipos — rediseño Fase 2)',
    button_primary_teal: 'Primario teal',
    button_accent_amber: 'Acento amber',
    button_secondary: 'Secundario',
    button_tertiary: 'Enlace terciario',
    teal_label: 'Teal (primario)',
    amber_label: 'Amber (acento)',
    back_home: 'Volver al inicio',
  },
  components: {
    title: 'Componentes atómicos',
    intro:
      'Referencia visual de los 5 componentes atómicos de la Fase 2: Button, Input, Badge, Icon, Card.',
    variants: 'Variantes',
    sizes: 'Tamaños',
    states: 'Estados',
    with_icons: 'Con iconos',
    full_width: 'Ancho completo',
    paddings: 'Paddings',
    catalog: 'Catálogo',
    section_button: 'Button',
    section_button_desc:
      '3 variantes × 3 tamaños + estados disabled / loading + iconos.',
    section_input: 'Input',
    section_input_desc:
      'Campo de texto o select con label, ayuda, estado de error.',
    section_badge: 'Badge',
    section_badge_desc:
      '6 variantes semánticas × 2 tamaños. Icono opcional.',
    section_icon: 'Icon',
    section_icon_desc_pre: 'Wrapper ligero en torno a lucide-vue-next.',
    section_icon_desc_post: 'iconos mapeados.',
    section_card: 'Card',
    section_card_desc: '3 variantes × 4 paddings. Componente estático.',
    button_primary: 'Primario',
    button_secondary: 'Secundario',
    button_ghost: 'Ghost',
    button_small: 'Small',
    button_medium: 'Medium (predeterminado)',
    button_large: 'Large',
    button_normal: 'Normal',
    button_disabled: 'Desactivado',
    button_loading: 'Cargando…',
    button_next: 'Siguiente',
    button_prev: 'Anterior',
    button_validate: 'Validar',
    button_close: 'Cerrar',
    button_fullwidth: 'Botón de ancho completo',
    input_email_label: 'Dirección de correo',
    input_email_help: 'Nunca compartiremos tu correo.',
    input_budget_label: 'Presupuesto mensual (€)',
    input_budget_help: 'Cuota mensual máxima aceptable.',
    input_country_label: 'País',
    input_country_placeholder: '— Selecciona —',
    input_email_error: 'Formato de correo no válido.',
    input_disabled_label: 'Campo desactivado',
    input_disabled_value: 'Valor fijo',
    input_ref_label: 'Referencia',
    input_ref_help: 'Solo lectura.',
    badge_default: 'Default',
    badge_recommended: 'Recomendado',
    badge_new: 'Nuevo',
    badge_validated: 'Validado',
    badge_warning: 'Atención',
    badge_error: 'Error',
    badge_small: 'Small',
    badge_medium: 'Medium',
    badge_electric: 'Eléctrico',
    badge_petrol: 'Gasolina',
    badge_verified: 'Verificado',
    badge_info: 'Info',
    card_default_title: 'Default',
    card_default_desc: 'Borde ligero + sombra sutil. Uso habitual.',
    card_elevated_title: 'Elevated',
    card_elevated_desc:
      'Sombra más marcada. Cards prominentes (hero, resultado).',
    card_outlined_title: 'Outlined',
    card_outlined_desc: 'Solo borde, sin sombra. Más discreto.',
    card_padding_none: 'padding="none"',
    card_padding_sm: 'padding="sm" (16px)',
    card_padding_md: 'padding="md" (24px, predeterminado)',
    card_padding_lg: 'padding="lg" (32px)',
    footer_label: 'CarPIQ V2 — Componentes atómicos',
  },
  countries: {
    fr: 'Francia',
    be: 'Bélgica',
    ch: 'Suiza',
    de: 'Alemania',
    nl: 'Países Bajos',
    it: 'Italia',
    es: 'España',
  },
  footer: {
    methodology: 'Metodología',
    about: 'Sobre nosotros',
    contact: 'Contacto',
    legal: 'Aviso legal',
    privacy: 'Privacidad',
    glossary: 'Glosario',
    copyright: 'CarPIQ — Comparador de coches europeo independiente',
    no_ads:
      'Sin publicidad, sin colaboración comercial, sin comisión.',
  },
};
export default es;
