import type { WebMessages } from '../web-messages.types';

export const esES: WebMessages = {
  common: {
    skipToContent: 'Saltar al contenido principal',
    brandHome: 'Inicio de Eagami',
    primaryNavLabel: 'Principal',
    themeToggleTooltip: 'Cambiar tema',
    themeToggleLabel: next => `Cambiar al modo ${next === 'light' ? 'claro' : 'oscuro'}`,
    localeMenuLabel: 'Idioma',
    localeMenuTooltip: 'Cambiar idioma',
    activeLocale: label => `Idioma actual: ${label}`,
    footer: {
      copyright: year => `© ${year} Eagami.`,
      allRightsReserved: 'Todos los derechos reservados.',
      navLabel: 'Pie de página',
      siteHeading: 'Acerca de',
      libraryHeading: 'Eagami UI',
      guidesHeading: 'Guías',
      integrationsHeading: 'Integraciones',
      resourcesHeading: 'Recursos',
      legalHeading: 'Legal',
      homeLink: 'Inicio',
      contactLink: 'Contacto',
      sourceCodeLink: 'Código fuente',
      npmLink: 'npm',
    },
    codeSnippet: {
      copyLabel: 'Copiar al portapapeles',
      label: 'Ejemplo de código',
    },
    copyLinkLabel: 'Obtener enlace URL a esta sección',
  },
  home: {
    metaTitle: 'Eagami',
    metaDescription:
      'Diseño web elegante, y hogar de Eagami UI: una biblioteca de componentes Angular ligera y accesible.',
    hero: {
      tagline: 'diseño web elegante.',
      ctaPrimary: 'Ponte en contacto',
      scrollHint: 'Desplázate a los servicios',
    },
    services: {
      title: 'Piezas clave',
      heading: 'Sitios web a medida y con todas las funciones',
      lede: 'Cada sitio se diseña y se construye desde cero. Elige tus funcionalidades y míralo cobrar vida.',
      features: [
        {
          id: 'accounts',
          title: 'Cuentas de usuario',
          hint: 'Inicio de sesión, registro y panel de administración',
        },
        {
          id: 'payments',
          title: 'Pagos',
          hint: 'Proceso de compra y cobros recurrentes',
        },
        { id: 'bookings', title: 'Reservas', hint: 'Citas y consultas' },
        {
          id: 'events',
          title: 'Calendario de eventos',
          hint: 'Próximas fechas y detalles',
        },
        {
          id: 'gallery',
          title: 'Galerías de fotos',
          hint: 'Álbumes que lucen bien en cualquier pantalla',
        },
        { id: 'reviews', title: 'Reseñas', hint: 'Valoraciones de clientes reales' },
        { id: 'search', title: 'Búsqueda', hint: 'Encuentra cualquier cosa en el sitio' },
        {
          id: 'cms',
          title: 'Edición de contenido',
          hint: 'Actualiza las páginas sin depender de un desarrollador',
        },
        {
          id: 'languages',
          title: 'Multilingüe',
          hint: 'Cualquier idioma, detectado automáticamente',
        },
        { id: 'theming', title: 'Temas', hint: 'Modo oscuro y colores personalizados' },
        {
          id: 'analytics',
          title: 'Analítica',
          hint: 'Fuentes de tráfico y eventos personalizados',
        },
        { id: 'email', title: 'Correo', hint: 'Recibos y notificaciones' },
        {
          id: 'chat',
          title: 'Chat en directo',
          hint: 'Atiende a tus visitas en tiempo real',
        },
        { id: 'maps', title: 'Mapas y ubicación', hint: 'Cómo llegar y horarios' },
        {
          id: 'pwa',
          title: 'App instalable',
          hint: 'En la pantalla de inicio, incluso sin conexión',
        },
      ],
      showMore: 'Mostrar más',
      showFewer: 'Mostrar menos',
      uiNote: {
        before: 'Todos los proyectos se construyen sobre',
        link: 'Eagami UI',
        after:
          ', una biblioteca de componentes propia, para un lenguaje visual coherente y moderno en todo el sitio.',
      },
      demo: {
        brand: 'Tu negocio',
        nav: ['Productos', 'Sobre nosotros'],
        greeting: 'Hola.',
        tagline: 'Te damos la bienvenida a tu nuevo sitio web.',
        product: 'Tu producto',
        price: '32 $',
        addToCart: 'Añadir al carrito',
        pay: 'Pagar 32,00 $',
        checkoutNote: 'Pago seguro con tarjeta o monedero digital',
        welcome: 'Hola de nuevo, Sam',
        orders: '2 pedidos en camino',
        visitors: 'Visitas esta semana',
        aboutLabel: 'Sobre nosotros',
        aboutTitle: 'Nuestra historia',
        receiptSent: 'Recibo enviado a sam@example.com',
        install: 'Instalar',
        search: 'Buscar',
        edit: 'Editar',
        chatGreeting: '¡Hola! ¿En qué podemos ayudarte?',
        bookTitle: 'Reserva una visita',
        book: 'Reservar',
        eventsTitle: 'Próximos eventos',
        events: ['Puertas abiertas', 'Taller práctico', 'Lanzamiento de verano'],
        galleryTitle: 'Galería',
        mapTitle: 'Dónde estamos',
        mapHours: 'Abierto hoy, de 9 a 17 h',
      },
    },
    process: {
      title: 'El recorrido',
      heading: 'Contigo, de principio a fin',
      websiteGroup: 'Desarrollo',
      maintenanceGroup: 'Mantenimiento',
      steps: [
        {
          title: 'Dominio y alojamiento',
          description: 'Registrado, configurado y tuyo para siempre.',
        },
        { title: 'Marca y diseño', description: 'Logotipo, paleta y cada maquetación.' },
        { title: 'Construcción', description: 'Rápido, accesible y adaptable.' },
        {
          title: 'Lanzamiento',
          description: 'Revisiones ilimitadas hasta el día del lanzamiento.',
        },
        {
          title: 'Soporte continuo',
          description: 'Alojamiento, actualizaciones, cambios y analítica, cada mes.',
        },
      ],
    },
    projects: {
      title: 'Publicados',
      heading: 'eagami en el mundo real',
      lede: 'Webs y aplicaciones en marcha que hemos diseñado, desarrollado y seguimos cuidando.',
      visit: domain => `Visitar ${domain}`,
      recordingLabel: project => `Grabación de pantalla de ${project}`,
      tags: {
        stripe: 'Suscripciones con Stripe',
        affiliates: 'Seguimiento de afiliados',
        songRecognition: 'Reconocimiento de canciones',
        audioAnalysis: 'Análisis de audio',
        playableChords: 'Acordes reproducibles',
        midiExport: 'Exportación MIDI',
        cms: 'Editor de contenido',
        spreadsheetImports: 'Importación de hojas de cálculo',
        gameReplays: 'Reproducción de partidas',
        avatarUploads: 'Subida de avatares',
        events: 'Calendario de eventos',
        accounts: 'Cuentas de usuario',
        emailAlerts: 'Alertas por correo',
        friendRequests: 'Solicitudes de amistad',
        tapToCall: 'Llamada con un toque',
        analytics: 'Analítica sin cookies',
        charts: 'Gráficos interactivos',
        search: 'Búsqueda',
        richResults: 'Resultados enriquecidos',
        darkMode: 'Modo oscuro',
        installable: 'App instalable',
        sectionMenus: 'Menús por secciones',
        ticketSales: 'Venta de entradas',
        qrCheckIn: 'Check-in con QR',
        venueMaps: 'Mapas de los locales',
        bilingual: 'Bilingüe',
      },
      features: 'Features',
      stories: [
        {
          id: 'wawasocial',
          description:
            'Organiza todo tipo de eventos sociales en Varsovia, como noches para solteros, noches de juegos de mesa y encuentros para expatriados.',
        },
        {
          id: 'chordbomb',
          description:
            'Identifica la canción que suena a tu alrededor y deduce su progresión de acordes.',
        },
        {
          id: 'londonchess',
          description:
            'Un centro para el London Chess Club y los eventos de ajedrez en London, ON.',
        },
        {
          id: 'brewskibets',
          description:
            'Un registro para apuestas informales entre amigos, saldadas en cerveza.',
        },
        {
          id: 'circaesthetics',
          description:
            'Clínica de Radiología Intervencionista Cosmética con sede en London, ON.',
        },
      ],
    },
    contact: {
      title: '¿Tienes un proyecto en mente?',
      lede: '¡Empecemos!',
      success: 'Gracias por el mensaje. Recibirás una respuesta pronto.',
      nameLabel: 'Nombre',
      namePlaceholder: 'Tu nombre',
      emailLabel: 'Correo electrónico',
      emailPlaceholder: 'tu@ejemplo.com',
      emailInvalid: 'Introduce una dirección de correo válida',
      messageLabel: 'Mensaje',
      placeholderHints: [
        '¡Hola! Estoy trabajando en un proyecto personal y me vendría bien ayuda con el frontend…',
        'Busco a alguien para construir un sitio web para nuestra pequeña empresa…',
        'Una pregunta rápida sobre la biblioteca de componentes antes de empezar…',
      ],
      submit: 'Enviar mensaje',
      sentToast: 'Mensaje enviado',
      errorMessage:
        'Lo sentimos, algo ha ido mal. Por favor, escribe directamente a info@eagami.com.',
    },
  },
  privacy: {
    metaTitle: 'Política de privacidad | Eagami',
    metaDescription: 'Qué recopila eagami.com y qué no.',
    title: 'Política de privacidad',
    lastUpdated: date => `Última actualización: ${date}`,
    languageNote:
      'Esta política solo se mantiene en inglés. Cualquier versión traducida se ofrece únicamente para mayor comodidad.',
  },
  terms: {
    metaTitle: 'Términos de uso | Eagami',
    metaDescription:
      'Términos de uso de eagami.com y de la biblioteca de componentes Eagami UI.',
    title: 'Términos de uso',
    lastUpdated: date => `Última actualización: ${date}`,
    languageNote:
      'Estos términos solo se mantienen en inglés. Cualquier versión traducida se ofrece únicamente para mayor comodidad.',
  },
  notFound: {
    metaTitle: 'Página no encontrada | Eagami',
    metaDescription: 'Página no encontrada.',
    eyebrow: '404',
    title: 'Página no encontrada',
    lede: 'La página que buscabas no existe o ha sido movida.',
    cta: 'Volver al inicio',
  },
  ui: {
    changelog: {
      title: 'Registro de cambios',
      metaTitle: 'Registro de cambios | Eagami UI',
      metaDescription:
        'Historial de versiones de la biblioteca de componentes Angular Eagami UI.',
      lede: (pkg, version, history) =>
        `A continuación encontrarás todos los cambios destacados de la biblioteca ${pkg} desde la versión ${version}. Para el historial completo, consulta ${history}.`,
      historyInline: 'CHANGELOG.md en GitHub',
      migrationGuide: 'Guía de migración',
    },
    shell: {
      changelog: 'Registro de cambios',
      sidebarLabel: 'Barra lateral de documentación',
      menu: 'Menú de documentación',
      navLabel: 'Documentación',
      overview: 'Resumen',
      setup: 'Instalación',
      designTokens: 'Tokens de diseño',
      themeBuilder: 'Generador de temas',
      icons: 'Iconos',
      i18n: 'Internacionalización',
      accessibility: 'Accesibilidad',
      components: 'Componentes',
    },
    index: {
      metaTitle: 'Eagami UI',
      metaDescription:
        'Biblioteca de componentes Angular ligera y accesible, construida sobre propiedades CSS personalizadas.',
      title: 'Resumen',
      ledeBefore: 'es una biblioteca de componentes Angular ligera y accesible.',
      ledeAfter:
        'Valores predeterminados sensatos listos para usar, con un diseño totalmente personalizable para adaptarse a cualquier marca.',
      principlesHeading: 'Principios de diseño',
      principles: [
        {
          title: 'Accesible',
          body: 'Navegación con teclado, gestión del foco, soporte de lectores de pantalla y manejo de movimiento reducido están integrados en cada componente.',
        },
        {
          title: 'Ligero',
          body: 'Cada componente se importa de forma independiente y el bundle solo incluye lo que utilizas.',
        },
        {
          title: 'Tematizable',
          body: 'Totalmente personalizable mediante tokens de diseño, manteniendo una apariencia unificada en cada página. Las variantes clara y oscura vienen juntas y, por defecto, siguen la preferencia del sistema del usuario.',
        },
        {
          title: 'Localizado',
          body: 'Los textos integrados de los componentes se envían en todos los idiomas compatibles.',
        },
        {
          title: 'Moderno',
          body: 'Se actualiza con regularidad con las últimas características de Angular y los estándares web modernos.',
        },
        {
          title: 'Sin ataduras',
          body: 'Cada componente es Angular y CSS puros, sin dependencia de proveedor: el código fuente puede leerse, copiarse o modificarse como cualquier otro código de tu proyecto.',
        },
      ],
      showcase: {
        button: 'Púlsame',
        toggle: 'Actívame',
        tick: 'Márcame',
        tag: 'Etiqueta',
        badge: 'Insignia',
        tooltip: 'Información adicional mostrada en un tooltip',
        exploreMore: '...explorar más componentes',
        list: 'Lista',
        grid: 'Cuadrícula',
        table: 'Tabla',
        radioThis: 'Este',
        radioThat: 'Ese',
        option1: 'Opción 1',
        option2: 'Opción 2',
        option3: 'Opción 3',
        toastButton: 'Botón pulsado',
        toastToggleOn: 'Interruptor activado',
        toastToggleOff: 'Interruptor desactivado',
        toastTickOn: 'Casilla marcada',
        toastTickOff: 'Casilla desmarcada',
        ariaView: 'Vista de demostración',
        ariaSlider: 'Control deslizante de demostración',
        ariaRating: 'Valoración de demostración',
        ariaLayout: 'Diseño de demostración',
        ariaColor: 'Color de demostración',
        ariaSelect: 'Selección de demostración',
        ariaDate: 'Fecha de demostración',
        ariaMultiSelect: 'Selección múltiple de demostración',
        msMusic: 'Música',
        msTravel: 'Viajes',
        msFood: 'Comida',
      },
      theme: {
        heading: 'Hazlo a tu medida',
        ledeBefore: 'Los',
        ledeLink: 'tokens de diseño',
        ledeAfter:
          ' son los que dan a cada proyecto de Eagami una personalidad distintiva: colores, fuentes, espaciado, esquinas, sombras y movimiento personalizables, todo aplicado al sitio o la aplicación completa. Modifica algunos abajo para ver cómo afectan a los componentes.',
        brandColor: 'Color de marca',
        radius: 'Radio de las esquinas',
        font: 'Fuente',
        fontDefault: '(predeterminado)',
        reset: 'Restablecer',
      },
      comparison: {
        heading: 'Comparativa',
        lede: 'Las decisiones que marcan el trabajo diario con una biblioteca de componentes Angular, una junto a otra.',
        featureColumn: 'Característica',
        rows: [
          {
            feature: 'Modelo de estilos',
            eagami: 'Propiedades personalizadas de CSS',
            material: 'Sass y tokens de Material 3',
            primeng: 'Tokens de diseño y presets de tema',
            spartan: 'Tailwind CSS, copiado en tu aplicación',
          },
          {
            feature: 'Traducciones integradas',
            eagami: '15 idiomas, cambiables en tiempo de ejecución',
            material: 'Las aportas tú',
            primeng: 'Las aportas tú',
            spartan: 'Las aportas tú',
          },
          {
            feature: 'Requiere un framework CSS',
            eagami: 'No',
            material: 'No',
            primeng: 'No',
            spartan: 'Tailwind CSS',
          },
          {
            feature: 'Dependencias más allá de Angular',
            eagami: 'Ninguna',
            material: 'Angular CDK',
            primeng: 'Angular CDK y paquetes PrimeUIX',
            spartan: 'Angular CDK, Tailwind CSS y paquetes de utilidades',
          },
        ],
      },
    },
    setup: {
      metaTitle: 'Instalación | Eagami UI',
      metaDescription:
        'Instala @eagami/ui, conecta la hoja de estilos global y las fuentes, y recarga las pestañas abiertas durante un despliegue.',
      title: 'Instalación',
      ngAddLabel: 'Instala y configura todo con un solo comando:',
      manualLabel: 'O configúralo manualmente:',
      installLabel: 'Instala el paquete:',
      or: 'o',
      stylesheetLabel: {
        before: 'Añade la hoja de estilos global en',
        after: ':',
      },
      fontsLabel: {
        before: 'Carga las fuentes en',
        after: ':',
      },
      reloadLabel: {
        before: 'Registra la recarga de las pestañas abiertas durante un despliegue en',
        after: ':',
      },
      firstComponentHeading: 'Tu primer componente',
      formsHeading: 'Formularios',
      formsBody:
        'Los componentes de formulario funcionan con formularios de señales, reactivos y basados en plantillas. En un formulario de señales, la marca de obligatorio, el estado deshabilitado, los límites y los mensajes de error siguen al campo.',
    },
    integrations: {
      heading: 'Más allá de Angular',
      intro:
        'Los tokens de diseño de Eagami son independientes del framework. Copia una guía de integración autónoma en un proyecto sin Angular o consume directamente la exportación de tokens legible por máquina.',
      reactLink: 'Guía de integración con React',
      flutterLink: 'Guía de integración con Flutter',
      tokensLink: 'Tokens de diseño en JSON',
    },
    themeBuilder: {
      metaTitle: 'Generador de temas | Eagami UI',
      metaDescription:
        'Genera una paleta verificada con WCAG para los modos claro y oscuro a partir de los colores de tu marca y copia la configuración del proveedor o el CSS.',
      title: 'Generador de temas',
      lede: 'Elige los colores de tu marca y Eagami UI deriva una escala completa 50–900 en el espacio OKLCH, comprueba su contraste WCAG en modo claro y oscuro, y te entrega la configuración <code>provideEagamiUi()</code> lista para usar.',
      primaryLabel: 'Color primario',
      secondaryLabel: 'Color secundario',
      focusLabel: 'Color de foco',
      focusHint: 'Opcional. Déjalo vacío para mostrar el foco en el color primario.',
      contrastPass: 'Cumple el contraste WCAG 2.2 AA en modo claro y oscuro',
      contrastFailIntro:
        'Algunas combinaciones no alcanzan el umbral de contraste WCAG AA:',
      previewHeading: 'Vista previa',
      previewButton: 'Empezar',
      previewSwitch: 'Notificaciones',
      previewTimeline1: 'Cuenta',
      previewTimeline2: 'Perfil',
      previewTimeline3: 'Listo',
      previewNavOverview: 'Resumen',
      previewNavEvents: 'Eventos',
      previewNavMembers: 'Miembros',
      previewTitle: 'Hola de nuevo',
      previewBody: 'Así ha crecido tu comunidad esta semana.',
      previewLink: 'Ver todos los informes',
      previewChartTitle: 'Nuevos miembros',
      previewSeriesThisWeek: 'Esta semana',
      previewSeriesLastWeek: 'Semana pasada',
      previewDateLabel: 'Próximo encuentro',
      previewTimelineTitle: 'Primeros pasos',
      exportHeading: 'Exportar',
      exportConfigLabel: 'Configuración de Angular',
      exportCssLabel: 'Variables CSS',
    },
    tokens: {
      metaTitle: 'Tokens de diseño | Eagami UI',
      metaDescription:
        'Propiedades CSS personalizadas para colores, tipografía, espaciado, elevación, forma y movimiento.',
      title: 'Tokens de diseño',
      lede: 'Los tokens de diseño son las propiedades CSS personalizadas que impulsan cada componente de la biblioteca: colores, tipografía, espaciado, elevación, forma y movimiento. Referencia estos tokens en tus propios estilos mediante <code>var(--token-name)</code> para mantener la coherencia visual en toda la aplicación.',
      sections: {
        theming: 'Temas',
        palette: 'Paleta de marca',
        colors: 'Colores',
        typography: 'Tipografía',
        spacing: 'Espaciado',
        elevation: 'Elevación',
        shape: 'Forma',
        motion: 'Movimiento',
      },
      themingRootBefore:
        'Cada token de diseño de Eagami se puede sobrescribir, de modo que la biblioteca se adapta a cualquier marca. Sobrescribe cualquier token en <code>:root</code> para retematizar toda la biblioteca:',
      themingScopedBefore:
        'O limita las sobrescrituras a componentes individuales donde sea útil:',
      paletteIntro:
        'Pasa un único hex de marca a <code>provideEagamiUi()</code> y la biblioteca deriva una escala completa de diez tonos (50 a 900) en el espacio <a href="https://www.w3.org/TR/css-color-4/#ok-lab" target="_blank" rel="noopener noreferrer"><span>OKLCH</span></a>, manteniendo tono y croma estables mientras se gradúa la luminancia. Los tonos derivados alimentan cada token <code>--color-brand-*</code> tanto en modo claro como oscuro:',
      paletteOverrides:
        'Fija tonos concretos o reasigna qué tono derivado respalda cada rol semántico:',
      paletteFocus:
        'Los anillos de foco siguen el color primario. Si el tono de la marca parece un error o una advertencia, dale al foco un color propio:',
      paletteContrast:
        'Cada combinación de rol de marca (texto sobre superficie, superficie sobre lienzo) se valida contra <a href="https://www.w3.org/TR/WCAG22/" target="_blank" rel="noopener noreferrer"><span>WCAG 2.2 Level AA</span></a> al arrancar. Una combinación no conforme lanza un error antes de cargar la aplicación, así que un fallo de contraste en el color de marca se detecta al boot, no en producción.',
      paletteBuilderIntro: 'Crea y previsualiza tu paleta de forma visual en el',
      paletteBuilderLink: 'generador de temas',
      elevationDrop: 'Sombras proyectadas',
      elevationRelief: 'Relieve y hueco',
      elevationReliefBefore:
        '<code>--shadow-bevel</code> combina un reflejo interior (arriba) con una sombra interior (abajo) para superficies que deben verse elevadas. <code>--shadow-well</code> invierte la iluminación para un aspecto hundido. Combina con <code>--shadow-*</code> para añadir sombra ambiental: <code>box-shadow: var(--shadow-bevel), var(--shadow-sm);</code>',
      colorsPrimary: 'Primario',
      colorsSecondary: 'Secundario',
      colorsNeutral: 'Neutro',
      colorsSemantic: 'Semántico',
      typographyFamilies: 'Familias',
      typographySizes: 'Tamaños',
      typographyWeights: 'Pesos',
      typographyComposites: 'Estilos compuestos',
      typographyCompositesBefore:
        'Los tokens compuestos agrupan tamaño, peso, altura de línea (y a veces familia) para un rol específico. <code>--text-section-heading-*</code> es el primer compuesto que fija una familia tipográfica; úsalo para los títulos <code>&lt;h2&gt;</code> de subsección en páginas de docs y marketing.',
      typographySectionHeadingSample: 'Título de sección con voz de marca',
      motionSimulate: 'Simular',
      motionDurations: 'Duraciones',
      motionEasings: 'Curvas',
      integrationsIntro:
        'Todos los tokens de diseño anteriores son independientes del framework. Para proyectos sin Angular, simplemente pasa una guía de integración autónoma a tu agente de IA, o deja que consuma directamente la exportación de tokens legible por máquina.',
    },
    icons: {
      metaTitle: 'Iconos | Eagami UI',
      metaDescription: 'Conjunto de iconos incluido con @eagami/ui.',
      title: 'Iconos',
      lede: 'Componentes Angular autónomos que heredan su color y se escalan con <code>font-size</code>, por lo que se renderizan a cualquier tamaño. La mayoría se derivan de <a href="https://feathericons.com/" target="_blank" rel="noopener noreferrer"><span>Feather Icons</span></a> de <a href="https://github.com/colebemis" target="_blank" rel="noopener noreferrer"><span>Cole Bemis</span></a> bajo la <a href="https://github.com/feathericons/feather/blob/master/LICENSE" target="_blank" rel="noopener noreferrer"><span>Licencia MIT</span></a>; el resto son iconos originales de Eagami UI. Los iconos Feather también pueden dibujarse con trazos más finos o más gruesos. Haz clic en un icono para copiar su selector.',
      filterLabel: 'Filtrar iconos',
      filterPlaceholder: 'Buscar iconos',
      filterClearLabel: 'Borrar búsqueda',
      categoryFeather: 'Feather',
      categoryEagami: 'Eagami UI',
      categoryBrand: 'Marca',
      countAll: count => `${count} iconos`,
      countFiltered: (shown, total) => `${shown} de ${total} iconos`,
      noResults: 'Ningún icono coincide con tu búsqueda',
      brandTitle: 'Iconos de marca',
      brandIntro:
        'Los iconos de marca de la lista siguiente representan marcas registradas de terceros y se proporcionan únicamente para uso nominativo, es decir, para identificar la marca que representan en una interfaz (un botón "Iniciar sesión con Google", un enlace "Compartir en Facebook", etc.). No están licenciados para uso decorativo general. Los consumidores son responsables de seguir las directrices de cada marca:',
      brandLinks: {
        brandAssets: 'Activos de marca',
        brandCenter: 'Centro de marca',
        brandGuidelines: 'Directrices de marca',
        brandResources: 'Recursos de marca',
        brandToolkit: 'Kit de herramientas de marca',
        brandingGuidelines: 'Directrices de branding',
        cncfBrandGuidelines: 'Directrices de marca de la CNCF',
        designGuidelines: 'Directrices de diseño',
        logoAndBrandAssets: 'Logotipo y activos de marca',
        logoAndUsage: 'Logotipo y uso',
        logoCenter: 'Centro de logotipos',
        logosAndGraphics: 'Logotipos y gráficos',
        logosAndUsage: 'Logotipos y uso',
        logosAndUsagePolicy: 'Política de logotipos y uso',
        mediaKit: 'Kit de medios',
        mediaResources: 'Recursos para medios',
        pressKit: 'Kit de prensa',
        signInBrandingGuidelines: 'Directrices de marca para el inicio de sesión',
        trademarkAndBrandGuidelines: 'Directrices de marcas comerciales y de marca',
        website: 'Sitio web',
      },
    },
    i18n: {
      metaTitle: 'Internacionalización | Eagami UI',
      metaDescription:
        'Textos integrados de los componentes en 15 idiomas, con cambio en tiempo de ejecución y sobrescrituras por cadena.',
      title: 'Internacionalización',
      lede: 'Cada cadena integrada (etiquetas ARIA, marcadores de posición, estados vacíos, controles del selector de fecha) se envía en 15 idiomas. Define uno para toda la aplicación, cámbialo en tiempo de ejecución o sobrescribe cadenas individuales.',
      supportedHeading: 'Idiomas compatibles',
      quickSetupHeading: 'Configuración rápida',
      quickSetupBefore:
        'Añade <code>provideEagamiUi()</code> a la configuración de tu aplicación y registra los idiomas que uses mediante <code>locales</code>. El inglés siempre está incluido, y solo los idiomas que registres se añaden a tu bundle.',
      lazyHeading: 'Carga diferida',
      lazyBefore:
        'Registra <code>localeLoaders</code> en lugar de <code>locales</code>: un idioma se descarga la primera vez que se activa y queda fuera del bundle inicial. Apunta cada loader a un módulo que reexporte un único paquete de idioma y precarga con <code>loadLocale()</code> cuando el cambio deba ser instantáneo.',
      liveDemoHeading: 'Demo en directo',
      liveDemoIntro:
        'Elige un idioma y observa cómo los componentes siguientes adoptan las cadenas y el formato de fecha correspondientes.',
      runtimeSwitchHeading: 'Cambio en tiempo de ejecución',
      runtimeSwitchBefore:
        'Inyecta <code>EagamiI18nService</code> y llama a <code>setLocale()</code>. El idioma activo es una señal, así que cada componente se vuelve a renderizar con las nuevas cadenas sin recargar.',
      perStringHeading: 'Sobrescrituras por cadena',
      perStringBefore:
        'Pasa un objeto <code>messages</code> junto con el idioma para sustituir cadenas individuales. Lo que omitas vuelve a los valores predeterminados del idioma.',
      perStringAfter:
        'La mayoría de los componentes también exponen entradas de mensaje individuales (p. ej. <code>placeholder</code> en <code>&lt;ea-dropdown&gt;</code>) para sobrescrituras puntuales en el sitio de llamada.',
      frenchSpacingHeading: 'Asistente de espaciado francés',
      frenchSpacingBody:
        'La tipografía francesa requiere un espacio estrecho indivisible antes de <code>? ! : ; »</code> y después de <code>«</code>. El asistente exportado <code>frenchSpacing()</code> convierte los espacios normales en tus propias cadenas en francés (la biblioteca gestiona sus mensajes franceses integrados internamente).',
      demoLocaleLabel: 'Idioma',
      demoDirectionLabel: 'Dirección',
    },
    accessibility: {
      metaTitle: 'Accesibilidad | Eagami UI',
      metaDescription:
        'Conformidad WCAG 2.2 AA, compatibilidad total con el teclado y componentes adaptados a los lectores de pantalla, todo verificado con cada versión.',
      title: 'Accesibilidad',
      lede: 'Cada componente está construido según los principales estándares de accesibilidad web: semántica correcta, compatibilidad total con el teclado, gestión del foco y anuncios para lectores de pantalla funcionan desde el primer momento.',
      conformanceHeading: 'Conformidad',
      conformanceBody:
        'La biblioteca se adhiere a <a href="https://www.w3.org/TR/WCAG22/" target="_blank" rel="noopener">WCAG 2.2 Level AA</a>, el estándar que la mayoría de las organizaciones están obligadas a cumplir, y sigue las prácticas de autoría oficiales del W3C para cada tipo de control, desde los diálogos y menús hasta los controles deslizantes y los selectores de fecha. Los anuncios para lectores de pantalla se incluyen en todos los idiomas compatibles, de modo que las tecnologías de asistencia siempre hablan el idioma del usuario.',
      builtInHeading: 'Accesibilidad integrada',
      builtInItems: [
        {
          title: 'Semántica',
          body: 'Elementos nativos siempre que es posible, y roles, estados y propiedades ARIA explícitos cuando no. Estados como expanded, selected, checked, invalid y busy se exponen siempre de forma programática, nunca solo mediante estilos.',
        },
        {
          title: 'Compatibilidad con teclado',
          body: 'Patrones de teclado APG completos: roving tabindex, navegación con flechas, Inicio y Fin, Escape para cerrar, y Intro o Espacio para activar, con gestión de flechas adaptada a RTL.',
        },
        {
          title: 'Gestión del foco',
          body: 'Los modales y selectores atrapan el foco mientras están abiertos y lo devuelven al desencadenador al cerrarse. Los indicadores de foco siempre son visibles y nunca se suprimen.',
        },
        {
          title: 'Anuncios para lectores de pantalla',
          body: 'Los toasts, las alertas, los errores de validación y los cambios de estado asíncronos se anuncian mediante regiones live con el nivel de cortesía apropiado.',
        },
        {
          title: 'Movimiento reducido',
          body: 'Las animaciones respetan en todo momento la media query prefers-reduced-motion.',
        },
        {
          title: 'Contraste',
          body: 'Los temas claro y oscuro predeterminados cumplen los requisitos de contraste de WCAG, y las herramientas de tematización señalan las combinaciones que quedan por debajo del nivel AA.',
        },
      ],
      labelsHeading: 'Nombres accesibles',
      labelsBefore:
        'Los componentes que muestran texto se etiquetan a sí mismos. Cualquier elemento gráfico o de solo icono expone una entrada <code>aria-label</code> (con valores predeterminados localizados para los controles integrados como los botones de borrar, cerrar y descartar), y los campos de formulario conectan automáticamente <code>label</code>, las pistas y los mensajes de error al control mediante <code>aria-describedby</code>.',
      labelsAfter:
        'Proporciona un <code>label</code> o un <code>aria-label</code> para los controles sin texto visible y el componente se encarga del resto: los nombres, las pistas y los mensajes de error permanecen conectados automáticamente.',
      testingHeading: 'Verificado con cada versión',
      testingBody:
        'Cada componente se comprueba según las reglas de accesibilidad del sector cada vez que cambia, y una versión solo se publica cuando todas las comprobaciones pasan, de modo que la accesibilidad que ves aquí se mantiene a medida que la biblioteca evoluciona.',
    },
    component: {
      metaTitle: name => `Componente ${name} | Eagami UI`,
      metaDescription: name =>
        `Componente Angular ${name}: demo en vivo, referencia de API y tematización con variables CSS.`,
      names: {
        accordion: 'Acordeón',
        alert: 'Alerta',
        autocomplete: 'Autocompletado',
        avatar: 'Avatar',
        'avatar-editor': 'Editor de avatar',
        'avatar-group': 'Grupo de avatares',
        badge: 'Insignia',
        'bar-chart': 'Gráfico de barras',
        breadcrumbs: 'Migas de pan',
        button: 'Botón',
        calendar: 'Calendario',
        'candlestick-chart': 'Gráfico de velas',
        card: 'Tarjeta',
        carousel: 'Carrusel',
        checkbox: 'Casilla de verificación',
        'code-input': 'Entrada de código',
        'color-picker': 'Selector de color',
        'command-palette': 'Paleta de comandos',
        'copy-button': 'Botón de copiar',
        'data-table': 'Tabla de datos',
        'date-picker': 'Selector de fecha',
        'date-time-picker': 'Selector de fecha y hora',
        dialog: 'Diálogo',
        divider: 'Separador',
        drawer: 'Panel lateral',
        dropdown: 'Desplegable',
        'eagami-wordmark': 'Logotipo de Eagami',
        'empty-state': 'Estado vacío',
        'file-uploader': 'Cargador de archivos',
        'form-field': 'Campo de formulario',
        gauge: 'Indicador',
        heatmap: 'Mapa de calor',
        input: 'Campo de entrada',
        lightbox: 'Visor de fotos',
        'line-chart': 'Gráfico de líneas',
        menu: 'Menú',
        'multi-select': 'Selección múltiple',
        'number-input': 'Entrada numérica',
        paginator: 'Paginador',
        'pie-chart': 'Gráfico circular',
        popover: 'Popover',
        'progress-bar': 'Barra de progreso',
        radio: 'Botón de opción',
        'range-slider': 'Control deslizante de rango',
        rating: 'Valoración',
        'scatter-chart': 'Gráfico de dispersión',
        segmented: 'Control segmentado',
        skeleton: 'Esqueleto',
        slider: 'Control deslizante',
        'sortable-list': 'Lista ordenable',
        sparkline: 'Minigráfico',
        spinner: 'Indicador de carga',
        splitter: 'Divisor de paneles',
        stat: 'Estadística',
        stepper: 'Pasos',
        switch: 'Interruptor',
        'table-of-contents': 'Tabla de contenidos',
        tabs: 'Pestañas',
        tag: 'Etiqueta',
        'tag-input': 'Campo de etiquetas',
        textarea: 'Área de texto',
        'time-picker': 'Selector de hora',
        timeline: 'Línea de tiempo',
        toast: 'Notificación emergente',
        'toggle-chip': 'Chip conmutable',
        tooltip: 'Información emergente',
        'transfer-list': 'Lista de transferencia',
        tree: 'Árbol',
        treemap: 'Mapa de árbol',
        'virtual-list': 'Lista virtual',
        'waterfall-chart': 'Gráfico de cascada',
      },
      demoHeading: 'Demo',
      notFoundTitle: 'Componente no encontrado',
      notFoundBody: 'Elige un componente de la barra lateral, o',
      notFoundLink: 'vuelve a la introducción',
      sectionHeadings: {
        basic: 'básico',
        variants: 'variantes',
        sizes: 'tamaños',
        states: 'estados',
        disabled: 'deshabilitado',
        dismissible: 'descartable',
        clearable: 'con botón de borrado',
        hintAndError: 'pista y error',
        withHint: 'con pista',
        withError: 'con error',
        withLabel: 'con etiqueta',
        withIcons: 'con iconos',
        withFooter: 'con pie',
        withPaginator: 'con paginador',
        withDisabledItem: 'con elemento deshabilitado',
        withDisabledTab: 'con pestaña deshabilitada',
        required: 'obligatorio',
        requiredWithHint: 'obligatorio con pista',
        horizontal: 'horizontal',
        vertical: 'vertical',
        single: 'único',
        multi: 'múltiple',
        circle: 'círculo',
        square: 'cuadrado',
        shapes: 'formas',
        shapesAndFallbacks: 'formas y respaldos',
        chevronSeparator: 'separador chevrón',
        slashSeparator: 'separador barra',
        twoLevels: 'dos niveles',
        fourDigitPin: 'PIN de 4 dígitos',
        defaultHeading: 'predeterminado',
        stripedAndBordered: 'rayado y con borde',
        compactDensity: 'densidad compacta',
        tinyList: 'lista pequeña',
        stickyHeader: 'cabecera fija',
        emptyState: 'estado vacío',
        formatVariants: 'variantes de formato',
        minMax: 'mín. y máx.',
        positions: 'posiciones',
        trigger: 'disparador',
        alignLeft: 'alineado a la izquierda',
        alignCenter: 'alineado al centro',
        manyPages: 'muchas páginas',
        minimal: 'mínimo',
        indeterminate: 'indeterminado',
        noResize: 'sin cambio de tamaño',
        resizing: 'redimensionamiento',
        disabledAndReadonly: 'deshabilitado y solo lectura',
        password: 'contraseña',
        autocompleteSection: 'autocompletado',
        twoOptions: 'dos opciones',
        fullWidth: 'ancho completo',
        minLengthMaxResults: 'longitud mín. y resultados máx.',
        removable: 'eliminable',
        minMaxLabels: 'etiquetas mín./máx.',
        underline: 'subrayado',
        filled: 'relleno',
        rect: 'rectángulo',
        inlineLayout: 'disposición en línea',
        noResults: 'sin resultados',
        titleOnly: 'solo título',
        iconTrigger: 'disparador de icono',
        placements: 'posiciones',
        canvasSizes: 'tamaños de lienzo',
        cappedChipCount: 'recuento de chips limitado',
        customIcon: 'icono personalizado',
        customIconAndColor: 'icono y color personalizados',
        customLabel: 'etiqueta personalizada',
        halfSteps: 'medios pasos',
        customSize: 'tamaño personalizado',
        linearFlow: 'flujo lineal',
        manyLevels: 'muchos niveles',
        notAnimated: 'sin animación',
        numberOfStars: 'número de estrellas',
        minimumOne: 'mínimo 1 estrella',
        outputFormats: 'formatos de salida',
        quarterHourSteps: 'pasos de cuarto de hora',
        readonly: 'solo lectura',
        singleFile: 'archivo único',
        stepped: 'con incrementos',
        sundayStart: 'semana inicia en domingo',
        twelveHourFormat: 'formato de 12 horas',
        twoActions: 'dos acciones',
        withCompletedSteps: 'con pasos completados',
        withConstraints: 'con restricciones',
        withInitialValue: 'con valor inicial',
        withMaxlength: 'con longitud máxima',
        withMaxHeight: 'con altura máxima',
        withMinMaxLabels: 'con etiquetas mín/máx',
        withOptionalStep: 'con paso opcional',
        withSeconds: 'con segundos',
        withSelection: 'con selección',
        withoutAlpha: 'sin alfa',
        withoutSearch: 'sin búsqueda',
        withoutSelectAll: 'sin seleccionar todo',
        wrapping: 'ajuste de línea',
      },
      common: {
        small: 'Pequeño',
        medium: 'Mediano',
        large: 'Grande',
        cancel: 'Cancelar',
        save: 'Guardar',
        close: 'Cerrar',
        confirm: 'Confirmar',
        rightClickHere: 'Haz clic derecho aquí',
        disabled: 'Deshabilitado',
        defaultLabel: 'Predeterminado',
        successLabel: 'Éxito',
        warningLabel: 'Aviso',
        errorLabel: 'Error',
        infoLabel: 'Información',
        heading: 'Título',
        content: 'Contenido',
        icon: 'Icono',
        time: 'Hora',
        current: 'Actual',
        emphasized: 'Destacado',
        shortcut: 'Atajo',
        group: 'Grupo',
        optionLabel: 'Etiqueta de la opción',
        segmentText: 'Texto del segmento',
        addItem: 'Añadir elemento',
        deleteItem: 'Eliminar elemento',
        addOption: 'Añadir opción',
        deleteOption: 'Eliminar opción',
        addCommand: 'Añadir comando',
        deleteCommand: 'Eliminar comando',
        addSegment: 'Añadir segmento',
        deleteSegment: 'Eliminar segmento',
        description: 'Descripción',
        label: 'Etiqueta',
        addRow: 'Añadir fila',
        deleteRow: 'Eliminar fila',
        addColumn: 'Añadir columna',
        deleteColumn: 'Eliminar columna',
        addSeries: 'Añadir serie',
        deleteSeries: 'Eliminar serie',
        columnLabel: 'Etiqueta de columna',
        rowLabel: 'Etiqueta de fila',
        link: 'Enlace',
        completed: 'Completado',
        count: 'Recuento',
        errorMsg: 'Mensaje de error',
        sortable: 'Ordenable',
        newItem: 'Nuevo elemento',
        addInside: 'Añadir elemento dentro',
        series: 'Series',
        seriesName: 'Nombre de la serie',
        data: 'Datos',
        typedHint: 'Pista del marcador',
        value: 'Valor',
        variant: 'Variante',
        optional: 'Opcional',
        alignment: 'Alineación',
        initials: 'Iniciales',
        altText: 'Texto alternativo',
        imageSource: 'Origen de la imagen',
        saveAs: format => `Guardar como ${format}`,
      },
      demos: {
        splitter: {
          foldersLabel: 'Carpetas',
          messagesLabel: 'Mensajes',
          readingLabel: 'Lectura',
          foldersText: 'Recibidos, borradores y enviados',
          messagesText: 'Pícnic el domingo',
          readingText: '¿Quedamos junto al lago a mediodía? Yo llevo el pan y el queso.',
          minField: 'Tamaño mínimo (%)',
          collapsibleField: 'Se puede cerrar',
        },
        tableOfContents: {
          article: 'Un fin de semana en la isla',
          travel: 'Cómo llegar',
          ferry: 'En ferri',
          bicycle: 'En bicicleta',
          sights: 'Qué ver',
          food: 'Dónde comer',
          paragraph:
            'El primer ferri sale a las ocho y la travesía dura una hora, con gaviotas todo el camino. Lleva un jersey, porque hace más viento del que parece, y algo para leer.',
          levelField: 'Nivel',
        },
        sortableList: {
          plants: 'Regar las plantas',
          dog: 'Pasear al perro',
          breakfast: 'Preparar el desayuno',
          letters: 'Responder cartas',
          chapter: 'Leer un capítulo',
        },
        tree: { onDemand: 'Carga bajo demanda' },
        tagInput: {
          tomatoes: 'Tomates',
          basil: 'Albahaca',
          garlic: 'Ajo',
          mozzarella: 'Mozzarella',
          oliveOil: 'Aceite de oliva',
          oregano: 'Orégano',
          suggestions: 'Sugerencias',
          tooShort: (tag, min) => `${tag} tiene menos de ${min} caracteres`,
        },
        lightbox: {
          thumbnailField: 'Origen de la miniatura',
          captionField: 'Pie de foto',
          lighthouseAlt: 'Un faro de piedra bajo un cielo nublado',
          shedAlt: 'Una bicicleta verde apoyada en un cobertizo de madera',
          raspberriesAlt: 'Frambuesas sobre un borde de madera',
          villageAlt: 'Casas blancas en una ladera sobre el mar',
          blossomAlt: 'Flores rosas en una rama',
          harvestAlt: 'Un tractor lleva balas de heno por un campo',
          lighthouseCaption: 'Faro',
          shedCaption: 'Cobertizo',
          raspberriesCaption: 'Frambuesas',
          villageCaption: 'Pueblo de la isla',
          blossomCaption: 'Flores de primavera',
          harvestCaption: 'Cosecha',
        },
        calendar: {
          marksLabel: 'Días marcados',
          dateLabel: 'Fecha',
          bookClub: 'Club de lectura',
          market: 'Mercado de productores',
          openMic: 'Noche de micro abierto',
        },
        carousel: {
          lakeTitle: 'Vista al lago',
          lakeText: 'Agua en calma y un sendero largo y llano por la orilla.',
          riverTitle: 'Meandro del río',
          riverText: 'Sigue el agua bajo los árboles.',
          ridgeTitle: 'Cresta de la montaña',
          ridgeText: 'Una subida empinada con todo el valle a los pies.',
          waterfallTitle: 'Cascada escondida',
          waterfallText: 'Una breve trepada hasta una poza verde y fresca.',
          coastTitle: 'Costa rocosa',
          coastText: 'Aire de mar y gaviotas todo el camino.',
        },
        accordion: {
          whatLabel: '¿Qué es @eagami/ui?',
          whatBody:
            'Una biblioteca de componentes Angular ligera y accesible, construida sobre propiedades CSS personalizadas.',
          installLabel: '¿Cómo se instala?',
          installBody:
            'Ejecuta pnpm add @eagami/ui y, después, añade la hoja de estilos global a tu angular.json.',
          themeLabel: '¿Puedo personalizar el tema?',
          themeBody:
            'Sí, sobrescribe cualquier propiedad CSS personalizada en :root o limita las sobrescrituras a componentes individuales.',
          sectionOneLabel: 'Sección uno',
          sectionOneBody:
            'En el modo múltiple pueden estar abiertas varias secciones a la vez.',
          sectionTwoLabel: 'Sección dos',
          sectionTwoBody: 'Contenido para la sección dos.',
          disabledSectionLabel: 'Sección deshabilitada',
          disabledSectionBody: 'Este contenido no es accesible.',
          newSectionHeading: 'Nueva sección',
          newSectionContent: 'Nuevo contenido',
          newBadge: 'Nuevo',
          expanded: 'Abierto',
        },
        alert: {
          defaultText: 'Esta es una alerta predeterminada',
          successText: 'Los cambios se han guardado',
          warningText: 'Tu prueba expira en 3 días',
          errorText: 'Algo ha ido mal, vuelve a intentarlo',
          infoText: 'Hay una nueva versión disponible',
          dismissibleText: 'Esta alerta se puede cerrar',
          tooltipSuppressed:
            'Los tooltips se suprimen en dispositivos táctiles para evitar el comportamiento de hover persistente. Visita esta sección en un dispositivo con ratón para ver las demos en acción.',
          message: 'Este es un mensaje de alerta.',
        },
        autocomplete: {
          startTyping: 'Empieza a escribir…',
          hintText: 'Empieza a escribir para ver coincidencias',
          errorText: 'Selecciona una raza de perro',
          breedPlaceholder: 'Raza de perro…',
          minMaxLabel: 'Mín. 2 caracteres, máx. 3 resultados',
          minMaxPlaceholder: 'Escribe al menos 2 caracteres…',
          goldenRetriever: 'Golden retriever',
          goldenRetrieverDescription: 'Cariñoso con los niños',
          germanShepherd: 'Pastor alemán',
          beagle: 'Beagle',
          beagleDescription: 'Sigue cada rastro',
          poodle: 'Caniche',
          boxer: 'Bóxer',
          dachshund: 'Teckel',
          newBreed: 'Nueva raza',
        },
        avatarEditor: {
          result: 'Resultado:',
        },
        badge: {
          successText: 'Activo',
          warningText: 'Pendiente',
          newText: 'Nuevo',
        },
        button: {
          primary: 'Primario',
          secondary: 'Secundario',
          ghost: 'Fantasma',
          danger: 'Peligro',
          toggleLoading: 'Alternar carga',
          fullWidth: 'Ancho completo',
          clickedToast: '¡Botón pulsado!',
        },
        card: {
          elevatedHeader: 'Elevada',
          elevatedBody: 'Tarjeta con sombra.',
          outlinedHeader: 'Con borde',
          outlinedBody: 'Tarjeta con borde.',
          filledHeader: 'Rellena',
          filledBody: 'Tarjeta con fondo sutil.',
          cardWithFooterBody: 'Esta tarjeta tiene cabecera, cuerpo y pie con acciones.',
        },
        checkbox: {
          acceptTermsAndConditions: 'Aceptar términos y condiciones',
          disabledChecked: 'Deshabilitado marcado',
          indeterminate: 'Indeterminado',
          iAgreeToTerms: 'Acepto los términos',
          subscribeToUpdates: 'Suscribirse a actualizaciones',
          subscribeHint: 'Se envía un resumen mensual, sin spam',
          acceptTermsLabel: 'Aceptar términos',
          acceptTermsError: 'Hay que aceptar los términos para continuar',
        },
        codeInput: {
          verificationCodeLabel: 'Código de verificación',
          verificationCodeHint: 'Revisa tu correo para el código de 6 dígitos',
          verificationCodeError: 'Código de verificación no válido',
          pinLabel: 'PIN',
          pinHint: 'Introduce tu PIN de 4 dígitos',
        },
        colorPicker: {
          brandLabel: 'Color de marca',
          hintBrandColor: 'Se usa como color principal de la marca',
          errorRequired: 'Este campo es obligatorio',
          hexLabel: 'Formato HEX',
          rgbLabel: 'Formato RGB',
          hslLabel: 'Formato HSL',
          noAlphaHeading: 'Solo opaco',
          opaqueOnlyLabel: 'Color sólido',
        },
        dataTable: {
          pinField: 'Fijar',
          footerField: 'Pie',
          footerTotal: value => `Total: ${value}`,
          footerAverage: value => `Media: ${value}`,
          tableColumnId: 'ID',
          tableColumnFirstName: 'Nombre',
          tableColumnLastName: 'Apellido',
          tableColumnAdmin: 'Administrador',
          tableColumnPosts: 'Publicaciones',
          rowMenuHint: 'Haz clic derecho en una fila para ver sus acciones.',
          rowMenuLabel: 'Acciones de la fila',
          rowMenuView: 'Ver detalles',
          rowMenuDelete: 'Eliminar',
          rowMenuToast: (action, name) => `Has elegido «${action}» para ${name}.`,
        },
        datePicker: {
          shortcuts: 'Accesos rápidos',
          shortcut: 'Acceso rápido',
          appointmentLabel: 'Cita',
          pickDatePlaceholder: 'Elige una fecha…',
          hintAnyFutureDate: 'Selecciona cualquier fecha futura',
          errorRequired: 'Este campo es obligatorio',
          shortLabel: 'Corto',
          mediumLabel: 'Mediano',
          longLabel: 'Largo',
          withinNextWeeksLabel: 'En las próximas 3 semanas',
          withinNextWeeksHint: '±1 semana / +3 semanas desde hoy',
        },
        dialog: {
          openButton: 'Abrir diálogo',
          title: 'Título del diálogo',
          body: 'Este es el cuerpo del diálogo. Admite cualquier contenido, incluidos formularios, texto y otros componentes.',
          pressedToast: label => `Has pulsado «${label}».`,
          answeredToast: answer => `confirm() ha devuelto ${answer}.`,
          dismissedToast: 'Has cerrado el diálogo sin elegir.',
        },
        divider: {
          orLabel: 'o',
          sectionLabel: 'Sección',
          leftLabel: 'Izquierda',
          rightLabel: 'Derecha',
        },
        drawer: {
          openButton: 'Abrir cajón',
          rightButton: 'Derecha',
          leftButton: 'Izquierda',
          topButton: 'Arriba',
          bottomButton: 'Abajo',
          rightTitle: 'Panel derecho',
          rightBody: 'Se desliza desde el borde derecho, útil para paneles de detalles.',
          leftTitle: 'Panel izquierdo',
          leftBody: 'Se desliza desde la izquierda, útil para menús de navegación.',
          topTitle: 'Panel superior',
          topBody: 'Baja desde arriba, útil para notificaciones.',
          bottomTitle: 'Panel inferior',
          bottomBody: 'Sube desde abajo, común en móvil para hojas de acciones.',
        },
        dropdown: {
          fruitLabel: 'Fruta',
          fruitPlaceholder: 'Selecciona una fruta…',
          hintFavourite: 'Elige tu favorita',
          errorRequired: 'Este campo es obligatorio',
          selectPlaceholder: 'Seleccionar…',
        },
        emptyState: {
          noItemsTitle: 'Aún no hay elementos',
          noItemsDescription: 'Empieza creando tu primer elemento.',
          createItem: 'Crear elemento',
          noResultsTitle: 'No se han encontrado resultados',
          noResultsDescription:
            'Prueba a ajustar tu búsqueda o filtro para encontrar lo que buscas.',
          clearFilters: 'Limpiar filtros',
          nothingHereTitle: 'Nada que ver aquí',
        },
        fileUploader: {
          attachmentsLabel: 'Adjuntos',
          imagesLabel: 'Subir imágenes',
          imagesHint: 'PNG o JPEG, hasta 2 MB cada uno, máx. 4 archivos',
          resumeLabel: 'Subir CV',
          customIconLabel: 'Adjuntar archivos',
          withHintHint: 'Hasta 10 MB por archivo',
          withErrorText: 'Se requiere al menos una imagen',
        },
        formField: {
          emailPlaceholder: 'you@example.com',
        },
        input: {
          defaultLabel: 'Predeterminado',
          enterTextPlaceholder: 'Introduce texto…',
          hintGuidance: 'Orientación útil aquí',
          errorRequired: 'Este campo es obligatorio',
          readonlyLabel: 'Solo lectura',
          readonlyValue: 'Valor de solo lectura',
          passwordLabel: 'Contraseña',
          passwordPlaceholder: 'Introduce tu contraseña…',
          passwordNoToggleLabel: 'Contraseña (alternancia oculta)',
          passwordNoTogglePlaceholder: 'Sin alternancia de visibilidad',
          emailLabel: 'Correo',
          emailPlaceholder: 'tu@ejemplo.com',
        },
        menu: {
          share: 'Compartir',
          copyLink: 'Copiar enlace',
          email: 'Correo electrónico',
          submenuField: 'Submenú de',
          openButton: 'Abrir menú',
          edit: 'Editar',
          duplicate: 'Duplicar',
          archive: 'Archivar',
          delete: 'Eliminar',
          file: 'Archivo',
          moreOptionsLabel: 'Más opciones',
          view: 'Ver',
          rename: 'Renombrar',
          newItem: 'Nuevo',
          open: 'Abrir',
          saveUnavailable: 'Guardar (no disponible)',
          saveAs: 'Guardar como',
          chosenToast: item => `Has elegido «${item}».`,
          sortBy: 'Ordenar por',
          sortName: 'Nombre',
          sortDate: 'Fecha de modificación',
          sortSize: 'Tamaño',
          showHidden: 'Mostrar archivos ocultos',
          typeField: 'Tipo',
          checkedField: 'Marcado',
          separatorField: 'Separador después',
        },
        popover: {
          openLabel: 'Abrir popover',
          basicContent:
            'Una superficie flotante anclada a su disparador. Úsala como pieza base para menús, desplegables y superposiciones personalizadas.',
          placementTopLabel: 'top',
          placementTopStartLabel: 'top-start',
          placementTopEndLabel: 'top-end',
          placementBottomLabel: 'bottom',
          placementBottomStartLabel: 'bottom-start',
          placementBottomEndLabel: 'bottom-end',
          placementLeftLabel: 'left',
          placementRightLabel: 'right',
          placementTopContent: 'Centrada sobre el disparador',
          placementTopStartContent: 'Sobre el disparador, alineada a su borde izquierdo',
          placementTopEndContent: 'Sobre el disparador, alineada a su borde derecho',
          placementBottomContent: 'Centrada bajo el disparador',
          placementBottomStartContent:
            'Bajo el disparador, alineada a su borde izquierdo',
          placementBottomEndContent: 'Bajo el disparador, alineada a su borde derecho',
          placementLeftContent: 'Centrada a la izquierda del disparador',
          placementRightContent: 'Centrada a la derecha del disparador',
        },
        progressBar: {
          processing: 'Procesando…',
        },
        radio: {
          appleLabel: 'Manzana',
          bananaLabel: 'Plátano',
          cherryLabel: 'Cereza',
          optionALabel: 'Opción A',
          optionBLabel: 'Opción B',
          subscriptionPlanLabel: 'Plan de suscripción',
          freeLabel: 'Gratis',
          proLabel: 'Pro',
          enterpriseLabel: 'Empresarial',
          deliverySpeedLabel: 'Velocidad de entrega',
          deliverySpeedHint: 'Elige la rapidez que quieres',
          standardLabel: 'Estándar',
          expressLabel: 'Exprés',
          accountTypeLabel: 'Tipo de cuenta',
          accountTypeError: 'Elige un tipo de cuenta',
          personalLabel: 'Personal',
          businessLabel: 'Empresa',
        },
        rating: {
          experienceLabel: 'Valora tu experiencia',
          halfStepsLabel: 'Valoración con medios pasos',
          halfStepsHint:
            'Haz clic en la mitad izquierda o derecha de una estrella para incrementos de 0,5.',
          readonlyLabel: 'Valoración media',
          withHintHint: 'Toca una estrella para fijar la valoración',
          withErrorText: 'Se requiere una valoración',
          numberOfStarsLabel: 'Valora',
          customIconLabel: '¿Cuánto te gusta?',
        },
        segmented: {
          viewLabel: 'Vista',
          themeLabel: 'Tema',
          themeHint: 'Afecta a toda la aplicación',
          layoutLabel: 'Disposición',
          layoutError: 'La selección de disposición es obligatoria',
          viewOptionList: 'Lista',
          viewOptionGrid: 'Cuadrícula',
          viewOptionKanban: 'Kanban',
          themeOptionLight: 'Claro',
          themeOptionDark: 'Oscuro',
        },
        slider: {
          volumeLabel: 'Volumen',
          brightnessLabel: 'Brillo',
          withHintLabel: 'Con pista',
          sliderHint: 'Arrastra el control o usa las flechas para ajustar',
          withErrorLabel: 'Con error',
          sliderError: 'Elige un valor superior a 50',
        },
        switch: {
          enableNotificationsLabel: 'Activar notificaciones',
          disabledOnLabel: 'Deshabilitado activado',
          confirmConsentLabel: 'Confirmar consentimiento',
          marketingEmailsLabel: 'Correos de marketing',
          marketingEmailsHint: 'Cancela la suscripción en cualquier momento',
          twoFactorAuthLabel: 'Autenticación de dos factores',
          twoFactorAuthError: 'La autenticación de dos factores debe estar activada',
        },
        tabs: {
          account: 'Cuenta',
          accountContent: 'Contenido de ajustes de la cuenta',
          security: 'Seguridad',
          securityContent: 'Contenido de ajustes de seguridad',
          notifications: 'Notificaciones',
          notificationsContent: 'Preferencias de notificación',
          overview: 'Resumen',
          overviewContent: 'Contenido del resumen',
          analytics: 'Analíticas',
          analyticsContent: 'Contenido de analíticas',
          reports: 'Informes',
          reportsContent: 'Contenido de informes',
          general: 'General',
          generalContent: 'Ajustes generales',
          billing: 'Facturación',
          billingContent: 'Detalles de facturación',
          admin: 'Administración',
          adminContent: 'Panel de administración',
        },
        tag: {
          disabledSuccess: 'Éxito deshabilitado',
        },
        textarea: {
          messageLabel: 'Mensaje',
          messagePlaceholder: 'Introduce tu mensaje…',
          hintMaxCharacters: 'Máximo 500 caracteres',
          errorRequired: 'Este campo es obligatorio',
          fixedSizeLabel: 'Tamaño fijo',
          fixedSizePlaceholder: 'No se puede redimensionar',
          readonlyLabel: 'Solo lectura',
          readonlyValue: 'Contenido de solo lectura',
        },
        toast: {
          message: variant => {
            const labels: Record<string, string> = {
              default: 'predeterminado',
              success: 'de éxito',
              warning: 'de aviso',
              error: 'de error',
              info: 'informativo',
            };
            return `Este es un toast ${labels[variant] ?? variant}`;
          },
          segmentsLabel: 'Segmentos',
          movedSegment: 'Movido: ',
          roadmapSegment: 'Hoja de ruta del T3',
          toSegment: ' a ',
          archivedSegment: 'Proyectos archivados',
          title: 'Proyecto actualizado',
          action: 'Deshacer',
          actionPressed: label => `«${label}» pulsado`,
          newSegment: ' segmento nuevo',
        },
        tooltip: {
          triggerLabel: '(pasa el ratón por encima)',
          templateTriggerLabel: '(pasa el cursor para un tooltip con plantilla)',
          templateTipStatus: 'En línea ahora',
          topLabel: 'Arriba',
          topTooltip: 'Tooltip arriba',
          bottomLabel: 'Abajo',
          bottomTooltip: 'Tooltip abajo',
          leftLabel: 'Izquierda',
          leftTooltip: 'Tooltip a la izquierda',
          rightLabel: 'Derecha',
          rightTooltip: 'Tooltip a la derecha',
          templateTip: 'Tooltip con plantilla',
          name: 'Nombre',
          role: 'Cargo',
          company: 'Empresa',
          location: 'Ubicación',
          status: 'Estado',
        },
        transferList: {
          sourceLabel: 'Disponibles',
          targetLabel: 'Seleccionados',
          roleAdmin: 'Administrador',
          roleEditor: 'Editor',
          roleViewer: 'Lector',
          roleGuest: 'Invitado',
          roleBilling: 'Facturación',
          roleOwner: 'Propietario',
        },
        virtualList: {
          row: 'Fila',
          detail: 'Registro generado n.º{n}',
          scrollPosition: (first, total) =>
            `Mostrando fila ${first.toLocaleString('es-ES')} de ${total.toLocaleString('es-ES')}`,
        },
        commandPalette: {
          hint: 'Pulsa Ctrl + K (o Cmd + K) para abrir la paleta de comandos desde cualquier punto de la página.',
          openButton: 'Abrir paleta de comandos',
          executedToast: label => `Ejecutado: ${label}`,
          newFile: 'Archivo nuevo',
          openFile: 'Abrir archivo',
          save: 'Guardar',
          find: 'Buscar',
          replace: 'Reemplazar',
          undo: 'Deshacer',
          toggleTheme: 'Cambiar tema',
          toggleThemeDescription: 'Alterna entre el modo claro y el oscuro',
          lockWorkspace: 'Bloquear el espacio de trabajo',
          lockWorkspaceDescription: 'Deshabilitado por ahora (función en beta)',
          fileGroup: 'Archivo',
          editGroup: 'Editar',
          newCommand: 'Comando nuevo',
        },
        avatarEditorActions: {
          avatarUpdatedToast: 'Avatar actualizado',
        },
        stepper: {
          accountLabel: 'Cuenta',
          accountContent: 'Paso 1: datos de la cuenta.',
          profileLabel: 'Perfil',
          profileContent: 'Paso 2: información del perfil.',
          reviewLabel: 'Revisión',
          reviewContent: 'Paso 3: revisar y enviar.',
        },
        timeline: {
          orderPlaced: 'Pedido realizado',
          orderPlacedDescription: 'Pago confirmado y recibo enviado.',
          packed: 'Empaquetado',
          packedDescription: 'Artículos preparados y embalados en el almacén.',
          outForDelivery: 'En reparto',
          outForDeliveryDescription: 'El mensajero está en camino.',
          delivered: 'Entregado',
          deliveredDescription: 'Previsto para el final del día.',
          newEvent: 'Evento nuevo',
          newEventDescription: 'Nueva descripción',
        },
        barChart: {
          fiction: 'Ficción',
          nonFiction: 'No ficción',
          comics: 'Cómics',
          seasons: ['Primavera', 'Verano', 'Otoño', 'Invierno'],
          category: 'Categoría',
          referenceLines: 'Líneas de referencia',
          goal: 'Objetivo',
          value: 'Valor',
        },
        candlestickChart: {
          candles: 'Velas',
          period: 'Periodo',
          open: 'Apertura',
          high: 'Máximo',
          low: 'Mínimo',
          close: 'Cierre',
          volume: 'Volumen',
          referenceLines: 'Líneas de referencia',
          buyPrice: 'Precio de compra',
          price: 'Precio',
        },
        waterfallChart: {
          steps: 'Pasos',
          step: 'Paso',
          value: 'Valor',
          total: 'Total',
          referenceLines: 'Líneas de referencia',
          opening: 'Inicio del año',
          closing: 'Fin del año',
          signUps: 'Altas',
          referrals: 'Recomendaciones',
          unsubscribed: 'Bajas',
          event: 'Evento en directo',
          inactive: 'Inactivos',
          goal: 'Objetivo',
        },
        lineChart: {
          visitors: 'Visitantes',
          signUps: 'Registros',
          months: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago'],
          points: 'Puntos',
          ticks: 'Marcas del eje X',
          xPosition: 'Posición X',
          value: 'Valor',
          tooltipTitle: 'Título de la información',
          referenceLines: 'Líneas de referencia',
          average: 'Media',
        },
        pieChart: {
          desktop: 'Escritorio',
          mobile: 'Móvil',
          tablet: 'Tableta',
          other: 'Otros',
          slices: 'Porciones',
          slice: 'Porción',
          value: 'Valor',
        },
        sparkline: {
          values: 'Valores',
          valuesHint: 'Números separados por comas',
        },
        stat: {
          sparkline: 'Valores del sparkline',
          sparklineHint: 'Números separados por comas',
        },
        gauge: {
          bands: 'Bandas',
          from: 'Desde',
          to: 'Hasta',
          low: 'Silencioso',
          medium: 'Conversación',
          high: 'Ruidoso',
          unit: 'dB',
        },
        treemap: {
          folders: 'Carpetas',
          folder: 'Carpeta',
          value: 'Tamaño (GB)',
          change: 'Variación (%)',
          videos: 'Vídeos',
          photos: 'Fotos',
          backups: 'Copias de seguridad',
          games: 'Juegos',
          apps: 'Aplicaciones',
          music: 'Música',
          documents: 'Documentos',
          downloads: 'Descargas',
        },
        scatterChart: {
          dayHikes: 'Rutas de un día',
          overnightHikes: 'Rutas con pernocta',
          trail: 'Ruta',
          distance: 'Distancia',
          climb: 'Desnivel',
          duration: 'Duración',
          climbLines: 'Líneas de referencia de desnivel',
          distanceLines: 'Líneas de referencia de distancia',
          steep: 'Empinado',
          dayLimit: 'Límite de un día',
          lakeLoop: 'Vuelta al lago',
          forestPath: 'Sendero del bosque',
          ridgeWalk: 'Paseo por la cresta',
          summitClimb: 'Ascenso a la cumbre',
          coastalPath: 'Sendero costero',
          valleyTrail: 'Ruta del valle',
          glacierHut: 'Refugio del glaciar',
        },
      },
      playground: {
        preview: 'Vista previa',
        controls: 'Opciones',
        reset: 'Restablecer',
        code: 'Código',
        apiReference: 'Referencia de la API',
        inputs: 'Entradas',
        outputs: 'Salidas',
        methods: 'Métodos',
        colName: 'Nombre',
        colType: 'Tipo',
        colDefault: 'Predeterminado',
        colDescription: 'Descripción',
        errorMessagesDescription:
          'Sustituye el mensaje de validación por clave de error en un control de formulario vinculado; las claves sin definir usan el valor predeterminado localizado, y una clave con valor null oculta ese error.',
        showErrorsOnDescription:
          'Define cuándo aparece el error de validación: change (predeterminado) cuando el usuario cambia el campo y lo abandona, blur en cuanto lo abandona, aunque no lo cambie, touch igual pero en directo mientras edita; si no se define, sigue la opción global forms de provideEagamiUi.',
        ariaLabelDescription:
          'Nombre accesible anunciado por las tecnologías de asistencia cuando el componente no muestra ninguna etiqueta visible.',
        focusDescription: 'Mueve el foco del teclado al control.',
        saveDescription:
          'Descarga el gráfico tal como se ve, como imagen png o svg con su leyenda, colores y fuentes, o descarga sus datos como csv.',
        toFileDescription: 'Da lo que save descargaría, para subirlo o compartirlo.',
        labelHelpDescription:
          'Ayuda que se muestra con un botón de información junto a la etiqueta, como texto sin formato o como plantilla.',
        triggerErrorLabel: 'Provocar error',
        requiredBadge: 'obligatorio',
        twoWayBadge: 'bidireccional',
        rangeHint: { between: 'a', min: 'Mín', max: 'Máx' },
        knobLabels: {
          splitter: {
            orientation: 'Orientación',
            disabled: 'Deshabilitado',
          },
          'table-of-contents': {
            size: 'Tamaño',
            heading: 'Título',
            minLevel: 'Nivel más alto',
            maxLevel: 'Nivel más bajo',
            offset: 'Margen superior',
          },
          'sortable-list': {
            label: 'Etiqueta',
            hint: 'Ayuda',
            size: 'Tamaño',
            disabled: 'Deshabilitado',
            readonly: 'Solo lectura',
            required: 'Obligatorio',
            optional: 'Opcional',
            labelIcon: 'Icono de la etiqueta',
          },
          'tag-input': {
            label: 'Etiqueta',
            placeholder: 'Marcador de posición',
            size: 'Tamaño',
            disabled: 'Deshabilitado',
            readonly: 'Solo lectura',
            required: 'Obligatorio',
            optional: 'Opcional',
            labelIcon: 'Icono de la etiqueta',
            hint: 'Ayuda',
            maxTags: 'Máximo de etiquetas',
            minTagLength: 'Etiqueta más corta',
            separators: 'Separadores',
          },
          lightbox: {
            ariaLabel: 'Nombre accesible',
            size: 'Tamaño',
            loop: 'Bucle',
          },
          calendar: {
            label: 'Etiqueta',
            mode: 'Modo',
            size: 'Tamaño',
            weekStartsOn: 'La semana empieza en',
            minDate: 'Primera fecha',
            maxDate: 'Última fecha',
            disabledDates: 'Fechas deshabilitadas',
            disabled: 'Deshabilitado',
            readonly: 'Solo lectura',
            required: 'Obligatorio',
            optional: 'Opcional',
            disableMondays: 'Deshabilitar lunes',
            disableTuesdays: 'Deshabilitar martes',
            disableWednesdays: 'Deshabilitar miércoles',
            disableThursdays: 'Deshabilitar jueves',
            disableFridays: 'Deshabilitar viernes',
            disableSaturdays: 'Deshabilitar sábados',
            disableSundays: 'Deshabilitar domingos',
            labelIcon: 'Icono de la etiqueta',
          },
          carousel: {
            ariaLabel: 'Nombre accesible',
            size: 'Tamaño',
            interval: 'Tiempo por diapositiva',
            loop: 'Bucle',
            autoplay: 'Reproducción automática',
            slidesPerView: 'Diapositivas por vista',
            minSlideWidth: 'Ancho mínimo de diapositiva',
            peek: 'Asomo',
            gap: 'Separación',
          },
          'avatar-group': {
            ariaLabel: 'Nombre accesible',
            size: 'Tamaño',
            shape: 'Forma',
            max: 'Máximo',
          },
          'virtual-list': {
            variableHeight: 'Altura de fila variable',
            rowCount: 'Número de filas',
            rowTitle: 'Título de la fila',
            rowDetail: 'Detalle de la fila',
            itemHeight: 'Altura de fila',
            overscan: 'Filas adicionales',
            viewportHeight: 'Altura del área visible',
          },
          drawer: {
            headerText: 'Cabecera',
            bodyText: 'Cuerpo',
            cancelText: 'Texto del botón Cancelar',
            saveText: 'Texto del botón Guardar',
            mode: 'Modo',
            position: 'Posición',
            size: 'Tamaño',
            closeOnBackdrop: 'Cerrar al hacer clic en el fondo',
            closeOnEscape: 'Cerrar con Escape',
            animation: 'Animación',
            showClose: 'Mostrar botón de cierre',
          },
          dialog: {
            openWith: 'Abrir con',
            headerText: 'Cabecera',
            bodyText: 'Cuerpo',
            cancelText: 'Texto del botón Cancelar',
            confirmText: 'Texto del botón Confirmar',
            confirmVariant: 'Estilo del botón de confirmación',
            width: 'Ancho',
            modal: 'Modal',
            closeOnBackdrop: 'Cerrar al hacer clic en el fondo',
            closeOnEscape: 'Cerrar con Escape',
            showClose: 'Mostrar botón de cierre',
            closeDisabled: 'Deshabilitar botón de cierre',
            manualClose: 'Cierre manual',
          },
          menu: {
            opensOn: 'Se abre con',
            placement: 'Ubicación',
            size: 'Tamaño',
            ariaLabel: 'Nombre accesible',
            disabled: 'Deshabilitado',
            maxHeight: 'Altura máxima',
          },
          popover: {
            opensOn: 'Se abre con',
            contentText: 'Contenido',
            placement: 'Ubicación',
            role: 'Rol',
            scrollBehavior: 'Comportamiento al desplazar',
            offset: 'Separación',
            flip: 'Invertir si no cabe',
            clamp: 'Mantener a la vista',
            matchAnchorWidth: 'Igualar el ancho del ancla',
            closeOnEscape: 'Cerrar con Escape',
            closeOnOutsideClick: 'Cerrar al hacer clic fuera',
          },
          accordion: {
            highlightExpanded: 'Resaltar elementos abiertos',
            size: 'Tamaño',
            multi: 'Varios abiertos',
            headingLevel: 'Nivel de encabezado',
          },
          'bar-chart': {
            orientation: 'Orientación',
            size: 'Tamaño',
            animation: 'Animación',
            animationDuration: 'Duración de la animación',
            height: 'Alto',
            stacked: 'Apilado',
            showValues: 'Mostrar valores',
            showGrid: 'Mostrar cuadrícula',
            showLegend: 'Mostrar leyenda',
            showAxisBreak: 'Mostrar corte del eje',
            xLabelOrientation: 'Orientación de las etiquetas del eje x',
          },
          'candlestick-chart': {
            size: 'Tamaño',
            animation: 'Animación',
            animationDuration: 'Duración de la animación',
            height: 'Alto',
            hollow: 'Velas alcistas huecas',
            showVolume: 'Mostrar volumen',
            showGrid: 'Mostrar cuadrícula',
            xLabelOrientation: 'Orientación de las etiquetas del eje x',
            visibleXSpan: 'Velas mostradas a la vez',
          },
          'waterfall-chart': {
            size: 'Tamaño',
            animation: 'Animación',
            animationDuration: 'Duración de la animación',
            height: 'Alto',
            showValues: 'Mostrar valores',
            showConnectors: 'Mostrar conectores',
            showGrid: 'Mostrar cuadrícula',
            xLabelOrientation: 'Orientación de las etiquetas del eje x',
          },
          heatmap: {
            scale: 'Escala',
            size: 'Tamaño',
            animation: 'Animación',
            animationDuration: 'Duración de la animación',
            height: 'Alto',
            showValues: 'Mostrar valores',
            showLegend: 'Mostrar leyenda',
            xLabelOrientation: 'Orientación de las etiquetas del eje x',
            lowColor: 'Color de valores bajos',
            highColor: 'Color de valores altos',
          },
          treemap: {
            size: 'Tamaño',
            animation: 'Animación',
            animationDuration: 'Duración de la animación',
            height: 'Alto',
            showValues: 'Mostrar valores',
            colorByChange: 'Colorear por variación',
          },
          'scatter-chart': {
            size: 'Tamaño',
            animation: 'Animación',
            animationDuration: 'Duración de la animación',
            height: 'Alto',
            maxBubbleRadius: 'Radio de la burbuja mayor',
            showGrid: 'Mostrar cuadrícula',
            showLegend: 'Mostrar leyenda',
            xTitle: 'Título del eje X',
            yTitle: 'Título del eje Y',
            sizeTitle: 'Título del tamaño',
          },
          'line-chart': {
            stacked: 'Apilado',
            curve: 'Curva',
            size: 'Tamaño',
            animation: 'Animación',
            animationDuration: 'Duración de la animación',
            height: 'Alto',
            showArea: 'Mostrar área',
            showPoints: 'Mostrar puntos',
            showGrid: 'Mostrar cuadrícula',
            showLegend: 'Mostrar leyenda',
            showAxisBreak: 'Mostrar corte del eje',
            xLabelOrientation: 'Orientación de las etiquetas del eje x',
            visibleXSpan: 'Rango x visible',
          },
          'pie-chart': {
            variant: 'Variante',
            size: 'Tamaño',
            animation: 'Animación',
            animationDuration: 'Duración de la animación',
            height: 'Alto',
            showLegend: 'Mostrar leyenda',
            showPercentages: 'Mostrar porcentajes',
            showTotal: 'Mostrar total',
            totalLabel: 'Etiqueta del total',
          },
          sparkline: {
            variant: 'Variante',
            curve: 'Curva',
            markers: 'Marcadores',
            startAtZero: 'Empezar en cero',
            showTooltip: 'Mostrar tooltip',
            animation: 'Animación',
            animationDuration: 'Duración de la animación',
            height: 'Alto',
            color: 'Color',
          },
          stat: {
            label: 'Etiqueta',
            value: 'Valor',
            previousValue: 'Valor anterior',
            changeFormat: 'Formato del cambio',
            invertTone: 'Invertir tono',
            caption: 'Leyenda',
            sparklineVariant: 'Variante del sparkline',
            variant: 'Variante',
            size: 'Tamaño',
          },
          gauge: {
            value: 'Valor',
            min: 'Mínimo',
            max: 'Máximo',
            caption: 'Leyenda',
            showLimits: 'Mostrar límites',
            width: 'Ancho',
            size: 'Tamaño',
            animation: 'Animación',
            animationDuration: 'Duración de la animación',
            color: 'Color',
          },
          timeline: { orientation: 'Orientación', align: 'Alineación', size: 'Tamaño' },
          'toggle-chip': {
            label: 'Etiqueta',
            icon: 'Icono',
            size: 'Tamaño',
            selected: 'Seleccionado',
            disabled: 'Deshabilitado',
          },
          tooltip: {
            eaTooltip: 'Contenido del tooltip',
            tooltipPosition: 'Posición',
            maxWidth: 'Ancho máximo',
            showDelay: 'Retardo al mostrar',
            dismissDelay: 'Retardo al ocultar',
            flip: 'Invertir si no cabe',
            whenClipped: 'Solo si está recortado',
          },
          input: {
            label: 'Etiqueta',
            labelHelp: 'Ayuda de la etiqueta',
            labelIcon: 'Icono de la etiqueta',
            icon: 'Icono',
            placeholder: 'Marcador de posición',
            size: 'Tamaño',
            type: 'Tipo',
            disabled: 'Deshabilitado',
            readonly: 'Solo lectura',
            required: 'Obligatorio',
            optional: 'Opcional',
            autofocus: 'Enfoque automático',
            showPasswordToggle: 'Mostrar botón de contraseña',
            clearable: 'Con botón de borrado',
            autocomplete: 'Autocompletar',
            typedHints: 'Marcador escrito',
            keepIcon: 'Mantener icono',
          },
          'number-input': {
            allowNegative: 'Permitir negativos',
            label: 'Etiqueta',
            labelIcon: 'Icono de la etiqueta',
            placeholder: 'Marcador de posición',
            size: 'Tamaño',
            min: 'Mínimo',
            max: 'Máximo',
            step: 'Paso',
            decimals: 'Decimales',
            maxDigits: 'Dígitos máx.',
            disabled: 'Deshabilitado',
            readonly: 'Solo lectura',
            required: 'Obligatorio',
            optional: 'Opcional',
            prefixText: 'Prefijo',
            suffixText: 'Sufijo',
          },
          'form-field': {
            size: 'Tamaño',
            label: 'Etiqueta',
            labelIcon: 'Icono de la etiqueta',
            hint: 'Ayuda',
            required: 'Obligatorio',
            optional: 'Opcional',
            inputType: 'Tipo de campo',
            inputPlaceholder: 'Marcador del campo',
          },
          alert: {
            variant: 'Variante',
            dismissible: 'Descartable',
            size: 'Tamaño',
            icon: 'Icono (sustituir)',
            live: 'Anuncio',
            text: 'Contenido',
          },
          toast: {
            icon: 'Icono (sustituir)',
            title: 'Título',
            action: 'Texto del botón de acción',
            size: 'Tamaño',
            dismissible: 'Descartable',
            position: 'Posición',
          },
          avatar: {
            size: 'Tamaño',
            shape: 'Forma',
            src: 'Origen de la imagen',
            initials: 'Iniciales',
            alt: 'Texto alternativo',
          },
          badge: {
            variant: 'Variante',
            size: 'Tamaño',
            shape: 'Forma',
            uppercase: 'Mayúsculas',
            text: 'Contenido',
          },
          button: {
            variant: 'Variante',
            size: 'Tamaño',
            type: 'Tipo',
            disabled: 'Deshabilitado',
            loading: 'Cargando',
            fullWidth: 'Ancho completo',
            align: 'Alineación',
            uppercase: 'Mayúsculas',
            icon: 'Icono',
            label: 'Etiqueta',
          },
          card: {
            variant: 'Variante',
            padding: 'Relleno',
            headerAlign: 'Alineación del encabezado',
            fullWidth: 'Ancho completo',
            headerDivider: 'Separador del encabezado',
            headerText: 'Cabecera',
            bodyText: 'Cuerpo',
            footerText: 'Pie',
          },
          checkbox: {
            label: 'Etiqueta',
            count: 'Recuento',
            size: 'Tamaño',
            disabled: 'Deshabilitado',
            readonly: 'Solo lectura',
            required: 'Obligatorio',
            indeterminate: 'Indeterminado',
            truncate: 'Recortar etiqueta',
          },
          'code-input': {
            size: 'Tamaño',
            length: 'Longitud',
            label: 'Etiqueta',
            labelIcon: 'Icono de la etiqueta',
            placeholder: 'Marcador de posición',
            disabled: 'Deshabilitado',
            readonly: 'Solo lectura',
            required: 'Obligatorio',
            optional: 'Opcional',
            allowAllChars: 'Permitir todos los caracteres',
          },
          'color-picker': {
            label: 'Etiqueta',
            labelIcon: 'Icono de la etiqueta',
            placeholder: 'Marcador de posición',
            size: 'Tamaño',
            format: 'Formato',
            showAlpha: 'Mostrar alfa',
            clearable: 'Con botón de borrado',
            disabled: 'Deshabilitado',
            readonly: 'Solo lectura',
            required: 'Obligatorio',
            optional: 'Opcional',
            compact: 'Compacto',
          },
          'copy-button': {
            value: 'Valor',
            size: 'Tamaño',
            ariaLabel: 'Nombre accesible',
          },
          divider: {
            orientation: 'Orientación',
            label: 'Etiqueta',
            thick: 'Grueso',
          },
          'eagami-wordmark': {
            variant: 'Variante',
            layout: 'Disposición',
            size: 'Tamaño',
            linked: 'Enlazado',
          },
          'empty-state': {
            size: 'Tamaño',
            icon: 'Icono',
            headingLevel: 'Nivel de encabezado',
            title: 'Título',
            description: 'Descripción',
            bordered: 'Con borde',
          },
          paginator: {
            align: 'Alineación',
            size: 'Tamaño',
            showPageSizeSelector: 'Mostrar selector de tamaño de página',
            showRangeLabel: 'Mostrar etiqueta de rango',
            disabled: 'Deshabilitado',
            totalItems: 'Total de elementos',
            showAllOption: 'Mostrar opción «Todos»',
            pageSizeLabel: 'Etiqueta del tamaño de página',
            groupThousands: 'Agrupar miles',
          },
          'progress-bar': {
            variant: 'Variante',
            size: 'Tamaño',
            value: 'Valor',
            max: 'Máximo',
            buffer: 'Búfer',
            showPercentage: 'Mostrar porcentaje',
            indeterminate: 'Indeterminado',
            label: 'Etiqueta',
          },
          radio: {
            label: 'Etiqueta',
            labelIcon: 'Icono de la etiqueta',
            size: 'Tamaño',
            disabled: 'Deshabilitado',
            readonly: 'Solo lectura',
            optional: 'Opcional',
          },
          'range-slider': {
            label: 'Etiqueta',
            labelIcon: 'Icono de la etiqueta',
            hint: 'Ayuda',
            errorMsg: 'Mensaje de error',
            min: 'Mínimo',
            max: 'Máximo',
            step: 'Paso',
            size: 'Tamaño',
            showValue: 'Mostrar valor',
            showMinMaxLabels: 'Mostrar etiquetas mín./máx.',
            disabled: 'Deshabilitado',
            readonly: 'Solo lectura',
            required: 'Obligatorio',
            optional: 'Opcional',
            groupThousands: 'Agrupar miles',
          },
          rating: {
            label: 'Etiqueta',
            labelIcon: 'Icono de la etiqueta',
            size: 'Tamaño',
            min: 'Mínimo',
            max: 'Máximo',
            allowHalf: 'Permitir medios pasos',
            readonly: 'Solo lectura',
            disabled: 'Deshabilitado',
            required: 'Obligatorio',
            optional: 'Opcional',
            clearable: 'Con botón de borrado',
            icon: 'Icono',
          },
          skeleton: {
            variant: 'Variante',
            animated: 'Animado',
            width: 'Ancho',
            height: 'Alto',
          },
          slider: {
            size: 'Tamaño',
            min: 'Mín.',
            max: 'Máx.',
            step: 'Paso',
            showValue: 'Mostrar valor',
            showMinMaxLabels: 'Mostrar etiquetas mín./máx.',
            disabled: 'Deshabilitado',
            readonly: 'Solo lectura',
            required: 'Obligatorio',
            optional: 'Opcional',
            label: 'Etiqueta',
            labelIcon: 'Icono de la etiqueta',
            groupThousands: 'Agrupar miles',
          },
          spinner: {
            size: 'Tamaño',
            label: 'Etiqueta',
          },
          switch: {
            label: 'Etiqueta',
            size: 'Tamaño',
            variant: 'Variante',
            onIcon: 'Icono activado',
            offIcon: 'Icono desactivado',
            disabled: 'Deshabilitado',
            readonly: 'Solo lectura',
            required: 'Obligatorio',
          },
          tag: {
            variant: 'Variante',
            size: 'Tamaño',
            icon: 'Icono',
            removable: 'Eliminable',
            disabled: 'Deshabilitado',
            removeLabel: 'Etiqueta de eliminación',
            uppercase: 'Mayúsculas',
            maxWidth: 'Ancho máximo',
            color: 'Color',
            ink: 'Color del texto',
            tooltip: 'Tooltip',
            text: 'Contenido',
          },
          textarea: {
            label: 'Etiqueta',
            labelIcon: 'Icono de la etiqueta',
            placeholder: 'Marcador de posición',
            size: 'Tamaño',
            resize: 'Redimensionar',
            maxLength: 'Longitud máxima (caracteres)',
            minHeight: 'Altura mínima',
            maxHeight: 'Altura máxima',
            disabled: 'Deshabilitado',
            readonly: 'Solo lectura',
            required: 'Obligatorio',
            optional: 'Opcional',
            typedHints: 'Marcador escrito',
            showCount: 'Mostrar recuento de caracteres',
          },
          autocomplete: {
            label: 'Etiqueta',
            placeholder: 'Marcador de posición',
            size: 'Tamaño',
            minLength: 'Longitud mínima (caracteres)',
            maxLength: 'Longitud máxima (caracteres)',
            maxResults: 'Resultados máx.',
            clearable: 'Con botón de borrado',
            loading: 'Cargando',
            disabled: 'Deshabilitado',
            readonly: 'Solo lectura',
            required: 'Obligatorio',
            optional: 'Opcional',
            groupedOptions: 'Opciones agrupadas',
            firstGroup: 'Primer grupo',
            firstGroupLabel: 'Etiqueta del primer grupo',
            secondGroup: 'Segundo grupo',
            secondGroupLabel: 'Etiqueta del segundo grupo',
            labelIcon: 'Icono de la etiqueta',
          },
          'avatar-editor': {
            shape: 'Forma',
            canvasSize: 'Tamaño del lienzo',
            aspectRatio: 'Relación de aspecto',
            displayWidth: 'Ancho de visualización',
            minZoom: 'Zoom mínimo',
            maxZoom: 'Zoom máximo',
            letterbox: 'Encajar la imagen entera',
            loading: 'Cargando',
          },
          breadcrumbs: {
            separator: 'Separador',
            size: 'Tamaño',
            maxItems: 'Elementos máx.',
            overflow: 'Desbordamiento',
            width: 'Ancho',
            ariaLabel: 'Nombre accesible',
          },
          'command-palette': {
            placeholder: 'Marcador de posición',
            emptyMessage: 'Mensaje sin resultados',
          },
          'data-table': {
            remoteSort: 'Orden en el servidor',
            loadingTime: 'Tiempo de carga (ms)',
            resizable: 'Columnas redimensionables',
            rowDetails: 'Detalles de fila',
            expandOne: 'Uno abierto a la vez',
            caption: 'Leyenda',
            density: 'Densidad',
            size: 'Tamaño',
            striped: 'Filas alternas',
            bordered: 'Con borde',
            nowrap: 'Sin ajuste de línea',
            layout: 'Disposición',
            hoverable: 'Resaltar al pasar el cursor',
            stickyHeader: 'Encabezado fijo',
            navigable: 'Navegación con teclado',
            clickable: 'Filas clicables',
            selectable: 'Filas seleccionables',
            loading: 'Cargando',
            loadingRowCount: 'Filas durante la carga',
          },
          'date-picker': {
            label: 'Etiqueta',
            placeholder: 'Marcador de posición',
            mode: 'Modo',
            size: 'Tamaño',
            format: 'Formato',
            disabled: 'Deshabilitado',
            readonly: 'Solo lectura',
            required: 'Obligatorio',
            optional: 'Opcional',
            weekStartsOn: 'La semana empieza en',
            disableMondays: 'Deshabilitar lunes',
            disableTuesdays: 'Deshabilitar martes',
            disableWednesdays: 'Deshabilitar miércoles',
            disableThursdays: 'Deshabilitar jueves',
            disableFridays: 'Deshabilitar viernes',
            disableSaturdays: 'Deshabilitar sábados',
            disableSundays: 'Deshabilitar domingos',
            disabledDates: 'Fechas deshabilitadas',
            labelIcon: 'Icono de la etiqueta',
          },
          'date-time-picker': {
            label: 'Etiqueta',
            placeholder: 'Marcador de posición',
            size: 'Tamaño',
            format: 'Formato',
            timeFormat: 'Formato de hora',
            includeSeconds: 'Incluir segundos',
            minuteStep: 'Paso de minutos',
            secondStep: 'Paso de segundos',
            defaultTime: 'Hora predeterminada',
            disabled: 'Deshabilitado',
            readonly: 'Solo lectura',
            required: 'Obligatorio',
            optional: 'Opcional',
            weekStartsOn: 'La semana empieza en',
            disableMondays: 'Deshabilitar lunes',
            disableTuesdays: 'Deshabilitar martes',
            disableWednesdays: 'Deshabilitar miércoles',
            disableThursdays: 'Deshabilitar jueves',
            disableFridays: 'Deshabilitar viernes',
            disableSaturdays: 'Deshabilitar sábados',
            disableSundays: 'Deshabilitar domingos',
            disabledDates: 'Fechas deshabilitadas',
            labelIcon: 'Icono de la etiqueta',
          },
          dropdown: {
            loading: 'Cargando',
            loadingTime: 'Tiempo de carga (ms)',
            remoteSearch: 'Búsqueda en el servidor',
            label: 'Etiqueta',
            placeholder: 'Marcador de posición',
            size: 'Tamaño',
            disabled: 'Deshabilitado',
            readonly: 'Solo lectura',
            required: 'Obligatorio',
            optional: 'Opcional',
            clearable: 'Con botón de borrado',
            searchable: 'Con búsqueda',
            groupedOptions: 'Opciones agrupadas',
            firstGroup: 'Primer grupo',
            firstGroupLabel: 'Etiqueta del primer grupo',
            secondGroup: 'Segundo grupo',
            secondGroupLabel: 'Etiqueta del segundo grupo',
            labelIcon: 'Icono de la etiqueta',
          },
          'file-uploader': {
            label: 'Etiqueta',
            size: 'Tamaño',
            variant: 'Variante',
            buttonLabel: 'Etiqueta del botón',
            accept: 'Archivos aceptados',
            multiple: 'Varios archivos',
            showThumbnails: 'Mostrar miniaturas',
            showFileList: 'Mostrar lista de archivos',
            showConstraints: 'Mostrar restricciones',
            disabled: 'Deshabilitado',
            readonly: 'Solo lectura',
            required: 'Obligatorio',
            optional: 'Opcional',
            maxFiles: 'Archivos máx.',
            maxSize: 'Tamaño máx.',
            labelIcon: 'Icono de la etiqueta',
            buttonIcon: 'Icono del botón',
          },
          'multi-select': {
            loading: 'Cargando',
            loadingTime: 'Tiempo de carga (ms)',
            remoteSearch: 'Búsqueda en el servidor',
            label: 'Etiqueta',
            placeholder: 'Marcador de posición',
            size: 'Tamaño',
            searchable: 'Con búsqueda',
            allowCreate: 'Permitir opciones nuevas',
            disabled: 'Deshabilitado',
            readonly: 'Solo lectura',
            required: 'Obligatorio',
            optional: 'Opcional',
            maxVisibleChips: 'Chips visibles máx.',
            maxChipWidth: 'Ancho máximo del chip',
            groupedOptions: 'Opciones agrupadas',
            firstGroup: 'Primer grupo',
            firstGroupLabel: 'Etiqueta del primer grupo',
            secondGroup: 'Segundo grupo',
            secondGroupLabel: 'Etiqueta del segundo grupo',
            labelIcon: 'Icono de la etiqueta',
          },
          segmented: {
            label: 'Etiqueta',
            size: 'Tamaño',
            fullWidth: 'Ancho completo',
            disabled: 'Deshabilitado',
            readonly: 'Solo lectura',
            required: 'Obligatorio',
            optional: 'Opcional',
            labelIcon: 'Icono de la etiqueta',
          },
          stepper: {
            linear: 'Lineal',
            orientation: 'Orientación',
            size: 'Tamaño',
          },
          tabs: {
            size: 'Tamaño',
            variant: 'Variante',
            orientation: 'Orientación',
          },
          'time-picker': {
            label: 'Etiqueta',
            placeholder: 'Marcador de posición',
            size: 'Tamaño',
            format: 'Formato',
            includeSeconds: 'Incluir segundos',
            minuteStep: 'Paso de minutos',
            disabled: 'Deshabilitado',
            readonly: 'Solo lectura',
            required: 'Obligatorio',
            optional: 'Opcional',
            labelIcon: 'Icono de la etiqueta',
          },
          'transfer-list': {
            label: 'Etiqueta',
            size: 'Tamaño',
            disabled: 'Deshabilitado',
            readonly: 'Solo lectura',
            optional: 'Opcional',
            sourceLabel: 'Etiqueta de origen',
            targetLabel: 'Etiqueta de destino',
            headingLevel: 'Nivel de encabezado',
          },
          tree: {
            loadingTime: 'Tiempo de carga (ms)',
            multiple: 'Múltiple',
            selectionStyle: 'Estilo de selección',
            label: 'Etiqueta',
            size: 'Tamaño',
            disabled: 'Deshabilitado',
            readonly: 'Solo lectura',
            optional: 'Opcional',
          },
        },
        knobNotes: {
          calendar: {
            minDate: 'YYYY-MM-DD',
            maxDate: 'YYYY-MM-DD',
            disabledDates: 'YYYY-MM-DD, YYYY-MM-DD..YYYY-MM-DD',
          },
          accordion: { headingLevel: '(solo semántico)' },
          'date-picker': { disabledDates: 'YYYY-MM-DD, YYYY-MM-DD..YYYY-MM-DD' },
          'date-time-picker': { disabledDates: 'YYYY-MM-DD, YYYY-MM-DD..YYYY-MM-DD' },
          dialog: {
            openWith:
              'template y service abren el mismo diálogo; confirm hace una pregunta de sí o no.',
          },
          'transfer-list': { headingLevel: '(solo semántico)' },
          'virtual-list': {
            rowTitle: '{n} es el número de fila',
            rowDetail: '{n} es el número de fila',
          },
        },

        descriptions: {
          splitter: {
            orientation: 'Si los paneles van uno al lado del otro o uno encima de otro.',
            disabled: 'Mantiene los paneles en el tamaño que tienen.',
            paneSizes:
              'Porcentaje que ocupa cada panel, con enlace bidireccional mediante [(paneSizes)]; se reparten por igual hasta que haya un tamaño para cada uno.',
            changed:
              'Se emite con los tamaños cuando el usuario termina de mover un tirador.',
          },
          'splitter-pane': {
            label: 'Nombra el panel en la etiqueta de su tirador.',
            minSize: 'Tamaño mínimo del panel, en porcentaje.',
            maxSize: 'Tamaño máximo del panel, en porcentaje.',
            collapsible:
              'Permite cerrar el panel del todo, moviendo su tirador muy por debajo de minSize o pulsando Intro en él.',
          },
          'table-of-contents': {
            ariaLabelledby:
              'Identificadores de los elementos cuyo texto nombra el componente, como un encabezado, usados en lugar de ariaLabel.',
            target:
              'Elemento que contiene los encabezados; por defecto, el main de la página.',
            minLevel: 'Nivel de encabezado más alto incluido, 2 para h2.',
            maxLevel: 'Nivel de encabezado más bajo incluido, 3 para h3.',
            offset:
              'Altura en px de lo que cubre la parte superior, como una cabecera fija, para que los encabezados paren debajo.',
            size: 'Tamaño visual de los enlaces.',
            heading:
              'Título sobre los enlaces, o el del idioma activo; una cadena vacía no muestra ninguno.',
            activeChange:
              'Se emite con el id del encabezado cuya sección entra en vista, o null por encima del primero.',
          },
          'sortable-list': {
            ariaLabelledby:
              'Identificadores de los elementos cuyo texto nombra el campo, como una etiqueta fuera del componente, reenviados al atributo nativo aria-labelledby.',
            disabled: 'Deshabilita el campo.',
            errorMsg:
              'Mensaje de error mostrado bajo el campo, que sustituye la ayuda y marca el campo como no válido.',
            hint: 'Texto de ayuda mostrado bajo el campo, oculto cuando hay un error.',
            id: 'id aplicado al campo nativo y al for de la etiqueta, generado automáticamente si se omite.',
            labelIcon:
              'Componente de icono opcional que se muestra antes del texto de la etiqueta.',
            label: 'Etiqueta mostrada encima del campo.',
            required: 'Marca el campo como obligatorio.',
            optional:
              'Añade una nota atenuada «(opcional)» tras la etiqueta, salvo que también se establezca required.',
            size: 'Tamaño visual del campo.',
            items:
              'Los elementos que se ordenan, cada uno con id, label y, si se quiere, disabled.',
            value:
              'Ids de los elementos en orden, con enlace bidireccional mediante [(value)]; los que falten van detrás en el orden de items.',
            changed:
              'Se emite con los ids en su nuevo orden cuando el usuario ha movido un elemento.',
            readonly: 'Muestra el orden sin poder cambiarlo.',
          },
          'tag-input': {
            ariaLabelledby:
              'Identificadores de los elementos cuyo texto nombra el campo, como una etiqueta fuera del componente, reenviados al atributo nativo aria-labelledby.',
            disabled: 'Deshabilita el campo.',
            errorMsg:
              'Mensaje de error mostrado bajo el campo, que sustituye la ayuda y marca el campo como no válido.',
            hint: 'Texto de ayuda mostrado bajo el campo, oculto cuando hay un error.',
            id: 'id aplicado al campo nativo y al for de la etiqueta, generado automáticamente si se omite.',
            labelIcon:
              'Componente de icono opcional que se muestra antes del texto de la etiqueta.',
            label: 'Etiqueta mostrada encima del campo.',
            readonly: 'Muestra el campo como de solo lectura.',
            required: 'Marca el campo como obligatorio.',
            optional:
              'Añade una nota atenuada «(opcional)» tras la etiqueta, salvo que también se establezca required.',
            size: 'Tamaño visual del campo.',
            placeholder: 'Texto de ejemplo mientras no hay etiquetas.',
            suggestions:
              'Etiquetas que se ofrecen en una lista bajo el campo, filtradas por lo que se escribe.',
            separators:
              'Caracteres que terminan una etiqueta al escribirlos y dividen el texto pegado, junto con los saltos de línea.',
            maxTags: 'Número máximo de etiquetas que admite el campo.',
            validateTag:
              'Comprueba cada etiqueta antes de añadirla; el mensaje que devuelve aparece bajo el campo.',
            value:
              'Las etiquetas del campo, con enlace bidireccional mediante [(value)].',
            changed:
              'Se emite con la lista completa cada vez que el usuario añade o elimina una etiqueta.',
            focused: 'Se emite cuando el foco entra en el campo.',
            blurred: 'Se emite cuando el foco sale del campo.',
          },
          lightbox: {
            ariaLabelledby:
              'Identificadores de los elementos cuyo texto nombra el componente, como un encabezado, usados en lugar de ariaLabel.',
            size: 'Tamaño visual de los controles y los pies de foto.',
            loop: 'Lleva de la última foto a la primera y de la primera a la última.',
            photos:
              'Las fotos que se muestran, cada una con src, texto alternativo y, si se quiere, miniatura y pie de foto.',
            opened: 'Se emite al abrir una foto, con su posición contada desde 0.',
            closed: 'Se emite al cerrar la foto abierta.',
            open: 'Abre la foto de la posición indicada, contada desde 0.',
            close: 'Cierra la foto abierta y lleva el foco a su miniatura.',
          },
          calendar: {
            ariaLabelledby:
              'Identificadores de los elementos cuyo texto nombra el componente, como un encabezado, usados en lugar de ariaLabel.',
            size: 'Tamaño visual del calendario.',
            disabled: 'Deja no disponibles todas las fechas y la navegación por meses.',
            mode: 'Elige una sola fecha o, en el modo range, una fecha de inicio y otra de fin, donde solo los dos extremos deben ser días disponibles.',
            minDate:
              'Fecha más temprana que el usuario puede seleccionar; las fechas anteriores quedan deshabilitadas en el calendario.',
            maxDate:
              'Fecha más tardía que el usuario puede seleccionar; las fechas posteriores quedan deshabilitadas en el calendario.',
            disabledWeekdays:
              'Días de la semana que no se pueden seleccionar, como números del 0 para domingo al 6 para sábado.',
            disabledDates:
              'Fechas sueltas e intervalos inclusivos con inicio y fin que no se pueden seleccionar, además de los límites minDate y maxDate.',
            weekStartsOn:
              'Primer día de la semana en la cuadrícula del calendario (0 para domingo, 1 para lunes).',
            locale:
              'Etiqueta de configuración regional BCP 47 para el formato de fecha, usando la configuración global si se omite.',
            value:
              'Fecha seleccionada actual, vinculable en dos sentidos mediante [(value)].',
            range:
              'Fechas de inicio y fin seleccionadas en el modo range, vinculables en dos sentidos mediante [(range)].',
            changed: 'Se emite cuando el usuario elige una fecha.',
            rangeChanged:
              'Se emite en modo range cuando el usuario elige el segundo extremo de un intervalo.',
            label: 'Etiqueta mostrada encima del campo.',
            labelIcon:
              'Componente de icono opcional que se muestra antes del texto de la etiqueta.',
            hint: 'Texto de ayuda mostrado bajo el campo, oculto cuando hay un error.',
            errorMsg:
              'Mensaje de error mostrado bajo el campo, que sustituye la ayuda y marca el campo como no válido.',
            required: 'Marca el campo como obligatorio.',
            optional:
              'Añade una nota atenuada «(opcional)» tras la etiqueta, salvo que también se establezca required.',
            readonly:
              'Impide elegir fechas, aunque los meses se pueden seguir recorriendo.',
            monthChanged:
              'Se emite con el primer día del mes visible, para el mes inicial y cada uno posterior, de modo que se pueda cargar su disponibilidad.',
            id: 'id aplicado al campo y al for de la etiqueta, generado automáticamente si se omite.',
          },
          carousel: {
            next: 'Muestra la diapositiva siguiente o se queda en la última sin loop.',
            previous:
              'Muestra la diapositiva anterior o se queda en la primera sin loop.',
            ariaLabelledby:
              'Identificadores de los elementos cuyo texto nombra el componente, como un encabezado, usados en lugar de ariaLabel.',
            size: 'Tamaño visual de los controles de anterior, siguiente, pausa y puntos.',
            index:
              'Posición de la diapositiva visible, contada desde 0, vinculable en dos sentidos mediante [(index)].',
            loop: 'Lleva de la última diapositiva a la primera y de la primera a la última; autoplay siempre da la vuelta.',
            autoplay:
              'Avanza las diapositivas por sí solo, con un botón para pausarlas; se detiene bajo el puntero o el foco del teclado y espera al botón si el visitante prefiere menos movimiento.',
            interval: 'Milisegundos que permanece cada diapositiva con autoplay.',
            slidesPerView:
              'Máximo de diapositivas visibles a la vez; se muestran menos cuando quedarían más estrechas que minSlideWidth.',
            minSlideWidth:
              'Ancho mínimo de una diapositiva, en píxeles, antes de que se muestren menos a la vez.',
            peek: 'Píxeles de la diapositiva siguiente que asoman en el borde, hasta un cuarto del carrusel.',
            gap: 'Píxeles entre diapositivas, cuando se ve más de una.',
          },
          'carousel-slide': {
            label:
              'Nombra la diapositiva para los lectores de pantalla, antes de su posición entre las demás.',
          },
          'bar-chart': {
            ariaLabelledby:
              'Identificadores de los elementos cuyo texto nombra el componente, como un encabezado, usados en lugar de ariaLabel.',
            labels:
              'Etiquetas de categoría a lo largo del eje de categorías, una por valor.',
            series:
              'Las series que se representan, cada una con un nombre, un valor por etiqueta y un color opcional.',
            orientation:
              'Dirección en la que se extienden las barras desde la línea base.',
            stacked:
              'Apila las series de cada etiqueta en una sola barra en lugar de agruparlas una junto a otra.',
            showGrid: 'Dibuja líneas de cuadrícula en cada marca del eje de valores.',
            showLegend:
              'Muestra una leyenda debajo del gráfico cuando representa más de una serie.',
            showValues:
              'Muestra el valor de cada barra en su extremo, o el total de cada pila cuando está apilado.',
            height:
              'Altura del área de trazado en píxeles; el ancho ocupa todo el contenedor.',
            size: 'Tamaño visual del texto del eje, la leyenda y el tooltip.',
            animation:
              'Animación de entrada, que se repite cada vez que cambian los datos: crecer desde la línea base, aparecer en cascada una etiqueta tras otra, aparecer gradualmente o ninguna.',
            animationDuration: 'Duración de la animación de entrada en milisegundos.',
            formatValue:
              'Formatea los valores del eje, el tooltip y la tabla de datos; por defecto, agrupados según la configuración regional activa.',
            pointClick:
              'Se emite cuando se hace clic en una barra o se elige con Intro o Espacio.',
            activePointChange:
              'Se emite cuando la barra resaltada cambia mediante el puntero o el teclado, con null al borrarse.',
            showAxisBreak:
              'En un gráfico vertical con todos los valores positivos, empieza el eje de valores cerca de la barra más corta en lugar de en cero y marca el corte con un símbolo.',
            xLabelOrientation:
              'Cómo se colocan las etiquetas de categoría bajo un gráfico vertical: horizontales, a 45 grados, a 90 grados o en automático, que las gira 45 y luego 90 grados cuando se amontonan.',
            referenceLines:
              'Líneas discontinuas que cruzan el área del gráfico en valores fijos, como un objetivo o una media, cada una con etiqueta y color opcionales; el eje de valores se amplía para incluirlas.',
          },
          'candlestick-chart': {
            ariaLabelledby:
              'Identificadores de los elementos cuyo texto nombra el componente, como un encabezado, usados en lugar de ariaLabel.',
            data: 'Las velas que se dibujan, de la más antigua a la más reciente, cada una con una etiqueta y sus precios de apertura, máximo, mínimo y cierre; una vela a la que le falta un precio deja un hueco. Un volumen opcional dibuja una barra en el panel de volumen bajo las velas.',
            visibleXSpan:
              'Número de velas visibles a la vez; con más datos, el gráfico se abre en las velas más recientes y se desplaza con el trackpad, Mayús + rueda, arrastrando o con las flechas, ajustando los ejes de precio y de volumen a las velas visibles. Pellizcar el trackpad o Ctrl + rueda amplía o reduce la ventana.',
            hollow:
              'Dibuja las velas alcistas como contornos y las bajistas rellenas, para que la dirección se lea sin depender del color.',
            risingColor:
              'Cualquier color CSS para las velas alcistas; el color de éxito por defecto.',
            fallingColor:
              'Cualquier color CSS para las velas bajistas; el color de error por defecto.',
            showGrid:
              'Dibuja líneas de cuadrícula en cada marca de los ejes de precio y de volumen.',
            showVolume:
              'Dibuja bajo las velas un panel de barras de volumen, con su propio eje, siempre que alguna vela tenga volumen; el volumen se mantiene en el tooltip y la tabla de datos en cualquier caso.',
            xLabelOrientation:
              'Cómo se colocan las etiquetas de periodo: horizontales, a 45 grados, a 90 grados o en automático, que las gira 45 y luego 90 grados cuando se amontonan.',
            referenceLines:
              'Líneas discontinuas a lo ancho del gráfico en precios fijos, como un precio de compra o una media móvil, cada una con etiqueta y color opcionales; el eje de precios se amplía para incluirlas.',
            height:
              'Altura del área de trazado en píxeles; el ancho ocupa todo el contenedor.',
            size: 'Tamaño visual del texto del eje y el tooltip.',
            animation:
              'Animación de entrada, que se repite cada vez que cambian los datos: crecer cada vela desde su precio de apertura, aparecer en cascada una vela tras otra, aparecer gradualmente o ninguna.',
            animationDuration: 'Duración de la animación de entrada en milisegundos.',
            formatValue:
              'Formatea los valores del eje, el tooltip y la tabla de datos; por defecto, agrupados según la configuración regional activa.',
            formatVolume:
              'Formatea los volúmenes del eje de volumen, el tooltip y la tabla de datos; por defecto, en una forma abreviada de la configuración regional activa, como 1,2 M.',
            candleClick:
              'Se emite cuando se hace clic en una vela o se elige con Intro o Espacio.',
            activeCandleChange:
              'Se emite cuando la vela resaltada cambia mediante el puntero o el teclado, con null al borrarse.',
            visibleRangeChange:
              'Se emite con el inicio y el fin del rango visible, contados en velas, cada vez que se desplaza un gráfico con ventana. También se emite al hacer zoom en la ventana.',
          },
          'waterfall-chart': {
            ariaLabelledby:
              'Identificadores de los elementos cuyo texto nombra el componente, como un encabezado, usados en lugar de ariaLabel.',
            data: 'Los pasos que se dibujan, en orden, cada uno con una etiqueta y la subida o bajada que produce en el total acumulado; un paso de total se apoya en la línea base con el total acumulado hasta ese punto, o lo restablece a su propio valor, como un saldo inicial. Una variación sin valor deja un hueco.',
            risingColor:
              'Cualquier color CSS para las subidas; el color de éxito por defecto.',
            fallingColor:
              'Cualquier color CSS para las bajadas; el color de error por defecto.',
            totalColor:
              'Cualquier color CSS para los totales; el primer color de la paleta de gráficos por defecto.',
            showGrid: 'Dibuja líneas de cuadrícula en cada marca del eje de valores.',
            showValues:
              'Muestra cada variación con su signo y cada total más allá del extremo de su barra.',
            showConnectors:
              'Une cada barra con la siguiente a la altura del total acumulado entre ellas.',
            xLabelOrientation:
              'Cómo se colocan las etiquetas de paso: horizontales, a 45 grados, a 90 grados o en automático, que las gira 45 y luego 90 grados cuando se amontonan.',
            referenceLines:
              'Líneas discontinuas que cruzan el área del gráfico en valores fijos, como un objetivo o una media, cada una con etiqueta y color opcionales; el eje de valores se amplía para incluirlas.',
            height:
              'Altura del área de trazado en píxeles; el ancho ocupa todo el contenedor.',
            size: 'Tamaño visual del texto del eje y el tooltip.',
            animation:
              'Animación de entrada, que se repite cada vez que cambian los datos: crecer cada barra desde el nivel en que empieza, aparecer en cascada un paso tras otro, aparecer gradualmente o ninguna.',
            animationDuration: 'Duración de la animación de entrada en milisegundos.',
            formatValue:
              'Formatea los valores del eje, el tooltip y la tabla de datos; por defecto, agrupados según la configuración regional activa.',
            stepClick:
              'Se emite cuando se hace clic en una barra o se elige con Intro o Espacio.',
            activeStepChange:
              'Se emite cuando la barra resaltada cambia mediante el puntero o el teclado, con null al borrarse.',
          },
          heatmap: {
            ariaLabelledby:
              'Identificadores de los elementos cuyo texto nombra el componente, como un encabezado, usados en lugar de ariaLabel.',
            rows: 'Etiquetas de fila, de arriba abajo; cada una nombra un array de valores.',
            columns:
              'Etiquetas de columna, de izquierda a derecha; cada una nombra un valor de cada fila.',
            values:
              'Un array por fila con un valor por columna; un valor null o ausente deja su celda vacía.',
            scale:
              'Cómo se asignan colores a los valores: un tono de tenue a intenso en una escala secuencial, o dos tonos que parten de un punto medio neutro en una divergente.',
            min: 'Valor del extremo inferior de la escala; por defecto, el valor más bajo. Los valores menores toman el color del extremo.',
            max: 'Valor del extremo superior de la escala; por defecto, el valor más alto. Los valores mayores toman el color del extremo.',
            midpoint:
              'Valor del centro neutro de una escala divergente; la escala llega a ambos lados tan lejos como el extremo más alejado, de modo que distancias iguales tienen la misma intensidad.',
            color:
              'Cualquier color CSS para una escala secuencial; el primer color de la paleta de gráficos por defecto.',
            lowColor:
              'Cualquier color CSS para los valores por debajo del punto medio de una escala divergente; el color de error por defecto.',
            highColor:
              'Cualquier color CSS para los valores por encima del punto medio de una escala divergente; el color de éxito por defecto.',
            showValues: 'Muestra cada valor en su celda, siempre que quepa.',
            showLegend:
              'Muestra la escala de color, con sus valores extremos, bajo la cuadrícula.',
            xLabelOrientation:
              'Cómo se colocan las etiquetas de columna: horizontales, a 45 grados, a 90 grados o en automático, que las gira 45 y luego 90 grados cuando se amontonan.',
            height:
              'Altura del área de trazado en píxeles; el ancho ocupa todo el contenedor.',
            size: 'Tamaño visual del texto de las etiquetas, los valores, la leyenda y el tooltip.',
            animation:
              'Animación de entrada, que se repite cada vez que cambian los datos: hacer aparecer todas las celdas a la vez, en cascada desde la esquina superior izquierda, o ninguna.',
            animationDuration: 'Duración de la animación de entrada en milisegundos.',
            formatValue:
              'Formatea los valores de las celdas, la leyenda, el tooltip y la tabla de datos; por defecto, agrupados según la configuración regional activa.',
            cellClick:
              'Se emite cuando se hace clic en una celda o se elige con Intro o Espacio.',
            activeCellChange:
              'Se emite cuando la celda resaltada cambia mediante el puntero o el teclado, con null al borrarse.',
          },
          treemap: {
            ariaLabelledby:
              'Identificadores de los elementos cuyo texto nombra el componente, como un encabezado, usados en lugar de ariaLabel.',
            data: 'Los elementos que se dibujan, cada uno con una etiqueta y un valor que dimensiona su recuadro, además de una variación y un color opcionales; un elemento sin valor positivo no dibuja recuadro.',
            color:
              'Cualquier color CSS para todos los recuadros; el primer color de la paleta de gráficos por defecto.',
            colorByChange:
              'Colorea cada recuadro por su variación: las subidas y bajadas toman los tonos positivo y negativo, más intensos cuanto mayor es la variación, y un recuadro sin variación queda neutro.',
            changeRange:
              'Tamaño de la variación con el que un recuadro alcanza su color pleno; por defecto, la mayor variación.',
            risingColor:
              'Cualquier color CSS para las subidas; el color de éxito por defecto.',
            fallingColor:
              'Cualquier color CSS para las bajadas; el color de error por defecto.',
            showValues:
              'Muestra el valor de cada recuadro, o su variación al colorear por variación, bajo su etiqueta cuando cabe.',
            height:
              'Altura del área de trazado en píxeles; el ancho ocupa todo el contenedor.',
            size: 'Tamaño visual del texto de las etiquetas, los valores y el tooltip.',
            animation:
              'Animación de entrada, que se repite cada vez que cambian los datos: hacer crecer cada recuadro desde su centro, aparecer gradualmente o ninguna.',
            animationDuration: 'Duración de la animación de entrada en milisegundos.',
            formatValue:
              'Formatea los valores de los recuadros, el tooltip y la tabla de datos; por defecto, agrupados según la configuración regional activa.',
            formatChange:
              'Formatea las variaciones, que llevan un signo más cuando son positivas; por defecto, formatValue.',
            tileClick:
              'Se emite cuando se hace clic en un recuadro o se elige con Intro o Espacio.',
            activeTileChange:
              'Se emite cuando el recuadro resaltado cambia mediante el puntero o el teclado, con null al borrarse.',
          },
          'scatter-chart': {
            ariaLabelledby:
              'Identificadores de los elementos cuyo texto nombra el componente, como un encabezado, usados en lugar de ariaLabel.',
            series:
              'Las series que se dibujan, cada una con un nombre, un color opcional y sus puntos: un valor x y un valor y, una etiqueta opcional, como una ruta, y un tamaño opcional que convierte el punto en una burbuja. Un punto sin un x o un y finito se omite.',
            xTitle:
              'Nombre del eje horizontal, como Distancia; se muestra debajo de él y se lee con cada punto.',
            yTitle:
              'Nombre del eje vertical, como Desnivel; se muestra a su lado y se lee con cada punto.',
            sizeTitle:
              'Nombre del tamaño de la burbuja, como Duración; se muestra en el tooltip y se lee con cada punto.',
            maxBubbleRadius:
              'Radio en píxeles de la burbuja mayor; las demás se reducen según su área.',
            showGrid: 'Dibuja líneas de cuadrícula en cada marca de ambos ejes.',
            showLegend:
              'Muestra una leyenda debajo del gráfico cuando representa más de una serie.',
            referenceLines:
              'Líneas discontinuas que cruzan el área del gráfico en valores y fijos, como un desnivel objetivo, cada una con etiqueta y color opcionales; el eje vertical se amplía para incluirlas.',
            xReferenceLines:
              'Líneas discontinuas que suben por el área del gráfico en valores x fijos, como un límite de distancia, cada una con etiqueta y color opcionales; el eje horizontal se amplía para incluirlas.',
            height:
              'Altura del área de trazado en píxeles; el ancho ocupa todo el contenedor.',
            size: 'Tamaño visual del texto del eje, la leyenda y el tooltip.',
            animation:
              'Animación de entrada, que se repite cada vez que cambian los datos: hacer surgir cada punto desde su centro en un barrido de izquierda a derecha, aparecer gradualmente o ninguna.',
            animationDuration: 'Duración de la animación de entrada en milisegundos.',
            formatX:
              'Formatea los valores x del eje, el tooltip y la tabla de datos; por defecto, agrupados según la configuración regional activa.',
            formatY:
              'Formatea los valores y del eje, el tooltip y la tabla de datos; por defecto, agrupados según la configuración regional activa.',
            formatSize:
              'Formatea los tamaños de las burbujas en el tooltip y la tabla de datos; por defecto, agrupados según la configuración regional activa.',
            pointClick:
              'Se emite cuando se hace clic en un punto o se elige con Intro o Espacio.',
            activePointChange:
              'Se emite cuando el punto resaltado cambia mediante el puntero o el teclado, con null al borrarse.',
          },
          'line-chart': {
            stacked:
              'Coloca cada serie sobre las anteriores como un área rellena, de modo que la altura de la pila es su total.',
            ariaLabelledby:
              'Identificadores de los elementos cuyo texto nombra el componente, como un encabezado, usados en lugar de ariaLabel.',
            labels:
              'Nombre de cada punto, uno por valor, que titula su tooltip y su fila en la tabla de datos; también rotula el eje x salvo que se defina xTicks.',
            series:
              'Las series que se representan, cada una con un nombre, un valor por etiqueta (null deja un hueco) y un color opcional.',
            xValues:
              'Posición de cada punto a lo largo del eje x, una por valor en orden ascendente, para que los puntos queden a distancias proporcionales; sin definir, se reparten por índice.',
            xTicks:
              'Marcas con etiqueta a lo largo del eje x en lugar de las etiquetas de cada punto, cada una en su valor de la escala x; no tienen por qué coincidir con ningún punto. El eje se amplía para incluir las marcas que queden fuera de los puntos.',
            showAxisBreak:
              'Marca con un símbolo de corte la base de un eje y que no llega a cero.',
            xLabelOrientation:
              'Cómo se colocan las etiquetas del eje x: horizontales, a 45 grados, a 90 grados o en automático, que las mantiene horizontales mientras caben y las gira 45 y luego 90 grados cuando se amontonan.',
            visibleXSpan:
              'Anchura del rango x visible a la vez, en las unidades de xValues (o de índices); con más datos, el gráfico se abre en el tramo más reciente y se desplaza con el trackpad, Mayús + rueda, arrastrando o con las flechas, ajustando el eje y a los puntos visibles. Pellizcar el trackpad o Ctrl + rueda amplía o reduce la ventana.',
            curve: 'Cómo se curva la línea entre los puntos.',
            showArea: 'Rellena el área bajo cada línea con un tono suave de su color.',
            showPoints: 'Marca cada valor con un punto.',
            connectGaps:
              'Continúa cada línea a través de sus valores ausentes en lugar de cortarla en ellos, de modo que las series medidas en puntos distintos sigan siendo una sola línea cada una.',
            showGrid: 'Dibuja líneas de cuadrícula horizontales en cada marca del eje y.',
            showLegend:
              'Muestra una leyenda debajo del gráfico cuando representa más de una serie.',
            yMin: 'Límite inferior del eje y; se deriva de los datos si no se establece.',
            yMax: 'Límite superior del eje y; se deriva de los datos si no se establece.',
            maxYStep:
              'Separación máxima entre las marcas del eje y; un rango más amplio recibe más marcas en lugar de separaciones mayores.',
            height:
              'Altura del área de trazado en píxeles; el ancho ocupa todo el contenedor.',
            size: 'Tamaño visual del texto del eje, la leyenda y el tooltip.',
            animation:
              'Animación de entrada, que se repite cada vez que cambian los datos: trazar cada línea, descubrirlas de izquierda a derecha, aparecer gradualmente, elevarse desde la línea base o ninguna.',
            animationDuration: 'Duración de la animación de entrada en milisegundos.',
            formatValue:
              'Formatea los valores del eje, el tooltip y la tabla de datos; por defecto, agrupados según la configuración regional activa.',
            pointClick:
              'Se emite cuando se hace clic en un punto o se elige con Intro o Espacio.',
            activePointChange:
              'Se emite cuando el punto resaltado cambia mediante el puntero o el teclado, con null al borrarse.',
            visibleRangeChange:
              'Se emite con el inicio y el fin del rango x visible cada vez que se desplaza un gráfico con ventana. También se emite al hacer zoom en la ventana.',
            referenceLines:
              'Líneas discontinuas que cruzan el área del gráfico en valores fijos, como un objetivo o una media, cada una con etiqueta y color opcionales; el eje y se amplía para incluirlas, salvo que yMin o yMax las dejen fuera.',
          },
          'pie-chart': {
            ariaLabelledby:
              'Identificadores de los elementos cuyo texto nombra el componente, como un encabezado, usados en lugar de ariaLabel.',
            data: 'Los sectores que se dibujan en el sentido de las agujas del reloj desde las doce, cada uno con una etiqueta, un valor y un color opcional.',
            variant: 'Un círculo relleno o un anillo con el centro vacío.',
            showLegend: 'Muestra una leyenda con todos los sectores debajo del gráfico.',
            showPercentages:
              'Añade a la entrada de leyenda de cada sector su proporción del total.',
            height:
              'Diámetro máximo del gráfico en píxeles; se reduce para ajustarse a un contenedor más estrecho.',
            size: 'Tamaño visual del texto de la leyenda y el tooltip.',
            animation:
              'Animación de entrada, que se repite cada vez que cambian los datos: barrido en el sentido de las agujas del reloj, crecer desde el centro, aparecer gradualmente o ninguna.',
            animationDuration: 'Duración de la animación de entrada en milisegundos.',
            formatValue:
              'Formatea los valores del tooltip y la tabla de datos; por defecto, agrupados según la configuración regional activa.',
            sliceClick:
              'Se emite cuando se hace clic en un sector o se elige con Intro o Espacio.',
            activeSliceChange:
              'Se emite cuando el sector resaltado cambia mediante el puntero o el teclado, con null al borrarse.',
            showTotal:
              'Muestra el total de todos los sectores en el centro de un anillo.',
            totalLabel:
              'Leyenda bajo el total de un anillo; por defecto, «Total» en el idioma activo.',
          },
          sparkline: {
            ariaLabelledby:
              'Identificadores de los elementos cuyo texto nombra el componente, como un encabezado, usados en lugar de ariaLabel.',
            data: 'Los valores que se representan, del más antiguo al más reciente; null deja un hueco.',
            variant:
              'Dibuja los valores como una línea, una línea sobre un área rellena o barras.',
            curve:
              'Cómo se curva una línea o un área entre valores: recta, suavizada o escalonada.',
            markers:
              'Valores destacados: el más reciente, el más reciente junto con el máximo y el mínimo, todos los valores o ninguno. Una línea o un área los marca con un punto; en las barras se atenúan las demás.',
            color:
              'Cualquier color CSS; por defecto, el primer color de la paleta de gráficos.',
            startAtZero:
              'Hace que la escala de una línea o un área empiece en cero, de modo que la altura muestre el tamaño real de cada valor en lugar de un primer plano de cómo varían. Las barras siempre empiezan en cero.',
            showTooltip:
              'Muestra el valor bajo el puntero en un tooltip, al pasar el cursor o mientras se desliza un dedo por encima.',
            height: 'Altura en píxeles; el ancho ocupa todo el contenedor.',
            animation:
              'Animación de entrada, que se repite cada vez que cambian los datos: trazar la línea o hacer crecer las barras, aparecer con un fundido o ninguna.',
            animationDuration: 'Duración de la animación de entrada en milisegundos.',
            formatValue:
              'Da formato a los valores del tooltip y a los que se leen a las tecnologías de apoyo; agrupados según la configuración regional activa por defecto.',
          },
          stat: {
            label: 'Nombre de la cifra, mostrado encima de ella.',
            value: 'La cifra del periodo actual.',
            previousValue:
              'La cifra del periodo anterior; el cambio respecto a ella aparece bajo el valor.',
            changeFormat:
              'Muestra el cambio como porcentaje del valor anterior o como diferencia; un cambio desde cero siempre muestra la diferencia.',
            invertTone:
              'Trata una subida como mala y una bajada como buena, como en los costes, intercambiando los tonos positivo y negativo.',
            caption: 'Texto tras el cambio, como «frente al mes pasado».',
            sparkline:
              'Valores para un sparkline bajo la cifra, del más antiguo al más reciente; null deja un hueco.',
            sparklineVariant:
              'Dibuja el sparkline como una línea, una línea sobre un área rellena o barras.',
            variant:
              'Un recuadro con borde, un relleno sutil o ninguna superficie, para colocarlo dentro de una tarjeta.',
            size: 'Tamaño visual del texto, los espaciados y el sparkline.',
            formatValue:
              'Da formato al valor, a un cambio absoluto y a los valores del sparkline; agrupado según el idioma activo por defecto.',
          },
          gauge: {
            ariaLabelledby:
              'Identificadores de los elementos cuyo texto nombra el componente, como un encabezado, usados en lugar de ariaLabel.',
            value:
              'El valor que se muestra; uno fuera de la escala llena el arco hasta el extremo más cercano.',
            min: 'Inicio de la escala, en el extremo izquierdo del arco.',
            max: 'Fin de la escala, en el extremo derecho del arco.',
            bands:
              'Tramos de la escala dibujados en un anillo alrededor del arco, cada uno con un inicio, un fin y una etiqueta y un color opcionales; un valor en el límite entre dos bandas pertenece a la posterior.',
            caption:
              'Texto bajo el valor; por defecto, la etiqueta de la banda en la que cae el valor.',
            color:
              'Cualquier color CSS para el arco; por defecto, el color de la banda en la que cae el valor o el primer color de la paleta de gráficos.',
            showLimits: 'Muestra el mínimo y el máximo bajo los extremos del arco.',
            width:
              'Ancho máximo del indicador en píxeles; se reduce para caber en un contenedor más estrecho.',
            size: 'Tamaño visual de la leyenda y de los límites.',
            animation:
              'Animación de entrada, repetida cada vez que cambian los ajustes de animación: llenar el arco hasta el valor, aparecer gradualmente o ninguna. Ambas desplazan además el arco con suavidad a cada nuevo valor.',
            animationDuration:
              'Duración de la animación de entrada, y del paso a un nuevo valor, en milisegundos.',
            formatValue:
              'Da formato al valor, a los límites y a los valores que se leen en voz alta; agrupado según el idioma activo por defecto.',
          },
          timeline: {
            items: 'Los eventos que se mostrarán, en orden.',
            orientation: 'Dirección en la que fluye la línea de tiempo.',
            align:
              'Ubicación del contenido respecto a la línea; alternate solo se aplica a líneas de tiempo verticales.',
            size: 'Tamaño visual de la línea de tiempo.',
          },
          toast: {
            size: 'Tamaño visual aplicado a cada toast de la pila.',
            position: 'Esquina o borde de la ventana donde se ancla la pila de toasts.',
            dismissible: 'Muestra un botón de cierre en cada toast.',
            'ToastService.show':
              'Muestra un toast y devuelve su id. Su mensaje y su título aceptan una cadena simple o segmentos con énfasis. Una acción añade un botón que además cierra el toast.',
            'ToastService.success': 'Muestra un toast de éxito y devuelve su id.',
            'ToastService.error': 'Muestra un toast de error y devuelve su id.',
            'ToastService.warning': 'Muestra un toast de advertencia y devuelve su id.',
            'ToastService.info': 'Muestra un toast informativo y devuelve su id.',
            'ToastService.dismiss':
              'Elimina el toast con el id indicado, si sigue visible.',
            'ToastService.clear': 'Elimina todos los toasts visibles en este momento.',
            'ToastService.pause':
              'Suspende todas las cuentas atrás de cierre automático, conservando el tiempo restante de cada toast.',
            'ToastService.resume': 'Reanuda las cuentas atrás suspendidas por pause.',
          },
          input: {
            ariaLabelledby:
              'Identificadores de los elementos cuyo texto nombra el campo, como una etiqueta fuera del componente, reenviados al atributo nativo aria-labelledby.',
            changed: 'Se emite con el nuevo valor cada vez que cambia.',
            spellcheck:
              'Valor del atributo nativo spellcheck, que sin definir mantiene el valor por defecto del navegador.',
            keepIcon:
              'Mantiene visible el icono inicial mientras el campo tiene valor; con false el icono solo aparece junto al placeholder.',
            role: 'Rol ARIA aplicado al campo nativo, p. ej. combobox para un host de autocompletado.',
            ariaExpanded:
              'Estado expandido de un popup controlado, reenviado como aria-expanded.',
            ariaControls:
              'id del elemento emergente que controla el campo, reenviado como aria-controls.',
            ariaActivedescendant:
              'id de la opción activa del popup controlado, reenviado como aria-activedescendant.',
            ariaAutocomplete:
              'Indicación del comportamiento de autocompletado, reenviada como aria-autocomplete.',
            labelIcon:
              'Componente de icono opcional que se muestra antes del texto de la etiqueta.',
            label: 'Etiqueta mostrada encima del campo.',
            type: 'Tipo nativo del campo (password añade un botón de mostrar/ocultar integrado).',
            placeholder: 'Texto de marcador mostrado mientras el campo está vacío.',
            typedPlaceholder:
              'Sugerencias que se escriben carácter a carácter en el campo vacío con un cursor parpadeante, cada una sustituida por la siguiente en bucle; con movimiento reducido cambian completas. Sustituye a placeholder mientras está definido.',
            size: 'Tamaño visual del campo.',
            hint: 'Texto de ayuda mostrado bajo el campo, oculto cuando hay un error.',
            errorMsg:
              'Mensaje de error mostrado bajo el campo, que sustituye la ayuda y marca el campo como no válido.',
            disabled: 'Deshabilita el campo.',
            readonly: 'Muestra el campo como de solo lectura.',
            required: 'Marca el campo como obligatorio.',
            optional:
              'Añade una nota atenuada «(opcional)» tras la etiqueta, salvo que también se establezca required.',
            autocomplete: 'Valor del atributo nativo autocomplete.',
            list: 'id de un <datalist> que asociar para sugerencias nativas.',
            autofocus: 'Enfoca el campo una vez, tras su primer renderizado.',
            showPasswordToggle:
              'Muestra el botón de mostrar/ocultar para los campos password.',
            clearable: 'Muestra un botón de borrado cuando el campo tiene un valor.',
            id: 'id aplicado al campo nativo y al for de la etiqueta, generado automáticamente si se omite.',
            value:
              'Valor actual del campo, vinculable en dos sentidos mediante [(value)].',
            blurred: 'Se emite cuando el campo pierde el foco.',
            focused: 'Se emite cuando el campo recibe el foco.',
            clear: 'Borra el valor actual y devuelve el foco al campo.',
            focus: 'Lleva el foco del teclado al campo nativo subyacente.',
            togglePasswordVisibility:
              'Alterna la visibilidad de la contraseña para los campos type="password".',
            icon: 'Componente de icono inicial renderizado antes del texto.',
            maxLength: 'Número máximo de caracteres que acepta el campo.',
            minLength:
              'Número mínimo de caracteres, pasado como atributo nativo minlength.',
          },
          'number-input': {
            allowNegative:
              'Si se permiten valores negativos; con false, el valor se limita a 0.',
            ariaLabelledby:
              'Identificadores de los elementos cuyo texto nombra el campo, como una etiqueta fuera del componente, reenviados al atributo nativo aria-labelledby.',
            labelIcon:
              'Componente de icono opcional que se muestra antes del texto de la etiqueta.',
            label: 'Etiqueta mostrada encima del campo.',
            placeholder: 'Texto de marcador mostrado mientras el campo está vacío.',
            size: 'Tamaño visual del campo.',
            hint: 'Texto de ayuda mostrado bajo el campo, oculto cuando hay un error.',
            errorMsg:
              'Mensaje de error mostrado bajo el campo, que sustituye la ayuda y marca el campo como no válido.',
            disabled: 'Deshabilita el campo.',
            readonly: 'Muestra el campo como de solo lectura.',
            required: 'Marca el campo como obligatorio.',
            optional:
              'Añade una nota atenuada «(opcional)» tras la etiqueta, salvo que también se establezca required.',
            min: 'Valor mínimo; los valores escritos se ajustan a él al salir del campo.',
            max: 'Valor máximo; los valores escritos se ajustan a él al salir del campo.',
            step: 'Cantidad que suma o resta cada paso con las teclas de flecha.',
            decimals:
              'Número fijo de decimales, como 2 para 4.50; los valores escritos se redondean a él al salir del campo.',
            maxDigits:
              'Limita cuántos caracteres acepta el campo y su anchura; seis caracteres si no se indica.',
            id: 'id aplicado al campo nativo y al for de la etiqueta, generado automáticamente si se omite.',
            value:
              'Valor actual del campo, null cuando está vacío, vinculable en dos sentidos mediante [(value)].',
            changed: 'Se emite con el nuevo valor cada vez que cambia.',
            focused: 'Se emite cuando el campo recibe el foco.',
            blurred: 'Se emite cuando el campo pierde el foco.',
            focus: 'Lleva el foco del teclado al campo nativo subyacente.',
          },
          accordion: {
            size: 'Tamaño visual del acordeón; cada elemento lo hereda.',
            multi: 'Permite mantener varios elementos abiertos a la vez.',
            headingLevel:
              'Nivel de encabezado (1-6) aplicado a cada encabezado de elemento, para que el acordeón encaje en el esquema de la página.',
            highlightExpanded:
              'Tiñe la cabecera de un elemento abierto y pone su etiqueta, icono y flecha en el color de la marca, para que destaque sobre los cerrados.',
            expandedValues:
              'Valores de los elementos abiertos, vinculable en dos sentidos mediante [(expandedValues)]; establecerlo abre elementos desde el inicio. Sin multi, solo el primero en el orden del documento permanece abierto.',
          },
          alert: {
            dismissible:
              'Muestra un botón de cierre que permite al usuario descartar la alerta.',
            variant:
              'Esquema de color semántico que determina el icono y la paleta de la alerta.',
            visible:
              'Indica si la alerta se muestra, vinculable en dos sentidos mediante [(visible)].',
            dismissed:
              'Se emite cuando el usuario descarta la alerta mediante su botón de cierre.',
            dismiss: 'Oculta la alerta y emite el evento dismissed.',
            size: 'Escala conjuntamente el texto, el icono y el espaciado.',
            icon: 'Sustituye el icono de estado predeterminado de la variante por cualquier componente de icono.',
            live: 'Cómo anuncian la alerta las tecnologías de asistencia: auto interrumpe para error y warning y espera su turno en las demás, assertive o polite aplica uno de los dos a todas las variantes, y off no anuncia nada, para texto estático de la página.',
          },
          avatar: {
            src: 'URL de la imagen que mostrar; recurre a las iniciales y, después, a un icono de usuario genérico.',
            alt: 'Texto alternativo para la imagen del avatar.',
            initials: 'Iniciales mostradas cuando no se proporciona un origen de imagen.',
            size: 'Preajuste de diámetro del avatar.',
            shape: 'Contorno del avatar: redondo o cuadrado con esquinas redondeadas.',
          },
          badge: {
            variant: 'Esquema de color semántico de la insignia.',
            size: 'Tamaño visual de la insignia.',
            shape:
              'Forma exterior de la insignia (pill se ajusta al contenido, pin se muestra como un círculo para caracteres individuales).',
            uppercase: 'Muestra el contenido completamente en mayúsculas.',
          },
          button: {
            variant: 'Estilo visual del botón, que determina su color y énfasis.',
            size: 'Tamaño visual del botón.',
            type: 'Atributo type nativo aplicado al elemento de botón subyacente.',
            disabled: 'Deshabilita el botón y suprime los eventos de clic.',
            loading:
              'Sustituye la etiqueta por un indicador de carga conservando el ancho renderizado.',
            fullWidth: 'Estira el botón para ocupar el ancho de su contenedor.',
            align:
              'Alinea el contenido dentro de un botón más ancho que él, como uno de ancho completo. El inicio y el final siguen la dirección del texto.',
            uppercase: 'Muestra la etiqueta completamente en mayúsculas.',
            ariaLabel:
              'Etiqueta accesible para el botón cuando su contenido no es lo bastante descriptivo.',
            ariaCurrent:
              'Valor del atributo nativo aria-current, que marca el botón como el elemento actual de un conjunto.',
            clicked:
              'Se emite cuando se activa el botón, suprimido mientras está deshabilitado o cargando.',
            icon: 'Componente de icono opcional renderizado a la izquierda de la etiqueta.',
            ariaLabelledby:
              'Identificadores de los elementos cuyo texto nombra el botón, reenviados al atributo nativo aria-labelledby.',
            ariaDescribedby:
              'Identificadores de los elementos que describen el botón, como una pista, reenviados al atributo nativo aria-describedby.',
            ariaExpanded:
              'Indica si el contenido que el botón muestra y oculta está abierto, transmitido al atributo nativo aria-expanded.',
            ariaControls:
              'Id del elemento que el botón muestra, oculta o controla de otro modo, transmitido al atributo nativo aria-controls.',
            focus: 'Lleva el foco del teclado al botón nativo subyacente.',
          },
          'button-link': {
            variant: 'Estilo visual del enlace, que determina su color y énfasis.',
            size: 'Tamaño visual del enlace.',
            disabled:
              'Marca el enlace como no disponible con aria-disabled, lo saca del orden de tabulación y bloquea la navegación.',
            fullWidth: 'Estira el enlace para ocupar el ancho de su contenedor.',
            align:
              'Alinea el contenido dentro de un enlace más ancho que él, como uno de ancho completo. El inicio y el final siguen la dirección del texto.',
            uppercase: 'Muestra la etiqueta completamente en mayúsculas.',
            icon: 'Componente de icono opcional renderizado antes de la etiqueta.',
          },
          card: {
            variant: 'Estilo visual de la superficie de la tarjeta.',
            padding: 'Preajuste de relleno aplicado al área de contenido de la tarjeta.',
            headerAlign: 'Alineación horizontal del contenido del encabezado.',
            fullWidth: 'Estira la tarjeta para ocupar el ancho disponible.',
            headerDivider: 'Muestra un separador entre el encabezado y el cuerpo.',
          },
          checkbox: {
            ariaLabelledby:
              'Identificadores de los elementos cuyo texto nombra el campo, como una etiqueta fuera del componente, reenviados al atributo nativo aria-labelledby.',
            truncate:
              'Recorta con puntos suspensivos una etiqueta demasiado larga y muestra el texto completo en un tooltip.',
            ariaLabel:
              'Nombre accesible para la casilla cuando no se renderiza ninguna etiqueta visible.',
            checked:
              'Estado actual de marcado, vinculable en dos sentidos mediante [(checked)].',
            count: 'Valor complementario mostrado atenuado justo después de la etiqueta.',
            disabled: 'Deshabilita la casilla.',
            readonly:
              'Mantiene el control enfocable y anunciado mientras bloquea los cambios, a diferencia de disabled.',
            errorMsg:
              'Mensaje de error mostrado bajo el campo, que sustituye la ayuda y marca el campo como no válido.',
            hint: 'Texto de ayuda mostrado bajo el campo, oculto cuando hay un error.',
            id: 'id aplicado al campo nativo y al for de la etiqueta, generado automáticamente si se omite.',
            indeterminate: 'Muestra la casilla en un estado visualmente indeterminado.',
            label: 'Etiqueta de texto mostrada junto a la casilla.',
            required: 'Marca la casilla como obligatoria.',
            size: 'Tamaño visual de la casilla.',
            changed:
              'Se emite con el nuevo estado de marcado cada vez que el usuario alterna la casilla.',
          },
          'code-input': {
            changed: 'Se emite con el nuevo valor cada vez que cambia.',
            disabled: 'Deshabilita todas las celdas de dígitos.',
            errorMsg:
              'Mensaje de error mostrado bajo el campo, que sustituye la ayuda y marca el campo como no válido.',
            hint: 'Texto de ayuda mostrado bajo el campo, oculto cuando hay un error.',
            id: 'id aplicado a las celdas de dígitos y al for de la etiqueta, generado automáticamente si se omite.',
            labelIcon:
              'Componente de icono opcional que se muestra antes del texto de la etiqueta.',
            label: 'Etiqueta de texto mostrada encima del campo.',
            ariaLabelledby:
              'Identificadores de los elementos cuyo texto nombra el campo, como una etiqueta fuera del componente, reenviados al atributo nativo aria-labelledby.',
            length: 'Número de celdas de dígitos que componen el código.',
            placeholder: 'Texto de marcador de posición repartido un carácter por celda.',
            readonly: 'Muestra el campo como de solo lectura.',
            required: 'Marca el campo como obligatorio.',
            optional:
              'Añade una nota atenuada «(opcional)» tras la etiqueta, salvo que también se establezca required.',
            size: 'Tamaño visual de cada celda de dígito.',
            value:
              'Valor actual del código, vinculable en dos sentidos mediante [(value)].',
            completed:
              'Se emite con el código completo una vez que se han introducido todos los dígitos.',
            focus:
              'Lleva el foco del teclado al siguiente dígito vacío (o al último cuando está completo).',
            allowAllChars:
              'Permite cualquier carácter que no sea un espacio; de lo contrario, solo se aceptan dígitos.',
          },
          'color-picker': {
            compact:
              'Muestra el activador como una muestra de color simple, sin el valor ni el botón de borrado.',
            ariaLabelledby:
              'Identificadores de los elementos cuyo texto nombra el campo, como una etiqueta fuera del componente, reenviados al atributo nativo aria-labelledby.',
            disabled: 'Deshabilita el campo.',
            errorMsg:
              'Mensaje de error mostrado bajo el campo, que sustituye la ayuda y marca el campo como no válido.',
            format: 'Formato de salida del valor de color emitido (hex, rgb o hsl).',
            hint: 'Texto de ayuda mostrado bajo el campo, oculto cuando hay un error.',
            id: 'id aplicado al activador y al for de la etiqueta, generado automáticamente si se omite.',
            labelIcon:
              'Componente de icono opcional que se muestra antes del texto de la etiqueta.',
            label: 'Etiqueta de texto mostrada encima del campo.',
            placeholder:
              'Marcador de posición mostrado en el activador mientras no hay ningún color seleccionado.',
            presets:
              'Muestras predefinidas mostradas en la parte inferior del popover; pasa un array vacío para ocultarlas.',
            readonly:
              'Muestra el campo como de solo lectura, impidiendo que el popover se abra.',
            required: 'Marca el campo como obligatorio.',
            optional:
              'Añade una nota atenuada «(opcional)» tras la etiqueta, salvo que también se establezca required.',
            showAlpha:
              'Muestra el control deslizante de alfa e incluye el alfa en el valor emitido.',
            clearable:
              'Si se muestra el botón de borrado cuando hay un valor establecido.',
            size: 'Tamaño visual del activador del selector.',
            value:
              'Cadena de color actual, vinculable en dos sentidos mediante [(value)].',
            changed:
              'Se emite con la nueva cadena de color cada vez que cambia la selección.',
            cycleInputMode:
              'Alterna la fila de entrada del popover entre la cadena hex y los canales RGB.',
            hasEyeDropper: 'Devuelve si el navegador admite la API EyeDropper.',
            onHexInput:
              'Aplica el texto hex introducido al color actual a medida que el usuario lo edita.',
            onPopoverCloseRequested:
              'Cierra el popover cuando el usuario hace clic fuera del selector.',
          },
          'copy-button': {
            ariaLabel:
              'Nombre accesible del botón, que recurre a la traducción del idioma activo si no se establece.',
            size: 'Tamaño visual del botón.',
            value: 'Texto que se copia al portapapeles al pulsar el botón.',
          },
          divider: {
            label:
              'Etiqueta centrada opcional renderizada dentro de la línea del separador.',
            orientation: 'Orientación en la que se traza la línea del separador.',
            thick: 'Muestra una regla más gruesa.',
          },
          'eagami-wordmark': {
            variant:
              'Variante de contenido: default es el logotipo de texto sin más, byline añade la línea de autoría, tagline añade el eslogan.',
            layout:
              'Dispone el logotipo de texto apilado en varias líneas o en línea en una sola.',
            size: 'Tamaño de fuente en px del texto de marca, o inherit para igualar el texto circundante; el resto del logotipo se escala a partir de él.',
            linked:
              'Muestra el logotipo como enlace a eagami.com; desactívalo para incrustarlo en un enlace propio o un contexto estático.',
          },
          'empty-state': {
            title: 'Texto del encabezado mostrado encima de la descripción.',
            description: 'Texto de apoyo mostrado bajo el título.',
            size: 'Tamaño visual del bloque de estado vacío.',
            headingLevel:
              'Nivel de encabezado usado para el título de modo que encaje en el esquema del documento circundante.',
            bordered: 'Muestra un marco de línea discontinua alrededor del bloque.',
            icon: 'Componente de icono opcional renderizado en el área de medios encima del título.',
          },
          paginator: {
            groupThousands:
              'Agrupa los millares con comas en el rango y los números de página.',
            size: 'Tamaño visual del paginador y sus controles.',
            align:
              'Alineación horizontal de los controles del paginador dentro de su contenedor.',
            disabled: 'Deshabilita todos los controles del paginador.',
            page: 'Número de página actual, vinculable en dos sentidos mediante [(page)].',
            pageSize:
              'Número de elementos mostrados por página, vinculable en dos sentidos mediante [(pageSize)].',
            pageSizeOptions:
              'Tamaños de página seleccionables ofrecidos en el selector de tamaño de página.',
            showPageSizeSelector: 'Muestra el control de selección de tamaño de página.',
            showRangeLabel:
              'Muestra la etiqueta que describe el rango de elementos visible.',
            totalItems:
              'Número total de elementos usado para calcular el número de páginas.',
            changed:
              'Se emite cuando el usuario cambia la página actual o el tamaño de página.',
            goToPage: 'Navega a la página indicada, acotada dentro del rango válido.',
            nextPage: 'Navega a la página siguiente si existe.',
            prevPage: 'Navega a la página anterior si existe.',
            showAllOption:
              'Ofrece tras las opciones el tamaño de página «Todos», emitiendo PAGE_SIZE_ALL como tamaño de página al elegirlo.',
            pageSizeLabel:
              'Lo que cuenta el selector de tamaño de página: la etiqueta localizada de «Filas», «Elementos», «Resultados», «Productos», «Registros», «Entradas», «Publicaciones», «Artículos» o «Meses» por página.',
          },
          'progress-bar': {
            variant: 'Variante de color de la barra.',
            size: 'Grosor visual de la barra.',
            value: 'Valor de progreso actual.',
            max: 'Valor con el que la barra está llena.',
            buffer:
              'Posición de búfer por delante del valor, mostrada en un tono más pálido del color de relleno.',
            showPercentage: 'Muestra el porcentaje actual junto a la barra.',
            indeterminate:
              'Reproduce una animación en bucle para progreso de duración desconocida.',
            label: 'Etiqueta de texto mostrada encima de la barra.',
          },
          radio: {
            disabled: 'Deshabilita esta opción.',
            id: 'id aplicado al campo de radio nativo y al for de la etiqueta, generado automáticamente si se omite.',
            label: 'Etiqueta de texto mostrada junto al radio.',
            value: 'Valor que esta opción aporta a su grupo padre cuando se selecciona.',
          },
          'range-slider': {
            ariaLabelHigh:
              'Etiqueta accesible para el control alto (final), que recurre a la etiqueta del campo si se omite.',
            ariaLabelledby:
              'Identificadores de los elementos cuyo texto nombra el campo, como una etiqueta fuera del componente, reenviados al atributo nativo aria-labelledby.',
            ariaLabelLow:
              'Etiqueta accesible para el control bajo (inicial), que recurre a la etiqueta del campo si se omite.',
            disabled: 'Deshabilita el control deslizante.',
            readonly:
              'Mantiene el control enfocable y anunciado mientras bloquea los cambios, a diferencia de disabled.',
            errorMsg:
              'Mensaje de error mostrado bajo el control deslizante, que sustituye la ayuda y marca el campo como no válido.',
            formatValue: 'Formateador aplicado a cada valor antes de mostrarse.',
            hint: 'Texto de ayuda mostrado bajo el control deslizante, oculto cuando hay un error.',
            id: 'id aplicado al control deslizante, generado automáticamente si se omite.',
            labelIcon:
              'Componente de icono opcional que se muestra antes del texto de la etiqueta.',
            label: 'Etiqueta de texto mostrada encima del control deslizante.',
            max: 'Valor más alto que puede alcanzar cualquiera de los controles.',
            min: 'Valor más bajo que puede alcanzar cualquiera de los controles.',
            required: 'Marca el campo como obligatorio.',
            optional:
              'Añade una nota atenuada «(opcional)» tras la etiqueta, salvo que también se establezca required.',
            showMinMaxLabels:
              'Muestra los límites mín. y máx. en los extremos de la pista.',
            showValue:
              'Muestra los valores bajo y alto actuales junto al control deslizante.',
            size: 'Tamaño visual de la pista y los controles.',
            step: 'Incremento al que se ajusta cada control al moverse.',
            value:
              'Tupla de rango [bajo, alto] actual, vinculable en dos sentidos mediante [(value)].',
            changed:
              'Se emite con la nueva tupla [bajo, alto] cada vez que se mueve cualquiera de los controles.',
            commitThumb:
              'Ajusta un control al paso más cercano, lo acota a los límites y lo restringe por el control opuesto.',
            groupThousands:
              'Agrupa los valores mostrados con separadores de miles, ignorado cuando se proporciona un formatValue personalizado.',
            formatDisplay:
              'Formatea un valor para su visualización, aplicando la agrupación de miles a menos que se establezca una función formatValue personalizada.',
          },
          rating: {
            allowHalf:
              'Permite granularidad de media estrella, dejando que el valor avance en incrementos de 0,5.',
            changed: 'Se emite con el nuevo valor cada vez que cambia.',
            clearable:
              'Hacer clic en el valor actual borra la valoración volviéndola a 0.',
            disabled: 'Deshabilita la valoración.',
            errorMsg:
              'Mensaje de error mostrado bajo la valoración, que sustituye la ayuda y la marca como no válida.',
            halfIcon:
              'Clase de componente independiente renderizada para las posiciones de media estrella cuando allowHalf es true.',
            hint: 'Texto de ayuda mostrado bajo la valoración, oculto cuando hay un error.',
            icon: 'Clase de componente independiente renderizada para las posiciones vacías y llenas.',
            id: 'id aplicado a la valoración y a su etiqueta, generado automáticamente si se omite.',
            labelIcon:
              'Componente de icono opcional que se muestra antes del texto de la etiqueta.',
            label: 'Etiqueta de texto mostrada encima de la valoración.',
            ariaLabelledby:
              'Identificadores de los elementos cuyo texto nombra el campo, como una etiqueta fuera del componente, reenviados al atributo nativo aria-labelledby.',
            max: 'Valor de valoración más alto y número de estrellas renderizadas.',
            min: 'Valor de valoración más bajo que el usuario puede seleccionar.',
            readonly:
              'Muestra la valoración como solo visualización, ignorando los clics y la entrada de teclado.',
            required: 'Marca la valoración como obligatoria.',
            optional:
              'Añade una nota atenuada «(opcional)» tras la etiqueta, salvo que también se establezca required.',
            size: 'Tamaño visual de la valoración.',
            value:
              'Valor de valoración actual, vinculable en dos sentidos mediante [(value)].',
            hoverChanged:
              'Se emite con el valor previsualizado al pasar el cursor, y null cuando el cursor sale.',
            iconForState:
              'Devuelve la clase de componente que instanciar para un estado de estrella dado.',
            stateFor:
              'Resuelve el estado de renderizado (vacío, medio o lleno) para una posición de estrella.',
          },
          skeleton: {
            animated:
              'Reproduce la animación de brillo pulsante, suprimida automáticamente cuando el usuario prefiere menos movimiento.',
            height:
              'Altura CSS explícita aplicada al marcador de posición, que toma por defecto el tamaño intrínseco de la forma si se omite.',
            variant:
              'Preajuste de forma del marcador de posición: línea de texto, círculo o rectángulo.',
            width:
              'Ancho CSS explícito aplicado al marcador de posición, que toma por defecto el tamaño intrínseco de la forma si se omite.',
          },
          slider: {
            ariaLabel:
              'Etiqueta accesible aplicada cuando no se renderiza ninguna etiqueta visible.',
            ariaLabelledby:
              'Identificadores de los elementos cuyo texto nombra el campo, como una etiqueta fuera del componente, reenviados al atributo nativo aria-labelledby.',
            disabled: 'Deshabilita el control deslizante.',
            readonly:
              'Mantiene el control enfocable y anunciado mientras bloquea los cambios, a diferencia de disabled.',
            errorMsg:
              'Mensaje de error mostrado bajo el control deslizante, que sustituye la ayuda y marca el campo como no válido.',
            formatValue:
              'Formateador que convierte el valor numérico en el texto mostrado.',
            hint: 'Texto de ayuda mostrado bajo el control deslizante, oculto cuando hay un error.',
            labelIcon:
              'Componente de icono opcional que se muestra antes del texto de la etiqueta.',
            id: 'id aplicado al control deslizante y a su etiqueta, generado automáticamente si se omite.',
            label: 'Etiqueta de texto mostrada encima del control deslizante.',
            max: 'Valor más alto que puede alcanzar el control deslizante.',
            min: 'Valor más bajo que puede alcanzar el control deslizante.',
            required: 'Marca el control deslizante como obligatorio.',
            optional:
              'Añade una nota atenuada «(opcional)» tras la etiqueta, salvo que también se establezca required.',
            showMinMaxLabels: 'Muestra los límites mín. y máx. bajo la pista.',
            snapValues:
              'Valores a los que se ajusta el control al arrastrar; cada uno se dibuja como una marca en la pista.',
            showValue: 'Muestra el valor actual junto a la etiqueta.',
            size: 'Tamaño visual de la pista y el control del deslizante.',
            step: 'Incremento al que se ajusta el valor a medida que se mueve el control deslizante.',
            value:
              'Valor actual del control deslizante, vinculable en dos sentidos mediante [(value)].',
            changed:
              'Se emite con el nuevo valor ajustado cada vez que se mueve el control deslizante.',
            groupThousands:
              'Agrupa los valores mostrados con separadores de miles, ignorado cuando se proporciona un formatValue personalizado.',
            formatDisplay:
              'Formatea un valor para su visualización, aplicando la agrupación de miles a menos que se establezca una función formatValue personalizada.',
          },
          spinner: {
            label:
              'Etiqueta accesible anunciada a la tecnología de asistencia, que recurre a la traducción del idioma activo si no se establece. Una cadena vacía muestra solo el círculo.',
            size: 'Tamaño visual del indicador de carga.',
          },
          switch: {
            ariaLabel:
              'Etiqueta accesible para el interruptor cuando no se renderiza ninguna etiqueta visible.',
            ariaLabelledby:
              'Identificadores de los elementos cuyo texto nombra el campo, como una etiqueta fuera del componente, reenviados al atributo nativo aria-labelledby.',
            checked:
              'Estado actual de encendido/apagado, vinculable en dos sentidos mediante [(checked)].',
            disabled: 'Deshabilita el interruptor y bloquea su alternancia.',
            readonly:
              'Mantiene el control enfocable y anunciado mientras bloquea los cambios, a diferencia de disabled.',
            errorMsg:
              'Mensaje de error mostrado bajo el interruptor, que sustituye la ayuda y marca el campo como no válido.',
            hint: 'Texto de ayuda mostrado bajo el interruptor, oculto cuando hay un error.',
            id: 'id aplicado a la casilla subyacente y al for de la etiqueta, generado automáticamente si se omite.',
            label: 'Etiqueta de texto mostrada junto al interruptor.',
            required: 'Marca el interruptor como obligatorio.',
            size: 'Tamaño visual del interruptor.',
            variant:
              'Tono de estado de la pista, tintado cuando está apagado y sólido cuando está encendido.',
            onIcon:
              'Componente de icono opcional dibujado en el control mientras el interruptor está encendido.',
            offIcon:
              'Componente de icono opcional dibujado en el control mientras el interruptor está apagado.',
            changed:
              'Se emite con el nuevo estado de marcado cada vez que el usuario alterna el interruptor.',
          },
          tag: {
            color:
              'Color de relleno, que pinta la etiqueta en lugar de su variante. Por sí solo debe ser un valor hexadecimal, a partir del cual la etiqueta elige la tinta más legible; junto con ink admite cualquier color CSS, como un var(--my-token) que siga el tema.',
            ink: 'Color del texto, cualquier color CSS, que sustituye la tinta que la etiqueta elegiría para color. Proporcionarlo permite que color sea un valor que la etiqueta no puede medir, y el contraste entre ambos queda a cargo de quien lo usa.',
            variant: 'Esquema de color semántico de la etiqueta.',
            size: 'Tamaño visual de la etiqueta.',
            icon: 'Componente de icono opcional que se muestra antes del texto de la etiqueta.',
            maxWidth:
              'Ancho máximo de la etiqueta como longitud CSS; un texto más largo se recorta con puntos suspensivos. También configurable como --ea-tag-max-width.',
            tooltip:
              'Dónde muestra su texto completo una etiqueta recortada por maxWidth: encima o debajo del tag, o none para ocultarlo.',
            removable:
              'Renderiza un botón de eliminación que emite removed cuando se activa.',
            disabled: 'Deshabilita la etiqueta y su botón de eliminación.',
            uppercase: 'Muestra la etiqueta completamente en mayúsculas.',
            removeLabel:
              'Etiqueta accesible para el botón de eliminación, que recurre al idioma activo.',
            removeTabbable:
              'Si el botón de eliminación es una parada de tabulación; establézcalo en false dentro de un widget compuesto que controle la navegación con teclado.',
            removed:
              'Se emite cuando el usuario activa el botón de eliminación en una etiqueta eliminable.',
          },
          textarea: {
            ariaLabelledby:
              'Identificadores de los elementos cuyo texto nombra el campo, como una etiqueta fuera del componente, reenviados al atributo nativo aria-labelledby.',
            changed: 'Se emite con el nuevo valor cada vez que cambia.',
            disabled: 'Deshabilita el campo.',
            errorMsg:
              'Mensaje de error mostrado bajo el campo, que sustituye la ayuda y marca el campo como no válido.',
            hint: 'Texto de ayuda mostrado bajo el campo, oculto cuando hay un error.',
            id: 'id aplicado al textarea nativo y al for de la etiqueta, generado automáticamente si se omite.',
            labelIcon:
              'Componente de icono opcional que se muestra antes del texto de la etiqueta.',
            label: 'Etiqueta de texto mostrada encima del campo.',
            maxHeight:
              'Límite para la altura del campo como longitud CSS; al superarlo, el textarea se desplaza verticalmente en lugar de crecer.',
            minHeight:
              'Altura mínima como longitud CSS; nunca inferior a la altura predeterminada.',
            maxLength: 'Número máximo de caracteres que acepta el campo.',
            showCount:
              'Muestra bajo el campo el número de caracteres escritos, frente a maxLength cuando está definido.',
            placeholder: 'Marcador de posición mostrado mientras el campo está vacío.',
            typedPlaceholder:
              'Sugerencias que se escriben carácter a carácter en el campo vacío con un cursor parpadeante, cada una sustituida por la siguiente en bucle; con movimiento reducido cambian completas. Sustituye a placeholder mientras está definido.',
            readonly: 'Muestra el campo como de solo lectura.',
            required: 'Marca el campo como obligatorio.',
            optional:
              'Añade una nota atenuada «(opcional)» tras la etiqueta, salvo que también se establezca required.',
            resize: 'Eje a lo largo del cual el usuario puede redimensionar el campo.',
            size: 'Tamaño visual del campo.',
            value:
              'Valor actual del campo, vinculable en dos sentidos mediante [(value)].',
            blurred: 'Se emite cuando el campo pierde el foco.',
            focused: 'Se emite cuando el campo recibe el foco.',
            focus: 'Lleva el foco del teclado al textarea nativo subyacente.',
            getSelection:
              'Devuelve el rango seleccionado como posiciones de carácter inicial y final, conservado tras perder el foco.',
            insertText:
              'Sustituye la selección por el texto indicado, coloca el cursor detrás y notifica al formulario igual que al escribir.',
          },
          'avatar-editor': {
            accept:
              'Tipos MIME aceptados por el selector de archivos, transmitidos al campo nativo.',
            aspectRatio:
              'Ancho dividido entre alto del marco de recorte, así que 1 es cuadrado y 1,6 es 16:10.',
            canvasSize:
              'Ancho en píxeles del lienzo de recorte; el alto se deriva de aspectRatio.',
            cropState:
              'Estado inicial de desplazamiento/zoom que se restaura al cargar una imagen fuente.',
            currentSrc: 'URL de la imagen que se carga en el editor al inicializarse.',
            displayWidth:
              'Ancho en píxeles al que se mostrará el recorte exportado; el editor avisa cuando la imagen dentro del marco es más estrecha y se vería pixelada.',
            exportQuality:
              'Calidad JPEG/WebP al exportar la imagen recortada, entre 0 y 1.',
            exportType:
              'Tipo MIME del blob de imagen exportado (p. ej. image/png o image/jpeg).',
            letterbox:
              'Permite alejar la imagen hasta que quepa entera en el marco y rellena el resto del marco con --ea-avatar-editor-letterbox.',
            loading:
              'Muestra un esqueleto de carga mientras se carga un recurso externo.',
            maxFileSize:
              'Tamaño máximo de archivo en bytes; los archivos que superan el límite emiten errored.',
            maxZoom: 'Multiplicador de zoom máximo que puede alcanzar el usuario.',
            minZoom: 'Multiplicador de zoom mínimo que puede alcanzar el usuario.',
            shape:
              'Forma de la máscara de recorte aplicada al lienzo y a la imagen exportada.',
            cropped:
              'Se emite cuando el usuario exporta un recorte, proporcionando un Blob y una URL de datos.',
            cropStateChanged:
              'Se emite cada vez que el usuario desplaza o amplía la imagen, útil para persistir el estado de edición.',
            errored:
              'Se emite con un mensaje legible cuando falla la validación del archivo.',
            fileSelected:
              'Se emite cuando se elige un archivo del disco o se suelta en el editor.',
            removed:
              'Se emite cuando la imagen actual se elimina mediante el control de eliminación.',
            captureOriginal:
              'Establece la imagen actual y el estado de recorte como referencia para revertImage.',
            exportCrop:
              'Renderiza el recorte actual en un lienzo fuera de pantalla, emite cropped y resuelve con el Blob.',
            openFilePicker: 'Abre el cuadro de diálogo nativo de selección de archivos.',
            removeImage:
              'Elimina la imagen cargada y restablece el desplazamiento y el zoom a los valores predeterminados.',
            revertImage:
              'Restaura la imagen y el estado de recorte capturados por la llamada más reciente a captureOriginal.',
            setZoom:
              'Establece el nivel de zoom, limitado al rango configurado entre minZoom y maxZoom.',
            updateImageDarkness:
              'Muestrea la región de recorte visible para determinar si la imagen es más oscura que el gris medio.',
          },
          'avatar-group': {
            ariaLabelledby:
              'Identificadores de los elementos cuyo texto nombra el componente, como un encabezado, usados en lugar de ariaLabel.',
            max: 'Número máximo de avatares mostrados, al menos 1, antes de agrupar el resto en un avatar «+N»; sin valor se muestran todos.',
            shape: 'Contorno aplicado a cada avatar del grupo.',
            size: 'Diámetro predefinido aplicado a cada avatar del grupo.',
          },
          'context-menu-trigger': {
            target:
              'El ea-menu o ea-popover que se abre como menú contextual del elemento anfitrión; null deja el menú del navegador.',
            contextMenuPosition:
              'Dónde se abre el destino: pointer lo abre en el puntero, o bajo el elemento enfocado desde el teclado; anchor lo abre en su posición respecto al anfitrión.',
            contextMenuData:
              'Datos de este host, que se pasan a un destino ea-menu al abrirse y se leen con su triggerData(), para que un solo menú sirva a muchos hosts.',
          },
          'menu-trigger': {
            menu: 'La instancia ea-menu que controla este disparador.',
          },
          tooltip: {
            tooltipOpen:
              'Muestra u oculta el globo por programa, para un activador que no recibe el cursor ni el foco por sí mismo; null lo deja en manos del cursor y el foco.',
            whenClipped:
              'Muestra el globo solo mientras el activador recorta su propio contenido.',
            flip: 'Mueve el globo al lado opuesto cuando no hay espacio en el lado solicitado.',
            maxWidth:
              'Ancho máximo como longitud CSS; el texto se ajusta a este ancho (mínimo 50px). El tooltip nunca supera el viewport.',
            showDelay:
              'Retardo en milisegundos antes de que el tooltip aparezca al pasar el cursor o al recibir el foco del teclado. Si se abandona el activador antes, no llega a mostrarse.',
            dismissDelay:
              'Retardo en milisegundos antes de que un tooltip desplazable se oculte tras salir el cursor, suficiente para moverse hasta él. Los que caben se ocultan de inmediato.',
            eaTooltip:
              'Contenido del tooltip mostrado al pasar el cursor y al enfocar con el teclado. Acepta una cadena de texto o un TemplateRef para contenido con estilos.',
            tooltipPosition: 'Posición del tooltip respecto a su elemento anfitrión.',
          },
          'time-picker': {
            ariaLabelledby:
              'Identificadores de los elementos cuyo texto nombra el campo, como una etiqueta fuera del componente, reenviados al atributo nativo aria-labelledby.',
            disabled: 'Deshabilita el selector.',
            errorMsg:
              'Mensaje de error mostrado bajo el campo, que sustituye la ayuda y marca el campo como no válido.',
            format:
              'Formato de visualización de la etiqueta del activador; el valor transmitido es siempre en formato de 24 horas.',
            hint: 'Texto de ayuda mostrado bajo el campo, oculto cuando hay un error.',
            id: 'id aplicado al activador y al for de la etiqueta, generado automáticamente si se omite.',
            includeSeconds:
              'Muestra una columna de segundos junto a las horas y los minutos.',
            labelIcon:
              'Componente de icono opcional que se muestra antes del texto de la etiqueta.',
            label: 'Etiqueta de texto mostrada encima del campo.',
            minuteStep:
              'Incremento al que se ajusta la columna de minutos al avanzar o arrastrar.',
            placeholder:
              'Marcador de posición mostrado en el activador mientras no hay ninguna hora seleccionada.',
            readonly:
              'Muestra el campo como de solo lectura, impidiendo que el popover se abra.',
            required: 'Marca el campo como obligatorio.',
            optional:
              'Añade una nota atenuada «(opcional)» tras la etiqueta, salvo que también se establezca required.',
            secondStep:
              'Incremento al que se ajusta la columna de segundos al avanzar o arrastrar.',
            size: 'Tamaño visual del activador del selector.',
            value:
              'Cadena de hora actual en HH:MM o HH:MM:SS (24 horas), vinculable en dos sentidos mediante [(value)], o null cuando no está establecida.',
            changed:
              'Se emite con la nueva cadena de hora cada vez que el usuario cambia la hora seleccionada.',
            onPopoverCloseRequested:
              'Cierra el popover cuando el usuario hace clic fuera del selector.',
            step: 'Avanza o retrocede la columna de unidad dada en un incremento configurado.',
            togglePeriod:
              'Cambia el periodo AM/PM en el modo de 12 horas invirtiendo el desplazamiento de 12 horas.',
          },
          autocomplete: {
            ariaLabelledby:
              'Identificadores de los elementos cuyo texto nombra el campo, como una etiqueta fuera del componente, reenviados al atributo nativo aria-labelledby.',
            clearable: 'Muestra un botón de borrado cuando el campo tiene un valor.',
            disabled: 'Deshabilita el campo.',
            emptyMessage:
              'Mensaje mostrado en la lista cuando ninguna opción coincide con la entrada actual; si se omite, se usa la traducción del idioma activo.',
            errorMsg:
              'Mensaje de error mostrado bajo el campo, que sustituye la ayuda y marca el campo como no válido.',
            hint: 'Texto de ayuda mostrado bajo el campo, oculto cuando hay un error.',
            id: 'id aplicado al campo nativo y al for de la etiqueta, generado automáticamente si se omite.',
            labelIcon:
              'Componente de icono opcional que se muestra antes del texto de la etiqueta.',
            label: 'Etiqueta mostrada encima del campo.',
            loading:
              'Muestra una fila de carga en lugar del mensaje de lista vacía mientras se obtienen los resultados, como en una búsqueda en el servidor.',
            maxResults:
              'Número máximo de opciones mostradas a la vez en la lista de sugerencias.',
            minLength:
              'Número mínimo de caracteres necesarios para que aparezca la lista de sugerencias.',
            maxLength: 'Número máximo de caracteres que acepta el campo.',
            options:
              'Lista completa de opciones disponibles para filtrar y seleccionar, plana o dividida en grupos.',
            placeholder: 'Texto de marcador mostrado mientras el campo está vacío.',
            readonly: 'Muestra el campo como de solo lectura.',
            required: 'Marca el campo como obligatorio.',
            optional:
              'Añade una nota atenuada «(opcional)» tras la etiqueta, salvo que también se establezca required.',
            size: 'Tamaño visual del campo.',
            value:
              'Valor actual del campo, vinculable en dos sentidos mediante [(value)].',
            blurred: 'Se emite cuando el campo pierde el foco.',
            changed:
              'Se emite cada vez que cambia el texto de entrada, incluidas las ediciones de texto libre.',
            focused: 'Se emite cuando el campo recibe el foco.',
            selected:
              'Se emite cuando el usuario elige una opción de la lista de sugerencias.',
            close: 'Cierra la lista de sugerencias sin cambiar el valor actual.',
            focus: 'Lleva el foco del teclado al campo de texto subyacente.',
            selectOption:
              'Selecciona mediante programación la opción dada, actualiza el valor y cierra la lista.',
          },
          'command-palette': {
            disabledWhen:
              'Predicado opcional que deshabilita cada elemento para el que devuelve true, además del indicador disabled propio de cada elemento.',
            emptyMessage:
              'Mensaje mostrado cuando la consulta de búsqueda no coincide con ningún elemento; si se omite, se usa la traducción del idioma activo.',
            items:
              'Lista completa de elementos de comando disponibles para buscar y ejecutar.',
            open: 'Indica si el cuadro de diálogo de la paleta está abierto, vinculable en dos sentidos mediante [(open)].',
            placeholder:
              'Texto de marcador mostrado dentro del campo de búsqueda mientras está vacío.',
            execute:
              'Se emite cuando el usuario selecciona un comando, emitiendo el elemento elegido.',
            showActiveHighlight:
              'Devuelve si la fila activa debe mostrar su fondo resaltado para el índice plano dado.',
          },
          tabs: {
            ariaLabelledby:
              'Identificadores de los elementos cuyo texto nombra el componente, como un encabezado, usados en lugar de ariaLabel.',
            activeTab:
              'Valor de la pestaña actualmente activa, vinculable en dos sentidos mediante [(activeTab)].',
            size: 'Tamaño visual de las pestañas.',
            variant: 'Estilo visual de la barra de pestañas: subrayado o relleno.',
            orientation:
              'Coloca la barra de pestañas sobre el panel (horizontal) o en una columna a su lado (vertical).',
            changed:
              'Se emite con el valor de la pestaña recién activada cada vez que cambia la pestaña activa.',
            selectTab: 'Activa mediante programación la pestaña con el valor dado.',
          },
          tab: {
            count:
              'Recuento mostrado en una insignia tras la etiqueta y leído como parte del nombre de la pestaña; los números se agrupan según el idioma y un texto como 99+ se muestra tal cual.',
            icon: 'Componente de icono opcional mostrado antes de la etiqueta.',
            disabled: 'Deshabilita esta pestaña, impidiendo al usuario seleccionarla.',
            id: 'id aplicado al botón de pestaña y su panel, generado automáticamente si se omite.',
            label: 'Etiqueta de texto mostrada en el botón de pestaña.',
            value:
              'Valor único que identifica esta pestaña dentro de su grupo ea-tabs padre.',
          },
          'date-picker': {
            shortcuts:
              'Fechas e intervalos que se eligen en un solo paso junto al calendario: predefinidos como today y last7Days, o un label con su propio value. El modo single omite los intervalos, y estos se detienen en minDate y maxDate.',
            disabled: 'Deshabilita el selector de fecha.',
            errorMsg:
              'Mensaje de error mostrado bajo el campo, que sustituye la ayuda y marca el campo como no válido.',
            format:
              'Formato de visualización de la fecha seleccionada (short, medium o long).',
            hint: 'Texto de ayuda mostrado bajo el campo, oculto cuando hay un error.',
            id: 'id aplicado al campo y al for de la etiqueta, generado automáticamente si se omite.',
            labelIcon:
              'Componente de icono opcional que se muestra antes del texto de la etiqueta.',
            label: 'Etiqueta mostrada encima del campo.',
            locale:
              'Etiqueta de configuración regional BCP 47 para el formato de fecha, usando la configuración global si se omite.',
            maxDate:
              'Fecha más tardía que el usuario puede seleccionar; las fechas posteriores quedan deshabilitadas en el calendario.',
            minDate:
              'Fecha más temprana que el usuario puede seleccionar; las fechas anteriores quedan deshabilitadas en el calendario.',
            disabledWeekdays:
              'Días de la semana que no se pueden seleccionar, como números del 0 para domingo al 6 para sábado.',
            disabledDates:
              'Fechas sueltas e intervalos inclusivos con inicio y fin que no se pueden seleccionar, además de los límites minDate y maxDate.',
            placeholder:
              'Texto de marcador mostrado en el campo cuando no hay ninguna fecha seleccionada.',
            ariaLabelledby:
              'Identificadores de los elementos cuyo texto nombra el campo, como una etiqueta fuera del componente, reenviados al atributo nativo aria-labelledby.',
            readonly:
              'Muestra el campo como de solo lectura, impidiendo que se abra el calendario.',
            required: 'Marca el campo como obligatorio.',
            optional:
              'Añade una nota atenuada «(opcional)» tras la etiqueta, salvo que también se establezca required.',
            size: 'Tamaño visual del campo del selector de fecha.',
            mode: 'Elige una sola fecha o, en el modo range, una fecha de inicio y otra de fin, donde solo los dos extremos deben ser días disponibles.',
            range:
              'Fechas de inicio y fin seleccionadas en el modo range, vinculables en dos sentidos mediante [(range)].',
            value:
              'Fecha seleccionada actual, vinculable en dos sentidos mediante [(value)].',
            weekStartsOn:
              'Primer día de la semana en la cuadrícula del calendario (0 para domingo, 1 para lunes).',
            changed: 'Se emite cuando cambia la fecha seleccionada, incluso al borrarla.',
            rangeChanged:
              'Se emite en el modo range cuando cambia el intervalo seleccionado, incluso al borrarlo.',
            clear:
              'Borra la fecha o el intervalo seleccionado y emite changed o rangeChanged con null.',
            close: 'Cierra el popover del calendario.',
            focus: 'Lleva el foco del teclado al campo de fecha.',
            onPopoverCloseRequested:
              'Cierra el popover cuando el usuario hace clic fuera del selector de fecha.',
            open: 'Abre el popover del calendario y lleva el foco a la celda del día enfocado.',
            toggle: 'Alterna el popover del calendario entre abierto y cerrado.',
          },
          'date-time-picker': {
            disabled: 'Deshabilita el selector.',
            errorMsg:
              'Mensaje de error mostrado bajo el campo, que sustituye la ayuda y marca el campo como no válido.',
            format:
              'Formato de visualización de la fecha seleccionada (short, medium o long).',
            timeFormat:
              'Reloj en el que se muestra y se ajusta la hora: 12h con a. m. y p. m., o 24h.',
            includeSeconds:
              'Muestra una columna de segundos junto a las horas y los minutos.',
            minuteStep:
              'Incremento al que se ajusta la columna de minutos al avanzar o arrastrar.',
            secondStep:
              'Incremento al que se ajusta la columna de segundos al avanzar o arrastrar.',
            defaultTime:
              'Hora con la que empieza un día cuando se elige antes de ajustar ninguna hora, en formato HH:MM de 24 horas.',
            hint: 'Texto de ayuda mostrado bajo el campo, oculto cuando hay un error.',
            id: 'id aplicado al campo y al for de la etiqueta, generado automáticamente si se omite.',
            labelIcon:
              'Componente de icono opcional que se muestra antes del texto de la etiqueta.',
            label: 'Etiqueta mostrada encima del campo.',
            locale:
              'Etiqueta de configuración regional BCP 47 para el formato de fecha, usando la configuración global si se omite.',
            maxDate:
              'Fecha y hora más tardías que el usuario puede seleccionar, al minuto; los días posteriores quedan deshabilitados en el calendario.',
            minDate:
              'Fecha y hora más tempranas que el usuario puede seleccionar, al minuto; los días anteriores quedan deshabilitados en el calendario.',
            disabledWeekdays:
              'Días de la semana que no se pueden seleccionar, como números del 0 para domingo al 6 para sábado.',
            disabledDates:
              'Fechas sueltas e intervalos inclusivos con inicio y fin que no se pueden seleccionar, además de los límites minDate y maxDate.',
            placeholder:
              'Texto de marcador mostrado en el campo mientras no hay nada seleccionado.',
            ariaLabelledby:
              'Identificadores de los elementos cuyo texto nombra el campo, como una etiqueta fuera del componente, reenviados al atributo nativo aria-labelledby.',
            readonly:
              'Muestra el campo como de solo lectura, impidiendo que el popover se abra.',
            required: 'Marca el campo como obligatorio.',
            optional:
              'Añade una nota atenuada «(opcional)» tras la etiqueta, salvo que también se establezca required.',
            size: 'Tamaño visual del campo del selector de fecha y hora.',
            value:
              'Fecha y hora seleccionadas actuales, vinculables en dos sentidos mediante [(value)].',
            weekStartsOn:
              'Primer día de la semana en la cuadrícula del calendario (0 para domingo, 1 para lunes).',
            changed: 'Se emite cuando cambia la fecha o la hora, incluso al borrarlas.',
            clear: 'Borra la fecha y la hora y emite changed con null.',
            close: 'Cierra el popover del calendario.',
            focus: 'Lleva el foco del teclado al campo de fecha y hora.',
            open: 'Abre el popover del calendario y lleva el foco a la celda del día enfocado.',
            toggle: 'Alterna el popover del calendario entre abierto y cerrado.',
          },
          menu: {
            size: 'Tamaño visual del menú; cada elemento lo hereda.',
            maxHeight:
              'Altura máxima de la lista desplazable como longitud CSS; los menús más altos se desplazan.',
            ariaLabel:
              'Etiqueta accesible para la lista del menú, usando la configuración regional activa si se omite.',
            disabled: 'Deshabilita el menú, impidiendo que se abra.',
            id: 'id aplicado al elemento de lista del menú, generado automáticamente si se omite.',
            open: 'Indica si el menú está abierto, vinculable en dos sentidos mediante [(open)].',
            placement: 'Posición de la lista del menú respecto a su elemento activador.',
            closed: 'Se emite cuando el menú se cierra.',
            opened: 'Se emite cuando el menú se abre.',
            close:
              'Cierra el menú y opcionalmente devuelve el foco al elemento activador.',
            focusFirstItem:
              'Lleva el foco del teclado al primer elemento habilitado del menú.',
            onPopoverCloseRequested:
              'Cierra el menú cuando el usuario hace clic fuera de él.',
            openAsContextMenu:
              'Abre el menú como menú contextual de un elemento, en un punto del viewport o junto al elemento, y devuelve el foco a donde estaba al cerrarse.',
            openAt:
              'Abre el menú anclado al elemento activador dado y enfoca el primer elemento.',
            toggleAt:
              'Alterna el estado de apertura del menú, anclándolo al elemento activador dado.',
          },
          'menu-item': {
            submenu:
              'Otro ea-menu que el elemento abre a su lado al pasar el ratón, al hacer clic o con la flecha que apunta hacia él, en lugar de ejecutar una orden.',
            disabled: 'Deshabilita el elemento y suprime los eventos de clic.',
            variant: 'Estilo visual del elemento; use danger para acciones destructivas.',
            clicked:
              'Se emite cuando se activa el elemento; el menú padre se cierra inmediatamente después.',
            type: 'Lo que hace el elemento: action ejecuta un comando, checkbox activa o desactiva una opción y radio elige una opción de su ea-menu-group.',
            checked:
              'Indica si un elemento checkbox está activado, vinculable en dos sentidos mediante [(checked)].',
            value: 'El valor que un elemento radio da a su ea-menu-group al elegirse.',
          },
          'menu-group': {
            label:
              'Encabezado que se muestra sobre los elementos del grupo y que también nombra el grupo para los lectores de pantalla.',
            value:
              'Valor del elemento radio marcado del grupo, vinculable en dos sentidos mediante [(value)].',
          },
          'menu-separator': {},
          'multi-select': {
            loading:
              'Muestra una fila de carga en lugar del mensaje de lista vacía mientras se obtienen los resultados, como en una búsqueda en el servidor.',
            remoteSearch:
              'Deja a la aplicación comparar el texto de búsqueda, para opciones que vienen de un servidor: se muestran tal cual, y las elegidas siguen seleccionadas si una búsqueda posterior no las incluye.',
            searched:
              'Se emite con el texto de búsqueda mientras el usuario escribe y con una cadena vacía al borrarlo.',
            created: 'Se emite con el texto escrito cuando se elige la fila de creación.',
            allowCreate:
              'Ofrece una fila de creación cuando el texto de búsqueda no coincide con ninguna opción.',
            disabled: 'Deshabilita el multi-select.',
            errorMsg:
              'Mensaje de error mostrado bajo el campo, que sustituye la ayuda y marca el campo como no válido.',
            hint: 'Texto de ayuda mostrado bajo el campo, oculto cuando hay un error.',
            id: 'id aplicado al activador y al for de la etiqueta, generado automáticamente si se omite.',
            labelIcon:
              'Componente de icono opcional que se muestra antes del texto de la etiqueta.',
            label: 'Etiqueta de texto mostrada encima del campo.',
            ariaLabelledby:
              'Identificadores de los elementos cuyo texto nombra el campo, como una etiqueta fuera del componente, reenviados al atributo nativo aria-labelledby.',
            maxVisibleChips:
              'Número máximo de chips mostrados en el activador antes de que el resto se contraigan en una pastilla con el recuento.',
            maxChipWidth:
              'Ancho máximo de un chip de valor seleccionado como longitud CSS; un texto más largo se recorta y muestra su contenido completo en un tooltip.',
            popoverMaxHeight:
              'Altura máxima del popover de opciones como longitud CSS antes de que la lista se desplace.',
            popoverMaxWidth:
              'Ancho máximo del popover de opciones como longitud CSS, o anchor para limitarlo al ancho del campo.',
            options:
              'Lista de opciones seleccionables mostradas en la lista desplegable, plana o dividida en grupos.',
            placeholder:
              'Marcador de posición mostrado en el activador mientras no hay ninguna opción seleccionada.',
            readonly: 'Muestra el campo como de solo lectura.',
            required: 'Marca el campo como obligatorio.',
            optional:
              'Añade una nota atenuada «(opcional)» tras la etiqueta, salvo que también se establezca required.',
            searchable: 'Muestra el campo de búsqueda en la parte superior del popover.',
            searchPlaceholder:
              'Marcador de posición mostrado dentro del campo de búsqueda cuando el término de búsqueda está vacío.',
            selectAll:
              'Muestra la fila de seleccionar todo con tres estados en la parte superior de la lista de opciones.',
            size: 'Tamaño visual del activador del multi-select.',
            value:
              'Valores de las opciones seleccionadas, vinculables en dos sentidos mediante [(value)].',
            changed: 'Se emite con el nuevo valor cada vez que cambia la selección.',
            clear: 'Borra todas las selecciones y detiene la propagación del evento.',
            handlePopoverKeydown:
              'Gestiona la navegación con teclado dentro del popover abierto, enrutando las teclas de flecha, Enter, Espacio y Escape.',
            onPopoverCloseRequested:
              'Lo llama el popover cuando el usuario hace clic fuera o desplaza la página; cierra el panel y marca el campo como tocado.',
            orderedValues:
              'Devuelve el conjunto de valores dado reordenado para coincidir con el array de opciones de entrada.',
            removeChip: 'Elimina la opción dada de la selección actual.',
            toggleOption:
              'Alterna la pertenencia de la opción dada a la selección actual.',
            toggleSelectAll:
              'Selecciona todas las opciones filtradas si alguna está deseleccionada, o deselecciona todas si están todas seleccionadas.',
          },
          dropdown: {
            loading:
              'Muestra una fila de carga en lugar del mensaje de lista vacía mientras se obtienen los resultados, como en una búsqueda en el servidor.',
            remoteSearch:
              'Deja a la aplicación comparar el texto de búsqueda, para opciones que vienen de un servidor: se muestran tal cual, y la elegida conserva su etiqueta si una búsqueda posterior no la incluye.',
            searched:
              'Se emite con el texto de búsqueda mientras el usuario escribe y con una cadena vacía al borrarlo.',
            disabled: 'Deshabilita el desplegable.',
            errorMsg:
              'Mensaje de error mostrado bajo el campo, que sustituye la ayuda y marca el campo como no válido.',
            hint: 'Texto de ayuda mostrado bajo el campo, oculto cuando hay un error.',
            id: 'id aplicado al activador y al for de la etiqueta, generado automáticamente si se omite.',
            labelIcon:
              'Componente de icono opcional que se muestra antes del texto de la etiqueta.',
            label: 'Etiqueta de texto mostrada encima del campo.',
            ariaLabelledby:
              'Identificadores de los elementos cuyo texto nombra el campo, como una etiqueta fuera del componente, reenviados al atributo nativo aria-labelledby.',
            options:
              'Lista de opciones seleccionables mostradas en la lista desplegable, plana o dividida en grupos.',
            placeholder:
              'Marcador de posición mostrado en el activador mientras no hay ninguna opción seleccionada.',
            readonly: 'Muestra el campo como de solo lectura.',
            required: 'Marca el campo como obligatorio.',
            optional:
              'Añade una nota atenuada «(opcional)» tras la etiqueta, salvo que también se establezca required.',
            clearable:
              'Muestra un botón de borrado en el activador mientras hay una opción seleccionada.',
            searchable:
              'Añade sobre las opciones un campo de búsqueda que las filtra mientras el usuario escribe.',
            size: 'Tamaño visual del activador del desplegable.',
            value:
              'Valor seleccionado actual, vinculable en dos sentidos mediante [(value)].',
            changed:
              'Se emite con el nuevo valor cuando el usuario selecciona una opción o borra la selección.',
            close: 'Cierra la lista desplegable sin cambiar el valor actual.',
            focus: 'Lleva el foco del teclado al activador del desplegable.',
            onPopoverCloseRequested:
              'Lo llama el popover cuando el usuario hace clic fuera del desplegable; cierra el panel y marca el campo como tocado.',
            select: 'Selecciona por código la opción dada y cierra la lista.',
            toggle: 'Alterna la lista desplegable entre abierta y cerrada.',
          },
          'file-uploader': {
            ariaLabelledby:
              'Identificadores de los elementos cuyo texto nombra el componente, como un encabezado, usados en lugar de ariaLabel.',
            accept:
              "Tipos MIME y extensiones de archivo aceptados por la zona de arrastre, separados por comas, p. ej. 'image/*,.pdf'.",
            ariaLabel:
              'Nombre accesible cuando nada visible nombra el control, para la zona de arrastre o un botón solo con icono.',
            buttonIcon:
              'Componente de icono opcional renderizado antes del texto de la variante de botón.',
            buttonLabel:
              'Texto de la variante de botón, por defecto "Examinar archivos" localizado; una cadena vacía con un icono deja un botón solo con icono.',
            disabled: 'Deshabilita el cargador.',
            readonly:
              'Mantiene el selector enfocable y la lista de archivos legible mientras bloquea añadir y quitar archivos, a diferencia de disabled.',
            errorMsg:
              'Mensaje de error mostrado bajo el campo, que sustituye la ayuda y marca el campo como no válido.',
            hint: 'Texto de ayuda mostrado bajo el campo, oculto cuando hay un error.',
            id: 'id aplicado a la zona de arrastre y al for de la etiqueta, generado automáticamente si se omite.',
            labelIcon:
              'Componente de icono opcional que se muestra antes del texto de la etiqueta.',
            label: 'Etiqueta mostrada encima del campo.',
            maxFiles:
              'Número total máximo de archivos; los archivos que superan el límite se rechazan.',
            maxSize:
              'Tamaño máximo por archivo en bytes; los archivos más grandes se rechazan.',
            multiple: 'Permite seleccionar más de un archivo a la vez.',
            progress:
              'Mapa de progreso de carga por archivo (0-100) indexado por identidad de File; omítalo para ocultar las barras de progreso.',
            required: 'Marca el campo como obligatorio.',
            optional:
              'Añade una nota atenuada «(opcional)» tras la etiqueta, salvo que también se establezca required.',
            showConstraints:
              'Muestra los tipos de archivo admitidos y los límites de tamaño y cantidad bajo el control; desactívalo donde saturarían una ubicación compacta.',
            showThumbnails:
              'Muestra una pequeña vista previa de cada imagen en la lista de archivos, en lugar de su icono.',
            showFileList:
              'Muestra la lista de archivos seleccionados bajo la zona de arrastre.',
            size: 'Tamaño visual del cargador.',
            variant:
              'Presentación del cargador: una zona de arrastrar y soltar, o un botón compacto que abre el selector de archivos.',
            value:
              'Lista de archivos actual, vinculable en dos sentidos mediante [(value)].',
            fileRemoved:
              'Se emite cuando se elimina un archivo mediante el botón de su fila.',
            dragOverChanged:
              'Se emite cuando un arrastre entra o sale de la zona de soltado, para un contenedor que gestiona su propio estilo de arrastre.',
            rejected:
              'Se emite cuando uno o más archivos no superan la validación, con el motivo de cada rechazo.',
            trackFile:
              'Devuelve una clave de seguimiento estable para un archivo, usada internamente por la lista de archivos.',
          },
          'form-field': {
            size: 'Tamaño visual del campo; la etiqueta, el texto del control, los espacios y los mensajes escalan con él.',
            errorMsg:
              'Mensaje de error mostrado bajo el control, que sustituye la ayuda y marca el campo como no válido.',
            hint: 'Texto de ayuda mostrado bajo el control, oculto cuando hay un error.',
            id: 'Base de id para conectar la etiqueta y el mensaje, generada automáticamente si se omite.',
            labelIcon:
              'Componente de icono opcional que se muestra antes del texto de la etiqueta.',
            label: 'Etiqueta mostrada encima del control.',
            required: 'Marca el campo como obligatorio.',
            optional:
              'Añade una nota atenuada «(opcional)» tras la etiqueta, salvo que también se establezca required.',
          },
          popover: {
            anchor:
              'Elemento anclaje o ElementRef respecto al cual se posiciona el popover.',
            ariaBusy:
              'Marca la superficie del popover como ocupada mientras se actualiza su contenido, como una lista que espera resultados, transmitido como aria-busy.',
            ariaLabel:
              'Etiqueta accesible para la superficie del popover; proporciónela cuando el popover no contenga un encabezado visible.',
            ariaLabelledby:
              'Id del elemento que etiqueta la superficie del popover, transmitido como aria-labelledby.',
            clamp:
              'Mantiene el popover dentro del viewport cuando de otro modo se desbordaría.',
            closeOnEscape: 'Cierra el popover al pulsar Escape.',
            closeOnOutsideClick:
              'Cierra el popover cuando el usuario hace clic fuera del popover y su ancla.',
            flip: 'Cambia al lado opuesto cuando el posicionamiento solicitado se desborda del viewport.',
            matchAnchorWidth:
              'Establece el min-width del popover para que coincida con el ancho del ancla.',
            maxWidth:
              'Ancho máximo de la superficie como longitud CSS, o anchor para limitarla al ancho del elemento ancla.',
            offset: 'Espacio en px entre el ancla y la superficie del popover.',
            open: 'Indica si el popover está actualmente abierto.',
            placement: 'Posición preferida del popover respecto a su ancla.',
            anchorPoint:
              'Punto del viewport respecto al cual posicionarse en lugar del ancla, como donde se solicitó un menú contextual; conserva su desplazamiento respecto al ancla al desplazarse la página.',
            contextMenu:
              'Hace que el popover se comporte como un menú contextual: toma el foco al mostrarse y lo devuelve al cerrarse, y un clic en el ancla o un clic derecho en cualquier lugar fuera de él lo cierra.',
            openRequested:
              'Se emite cuando un disparador como eaContextMenuTrigger solicita abrir el popover, con el punto donde abrirlo; el padre debe reflejarlo en [open] y [anchorPoint].',
            role: 'Rol ARIA aplicado a la superficie del popover.',
            scrollBehavior:
              'Comportamiento del popover ante eventos de desplazamiento y redimensión mientras está abierto: reposition, close o ignore.',
            surfaceId:
              'id DOM de la superficie del popover, usado por los elementos desencadenadores mediante aria-controls.',
            trapFocus:
              'Mantiene Tab y Mayús+Tab ciclando dentro de la superficie mientras está abierto, para popovers de tipo diálogo.',
            closeRequested:
              'Se emite cuando el popover solicita cerrarse; el padre debe reflejarlo en [open].',
          },
          'accordion-item': {
            icon: 'Componente de icono mostrado antes de la etiqueta en el botón de cabecera del elemento, escalado con el elemento y oculto a las tecnologías de asistencia.',
            disabled: 'Deshabilita este elemento, impidiendo que se pueda alternar.',
            id: 'id aplicado al botón de encabezado y al panel del elemento, generado automáticamente si se omite.',
            label:
              'Texto plano mostrado en el botón de encabezado. Para contenido más rico, un elemento proyectado con slot="label" ocupa su lugar, y su texto nombra entonces el botón.',
            value:
              'Clave única que identifica este elemento dentro de su acordeón padre.',
          },
          breadcrumbs: {
            size: 'Tamaño visual de las migas de pan.',
            ariaLabel:
              'Etiqueta accesible para la navegación de migas de pan, con reserva en la traducción de la configuración regional activa si se omite.',
            items:
              'Array de entradas de migas de pan; los elementos con href se muestran como enlaces, los demás como botones, y el último no es interactivo.',
            separator:
              'Estilo visual del separador mostrado entre los elementos de las migas de pan.',
            maxItems:
              'Número máximo de elementos mostrados a la vez en la ruta; los primeros niveles tras el primer elemento pasan a un menú, y el primer y el último elemento siempre permanecen visibles.',
            overflow:
              'Qué hace una ruta más ancha que su contenedor: menu pasa a un menú tantos de los primeros niveles tras el primer elemento como haga falta y los devuelve cuando hay espacio; scroll conserva todos los niveles y se desplaza en horizontal.',
            clicked:
              'Se emite cuando se activa una miga de pan que no está deshabilitada ni es la última.',
          },
          drawer: {
            animation:
              'Animación de deslizamiento al abrir y cerrar el cajón: none (instantánea), linear (velocidad constante) o eased (una curva de salida suave).',
            ariaLabel:
              'Etiqueta accesible para el panel del cajón cuando su encabezado no es lo bastante descriptivo.',
            closeOnBackdrop: 'Cierra el cajón cuando el usuario hace clic en el fondo.',
            closeOnEscape: 'Cierra el cajón cuando el usuario pulsa la tecla Escape.',
            id: 'id aplicado al elemento dialog, generado automáticamente si se omite.',
            mode: 'Cómo se relaciona el cajón con la página: overlay flota sobre una página atenuada con el foco atrapado, mientras que push se abre de forma no modal y reorganiza el contenido de la página hacia un lado.',
            open: 'Indica si el cajón está abierto, vinculable en dos sentidos mediante [(open)].',
            position: 'Borde del viewport desde el que se desliza el cajón.',
            pushTarget:
              'Elemento cuyo contenido se desplaza hacia un lado en el modo push, como selector CSS o referencia de elemento; de forma predeterminada, el cuerpo del documento.',
            showClose: 'Muestra el botón de cierre en el encabezado del cajón.',
            size: 'Extensión del panel del cajón a lo largo de su eje principal: ancho para los cajones laterales, alto para los cajones superiores e inferiores.',
            closed:
              'Se emite cuando el cajón se cierra, ya sea mediante el botón, el fondo o Escape.',
            opened: 'Se emite una vez que el cajón se ha mostrado.',
          },
          'data-table': {
            remoteSort:
              'Deja el orden a la aplicación, para filas que vienen de un servidor: las filas conservan el orden dado y las cabeceras siguen mostrando y comunicando el orden. Obtén las filas en sorted.',
            resizable:
              'Permite cambiar el ancho de las columnas desde un tirador en cada celda de cabecera: arrastrándolo, haciendo clic en él y luego donde deba quedar el borde, o con las flechas.',
            widths:
              'Anchos de columna en px por key de columna, con enlace bidireccional mediante [(widths)]; vacío hasta que el usuario cambia una columna por primera vez.',
            expanded:
              'Los valores de trackBy de las filas cuya plantilla #rowDetail se muestra, enlazable en ambos sentidos mediante [(expanded)].',
            expandOne:
              'Mantiene abierto el detalle de una sola fila; abrir otra cierra la anterior.',
            ariaLabelledby:
              'Identificadores de los elementos cuyo texto nombra el componente, como un encabezado, usados en lugar de ariaLabel.',
            selectable:
              'Añade una columna inicial de casillas para seleccionar filas, encabezada por una casilla que selecciona o deselecciona todas las filas mostradas. Necesita trackBy, cuyos valores identifican la selección.',
            selection:
              'Los valores de trackBy de las filas seleccionadas, enlazable en ambos sentidos mediante [(selection)]. Las filas que salen de data, como las de otra página, siguen seleccionadas.',
            rowLabel:
              'Nombra una fila en la etiqueta de su casilla de selección; por defecto, la primera columna de la fila.',
            loading:
              'Muestra filas de marcador de posición en lugar de los datos mientras cargan y marca la tabla como ocupada para las tecnologías de asistencia.',
            loadingRowCount:
              'Número de filas de marcador de posición mostradas durante la carga.',
            rowContextMenu:
              'Se emite cuando se solicita el menú contextual de una fila de datos con clic derecho, pulsación larga o Mayús+F10, con la fila, su elemento, un punto donde abrir un menú y el evento.',
            nowrap:
              'Mantiene cada celda en una sola línea, de modo que una ventana estrecha desplaza la tabla lateralmente en lugar de ajustar su texto.',
            layout:
              'Ajusta las columnas a su contenido (auto) o mantiene cada una en su anchura sea cual sea el contenido de sus celdas (fixed), para que la tabla conserve su forma durante la carga y en pantallas estrechas.',
            rowHref:
              'Da a cada fila un destino de enlace, presente como enlace real en cada celda para que el navegador lo muestre y pueda abrirlo, mientras un clic normal sigue emitiendo rowActivate. Una fila para la que devuelve null queda inerte, sin enlace, resaltado al pasar el cursor, foco ni activación.',
            sizingRows:
              'Filas con el contenido más ancho de cada columna, maquetadas pero nunca mostradas, para que los anchos de columna no cambien entre páginas ni mientras cargan los datos.',
            size: 'Tamaño visual de la tabla; los rellenos de densidad y los iconos escalan con él.',
            clickable:
              'Marca las filas de datos como clicables: muestra un cursor de puntero y emite rowActivate al hacer clic o pulsar Enter/Espacio.',
            rowActivate:
              'Se emite con los datos de la fila cuando una fila clicable se activa con clic o teclado.',
            navigable:
              'Convierte la tabla en una cuadrícula navegable por teclado con foco itinerante y movimiento entre celdas con las flechas.',
            bordered: 'Muestra un borde alrededor de cada celda.',
            caption:
              'Título visible mostrado encima de la tabla; también le da nombre para las tecnologías de asistencia.',
            columns:
              'Definiciones de columnas que describen la clave, la etiqueta y, opcionalmente, el orden o la plantilla de cada campo.',
            data: 'Array de objetos de fila que mostrar en la tabla.',
            density:
              'Preajuste de densidad vertical que controla el relleno de las filas y las celdas de encabezado.',
            hoverable: 'Resalta la fila bajo el puntero al pasar el cursor.',
            noDataText:
              'Texto mostrado en el estado vacío; si se omite, se usa la traducción del idioma activo.',
            sort: 'Estado de orden actual (clave de columna y dirección), vinculable en dos sentidos mediante [(sort)].',
            stickyHeader:
              'Fija la fila de encabezado en la parte superior de la tabla cuando el contenido se desplaza.',
            striped:
              'Aplica un sombreado de fondo alternado a las filas pares e impares.',
            trackBy:
              'Clave de propiedad de fila usada por la detección de cambios de Angular para identificar filas de forma eficiente.',
            sorted:
              'Se emite cada vez que la columna o la dirección de orden cambia mediante un clic en el encabezado.',
          },
          'radio-group': {
            ariaLabel:
              'Etiqueta accesible para el grupo cuando no se renderiza ninguna etiqueta visible.',
            ariaLabelledby:
              'Identificadores de los elementos cuyo texto nombra el campo, como una etiqueta fuera del componente, reenviados al atributo nativo aria-labelledby.',
            disabled: 'Deshabilita todas las opciones de radio del grupo.',
            readonly:
              'Mantiene el control enfocable y anunciado mientras bloquea los cambios, a diferencia de disabled.',
            errorMsg:
              'Mensaje de error mostrado bajo el grupo, que sustituye la ayuda y marca el campo como no válido.',
            hint: 'Texto de ayuda mostrado bajo el grupo, oculto cuando hay un error.',
            id: 'id aplicado al elemento del grupo y al for de su etiqueta, generado automáticamente si se omite.',
            labelIcon:
              'Componente de icono opcional que se muestra antes del texto de la etiqueta.',
            label: 'Etiqueta de texto mostrada encima del grupo.',
            name: 'Atributo name compartido aplicado a todas las entradas de radio del grupo, generado automáticamente si se omite.',
            orientation:
              'Dirección de disposición de las opciones de radio dentro del grupo.',
            required: 'Marca el grupo como obligatorio.',
            optional:
              'Añade una nota atenuada «(opcional)» tras la etiqueta, salvo que también se establezca required.',
            size: 'Tamaño visual aplicado a todas las opciones de radio del grupo.',
            value:
              'Valor actualmente seleccionado, vinculable en dos sentidos mediante [(value)].',
            changed:
              'Se emite con el nuevo valor cuando el usuario selecciona una opción.',
            select: 'Selecciona mediante programación la opción con el valor indicado.',
          },
          segmented: {
            ariaLabel:
              'Etiqueta accesible para el control cuando no se muestra ninguna etiqueta visible.',
            ariaLabelledby:
              'Identificadores de los elementos cuyo texto nombra el campo, como una etiqueta fuera del componente, reenviados al atributo nativo aria-labelledby.',
            disabled: 'Deshabilita el control segmentado.',
            readonly:
              'Mantiene el control enfocable y anunciado mientras bloquea los cambios, a diferencia de disabled.',
            errorMsg:
              'Mensaje de error mostrado bajo el campo, que sustituye la ayuda y marca el campo como no válido.',
            fullWidth: 'Estira el control para ocupar el ancho de su contenedor.',
            hint: 'Texto de ayuda mostrado bajo el campo, oculto cuando hay un error.',
            id: 'id aplicado al control y al for de la etiqueta, generado automáticamente si se omite.',
            labelIcon:
              'Componente de icono opcional que se muestra antes del texto de la etiqueta.',
            label: 'Etiqueta de texto mostrada encima del control.',
            options:
              'Array de opciones renderizadas como botones de alternancia en el control.',
            required: 'Marca el campo como obligatorio.',
            optional:
              'Añade una nota atenuada «(opcional)» tras la etiqueta, salvo que también se establezca required.',
            size: 'Tamaño visual del control segmentado.',
            value:
              'Valor de la opción seleccionada actualmente, vinculable en dos sentidos mediante [(value)].',
            changed:
              'Se emite con el nuevo valor cuando el usuario selecciona una opción diferente.',
            select: 'Selecciona la opción indicada mediante programación.',
          },
          tree: {
            loadChildren:
              'Se emite al expandir un nodo con hasChildren pero aún sin children, para que la aplicación los obtenga.',
            multiple:
              'Permite seleccionar varios nodos a la vez, de la forma que indica selectionStyle.',
            selectionStyle:
              'Cómo se selecciona en un árbol multiple: checkbox da a cada nodo una casilla, y una rama representa todo lo que contiene; highlight selecciona filas como un gestor de archivos, con Ctrl, Cmd y Mayús.',
            selectedIds:
              'Ids de los nodos marcados de un árbol multiple, con enlace bidireccional mediante [(selectedIds)].',
            ariaLabel: 'Etiqueta accesible para el widget de árbol.',
            ariaLabelledby:
              'Identificadores de los elementos cuyo texto nombra el campo, como una etiqueta fuera del componente, reenviados al atributo nativo aria-labelledby.',
            disabled: 'Deshabilita todos los nodos del árbol.',
            errorMsg:
              'Mensaje de error mostrado bajo el campo, que sustituye la ayuda y marca el campo como no válido.',
            expandedIds:
              'Ids de los nodos rama actualmente expandidos, vinculables en dos sentidos mediante [(expandedIds)].',
            hint: 'Texto de ayuda mostrado bajo el campo, oculto cuando hay un error.',
            id: 'id aplicado al control y al for de la etiqueta, generado automáticamente si se omite.',
            label: 'Etiqueta de texto mostrada encima del control.',
            labelIcon:
              'Componente de icono opcional que se muestra antes del texto de la etiqueta.',
            nodes: 'Array de objetos de datos de nodos de árbol que define la jerarquía.',
            optional:
              'Añade una nota atenuada «(opcional)» tras la etiqueta, salvo que también se establezca required.',
            readonly:
              'Mantiene el control enfocable y anunciado mientras bloquea los cambios, a diferencia de disabled.',
            required: 'Marca el campo como obligatorio.',
            selectedId:
              'Id del nodo actualmente seleccionado, vinculable en dos sentidos mediante [(selectedId)].',
            size: 'Tamaño visual del árbol, que escala el texto y el espaciado proporcionalmente.',
            nodeClick:
              'Se emite con los datos del nodo cuando el usuario selecciona un nodo.',
          },
          step: {
            completed: 'Marca el paso como completado, actualizando su indicador visual.',
            disabled: 'Impide que el paso sea activado.',
            errorMsg:
              'Mensaje que indica qué hay que corregir en el paso, mostrado bajo su etiqueta y anunciado; mientras esté definido, el paso muestra un icono de error.',
            id: 'id aplicado al panel del paso y a su pestaña, generado automáticamente si se omite.',
            label: 'Etiqueta de texto mostrada en el indicador del paso.',
            optional:
              'Marca el paso como opcional, mostrado como ayuda bajo la etiqueta del paso.',
          },
          stepper: {
            activeStep:
              'Índice de base cero del paso activo, vinculable en dos sentidos mediante [(activeStep)].',
            disabled: 'Deshabilita el stepper completo y toda la navegación entre pasos.',
            id: 'id aplicado al elemento contenedor del stepper, generado automáticamente si se omite.',
            linear:
              'Requiere que cada paso no opcional esté marcado como completado antes de poder avanzar.',
            orientation:
              'Eje en el que se disponen los pasos; apílalos verticalmente donde no quepa una fila.',
            size: 'Tamaño visual del stepper, escalando los indicadores y las etiquetas de pasos juntos.',
            changed:
              'Se emite con el nuevo índice del paso activo cuando el usuario navega a un paso diferente.',
            canNavigateTo:
              'Devuelve si el paso en el índice dado es accesible desde el estado actual.',
            indexOf: 'Devuelve el índice del paso dado, o -1 si no está registrado.',
            selectStep: 'Activa el paso en el índice dado si es accesible.',
          },
          'transfer-list': {
            ariaLabelledby:
              'Identificadores de los elementos cuyo texto nombra el campo, como una etiqueta fuera del componente, reenviados al atributo nativo aria-labelledby.',
            disabled:
              'Deshabilita toda la lista de transferencia y todos los controles de movimiento.',
            errorMsg:
              'Mensaje de error mostrado bajo el campo, que sustituye la ayuda y marca el campo como no válido.',
            headingLevel:
              'Nivel de encabezado usado para los encabezados de ambos paneles de modo que encajen en el esquema del documento circundante.',
            hint: 'Texto de ayuda mostrado bajo el campo, oculto cuando hay un error.',
            id: 'id aplicado al control y al for de la etiqueta, generado automáticamente si se omite.',
            items:
              'Conjunto completo de elementos disponibles en ambos paneles, identificados por id.',
            label: 'Etiqueta de texto mostrada encima del control.',
            labelIcon:
              'Componente de icono opcional que se muestra antes del texto de la etiqueta.',
            optional:
              'Añade una nota atenuada «(opcional)» tras la etiqueta, salvo que también se establezca required.',
            readonly:
              'Mantiene el control enfocable y anunciado mientras bloquea los cambios, a diferencia de disabled.',
            required: 'Marca el campo como obligatorio.',
            selectedIds:
              'Ids de los elementos que están actualmente en el panel de destino (derecho), vinculables en dos sentidos mediante [(selectedIds)].',
            size: 'Tamaño visual de la lista de transferencia.',
            sourceLabel:
              'Encabezado mostrado sobre el panel de origen (izquierdo), con retroceso al valor predeterminado de la configuración regional activa.',
            targetLabel:
              'Encabezado mostrado sobre el panel de destino (derecho), con retroceso al valor predeterminado de la configuración regional activa.',
          },
          'virtual-list': {
            itemHeight:
              'Altura en píxeles de cada fila o, con variableHeight, una típica para las filas aún no vistas.',
            variableHeight:
              'Permite que cada fila sea tan alta como su contenido; las filas se miden al aparecer.',
            items:
              'Array completo de elementos de datos a renderizar; solo la porción visible está montada en cada momento.',
            overscan:
              'Número de filas adicionales renderizadas por encima y por debajo de la ventana visible para reducir los bordes en blanco durante el desplazamiento rápido.',
            viewportHeight: 'Altura en píxeles del área de desplazamiento visible.',
            scrollIndexChange:
              'Se emite con el índice de la primera fila visible en la parte superior del área de desplazamiento cada vez que el usuario hace scroll.',
            scrollToIndex:
              'Desplaza el área visible para que la fila en el índice dado aparezca en la parte superior, limitado a los extremos de la lista.',
          },
          'field-label': {
            forId:
              'id del control asociado; renderiza un <label for> cuando está definido, de lo contrario un <span>.',
            help: 'Ayuda que se muestra con un botón de información junto a la etiqueta y se anuncia al mostrarse, como texto sin formato o como plantilla.',
            icon: 'Componente de icono opcional que se muestra antes del texto de la etiqueta.',
            labelId:
              'id aplicado al elemento de etiqueta renderizado para que los controles puedan referenciarlo mediante aria-labelledby.',
            required: 'Muestra un indicador de campo obligatorio en la etiqueta.',
            optional:
              'Añade una nota atenuada «(opcional)» tras la etiqueta, salvo que también se establezca required.',
            text: 'Texto de la etiqueta renderizado dentro del elemento de etiqueta.',
          },
          'field-messages': {
            error:
              'Mensaje de error a mostrar; cuando está definido, la ayuda se oculta y el mensaje se anuncia como una alerta.',
            hint: 'Texto de ayuda mostrado bajo el campo cuando no hay ningún error.',
            id: 'id base usado para derivar los ids ARIA de los elementos de error y ayuda.',
          },
          dialog: {
            closeRequested:
              'Se emite con manualClose cada vez que se pide cerrar, sin cerrar el diálogo.',
            manualClose:
              'Notifica cada cierre mediante closeRequested y mantiene el diálogo abierto hasta que open sea false.',
            modal:
              'Muestra el diálogo como modal con telón de fondo; con false flota de forma no modal y la página detrás sigue siendo desplazable e interactiva.',
            closeDisabled:
              'Desactiva el botón de cierre integrado, por ejemplo mientras se guarda.',
            ariaLabel:
              'Etiqueta accesible para el diálogo cuando su ranura de cabecera no contiene un título visible.',
            closeOnBackdrop:
              'Cierra el diálogo cuando el usuario hace clic en el área de fondo fuera del panel.',
            closeOnEscape: 'Cierra el diálogo cuando el usuario pulsa Escape.',
            id: 'id aplicado al elemento dialog nativo, generado automáticamente si se omite.',
            open: 'Indica si el diálogo se muestra, vinculable en dos sentidos mediante [(open)].',
            showClose: 'Muestra el botón de cierre en la cabecera del diálogo.',
            width: 'Preajuste de ancho para el panel del diálogo.',
            closed:
              'Se emite cuando el diálogo se cierra, independientemente de si lo cerró el usuario o mediante código.',
            opened:
              'Se emite una vez que el diálogo se ha mostrado mediante showModal().',
            'DialogService.open':
              'Renderiza un componente como diálogo y devuelve su DialogRef, cuyo result se resuelve con el valor con el que se cierra el diálogo, o con undefined si se descarta. Acepta valores de entrada y un injector.',
            'DialogService.confirm':
              'Hace una pregunta de sí o no en un diálogo ya preparado y se resuelve con true si se confirma, o con false si se cancela o se descarta. Acepta un título, un mensaje, textos para los botones, una variante danger y un ancho.',
            'DialogService.closeAll':
              'Cierra todos los diálogos de la señal dialogs, del más reciente al más antiguo, y resuelve cada result con undefined.',
          },

          'toggle-chip': {
            ariaDescribedby:
              'Identificador de un elemento que describe lo que activa el chip, anunciado junto con su nombre.',
            ariaLabel:
              'Etiqueta accesible para un chip cuyo contenido no tiene texto visible.',
            changed:
              'Se emite con el nuevo estado cada vez que el usuario alterna el chip.',
            disabled: 'Deshabilita el chip y bloquea su alternancia.',
            icon: 'Componente de icono opcional que se muestra antes del texto de la etiqueta.',
            selected:
              'Indica si el chip está activado, vinculable en dos sentidos mediante [(selected)].',
            size: 'Tamaño visual del chip.',
          },
        },
        direction: 'Dirección',
        knobDefaults: {
          'table-of-contents': {
            heading: 'En esta página',
          },
          'sortable-list': {
            label: 'Plan del día',
            hint: 'Pon primero lo más importante.',
          },
          'tag-input': {
            label: 'Ingredientes',
            placeholder: 'Escribe uno y pulsa Intro',
            hint: 'Separa varios con comas.',
          },
          lightbox: {
            ariaLabel: 'Fotos de viaje',
          },
          calendar: {
            label: 'Eventos del barrio',
          },
          carousel: {
            ariaLabel: 'Paseos de fin de semana',
          },
          autocomplete: {
            label: 'Raza de perro',
            placeholder: 'Empieza a escribir…',
            firstGroupLabel: 'Usados recientemente',
            secondGroupLabel: 'Todo lo demás',
          },
          'avatar-group': {
            ariaLabel: 'Miembros del equipo',
          },
          avatar: {
            alt: 'Avatar del usuario',
          },
          button: {
            label: 'Púlsame',
          },
          card: {
            headerText: 'Título de la tarjeta',
            bodyText:
              'Este es el contenido del cuerpo de la tarjeta. Puede contener cualquier texto o elemento.',
            footerText: 'Pie',
          },
          checkbox: {
            label: 'Aceptar términos y condiciones',
          },
          'code-input': {
            label: 'Código de verificación',
          },
          'color-picker': {
            label: 'Color',
            placeholder: 'Elige un color…',
          },
          'command-palette': {
            placeholder: 'Escribe un comando o busca…',
            emptyMessage: 'No hay comandos coincidentes',
          },
          'date-picker': {
            label: 'Fecha de la cita',
          },
          'date-time-picker': {
            label: 'Ensayo',
            placeholder: 'Seleccionar fecha y hora…',
          },
          divider: {
            label: 'O',
          },
          dropdown: {
            label: 'Fruta',
            placeholder: 'Selecciona una fruta…',
            firstGroupLabel: 'Usados recientemente',
            secondGroupLabel: 'Todo lo demás',
          },
          'empty-state': {
            title: 'Aún no hay elementos',
            description: 'Empieza creando tu primer elemento.',
          },
          'file-uploader': {
            label: 'Adjuntos',
          },
          'form-field': {
            label: 'Correo electrónico',
            hint: 'Solo lo usamos para contactarte',
          },
          input: {
            label: 'Etiqueta',
            placeholder: 'Introduce texto…',
          },
          menu: {
            ariaLabel: 'Menú de acciones',
          },
          'multi-select': {
            label: 'Frutas',
            placeholder: 'Seleccionar…',
            firstGroupLabel: 'Usados recientemente',
            secondGroupLabel: 'Todo lo demás',
          },
          'number-input': {
            label: 'Valor',
          },
          'progress-bar': {
            label: 'Subiendo archivos',
          },
          radio: {
            label: 'Fruta',
          },
          'range-slider': {
            label: 'Rango de precios',
          },
          rating: {
            label: 'Valora tu experiencia',
          },
          segmented: {
            label: 'Ver',
          },
          slider: {
            label: 'Volumen',
          },
          spinner: {
            label: 'Cargando',
          },
          stat: {
            label: 'Pasos hoy',
            caption: 'respecto a ayer',
          },
          switch: {
            label: 'Actívame',
          },
          tag: {
            removeLabel: 'Quitar etiqueta',
          },
          textarea: {
            label: 'Mensaje',
            placeholder: 'Introduce tu mensaje…',
          },
          'time-picker': {
            label: 'Hora',
            placeholder: 'Selecciona la hora…',
          },
          'toggle-chip': { label: 'Modo oscuro' },
          tooltip: {
            eaTooltip:
              'Las descripciones emergentes añaden contexto al pasar el cursor o enfocar',
          },
          'transfer-list': {
            label: 'Roles',
          },
          tree: {
            label: 'Árbol de archivos',
          },
        },
      },
      sharedOptions: {
        fruitOptions: [
          { value: 'apple', label: 'Manzana' },
          { value: 'banana', label: 'Plátano' },
          { value: 'cherry', label: 'Cereza' },
          { value: 'date', label: 'Dátil' },
        ],
        appleDescription: 'Crujiente y dulce',
        bananaDescription: 'Suave y madura',
        viewOptions: [
          { value: 'day', label: 'Día' },
          { value: 'week', label: 'Semana' },
          { value: 'month', label: 'Mes' },
        ],
        themeOptions: [
          { value: 'light', label: 'Claro' },
          { value: 'dark', label: 'Oscuro' },
        ],
        monthOptions: [
          { value: 'jan', label: 'Enero' },
          { value: 'feb', label: 'Febrero' },
          { value: 'mar', label: 'Marzo' },
          { value: 'apr', label: 'Abril' },
          { value: 'may', label: 'Mayo' },
          { value: 'jun', label: 'Junio' },
          { value: 'jul', label: 'Julio' },
          { value: 'aug', label: 'Agosto' },
          { value: 'sep', label: 'Septiembre' },
          { value: 'oct', label: 'Octubre' },
          { value: 'nov', label: 'Noviembre' },
          { value: 'dec', label: 'Diciembre' },
        ],
        breadcrumbHome: 'Inicio',
        breadcrumbProducts: 'Productos',
        breadcrumbElectronics: 'Electrónica',
        breadcrumbComputers: 'Ordenadores',
        breadcrumbLaptops: 'Portátiles',
        breadcrumbMacBookPro: 'MacBook Pro',
        breadcrumbDashboard: 'Panel',
        breadcrumbSettings: 'Ajustes',
        typedPlaceholderHints: [
          'Cuéntenos sobre su proyecto…',
          '¿En qué podemos ayudarle?',
          'Comparta un enlace a un diseño que le guste…',
        ],
      },
    },
  },
};
