import type { WebMessages } from '../web-messages.types';

export const nl: WebMessages = {
  common: {
    skipToContent: 'Ga naar hoofdinhoud',
    brandHome: 'Eagami startpagina',
    primaryNavLabel: 'Hoofdmenu',
    themeToggleTooltip: 'Thema wisselen',
    themeToggleLabel: next =>
      `Schakel naar de ${next === 'light' ? 'lichte' : 'donkere'} modus`,
    localeMenuLabel: 'Taal',
    localeMenuTooltip: 'Taal wijzigen',
    activeLocale: label => `Huidige taal: ${label}`,
    footer: {
      copyright: year => `© ${year} Eagami.`,
      allRightsReserved: 'Alle rechten voorbehouden.',
      navLabel: 'Voettekst',
      siteHeading: 'Over',
      libraryHeading: 'Eagami UI',
      guidesHeading: 'Handleidingen',
      integrationsHeading: 'Integraties',
      resourcesHeading: 'Bronnen',
      legalHeading: 'Juridisch',
      homeLink: 'Home',
      contactLink: 'Contact',
      sourceCodeLink: 'Broncode',
      npmLink: 'npm',
    },
    codeSnippet: {
      copyLabel: 'Kopiëren naar klembord',
      label: 'Codevoorbeeld',
    },
    copyLinkLabel: 'URL-link naar deze sectie ophalen',
  },
  home: {
    metaTitle: 'Eagami',
    metaDescription:
      'Elegant webontwerp en de thuisbasis van Eagami UI: een lichtgewicht, toegankelijke Angular-componentenbibliotheek.',
    hero: {
      tagline: 'elegant webontwerp.',
      ctaPrimary: 'Neem contact op',
      scrollHint: 'Scroll naar diensten',
    },
    services: {
      title: 'Bouwstenen',
      heading: 'Websites op maat, compleet uitgerust',
      lede: 'Elke site wordt vanaf nul ontworpen en gebouwd. Kies je functies en zie hem tot leven komen.',
      features: [
        {
          id: 'accounts',
          title: 'Gebruikersaccounts',
          hint: 'Inloggen, registreren en een beheerdashboard',
        },
        {
          id: 'payments',
          title: 'Betalingen',
          hint: 'Afrekenen en terugkerende facturering',
        },
        {
          id: 'bookings',
          title: 'Reserveringen',
          hint: 'Afspraken en adviesgesprekken',
        },
        { id: 'events', title: 'Agenda', hint: 'Komende data en details' },
        { id: 'gallery', title: 'Fotogalerijen', hint: 'Albums die overal mooi ogen' },
        { id: 'reviews', title: 'Reviews', hint: 'Beoordelingen van echte klanten' },
        { id: 'search', title: 'Zoeken', hint: 'Vind alles op de site' },
        {
          id: 'cms',
          title: 'Contentbeheer',
          hint: "Pagina's bijwerken zonder ontwikkelaar",
        },
        { id: 'languages', title: 'Meertalig', hint: 'Elke taal, automatisch herkend' },
        { id: 'theming', title: "Thema's", hint: 'Donkere modus en eigen kleuren' },
        {
          id: 'analytics',
          title: 'Statistieken',
          hint: 'Verkeersbronnen en eigen events',
        },
        { id: 'email', title: 'E-mail', hint: 'Bonnen en meldingen' },
        { id: 'chat', title: 'Livechat', hint: 'Beantwoord bezoekers direct' },
        {
          id: 'maps',
          title: 'Kaarten en locatie',
          hint: 'Routebeschrijving en openingstijden',
        },
        {
          id: 'pwa',
          title: 'Installeerbare app',
          hint: 'Op het beginscherm, ook offline',
        },
      ],
      showMore: 'Meer tonen',
      showFewer: 'Minder tonen',
      uiNote: {
        before: 'Alle projecten worden gebouwd op',
        link: 'Eagami UI',
        after:
          ', een in eigen huis ontwikkelde componentenbibliotheek, voor een consistente en moderne visuele taal over de hele site.',
      },
      demo: {
        brand: 'Jouw bedrijf',
        nav: ['Producten', 'Over ons'],
        greeting: 'Hallo.',
        tagline: 'Welkom op je nieuwe website.',
        product: 'Je product',
        price: '$ 32',
        addToCart: 'In winkelwagen',
        pay: 'Betaal $ 32,00',
        checkoutNote: 'Veilig afrekenen met kaart of wallet',
        welcome: 'Welkom terug, Sam',
        orders: '2 bestellingen onderweg',
        visitors: 'Bezoekers deze week',
        aboutLabel: 'Over ons',
        aboutTitle: 'Ons verhaal',
        receiptSent: 'Bon verzonden naar sam@example.com',
        install: 'Installeren',
        search: 'Zoeken',
        edit: 'Bewerken',
        chatGreeting: 'Hoi! Waarmee kunnen we helpen?',
        bookTitle: 'Plan een bezoek',
        book: 'Boeken',
        eventsTitle: 'Komende evenementen',
        events: ['Open dag', 'Praktijkworkshop', 'Zomerlancering'],
        galleryTitle: 'Galerij',
        mapTitle: 'Hier vind je ons',
        mapHours: 'Vandaag open, 9 tot 17 uur',
      },
    },
    process: {
      title: 'Het traject',
      heading: 'Aan je zijde, van begin tot eind',
      websiteGroup: 'Ontwikkeling',
      maintenanceGroup: 'Onderhoud',
      steps: [
        {
          title: 'Domein en hosting',
          description: 'Geregistreerd, ingesteld en voor altijd van jou.',
        },
        { title: 'Merk en ontwerp', description: 'Logo, kleurenpalet en elke lay-out.' },
        { title: 'Bouw', description: 'Snel, toegankelijk en responsive.' },
        { title: 'Lancering', description: 'Onbeperkte revisies tot de lanceringsdag.' },
        {
          title: 'Doorlopende zorg',
          description: 'Hosting, updates, aanpassingen en statistieken, elke maand.',
        },
      ],
    },
    projects: {
      title: 'Gelanceerd',
      heading: 'eagami in het wild',
      lede: 'Live sites en apps die we hebben ontworpen, gebouwd en nog steeds onderhouden.',
      visit: domain => `Bezoek ${domain}`,
      recordingLabel: project => `Schermopname van ${project}`,
      tags: {
        stripe: 'Stripe-abonnementen',
        affiliates: 'Affiliate-tracking',
        songRecognition: 'Muziekherkenning',
        audioAnalysis: 'Audioanalyse',
        playableChords: 'Speelbare akkoorden',
        midiExport: 'MIDI-export',
        cms: 'Contenteditor',
        spreadsheetImports: 'Spreadsheetimport',
        gameReplays: 'Partijen naspelen',
        avatarUploads: 'Avatar-uploads',
        events: 'Agenda',
        accounts: 'Gebruikersaccounts',
        emailAlerts: 'E-mailmeldingen',
        friendRequests: 'Vriendschapsverzoeken',
        tapToCall: 'Tik om te bellen',
        analytics: 'Cookieloze statistieken',
        charts: 'Interactieve grafieken',
        search: 'Zoeken',
        richResults: 'Uitgebreide zoekresultaten',
        darkMode: 'Donkere modus',
        installable: 'Installeerbare app',
        sectionMenus: "Sectiemenu's",
        ticketSales: 'Ticketverkoop',
        qrCheckIn: 'QR-check-in',
        venueMaps: 'Locatiekaarten',
        bilingual: 'Tweetalig',
      },
      features: 'Features',
      stories: [
        {
          id: 'wawasocial',
          description:
            'Organiseert allerlei sociale evenementen in Warschau, waaronder singleavonden, bordspelavonden en mixers voor expats.',
        },
        {
          id: 'chordbomb',
          description:
            'Herkent het nummer dat om je heen speelt en leidt het akkoordenschema af.',
        },
        {
          id: 'londonchess',
          description:
            'Een centrale plek voor de London Chess Club en schaakevenementen in London, ON.',
        },
        {
          id: 'brewskibets',
          description:
            'Een tracker voor vriendschappelijke weddenschappen, vereffend in bier.',
        },
        {
          id: 'circaesthetics',
          description:
            'Cosmetic Interventional Radiology Clinic gevestigd in London, ON.',
        },
      ],
    },
    contact: {
      title: 'Een project in gedachten?',
      lede: 'Laten we beginnen!',
      success: 'Bedankt voor het bericht. Er volgt snel een reactie.',
      nameLabel: 'Naam',
      namePlaceholder: 'Je naam',
      emailLabel: 'E-mail',
      emailPlaceholder: 'jij@voorbeeld.com',
      emailInvalid: 'Voer een geldig e-mailadres in',
      messageLabel: 'Bericht',
      placeholderHints: [
        'Hoi! Ik werk aan een persoonlijk project en kan wel wat hulp gebruiken bij de frontend...',
        'Op zoek naar iemand die een website bouwt voor ons kleine bedrijf...',
        'Snelle vraag over de componentenbibliotheek voordat ik erin duik...',
      ],
      submit: 'Bericht verzenden',
      sentToast: 'Bericht verzonden',
      errorMessage:
        'Sorry, er is iets misgegaan. Stuur een e-mail rechtstreeks naar info@eagami.com.',
    },
  },
  privacy: {
    metaTitle: 'Privacybeleid | Eagami',
    metaDescription: 'Wat eagami.com verzamelt en wat niet.',
    title: 'Privacybeleid',
    lastUpdated: date => `Laatst bijgewerkt: ${date}`,
    languageNote:
      'Dit beleid wordt alleen in het Engels bijgehouden. Een vertaalde versie is uitsluitend bedoeld als hulpmiddel.',
  },
  terms: {
    metaTitle: 'Gebruiksvoorwaarden | Eagami',
    metaDescription:
      'Voorwaarden voor het gebruik van eagami.com en de Eagami UI-componentenbibliotheek.',
    title: 'Gebruiksvoorwaarden',
    lastUpdated: date => `Laatst bijgewerkt: ${date}`,
    languageNote:
      'Deze voorwaarden worden alleen in het Engels bijgehouden. Een vertaalde versie is uitsluitend bedoeld als hulpmiddel.',
  },
  notFound: {
    metaTitle: 'Pagina niet gevonden | Eagami',
    metaDescription: 'Pagina niet gevonden.',
    eyebrow: '404',
    title: 'Pagina niet gevonden',
    lede: 'De pagina die je zocht bestaat niet of is verplaatst.',
    cta: 'Terug naar home',
  },
  ui: {
    changelog: {
      title: 'Wijzigingslogboek',
      metaTitle: 'Wijzigingslogboek | Eagami UI',
      metaDescription:
        'Versiegeschiedenis van de Eagami UI Angular-componentenbibliotheek.',
      lede: (pkg, version, history) =>
        `Hieronder vind je alle noemenswaardige wijzigingen aan de ${pkg}-bibliotheek sinds versie ${version}. Voor de volledige historie, zie ${history}.`,
      historyInline: 'CHANGELOG.md op GitHub',
      migrationGuide: 'Migratiegids',
    },
    shell: {
      changelog: 'Wijzigingslogboek',
      sidebarLabel: 'Documentatiezijbalk',
      menu: 'Documentatiemenu',
      navLabel: 'Documentatie',
      overview: 'Overzicht',
      setup: 'Installatie',
      designTokens: 'Designtokens',
      themeBuilder: 'Themabuilder',
      icons: 'Iconen',
      i18n: 'Internationalisatie',
      accessibility: 'Toegankelijkheid',
      components: 'Componenten',
    },
    index: {
      metaTitle: 'Eagami UI',
      metaDescription:
        'Lichtgewicht, toegankelijke Angular-componentenbibliotheek gebouwd op CSS-aangepaste eigenschappen.',
      title: 'Overzicht',
      ledeBefore: 'is een lichtgewicht, toegankelijke Angular-componentenbibliotheek.',
      ledeAfter:
        'Verstandige standaardinstellingen out of the box, met een volledig aanpasbaar ontwerp dat bij elk merk past.',
      principlesHeading: 'Ontwerpprincipes',
      principles: [
        {
          title: 'Toegankelijk',
          body: 'Toetsenbordnavigatie, focusbeheer, ondersteuning voor schermlezers en het afhandelen van gereduceerde beweging zijn in elke component ingebouwd.',
        },
        {
          title: 'Lichtgewicht',
          body: 'Elke component wordt onafhankelijk geïmporteerd en de bundel levert alleen wat je gebruikt.',
        },
        {
          title: 'Themabaar',
          body: 'Volledig aanpasbaar met designtokens en toch een uniforme uitstraling op elke pagina. Lichte en donkere varianten worden samen geleverd en volgen standaard de systeemvoorkeur van de gebruiker.',
        },
        {
          title: 'Gelokaliseerd',
          body: 'Ingebouwde componenttekst wordt geleverd in alle ondersteunde talen.',
        },
        {
          title: 'Modern',
          body: 'Regelmatig bijgewerkt met de nieuwste Angular-functies en moderne webstandaarden.',
        },
        {
          title: 'Ongebonden',
          body: 'Elke component is gewoon Angular en CSS zonder leveranciersbinding, zodat de broncode net als elke andere code in je project kan worden gelezen, gekopieerd of aangepast.',
        },
      ],
      showcase: {
        button: 'Druk op mij',
        toggle: 'Schakel mij',
        tick: 'Vink mij aan',
        tag: 'Label',
        badge: 'Insigne',
        tooltip: 'Aanvullende informatie weergegeven in een tooltip',
        exploreMore: '...meer componenten verkennen',
        list: 'Lijst',
        grid: 'Raster',
        table: 'Tabel',
        radioThis: 'Dit',
        radioThat: 'Dat',
        option1: 'Optie 1',
        option2: 'Optie 2',
        option3: 'Optie 3',
        toastButton: 'Knop ingedrukt',
        toastToggleOn: 'Schakelaar aangezet',
        toastToggleOff: 'Schakelaar uitgezet',
        toastTickOn: 'Selectievakje aangevinkt',
        toastTickOff: 'Selectievakje uitgevinkt',
        ariaView: 'Demoweergave',
        ariaSlider: 'Demoschuifregelaar',
        ariaRating: 'Demobeoordeling',
        ariaLayout: 'Demolay-out',
        ariaColor: 'Demokleur',
        ariaSelect: 'Demoselectie',
        ariaDate: 'Demodatum',
        ariaMultiSelect: 'Demo-meervoudige selectie',
        msMusic: 'Muziek',
        msTravel: 'Reizen',
        msFood: 'Eten',
      },
      theme: {
        heading: 'Maak het van jou',
        ledeBefore: '',
        ledeLink: 'Designtokens',
        ledeAfter:
          ' geven elk Eagami-project een eigen persoonlijkheid: aanpasbare kleuren, lettertypen, witruimte, hoeken, schaduwen en beweging, allemaal toegepast op de hele website of app. Pas er hieronder een paar aan om te zien hoe ze de componenten beïnvloeden.',
        brandColor: 'Merkkleur',
        radius: 'Hoekradius',
        font: 'Lettertype',
        fontDefault: '(standaard)',
        reset: 'Resetten',
      },
      comparison: {
        heading: 'In vergelijking',
        lede: 'De keuzes die het dagelijkse werk met een Angular-componentenbibliotheek bepalen, naast elkaar gezet.',
        featureColumn: 'Kenmerk',
        rows: [
          {
            feature: 'Stylingmodel',
            eagami: 'CSS custom properties',
            material: 'Sass en Material 3-tokens',
            primeng: 'Design tokens en thema-presets',
            spartan: 'Tailwind CSS, gekopieerd naar je app',
          },
          {
            feature: 'Ingebouwde vertalingen',
            eagami: '15 talen, tijdens runtime te wisselen',
            material: 'Zelf aanleveren',
            primeng: 'Zelf aanleveren',
            spartan: 'Zelf aanleveren',
          },
          {
            feature: 'Vereist een CSS-framework',
            eagami: 'Nee',
            material: 'Nee',
            primeng: 'Nee',
            spartan: 'Tailwind CSS',
          },
          {
            feature: 'Afhankelijkheden naast Angular',
            eagami: 'Geen',
            material: 'Angular CDK',
            primeng: 'Angular CDK en PrimeUIX-pakketten',
            spartan: 'Angular CDK, Tailwind CSS en hulppakketten',
          },
        ],
      },
    },
    setup: {
      metaTitle: 'Installatie | Eagami UI',
      metaDescription:
        'Installeer @eagami/ui, sluit de globale stylesheet en lettertypen aan, en herlaad tabbladen die tijdens een deploy open bleven.',
      title: 'Installatie',
      ngAddLabel: 'Installeer en configureer alles met één commando:',
      manualLabel: 'Of stel het handmatig in:',
      installLabel: 'Installeer het pakket:',
      or: 'of',
      stylesheetLabel: {
        before: 'Voeg de globale stylesheet toe in',
        after: ':',
      },
      fontsLabel: {
        before: 'Laad de lettertypen in',
        after: ':',
      },
      reloadLabel: {
        before:
          'Registreer het herladen van tabbladen die tijdens een deploy open bleven in',
        after: ':',
      },
      firstComponentHeading: 'Je eerste component',
      formsHeading: 'Formulieren',
      formsBody:
        'Formuliercomponenten werken met signal-, reactieve en templategestuurde formulieren. In een signalformulier volgen de verplicht-markering, de uitgeschakelde status, de limieten en de foutmeldingen het veld.',
    },
    integrations: {
      heading: 'Voorbij Angular',
      intro:
        'De designtokens van Eagami zijn framework-onafhankelijk. Kopieer een op zichzelf staande integratiegids naar een niet-Angular-project of gebruik de machineleesbare tokenexport rechtstreeks.',
      reactLink: 'React-integratiegids',
      flutterLink: 'Flutter-integratiegids',
      tokensLink: 'Designtokens als JSON',
    },
    themeBuilder: {
      metaTitle: 'Themabuilder | Eagami UI',
      metaDescription:
        'Genereer op basis van je merkkleuren een WCAG-gecontroleerd palet voor de lichte en donkere modus en kopieer vervolgens de providerconfiguratie of CSS.',
      title: 'Themabuilder',
      lede: 'Kies je merkkleuren en Eagami UI leidt er een volledige 50–900-schaal in de OKLCH-ruimte uit af, controleert het WCAG-contrast in de lichte en donkere modus en geeft je de <code>provideEagamiUi()</code>-configuratie om direct toe te passen.',
      primaryLabel: 'Primaire kleur',
      secondaryLabel: 'Secundaire kleur',
      focusLabel: 'Focuskleur',
      focusHint: 'Optioneel. Laat leeg om de focus in de primaire kleur te tonen.',
      contrastPass:
        'Voldoet aan WCAG 2.2 AA-contrast in zowel de lichte als de donkere modus',
      contrastFailIntro: 'Sommige combinaties blijven onder de WCAG AA-contrastdrempel:',
      previewHeading: 'Voorbeeld',
      previewButton: 'Aan de slag',
      previewSwitch: 'Meldingen',
      previewTimeline1: 'Account',
      previewTimeline2: 'Profiel',
      previewTimeline3: 'Klaar',
      previewNavOverview: 'Overzicht',
      previewNavEvents: 'Evenementen',
      previewNavMembers: 'Leden',
      previewTitle: 'Welkom terug',
      previewBody: 'Zo is je community deze week gegroeid.',
      previewLink: 'Alle rapporten bekijken',
      previewChartTitle: 'Nieuwe leden',
      previewSeriesThisWeek: 'Deze week',
      previewSeriesLastWeek: 'Vorige week',
      previewDateLabel: 'Volgende meetup',
      previewTimelineTitle: 'Eerste stappen',
      exportHeading: 'Exporteren',
      exportConfigLabel: 'Angular-configuratie',
      exportCssLabel: 'CSS-variabelen',
    },
    tokens: {
      metaTitle: 'Designtokens | Eagami UI',
      metaDescription:
        'CSS-aangepaste eigenschappen voor kleuren, typografie, witruimte, elevatie, vorm en beweging.',
      title: 'Designtokens',
      lede: 'Designtokens zijn de CSS-aangepaste eigenschappen die elke component in de bibliotheek aansturen: kleuren, typografie, witruimte, elevatie, vorm en beweging. Verwijs naar deze tokens in je eigen stijlen via <code>var(--token-name)</code> om visuele consistentie in de hele app te behouden.',
      sections: {
        theming: 'Thema',
        palette: 'Merkpalet',
        colors: 'Kleuren',
        typography: 'Typografie',
        spacing: 'Witruimte',
        elevation: 'Elevatie',
        shape: 'Vorm',
        motion: 'Beweging',
      },
      themingRootBefore:
        'Elk Eagami-designtoken kan worden overschreven, zodat de bibliotheek zich aan elk merk aanpast. Overschrijf een token op <code>:root</code> om de hele bibliotheek opnieuw te thematiseren:',
      themingScopedBefore:
        'Of beperk overschrijvingen tot afzonderlijke componenten waar dat nuttig is:',
      paletteIntro:
        'Geef een enkele merkhexkleur door aan <code>provideEagamiUi()</code> en de bibliotheek leidt een volledige schaal van tien tinten af (50 tot en met 900) in de <a href="https://www.w3.org/TR/css-color-4/#ok-lab" target="_blank" rel="noopener noreferrer"><span>OKLCH</span></a>-ruimte, waarbij tint en chroma stabiel blijven terwijl de helderheid wordt aangepast. De afgeleide tinten voeden elk <code>--color-brand-*</code>-token in zowel de lichte als de donkere modus:',
      paletteOverrides:
        'Zet specifieke tinten vast of wijs opnieuw toe welke afgeleide tint elke semantische rol ondersteunt:',
      paletteFocus:
        'Focusringen volgen de primaire kleur. Lijkt de merktint op een fout of waarschuwing, geef de focus dan een eigen kleur:',
      paletteContrast:
        'Elke combinatie van merkrollen (tekst op oppervlak, oppervlak op canvas) wordt bij het opstarten gecontroleerd op <a href="https://www.w3.org/TR/WCAG22/" target="_blank" rel="noopener noreferrer"><span>WCAG 2.2 Level AA</span></a>. Een falende combinatie geeft een fout voordat de app laadt, zodat een contrastfout in de merkkleur bij het opstarten wordt opgemerkt in plaats van in productie.',
      paletteBuilderIntro: 'Stel je palet visueel samen en bekijk het in de',
      paletteBuilderLink: 'themabuilder',
      elevationDrop: 'Slagschaduwen',
      elevationRelief: 'Reliëf en uitsparing',
      elevationReliefBefore:
        '<code>--shadow-bevel</code> combineert een inwendige highlight (boven) met een inwendige schaduw (onder) voor oppervlakken die verhoogd moeten lijken. <code>--shadow-well</code> keert de belichting om voor een verzonken uiterlijk. Combineer met <code>--shadow-*</code> voor een omgevingsschaduw: <code>box-shadow: var(--shadow-bevel), var(--shadow-sm);</code>',
      colorsPrimary: 'Primair',
      colorsSecondary: 'Secundair',
      colorsNeutral: 'Neutraal',
      colorsSemantic: 'Semantisch',
      typographyFamilies: 'Families',
      typographySizes: 'Groottes',
      typographyWeights: 'Diktes',
      typographyComposites: 'Samengestelde stijlen',
      typographyCompositesBefore:
        "Samengestelde tokens bundelen een grootte, dikte, regelhoogte (en soms een familie) voor een specifieke rol. <code>--text-section-heading-*</code> is het eerste samengestelde token dat een lettertypefamilie vastzet: gebruik het voor de <code>&lt;h2&gt;</code>-subtitel op documentatie- en marketingpagina's.",
      typographySectionHeadingSample: 'Sectietitel merkstem',
      motionSimulate: 'Simuleren',
      motionDurations: 'Duur',
      motionEasings: 'Easings',
      integrationsIntro:
        'Alle bovenstaande designtokens zijn framework-onafhankelijk. Geef voor niet-Angular-projecten simpelweg een op zichzelf staande integratiegids aan je AI-agent, of laat die de machineleesbare tokenexport rechtstreeks gebruiken.',
    },
    icons: {
      metaTitle: 'Iconen | Eagami UI',
      metaDescription: 'Iconenset meegeleverd met @eagami/ui.',
      title: 'Iconen',
      lede: 'Standalone Angular-componenten die hun kleur erven en meeschalen met <code>font-size</code>, zodat ze op elke grootte worden weergegeven. De meeste zijn afgeleid van <a href="https://feathericons.com/" target="_blank" rel="noopener noreferrer"><span>Feather Icons</span></a> van <a href="https://github.com/colebemis" target="_blank" rel="noopener noreferrer"><span>Cole Bemis</span></a> onder de <a href="https://github.com/feathericons/feather/blob/master/LICENSE" target="_blank" rel="noopener noreferrer"><span>MIT-licentie</span></a>; de rest zijn originele Eagami UI-iconen. Feather-iconen kunnen ook met dunnere of dikkere lijnen worden getekend. Klik op een icoon om de selector te kopiëren.',
      filterLabel: 'Iconen filteren',
      filterPlaceholder: 'Iconen zoeken',
      filterClearLabel: 'Zoekopdracht wissen',
      categoryFeather: 'Feather',
      categoryEagami: 'Eagami UI',
      categoryBrand: 'Merk',
      countAll: count => `${count} iconen`,
      countFiltered: (shown, total) => `${shown} van ${total} iconen`,
      noResults: 'Geen iconen komen overeen met je zoekopdracht',
      brandTitle: 'Merkiconen',
      brandIntro:
        'De merkiconen in de onderstaande lijst tonen handelsmerken van derden en worden alleen verstrekt voor nominatief gebruik, dat wil zeggen het identificeren van het merk dat ze vertegenwoordigen in een UI (een knop "Inloggen met Google", een link "Delen op Facebook", enzovoort). Ze zijn niet gelicentieerd voor algemeen decoratief gebruik. Gebruikers zijn verantwoordelijk voor het volgen van de richtlijnen van elk merk:',
      brandLinks: {
        brandAssets: 'Merkmateriaal',
        brandCenter: 'Merkcentrum',
        brandGuidelines: 'Merkrichtlijnen',
        brandResources: 'Merkbronnen',
        brandToolkit: 'Merktoolkit',
        brandingGuidelines: 'Brandingrichtlijnen',
        cncfBrandGuidelines: 'Merkrichtlijnen van de CNCF',
        designGuidelines: 'Ontwerprichtlijnen',
        logoAndBrandAssets: 'Logo en merkmateriaal',
        logoAndUsage: 'Logo en gebruik',
        logoCenter: 'Logocentrum',
        logosAndGraphics: "Logo's en afbeeldingen",
        logosAndUsage: "Logo's en gebruik",
        logosAndUsagePolicy: "Beleid voor logo's en gebruik",
        mediaKit: 'Mediakit',
        mediaResources: 'Mediamateriaal',
        pressKit: 'Perskit',
        signInBrandingGuidelines: 'Brandingrichtlijnen voor inloggen',
        trademarkAndBrandGuidelines: 'Richtlijnen voor handelsmerken en merken',
        website: 'Website',
      },
    },
    i18n: {
      metaTitle: 'Internationalisatie | Eagami UI',
      metaDescription:
        'Ingebouwde componenttekst in 15 talen, met wisselen tijdens runtime en overschrijvingen per tekst.',
      title: 'Internationalisatie',
      lede: 'Elke ingebouwde tekst (ARIA-labels, plaatsaanduidingen, lege toestanden, datumkiezerbediening) wordt geleverd in 15 talen. Stel er een in voor de hele app, wissel tijdens runtime, of overschrijf afzonderlijke teksten.',
      supportedHeading: 'Ondersteunde talen',
      quickSetupHeading: 'Snelle installatie',
      quickSetupBefore:
        'Voeg <code>provideEagamiUi()</code> toe aan je app-configuratie en registreer de talen die je gebruikt via <code>locales</code>. Engels is altijd inbegrepen, en alleen de talen die je registreert worden aan je bundel toegevoegd.',
      lazyHeading: 'Lui laden',
      lazyBefore:
        'Registreer <code>localeLoaders</code> in plaats van <code>locales</code>: een taal wordt pas opgehaald zodra die actief wordt en blijft zo buiten de initiële bundel. Laat elke loader wijzen naar een module die één taalpakket herexporteert, en laad vooraf met <code>loadLocale()</code> als het wisselen direct moet gebeuren.',
      liveDemoHeading: 'Live demo',
      liveDemoIntro:
        'Kies een taal en zie hoe de onderstaande componenten de bijbehorende teksten en datumopmaak overnemen.',
      runtimeSwitchHeading: 'Wisselen tijdens runtime',
      runtimeSwitchBefore:
        'Injecteer <code>EagamiI18nService</code> en roep <code>setLocale()</code> aan. De actieve taal is een signal, dus elke component wordt opnieuw gerenderd met de nieuwe teksten zonder verversen.',
      perStringHeading: 'Overschrijvingen per tekst',
      perStringBefore:
        'Geef een <code>messages</code>-object door naast de taal om afzonderlijke teksten te vervangen. Alles wat je weglaat valt terug op de standaardinstellingen van de taal.',
      perStringAfter:
        'De meeste componenten bieden ook afzonderlijke tekstinputs (bijv. <code>placeholder</code> op <code>&lt;ea-dropdown&gt;</code>) voor eenmalige overschrijvingen op de aanroeplocatie.',
      frenchSpacingHeading: 'Hulpmiddel voor Franse spatiëring',
      frenchSpacingBody:
        'Franse typografie verwacht een smalle vaste spatie voor <code>? ! : ; »</code> en na <code>«</code>. De geëxporteerde <code>frenchSpacing()</code>-helper zet gewone spaties in je eigen Franse teksten om (de bibliotheek verwerkt haar meegeleverde Franse teksten intern).',
      demoLocaleLabel: 'Taal',
      demoDirectionLabel: 'Richting',
    },
    accessibility: {
      metaTitle: 'Toegankelijkheid | Eagami UI',
      metaDescription:
        'WCAG 2.2 AA-conformiteit, volledige toetsenbordondersteuning en schermlezervriendelijke componenten, geverifieerd bij elke release.',
      title: 'Toegankelijkheid',
      lede: 'Elke component is gebouwd volgens de toonaangevende standaarden voor webtoegankelijkheid: correcte semantiek, volledige toetsenbordondersteuning, focusbeheer en schermlezeraankondigingen werken direct out of the box.',
      conformanceHeading: 'Conformiteit',
      conformanceBody:
        'De bibliotheek houdt zich aan <a href="https://www.w3.org/TR/WCAG22/" target="_blank" rel="noopener">WCAG 2.2 Level AA</a>, de standaard waaraan de meeste organisaties moeten voldoen, en volgt de officiële richtlijnen van het W3C voor elk soort besturingselement, van dialogen en menu\'s tot sliders en datumkiezers. Schermlezeraankondigingen worden meegeleverd in elke ondersteunde taal, zodat hulptechnologie altijd de taal van de gebruiker spreekt.',
      builtInHeading: 'Ingebouwde toegankelijkheid',
      builtInItems: [
        {
          title: 'Semantiek',
          body: 'Native elementen waar mogelijk, expliciete ARIA-rollen, -toestanden en -eigenschappen waar niet. Toestanden zoals expanded, selected, checked, invalid en busy worden altijd programmatisch blootgesteld, nooit alleen via styling.',
        },
        {
          title: 'Toetsenbordondersteuning',
          body: 'Volledige APG-toetsenbordpatronen: roving tabindex, navigatie met de pijltjestoetsen, Home en End, Escape om te sluiten, en Enter of spatiebalk om te activeren, met RTL-bewuste afhandeling van de pijltjestoetsen.',
        },
        {
          title: 'Focusbeheer',
          body: 'Modals en kiezers houden de focus vast terwijl ze open zijn en geven die bij het sluiten terug aan de trigger. Focusindicatoren zijn altijd zichtbaar en worden nooit onderdrukt.',
        },
        {
          title: 'Schermlezeraankondigingen',
          body: 'Toasts, meldingen, validatiefouten en asynchrone toestandswijzigingen worden aangekondigd via live regions met het juiste beleefdheidsniveau.',
        },
        {
          title: 'Gereduceerde beweging',
          body: 'Animaties respecteren overal de mediaquery prefers-reduced-motion.',
        },
        {
          title: 'Contrast',
          body: "De standaard lichte en donkere thema's voldoen aan de WCAG-contrasteisen, en de themingtools markeren combinaties die onder AA uitkomen.",
        },
      ],
      labelsHeading: 'Toegankelijke namen',
      labelsBefore:
        'Componenten die tekst renderen labelen zichzelf. Alles wat alleen uit een icoon bestaat of grafisch is, biedt een <code>aria-label</code>-input (met gelokaliseerde standaardwaarden voor ingebouwde bedieningen zoals wis-, sluit- en verwijderknoppen), en formuliervelden koppelen <code>label</code>, hints en foutberichten automatisch via <code>aria-describedby</code> aan het besturingselement.',
      labelsAfter:
        'Geef een <code>label</code> of <code>aria-label</code> op voor besturingselementen zonder zichtbare tekst en de component regelt de rest: namen, hints en foutberichten blijven automatisch aan elkaar gekoppeld.',
      testingHeading: 'Geverifieerd bij elke release',
      testingBody:
        'Elke component wordt bij elke wijziging getoetst aan gangbare toegankelijkheidsregels uit de sector, en een release verschijnt pas wanneer elke controle slaagt, zodat de toegankelijkheid die je hier ziet standhoudt terwijl de bibliotheek zich verder ontwikkelt.',
    },
    component: {
      metaTitle: name => `${name}-component | Eagami UI`,
      metaDescription: name =>
        `Angular-component ${name}: live demo, API-referentie en theming met CSS-variabelen.`,
      names: {
        accordion: 'Accordeon',
        alert: 'Melding',
        autocomplete: 'Automatisch aanvullen',
        avatar: 'Avatar',
        'avatar-editor': 'Avatar-editor',
        'avatar-group': 'Avatargroep',
        badge: 'Badge',
        'bar-chart': 'Staafdiagram',
        breadcrumbs: 'Kruimelpad',
        button: 'Knop',
        calendar: 'Kalender',
        'candlestick-chart': 'Candlestickgrafiek',
        card: 'Kaart',
        carousel: 'Carrousel',
        checkbox: 'Selectievakje',
        'code-input': 'Code-invoer',
        'color-picker': 'Kleurkiezer',
        'command-palette': 'Opdrachtenpalet',
        'copy-button': 'Kopieerknop',
        'data-table': 'Gegevenstabel',
        'date-picker': 'Datumkiezer',
        'date-time-picker': 'Datum- en tijdkiezer',
        dialog: 'Dialoogvenster',
        divider: 'Scheidingslijn',
        drawer: 'Lade',
        dropdown: 'Vervolgkeuzelijst',
        'eagami-wordmark': 'Eagami-woordmerk',
        'empty-state': 'Lege staat',
        'file-uploader': 'Bestandsupload',
        'form-field': 'Formulierveld',
        gauge: 'Meter',
        heatmap: 'Heatmap',
        input: 'Invoerveld',
        lightbox: 'Lightbox',
        'line-chart': 'Lijndiagram',
        menu: 'Menu',
        'multi-select': 'Meervoudige selectie',
        'number-input': 'Getalinvoer',
        paginator: 'Paginering',
        'pie-chart': 'Cirkeldiagram',
        popover: 'Popover',
        'progress-bar': 'Voortgangsbalk',
        radio: 'Keuzerondje',
        'range-slider': 'Bereikschuifregelaar',
        rating: 'Beoordeling',
        'scatter-chart': 'Spreidingsdiagram',
        segmented: 'Gesegmenteerde knop',
        skeleton: 'Skelet',
        slider: 'Schuifregelaar',
        'sortable-list': 'Sorteerbare lijst',
        sparkline: 'Sparkline',
        spinner: 'Laadindicator',
        splitter: 'Splitter',
        stat: 'Kengetal',
        stepper: 'Stappenindicator',
        switch: 'Schakelaar',
        'table-of-contents': 'Inhoudsopgave',
        tabs: 'Tabbladen',
        tag: 'Label',
        'tag-input': 'Taginvoer',
        textarea: 'Tekstvak',
        'time-picker': 'Tijdkiezer',
        timeline: 'Tijdlijn',
        toast: 'Toastmelding',
        'toggle-chip': 'Wisselchip',
        tooltip: 'Tooltip',
        'transfer-list': 'Overdrachtslijst',
        tree: 'Boom',
        treemap: 'Treemap',
        'virtual-list': 'Virtuele lijst',
        'waterfall-chart': 'Watervaldiagram',
      },
      demoHeading: 'Demo',
      notFoundTitle: 'Component niet gevonden',
      notFoundBody: 'Kies een component uit de zijbalk, of',
      notFoundLink: 'ga terug naar de introductie',
      sectionHeadings: {
        basic: 'basis',
        variants: 'varianten',
        sizes: 'groottes',
        states: 'toestanden',
        disabled: 'uitgeschakeld',
        dismissible: 'sluitbaar',
        clearable: 'wisbaar',
        hintAndError: 'hint en fout',
        withHint: 'met hint',
        withError: 'met fout',
        withLabel: 'met label',
        withIcons: 'met iconen',
        withFooter: 'met voettekst',
        withPaginator: 'met paginering',
        withDisabledItem: 'met uitgeschakeld item',
        withDisabledTab: 'met uitgeschakeld tabblad',
        required: 'verplicht',
        requiredWithHint: 'verplicht met hint',
        horizontal: 'horizontaal',
        vertical: 'verticaal',
        single: 'enkel',
        multi: 'meervoudig',
        circle: 'cirkel',
        square: 'vierkant',
        shapes: 'vormen',
        shapesAndFallbacks: 'vormen en terugvalopties',
        chevronSeparator: 'chevron-scheidingsteken',
        slashSeparator: 'slash-scheidingsteken',
        twoLevels: 'twee niveaus',
        fourDigitPin: 'pincode van 4 cijfers',
        defaultHeading: 'standaard',
        stripedAndBordered: 'gestreept en omkaderd',
        compactDensity: 'compacte dichtheid',
        tinyList: 'kleine lijst',
        stickyHeader: 'vastgezette koptekst',
        emptyState: 'lege toestand',
        formatVariants: 'opmaakvarianten',
        minMax: 'min en max',
        positions: 'posities',
        trigger: 'trigger',
        alignLeft: 'uitlijning: links',
        alignCenter: 'uitlijning: midden',
        manyPages: "veel pagina's",
        minimal: 'minimaal',
        indeterminate: 'onbepaald',
        noResize: 'niet vergrootbaar',
        resizing: 'vergroten/verkleinen',
        disabledAndReadonly: 'uitgeschakeld en alleen-lezen',
        password: 'wachtwoord',
        autocompleteSection: 'autocomplete',
        twoOptions: 'twee opties',
        fullWidth: 'volledige breedte',
        minLengthMaxResults: 'min. lengte en max. resultaten',
        removable: 'verwijderbaar',
        minMaxLabels: 'min/max-labels',
        underline: 'onderstreping',
        filled: 'gevuld',
        rect: 'rechthoek',
        inlineLayout: 'inline-indeling',
        noResults: 'geen resultaten',
        titleOnly: 'alleen titel',
        iconTrigger: 'icoontrigger',
        placements: 'plaatsingen',
        canvasSizes: 'canvasgroottes',
        cappedChipCount: 'gemaximeerd aantal chips',
        customIcon: 'aangepast icoon',
        customIconAndColor: 'aangepast icoon en kleur',
        halfSteps: 'halve stappen',
        customLabel: 'aangepast label',
        customSize: 'aangepaste grootte',
        linearFlow: 'lineaire flow',
        manyLevels: 'veel niveaus',
        notAnimated: 'niet geanimeerd',
        numberOfStars: 'aantal sterren',
        minimumOne: 'minimaal 1 ster',
        outputFormats: 'uitvoerformaten',
        quarterHourSteps: 'stappen van een kwartier',
        readonly: 'alleen-lezen',
        singleFile: 'enkel bestand',
        stepped: 'getrapt',
        sundayStart: 'begin op zondag',
        twelveHourFormat: '12-uursnotatie',
        twoActions: 'twee acties',
        withCompletedSteps: 'met voltooide stappen',
        withConstraints: 'met beperkingen',
        withInitialValue: 'met beginwaarde',
        withMaxlength: 'met maximale lengte',
        withMaxHeight: 'met max. hoogte',
        withMinMaxLabels: 'met min/max-labels',
        withOptionalStep: 'met optionele stap',
        withSeconds: 'met seconden',
        withSelection: 'met selectie',
        withoutAlpha: 'zonder alpha',
        withoutSearch: 'zonder zoeken',
        withoutSelectAll: 'zonder alles-selecteren',
        wrapping: 'omslaand',
      },
      common: {
        small: 'Klein',
        medium: 'Middel',
        large: 'Groot',
        cancel: 'Annuleren',
        save: 'Opslaan',
        close: 'Sluiten',
        confirm: 'Bevestigen',
        rightClickHere: 'Klik hier met de rechtermuisknop',
        disabled: 'Uitgeschakeld',
        defaultLabel: 'Standaard',
        successLabel: 'Succes',
        warningLabel: 'Waarschuwing',
        errorLabel: 'Fout',
        infoLabel: 'Info',
        heading: 'Kop',
        content: 'Inhoud',
        icon: 'Icoon',
        time: 'Tijd',
        current: 'Huidig',
        emphasized: 'Benadrukt',
        shortcut: 'Sneltoets',
        group: 'Groep',
        optionLabel: 'Optielabel',
        segmentText: 'Segmenttekst',
        addItem: 'Item toevoegen',
        deleteItem: 'Item verwijderen',
        addOption: 'Optie toevoegen',
        deleteOption: 'Optie verwijderen',
        addCommand: 'Opdracht toevoegen',
        deleteCommand: 'Opdracht verwijderen',
        addSegment: 'Segment toevoegen',
        deleteSegment: 'Segment verwijderen',
        description: 'Beschrijving',
        label: 'Label',
        addRow: 'Rij toevoegen',
        deleteRow: 'Rij verwijderen',
        addColumn: 'Kolom toevoegen',
        deleteColumn: 'Kolom verwijderen',
        addSeries: 'Reeks toevoegen',
        deleteSeries: 'Reeks verwijderen',
        columnLabel: 'Kolomlabel',
        rowLabel: 'Rijlabel',
        link: 'Link',
        completed: 'Voltooid',
        count: 'Aantal',
        errorMsg: 'Foutmelding',
        sortable: 'Sorteerbaar',
        newItem: 'Nieuw item',
        addInside: 'Item erin toevoegen',
        series: 'Reeksen',
        seriesName: 'Naam van de reeks',
        data: 'Gegevens',
        typedHint: 'Hint in het veld',
        value: 'Waarde',
        variant: 'Variant',
        optional: 'Optioneel',
        alignment: 'Uitlijning',
        initials: 'Initialen',
        altText: 'Alternatieve tekst',
        imageSource: 'Afbeeldingsbron',
        saveAs: format => `Opslaan als ${format}`,
      },
      demos: {
        splitter: {
          foldersLabel: 'Mappen',
          messagesLabel: 'Berichten',
          readingLabel: 'Lezen',
          foldersText: 'Inbox, concepten en verzonden',
          messagesText: 'Picknick op zondag',
          readingText:
            'Zullen we rond het middaguur bij het meer afspreken? Ik neem brood en kaas mee.',
          minField: 'Kleinste grootte (%)',
          collapsibleField: 'Kan dicht',
        },
        tableOfContents: {
          article: 'Een weekend op het eiland',
          travel: 'Ernaartoe',
          ferry: 'Met de veerboot',
          bicycle: 'Met de fiets',
          sights: 'Wat te zien',
          food: 'Waar te eten',
          paragraph:
            'De eerste veerboot vertrekt om acht uur en de overtocht duurt een uur, met de hele weg meeuwen. Neem een trui mee, want het waait harder dan het lijkt, en iets om te lezen.',
          levelField: 'Niveau',
        },
        sortableList: {
          plants: 'Planten water geven',
          dog: 'De hond uitlaten',
          breakfast: 'Ontbijt maken',
          letters: 'Brieven beantwoorden',
          chapter: 'Een hoofdstuk lezen',
        },
        tree: { onDemand: 'Laadt op aanvraag' },
        tagInput: {
          tomatoes: 'Tomaten',
          basil: 'Basilicum',
          garlic: 'Knoflook',
          mozzarella: 'Mozzarella',
          oliveOil: 'Olijfolie',
          oregano: 'Oregano',
          suggestions: 'Suggesties',
          tooShort: (tag, min) => `${tag} is korter dan ${min} tekens`,
        },
        lightbox: {
          thumbnailField: 'Bron van miniatuur',
          captionField: 'Bijschrift',
          lighthouseAlt: 'Een stenen vuurtoren onder een bewolkte lucht',
          shedAlt: 'Een groene fiets tegen een houten schuur',
          raspberriesAlt: 'Frambozen op een houten rand',
          villageAlt: 'Witte huizen op een helling boven zee',
          blossomAlt: 'Roze bloesem aan een tak',
          harvestAlt: 'Een tractor trekt hooibalen over een veld',
          lighthouseCaption: 'Vuurtoren',
          shedCaption: 'Tuinschuur',
          raspberriesCaption: 'Frambozen',
          villageCaption: 'Eilanddorp',
          blossomCaption: 'Lentebloesem',
          harvestCaption: 'Oogst',
        },
        calendar: {
          marksLabel: 'Gemarkeerde dagen',
          dateLabel: 'Datum',
          bookClub: 'Boekenclub',
          market: 'Boerenmarkt',
          openMic: 'Open podium',
        },
        carousel: {
          lakeTitle: 'Uitzicht op het meer',
          lakeText: 'Kalm water en een lang, vlak pad langs de oever.',
          riverTitle: 'Bocht in de rivier',
          riverText: 'Volg het water onder de bomen.',
          ridgeTitle: 'Bergkam',
          ridgeText: 'Een steile klim met het hele dal beneden je.',
          waterfallTitle: 'Verborgen waterval',
          waterfallText: 'Een korte klauterpartij naar een koele, groene poel.',
          coastTitle: 'Rotsachtige kust',
          coastText: 'Zeelucht, en de hele weg meeuwen.',
        },
        accordion: {
          whatLabel: 'Wat is @eagami/ui?',
          whatBody:
            'Een lichtgewicht, toegankelijke Angular-componentenbibliotheek gebouwd op CSS-aangepaste eigenschappen.',
          installLabel: 'Hoe installeer ik het?',
          installBody:
            'Voer pnpm add @eagami/ui uit en voeg vervolgens de globale stylesheet toe aan je angular.json.',
          themeLabel: 'Kan ik het thema aanpassen?',
          themeBody:
            'Ja, overschrijf een CSS-aangepaste eigenschap op :root of beperk overschrijvingen tot afzonderlijke componenten.',
          sectionOneLabel: 'Sectie één',
          sectionOneBody:
            'Meerdere secties kunnen tegelijk open zijn in de meervoudige modus.',
          sectionTwoLabel: 'Sectie twee',
          sectionTwoBody: 'Inhoud voor sectie twee.',
          disabledSectionLabel: 'Uitgeschakelde sectie',
          disabledSectionBody: 'Deze inhoud is niet bereikbaar.',
          newSectionHeading: 'Nieuwe sectie',
          newSectionContent: 'Nieuwe inhoud',
          newBadge: 'Nieuw',
          expanded: 'Uitgeklapt',
        },
        alert: {
          defaultText: 'Dit is een standaardmelding',
          successText: 'Je wijzigingen zijn opgeslagen',
          warningText: 'Je proefperiode verloopt over 3 dagen',
          errorText: 'Er is iets misgegaan, probeer het opnieuw',
          infoText: 'Er is een nieuwe versie beschikbaar',
          dismissibleText: 'Deze melding kan worden gesloten',
          tooltipSuppressed:
            "Tooltips worden onderdrukt op aanraakapparaten om plakkerig hovergedrag te voorkomen. Bekijk deze sectie op een apparaat met een muis om de demo's in actie te zien.",
          message: 'Dit is een meldingsbericht.',
        },
        autocomplete: {
          startTyping: 'Begin met typen…',
          hintText: 'Begin met typen om overeenkomsten te zien',
          errorText: 'Selecteer een hondenras',
          breedPlaceholder: 'Hondenras…',
          minMaxLabel: 'Min. 2 tekens, max. 3 resultaten',
          minMaxPlaceholder: 'Typ minstens 2 tekens…',
          goldenRetriever: 'Golden retriever',
          goldenRetrieverDescription: 'Lief voor kinderen',
          germanShepherd: 'Duitse herder',
          beagle: 'Beagle',
          beagleDescription: 'Volgt elk spoor',
          poodle: 'Poedel',
          boxer: 'Boxer',
          dachshund: 'Teckel',
          newBreed: 'Nieuw ras',
        },
        avatarEditor: {
          result: 'Resultaat:',
        },
        badge: {
          successText: 'Actief',
          warningText: 'In behandeling',
          newText: 'Nieuw',
        },
        button: {
          primary: 'Primair',
          secondary: 'Secundair',
          ghost: 'Ghost',
          danger: 'Gevaar',
          toggleLoading: 'Laden in-/uitschakelen',
          fullWidth: 'Volledige breedte',
          clickedToast: 'Knop ingedrukt!',
        },
        card: {
          elevatedHeader: 'Verhoogd',
          elevatedBody: 'Kaart met schaduwelevatie.',
          outlinedHeader: 'Omkaderd',
          outlinedBody: 'Kaart met randomlijning.',
          filledHeader: 'Gevuld',
          filledBody: 'Kaart met subtiele achtergrond.',
          cardWithFooterBody:
            'Deze kaart heeft een koptekst, body en voettekst met acties.',
        },
        checkbox: {
          acceptTermsAndConditions: 'Algemene voorwaarden accepteren',
          disabledChecked: 'Uitgeschakeld aangevinkt',
          indeterminate: 'Onbepaald',
          iAgreeToTerms: 'Ik ga akkoord met de voorwaarden',
          subscribeToUpdates: 'Abonneren op updates',
          subscribeHint: 'Er wordt een maandelijks overzicht verstuurd, geen spam',
          acceptTermsLabel: 'Voorwaarden accepteren',
          acceptTermsError: 'De voorwaarden moeten worden geaccepteerd om door te gaan',
        },
        codeInput: {
          verificationCodeLabel: 'Verificatiecode',
          verificationCodeHint: 'Controleer je e-mail voor de 6-cijferige code',
          verificationCodeError: 'Ongeldige verificatiecode',
          pinLabel: 'Pincode',
          pinHint: 'Voer je 4-cijferige pincode in',
        },
        colorPicker: {
          brandLabel: 'Merkkleur',
          hintBrandColor: 'Gebruikt als de primaire merkkleur',
          errorRequired: 'Dit veld is verplicht',
          hexLabel: 'HEX-formaat',
          rgbLabel: 'RGB-formaat',
          hslLabel: 'HSL-formaat',
          noAlphaHeading: 'Alleen ondoorzichtig',
          opaqueOnlyLabel: 'Effen kleur',
        },
        dataTable: {
          pinField: 'Vastzetten',
          footerField: 'Voettekst',
          footerTotal: value => `Totaal: ${value}`,
          footerAverage: value => `Gemiddelde: ${value}`,
          tableColumnId: 'ID',
          tableColumnFirstName: 'Voornaam',
          tableColumnLastName: 'Achternaam',
          tableColumnAdmin: 'Beheerder',
          tableColumnPosts: 'Berichten',
          rowMenuHint: 'Klik met de rechtermuisknop op een rij om de acties te zien.',
          rowMenuLabel: 'Rijacties',
          rowMenuView: 'Details bekijken',
          rowMenuDelete: 'Verwijderen',
          rowMenuToast: (action, name) => `Je hebt ${action} gekozen voor ${name}.`,
        },
        datePicker: {
          shortcuts: 'Snelkeuzes',
          shortcut: 'Snelkeuze',
          appointmentLabel: 'Afspraak',
          pickDatePlaceholder: 'Kies een datum…',
          hintAnyFutureDate: 'Selecteer een willekeurige toekomstige datum',
          errorRequired: 'Dit veld is verplicht',
          shortLabel: 'Kort',
          mediumLabel: 'Middel',
          longLabel: 'Lang',
          withinNextWeeksLabel: 'Binnen de komende 3 weken',
          withinNextWeeksHint: '±1 week / +3 weken vanaf vandaag',
        },
        dialog: {
          openButton: 'Dialoogvenster openen',
          title: 'Titel dialoogvenster',
          body: 'Dit is de inhoud van het dialoogvenster. Het ondersteunt alle content, waaronder formulieren, tekst en andere componenten.',
          pressedToast: label => `Je hebt op ${label} gedrukt.`,
          answeredToast: answer => `confirm() gaf ${answer} terug.`,
          dismissedToast: 'Je hebt het dialoogvenster gesloten zonder te kiezen.',
        },
        divider: {
          orLabel: 'of',
          sectionLabel: 'Sectie',
          leftLabel: 'Links',
          rightLabel: 'Rechts',
        },
        drawer: {
          openButton: 'Lade openen',
          rightButton: 'Rechts',
          leftButton: 'Links',
          topButton: 'Boven',
          bottomButton: 'Onder',
          rightTitle: 'Rechterlade',
          rightBody: 'Schuift in vanaf de rechterrand, handig voor detailpanelen.',
          leftTitle: 'Linkerlade',
          leftBody: "Schuift in vanaf de linkerkant, handig voor navigatiemenu's.",
          topTitle: 'Bovenlade',
          topBody: 'Schuift omlaag vanaf de bovenkant, handig voor meldingen.',
          bottomTitle: 'Onderlade',
          bottomBody:
            'Schuift omhoog vanaf de onderkant, gangbaar op mobiel voor actiebladen.',
        },
        dropdown: {
          fruitLabel: 'Fruit',
          fruitPlaceholder: 'Selecteer een fruit…',
          hintFavourite: 'Kies je favoriet',
          errorRequired: 'Dit veld is verplicht',
          selectPlaceholder: 'Selecteer…',
        },
        emptyState: {
          noItemsTitle: 'Nog geen items',
          noItemsDescription: 'Ga aan de slag door je eerste item te maken.',
          createItem: 'Item maken',
          noResultsTitle: 'Geen resultaten gevonden',
          noResultsDescription:
            'Pas je zoekopdracht of filter aan om te vinden wat je zoekt.',
          clearFilters: 'Filters wissen',
          nothingHereTitle: 'Hier valt niets te zien',
        },
        fileUploader: {
          attachmentsLabel: 'Bijlagen',
          imagesLabel: 'Afbeeldingen uploaden',
          imagesHint: 'PNG of JPEG, elk tot 2 MB, max. 4 bestanden',
          resumeLabel: 'Cv uploaden',
          customIconLabel: 'Bestanden bijvoegen',
          withHintHint: 'Tot 10 MB per bestand',
          withErrorText: 'Minstens één afbeelding is vereist',
        },
        formField: {
          emailPlaceholder: 'you@example.com',
        },
        input: {
          defaultLabel: 'Standaard',
          enterTextPlaceholder: 'Voer tekst in…',
          hintGuidance: 'Nuttige aanwijzingen komen hier',
          errorRequired: 'Dit veld is verplicht',
          readonlyLabel: 'Alleen-lezen',
          readonlyValue: 'Alleen-lezen waarde',
          passwordLabel: 'Wachtwoord',
          passwordPlaceholder: 'Voer je wachtwoord in…',
          passwordNoToggleLabel: 'Wachtwoord (schakelaar verborgen)',
          passwordNoTogglePlaceholder: 'Geen zichtbaarheidsschakelaar',
          emailLabel: 'E-mail',
          emailPlaceholder: 'jij@voorbeeld.com',
        },
        menu: {
          share: 'Delen',
          copyLink: 'Link kopiëren',
          email: 'E-mail',
          submenuField: 'Submenu van',
          openButton: 'Menu openen',
          edit: 'Bewerken',
          duplicate: 'Dupliceren',
          archive: 'Archiveren',
          delete: 'Verwijderen',
          file: 'Bestand',
          moreOptionsLabel: 'Meer opties',
          view: 'Weergeven',
          rename: 'Hernoemen',
          newItem: 'Nieuw',
          open: 'Openen',
          saveUnavailable: 'Opslaan (niet beschikbaar)',
          saveAs: 'Opslaan als',
          chosenToast: item => `Je hebt ${item} gekozen.`,
          sortBy: 'Sorteren op',
          sortName: 'Naam',
          sortDate: 'Wijzigingsdatum',
          sortSize: 'Grootte',
          showHidden: 'Verborgen bestanden tonen',
          typeField: 'Type',
          checkedField: 'Aangevinkt',
          separatorField: 'Scheiding erna',
        },
        popover: {
          openLabel: 'Popover openen',
          basicContent:
            "Een zwevend oppervlak verankerd aan zijn trigger. Gebruik het als bouwsteen voor menu's, dropdowns en aangepaste overlays.",
          placementTopLabel: 'boven',
          placementTopStartLabel: 'boven-begin',
          placementTopEndLabel: 'boven-einde',
          placementBottomLabel: 'onder',
          placementBottomStartLabel: 'onder-begin',
          placementBottomEndLabel: 'onder-einde',
          placementLeftLabel: 'links',
          placementRightLabel: 'rechts',
          placementTopContent: 'Gecentreerd boven de trigger',
          placementTopStartContent: 'Boven de trigger, uitgelijnd op de linkerrand',
          placementTopEndContent: 'Boven de trigger, uitgelijnd op de rechterrand',
          placementBottomContent: 'Gecentreerd onder de trigger',
          placementBottomStartContent: 'Onder de trigger, uitgelijnd op de linkerrand',
          placementBottomEndContent: 'Onder de trigger, uitgelijnd op de rechterrand',
          placementLeftContent: 'Gecentreerd links van de trigger',
          placementRightContent: 'Gecentreerd rechts van de trigger',
        },
        progressBar: {
          processing: 'Verwerken…',
        },
        radio: {
          appleLabel: 'Appel',
          bananaLabel: 'Banaan',
          cherryLabel: 'Kers',
          optionALabel: 'Optie A',
          optionBLabel: 'Optie B',
          subscriptionPlanLabel: 'Abonnement',
          freeLabel: 'Gratis',
          proLabel: 'Pro',
          enterpriseLabel: 'Enterprise',
          deliverySpeedLabel: 'Leversnelheid',
          deliverySpeedHint: 'Kies hoe snel je het wilt',
          standardLabel: 'Standaard',
          expressLabel: 'Express',
          accountTypeLabel: 'Accounttype',
          accountTypeError: 'Kies een accounttype',
          personalLabel: 'Persoonlijk',
          businessLabel: 'Zakelijk',
        },
        rating: {
          experienceLabel: 'Beoordeel je ervaring',
          halfStepsLabel: 'Beoordeling met halve stappen',
          halfStepsHint:
            'Klik op de linker- of rechterhelft van een ster om stappen van 0,5 in te stellen.',
          readonlyLabel: 'Gemiddelde beoordeling',
          withHintHint: 'Tik op een ster om de beoordeling in te stellen',
          withErrorText: 'Een beoordeling is vereist',
          numberOfStarsLabel: 'Beoordeel het',
          customIconLabel: 'Hoeveel houd je ervan?',
        },
        segmented: {
          viewLabel: 'Weergave',
          themeLabel: 'Thema',
          themeHint: 'Heeft invloed op de hele app',
          layoutLabel: 'Indeling',
          layoutError: 'Indelingsselectie is vereist',
          viewOptionList: 'Lijst',
          viewOptionGrid: 'Raster',
          viewOptionKanban: 'Kanban',
          themeOptionLight: 'Licht',
          themeOptionDark: 'Donker',
        },
        slider: {
          volumeLabel: 'Volume',
          brightnessLabel: 'Helderheid',
          withHintLabel: 'Met hint',
          sliderHint: 'Sleep de schuif of gebruik de pijltjestoetsen om aan te passen',
          withErrorLabel: 'Met fout',
          sliderError: 'Kies een waarde boven 50',
        },
        switch: {
          enableNotificationsLabel: 'Meldingen inschakelen',
          disabledOnLabel: 'Uitgeschakeld aan',
          confirmConsentLabel: 'Toestemming bevestigen',
          marketingEmailsLabel: 'Marketing-e-mails',
          marketingEmailsHint: 'Op elk moment uitschrijven',
          twoFactorAuthLabel: 'Tweefactorauthenticatie',
          twoFactorAuthError: 'Tweefactorauthenticatie moet zijn ingeschakeld',
        },
        tabs: {
          account: 'Account',
          accountContent: 'Inhoud accountinstellingen',
          security: 'Beveiliging',
          securityContent: 'Inhoud beveiligingsinstellingen',
          notifications: 'Meldingen',
          notificationsContent: 'Meldingsvoorkeuren',
          overview: 'Overzicht',
          overviewContent: 'Inhoud overzicht',
          analytics: 'Analyse',
          analyticsContent: 'Inhoud analyse',
          reports: 'Rapporten',
          reportsContent: 'Inhoud rapporten',
          general: 'Algemeen',
          generalContent: 'Algemene instellingen',
          billing: 'Facturering',
          billingContent: 'Factureringsgegevens',
          admin: 'Beheer',
          adminContent: 'Beheerderspaneel',
        },
        tag: {
          disabledSuccess: 'Uitgeschakeld succes',
        },
        textarea: {
          messageLabel: 'Bericht',
          messagePlaceholder: 'Voer je bericht in…',
          hintMaxCharacters: 'Maximaal 500 tekens',
          errorRequired: 'Dit veld is verplicht',
          fixedSizeLabel: 'Vaste grootte',
          fixedSizePlaceholder: 'Kan niet worden vergroot of verkleind',
          readonlyLabel: 'Alleen-lezen',
          readonlyValue: 'Alleen-lezen inhoud',
        },
        toast: {
          message: variant => {
            return `Dit is een ${variant} toast`;
          },
          segmentsLabel: 'Segmenten',
          movedSegment: 'Verplaatst: ',
          roadmapSegment: 'Q3-roadmap',
          toSegment: ' naar ',
          archivedSegment: 'Gearchiveerde projecten',
          title: 'Project bijgewerkt',
          action: 'Ongedaan maken',
          actionPressed: label => `“${label}” ingedrukt`,
          newSegment: ' nieuw segment',
        },
        tooltip: {
          triggerLabel: '(zweef over mij)',
          templateTriggerLabel: '(hover voor een template-tooltip)',
          templateTipStatus: 'Nu online',
          topLabel: 'Boven',
          topTooltip: 'Tooltip boven',
          bottomLabel: 'Onder',
          bottomTooltip: 'Tooltip onder',
          leftLabel: 'Links',
          leftTooltip: 'Tooltip links',
          rightLabel: 'Rechts',
          rightTooltip: 'Tooltip rechts',
          templateTip: 'Tooltip met sjabloon',
          name: 'Naam',
          role: 'Rol',
          company: 'Bedrijf',
          location: 'Locatie',
          status: 'Status',
        },
        transferList: {
          sourceLabel: 'Beschikbaar',
          targetLabel: 'Geselecteerd',
          roleAdmin: 'Beheerder',
          roleEditor: 'Redacteur',
          roleViewer: 'Lezer',
          roleGuest: 'Gast',
          roleBilling: 'Facturering',
          roleOwner: 'Eigenaar',
        },
        virtualList: {
          row: 'Rij',
          detail: 'Gegenereerd record #{n}',
          scrollPosition: (first, total) =>
            `Rij ${first.toLocaleString('nl-NL')} van ${total.toLocaleString('nl-NL')} wordt getoond`,
        },
        commandPalette: {
          hint: 'Druk op Ctrl + K (of Cmd + K) om het opdrachtenpalet overal op deze pagina te openen.',
          openButton: 'Opdrachtenpalet openen',
          executedToast: label => `Uitgevoerd: ${label}`,
          newFile: 'Nieuw bestand',
          openFile: 'Bestand openen',
          save: 'Opslaan',
          find: 'Zoeken',
          replace: 'Vervangen',
          undo: 'Ongedaan maken',
          toggleTheme: 'Thema wisselen',
          toggleThemeDescription: 'Wisselen tussen lichte en donkere modus',
          lockWorkspace: 'Werkruimte vergrendelen',
          lockWorkspaceDescription: 'Momenteel uitgeschakeld (functie in bèta)',
          fileGroup: 'Bestand',
          editGroup: 'Bewerken',
          newCommand: 'Nieuwe opdracht',
        },
        avatarEditorActions: {
          avatarUpdatedToast: 'Avatar bijgewerkt',
        },
        stepper: {
          accountLabel: 'Account',
          accountContent: 'Stap 1: accountgegevens.',
          profileLabel: 'Profiel',
          profileContent: 'Stap 2: profielgegevens.',
          reviewLabel: 'Controle',
          reviewContent: 'Stap 3: controleren en verzenden.',
        },
        timeline: {
          orderPlaced: 'Bestelling geplaatst',
          orderPlacedDescription: 'Betaling bevestigd en bon verstuurd.',
          packed: 'Ingepakt',
          packedDescription: 'Artikelen verzameld en ingepakt in het magazijn.',
          outForDelivery: 'Onderweg',
          outForDeliveryDescription: 'De koerier is onderweg.',
          delivered: 'Bezorgd',
          deliveredDescription: 'Verwacht voor het einde van de dag.',
          newEvent: 'Nieuwe gebeurtenis',
          newEventDescription: 'Nieuwe beschrijving',
        },
        barChart: {
          fiction: 'Fictie',
          nonFiction: 'Non-fictie',
          comics: 'Strips',
          seasons: ['Lente', 'Zomer', 'Herfst', 'Winter'],
          category: 'Categorie',
          referenceLines: 'Referentielijnen',
          goal: 'Doel',
          value: 'Waarde',
        },
        candlestickChart: {
          candles: 'Kaarsen',
          period: 'Periode',
          open: 'Open',
          high: 'Hoog',
          low: 'Laag',
          close: 'Slot',
          volume: 'Volume',
          referenceLines: 'Referentielijnen',
          buyPrice: 'Aankoopprijs',
          price: 'Koers',
        },
        waterfallChart: {
          steps: 'Stappen',
          step: 'Stap',
          value: 'Waarde',
          total: 'Totaal',
          referenceLines: 'Referentielijnen',
          opening: 'Begin van het jaar',
          closing: 'Einde van het jaar',
          signUps: 'Aanmeldingen',
          referrals: 'Aanbevelingen',
          unsubscribed: 'Afmeldingen',
          event: 'Live-evenement',
          inactive: 'Inactief',
          goal: 'Doel',
        },
        lineChart: {
          visitors: 'Bezoekers',
          signUps: 'Aanmeldingen',
          months: ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug'],
          points: 'Punten',
          ticks: 'X-as-markeringen',
          xPosition: 'X-positie',
          value: 'Waarde',
          tooltipTitle: 'Tooltiptitel',
          referenceLines: 'Referentielijnen',
          average: 'Gemiddelde',
        },
        pieChart: {
          desktop: 'Desktop',
          mobile: 'Mobiel',
          tablet: 'Tablet',
          other: 'Overig',
          slices: 'Segmenten',
          slice: 'Segment',
          value: 'Waarde',
        },
        sparkline: {
          values: 'Waarden',
          valuesHint: 'Getallen gescheiden door komma’s',
        },
        stat: {
          sparkline: 'Waarden van de sparkline',
          sparklineHint: "Getallen gescheiden door komma's",
        },
        gauge: {
          bands: 'Banden',
          from: 'Van',
          to: 'Tot',
          low: 'Stil',
          medium: 'Gesprek',
          high: 'Luid',
          unit: 'dB',
        },
        treemap: {
          folders: 'Mappen',
          folder: 'Map',
          value: 'Grootte (GB)',
          change: 'Wijziging (%)',
          videos: 'Video’s',
          photos: 'Foto’s',
          backups: 'Back-ups',
          games: 'Games',
          apps: 'Apps',
          music: 'Muziek',
          documents: 'Documenten',
          downloads: 'Downloads',
        },
        scatterChart: {
          dayHikes: 'Dagtochten',
          overnightHikes: 'Meerdaagse tochten',
          trail: 'Route',
          distance: 'Afstand',
          climb: 'Stijging',
          duration: 'Duur',
          climbLines: 'Referentielijnen voor stijging',
          distanceLines: 'Referentielijnen voor afstand',
          steep: 'Steil',
          dayLimit: 'Daglimiet',
          lakeLoop: 'Rondje meer',
          forestPath: 'Bospad',
          ridgeWalk: 'Bergkamroute',
          summitClimb: 'Topbeklimming',
          coastalPath: 'Kustpad',
          valleyTrail: 'Dalroute',
          glacierHut: 'Gletsjerhut',
        },
      },
      playground: {
        preview: 'Voorbeeld',
        controls: 'Bediening',
        reset: 'Resetten',
        code: 'Code',
        apiReference: 'API-referentie',
        inputs: 'Invoer',
        outputs: 'Uitvoer',
        methods: 'Methoden',
        colName: 'Naam',
        colType: 'Type',
        colDefault: 'Standaard',
        colDescription: 'Beschrijving',
        errorMessagesDescription:
          'Overschrijft het validatiebericht per foutsleutel voor een gekoppeld formulierbesturingselement; niet-ingestelde sleutels gebruiken de gelokaliseerde standaard, en een sleutel op null verbergt die fout.',
        showErrorsOnDescription:
          'Bepaalt wanneer de validatiefout verschijnt: change (standaard) zodra de gebruiker het veld wijzigt en verlaat, blur zodra hij het verlaat, ook ongewijzigd, touch hetzelfde maar live tijdens het bewerken; niet ingesteld volgt de app-brede optie forms van provideEagamiUi.',
        ariaLabelDescription:
          'Toegankelijke naam aangekondigd door hulptechnologie wanneer de component geen zichtbaar label rendert.',
        focusDescription: 'Verplaatst de toetsenbordfocus naar het besturingselement.',
        saveDescription:
          'Downloadt de grafiek zoals die er nu uitziet, als png- of svg-afbeelding met legenda, kleuren en lettertypen, of de gegevens als csv.',
        toFileDescription: 'Geeft wat save zou downloaden, om te uploaden of te delen.',
        labelHelpDescription:
          'Hulp die via een infoknop naast het label wordt getoond, als platte tekst of als template.',
        triggerErrorLabel: 'Fout activeren',
        requiredBadge: 'verplicht',
        twoWayBadge: 'tweerichtings',
        rangeHint: { between: 'tot', min: 'Min', max: 'Max' },
        knobLabels: {
          splitter: {
            orientation: 'Oriëntatie',
            disabled: 'Uitgeschakeld',
          },
          'table-of-contents': {
            size: 'Grootte',
            heading: 'Titel',
            minLevel: 'Hoogste niveau',
            maxLevel: 'Laagste niveau',
            offset: 'Afstand boven',
          },
          'sortable-list': {
            label: 'Label',
            hint: 'Hint',
            size: 'Grootte',
            disabled: 'Uitgeschakeld',
            readonly: 'Alleen-lezen',
            required: 'Verplicht',
            optional: 'Optioneel',
            labelIcon: 'Labelicoon',
          },
          'tag-input': {
            label: 'Label',
            placeholder: 'Plaatsaanduiding',
            size: 'Grootte',
            disabled: 'Uitgeschakeld',
            readonly: 'Alleen-lezen',
            required: 'Verplicht',
            optional: 'Optioneel',
            labelIcon: 'Labelicoon',
            hint: 'Hint',
            maxTags: 'Maximumaantal tags',
            minTagLength: 'Kortste tag',
            separators: 'Scheidingstekens',
          },
          lightbox: {
            ariaLabel: 'Toegankelijke naam',
            size: 'Grootte',
            loop: 'Herhalen',
          },
          calendar: {
            label: 'Label',
            mode: 'Modus',
            size: 'Grootte',
            weekStartsOn: 'Week begint op',
            minDate: 'Vroegste datum',
            maxDate: 'Laatste datum',
            disabledDates: 'Uitgeschakelde datums',
            disabled: 'Uitgeschakeld',
            readonly: 'Alleen-lezen',
            required: 'Verplicht',
            optional: 'Optioneel',
            disableMondays: 'Maandagen uitschakelen',
            disableTuesdays: 'Dinsdagen uitschakelen',
            disableWednesdays: 'Woensdagen uitschakelen',
            disableThursdays: 'Donderdagen uitschakelen',
            disableFridays: 'Vrijdagen uitschakelen',
            disableSaturdays: 'Zaterdagen uitschakelen',
            disableSundays: 'Zondagen uitschakelen',
            labelIcon: 'Labelicoon',
          },
          carousel: {
            ariaLabel: 'Toegankelijke naam',
            size: 'Grootte',
            interval: 'Tijd per dia',
            loop: 'Herhalen',
            autoplay: 'Automatisch afspelen',
            slidesPerView: 'Dia’s per weergave',
            minSlideWidth: 'Minimale diabreedte',
            peek: 'Voorproefje',
            gap: 'Tussenruimte',
          },
          'avatar-group': {
            ariaLabel: 'Toegankelijke naam',
            size: 'Grootte',
            shape: 'Vorm',
            max: 'Maximum',
          },
          'virtual-list': {
            variableHeight: 'Wisselende rijhoogte',
            rowCount: 'Aantal rijen',
            rowTitle: 'Rijtitel',
            rowDetail: 'Rijdetail',
            itemHeight: 'Rijhoogte',
            overscan: 'Extra gerenderde rijen',
            viewportHeight: 'Hoogte van het zichtvenster',
          },
          drawer: {
            headerText: 'Koptekst',
            bodyText: 'Inhoud',
            cancelText: 'Tekst van de annuleerknop',
            saveText: 'Tekst van de opslaanknop',
            mode: 'Modus',
            position: 'Positie',
            size: 'Grootte',
            closeOnBackdrop: 'Sluiten bij klik op achtergrond',
            closeOnEscape: 'Sluiten met Escape',
            animation: 'Animatie',
            showClose: 'Sluitknop tonen',
          },
          dialog: {
            openWith: 'Openen met',
            headerText: 'Koptekst',
            bodyText: 'Inhoud',
            cancelText: 'Tekst van de annuleerknop',
            confirmText: 'Tekst van de bevestigknop',
            confirmVariant: 'Stijl van bevestigingsknop',
            width: 'Breedte',
            modal: 'Modaal',
            closeOnBackdrop: 'Sluiten bij klik op achtergrond',
            closeOnEscape: 'Sluiten met Escape',
            showClose: 'Sluitknop tonen',
            closeDisabled: 'Sluitknop uitschakelen',
            manualClose: 'Handmatig sluiten',
          },
          menu: {
            opensOn: 'Opent bij',
            placement: 'Plaatsing',
            size: 'Grootte',
            ariaLabel: 'Toegankelijke naam',
            disabled: 'Uitgeschakeld',
            maxHeight: 'Max. hoogte',
          },
          popover: {
            opensOn: 'Opent bij',
            contentText: 'Inhoud',
            placement: 'Plaatsing',
            role: 'Rol',
            scrollBehavior: 'Gedrag bij scrollen',
            offset: 'Afstand',
            flip: 'Omklappen bij ruimtegebrek',
            clamp: 'In beeld houden',
            matchAnchorWidth: 'Ankerbreedte overnemen',
            closeOnEscape: 'Sluiten met Escape',
            closeOnOutsideClick: 'Sluiten bij klik erbuiten',
          },
          accordion: {
            highlightExpanded: 'Open items markeren',
            size: 'Grootte',
            multi: 'Meerdere open',
            headingLevel: 'Kopniveau',
          },
          'bar-chart': {
            orientation: 'Oriëntatie',
            size: 'Grootte',
            animation: 'Animatie',
            animationDuration: 'Animatieduur',
            height: 'Hoogte',
            stacked: 'Gestapeld',
            showValues: 'Waarden tonen',
            showGrid: 'Raster tonen',
            showLegend: 'Legenda tonen',
            showAxisBreak: 'Asonderbreking tonen',
            xLabelOrientation: 'Richting van x-aslabels',
          },
          'candlestick-chart': {
            size: 'Grootte',
            animation: 'Animatie',
            animationDuration: 'Animatieduur',
            height: 'Hoogte',
            hollow: 'Holle stijgende kaarsen',
            showVolume: 'Volume tonen',
            showGrid: 'Raster tonen',
            xLabelOrientation: 'Richting van x-aslabels',
            visibleXSpan: 'Aantal candles tegelijk',
          },
          'waterfall-chart': {
            size: 'Grootte',
            animation: 'Animatie',
            animationDuration: 'Animatieduur',
            height: 'Hoogte',
            showValues: 'Waarden tonen',
            showConnectors: 'Verbindingslijnen tonen',
            showGrid: 'Raster tonen',
            xLabelOrientation: 'Richting van x-aslabels',
          },
          heatmap: {
            scale: 'Schaal',
            size: 'Grootte',
            animation: 'Animatie',
            animationDuration: 'Animatieduur',
            height: 'Hoogte',
            showValues: 'Waarden tonen',
            showLegend: 'Legenda tonen',
            xLabelOrientation: 'Richting van x-aslabels',
            lowColor: 'Kleur voor lage waarden',
            highColor: 'Kleur voor hoge waarden',
          },
          treemap: {
            size: 'Grootte',
            animation: 'Animatie',
            animationDuration: 'Animatieduur',
            height: 'Hoogte',
            showValues: 'Waarden tonen',
            colorByChange: 'Kleuren op wijziging',
          },
          'scatter-chart': {
            size: 'Grootte',
            animation: 'Animatie',
            animationDuration: 'Animatieduur',
            height: 'Hoogte',
            maxBubbleRadius: 'Straal van de grootste bel',
            showGrid: 'Raster tonen',
            showLegend: 'Legenda tonen',
            xTitle: 'Titel van de X-as',
            yTitle: 'Titel van de Y-as',
            sizeTitle: 'Titel van de grootte',
          },
          'line-chart': {
            stacked: 'Gestapeld',
            curve: 'Curve',
            size: 'Grootte',
            animation: 'Animatie',
            animationDuration: 'Animatieduur',
            height: 'Hoogte',
            showArea: 'Vlak tonen',
            showPoints: 'Punten tonen',
            showGrid: 'Raster tonen',
            showLegend: 'Legenda tonen',
            showAxisBreak: 'Asonderbreking tonen',
            xLabelOrientation: 'Richting van x-aslabels',
            visibleXSpan: 'Zichtbare x-breedte',
          },
          'pie-chart': {
            variant: 'Variant',
            size: 'Grootte',
            animation: 'Animatie',
            animationDuration: 'Animatieduur',
            height: 'Hoogte',
            showLegend: 'Legenda tonen',
            showPercentages: 'Percentages tonen',
            showTotal: 'Totaal tonen',
            totalLabel: 'Label van totaal',
          },
          sparkline: {
            variant: 'Variant',
            curve: 'Curve',
            markers: 'Markeringen',
            startAtZero: 'Bij nul beginnen',
            showTooltip: 'Tooltip tonen',
            animation: 'Animatie',
            animationDuration: 'Animatieduur',
            height: 'Hoogte',
            color: 'Kleur',
          },
          stat: {
            label: 'Label',
            value: 'Waarde',
            previousValue: 'Vorige waarde',
            changeFormat: 'Notatie van verandering',
            invertTone: 'Toon omkeren',
            caption: 'Bijschrift',
            sparklineVariant: 'Sparkline-variant',
            variant: 'Variant',
            size: 'Grootte',
          },
          gauge: {
            value: 'Waarde',
            min: 'Minimum',
            max: 'Maximum',
            caption: 'Bijschrift',
            showLimits: 'Grenzen tonen',
            width: 'Breedte',
            size: 'Grootte',
            animation: 'Animatie',
            animationDuration: 'Animatieduur',
            color: 'Kleur',
          },
          timeline: { orientation: 'Oriëntatie', align: 'Uitlijning', size: 'Grootte' },
          'toggle-chip': {
            label: 'Label',
            icon: 'Icoon',
            size: 'Grootte',
            selected: 'Geselecteerd',
            disabled: 'Uitgeschakeld',
          },
          tooltip: {
            eaTooltip: 'Tooltipinhoud',
            tooltipPosition: 'Positie',
            maxWidth: 'Max. breedte',
            showDelay: 'Vertraging bij tonen',
            dismissDelay: 'Vertraging bij verbergen',
            flip: 'Omklappen bij ruimtegebrek',
            whenClipped: 'Alleen bij afgekapte tekst',
          },
          input: {
            label: 'Label',
            labelHelp: 'Labelhulp',
            labelIcon: 'Labelicoon',
            icon: 'Icoon',
            placeholder: 'Plaatsaanduiding',
            size: 'Grootte',
            type: 'Type',
            disabled: 'Uitgeschakeld',
            readonly: 'Alleen-lezen',
            required: 'Verplicht',
            optional: 'Optioneel',
            autofocus: 'Autofocus',
            showPasswordToggle: 'Wachtwoordschakelaar tonen',
            clearable: 'Wisbaar',
            autocomplete: 'Autocomplete',
            typedHints: 'Getypte plaatsaanduiding',
            keepIcon: 'Icoon behouden',
          },
          'number-input': {
            allowNegative: 'Negatief toestaan',
            label: 'Label',
            labelIcon: 'Labelicoon',
            placeholder: 'Plaatsaanduiding',
            size: 'Grootte',
            min: 'Minimum',
            max: 'Maximum',
            step: 'Stap',
            decimals: 'Decimalen',
            maxDigits: 'Max. cijfers',
            disabled: 'Uitgeschakeld',
            readonly: 'Alleen-lezen',
            required: 'Verplicht',
            optional: 'Optioneel',
            prefixText: 'Voorvoegsel',
            suffixText: 'Achtervoegsel',
          },
          'form-field': {
            size: 'Grootte',
            label: 'Label',
            labelIcon: 'Labelicoon',
            hint: 'Hint',
            required: 'Verplicht',
            optional: 'Optioneel',
            inputType: 'Invoertype',
            inputPlaceholder: 'Placeholder van het veld',
          },
          alert: {
            variant: 'Variant',
            dismissible: 'Sluitbaar',
            size: 'Grootte',
            icon: 'Icoon (overschrijven)',
            live: 'Aankondiging',
            text: 'Inhoud',
          },
          toast: {
            icon: 'Icoon (overschrijven)',
            title: 'Titel',
            action: 'Tekst van de actieknop',
            size: 'Grootte',
            dismissible: 'Sluitbaar',
            position: 'Positie',
          },
          avatar: {
            size: 'Grootte',
            shape: 'Vorm',
            src: 'Afbeeldingsbron',
            initials: 'Initialen',
            alt: 'Alternatieve tekst',
          },
          badge: {
            variant: 'Variant',
            size: 'Grootte',
            shape: 'Vorm',
            uppercase: 'Hoofdletters',
            text: 'Inhoud',
          },
          button: {
            variant: 'Variant',
            size: 'Grootte',
            type: 'Type',
            disabled: 'Uitgeschakeld',
            loading: 'Laden',
            fullWidth: 'Volledige breedte',
            align: 'Uitlijning',
            uppercase: 'Hoofdletters',
            icon: 'Icoon',
            label: 'Label',
          },
          card: {
            variant: 'Variant',
            padding: 'Opvulling',
            headerAlign: 'Uitlijning koptekst',
            fullWidth: 'Volledige breedte',
            headerDivider: 'Koptekstscheiding',
            headerText: 'Koptekst',
            bodyText: 'Inhoud',
            footerText: 'Voettekst',
          },
          checkbox: {
            label: 'Label',
            count: 'Aantal',
            size: 'Grootte',
            disabled: 'Uitgeschakeld',
            readonly: 'Alleen-lezen',
            required: 'Verplicht',
            indeterminate: 'Onbepaald',
            truncate: 'Label afkappen',
          },
          'code-input': {
            size: 'Grootte',
            length: 'Lengte',
            label: 'Label',
            labelIcon: 'Labelicoon',
            placeholder: 'Plaatsaanduiding',
            disabled: 'Uitgeschakeld',
            readonly: 'Alleen-lezen',
            required: 'Verplicht',
            optional: 'Optioneel',
            allowAllChars: 'Alle tekens toestaan',
          },
          'color-picker': {
            label: 'Label',
            labelIcon: 'Labelicoon',
            placeholder: 'Plaatsaanduiding',
            size: 'Grootte',
            format: 'Formaat',
            showAlpha: 'Alpha tonen',
            clearable: 'Wisbaar',
            disabled: 'Uitgeschakeld',
            readonly: 'Alleen-lezen',
            required: 'Verplicht',
            optional: 'Optioneel',
            compact: 'Compact',
          },
          'copy-button': {
            value: 'Waarde',
            size: 'Grootte',
            ariaLabel: 'Toegankelijke naam',
          },
          divider: {
            orientation: 'Oriëntatie',
            label: 'Label',
            thick: 'Dik',
          },
          'eagami-wordmark': {
            variant: 'Variant',
            layout: 'Indeling',
            size: 'Grootte',
            linked: 'Gelinkt',
          },
          'empty-state': {
            size: 'Grootte',
            icon: 'Icoon',
            headingLevel: 'Kopniveau',
            title: 'Titel',
            description: 'Beschrijving',
            bordered: 'Met rand',
          },
          paginator: {
            align: 'Uitlijnen',
            size: 'Grootte',
            showPageSizeSelector: 'Paginagrootteselector tonen',
            showRangeLabel: 'Bereiklabel tonen',
            disabled: 'Uitgeschakeld',
            totalItems: 'Totaal aantal items',
            showAllOption: 'Optie “Alle” tonen',
            pageSizeLabel: 'Label voor paginagrootte',
            groupThousands: 'Duizendtallen groeperen',
          },
          'progress-bar': {
            variant: 'Variant',
            size: 'Grootte',
            value: 'Waarde',
            max: 'Max',
            buffer: 'Buffer',
            showPercentage: 'Percentage tonen',
            indeterminate: 'Onbepaald',
            label: 'Label',
          },
          radio: {
            label: 'Label',
            labelIcon: 'Labelicoon',
            size: 'Grootte',
            disabled: 'Uitgeschakeld',
            readonly: 'Alleen-lezen',
            optional: 'Optioneel',
          },
          'range-slider': {
            label: 'Label',
            labelIcon: 'Labelicoon',
            hint: 'Hint',
            errorMsg: 'Foutmelding',
            min: 'Minimum',
            max: 'Maximum',
            step: 'Stap',
            size: 'Grootte',
            showValue: 'Waarde tonen',
            showMinMaxLabels: 'Min/max-labels tonen',
            disabled: 'Uitgeschakeld',
            readonly: 'Alleen-lezen',
            required: 'Verplicht',
            optional: 'Optioneel',
            groupThousands: 'Duizendtallen groeperen',
          },
          rating: {
            label: 'Label',
            labelIcon: 'Labelicoon',
            size: 'Grootte',
            min: 'Minimum',
            max: 'Maximum',
            allowHalf: 'Halve stappen toestaan',
            readonly: 'Alleen-lezen',
            disabled: 'Uitgeschakeld',
            required: 'Verplicht',
            optional: 'Optioneel',
            clearable: 'Wisbaar',
            icon: 'Icoon',
          },
          skeleton: {
            variant: 'Variant',
            animated: 'Geanimeerd',
            width: 'Breedte',
            height: 'Hoogte',
          },
          slider: {
            size: 'Grootte',
            min: 'Min',
            max: 'Max',
            step: 'Stap',
            showValue: 'Waarde tonen',
            showMinMaxLabels: 'Min/max-labels tonen',
            disabled: 'Uitgeschakeld',
            readonly: 'Alleen-lezen',
            required: 'Verplicht',
            optional: 'Optioneel',
            label: 'Label',
            labelIcon: 'Labelicoon',
            groupThousands: 'Duizendtallen groeperen',
          },
          spinner: {
            size: 'Grootte',
            label: 'Label',
          },
          switch: {
            label: 'Label',
            size: 'Grootte',
            variant: 'Variant',
            onIcon: 'Icoon aan',
            offIcon: 'Icoon uit',
            disabled: 'Uitgeschakeld',
            readonly: 'Alleen-lezen',
            required: 'Verplicht',
          },
          tag: {
            variant: 'Variant',
            size: 'Grootte',
            icon: 'Icoon',
            removable: 'Verwijderbaar',
            disabled: 'Uitgeschakeld',
            removeLabel: 'Verwijderlabel',
            uppercase: 'Hoofdletters',
            maxWidth: 'Max. breedte',
            color: 'Kleur',
            ink: 'Tekstkleur',
            tooltip: 'Tooltip',
            text: 'Inhoud',
          },
          textarea: {
            label: 'Label',
            labelIcon: 'Labelicoon',
            placeholder: 'Plaatsaanduiding',
            size: 'Grootte',
            resize: 'Vergroten/verkleinen',
            maxLength: 'Max. lengte (tekens)',
            minHeight: 'Min. hoogte',
            maxHeight: 'Max. hoogte',
            disabled: 'Uitgeschakeld',
            readonly: 'Alleen-lezen',
            required: 'Verplicht',
            optional: 'Optioneel',
            typedHints: 'Getypte plaatsaanduiding',
            showCount: 'Aantal tekens tonen',
          },
          autocomplete: {
            label: 'Label',
            placeholder: 'Plaatsaanduiding',
            size: 'Grootte',
            minLength: 'Min. lengte (tekens)',
            maxLength: 'Max. lengte (tekens)',
            maxResults: 'Max. resultaten',
            clearable: 'Wisbaar',
            loading: 'Laden',
            disabled: 'Uitgeschakeld',
            readonly: 'Alleen-lezen',
            required: 'Verplicht',
            optional: 'Optioneel',
            groupedOptions: 'Gegroepeerde opties',
            firstGroup: 'Eerste groep',
            firstGroupLabel: 'Label van de eerste groep',
            secondGroup: 'Tweede groep',
            secondGroupLabel: 'Label van de tweede groep',
            labelIcon: 'Labelicoon',
          },
          'avatar-editor': {
            shape: 'Vorm',
            canvasSize: 'Canvasgrootte',
            aspectRatio: 'Beeldverhouding',
            displayWidth: 'Weergavebreedte',
            minZoom: 'Min. zoom',
            maxZoom: 'Max. zoom',
            letterbox: 'Hele afbeelding passend maken',
            loading: 'Laden',
          },
          breadcrumbs: {
            separator: 'Scheidingsteken',
            size: 'Grootte',
            maxItems: 'Max. items',
            overflow: 'Overloop',
            width: 'Breedte',
            ariaLabel: 'Toegankelijke naam',
          },
          'command-palette': {
            placeholder: 'Plaatsaanduiding',
            emptyMessage: 'Melding zonder resultaten',
          },
          'data-table': {
            remoteSort: 'Sorteren op de server',
            loadingTime: 'Laadtijd (ms)',
            resizable: 'Aanpasbare kolommen',
            rowDetails: 'Rijdetails',
            expandOne: 'Eén tegelijk open',
            caption: 'Bijschrift',
            density: 'Dichtheid',
            size: 'Grootte',
            striped: 'Gestreepte rijen',
            bordered: 'Met rand',
            nowrap: 'Geen tekstterugloop',
            layout: 'Indeling',
            hoverable: 'Markeren bij aanwijzen',
            stickyHeader: 'Vaste koptekst',
            navigable: 'Toetsenbordnavigatie',
            clickable: 'Klikbare rijen',
            selectable: 'Selecteerbare rijen',
            loading: 'Laden',
            loadingRowCount: 'Rijen tijdens het laden',
          },
          'date-picker': {
            label: 'Label',
            placeholder: 'Plaatsaanduiding',
            mode: 'Modus',
            size: 'Grootte',
            format: 'Formaat',
            disabled: 'Uitgeschakeld',
            readonly: 'Alleen-lezen',
            required: 'Verplicht',
            optional: 'Optioneel',
            weekStartsOn: 'Week begint op',
            disableMondays: 'Maandagen uitschakelen',
            disableTuesdays: 'Dinsdagen uitschakelen',
            disableWednesdays: 'Woensdagen uitschakelen',
            disableThursdays: 'Donderdagen uitschakelen',
            disableFridays: 'Vrijdagen uitschakelen',
            disableSaturdays: 'Zaterdagen uitschakelen',
            disableSundays: 'Zondagen uitschakelen',
            disabledDates: 'Uitgeschakelde datums',
            labelIcon: 'Labelicoon',
          },
          'date-time-picker': {
            label: 'Label',
            placeholder: 'Plaatsaanduiding',
            size: 'Grootte',
            format: 'Formaat',
            timeFormat: 'Tijdformaat',
            includeSeconds: 'Met seconden',
            minuteStep: 'Minutenstap',
            secondStep: 'Secondenstap',
            defaultTime: 'Standaardtijd',
            disabled: 'Uitgeschakeld',
            readonly: 'Alleen-lezen',
            required: 'Verplicht',
            optional: 'Optioneel',
            weekStartsOn: 'Week begint op',
            disableMondays: 'Maandagen uitschakelen',
            disableTuesdays: 'Dinsdagen uitschakelen',
            disableWednesdays: 'Woensdagen uitschakelen',
            disableThursdays: 'Donderdagen uitschakelen',
            disableFridays: 'Vrijdagen uitschakelen',
            disableSaturdays: 'Zaterdagen uitschakelen',
            disableSundays: 'Zondagen uitschakelen',
            disabledDates: 'Uitgeschakelde datums',
            labelIcon: 'Labelicoon',
          },
          dropdown: {
            loading: 'Laden',
            loadingTime: 'Laadtijd (ms)',
            remoteSearch: 'Zoeken op de server',
            label: 'Label',
            placeholder: 'Plaatsaanduiding',
            size: 'Grootte',
            disabled: 'Uitgeschakeld',
            readonly: 'Alleen-lezen',
            required: 'Verplicht',
            optional: 'Optioneel',
            clearable: 'Wisbaar',
            searchable: 'Doorzoekbaar',
            groupedOptions: 'Gegroepeerde opties',
            firstGroup: 'Eerste groep',
            firstGroupLabel: 'Label van de eerste groep',
            secondGroup: 'Tweede groep',
            secondGroupLabel: 'Label van de tweede groep',
            labelIcon: 'Labelicoon',
          },
          'file-uploader': {
            label: 'Label',
            size: 'Grootte',
            variant: 'Variant',
            buttonLabel: 'Knoplabel',
            accept: 'Toegestane bestanden',
            multiple: 'Meerdere bestanden',
            showThumbnails: 'Miniaturen tonen',
            showFileList: 'Bestandslijst tonen',
            showConstraints: 'Beperkingen tonen',
            disabled: 'Uitgeschakeld',
            readonly: 'Alleen-lezen',
            required: 'Verplicht',
            optional: 'Optioneel',
            maxFiles: 'Max. bestanden',
            maxSize: 'Max. grootte',
            labelIcon: 'Labelicoon',
            buttonIcon: 'Knopicoon',
          },
          'multi-select': {
            loading: 'Laden',
            loadingTime: 'Laadtijd (ms)',
            remoteSearch: 'Zoeken op de server',
            label: 'Label',
            placeholder: 'Plaatsaanduiding',
            size: 'Grootte',
            searchable: 'Doorzoekbaar',
            allowCreate: 'Nieuwe opties toestaan',
            disabled: 'Uitgeschakeld',
            readonly: 'Alleen-lezen',
            required: 'Verplicht',
            optional: 'Optioneel',
            maxVisibleChips: 'Max. zichtbare chips',
            maxChipWidth: 'Max. chipbreedte',
            groupedOptions: 'Gegroepeerde opties',
            firstGroup: 'Eerste groep',
            firstGroupLabel: 'Label van de eerste groep',
            secondGroup: 'Tweede groep',
            secondGroupLabel: 'Label van de tweede groep',
            labelIcon: 'Labelicoon',
          },
          segmented: {
            label: 'Label',
            size: 'Grootte',
            fullWidth: 'Volledige breedte',
            disabled: 'Uitgeschakeld',
            readonly: 'Alleen-lezen',
            required: 'Verplicht',
            optional: 'Optioneel',
            labelIcon: 'Labelicoon',
          },
          stepper: {
            linear: 'Lineair',
            orientation: 'Oriëntatie',
            size: 'Grootte',
          },
          tabs: {
            size: 'Grootte',
            variant: 'Variant',
            orientation: 'Oriëntatie',
          },
          'time-picker': {
            label: 'Label',
            placeholder: 'Plaatsaanduiding',
            size: 'Grootte',
            format: 'Formaat',
            includeSeconds: 'Met seconden',
            minuteStep: 'Minutenstap',
            disabled: 'Uitgeschakeld',
            readonly: 'Alleen-lezen',
            required: 'Verplicht',
            optional: 'Optioneel',
            labelIcon: 'Labelicoon',
          },
          'transfer-list': {
            label: 'Label',
            size: 'Grootte',
            disabled: 'Uitgeschakeld',
            readonly: 'Alleen-lezen',
            optional: 'Optioneel',
            sourceLabel: 'Bronlabel',
            targetLabel: 'Doellabel',
            headingLevel: 'Kopniveau',
          },
          tree: {
            loadingTime: 'Laadtijd (ms)',
            multiple: 'Meervoudig',
            selectionStyle: 'Selectiestijl',
            label: 'Label',
            size: 'Grootte',
            disabled: 'Uitgeschakeld',
            readonly: 'Alleen-lezen',
            optional: 'Optioneel',
          },
        },
        knobNotes: {
          calendar: {
            minDate: 'YYYY-MM-DD',
            maxDate: 'YYYY-MM-DD',
            disabledDates: 'YYYY-MM-DD, YYYY-MM-DD..YYYY-MM-DD',
          },
          accordion: { headingLevel: '(alleen semantisch)' },
          'date-picker': { disabledDates: 'YYYY-MM-DD, YYYY-MM-DD..YYYY-MM-DD' },
          'date-time-picker': { disabledDates: 'YYYY-MM-DD, YYYY-MM-DD..YYYY-MM-DD' },
          dialog: {
            openWith:
              'template en service openen hetzelfde dialoogvenster; confirm stelt een ja-neevraag.',
          },
          'transfer-list': { headingLevel: '(alleen semantisch)' },
          'virtual-list': {
            rowTitle: '{n} is het rijnummer',
            rowDetail: '{n} is het rijnummer',
          },
        },

        descriptions: {
          splitter: {
            orientation: 'Of de panelen naast elkaar of boven elkaar staan.',
            disabled: 'Houdt de panelen op hun huidige grootte.',
            paneSizes:
              'Percentage dat elk paneel inneemt, tweerichtingsbinding via [(paneSizes)]; gelijk verdeeld tot er voor elk een grootte is.',
            changed:
              'Wordt geactiveerd met de groottes zodra de gebruiker klaar is met het verplaatsen van een greep.',
          },
          'splitter-pane': {
            label: 'Benoemt het paneel in het label van zijn greep.',
            minSize: 'Kleinste grootte van het paneel, in procenten.',
            maxSize: 'Grootste grootte van het paneel, in procenten.',
            collapsible:
              'Laat het paneel helemaal sluiten, door zijn greep ver voorbij minSize te bewegen of er Enter op te drukken.',
          },
          'table-of-contents': {
            ariaLabelledby:
              'Identificatoren van de elementen waarvan de tekst de component benoemt, zoals een kop, gebruikt in plaats van ariaLabel.',
            target: 'Element met de koppen; standaard het main-element van de pagina.',
            minLevel: 'Hoogste kopniveau in de lijst, 2 voor h2.',
            maxLevel: 'Laagste kopniveau in de lijst, 3 voor h3.',
            offset:
              'Hoogte in px van wat de bovenkant bedekt, zoals een vaste kop, waar koppen onder stoppen.',
            size: 'Visuele grootte van de links.',
            heading:
              'Titel boven de links, anders die van de actieve taal; een lege tekst toont er geen.',
            activeChange:
              'Wordt geactiveerd met de id van de kop waarvan de sectie in beeld komt, of null boven de eerste.',
          },
          'sortable-list': {
            ariaLabelledby:
              'Identificatoren van de elementen waarvan de tekst het veld benoemt, zoals een label buiten de component, doorgegeven aan het native aria-labelledby-attribuut.',
            disabled: 'Schakelt het veld uit.',
            errorMsg:
              'Foutmelding onder het veld, die de hint vervangt en het veld als ongeldig markeert.',
            hint: 'Hulptekst onder het veld, verborgen terwijl een fout wordt getoond.',
            id: 'id toegepast op de native input en het label for, automatisch gegenereerd indien weggelaten.',
            labelIcon:
              'Optionele icooncomponent die vóór de labeltekst wordt weergegeven.',
            label: 'Tekstlabel weergegeven boven het veld.',
            required: 'Markeert het veld als verplicht.',
            optional:
              'Voegt na het label een gedempte notitie “(optioneel)” toe, tenzij ook required is ingesteld.',
            size: 'Visuele grootte van het veld.',
            items: 'De items om te ordenen, elk met een id, label en optioneel disabled.',
            value:
              'Id’s van de items op volgorde, tweerichtingsbinding via [(value)]; ontbrekende volgen in de volgorde van items.',
            changed:
              'Wordt geactiveerd met de id’s in hun nieuwe volgorde nadat de gebruiker een item heeft verplaatst.',
            readonly: 'Toont de volgorde zonder dat die te wijzigen is.',
          },
          'tag-input': {
            ariaLabelledby:
              'Identificatoren van de elementen waarvan de tekst het veld benoemt, zoals een label buiten de component, doorgegeven aan het native aria-labelledby-attribuut.',
            disabled: 'Schakelt het veld uit.',
            errorMsg:
              'Foutmelding onder het veld, die de hint vervangt en het veld als ongeldig markeert.',
            hint: 'Hulptekst onder het veld, verborgen terwijl een fout wordt getoond.',
            id: 'id toegepast op de native input en het label for, automatisch gegenereerd indien weggelaten.',
            labelIcon:
              'Optionele icooncomponent die vóór de labeltekst wordt weergegeven.',
            label: 'Tekstlabel weergegeven boven het veld.',
            readonly: 'Maakt het veld alleen-lezen.',
            required: 'Markeert het veld als verplicht.',
            optional:
              'Voegt na het label een gedempte notitie “(optioneel)” toe, tenzij ook required is ingesteld.',
            size: 'Visuele grootte van het veld.',
            placeholder: 'Tijdelijke tekst zolang er geen tags zijn.',
            suggestions:
              'Tags die in een lijst onder het veld worden aangeboden, gefilterd op wat er is getypt.',
            separators:
              'Tekens die een tag afsluiten bij het typen en geplakte tekst splitsen, samen met regeleinden.',
            maxTags: 'Maximumaantal tags dat het veld accepteert.',
            validateTag:
              'Controleert elke tag voordat die wordt toegevoegd; de teruggegeven melding verschijnt onder het veld.',
            value: 'De tags in het veld, tweerichtingsbinding via [(value)].',
            changed:
              'Wordt geactiveerd met de hele lijst als de gebruiker een tag toevoegt of verwijdert.',
            focused: 'Wordt geactiveerd als het veld focus krijgt.',
            blurred: 'Wordt geactiveerd als het veld focus verliest.',
          },
          lightbox: {
            ariaLabelledby:
              'Identificatoren van de elementen waarvan de tekst de component benoemt, zoals een kop, gebruikt in plaats van ariaLabel.',
            size: 'Visuele grootte van de knoppen en bijschriften.',
            loop: 'Gaat van de laatste foto naar de eerste en van de eerste naar de laatste.',
            photos:
              'De te tonen foto’s, elk met een src, alternatieve tekst en optioneel een miniatuur en bijschrift.',
            opened:
              'Wordt geactiveerd als een foto opent, met de positie geteld vanaf 0.',
            closed: 'Wordt geactiveerd als de geopende foto sluit.',
            open: 'Opent de foto op de opgegeven positie, geteld vanaf 0.',
            close: 'Sluit de geopende foto en zet de focus op de miniatuur ervan.',
          },
          calendar: {
            ariaLabelledby:
              'Identificatoren van de elementen waarvan de tekst de component benoemt, zoals een kop, gebruikt in plaats van ariaLabel.',
            size: 'Visuele grootte van de kalender.',
            disabled: 'Maakt alle datums en de maandnavigatie onbeschikbaar.',
            mode: 'Kiest één datum, of in range-modus een begin- en einddatum, waarbij alleen de twee uiteinden beschikbare dagen hoeven te zijn.',
            minDate:
              'Vroegste datum die de gebruiker kan selecteren; datums hiervoor zijn uitgeschakeld in de kalender.',
            maxDate:
              'Laatste datum die de gebruiker kan selecteren; datums hierna zijn uitgeschakeld in de kalender.',
            disabledWeekdays:
              'Weekdagen die niet kunnen worden gekozen, als getallen van 0 voor zondag tot 6 voor zaterdag.',
            disabledDates:
              'Losse datums en perioden met begin en einde (inclusief) die niet kunnen worden gekozen, bovenop de grenzen minDate en maxDate.',
            weekStartsOn:
              'Eerste dag van de week in het kalenderraster (0 voor zondag, 1 voor maandag).',
            locale:
              'BCP 47-taaltag gebruikt voor datumopmaak, die terugvalt op de globale taal indien weggelaten.',
            value:
              'Huidige geselecteerde datum, in twee richtingen te binden via [(value)].',
            range:
              'Geselecteerde begin- en einddatum in range-modus, in twee richtingen te binden via [(range)].',
            changed: 'Wordt geactiveerd wanneer de gebruiker een datum kiest.',
            rangeChanged:
              'Wordt in range-modus geactiveerd wanneer de gebruiker het tweede uiteinde van een bereik kiest.',
            label: 'Tekstlabel weergegeven boven het veld.',
            labelIcon:
              'Optionele icooncomponent die vóór de labeltekst wordt weergegeven.',
            hint: 'Hulptekst onder het veld, verborgen terwijl een fout wordt getoond.',
            errorMsg:
              'Foutmelding onder het veld, die de hint vervangt en het veld als ongeldig markeert.',
            required: 'Markeert het veld als verplicht.',
            optional:
              'Voegt na het label een gedempte notitie “(optioneel)” toe, tenzij ook required is ingesteld.',
            readonly:
              'Voorkomt dat datums worden gekozen, terwijl de maanden wel doorgebladerd kunnen worden.',
            monthChanged:
              'Wordt geactiveerd met de eerste dag van de getoonde maand, voor de beginmaand en elke volgende, zodat de beschikbaarheid ervan geladen kan worden.',
            id: 'id toegepast op het veld en het label for, automatisch gegenereerd indien weggelaten.',
          },
          carousel: {
            next: 'Toont de volgende dia, of blijft zonder loop op de laatste.',
            previous: 'Toont de vorige dia, of blijft zonder loop op de eerste.',
            ariaLabelledby:
              'Identificatoren van de elementen waarvan de tekst de component benoemt, zoals een kop, gebruikt in plaats van ariaLabel.',
            size: 'Visuele grootte van de knoppen voor vorige, volgende en pauze en de stippen.',
            index:
              'Positie van de getoonde dia, geteld vanaf 0, in twee richtingen te binden via [(index)].',
            loop: 'Leidt van de laatste dia naar de eerste en van de eerste naar de laatste; autoplay gaat altijd rond.',
            autoplay:
              'Laat de dia’s vanzelf doorlopen, met een knop om te pauzeren; stopt onder de aanwijzer of toetsenbordfocus en wacht op de knop als de bezoeker minder beweging wil.',
            interval: 'Milliseconden dat elke dia blijft staan bij autoplay.',
            slidesPerView:
              'Hoogste aantal dia’s dat tegelijk te zien is; het zijn er minder als ze smaller dan minSlideWidth zouden worden.',
            minSlideWidth:
              'Smalste breedte van een dia, in pixels, voordat er minder tegelijk te zien zijn.',
            peek: 'Pixels van de volgende dia die aan de rand zichtbaar blijven, tot een kwart van de carrousel.',
            gap: 'Pixels tussen de dia’s, wanneer er meer dan één te zien is.',
          },
          'carousel-slide': {
            label: 'Benoemt de dia voor schermlezers, vóór de positie tussen de andere.',
          },
          'bar-chart': {
            ariaLabelledby:
              'Identificatoren van de elementen waarvan de tekst de component benoemt, zoals een kop, gebruikt in plaats van ariaLabel.',
            labels: 'Categorielabels langs de categorie-as, één per waarde.',
            series:
              'De reeksen die worden getekend, elk met een naam, één waarde per label en een optionele kleur.',
            orientation: 'Richting waarin de staven zich vanaf de basislijn uitstrekken.',
            stacked:
              'Stapelt de reeksen van elk label tot één staaf in plaats van ze naast elkaar te groeperen.',
            showGrid: 'Tekent rasterlijnen bij elke maatstreep van de waarde-as.',
            showLegend:
              'Toont een legenda onder de grafiek wanneer deze meer dan één reeks weergeeft.',
            showValues:
              'Toont de waarde van elke staaf aan het uiteinde, of het totaal van elke stapel bij gestapelde weergave.',
            height: 'Hoogte van het tekengebied in pixels; de breedte vult de container.',
            size: 'Visuele grootte van de tekst van de as, de legenda en de tooltip.',
            animation:
              'Intro-animatie, opnieuw afgespeeld telkens wanneer de gegevens veranderen: groeien vanaf de basislijn, trapsgewijs label na label, infaden of geen.',
            animationDuration: 'Duur van de intro-animatie in milliseconden.',
            formatValue:
              'Formatteert waarden op de as, in de tooltip en in de gegevenstabel; standaard gegroepeerd volgens de actieve landinstelling.',
            pointClick:
              'Wordt geactiveerd wanneer op een staaf wordt geklikt, of wanneer deze met Enter of spatiebalk wordt gekozen.',
            activePointChange:
              'Wordt geactiveerd wanneer de gemarkeerde staaf via aanwijzer of toetsenbord verandert, met null zodra de markering is gewist.',
            showAxisBreak:
              'Laat in een verticale grafiek met alleen positieve waarden de waardeas bij de kortste staaf beginnen in plaats van bij nul en markeert de onderbreking met een teken.',
            xLabelOrientation:
              'Hoe de categorielabels onder een verticale grafiek staan: horizontaal, onder 45 graden, onder 90 graden of automatisch, dat ze 45 en daarna 90 graden draait als het krap wordt.',
            referenceLines:
              'Gestippelde lijnen dwars over het tekengebied bij vaste waarden, zoals een doel of een gemiddelde, elk met een optioneel label en een optionele kleur; de waardeas wordt breder om ze op te nemen.',
          },
          'candlestick-chart': {
            ariaLabelledby:
              'Identificatoren van de elementen waarvan de tekst de component benoemt, zoals een kop, gebruikt in plaats van ariaLabel.',
            data: 'De te tekenen kaarsen, oudste eerst, elk met een label en de open-, hoog-, laag- en slotkoers; een kaars waarvan een koers ontbreekt laat een gat. Een optioneel volume tekent een staaf in het volumepaneel onder de kaarsen.',
            visibleXSpan:
              'Aantal kaarsen dat tegelijk zichtbaar is; langere gegevens openen op de nieuwste kaarsen en schuiven met trackpad, Shift + scrollwiel, slepen of de pijltoetsen, waarbij de koersas en de volumeas zich aan de zichtbare kaarsen aanpassen. Knijpen op het trackpad of Ctrl + scrollwiel verbreedt of versmalt het venster.',
            hollow:
              'Tekent stijgende kaarsen als omtrek en dalende gevuld, zodat de richting ook zonder kleur te lezen is.',
            risingColor:
              'Elke CSS-kleur voor stijgende kaarsen; standaard de succeskleur.',
            fallingColor: 'Elke CSS-kleur voor dalende kaarsen; standaard de foutkleur.',
            showGrid:
              'Tekent rasterlijnen bij elke maatstreep van de koersas en de volumeas.',
            showVolume:
              'Tekent onder de kaarsen een paneel met volumestaven en een eigen as zodra een kaars een volume heeft; het volume blijft hoe dan ook in de tooltip en de gegevenstabel staan.',
            xLabelOrientation:
              'Hoe de periodelabels staan: horizontaal, op 45 graden, op 90 graden of automatisch, wat ze 45 en daarna 90 graden draait als ze krap komen te staan.',
            referenceLines:
              'Gestippelde lijnen over het diagram bij vaste koersen, zoals een aankoopprijs of een voortschrijdend gemiddelde, elk met een optioneel label en een optionele kleur; de koersas wordt breder om ze op te nemen.',
            height: 'Hoogte van het tekengebied in pixels; de breedte vult de container.',
            size: 'Visuele grootte van de tekst van de as en de tooltip.',
            animation:
              'Intro-animatie, opnieuw afgespeeld telkens wanneer de gegevens veranderen: elke kaars groeit vanuit de openingskoers, trapsgewijs kaars na kaars, infaden of geen.',
            animationDuration: 'Duur van de intro-animatie in milliseconden.',
            formatValue:
              'Formatteert waarden op de as, in de tooltip en in de gegevenstabel; standaard gegroepeerd volgens de actieve landinstelling.',
            formatVolume:
              'Formatteert volumes op de volumeas, in de tooltip en in de gegevenstabel; standaard in een korte vorm van de actieve landinstelling, zoals 1,2 mln.',
            candleClick:
              'Wordt geactiveerd wanneer op een kaars wordt geklikt, of wanneer deze met Enter of spatiebalk wordt gekozen.',
            activeCandleChange:
              'Wordt geactiveerd wanneer de gemarkeerde kaars verandert via aanwijzer of toetsenbord, met null zodra de markering is gewist.',
            visibleRangeChange:
              'Wordt uitgezonden met het begin en einde van het zichtbare bereik, geteld in kaarsen, wanneer een grafiek met venster verschuift. Wordt ook geactiveerd wanneer het venster wordt gezoomd.',
          },
          'waterfall-chart': {
            ariaLabelledby:
              'Identificatoren van de elementen waarvan de tekst de component benoemt, zoals een kop, gebruikt in plaats van ariaLabel.',
            data: 'De te tekenen stappen, op volgorde, elk met een label en de stijging of daling die ze in het lopend totaal brengen; een totaalstap staat op de basislijn met het lopend totaal tot dan toe, of zet het terug op zijn eigen waarde, zoals een beginsaldo. Een wijziging zonder waarde laat een gat.',
            risingColor: 'Elke CSS-kleur voor stijgingen; standaard de succeskleur.',
            fallingColor: 'Elke CSS-kleur voor dalingen; standaard de foutkleur.',
            totalColor:
              'Elke CSS-kleur voor totalen; standaard de eerste kleur van het grafiekpalet.',
            showGrid: 'Tekent rasterlijnen bij elke maatstreep van de waarde-as.',
            showValues:
              'Zet elke wijziging met teken en elk totaal voorbij het uiteinde van de staaf.',
            showConnectors:
              'Verbindt elke staaf met de volgende ter hoogte van het lopend totaal ertussen.',
            xLabelOrientation:
              'Hoe de staplabels staan: horizontaal, op 45 graden, op 90 graden of automatisch, wat ze 45 en daarna 90 graden draait als ze krap komen te staan.',
            referenceLines:
              'Gestippelde lijnen dwars over het tekengebied bij vaste waarden, zoals een doel of een gemiddelde, elk met een optioneel label en een optionele kleur; de waardeas wordt breder om ze op te nemen.',
            height: 'Hoogte van het tekengebied in pixels; de breedte vult de container.',
            size: 'Visuele grootte van de tekst van de as en de tooltip.',
            animation:
              'Intro-animatie, opnieuw afgespeeld telkens wanneer de gegevens veranderen: elke staaf groeit vanuit het niveau waar hij begint, trapsgewijs stap na stap, infaden of geen.',
            animationDuration: 'Duur van de intro-animatie in milliseconden.',
            formatValue:
              'Formatteert waarden op de as, in de tooltip en in de gegevenstabel; standaard gegroepeerd volgens de actieve landinstelling.',
            stepClick:
              'Wordt geactiveerd wanneer op een staaf wordt geklikt, of wanneer deze met Enter of spatiebalk wordt gekozen.',
            activeStepChange:
              'Wordt geactiveerd wanneer de gemarkeerde staaf verandert via aanwijzer of toetsenbord, met null zodra de markering is gewist.',
          },
          heatmap: {
            ariaLabelledby:
              'Identificatoren van de elementen waarvan de tekst de component benoemt, zoals een kop, gebruikt in plaats van ariaLabel.',
            rows: 'Rijlabels van boven naar beneden; elk benoemt één array met waarden.',
            columns:
              'Kolomlabels van links naar rechts; elk benoemt één waarde in elke rij.',
            values:
              'Eén array per rij met één waarde per kolom; een ontbrekende waarde of null laat de cel leeg.',
            scale:
              'Hoe waarden op kleur worden afgebeeld: één tint van vaag naar krachtig bij een sequentiële schaal, of twee tinten die bij een divergerende schaal vanuit een neutraal midden uitlopen.',
            min: 'Waarde aan de onderkant van de schaal; standaard de laagste waarde. Lagere waarden krijgen de eindkleur.',
            max: 'Waarde aan de bovenkant van de schaal; standaard de hoogste waarde. Hogere waarden krijgen de eindkleur.',
            midpoint:
              'Waarde in het neutrale midden van een divergerende schaal; de schaal reikt aan beide kanten even ver als het verste uiteinde, zodat gelijke afstanden even krachtig kleuren.',
            color:
              'Elke CSS-kleur voor een sequentiële schaal; standaard de eerste kleur van het grafiekpalet.',
            lowColor:
              'Elke CSS-kleur voor waarden onder het midden van een divergerende schaal; standaard de foutkleur.',
            highColor:
              'Elke CSS-kleur voor waarden boven het midden van een divergerende schaal; standaard de succeskleur.',
            showValues: 'Zet elke waarde in haar cel, waar die past.',
            showLegend: 'Toont de kleurschaal met haar eindwaarden onder het raster.',
            xLabelOrientation:
              'Hoe de kolomlabels staan: horizontaal, op 45 graden, op 90 graden of automatisch, wat ze 45 en daarna 90 graden draait als ze krap komen te staan.',
            height: 'Hoogte van het tekengebied in pixels; de breedte vult de container.',
            size: 'Visuele grootte van de tekst van labels, waarden, legenda en tooltip.',
            animation:
              'Intro-animatie, opnieuw afgespeeld telkens wanneer de gegevens veranderen: alle cellen tegelijk laten infaden, als cascade vanuit de linkerbovenhoek, of geen.',
            animationDuration: 'Duur van de intro-animatie in milliseconden.',
            formatValue:
              'Formatteert waarden in de cellen, de legenda, de tooltip en de gegevenstabel; standaard gegroepeerd volgens de actieve landinstelling.',
            cellClick:
              'Wordt geactiveerd wanneer op een cel wordt geklikt, of wanneer deze met Enter of spatiebalk wordt gekozen.',
            activeCellChange:
              'Wordt geactiveerd wanneer de gemarkeerde cel verandert via aanwijzer of toetsenbord, met null zodra de markering is gewist.',
          },
          treemap: {
            ariaLabelledby:
              'Identificatoren van de elementen waarvan de tekst de component benoemt, zoals een kop, gebruikt in plaats van ariaLabel.',
            data: 'De te tekenen items, elk met een label en een waarde die de tegel bepaalt, plus een optionele wijziging en kleur; een item zonder positieve waarde tekent geen tegel.',
            color:
              'Elke CSS-kleur voor alle tegels; standaard de eerste kleur van het grafiekpalet.',
            colorByChange:
              'Kleurt elke tegel in plaats daarvan op zijn wijziging: stijgingen en dalingen krijgen de positieve en negatieve tint, krachtiger naarmate de wijziging groter is, en een tegel zonder wijziging blijft neutraal.',
            changeRange:
              'Grootte van de wijziging waarbij een tegel zijn volle kleur krijgt; standaard de grootste wijziging.',
            risingColor: 'Elke CSS-kleur voor stijgingen; standaard de succeskleur.',
            fallingColor: 'Elke CSS-kleur voor dalingen; standaard de foutkleur.',
            showValues:
              'Zet de waarde van elke tegel, of bij kleuren op wijziging zijn wijziging, onder het label waar die past.',
            height: 'Hoogte van het tekengebied in pixels; de breedte vult de container.',
            size: 'Visuele grootte van de tekst van labels, waarden en tooltip.',
            animation:
              'Intro-animatie, opnieuw afgespeeld telkens wanneer de gegevens veranderen: elke tegel vanuit zijn midden laten groeien, infaden of geen.',
            animationDuration: 'Duur van de intro-animatie in milliseconden.',
            formatValue:
              'Formatteert waarden op de tegels, in de tooltip en in de gegevenstabel; standaard gegroepeerd volgens de actieve landinstelling.',
            formatChange:
              'Formatteert wijzigingen, die bij een positieve waarde een plusteken krijgen; standaard formatValue.',
            tileClick:
              'Wordt geactiveerd wanneer op een tegel wordt geklikt, of wanneer deze met Enter of spatiebalk wordt gekozen.',
            activeTileChange:
              'Wordt geactiveerd wanneer de gemarkeerde tegel verandert via aanwijzer of toetsenbord, met null zodra de markering is gewist.',
          },
          'scatter-chart': {
            ariaLabelledby:
              'Identificatoren van de elementen waarvan de tekst de component benoemt, zoals een kop, gebruikt in plaats van ariaLabel.',
            series:
              'De reeksen om te tekenen, elk met een naam, een optionele kleur en de bijbehorende punten: een x- en een y-waarde, een optioneel label zoals een route en een optionele grootte die het punt tot een bel maakt. Een punt zonder eindige x of y wordt weggelaten.',
            xTitle:
              'Naam van de horizontale as, zoals Afstand; eronder weergegeven en bij elk punt voorgelezen.',
            yTitle:
              'Naam van de verticale as, zoals Stijging; ernaast weergegeven en bij elk punt voorgelezen.',
            sizeTitle:
              'Naam van de belgrootte, zoals Duur; in de tooltip weergegeven en bij elk punt voorgelezen.',
            maxBubbleRadius:
              'Straal in pixels van de grootste bel; de andere worden naar oppervlakte verkleind.',
            showGrid: 'Tekent rasterlijnen bij elke maatstreep van beide assen.',
            showLegend:
              'Toont een legenda onder de grafiek wanneer deze meer dan één reeks weergeeft.',
            referenceLines:
              'Gestippelde lijnen dwars over het tekengebied bij vaste y-waarden, zoals een beoogde stijging, elk met een optioneel label en een optionele kleur; de verticale as wordt breder om ze op te nemen.',
            xReferenceLines:
              'Gestippelde lijnen omhoog door het tekengebied bij vaste x-waarden, zoals een afstandslimiet, elk met een optioneel label en een optionele kleur; de horizontale as wordt breder om ze op te nemen.',
            height: 'Hoogte van het tekengebied in pixels; de breedte vult de container.',
            size: 'Visuele grootte van de tekst van de as, de legenda en de tooltip.',
            animation:
              'Intro-animatie, opnieuw afgespeeld telkens wanneer de gegevens veranderen: elk punt van links naar rechts vanuit zijn midden laten opkomen, infaden of geen.',
            animationDuration: 'Duur van de intro-animatie in milliseconden.',
            formatX:
              'Formatteert x-waarden op de as, in de tooltip en in de gegevenstabel; standaard gegroepeerd volgens de actieve landinstelling.',
            formatY:
              'Formatteert y-waarden op de as, in de tooltip en in de gegevenstabel; standaard gegroepeerd volgens de actieve landinstelling.',
            formatSize:
              'Formatteert belgroottes in de tooltip en in de gegevenstabel; standaard gegroepeerd volgens de actieve landinstelling.',
            pointClick:
              'Wordt geactiveerd wanneer op een punt wordt geklikt, of wanneer dit met Enter of spatiebalk wordt gekozen.',
            activePointChange:
              'Wordt geactiveerd wanneer het gemarkeerde punt via aanwijzer of toetsenbord verandert, met null zodra de markering is gewist.',
          },
          'line-chart': {
            stacked:
              'Legt elke reeks als gevuld vlak op de vorige, zodat de hoogte van de stapel hun totaal is.',
            ariaLabelledby:
              'Identificatoren van de elementen waarvan de tekst de component benoemt, zoals een kop, gebruikt in plaats van ariaLabel.',
            labels:
              'Naam van elk punt, één per waarde, als titel van de tooltip en de rij in de gegevenstabel; labelt ook de x-as tenzij xTicks is ingesteld.',
            series:
              'De reeksen die worden getekend, elk met een naam, één waarde per label (null laat een onderbreking) en een optionele kleur.',
            xValues:
              'Positie van elk punt langs de x-as, één per waarde in oplopende volgorde, zodat punten naar verhouding uit elkaar liggen; zonder waarde gelijkmatig per index verdeeld.',
            xTicks:
              'Gelabelde markeringen langs de x-as in plaats van de labels per punt, elk op zijn waarde op de x-schaal; ze hoeven niet samen te vallen met een punt. De as wordt breder om markeringen buiten de punten mee te nemen.',
            showAxisBreak:
              'Markeert de voet van een y-as die niet tot nul loopt met een onderbrekingsteken.',
            xLabelOrientation:
              'Hoe de labels van de x-as staan: horizontaal, onder 45 graden, onder 90 graden of automatisch, dat ze horizontaal houdt zolang ze passen en ze 45 en daarna 90 graden draait als het krap wordt.',
            visibleXSpan:
              'Breedte van het x-bereik dat tegelijk zichtbaar is, in de eenheden van xValues (of van indexen); langere gegevens openen op het nieuwste deel en schuiven met trackpad, Shift + scrollwiel, slepen of de pijltoetsen, waarbij de y-as zich aan de zichtbare punten aanpast. Knijpen op het trackpad of Ctrl + scrollwiel verbreedt of versmalt het venster.',
            curve: 'Hoe de lijn tussen punten buigt.',
            showArea:
              'Vult het vlak onder elke lijn met een lichte tint van de eigen kleur.',
            showPoints: 'Markeert elke waarde met een punt.',
            connectGaps:
              'Trekt elke lijn door over ontbrekende waarden in plaats van haar daar te onderbreken, zodat reeksen die op verschillende punten zijn gemeten elk één lijn blijven.',
            showGrid: 'Tekent horizontale rasterlijnen bij elke maatstreep van de y-as.',
            showLegend:
              'Toont een legenda onder de grafiek wanneer deze meer dan één reeks weergeeft.',
            yMin: 'Ondergrens van de y-as; afgeleid uit de gegevens indien niet ingesteld.',
            yMax: 'Bovengrens van de y-as; afgeleid uit de gegevens indien niet ingesteld.',
            maxYStep:
              'Grootste afstand tussen de markeringen op de y-as; een groter bereik krijgt meer markeringen in plaats van grotere afstanden.',
            height: 'Hoogte van het tekengebied in pixels; de breedte vult de container.',
            size: 'Visuele grootte van de tekst van de as, de legenda en de tooltip.',
            animation:
              'Intro-animatie, opnieuw afgespeeld telkens wanneer de gegevens veranderen: elke lijn tekenen, van links naar rechts onthullen, infaden, opkomen vanaf de basislijn of geen.',
            animationDuration: 'Duur van de intro-animatie in milliseconden.',
            formatValue:
              'Formatteert waarden op de as, in de tooltip en in de gegevenstabel; standaard gegroepeerd volgens de actieve landinstelling.',
            pointClick:
              'Wordt geactiveerd wanneer op een punt wordt geklikt, of wanneer dit met Enter of spatiebalk wordt gekozen.',
            activePointChange:
              'Wordt geactiveerd wanneer het gemarkeerde punt via aanwijzer of toetsenbord verandert, met null zodra de markering is gewist.',
            visibleRangeChange:
              'Wordt uitgezonden met het begin en einde van het zichtbare x-bereik wanneer een grafiek met venster verschuift. Wordt ook geactiveerd wanneer het venster wordt gezoomd.',
            referenceLines:
              'Gestippelde lijnen dwars over het tekengebied bij vaste waarden, zoals een doel of een gemiddelde, elk met een optioneel label en een optionele kleur; de y-as wordt breder om ze op te nemen, tenzij yMin of yMax ze afsnijdt.',
          },
          'pie-chart': {
            ariaLabelledby:
              'Identificatoren van de elementen waarvan de tekst de component benoemt, zoals een kop, gebruikt in plaats van ariaLabel.',
            data: 'De segmenten die met de klok mee vanaf twaalf uur worden getekend, elk met een label, een waarde en een optionele kleur.',
            variant: 'Een volle cirkel, of een ring met een lege binnenkant.',
            showLegend: 'Toont onder de grafiek een legenda met alle segmenten.',
            showPercentages:
              'Voegt het aandeel van elk segment in het totaal toe aan de legenda-invoer.',
            height:
              'Grootste diameter van de grafiek in pixels; deze krimpt om in een smallere container te passen.',
            size: 'Visuele grootte van de tekst van de legenda en de tooltip.',
            animation:
              'Intro-animatie, opnieuw afgespeeld telkens wanneer de gegevens veranderen: met de klok mee uitvegen, groeien vanuit het midden, infaden of geen.',
            animationDuration: 'Duur van de intro-animatie in milliseconden.',
            formatValue:
              'Formatteert waarden in de tooltip en in de gegevenstabel; standaard gegroepeerd volgens de actieve landinstelling.',
            sliceClick:
              'Wordt geactiveerd wanneer op een segment wordt geklikt, of wanneer dit met Enter of spatiebalk wordt gekozen.',
            activeSliceChange:
              'Wordt geactiveerd wanneer het gemarkeerde segment via aanwijzer of toetsenbord verandert, met null zodra de markering is gewist.',
            showTotal: 'Toont het totaal van alle segmenten in het midden van een ring.',
            totalLabel:
              'Bijschrift onder het totaal van een ring; standaard een gelokaliseerd „Totaal”.',
          },
          sparkline: {
            ariaLabelledby:
              'Identificatoren van de elementen waarvan de tekst de component benoemt, zoals een kop, gebruikt in plaats van ariaLabel.',
            data: 'De waarden om te tekenen, oudste eerst; null laat een gat.',
            variant:
              'Tekent de waarden als een lijn, een lijn boven een gevuld vlak, of staven.',
            curve:
              'Hoe een lijn of vlak tussen waarden buigt: recht, vloeiend of in treden.',
            markers:
              'Uitgelichte waarden: de nieuwste, de nieuwste samen met de hoogste en laagste, alle waarden, of geen. Een lijn of vlak markeert ze met een stip; bij staven worden de overige gedimd.',
            color: 'Elke CSS-kleur; standaard de eerste kleur van het grafiekpalet.',
            startAtZero:
              'Laat de schaal van een lijn of vlak bij nul beginnen, zodat de hoogte de werkelijke grootte van elke waarde toont in plaats van een close-up van hoe ze schommelen. Staven beginnen altijd bij nul.',
            showTooltip:
              'Toont de waarde onder de aanwijzer in een tooltip, bij aanwijzen of terwijl een vinger erlangs schuift.',
            height: 'Hoogte in pixels; de breedte vult de container.',
            animation:
              'Intro-animatie, opnieuw afgespeeld zodra de gegevens veranderen: de lijn tekenen of de staven laten groeien, invloeien, of geen.',
            animationDuration: 'Duur van de intro-animatie in milliseconden.',
            formatValue:
              'Maakt de waarden in de tooltip op, en die aan hulptechnologie worden voorgelezen; standaard gegroepeerd volgens de actieve taal.',
          },
          stat: {
            label: 'Naam van het cijfer, erboven getoond.',
            value: 'Het cijfer voor de huidige periode.',
            previousValue:
              'Het cijfer voor de vorige periode; de verandering ten opzichte daarvan staat onder de waarde.',
            changeFormat:
              'Toont de verandering als aandeel van de vorige waarde of als verschil; een verandering vanaf nul toont altijd het verschil.',
            invertTone:
              'Beschouwt een stijging als slecht en een daling als goed, zoals bij kosten, en wisselt de positieve en negatieve toon om.',
            caption: 'Tekst na de verandering, zoals "t.o.v. vorige maand".',
            sparkline:
              'Waarden voor een sparkline onder het cijfer, oudste eerst; null laat een gat.',
            sparklineVariant:
              'Tekent de sparkline als een lijn, een lijn boven een gevuld vlak, of staven.',
            variant:
              'Een tegel met rand, een subtiele vulling of geen vlak, om in een kaart te plaatsen.',
            size: 'Visuele grootte van de tekst, de tussenruimte en de sparkline.',
            formatValue:
              'Maakt de waarde, een absolute verandering en de waarden van de sparkline op; standaard gegroepeerd voor de actieve taal.',
          },
          gauge: {
            ariaLabelledby:
              'Identificatoren van de elementen waarvan de tekst de component benoemt, zoals een kop, gebruikt in plaats van ariaLabel.',
            value:
              'De te tonen waarde; een waarde buiten de schaal vult de boog tot het dichtstbijzijnde uiteinde.',
            min: 'Begin van de schaal, aan het linkeruiteinde van de boog.',
            max: 'Einde van de schaal, aan het rechteruiteinde van de boog.',
            bands:
              'Delen van de schaal, getekend in een ring rond de boog, elk met een begin, een einde en een optioneel label en kleur; een waarde op de grens van twee banden valt in de latere.',
            caption:
              'Tekst onder de waarde; standaard het label van de band waarin de waarde valt.',
            color:
              'Elke CSS-kleur voor de boog; standaard de kleur van de band waarin de waarde valt, of de eerste kleur van het grafiekpalet.',
            showLimits: 'Toont het minimum en maximum onder de uiteinden van de boog.',
            width:
              'Grootste breedte van de meter in pixels; hij krimpt om in een smallere container te passen.',
            size: 'Visuele grootte van het bijschrift en de grenswaarden.',
            animation:
              'Intro-animatie, opnieuw afgespeeld bij elke wijziging van de animatie-instellingen: de boog tot de waarde vullen, invagen of geen. Beide laten de boog ook vloeiend naar elke nieuwe waarde gaan.',
            animationDuration:
              'Duur van de intro-animatie, en van de overgang naar een nieuwe waarde, in milliseconden.',
            formatValue:
              'Maakt de waarde, de grenswaarden en de voorgelezen waarden op; standaard gegroepeerd voor de actieve taal.',
          },
          timeline: {
            items: 'De weer te geven gebeurtenissen, op volgorde.',
            orientation: 'Richting waarin de tijdlijn loopt.',
            align:
              'Plaatsing van de inhoud ten opzichte van de lijn; alternate geldt alleen voor verticale tijdlijnen.',
            size: 'Visuele grootte van de tijdlijn.',
          },
          toast: {
            size: 'Visuele grootte toegepast op elke toast in de stapel.',
            position: 'Hoek of rand van de viewport waaraan de toaststapel is vastgezet.',
            dismissible: 'Toon een sluitknop op elke toast.',
            'ToastService.show':
              'Toont een toast en geeft het id ervan terug. Het bericht en de titel accepteren een gewone tekenreeks of nadruksegmenten. Een actie voegt een knop toe die de toast ook sluit.',
            'ToastService.success': 'Toont een succes-toast en geeft het id ervan terug.',
            'ToastService.error': 'Toont een fout-toast en geeft het id ervan terug.',
            'ToastService.warning':
              'Toont een waarschuwings-toast en geeft het id ervan terug.',
            'ToastService.info': 'Toont een info-toast en geeft het id ervan terug.',
            'ToastService.dismiss':
              'Verwijdert de toast met het opgegeven id, als die nog zichtbaar is.',
            'ToastService.clear': 'Verwijdert elke toast die nu zichtbaar is.',
            'ToastService.pause':
              'Schort elke aftelling voor automatisch sluiten op en behoudt de resterende tijd van elke toast.',
            'ToastService.resume':
              'Hervat de aftellingen die door pause zijn opgeschort.',
          },
          input: {
            ariaLabelledby:
              'Identificatoren van de elementen waarvan de tekst het veld benoemt, zoals een label buiten de component, doorgegeven aan het native aria-labelledby-attribuut.',
            changed:
              'Wordt geactiveerd met de nieuwe waarde telkens wanneer deze verandert.',
            spellcheck:
              'Waarde voor het native spellcheck-attribuut, zonder instelling geldt de standaard van de browser.',
            keepIcon:
              'Houdt het voorloopicoon zichtbaar terwijl het veld een waarde heeft; met false verschijnt het icoon alleen samen met de placeholder.',
            role: 'ARIA-rol toegepast op het native invoerveld, bijv. combobox voor een typeahead-host.',
            ariaExpanded:
              'Uitgeklapte status van een bestuurde popup, doorgegeven als aria-expanded.',
            ariaControls:
              'id van het popup-element dat het veld bestuurt, doorgegeven als aria-controls.',
            ariaActivedescendant:
              'id van de actieve optie in de bestuurde popup, doorgegeven als aria-activedescendant.',
            ariaAutocomplete:
              'Hint voor het autoaanvulgedrag, doorgegeven als aria-autocomplete.',
            labelIcon:
              'Optionele icooncomponent die vóór de labeltekst wordt weergegeven.',
            label: 'Tekstlabel weergegeven boven het veld.',
            type: 'Native invoertype (password voegt een ingebouwde tonen/verbergen-schakelaar toe).',
            placeholder: 'Plaatsaanduiding die wordt getoond terwijl het veld leeg is.',
            typedPlaceholder:
              'Hints die teken voor teken met een knipperende cursor in het lege veld worden getypt, elk in een lus vervangen door de volgende; bij beperkte beweging wisselen ze in hun geheel. Vervangt placeholder zolang ingesteld.',
            size: 'Visuele grootte van het veld.',
            hint: 'Hulptekst onder het veld, verborgen terwijl een fout wordt getoond.',
            errorMsg:
              'Foutmelding onder het veld, die de hint vervangt en het veld als ongeldig markeert.',
            disabled: 'Schakelt het veld uit.',
            readonly: 'Maakt het veld alleen-lezen.',
            required: 'Markeert het veld als verplicht.',
            optional:
              'Voegt na het label een gedempte notitie “(optioneel)” toe, tenzij ook required is ingesteld.',
            autocomplete: 'Waarde voor het native autocomplete-attribuut.',
            list: 'id van een <datalist> om te koppelen voor native suggesties.',
            autofocus: 'Focust het veld eenmaal, nadat het voor het eerst is gerenderd.',
            showPasswordToggle:
              'Toont de zichtbaarheidsschakelaar voor wachtwoordvelden.',
            clearable: 'Toont een wisknop terwijl het veld een waarde heeft.',
            id: 'id toegepast op de native input en het label for, automatisch gegenereerd indien weggelaten.',
            value: 'Huidige veldwaarde, in twee richtingen te binden via [(value)].',
            blurred: 'Wordt geactiveerd wanneer het veld de focus verliest.',
            focused: 'Wordt geactiveerd wanneer het veld de focus krijgt.',
            clear: 'Wist de huidige waarde en herstelt de focus op het veld.',
            focus: 'Verplaatst de toetsenbordfocus naar het onderliggende native veld.',
            togglePasswordVisibility:
              'Wisselt de wachtwoordzichtbaarheid voor type="password"-velden.',
            icon: 'Voorloopicooncomponent weergegeven vóór de tekst.',
            maxLength: 'Maximaal aantal tekens dat het invoerveld accepteert.',
            minLength:
              'Minimaal aantal tekens, doorgegeven als het native minlength-attribuut.',
          },
          'number-input': {
            allowNegative:
              'Of negatieve waarden zijn toegestaan; bij false is de ondergrens 0.',
            ariaLabelledby:
              'Identificatoren van de elementen waarvan de tekst het veld benoemt, zoals een label buiten de component, doorgegeven aan het native aria-labelledby-attribuut.',
            labelIcon:
              'Optionele icooncomponent die vóór de labeltekst wordt weergegeven.',
            label: 'Tekstlabel weergegeven boven het veld.',
            placeholder: 'Plaatsaanduiding die wordt getoond terwijl het veld leeg is.',
            size: 'Visuele grootte van het veld.',
            hint: 'Hulptekst onder het veld, verborgen terwijl een fout wordt getoond.',
            errorMsg:
              'Foutmelding onder het veld, die de hint vervangt en het veld als ongeldig markeert.',
            disabled: 'Schakelt het veld uit.',
            readonly: 'Maakt het veld alleen-lezen.',
            required: 'Markeert het veld als verplicht.',
            optional:
              'Voegt na het label een gedempte notitie “(optioneel)” toe, tenzij ook required is ingesteld.',
            min: 'Minimumwaarde; getypte waarden worden er bij verlies van focus naartoe begrensd.',
            max: 'Maximumwaarde; getypte waarden worden er bij verlies van focus naartoe begrensd.',
            step: 'Bedrag dat elke stap met de pijltoetsen optelt of aftrekt.',
            decimals:
              'Vast aantal decimalen, zoals 2 voor 4.50; getypte waarden worden er bij verlies van focus op afgerond.',
            maxDigits:
              'Beperkt hoeveel tekens het veld accepteert en hoe breed het wordt weergegeven; zes tekens als niets is ingesteld.',
            id: 'id toegepast op de native input en het label for, automatisch gegenereerd indien weggelaten.',
            value:
              'Huidige veldwaarde; null wanneer leeg, in twee richtingen te binden via [(value)].',
            changed:
              'Wordt geactiveerd met de nieuwe waarde telkens wanneer deze verandert.',
            focused: 'Wordt geactiveerd wanneer het veld de focus krijgt.',
            blurred: 'Wordt geactiveerd wanneer het veld de focus verliest.',
            focus: 'Verplaatst de toetsenbordfocus naar het onderliggende native veld.',
          },
          accordion: {
            size: 'Visuele grootte van de accordeon; elk item erft deze.',
            multi: 'Staat toe dat meerdere items tegelijk uitgevouwen blijven.',
            headingLevel:
              'Kopniveau (1-6) toegepast op elke itemkoptekst, zodat het accordeon in de paginastructuur past.',
            highlightExpanded:
              'Kleurt de header van een open item en zet het label, pictogram en de chevron in de merkkleur, zodat het opvalt tussen de gesloten items.',
            expandedValues:
              'Waarden van de uitgeklapte items, in twee richtingen te binden via [(expandedValues)]; door het in te stellen zijn items vanaf het begin open. Zonder multi blijft alleen de eerste in documentvolgorde open.',
          },
          alert: {
            dismissible:
              'Toont een sluitknop waarmee de gebruiker de melding kan sluiten.',
            variant:
              'Semantisch kleurenschema dat het icoon en palet van de melding aanstuurt.',
            visible:
              'Of de melding wordt getoond, in twee richtingen te binden via [(visible)].',
            dismissed:
              'Wordt geactiveerd wanneer de gebruiker de melding via de sluitknop sluit.',
            dismiss: 'Verbergt de melding en zendt de dismissed-gebeurtenis uit.',
            size: 'Schaalt de tekst, het icoon en de tussenruimte samen.',
            icon: 'Overschrijft het standaardstatusicoon van de variant met een willekeurige icooncomponent.',
            live: 'Hoe hulptechnologie de melding aankondigt: auto onderbreekt bij error en warning en wacht bij de rest op zijn beurt, assertive of polite past een van beide toe op elke variant, en off kondigt niets aan, voor statische paginatekst.',
          },
          avatar: {
            src: 'Afbeeldings-URL om te tonen; valt terug op initialen, daarna een generiek gebruikersicoon.',
            alt: 'Alternatieve tekst voor de avatarafbeelding.',
            initials:
              'Initialen die worden getoond wanneer geen afbeeldingsbron is opgegeven.',
            size: 'Diameterinstelling voor de avatar.',
            shape: 'Contour van de avatar: rond of afgerond-vierkant.',
          },
          badge: {
            variant: 'Semantisch kleurenschema van de badge.',
            size: 'Visuele grootte van de badge.',
            shape:
              'Buitenste vorm van de badge (pill sluit aan op de inhoud, pin wordt weergegeven als een cirkel voor enkele tekens).',
            uppercase: 'Toont de inhoud volledig in hoofdletters.',
          },
          button: {
            variant: 'Visuele stijl van de knop, die de kleur en nadruk aanstuurt.',
            size: 'Visuele grootte van de knop.',
            type: 'Native type-attribuut toegepast op het onderliggende knopelement.',
            disabled: 'Schakelt de knop uit en onderdrukt klikgebeurtenissen.',
            loading:
              'Verwisselt het label voor een spinner met behoud van de gerenderde breedte.',
            fullWidth: 'Rekt de knop uit om de breedte van zijn container te vullen.',
            align:
              'Lijnt de inhoud uit binnen een knop die breder is dan de inhoud, zoals een knop over de volledige breedte. Begin en eind volgen de tekstrichting.',
            uppercase: 'Toont het label volledig in hoofdletters.',
            ariaLabel:
              'Toegankelijk label voor de knop wanneer de inhoud niet beschrijvend genoeg is.',
            ariaCurrent:
              'Waarde voor het native aria-current-attribuut, dat de knop markeert als het huidige item in een set.',
            clicked:
              'Wordt geactiveerd wanneer de knop wordt geactiveerd, onderdrukt terwijl uitgeschakeld of ladend.',
            icon: 'Optionele icooncomponent weergegeven links van het label.',
            ariaLabelledby:
              'Identificatoren van de elementen waarvan de tekst de knop benoemt, doorgegeven aan het native aria-labelledby-attribuut.',
            ariaDescribedby:
              'Identificatoren van de elementen die de knop beschrijven, zoals een hint, doorgegeven aan het native aria-describedby-attribuut.',
            ariaExpanded:
              'Of de inhoud die de knop toont en verbergt open is, doorgegeven aan het native aria-expanded-attribuut.',
            ariaControls:
              'Id van het element dat de knop toont, verbergt of anderszins bestuurt, doorgegeven aan het native aria-controls-attribuut.',
            focus: 'Verplaatst de toetsenbordfocus naar de onderliggende native knop.',
          },
          'button-link': {
            variant: 'Visuele stijl van de link, die de kleur en nadruk aanstuurt.',
            size: 'Visuele grootte van de link.',
            disabled:
              'Markeert de link als niet beschikbaar met aria-disabled, haalt hem uit de tabvolgorde en blokkeert de navigatie.',
            fullWidth: 'Rekt de link uit om de breedte van zijn container te vullen.',
            align:
              'Lijnt de inhoud uit binnen een link die breder is dan de inhoud, zoals een link over de volledige breedte. Begin en eind volgen de tekstrichting.',
            uppercase: 'Toont het label volledig in hoofdletters.',
            icon: 'Optionele icooncomponent weergegeven vóór het label.',
          },
          card: {
            variant: 'Visuele stijl van het kaartoppervlak.',
            padding: 'Opvullingsinstelling toegepast op het inhoudsgebied van de kaart.',
            headerAlign: 'Horizontale uitlijning van de koptekstinhoud.',
            fullWidth: 'Rekt de kaart uit om de beschikbare breedte te vullen.',
            headerDivider: 'Toont een scheiding tussen de koptekst en de body.',
          },
          checkbox: {
            ariaLabelledby:
              'Identificatoren van de elementen waarvan de tekst het veld benoemt, zoals een label buiten de component, doorgegeven aan het native aria-labelledby-attribuut.',
            truncate:
              'Kort een te lang label af en toont de volledige tekst in een tooltip.',
            ariaLabel:
              'Toegankelijke naam voor de checkbox wanneer geen zichtbaar label wordt weergegeven.',
            checked:
              'Huidige aangevinkte toestand, in twee richtingen te binden via [(checked)].',
            count: 'Aanvullende waarde die gedimd direct na het label wordt getoond.',
            disabled: 'Schakelt de checkbox uit.',
            readonly:
              'Houdt het besturingselement focusbaar en aangekondigd, maar blokkeert wijzigingen, anders dan disabled.',
            errorMsg:
              'Foutmelding onder het veld, die de hint vervangt en het veld als ongeldig markeert.',
            hint: 'Hulptekst onder het veld, verborgen terwijl een fout wordt getoond.',
            id: 'id toegepast op de native input en het label for, automatisch gegenereerd indien weggelaten.',
            indeterminate: 'Geeft de checkbox visueel weer in een onbepaalde toestand.',
            label: 'Tekstlabel weergegeven naast de checkbox.',
            required: 'Markeert de checkbox als verplicht.',
            size: 'Visuele grootte van de checkbox.',
            changed:
              'Wordt geactiveerd met de nieuwe aangevinkte toestand telkens wanneer de gebruiker de checkbox omschakelt.',
          },
          'code-input': {
            changed:
              'Wordt geactiveerd met de nieuwe waarde telkens wanneer deze verandert.',
            disabled: 'Schakelt elke cijfercel uit.',
            errorMsg:
              'Foutmelding onder het veld, die de hint vervangt en het veld als ongeldig markeert.',
            hint: 'Hulptekst onder het veld, verborgen terwijl een fout wordt getoond.',
            id: 'id toegepast op de cijfercellen en het label for, automatisch gegenereerd indien weggelaten.',
            labelIcon:
              'Optionele icooncomponent die vóór de labeltekst wordt weergegeven.',
            label: 'Tekstlabel weergegeven boven het veld.',
            ariaLabelledby:
              'Identificatoren van de elementen waarvan de tekst het veld benoemt, zoals een label buiten de component, doorgegeven aan het native aria-labelledby-attribuut.',
            length: 'Aantal cijfercellen waaruit de code bestaat.',
            placeholder: 'Plaatsaanduidingstekst verspreid over één teken per cel.',
            readonly: 'Maakt het veld alleen-lezen.',
            required: 'Markeert het veld als verplicht.',
            optional:
              'Voegt na het label een gedempte notitie “(optioneel)” toe, tenzij ook required is ingesteld.',
            size: 'Visuele grootte van elke cijfercel.',
            value: 'Huidige codewaarde, in twee richtingen te binden via [(value)].',
            completed:
              'Wordt geactiveerd met de volledige code zodra elk cijfer is ingevoerd.',
            focus:
              'Verplaatst de toetsenbordfocus naar het volgende lege cijfer (of het laatste wanneer vol).',
            allowAllChars:
              'Sta elk teken zonder witruimte toe; wanneer uit worden alleen cijfers geaccepteerd.',
          },
          'color-picker': {
            compact:
              'Toont de trigger als een kaal kleurvlak, zonder waarde en zonder wisknop.',
            ariaLabelledby:
              'Identificatoren van de elementen waarvan de tekst het veld benoemt, zoals een label buiten de component, doorgegeven aan het native aria-labelledby-attribuut.',
            disabled: 'Schakelt het veld uit.',
            errorMsg:
              'Foutmelding onder het veld, die de hint vervangt en het veld als ongeldig markeert.',
            format: 'Uitvoerformaat van de uitgezonden kleurwaarde (hex, rgb of hsl).',
            hint: 'Hulptekst onder het veld, verborgen terwijl een fout wordt getoond.',
            id: 'id toegepast op de trigger en het label for, automatisch gegenereerd indien weggelaten.',
            labelIcon:
              'Optionele icooncomponent die vóór de labeltekst wordt weergegeven.',
            label: 'Tekstlabel weergegeven boven het veld.',
            placeholder:
              'Plaatsaanduiding getoond op de trigger terwijl geen kleur is geselecteerd.',
            presets:
              'Vooraf ingestelde stalen getoond onderaan de popover; geef een lege array door om ze te verbergen.',
            readonly: 'Maakt het veld alleen-lezen, waardoor de popover niet opent.',
            required: 'Markeert het veld als verplicht.',
            optional:
              'Voegt na het label een gedempte notitie “(optioneel)” toe, tenzij ook required is ingesteld.',
            showAlpha: 'Toont de alphaschuif en neemt alpha op in de uitgezonden waarde.',
            clearable: 'Of de wisknop wordt getoond wanneer er een waarde is ingesteld.',
            size: 'Visuele grootte van de kiezertrigger.',
            value: 'Huidige kleurtekst, in twee richtingen te binden via [(value)].',
            changed:
              'Wordt geactiveerd met de nieuwe kleurtekst telkens wanneer de selectie verandert.',
            cycleInputMode:
              'Wisselt de invoerrij van de popover tussen hex-tekst en RGB-kanalen.',
            hasEyeDropper: 'Geeft terug of de browser de EyeDropper-API ondersteunt.',
            onHexInput:
              'Past de getypte hex-tekst toe op de huidige kleur terwijl de gebruiker bewerkt.',
            onPopoverCloseRequested:
              'Sluit de popover wanneer de gebruiker buiten de kiezer klikt.',
          },
          'copy-button': {
            ariaLabel:
              'Toegankelijke naam van de knop, die terugvalt op de vertaling van de actieve taal indien niet ingesteld.',
            size: 'Visuele grootte van de knop.',
            value:
              'Tekst die naar het klembord wordt geschreven wanneer de knop wordt ingedrukt.',
          },
          divider: {
            label: 'Optioneel gecentreerd label weergegeven binnen de scheidingslijn.',
            orientation: 'Oriëntatie waarin de scheidingslijn loopt.',
            thick: 'Geeft een zwaardere lijn weer.',
          },
          'eagami-wordmark': {
            variant:
              'Inhoudsvariant: default is het kale woordmerk, byline voegt de designed-by-regel toe, tagline voegt de tagline toe.',
            layout: 'Schikt het woordmerk gestapeld over regels of inline op één regel.',
            size: 'Lettergrootte in px van de merktekst, of inherit om de omringende tekst te volgen; de rest van het woordmerk schaalt daarvan.',
            linked:
              'Toont het woordmerk als link naar eagami.com; schakel uit om het in een eigen link of statische context in te bedden.',
          },
          'empty-state': {
            title: 'Koptekst weergegeven boven de beschrijving.',
            description: 'Ondersteunende tekst weergegeven onder de titel.',
            size: 'Visuele grootte van het lege-toestandsblok.',
            headingLevel:
              'Kopniveau gebruikt voor de titel zodat deze past in de omliggende documentstructuur.',
            bordered: 'Geeft een stippelkader rond het blok weer.',
            icon: 'Optionele icooncomponent weergegeven in het mediagebied boven de titel.',
          },
          paginator: {
            groupThousands:
              "Groepeert duizendtallen met komma's in het bereik en de paginanummers.",
            size: 'Visuele grootte van de paginering en de bediening.',
            align:
              'Horizontale uitlijning van de pagineringsbediening binnen hun container.',
            disabled: 'Schakelt alle pagineringsbediening uit.',
            page: 'Huidig paginanummer, in twee richtingen te binden via [(page)].',
            pageSize:
              'Aantal items getoond per pagina, in twee richtingen te binden via [(pageSize)].',
            pageSizeOptions:
              'Selecteerbare paginagroottes aangeboden in de paginagrootteselector.',
            showPageSizeSelector: 'Toont de paginagrootteselector.',
            showRangeLabel: 'Toont het label dat het zichtbare itembereik beschrijft.',
            totalItems: 'Totaal aantal items gebruikt om het paginaaantal te berekenen.',
            changed:
              'Wordt geactiveerd wanneer de gebruiker de huidige pagina of de paginagrootte wijzigt.',
            goToPage:
              'Navigeert naar de gegeven pagina, afgekapt binnen het geldige bereik.',
            nextPage: 'Navigeert naar de volgende pagina als die bestaat.',
            prevPage: 'Navigeert naar de vorige pagina als die bestaat.',
            showAllOption:
              'Biedt na de opties de paginagrootte “Alle” aan en stuurt bij keuze PAGE_SIZE_ALL als paginagrootte uit.',
            pageSizeLabel:
              'Wat de paginagroottekiezer telt: het vertaalde label “Rijen”, “Items”, “Resultaten”, “Producten”, “Records”, “Vermeldingen”, “Berichten”, “Artikelen” of “Maanden” per pagina.',
          },
          'progress-bar': {
            variant: 'Kleurvariant van de balk.',
            size: 'Visuele dikte van de balk.',
            value: 'Huidige voortgangswaarde.',
            max: 'Waarde waarbij de balk vol is.',
            buffer:
              'Gebufferde positie vóór de waarde, weergegeven in een blekere tint van de vulkleur.',
            showPercentage: 'Toont het huidige percentage naast de balk.',
            indeterminate:
              'Geeft een herhalende animatie weer voor voortgang van onbekende duur.',
            label: 'Tekstlabel weergegeven boven de balk.',
          },
          radio: {
            disabled: 'Schakelt deze optie uit.',
            id: 'id toegepast op de native radio-input en het label for, automatisch gegenereerd indien weggelaten.',
            label: 'Tekstlabel weergegeven naast de radio.',
            value:
              'Waarde die deze optie bijdraagt aan zijn bovenliggende groep wanneer geselecteerd.',
          },
          'range-slider': {
            ariaLabelHigh:
              'Toegankelijk label voor de hoge (eind)schuif, dat terugvalt op het veldlabel indien weggelaten.',
            ariaLabelledby:
              'Identificatoren van de elementen waarvan de tekst het veld benoemt, zoals een label buiten de component, doorgegeven aan het native aria-labelledby-attribuut.',
            ariaLabelLow:
              'Toegankelijk label voor de lage (begin)schuif, dat terugvalt op het veldlabel indien weggelaten.',
            disabled: 'Schakelt de slider uit.',
            readonly:
              'Houdt het besturingselement focusbaar en aangekondigd, maar blokkeert wijzigingen, anders dan disabled.',
            errorMsg:
              'Foutmelding onder de slider, die de hint vervangt en het veld als ongeldig markeert.',
            formatValue:
              'Opmaakfunctie toegepast op elke waarde voordat deze wordt getoond.',
            hint: 'Hulptekst onder de slider, verborgen terwijl een fout wordt getoond.',
            id: 'id toegepast op de slider, automatisch gegenereerd indien weggelaten.',
            labelIcon:
              'Optionele icooncomponent die vóór de labeltekst wordt weergegeven.',
            label: 'Tekstlabel weergegeven boven de slider.',
            max: 'Hoogste waarde die elke schuif kan bereiken.',
            min: 'Laagste waarde die elke schuif kan bereiken.',
            required: 'Markeert het veld als verplicht.',
            optional:
              'Voegt na het label een gedempte notitie “(optioneel)” toe, tenzij ook required is ingesteld.',
            showMinMaxLabels:
              'Toont de min- en max-grenzen aan de uiteinden van de baan.',
            showValue: 'Toont de huidige lage en hoge waarden naast de slider.',
            size: 'Visuele grootte van de baan en de schuiven.',
            step: 'Increment waarop elke schuif vastklikt bij verplaatsing.',
            value:
              'Huidige [low, high]-bereiktupel, in twee richtingen te binden via [(value)].',
            changed:
              'Wordt geactiveerd met de nieuwe [low, high]-tupel telkens wanneer een schuif beweegt.',
            commitThumb:
              'Klikt een schuif vast op de dichtstbijzijnde stap, kapt deze af binnen de grenzen en beperkt deze door de tegenovergestelde schuif.',
            groupThousands:
              'Groepeert weergegeven waarden met duizendtalscheidingstekens, genegeerd wanneer een aangepaste formatValue is opgegeven.',
            formatDisplay:
              'Maakt een waarde op voor weergave, met duizendtalgroepering tenzij een aangepaste formatValue-functie is ingesteld.',
          },
          rating: {
            allowHalf:
              'Staat granulariteit van halve sterren toe, waardoor de waarde in stappen van 0,5 kan bewegen.',
            changed:
              'Wordt geactiveerd met de nieuwe waarde telkens wanneer deze verandert.',
            clearable:
              'Door op de huidige waarde te klikken wordt de beoordeling teruggezet naar 0.',
            disabled: 'Schakelt de beoordeling uit.',
            errorMsg:
              'Foutmelding onder de beoordeling, die de hint vervangt en deze als ongeldig markeert.',
            halfIcon:
              'Standalone componentklasse weergegeven voor halve posities wanneer allowHalf waar is.',
            hint: 'Hulptekst onder de beoordeling, verborgen terwijl een fout wordt getoond.',
            icon: 'Standalone componentklasse weergegeven voor lege en volle posities.',
            id: 'id toegepast op de beoordeling en het label ervan, automatisch gegenereerd indien weggelaten.',
            labelIcon:
              'Optionele icooncomponent die vóór de labeltekst wordt weergegeven.',
            label: 'Tekstlabel weergegeven boven de beoordeling.',
            ariaLabelledby:
              'Identificatoren van de elementen waarvan de tekst het veld benoemt, zoals een label buiten de component, doorgegeven aan het native aria-labelledby-attribuut.',
            max: 'Hoogste beoordelingswaarde en het aantal weergegeven sterren.',
            min: 'Laagste beoordelingswaarde die de gebruiker kan selecteren.',
            readonly:
              'Geeft de beoordeling alleen ter weergave weer, en negeert klikken en toetsenbordinvoer.',
            required: 'Markeert de beoordeling als verplicht.',
            optional:
              'Voegt na het label een gedempte notitie “(optioneel)” toe, tenzij ook required is ingesteld.',
            size: 'Visuele grootte van de beoordeling.',
            value:
              'Huidige beoordelingswaarde, in twee richtingen te binden via [(value)].',
            hoverChanged:
              'Wordt geactiveerd met de voorbeeldwaarde tijdens hoveren, en null wanneer de cursor vertrekt.',
            iconForState:
              'Geeft de componentklasse terug om te instantiëren voor een gegeven stertoestand.',
            stateFor:
              'Bepaalt de weergavetoestand (leeg, half of vol) voor een sterpositie.',
          },
          skeleton: {
            animated:
              'Speelt de pulserende glinsteranimatie af, automatisch onderdrukt wanneer de gebruiker gereduceerde beweging verkiest.',
            height:
              'Expliciete CSS-hoogte toegepast op de plaatshouder, standaard de intrinsieke grootte van de vorm indien weggelaten.',
            variant:
              'Voorinstelling van de plaatshouder: tekstregel, cirkel of rechthoek.',
            width:
              'Expliciete CSS-breedte toegepast op de plaatshouder, standaard de intrinsieke grootte van de vorm indien weggelaten.',
          },
          slider: {
            ariaLabel:
              'Toegankelijk label toegepast wanneer geen zichtbaar label wordt weergegeven.',
            ariaLabelledby:
              'Identificatoren van de elementen waarvan de tekst het veld benoemt, zoals een label buiten de component, doorgegeven aan het native aria-labelledby-attribuut.',
            disabled: 'Schakelt de slider uit.',
            readonly:
              'Houdt het besturingselement focusbaar en aangekondigd, maar blokkeert wijzigingen, anders dan disabled.',
            errorMsg:
              'Foutmelding onder de slider, die de hint vervangt en het veld als ongeldig markeert.',
            formatValue:
              'Opmaakfunctie die de numerieke waarde omzet in de weergegeven tekst.',
            hint: 'Hulptekst onder de slider, verborgen terwijl een fout wordt getoond.',
            labelIcon:
              'Optionele icooncomponent die vóór de labeltekst wordt weergegeven.',
            id: 'id toegepast op de slider en het label ervan, automatisch gegenereerd indien weggelaten.',
            label: 'Tekstlabel weergegeven boven de slider.',
            max: 'Hoogste waarde die de slider kan bereiken.',
            min: 'Laagste waarde die de slider kan bereiken.',
            required: 'Markeert de slider als verplicht.',
            optional:
              'Voegt na het label een gedempte notitie “(optioneel)” toe, tenzij ook required is ingesteld.',
            showMinMaxLabels: 'Toont de min- en max-grenzen onder de baan.',
            snapValues:
              'Waarden waarop de knop tijdens het slepen vastklikt; elk wordt als een streepje op de baan getekend.',
            showValue: 'Toont de huidige waarde naast het label.',
            size: 'Visuele grootte van de baan en de schuif van de slider.',
            step: 'Increment waarop de waarde vastklikt naarmate de slider beweegt.',
            value: 'Huidige sliderwaarde, in twee richtingen te binden via [(value)].',
            changed:
              'Wordt geactiveerd met de nieuwe vastgeklikte waarde telkens wanneer de slider beweegt.',
            groupThousands:
              'Groepeert weergegeven waarden met duizendtalscheidingstekens, genegeerd wanneer een aangepaste formatValue is opgegeven.',
            formatDisplay:
              'Maakt een waarde op voor weergave, met duizendtalgroepering tenzij een aangepaste formatValue-functie is ingesteld.',
          },
          spinner: {
            label:
              'Toegankelijk label aangekondigd aan hulptechnologie, dat terugvalt op de vertaling van de actieve taal indien niet ingesteld. Een lege tekenreeks toont alleen de cirkel.',
            size: 'Visuele grootte van de spinner.',
          },
          switch: {
            ariaLabel:
              'Toegankelijk label voor de switch wanneer geen zichtbaar label wordt weergegeven.',
            ariaLabelledby:
              'Identificatoren van de elementen waarvan de tekst het veld benoemt, zoals een label buiten de component, doorgegeven aan het native aria-labelledby-attribuut.',
            checked:
              'Huidige aan/uit-toestand, in twee richtingen te binden via [(checked)].',
            disabled: 'Schakelt de switch uit en blokkeert omschakelen.',
            readonly:
              'Houdt het besturingselement focusbaar en aangekondigd, maar blokkeert wijzigingen, anders dan disabled.',
            errorMsg:
              'Foutmelding onder de switch, die de hint vervangt en het veld als ongeldig markeert.',
            hint: 'Hulptekst onder de switch, verborgen terwijl een fout wordt getoond.',
            id: 'id toegepast op de onderliggende checkbox en het label for, automatisch gegenereerd indien weggelaten.',
            label: 'Tekstlabel weergegeven naast de switch.',
            required: 'Markeert de switch als verplicht.',
            size: 'Visuele grootte van de switch.',
            variant: 'Statustint voor de baan, getint wanneer uit en vol wanneer aan.',
            onIcon:
              'Optionele icooncomponent die in de schuif wordt getekend terwijl de switch aan staat.',
            offIcon:
              'Optionele icooncomponent die in de schuif wordt getekend terwijl de switch uit staat.',
            changed:
              'Wordt geactiveerd met de nieuwe aangevinkte toestand telkens wanneer de gebruiker de switch omschakelt.',
          },
          tag: {
            color:
              'Vulkleur, die de chip kleurt in plaats van de variant. Op zichzelf moet het een hexwaarde zijn, waaruit de tag de best leesbare tekstkleur kiest; samen met ink accepteert het elke CSS-kleur, zoals een thema-afhankelijke var(--my-token).',
            ink: 'Tekstkleur als willekeurige CSS-kleur, die de tekstkleur overschrijft die de tag voor color zou kiezen. Hiermee mag color een waarde zijn die de tag niet kan meten, en ligt het contrast tussen beide bij de aanroeper.',
            variant: 'Semantisch kleurenschema van de tag.',
            size: 'Visuele grootte van de tag.',
            icon: 'Optionele icooncomponent die vóór de labeltekst wordt weergegeven.',
            maxWidth:
              'Maximale breedte van de tag als CSS-lengte; een langer label wordt afgekapt. Ook instelbaar als --ea-tag-max-width.',
            tooltip:
              'Waar een door maxWidth afgekapt label zijn volledige tekst toont: boven of onder de tag, of none om het te onderdrukken.',
            removable:
              'Geeft een verwijderknop weer die removed uitzendt wanneer geactiveerd.',
            disabled: 'Schakelt de tag en de verwijderknop uit.',
            uppercase: 'Toont het label volledig in hoofdletters.',
            removeLabel:
              'Toegankelijk label voor de verwijderknop, dat terugvalt op de actieve taal.',
            removeTabbable:
              'Of de verwijderknop een tabstop is; zet dit op false binnen een samengestelde widget die zelf de toetsenbordnavigatie regelt.',
            removed:
              'Wordt geactiveerd wanneer de gebruiker de verwijderknop op een verwijderbare tag activeert.',
          },
          textarea: {
            ariaLabelledby:
              'Identificatoren van de elementen waarvan de tekst het veld benoemt, zoals een label buiten de component, doorgegeven aan het native aria-labelledby-attribuut.',
            changed:
              'Wordt geactiveerd met de nieuwe waarde telkens wanneer deze verandert.',
            disabled: 'Schakelt het veld uit.',
            errorMsg:
              'Foutmelding onder het veld, die de hint vervangt en het veld als ongeldig markeert.',
            hint: 'Hulptekst onder het veld, verborgen terwijl een fout wordt getoond.',
            id: 'id toegepast op de native textarea en het label for, automatisch gegenereerd indien weggelaten.',
            labelIcon:
              'Optionele icooncomponent die vóór de labeltekst wordt weergegeven.',
            label: 'Tekstlabel weergegeven boven het veld.',
            maxHeight:
              'Plafond voor de hoogte van het veld als CSS-lengte; daarboven scrollt de textarea verticaal in plaats van te groeien.',
            minHeight:
              'Minimumhoogte als CSS-lengte; nooit minder dan de standaardhoogte.',
            maxLength: 'Maximaal aantal tekens dat het veld accepteert.',
            showCount:
              'Toont onder het veld het aantal getypte tekens, afgezet tegen maxLength wanneer die is ingesteld.',
            placeholder: 'Plaatsaanduiding die wordt getoond terwijl het veld leeg is.',
            typedPlaceholder:
              'Hints die teken voor teken met een knipperende cursor in het lege veld worden getypt, elk in een lus vervangen door de volgende; bij beperkte beweging wisselen ze in hun geheel. Vervangt placeholder zolang ingesteld.',
            readonly: 'Maakt het veld alleen-lezen.',
            required: 'Markeert het veld als verplicht.',
            optional:
              'Voegt na het label een gedempte notitie “(optioneel)” toe, tenzij ook required is ingesteld.',
            resize: 'As waarlangs de gebruiker het veld kan vergroten of verkleinen.',
            size: 'Visuele grootte van het veld.',
            value: 'Huidige veldwaarde, in twee richtingen te binden via [(value)].',
            blurred: 'Wordt geactiveerd wanneer het veld de focus verliest.',
            focused: 'Wordt geactiveerd wanneer het veld de focus krijgt.',
            focus:
              'Verplaatst de toetsenbordfocus naar de onderliggende native textarea.',
            getSelection:
              'Geeft het geselecteerde bereik terug als begin- en eindpositie in tekens, ook nadat het veld de focus verliest.',
            insertText:
              'Vervangt de selectie door de opgegeven tekst, plaatst de cursor erachter en informeert het formulier zoals bij typen.',
          },
          'avatar-editor': {
            accept:
              'Geaccepteerde MIME-types voor de bestandskiezer, doorgegeven aan de native input.',
            aspectRatio:
              'Breedte gedeeld door hoogte van het bijsnijkader, dus 1 is vierkant en 1,6 is 16:10.',
            canvasSize:
              'Pixelbreedte van het bijsnijdcanvas; de hoogte volgt uit aspectRatio.',
            cropState:
              'Begintoestand voor pannen/zoomen om te herstellen wanneer een bronafbeelding wordt geladen.',
            currentSrc:
              'URL van de afbeelding om bij initialisatie in de editor te laden.',
            displayWidth:
              'Breedte in pixels waarop de geëxporteerde uitsnede wordt getoond; de editor waarschuwt als de afbeelding in het kader smaller is en gepixeld zou ogen.',
            exportQuality:
              'JPEG/WebP-kwaliteit gebruikt bij het exporteren van de bijgesneden afbeelding, tussen 0 en 1.',
            exportType:
              'MIME-type van de geëxporteerde afbeeldingsblob (bijv. image/png of image/jpeg).',
            letterbox:
              'Laat de afbeelding uitzoomen tot ze helemaal in het kader past en vult de rest van het kader met --ea-avatar-editor-letterbox.',
            loading: 'Toont een skeletoverlay terwijl een externe bron wordt geladen.',
            maxFileSize:
              'Maximaal toegestane bestandsgrootte in bytes; bestanden boven deze limiet zenden errored uit.',
            maxZoom: 'Maximale zoomvermenigvuldiger die de gebruiker kan bereiken.',
            minZoom: 'Minimale zoomvermenigvuldiger die de gebruiker kan bereiken.',
            shape:
              'Bijsnijdmaskervorm toegepast op het canvas en de geëxporteerde afbeelding.',
            cropped:
              'Wordt geactiveerd wanneer de gebruiker een bijsnede exporteert, en levert zowel een Blob als een data-URL.',
            cropStateChanged:
              'Wordt geactiveerd telkens wanneer de gebruiker de afbeelding pant of zoomt, handig voor het bewaren van de bewerkingstoestand.',
            errored:
              'Wordt geactiveerd met een leesbare melding wanneer bestandsvalidatie mislukt.',
            fileSelected:
              'Wordt geactiveerd wanneer een bestand van schijf wordt gekozen of op de editor wordt neergezet.',
            removed:
              'Wordt geactiveerd wanneer de huidige afbeelding via de verwijderbediening wordt gewist.',
            captureOriginal:
              'Markeert de huidige afbeelding en bijsnijdtoestand als de basislijn voor revertImage.',
            exportCrop:
              'Rendert de huidige bijsnede naar een offscreen canvas, zendt cropped uit en lost op met de Blob.',
            openFilePicker: 'Opent het native bestandskiezerdialoog.',
            removeImage:
              'Wist de geladen afbeelding en zet pannen en zoomen terug op de standaardwaarden.',
            revertImage:
              'Herstelt de afbeelding en bijsnijdtoestand vastgelegd door de meest recente captureOriginal-aanroep.',
            setZoom:
              'Stelt het zoomniveau in, afgekapt binnen het ingestelde minZoom- en maxZoom-bereik.',
            updateImageDarkness:
              'Bemonstert het zichtbare bijsnijdgebied om te bepalen of de afbeelding donkerder is dan middengrijs.',
          },
          'avatar-group': {
            ariaLabelledby:
              'Identificatoren van de elementen waarvan de tekst de component benoemt, zoals een kop, gebruikt in plaats van ariaLabel.',
            max: 'Maximaal aantal getoonde avatars, minstens 1, voordat de rest samenvalt in een "+N"-avatar; zonder waarde worden ze allemaal getoond.',
            shape: 'Omtrek voor elke avatar in de groep.',
            size: 'Vooraf ingestelde diameter voor elke avatar in de groep.',
          },
          'context-menu-trigger': {
            target:
              'Het ea-menu of ea-popover dat als contextmenu van het hostelement opent; null laat het browsermenu staan.',
            contextMenuPosition:
              'Waar het doel opent: pointer opent het bij de aanwijzer, of vanaf het toetsenbord onder het gefocuste element; anchor opent het op zijn plaatsing ten opzichte van de host.',
            contextMenuData:
              'Gegevens van deze host, bij het openen doorgegeven aan een ea-menu-doel en teruggelezen via diens triggerData(), zodat één menu veel hosts kan bedienen.',
          },
          'menu-trigger': {
            menu: 'De ea-menu-instantie die deze trigger bedient.',
          },
          tooltip: {
            tooltipOpen:
              'Toont of verbergt de ballon programmatisch, voor een trigger die zelf niet wordt aangewezen of gefocust; null laat het aan hover en focus over.',
            whenClipped:
              'Toont de ballon alleen zolang de trigger zijn eigen inhoud afkapt.',
            flip: 'Verplaatst een ballon naar de andere kant wanneer er aan de gevraagde kant geen ruimte is.',
            maxWidth:
              'Maximumbreedte als CSS-lengte; de tekst breekt af bij deze breedte (ondergrens van 50px). De tooltip wordt nooit groter dan de viewport.',
            showDelay:
              'Vertraging in milliseconden voordat de tooltip verschijnt bij hover of toetsenbordfocus. Wie de trigger eerder verlaat, krijgt de tooltip niet te zien.',
            dismissDelay:
              'Vertraging in milliseconden voordat een scrollbare tooltip verdwijnt nadat de muisaanwijzer weggaat, lang genoeg om ernaartoe te bewegen. Tooltips die passen verdwijnen meteen.',
            eaTooltip:
              'Inhoud van de tooltip getoond bij hoveren en toetsenbordfocus. Accepteert een gewone tekst of een TemplateRef voor opgemaakte inhoud.',
            tooltipPosition: 'Plaatsing van de tooltip ten opzichte van het hostelement.',
          },
          'time-picker': {
            ariaLabelledby:
              'Identificatoren van de elementen waarvan de tekst het veld benoemt, zoals een label buiten de component, doorgegeven aan het native aria-labelledby-attribuut.',
            disabled: 'Schakelt de kiezer uit.',
            errorMsg:
              'Foutmelding onder het veld, die de hint vervangt en het veld als ongeldig markeert.',
            format:
              'Weergaveformaat van het triggerlabel; de wire-waarde is altijd 24-uurs.',
            hint: 'Hulptekst onder het veld, verborgen terwijl een fout wordt getoond.',
            id: 'id toegepast op de trigger en het label for, automatisch gegenereerd indien weggelaten.',
            includeSeconds: 'Toont een secondenkolom naast uren en minuten.',
            labelIcon:
              'Optionele icooncomponent die vóór de labeltekst wordt weergegeven.',
            label: 'Tekstlabel weergegeven boven het veld.',
            minuteStep:
              'Increment waarop de minutenkolom vastklikt bij stappen of slepen.',
            placeholder:
              'Plaatsaanduiding getoond op de trigger terwijl geen tijd is geselecteerd.',
            readonly: 'Maakt het veld alleen-lezen, waardoor de popover niet opent.',
            required: 'Markeert het veld als verplicht.',
            optional:
              'Voegt na het label een gedempte notitie “(optioneel)” toe, tenzij ook required is ingesteld.',
            secondStep:
              'Increment waarop de secondenkolom vastklikt bij stappen of slepen.',
            size: 'Visuele grootte van de kiezertrigger.',
            value:
              'Huidige tijdtekst in HH:MM of HH:MM:SS (24-uurs), in twee richtingen te binden via [(value)], of null indien niet ingesteld.',
            changed:
              'Wordt geactiveerd met de nieuwe tijdtekst telkens wanneer de gebruiker de geselecteerde tijd wijzigt.',
            onPopoverCloseRequested:
              'Sluit de popover wanneer de gebruiker buiten de kiezer klikt.',
            step: 'Stapt de gegeven eenheidskolom met één ingesteld increment omhoog of omlaag.',
            togglePeriod:
              'Wisselt de AM/PM-periode in de 12-uursmodus door de 12-uursverschuiving om te schakelen.',
          },
          autocomplete: {
            ariaLabelledby:
              'Identificatoren van de elementen waarvan de tekst het veld benoemt, zoals een label buiten de component, doorgegeven aan het native aria-labelledby-attribuut.',
            clearable: 'Toont een wisknop terwijl het veld een waarde heeft.',
            disabled: 'Schakelt het veld uit.',
            emptyMessage:
              'Melding getoond in de lijst wanneer geen opties overeenkomen met de huidige invoer, die terugvalt op de vertaling van de actieve taal indien weggelaten.',
            errorMsg:
              'Foutmelding onder het veld, die de hint vervangt en het veld als ongeldig markeert.',
            hint: 'Hulptekst onder het veld, verborgen terwijl een fout wordt getoond.',
            id: 'id toegepast op de native input en het label for, automatisch gegenereerd indien weggelaten.',
            labelIcon:
              'Optionele icooncomponent die vóór de labeltekst wordt weergegeven.',
            label: 'Tekstlabel weergegeven boven het veld.',
            loading:
              'Toont een laadregel in plaats van de lege-lijstmelding terwijl resultaten worden opgehaald, zoals bij zoeken op de server.',
            maxResults:
              'Maximaal aantal opties dat tegelijk in de suggestielijst wordt getoond.',
            minLength:
              'Minimaal aantal tekens vereist voordat de suggestielijst verschijnt.',
            maxLength: 'Maximaal aantal tekens dat het invoerveld accepteert.',
            options:
              'Volledige lijst van opties beschikbaar voor filteren en selecteren, plat of opgesplitst in groepen.',
            placeholder: 'Plaatsaanduiding die wordt getoond terwijl het veld leeg is.',
            readonly: 'Maakt het veld alleen-lezen.',
            required: 'Markeert het veld als verplicht.',
            optional:
              'Voegt na het label een gedempte notitie “(optioneel)” toe, tenzij ook required is ingesteld.',
            size: 'Visuele grootte van het veld.',
            value: 'Huidige veldwaarde, in twee richtingen te binden via [(value)].',
            blurred: 'Wordt geactiveerd wanneer de input de focus verliest.',
            changed:
              'Wordt geactiveerd telkens wanneer de invoertekst verandert, ook bij vrije-tekstbewerkingen.',
            focused: 'Wordt geactiveerd wanneer de input de focus krijgt.',
            selected:
              'Wordt geactiveerd wanneer de gebruiker een optie uit de suggestielijst kiest.',
            close: 'Sluit de suggestielijst zonder de huidige waarde te wijzigen.',
            focus: 'Verplaatst de toetsenbordfocus naar de onderliggende tekstinvoer.',
            selectOption:
              'Selecteert programmatisch de gegeven optie, werkt de waarde bij en sluit de lijst.',
          },
          'command-palette': {
            disabledWhen:
              'Optioneel predicaat dat elk item uitschakelt waarvoor het true retourneert, naast de eigen disabled-vlag van elk item.',
            emptyMessage:
              'Melding getoond wanneer de zoekopdracht met geen enkel item overeenkomt, die terugvalt op de vertaling van de actieve taal indien weggelaten.',
            items:
              'Volledige lijst van opdrachtitems beschikbaar voor zoeken en uitvoeren.',
            open: 'Of het paletdialoog open is, in twee richtingen te binden via [(open)].',
            placeholder:
              'Plaatsaanduiding getoond binnen de zoekinput terwijl deze leeg is.',
            execute:
              'Wordt geactiveerd wanneer de gebruiker een opdracht selecteert, en zendt het gekozen item uit.',
            showActiveHighlight:
              'Geeft terug of de actieve rij zijn gemarkeerde achtergrond moet weergeven voor de gegeven platte index.',
          },
          tabs: {
            ariaLabelledby:
              'Identificatoren van de elementen waarvan de tekst de component benoemt, zoals een kop, gebruikt in plaats van ariaLabel.',
            activeTab:
              'Waarde van het momenteel actieve tabblad, in twee richtingen te binden via [(activeTab)].',
            size: 'Visuele grootte van de tabbladen.',
            variant: 'Visuele stijl van de tabbalk: onderstreping of gevuld.',
            orientation:
              'Plaatst de tabbalk boven het paneel (horizontal) of in een kolom ernaast (vertical).',
            changed:
              'Wordt geactiveerd met de waarde van het nieuw actieve tabblad telkens wanneer het actieve tabblad verandert.',
            selectTab: 'Activeert programmatisch het tabblad met de gegeven waarde.',
          },
          tab: {
            count:
              'Aantal dat in een badge na het label wordt getoond en als deel van de tabnaam wordt voorgelezen; getallen worden volgens de taal gegroepeerd en tekst zoals 99+ verschijnt ongewijzigd.',
            icon: 'Optioneel pictogramcomponent dat vóór het label wordt getoond.',
            disabled:
              'Schakelt dit tabblad uit, waardoor de gebruiker het niet kan selecteren.',
            id: 'id toegepast op de tabknop en het paneel ervan, automatisch gegenereerd indien weggelaten.',
            label: 'Tekstlabel getoond op de tabknop.',
            value:
              'Unieke waarde die dit tabblad identificeert binnen zijn bovenliggende ea-tabs-groep.',
          },
          'date-picker': {
            shortcuts:
              'Datums en periodes die je in één stap kiest naast de kalender: vaste keuzes zoals today en last7Days, of een label met een eigen value. De modus single laat periodes weg, en periodes stoppen bij minDate en maxDate.',
            disabled: 'Schakelt de datumkiezer uit.',
            errorMsg:
              'Foutmelding onder het veld, die de hint vervangt en het veld als ongeldig markeert.',
            format: 'Weergaveformaat van de geselecteerde datum (kort, middel of lang).',
            hint: 'Hulptekst onder het veld, verborgen terwijl een fout wordt getoond.',
            id: 'id toegepast op het veld en het label for, automatisch gegenereerd indien weggelaten.',
            labelIcon:
              'Optionele icooncomponent die vóór de labeltekst wordt weergegeven.',
            label: 'Tekstlabel weergegeven boven het veld.',
            locale:
              'BCP 47-taaltag gebruikt voor datumopmaak, die terugvalt op de globale taal indien weggelaten.',
            maxDate:
              'Laatste datum die de gebruiker kan selecteren; datums hierna zijn uitgeschakeld in de kalender.',
            minDate:
              'Vroegste datum die de gebruiker kan selecteren; datums hiervoor zijn uitgeschakeld in de kalender.',
            disabledWeekdays:
              'Weekdagen die niet kunnen worden gekozen, als getallen van 0 voor zondag tot 6 voor zaterdag.',
            disabledDates:
              'Losse datums en perioden met begin en einde (inclusief) die niet kunnen worden gekozen, bovenop de grenzen minDate en maxDate.',
            placeholder:
              'Plaatsaanduiding getoond in het veld terwijl geen datum is geselecteerd.',
            ariaLabelledby:
              'Identificatoren van de elementen waarvan de tekst het veld benoemt, zoals een label buiten de component, doorgegeven aan het native aria-labelledby-attribuut.',
            readonly: 'Maakt het veld alleen-lezen, waardoor de kalender niet opent.',
            required: 'Markeert het veld als verplicht.',
            optional:
              'Voegt na het label een gedempte notitie “(optioneel)” toe, tenzij ook required is ingesteld.',
            size: 'Visuele grootte van het datumkiezerveld.',
            mode: 'Kiest één datum, of in range-modus een begin- en einddatum, waarbij alleen de twee uiteinden beschikbare dagen hoeven te zijn.',
            range:
              'Geselecteerde begin- en einddatum in range-modus, in twee richtingen te binden via [(range)].',
            value:
              'Huidige geselecteerde datum, in twee richtingen te binden via [(value)].',
            weekStartsOn:
              'Eerste dag van de week in het kalenderraster (0 voor zondag, 1 voor maandag).',
            changed:
              'Wordt geactiveerd wanneer de geselecteerde datum verandert, ook bij wissen.',
            rangeChanged:
              'Wordt in range-modus geactiveerd wanneer de geselecteerde periode verandert, ook bij wissen.',
            clear:
              'Wist de geselecteerde datum of periode en zendt changed of rangeChanged uit met null.',
            close: 'Sluit de kalenderpopover.',
            focus: 'Verplaatst de toetsenbordfocus naar het datumveld.',
            onPopoverCloseRequested:
              'Sluit de popover wanneer de gebruiker buiten de datumkiezer klikt.',
            open: 'Opent de kalenderpopover en verplaatst de focus naar de gefocuste dagcel.',
            toggle: 'Wisselt de kalenderpopover tussen open en gesloten.',
          },
          'date-time-picker': {
            disabled: 'Schakelt de kiezer uit.',
            errorMsg:
              'Foutmelding onder het veld, die de hint vervangt en het veld als ongeldig markeert.',
            format: 'Weergaveformaat van de geselecteerde datum (short, medium of long).',
            timeFormat:
              'Klok waarin de tijd wordt getoond en ingesteld: 12h met AM en PM, of 24h.',
            includeSeconds: 'Toont een secondenkolom naast uren en minuten.',
            minuteStep:
              'Increment waarop de minutenkolom vastklikt bij stappen of slepen.',
            secondStep:
              'Increment waarop de secondenkolom vastklikt bij stappen of slepen.',
            defaultTime:
              'Tijd waarmee een dag begint wanneer die wordt gekozen voordat er een tijd is ingesteld, als HH:MM in 24-uursnotatie.',
            hint: 'Hulptekst onder het veld, verborgen terwijl een fout wordt getoond.',
            id: 'id toegepast op het veld en het label for, automatisch gegenereerd indien weggelaten.',
            labelIcon:
              'Optionele icooncomponent die vóór de labeltekst wordt weergegeven.',
            label: 'Tekstlabel weergegeven boven het veld.',
            locale:
              'BCP 47-taaltag gebruikt voor datumopmaak, die terugvalt op de globale taal indien weggelaten.',
            maxDate:
              'Laatste datum en tijd die de gebruiker kan selecteren, op de minuut; latere dagen zijn uitgeschakeld in de kalender.',
            minDate:
              'Vroegste datum en tijd die de gebruiker kan selecteren, op de minuut; eerdere dagen zijn uitgeschakeld in de kalender.',
            disabledWeekdays:
              'Weekdagen die niet kunnen worden gekozen, als getallen van 0 voor zondag tot 6 voor zaterdag.',
            disabledDates:
              'Losse datums en perioden met begin en einde (inclusief) die niet kunnen worden gekozen, bovenop de grenzen minDate en maxDate.',
            placeholder:
              'Plaatsaanduiding getoond in het veld zolang er niets is geselecteerd.',
            ariaLabelledby:
              'Identificatoren van de elementen waarvan de tekst het veld benoemt, zoals een label buiten de component, doorgegeven aan het native aria-labelledby-attribuut.',
            readonly: 'Maakt het veld alleen-lezen, waardoor de popover niet opent.',
            required: 'Markeert het veld als verplicht.',
            optional:
              'Voegt na het label een gedempte notitie “(optioneel)” toe, tenzij ook required is ingesteld.',
            size: 'Visuele grootte van het veld van de datum- en tijdkiezer.',
            value:
              'Huidige geselecteerde datum en tijd, in twee richtingen te binden via [(value)].',
            weekStartsOn:
              'Eerste dag van de week in het kalenderraster (0 voor zondag, 1 voor maandag).',
            changed:
              'Wordt geactiveerd wanneer de datum of de tijd verandert, ook bij wissen.',
            clear: 'Wist de datum en tijd en zendt changed uit met null.',
            close: 'Sluit de kalenderpopover.',
            focus: 'Verplaatst de toetsenbordfocus naar het datum- en tijdveld.',
            open: 'Opent de kalenderpopover en verplaatst de focus naar de gefocuste dagcel.',
            toggle: 'Wisselt de kalenderpopover tussen open en gesloten.',
          },
          menu: {
            size: 'Visuele grootte van het menu; elk item erft deze.',
            maxHeight:
              "Maximale hoogte van de scrollbare lijst als CSS-lengte; hogere menu's scrollen daarbuiten.",
            ariaLabel:
              'Toegankelijk label voor de menulijst, dat terugvalt op de actieve taal indien weggelaten.',
            disabled: 'Schakelt het menu uit, waardoor het niet kan openen.',
            id: 'id toegepast op het menulijstelement, automatisch gegenereerd indien weggelaten.',
            open: 'Of het menu open is, in twee richtingen te binden via [(open)].',
            placement: 'Plaatsing van de menulijst ten opzichte van het triggerelement.',
            closed: 'Wordt geactiveerd wanneer het menu sluit.',
            opened: 'Wordt geactiveerd wanneer het menu opent.',
            close:
              'Sluit het menu en herstelt optioneel de focus naar het triggerelement.',
            focusFirstItem:
              'Verplaatst de toetsenbordfocus naar het eerste ingeschakelde item in het menu.',
            onPopoverCloseRequested:
              'Sluit het menu wanneer de gebruiker erbuiten klikt.',
            openAsContextMenu:
              'Opent het menu als contextmenu van een element, op een punt in de viewport of tegen het element, en zet de focus bij het sluiten terug waar hij was.',
            openAt:
              'Opent het menu verankerd aan het gegeven triggerelement en focust het eerste item.',
            toggleAt:
              'Wisselt de openstaande toestand van het menu en verankert het aan het gegeven triggerelement.',
          },
          'menu-item': {
            submenu:
              'Een ander ea-menu dat het item naast zich opent bij aanwijzen, klikken of met de pijltoets in die richting, in plaats van een opdracht uit te voeren.',
            disabled: 'Schakelt het item uit en onderdrukt klikgebeurtenissen.',
            variant:
              'Visuele stijl van het item; gebruik danger voor destructieve acties.',
            clicked:
              'Wordt geactiveerd wanneer het item wordt geactiveerd; het bovenliggende menu sluit onmiddellijk daarna.',
            type: 'Wat het item doet: action voert een opdracht uit, checkbox zet een optie aan of uit en radio kiest één optie van zijn ea-menu-group.',
            checked:
              'Of een checkbox-item aan staat, in twee richtingen te binden via [(checked)].',
            value:
              'De waarde die een radio-item aan zijn ea-menu-group geeft wanneer het wordt gekozen.',
          },
          'menu-group': {
            label:
              'Kop boven de items van de groep, die de groep ook een naam geeft voor schermlezers.',
            value:
              'Waarde van het aangevinkte radio-item in de groep, in twee richtingen te binden via [(value)].',
          },
          'menu-separator': {},
          'multi-select': {
            loading:
              'Toont een laadregel in plaats van de lege-lijstmelding terwijl resultaten worden opgehaald, zoals bij zoeken op de server.',
            remoteSearch:
              'Laat het vergelijken met de zoektekst over aan de app, voor opties die van een server komen: ze worden getoond zoals aangeleverd, en gekozen opties blijven geselecteerd als een latere zoekopdracht ze weglaat.',
            searched:
              'Wordt geactiveerd met de zoektekst tijdens het typen, en met een lege tekst zodra die is gewist.',
            created:
              'Wordt met de getypte tekst gemeld wanneer de aanmaakrij wordt gekozen.',
            allowCreate:
              'Biedt een aanmaakrij aan wanneer de zoektekst met geen enkele optie overeenkomt.',
            disabled: 'Schakelt de multi-select uit.',
            errorMsg:
              'Foutmelding onder het veld, die de hint vervangt en het veld als ongeldig markeert.',
            hint: 'Hulptekst onder het veld, verborgen terwijl een fout wordt getoond.',
            id: 'id toegepast op de trigger en het label for, automatisch gegenereerd indien weggelaten.',
            labelIcon:
              'Optionele icooncomponent die vóór de labeltekst wordt weergegeven.',
            label: 'Tekstlabel weergegeven boven het veld.',
            ariaLabelledby:
              'Identificatoren van de elementen waarvan de tekst het veld benoemt, zoals een label buiten de component, doorgegeven aan het native aria-labelledby-attribuut.',
            maxVisibleChips:
              'Maximaal aantal chips getoond in de trigger voordat de rest samenklapt tot een aantalpil.',
            maxChipWidth:
              'Maximale breedte van een geselecteerde-waardechip als CSS-lengte; een langer label wordt afgekapt en toont zijn volledige tekst in een tooltip.',
            popoverMaxHeight:
              'Maximale hoogte van de optiepopover als CSS-lengte voordat de lijst scrolt.',
            popoverMaxWidth:
              'Maximale breedte van de optiepopover als CSS-lengte, of anchor om deze op de veldbreedte te houden.',
            options:
              'Lijst van selecteerbare opties weergegeven in de dropdownlijst, plat of opgesplitst in groepen.',
            placeholder:
              'Plaatsaanduiding getoond op de trigger terwijl geen optie is geselecteerd.',
            readonly: 'Maakt het veld alleen-lezen.',
            required: 'Markeert het veld als verplicht.',
            optional:
              'Voegt na het label een gedempte notitie “(optioneel)” toe, tenzij ook required is ingesteld.',
            searchable: 'Toont de zoekinput bovenaan de popover.',
            searchPlaceholder:
              'Plaatsaanduiding getoond binnen de zoekinput wanneer de zoekterm leeg is.',
            selectAll:
              'Toont de drietoestands alles-selecteren-rij bovenaan de optielijst.',
            size: 'Visuele grootte van de multi-select-trigger.',
            value:
              'Geselecteerde optiewaarden, in twee richtingen te binden via [(value)].',
            changed:
              'Wordt geactiveerd met de nieuwe waarde telkens wanneer de selectie verandert.',
            clear: 'Wist elke selectie en stopt de gebeurtenis van propageren.',
            handlePopoverKeydown:
              'Verwerkt toetsenbordnavigatie binnen de open popover, en routeert pijltjestoetsen, Enter, Spatie en Escape.',
            onPopoverCloseRequested:
              'Aangeroepen door de popover wanneer de gebruiker erbuiten klikt of scrollt; sluit het paneel en markeert het veld als aangeraakt.',
            orderedValues:
              'Geeft de gegeven waardenset opnieuw geordend terug zodat deze overeenkomt met de invoeroptie-array.',
            removeChip: 'Verwijdert de gegeven optie uit de huidige selectie.',
            toggleOption:
              'Wisselt het lidmaatschap van de gegeven optie in de huidige selectie.',
            toggleSelectAll:
              'Selecteert alle gefilterde opties als er ongeselecteerde zijn, of deselecteert alle gefilterde opties als ze allemaal geselecteerd zijn.',
          },
          dropdown: {
            loading:
              'Toont een laadregel in plaats van de lege-lijstmelding terwijl resultaten worden opgehaald, zoals bij zoeken op de server.',
            remoteSearch:
              'Laat het vergelijken met de zoektekst over aan de app, voor opties die van een server komen: ze worden getoond zoals aangeleverd, en de gekozen optie houdt haar label als een latere zoekopdracht haar weglaat.',
            searched:
              'Wordt geactiveerd met de zoektekst tijdens het typen, en met een lege tekst zodra die is gewist.',
            disabled: 'Schakelt de dropdown uit.',
            errorMsg:
              'Foutmelding onder het veld, die de hint vervangt en het veld als ongeldig markeert.',
            hint: 'Hulptekst onder het veld, verborgen terwijl een fout wordt getoond.',
            id: 'id toegepast op de trigger en het label for, automatisch gegenereerd indien weggelaten.',
            labelIcon:
              'Optionele icooncomponent die vóór de labeltekst wordt weergegeven.',
            label: 'Tekstlabel weergegeven boven het veld.',
            ariaLabelledby:
              'Identificatoren van de elementen waarvan de tekst het veld benoemt, zoals een label buiten de component, doorgegeven aan het native aria-labelledby-attribuut.',
            options:
              'Lijst van selecteerbare opties weergegeven in de dropdownlijst, plat of opgesplitst in groepen.',
            placeholder:
              'Plaatsaanduiding getoond op de trigger terwijl geen optie is geselecteerd.',
            readonly: 'Maakt het veld alleen-lezen.',
            required: 'Markeert het veld als verplicht.',
            optional:
              'Voegt na het label een gedempte notitie “(optioneel)” toe, tenzij ook required is ingesteld.',
            clearable:
              'Toont een wisknop op de trigger zolang er een optie is geselecteerd.',
            searchable:
              'Voegt boven de opties een zoekveld toe dat ze filtert terwijl de gebruiker typt.',
            size: 'Visuele grootte van de dropdowntrigger.',
            value:
              'Huidige geselecteerde waarde, in twee richtingen te binden via [(value)].',
            changed:
              'Wordt geactiveerd met de nieuwe waarde wanneer de gebruiker een optie selecteert of de selectie wist.',
            close: 'Sluit de dropdownlijst zonder de huidige waarde te wijzigen.',
            focus: 'Verplaatst de toetsenbordfocus naar de dropdowntrigger.',
            onPopoverCloseRequested:
              'Aangeroepen door de popover wanneer de gebruiker buiten de dropdown klikt; sluit het paneel en markeert het veld als aangeraakt.',
            select: 'Selecteert programmatisch de gegeven optie en sluit de lijst.',
            toggle: 'Wisselt de dropdownlijst tussen open en gesloten.',
          },
          'file-uploader': {
            ariaLabelledby:
              'Identificatoren van de elementen waarvan de tekst de component benoemt, zoals een kop, gebruikt in plaats van ariaLabel.',
            accept:
              "Door komma's gescheiden MIME-types en bestandsextensies die de dropzone accepteert, bijv. 'image/*,.pdf'.",
            ariaLabel:
              'Toegankelijke naam wanneer niets zichtbaars het besturingselement benoemt, voor de dropzone of een knop met alleen een icoon.',
            buttonIcon:
              'Optionele icooncomponent weergegeven vóór de tekst van de knopvariant.',
            buttonLabel:
              'Tekst van de knopvariant, standaard het gelokaliseerde "Bestanden doorbladeren"; een lege string met een icoon geeft een knop met alleen een icoon.',
            disabled: 'Schakelt de uploader uit.',
            readonly:
              'Houdt de kiezer focusbaar en de bestandslijst leesbaar, maar blokkeert het toevoegen en verwijderen van bestanden, anders dan disabled.',
            errorMsg:
              'Foutmelding onder het veld, die de hint vervangt en het veld als ongeldig markeert.',
            hint: 'Hulptekst onder het veld, verborgen terwijl een fout wordt getoond.',
            id: 'id toegepast op de dropzone en het label for, automatisch gegenereerd indien weggelaten.',
            labelIcon:
              'Optionele icooncomponent die vóór de labeltekst wordt weergegeven.',
            label: 'Tekstlabel weergegeven boven het veld.',
            maxFiles:
              'Maximaal totaal aantal bestanden; bestanden boven de limiet worden geweigerd.',
            maxSize:
              'Maximale grootte per bestand in bytes; grotere bestanden worden geweigerd.',
            multiple: 'Staat het selecteren van meer dan één bestand tegelijk toe.',
            progress:
              'Uploadvoortgangskaart per bestand (0-100) op basis van File-identiteit; weglaten om voortgangsbalken te verbergen.',
            required: 'Markeert het veld als verplicht.',
            optional:
              'Voegt na het label een gedempte notitie “(optioneel)” toe, tenzij ook required is ingesteld.',
            showConstraints:
              'Toont de toegestane bestandstypen en de limieten voor grootte en aantal onder het besturingselement; zet het uit waar ze een compacte plaatsing zouden overvullen.',
            showThumbnails:
              'Toont in de bestandslijst een klein voorbeeld van elke afbeelding in plaats van het pictogram.',
            showFileList: 'Toont de lijst van geselecteerde bestanden onder de dropzone.',
            size: 'Visuele grootte van de uploader.',
            variant:
              'Weergave van de uploader: een zone voor slepen en neerzetten, of een compacte knop die de bestandskiezer opent.',
            value: 'Huidige bestandslijst, in twee richtingen te binden via [(value)].',
            fileRemoved:
              'Wordt geactiveerd wanneer een bestand via de verwijderknop van de rij wordt verwijderd.',
            dragOverChanged:
              'Vuurt wanneer een sleepactie de dropzone binnenkomt of verlaat, voor een wrapper die zijn eigen sleepstijl bijhoudt.',
            rejected:
              'Wordt geactiveerd wanneer een of meer bestanden de validatie niet doorstaan, met de reden voor elke weigering.',
            trackFile:
              'Geeft een stabiele tracksleutel voor een bestand terug, intern gebruikt door de bestandslijst.',
          },
          'form-field': {
            size: 'Visuele grootte van het veld; het label, de tekst van het besturingselement, de afstanden en de meldingen schalen mee.',
            errorMsg:
              'Foutmelding onder het besturingselement, die de hint vervangt en het veld als ongeldig markeert.',
            hint: 'Hulptekst onder het besturingselement, verborgen terwijl een fout wordt getoond.',
            id: 'id-basis voor de koppeling van label en meldingen, automatisch gegenereerd indien weggelaten.',
            labelIcon:
              'Optionele icooncomponent die vóór de labeltekst wordt weergegeven.',
            label: 'Tekstlabel weergegeven boven het besturingselement.',
            required: 'Markeert het veld als verplicht.',
            optional:
              'Voegt na het label een gedempte notitie “(optioneel)” toe, tenzij ook required is ingesteld.',
          },
          popover: {
            anchor:
              'Hostelement of ElementRef waartegen de popover zichzelf positioneert.',
            ariaBusy:
              'Markeert het popoveroppervlak als bezig terwijl de inhoud wordt bijgewerkt, zoals een lijst die op resultaten wacht, doorgegeven als aria-busy.',
            ariaLabel:
              'Toegankelijk label voor het popoveroppervlak; geef er een op wanneer de popover geen zichtbare koptekst bevat.',
            ariaLabelledby:
              'Id van het element dat het popoveroppervlak labelt, doorgegeven als aria-labelledby.',
            clamp:
              'Kapt de popover binnen de viewport af wanneer deze anders zou overlopen.',
            closeOnEscape: 'Sluit de popover wanneer op Escape wordt gedrukt.',
            closeOnOutsideClick:
              'Sluit de popover wanneer de gebruiker buiten zowel de popover als zijn anchor klikt.',
            flip: 'Klapt naar de tegenovergestelde zijde wanneer de gevraagde plaatsing de viewport overloopt.',
            matchAnchorWidth:
              'Stelt de min-width van de popover in om overeen te komen met de breedte van de anchor.',
            maxWidth:
              'Maximale breedte van het oppervlak als CSS-lengte, of anchor om het te beperken tot de breedte van het ankerelement.',
            offset: 'Tussenruimte in px tussen de anchor en het popoveroppervlak.',
            open: 'Of de popover momenteel open is.',
            placement: 'Voorkeurspositie van de popover ten opzichte van zijn anchor.',
            anchorPoint:
              'Punt in de viewport om tegen te positioneren in plaats van de anchor, zoals waar een contextmenu werd aangevraagd; het behoudt zijn afstand tot de anchor terwijl de pagina scrolt.',
            contextMenu:
              'Laat de popover zich gedragen als een contextmenu: hij neemt de focus zodra hij wordt getoond en geeft die bij het sluiten terug, en een klik op de anchor of een rechtsklik ergens daarbuiten sluit hem.',
            openRequested:
              'Wordt geactiveerd wanneer een trigger zoals eaContextMenuTrigger vraagt de popover te openen, met het punt waar hij moet openen; de ouder moet dit spiegelen naar [open] en [anchorPoint].',
            role: 'ARIA-rol toegepast op het popoveroppervlak.',
            scrollBehavior:
              'Hoe de popover reageert op scroll- en formaatwijzigingsgebeurtenissen terwijl open: herpositioneren, sluiten of negeren.',
            surfaceId:
              'DOM-id voor het popoveroppervlak, gebruikt door triggerelementen via aria-controls.',
            trapFocus:
              'Laat Tab en Shift+Tab binnen het oppervlak blijven rondgaan terwijl open, voor popovers in dialoogstijl.',
            closeRequested:
              'Wordt geactiveerd wanneer de popover verzoekt te worden gesloten; de ouder moet dit spiegelen naar [open].',
          },
          'accordion-item': {
            icon: 'Pictogramcomponent vóór het label in de kopknop van het item, geschaald met het item en verborgen voor hulptechnologie.',
            disabled: 'Schakelt dit item uit, waardoor het niet kan worden omgeschakeld.',
            id: 'id toegepast op de koptekstknop en het paneel van het item, automatisch gegenereerd indien weggelaten.',
            label:
              'Platte tekst getoond in de koptekstknop. Voor rijkere inhoud neemt een element geprojecteerd met slot="label" zijn plaats in, en de tekst daarvan benoemt dan de knop.',
            value:
              'Unieke sleutel die dit item identificeert binnen zijn bovenliggende accordion.',
          },
          breadcrumbs: {
            size: 'Visuele grootte van het broodkruimelpad.',
            ariaLabel:
              'Toegankelijk label voor de broodkruimelnavigatie, dat terugvalt op de vertaling van de actieve taal indien weggelaten.',
            items:
              'Array van broodkruimelitems; items met een href worden weergegeven als links, andere als knoppen, en de laatste is niet-interactief.',
            separator:
              'Visuele stijl van het scheidingsteken weergegeven tussen broodkruimelitems.',
            maxItems:
              'Maximaal aantal items dat tegelijk in het pad wordt getoond; de vroegste niveaus na het eerste item verhuizen naar een menu, en het eerste en laatste item blijven altijd zichtbaar.',
            overflow:
              'Wat een pad doet dat breder is dan zijn container: menu verplaatst zoveel van de vroegste niveaus na het eerste item als nodig naar een menu en haalt ze terug zodra er ruimte vrijkomt; scroll behoudt alle niveaus en scrolt horizontaal.',
            clicked:
              'Wordt geactiveerd wanneer een niet-uitgeschakelde, niet-laatste broodkruimel wordt geactiveerd.',
          },
          drawer: {
            animation:
              'Schuifanimatie terwijl de lade opent en sluit: none (direct), linear (constante snelheid) of eased (een ease-out-curve).',
            ariaLabel:
              'Toegankelijk label voor het ladepaneel wanneer de koptekst niet beschrijvend genoeg is.',
            closeOnBackdrop:
              'Sluit de lade wanneer de gebruiker op de achtergrond klikt.',
            closeOnEscape: 'Sluit de lade wanneer de gebruiker op de Escape-toets drukt.',
            id: 'id toegepast op het dialoogelement, automatisch gegenereerd indien weggelaten.',
            mode: 'Hoe de lade zich tot de pagina verhoudt: overlay zweeft over een gedimde pagina waarin de focus wordt vastgehouden, terwijl push niet-modaal opent en de pagina-inhoud opzij herschikt.',
            open: 'Of de lade open is, in twee richtingen te binden via [(open)].',
            position: 'Rand van de viewport vanwaar de lade naar binnen schuift.',
            pushTarget:
              'Element waarvan de inhoud in de push-modus opzij wordt geschoven, als CSS-selector of elementreferentie; standaard de document-body.',
            showClose: 'Toont de sluitknop in de ladekoptekst.',
            size: 'Omvang van het ladepaneel langs zijn hoofdas: breedte voor zijladen, hoogte voor boven- en onderladen.',
            closed:
              'Wordt geactiveerd wanneer de lade sluit, of dat nu via de sluitknop, achtergrond of Escape is.',
            opened: 'Wordt geactiveerd zodra de lade is getoond.',
          },
          'data-table': {
            remoteSort:
              'Laat het sorteren over aan de app, voor rijen die van een server komen: rijen blijven in de gegeven volgorde, terwijl de koppen de sortering blijven tonen en melden. Haal de rijen op bij sorted.',
            resizable:
              'Laat kolommen aanpassen met een greep in elke kopcel: door te slepen, door erop te klikken en daarna waar de rand moet komen, of met de pijltoetsen.',
            widths:
              'Kolombreedtes in px per kolom-key, tweerichtingsbinding via [(widths)]; leeg tot de gebruiker voor het eerst een kolom aanpast.',
            expanded:
              'De trackBy-waarden van de rijen waarvan het #rowDetail-sjabloon wordt getoond, tweerichtings te binden via [(expanded)].',
            expandOne:
              'Houdt de details van één rij tegelijk open; een andere openen sluit de vorige.',
            ariaLabelledby:
              'Identificatoren van de elementen waarvan de tekst de component benoemt, zoals een kop, gebruikt in plaats van ariaLabel.',
            selectable:
              'Voegt vooraan een kolom met selectievakjes toe om rijen te selecteren, met bovenaan een vakje dat alle getoonde rijen selecteert of deselecteert. Vereist trackBy, waarvan de waarden de selectie identificeren.',
            selection:
              'De trackBy-waarden van de geselecteerde rijen, tweerichtings te binden via [(selection)]. Rijen die uit data verdwijnen, zoals die op een andere pagina, blijven geselecteerd.',
            rowLabel:
              'Benoemt een rij in het label van haar selectievakje; standaard de eerste kolom van de rij.',
            loading:
              'Toont placeholderrijen in plaats van de gegevens terwijl die laden, en markeert de tabel als bezig voor hulptechnologie.',
            loadingRowCount:
              'Aantal placeholderrijen dat tijdens het laden wordt getoond.',
            rowContextMenu:
              'Wordt geactiveerd wanneer het contextmenu van een gegevensrij wordt aangevraagd via rechtsklik, lang indrukken of Shift+F10, met de rij, het element ervan, een punt om een menu te openen en de gebeurtenis.',
            nowrap:
              'Houdt elke cel op één regel, zodat een smal venster de tabel zijwaarts scrolt in plaats van de tekst af te breken.',
            layout:
              'Bepaalt de kolombreedtes op basis van de inhoud (auto), of houdt elke kolom op zijn breedte, wat de cellen ook bevatten (fixed), zodat de tabel zijn vorm behoudt tijdens het laden en op smalle schermen.',
            rowHref:
              'Geeft elke rij een linkdoel, als echte link in elke cel zodat de browser het toont en kan openen, terwijl een gewone klik nog steeds rowActivate afvuurt. Een rij waarvoor het null teruggeeft blijft inert, zonder link, hovermarkering, focus of activering.',
            sizingRows:
              "Rijen met de breedste inhoud van elke kolom, wel opgemaakt maar nooit getoond, zodat de kolombreedtes gelijk blijven tussen pagina's en tijdens het laden van gegevens.",
            size: 'Visuele grootte van de tabel; dichtheidsopvulling en pictogrammen schalen mee.',
            clickable:
              'Markeert gegevensrijen als klikbaar: toont een aanwijzer en activeert rowActivate bij klik of Enter/Spatie.',
            rowActivate:
              'Wordt geactiveerd met de rijgegevens wanneer een klikbare rij via klik of toetsenbord wordt geactiveerd.',
            navigable:
              'Maakt van de tabel een met het toetsenbord navigeerbaar raster met verplaatsbare focus en celbeweging via de pijltoetsen.',
            bordered: 'Geeft een rand rond elke cel weer.',
            caption:
              'Zichtbaar bijschrift boven de tabel; benoemt deze ook voor hulptechnologie.',
            columns:
              'Kolomdefinities die de sleutel, het label en optionele sortering of template van elk veld beschrijven.',
            data: 'Array van rij-objecten om in de tabel te tonen.',
            density:
              'Voorinstelling voor verticale dichtheid die de opvulling van rij- en koptekstcellen regelt.',
            hoverable: 'Markeert de rij onder de aanwijzer bij hoveren.',
            noDataText:
              'Tekst getoond in de lege toestand, die terugvalt op de vertaling van de actieve taal.',
            sort: 'Huidige sorteertoestand (kolomsleutel en richting), in twee richtingen te binden via [(sort)].',
            stickyHeader:
              'Zet de koptekstrij vast bovenaan de tabel wanneer de inhoud scrollt.',
            striped:
              'Past afwisselende achtergrondschaduwing toe op oneven en even rijen.',
            trackBy:
              'Rij-eigenschapssleutel gebruikt door de wijzigingsdetectie van Angular om rijen efficiënt te identificeren.',
            sorted:
              'Wordt geactiveerd telkens wanneer de sorteerkolom of -richting verandert via een koptekstklik.',
          },
          'radio-group': {
            ariaLabel:
              'Toegankelijk label voor de groep wanneer geen zichtbaar label wordt weergegeven.',
            ariaLabelledby:
              'Identificatoren van de elementen waarvan de tekst het veld benoemt, zoals een label buiten de component, doorgegeven aan het native aria-labelledby-attribuut.',
            disabled: 'Schakelt alle radio-opties in de groep uit.',
            readonly:
              'Houdt het besturingselement focusbaar en aangekondigd, maar blokkeert wijzigingen, anders dan disabled.',
            errorMsg:
              'Foutmelding onder de groep, die de hint vervangt en het veld als ongeldig markeert.',
            hint: 'Hulptekst onder de groep, verborgen terwijl een fout wordt getoond.',
            id: 'id toegepast op het groepselement en het label for ervan, automatisch gegenereerd indien weggelaten.',
            labelIcon:
              'Optionele icooncomponent die vóór de labeltekst wordt weergegeven.',
            label: 'Tekstlabel weergegeven boven de groep.',
            name: 'Gedeeld name-attribuut toegepast op alle radio-inputs in de groep, automatisch gegenereerd indien weggelaten.',
            orientation: 'Indelingsrichting van de radio-opties binnen de groep.',
            required: 'Markeert de groep als verplicht.',
            optional:
              'Voegt na het label een gedempte notitie “(optioneel)” toe, tenzij ook required is ingesteld.',
            size: 'Visuele grootte toegepast op alle radio-opties in de groep.',
            value:
              'Momenteel geselecteerde waarde, in twee richtingen te binden via [(value)].',
            changed:
              'Wordt geactiveerd met de nieuwe waarde wanneer de gebruiker een optie selecteert.',
            select: 'Selecteert programmatisch de optie met de gegeven waarde.',
          },
          segmented: {
            ariaLabel:
              'Toegankelijk label voor de bediening wanneer geen zichtbaar label wordt weergegeven.',
            ariaLabelledby:
              'Identificatoren van de elementen waarvan de tekst het veld benoemt, zoals een label buiten de component, doorgegeven aan het native aria-labelledby-attribuut.',
            disabled: 'Schakelt de segmented control uit.',
            readonly:
              'Houdt het besturingselement focusbaar en aangekondigd, maar blokkeert wijzigingen, anders dan disabled.',
            errorMsg:
              'Foutmelding onder het veld, die de hint vervangt en het veld als ongeldig markeert.',
            fullWidth:
              'Rekt de bediening uit om de breedte van zijn container te vullen.',
            hint: 'Hulptekst onder het veld, verborgen terwijl een fout wordt getoond.',
            id: 'id toegepast op de bediening en het label for, automatisch gegenereerd indien weggelaten.',
            labelIcon:
              'Optionele icooncomponent die vóór de labeltekst wordt weergegeven.',
            label: 'Tekstlabel weergegeven boven de bediening.',
            options:
              'Array van opties weergegeven als schakelknoppen binnen de bediening.',
            required: 'Markeert het veld als verplicht.',
            optional:
              'Voegt na het label een gedempte notitie “(optioneel)” toe, tenzij ook required is ingesteld.',
            size: 'Visuele grootte van de segmented control.',
            value:
              'Momenteel geselecteerde optiewaarde, in twee richtingen te binden via [(value)].',
            changed:
              'Wordt geactiveerd met de nieuwe waarde wanneer de gebruiker een andere optie selecteert.',
            select: 'Selecteert programmatisch de gegeven optie.',
          },
          tree: {
            loadChildren:
              'Wordt geactiveerd als een knooppunt met hasChildren maar nog zonder children wordt uitgeklapt, zodat de app ze kan ophalen.',
            multiple:
              'Laat meerdere knooppunten tegelijk selecteren, op de manier die selectionStyle bepaalt.',
            selectionStyle:
              'Hoe er in een multiple-boom wordt geselecteerd: checkbox geeft elk knooppunt een selectievakje, waarbij een tak voor alles erin staat; highlight selecteert rijen zoals een bestandsbeheerder, met Ctrl, Cmd en Shift.',
            selectedIds:
              'Id’s van de aangevinkte knooppunten van een multiple-boom, tweerichtingsbinding via [(selectedIds)].',
            ariaLabel: 'Toegankelijk label voor de boomwidget.',
            ariaLabelledby:
              'Identificatoren van de elementen waarvan de tekst het veld benoemt, zoals een label buiten de component, doorgegeven aan het native aria-labelledby-attribuut.',
            disabled: 'Schakelt alle nodes in de boom uit.',
            errorMsg:
              'Foutmelding onder het veld, die de hint vervangt en het veld als ongeldig markeert.',
            expandedIds:
              "Id's van momenteel uitgevouwen takknooppunten, in twee richtingen te binden via [(expandedIds)].",
            hint: 'Hulptekst onder het veld, verborgen terwijl een fout wordt getoond.',
            id: 'id toegepast op de bediening en het label for, automatisch gegenereerd indien weggelaten.',
            label: 'Tekstlabel weergegeven boven de bediening.',
            labelIcon:
              'Optionele icooncomponent die vóór de labeltekst wordt weergegeven.',
            nodes: 'Array van boomnode-data-objecten die de hiërarchie definieert.',
            optional:
              'Voegt na het label een gedempte notitie “(optioneel)” toe, tenzij ook required is ingesteld.',
            readonly:
              'Houdt het besturingselement focusbaar en aangekondigd, maar blokkeert wijzigingen, anders dan disabled.',
            required: 'Markeert het veld als verplicht.',
            selectedId:
              'Id van de momenteel geselecteerde node, in twee richtingen te binden via [(selectedId)].',
            size: 'Visuele grootte van de boom, die tekst en witruimte proportioneel schaalt.',
            nodeClick:
              'Wordt geactiveerd met de nodedata wanneer de gebruiker een node selecteert.',
          },
          step: {
            completed: 'Markeert de stap als voltooid en werkt de visuele indicator bij.',
            disabled: 'Voorkomt dat de stap kan worden geactiveerd.',
            errorMsg:
              'Melding over wat er in de stap moet worden hersteld, getoond onder het label en aangekondigd; zolang deze is ingesteld, toont de stap een foutpictogram.',
            id: 'id toegepast op het stappaneel en het tabblad ervan, automatisch gegenereerd indien weggelaten.',
            label: 'Tekstlabel getoond in de stapindicator.',
            optional:
              'Markeert de stap als optioneel, getoond als een hint onder het staplabel.',
          },
          stepper: {
            activeStep:
              'Nulgebaseerde index van de momenteel actieve stap, in twee richtingen te binden via [(activeStep)].',
            disabled: 'Schakelt de hele stepper en alle stapnavigatie uit.',
            id: 'id toegepast op het stepper-hostelement, automatisch gegenereerd indien weggelaten.',
            linear:
              'Vereist dat elke niet-optionele stap als voltooid is gemarkeerd voordat de gebruiker verder kan.',
            orientation:
              'As waarlangs de stappen worden geplaatst; stapel ze verticaal waar een rij niet past.',
            size: 'Visuele grootte van de stepper, die de stapindicatoren en labels samen schaalt.',
            changed:
              'Wordt geactiveerd met de nieuwe actieve stapindex wanneer de gebruiker naar een andere stap navigeert.',
            canNavigateTo:
              'Geeft terug of de stap op de gegeven index bereikbaar is vanuit de huidige toestand.',
            indexOf:
              'Geeft de index van de gegeven stap terug, of -1 als deze niet is geregistreerd.',
            selectStep: 'Activeert de stap op de gegeven index als deze bereikbaar is.',
          },
          'transfer-list': {
            ariaLabelledby:
              'Identificatoren van de elementen waarvan de tekst het veld benoemt, zoals een label buiten de component, doorgegeven aan het native aria-labelledby-attribuut.',
            disabled: 'Schakelt de hele transfer list en alle verplaatsbediening uit.',
            errorMsg:
              'Foutmelding onder het veld, die de hint vervangt en het veld als ongeldig markeert.',
            headingLevel:
              'Kopniveau gebruikt voor de kopteksten van beide deelvensters zodat ze passen in de omliggende documentstructuur.',
            hint: 'Hulptekst onder het veld, verborgen terwijl een fout wordt getoond.',
            id: 'id toegepast op de bediening en het label for, automatisch gegenereerd indien weggelaten.',
            items:
              'Volledige pool van items beschikbaar over beide deelvensters, geïdentificeerd door id.',
            label: 'Tekstlabel weergegeven boven de bediening.',
            labelIcon:
              'Optionele icooncomponent die vóór de labeltekst wordt weergegeven.',
            optional:
              'Voegt na het label een gedempte notitie “(optioneel)” toe, tenzij ook required is ingesteld.',
            readonly:
              'Houdt het besturingselement focusbaar en aangekondigd, maar blokkeert wijzigingen, anders dan disabled.',
            required: 'Markeert het veld als verplicht.',
            selectedIds:
              "Id's van de items die momenteel aan de doelzijde (rechts) staan, in twee richtingen te binden via [(selectedIds)].",
            size: 'Visuele grootte van de transfer list.',
            sourceLabel:
              'Koptekst weergegeven boven het brondeelvenster (links), die terugvalt op de standaard van de actieve taal.',
            targetLabel:
              'Koptekst weergegeven boven het doeldeelvenster (rechts), die terugvalt op de standaard van de actieve taal.',
          },
          'virtual-list': {
            itemHeight:
              'Hoogte van elke rij in pixels, of met variableHeight een typische hoogte voor rijen die nog niet zijn getoond.',
            variableHeight:
              'Laat elke rij zo hoog zijn als haar inhoud; rijen worden gemeten zodra ze in beeld komen.',
            items:
              'Volledige array van data-items om te renderen; alleen het zichtbare deel wordt op elk moment gemount.',
            overscan:
              'Aantal extra rijen weergegeven boven en onder het zichtbare venster om lege randen tijdens snel scrollen te verminderen.',
            viewportHeight: 'Pixelhoogte van de scrollende viewport.',
            scrollIndexChange:
              'Wordt geactiveerd met de index van de eerste rij die bovenaan de viewport zichtbaar is telkens wanneer de gebruiker scrollt.',
            scrollToIndex:
              'Scrollt de viewport zodat de rij op de gegeven index bovenaan verschijnt, afgekapt binnen de lijstgrenzen.',
          },
          'field-label': {
            forId:
              'id van de bijbehorende bediening; geeft een <label for> weer indien ingesteld, anders een <span>.',
            help: 'Hulp die via een infoknop naast het label wordt getoond en bij het tonen wordt aangekondigd, als platte tekst of als template.',
            icon: 'Optionele icooncomponent die vóór de labeltekst wordt weergegeven.',
            labelId:
              'id toegepast op het weergegeven labelelement zodat bedieningen ernaar kunnen verwijzen via aria-labelledby.',
            required: 'Toont een verplicht-indicator op het label.',
            optional:
              'Voegt na het label een gedempte notitie “(optioneel)” toe, tenzij ook required is ingesteld.',
            text: 'Labeltekst weergegeven binnen het labelelement.',
          },
          'field-messages': {
            error:
              'Foutmelding om te tonen; indien ingesteld wordt de hint verborgen en de melding aangekondigd als een alert.',
            hint: 'Hulptekst onder het veld getoond wanneer geen fout aanwezig is.',
            id: "Basis-id gebruikt om de aria-id's voor de fout- en hintelementen af te leiden.",
          },
          dialog: {
            closeRequested:
              'Wordt bij manualClose gemeld bij elke sluitpoging, zonder te sluiten.',
            manualClose:
              'Meldt elke sluitpoging via closeRequested en houdt het dialoogvenster open tot open false is.',
            modal:
              'Toont de dialoog modaal met een achtergrond; bij false zweeft hij niet-modaal en blijft de pagina erachter scrollbaar en interactief.',
            closeDisabled:
              'Schakelt de ingebouwde sluitknop uit, bijvoorbeeld tijdens het opslaan.',
            ariaLabel:
              'Toegankelijk label voor het dialoogvenster wanneer de koptekstslot geen zichtbare titel bevat.',
            closeOnBackdrop:
              'Sluit het dialoogvenster wanneer de gebruiker op het achtergrondgebied buiten het paneel klikt.',
            closeOnEscape:
              'Sluit het dialoogvenster wanneer de gebruiker op Escape drukt.',
            id: 'id toegepast op het native dialoogelement, automatisch gegenereerd indien weggelaten.',
            open: 'Of het dialoogvenster wordt getoond, in twee richtingen te binden via [(open)].',
            showClose: 'Toont de sluitknop in de dialoogkoptekst.',
            width: 'Breedte-instelling voor het dialoogpaneel.',
            closed:
              'Wordt geactiveerd wanneer het dialoogvenster sluit, ongeacht of het door de gebruiker of programmatisch werd gesloten.',
            opened:
              'Wordt geactiveerd zodra het dialoogvenster is getoond via showModal().',
            'DialogService.open':
              'Rendert een component als dialoogvenster en geeft de DialogRef ervan terug, waarvan result wordt vervuld met de waarde waarmee het venster sluit, of met undefined als het wordt weggeklikt. Accepteert invoerwaarden en een injector.',
            'DialogService.confirm':
              'Stelt een ja-neevraag in een kant-en-klaar dialoogvenster en wordt vervuld met true als de vraag wordt bevestigd, of met false als die wordt geannuleerd of weggeklikt. Accepteert een titel, een bericht, knopteksten, een danger-variant en een breedte.',
            'DialogService.closeAll':
              'Sluit elk dialoogvenster in het signaal dialogs, het nieuwste eerst, en vervult elk result met undefined.',
          },

          'toggle-chip': {
            ariaDescribedby:
              'Identificator van een element dat beschrijft wat de chip inschakelt, samen met de naam voorgelezen.',
            ariaLabel:
              'Toegankelijk label voor een chip waarvan de inhoud geen zichtbare tekst heeft.',
            changed:
              'Wordt geactiveerd met de nieuwe toestand telkens wanneer de gebruiker de chip omschakelt.',
            disabled: 'Schakelt de chip uit en blokkeert het omschakelen.',
            icon: 'Optionele icooncomponent die vóór de labeltekst wordt weergegeven.',
            selected:
              'Of de chip aan staat, in twee richtingen te binden via [(selected)].',
            size: 'Visuele grootte van de chip.',
          },
        },
        direction: 'Richting',
        knobDefaults: {
          'table-of-contents': {
            heading: 'Op deze pagina',
          },
          'sortable-list': {
            label: 'Plan voor vandaag',
            hint: 'Zet het belangrijkste bovenaan.',
          },
          'tag-input': {
            label: 'Ingrediënten',
            placeholder: 'Typ er een en druk op Enter',
            hint: 'Scheid ze met komma’s.',
          },
          lightbox: {
            ariaLabel: 'Reisfoto’s',
          },
          calendar: {
            label: 'Buurtactiviteiten',
          },
          carousel: {
            ariaLabel: 'Weekendwandelingen',
          },
          autocomplete: {
            label: 'Hondenras',
            placeholder: 'Begin met typen…',
            firstGroupLabel: 'Recent gebruikt',
            secondGroupLabel: 'Al het overige',
          },
          'avatar-group': {
            ariaLabel: 'Teamleden',
          },
          avatar: {
            alt: 'Gebruikersavatar',
          },
          button: {
            label: 'Druk op mij',
          },
          card: {
            headerText: 'Kaarttitel',
            bodyText:
              'Dit is de inhoud van de kaart. Deze kan elke tekst of elementen bevatten.',
            footerText: 'Voettekst',
          },
          checkbox: {
            label: 'Algemene voorwaarden accepteren',
          },
          'code-input': {
            label: 'Verificatiecode',
          },
          'color-picker': {
            label: 'Kleur',
            placeholder: 'Kies een kleur…',
          },
          'command-palette': {
            placeholder: 'Typ een opdracht of zoek…',
            emptyMessage: 'Geen overeenkomende opdrachten',
          },
          'date-picker': {
            label: 'Afspraakdatum',
          },
          'date-time-picker': {
            label: 'Repetitie',
            placeholder: 'Selecteer datum en tijd…',
          },
          divider: {
            label: 'OF',
          },
          dropdown: {
            label: 'Fruit',
            placeholder: 'Selecteer een fruit…',
            firstGroupLabel: 'Recent gebruikt',
            secondGroupLabel: 'Al het overige',
          },
          'empty-state': {
            title: 'Nog geen items',
            description: 'Ga aan de slag door je eerste item te maken.',
          },
          'file-uploader': {
            label: 'Bijlagen',
          },
          'form-field': {
            label: 'E-mailadres',
            hint: 'We gebruiken dit alleen om u te bereiken',
          },
          input: {
            label: 'Label',
            placeholder: 'Voer tekst in…',
          },
          menu: {
            ariaLabel: 'Actiemenu',
          },
          'multi-select': {
            label: 'Fruit',
            placeholder: 'Selecteer…',
            firstGroupLabel: 'Recent gebruikt',
            secondGroupLabel: 'Al het overige',
          },
          'number-input': {
            label: 'Waarde',
          },
          'progress-bar': {
            label: 'Bestanden uploaden',
          },
          radio: {
            label: 'Fruit',
          },
          'range-slider': {
            label: 'Prijsbereik',
          },
          rating: {
            label: 'Beoordeel je ervaring',
          },
          segmented: {
            label: 'Weergeven',
          },
          slider: {
            label: 'Volume',
          },
          spinner: {
            label: 'Laden',
          },
          stat: {
            label: 'Stappen vandaag',
            caption: 'ten opzichte van gisteren',
          },
          switch: {
            label: 'Schakel mij',
          },
          tag: {
            removeLabel: 'Tag verwijderen',
          },
          textarea: {
            label: 'Bericht',
            placeholder: 'Voer je bericht in…',
          },
          'time-picker': {
            label: 'Tijd',
            placeholder: 'Kies een tijd…',
          },
          'toggle-chip': { label: 'Donkere modus' },
          tooltip: {
            eaTooltip: 'Tooltips geven extra context bij hover of focus',
          },
          'transfer-list': {
            label: 'Rollen',
          },
          tree: {
            label: 'Bestandsboom',
          },
        },
      },
      sharedOptions: {
        fruitOptions: [
          { value: 'apple', label: 'Appel' },
          { value: 'banana', label: 'Banaan' },
          { value: 'cherry', label: 'Kers' },
          { value: 'date', label: 'Dadel' },
        ],
        appleDescription: 'Knapperig en zoet',
        bananaDescription: 'Zacht en rijp',
        viewOptions: [
          { value: 'day', label: 'Dag' },
          { value: 'week', label: 'Week' },
          { value: 'month', label: 'Maand' },
        ],
        themeOptions: [
          { value: 'light', label: 'Licht' },
          { value: 'dark', label: 'Donker' },
        ],
        monthOptions: [
          { value: 'jan', label: 'Januari' },
          { value: 'feb', label: 'Februari' },
          { value: 'mar', label: 'Maart' },
          { value: 'apr', label: 'April' },
          { value: 'may', label: 'Mei' },
          { value: 'jun', label: 'Juni' },
          { value: 'jul', label: 'Juli' },
          { value: 'aug', label: 'Augustus' },
          { value: 'sep', label: 'September' },
          { value: 'oct', label: 'Oktober' },
          { value: 'nov', label: 'November' },
          { value: 'dec', label: 'December' },
        ],
        breadcrumbHome: 'Home',
        breadcrumbProducts: 'Producten',
        breadcrumbElectronics: 'Elektronica',
        breadcrumbComputers: 'Computers',
        breadcrumbLaptops: 'Laptops',
        breadcrumbMacBookPro: 'MacBook Pro',
        breadcrumbDashboard: 'Dashboard',
        breadcrumbSettings: 'Instellingen',
        typedPlaceholderHints: [
          'Vertel ons over je project…',
          'Waarmee kunnen we je helpen?',
          'Deel een link naar een ontwerp dat je mooi vindt…',
        ],
      },
    },
  },
};
