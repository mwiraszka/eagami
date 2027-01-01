import type { WebMessages } from '../web-messages.types';

export const de: WebMessages = {
  common: {
    skipToContent: 'Zum Hauptinhalt springen',
    brandHome: 'Eagami Startseite',
    primaryNavLabel: 'Hauptmenü',
    themeToggleTooltip: 'Design umschalten',
    themeToggleLabel: next =>
      `In den ${next === 'light' ? 'hellen' : 'dunklen'} Modus wechseln`,
    localeMenuLabel: 'Sprache',
    localeMenuTooltip: 'Sprache ändern',
    activeLocale: label => `Aktuelle Sprache: ${label}`,
    footer: {
      copyright: year => `© ${year} Eagami.`,
      allRightsReserved: 'Alle Rechte vorbehalten.',
      navLabel: 'Fußzeile',
      siteHeading: 'Über',
      libraryHeading: 'Eagami UI',
      guidesHeading: 'Anleitungen',
      integrationsHeading: 'Integrationen',
      resourcesHeading: 'Ressourcen',
      legalHeading: 'Rechtliches',
      homeLink: 'Startseite',
      contactLink: 'Kontakt',
      sourceCodeLink: 'Quellcode',
      npmLink: 'npm',
    },
    codeSnippet: {
      copyLabel: 'In die Zwischenablage kopieren',
      label: 'Codebeispiel',
    },
    copyLinkLabel: 'URL-Link zu diesem Abschnitt abrufen',
  },
  home: {
    metaTitle: 'Eagami',
    metaDescription:
      'Elegantes Webdesign und Zuhause von Eagami UI: eine leichtgewichtige, barrierefreie Angular-Komponentenbibliothek.',
    hero: {
      tagline: 'elegantes Webdesign.',
      ctaPrimary: 'Kontakt aufnehmen',
      scrollHint: 'Zu den Leistungen scrollen',
    },
    services: {
      title: 'Bausteine',
      heading: 'Maßgeschneiderte, voll ausgestattete Websites',
      lede: 'Jede Website wird von Grund auf gestaltet und entwickelt. Wählen Sie Ihre Funktionen und sehen Sie zu, wie sie zum Leben erwacht.',
      features: [
        {
          id: 'accounts',
          title: 'Benutzerkonten',
          hint: 'Anmeldung, Registrierung und Admin-Dashboard',
        },
        {
          id: 'payments',
          title: 'Zahlungen',
          hint: 'Checkout und wiederkehrende Abrechnung',
        },
        { id: 'bookings', title: 'Buchungen', hint: 'Termine und Beratungen' },
        { id: 'events', title: 'Eventkalender', hint: 'Kommende Termine und Details' },
        {
          id: 'gallery',
          title: 'Fotogalerien',
          hint: 'Alben, die überall gut aussehen',
        },
        { id: 'reviews', title: 'Rezensionen', hint: 'Bewertungen echter Kunden' },
        { id: 'search', title: 'Suche', hint: 'Alles auf der Website finden' },
        {
          id: 'cms',
          title: 'Inhaltspflege',
          hint: 'Seiten ohne Entwickler aktualisieren',
        },
        {
          id: 'languages',
          title: 'Mehrsprachig',
          hint: 'Jede Sprache, automatisch erkannt',
        },
        { id: 'theming', title: 'Themes', hint: 'Dunkelmodus und eigene Farben' },
        {
          id: 'analytics',
          title: 'Analytics',
          hint: 'Traffic-Quellen und eigene Events',
        },
        { id: 'email', title: 'E-Mail', hint: 'Belege und Benachrichtigungen' },
        { id: 'chat', title: 'Live-Chat', hint: 'Besuchern in Echtzeit antworten' },
        {
          id: 'maps',
          title: 'Karten und Standort',
          hint: 'Anfahrt und Öffnungszeiten',
        },
        {
          id: 'pwa',
          title: 'Installierbare App',
          hint: 'Auf dem Startbildschirm, auch offline',
        },
      ],
      showMore: 'Mehr anzeigen',
      showFewer: 'Weniger anzeigen',
      uiNote: {
        before: 'Alle Projekte basieren auf',
        link: 'Eagami UI',
        after:
          ', einer hauseigenen Komponentenbibliothek, für eine konsistente und moderne visuelle Sprache auf der gesamten Website.',
      },
      demo: {
        brand: 'Ihr Unternehmen',
        nav: ['Produkte', 'Über uns'],
        greeting: 'Hallo.',
        tagline: 'Willkommen auf Ihrer neuen Website.',
        product: 'Ihr Produkt',
        price: '32 $',
        addToCart: 'In den Warenkorb',
        pay: '32,00 $ bezahlen',
        checkoutNote: 'Sichere Zahlung per Karte oder Wallet',
        welcome: 'Willkommen zurück, Sam',
        orders: '2 Bestellungen unterwegs',
        visitors: 'Besucher diese Woche',
        aboutLabel: 'Über uns',
        aboutTitle: 'Unsere Geschichte',
        receiptSent: 'Beleg an sam@example.com gesendet',
        install: 'Installieren',
        search: 'Suchen',
        edit: 'Bearbeiten',
        chatGreeting: 'Hallo! Wie können wir helfen?',
        bookTitle: 'Termin buchen',
        book: 'Buchen',
        eventsTitle: 'Kommende Events',
        events: ['Tag der offenen Tür', 'Praxis-Workshop', 'Sommer-Launch'],
        galleryTitle: 'Galerie',
        mapTitle: 'So finden Sie uns',
        mapHours: 'Heute geöffnet, 9 bis 17 Uhr',
      },
    },
    process: {
      title: 'Der Ablauf',
      heading: 'An Ihrer Seite, von Anfang bis Ende',
      websiteGroup: 'Entwicklung',
      maintenanceGroup: 'Wartung',
      steps: [
        {
          title: 'Domain und Hosting',
          description: 'Registriert, eingerichtet und für immer Ihr Eigentum.',
        },
        { title: 'Marke und Design', description: 'Logo, Farbpalette und jedes Layout.' },
        { title: 'Umsetzung', description: 'Schnell, barrierefrei und responsiv.' },
        { title: 'Launch', description: 'Unbegrenzte Überarbeitungen bis zum Launch.' },
        {
          title: 'Laufende Betreuung',
          description: 'Hosting, Updates, Änderungen und Analytics, jeden Monat.',
        },
      ],
    },
    projects: {
      title: 'Veröffentlicht',
      heading: 'eagami in freier Wildbahn',
      lede: 'Live-Websites und Apps, die wir entworfen und gebaut haben und bis heute betreuen.',
      visit: domain => `${domain} besuchen`,
      recordingLabel: project => `Bildschirmaufnahme von ${project}`,
      tags: {
        stripe: 'Stripe-Abos',
        affiliates: 'Affiliate-Tracking',
        songRecognition: 'Songerkennung',
        audioAnalysis: 'Audioanalyse',
        playableChords: 'Spielbare Akkorde',
        midiExport: 'MIDI-Export',
        cms: 'Inhaltseditor',
        spreadsheetImports: 'Tabellenimporte',
        gameReplays: 'Partiewiedergabe',
        avatarUploads: 'Avatar-Uploads',
        events: 'Eventkalender',
        accounts: 'Benutzerkonten',
        emailAlerts: 'E-Mail-Alerts',
        friendRequests: 'Freundschaftsanfragen',
        tapToCall: 'Anruf per Fingertipp',
        analytics: 'Analytics ohne Cookies',
        charts: 'Interaktive Diagramme',
        search: 'Suche',
        richResults: 'Erweiterte Suchergebnisse',
        darkMode: 'Dunkelmodus',
        installable: 'Installierbare App',
        sectionMenus: 'Abschnittsmenüs',
        ticketSales: 'Ticketverkauf',
        qrCheckIn: 'QR-Check-in',
        venueMaps: 'Lagepläne',
        bilingual: 'Zweisprachig',
      },
      features: 'Features',
      stories: [
        {
          id: 'wawasocial',
          description:
            'Veranstaltet verschiedenste gesellige Events in Warschau, darunter Singleabende, Brettspielabende und Mixer für Expats.',
        },
        {
          id: 'chordbomb',
          description:
            'Erkennt den Song, der gerade um Sie herum läuft, und ermittelt seine Akkordfolge.',
        },
        {
          id: 'londonchess',
          description:
            'Ein Treffpunkt für den London Chess Club und Schachveranstaltungen in London, ON.',
        },
        {
          id: 'brewskibets',
          description:
            'Ein Tracker für lockere Wetten unter Freunden, beglichen in Bier.',
        },
        {
          id: 'circaesthetics',
          description:
            'Klinik für kosmetische interventionelle Radiologie mit Sitz in London, ON.',
        },
      ],
    },
    contact: {
      title: 'Ein Projekt im Kopf?',
      lede: 'Legen wir los!',
      success: 'Danke für die Nachricht. Sie erhalten bald eine Antwort.',
      nameLabel: 'Name',
      namePlaceholder: 'Ihr Name',
      emailLabel: 'E-Mail',
      emailPlaceholder: 'sie@beispiel.com',
      emailInvalid: 'Bitte geben Sie eine gültige E-Mail-Adresse ein',
      messageLabel: 'Nachricht',
      placeholderHints: [
        'Hallo! Ich arbeite an einem Nebenprojekt und könnte Hilfe beim Frontend gebrauchen...',
        'Wir suchen jemanden, der eine Website für unser kleines Unternehmen erstellt...',
        'Eine kurze Frage zur Komponentenbibliothek, bevor ich loslege...',
      ],
      submit: 'Nachricht senden',
      sentToast: 'Nachricht gesendet',
      errorMessage:
        'Entschuldigung, etwas ist schiefgelaufen. Bitte schreiben Sie direkt an info@eagami.com.',
    },
  },
  privacy: {
    metaTitle: 'Datenschutzerklärung | Eagami',
    metaDescription: 'Was eagami.com erfasst und was nicht.',
    title: 'Datenschutzerklärung',
    lastUpdated: date => `Zuletzt aktualisiert: ${date}`,
    languageNote:
      'Diese Erklärung wird ausschließlich auf Englisch gepflegt. Übersetzte Fassungen dienen nur der besseren Verständlichkeit.',
  },
  terms: {
    metaTitle: 'Nutzungsbedingungen | Eagami',
    metaDescription:
      'Bedingungen für die Nutzung von eagami.com und der Eagami UI Komponentenbibliothek.',
    title: 'Nutzungsbedingungen',
    lastUpdated: date => `Zuletzt aktualisiert: ${date}`,
    languageNote:
      'Diese Bedingungen werden ausschließlich auf Englisch gepflegt. Übersetzte Fassungen dienen nur der besseren Verständlichkeit.',
  },
  notFound: {
    metaTitle: 'Seite nicht gefunden | Eagami',
    metaDescription: 'Seite nicht gefunden.',
    eyebrow: '404',
    title: 'Seite nicht gefunden',
    lede: 'Die gesuchte Seite existiert nicht oder wurde verschoben.',
    cta: 'Zurück zur Startseite',
  },
  ui: {
    changelog: {
      title: 'Änderungsprotokoll',
      metaTitle: 'Änderungsprotokoll | Eagami UI',
      metaDescription: 'Versionsverlauf der Eagami UI Angular-Komponentenbibliothek.',
      lede: (pkg, version, history) =>
        `Nachfolgend finden Sie alle wichtigen Änderungen an der ${pkg}-Bibliothek seit Version ${version}. Den vollständigen Verlauf zeigt ${history}.`,
      historyInline: 'CHANGELOG.md auf GitHub',
      migrationGuide: 'Migrationsleitfaden',
    },
    shell: {
      changelog: 'Änderungsprotokoll',
      sidebarLabel: 'Dokumentations-Seitenleiste',
      menu: 'Dokumentationsmenü',
      navLabel: 'Dokumentation',
      overview: 'Überblick',
      setup: 'Einrichtung',
      designTokens: 'Design-Tokens',
      themeBuilder: 'Theme-Builder',
      icons: 'Symbole',
      i18n: 'Internationalisierung',
      accessibility: 'Barrierefreiheit',
      components: 'Komponenten',
    },
    index: {
      metaTitle: 'Eagami UI',
      metaDescription:
        'Leichtgewichtige, barrierefreie Angular-Komponentenbibliothek auf Basis von CSS-Custom-Properties.',
      title: 'Überblick',
      ledeBefore:
        'ist eine leichtgewichtige, barrierefreie Angular-Komponentenbibliothek.',
      ledeAfter:
        'Sinnvolle Standardeinstellungen von Haus aus, mit einem vollständig anpassbaren Design für jede Marke.',
      principlesHeading: 'Designprinzipien',
      principles: [
        {
          title: 'Barrierefrei',
          body: 'Tastaturnavigation, Fokusverwaltung, Screenreader-Unterstützung und Reduced-Motion-Handling sind in jede Komponente eingebaut.',
        },
        {
          title: 'Leichtgewichtig',
          body: 'Jede Komponente wird unabhängig importiert und das Bundle liefert nur das aus, was Sie verwenden.',
        },
        {
          title: 'Anpassbar',
          body: 'Vollständig anpassbar mit Design-Tokens bei gleichbleibend einheitlichem Erscheinungsbild auf jeder Seite. Helle und dunkle Varianten werden zusammen ausgeliefert und richten sich standardmäßig nach der Systemeinstellung des Nutzers.',
        },
        {
          title: 'Lokalisiert',
          body: 'Integrierter Komponententext wird in allen unterstützten Sprachen ausgeliefert.',
        },
        {
          title: 'Modern',
          body: 'Regelmäßig aktualisiert mit den neuesten Angular-Funktionen und modernen Webstandards.',
        },
        {
          title: 'Offen',
          body: 'Jede Komponente ist reines Angular und CSS ohne Anbieterbindung, sodass der Quellcode wie jeder andere Code in Ihrem Projekt gelesen, kopiert oder verändert werden kann.',
        },
      ],
      showcase: {
        button: 'Drück mich',
        toggle: 'Schalt mich um',
        tick: 'Hak mich an',
        tag: 'Etikett',
        badge: 'Abzeichen',
        tooltip: 'Zusätzliche Informationen in einem Tooltip angezeigt',
        exploreMore: '...weitere Komponenten entdecken',
        list: 'Liste',
        grid: 'Raster',
        table: 'Tabelle',
        radioThis: 'Dies',
        radioThat: 'Das',
        option1: 'Option 1',
        option2: 'Option 2',
        option3: 'Option 3',
        toastButton: 'Schaltfläche gedrückt',
        toastToggleOn: 'Schalter eingeschaltet',
        toastToggleOff: 'Schalter ausgeschaltet',
        toastTickOn: 'Kontrollkästchen aktiviert',
        toastTickOff: 'Kontrollkästchen deaktiviert',
        ariaView: 'Demo-Ansicht',
        ariaSlider: 'Demo-Schieberegler',
        ariaRating: 'Demo-Bewertung',
        ariaLayout: 'Demo-Layout',
        ariaColor: 'Demo-Farbe',
        ariaSelect: 'Demo-Auswahl',
        ariaDate: 'Demo-Datum',
        ariaMultiSelect: 'Demo-Mehrfachauswahl',
        msMusic: 'Musik',
        msTravel: 'Reisen',
        msFood: 'Essen',
      },
      theme: {
        heading: 'Machen Sie es zu Ihrem Eigenen',
        ledeBefore: '',
        ledeLink: 'Design-Tokens',
        ledeAfter:
          ' verleihen jedem Eagami-Projekt seine unverwechselbare Persönlichkeit: anpassbare Farben, Schriften, Abstände, Ecken, Schatten und Bewegung, die auf die ganze Website oder App angewendet werden. Passen Sie unten ein paar an und sehen Sie, wie sie die Komponenten beeinflussen.',
        brandColor: 'Markenfarbe',
        radius: 'Eckenradius',
        font: 'Schriftart',
        fontDefault: '(Standard)',
        reset: 'Zurücksetzen',
      },
      comparison: {
        heading: 'Im Vergleich',
        lede: 'Die Entscheidungen, die die tägliche Arbeit mit einer Angular-Komponentenbibliothek prägen, im direkten Vergleich.',
        featureColumn: 'Merkmal',
        rows: [
          {
            feature: 'Styling-Modell',
            eagami: 'CSS Custom Properties',
            material: 'Sass und Material-3-Tokens',
            primeng: 'Design-Tokens und Theme-Presets',
            spartan: 'Tailwind CSS, in die App kopiert',
          },
          {
            feature: 'Integrierte Übersetzungen',
            eagami: '15 Sprachen, zur Laufzeit umschaltbar',
            material: 'Selbst bereitstellen',
            primeng: 'Selbst bereitstellen',
            spartan: 'Selbst bereitstellen',
          },
          {
            feature: 'Erfordert ein CSS-Framework',
            eagami: 'Nein',
            material: 'Nein',
            primeng: 'Nein',
            spartan: 'Tailwind CSS',
          },
          {
            feature: 'Abhängigkeiten über Angular hinaus',
            eagami: 'Keine',
            material: 'Angular CDK',
            primeng: 'Angular CDK und PrimeUIX-Pakete',
            spartan: 'Angular CDK, Tailwind CSS und Hilfspakete',
          },
        ],
      },
    },
    setup: {
      metaTitle: 'Einrichtung | Eagami UI',
      metaDescription:
        'Installieren Sie @eagami/ui, binden Sie das globale Stylesheet sowie die Schriften ein und laden Sie Tabs neu, die über ein Deployment hinweg offen bleiben.',
      title: 'Einrichtung',
      ngAddLabel: 'Alles mit einem Befehl installieren und konfigurieren:',
      manualLabel: 'Oder manuell einrichten:',
      installLabel: 'Das Paket installieren:',
      or: 'oder',
      stylesheetLabel: {
        before: 'Fügen Sie das globale Stylesheet hinzu in',
        after: ':',
      },
      fontsLabel: {
        before: 'Laden Sie die Schriften in',
        after: ':',
      },
      reloadLabel: {
        before:
          'Registrieren Sie das Neuladen für Tabs, die über ein Deployment hinweg offen bleiben, in',
        after: ':',
      },
      firstComponentHeading: 'Ihre erste Komponente',
      formsHeading: 'Formulare',
      formsBody:
        'Formularkomponenten funktionieren mit Signal-, reaktiven und Template-gesteuerten Formularen. In einem Signal-Formular richten sich Pflichtmarkierung, deaktivierter Zustand, Grenzwerte und Fehlermeldungen nach dem Feld.',
    },
    integrations: {
      heading: 'Über Angular hinaus',
      intro:
        'Die Design-Tokens von Eagami sind Framework-unabhängig. Kopieren Sie einen eigenständigen Integrationsleitfaden in ein Projekt ohne Angular oder nutzen Sie den maschinenlesbaren Token-Export direkt.',
      reactLink: 'React-Integrationsleitfaden',
      flutterLink: 'Flutter-Integrationsleitfaden',
      tokensLink: 'Design-Tokens als JSON',
    },
    themeBuilder: {
      metaTitle: 'Theme-Builder | Eagami UI',
      metaDescription:
        'Generieren Sie aus Ihren Markenfarben eine WCAG-geprüfte Palette für den hellen und dunklen Modus und kopieren Sie dann die Provider-Konfiguration oder das CSS.',
      title: 'Theme-Builder',
      lede: 'Wählen Sie Ihre Markenfarben, und Eagami UI leitet daraus eine vollständige 50–900-Skala im OKLCH-Raum ab, prüft sie im hellen und dunklen Modus auf WCAG-Kontrast und liefert Ihnen die <code>provideEagamiUi()</code>-Konfiguration zum direkten Einsetzen.',
      primaryLabel: 'Primärfarbe',
      secondaryLabel: 'Sekundärfarbe',
      focusLabel: 'Fokusfarbe',
      focusHint: 'Optional. Leer lassen, um den Fokus in der Primärfarbe anzuzeigen.',
      contrastPass: 'Erfüllt den WCAG 2.2 AA-Kontrast im hellen und dunklen Modus',
      contrastFailIntro:
        'Einige Kombinationen liegen unter der WCAG AA-Kontrastschwelle:',
      previewHeading: 'Vorschau',
      previewButton: 'Loslegen',
      previewSwitch: 'Benachrichtigungen',
      previewTimeline1: 'Konto',
      previewTimeline2: 'Profil',
      previewTimeline3: 'Fertig',
      previewNavOverview: 'Übersicht',
      previewNavEvents: 'Veranstaltungen',
      previewNavMembers: 'Mitglieder',
      previewTitle: 'Willkommen zurück',
      previewBody: 'So ist Ihre Community diese Woche gewachsen.',
      previewLink: 'Alle Berichte ansehen',
      previewChartTitle: 'Neue Mitglieder',
      previewSeriesThisWeek: 'Diese Woche',
      previewSeriesLastWeek: 'Letzte Woche',
      previewDateLabel: 'Nächstes Treffen',
      previewTimelineTitle: 'Erste Schritte',
      exportHeading: 'Export',
      exportConfigLabel: 'Angular-Konfiguration',
      exportCssLabel: 'CSS-Variablen',
    },
    tokens: {
      metaTitle: 'Design-Tokens | Eagami UI',
      metaDescription:
        'CSS-Custom-Properties für Farben, Typografie, Abstände, Erhebung, Form und Bewegung.',
      title: 'Design-Tokens',
      lede: 'Design-Tokens sind die CSS-Custom-Properties, die jede Komponente der Bibliothek steuern: Farben, Typografie, Abstände, Erhebung, Form und Bewegung. Verweisen Sie in Ihren eigenen Styles über <code>var(--token-name)</code> auf diese Tokens, um visuelle Konsistenz in der gesamten App zu wahren.',
      sections: {
        theming: 'Theming',
        palette: 'Markenpalette',
        colors: 'Farben',
        typography: 'Typografie',
        spacing: 'Abstände',
        elevation: 'Erhebung',
        shape: 'Form',
        motion: 'Bewegung',
      },
      themingRootBefore:
        'Jedes Eagami-Design-Token lässt sich überschreiben, sodass sich die Bibliothek jeder Marke anpasst. Überschreiben Sie ein beliebiges Token auf <code>:root</code>, um die gesamte Bibliothek neu zu gestalten:',
      themingScopedBefore:
        'Oder beschränken Sie Überschreibungen auf einzelne Komponenten, wo es sinnvoll ist:',
      paletteIntro:
        'Übergeben Sie einen einzelnen Marken-Hexwert an <code>provideEagamiUi()</code>, und die Bibliothek leitet eine vollständige Zehn-Schattierungen-Skala (50 bis 900) im <a href="https://www.w3.org/TR/css-color-4/#ok-lab" target="_blank" rel="noopener noreferrer"><span>OKLCH</span></a>-Raum ab, wobei Farbton und Chroma konstant bleiben, während die Helligkeit gestuft wird. Die abgeleiteten Schattierungen speisen jedes <code>--color-brand-*</code>-Token sowohl im Hell- als auch im Dunkelmodus:',
      paletteOverrides:
        'Fixieren Sie bestimmte Schattierungen oder ordnen Sie neu zu, welche abgeleitete Schattierung jeder semantischen Rolle zugrunde liegt:',
      paletteFocus:
        'Fokusringe folgen der Primärfarbe. Wirkt der Markenton wie ein Fehler oder eine Warnung, gib dem Fokus eine eigene Farbe:',
      paletteContrast:
        'Jede Marken-Rollen-Paarung (Text auf Oberfläche, Oberfläche auf Hintergrund) wird beim Bootstrap gegen <a href="https://www.w3.org/TR/WCAG22/" target="_blank" rel="noopener noreferrer"><span>WCAG 2.2 Level AA</span></a> geprüft. Eine fehlschlagende Kombination wirft einen Fehler, bevor die App lädt, sodass ein Kontrastfehler in der Markenfarbe schon beim Start erkannt wird und nicht erst in der Produktion.',
      paletteBuilderIntro: 'Erstellen und prüfen Sie Ihre Palette visuell im',
      paletteBuilderLink: 'Theme-Builder',
      elevationDrop: 'Schlagschatten',
      elevationRelief: 'Abschrägung und Vertiefung',
      elevationReliefBefore:
        '<code>--shadow-bevel</code> kombiniert eine eingelassene Aufhellung (oben) mit einem eingelassenen Schatten (unten) für Oberflächen, die erhaben wirken sollen. <code>--shadow-well</code> kehrt die Beleuchtung für einen vertieften Look um. Kombinieren Sie es mit <code>--shadow-*</code> für einen Umgebungs-Schlagschatten: <code>box-shadow: var(--shadow-bevel), var(--shadow-sm);</code>',
      colorsPrimary: 'Primär',
      colorsSecondary: 'Sekundär',
      colorsNeutral: 'Neutral',
      colorsSemantic: 'Semantisch',
      typographyFamilies: 'Familien',
      typographySizes: 'Größen',
      typographyWeights: 'Schriftstärken',
      typographyComposites: 'Zusammengesetzte Stile',
      typographyCompositesBefore:
        'Zusammengesetzte Tokens bündeln eine Größe, Schriftstärke, Zeilenhöhe (und manchmal Familie) für eine bestimmte Rolle. <code>--text-section-heading-*</code> ist das erste zusammengesetzte Token, das eine Schriftfamilie festlegt. Verwenden Sie es für den <code>&lt;h2&gt;</code>-Untertitel auf Doku- und Marketingseiten.',
      typographySectionHeadingSample: 'Abschnittsüberschrift im Markenstil',
      motionSimulate: 'Simulieren',
      motionDurations: 'Dauern',
      motionEasings: 'Beschleunigungen',
      integrationsIntro:
        'Alle oben aufgeführten Design-Tokens sind Framework-unabhängig. Für Projekte ohne Angular übergeben Sie einfach einen eigenständigen Integrationsleitfaden an Ihren KI-Agenten oder lassen ihn den maschinenlesbaren Token-Export direkt nutzen.',
    },
    icons: {
      metaTitle: 'Symbole | Eagami UI',
      metaDescription: 'Symbolsatz, der mit @eagami/ui gebündelt wird.',
      title: 'Symbole',
      lede: 'Eigenständige Angular-Komponenten, die ihre Farbe erben und mit <code>font-size</code> skalieren, sodass sie in jeder Größe gerendert werden. Die meisten stammen von <a href="https://feathericons.com/" target="_blank" rel="noopener noreferrer"><span>Feather Icons</span></a> von <a href="https://github.com/colebemis" target="_blank" rel="noopener noreferrer"><span>Cole Bemis</span></a> unter der <a href="https://github.com/feathericons/feather/blob/master/LICENSE" target="_blank" rel="noopener noreferrer"><span>MIT-Lizenz</span></a>; die übrigen sind originale Eagami-UI-Symbole. Feather-Symbole können auch mit dünneren oder dickeren Strichen gezeichnet werden. Klicken Sie auf ein Symbol, um seinen Selektor zu kopieren.',
      filterLabel: 'Symbole filtern',
      filterPlaceholder: 'Symbole suchen',
      filterClearLabel: 'Suche löschen',
      categoryFeather: 'Feather',
      categoryEagami: 'Eagami UI',
      categoryBrand: 'Marke',
      countAll: count => `${count} Symbole`,
      countFiltered: (shown, total) => `${shown} von ${total} Symbolen`,
      noResults: 'Keine Symbole entsprechen Ihrer Suche',
      brandTitle: 'Markensymbole',
      brandIntro:
        'Die Markensymbole in der Liste unten zeigen Marken Dritter und werden nur zur nominativen Verwendung bereitgestellt, d.h. zur Kennzeichnung der Marke, die sie in einer UI repräsentieren (ein "Mit Google anmelden"-Button, ein "Auf Facebook teilen"-Link usw.). Sie sind nicht für allgemeine dekorative Verwendung lizenziert. Die Nutzer sind dafür verantwortlich, die Richtlinien jeder Marke zu befolgen:',
      brandLinks: {
        brandAssets: 'Marken-Assets',
        brandCenter: 'Markencenter',
        brandGuidelines: 'Markenrichtlinien',
        brandResources: 'Markenressourcen',
        brandToolkit: 'Marken-Toolkit',
        brandingGuidelines: 'Branding-Richtlinien',
        cncfBrandGuidelines: 'CNCF-Markenrichtlinien',
        designGuidelines: 'Designrichtlinien',
        logoAndBrandAssets: 'Logo und Marken-Assets',
        logoAndUsage: 'Logo und Verwendung',
        logoCenter: 'Logo-Center',
        logosAndGraphics: 'Logos und Grafiken',
        logosAndUsage: 'Logos und Verwendung',
        logosAndUsagePolicy: 'Richtlinie zu Logos und Verwendung',
        mediaKit: 'Mediakit',
        mediaResources: 'Medienressourcen',
        pressKit: 'Pressemappe',
        signInBrandingGuidelines: 'Branding-Richtlinien für die Anmeldung',
        trademarkAndBrandGuidelines: 'Warenzeichen- und Markenrichtlinien',
        website: 'Website',
      },
    },
    i18n: {
      metaTitle: 'Internationalisierung | Eagami UI',
      metaDescription:
        'Integrierter Komponententext in 15 Sprachräumen, mit Umschaltung zur Laufzeit und Überschreibungen pro Zeichenkette.',
      title: 'Internationalisierung',
      lede: 'Jede integrierte Zeichenkette (ARIA-Labels, Platzhalter, Leerzustände, Datumsauswahl-Steuerungen) wird in 15 Sprachräumen ausgeliefert. Legen Sie einen für die gesamte App fest, wechseln Sie zur Laufzeit oder überschreiben Sie einzelne Zeichenketten.',
      supportedHeading: 'Unterstützte Sprachräume',
      quickSetupHeading: 'Schnelleinrichtung',
      quickSetupBefore:
        'Fügen Sie <code>provideEagamiUi()</code> zu Ihrer App-Konfiguration hinzu und registrieren Sie die verwendeten Sprachen über <code>locales</code>. Englisch ist immer enthalten; ins Bundle gelangen nur die Sprachen, die Sie registrieren.',
      lazyHeading: 'Verzögertes Laden',
      lazyBefore:
        'Registrieren Sie <code>localeLoaders</code> statt <code>locales</code>: eine Sprache wird erst geladen, wenn sie aktiv wird, und bleibt so aus dem initialen Bundle. Verweisen Sie jeden Loader auf ein Modul, das genau ein Locale-Bundle re-exportiert, und laden Sie mit <code>loadLocale()</code> vor, wenn der Wechsel sofort erfolgen soll.',
      liveDemoHeading: 'Live-Demo',
      liveDemoIntro:
        'Wählen Sie einen Sprachraum und beobachten Sie, wie die Komponenten unten die passenden Zeichenketten und die Datumsformatierung übernehmen.',
      runtimeSwitchHeading: 'Umschaltung zur Laufzeit',
      runtimeSwitchBefore:
        'Injizieren Sie <code>EagamiI18nService</code> und rufen Sie <code>setLocale()</code> auf. Der aktive Sprachraum ist ein Signal, sodass jede Komponente mit den neuen Zeichenketten ohne Neuladen neu gerendert wird.',
      perStringHeading: 'Überschreibungen pro Zeichenkette',
      perStringBefore:
        'Übergeben Sie ein <code>messages</code>-Objekt zusammen mit dem Sprachraum, um einzelne Zeichenketten auszutauschen. Alles, was Sie weglassen, greift auf die Standardwerte des Sprachraums zurück.',
      perStringAfter:
        'Die meisten Komponenten bieten zudem einzelne Message-Inputs (z.B. <code>placeholder</code> auf <code>&lt;ea-dropdown&gt;</code>) für einmalige Überschreibungen an der Aufrufstelle.',
      frenchSpacingHeading: 'Hilfsfunktion für französische Abstände',
      frenchSpacingBody:
        'Die französische Typografie erwartet ein schmales geschütztes Leerzeichen vor <code>? ! : ; »</code> und nach <code>«</code>. Die exportierte Hilfsfunktion <code>frenchSpacing()</code> wandelt normale Leerzeichen in Ihren eigenen französischen Zeichenketten um (die gebündelten französischen Messages verwaltet die Bibliothek intern).',
      demoLocaleLabel: 'Sprachraum',
      demoDirectionLabel: 'Richtung',
    },
    accessibility: {
      metaTitle: 'Barrierefreiheit | Eagami UI',
      metaDescription:
        'WCAG 2.2-AA-Konformität, vollständige Tastaturunterstützung und Screenreader-freundliche Komponenten, mit jeder Version geprüft.',
      title: 'Barrierefreiheit',
      lede: 'Jede Komponente ist nach den führenden Standards für Barrierefreiheit im Web gebaut: korrekte Semantik, vollständige Tastaturunterstützung, Fokusverwaltung und Screenreader-Ansagen funktionieren von Haus aus.',
      conformanceHeading: 'Konformität',
      conformanceBody:
        'Die Bibliothek entspricht <a href="https://www.w3.org/TR/WCAG22/" target="_blank" rel="noopener">WCAG 2.2 Level AA</a>, dem Standard, den die meisten Organisationen erfüllen müssen, und folgt den offiziellen Autorenrichtlinien des W3C für jede Art von Steuerelement, von Dialogen und Menüs bis hin zu Slidern und Datumsauswahlen. Screenreader-Ansagen sind in jeder unterstützten Sprache enthalten, sodass assistive Technologie immer die Sprache des Nutzers spricht.',
      builtInHeading: 'Eingebaute Barrierefreiheit',
      builtInItems: [
        {
          title: 'Semantik',
          body: 'Native Elemente, wo möglich, explizite ARIA-Rollen, -Zustände und -Eigenschaften, wo nicht. Zustände wie expanded, selected, checked, invalid und busy werden immer programmatisch offengelegt, nie allein über das Styling.',
        },
        {
          title: 'Tastaturunterstützung',
          body: 'Vollständige APG-Tastaturmuster: Roving Tabindex, Navigation mit den Pfeiltasten, Pos1 und Ende, Escape zum Schließen sowie Eingabetaste oder Leertaste zum Aktivieren, mit RTL-bewusster Pfeiltastenbehandlung.',
        },
        {
          title: 'Fokusverwaltung',
          body: 'Modals und Picker halten den Fokus, solange sie geöffnet sind, und geben ihn beim Schließen an den Auslöser zurück. Fokusindikatoren sind immer sichtbar und werden nie unterdrückt.',
        },
        {
          title: 'Screenreader-Ansagen',
          body: 'Toasts, Meldungen, Validierungsfehler und asynchrone Zustandsänderungen werden über Live-Regionen mit der passenden Dringlichkeitsstufe angesagt.',
        },
        {
          title: 'Reduzierte Bewegung',
          body: 'Animationen respektieren durchgehend die Media Query prefers-reduced-motion.',
        },
        {
          title: 'Kontrast',
          body: 'Das standardmäßige helle und dunkle Theme erfüllt die WCAG-Kontrastanforderungen, und die Theming-Werkzeuge markieren Kombinationen, die unter AA fallen.',
        },
      ],
      labelsHeading: 'Barrierefreie Namen',
      labelsBefore:
        'Komponenten, die Text rendern, beschriften sich selbst. Alles, was nur aus Symbolen besteht oder grafisch ist, bietet einen <code>aria-label</code>-Input (mit lokalisierten Standardwerten für integrierte Steuerungen wie Löschen-, Schließen- und Verwerfen-Buttons), und Formularfelder verbinden <code>label</code>, Hinweise und Fehlermeldungen automatisch über <code>aria-describedby</code> mit dem Steuerelement.',
      labelsAfter:
        'Geben Sie bei Steuerelementen ohne sichtbaren Text ein <code>label</code> oder <code>aria-label</code> an, und die Komponente übernimmt den Rest: Namen, Hinweise und Fehlermeldungen bleiben automatisch miteinander verknüpft.',
      testingHeading: 'Mit jeder Version geprüft',
      testingBody:
        'Jede Komponente wird bei jeder Änderung anhand branchenüblicher Barrierefreiheitsregeln geprüft, und eine Version erscheint nur, wenn jede Prüfung besteht, sodass die Barrierefreiheit, die Sie hier sehen, auch bei der Weiterentwicklung der Bibliothek Bestand hat.',
    },
    component: {
      metaTitle: name => `${name}-Komponente | Eagami UI`,
      metaDescription: name =>
        `Angular-Komponente ${name}: Live-Demo, API-Referenz und Theming mit CSS-Variablen.`,
      names: {
        accordion: 'Akkordeon',
        alert: 'Hinweis',
        autocomplete: 'Autovervollständigung',
        avatar: 'Avatar',
        'avatar-editor': 'Avatar-Editor',
        'avatar-group': 'Avatar-Gruppe',
        badge: 'Badge',
        'bar-chart': 'Balkendiagramm',
        breadcrumbs: 'Brotkrümelnavigation',
        button: 'Schaltfläche',
        calendar: 'Kalender',
        'candlestick-chart': 'Kerzendiagramm',
        card: 'Karte',
        carousel: 'Karussell',
        checkbox: 'Kontrollkästchen',
        'code-input': 'Codeeingabe',
        'color-picker': 'Farbwähler',
        'command-palette': 'Befehlspalette',
        'copy-button': 'Kopierschaltfläche',
        'data-table': 'Datentabelle',
        'date-picker': 'Datumsauswahl',
        'date-time-picker': 'Datums- und Zeitauswahl',
        dialog: 'Dialog',
        divider: 'Trennlinie',
        drawer: 'Seitenpanel',
        dropdown: 'Dropdown',
        'eagami-wordmark': 'Eagami-Wortmarke',
        'empty-state': 'Leerzustand',
        'file-uploader': 'Datei-Upload',
        'form-field': 'Formularfeld',
        gauge: 'Messanzeige',
        heatmap: 'Heatmap',
        input: 'Eingabefeld',
        lightbox: 'Lightbox',
        'line-chart': 'Liniendiagramm',
        menu: 'Menü',
        'multi-select': 'Mehrfachauswahl',
        'number-input': 'Zahleneingabe',
        paginator: 'Seitennavigation',
        'pie-chart': 'Kreisdiagramm',
        popover: 'Popover',
        'progress-bar': 'Fortschrittsbalken',
        radio: 'Optionsfeld',
        'range-slider': 'Bereichsschieberegler',
        rating: 'Bewertung',
        'scatter-chart': 'Streudiagramm',
        segmented: 'Segmentsteuerung',
        skeleton: 'Ladeplatzhalter',
        slider: 'Schieberegler',
        'sortable-list': 'Sortierbare Liste',
        sparkline: 'Sparkline',
        spinner: 'Ladeanzeige',
        splitter: 'Splitter',
        stat: 'Kennzahl',
        stepper: 'Schrittfolge',
        switch: 'Schalter',
        'table-of-contents': 'Inhaltsverzeichnis',
        tabs: 'Registerkarten',
        tag: 'Tag',
        'tag-input': 'Tag-Eingabe',
        textarea: 'Textbereich',
        'time-picker': 'Zeitauswahl',
        timeline: 'Zeitleiste',
        toast: 'Toast-Meldung',
        'toggle-chip': 'Umschalt-Chip',
        tooltip: 'Tooltip',
        'transfer-list': 'Transferliste',
        tree: 'Baum',
        treemap: 'Treemap',
        'virtual-list': 'Virtuelle Liste',
        'waterfall-chart': 'Wasserfalldiagramm',
      },
      demoHeading: 'Demo',
      notFoundTitle: 'Komponente nicht gefunden',
      notFoundBody: 'Wählen Sie eine Komponente aus der Seitenleiste, oder',
      notFoundLink: 'zur Einführung zurückkehren',
      sectionHeadings: {
        basic: 'einfach',
        variants: 'Varianten',
        sizes: 'Größen',
        states: 'Zustände',
        disabled: 'deaktiviert',
        dismissible: 'schließbar',
        clearable: 'löschbar',
        hintAndError: 'Hinweis & Fehler',
        withHint: 'mit Hinweis',
        withError: 'mit Fehler',
        withLabel: 'mit Label',
        withIcons: 'mit Symbolen',
        withFooter: 'mit Fußzeile',
        withPaginator: 'mit Paginator',
        withDisabledItem: 'mit deaktiviertem Eintrag',
        withDisabledTab: 'mit deaktiviertem Tab',
        required: 'erforderlich',
        requiredWithHint: 'erforderlich mit Hinweis',
        horizontal: 'horizontal',
        vertical: 'vertikal',
        single: 'einzeln',
        multi: 'mehrfach',
        circle: 'Kreis',
        square: 'Quadrat',
        shapes: 'Formen',
        shapesAndFallbacks: 'Formen & Fallbacks',
        chevronSeparator: 'Chevron-Trenner',
        slashSeparator: 'Schrägstrich-Trenner',
        twoLevels: 'zwei Ebenen',
        fourDigitPin: '4-stellige PIN',
        defaultHeading: 'Standard',
        stripedAndBordered: 'gestreift & umrandet',
        compactDensity: 'kompakte Dichte',
        tinyList: 'winzige Liste',
        stickyHeader: 'fixierte Kopfzeile',
        emptyState: 'Leerzustand',
        formatVariants: 'Formatvarianten',
        minMax: 'Min & Max',
        positions: 'Positionen',
        trigger: 'Auslöser',
        alignLeft: 'Ausrichtung: links',
        alignCenter: 'Ausrichtung: zentriert',
        manyPages: 'viele Seiten',
        minimal: 'minimal',
        indeterminate: 'unbestimmt',
        noResize: 'keine Größenänderung',
        resizing: 'Größenänderung',
        disabledAndReadonly: 'deaktiviert & schreibgeschützt',
        password: 'Passwort',
        autocompleteSection: 'Autovervollständigung',
        twoOptions: 'zwei Optionen',
        fullWidth: 'volle Breite',
        minLengthMaxResults: 'Mindestlänge & max. Ergebnisse',
        removable: 'entfernbar',
        minMaxLabels: 'Min/Max-Labels',
        underline: 'Unterstrich',
        filled: 'gefüllt',
        rect: 'Rechteck',
        inlineLayout: 'Inline-Layout',
        noResults: 'keine Ergebnisse',
        titleOnly: 'nur Titel',
        iconTrigger: 'Symbol-Auslöser',
        placements: 'Platzierungen',
        canvasSizes: 'Canvas-Größen',
        cappedChipCount: 'begrenzte Chip-Anzahl',
        customIcon: 'eigenes Symbol',
        customIconAndColor: 'eigenes Symbol & Farbe',
        halfSteps: 'halbe Schritte',
        customLabel: 'eigenes Label',
        customSize: 'eigene Größe',
        linearFlow: 'linearer Ablauf',
        manyLevels: 'viele Ebenen',
        notAnimated: 'nicht animiert',
        numberOfStars: 'Anzahl der Sterne',
        minimumOne: 'mindestens 1 Stern',
        outputFormats: 'Ausgabeformate',
        quarterHourSteps: 'Viertelstunden-Schritte',
        readonly: 'schreibgeschützt',
        singleFile: 'einzelne Datei',
        stepped: 'gestuft',
        sundayStart: 'Start am Sonntag',
        twelveHourFormat: '12-Stunden-Format',
        twoActions: 'zwei Aktionen',
        withCompletedSteps: 'mit abgeschlossenen Schritten',
        withConstraints: 'mit Einschränkungen',
        withInitialValue: 'mit Anfangswert',
        withMaxlength: 'mit Maximallänge',
        withMaxHeight: 'mit maximaler Höhe',
        withMinMaxLabels: 'mit Min/Max-Labels',
        withOptionalStep: 'mit optionalem Schritt',
        withSeconds: 'mit Sekunden',
        withSelection: 'mit Auswahl',
        withoutAlpha: 'ohne Transparenz',
        withoutSearch: 'ohne Suche',
        withoutSelectAll: 'ohne Alle-auswählen',
        wrapping: 'Umbruch',
      },
      common: {
        small: 'Klein',
        medium: 'Mittel',
        large: 'Groß',
        cancel: 'Abbrechen',
        save: 'Speichern',
        close: 'Schließen',
        confirm: 'Bestätigen',
        rightClickHere: 'Hier rechtsklicken',
        disabled: 'Deaktiviert',
        defaultLabel: 'Standard',
        successLabel: 'Erfolg',
        warningLabel: 'Warnung',
        errorLabel: 'Fehler',
        infoLabel: 'Info',
        heading: 'Überschrift',
        content: 'Inhalt',
        icon: 'Symbol',
        time: 'Uhrzeit',
        current: 'Aktuell',
        emphasized: 'Hervorgehoben',
        shortcut: 'Tastenkürzel',
        group: 'Gruppe',
        optionLabel: 'Optionsbeschriftung',
        segmentText: 'Segmenttext',
        addItem: 'Eintrag hinzufügen',
        deleteItem: 'Eintrag löschen',
        addOption: 'Option hinzufügen',
        deleteOption: 'Option löschen',
        addCommand: 'Befehl hinzufügen',
        deleteCommand: 'Befehl löschen',
        addSegment: 'Segment hinzufügen',
        deleteSegment: 'Segment löschen',
        description: 'Beschreibung',
        label: 'Beschriftung',
        addRow: 'Zeile hinzufügen',
        deleteRow: 'Zeile löschen',
        addColumn: 'Spalte hinzufügen',
        deleteColumn: 'Spalte löschen',
        addSeries: 'Datenreihe hinzufügen',
        deleteSeries: 'Datenreihe löschen',
        columnLabel: 'Spaltenbeschriftung',
        rowLabel: 'Zeilenbeschriftung',
        link: 'Link',
        completed: 'Abgeschlossen',
        count: 'Anzahl',
        errorMsg: 'Fehlermeldung',
        sortable: 'Sortierbar',
        newItem: 'Neues Element',
        addInside: 'Element darin hinzufügen',
        series: 'Datenreihen',
        seriesName: 'Name der Datenreihe',
        data: 'Daten',
        typedHint: 'Platzhalter-Hinweis',
        value: 'Wert',
        variant: 'Variante',
        optional: 'Optional',
        alignment: 'Anordnung',
        initials: 'Initialen',
        altText: 'Alternativtext',
        imageSource: 'Bildquelle',
        saveAs: format => `Als ${format} speichern`,
      },
      demos: {
        splitter: {
          foldersLabel: 'Ordner',
          messagesLabel: 'Nachrichten',
          readingLabel: 'Lesebereich',
          foldersText: 'Posteingang, Entwürfe und Gesendet',
          messagesText: 'Picknick am Sonntag',
          readingText: 'Treffen wir uns mittags am See? Ich bringe Brot und Käse mit.',
          minField: 'Kleinste Größe (%)',
          collapsibleField: 'Schließbar',
        },
        tableOfContents: {
          article: 'Ein Wochenende auf der Insel',
          travel: 'Anreise',
          ferry: 'Mit der Fähre',
          bicycle: 'Mit dem Fahrrad',
          sights: 'Sehenswertes',
          food: 'Essen gehen',
          paragraph:
            'Die erste Fähre legt um acht ab, die Überfahrt dauert eine Stunde, immer begleitet von Möwen. Nimm einen Pullover mit, es ist windiger, als es aussieht, und etwas zu lesen.',
          levelField: 'Ebene',
        },
        sortableList: {
          plants: 'Pflanzen gießen',
          dog: 'Mit dem Hund gehen',
          breakfast: 'Frühstück machen',
          letters: 'Briefe beantworten',
          chapter: 'Ein Kapitel lesen',
        },
        tree: { onDemand: 'Lädt bei Bedarf' },
        tagInput: {
          tomatoes: 'Tomaten',
          basil: 'Basilikum',
          garlic: 'Knoblauch',
          mozzarella: 'Mozzarella',
          oliveOil: 'Olivenöl',
          oregano: 'Oregano',
          suggestions: 'Vorschläge',
          tooShort: (tag, min) => `${tag} ist kürzer als ${min} Zeichen`,
        },
        lightbox: {
          thumbnailField: 'Quelle des Vorschaubilds',
          captionField: 'Bildunterschrift',
          lighthouseAlt: 'Ein steinerner Leuchtturm unter bewölktem Himmel',
          shedAlt: 'Ein grünes Fahrrad lehnt an einem Holzschuppen',
          raspberriesAlt: 'Himbeeren auf einer Holzkante',
          villageAlt: 'Weiße Häuser an einem Hang über dem Meer',
          blossomAlt: 'Rosa Blüten an einem Zweig',
          harvestAlt: 'Ein Traktor zieht Heuballen über ein Feld',
          lighthouseCaption: 'Leuchtturm',
          shedCaption: 'Gartenschuppen',
          raspberriesCaption: 'Himbeeren',
          villageCaption: 'Inseldorf',
          blossomCaption: 'Frühlingsblüte',
          harvestCaption: 'Ernte',
        },
        calendar: {
          marksLabel: 'Markierte Tage',
          dateLabel: 'Datum',
          bookClub: 'Buchclub',
          market: 'Wochenmarkt',
          openMic: 'Offene Bühne',
        },
        carousel: {
          lakeTitle: 'Seeblick',
          lakeText: 'Ruhiges Wasser und ein langer, flacher Uferweg.',
          riverTitle: 'Flussbiegung',
          riverText: 'Dem Wasser unter den Bäumen folgen.',
          ridgeTitle: 'Bergkamm',
          ridgeText: 'Ein steiler Aufstieg mit dem ganzen Tal zu Füßen.',
          waterfallTitle: 'Versteckter Wasserfall',
          waterfallText: 'Eine kurze Kletterei zu einem kühlen, grünen Becken.',
          coastTitle: 'Felsküste',
          coastText: 'Seeluft und Möwen auf dem ganzen Weg.',
        },
        accordion: {
          whatLabel: 'Was ist @eagami/ui?',
          whatBody:
            'Eine leichtgewichtige, barrierefreie Angular-Komponentenbibliothek auf Basis von CSS-Custom-Properties.',
          installLabel: 'Wie installiere ich es?',
          installBody:
            'Führen Sie pnpm add @eagami/ui aus und fügen Sie dann das globale Stylesheet zu Ihrer angular.json hinzu.',
          themeLabel: 'Kann ich das Theme anpassen?',
          themeBody:
            'Ja, überschreiben Sie eine beliebige CSS-Custom-Property auf :root oder beschränken Sie Überschreibungen auf einzelne Komponenten.',
          sectionOneLabel: 'Abschnitt eins',
          sectionOneBody:
            'Im Mehrfachmodus können mehrere Abschnitte gleichzeitig geöffnet sein.',
          sectionTwoLabel: 'Abschnitt zwei',
          sectionTwoBody: 'Inhalt für Abschnitt zwei.',
          disabledSectionLabel: 'Deaktivierter Abschnitt',
          disabledSectionBody: 'Dieser Inhalt ist nicht erreichbar.',
          newSectionHeading: 'Neuer Abschnitt',
          newSectionContent: 'Neuer Inhalt',
          newBadge: 'Neu',
          expanded: 'Aufgeklappt',
        },
        alert: {
          defaultText: 'Dies ist eine Standardmeldung',
          successText: 'Ihre Änderungen wurden gespeichert',
          warningText: 'Ihre Testphase läuft in 3 Tagen ab',
          errorText: 'Etwas ist schiefgelaufen, bitte versuchen Sie es erneut',
          infoText: 'Eine neue Version ist verfügbar',
          dismissibleText: 'Diese Meldung kann geschlossen werden',
          tooltipSuppressed:
            'Tooltips werden auf Touch-Geräten unterdrückt, um klebriges Hover-Verhalten zu vermeiden. Betrachten Sie diesen Abschnitt auf einem Gerät mit Maus, um die Demos in Aktion zu sehen.',
          message: 'Dies ist eine Hinweismeldung.',
        },
        autocomplete: {
          startTyping: 'Beginnen Sie zu tippen…',
          hintText: 'Tippen Sie, um Treffer zu sehen',
          errorText: 'Bitte wählen Sie eine Hunderasse aus',
          breedPlaceholder: 'Hunderasse…',
          minMaxLabel: 'Min. 2 Zeichen, max. 3 Ergebnisse',
          minMaxPlaceholder: 'Geben Sie mindestens 2 Zeichen ein…',
          goldenRetriever: 'Golden Retriever',
          goldenRetrieverDescription: 'Sanft zu Kindern',
          germanShepherd: 'Deutscher Schäferhund',
          beagle: 'Beagle',
          beagleDescription: 'Folgt jeder Spur',
          poodle: 'Pudel',
          boxer: 'Boxer',
          dachshund: 'Dackel',
          newBreed: 'Neue Rasse',
        },
        avatarEditor: {
          result: 'Ergebnis:',
        },
        badge: {
          successText: 'Aktiv',
          warningText: 'Ausstehend',
          newText: 'Neu',
        },
        button: {
          primary: 'Primär',
          secondary: 'Sekundär',
          ghost: 'Ghost',
          danger: 'Gefahr',
          toggleLoading: 'Ladezustand umschalten',
          fullWidth: 'Volle Breite',
          clickedToast: 'Schaltfläche gedrückt!',
        },
        card: {
          elevatedHeader: 'Erhaben',
          elevatedBody: 'Karte mit Schattenerhebung.',
          outlinedHeader: 'Umrandet',
          outlinedBody: 'Karte mit Rahmenkontur.',
          filledHeader: 'Gefüllt',
          filledBody: 'Karte mit dezentem Hintergrund.',
          cardWithFooterBody:
            'Diese Karte hat eine Kopfzeile, einen Hauptteil und eine Fußzeile mit Aktionen.',
        },
        checkbox: {
          acceptTermsAndConditions: 'Allgemeine Geschäftsbedingungen akzeptieren',
          disabledChecked: 'Deaktiviert (aktiviert)',
          indeterminate: 'Unbestimmt',
          iAgreeToTerms: 'Ich stimme den Bedingungen zu',
          subscribeToUpdates: 'Updates abonnieren',
          subscribeHint: 'Eine monatliche Zusammenfassung wird gesendet, kein Spam',
          acceptTermsLabel: 'Bedingungen akzeptieren',
          acceptTermsError: 'Die Bedingungen müssen akzeptiert werden, um fortzufahren',
        },
        codeInput: {
          verificationCodeLabel: 'Bestätigungscode',
          verificationCodeHint: 'Prüfen Sie Ihre E-Mails auf den 6-stelligen Code',
          verificationCodeError: 'Ungültiger Bestätigungscode',
          pinLabel: 'PIN',
          pinHint: 'Geben Sie Ihre 4-stellige PIN ein',
        },
        colorPicker: {
          brandLabel: 'Markenfarbe',
          hintBrandColor: 'Wird als primäre Markenfarbe verwendet',
          errorRequired: 'Dieses Feld ist erforderlich',
          hexLabel: 'HEX-Format',
          rgbLabel: 'RGB-Format',
          hslLabel: 'HSL-Format',
          noAlphaHeading: 'Nur deckend',
          opaqueOnlyLabel: 'Deckende Farbe',
        },
        dataTable: {
          pinField: 'Fixieren',
          footerField: 'Fußzeile',
          footerTotal: value => `Summe: ${value}`,
          footerAverage: value => `Durchschnitt: ${value}`,
          tableColumnId: 'ID',
          tableColumnFirstName: 'Vorname',
          tableColumnLastName: 'Nachname',
          tableColumnAdmin: 'Administrator',
          tableColumnPosts: 'Beiträge',
          rowMenuHint:
            'Klicken Sie mit der rechten Maustaste auf eine Zeile, um ihre Aktionen zu sehen.',
          rowMenuLabel: 'Zeilenaktionen',
          rowMenuView: 'Details anzeigen',
          rowMenuDelete: 'Löschen',
          rowMenuToast: (action, name) => `„${action}“ wurde für ${name} ausgewählt.`,
        },
        datePicker: {
          shortcuts: 'Schnellauswahl',
          shortcut: 'Eintrag',
          appointmentLabel: 'Termin',
          pickDatePlaceholder: 'Datum auswählen…',
          hintAnyFutureDate: 'Wählen Sie ein beliebiges zukünftiges Datum',
          errorRequired: 'Dieses Feld ist erforderlich',
          shortLabel: 'Kurz',
          mediumLabel: 'Mittel',
          longLabel: 'Lang',
          withinNextWeeksLabel: 'Innerhalb der nächsten 3 Wochen',
          withinNextWeeksHint: '±1 Woche / +3 Wochen ab heute',
        },
        dialog: {
          openButton: 'Dialog öffnen',
          title: 'Dialogtitel',
          body: 'Dies ist der Dialog-Hauptteil. Er unterstützt beliebige Inhalte, einschließlich Formulare, Text und andere Komponenten.',
          pressedToast: label => `„${label}“ wurde gedrückt.`,
          answeredToast: answer => `confirm() hat ${answer} zurückgegeben.`,
          dismissedToast: 'Der Dialog wurde ohne Auswahl geschlossen.',
        },
        divider: {
          orLabel: 'oder',
          sectionLabel: 'Abschnitt',
          leftLabel: 'Links',
          rightLabel: 'Rechts',
        },
        drawer: {
          openButton: 'Drawer öffnen',
          rightButton: 'Rechts',
          leftButton: 'Links',
          topButton: 'Oben',
          bottomButton: 'Unten',
          rightTitle: 'Rechter Drawer',
          rightBody: 'Schiebt sich vom rechten Rand ein, nützlich für Detailbereiche.',
          leftTitle: 'Linker Drawer',
          leftBody: 'Schiebt sich von links ein, nützlich für Navigationsmenüs.',
          topTitle: 'Oberer Drawer',
          topBody: 'Schiebt sich von oben herunter, nützlich für Benachrichtigungen.',
          bottomTitle: 'Unterer Drawer',
          bottomBody:
            'Schiebt sich von unten herauf, auf Mobilgeräten üblich für Aktionsblätter.',
        },
        dropdown: {
          fruitLabel: 'Obst',
          fruitPlaceholder: 'Obst auswählen…',
          hintFavourite: 'Wählen Sie Ihr Lieblingsobst',
          errorRequired: 'Dieses Feld ist erforderlich',
          selectPlaceholder: 'Auswählen…',
        },
        emptyState: {
          noItemsTitle: 'Noch keine Einträge',
          noItemsDescription: 'Legen Sie los, indem Sie Ihren ersten Eintrag erstellen.',
          createItem: 'Eintrag erstellen',
          noResultsTitle: 'Keine Ergebnisse gefunden',
          noResultsDescription:
            'Passen Sie Ihre Suche oder Ihren Filter an, um zu finden, wonach Sie suchen.',
          clearFilters: 'Filter löschen',
          nothingHereTitle: 'Hier gibt es nichts zu sehen',
        },
        fileUploader: {
          attachmentsLabel: 'Anhänge',
          imagesLabel: 'Bilder hochladen',
          imagesHint: 'PNG oder JPEG, bis zu je 2 MB, max. 4 Dateien',
          resumeLabel: 'Lebenslauf hochladen',
          customIconLabel: 'Dateien anhängen',
          withHintHint: 'Bis zu 10 MB pro Datei',
          withErrorText: 'Mindestens ein Bild ist erforderlich',
        },
        formField: {
          emailPlaceholder: 'you@example.com',
        },
        input: {
          defaultLabel: 'Standard',
          enterTextPlaceholder: 'Text eingeben…',
          hintGuidance: 'Hier steht ein hilfreicher Hinweis',
          errorRequired: 'Dieses Feld ist erforderlich',
          readonlyLabel: 'Schreibgeschützt',
          readonlyValue: 'Schreibgeschützter Wert',
          passwordLabel: 'Passwort',
          passwordPlaceholder: 'Geben Sie Ihr Passwort ein…',
          passwordNoToggleLabel: 'Passwort (Umschalter ausgeblendet)',
          passwordNoTogglePlaceholder: 'Kein Sichtbarkeits-Umschalter',
          emailLabel: 'E-Mail',
          emailPlaceholder: 'sie@beispiel.com',
        },
        menu: {
          share: 'Teilen',
          copyLink: 'Link kopieren',
          email: 'E-Mail',
          submenuField: 'Untermenü von',
          openButton: 'Menü öffnen',
          edit: 'Bearbeiten',
          duplicate: 'Duplizieren',
          archive: 'Archivieren',
          delete: 'Löschen',
          file: 'Datei',
          moreOptionsLabel: 'Weitere Optionen',
          view: 'Ansicht',
          rename: 'Umbenennen',
          newItem: 'Neu',
          open: 'Öffnen',
          saveUnavailable: 'Speichern (nicht verfügbar)',
          saveAs: 'Speichern unter',
          chosenToast: item => `„${item}“ wurde ausgewählt.`,
          sortBy: 'Sortieren nach',
          sortName: 'Name',
          sortDate: 'Änderungsdatum',
          sortSize: 'Größe',
          showHidden: 'Versteckte Dateien anzeigen',
          typeField: 'Typ',
          checkedField: 'Aktiviert',
          separatorField: 'Trennlinie danach',
        },
        popover: {
          openLabel: 'Popover öffnen',
          basicContent:
            'Eine schwebende Oberfläche, die an ihrem Auslöser verankert ist. Verwenden Sie sie als Baustein für Menüs, Dropdowns und benutzerdefinierte Overlays.',
          placementTopLabel: 'oben',
          placementTopStartLabel: 'oben-Start',
          placementTopEndLabel: 'oben-Ende',
          placementBottomLabel: 'unten',
          placementBottomStartLabel: 'unten-Start',
          placementBottomEndLabel: 'unten-Ende',
          placementLeftLabel: 'links',
          placementRightLabel: 'rechts',
          placementTopContent: 'Zentriert über dem Auslöser',
          placementTopStartContent:
            'Über dem Auslöser, an dessen linkem Rand ausgerichtet',
          placementTopEndContent:
            'Über dem Auslöser, an dessen rechtem Rand ausgerichtet',
          placementBottomContent: 'Zentriert unter dem Auslöser',
          placementBottomStartContent:
            'Unter dem Auslöser, an dessen linkem Rand ausgerichtet',
          placementBottomEndContent:
            'Unter dem Auslöser, an dessen rechtem Rand ausgerichtet',
          placementLeftContent: 'Zentriert links vom Auslöser',
          placementRightContent: 'Zentriert rechts vom Auslöser',
        },
        progressBar: {
          processing: 'Wird verarbeitet…',
        },
        radio: {
          appleLabel: 'Apfel',
          bananaLabel: 'Banane',
          cherryLabel: 'Kirsche',
          optionALabel: 'Option A',
          optionBLabel: 'Option B',
          subscriptionPlanLabel: 'Abonnementplan',
          freeLabel: 'Kostenlos',
          proLabel: 'Pro',
          enterpriseLabel: 'Enterprise',
          deliverySpeedLabel: 'Liefergeschwindigkeit',
          deliverySpeedHint: 'Wählen Sie, wie schnell Sie es möchten',
          standardLabel: 'Standard',
          expressLabel: 'Express',
          accountTypeLabel: 'Kontotyp',
          accountTypeError: 'Bitte wählen Sie einen Kontotyp',
          personalLabel: 'Privat',
          businessLabel: 'Geschäftlich',
        },
        rating: {
          experienceLabel: 'Bewerten Sie Ihre Erfahrung',
          halfStepsLabel: 'Bewertung in halben Schritten',
          halfStepsHint:
            'Klicken Sie auf die linke oder rechte Hälfte eines Sterns, um 0,5-Schritte festzulegen.',
          readonlyLabel: 'Durchschnittliche Bewertung',
          withHintHint: 'Tippen Sie auf einen Stern, um die Bewertung festzulegen',
          withErrorText: 'Eine Bewertung ist erforderlich',
          numberOfStarsLabel: 'Bewerten',
          customIconLabel: 'Wie sehr lieben Sie es?',
        },
        segmented: {
          viewLabel: 'Ansicht',
          themeLabel: 'Thema',
          themeHint: 'Betrifft die gesamte App',
          layoutLabel: 'Anordnung',
          layoutError: 'Eine Layout-Auswahl ist erforderlich',
          viewOptionList: 'Liste',
          viewOptionGrid: 'Raster',
          viewOptionKanban: 'Kanban',
          themeOptionLight: 'Hell',
          themeOptionDark: 'Dunkel',
        },
        slider: {
          volumeLabel: 'Lautstärke',
          brightnessLabel: 'Helligkeit',
          withHintLabel: 'Mit Hinweis',
          sliderHint:
            'Ziehen Sie den Regler oder verwenden Sie die Pfeiltasten zum Anpassen',
          withErrorLabel: 'Mit Fehler',
          sliderError: 'Bitte wählen Sie einen Wert über 50',
        },
        switch: {
          enableNotificationsLabel: 'Benachrichtigungen aktivieren',
          disabledOnLabel: 'Deaktiviert an',
          confirmConsentLabel: 'Einwilligung bestätigen',
          marketingEmailsLabel: 'Marketing-E-Mails',
          marketingEmailsHint: 'Jederzeit abbestellbar',
          twoFactorAuthLabel: 'Zwei-Faktor-Authentifizierung',
          twoFactorAuthError: 'Die Zwei-Faktor-Authentifizierung muss aktiviert sein',
        },
        tabs: {
          account: 'Konto',
          accountContent: 'Inhalt der Kontoeinstellungen',
          security: 'Sicherheit',
          securityContent: 'Inhalt der Sicherheitseinstellungen',
          notifications: 'Benachrichtigungen',
          notificationsContent: 'Benachrichtigungseinstellungen',
          overview: 'Überblick',
          overviewContent: 'Überblicksinhalt',
          analytics: 'Analyse',
          analyticsContent: 'Analytics-Inhalt',
          reports: 'Berichte',
          reportsContent: 'Berichtsinhalt',
          general: 'Allgemein',
          generalContent: 'Allgemeine Einstellungen',
          billing: 'Abrechnung',
          billingContent: 'Abrechnungsdetails',
          admin: 'Administration',
          adminContent: 'Admin-Bereich',
        },
        tag: {
          disabledSuccess: 'Deaktivierter Erfolg',
        },
        textarea: {
          messageLabel: 'Nachricht',
          messagePlaceholder: 'Geben Sie Ihre Nachricht ein…',
          hintMaxCharacters: 'Maximal 500 Zeichen',
          errorRequired: 'Dieses Feld ist erforderlich',
          fixedSizeLabel: 'Feste Größe',
          fixedSizePlaceholder: 'Kann nicht in der Größe geändert werden',
          readonlyLabel: 'Schreibgeschützt',
          readonlyValue: 'Schreibgeschützter Inhalt',
        },
        toast: {
          message: variant => {
            const article = variant === 'error' || variant === 'info' ? 'eine' : 'ein';
            return `Dies ist ${article} ${variant} Toast`;
          },
          segmentsLabel: 'Segmente',
          movedSegment: 'Verschoben: ',
          roadmapSegment: 'Q3-Roadmap',
          toSegment: ' nach ',
          archivedSegment: 'Archivierte Projekte',
          title: 'Projekt aktualisiert',
          action: 'Rückgängig',
          actionPressed: label => `„${label}“ gedrückt`,
          newSegment: ' neues Segment',
        },
        tooltip: {
          triggerLabel: '(fahr mit der Maus über mich)',
          templateTriggerLabel: '(Hover für einen Template-Tooltip)',
          templateTipStatus: 'Jetzt online',
          topLabel: 'Oben',
          topTooltip: 'Tooltip oben',
          bottomLabel: 'Unten',
          bottomTooltip: 'Tooltip unten',
          leftLabel: 'Links',
          leftTooltip: 'Tooltip links',
          rightLabel: 'Rechts',
          rightTooltip: 'Tooltip rechts',
          templateTip: 'Tooltip mit Vorlage',
          name: 'Name',
          role: 'Rolle',
          company: 'Unternehmen',
          location: 'Standort',
          status: 'Status',
        },
        transferList: {
          sourceLabel: 'Verfügbar',
          targetLabel: 'Ausgewählt',
          roleAdmin: 'Administrator',
          roleEditor: 'Redakteur',
          roleViewer: 'Betrachter',
          roleGuest: 'Gast',
          roleBilling: 'Abrechnung',
          roleOwner: 'Inhaber',
        },
        virtualList: {
          row: 'Zeile',
          detail: 'Generierter Datensatz #{n}',
          scrollPosition: (first, total) =>
            `Zeile ${first.toLocaleString('de-DE')} von ${total.toLocaleString('de-DE')} wird angezeigt`,
        },
        commandPalette: {
          hint: 'Drücken Sie Strg + K (oder Cmd + K), um die Befehlspalette überall auf dieser Seite zu öffnen.',
          openButton: 'Befehlspalette öffnen',
          executedToast: label => `Ausgeführt: ${label}`,
          newFile: 'Neue Datei',
          openFile: 'Datei öffnen',
          save: 'Speichern',
          find: 'Suchen',
          replace: 'Ersetzen',
          undo: 'Rückgängig',
          toggleTheme: 'Theme wechseln',
          toggleThemeDescription: 'Zwischen hellem und dunklem Modus wechseln',
          lockWorkspace: 'Arbeitsbereich sperren',
          lockWorkspaceDescription: 'Derzeit deaktiviert (Funktion in der Beta)',
          fileGroup: 'Datei',
          editGroup: 'Bearbeiten',
          newCommand: 'Neuer Befehl',
        },
        avatarEditorActions: {
          avatarUpdatedToast: 'Avatar aktualisiert',
        },
        stepper: {
          accountLabel: 'Konto',
          accountContent: 'Schritt 1: Kontodaten.',
          profileLabel: 'Profil',
          profileContent: 'Schritt 2: Profilangaben.',
          reviewLabel: 'Überprüfung',
          reviewContent: 'Schritt 3: prüfen und absenden.',
        },
        timeline: {
          orderPlaced: 'Bestellung aufgegeben',
          orderPlacedDescription: 'Zahlung bestätigt und Beleg versendet.',
          packed: 'Verpackt',
          packedDescription: 'Artikel im Lager kommissioniert und verpackt.',
          outForDelivery: 'In Zustellung',
          outForDeliveryDescription: 'Der Kurier ist unterwegs.',
          delivered: 'Zugestellt',
          deliveredDescription: 'Voraussichtlich bis Tagesende.',
          newEvent: 'Neues Ereignis',
          newEventDescription: 'Neue Beschreibung',
        },
        barChart: {
          fiction: 'Romane',
          nonFiction: 'Sachbücher',
          comics: 'Comics',
          seasons: ['Frühling', 'Sommer', 'Herbst', 'Winter'],
          category: 'Kategorie',
          referenceLines: 'Referenzlinien',
          goal: 'Ziel',
          value: 'Wert',
        },
        candlestickChart: {
          candles: 'Kerzen',
          period: 'Zeitraum',
          open: 'Eröffnung',
          high: 'Hoch',
          low: 'Tief',
          close: 'Schluss',
          volume: 'Volumen',
          referenceLines: 'Referenzlinien',
          buyPrice: 'Kaufkurs',
          price: 'Kurs',
        },
        waterfallChart: {
          steps: 'Schritte',
          step: 'Schritt',
          value: 'Wert',
          total: 'Summe',
          referenceLines: 'Referenzlinien',
          opening: 'Jahresbeginn',
          closing: 'Jahresende',
          signUps: 'Anmeldungen',
          referrals: 'Empfehlungen',
          unsubscribed: 'Abmeldungen',
          event: 'Live-Event',
          inactive: 'Inaktive',
          goal: 'Ziel',
        },
        lineChart: {
          visitors: 'Besucher',
          signUps: 'Registrierungen',
          months: ['Jan.', 'Feb.', 'März', 'Apr.', 'Mai', 'Juni', 'Juli', 'Aug.'],
          points: 'Punkte',
          ticks: 'X-Achsen-Markierungen',
          xPosition: 'X-Position',
          value: 'Wert',
          tooltipTitle: 'Tooltip-Titel',
          referenceLines: 'Referenzlinien',
          average: 'Durchschnitt',
        },
        pieChart: {
          desktop: 'Desktop',
          mobile: 'Mobil',
          tablet: 'Tablet',
          other: 'Sonstige',
          slices: 'Segmente',
          slice: 'Segment',
          value: 'Wert',
        },
        sparkline: {
          values: 'Werte',
          valuesHint: 'Durch Kommas getrennte Zahlen',
        },
        stat: {
          sparkline: 'Werte der Sparkline',
          sparklineHint: 'Durch Kommas getrennte Zahlen',
        },
        gauge: {
          bands: 'Bereiche',
          from: 'Von',
          to: 'Bis',
          low: 'Leise',
          medium: 'Gespräch',
          high: 'Laut',
          unit: 'dB',
        },
        treemap: {
          folders: 'Ordner',
          folder: 'Ordner',
          value: 'Größe (GB)',
          change: 'Veränderung (%)',
          videos: 'Videos',
          photos: 'Fotos',
          backups: 'Backups',
          games: 'Spiele',
          apps: 'Apps',
          music: 'Musik',
          documents: 'Dokumente',
          downloads: 'Downloads',
        },
        scatterChart: {
          dayHikes: 'Tagestouren',
          overnightHikes: 'Mehrtagestouren',
          trail: 'Weg',
          distance: 'Distanz',
          climb: 'Anstieg',
          duration: 'Dauer',
          climbLines: 'Referenzlinien für den Anstieg',
          distanceLines: 'Referenzlinien für die Distanz',
          steep: 'Steil',
          dayLimit: 'Tageslimit',
          lakeLoop: 'Seerunde',
          forestPath: 'Waldweg',
          ridgeWalk: 'Gratwanderung',
          summitClimb: 'Gipfeltour',
          coastalPath: 'Küstenpfad',
          valleyTrail: 'Talweg',
          glacierHut: 'Gletscherhütte',
        },
      },
      playground: {
        preview: 'Vorschau',
        controls: 'Steuerungen',
        reset: 'Zurücksetzen',
        code: 'Code',
        apiReference: 'API-Referenz',
        inputs: 'Eingaben',
        outputs: 'Ausgaben',
        methods: 'Methoden',
        colName: 'Name',
        colType: 'Typ',
        colDefault: 'Standard',
        colDescription: 'Beschreibung',
        errorMessagesDescription:
          'Überschreibt die Validierungsmeldung je Fehlerschlüssel für ein gebundenes Formularsteuerelement; nicht gesetzte Schlüssel verwenden die lokalisierte Standardmeldung, und ein auf null gesetzter Schlüssel blendet diesen Fehler aus.',
        showErrorsOnDescription:
          'Legt fest, wann der Validierungsfehler erscheint: change (Standard), sobald der Nutzer das Feld geändert und verlassen hat, blur, sobald er es verlässt, auch unverändert, touch ebenso, aber live während der Eingabe; ohne Wert gilt die app-weite Option forms von provideEagamiUi.',
        ariaLabelDescription:
          'Barrierefreier Name, der von assistiver Technologie angesagt wird, wenn die Komponente kein sichtbares Label rendert.',
        focusDescription: 'Verschiebt den Tastaturfokus auf das Steuerelement.',
        saveDescription:
          'Lädt das Diagramm, wie es gerade aussieht, als png- oder svg-Bild mit Legende, Farben und Schriften herunter, oder seine Daten als csv.',
        toFileDescription:
          'Liefert, was save herunterladen würde, zum Hochladen oder Teilen.',
        labelHelpDescription:
          'Hilfe, die über eine Info-Schaltfläche neben dem Label eingeblendet wird, als reiner Text oder als Template.',
        triggerErrorLabel: 'Fehler auslösen',
        requiredBadge: 'erforderlich',
        twoWayBadge: 'bidirektional',
        rangeHint: { between: 'bis', min: 'Min.', max: 'Max.' },
        knobLabels: {
          splitter: {
            orientation: 'Ausrichtung',
            disabled: 'Deaktiviert',
          },
          'table-of-contents': {
            size: 'Größe',
            heading: 'Titel',
            minLevel: 'Höchste Ebene',
            maxLevel: 'Tiefste Ebene',
            offset: 'Abstand oben',
          },
          'sortable-list': {
            label: 'Beschriftung',
            hint: 'Hinweis',
            size: 'Größe',
            disabled: 'Deaktiviert',
            readonly: 'Schreibgeschützt',
            required: 'Erforderlich',
            optional: 'Optional',
            labelIcon: 'Beschriftungssymbol',
          },
          'tag-input': {
            label: 'Beschriftung',
            placeholder: 'Platzhalter',
            size: 'Größe',
            disabled: 'Deaktiviert',
            readonly: 'Schreibgeschützt',
            required: 'Erforderlich',
            optional: 'Optional',
            labelIcon: 'Beschriftungssymbol',
            hint: 'Hinweis',
            maxTags: 'Höchstzahl an Tags',
            minTagLength: 'Kürzester Tag',
            separators: 'Trennzeichen',
          },
          lightbox: {
            ariaLabel: 'Barrierefreier Name',
            size: 'Größe',
            loop: 'Endlosschleife',
          },
          calendar: {
            label: 'Beschriftung',
            mode: 'Modus',
            size: 'Größe',
            weekStartsOn: 'Woche beginnt am',
            minDate: 'Frühestes Datum',
            maxDate: 'Spätestes Datum',
            disabledDates: 'Gesperrte Daten',
            disabled: 'Deaktiviert',
            readonly: 'Schreibgeschützt',
            required: 'Erforderlich',
            optional: 'Optional',
            disableMondays: 'Montage sperren',
            disableTuesdays: 'Dienstage sperren',
            disableWednesdays: 'Mittwoche sperren',
            disableThursdays: 'Donnerstage sperren',
            disableFridays: 'Freitage sperren',
            disableSaturdays: 'Samstage sperren',
            disableSundays: 'Sonntage sperren',
            labelIcon: 'Beschriftungssymbol',
          },
          carousel: {
            ariaLabel: 'Barrierefreier Name',
            size: 'Größe',
            interval: 'Zeit pro Folie',
            loop: 'Endlosschleife',
            autoplay: 'Automatisch abspielen',
            slidesPerView: 'Folien pro Ansicht',
            minSlideWidth: 'Mindestbreite der Folie',
            peek: 'Vorschau',
            gap: 'Abstand',
          },
          'avatar-group': {
            ariaLabel: 'Barrierefreier Name',
            size: 'Größe',
            shape: 'Form',
            max: 'Maximum',
          },
          'virtual-list': {
            variableHeight: 'Variable Zeilenhöhe',
            rowCount: 'Anzahl der Zeilen',
            rowTitle: 'Zeilentitel',
            rowDetail: 'Zeilendetail',
            itemHeight: 'Zeilenhöhe',
            overscan: 'Zusätzlich gerenderte Zeilen',
            viewportHeight: 'Höhe des Sichtbereichs',
          },
          drawer: {
            headerText: 'Kopfzeile',
            bodyText: 'Inhalt',
            cancelText: 'Text der Schaltfläche „Abbrechen“',
            saveText: 'Text der Schaltfläche „Speichern“',
            mode: 'Modus',
            position: 'Position',
            size: 'Größe',
            closeOnBackdrop: 'Bei Klick auf Hintergrund schließen',
            closeOnEscape: 'Mit Escape schließen',
            animation: 'Animation',
            showClose: 'Schließen-Button anzeigen',
          },
          dialog: {
            openWith: 'Öffnen über',
            headerText: 'Kopfzeile',
            bodyText: 'Inhalt',
            cancelText: 'Text der Schaltfläche „Abbrechen“',
            confirmText: 'Text der Schaltfläche „Bestätigen“',
            confirmVariant: 'Stil der Bestätigungsschaltfläche',
            width: 'Breite',
            modal: 'Modal',
            closeOnBackdrop: 'Bei Klick auf Hintergrund schließen',
            closeOnEscape: 'Mit Escape schließen',
            showClose: 'Schließen-Button anzeigen',
            closeDisabled: 'Schließen-Button deaktivieren',
            manualClose: 'Manuelles Schließen',
          },
          menu: {
            opensOn: 'Öffnet bei',
            placement: 'Platzierung',
            size: 'Größe',
            ariaLabel: 'Barrierefreier Name',
            disabled: 'Deaktiviert',
            maxHeight: 'Maximalhöhe',
          },
          popover: {
            opensOn: 'Öffnet bei',
            contentText: 'Inhalt',
            placement: 'Platzierung',
            role: 'Rolle',
            scrollBehavior: 'Verhalten beim Scrollen',
            offset: 'Abstand',
            flip: 'Bei Platzmangel umklappen',
            clamp: 'Im Sichtbereich halten',
            matchAnchorWidth: 'Ankerbreite übernehmen',
            closeOnEscape: 'Mit Escape schließen',
            closeOnOutsideClick: 'Bei Klick außerhalb schließen',
          },
          accordion: {
            highlightExpanded: 'Geöffnete Einträge hervorheben',
            size: 'Größe',
            multi: 'Mehrere gleichzeitig offen',
            headingLevel: 'Überschriftsebene',
          },
          'bar-chart': {
            orientation: 'Ausrichtung',
            size: 'Größe',
            animation: 'Animation',
            animationDuration: 'Animationsdauer',
            height: 'Höhe',
            stacked: 'Gestapelt',
            showValues: 'Werte anzeigen',
            showGrid: 'Raster anzeigen',
            showLegend: 'Legende anzeigen',
            showAxisBreak: 'Achsenbruch anzeigen',
            xLabelOrientation: 'Ausrichtung der x-Achsenbeschriftung',
          },
          'candlestick-chart': {
            size: 'Größe',
            animation: 'Animation',
            animationDuration: 'Animationsdauer',
            height: 'Höhe',
            hollow: 'Hohle steigende Kerzen',
            showVolume: 'Volumen anzeigen',
            showGrid: 'Raster anzeigen',
            xLabelOrientation: 'Ausrichtung der x-Achsenbeschriftung',
            visibleXSpan: 'Gleichzeitig gezeigte Kerzen',
          },
          'waterfall-chart': {
            size: 'Größe',
            animation: 'Animation',
            animationDuration: 'Animationsdauer',
            height: 'Höhe',
            showValues: 'Werte anzeigen',
            showConnectors: 'Verbindungslinien anzeigen',
            showGrid: 'Raster anzeigen',
            xLabelOrientation: 'Ausrichtung der x-Achsenbeschriftung',
          },
          heatmap: {
            scale: 'Skala',
            size: 'Größe',
            animation: 'Animation',
            animationDuration: 'Animationsdauer',
            height: 'Höhe',
            showValues: 'Werte anzeigen',
            showLegend: 'Legende anzeigen',
            xLabelOrientation: 'Ausrichtung der x-Achsenbeschriftung',
            lowColor: 'Farbe für niedrige Werte',
            highColor: 'Farbe für hohe Werte',
          },
          treemap: {
            size: 'Größe',
            animation: 'Animation',
            animationDuration: 'Animationsdauer',
            height: 'Höhe',
            showValues: 'Werte anzeigen',
            colorByChange: 'Nach Veränderung einfärben',
          },
          'scatter-chart': {
            size: 'Größe',
            animation: 'Animation',
            animationDuration: 'Animationsdauer',
            height: 'Höhe',
            maxBubbleRadius: 'Radius der größten Blase',
            showGrid: 'Raster anzeigen',
            showLegend: 'Legende anzeigen',
            xTitle: 'Titel der X-Achse',
            yTitle: 'Titel der Y-Achse',
            sizeTitle: 'Titel der Größe',
          },
          'line-chart': {
            stacked: 'Gestapelt',
            curve: 'Kurve',
            size: 'Größe',
            animation: 'Animation',
            animationDuration: 'Animationsdauer',
            height: 'Höhe',
            showArea: 'Fläche anzeigen',
            showPoints: 'Punkte anzeigen',
            showGrid: 'Raster anzeigen',
            showLegend: 'Legende anzeigen',
            showAxisBreak: 'Achsenbruch anzeigen',
            xLabelOrientation: 'Ausrichtung der x-Achsenbeschriftung',
            visibleXSpan: 'Sichtbare x-Spanne',
          },
          'pie-chart': {
            variant: 'Variante',
            size: 'Größe',
            animation: 'Animation',
            animationDuration: 'Animationsdauer',
            height: 'Höhe',
            showLegend: 'Legende anzeigen',
            showPercentages: 'Prozentwerte anzeigen',
            showTotal: 'Summe anzeigen',
            totalLabel: 'Beschriftung der Summe',
          },
          sparkline: {
            variant: 'Variante',
            curve: 'Kurve',
            markers: 'Markierungen',
            startAtZero: 'Bei null beginnen',
            showTooltip: 'Tooltip anzeigen',
            animation: 'Animation',
            animationDuration: 'Animationsdauer',
            height: 'Höhe',
            color: 'Farbe',
          },
          stat: {
            label: 'Beschriftung',
            value: 'Wert',
            previousValue: 'Vorheriger Wert',
            changeFormat: 'Format der Veränderung',
            invertTone: 'Farbton umkehren',
            caption: 'Zusatztext',
            sparklineVariant: 'Sparkline-Variante',
            variant: 'Variante',
            size: 'Größe',
          },
          gauge: {
            value: 'Wert',
            min: 'Minimum',
            max: 'Maximum',
            caption: 'Zusatztext',
            showLimits: 'Grenzwerte anzeigen',
            width: 'Breite',
            size: 'Größe',
            animation: 'Animation',
            animationDuration: 'Animationsdauer',
            color: 'Farbe',
          },
          timeline: { orientation: 'Ausrichtung', align: 'Anordnung', size: 'Größe' },
          'toggle-chip': {
            label: 'Beschriftung',
            icon: 'Symbol',
            size: 'Größe',
            selected: 'Ausgewählt',
            disabled: 'Deaktiviert',
          },
          tooltip: {
            eaTooltip: 'Tooltip-Inhalt',
            tooltipPosition: 'Position',
            maxWidth: 'Maximalbreite',
            showDelay: 'Einblendverzögerung',
            dismissDelay: 'Ausblendverzögerung',
            flip: 'Bei Platzmangel umklappen',
            whenClipped: 'Nur bei abgeschnittenem Text',
          },
          input: {
            label: 'Beschriftung',
            labelHelp: 'Beschriftungshilfe',
            labelIcon: 'Beschriftungssymbol',
            icon: 'Symbol',
            placeholder: 'Platzhalter',
            size: 'Größe',
            type: 'Typ',
            disabled: 'Deaktiviert',
            readonly: 'Schreibgeschützt',
            required: 'Erforderlich',
            optional: 'Optional',
            autofocus: 'Autofokus',
            showPasswordToggle: 'Passwort-Umschalter anzeigen',
            clearable: 'Löschbar',
            autocomplete: 'Autovervollständigung',
            typedHints: 'Getippter Platzhalter',
            keepIcon: 'Symbol beibehalten',
          },
          'number-input': {
            allowNegative: 'Negative zulassen',
            label: 'Beschriftung',
            labelIcon: 'Beschriftungssymbol',
            placeholder: 'Platzhalter',
            size: 'Größe',
            min: 'Minimum',
            max: 'Maximum',
            step: 'Schritt',
            decimals: 'Nachkommastellen',
            maxDigits: 'Max. Ziffern',
            disabled: 'Deaktiviert',
            readonly: 'Schreibgeschützt',
            required: 'Erforderlich',
            optional: 'Optional',
            prefixText: 'Präfix',
            suffixText: 'Suffix',
          },
          'form-field': {
            size: 'Größe',
            label: 'Beschriftung',
            labelIcon: 'Beschriftungssymbol',
            hint: 'Hinweis',
            required: 'Erforderlich',
            optional: 'Optional',
            inputType: 'Eingabetyp',
            inputPlaceholder: 'Platzhalter des Eingabefelds',
          },
          alert: {
            variant: 'Variante',
            dismissible: 'Schließbar',
            size: 'Größe',
            icon: 'Symbol (Überschreibung)',
            live: 'Ansage',
            text: 'Inhalt',
          },
          toast: {
            icon: 'Symbol (Überschreibung)',
            title: 'Titel',
            action: 'Text der Aktionsschaltfläche',
            size: 'Größe',
            dismissible: 'Schließbar',
            position: 'Position',
          },
          avatar: {
            size: 'Größe',
            shape: 'Form',
            src: 'Bildquelle',
            initials: 'Initialen',
            alt: 'Alternativtext',
          },
          badge: {
            variant: 'Variante',
            size: 'Größe',
            shape: 'Form',
            uppercase: 'Großbuchstaben',
            text: 'Inhalt',
          },
          button: {
            variant: 'Variante',
            size: 'Größe',
            type: 'Typ',
            disabled: 'Deaktiviert',
            loading: 'Ladezustand',
            fullWidth: 'Volle Breite',
            align: 'Ausrichtung',
            uppercase: 'Großbuchstaben',
            icon: 'Symbol',
            label: 'Beschriftung',
          },
          card: {
            variant: 'Variante',
            padding: 'Innenabstand',
            headerAlign: 'Ausrichtung der Kopfzeile',
            fullWidth: 'Volle Breite',
            headerDivider: 'Trennlinie der Kopfzeile',
            headerText: 'Kopfzeile',
            bodyText: 'Inhalt',
            footerText: 'Fußzeile',
          },
          checkbox: {
            label: 'Beschriftung',
            count: 'Anzahl',
            size: 'Größe',
            disabled: 'Deaktiviert',
            readonly: 'Schreibgeschützt',
            required: 'Erforderlich',
            indeterminate: 'Unbestimmt',
            truncate: 'Beschriftung kürzen',
          },
          'code-input': {
            size: 'Größe',
            length: 'Länge',
            label: 'Beschriftung',
            labelIcon: 'Beschriftungssymbol',
            placeholder: 'Platzhalter',
            disabled: 'Deaktiviert',
            readonly: 'Schreibgeschützt',
            required: 'Erforderlich',
            optional: 'Optional',
            allowAllChars: 'Alle Zeichen erlauben',
          },
          'color-picker': {
            label: 'Beschriftung',
            labelIcon: 'Beschriftungssymbol',
            placeholder: 'Platzhalter',
            size: 'Größe',
            format: 'Format',
            showAlpha: 'Transparenz anzeigen',
            clearable: 'Löschbar',
            disabled: 'Deaktiviert',
            readonly: 'Schreibgeschützt',
            required: 'Erforderlich',
            optional: 'Optional',
            compact: 'Kompakt',
          },
          'copy-button': {
            value: 'Wert',
            size: 'Größe',
            ariaLabel: 'Barrierefreier Name',
          },
          divider: {
            orientation: 'Ausrichtung',
            label: 'Beschriftung',
            thick: 'Dick',
          },
          'eagami-wordmark': {
            variant: 'Variante',
            layout: 'Anordnung',
            size: 'Größe',
            linked: 'Verlinkt',
          },
          'empty-state': {
            size: 'Größe',
            icon: 'Symbol',
            headingLevel: 'Überschriftsebene',
            title: 'Titel',
            description: 'Beschreibung',
            bordered: 'Mit Rahmen',
          },
          paginator: {
            align: 'Ausrichtung',
            size: 'Größe',
            showPageSizeSelector: 'Seitengrößen-Auswahl anzeigen',
            showRangeLabel: 'Bereichs-Label anzeigen',
            disabled: 'Deaktiviert',
            totalItems: 'Gesamtzahl der Einträge',
            showAllOption: 'Option „Alle“ anzeigen',
            pageSizeLabel: 'Beschriftung der Seitengröße',
            groupThousands: 'Tausender gruppieren',
          },
          'progress-bar': {
            variant: 'Variante',
            size: 'Größe',
            value: 'Wert',
            max: 'Max.',
            buffer: 'Puffer',
            showPercentage: 'Prozentsatz anzeigen',
            indeterminate: 'Unbestimmt',
            label: 'Beschriftung',
          },
          radio: {
            label: 'Beschriftung',
            labelIcon: 'Beschriftungssymbol',
            size: 'Größe',
            disabled: 'Deaktiviert',
            readonly: 'Schreibgeschützt',
            optional: 'Optional',
          },
          'range-slider': {
            label: 'Beschriftung',
            labelIcon: 'Beschriftungssymbol',
            hint: 'Hinweis',
            errorMsg: 'Fehlermeldung',
            min: 'Minimum',
            max: 'Maximum',
            step: 'Schritt',
            size: 'Größe',
            showValue: 'Wert anzeigen',
            showMinMaxLabels: 'Min/Max-Labels anzeigen',
            disabled: 'Deaktiviert',
            readonly: 'Schreibgeschützt',
            required: 'Erforderlich',
            optional: 'Optional',
            groupThousands: 'Tausender gruppieren',
          },
          rating: {
            label: 'Beschriftung',
            labelIcon: 'Beschriftungssymbol',
            size: 'Größe',
            min: 'Minimum',
            max: 'Maximum',
            allowHalf: 'Halbe Schritte erlauben',
            readonly: 'Schreibgeschützt',
            disabled: 'Deaktiviert',
            required: 'Erforderlich',
            optional: 'Optional',
            clearable: 'Löschbar',
            icon: 'Symbol',
          },
          skeleton: {
            variant: 'Variante',
            animated: 'Animiert',
            width: 'Breite',
            height: 'Höhe',
          },
          slider: {
            size: 'Größe',
            min: 'Min.',
            max: 'Max.',
            step: 'Schritt',
            showValue: 'Wert anzeigen',
            showMinMaxLabels: 'Min/Max-Labels anzeigen',
            disabled: 'Deaktiviert',
            readonly: 'Schreibgeschützt',
            required: 'Erforderlich',
            optional: 'Optional',
            label: 'Beschriftung',
            labelIcon: 'Beschriftungssymbol',
            groupThousands: 'Tausender gruppieren',
          },
          spinner: {
            size: 'Größe',
            label: 'Beschriftung',
          },
          switch: {
            label: 'Beschriftung',
            size: 'Größe',
            variant: 'Variante',
            onIcon: 'Symbol an',
            offIcon: 'Symbol aus',
            disabled: 'Deaktiviert',
            readonly: 'Schreibgeschützt',
            required: 'Erforderlich',
          },
          tag: {
            variant: 'Variante',
            size: 'Größe',
            icon: 'Symbol',
            removable: 'Entfernbar',
            disabled: 'Deaktiviert',
            removeLabel: 'Entfernen-Label',
            uppercase: 'Großbuchstaben',
            maxWidth: 'Maximalbreite',
            color: 'Farbe',
            ink: 'Textfarbe',
            tooltip: 'Tooltip',
            text: 'Inhalt',
          },
          textarea: {
            label: 'Beschriftung',
            labelIcon: 'Beschriftungssymbol',
            placeholder: 'Platzhalter',
            size: 'Größe',
            resize: 'Größenänderung',
            maxLength: 'Maximallänge (Zeichen)',
            minHeight: 'Mindesthöhe',
            maxHeight: 'Maximalhöhe',
            disabled: 'Deaktiviert',
            readonly: 'Schreibgeschützt',
            required: 'Erforderlich',
            optional: 'Optional',
            typedHints: 'Getippter Platzhalter',
            showCount: 'Zeichenzahl anzeigen',
          },
          autocomplete: {
            label: 'Beschriftung',
            placeholder: 'Platzhalter',
            size: 'Größe',
            minLength: 'Mindestlänge (Zeichen)',
            maxLength: 'Maximallänge (Zeichen)',
            maxResults: 'Max. Ergebnisse',
            clearable: 'Löschbar',
            loading: 'Ladezustand',
            disabled: 'Deaktiviert',
            readonly: 'Schreibgeschützt',
            required: 'Erforderlich',
            optional: 'Optional',
            groupedOptions: 'Gruppierte Optionen',
            firstGroup: 'Erste Gruppe',
            firstGroupLabel: 'Beschriftung der ersten Gruppe',
            secondGroup: 'Zweite Gruppe',
            secondGroupLabel: 'Beschriftung der zweiten Gruppe',
            labelIcon: 'Beschriftungssymbol',
          },
          'avatar-editor': {
            shape: 'Form',
            canvasSize: 'Größe der Zeichenfläche',
            aspectRatio: 'Seitenverhältnis',
            displayWidth: 'Anzeigebreite',
            minZoom: 'Min. Zoom',
            maxZoom: 'Max. Zoom',
            letterbox: 'Ganzes Bild einpassen',
            loading: 'Ladezustand',
          },
          breadcrumbs: {
            separator: 'Trennzeichen',
            size: 'Größe',
            maxItems: 'Max. Einträge',
            overflow: 'Überlauf',
            width: 'Breite',
            ariaLabel: 'Barrierefreier Name',
          },
          'command-palette': {
            placeholder: 'Platzhalter',
            emptyMessage: 'Meldung ohne Treffer',
          },
          'data-table': {
            remoteSort: 'Serversortierung',
            loadingTime: 'Ladezeit (ms)',
            resizable: 'Spaltenbreite änderbar',
            rowDetails: 'Zeilendetails',
            expandOne: 'Immer nur eines offen',
            caption: 'Tabellenbeschriftung',
            density: 'Dichte',
            size: 'Größe',
            striped: 'Gestreifte Zeilen',
            bordered: 'Mit Rahmen',
            nowrap: 'Kein Textumbruch',
            layout: 'Anordnung',
            hoverable: 'Beim Überfahren hervorheben',
            stickyHeader: 'Fixierte Kopfzeile',
            navigable: 'Tastaturnavigation',
            clickable: 'Anklickbare Zeilen',
            selectable: 'Auswählbare Zeilen',
            loading: 'Ladezustand',
            loadingRowCount: 'Zeilen beim Laden',
          },
          'date-picker': {
            label: 'Beschriftung',
            placeholder: 'Platzhalter',
            mode: 'Modus',
            size: 'Größe',
            format: 'Format',
            disabled: 'Deaktiviert',
            readonly: 'Schreibgeschützt',
            required: 'Erforderlich',
            optional: 'Optional',
            weekStartsOn: 'Woche beginnt am',
            disableMondays: 'Montage sperren',
            disableTuesdays: 'Dienstage sperren',
            disableWednesdays: 'Mittwoche sperren',
            disableThursdays: 'Donnerstage sperren',
            disableFridays: 'Freitage sperren',
            disableSaturdays: 'Samstage sperren',
            disableSundays: 'Sonntage sperren',
            disabledDates: 'Gesperrte Daten',
            labelIcon: 'Beschriftungssymbol',
          },
          'date-time-picker': {
            label: 'Beschriftung',
            placeholder: 'Platzhalter',
            size: 'Größe',
            format: 'Format',
            timeFormat: 'Zeitformat',
            includeSeconds: 'Mit Sekunden',
            minuteStep: 'Minutenschritt',
            secondStep: 'Sekundenschritt',
            defaultTime: 'Standarduhrzeit',
            disabled: 'Deaktiviert',
            readonly: 'Schreibgeschützt',
            required: 'Erforderlich',
            optional: 'Optional',
            weekStartsOn: 'Woche beginnt am',
            disableMondays: 'Montage sperren',
            disableTuesdays: 'Dienstage sperren',
            disableWednesdays: 'Mittwoche sperren',
            disableThursdays: 'Donnerstage sperren',
            disableFridays: 'Freitage sperren',
            disableSaturdays: 'Samstage sperren',
            disableSundays: 'Sonntage sperren',
            disabledDates: 'Gesperrte Daten',
            labelIcon: 'Beschriftungssymbol',
          },
          dropdown: {
            loading: 'Ladezustand',
            loadingTime: 'Ladezeit (ms)',
            remoteSearch: 'Serversuche',
            label: 'Beschriftung',
            placeholder: 'Platzhalter',
            size: 'Größe',
            disabled: 'Deaktiviert',
            readonly: 'Schreibgeschützt',
            required: 'Erforderlich',
            optional: 'Optional',
            clearable: 'Löschbar',
            searchable: 'Durchsuchbar',
            groupedOptions: 'Gruppierte Optionen',
            firstGroup: 'Erste Gruppe',
            firstGroupLabel: 'Beschriftung der ersten Gruppe',
            secondGroup: 'Zweite Gruppe',
            secondGroupLabel: 'Beschriftung der zweiten Gruppe',
            labelIcon: 'Beschriftungssymbol',
          },
          'file-uploader': {
            label: 'Beschriftung',
            size: 'Größe',
            variant: 'Variante',
            buttonLabel: 'Beschriftung des Buttons',
            accept: 'Zulässige Dateien',
            multiple: 'Mehrere Dateien',
            showThumbnails: 'Vorschaubilder anzeigen',
            showFileList: 'Dateiliste anzeigen',
            showConstraints: 'Einschränkungen anzeigen',
            disabled: 'Deaktiviert',
            readonly: 'Schreibgeschützt',
            required: 'Erforderlich',
            optional: 'Optional',
            maxFiles: 'Max. Dateien',
            maxSize: 'Max. Größe',
            labelIcon: 'Beschriftungssymbol',
            buttonIcon: 'Symbol des Buttons',
          },
          'multi-select': {
            loading: 'Ladezustand',
            loadingTime: 'Ladezeit (ms)',
            remoteSearch: 'Serversuche',
            label: 'Beschriftung',
            placeholder: 'Platzhalter',
            size: 'Größe',
            searchable: 'Durchsuchbar',
            allowCreate: 'Neue Optionen erlauben',
            disabled: 'Deaktiviert',
            readonly: 'Schreibgeschützt',
            required: 'Erforderlich',
            optional: 'Optional',
            maxVisibleChips: 'Max. sichtbare Chips',
            maxChipWidth: 'Max. Chip-Breite',
            groupedOptions: 'Gruppierte Optionen',
            firstGroup: 'Erste Gruppe',
            firstGroupLabel: 'Beschriftung der ersten Gruppe',
            secondGroup: 'Zweite Gruppe',
            secondGroupLabel: 'Beschriftung der zweiten Gruppe',
            labelIcon: 'Beschriftungssymbol',
          },
          segmented: {
            label: 'Beschriftung',
            size: 'Größe',
            fullWidth: 'Volle Breite',
            disabled: 'Deaktiviert',
            readonly: 'Schreibgeschützt',
            required: 'Erforderlich',
            optional: 'Optional',
            labelIcon: 'Beschriftungssymbol',
          },
          stepper: {
            linear: 'Linear',
            orientation: 'Ausrichtung',
            size: 'Größe',
          },
          tabs: {
            size: 'Größe',
            variant: 'Variante',
            orientation: 'Ausrichtung',
          },
          'time-picker': {
            label: 'Beschriftung',
            placeholder: 'Platzhalter',
            size: 'Größe',
            format: 'Format',
            includeSeconds: 'Mit Sekunden',
            minuteStep: 'Minutenschritt',
            disabled: 'Deaktiviert',
            readonly: 'Schreibgeschützt',
            required: 'Erforderlich',
            optional: 'Optional',
            labelIcon: 'Beschriftungssymbol',
          },
          'transfer-list': {
            label: 'Beschriftung',
            size: 'Größe',
            disabled: 'Deaktiviert',
            readonly: 'Schreibgeschützt',
            optional: 'Optional',
            sourceLabel: 'Beschriftung der Quelle',
            targetLabel: 'Beschriftung des Ziels',
            headingLevel: 'Überschriftsebene',
          },
          tree: {
            loadingTime: 'Ladezeit (ms)',
            multiple: 'Mehrfachauswahl',
            selectionStyle: 'Auswahlstil',
            label: 'Beschriftung',
            size: 'Größe',
            disabled: 'Deaktiviert',
            readonly: 'Schreibgeschützt',
            optional: 'Optional',
          },
        },
        knobNotes: {
          calendar: {
            minDate: 'YYYY-MM-DD',
            maxDate: 'YYYY-MM-DD',
            disabledDates: 'YYYY-MM-DD, YYYY-MM-DD..YYYY-MM-DD',
          },
          accordion: { headingLevel: '(nur semantisch)' },
          'date-picker': { disabledDates: 'YYYY-MM-DD, YYYY-MM-DD..YYYY-MM-DD' },
          'date-time-picker': { disabledDates: 'YYYY-MM-DD, YYYY-MM-DD..YYYY-MM-DD' },
          dialog: {
            openWith:
              'template und service öffnen denselben Dialog; confirm stellt eine Ja-Nein-Frage.',
          },
          'transfer-list': { headingLevel: '(nur semantisch)' },
          'virtual-list': {
            rowTitle: '{n} ist die Zeilennummer',
            rowDetail: '{n} ist die Zeilennummer',
          },
        },

        descriptions: {
          splitter: {
            orientation: 'Ob die Bereiche neben- oder übereinander liegen.',
            disabled: 'Hält die Bereiche in ihrer aktuellen Größe.',
            paneSizes:
              'Anteil jedes Bereichs in Prozent, bidirektional bindbar über [(paneSizes)]; die Bereiche teilen sich den Platz gleichmäßig, bis für jeden eine Größe angegeben ist.',
            changed:
              'Wird mit den Größen ausgelöst, sobald ein Griff fertig verschoben ist.',
          },
          'splitter-pane': {
            label: 'Benennt den Bereich im Label seines Griffs.',
            minSize: 'Kleinste Größe des Bereichs in Prozent.',
            maxSize: 'Größte Größe des Bereichs in Prozent.',
            collapsible:
              'Lässt den Bereich ganz schließen, indem sein Griff weit über minSize hinaus bewegt oder Enter darauf gedrückt wird.',
          },
          'table-of-contents': {
            ariaLabelledby:
              'IDs der Elemente, deren Text die Komponente benennt, etwa eine Überschrift, verwendet anstelle von ariaLabel.',
            target:
              'Element mit den Überschriften; standardmäßig das main-Element der Seite.',
            minLevel: 'Höchste gelistete Überschriftenebene, 2 für h2.',
            maxLevel: 'Tiefste gelistete Überschriftenebene, 3 für h3.',
            offset:
              'Höhe in px dessen, was oben die Ansicht verdeckt, etwa eine fixierte Kopfzeile, unter der Überschriften anhalten.',
            size: 'Visuelle Größe der Links.',
            heading:
              'Titel über den Links, sonst die Übersetzung der aktiven Sprache; ein leerer String zeigt keinen.',
            activeChange:
              'Wird mit der id der Überschrift ausgelöst, deren Abschnitt sichtbar wird, oder null oberhalb der ersten.',
          },
          'sortable-list': {
            ariaLabelledby:
              'IDs der Elemente, deren Text das Feld benennt, etwa ein Label außerhalb der Komponente, weitergereicht an das native aria-labelledby-Attribut.',
            disabled: 'Deaktiviert das Feld.',
            errorMsg:
              'Fehlermeldung unter dem Feld, die den Hinweis ersetzt und das Feld als ungültig kennzeichnet.',
            hint: 'Hilfetext unter dem Feld, ausgeblendet, solange ein Fehler angezeigt wird.',
            id: 'id, die auf das native Input und das Label for angewendet wird, automatisch generiert, wenn weggelassen.',
            labelIcon:
              'Optionale Icon-Komponente, die vor dem Beschriftungstext gerendert wird.',
            label: 'Textlabel, das über dem Feld gerendert wird.',
            required: 'Kennzeichnet das Feld als erforderlich.',
            optional:
              'Fügt nach dem Label einen gedämpften Hinweis „(optional)“ hinzu, sofern nicht auch required gesetzt ist.',
            size: 'Visuelle Größe des Feldes.',
            items:
              'Die zu ordnenden Einträge, jeweils mit id, label und optional disabled.',
            value:
              'IDs der Einträge in ihrer Reihenfolge, bidirektional bindbar über [(value)]; nicht genannte folgen in der Reihenfolge von items.',
            changed:
              'Wird mit den IDs in neuer Reihenfolge ausgelöst, sobald ein Eintrag verschoben wurde.',
            readonly: 'Zeigt die Reihenfolge, ohne dass sie geändert werden kann.',
          },
          'tag-input': {
            ariaLabelledby:
              'IDs der Elemente, deren Text das Feld benennt, etwa ein Label außerhalb der Komponente, weitergereicht an das native aria-labelledby-Attribut.',
            disabled: 'Deaktiviert das Feld.',
            errorMsg:
              'Fehlermeldung unter dem Feld, die den Hinweis ersetzt und das Feld als ungültig kennzeichnet.',
            hint: 'Hilfetext unter dem Feld, ausgeblendet, solange ein Fehler angezeigt wird.',
            id: 'id, die auf das native Input und das Label for angewendet wird, automatisch generiert, wenn weggelassen.',
            labelIcon:
              'Optionale Icon-Komponente, die vor dem Beschriftungstext gerendert wird.',
            label: 'Textlabel, das über dem Feld gerendert wird.',
            readonly: 'Rendert das Feld schreibgeschützt.',
            required: 'Kennzeichnet das Feld als erforderlich.',
            optional:
              'Fügt nach dem Label einen gedämpften Hinweis „(optional)“ hinzu, sofern nicht auch required gesetzt ist.',
            size: 'Visuelle Größe des Feldes.',
            placeholder: 'Platzhalter, solange es keine Tags gibt.',
            suggestions:
              'Tags, die in einer Liste unter dem Feld angeboten und durch die Eingabe eingegrenzt werden.',
            separators:
              'Zeichen, die beim Tippen einen Tag abschließen und eingefügten Text zusammen mit Zeilenumbrüchen aufteilen.',
            maxTags: 'Höchstzahl an Tags, die das Feld annimmt.',
            validateTag:
              'Prüft jeden Tag vor dem Hinzufügen; die zurückgegebene Meldung erscheint unter dem Feld.',
            value: 'Die Tags im Feld, bidirektional bindbar über [(value)].',
            changed:
              'Wird mit der ganzen Liste ausgelöst, sobald ein Tag hinzugefügt oder entfernt wird.',
            focused: 'Wird ausgelöst, wenn das Feld den Fokus erhält.',
            blurred: 'Wird ausgelöst, wenn das Feld den Fokus verliert.',
          },
          lightbox: {
            ariaLabelledby:
              'IDs der Elemente, deren Text die Komponente benennt, etwa eine Überschrift, verwendet anstelle von ariaLabel.',
            size: 'Visuelle Größe der Bedienelemente und Bildunterschriften.',
            loop: 'Führt vom letzten Foto zum ersten und vom ersten zum letzten.',
            photos:
              'Die anzuzeigenden Fotos, jeweils mit src, Alternativtext und optional Vorschaubild und Bildunterschrift.',
            opened:
              'Wird ausgelöst, wenn ein Foto geöffnet wird, mit seiner Position ab 0.',
            closed: 'Wird ausgelöst, wenn das geöffnete Foto geschlossen wird.',
            open: 'Öffnet das Foto an der angegebenen Position, gezählt ab 0.',
            close:
              'Schließt das geöffnete Foto und setzt den Fokus auf sein Vorschaubild.',
          },
          calendar: {
            ariaLabelledby:
              'IDs der Elemente, deren Text die Komponente benennt, etwa eine Überschrift, verwendet anstelle von ariaLabel.',
            size: 'Visuelle Größe des Kalenders.',
            disabled: 'Macht alle Daten und die Monatsnavigation nicht verfügbar.',
            mode: 'Wählt ein einzelnes Datum oder im Modus range ein Start- und Enddatum, wobei nur die beiden Enden verfügbare Tage sein müssen.',
            minDate:
              'Frühestes Datum, das der Nutzer auswählen kann; Daten davor sind im Kalender deaktiviert.',
            maxDate:
              'Spätestes Datum, das der Nutzer auswählen kann; Daten danach sind im Kalender deaktiviert.',
            disabledWeekdays:
              'Wochentage, die nicht auswählbar sind, als Zahlen von 0 für Sonntag bis 6 für Samstag.',
            disabledDates:
              'Einzelne Daten und inklusive Zeiträume mit Start und Ende, die nicht auswählbar sind, zusätzlich zu den Grenzen minDate und maxDate.',
            weekStartsOn:
              'Erster Tag der Woche im Kalenderraster (0 für Sonntag, 1 für Montag).',
            locale:
              'BCP-47-Sprach-Tag, das für die Datumsformatierung verwendet wird, mit dem globalen Sprachraum als Standard, wenn weggelassen.',
            value: 'Aktuell ausgewähltes Datum, bidirektional bindbar über [(value)].',
            range:
              'Ausgewähltes Start- und Enddatum im Modus range, bidirektional bindbar über [(range)].',
            changed: 'Wird ausgelöst, wenn der Benutzer ein Datum wählt.',
            rangeChanged:
              'Wird im Modus range ausgelöst, wenn der Benutzer das zweite Ende eines Zeitraums wählt.',
            label: 'Textlabel, das über dem Feld gerendert wird.',
            labelIcon:
              'Optionale Icon-Komponente, die vor dem Beschriftungstext gerendert wird.',
            hint: 'Hilfetext unter dem Feld, ausgeblendet, solange ein Fehler angezeigt wird.',
            errorMsg:
              'Fehlermeldung unter dem Feld, die den Hinweis ersetzt und das Feld als ungültig kennzeichnet.',
            required: 'Kennzeichnet das Feld als erforderlich.',
            optional:
              'Fügt nach dem Label einen gedämpften Hinweis „(optional)“ hinzu, sofern nicht auch required gesetzt ist.',
            readonly:
              'Verhindert die Auswahl von Daten, während die Monate weiter durchgeblättert werden können.',
            monthChanged:
              'Wird mit dem ersten Tag des angezeigten Monats ausgelöst, für den anfänglichen Monat und jeden weiteren, damit dessen Verfügbarkeit geladen werden kann.',
            id: 'id, die auf das Feld und das Label for angewendet wird, automatisch generiert, wenn weggelassen.',
          },
          carousel: {
            next: 'Zeigt die nächste Folie oder bleibt ohne loop auf der letzten.',
            previous: 'Zeigt die vorherige Folie oder bleibt ohne loop auf der ersten.',
            ariaLabelledby:
              'IDs der Elemente, deren Text die Komponente benennt, etwa eine Überschrift, verwendet anstelle von ariaLabel.',
            size: 'Visuelle Größe der Zurück-, Weiter-, Pause- und Punkt-Bedienelemente.',
            index:
              'Position der angezeigten Folie, ab 0 gezählt, bidirektional bindbar über [(index)].',
            loop: 'Führt von der letzten Folie zur ersten und von der ersten zur letzten; autoplay läuft immer im Kreis.',
            autoplay:
              'Blättert die Folien selbst weiter, mit einer Schaltfläche zum Anhalten; hält unter dem Mauszeiger oder Tastaturfokus an und wartet auf die Schaltfläche, wenn der Besucher reduzierte Bewegung bevorzugt.',
            interval: 'Millisekunden, die jede Folie bei autoplay stehen bleibt.',
            slidesPerView:
              'Höchstzahl gleichzeitig gezeigter Folien; es sind weniger, wenn sie sonst schmaler als minSlideWidth würden.',
            minSlideWidth:
              'Geringste Breite einer Folie in Pixeln, bevor weniger gleichzeitig gezeigt werden.',
            peek: 'Pixel der nächsten Folie, die am Rand sichtbar bleiben, höchstens ein Viertel des Karussells.',
            gap: 'Pixel zwischen den Folien, wenn mehr als eine zu sehen ist.',
          },
          'carousel-slide': {
            label:
              'Benennt die Folie für Screenreader, vor ihrer Position unter den anderen.',
          },
          'bar-chart': {
            ariaLabelledby:
              'IDs der Elemente, deren Text die Komponente benennt, etwa eine Überschrift, verwendet anstelle von ariaLabel.',
            labels: 'Kategoriebeschriftungen entlang der Kategorieachse, eine pro Wert.',
            series:
              'Die darzustellenden Reihen, jeweils mit einem Namen, einem Wert pro Beschriftung und einer optionalen Farbe.',
            orientation:
              'Richtung, in die sich die Balken von der Grundlinie aus erstrecken.',
            stacked:
              'Stapelt die Reihen jeder Beschriftung zu einem Balken, statt sie nebeneinander zu gruppieren.',
            showGrid: 'Zeichnet Rasterlinien an jedem Teilstrich der Werteachse.',
            showLegend:
              'Zeigt eine Legende unter dem Diagramm an, wenn es mehr als eine Reihe darstellt.',
            showValues:
              'Gibt den Wert jedes Balkens an seinem Ende aus, bei gestapelten Balken die Summe jedes Stapels.',
            height:
              'Höhe des Diagrammbereichs in Pixeln; die Breite füllt den Container aus.',
            size: 'Visuelle Größe des Achsen-, Legenden- und Tooltip-Texts.',
            animation:
              'Einblendanimation, die bei jeder Datenänderung erneut abgespielt wird: von der Grundlinie wachsen, kaskadierend eine Beschriftung nach der anderen, einblenden oder keine.',
            animationDuration: 'Dauer der Einblendanimation in Millisekunden.',
            formatValue:
              'Formatiert Werte auf der Achse, im Tooltip und in der Datentabelle; standardmäßig nach dem aktiven Gebietsschema gruppiert.',
            pointClick:
              'Wird ausgelöst, wenn ein Balken angeklickt oder mit der Eingabetaste oder Leertaste ausgewählt wird.',
            activePointChange:
              'Wird ausgelöst, wenn sich der hervorgehobene Balken per Zeiger oder Tastatur ändert, mit null, sobald die Hervorhebung aufgehoben ist.',
            showAxisBreak:
              'Beginnt in einem vertikalen Diagramm mit ausschließlich positiven Werten die Werteachse nahe dem kürzesten Balken statt bei null und kennzeichnet den Schnitt mit einem Bruchsymbol.',
            xLabelOrientation:
              'Wie die Kategoriebeschriftungen unter einem vertikalen Diagramm stehen: waagerecht, um 45 Grad, um 90 Grad oder automatisch, also um 45, dann 90 Grad gedreht, wenn es eng wird.',
            referenceLines:
              'Gestrichelte Linien quer über die Zeichenfläche bei festgelegten Werten, etwa einem Ziel oder einem Durchschnitt, jeweils mit optionaler Beschriftung und Farbe; die Werteachse erweitert sich, um sie einzuschließen.',
          },
          'candlestick-chart': {
            ariaLabelledby:
              'IDs der Elemente, deren Text die Komponente benennt, etwa eine Überschrift, verwendet anstelle von ariaLabel.',
            data: 'Die zu zeichnenden Kerzen, älteste zuerst, jede mit einer Beschriftung sowie Eröffnungs-, Hoch-, Tief- und Schlusskurs; eine Kerze, der ein Kurs fehlt, hinterlässt eine Lücke. Ein optionales Volumen zeichnet einen Balken im Volumenbereich unter den Kerzen.',
            visibleXSpan:
              'Anzahl der gleichzeitig sichtbaren Kerzen; längere Daten öffnen bei den neuesten Kerzen und lassen sich per Trackpad, Umschalt + Mausrad, Ziehen oder Pfeiltasten verschieben, wobei sich Kurs- und Volumenachse an die sichtbaren Kerzen anpassen. Eine Trackpad-Pinch-Geste oder Strg + Mausrad vergrößert oder verkleinert den Ausschnitt.',
            hollow:
              'Zeichnet steigende Kerzen als Umriss und fallende gefüllt, sodass sich die Richtung auch ohne Farbe ablesen lässt.',
            risingColor:
              'Beliebige CSS-Farbe für steigende Kerzen; standardmäßig die Erfolgsfarbe.',
            fallingColor:
              'Beliebige CSS-Farbe für fallende Kerzen; standardmäßig die Fehlerfarbe.',
            showGrid:
              'Zeichnet Rasterlinien an jedem Teilstrich der Kurs- und der Volumenachse.',
            showVolume:
              'Zeichnet unter den Kerzen einen Bereich mit Volumenbalken und eigener Achse, sobald eine Kerze ein Volumen hat; im Tooltip und in der Datentabelle bleibt das Volumen in jedem Fall erhalten.',
            xLabelOrientation:
              'Wie die Zeitraumbeschriftungen stehen: waagerecht, um 45 Grad, um 90 Grad oder automatisch, also um 45, dann 90 Grad gedreht, wenn es eng wird.',
            referenceLines:
              'Gestrichelte Linien quer über das Diagramm bei festgelegten Kursen, etwa einem Kaufkurs oder einem gleitenden Durchschnitt, jeweils mit optionaler Beschriftung und Farbe; die Kursachse erweitert sich, um sie einzuschließen.',
            height:
              'Höhe des Diagrammbereichs in Pixeln; die Breite füllt den Container aus.',
            size: 'Visuelle Größe des Achsen- und Tooltip-Texts.',
            animation:
              'Einblendanimation, die bei jeder Datenänderung erneut abgespielt wird: jede Kerze aus ihrem Eröffnungskurs wachsen, kaskadierend eine Kerze nach der anderen, einblenden oder keine.',
            animationDuration: 'Dauer der Einblendanimation in Millisekunden.',
            formatValue:
              'Formatiert Werte auf der Achse, im Tooltip und in der Datentabelle; standardmäßig nach dem aktiven Gebietsschema gruppiert.',
            formatVolume:
              'Formatiert Volumen auf der Volumenachse, im Tooltip und in der Datentabelle; standardmäßig in einer Kurzform des aktiven Gebietsschemas, etwa 1,2 Mio.',
            candleClick:
              'Wird ausgelöst, wenn eine Kerze angeklickt oder mit der Eingabetaste oder Leertaste ausgewählt wird.',
            activeCandleChange:
              'Wird ausgelöst, wenn sich die hervorgehobene Kerze per Zeiger oder Tastatur ändert, mit null, sobald die Hervorhebung aufgehoben ist.',
            visibleRangeChange:
              'Wird mit Anfang und Ende des sichtbaren Bereichs, gezählt in Kerzen, ausgelöst, wenn ein Diagramm mit Ausschnitt verschoben wird. Wird auch beim Zoomen des Ausschnitts ausgelöst.',
          },
          'waterfall-chart': {
            ariaLabelledby:
              'IDs der Elemente, deren Text die Komponente benennt, etwa eine Überschrift, verwendet anstelle von ariaLabel.',
            data: 'Die zu zeichnenden Schritte in Reihenfolge, jeder mit einer Beschriftung und dem Anstieg oder Rückgang, den er in der laufenden Summe bewirkt; ein Summenschritt steht mit der bisherigen laufenden Summe auf der Grundlinie oder setzt sie auf seinen eigenen Wert zurück, etwa einen Anfangsbestand. Eine Veränderung ohne Wert hinterlässt eine Lücke.',
            risingColor:
              'Beliebige CSS-Farbe für Anstiege; standardmäßig die Erfolgsfarbe.',
            fallingColor:
              'Beliebige CSS-Farbe für Rückgänge; standardmäßig die Fehlerfarbe.',
            totalColor:
              'Beliebige CSS-Farbe für Summen; standardmäßig die erste Farbe der Diagrammpalette.',
            showGrid: 'Zeichnet Rasterlinien an jedem Teilstrich der Werteachse.',
            showValues:
              'Schreibt jede Veränderung mit Vorzeichen und jede Summe hinter das Ende ihres Balkens.',
            showConnectors:
              'Verbindet jeden Balken mit dem nächsten auf Höhe der laufenden Summe zwischen ihnen.',
            xLabelOrientation:
              'Wie die Schrittbeschriftungen stehen: waagerecht, um 45 Grad, um 90 Grad oder automatisch, also um 45, dann 90 Grad gedreht, wenn es eng wird.',
            referenceLines:
              'Gestrichelte Linien quer über die Zeichenfläche bei festgelegten Werten, etwa einem Ziel oder einem Durchschnitt, jeweils mit optionaler Beschriftung und Farbe; die Werteachse erweitert sich, um sie einzuschließen.',
            height:
              'Höhe des Diagrammbereichs in Pixeln; die Breite füllt den Container aus.',
            size: 'Visuelle Größe des Achsen- und Tooltip-Texts.',
            animation:
              'Einblendanimation, die bei jeder Datenänderung erneut abgespielt wird: jeden Balken aus der Höhe wachsen, auf der er beginnt, kaskadierend ein Schritt nach dem anderen, einblenden oder keine.',
            animationDuration: 'Dauer der Einblendanimation in Millisekunden.',
            formatValue:
              'Formatiert Werte auf der Achse, im Tooltip und in der Datentabelle; standardmäßig nach dem aktiven Gebietsschema gruppiert.',
            stepClick:
              'Wird ausgelöst, wenn ein Balken angeklickt oder mit der Eingabetaste oder Leertaste ausgewählt wird.',
            activeStepChange:
              'Wird ausgelöst, wenn sich der hervorgehobene Balken per Zeiger oder Tastatur ändert, mit null, sobald die Hervorhebung aufgehoben ist.',
          },
          heatmap: {
            ariaLabelledby:
              'IDs der Elemente, deren Text die Komponente benennt, etwa eine Überschrift, verwendet anstelle von ariaLabel.',
            rows: 'Zeilenbeschriftungen von oben nach unten; jede benennt ein Array von Werten.',
            columns:
              'Spaltenbeschriftungen von links nach rechts; jede benennt einen Wert in jeder Zeile.',
            values:
              'Ein Array pro Zeile mit einem Wert pro Spalte; ein fehlender Wert oder null lässt seine Zelle leer.',
            scale:
              'Wie Werte auf Farbe abgebildet werden: ein Farbton von blass bis kräftig bei einer sequenziellen Skala oder zwei Farbtöne, die bei einer divergierenden Skala von einer neutralen Mitte ausgehen.',
            min: 'Wert am unteren Ende der Skala; standardmäßig der kleinste Wert. Kleinere Werte erhalten die Endfarbe.',
            max: 'Wert am oberen Ende der Skala; standardmäßig der größte Wert. Größere Werte erhalten die Endfarbe.',
            midpoint:
              'Wert in der neutralen Mitte einer divergierenden Skala; die Skala reicht zu beiden Seiten so weit wie das entferntere Ende, sodass gleiche Abstände gleich kräftig erscheinen.',
            color:
              'Beliebige CSS-Farbe für eine sequenzielle Skala; standardmäßig die erste Farbe der Diagrammpalette.',
            lowColor:
              'Beliebige CSS-Farbe für Werte unterhalb der Mitte einer divergierenden Skala; standardmäßig die Fehlerfarbe.',
            highColor:
              'Beliebige CSS-Farbe für Werte oberhalb der Mitte einer divergierenden Skala; standardmäßig die Erfolgsfarbe.',
            showValues: 'Schreibt jeden Wert in seine Zelle, wo er hineinpasst.',
            showLegend: 'Zeigt die Farbskala mit ihren Endwerten unter dem Raster.',
            xLabelOrientation:
              'Wie die Spaltenbeschriftungen stehen: waagerecht, um 45 Grad, um 90 Grad oder automatisch, also um 45, dann 90 Grad gedreht, wenn es eng wird.',
            height:
              'Höhe des Diagrammbereichs in Pixeln; die Breite füllt den Container aus.',
            size: 'Visuelle Größe des Beschriftungs-, Wert-, Legenden- und Tooltip-Texts.',
            animation:
              'Einblendanimation, die bei jeder Datenänderung erneut abgespielt wird: alle Zellen gemeinsam einblenden, kaskadierend von der oberen linken Ecke aus oder keine.',
            animationDuration: 'Dauer der Einblendanimation in Millisekunden.',
            formatValue:
              'Formatiert Werte in den Zellen, der Legende, dem Tooltip und der Datentabelle; standardmäßig nach dem aktiven Gebietsschema gruppiert.',
            cellClick:
              'Wird ausgelöst, wenn eine Zelle angeklickt oder mit der Eingabetaste oder Leertaste ausgewählt wird.',
            activeCellChange:
              'Wird ausgelöst, wenn sich die hervorgehobene Zelle per Zeiger oder Tastatur ändert, mit null, sobald die Hervorhebung aufgehoben ist.',
          },
          treemap: {
            ariaLabelledby:
              'IDs der Elemente, deren Text die Komponente benennt, etwa eine Überschrift, verwendet anstelle von ariaLabel.',
            data: 'Die zu zeichnenden Elemente, jedes mit einer Beschriftung und einem Wert, der seine Kachel bemisst, sowie optional einer Veränderung und einer Farbe; ein Element ohne positiven Wert zeichnet keine Kachel.',
            color:
              'Beliebige CSS-Farbe für alle Kacheln; standardmäßig die erste Farbe der Diagrammpalette.',
            colorByChange:
              'Färbt jede Kachel stattdessen nach ihrer Veränderung ein: Anstiege und Rückgänge erhalten den positiven und negativen Ton, umso kräftiger, je größer die Veränderung, und eine Kachel ohne Veränderung bleibt neutral.',
            changeRange:
              'Größe der Veränderung, bei der eine Kachel ihre volle Farbe erreicht; standardmäßig die größte Veränderung.',
            risingColor:
              'Beliebige CSS-Farbe für Anstiege; standardmäßig die Erfolgsfarbe.',
            fallingColor:
              'Beliebige CSS-Farbe für Rückgänge; standardmäßig die Fehlerfarbe.',
            showValues:
              'Schreibt den Wert jeder Kachel, oder beim Einfärben nach Veränderung ihre Veränderung, unter ihre Beschriftung, wo er hineinpasst.',
            height:
              'Höhe des Diagrammbereichs in Pixeln; die Breite füllt den Container aus.',
            size: 'Visuelle Größe des Beschriftungs-, Wert- und Tooltip-Texts.',
            animation:
              'Einblendanimation, die bei jeder Datenänderung erneut abgespielt wird: jede Kachel aus ihrer Mitte wachsen, einblenden oder keine.',
            animationDuration: 'Dauer der Einblendanimation in Millisekunden.',
            formatValue:
              'Formatiert Werte auf den Kacheln, im Tooltip und in der Datentabelle; standardmäßig nach dem aktiven Gebietsschema gruppiert.',
            formatChange:
              'Formatiert Veränderungen, die dann bei positivem Wert ein Pluszeichen erhalten; standardmäßig formatValue.',
            tileClick:
              'Wird ausgelöst, wenn eine Kachel angeklickt oder mit der Eingabetaste oder Leertaste ausgewählt wird.',
            activeTileChange:
              'Wird ausgelöst, wenn sich die hervorgehobene Kachel per Zeiger oder Tastatur ändert, mit null, sobald die Hervorhebung aufgehoben ist.',
          },
          'scatter-chart': {
            ariaLabelledby:
              'IDs der Elemente, deren Text die Komponente benennt, etwa eine Überschrift, verwendet anstelle von ariaLabel.',
            series:
              'Die darzustellenden Reihen, jeweils mit einem Namen, einer optionalen Farbe und ihren Punkten: einem x- und einem y-Wert, einer optionalen Beschriftung wie einem Wanderweg und einer optionalen Größe, die den Punkt zur Blase macht. Ein Punkt ohne endlichen x- oder y-Wert wird ausgelassen.',
            xTitle:
              'Name der horizontalen Achse, etwa Distanz; wird darunter angezeigt und mit jedem Punkt vorgelesen.',
            yTitle:
              'Name der vertikalen Achse, etwa Anstieg; wird daneben angezeigt und mit jedem Punkt vorgelesen.',
            sizeTitle:
              'Name der Blasengröße, etwa Dauer; wird im Tooltip angezeigt und mit jedem Punkt vorgelesen.',
            maxBubbleRadius:
              'Radius der größten Blase in Pixeln; die übrigen werden nach Fläche verkleinert.',
            showGrid: 'Zeichnet Rasterlinien an jedem Teilstrich beider Achsen.',
            showLegend:
              'Zeigt eine Legende unter dem Diagramm an, wenn es mehr als eine Reihe darstellt.',
            referenceLines:
              'Gestrichelte Linien quer über die Zeichenfläche bei festgelegten y-Werten, etwa einem Zielanstieg, jeweils mit optionaler Beschriftung und Farbe; die vertikale Achse erweitert sich, um sie einzuschließen.',
            xReferenceLines:
              'Gestrichelte Linien senkrecht durch die Zeichenfläche bei festgelegten x-Werten, etwa einem Distanzlimit, jeweils mit optionaler Beschriftung und Farbe; die horizontale Achse erweitert sich, um sie einzuschließen.',
            height:
              'Höhe des Diagrammbereichs in Pixeln; die Breite füllt den Container aus.',
            size: 'Visuelle Größe des Achsen-, Legenden- und Tooltip-Texts.',
            animation:
              'Einblendanimation, die bei jeder Datenänderung erneut abgespielt wird: jeden Punkt von links nach rechts aus seiner Mitte aufspringen lassen, einblenden oder keine.',
            animationDuration: 'Dauer der Einblendanimation in Millisekunden.',
            formatX:
              'Formatiert x-Werte auf der Achse, im Tooltip und in der Datentabelle; standardmäßig nach dem aktiven Gebietsschema gruppiert.',
            formatY:
              'Formatiert y-Werte auf der Achse, im Tooltip und in der Datentabelle; standardmäßig nach dem aktiven Gebietsschema gruppiert.',
            formatSize:
              'Formatiert Blasengrößen im Tooltip und in der Datentabelle; standardmäßig nach dem aktiven Gebietsschema gruppiert.',
            pointClick:
              'Wird ausgelöst, wenn ein Punkt angeklickt oder mit der Eingabetaste oder Leertaste ausgewählt wird.',
            activePointChange:
              'Wird ausgelöst, wenn sich der hervorgehobene Punkt per Zeiger oder Tastatur ändert, mit null, sobald die Hervorhebung aufgehoben ist.',
          },
          'line-chart': {
            stacked:
              'Legt jede Reihe als gefüllte Fläche auf die vorherigen, sodass die Höhe des Stapels ihre Summe ist.',
            ariaLabelledby:
              'IDs der Elemente, deren Text die Komponente benennt, etwa eine Überschrift, verwendet anstelle von ariaLabel.',
            labels:
              'Name jedes Punkts, einer pro Wert, als Titel seines Tooltips und seiner Zeile in der Datentabelle; beschriftet auch die x-Achse, sofern xTicks nicht gesetzt ist.',
            series:
              'Die darzustellenden Reihen, jeweils mit einem Namen, einem Wert pro Beschriftung (null lässt eine Lücke) und einer optionalen Farbe.',
            xValues:
              'Position jedes Punkts auf der x-Achse, einer pro Wert in aufsteigender Reihenfolge, sodass die Punkte proportional auseinanderliegen; ohne Angabe gleichmäßig nach Index verteilt.',
            xTicks:
              'Beschriftete Markierungen entlang der x-Achse anstelle der Punktbeschriftungen, jede an ihrem Wert auf der x-Skala; sie müssen mit keinem Punkt übereinstimmen. Die Achse erweitert sich, um Markierungen außerhalb der Punkte einzuschließen.',
            showAxisBreak:
              'Kennzeichnet den Fuß einer y-Achse, die nicht bei null beginnt, mit einem Bruchsymbol.',
            xLabelOrientation:
              'Wie die Beschriftungen der x-Achse stehen: waagerecht, um 45 Grad, um 90 Grad oder automatisch, also waagerecht, solange sie passen, und um 45, dann 90 Grad gedreht, wenn es eng wird.',
            visibleXSpan:
              'Breite des gleichzeitig sichtbaren x-Bereichs in den Einheiten von xValues (oder von Indizes); längere Daten öffnen beim neuesten Abschnitt und lassen sich per Trackpad, Umschalt + Mausrad, Ziehen oder Pfeiltasten verschieben, wobei sich die y-Achse an die sichtbaren Punkte anpasst. Eine Trackpad-Pinch-Geste oder Strg + Mausrad vergrößert oder verkleinert den Ausschnitt.',
            curve: 'Wie die Linie zwischen den Punkten verläuft.',
            showArea:
              'Füllt die Fläche unter jeder Linie mit einem hellen Schimmer ihrer Farbe.',
            showPoints: 'Markiert jeden Wert mit einem Punkt.',
            connectGaps:
              'Führt jede Linie über ihre fehlenden Werte hinweg fort, statt sie dort zu unterbrechen, sodass an unterschiedlichen Stellen gemessene Reihen jeweils eine Linie bleiben.',
            showGrid:
              'Zeichnet horizontale Rasterlinien an jedem Teilstrich der y-Achse.',
            showLegend:
              'Zeigt eine Legende unter dem Diagramm an, wenn es mehr als eine Reihe darstellt.',
            yMin: 'Untergrenze der y-Achse; wird aus den Daten abgeleitet, wenn nicht gesetzt.',
            yMax: 'Obergrenze der y-Achse; wird aus den Daten abgeleitet, wenn nicht gesetzt.',
            maxYStep:
              'Größter Abstand zwischen den Markierungen der y-Achse; ein größerer Bereich erhält mehr Markierungen statt größerer Abstände.',
            height:
              'Höhe des Diagrammbereichs in Pixeln; die Breite füllt den Container aus.',
            size: 'Visuelle Größe des Achsen-, Legenden- und Tooltip-Texts.',
            animation:
              'Einblendanimation, die bei jeder Datenänderung erneut abgespielt wird: jede Linie zeichnen, von links nach rechts aufdecken, einblenden, von der Grundlinie aufsteigen oder keine.',
            animationDuration: 'Dauer der Einblendanimation in Millisekunden.',
            formatValue:
              'Formatiert Werte auf der Achse, im Tooltip und in der Datentabelle; standardmäßig nach dem aktiven Gebietsschema gruppiert.',
            pointClick:
              'Wird ausgelöst, wenn ein Punkt angeklickt oder mit der Eingabetaste oder Leertaste ausgewählt wird.',
            activePointChange:
              'Wird ausgelöst, wenn sich der hervorgehobene Punkt per Zeiger oder Tastatur ändert, mit null, sobald die Hervorhebung aufgehoben ist.',
            visibleRangeChange:
              'Wird mit Anfang und Ende des sichtbaren x-Bereichs ausgelöst, wenn ein Diagramm mit Ausschnitt verschoben wird. Wird auch beim Zoomen des Ausschnitts ausgelöst.',
            referenceLines:
              'Gestrichelte Linien quer über die Zeichenfläche bei festgelegten Werten, etwa einem Ziel oder einem Durchschnitt, jeweils mit optionaler Beschriftung und Farbe; die y-Achse erweitert sich, um sie einzuschließen, sofern yMin oder yMax sie nicht abschneiden.',
          },
          'pie-chart': {
            ariaLabelledby:
              'IDs der Elemente, deren Text die Komponente benennt, etwa eine Überschrift, verwendet anstelle von ariaLabel.',
            data: 'Die Segmente, die im Uhrzeigersinn ab zwölf Uhr gezeichnet werden, jeweils mit einer Beschriftung, einem Wert und einer optionalen Farbe.',
            variant:
              'Ein ausgefülltes Kreisdiagramm oder ein Ringdiagramm mit leerer Mitte.',
            showLegend: 'Zeigt unter dem Diagramm eine Legende aller Segmente an.',
            showPercentages:
              'Ergänzt den Legendeneintrag jedes Segments um seinen Anteil an der Gesamtsumme.',
            height:
              'Größter Durchmesser des Diagramms in Pixeln; es schrumpft, um in einen schmaleren Container zu passen.',
            size: 'Visuelle Größe des Legenden- und Tooltip-Texts.',
            animation:
              'Einblendanimation, die bei jeder Datenänderung erneut abgespielt wird: im Uhrzeigersinn aufziehen, aus der Mitte wachsen, einblenden oder keine.',
            animationDuration: 'Dauer der Einblendanimation in Millisekunden.',
            formatValue:
              'Formatiert Werte im Tooltip und in der Datentabelle; standardmäßig nach dem aktiven Gebietsschema gruppiert.',
            sliceClick:
              'Wird ausgelöst, wenn ein Segment angeklickt oder mit der Eingabetaste oder Leertaste ausgewählt wird.',
            activeSliceChange:
              'Wird ausgelöst, wenn sich das hervorgehobene Segment per Zeiger oder Tastatur ändert, mit null, sobald die Hervorhebung aufgehoben ist.',
            showTotal:
              'Zeigt die Summe aller Segmente in der Mitte eines Ringdiagramms an.',
            totalLabel:
              'Beschriftung unter der Summe eines Ringdiagramms; standardmäßig ein lokalisiertes „Gesamt“.',
          },
          sparkline: {
            ariaLabelledby:
              'IDs der Elemente, deren Text die Komponente benennt, etwa eine Überschrift, verwendet anstelle von ariaLabel.',
            data: 'Die darzustellenden Werte, die ältesten zuerst; null lässt eine Lücke.',
            variant:
              'Zeichnet die Werte als Linie, als Linie über einer gefüllten Fläche oder als Balken.',
            curve:
              'Wie eine Linie oder Fläche zwischen den Werten verläuft: gerade, geglättet oder in Stufen.',
            markers:
              'Hervorgehobene Werte: der neueste, der neueste mit dem höchsten und niedrigsten, alle Werte oder keiner. Eine Linie oder Fläche markiert sie mit einem Punkt; bei Balken werden alle anderen abgeblendet.',
            color:
              'Beliebige CSS-Farbe; standardmäßig die erste Farbe der Diagrammpalette.',
            startAtZero:
              'Lässt die Skala einer Linie oder Fläche bei null beginnen, sodass die Höhe die tatsächliche Größe jedes Werts zeigt statt einer Nahaufnahme seiner Schwankungen. Balken beginnen immer bei null.',
            showTooltip:
              'Zeigt den Wert unter dem Zeiger in einem Tooltip, beim Überfahren oder während ein Finger darübergleitet.',
            height: 'Höhe in Pixeln; die Breite füllt den Container.',
            animation:
              'Einblendanimation, die bei jeder Datenänderung erneut abgespielt wird: die Linie nachzeichnen oder die Balken wachsen lassen, einblenden oder keine.',
            animationDuration: 'Dauer der Einblendanimation in Millisekunden.',
            formatValue:
              'Formatiert die Werte im Tooltip und die, die Hilfstechnologien vorgelesen werden; standardmäßig nach dem aktiven Gebietsschema gruppiert.',
          },
          stat: {
            label: 'Name der Kennzahl, über ihr angezeigt.',
            value: 'Die Kennzahl für den aktuellen Zeitraum.',
            previousValue:
              'Die Kennzahl für den vorherigen Zeitraum; die Veränderung dazu erscheint unter dem Wert.',
            changeFormat:
              'Gibt die Veränderung als Anteil am vorherigen Wert oder als Differenz aus; eine Veränderung ausgehend von null erscheint immer als Differenz.',
            invertTone:
              'Wertet einen Anstieg als schlecht und einen Rückgang als gut, etwa bei Kosten, und tauscht so den positiven und den negativen Farbton.',
            caption: 'Text nach der Veränderung, etwa „ggü. Vormonat“.',
            sparkline:
              'Werte für eine Sparkline unter der Kennzahl, die ältesten zuerst; null lässt eine Lücke.',
            sparklineVariant:
              'Zeichnet die Sparkline als Linie, als Linie über einer gefüllten Fläche oder als Balken.',
            variant:
              'Eine umrandete Kachel, eine dezente Füllung oder gar keine Fläche, um in einer Karte zu stehen.',
            size: 'Visuelle Größe von Text, Abständen und Sparkline.',
            formatValue:
              'Formatiert den Wert, eine absolute Veränderung und die Werte der Sparkline; standardmäßig für die aktive Sprache gruppiert.',
          },
          gauge: {
            ariaLabelledby:
              'IDs der Elemente, deren Text die Komponente benennt, etwa eine Überschrift, verwendet anstelle von ariaLabel.',
            value:
              'Der anzuzeigende Wert; ein Wert außerhalb der Skala füllt den Bogen bis zum näheren Ende.',
            min: 'Beginn der Skala, am linken Ende des Bogens.',
            max: 'Ende der Skala, am rechten Ende des Bogens.',
            bands:
              'Abschnitte der Skala, als Ring um den Bogen gezeichnet, jeweils mit Anfang, Ende sowie optionaler Beschriftung und Farbe; ein Wert auf der Grenze zweier Bereiche gehört zum späteren.',
            caption:
              'Text unter dem Wert; standardmäßig die Beschriftung des Bereichs, in den der Wert fällt.',
            color:
              'Beliebige CSS-Farbe für den Bogen; standardmäßig die Farbe des Bereichs, in den der Wert fällt, sonst die erste Farbe der Diagrammpalette.',
            showLimits: 'Gibt Minimum und Maximum unter den Enden des Bogens aus.',
            width:
              'Größte Breite der Anzeige in Pixeln; in einem schmaleren Container schrumpft sie.',
            size: 'Visuelle Größe des Zusatztexts und der Grenzwerte.',
            animation:
              'Einstiegsanimation, wiederholt bei jeder Änderung der Animationseinstellungen: den Bogen bis zum Wert füllen, einblenden oder keine. Beide lassen den Bogen auch sanft zu jedem neuen Wert gleiten.',
            animationDuration:
              'Dauer der Einstiegsanimation und des Übergangs zu einem neuen Wert in Millisekunden.',
            formatValue:
              'Formatiert den Wert, die Grenzwerte und die vorgelesenen Werte; standardmäßig für die aktive Sprache gruppiert.',
          },
          timeline: {
            items: 'Die anzuzeigenden Ereignisse, in Reihenfolge.',
            orientation: 'Richtung, in die die Zeitleiste verläuft.',
            align:
              'Platzierung des Inhalts relativ zur Linie; alternate gilt nur für vertikale Zeitleisten.',
            size: 'Visuelle Größe der Zeitleiste.',
          },
          toast: {
            size: 'Visuelle Größe, die auf jeden Toast im Stapel angewendet wird.',
            position:
              'Ecke oder Rand des Viewports, an dem der Toast-Stapel verankert ist.',
            dismissible: 'Zeigt auf jedem Toast einen Schließen-Button.',
            'ToastService.show':
              'Zeigt einen Toast und gibt seine ID zurück. Nachricht und Titel akzeptieren jeweils einen einfachen String oder Hervorhebungssegmente. Eine Aktion fügt eine Schaltfläche hinzu, die den Toast auch schließt.',
            'ToastService.success': 'Zeigt einen Erfolgs-Toast und gibt seine ID zurück.',
            'ToastService.error': 'Zeigt einen Fehler-Toast und gibt seine ID zurück.',
            'ToastService.warning':
              'Zeigt einen Warnungs-Toast und gibt seine ID zurück.',
            'ToastService.info': 'Zeigt einen Info-Toast und gibt seine ID zurück.',
            'ToastService.dismiss':
              'Entfernt den Toast mit der angegebenen ID, sofern er noch sichtbar ist.',
            'ToastService.clear': 'Entfernt alle aktuell sichtbaren Toasts.',
            'ToastService.pause':
              'Hält alle Countdowns zum automatischen Ausblenden an und behält die verbleibende Zeit jedes Toasts.',
            'ToastService.resume': 'Setzt die von pause angehaltenen Countdowns fort.',
          },
          input: {
            ariaLabelledby:
              'IDs der Elemente, deren Text das Feld benennt, etwa ein Label außerhalb der Komponente, weitergereicht an das native aria-labelledby-Attribut.',
            changed: 'Wird mit dem neuen Wert ausgelöst, wann immer er sich ändert.',
            spellcheck:
              'Wert für das native spellcheck-Attribut, ohne Angabe bleibt die Browservorgabe bestehen.',
            keepIcon:
              'Zeigt das führende Icon auch, während das Feld einen Wert hat; bei false erscheint es nur zusammen mit dem Platzhalter.',
            role: 'ARIA-Rolle für das native Eingabefeld, z. B. combobox für einen Typeahead-Host.',
            ariaExpanded:
              'Aufgeklappt-Zustand eines gesteuerten Popups, weitergereicht als aria-expanded.',
            ariaControls:
              'id des Popup-Elements, das das Feld steuert, weitergereicht als aria-controls.',
            ariaActivedescendant:
              'id der aktiven Option im gesteuerten Popup, weitergereicht als aria-activedescendant.',
            ariaAutocomplete:
              'Hinweis auf das Autovervollständigungsverhalten, weitergereicht als aria-autocomplete.',
            labelIcon:
              'Optionale Icon-Komponente, die vor dem Beschriftungstext gerendert wird.',
            label: 'Textlabel, das über dem Feld gerendert wird.',
            type: 'Nativer Input-Typ (password fügt einen integrierten Anzeigen/Verbergen-Umschalter hinzu).',
            placeholder: 'Platzhalter, der angezeigt wird, solange das Feld leer ist.',
            typedPlaceholder:
              'Hinweise, die Zeichen für Zeichen mit blinkendem Cursor in das leere Feld getippt und in einer Schleife vom nächsten abgelöst werden; bei reduzierter Bewegung wechseln sie als Ganzes. Ersetzt placeholder, solange gesetzt.',
            size: 'Visuelle Größe des Feldes.',
            hint: 'Hilfetext unter dem Feld, ausgeblendet, solange ein Fehler angezeigt wird.',
            errorMsg:
              'Fehlermeldung unter dem Feld, die den Hinweis ersetzt und das Feld als ungültig kennzeichnet.',
            disabled: 'Deaktiviert das Feld.',
            readonly: 'Rendert das Feld schreibgeschützt.',
            required: 'Kennzeichnet das Feld als erforderlich.',
            optional:
              'Fügt nach dem Label einen gedämpften Hinweis „(optional)“ hinzu, sofern nicht auch required gesetzt ist.',
            autocomplete: 'Wert für das native autocomplete-Attribut.',
            list: 'id einer <datalist>, die für native Vorschläge zugeordnet wird.',
            autofocus:
              'Fokussiert das Feld einmalig, nachdem es zum ersten Mal gerendert wurde.',
            showPasswordToggle: 'Zeigt den Anzeige-Umschalter für Passwort-Eingaben.',
            clearable: 'Zeigt einen Löschen-Button, solange das Feld einen Wert hat.',
            id: 'id, die auf das native Input und das Label for angewendet wird, automatisch generiert, wenn weggelassen.',
            value: 'Aktueller Feldwert, bidirektional bindbar über [(value)].',
            blurred: 'Wird ausgelöst, wenn das Feld den Fokus verliert.',
            focused: 'Wird ausgelöst, wenn das Feld den Fokus erhält.',
            clear: 'Löscht den aktuellen Wert und stellt den Fokus auf das Feld zurück.',
            focus: 'Verschiebt den Tastaturfokus auf das zugrunde liegende native Feld.',
            togglePasswordVisibility:
              'Schaltet den Passwort-Anzeigezustand für type="password"-Eingaben um.',
            icon: 'Vorangestellte Symbolkomponente, die vor dem Text gerendert wird.',
            maxLength: 'Maximale Zeichenanzahl, die das Eingabefeld akzeptiert.',
            minLength: 'Mindestzeichenanzahl, übergeben als natives minlength-Attribut.',
          },
          'number-input': {
            allowNegative:
              'Ob negative Werte erlaubt sind; bei false wird der Wert auf 0 begrenzt.',
            ariaLabelledby:
              'IDs der Elemente, deren Text das Feld benennt, etwa ein Label außerhalb der Komponente, weitergereicht an das native aria-labelledby-Attribut.',
            labelIcon:
              'Optionale Icon-Komponente, die vor dem Beschriftungstext gerendert wird.',
            label: 'Textlabel, das über dem Feld gerendert wird.',
            placeholder: 'Platzhalter, der angezeigt wird, solange das Feld leer ist.',
            size: 'Visuelle Größe des Feldes.',
            hint: 'Hilfetext unter dem Feld, ausgeblendet, solange ein Fehler angezeigt wird.',
            errorMsg:
              'Fehlermeldung unter dem Feld, die den Hinweis ersetzt und das Feld als ungültig kennzeichnet.',
            disabled: 'Deaktiviert das Feld.',
            readonly: 'Rendert das Feld schreibgeschützt.',
            required: 'Kennzeichnet das Feld als erforderlich.',
            optional:
              'Fügt nach dem Label einen gedämpften Hinweis „(optional)“ hinzu, sofern nicht auch required gesetzt ist.',
            min: 'Minimalwert; eingegebene Werte werden beim Verlassen des Felds darauf begrenzt.',
            max: 'Maximalwert; eingegebene Werte werden beim Verlassen des Felds darauf begrenzt.',
            step: 'Betrag, den jeder Schritt mit den Pfeiltasten addiert oder subtrahiert.',
            decimals:
              'Feste Anzahl von Nachkommastellen, etwa 2 für 4.50; eingegebene Werte werden beim Verlassen des Felds darauf gerundet.',
            maxDigits:
              'Begrenzt, wie viele Zeichen das Feld annimmt und wie breit es dargestellt wird; ohne Angabe sechs Zeichen.',
            id: 'id, die auf das native Input und das Label for angewendet wird, automatisch generiert, wenn weggelassen.',
            value:
              'Aktueller Feldwert, null wenn leer, bidirektional bindbar über [(value)].',
            changed: 'Wird mit dem neuen Wert ausgelöst, wann immer er sich ändert.',
            focused: 'Wird ausgelöst, wenn das Feld den Fokus erhält.',
            blurred: 'Wird ausgelöst, wenn das Feld den Fokus verliert.',
            focus: 'Verschiebt den Tastaturfokus auf das zugrunde liegende native Feld.',
          },
          accordion: {
            size: 'Visuelle Größe des Akkordeons; jeder Eintrag erbt sie.',
            multi: 'Erlaubt, dass mehrere Einträge gleichzeitig aufgeklappt bleiben.',
            headingLevel:
              'Überschriftenebene (1-6), die auf jeden Eintrags-Header angewendet wird, damit sich das Akkordeon in die Seitengliederung einfügt.',
            highlightExpanded:
              'Tönt den Header eines geöffneten Eintrags ein und setzt Beschriftung, Icon und Pfeil in die Markenfarbe, damit er sich von den geschlossenen Einträgen abhebt.',
            expandedValues:
              'Werte der aufgeklappten Einträge, bidirektional bindbar über [(expandedValues)]; ein gesetzter Wert öffnet Einträge von Anfang an. Ohne multi bleibt nur der erste in Dokumentreihenfolge geöffnet.',
          },
          alert: {
            dismissible:
              'Zeigt einen Schließen-Button, mit dem der Nutzer die Meldung schließen kann.',
            variant:
              'Semantisches Farbschema, das Symbol und Palette der Meldung steuert.',
            visible:
              'Ob die Meldung angezeigt wird, bidirektional bindbar über [(visible)].',
            dismissed:
              'Wird ausgelöst, wenn der Nutzer die Meldung über ihren Schließen-Button schließt.',
            dismiss: 'Blendet die Meldung aus und gibt das dismissed-Ereignis aus.',
            size: 'Skaliert Text, Symbol und Abstand gemeinsam.',
            icon: 'Überschreibt das standardmäßige Statussymbol der Variante mit einer beliebigen Symbolkomponente.',
            live: 'Wie Hilfstechnologien die Meldung ansagen: auto unterbricht bei error und warning und wartet bei den übrigen ab, assertive oder polite gilt für jede Variante, und off sagt nichts an, für statischen Seitentext.',
          },
          avatar: {
            src: 'Anzuzeigende Bild-URL; greift auf Initialen, dann auf ein generisches Benutzersymbol zurück.',
            alt: 'Alternativtext für das Avatar-Bild.',
            initials:
              'Initialen, die angezeigt werden, wenn keine Bildquelle angegeben ist.',
            size: 'Durchmesser-Voreinstellung für den Avatar.',
            shape: 'Kontur des Avatars: rund oder abgerundetes Quadrat.',
          },
          badge: {
            variant: 'Semantisches Farbschema des Badges.',
            size: 'Visuelle Größe des Badges.',
            shape:
              'Äußere Form des Badges (Pill umschließt den Inhalt, Pin wird bei einzelnen Zeichen als Kreis gerendert).',
            uppercase: 'Stellt den Inhalt komplett in Großbuchstaben dar.',
          },
          button: {
            variant: 'Visueller Stil des Buttons, der seine Farbe und Betonung bestimmt.',
            size: 'Visuelle Größe des Buttons.',
            type: 'Natives type-Attribut, das auf das zugrunde liegende Button-Element angewendet wird.',
            disabled: 'Deaktiviert den Button und unterdrückt Klick-Ereignisse.',
            loading:
              'Tauscht das Label gegen einen Spinner aus und behält dabei die gerenderte Breite bei.',
            fullWidth: 'Streckt den Button, um die Breite seines Containers zu füllen.',
            align:
              'Richtet den Inhalt in einem Button aus, der breiter ist als dieser, etwa bei voller Breite. Anfang und Ende folgen der Textrichtung.',
            uppercase: 'Stellt die Beschriftung komplett in Großbuchstaben dar.',
            ariaLabel:
              'Barrierefreies Label für den Button, wenn sein Inhalt nicht aussagekräftig genug ist.',
            ariaCurrent:
              'Wert für das native aria-current-Attribut, das den Button als aktuelles Element in einer Gruppe kennzeichnet.',
            clicked:
              'Wird ausgelöst, wenn der Button aktiviert wird, unterdrückt im deaktivierten oder Ladezustand.',
            icon: 'Optionale Symbolkomponente, die links vom Label gerendert wird.',
            ariaLabelledby:
              'IDs der Elemente, deren Text den Button benennt, weitergereicht an das native aria-labelledby-Attribut.',
            ariaDescribedby:
              'IDs der Elemente, die den Button beschreiben, etwa ein Hinweis, weitergereicht an das native aria-describedby-Attribut.',
            ariaExpanded:
              'Ob der Inhalt, den der Button ein- und ausblendet, geöffnet ist, weitergereicht an das native aria-expanded-Attribut.',
            ariaControls:
              'ID des Elements, das der Button ein- oder ausblendet oder anderweitig steuert, weitergereicht an das native aria-controls-Attribut.',
            focus:
              'Verschiebt den Tastaturfokus auf den zugrunde liegenden nativen Button.',
          },
          'button-link': {
            variant: 'Visueller Stil des Links, der seine Farbe und Betonung bestimmt.',
            size: 'Visuelle Größe des Links.',
            disabled:
              'Kennzeichnet den Link per aria-disabled als nicht verfügbar, nimmt ihn aus der Tab-Reihenfolge und blockiert die Navigation.',
            fullWidth: 'Streckt den Link, um die Breite seines Containers zu füllen.',
            align:
              'Richtet den Inhalt in einem Link aus, der breiter ist als dieser, etwa bei voller Breite. Anfang und Ende folgen der Textrichtung.',
            uppercase: 'Stellt die Beschriftung komplett in Großbuchstaben dar.',
            icon: 'Optionale Symbolkomponente, die vor dem Label gerendert wird.',
          },
          card: {
            variant: 'Visueller Stil der Kartenoberfläche.',
            padding: 'Innenabstand-Voreinstellung für den Inhaltsbereich der Karte.',
            headerAlign: 'Horizontale Ausrichtung des Kopfzeileninhalts.',
            fullWidth: 'Streckt die Karte, um die verfügbare Breite zu füllen.',
            headerDivider: 'Zeigt eine Trennlinie zwischen Kopfzeile und Hauptteil.',
          },
          checkbox: {
            ariaLabelledby:
              'IDs der Elemente, deren Text das Feld benennt, etwa ein Label außerhalb der Komponente, weitergereicht an das native aria-labelledby-Attribut.',
            truncate:
              'Kürzt ein zu langes Label mit Auslassungspunkten und zeigt den vollen Text im Tooltip.',
            ariaLabel:
              'Barrierefreier Name für die Checkbox, wenn kein sichtbares Label gerendert wird.',
            checked: 'Aktueller Ankreuzzustand, bidirektional bindbar über [(checked)].',
            count: 'Zusatzwert, der gedimmt direkt nach dem Label angezeigt wird.',
            disabled: 'Deaktiviert die Checkbox.',
            readonly:
              'Hält das Steuerelement fokussierbar und angesagt, blockiert aber Änderungen, anders als disabled.',
            errorMsg:
              'Fehlermeldung unter dem Feld, die den Hinweis ersetzt und das Feld als ungültig kennzeichnet.',
            hint: 'Hilfetext unter dem Feld, ausgeblendet, solange ein Fehler angezeigt wird.',
            id: 'id, die auf das native Input und das Label for angewendet wird, automatisch generiert, wenn weggelassen.',
            indeterminate: 'Rendert die Checkbox in einem visuell unbestimmten Zustand.',
            label: 'Textlabel, das neben der Checkbox gerendert wird.',
            required: 'Kennzeichnet die Checkbox als erforderlich.',
            size: 'Visuelle Größe der Checkbox.',
            changed:
              'Wird mit dem neuen Ankreuzzustand ausgelöst, wann immer der Nutzer die Checkbox umschaltet.',
          },
          'code-input': {
            changed: 'Wird mit dem neuen Wert ausgelöst, wann immer er sich ändert.',
            disabled: 'Deaktiviert jede Ziffernzelle.',
            errorMsg:
              'Fehlermeldung unter dem Feld, die den Hinweis ersetzt und das Feld als ungültig kennzeichnet.',
            hint: 'Hilfetext unter dem Feld, ausgeblendet, solange ein Fehler angezeigt wird.',
            id: 'id, die auf die Ziffernzellen und das Label for angewendet wird, automatisch generiert, wenn weggelassen.',
            labelIcon:
              'Optionale Icon-Komponente, die vor dem Beschriftungstext gerendert wird.',
            label: 'Textlabel, das über dem Feld gerendert wird.',
            ariaLabelledby:
              'IDs der Elemente, deren Text das Feld benennt, etwa ein Label außerhalb der Komponente, weitergereicht an das native aria-labelledby-Attribut.',
            length: 'Anzahl der Ziffernzellen, aus denen der Code besteht.',
            placeholder: 'Platzhaltertext, ein Zeichen pro Zelle verteilt.',
            readonly: 'Rendert das Feld schreibgeschützt.',
            required: 'Kennzeichnet das Feld als erforderlich.',
            optional:
              'Fügt nach dem Label einen gedämpften Hinweis „(optional)“ hinzu, sofern nicht auch required gesetzt ist.',
            size: 'Visuelle Größe jeder Ziffernzelle.',
            value: 'Aktueller Codewert, bidirektional bindbar über [(value)].',
            completed:
              'Wird mit dem vollständigen Code ausgelöst, sobald jede Ziffer eingegeben wurde.',
            focus:
              'Verschiebt den Tastaturfokus auf die nächste leere Ziffer (oder die letzte, wenn voll).',
            allowAllChars:
              'Erlaubt jedes Zeichen ohne Leerzeichen; ist es aus, werden nur Ziffern akzeptiert.',
          },
          'color-picker': {
            compact:
              'Zeigt den Auslöser als reines Farbfeld, ohne Wert und ohne Löschschaltfläche.',
            ariaLabelledby:
              'IDs der Elemente, deren Text das Feld benennt, etwa ein Label außerhalb der Komponente, weitergereicht an das native aria-labelledby-Attribut.',
            disabled: 'Deaktiviert das Feld.',
            errorMsg:
              'Fehlermeldung unter dem Feld, die den Hinweis ersetzt und das Feld als ungültig kennzeichnet.',
            format: 'Ausgabeformat des emittierten Farbwerts (hex, rgb oder hsl).',
            hint: 'Hilfetext unter dem Feld, ausgeblendet, solange ein Fehler angezeigt wird.',
            id: 'id, die auf den Auslöser und das Label for angewendet wird, automatisch generiert, wenn weggelassen.',
            labelIcon:
              'Optionale Icon-Komponente, die vor dem Beschriftungstext gerendert wird.',
            label: 'Textlabel, das über dem Feld gerendert wird.',
            placeholder:
              'Platzhalter, der auf dem Auslöser angezeigt wird, solange keine Farbe ausgewählt ist.',
            presets:
              'Voreingestellte Farbfelder am unteren Rand des Popovers; übergeben Sie ein leeres Array, um sie auszublenden.',
            readonly:
              'Rendert das Feld schreibgeschützt und verhindert, dass sich das Popover öffnet.',
            required: 'Kennzeichnet das Feld als erforderlich.',
            optional:
              'Fügt nach dem Label einen gedämpften Hinweis „(optional)“ hinzu, sofern nicht auch required gesetzt ist.',
            showAlpha:
              'Zeigt den Transparenz-Schieberegler und bezieht die Transparenz in den emittierten Wert ein.',
            clearable:
              'Ob die Löschschaltfläche angezeigt wird, wenn ein Wert gesetzt ist.',
            size: 'Visuelle Größe des Picker-Auslösers.',
            value: 'Aktuelle Farb-Zeichenkette, bidirektional bindbar über [(value)].',
            changed:
              'Wird mit der neuen Farb-Zeichenkette ausgelöst, wann immer sich die Auswahl ändert.',
            cycleInputMode:
              'Wechselt die Eingabezeile des Popovers zwischen Hex-Zeichenkette und RGB-Kanälen.',
            hasEyeDropper: 'Gibt zurück, ob der Browser die EyeDropper-API unterstützt.',
            onHexInput:
              'Wendet den eingegebenen Hex-Text auf die aktuelle Farbe an, während der Nutzer ihn bearbeitet.',
            onPopoverCloseRequested:
              'Schließt das Popover, wenn der Nutzer außerhalb des Pickers klickt.',
          },
          'copy-button': {
            ariaLabel:
              'Barrierefreier Name der Schaltfläche, mit der Übersetzung der aktiven Sprache als Standard, wenn nicht gesetzt.',
            size: 'Visuelle Größe der Schaltfläche.',
            value:
              'Text, der beim Drücken der Schaltfläche in die Zwischenablage geschrieben wird.',
          },
          divider: {
            label:
              'Optionales zentriertes Label, das innerhalb der Trennlinie gerendert wird.',
            orientation: 'Ausrichtung, in der die Trennlinie verläuft.',
            thick: 'Rendert eine kräftigere Linie.',
          },
          'eagami-wordmark': {
            variant:
              'Inhaltsvariante: default ist das reine Wortmark, byline fügt die Gestaltet-von-Zeile hinzu, tagline fügt den Slogan hinzu.',
            layout:
              'Ordnet das Wortmark über mehrere Zeilen gestapelt oder inline in einer einzelnen Zeile an.',
            size: 'Schriftgröße des Markentexts in px oder inherit, um den umgebenden Text zu übernehmen; der Rest des Wortmarks skaliert davon.',
            linked:
              'Rendert das Wortmark als Link zu eagami.com; deaktivieren, um es in einen eigenen Link oder statischen Kontext einzubetten.',
          },
          'empty-state': {
            title: 'Überschriftstext, der über der Beschreibung angezeigt wird.',
            description: 'Begleittext, der unter dem Titel angezeigt wird.',
            size: 'Visuelle Größe des Leerzustands-Blocks.',
            headingLevel:
              'Überschriftsebene, die für den Titel verwendet wird, damit er in die umgebende Dokumentgliederung passt.',
            bordered: 'Rendert einen gestrichelten Rahmen um den Block.',
            icon: 'Optionale Symbolkomponente, die im Medienbereich über dem Titel gerendert wird.',
          },
          paginator: {
            groupThousands:
              'Gruppiert Tausender mit Kommas im Bereich und den Seitenzahlen.',
            size: 'Visuelle Größe des Paginators und seiner Steuerungen.',
            align:
              'Horizontale Ausrichtung der Paginator-Steuerungen innerhalb ihres Containers.',
            disabled: 'Deaktiviert alle Paginator-Steuerungen.',
            page: 'Aktuelle Seitenzahl, bidirektional bindbar über [(page)].',
            pageSize:
              'Anzahl der pro Seite angezeigten Einträge, bidirektional bindbar über [(pageSize)].',
            pageSizeOptions:
              'Auswählbare Seitengrößen, die in der Seitengrößen-Auswahl angeboten werden.',
            showPageSizeSelector: 'Zeigt die Steuerung zur Seitengrößen-Auswahl.',
            showRangeLabel:
              'Zeigt das Label, das den sichtbaren Eintragsbereich beschreibt.',
            totalItems:
              'Gesamtzahl der Einträge, die zur Berechnung der Seitenanzahl verwendet wird.',
            changed:
              'Wird ausgelöst, wenn der Nutzer entweder die aktuelle Seite oder die Seitengröße ändert.',
            goToPage:
              'Navigiert zur angegebenen Seite, begrenzt auf den gültigen Bereich.',
            nextPage: 'Navigiert zur nächsten Seite, sofern eine existiert.',
            prevPage: 'Navigiert zur vorherigen Seite, sofern eine existiert.',
            showAllOption:
              'Bietet nach den Optionen die Seitengröße „Alle“ an und gibt bei Auswahl PAGE_SIZE_ALL als Seitengröße aus.',
            pageSizeLabel:
              'Was die Seitengrößen-Auswahl zählt: die lokalisierte Beschriftung „Zeilen“, „Elemente“, „Ergebnisse“, „Produkte“, „Datensätze“, „Einträge“, „Beiträge“, „Artikel“ oder „Monate“ pro Seite.',
          },
          'progress-bar': {
            variant: 'Farbvariante des Balkens.',
            size: 'Visuelle Dicke des Balkens.',
            value: 'Aktueller Fortschrittswert.',
            max: 'Wert, bei dem der Balken voll ist.',
            buffer:
              'Gepufferte Position vor dem Wert, dargestellt in einem blasseren Ton der Füllfarbe.',
            showPercentage: 'Zeigt den aktuellen Prozentsatz neben dem Balken.',
            indeterminate:
              'Rendert eine endlose Animation für Fortschritt unbekannter Dauer.',
            label: 'Textlabel, das über dem Balken gerendert wird.',
          },
          radio: {
            disabled: 'Deaktiviert diese Option.',
            id: 'id, die auf das native Radio-Input und das Label for angewendet wird, automatisch generiert, wenn weggelassen.',
            label: 'Textlabel, das neben dem Radio-Button gerendert wird.',
            value:
              'Wert, den diese Option bei Auswahl zu ihrer übergeordneten Gruppe beiträgt.',
          },
          'range-slider': {
            ariaLabelHigh:
              'Barrierefreies Label für den hohen (End-)Regler, das auf das Feldlabel zurückgreift, wenn weggelassen.',
            ariaLabelledby:
              'IDs der Elemente, deren Text das Feld benennt, etwa ein Label außerhalb der Komponente, weitergereicht an das native aria-labelledby-Attribut.',
            ariaLabelLow:
              'Barrierefreies Label für den niedrigen (Start-)Regler, das auf das Feldlabel zurückgreift, wenn weggelassen.',
            disabled: 'Deaktiviert den Schieberegler.',
            readonly:
              'Hält das Steuerelement fokussierbar und angesagt, blockiert aber Änderungen, anders als disabled.',
            errorMsg:
              'Fehlermeldung unter dem Schieberegler, die den Hinweis ersetzt und das Feld als ungültig kennzeichnet.',
            formatValue:
              'Formatierer, der auf jeden Wert angewendet wird, bevor er angezeigt wird.',
            hint: 'Hilfetext unter dem Schieberegler, ausgeblendet, solange ein Fehler angezeigt wird.',
            id: 'id, die auf den Schieberegler angewendet wird, automatisch generiert, wenn weggelassen.',
            labelIcon:
              'Optionale Icon-Komponente, die vor dem Beschriftungstext gerendert wird.',
            label: 'Textlabel, das über dem Schieberegler gerendert wird.',
            max: 'Höchster Wert, den jeder Regler erreichen kann.',
            min: 'Niedrigster Wert, den jeder Regler erreichen kann.',
            required: 'Kennzeichnet das Feld als erforderlich.',
            optional:
              'Fügt nach dem Label einen gedämpften Hinweis „(optional)“ hinzu, sofern nicht auch required gesetzt ist.',
            showMinMaxLabels: 'Zeigt die Min- und Max-Grenzen an den Enden der Leiste.',
            showValue:
              'Zeigt den aktuellen niedrigen und hohen Wert neben dem Schieberegler.',
            size: 'Visuelle Größe der Leiste und der Regler.',
            step: 'Schrittweite, an die jeder Regler beim Bewegen einrastet.',
            value:
              'Aktuelles [low, high]-Bereichstupel, bidirektional bindbar über [(value)].',
            changed:
              'Wird mit dem neuen [low, high]-Tupel ausgelöst, wann immer sich ein Regler bewegt.',
            commitThumb:
              'Rastet einen Regler an der nächsten Schrittweite ein, begrenzt ihn auf die Grenzen und beschränkt ihn durch den gegenüberliegenden Regler.',
            groupThousands:
              'Gruppiert angezeigte Werte mit Tausendertrennzeichen, ignoriert, wenn ein benutzerdefiniertes formatValue bereitgestellt wird.',
            formatDisplay:
              'Formatiert einen Wert für die Anzeige und wendet Tausendergruppierung an, sofern keine benutzerdefinierte formatValue-Funktion gesetzt ist.',
          },
          rating: {
            allowHalf:
              'Erlaubt Halbstern-Granularität, sodass sich der Wert in 0,5-Schritten bewegt.',
            changed: 'Wird mit dem neuen Wert ausgelöst, wann immer er sich ändert.',
            clearable:
              'Ein Klick auf den aktuellen Wert setzt die Bewertung auf 0 zurück.',
            disabled: 'Deaktiviert die Bewertung.',
            errorMsg:
              'Fehlermeldung unter der Bewertung, die den Hinweis ersetzt und sie als ungültig kennzeichnet.',
            halfIcon:
              'Eigenständige Komponentenklasse, die bei aktiviertem allowHalf für halbe Positionen gerendert wird.',
            hint: 'Hilfetext unter der Bewertung, ausgeblendet, solange ein Fehler angezeigt wird.',
            icon: 'Eigenständige Komponentenklasse, die für leere und volle Positionen gerendert wird.',
            id: 'id, die auf die Bewertung und ihr Label angewendet wird, automatisch generiert, wenn weggelassen.',
            labelIcon:
              'Optionale Icon-Komponente, die vor dem Beschriftungstext gerendert wird.',
            label: 'Textlabel, das über der Bewertung gerendert wird.',
            ariaLabelledby:
              'IDs der Elemente, deren Text das Feld benennt, etwa ein Label außerhalb der Komponente, weitergereicht an das native aria-labelledby-Attribut.',
            max: 'Höchster Bewertungswert und Anzahl der gerenderten Sterne.',
            min: 'Niedrigster Bewertungswert, den der Nutzer auswählen kann.',
            readonly:
              'Rendert die Bewertung als reine Anzeige und ignoriert Klicks und Tastatureingaben.',
            required: 'Kennzeichnet die Bewertung als erforderlich.',
            optional:
              'Fügt nach dem Label einen gedämpften Hinweis „(optional)“ hinzu, sofern nicht auch required gesetzt ist.',
            size: 'Visuelle Größe der Bewertung.',
            value: 'Aktueller Bewertungswert, bidirektional bindbar über [(value)].',
            hoverChanged:
              'Wird mit dem Vorschauwert beim Überfahren ausgelöst und mit null, wenn der Cursor das Element verlässt.',
            iconForState:
              'Gibt die Komponentenklasse zurück, die für einen bestimmten Sternzustand zu instanziieren ist.',
            stateFor:
              'Ermittelt den Render-Zustand (leer, halb oder voll) für eine Sternposition.',
          },
          skeleton: {
            animated:
              'Spielt die pulsierende Schimmer-Animation ab, automatisch unterdrückt, wenn der Nutzer reduzierte Bewegung bevorzugt.',
            height:
              'Explizite CSS-Höhe, die auf den Platzhalter angewendet wird, mit der intrinsischen Größe der Form als Standard, wenn weggelassen.',
            variant:
              'Form-Voreinstellung des Platzhalters: Textzeile, Kreis oder Rechteck.',
            width:
              'Explizite CSS-Breite, die auf den Platzhalter angewendet wird, mit der intrinsischen Größe der Form als Standard, wenn weggelassen.',
          },
          slider: {
            ariaLabel:
              'Barrierefreies Label, das angewendet wird, wenn kein sichtbares Label gerendert wird.',
            ariaLabelledby:
              'IDs der Elemente, deren Text das Feld benennt, etwa ein Label außerhalb der Komponente, weitergereicht an das native aria-labelledby-Attribut.',
            disabled: 'Deaktiviert den Schieberegler.',
            readonly:
              'Hält das Steuerelement fokussierbar und angesagt, blockiert aber Änderungen, anders als disabled.',
            errorMsg:
              'Fehlermeldung unter dem Schieberegler, die den Hinweis ersetzt und das Feld als ungültig kennzeichnet.',
            formatValue:
              'Formatierer, der den numerischen Wert in den angezeigten Text umwandelt.',
            hint: 'Hilfetext unter dem Schieberegler, ausgeblendet, solange ein Fehler angezeigt wird.',
            labelIcon:
              'Optionale Icon-Komponente, die vor dem Beschriftungstext gerendert wird.',
            id: 'id, die auf den Schieberegler und sein Label angewendet wird, automatisch generiert, wenn weggelassen.',
            label: 'Textlabel, das über dem Schieberegler gerendert wird.',
            max: 'Höchster Wert, den der Schieberegler erreichen kann.',
            min: 'Niedrigster Wert, den der Schieberegler erreichen kann.',
            required: 'Kennzeichnet den Schieberegler als erforderlich.',
            optional:
              'Fügt nach dem Label einen gedämpften Hinweis „(optional)“ hinzu, sofern nicht auch required gesetzt ist.',
            showMinMaxLabels: 'Zeigt die Min- und Max-Grenzen unter der Leiste.',
            snapValues:
              'Werte, auf denen der Griff beim Ziehen einrastet; jeder wird als Markierung auf der Leiste gezeichnet.',
            showValue: 'Zeigt den aktuellen Wert neben dem Label.',
            size: 'Visuelle Größe der Schieberegler-Leiste und des Reglers.',
            step: 'Schrittweite, an die der Wert einrastet, während sich der Schieberegler bewegt.',
            value: 'Aktueller Schieberegler-Wert, bidirektional bindbar über [(value)].',
            changed:
              'Wird mit dem neuen eingerasteten Wert ausgelöst, wann immer sich der Schieberegler bewegt.',
            groupThousands:
              'Gruppiert angezeigte Werte mit Tausendertrennzeichen, ignoriert, wenn ein benutzerdefiniertes formatValue bereitgestellt wird.',
            formatDisplay:
              'Formatiert einen Wert für die Anzeige und wendet Tausendergruppierung an, sofern keine benutzerdefinierte formatValue-Funktion gesetzt ist.',
          },
          spinner: {
            label:
              'Barrierefreies Label, das an assistive Technologien angekündigt wird, mit der Übersetzung des aktiven Sprachraums als Standard, wenn nicht gesetzt. Eine leere Zeichenfolge zeigt nur den Kreis.',
            size: 'Visuelle Größe des Spinners.',
          },
          switch: {
            ariaLabel:
              'Barrierefreies Label für den Schalter, wenn kein sichtbares Label gerendert wird.',
            ariaLabelledby:
              'IDs der Elemente, deren Text das Feld benennt, etwa ein Label außerhalb der Komponente, weitergereicht an das native aria-labelledby-Attribut.',
            checked: 'Aktueller An/Aus-Zustand, bidirektional bindbar über [(checked)].',
            disabled: 'Deaktiviert den Schalter und blockiert das Umschalten.',
            readonly:
              'Hält das Steuerelement fokussierbar und angesagt, blockiert aber Änderungen, anders als disabled.',
            errorMsg:
              'Fehlermeldung unter dem Schalter, die den Hinweis ersetzt und das Feld als ungültig kennzeichnet.',
            hint: 'Hilfetext unter dem Schalter, ausgeblendet, solange ein Fehler angezeigt wird.',
            id: 'id, die auf die zugrunde liegende Checkbox und das Label for angewendet wird, automatisch generiert, wenn weggelassen.',
            label: 'Textlabel, das neben dem Schalter gerendert wird.',
            required: 'Kennzeichnet den Schalter als erforderlich.',
            size: 'Visuelle Größe des Schalters.',
            variant:
              'Statuston der Schiene, ausgeschaltet getönt und eingeschaltet vollflächig.',
            onIcon:
              'Optionale Icon-Komponente, die im eingeschalteten Zustand im Regler gezeichnet wird.',
            offIcon:
              'Optionale Icon-Komponente, die im ausgeschalteten Zustand im Regler gezeichnet wird.',
            changed:
              'Wird mit dem neuen Ankreuzzustand ausgelöst, wann immer der Nutzer den Schalter umschaltet.',
          },
          tag: {
            color:
              'Füllfarbe, färbt den Chip anstelle der Variante. Allein muss sie ein Hex-Wert sein, aus dem das Tag die besser lesbare Schriftfarbe wählt; zusammen mit ink akzeptiert sie jede CSS-Farbe, etwa ein themenabhängiges var(--my-token).',
            ink: 'Textfarbe als beliebige CSS-Farbe, überschreibt die Schriftfarbe, die das Tag für color wählen würde. Damit darf color ein Wert sein, den das Tag nicht messen kann; der Kontrast zwischen beiden liegt dann beim Aufrufer.',
            variant: 'Semantisches Farbschema des Tags.',
            size: 'Visuelle Größe des Tags.',
            icon: 'Optionale Icon-Komponente, die vor dem Beschriftungstext gerendert wird.',
            maxWidth:
              'Maximale Breite des Tags als CSS-Länge; ein längeres Label wird gekürzt. Auch als --ea-tag-max-width setzbar.',
            tooltip:
              'Wo ein durch maxWidth gekürztes Label seinen vollständigen Text zeigt: über oder unter dem Tag, oder none zum Unterdrücken.',
            removable:
              'Rendert einen Entfernen-Button, der bei Aktivierung removed ausgibt.',
            disabled: 'Deaktiviert das Tag und seinen Entfernen-Button.',
            uppercase: 'Stellt die Beschriftung komplett in Großbuchstaben dar.',
            removeLabel:
              'Barrierefreies Label für den Entfernen-Button, das auf den aktiven Sprachraum zurückgreift.',
            removeTabbable:
              'Ob der Entfernen-Button ein Tabstopp ist; setzen Sie ihn auf false innerhalb eines zusammengesetzten Widgets, das die Tastaturnavigation selbst steuert.',
            removed:
              'Wird ausgelöst, wenn der Nutzer den Entfernen-Button eines entfernbaren Tags aktiviert.',
          },
          textarea: {
            ariaLabelledby:
              'IDs der Elemente, deren Text das Feld benennt, etwa ein Label außerhalb der Komponente, weitergereicht an das native aria-labelledby-Attribut.',
            changed: 'Wird mit dem neuen Wert ausgelöst, wann immer er sich ändert.',
            disabled: 'Deaktiviert das Feld.',
            errorMsg:
              'Fehlermeldung unter dem Feld, die den Hinweis ersetzt und das Feld als ungültig kennzeichnet.',
            hint: 'Hilfetext unter dem Feld, ausgeblendet, solange ein Fehler angezeigt wird.',
            id: 'id, die auf das native Textarea und das Label for angewendet wird, automatisch generiert, wenn weggelassen.',
            labelIcon:
              'Optionale Icon-Komponente, die vor dem Beschriftungstext gerendert wird.',
            label: 'Textlabel, das über dem Feld gerendert wird.',
            maxHeight:
              'Obergrenze für die Höhe des Feldes als CSS-Länge; darüber hinaus scrollt das Textarea vertikal, statt zu wachsen.',
            minHeight: 'Mindesthöhe als CSS-Länge; nie weniger als die Standardhöhe.',
            maxLength: 'Maximale Zeichenanzahl, die das Feld akzeptiert.',
            showCount:
              'Zeigt unter dem Feld die Anzahl der eingegebenen Zeichen an, im Verhältnis zu maxLength, wenn gesetzt.',
            placeholder: 'Platzhalter, der angezeigt wird, solange das Feld leer ist.',
            typedPlaceholder:
              'Hinweise, die Zeichen für Zeichen mit blinkendem Cursor in das leere Feld getippt und in einer Schleife vom nächsten abgelöst werden; bei reduzierter Bewegung wechseln sie als Ganzes. Ersetzt placeholder, solange gesetzt.',
            readonly: 'Rendert das Feld schreibgeschützt.',
            required: 'Kennzeichnet das Feld als erforderlich.',
            optional:
              'Fügt nach dem Label einen gedämpften Hinweis „(optional)“ hinzu, sofern nicht auch required gesetzt ist.',
            resize: 'Achse, entlang derer der Nutzer die Größe des Feldes ändern darf.',
            size: 'Visuelle Größe des Feldes.',
            value: 'Aktueller Feldwert, bidirektional bindbar über [(value)].',
            blurred: 'Wird ausgelöst, wenn das Feld den Fokus verliert.',
            focused: 'Wird ausgelöst, wenn das Feld den Fokus erhält.',
            focus:
              'Verschiebt den Tastaturfokus auf das zugrunde liegende native Textarea.',
            getSelection:
              'Gibt den ausgewählten Bereich als Start- und End-Zeichenposition zurück, auch nachdem das Feld den Fokus verloren hat.',
            insertText:
              'Ersetzt die Auswahl durch den übergebenen Text, setzt den Cursor dahinter und benachrichtigt das Formular wie bei einer Eingabe.',
          },
          'avatar-editor': {
            accept:
              'Akzeptierte MIME-Typen für die Dateiauswahl, an das native Input weitergeleitet.',
            aspectRatio:
              'Breite geteilt durch Höhe des Zuschnittrahmens, also 1 für quadratisch und 1,6 für 16:10.',
            canvasSize:
              'Pixelbreite des Zuschnitt-Canvas; die Höhe ergibt sich aus aspectRatio.',
            cropState:
              'Anfänglicher Pan/Zoom-Zustand, der wiederhergestellt wird, wenn ein Quellbild geladen wird.',
            currentSrc:
              'URL des Bildes, das bei der Initialisierung in den Editor geladen wird.',
            displayWidth:
              'Pixelbreite, in der der exportierte Zuschnitt angezeigt wird; der Editor warnt, wenn das Bild im Rahmen schmaler ist und verpixelt wirken würde.',
            exportQuality:
              'JPEG/WebP-Qualität, die beim Exportieren des zugeschnittenen Bildes verwendet wird, zwischen 0 und 1.',
            exportType:
              'MIME-Typ des exportierten Bild-Blobs (z.B. image/png oder image/jpeg).',
            letterbox:
              'Erlaubt, das Bild herauszuzoomen, bis es vollständig in den Rahmen passt, und füllt den Rest des Rahmens mit --ea-avatar-editor-letterbox.',
            loading:
              'Zeigt ein Skeleton-Overlay, während eine externe Ressource geladen wird.',
            maxFileSize:
              'Maximal zulässige Dateigröße in Bytes; Dateien über diesem Limit geben errored aus.',
            maxZoom: 'Maximaler Zoom-Multiplikator, den der Nutzer erreichen kann.',
            minZoom: 'Minimaler Zoom-Multiplikator, den der Nutzer erreichen kann.',
            shape:
              'Zuschnittmaskenform, die auf das Canvas und das exportierte Bild angewendet wird.',
            cropped:
              'Wird ausgelöst, wenn der Nutzer einen Zuschnitt exportiert, und liefert sowohl ein Blob als auch eine Daten-URL.',
            cropStateChanged:
              'Wird ausgelöst, wann immer der Nutzer das Bild verschiebt oder zoomt, nützlich zum Persistieren des Bearbeitungszustands.',
            errored:
              'Wird mit einer menschenlesbaren Meldung ausgelöst, wenn die Dateivalidierung fehlschlägt.',
            fileSelected:
              'Wird ausgelöst, wenn eine Datei von der Festplatte gewählt oder auf den Editor abgelegt wird.',
            removed:
              'Wird ausgelöst, wenn das aktuelle Bild über die Entfernen-Steuerung gelöscht wird.',
            captureOriginal:
              'Markiert das aktuelle Bild und den Zuschnittzustand als Ausgangspunkt für revertImage.',
            exportCrop:
              'Rendert den aktuellen Zuschnitt auf ein Offscreen-Canvas, gibt cropped aus und löst mit dem Blob auf.',
            openFilePicker: 'Öffnet den nativen Dateiauswahl-Dialog.',
            removeImage:
              'Löscht das geladene Bild und setzt Pan und Zoom auf die Standardwerte zurück.',
            revertImage:
              'Stellt das Bild und den Zuschnittzustand wieder her, die beim letzten captureOriginal-Aufruf erfasst wurden.',
            setZoom:
              'Setzt die Zoomstufe, begrenzt auf den konfigurierten minZoom- und maxZoom-Bereich.',
            updateImageDarkness:
              'Tastet den sichtbaren Zuschnittbereich ab, um zu bestimmen, ob das Bild dunkler als Mittelgrau ist.',
          },
          'avatar-group': {
            ariaLabelledby:
              'IDs der Elemente, deren Text die Komponente benennt, etwa eine Überschrift, verwendet anstelle von ariaLabel.',
            max: 'Höchstzahl angezeigter Avatare, mindestens 1, bevor die übrigen zu einem „+N“-Avatar zusammengefasst werden; ohne Wert werden alle angezeigt.',
            shape: 'Umriss für jeden Avatar der Gruppe.',
            size: 'Durchmesser-Voreinstellung für jeden Avatar der Gruppe.',
          },
          'context-menu-trigger': {
            target:
              'Das ea-menu oder ea-popover, das als Kontextmenü des Host-Elements geöffnet wird; null belässt das Menü des Browsers.',
            contextMenuPosition:
              'Wo sich das Ziel öffnet: pointer öffnet es am Mauszeiger oder per Tastatur unter dem fokussierten Element; anchor öffnet es an seiner Platzierung relativ zum Host.',
            contextMenuData:
              'Daten dieses Hosts, die einem ea-menu-Ziel beim Öffnen übergeben und über dessen triggerData() gelesen werden, sodass ein Menü viele Hosts bedienen kann.',
          },
          'menu-trigger': {
            menu: 'Die ea-menu-Instanz, die dieser Auslöser steuert.',
          },
          tooltip: {
            tooltipOpen:
              'Zeigt oder verbirgt die Sprechblase programmgesteuert, für einen Auslöser, der nicht selbst überfahren oder fokussiert wird; null überlässt es Hover und Fokus.',
            whenClipped:
              'Zeigt die Sprechblase nur, solange der Auslöser seinen Inhalt abschneidet.',
            flip: 'Verschiebt eine Sprechblase ohne Platz auf der gewünschten Seite auf die gegenüberliegende.',
            maxWidth:
              'Maximalbreite als CSS-Länge; der Text bricht bei dieser Breite um (Untergrenze 50px). Die Sprechblase wächst nie über den Viewport hinaus.',
            showDelay:
              'Verzögerung in Millisekunden, bevor die Sprechblase bei Hover oder Tastaturfokus erscheint. Wird der Auslöser vorher verlassen, erscheint sie nicht.',
            dismissDelay:
              'Verzögerung in Millisekunden, bevor eine scrollbare Sprechblase nach dem Verlassen des Zeigers ausgeblendet wird, lang genug, um auf sie zu wechseln. Blasen, die hineinpassen, werden sofort ausgeblendet.',
            eaTooltip:
              'Inhalt des Tooltips, der bei Hover und Tastaturfokus angezeigt wird. Akzeptiert einen einfachen String oder eine TemplateRef für gestalteten Inhalt.',
            tooltipPosition: 'Platzierung des Tooltips relativ zu seinem Host-Element.',
          },
          'time-picker': {
            ariaLabelledby:
              'IDs der Elemente, deren Text das Feld benennt, etwa ein Label außerhalb der Komponente, weitergereicht an das native aria-labelledby-Attribut.',
            disabled: 'Deaktiviert die Auswahl.',
            errorMsg:
              'Fehlermeldung unter dem Feld, die den Hinweis ersetzt und das Feld als ungültig kennzeichnet.',
            format:
              'Anzeigeformat des Auslöser-Labels; der Datenwert ist immer im 24-Stunden-Format.',
            hint: 'Hilfetext unter dem Feld, ausgeblendet, solange ein Fehler angezeigt wird.',
            id: 'id, die auf den Auslöser und das Label for angewendet wird, automatisch generiert, wenn weggelassen.',
            includeSeconds: 'Zeigt eine Sekundenspalte neben Stunden und Minuten.',
            labelIcon:
              'Optionale Icon-Komponente, die vor dem Beschriftungstext gerendert wird.',
            label: 'Textlabel, das über dem Feld gerendert wird.',
            minuteStep:
              'Schrittweite, an die die Minutenspalte beim Stufen oder Ziehen einrastet.',
            placeholder:
              'Platzhalter, der auf dem Auslöser angezeigt wird, solange keine Uhrzeit ausgewählt ist.',
            readonly:
              'Rendert das Feld schreibgeschützt und verhindert, dass sich das Popover öffnet.',
            required: 'Kennzeichnet das Feld als erforderlich.',
            optional:
              'Fügt nach dem Label einen gedämpften Hinweis „(optional)“ hinzu, sofern nicht auch required gesetzt ist.',
            secondStep:
              'Schrittweite, an die die Sekundenspalte beim Stufen oder Ziehen einrastet.',
            size: 'Visuelle Größe des Picker-Auslösers.',
            value:
              'Aktuelle Uhrzeit-Zeichenkette in HH:MM oder HH:MM:SS (24-Stunden), bidirektional bindbar über [(value)], oder null, wenn nicht gesetzt.',
            changed:
              'Wird mit der neuen Uhrzeit-Zeichenkette ausgelöst, wann immer der Nutzer die ausgewählte Uhrzeit ändert.',
            onPopoverCloseRequested:
              'Schließt das Popover, wenn der Nutzer außerhalb des Pickers klickt.',
            step: 'Stuft die gegebene Einheitenspalte um eine konfigurierte Schrittweite nach oben oder unten.',
            togglePeriod:
              'Wechselt die AM/PM-Periode im 12-Stunden-Modus durch Umschalten des 12-Stunden-Offsets.',
          },
          autocomplete: {
            ariaLabelledby:
              'IDs der Elemente, deren Text das Feld benennt, etwa ein Label außerhalb der Komponente, weitergereicht an das native aria-labelledby-Attribut.',
            clearable: 'Zeigt einen Löschen-Button, solange das Feld einen Wert hat.',
            disabled: 'Deaktiviert das Feld.',
            emptyMessage:
              'Meldung, die in der Liste angezeigt wird, wenn keine Optionen zur aktuellen Eingabe passen, mit der Übersetzung des aktiven Sprachraums als Standard, wenn weggelassen.',
            errorMsg:
              'Fehlermeldung unter dem Feld, die den Hinweis ersetzt und das Feld als ungültig kennzeichnet.',
            hint: 'Hilfetext unter dem Feld, ausgeblendet, solange ein Fehler angezeigt wird.',
            id: 'id, die auf das native Input und das Label for angewendet wird, automatisch generiert, wenn weggelassen.',
            labelIcon:
              'Optionale Icon-Komponente, die vor dem Beschriftungstext gerendert wird.',
            label: 'Textlabel, das über dem Feld gerendert wird.',
            loading:
              'Zeigt eine Ladezeile anstelle der Leermeldung, während Ergebnisse abgerufen werden, etwa bei einer serverseitigen Suche.',
            maxResults:
              'Maximale Anzahl der Optionen, die gleichzeitig in der Vorschlagsliste angezeigt werden.',
            minLength:
              'Mindestzeichenanzahl, die erforderlich ist, bevor die Vorschlagsliste erscheint.',
            maxLength: 'Maximale Zeichenanzahl, die das Eingabefeld akzeptiert.',
            options:
              'Vollständige Liste der zur Filterung und Auswahl verfügbaren Optionen, flach oder in Gruppen unterteilt.',
            placeholder: 'Platzhalter, der angezeigt wird, solange das Feld leer ist.',
            readonly: 'Rendert das Feld schreibgeschützt.',
            required: 'Kennzeichnet das Feld als erforderlich.',
            optional:
              'Fügt nach dem Label einen gedämpften Hinweis „(optional)“ hinzu, sofern nicht auch required gesetzt ist.',
            size: 'Visuelle Größe des Feldes.',
            value: 'Aktueller Feldwert, bidirektional bindbar über [(value)].',
            blurred: 'Wird ausgelöst, wenn das Input den Fokus verliert.',
            changed:
              'Wird ausgelöst, wann immer sich der Eingabetext ändert, auch bei Freitext-Bearbeitungen.',
            focused: 'Wird ausgelöst, wenn das Input den Fokus erhält.',
            selected:
              'Wird ausgelöst, wenn der Nutzer eine Option aus der Vorschlagsliste wählt.',
            close: 'Schließt die Vorschlagsliste, ohne den aktuellen Wert zu ändern.',
            focus: 'Verschiebt den Tastaturfokus auf das zugrunde liegende Text-Input.',
            selectOption:
              'Wählt programmatisch die gegebene Option aus, aktualisiert den Wert und schließt die Liste.',
          },
          'command-palette': {
            disabledWhen:
              'Optionales Prädikat, das jedes Element deaktiviert, für das es true zurückgibt, zusätzlich zum disabled-Flag des jeweiligen Elements.',
            emptyMessage:
              'Meldung, die angezeigt wird, wenn die Suchanfrage keine Einträge findet, mit der Übersetzung des aktiven Sprachraums als Standard, wenn weggelassen.',
            items:
              'Vollständige Liste der zur Suche und Ausführung verfügbaren Befehlseinträge.',
            open: 'Ob der Paletten-Dialog geöffnet ist, bidirektional bindbar über [(open)].',
            placeholder:
              'Platzhalter, der im Such-Input angezeigt wird, solange es leer ist.',
            execute:
              'Wird ausgelöst, wenn der Nutzer einen Befehl auswählt, und gibt den gewählten Eintrag aus.',
            showActiveHighlight:
              'Gibt zurück, ob die aktive Zeile ihren hervorgehobenen Hintergrund für den gegebenen flachen Index rendern soll.',
          },
          tabs: {
            ariaLabelledby:
              'IDs der Elemente, deren Text die Komponente benennt, etwa eine Überschrift, verwendet anstelle von ariaLabel.',
            activeTab:
              'Wert des aktuell aktiven Tabs, bidirektional bindbar über [(activeTab)].',
            size: 'Visuelle Größe der Tabs.',
            variant: 'Visueller Stil der Tableiste: Unterstrich oder gefüllt.',
            orientation:
              'Platziert die Tableiste über dem Panel (horizontal) oder in einer Spalte daneben (vertical).',
            changed:
              'Wird mit dem Wert des neu aktiven Tabs ausgelöst, wann immer sich der aktive Tab ändert.',
            selectTab: 'Aktiviert programmatisch den Tab mit dem gegebenen Wert.',
          },
          tab: {
            count:
              'Anzahl, die in einem Badge nach dem Label angezeigt und als Teil des Tab-Namens vorgelesen wird; Zahlen werden passend zur Sprache gruppiert, Text wie 99+ erscheint unverändert.',
            icon: 'Optionale Symbolkomponente, die vor dem Label angezeigt wird.',
            disabled:
              'Deaktiviert diesen Tab und verhindert, dass der Nutzer ihn auswählt.',
            id: 'id, die auf den Tab-Button und sein Panel angewendet wird, automatisch generiert, wenn weggelassen.',
            label: 'Textlabel, das auf dem Tab-Button angezeigt wird.',
            value:
              'Eindeutiger Wert, der diesen Tab innerhalb seiner übergeordneten ea-tabs-Gruppe identifiziert.',
          },
          'date-picker': {
            shortcuts:
              'Daten und Zeiträume, die sich neben dem Kalender in einem Schritt wählen lassen: Vorgaben wie today und last7Days oder ein label mit eigenem value. Im Modus single entfallen Zeiträume, und Zeiträume enden an minDate und maxDate.',
            disabled: 'Deaktiviert die Datumsauswahl.',
            errorMsg:
              'Fehlermeldung unter dem Feld, die den Hinweis ersetzt und das Feld als ungültig kennzeichnet.',
            format: 'Anzeigeformat des ausgewählten Datums (short, medium oder long).',
            hint: 'Hilfetext unter dem Feld, ausgeblendet, solange ein Fehler angezeigt wird.',
            id: 'id, die auf das Feld und das Label for angewendet wird, automatisch generiert, wenn weggelassen.',
            labelIcon:
              'Optionale Icon-Komponente, die vor dem Beschriftungstext gerendert wird.',
            label: 'Textlabel, das über dem Feld gerendert wird.',
            locale:
              'BCP-47-Sprach-Tag, das für die Datumsformatierung verwendet wird, mit dem globalen Sprachraum als Standard, wenn weggelassen.',
            maxDate:
              'Spätestes Datum, das der Nutzer auswählen kann; Daten danach sind im Kalender deaktiviert.',
            minDate:
              'Frühestes Datum, das der Nutzer auswählen kann; Daten davor sind im Kalender deaktiviert.',
            disabledWeekdays:
              'Wochentage, die nicht auswählbar sind, als Zahlen von 0 für Sonntag bis 6 für Samstag.',
            disabledDates:
              'Einzelne Daten und inklusive Zeiträume mit Start und Ende, die nicht auswählbar sind, zusätzlich zu den Grenzen minDate und maxDate.',
            placeholder:
              'Platzhalter, der im Feld angezeigt wird, solange kein Datum ausgewählt ist.',
            ariaLabelledby:
              'IDs der Elemente, deren Text das Feld benennt, etwa ein Label außerhalb der Komponente, weitergereicht an das native aria-labelledby-Attribut.',
            readonly:
              'Rendert das Feld schreibgeschützt und verhindert, dass sich der Kalender öffnet.',
            required: 'Kennzeichnet das Feld als erforderlich.',
            optional:
              'Fügt nach dem Label einen gedämpften Hinweis „(optional)“ hinzu, sofern nicht auch required gesetzt ist.',
            size: 'Visuelle Größe des Datumsauswahl-Feldes.',
            mode: 'Wählt ein einzelnes Datum oder im Modus range ein Start- und Enddatum, wobei nur die beiden Enden verfügbare Tage sein müssen.',
            range:
              'Ausgewähltes Start- und Enddatum im Modus range, bidirektional bindbar über [(range)].',
            value: 'Aktuell ausgewähltes Datum, bidirektional bindbar über [(value)].',
            weekStartsOn:
              'Erster Tag der Woche im Kalenderraster (0 für Sonntag, 1 für Montag).',
            changed:
              'Wird ausgelöst, wenn sich das ausgewählte Datum ändert, auch beim Löschen.',
            rangeChanged:
              'Wird im Modus range ausgelöst, wenn sich der ausgewählte Zeitraum ändert, auch beim Löschen.',
            clear:
              'Löscht das ausgewählte Datum oder den Zeitraum und gibt changed oder rangeChanged mit null aus.',
            close: 'Schließt das Kalender-Popover.',
            focus: 'Verschiebt den Tastaturfokus auf das Datumsfeld.',
            onPopoverCloseRequested:
              'Schließt das Popover, wenn der Nutzer außerhalb der Datumsauswahl klickt.',
            open: 'Öffnet das Kalender-Popover und verschiebt den Fokus auf die fokussierte Tageszelle.',
            toggle: 'Schaltet das Kalender-Popover zwischen geöffnet und geschlossen um.',
          },
          'date-time-picker': {
            disabled: 'Deaktiviert die Auswahl.',
            errorMsg:
              'Fehlermeldung unter dem Feld, die den Hinweis ersetzt und das Feld als ungültig kennzeichnet.',
            format: 'Anzeigeformat des ausgewählten Datums (short, medium oder long).',
            timeFormat:
              'Uhr, in der die Uhrzeit angezeigt und eingestellt wird: 12h mit AM und PM oder 24h.',
            includeSeconds: 'Zeigt eine Sekundenspalte neben Stunden und Minuten.',
            minuteStep:
              'Schrittweite, an die die Minutenspalte beim Stufen oder Ziehen einrastet.',
            secondStep:
              'Schrittweite, an die die Sekundenspalte beim Stufen oder Ziehen einrastet.',
            defaultTime:
              'Uhrzeit, mit der ein Tag beginnt, wenn er vor dem Einstellen einer Uhrzeit ausgewählt wird, als HH:MM im 24-Stunden-Format.',
            hint: 'Hilfetext unter dem Feld, ausgeblendet, solange ein Fehler angezeigt wird.',
            id: 'id, die auf das Feld und das Label for angewendet wird, automatisch generiert, wenn weggelassen.',
            labelIcon:
              'Optionale Icon-Komponente, die vor dem Beschriftungstext gerendert wird.',
            label: 'Textlabel, das über dem Feld gerendert wird.',
            locale:
              'BCP-47-Sprach-Tag, das für die Datumsformatierung verwendet wird, mit dem globalen Sprachraum als Standard, wenn weggelassen.',
            maxDate:
              'Spätestes Datum mit Uhrzeit, das der Nutzer auswählen kann, auf die Minute genau; spätere Tage sind im Kalender deaktiviert.',
            minDate:
              'Frühestes Datum mit Uhrzeit, das der Nutzer auswählen kann, auf die Minute genau; frühere Tage sind im Kalender deaktiviert.',
            disabledWeekdays:
              'Wochentage, die nicht auswählbar sind, als Zahlen von 0 für Sonntag bis 6 für Samstag.',
            disabledDates:
              'Einzelne Daten und inklusive Zeiträume mit Start und Ende, die nicht auswählbar sind, zusätzlich zu den Grenzen minDate und maxDate.',
            placeholder:
              'Platzhalter, der im Feld angezeigt wird, solange nichts ausgewählt ist.',
            ariaLabelledby:
              'IDs der Elemente, deren Text das Feld benennt, etwa ein Label außerhalb der Komponente, weitergereicht an das native aria-labelledby-Attribut.',
            readonly:
              'Rendert das Feld schreibgeschützt und verhindert, dass sich das Popover öffnet.',
            required: 'Kennzeichnet das Feld als erforderlich.',
            optional:
              'Fügt nach dem Label einen gedämpften Hinweis „(optional)“ hinzu, sofern nicht auch required gesetzt ist.',
            size: 'Visuelle Größe des Feldes der Datums- und Zeitauswahl.',
            value:
              'Aktuell ausgewähltes Datum mit Uhrzeit, bidirektional bindbar über [(value)].',
            weekStartsOn:
              'Erster Tag der Woche im Kalenderraster (0 für Sonntag, 1 für Montag).',
            changed:
              'Wird ausgelöst, wenn sich das Datum oder die Uhrzeit ändert, auch beim Löschen.',
            clear: 'Löscht Datum und Uhrzeit und gibt changed mit null aus.',
            close: 'Schließt das Kalender-Popover.',
            focus: 'Verschiebt den Tastaturfokus auf das Feld für Datum und Uhrzeit.',
            open: 'Öffnet das Kalender-Popover und verschiebt den Fokus auf die fokussierte Tageszelle.',
            toggle: 'Schaltet das Kalender-Popover zwischen geöffnet und geschlossen um.',
          },
          menu: {
            size: 'Visuelle Größe des Menüs; jeder Eintrag erbt sie.',
            maxHeight:
              'Maximale Höhe der scrollbaren Liste als CSS-Länge; höhere Menüs scrollen darüber hinaus.',
            ariaLabel:
              'Barrierefreies Label für die Menüliste, das auf den aktiven Sprachraum zurückgreift, wenn weggelassen.',
            disabled: 'Deaktiviert das Menü und verhindert, dass es sich öffnet.',
            id: 'id, die auf das Menülisten-Element angewendet wird, automatisch generiert, wenn weggelassen.',
            open: 'Ob das Menü geöffnet ist, bidirektional bindbar über [(open)].',
            placement: 'Platzierung der Menüliste relativ zu ihrem Auslöser-Element.',
            closed: 'Wird ausgelöst, wenn sich das Menü schließt.',
            opened: 'Wird ausgelöst, wenn sich das Menü öffnet.',
            close:
              'Schließt das Menü und stellt optional den Fokus auf das Auslöser-Element zurück.',
            focusFirstItem:
              'Verschiebt den Tastaturfokus auf den ersten aktivierten Eintrag im Menü.',
            onPopoverCloseRequested:
              'Schließt das Menü, wenn der Nutzer außerhalb davon klickt.',
            openAsContextMenu:
              'Öffnet das Menü als Kontextmenü eines Elements, an einem Punkt im Viewport oder am Element selbst, und gibt den Fokus beim Schließen dorthin zurück, wo er war.',
            openAt:
              'Öffnet das Menü verankert am gegebenen Auslöser-Element und fokussiert den ersten Eintrag.',
            toggleAt:
              'Schaltet den Öffnungszustand des Menüs um und verankert es am gegebenen Auslöser-Element.',
          },
          'menu-item': {
            submenu:
              'Ein weiteres ea-menu, das der Eintrag neben sich öffnet, per Hover, Klick oder mit der Pfeiltaste in seine Richtung, statt einen Befehl auszuführen.',
            disabled: 'Deaktiviert den Eintrag und unterdrückt Klick-Ereignisse.',
            variant:
              'Visueller Stil des Eintrags; verwenden Sie danger für destruktive Aktionen.',
            clicked:
              'Wird ausgelöst, wenn der Eintrag aktiviert wird; das übergeordnete Menü schließt sich unmittelbar danach.',
            type: 'Was der Eintrag tut: action führt einen Befehl aus, checkbox schaltet eine Option ein oder aus, und radio wählt eine Option seiner ea-menu-group.',
            checked:
              'Ob ein checkbox-Eintrag aktiv ist, bidirektional bindbar über [(checked)].',
            value:
              'Der Wert, den ein radio-Eintrag seiner ea-menu-group gibt, wenn er gewählt wird.',
          },
          'menu-group': {
            label:
              'Überschrift über den Einträgen der Gruppe, die die Gruppe auch für Screenreader benennt.',
            value:
              'Wert des gewählten radio-Eintrags der Gruppe, bidirektional bindbar über [(value)].',
          },
          'menu-separator': {},
          'multi-select': {
            loading:
              'Zeigt eine Ladezeile anstelle der Leermeldung, während Ergebnisse abgerufen werden, etwa bei einer serverseitigen Suche.',
            remoteSearch:
              'Überlässt den Abgleich mit dem Suchtext der App, wenn Optionen von einem Server kommen: Sie werden unverändert gelistet, und gewählte bleiben ausgewählt, wenn eine spätere Suche sie auslässt.',
            searched:
              'Wird beim Tippen mit dem Suchtext ausgelöst und mit einem leeren String, sobald er gelöscht ist.',
            created:
              'Wird mit dem eingegebenen Text ausgelöst, wenn die Anlegen-Zeile gewählt wird.',
            allowCreate:
              'Bietet eine Anlegen-Zeile an, wenn der Suchtext zu keiner Option passt.',
            disabled: 'Deaktiviert das Multi-Select.',
            errorMsg:
              'Fehlermeldung unter dem Feld, die den Hinweis ersetzt und das Feld als ungültig kennzeichnet.',
            hint: 'Hilfetext unter dem Feld, ausgeblendet, solange ein Fehler angezeigt wird.',
            id: 'id, die auf den Auslöser und das Label for angewendet wird, automatisch generiert, wenn weggelassen.',
            labelIcon:
              'Optionale Icon-Komponente, die vor dem Beschriftungstext gerendert wird.',
            label: 'Textlabel, das über dem Feld gerendert wird.',
            ariaLabelledby:
              'IDs der Elemente, deren Text das Feld benennt, etwa ein Label außerhalb der Komponente, weitergereicht an das native aria-labelledby-Attribut.',
            maxVisibleChips:
              'Maximale Anzahl der Chips, die im Auslöser angezeigt werden, bevor der Rest in eine Zähl-Pille zusammenklappt.',
            maxChipWidth:
              'Maximale Breite eines Auswahl-Chips als CSS-Länge; ein längeres Label wird gekürzt und zeigt seinen vollständigen Text in einem Tooltip.',
            popoverMaxHeight:
              'Maximale Höhe des Options-Popovers als CSS-Länge, bevor die Liste scrollt.',
            popoverMaxWidth:
              'Maximale Breite des Options-Popovers als CSS-Länge, oder anchor, um es auf die Feldbreite zu begrenzen.',
            options:
              'Liste der auswählbaren Optionen, die in der Dropdown-Liste gerendert werden, flach oder in Gruppen unterteilt.',
            placeholder:
              'Platzhalter, der auf dem Auslöser angezeigt wird, solange keine Option ausgewählt ist.',
            readonly: 'Rendert das Feld schreibgeschützt.',
            required: 'Kennzeichnet das Feld als erforderlich.',
            optional:
              'Fügt nach dem Label einen gedämpften Hinweis „(optional)“ hinzu, sofern nicht auch required gesetzt ist.',
            searchable: 'Zeigt das Such-Input am oberen Rand des Popovers.',
            searchPlaceholder:
              'Platzhalter, der im Such-Input angezeigt wird, wenn der Suchbegriff leer ist.',
            selectAll:
              'Zeigt die Tri-State-Alle-auswählen-Zeile am oberen Rand der Optionsliste.',
            size: 'Visuelle Größe des Multi-Select-Auslösers.',
            value: 'Ausgewählte Optionswerte, bidirektional bindbar über [(value)].',
            changed:
              'Wird mit dem neuen Wert ausgelöst, wann immer sich die Auswahl ändert.',
            clear: 'Löscht jede Auswahl und stoppt die Weitergabe des Ereignisses.',
            handlePopoverKeydown:
              'Verarbeitet die Tastaturnavigation im geöffneten Popover und leitet Pfeiltasten, Enter, Leertaste und Escape weiter.',
            onPopoverCloseRequested:
              'Wird vom Popover aufgerufen, wenn der Nutzer außerhalb klickt oder scrollt; schließt das Panel und markiert das Feld als berührt.',
            orderedValues:
              'Gibt die gegebene Wertmenge neu geordnet zurück, sodass sie zum Input-Optionen-Array passt.',
            removeChip: 'Entfernt die gegebene Option aus der aktuellen Auswahl.',
            toggleOption:
              'Schaltet die Zugehörigkeit der gegebenen Option in der aktuellen Auswahl um.',
            toggleSelectAll:
              'Wählt alle gefilterten Optionen aus, wenn welche nicht ausgewählt sind, oder hebt die Auswahl aller gefilterten Optionen auf, wenn alle ausgewählt sind.',
          },
          dropdown: {
            loading:
              'Zeigt eine Ladezeile anstelle der Leermeldung, während Ergebnisse abgerufen werden, etwa bei einer serverseitigen Suche.',
            remoteSearch:
              'Überlässt den Abgleich mit dem Suchtext der App, wenn Optionen von einem Server kommen: Sie werden unverändert gelistet, und die gewählte behält ihre Beschriftung, wenn eine spätere Suche sie auslässt.',
            searched:
              'Wird beim Tippen mit dem Suchtext ausgelöst und mit einem leeren String, sobald er gelöscht ist.',
            disabled: 'Deaktiviert das Dropdown.',
            errorMsg:
              'Fehlermeldung unter dem Feld, die den Hinweis ersetzt und das Feld als ungültig kennzeichnet.',
            hint: 'Hilfetext unter dem Feld, ausgeblendet, solange ein Fehler angezeigt wird.',
            id: 'id, die auf den Auslöser und das Label for angewendet wird, automatisch generiert, wenn weggelassen.',
            labelIcon:
              'Optionale Icon-Komponente, die vor dem Beschriftungstext gerendert wird.',
            label: 'Textlabel, das über dem Feld gerendert wird.',
            ariaLabelledby:
              'IDs der Elemente, deren Text das Feld benennt, etwa ein Label außerhalb der Komponente, weitergereicht an das native aria-labelledby-Attribut.',
            options:
              'Liste der auswählbaren Optionen, die in der Dropdown-Liste gerendert werden, flach oder in Gruppen unterteilt.',
            placeholder:
              'Platzhalter, der auf dem Auslöser angezeigt wird, solange keine Option ausgewählt ist.',
            readonly: 'Rendert das Feld schreibgeschützt.',
            required: 'Kennzeichnet das Feld als erforderlich.',
            optional:
              'Fügt nach dem Label einen gedämpften Hinweis „(optional)“ hinzu, sofern nicht auch required gesetzt ist.',
            clearable:
              'Zeigt eine Löschschaltfläche auf dem Auslöser, solange eine Option ausgewählt ist.',
            searchable:
              'Fügt über den Optionen ein Suchfeld hinzu, das sie während der Eingabe filtert.',
            size: 'Visuelle Größe des Dropdown-Auslösers.',
            value: 'Aktuell ausgewählter Wert, bidirektional bindbar über [(value)].',
            changed:
              'Wird mit dem neuen Wert ausgelöst, wenn der Nutzer eine Option auswählt oder die Auswahl aufhebt.',
            close: 'Schließt die Dropdown-Liste, ohne den aktuellen Wert zu ändern.',
            focus: 'Verschiebt den Tastaturfokus auf den Dropdown-Auslöser.',
            onPopoverCloseRequested:
              'Wird vom Popover aufgerufen, wenn der Nutzer außerhalb des Dropdowns klickt; schließt das Panel und markiert das Feld als berührt.',
            select:
              'Wählt programmatisch die gegebene Option aus und schließt die Liste.',
            toggle: 'Schaltet die Dropdown-Liste zwischen geöffnet und geschlossen um.',
          },
          'file-uploader': {
            ariaLabelledby:
              'IDs der Elemente, deren Text die Komponente benennt, etwa eine Überschrift, verwendet anstelle von ariaLabel.',
            accept:
              "Kommagetrennte MIME-Typen und Dateierweiterungen, die die Dropzone akzeptiert, z.B. 'image/*,.pdf'.",
            ariaLabel:
              'Barrierefreier Name, wenn nichts Sichtbares das Steuerelement benennt, für die Dropzone oder einen reinen Icon-Button.',
            buttonIcon:
              'Optionale Icon-Komponente, die vor dem Text der Button-Variante gerendert wird.',
            buttonLabel:
              'Text der Button-Variante, standardmäßig das lokalisierte "Dateien durchsuchen"; ein leerer String mit Icon ergibt einen reinen Icon-Button.',
            disabled: 'Deaktiviert den Uploader.',
            readonly:
              'Hält die Auswahl fokussierbar und die Dateiliste lesbar, blockiert aber das Hinzufügen und Entfernen von Dateien, anders als disabled.',
            errorMsg:
              'Fehlermeldung unter dem Feld, die den Hinweis ersetzt und das Feld als ungültig kennzeichnet.',
            hint: 'Hilfetext unter dem Feld, ausgeblendet, solange ein Fehler angezeigt wird.',
            id: 'id, die auf die Dropzone und das Label for angewendet wird, automatisch generiert, wenn weggelassen.',
            labelIcon:
              'Optionale Icon-Komponente, die vor dem Beschriftungstext gerendert wird.',
            label: 'Textlabel, das über dem Feld gerendert wird.',
            maxFiles:
              'Maximale Gesamtzahl der Dateien; Dateien über dem Limit werden abgelehnt.',
            maxSize:
              'Maximale Größe pro Datei in Bytes; größere Dateien werden abgelehnt.',
            multiple: 'Erlaubt die Auswahl mehrerer Dateien gleichzeitig.',
            progress:
              'Upload-Fortschrittskarte pro Datei (0-100), nach Datei-Identität gekeyt; weglassen, um Fortschrittsbalken auszublenden.',
            required: 'Kennzeichnet das Feld als erforderlich.',
            optional:
              'Fügt nach dem Label einen gedämpften Hinweis „(optional)“ hinzu, sofern nicht auch required gesetzt ist.',
            showConstraints:
              'Zeigt die erlaubten Dateitypen sowie Größen- und Anzahlgrenzen unter dem Steuerelement; ausschalten, wo sie eine kompakte Platzierung überladen würden.',
            showThumbnails:
              'Zeigt in der Dateiliste eine kleine Vorschau jedes Bildes anstelle seines Symbols.',
            showFileList: 'Zeigt die Liste der ausgewählten Dateien unter der Dropzone.',
            size: 'Visuelle Größe des Uploaders.',
            variant:
              'Darstellung des Uploaders: eine Drag-and-drop-Zone oder ein kompakter Button, der die Dateiauswahl öffnet.',
            value: 'Aktuelle Dateiliste, bidirektional bindbar über [(value)].',
            fileRemoved:
              'Wird ausgelöst, wenn eine Datei über den Entfernen-Button ihrer Zeile entfernt wird.',
            dragOverChanged:
              'Wird ausgelöst, wenn ein Drag die Ablagefläche betritt oder verlässt, für einen Wrapper mit eigenem Drag-Styling.',
            rejected:
              'Wird ausgelöst, wenn eine oder mehrere Dateien die Validierung nicht bestehen, mit dem Grund für jede Ablehnung.',
            trackFile:
              'Gibt einen stabilen Track-Key für eine Datei zurück, intern von der Dateiliste verwendet.',
          },
          'form-field': {
            size: 'Visuelle Größe des Feldes; Label, Steuerelementtext, Abstände und Meldungen skalieren mit ihr.',
            errorMsg:
              'Fehlermeldung unter dem Steuerelement, die den Hinweis ersetzt und das Feld als ungültig kennzeichnet.',
            hint: 'Hilfetext unter dem Steuerelement, ausgeblendet, solange ein Fehler angezeigt wird.',
            id: 'id-Basis für die Verdrahtung von Label und Meldung, automatisch generiert, wenn weggelassen.',
            labelIcon:
              'Optionale Icon-Komponente, die vor dem Beschriftungstext gerendert wird.',
            label: 'Textlabel, das über dem Steuerelement gerendert wird.',
            required: 'Kennzeichnet das Feld als erforderlich.',
            optional:
              'Fügt nach dem Label einen gedämpften Hinweis „(optional)“ hinzu, sofern nicht auch required gesetzt ist.',
          },
          popover: {
            anchor: 'Host-Element oder ElementRef, an dem sich das Popover positioniert.',
            ariaBusy:
              'Markiert die Popover-Oberfläche als beschäftigt, während ihr Inhalt aktualisiert wird, etwa eine Liste, die auf Ergebnisse wartet, weitergegeben als aria-busy.',
            ariaLabel:
              'Barrierefreies Label für die Popover-Oberfläche; geben Sie eines an, wenn das Popover keine sichtbare Überschrift enthält.',
            ariaLabelledby:
              'Id des Elements, das die Popover-Oberfläche beschriftet, weitergegeben als aria-labelledby.',
            clamp:
              'Begrenzt das Popover innerhalb des Viewports, wenn es andernfalls überlaufen würde.',
            closeOnEscape: 'Schließt das Popover, wenn Escape gedrückt wird.',
            closeOnOutsideClick:
              'Schließt das Popover, wenn der Nutzer außerhalb sowohl des Popovers als auch seines Ankers klickt.',
            flip: 'Klappt auf die gegenüberliegende Seite um, wenn die angeforderte Platzierung den Viewport überläuft.',
            matchAnchorWidth:
              'Setzt die min-width des Popovers, sodass sie der Breite des Ankers entspricht.',
            maxWidth:
              'Maximale Breite der Oberfläche als CSS-Länge, oder anchor, um sie auf die Breite des Ankerelements zu begrenzen.',
            offset: 'Abstand in px zwischen dem Anker und der Popover-Oberfläche.',
            open: 'Ob das Popover derzeit geöffnet ist.',
            placement: 'Bevorzugte Position des Popovers relativ zu seinem Anker.',
            anchorPoint:
              'Punkt im Viewport, an dem sich das Popover statt am Anker positioniert, etwa dort, wo ein Kontextmenü angefordert wurde; beim Scrollen behält er seinen Abstand zum Anker.',
            contextMenu:
              'Lässt das Popover wie ein Kontextmenü wirken: Es übernimmt den Fokus, sobald es angezeigt wird, gibt ihn beim Schließen zurück und schließt sich bei einem Klick auf den Anker oder einem Rechtsklick irgendwo außerhalb.',
            openRequested:
              'Wird ausgelöst, wenn ein Auslöser wie eaContextMenuTrigger das Öffnen des Popovers anfordert, mit dem Punkt, an dem es sich öffnen soll; das übergeordnete Element sollte dies in [open] und [anchorPoint] spiegeln.',
            role: 'ARIA-Rolle, die auf die Popover-Oberfläche angewendet wird.',
            scrollBehavior:
              'Wie das Popover auf Scroll- und Resize-Ereignisse reagiert, während es geöffnet ist: neu positionieren, schließen oder ignorieren.',
            surfaceId:
              'DOM-id für die Popover-Oberfläche, von Auslöser-Elementen über aria-controls verwendet.',
            trapFocus:
              'Hält Tab und Umschalt+Tab im geöffneten Zustand innerhalb der Oberfläche im Kreis, für Popovers im Dialog-Stil.',
            closeRequested:
              'Wird ausgelöst, wenn das Popover angefordert wird zu schließen; das übergeordnete Element sollte dies in [open] spiegeln.',
          },
          'accordion-item': {
            icon: 'Icon-Komponente vor der Beschriftung im Header-Button des Eintrags, mit dem Eintrag skaliert und vor Hilfstechnologien verborgen.',
            disabled:
              'Deaktiviert diesen Eintrag und verhindert, dass er umgeschaltet wird.',
            id: 'id, die auf den Header-Button und das Panel des Eintrags angewendet wird, automatisch generiert, wenn weggelassen.',
            label:
              'Reiner Text im Header-Button. Für reichhaltigere Inhalte tritt ein mit slot="label" projiziertes Element an seine Stelle, dessen Text dann den Button benennt.',
            value:
              'Eindeutiger Schlüssel, der diesen Eintrag innerhalb seines übergeordneten Accordions identifiziert.',
          },
          breadcrumbs: {
            size: 'Visuelle Größe der Brotkrümel-Navigation.',
            ariaLabel:
              'Barrierefreies Label für die Brotkrümel-Navigation, das auf den aktiven Sprachraum zurückgreift, wenn weggelassen.',
            items:
              'Array von Brotkrümel-Einträgen; Einträge mit einem href werden als Links gerendert, andere als Buttons, und der letzte ist nicht interaktiv.',
            separator:
              'Visueller Stil des Trenners, der zwischen den Brotkrümel-Einträgen gerendert wird.',
            maxItems:
              'Höchstzahl der gleichzeitig im Pfad angezeigten Einträge; die frühesten Ebenen nach dem ersten Eintrag wandern in ein Menü, der erste und der letzte Eintrag bleiben immer sichtbar.',
            overflow:
              'Was ein Pfad tut, der breiter als sein Container ist: menu verschiebt so viele der frühesten Ebenen nach dem ersten Eintrag wie nötig in ein Menü und holt sie zurück, sobald Platz frei wird; scroll behält alle Ebenen und scrollt horizontal.',
            clicked:
              'Wird ausgelöst, wenn ein nicht deaktivierter, nicht letzter Brotkrümel aktiviert wird.',
          },
          drawer: {
            animation:
              'Schiebeanimation, während sich der Drawer öffnet und schließt: none (sofort), linear (konstante Geschwindigkeit) oder eased (eine Ease-out-Kurve).',
            ariaLabel:
              'Barrierefreies Label für das Drawer-Panel, wenn seine Überschrift nicht aussagekräftig genug ist.',
            closeOnBackdrop:
              'Schließt den Drawer, wenn der Nutzer auf den Hintergrund klickt.',
            closeOnEscape:
              'Schließt den Drawer, wenn der Nutzer die Escape-Taste drückt.',
            id: 'id, die auf das Dialog-Element angewendet wird, automatisch generiert, wenn weggelassen.',
            mode: 'Wie sich der Drawer zur Seite verhält: overlay schwebt über einer abgedunkelten, fokusgefangenen Seite, während push nicht-modal öffnet und den Seiteninhalt zur Seite umbricht.',
            open: 'Ob der Drawer geöffnet ist, bidirektional bindbar über [(open)].',
            position: 'Rand des Viewports, von dem aus sich der Drawer einschiebt.',
            pushTarget:
              'Element, dessen Inhalt im push-Modus zur Seite geschoben wird, als CSS-Selektor oder Element-Referenz; standardmäßig der Dokument-Body.',
            showClose: 'Zeigt den Schließen-Button in der Drawer-Kopfzeile.',
            size: 'Ausdehnung des Drawer-Panels entlang seiner Primärachse: Breite bei seitlichen Drawers, Höhe bei oberen und unteren Drawers.',
            closed:
              'Wird ausgelöst, wenn sich der Drawer schließt, ob über den Schließen-Button, den Hintergrund oder Escape.',
            opened: 'Wird ausgelöst, sobald der Drawer angezeigt wurde.',
          },
          'data-table': {
            remoteSort:
              'Überlässt das Sortieren der App, wenn Zeilen von einem Server kommen: Die Zeilen bleiben in der gegebenen Reihenfolge, die Kopfzeilen zeigen und melden die Sortierung weiterhin. Zeilen bei sorted laden.',
            resizable:
              'Lässt Spalten über einen Griff in jeder Kopfzelle anpassen: durch Ziehen, durch Klick auf den Griff und dann auf die gewünschte Stelle oder mit den Pfeiltasten.',
            widths:
              'Spaltenbreiten in px nach Spalten-key, bidirektional bindbar über [(widths)]; leer, bis zum ersten Mal eine Spalte angepasst wird.',
            expanded:
              'Die trackBy-Werte der Zeilen, deren #rowDetail-Vorlage angezeigt wird, bidirektional bindbar über [(expanded)].',
            expandOne:
              'Hält immer nur die Details einer Zeile offen; das Öffnen einer anderen schließt die vorherige.',
            ariaLabelledby:
              'IDs der Elemente, deren Text die Komponente benennt, etwa eine Überschrift, verwendet anstelle von ariaLabel.',
            selectable:
              'Fügt vorne eine Checkbox-Spalte zum Auswählen von Zeilen hinzu, deren Kopf-Checkbox alle angezeigten Zeilen auswählt oder abwählt. Benötigt trackBy, dessen Werte die Auswahl schlüsseln.',
            selection:
              'Die trackBy-Werte der ausgewählten Zeilen, bidirektional bindbar über [(selection)]. Zeilen, die data verlassen, etwa auf einer anderen Seite, bleiben ausgewählt.',
            rowLabel:
              'Benennt eine Zeile im Label ihrer Auswahl-Checkbox; standardmäßig die erste Spalte der Zeile.',
            loading:
              'Zeigt Platzhalterzeilen anstelle der Daten, während sie laden, und markiert die Tabelle für Hilfstechnologien als beschäftigt.',
            loadingRowCount:
              'Anzahl der Platzhalterzeilen, die während des Ladens angezeigt werden.',
            rowContextMenu:
              'Wird ausgelöst, wenn das Kontextmenü einer Datenzeile per Rechtsklick, langem Drücken oder Umschalt+F10 angefordert wird, mit der Zeile, ihrem Element, einem Punkt zum Öffnen eines Menüs und dem Ereignis.',
            nowrap:
              'Hält jede Zelle auf einer Zeile, sodass ein schmaler Viewport die Tabelle seitwärts scrollt, statt ihren Text umzubrechen.',
            layout:
              'Bemisst die Spalten nach ihrem Inhalt (auto) oder hält jede auf ihrer Breite, unabhängig vom Inhalt ihrer Zellen (fixed), sodass die Tabelle beim Laden und auf schmalen Bildschirmen ihre Form behält.',
            rowHref:
              'Gibt jeder Zeile ein Linkziel, das in jeder Zelle als echter Link liegt, damit der Browser es anzeigt und öffnen kann, während ein einfacher Klick weiterhin rowActivate auslöst. Eine Zeile, für die es null liefert, bleibt inert: ohne Link, Hover-Hervorhebung, Fokus oder Aktivierung.',
            sizingRows:
              'Zeilen mit dem breitesten Inhalt jeder Spalte, die zwar gesetzt, aber nie angezeigt werden, damit die Spaltenbreiten über Seiten hinweg und während des Ladens gleich bleiben.',
            size: 'Visuelle Größe der Tabelle; Dichte-Innenabstände und Symbole skalieren mit ihr.',
            clickable:
              'Markiert Datenzeilen als anklickbar: zeigt einen Zeiger-Cursor und löst rowActivate bei Klick oder Enter/Leertaste aus.',
            rowActivate:
              'Wird mit den Zeilendaten ausgelöst, wenn eine anklickbare Datenzeile per Klick oder Tastatur aktiviert wird.',
            navigable:
              'Macht die Tabelle zu einem per Tastatur navigierbaren Raster mit wanderndem Fokus und Zellbewegung über die Pfeiltasten.',
            bordered: 'Rendert einen Rahmen um jede Zelle.',
            caption:
              'Sichtbare Beschriftung über der Tabelle; benennt sie zugleich für assistive Technologien.',
            columns:
              'Spaltendefinitionen, die Schlüssel, Label und optionale Sortierung oder Template jedes Feldes beschreiben.',
            data: 'Array von Zeilenobjekten, die in der Tabelle angezeigt werden.',
            density:
              'Vertikale Dichte-Voreinstellung, die den Innenabstand von Zeilen- und Header-Zellen steuert.',
            hoverable: 'Hebt die Zeile unter dem Zeiger beim Überfahren hervor.',
            noDataText:
              'Text, der im Leerzustand angezeigt wird, mit der Übersetzung des aktiven Sprachraums als Standard.',
            sort: 'Aktueller Sortierzustand (Spaltenschlüssel und Richtung), bidirektional bindbar über [(sort)].',
            stickyHeader:
              'Fixiert die Header-Zeile am oberen Rand der Tabelle, wenn der Inhalt scrollt.',
            striped:
              'Wendet abwechselnde Hintergrundschattierung auf ungerade und gerade Zeilen an.',
            trackBy:
              'Zeileneigenschafts-Schlüssel, der von Angulars Change Detection verwendet wird, um Zeilen effizient zu identifizieren.',
            sorted:
              'Wird ausgelöst, wann immer sich die Sortierspalte oder -richtung über einen Header-Klick ändert.',
          },
          'radio-group': {
            ariaLabel:
              'Barrierefreies Label für die Gruppe, wenn kein sichtbares Label gerendert wird.',
            ariaLabelledby:
              'IDs der Elemente, deren Text das Feld benennt, etwa ein Label außerhalb der Komponente, weitergereicht an das native aria-labelledby-Attribut.',
            disabled: 'Deaktiviert alle Radio-Optionen in der Gruppe.',
            readonly:
              'Hält das Steuerelement fokussierbar und angesagt, blockiert aber Änderungen, anders als disabled.',
            errorMsg:
              'Fehlermeldung unter der Gruppe, die den Hinweis ersetzt und das Feld als ungültig kennzeichnet.',
            hint: 'Hilfetext unter der Gruppe, ausgeblendet, solange ein Fehler angezeigt wird.',
            id: 'id, die auf das Gruppenelement und sein Label for angewendet wird, automatisch generiert, wenn weggelassen.',
            labelIcon:
              'Optionale Icon-Komponente, die vor dem Beschriftungstext gerendert wird.',
            label: 'Textlabel, das über der Gruppe gerendert wird.',
            name: 'Gemeinsames name-Attribut, das auf alle Radio-Inputs in der Gruppe angewendet wird, automatisch generiert, wenn weggelassen.',
            orientation: 'Layout-Richtung der Radio-Optionen innerhalb der Gruppe.',
            required: 'Kennzeichnet die Gruppe als erforderlich.',
            optional:
              'Fügt nach dem Label einen gedämpften Hinweis „(optional)“ hinzu, sofern nicht auch required gesetzt ist.',
            size: 'Visuelle Größe, die auf alle Radio-Optionen in der Gruppe angewendet wird.',
            value: 'Aktuell ausgewählter Wert, bidirektional bindbar über [(value)].',
            changed:
              'Wird mit dem neuen Wert ausgelöst, wenn der Nutzer eine Option auswählt.',
            select: 'Wählt programmatisch die Option mit dem gegebenen Wert aus.',
          },
          segmented: {
            ariaLabel:
              'Barrierefreies Label für die Steuerung, wenn kein sichtbares Label gerendert wird.',
            ariaLabelledby:
              'IDs der Elemente, deren Text das Feld benennt, etwa ein Label außerhalb der Komponente, weitergereicht an das native aria-labelledby-Attribut.',
            disabled: 'Deaktiviert die segmentierte Steuerung.',
            readonly:
              'Hält das Steuerelement fokussierbar und angesagt, blockiert aber Änderungen, anders als disabled.',
            errorMsg:
              'Fehlermeldung unter dem Feld, die den Hinweis ersetzt und das Feld als ungültig kennzeichnet.',
            fullWidth: 'Streckt die Steuerung, um die Breite ihres Containers zu füllen.',
            hint: 'Hilfetext unter dem Feld, ausgeblendet, solange ein Fehler angezeigt wird.',
            id: 'id, die auf die Steuerung und das Label for angewendet wird, automatisch generiert, wenn weggelassen.',
            labelIcon:
              'Optionale Icon-Komponente, die vor dem Beschriftungstext gerendert wird.',
            label: 'Textlabel, das über der Steuerung gerendert wird.',
            options:
              'Array von Optionen, die als Umschalt-Buttons innerhalb der Steuerung gerendert werden.',
            required: 'Kennzeichnet das Feld als erforderlich.',
            optional:
              'Fügt nach dem Label einen gedämpften Hinweis „(optional)“ hinzu, sofern nicht auch required gesetzt ist.',
            size: 'Visuelle Größe der segmentierten Steuerung.',
            value:
              'Aktuell ausgewählter Optionswert, bidirektional bindbar über [(value)].',
            changed:
              'Wird mit dem neuen Wert ausgelöst, wenn der Nutzer eine andere Option auswählt.',
            select: 'Wählt programmatisch die gegebene Option aus.',
          },
          tree: {
            loadChildren:
              'Wird ausgelöst, wenn ein Knoten mit hasChildren, aber noch ohne children, aufgeklappt wird, damit die App sie laden kann.',
            multiple:
              'Lässt mehrere Knoten gleichzeitig auswählen, auf die mit selectionStyle festgelegte Weise.',
            selectionStyle:
              'Wie in einem Baum mit multiple ausgewählt wird: checkbox gibt jedem Knoten ein Kontrollkästchen, wobei ein Zweig für seinen ganzen Inhalt steht; highlight wählt Zeilen wie ein Dateimanager mit Strg, Cmd und Umschalt aus.',
            selectedIds:
              'IDs der angekreuzten Knoten eines Baums mit multiple, bidirektional bindbar über [(selectedIds)].',
            ariaLabel: 'Barrierefreies Label für das Baum-Widget.',
            ariaLabelledby:
              'IDs der Elemente, deren Text das Feld benennt, etwa ein Label außerhalb der Komponente, weitergereicht an das native aria-labelledby-Attribut.',
            disabled: 'Deaktiviert alle Knoten im Baum.',
            errorMsg:
              'Fehlermeldung unter dem Feld, die den Hinweis ersetzt und das Feld als ungültig kennzeichnet.',
            expandedIds:
              'Ids der derzeit aufgeklappten Zweigknoten, bidirektional bindbar über [(expandedIds)].',
            hint: 'Hilfetext unter dem Feld, ausgeblendet, solange ein Fehler angezeigt wird.',
            id: 'id, die auf die Steuerung und das Label for angewendet wird, automatisch generiert, wenn weggelassen.',
            label: 'Textlabel, das über der Steuerung gerendert wird.',
            labelIcon:
              'Optionale Icon-Komponente, die vor dem Beschriftungstext gerendert wird.',
            nodes: 'Array von Baumknoten-Datenobjekten, das die Hierarchie definiert.',
            optional:
              'Fügt nach dem Label einen gedämpften Hinweis „(optional)“ hinzu, sofern nicht auch required gesetzt ist.',
            readonly:
              'Hält das Steuerelement fokussierbar und angesagt, blockiert aber Änderungen, anders als disabled.',
            required: 'Kennzeichnet das Feld als erforderlich.',
            selectedId:
              'Id des aktuell ausgewählten Knotens, bidirektional bindbar über [(selectedId)].',
            size: 'Visuelle Größe des Baums, die Text und Abstände proportional skaliert.',
            nodeClick:
              'Wird mit den Knotendaten ausgelöst, wenn der Nutzer einen Knoten auswählt.',
          },
          step: {
            completed:
              'Markiert den Schritt als abgeschlossen und aktualisiert seine visuelle Anzeige.',
            disabled: 'Verhindert, dass der Schritt aktiviert wird.',
            errorMsg:
              'Meldung, was im Schritt zu korrigieren ist, unter seinem Label angezeigt und angesagt; solange sie gesetzt ist, zeigt der Schritt ein Fehlersymbol.',
            id: 'id, die auf das Schritt-Panel und seinen Tab angewendet wird, automatisch generiert, wenn weggelassen.',
            label: 'Textlabel, das in der Schrittanzeige angezeigt wird.',
            optional:
              'Markiert den Schritt als optional, angezeigt als Hinweis unter dem Schritt-Label.',
          },
          stepper: {
            activeStep:
              'Null-basierter Index des aktuell aktiven Schritts, bidirektional bindbar über [(activeStep)].',
            disabled: 'Deaktiviert den gesamten Stepper und jede Schrittnavigation.',
            id: 'id, die auf das Stepper-Host-Element angewendet wird, automatisch generiert, wenn weggelassen.',
            linear:
              'Erfordert, dass jeder nicht optionale Schritt als abgeschlossen markiert ist, bevor der Nutzer fortfahren kann.',
            orientation:
              'Achse, entlang der die Schritte angeordnet werden; vertikal stapeln, wo eine Zeile nicht passt.',
            size: 'Visuelle Größe des Steppers, die Schrittanzeigen und Labels gemeinsam skaliert.',
            changed:
              'Wird mit dem neuen aktiven Schritt-Index ausgelöst, wenn der Nutzer zu einem anderen Schritt navigiert.',
            canNavigateTo:
              'Gibt zurück, ob der Schritt am gegebenen Index aus dem aktuellen Zustand erreichbar ist.',
            indexOf:
              'Gibt den Index des gegebenen Schritts zurück, oder -1, wenn er nicht registriert ist.',
            selectStep:
              'Aktiviert den Schritt am gegebenen Index, sofern er erreichbar ist.',
          },
          'transfer-list': {
            ariaLabelledby:
              'IDs der Elemente, deren Text das Feld benennt, etwa ein Label außerhalb der Komponente, weitergereicht an das native aria-labelledby-Attribut.',
            disabled:
              'Deaktiviert die gesamte Transferliste und alle Verschiebe-Steuerungen.',
            errorMsg:
              'Fehlermeldung unter dem Feld, die den Hinweis ersetzt und das Feld als ungültig kennzeichnet.',
            headingLevel:
              'Überschriftsebene, die für die Überschriften beider Bereiche verwendet wird, damit sie in die umgebende Dokumentgliederung passen.',
            hint: 'Hilfetext unter dem Feld, ausgeblendet, solange ein Fehler angezeigt wird.',
            id: 'id, die auf die Steuerung und das Label for angewendet wird, automatisch generiert, wenn weggelassen.',
            items:
              'Vollständiger Pool von Einträgen, die über beide Bereiche verfügbar sind, identifiziert durch id.',
            label: 'Textlabel, das über der Steuerung gerendert wird.',
            labelIcon:
              'Optionale Icon-Komponente, die vor dem Beschriftungstext gerendert wird.',
            optional:
              'Fügt nach dem Label einen gedämpften Hinweis „(optional)“ hinzu, sofern nicht auch required gesetzt ist.',
            readonly:
              'Hält das Steuerelement fokussierbar und angesagt, blockiert aber Änderungen, anders als disabled.',
            required: 'Kennzeichnet das Feld als erforderlich.',
            selectedIds:
              'Ids der Einträge, die sich derzeit auf der Ziel- (rechten) Seite befinden, bidirektional bindbar über [(selectedIds)].',
            size: 'Visuelle Größe der Transferliste.',
            sourceLabel:
              'Überschrift, die über dem Quell- (linken) Bereich gerendert wird, mit dem Standard des aktiven Sprachraums als Fallback.',
            targetLabel:
              'Überschrift, die über dem Ziel- (rechten) Bereich gerendert wird, mit dem Standard des aktiven Sprachraums als Fallback.',
          },
          'virtual-list': {
            itemHeight:
              'Höhe jeder Zeile in Pixeln oder mit variableHeight eine typische, die für noch nicht gezeigte Zeilen gilt.',
            variableHeight:
              'Lässt jede Zeile so hoch sein wie ihr Inhalt; Zeilen werden gemessen, sobald sie sichtbar werden.',
            items:
              'Vollständiges Array von Datenelementen zum Rendern; nur der sichtbare Ausschnitt wird jeweils gemountet.',
            overscan:
              'Anzahl der zusätzlichen Zeilen, die über und unter dem sichtbaren Fenster gerendert werden, um leere Ränder bei schnellem Scrollen zu reduzieren.',
            viewportHeight: 'Pixelhöhe des scrollenden Viewports.',
            scrollIndexChange:
              'Wird mit dem Index der ersten am oberen Rand des Viewports sichtbaren Zeile ausgelöst, wann immer der Nutzer scrollt.',
            scrollToIndex:
              'Scrollt den Viewport, sodass die Zeile am gegebenen Index oben erscheint, begrenzt auf die Listengrenzen.',
          },
          'field-label': {
            forId:
              'id der zugehörigen Steuerung; rendert ein <label for>, wenn gesetzt, andernfalls ein <span>.',
            help: 'Hilfe, die über eine Info-Schaltfläche neben dem Label eingeblendet und beim Einblenden angesagt wird, als reiner Text oder als Template.',
            icon: 'Optionale Icon-Komponente, die vor dem Beschriftungstext gerendert wird.',
            labelId:
              'id, die auf das gerenderte Label-Element angewendet wird, sodass Steuerungen es über aria-labelledby referenzieren können.',
            required: 'Zeigt eine Erforderlich-Anzeige auf dem Label.',
            optional:
              'Fügt nach dem Label einen gedämpften Hinweis „(optional)“ hinzu, sofern nicht auch required gesetzt ist.',
            text: 'Label-Text, der innerhalb des Label-Elements gerendert wird.',
          },
          'field-messages': {
            error:
              'Anzuzeigende Fehlermeldung; wenn gesetzt, wird der Hinweis ausgeblendet und die Meldung als Alert angekündigt.',
            hint: 'Hilfetext, der unter dem Feld angezeigt wird, wenn kein Fehler vorliegt.',
            id: 'Basis-id, die zur Ableitung der aria-ids für die Fehler- und Hinweis-Elemente verwendet wird.',
          },
          dialog: {
            closeRequested:
              'Wird bei manualClose für jeden Schließversuch ausgelöst, ohne den Dialog zu schließen.',
            manualClose:
              'Meldet jedes Schließen über closeRequested und lässt den Dialog offen, bis open auf false gesetzt wird.',
            modal:
              'Zeigt den Dialog modal mit Backdrop an; bei false schwebt er nicht-modal und die Seite dahinter bleibt scrollbar und bedienbar.',
            closeDisabled:
              'Deaktiviert die eingebaute Schließen-Schaltfläche, etwa während ein Speichern läuft.',
            ariaLabel:
              'Barrierefreies Label für den Dialog, wenn sein Header-Slot keinen sichtbaren Titel enthält.',
            closeOnBackdrop:
              'Schließt den Dialog, wenn der Nutzer auf den Hintergrundbereich außerhalb des Panels klickt.',
            closeOnEscape: 'Schließt den Dialog, wenn der Nutzer Escape drückt.',
            id: 'id, die auf das native Dialog-Element angewendet wird, automatisch generiert, wenn weggelassen.',
            open: 'Ob der Dialog angezeigt wird, bidirektional bindbar über [(open)].',
            showClose: 'Zeigt den Schließen-Button in der Dialog-Kopfzeile.',
            width: 'Breiten-Voreinstellung für das Dialog-Panel.',
            closed:
              'Wird ausgelöst, wenn sich der Dialog schließt, unabhängig davon, ob er vom Nutzer oder programmatisch geschlossen wurde.',
            opened: 'Wird ausgelöst, sobald der Dialog über showModal() angezeigt wurde.',
            'DialogService.open':
              'Rendert eine Komponente als Dialog und gibt ihre DialogRef zurück, deren result mit dem Wert aufgelöst wird, mit dem der Dialog schließt, oder mit undefined, wenn er verworfen wird. Nimmt Eingabewerte und einen Injector entgegen.',
            'DialogService.confirm':
              'Stellt eine Ja-Nein-Frage in einem fertigen Dialog und wird mit true aufgelöst, wenn sie bestätigt wird, oder mit false, wenn sie abgebrochen oder verworfen wird. Nimmt Titel, Nachricht, Schaltflächentexte, eine danger-Variante und eine Breite entgegen.',
            'DialogService.closeAll':
              'Schließt jeden Dialog im Signal dialogs, den neuesten zuerst, und löst jedes result mit undefined auf.',
          },

          'toggle-chip': {
            ariaDescribedby:
              'ID eines Elements, das beschreibt, was der Chip einschaltet, und zusammen mit seinem Namen vorgelesen wird.',
            ariaLabel:
              'Barrierefreies Label für einen Chip, dessen Inhalt keinen sichtbaren Text hat.',
            changed:
              'Wird mit dem neuen Zustand ausgelöst, wann immer der Nutzer den Chip umschaltet.',
            disabled: 'Deaktiviert den Chip und verhindert das Umschalten.',
            icon: 'Optionale Icon-Komponente, die vor dem Beschriftungstext gerendert wird.',
            selected:
              'Ob der Chip eingeschaltet ist, bidirektional bindbar über [(selected)].',
            size: 'Visuelle Größe des Chips.',
          },
        },
        direction: 'Richtung',
        knobDefaults: {
          'table-of-contents': {
            heading: 'Auf dieser Seite',
          },
          'sortable-list': {
            label: 'Plan für den Tag',
            hint: 'Das Wichtigste zuerst.',
          },
          'tag-input': {
            label: 'Zutaten',
            placeholder: 'Zutat eingeben und Enter drücken',
            hint: 'Mehrere mit Kommas trennen.',
          },
          lightbox: {
            ariaLabel: 'Reisefotos',
          },
          calendar: {
            label: 'Veranstaltungen im Ort',
          },
          carousel: {
            ariaLabel: 'Wochenendwanderungen',
          },
          autocomplete: {
            label: 'Hunderasse',
            placeholder: 'Beginnen Sie zu tippen…',
            firstGroupLabel: 'Zuletzt verwendet',
            secondGroupLabel: 'Alles andere',
          },
          'avatar-group': {
            ariaLabel: 'Teammitglieder',
          },
          avatar: {
            alt: 'Benutzer-Avatar',
          },
          button: {
            label: 'Drück mich',
          },
          card: {
            headerText: 'Kartentitel',
            bodyText:
              'Dies ist der Hauptteil der Karte. Er kann beliebigen Text oder beliebige Elemente enthalten.',
            footerText: 'Fußzeile',
          },
          checkbox: {
            label: 'Allgemeine Geschäftsbedingungen akzeptieren',
          },
          'code-input': {
            label: 'Bestätigungscode',
          },
          'color-picker': {
            label: 'Farbe',
            placeholder: 'Farbe auswählen…',
          },
          'command-palette': {
            placeholder: 'Befehl eingeben oder suchen…',
            emptyMessage: 'Keine passenden Befehle',
          },
          'date-picker': {
            label: 'Termindatum',
          },
          'date-time-picker': {
            label: 'Probe',
            placeholder: 'Datum und Uhrzeit auswählen…',
          },
          divider: {
            label: 'ODER',
          },
          dropdown: {
            label: 'Obst',
            placeholder: 'Obst auswählen…',
            firstGroupLabel: 'Zuletzt verwendet',
            secondGroupLabel: 'Alles andere',
          },
          'empty-state': {
            title: 'Noch keine Einträge',
            description: 'Legen Sie los, indem Sie Ihren ersten Eintrag erstellen.',
          },
          'file-uploader': {
            label: 'Anhänge',
          },
          'form-field': {
            label: 'E-Mail-Adresse',
            hint: 'Wir nutzen sie nur, um Sie zu erreichen',
          },
          input: {
            label: 'Beschriftung',
            placeholder: 'Text eingeben…',
          },
          menu: {
            ariaLabel: 'Aktionsmenü',
          },
          'multi-select': {
            label: 'Obst',
            placeholder: 'Auswählen…',
            firstGroupLabel: 'Zuletzt verwendet',
            secondGroupLabel: 'Alles andere',
          },
          'number-input': {
            label: 'Wert',
          },
          'progress-bar': {
            label: 'Dateien werden hochgeladen',
          },
          radio: {
            label: 'Obst',
          },
          'range-slider': {
            label: 'Preisspanne',
          },
          rating: {
            label: 'Bewerten Sie Ihre Erfahrung',
          },
          segmented: {
            label: 'Ansicht',
          },
          slider: {
            label: 'Lautstärke',
          },
          spinner: {
            label: 'Ladezustand',
          },
          stat: {
            label: 'Schritte heute',
            caption: 'gegenüber gestern',
          },
          switch: {
            label: 'Schalt mich um',
          },
          tag: {
            removeLabel: 'Tag entfernen',
          },
          textarea: {
            label: 'Nachricht',
            placeholder: 'Geben Sie Ihre Nachricht ein…',
          },
          'time-picker': {
            label: 'Uhrzeit',
            placeholder: 'Uhrzeit auswählen…',
          },
          'toggle-chip': { label: 'Dunkelmodus' },
          tooltip: {
            eaTooltip:
              'Tooltips liefern zusätzlichen Kontext beim Überfahren oder Fokussieren',
          },
          'transfer-list': {
            label: 'Rollen',
          },
          tree: {
            label: 'Dateibaum',
          },
        },
      },
      sharedOptions: {
        fruitOptions: [
          { value: 'apple', label: 'Apfel' },
          { value: 'banana', label: 'Banane' },
          { value: 'cherry', label: 'Kirsche' },
          { value: 'date', label: 'Dattel' },
        ],
        appleDescription: 'Knackig und süß',
        bananaDescription: 'Weich und reif',
        viewOptions: [
          { value: 'day', label: 'Tag' },
          { value: 'week', label: 'Woche' },
          { value: 'month', label: 'Monat' },
        ],
        themeOptions: [
          { value: 'light', label: 'Hell' },
          { value: 'dark', label: 'Dunkel' },
        ],
        monthOptions: [
          { value: 'jan', label: 'Januar' },
          { value: 'feb', label: 'Februar' },
          { value: 'mar', label: 'März' },
          { value: 'apr', label: 'April' },
          { value: 'may', label: 'Mai' },
          { value: 'jun', label: 'Juni' },
          { value: 'jul', label: 'Juli' },
          { value: 'aug', label: 'August' },
          { value: 'sep', label: 'September' },
          { value: 'oct', label: 'Oktober' },
          { value: 'nov', label: 'November' },
          { value: 'dec', label: 'Dezember' },
        ],
        breadcrumbHome: 'Startseite',
        breadcrumbProducts: 'Produkte',
        breadcrumbElectronics: 'Elektronik',
        breadcrumbComputers: 'Computer',
        breadcrumbLaptops: 'Laptops',
        breadcrumbMacBookPro: 'MacBook Pro',
        breadcrumbDashboard: 'Dashboard',
        breadcrumbSettings: 'Einstellungen',
        typedPlaceholderHints: [
          'Erzählen Sie uns von Ihrem Projekt…',
          'Wobei können wir Ihnen helfen?',
          'Teilen Sie einen Link zu einem Design, das Ihnen gefällt…',
        ],
      },
    },
  },
};
