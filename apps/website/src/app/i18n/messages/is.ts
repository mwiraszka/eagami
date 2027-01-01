import type { WebMessages } from '../web-messages.types';

export const is: WebMessages = {
  common: {
    skipToContent: 'Fara í meginefni',
    brandHome: 'Eagami heim',
    primaryNavLabel: 'Aðalvalmynd',
    themeToggleTooltip: 'Skipta um þema',
    themeToggleLabel: next =>
      `Skipta yfir í ${next === 'light' ? 'ljósan' : 'dökkan'} ham`,
    localeMenuLabel: 'Tungumál',
    localeMenuTooltip: 'Breyta tungumáli',
    activeLocale: label => `Núverandi tungumál: ${label}`,
    footer: {
      copyright: year => `© ${year} Eagami.`,
      allRightsReserved: 'Öll réttindi áskilin.',
      navLabel: 'Síðufótur',
      siteHeading: 'Um',
      libraryHeading: 'Eagami UI',
      guidesHeading: 'Leiðbeiningar',
      integrationsHeading: 'Samþættingar',
      resourcesHeading: 'Tilföng',
      legalHeading: 'Lagalegt',
      homeLink: 'Forsíða',
      contactLink: 'Hafa samband',
      sourceCodeLink: 'Frumkóði',
      npmLink: 'npm',
    },
    codeSnippet: {
      copyLabel: 'Afrita á klippiborð',
      label: 'Kóðadæmi',
    },
    copyLinkLabel: 'Fá URL-tengil á þennan hluta',
  },
  home: {
    metaTitle: 'Eagami',
    metaDescription:
      'Glæsileg vefhönnun og heimili Eagami UI: létt, aðgengilegt Angular einingasafn.',
    hero: {
      tagline: 'glæsileg vefhönnun.',
      ctaPrimary: 'Hafa samband',
      scrollHint: 'Skrunaðu að þjónustu',
    },
    services: {
      title: 'Byggingareiningar',
      heading: 'Sérsmíðaðir og fullbúnir vefir',
      lede: 'Hver vefur er hannaður og smíðaður frá grunni. Veldu eiginleikana þína og sjáðu hann lifna við.',
      features: [
        {
          id: 'accounts',
          title: 'Notendaaðgangar',
          hint: 'Innskráning, nýskráning og stjórnborð',
        },
        { id: 'payments', title: 'Greiðslur', hint: 'Greiðsluferli og áskriftargjöld' },
        { id: 'bookings', title: 'Bókanir', hint: 'Tímapantanir og ráðgjöf' },
        {
          id: 'events',
          title: 'Viðburðadagatal',
          hint: 'Næstu dagsetningar og nánari upplýsingar',
        },
        {
          id: 'gallery',
          title: 'Myndasöfn',
          hint: 'Albúm sem líta vel út alls staðar',
        },
        {
          id: 'reviews',
          title: 'Umsagnir',
          hint: 'Einkunnir frá raunverulegum viðskiptavinum',
        },
        { id: 'search', title: 'Leit', hint: 'Finndu hvað sem er á vefnum' },
        { id: 'cms', title: 'Efnisvinnsla', hint: 'Uppfærðu síður án forritara' },
        {
          id: 'languages',
          title: 'Fjöltyngi',
          hint: 'Hvaða tungumál sem er, greint sjálfkrafa',
        },
        { id: 'theming', title: 'Þemu', hint: 'Dökkur hamur og sérsniðnir litir' },
        {
          id: 'analytics',
          title: 'Tölfræði',
          hint: 'Uppruni umferðar og sérsniðnir atburðir',
        },
        { id: 'email', title: 'Tölvupóstur', hint: 'Kvittanir og tilkynningar' },
        { id: 'chat', title: 'Netspjall', hint: 'Svaraðu gestum í rauntíma' },
        {
          id: 'maps',
          title: 'Kort og staðsetning',
          hint: 'Leiðarlýsing og opnunartími',
        },
        {
          id: 'pwa',
          title: 'Uppsetjanlegt app',
          hint: 'Á heimaskjánum, líka án nettengingar',
        },
      ],
      showMore: 'Sýna fleiri',
      showFewer: 'Sýna færri',
      uiNote: {
        before: 'Öll verkefni eru byggð á',
        link: 'Eagami UI',
        after:
          ', einingasafni sem við þróum sjálf, fyrir samræmt og nútímalegt sjónrænt yfirbragð á öllum vefnum.',
      },
      demo: {
        brand: 'Fyrirtækið þitt',
        nav: ['Vörur', 'Um okkur'],
        greeting: 'Halló.',
        tagline: 'Velkomin á nýja vefinn þinn.',
        product: 'Varan þín',
        price: '32 $',
        addToCart: 'Setja í körfu',
        pay: 'Greiða 32,00 $',
        checkoutNote: 'Örugg greiðsla með korti eða rafrænu veski',
        welcome: 'Gaman að sjá þig aftur, Sam',
        orders: '2 pantanir á leiðinni',
        visitors: 'Gestir í þessari viku',
        aboutLabel: 'Um okkur',
        aboutTitle: 'Sagan okkar',
        receiptSent: 'Kvittun send á sam@example.com',
        install: 'Setja upp',
        search: 'Leita',
        edit: 'Breyta',
        chatGreeting: 'Hæ! Hvernig getum við aðstoðað?',
        bookTitle: 'Bókaðu tíma',
        book: 'Bóka',
        eventsTitle: 'Næstu viðburðir',
        events: ['Opið hús', 'Verkleg vinnustofa', 'Sumarkynning'],
        galleryTitle: 'Myndasafn',
        mapTitle: 'Finndu okkur',
        mapHours: 'Opið í dag, 9–17',
      },
    },
    process: {
      title: 'Vegferðin',
      heading: 'Með þér frá upphafi til enda',
      websiteGroup: 'Þróun',
      maintenanceGroup: 'Viðhald',
      steps: [
        {
          title: 'Lén og hýsing',
          description: 'Skráð, uppsett og í þinni eigu til frambúðar.',
        },
        {
          title: 'Vörumerki og hönnun',
          description: 'Merki, litapalletta og hvert snið.',
        },
        { title: 'Smíði', description: 'Hraður, aðgengilegur og skalanlegur.' },
        {
          title: 'Útgáfa',
          description: 'Ótakmarkaðar endurskoðanir fram að útgáfudegi.',
        },
        {
          title: 'Áframhaldandi umsjón',
          description: 'Hýsing, uppfærslur, breytingar og tölfræði, í hverjum mánuði.',
        },
      ],
    },
    projects: {
      title: 'Útgefið',
      heading: 'eagami í raunheimum',
      lede: 'Vefir og öpp í loftinu sem við hönnuðum, smíðuðum og sjáum enn um.',
      visit: domain => `Fara á ${domain}`,
      recordingLabel: project => `Skjáupptaka af ${project}`,
      tags: {
        stripe: 'Stripe-áskriftir',
        affiliates: 'Rakning tilvísana',
        songRecognition: 'Lagagreining',
        audioAnalysis: 'Hljóðgreining',
        playableChords: 'Spilanlegir hljómar',
        midiExport: 'MIDI-útflutningur',
        cms: 'Efnisritill',
        spreadsheetImports: 'Innflutningur töflureikna',
        gameReplays: 'Endurspilun skáka',
        avatarUploads: 'Upphleðsla prófílmynda',
        events: 'Viðburðadagatal',
        accounts: 'Notendaaðgangar',
        emailAlerts: 'Tölvupósttilkynningar',
        friendRequests: 'Vinabeiðnir',
        tapToCall: 'Ýta til að hringja',
        analytics: 'Vafrakökulaus tölfræði',
        charts: 'Gagnvirk gröf',
        search: 'Leit',
        richResults: 'Ítarlegar leitarniðurstöður',
        darkMode: 'Dökkur hamur',
        installable: 'Uppsetjanlegt app',
        sectionMenus: 'Kaflavalmyndir',
        ticketSales: 'Miðasala',
        qrCheckIn: 'Innritun með QR-kóða',
        venueMaps: 'Kort af stöðum',
        bilingual: 'Tvítyngt',
      },
      features: 'Features',
      stories: [
        {
          id: 'wawasocial',
          description:
            'Heldur fjölbreytta félagsviðburði í Varsjá, meðal annars kvöld fyrir einhleypa, borðspilakvöld og hittinga fyrir útlendinga.',
        },
        {
          id: 'chordbomb',
          description:
            'Þekkir lagið sem spilast í kringum þig og finnur út hljómaganginn.',
        },
        {
          id: 'londonchess',
          description: 'Miðstöð fyrir London Chess Club og skákviðburði í London, ON.',
        },
        {
          id: 'brewskibets',
          description: 'Rakning fyrir óformleg veðmál milli vina, gerð upp í bjór.',
        },
        {
          id: 'circaesthetics',
          description: 'Stofa í fegrunar-inngripsröntgenfræði með aðsetur í London, ON.',
        },
      ],
    },
    contact: {
      title: 'Ertu með verkefni í huga?',
      lede: 'Hefjumst handa!',
      success: 'Takk fyrir skilaboðin. Þú færð svar fljótlega.',
      nameLabel: 'Nafn',
      namePlaceholder: 'Nafnið þitt',
      emailLabel: 'Netfang',
      emailPlaceholder: 'thu@daemi.is',
      emailInvalid: 'Vinsamlegast sláðu inn gilt netfang',
      messageLabel: 'Skilaboð',
      placeholderHints: [
        'Hæ! Ég er að vinna að aukaverkefni og gæti þurft aðstoð með framendann...',
        'Leita að einhverjum til að byggja vefsíðu fyrir litla fyrirtækið okkar...',
        'Stutt spurning um einingasafnið áður en ég byrja...',
      ],
      submit: 'Senda skilaboð',
      sentToast: 'Skilaboð send',
      errorMessage:
        'Því miður, eitthvað fór úrskeiðis. Vinsamlegast sendu tölvupóst beint á info@eagami.com.',
    },
  },
  privacy: {
    metaTitle: 'Persónuverndarstefna | Eagami',
    metaDescription: 'Hverju eagami.com safnar og hverju ekki.',
    title: 'Persónuverndarstefna',
    lastUpdated: date => `Síðast uppfært: ${date}`,
    languageNote:
      'Þessari stefnu er aðeins viðhaldið á ensku. Þýddar útgáfur eru eingöngu til hægðarauka.',
  },
  terms: {
    metaTitle: 'Notkunarskilmálar | Eagami',
    metaDescription: 'Skilmálar fyrir notkun á eagami.com og Eagami UI einingasafninu.',
    title: 'Notkunarskilmálar',
    lastUpdated: date => `Síðast uppfært: ${date}`,
    languageNote:
      'Þessum skilmálum er aðeins viðhaldið á ensku. Þýddar útgáfur eru eingöngu til hægðarauka.',
  },
  notFound: {
    metaTitle: 'Síða fannst ekki | Eagami',
    metaDescription: 'Síða fannst ekki.',
    eyebrow: '404',
    title: 'Síða fannst ekki',
    lede: 'Síðan sem þú leitaðir að er ekki til eða hefur verið flutt.',
    cta: 'Til baka á forsíðu',
  },
  ui: {
    changelog: {
      title: 'Breytingaskrá',
      metaTitle: 'Breytingaskrá | Eagami UI',
      metaDescription: 'Útgáfusaga Eagami UI Angular íhlutasafnsins.',
      lede: (pkg, version, history) =>
        `Hér að neðan eru allar helstu breytingar á ${pkg} safninu frá útgáfu ${version}. Alla söguna má sjá í ${history}.`,
      historyInline: 'CHANGELOG.md á GitHub',
      migrationGuide: 'Flutningsleiðbeiningar',
    },
    shell: {
      changelog: 'Breytingaskrá',
      sidebarLabel: 'Hliðarstika skjölunar',
      menu: 'Valmynd skjölunar',
      navLabel: 'Skjölun',
      overview: 'Yfirlit',
      setup: 'Uppsetning',
      designTokens: 'Hönnunartóknar',
      themeBuilder: 'Þemasmiður',
      icons: 'Táknmyndir',
      i18n: 'Alþjóðavæðing',
      accessibility: 'Aðgengi',
      components: 'Einingar',
    },
    index: {
      metaTitle: 'Eagami UI',
      metaDescription:
        'Létt, aðgengilegt Angular einingasafn byggt á CSS sérsniðnum eiginleikum.',
      title: 'Yfirlit',
      ledeBefore: 'er létt, aðgengilegt Angular einingasafn.',
      ledeAfter:
        'Skynsamleg sjálfgildi strax úr kassanum, með fullkomlega sérsniðanlegri hönnun sem hentar hvaða vörumerki sem er.',
      principlesHeading: 'Hönnunarreglur',
      principles: [
        {
          title: 'Aðgengilegt',
          body: 'Lyklaborðsstýring, fókusstjórnun, stuðningur við skjálesara og meðhöndlun minnkaðrar hreyfingar eru innbyggð í hverja einingu.',
        },
        {
          title: 'Létt',
          body: 'Hver eining er flutt inn sjálfstætt og pakkinn afhendir aðeins það sem þú notar.',
        },
        {
          title: 'Þemanlegt',
          body: 'Fullkomlega sérsniðanlegt með hönnunartóknum en heldur samræmdu útliti á öllum síðum. Ljós og dökk afbrigði fylgja saman og fylgja sjálfgefið kerfisstillingu notandans.',
        },
        {
          title: 'Staðfært',
          body: 'Innbyggður einingatexti fylgir á öllum studdum tungumálum.',
        },
        {
          title: 'Nútímalegt',
          body: 'Reglulega uppfært með nýjustu Angular eiginleikum og nútímalegum vefstöðlum.',
        },
        {
          title: 'Opið',
          body: 'Hver eining er einfalt Angular og CSS án bindingar við söluaðila, svo hægt er að lesa frumkóðann, afrita hann eða breyta honum eins og hverjum öðrum kóða í verkefninu þínu.',
        },
      ],
      showcase: {
        button: 'Ýttu á mig',
        toggle: 'Skiptu um',
        tick: 'Hakaðu við mig',
        tag: 'Merkimiði',
        badge: 'Merki',
        tooltip: 'Viðbótarupplýsingar birtar í ábendingu',
        exploreMore: '...skoða fleiri einingar',
        list: 'Listi',
        grid: 'Rúðunet',
        table: 'Tafla',
        radioThis: 'Þetta',
        radioThat: 'Hitt',
        option1: 'Valkostur 1',
        option2: 'Valkostur 2',
        option3: 'Valkostur 3',
        toastButton: 'Ýtt á hnapp',
        toastToggleOn: 'Kveikt á rofa',
        toastToggleOff: 'Slökkt á rofa',
        toastTickOn: 'Hakað í reit',
        toastTickOff: 'Afhakað úr reit',
        ariaView: 'Sýnisskoðun',
        ariaSlider: 'Sýnissleði',
        ariaRating: 'Sýniseinkunn',
        ariaLayout: 'Sýnisútlit',
        ariaColor: 'Sýnislitur',
        ariaSelect: 'Sýnisval',
        ariaDate: 'Sýnisdagsetning',
        ariaMultiSelect: 'Sýnis-fjölval',
        msMusic: 'Tónlist',
        msTravel: 'Ferðalög',
        msFood: 'Matur',
      },
      theme: {
        heading: 'Gerðu það að þínu',
        ledeBefore: '',
        ledeLink: 'Hönnunartóknar',
        ledeAfter:
          ' eru það sem gefur hverju Eagami-verkefni sérstakan persónuleika: aðlaganlegir litir, letur, bil, horn, skuggar og hreyfing, allt notað á heilu vefsíðuna eða forritið. Breyttu nokkrum hér að neðan til að sjá hvernig þau hafa áhrif á einingarnar.',
        brandColor: 'Vörumerkjalitur',
        radius: 'Hornaradíus',
        font: 'Letur',
        fontDefault: '(sjálfgefið)',
        reset: 'Endurstilla',
      },
      comparison: {
        heading: 'Í samanburði',
        lede: 'Valkostirnir sem móta daglega vinnu með Angular-íhlutasafni, hlið við hlið.',
        featureColumn: 'Eiginleiki',
        rows: [
          {
            feature: 'Stílunarlíkan',
            eagami: 'Sérsniðnir CSS-eiginleikar',
            material: 'Sass og Material 3-tákn',
            primeng: 'Hönnunartákn og þemaforstillingar',
            spartan: 'Tailwind CSS, afritað í appið þitt',
          },
          {
            feature: 'Innbyggðar þýðingar',
            eagami: '15 tungumál, skiptanleg í keyrslu',
            material: 'Þú leggur til þínar eigin',
            primeng: 'Þú leggur til þínar eigin',
            spartan: 'Þú leggur til þínar eigin',
          },
          {
            feature: 'Krefst CSS-ramma',
            eagami: 'Nei',
            material: 'Nei',
            primeng: 'Nei',
            spartan: 'Tailwind CSS',
          },
          {
            feature: 'Háðir pakkar umfram Angular',
            eagami: 'Engir',
            material: 'Angular CDK',
            primeng: 'Angular CDK og PrimeUIX-pakkar',
            spartan: 'Angular CDK, Tailwind CSS og hjálparpakkar',
          },
        ],
      },
    },
    setup: {
      metaTitle: 'Uppsetning | Eagami UI',
      metaDescription:
        'Settu upp @eagami/ui, tengdu altæka stílblaðið og leturgerðir, og endurhladdu flipa sem stóðu opnir yfir uppfærslu.',
      title: 'Uppsetning',
      ngAddLabel: 'Settu upp og stilltu allt með einni skipun:',
      manualLabel: 'Eða settu það upp handvirkt:',
      installLabel: 'Settu upp pakkann:',
      or: 'eða',
      stylesheetLabel: {
        before: 'Bættu altæka stílblaðinu við í',
        after: ':',
      },
      fontsLabel: {
        before: 'Hladdu leturgerðunum í',
        after: ':',
      },
      reloadLabel: {
        before: 'Skráðu endurhleðslu flipa sem stóðu opnir yfir uppfærslu í',
        after: ':',
      },
      firstComponentHeading: 'Fyrsta einingin þín',
      formsHeading: 'Eyðublöð',
      formsBody:
        'Eyðublaðaeiningar virka með merkjaeyðublöðum, viðbragðseyðublöðum og sniðmátsdrifnum eyðublöðum. Í merkjaeyðublaði fylgja skyldumerkið, óvirka staðan, mörkin og villuskilaboðin reitnum.',
    },
    integrations: {
      heading: 'Út fyrir Angular',
      intro:
        'Hönnunartóknar Eagami eru óháðir veflausnarramma. Afritaðu sjálfstæðar samþættingarleiðbeiningar í verkefni utan Angular eða notaðu véllesanlega tóknaútflutninginn beint.',
      reactLink: 'Samþættingarleiðbeiningar fyrir React',
      flutterLink: 'Samþættingarleiðbeiningar fyrir Flutter',
      tokensLink: 'Hönnunartóknar sem JSON',
    },
    themeBuilder: {
      metaTitle: 'Þemasmiður | Eagami UI',
      metaDescription:
        'Búðu til WCAG-yfirfarna litatöflu fyrir ljósa og dökka stillingu út frá vörumerkjalitunum þínum og afritaðu svo veitustillingarnar eða CSS.',
      title: 'Þemasmiður',
      lede: 'Veldu vörumerkjalitina þína og Eagami UI leiðir út heildstæðan 50–900 kvarða í OKLCH-rými, athugar WCAG-birtuskil hans í ljósri og dökkri stillingu og réttir þér <code>provideEagamiUi()</code>-stillinguna tilbúna til notkunar.',
      primaryLabel: 'Aðallitur',
      secondaryLabel: 'Aukalitur',
      focusLabel: 'Fókuslitur',
      focusHint: 'Valkvætt. Skildu eftir autt til að sýna fókus í aðallitnum.',
      contrastPass: 'Uppfyllir WCAG 2.2 AA birtuskil í bæði ljósri og dökkri stillingu',
      contrastFailIntro: 'Sumar samsetningar ná ekki WCAG AA birtuskilamörkunum:',
      previewHeading: 'Forskoðun',
      previewButton: 'Byrja',
      previewSwitch: 'Tilkynningar',
      previewTimeline1: 'Reikningur',
      previewTimeline2: 'Prófíll',
      previewTimeline3: 'Lokið',
      previewNavOverview: 'Yfirlit',
      previewNavEvents: 'Viðburðir',
      previewNavMembers: 'Meðlimir',
      previewTitle: 'Velkomin aftur',
      previewBody: 'Svona óx samfélagið þitt í þessari viku.',
      previewLink: 'Sjá allar skýrslur',
      previewChartTitle: 'Nýir meðlimir',
      previewSeriesThisWeek: 'Þessi vika',
      previewSeriesLastWeek: 'Síðasta vika',
      previewDateLabel: 'Næsti hittingur',
      previewTimelineTitle: 'Fyrstu skrefin',
      exportHeading: 'Útflutningur',
      exportConfigLabel: 'Angular-stilling',
      exportCssLabel: 'CSS-breytur',
    },
    tokens: {
      metaTitle: 'Hönnunartóknar | Eagami UI',
      metaDescription:
        'CSS sérsniðnir eiginleikar fyrir liti, leturfræði, bil, upphækkun, lögun og hreyfingu.',
      title: 'Hönnunartóknar',
      lede: 'Hönnunartóknar eru CSS sérsniðnu eiginleikarnir sem keyra hverja einingu í safninu: liti, leturfræði, bil, upphækkun, lögun og hreyfingu. Vísaðu í þessa tóknar í þínum eigin stílum með <code>var(--token-name)</code> til að halda sjónrænu samræmi um allt forritið.',
      sections: {
        theming: 'Þemun',
        palette: 'Litaspjald vörumerkis',
        colors: 'Litir',
        typography: 'Leturfræði',
        spacing: 'Bil',
        elevation: 'Upphækkun',
        shape: 'Lögun',
        motion: 'Hreyfing',
      },
      themingRootBefore:
        'Sérhvern hönnunartókna Eagami má yfirskrifa, svo safnið lagar sig að hvaða vörumerki sem er. Yfirskrifaðu hvaða tókna sem er á <code>:root</code> til að þemata allt safnið:',
      themingScopedBefore:
        'Eða afmarkaðu yfirskriftir við einstakar einingar þar sem það hentar:',
      paletteIntro:
        'Sendu eitt vörumerkjahex til <code>provideEagamiUi()</code> og safnið leiðir út fullan kvarða með tíu tónum (50 til 900) í <a href="https://www.w3.org/TR/css-color-4/#ok-lab" target="_blank" rel="noopener noreferrer"><span>OKLCH</span></a> rými, heldur litblæ og litmettun stöðugri á meðan birta er stigin. Útleiddu tónarnir mata hvern <code>--color-brand-*</code> tókna í bæði ljósum og dökkum ham:',
      paletteOverrides:
        'Festu ákveðna tóna eða endurúthlutaðu hvaða útleiddi tónn liggur að baki hverju merkingarhlutverki:',
      paletteFocus:
        'Fókushringir fylgja aðallitnum. Þegar litur vörumerkisins minnir á villu eða viðvörun skaltu gefa fókus sinn eigin lit:',
      paletteContrast:
        'Hver vörumerkjahlutverkspörun (texti á yfirborði, yfirborð á striga) er athuguð gagnvart <a href="https://www.w3.org/TR/WCAG22/" target="_blank" rel="noopener noreferrer"><span>WCAG 2.2 Level AA</span></a> við ræsingu. Samsetning sem stenst ekki kastar villu áður en forritið hleðst, svo birtuskilavilla í vörumerkjalit næst við ræsingu frekar en í framleiðslu.',
      paletteBuilderIntro: 'Búðu til og forskoðaðu litatöfluna þína sjónrænt í',
      paletteBuilderLink: 'þemasmiðnum',
      elevationDrop: 'Slagskuggar',
      elevationRelief: 'Upphleyping og dæld',
      elevationReliefBefore:
        '<code>--shadow-bevel</code> parar innfellda hápunkta (efst) við innfelldan skugga (neðst) fyrir yfirborð sem á að lesast sem upphækkað. <code>--shadow-well</code> snýr lýsingunni við fyrir innfellt útlit. Sameinaðu með <code>--shadow-*</code> fyrir umhverfisslagskugga: <code>box-shadow: var(--shadow-bevel), var(--shadow-sm);</code>',
      colorsPrimary: 'Aðallitur',
      colorsSecondary: 'Aukalitur',
      colorsNeutral: 'Hlutlaust',
      colorsSemantic: 'Merkingarlegt',
      typographyFamilies: 'Leturfjölskyldur',
      typographySizes: 'Stærðir',
      typographyWeights: 'Þykktir',
      typographyComposites: 'Samsettir stílar',
      typographyCompositesBefore:
        'Samsettir tóknar búnta saman stærð, þykkt, línuhæð (og stundum fjölskyldu) fyrir tiltekið hlutverk. <code>--text-section-heading-*</code> er fyrsti samsetti tókninn sem festir leturfjölskyldu, notaðu hann fyrir <code>&lt;h2&gt;</code> undirkaflaheiti á skjölunar- og markaðssíðum.',
      typographySectionHeadingSample: 'Kaflaheiti vörumerkjaröddunar',
      motionSimulate: 'Hermir',
      motionDurations: 'Tímalengdir',
      motionEasings: 'Mýkingar',
      integrationsIntro:
        'Allir ofangreindir hönnunartóknar eru óháðir veflausnarramma. Fyrir verkefni utan Angular er nóg að rétta gervigreindarfulltrúa þínum sjálfstæðar samþættingarleiðbeiningar, eða láta hann nota véllesanlega tóknaútflutninginn beint.',
    },
    icons: {
      metaTitle: 'Táknmyndir | Eagami UI',
      metaDescription: 'Táknmyndasett sem fylgir @eagami/ui.',
      title: 'Táknmyndir',
      lede: 'Sjálfstæðar Angular einingar sem erfa lit sinn og kvarðast með <code>font-size</code>, svo þær birtast í hvaða stærð sem er. Flestar eru leiddar af <a href="https://feathericons.com/" target="_blank" rel="noopener noreferrer"><span>Feather Icons</span></a> eftir <a href="https://github.com/colebemis" target="_blank" rel="noopener noreferrer"><span>Cole Bemis</span></a> undir <a href="https://github.com/feathericons/feather/blob/master/LICENSE" target="_blank" rel="noopener noreferrer"><span>MIT leyfinu</span></a>; afgangurinn eru frumlegar Eagami UI táknmyndir. Einnig má teikna Feather táknmyndir með þynnri eða þykkari strikum. Smelltu á táknmynd til að afrita veljara hennar.',
      filterLabel: 'Sía táknmyndir',
      filterPlaceholder: 'Leita að táknmyndum',
      filterClearLabel: 'Hreinsa leit',
      categoryFeather: 'Feather',
      categoryEagami: 'Eagami UI',
      categoryBrand: 'Vörumerki',
      countAll: count => `${count} táknmyndir`,
      countFiltered: (shown, total) => `${shown} af ${total} táknmyndum`,
      noResults: 'Engar táknmyndir passa við leitina þína',
      brandTitle: 'Vörumerkjatáknmyndir',
      brandIntro:
        'Vörumerkjatáknmyndirnar í listanum hér að neðan sýna vörumerki þriðju aðila og eru aðeins veittar til nafnnota, þ.e. til að bera kennsl á vörumerkið sem þær tákna í viðmóti (hnappur fyrir "Skrá inn með Google", tengill fyrir "Deila á Facebook" o.s.frv.). Þær eru ekki með leyfi til almennra skreytingarnota. Notendur bera ábyrgð á að fylgja leiðbeiningum hvers vörumerkis:',
      brandLinks: {
        brandAssets: 'Vörumerkjaefni',
        brandCenter: 'Vörumerkjamiðstöð',
        brandGuidelines: 'Vörumerkjaleiðbeiningar',
        brandResources: 'Vörumerkjaúrræði',
        brandToolkit: 'Vörumerkjaverkfæri',
        brandingGuidelines: 'Leiðbeiningar um ásýnd',
        cncfBrandGuidelines: 'Vörumerkjaleiðbeiningar CNCF',
        designGuidelines: 'Hönnunarleiðbeiningar',
        logoAndBrandAssets: 'Merki og vörumerkjaefni',
        logoAndUsage: 'Merki og notkun',
        logoCenter: 'Merkjamiðstöð',
        logosAndGraphics: 'Merki og grafík',
        logosAndUsage: 'Merki og notkun',
        logosAndUsagePolicy: 'Stefna um merki og notkun',
        mediaKit: 'Fjölmiðlapakki',
        mediaResources: 'Efni fyrir fjölmiðla',
        pressKit: 'Fréttapakki',
        signInBrandingGuidelines: 'Leiðbeiningar um ásýnd innskráningar',
        trademarkAndBrandGuidelines: 'Leiðbeiningar um vörumerki og auðkenni',
        website: 'Vefsíða',
      },
    },
    i18n: {
      metaTitle: 'Alþjóðavæðing | Eagami UI',
      metaDescription:
        'Innbyggður einingatexti á 15 svæðum, með skiptingu á keyrslutíma og yfirskriftum fyrir einstaka strengi.',
      title: 'Alþjóðavæðing',
      lede: 'Hver innbyggður strengur (ARIA merkimiðar, staðgenglar, tóm ástönd, stýringar dagsetningarvelju) fylgir á 15 svæðum. Stilltu eitt fyrir allt forritið, skiptu á keyrslutíma eða yfirskrifaðu einstaka strengi.',
      supportedHeading: 'Studd svæði',
      quickSetupHeading: 'Hröð uppsetning',
      quickSetupBefore:
        'Bættu <code>provideEagamiUi()</code> við stillingar forritsins og skráðu tungumálin sem þú notar með <code>locales</code>. Enska fylgir alltaf með og aðeins þau tungumál sem þú skráir bætast í pakkann.',
      lazyHeading: 'Hleðsla eftir þörfum',
      lazyBefore:
        'Skráðu <code>localeLoaders</code> í stað <code>locales</code>: tungumál er sótt í fyrsta sinn sem það er virkjað og er því ekki í upphafspakkanum. Láttu hvern hlaðara vísa á einingu sem endurútflytur eitt tungumálasafn og forhlaðaðu með <code>loadLocale()</code> þegar skiptingin á að gerast samstundis.',
      liveDemoHeading: 'Lifandi sýnishorn',
      liveDemoIntro:
        'Veldu svæði og horfðu á einingarnar hér að neðan taka upp samsvarandi strengi og dagsetningarsnið.',
      runtimeSwitchHeading: 'Skipting á keyrslutíma',
      runtimeSwitchBefore:
        'Sprautaðu inn <code>EagamiI18nService</code> og kallaðu á <code>setLocale()</code>. Virka svæðið er merki, svo hver eining birtist aftur með nýju strengjunum án endurnýjunar.',
      perStringHeading: 'Yfirskriftir fyrir einstaka strengi',
      perStringBefore:
        'Sendu <code>messages</code> hlut ásamt svæðinu til að skipta út einstökum strengjum. Allt sem þú sleppir fellur aftur á sjálfgildi svæðisins.',
      perStringAfter:
        'Flestar einingar bjóða einnig upp á einstök skilaboðainntök (t.d. <code>placeholder</code> á <code>&lt;ea-dropdown&gt;</code>) fyrir einstaka yfirskriftir á notkunarstað.',
      frenchSpacingHeading: 'Frönsk bilahjálp',
      frenchSpacingBody:
        'Frönsk leturfræði býst við mjóu órjúfanlegu bili á undan <code>? ! : ; »</code> og á eftir <code>«</code>. Útflutta <code>frenchSpacing()</code> hjálpin breytir venjulegum bilum í þínum eigin frönsku strengjum (safnið meðhöndlar innfelldu frönsku skilaboðin sín innbyrðis).',
      demoLocaleLabel: 'Svæði',
      demoDirectionLabel: 'Stefna',
    },
    accessibility: {
      metaTitle: 'Aðgengi | Eagami UI',
      metaDescription:
        'WCAG 2.2 AA samræmi, fullur lyklaborðsstuðningur og einingar sem vinna vel með skjálesurum, staðfest með hverri útgáfu.',
      title: 'Aðgengi',
      lede: 'Hver eining er byggð samkvæmt fremstu aðgengisstöðlum vefsins: rétt merkingarfræði, fullur lyklaborðsstuðningur, fókusstjórnun og tilkynningar skjálesara virka strax án frekari vinnu.',
      conformanceHeading: 'Samræmi',
      conformanceBody:
        'Safnið samræmist <a href="https://www.w3.org/TR/WCAG22/" target="_blank" rel="noopener">WCAG 2.2 Level AA</a>, staðlinum sem flestum stofnunum og fyrirtækjum er skylt að uppfylla, og fylgir opinberum leiðbeiningum W3C um gerð hvers konar stýringa, frá gluggum og valmyndum til sleða og dagsetningarvelja. Tilkynningar skjálesara fylgja með á öllum studdum tungumálum, svo hjálpartækni talar alltaf tungumál notandans.',
      builtInHeading: 'Innbyggt aðgengi',
      builtInItems: [
        {
          title: 'Merkingarfræði',
          body: 'Innbyggð stök þar sem hægt er, skýr ARIA hlutverk, ástönd og eiginleikar annars staðar. Ástönd eins og expanded, selected, checked, invalid og busy eru alltaf aðgengileg forritunarlega, aldrei aðeins í gegnum stíla.',
        },
        {
          title: 'Lyklaborðsstuðningur',
          body: 'Fullkomin APG lyklaborðsmynstur: roving tabindex, örvatakkastýring, Home og End, Escape til að loka og Enter eða bilslá til að virkja, með örvameðhöndlun sem tekur tillit til RTL.',
        },
        {
          title: 'Fókusstjórnun',
          body: 'Gluggar og veljur halda fókus innan sín á meðan þau eru opin og skila honum á kveikjuna við lokun. Fókusvísar eru alltaf sýnilegir og aldrei bældir.',
        },
        {
          title: 'Tilkynningar skjálesara',
          body: 'Toast skilaboð, tilkynningar, staðfestingarvillur og ósamstilltar ástandsbreytingar eru tilkynntar í gegnum lifandi svæði með viðeigandi kurteisisstigi.',
        },
        {
          title: 'Minnkuð hreyfing',
          body: 'Hreyfimyndir virða prefers-reduced-motion miðlunarfyrirspurnina alls staðar.',
        },
        {
          title: 'Birtuskil',
          body: 'Sjálfgefnu ljósu og dökku þemun uppfylla birtuskilakröfur WCAG, og þemaverkfærin merkja samsetningar sem falla undir AA.',
        },
      ],
      labelsHeading: 'Aðgengileg nöfn',
      labelsBefore:
        'Einingar sem birta texta merkja sig sjálfar. Allt sem er aðeins táknmynd eða myndrænt býður upp á <code>aria-label</code> inntak (með staðfærðum sjálfgildum fyrir innbyggðar stýringar eins og hreinsunar-, lokunar- og frávísunarhnappa), og formreitir tengja <code>label</code>, vísbendingar og villuskilaboð við stýringuna með <code>aria-describedby</code> sjálfkrafa.',
      labelsAfter:
        'Gefðu upp <code>label</code> eða <code>aria-label</code> fyrir stýringar án sýnilegs texta og einingin sér um afganginn: nöfn, vísbendingar og villuskilaboð haldast sjálfkrafa tengd saman.',
      testingHeading: 'Staðfest með hverri útgáfu',
      testingBody:
        'Hver eining er athuguð samkvæmt viðurkenndum aðgengisreglum í hvert sinn sem hún breytist, og útgáfa fer aðeins út þegar allar athuganir standast, svo aðgengið sem þú sérð hér helst þegar safnið þróast.',
    },
    component: {
      metaTitle: name => `${name}-eining | Eagami UI`,
      metaDescription: name =>
        `Angular-eining ${name}: lifandi sýnishorn, API-tilvísun og þemun með CSS-breytum.`,
      names: {
        accordion: 'Harmonikulisti',
        alert: 'Viðvörun',
        autocomplete: 'Sjálfvirk útfylling',
        avatar: 'Notandamynd',
        'avatar-editor': 'Notandamyndaritill',
        'avatar-group': 'Notandamyndahópur',
        badge: 'Merki',
        'bar-chart': 'Súlurit',
        breadcrumbs: 'Brauðmolaslóð',
        button: 'Hnappur',
        calendar: 'Dagatal',
        'candlestick-chart': 'Kertarit',
        card: 'Spjald',
        carousel: 'Hringekja',
        checkbox: 'Gátreitur',
        'code-input': 'Kóðainnsláttur',
        'color-picker': 'Litaval',
        'command-palette': 'Skipanaspjald',
        'copy-button': 'Afritunarhnappur',
        'data-table': 'Gagnatafla',
        'date-picker': 'Dagsetningarval',
        'date-time-picker': 'Dagsetningar- og tímaval',
        dialog: 'Gluggi',
        divider: 'Skilrúm',
        drawer: 'Hliðarskúffa',
        dropdown: 'Fellilisti',
        'eagami-wordmark': 'Eagami-orðmerki',
        'empty-state': 'Tómt ástand',
        'file-uploader': 'Skráaupphleðsla',
        'form-field': 'Eyðublaðsreitur',
        gauge: 'Mælir',
        heatmap: 'Hitakort',
        input: 'Innsláttarreitur',
        lightbox: 'Myndaskoðari',
        'line-chart': 'Línurit',
        menu: 'Valmynd',
        'multi-select': 'Fjölval',
        'number-input': 'Talnainnsláttur',
        paginator: 'Síðuskipting',
        'pie-chart': 'Kökurit',
        popover: 'Sprettgluggi',
        'progress-bar': 'Framvindustika',
        radio: 'Valhnappur',
        'range-slider': 'Sviðssleði',
        rating: 'Einkunnagjöf',
        'scatter-chart': 'Dreifirit',
        segmented: 'Skiptur hnappahópur',
        skeleton: 'Beinagrind',
        slider: 'Sleði',
        'sortable-list': 'Raðanlegur listi',
        sparkline: 'Smárit',
        spinner: 'Biðvísir',
        splitter: 'Skiptir',
        stat: 'Lykiltala',
        stepper: 'Skrefaleiðsögn',
        switch: 'Rofi',
        'table-of-contents': 'Efnisyfirlit',
        tabs: 'Flipar',
        tag: 'Merkimiði',
        'tag-input': 'Merkjareitur',
        textarea: 'Textasvæði',
        'time-picker': 'Tímaval',
        timeline: 'Tímalína',
        toast: 'Tilkynningarborði',
        'toggle-chip': 'Víxlflís',
        tooltip: 'Vísbending',
        'transfer-list': 'Flutningslisti',
        tree: 'Tré',
        treemap: 'Trjákort',
        'virtual-list': 'Sýndarlisti',
        'waterfall-chart': 'Fossrit',
      },
      demoHeading: 'Sýnishorn',
      notFoundTitle: 'Eining fannst ekki',
      notFoundBody: 'Veldu einingu úr hliðarstikunni, eða',
      notFoundLink: 'farðu aftur í inngang',
      sectionHeadings: {
        basic: 'grunn',
        variants: 'afbrigði',
        sizes: 'stærðir',
        states: 'ástönd',
        disabled: 'óvirkt',
        dismissible: 'lokanlegt',
        clearable: 'hreinsanlegt',
        hintAndError: 'vísbending og villa',
        withHint: 'með vísbendingu',
        withError: 'með villu',
        withLabel: 'með merkimiða',
        withIcons: 'með táknmyndum',
        withFooter: 'með síðufæti',
        withPaginator: 'með síðuskiptingu',
        withDisabledItem: 'með óvirku atriði',
        withDisabledTab: 'með óvirkum flipa',
        required: 'krafist',
        requiredWithHint: 'krafist með vísbendingu',
        horizontal: 'lárétt',
        vertical: 'lóðrétt',
        single: 'einfalt',
        multi: 'mörg',
        circle: 'hringur',
        square: 'ferningur',
        shapes: 'lögun',
        shapesAndFallbacks: 'lögun og varaúrræði',
        chevronSeparator: 'oddaskilrúm',
        slashSeparator: 'skástriksskilrúm',
        twoLevels: 'tvö stig',
        fourDigitPin: '4 stafa PIN',
        defaultHeading: 'sjálfgefið',
        stripedAndBordered: 'rákótt og með ramma',
        compactDensity: 'þétt þéttleiki',
        tinyList: 'örlítill listi',
        stickyHeader: 'fastur haus',
        emptyState: 'tómt ástand',
        formatVariants: 'sniðafbrigði',
        minMax: 'lágm. og hám.',
        positions: 'staðsetningar',
        trigger: 'kveikja',
        alignLeft: 'jöfnun: vinstri',
        alignCenter: 'jöfnun: miðja',
        manyPages: 'margar síður',
        minimal: 'lágmark',
        indeterminate: 'óákveðið',
        noResize: 'engin stærðarbreyting',
        resizing: 'stærðarbreyting',
        disabledAndReadonly: 'óvirkt og skrifvarið',
        password: 'lykilorð',
        autocompleteSection: 'sjálfvirk útfylling',
        twoOptions: 'tveir valmöguleikar',
        fullWidth: 'full breidd',
        minLengthMaxResults: 'lágm. lengd og hám. niðurstöður',
        removable: 'fjarlægjanlegt',
        minMaxLabels: 'lágm./hám. merkimiðar',
        underline: 'undirstrik',
        filled: 'fyllt',
        rect: 'rétthyrningur',
        inlineLayout: 'innfelld uppsetning',
        noResults: 'engar niðurstöður',
        titleOnly: 'aðeins titill',
        iconTrigger: 'táknmyndarkveikja',
        placements: 'staðsetningar',
        canvasSizes: 'strigastærðir',
        cappedChipCount: 'takmarkaður fjöldi merkja',
        customIcon: 'sérsniðin táknmynd',
        customIconAndColor: 'sérsniðin táknmynd og litur',
        halfSteps: 'hálf skref',
        customLabel: 'sérsniðinn merkimiði',
        customSize: 'sérsniðin stærð',
        linearFlow: 'línulegt flæði',
        manyLevels: 'mörg stig',
        notAnimated: 'óhreyfanlegt',
        numberOfStars: 'fjöldi stjarna',
        minimumOne: 'lágmark 1 stjarna',
        outputFormats: 'úttakssnið',
        quarterHourSteps: 'stundarfjórðungsskref',
        readonly: 'skrifvarið',
        singleFile: 'ein skrá',
        stepped: 'þrepað',
        sundayStart: 'byrjar á sunnudegi',
        twelveHourFormat: '12 tíma snið',
        twoActions: 'tvær aðgerðir',
        withCompletedSteps: 'með loknum skrefum',
        withConstraints: 'með takmörkunum',
        withInitialValue: 'með upphafsgildi',
        withMaxlength: 'með hámarkslengd',
        withMaxHeight: 'með hámarkshæð',
        withMinMaxLabels: 'með lágm./hám. merkimiðum',
        withOptionalStep: 'með valfrjálsu skrefi',
        withSeconds: 'með sekúndum',
        withSelection: 'með vali',
        withoutAlpha: 'án gegnsæis',
        withoutSearch: 'án leitar',
        withoutSelectAll: 'án velja-allt',
        wrapping: 'umbrot',
      },
      common: {
        small: 'Lítið',
        medium: 'Miðlungs',
        large: 'Stórt',
        cancel: 'Hætta við',
        save: 'Vista',
        close: 'Loka',
        confirm: 'Staðfesta',
        rightClickHere: 'Hægrismelltu hér',
        disabled: 'Óvirkt',
        defaultLabel: 'Sjálfgefið',
        successLabel: 'Tókst',
        warningLabel: 'Viðvörun',
        errorLabel: 'Villa',
        infoLabel: 'Upplýsingar',
        heading: 'Fyrirsögn',
        content: 'Efni',
        icon: 'Táknmynd',
        time: 'Tími',
        current: 'Núverandi',
        emphasized: 'Áherslumerkt',
        shortcut: 'Flýtilykill',
        group: 'Hópur',
        optionLabel: 'Merkimiði valkosts',
        segmentText: 'Texti búts',
        addItem: 'Bæta við atriði',
        deleteItem: 'Eyða atriði',
        addOption: 'Bæta við valkosti',
        deleteOption: 'Eyða valkosti',
        addCommand: 'Bæta við skipun',
        deleteCommand: 'Eyða skipun',
        addSegment: 'Bæta við bút',
        deleteSegment: 'Eyða bút',
        description: 'Lýsing',
        label: 'Merkimiði',
        addRow: 'Bæta við röð',
        deleteRow: 'Eyða röð',
        addColumn: 'Bæta við dálki',
        deleteColumn: 'Eyða dálki',
        addSeries: 'Bæta við gagnaröð',
        deleteSeries: 'Eyða gagnaröð',
        columnLabel: 'Merki dálks',
        rowLabel: 'Merki raðar',
        link: 'Tengill',
        completed: 'Lokið',
        count: 'Fjöldi',
        errorMsg: 'Villuboð',
        sortable: 'Raðanlegt',
        newItem: 'Nýtt atriði',
        addInside: 'Bæta atriði við innan í',
        series: 'Gagnaraðir',
        seriesName: 'Heiti gagnaraðar',
        data: 'Gögn',
        typedHint: 'Vísbending í staðgengli',
        value: 'Gildi',
        variant: 'Afbrigði',
        optional: 'Valfrjálst',
        alignment: 'Jöfnun',
        initials: 'Upphafsstafir',
        altText: 'Staðgengilstexti',
        imageSource: 'Uppspretta myndar',
        saveAs: format => `Vista sem ${format}`,
      },
      demos: {
        splitter: {
          foldersLabel: 'Möppur',
          messagesLabel: 'Skilaboð',
          readingLabel: 'Lestur',
          foldersText: 'Innhólf, drög og sent',
          messagesText: 'Lautarferð á sunnudag',
          readingText: 'Hittumst við vatnið á hádegi? Ég kem með brauð og ost.',
          minField: 'Minnsta stærð (%)',
          collapsibleField: 'Má loka',
        },
        tableOfContents: {
          article: 'Helgi á eyjunni',
          travel: 'Að komast þangað',
          ferry: 'Með ferju',
          bicycle: 'Á hjóli',
          sights: 'Hvað á að skoða',
          food: 'Hvar á að borða',
          paragraph:
            'Fyrsta ferjan fer klukkan átta og siglingin tekur klukkutíma, með máva alla leiðina. Taktu með peysu, því það er hvassara en það lítur út fyrir, og eitthvað að lesa.',
          levelField: 'Stig',
        },
        sortableList: {
          plants: 'Vökva plönturnar',
          dog: 'Fara út með hundinn',
          breakfast: 'Búa til morgunmat',
          letters: 'Svara bréfum',
          chapter: 'Lesa einn kafla',
        },
        tree: { onDemand: 'Hleðst eftir þörfum' },
        tagInput: {
          tomatoes: 'Tómatar',
          basil: 'Basilíka',
          garlic: 'Hvítlaukur',
          mozzarella: 'Mozzarella',
          oliveOil: 'Ólífuolía',
          oregano: 'Óreganó',
          suggestions: 'Tillögur',
          tooShort: (tag, min) => `${tag} er styttra en ${min} stafir`,
        },
        lightbox: {
          thumbnailField: 'Slóð smámyndar',
          captionField: 'Myndatexti',
          lighthouseAlt: 'Steinviti undir skýjuðum himni',
          shedAlt: 'Grænt reiðhjól upp við timburskúr',
          raspberriesAlt: 'Hindber á trésyllu',
          villageAlt: 'Hvít hús í hlíð yfir sjónum',
          blossomAlt: 'Bleik blóm á grein',
          harvestAlt: 'Dráttarvél dregur heybagga yfir akur',
          lighthouseCaption: 'Viti',
          shedCaption: 'Garðskúr',
          raspberriesCaption: 'Hindber',
          villageCaption: 'Eyjaþorp',
          blossomCaption: 'Vorblóm',
          harvestCaption: 'Uppskera',
        },
        calendar: {
          marksLabel: 'Merktir dagar',
          dateLabel: 'Dagsetning',
          bookClub: 'Bókaklúbbur',
          market: 'Bændamarkaður',
          openMic: 'Opið svið',
        },
        carousel: {
          lakeTitle: 'Útsýni yfir vatnið',
          lakeText: 'Kyrrt vatn og langur, sléttur stígur við bakkann.',
          riverTitle: 'Bugða á ánni',
          riverText: 'Fylgdu vatninu undir trjánum.',
          ridgeTitle: 'Fjallshryggur',
          ridgeText: 'Brött ganga með allan dalinn fyrir neðan.',
          waterfallTitle: 'Falinn foss',
          waterfallText: 'Stutt klifur að svölum, grænum hyl.',
          coastTitle: 'Klettótt strönd',
          coastText: 'Sjávarloft og mávar alla leiðina.',
        },
        accordion: {
          whatLabel: 'Hvað er @eagami/ui?',
          whatBody:
            'Létt, aðgengilegt Angular einingasafn byggt á CSS sérsniðnum eiginleikum.',
          installLabel: 'Hvernig set ég það upp?',
          installBody:
            'Keyrðu pnpm add @eagami/ui, bættu svo altæka stílblaðinu við angular.json skrána þína.',
          themeLabel: 'Get ég sérsniðið þemað?',
          themeBody:
            'Já, yfirskrifaðu hvaða CSS sérsniðna eiginleika sem er á :root eða afmarkaðu yfirskriftir við einstakar einingar.',
          sectionOneLabel: 'Kafli eitt',
          sectionOneBody: 'Margir kaflar geta verið opnir í einu í fjölham.',
          sectionTwoLabel: 'Kafli tvö',
          sectionTwoBody: 'Efni fyrir kafla tvö.',
          disabledSectionLabel: 'Óvirkur kafli',
          disabledSectionBody: 'Ekki er hægt að ná í þetta efni.',
          newSectionHeading: 'Nýr hluti',
          newSectionContent: 'Nýtt efni',
          newBadge: 'Nýtt',
          expanded: 'Opið',
        },
        alert: {
          defaultText: 'Þetta er sjálfgefin tilkynning',
          successText: 'Breytingarnar þínar hafa verið vistaðar',
          warningText: 'Prufutímabilið þitt rennur út eftir 3 daga',
          errorText: 'Eitthvað fór úrskeiðis, vinsamlegast reyndu aftur',
          infoText: 'Ný útgáfa er í boði',
          dismissibleText: 'Þessa tilkynningu er hægt að loka',
          tooltipSuppressed:
            'Ábendingar eru bældar á snertitækjum til að forðast klístraða yfirsveiflu. Skoðaðu þennan kafla á tæki með mús til að sjá sýnishornin í aðgerð.',
          message: 'Þetta eru viðvörunarskilaboð.',
        },
        autocomplete: {
          startTyping: 'Byrjaðu að skrifa…',
          hintText: 'Byrjaðu að skrifa til að sjá samsvaranir',
          errorText: 'Vinsamlegast veldu hundategund',
          breedPlaceholder: 'Hundategund…',
          minMaxLabel: 'Lágm. 2 stafir, hám. 3 niðurstöður',
          minMaxPlaceholder: 'Sláðu inn að minnsta kosti 2 stafi…',
          goldenRetriever: 'Golden retriever',
          goldenRetrieverDescription: 'Blíður við börn',
          germanShepherd: 'Þýskur fjárhundur',
          beagle: 'Beagle',
          beagleDescription: 'Fylgir hverri lykt',
          poodle: 'Púðluhundur',
          boxer: 'Boxer',
          dachshund: 'Dachshund',
          newBreed: 'Ný tegund',
        },
        avatarEditor: {
          result: 'Niðurstaða:',
        },
        badge: {
          successText: 'Virkt',
          warningText: 'Í bið',
          newText: 'Nýtt',
        },
        button: {
          primary: 'Aðal',
          secondary: 'Auka',
          ghost: 'Draugur',
          danger: 'Hætta',
          toggleLoading: 'Víxla hleðslu',
          fullWidth: 'Full breidd',
          clickedToast: 'Ýtt á hnapp!',
        },
        card: {
          elevatedHeader: 'Upphækkað',
          elevatedBody: 'Spjald með skuggaupphækkun.',
          outlinedHeader: 'Útlínað',
          outlinedBody: 'Spjald með rammaútlínu.',
          filledHeader: 'Fyllt',
          filledBody: 'Spjald með fíngerðum bakgrunni.',
          cardWithFooterBody:
            'Þetta spjald er með haus, meginmál og síðufót með aðgerðum.',
        },
        checkbox: {
          acceptTermsAndConditions: 'Samþykkja skilmála og skilyrði',
          disabledChecked: 'Óvirkt valið',
          indeterminate: 'Óákveðið',
          iAgreeToTerms: 'Ég samþykki skilmálana',
          subscribeToUpdates: 'Gerast áskrifandi að uppfærslum',
          subscribeHint: 'Mánaðarlegt yfirlit er sent, enginn ruslpóstur',
          acceptTermsLabel: 'Samþykkja skilmála',
          acceptTermsError: 'Samþykkja verður skilmálana til að halda áfram',
        },
        codeInput: {
          verificationCodeLabel: 'Staðfestingarkóði',
          verificationCodeHint: 'Athugaðu tölvupóstinn þinn fyrir 6 stafa kóðann',
          verificationCodeError: 'Ógildur staðfestingarkóði',
          pinLabel: 'PIN',
          pinHint: 'Sláðu inn 4 stafa PIN þinn',
        },
        colorPicker: {
          brandLabel: 'Vörumerkjalitur',
          hintBrandColor: 'Notaður sem aðalvörumerkjalitur',
          errorRequired: 'Þessa reit þarf að fylla út',
          hexLabel: 'HEX snið',
          rgbLabel: 'RGB snið',
          hslLabel: 'HSL snið',
          noAlphaHeading: 'Aðeins ógegnsætt',
          opaqueOnlyLabel: 'Heillitur',
        },
        dataTable: {
          pinField: 'Festa',
          footerField: 'Síðufótur',
          footerTotal: value => `Samtals: ${value}`,
          footerAverage: value => `Meðaltal: ${value}`,
          tableColumnId: 'Auðkenni',
          tableColumnFirstName: 'Eiginnafn',
          tableColumnLastName: 'Eftirnafn',
          tableColumnAdmin: 'Stjórnandi',
          tableColumnPosts: 'Færslur',
          rowMenuHint: 'Hægrismelltu á línu til að sjá aðgerðir hennar.',
          rowMenuLabel: 'Aðgerðir raðar',
          rowMenuView: 'Skoða nánar',
          rowMenuDelete: 'Eyða',
          rowMenuToast: (action, name) => `Þú valdir ${action} fyrir ${name}.`,
        },
        datePicker: {
          shortcuts: 'Flýtival',
          shortcut: 'Flýtival',
          appointmentLabel: 'Tímabókun',
          pickDatePlaceholder: 'Veldu dagsetningu…',
          hintAnyFutureDate: 'Veldu hvaða framtíðardagsetningu sem er',
          errorRequired: 'Þessa reit þarf að fylla út',
          shortLabel: 'Stutt',
          mediumLabel: 'Miðlungs',
          longLabel: 'Langt',
          withinNextWeeksLabel: 'Innan næstu 3 vikna',
          withinNextWeeksHint: '±1 vika / +3 vikur frá deginum í dag',
        },
        dialog: {
          openButton: 'Opna glugga',
          title: 'Titill glugga',
          body: 'Þetta er meginmál gluggans. Það styður hvaða efni sem er, þar á meðal form, texta og aðrar einingar.',
          pressedToast: label => `Þú ýttir á ${label}.`,
          answeredToast: answer => `confirm() skilaði ${answer}.`,
          dismissedToast: 'Þú lokaðir glugganum án þess að velja.',
        },
        divider: {
          orLabel: 'eða',
          sectionLabel: 'Kafli',
          leftLabel: 'Vinstri',
          rightLabel: 'Hægri',
        },
        drawer: {
          openButton: 'Opna skúffu',
          rightButton: 'Hægri',
          leftButton: 'Vinstri',
          topButton: 'Efst',
          bottomButton: 'Neðst',
          rightTitle: 'Hægri skúffa',
          rightBody: 'Rennur inn frá hægri brún, gagnleg fyrir upplýsingaspjöld.',
          leftTitle: 'Vinstri skúffa',
          leftBody: 'Rennur inn frá vinstri, gagnleg fyrir leiðsöguvalmyndir.',
          topTitle: 'Efri skúffa',
          topBody: 'Rennur niður að ofan, gagnleg fyrir tilkynningar.',
          bottomTitle: 'Neðri skúffa',
          bottomBody: 'Rennur upp að neðan, algeng í farsímum fyrir aðgerðablöð.',
        },
        dropdown: {
          fruitLabel: 'Ávöxtur',
          fruitPlaceholder: 'Veldu ávöxt…',
          hintFavourite: 'Veldu uppáhaldið þitt',
          errorRequired: 'Þessa reit þarf að fylla út',
          selectPlaceholder: 'Veldu…',
        },
        emptyState: {
          noItemsTitle: 'Engin atriði enn',
          noItemsDescription: 'Byrjaðu með því að búa til fyrsta atriðið þitt.',
          createItem: 'Búa til atriði',
          noResultsTitle: 'Engar niðurstöður fundust',
          noResultsDescription:
            'Reyndu að breyta leitinni eða síunni til að finna það sem þú leitar að.',
          clearFilters: 'Hreinsa síur',
          nothingHereTitle: 'Ekkert að sjá hér',
        },
        fileUploader: {
          attachmentsLabel: 'Viðhengi',
          imagesLabel: 'Hlaða upp myndum',
          imagesHint: 'PNG eða JPEG, allt að 2 MB hver, hám. 4 skrár',
          resumeLabel: 'Hlaða upp ferilskrá',
          customIconLabel: 'Hengja við skrár',
          withHintHint: 'Allt að 10 MB á hverja skrá',
          withErrorText: 'Að minnsta kosti ein mynd er nauðsynleg',
        },
        formField: {
          emailPlaceholder: 'you@example.com',
        },
        input: {
          defaultLabel: 'Sjálfgefið',
          enterTextPlaceholder: 'Sláðu inn texta…',
          hintGuidance: 'Gagnlegar leiðbeiningar fara hér',
          errorRequired: 'Þessa reit þarf að fylla út',
          readonlyLabel: 'Skrifvarið',
          readonlyValue: 'Skrifvarið gildi',
          passwordLabel: 'Lykilorð',
          passwordPlaceholder: 'Sláðu inn lykilorðið þitt…',
          passwordNoToggleLabel: 'Lykilorð (víxlun falin)',
          passwordNoTogglePlaceholder: 'Engin sýnileikavíxlun',
          emailLabel: 'Netfang',
          emailPlaceholder: 'thu@daemi.is',
        },
        menu: {
          share: 'Deila',
          copyLink: 'Afrita tengil',
          email: 'Tölvupóstur',
          submenuField: 'Undirvalmynd í',
          openButton: 'Opna valmynd',
          edit: 'Breyta',
          duplicate: 'Afrita',
          archive: 'Geyma í safni',
          delete: 'Eyða',
          file: 'Skrá',
          moreOptionsLabel: 'Fleiri valkostir',
          view: 'Skoða',
          rename: 'Endurnefna',
          newItem: 'Nýtt',
          open: 'Opna',
          saveUnavailable: 'Vista (ekki í boði)',
          saveAs: 'Vista sem',
          chosenToast: item => `Þú valdir ${item}.`,
          sortBy: 'Raða eftir',
          sortName: 'Nafn',
          sortDate: 'Breytingardagur',
          sortSize: 'Stærð',
          showHidden: 'Sýna faldar skrár',
          typeField: 'Tegund',
          checkedField: 'Valið',
          separatorField: 'Skil á eftir',
        },
        popover: {
          openLabel: 'Opna sprettiglugga',
          basicContent:
            'Fljótandi yfirborð fest við kveikju sína. Notaðu það sem byggingareiningu fyrir valmyndir, fellilista og sérsniðin yfirlög.',
          placementTopLabel: 'efst',
          placementTopStartLabel: 'efst-byrjun',
          placementTopEndLabel: 'efst-endir',
          placementBottomLabel: 'neðst',
          placementBottomStartLabel: 'neðst-byrjun',
          placementBottomEndLabel: 'neðst-endir',
          placementLeftLabel: 'vinstri',
          placementRightLabel: 'hægri',
          placementTopContent: 'Miðjað fyrir ofan kveikjuna',
          placementTopStartContent:
            'Fyrir ofan kveikjuna, jafnað við vinstri brún hennar',
          placementTopEndContent: 'Fyrir ofan kveikjuna, jafnað við hægri brún hennar',
          placementBottomContent: 'Miðjað fyrir neðan kveikjuna',
          placementBottomStartContent:
            'Fyrir neðan kveikjuna, jafnað við vinstri brún hennar',
          placementBottomEndContent:
            'Fyrir neðan kveikjuna, jafnað við hægri brún hennar',
          placementLeftContent: 'Miðjað til vinstri við kveikjuna',
          placementRightContent: 'Miðjað til hægri við kveikjuna',
        },
        progressBar: {
          processing: 'Vinnur…',
        },
        radio: {
          appleLabel: 'Epli',
          bananaLabel: 'Banani',
          cherryLabel: 'Kirsuber',
          optionALabel: 'Valkostur A',
          optionBLabel: 'Valkostur B',
          subscriptionPlanLabel: 'Áskriftarleið',
          freeLabel: 'Ókeypis',
          proLabel: 'Pro',
          enterpriseLabel: 'Fyrirtæki',
          deliverySpeedLabel: 'Afhendingarhraði',
          deliverySpeedHint: 'Veldu hversu hratt þú vilt fá það',
          standardLabel: 'Staðlað',
          expressLabel: 'Hraðsending',
          accountTypeLabel: 'Tegund aðgangs',
          accountTypeError: 'Vinsamlegast veldu tegund aðgangs',
          personalLabel: 'Einkaaðgangur',
          businessLabel: 'Fyrirtækjaaðgangur',
        },
        rating: {
          experienceLabel: 'Gefðu reynslunni einkunn',
          halfStepsLabel: 'Einkunn í hálfum skrefum',
          halfStepsHint:
            'Smelltu á vinstri eða hægri helming stjörnu til að stilla 0,5 skref.',
          readonlyLabel: 'Meðaleinkunn',
          withHintHint: 'Pikkaðu á stjörnu til að stilla einkunnina',
          withErrorText: 'Einkunn er nauðsynleg',
          numberOfStarsLabel: 'Gefðu einkunn',
          customIconLabel: 'Hversu mikið elskar þú það?',
        },
        segmented: {
          viewLabel: 'Sýn',
          themeLabel: 'Þema',
          themeHint: 'Hefur áhrif á allt forritið',
          layoutLabel: 'Uppsetning',
          layoutError: 'Val á uppsetningu er nauðsynlegt',
          viewOptionList: 'Listi',
          viewOptionGrid: 'Rúðunet',
          viewOptionKanban: 'Kanban',
          themeOptionLight: 'Ljóst',
          themeOptionDark: 'Dökkt',
        },
        slider: {
          volumeLabel: 'Hljóðstyrkur',
          brightnessLabel: 'Birta',
          withHintLabel: 'Með vísbendingu',
          sliderHint: 'Dragðu handfangið eða notaðu örvatakka til að stilla',
          withErrorLabel: 'Með villu',
          sliderError: 'Vinsamlegast veldu gildi yfir 50',
        },
        switch: {
          enableNotificationsLabel: 'Virkja tilkynningar',
          disabledOnLabel: 'Óvirkt á',
          confirmConsentLabel: 'Staðfesta samþykki',
          marketingEmailsLabel: 'Markaðstölvupóstur',
          marketingEmailsHint: 'Afskráðu þig hvenær sem er',
          twoFactorAuthLabel: 'Tveggja þátta auðkenning',
          twoFactorAuthError: 'Tveggja þátta auðkenning verður að vera virk',
        },
        tabs: {
          account: 'Aðgangur',
          accountContent: 'Efni aðgangsstillinga',
          security: 'Öryggi',
          securityContent: 'Efni öryggisstillinga',
          notifications: 'Tilkynningar',
          notificationsContent: 'Tilkynningakjör',
          overview: 'Yfirlit',
          overviewContent: 'Yfirlitsefni',
          analytics: 'Tölfræði',
          analyticsContent: 'Tölfræðiefni',
          reports: 'Skýrslur',
          reportsContent: 'Skýrsluefni',
          general: 'Almennt',
          generalContent: 'Almennar stillingar',
          billing: 'Innheimta',
          billingContent: 'Innheimtuupplýsingar',
          admin: 'Stjórnun',
          adminContent: 'Stjórnborð',
        },
        tag: {
          disabledSuccess: 'Óvirkt tókst',
        },
        textarea: {
          messageLabel: 'Skilaboð',
          messagePlaceholder: 'Sláðu inn skilaboðin þín…',
          hintMaxCharacters: 'Hámark 500 stafir',
          errorRequired: 'Þessa reit þarf að fylla út',
          fixedSizeLabel: 'Föst stærð',
          fixedSizePlaceholder: 'Ekki hægt að breyta stærð',
          readonlyLabel: 'Skrifvarið',
          readonlyValue: 'Skrifvarið efni',
        },
        toast: {
          message: variant => {
            const labels: Record<string, string> = {
              default: 'sjálfgefin',
              success: 'árangurs',
              warning: 'viðvörunar',
              error: 'villu',
              info: 'upplýsinga',
            };
            return `Þetta er ${labels[variant] ?? variant} tilkynning`;
          },
          segmentsLabel: 'Bútar',
          movedSegment: 'Fært: ',
          roadmapSegment: 'Vegvísir 3. ársfjórðungs',
          toSegment: ' í ',
          archivedSegment: 'Geymd verkefni',
          title: 'Verkefni uppfært',
          action: 'Afturkalla',
          actionPressed: label => `Ýtt á „${label}“`,
          newSegment: ' nýr bútur',
        },
        tooltip: {
          triggerLabel: '(svífðu yfir mig)',
          templateTriggerLabel: '(svífðu fyrir sniðmátsábendingu)',
          templateTipStatus: 'Á netinu núna',
          topLabel: 'Efst',
          topTooltip: 'Ábending efst',
          bottomLabel: 'Neðst',
          bottomTooltip: 'Ábending neðst',
          leftLabel: 'Vinstri',
          leftTooltip: 'Ábending vinstra megin',
          rightLabel: 'Hægri',
          rightTooltip: 'Ábending hægra megin',
          templateTip: 'Ábending með sniðmáti',
          name: 'Nafn',
          role: 'Hlutverk',
          company: 'Fyrirtæki',
          location: 'Staðsetning',
          status: 'Staða',
        },
        transferList: {
          sourceLabel: 'Í boði',
          targetLabel: 'Valið',
          roleAdmin: 'Stjórnandi',
          roleEditor: 'Ritstjóri',
          roleViewer: 'Áhorfandi',
          roleGuest: 'Gestur',
          roleBilling: 'Innheimta',
          roleOwner: 'Eigandi',
        },
        virtualList: {
          row: 'Röð',
          detail: 'Búin til færsla #{n}',
          scrollPosition: (first, total) =>
            `Sýni röð ${first.toLocaleString('is')} af ${total.toLocaleString('is')}`,
        },
        commandPalette: {
          hint: 'Ýttu á Ctrl + K (eða Cmd + K) til að opna skipanaspjaldið hvar sem er á þessari síðu.',
          openButton: 'Opna skipanaspjald',
          executedToast: label => `Keyrt: ${label}`,
          newFile: 'Ný skrá',
          openFile: 'Opna skrá',
          save: 'Vista',
          find: 'Finna',
          replace: 'Skipta út',
          undo: 'Afturkalla',
          toggleTheme: 'Skipta um þema',
          toggleThemeDescription: 'Skipta milli ljóss og dökks hams',
          lockWorkspace: 'Læsa vinnusvæði',
          lockWorkspaceDescription: 'Óvirkt í augnablikinu (eiginleiki í beta)',
          fileGroup: 'Skrá',
          editGroup: 'Breyta',
          newCommand: 'Ný skipun',
        },
        avatarEditorActions: {
          avatarUpdatedToast: 'Notandamynd uppfærð',
        },
        stepper: {
          accountLabel: 'Reikningur',
          accountContent: 'Skref 1: upplýsingar um reikning.',
          profileLabel: 'Prófíll',
          profileContent: 'Skref 2: prófílupplýsingar.',
          reviewLabel: 'Yfirferð',
          reviewContent: 'Skref 3: yfirfara og senda.',
        },
        timeline: {
          orderPlaced: 'Pöntun lögð inn',
          orderPlacedDescription: 'Greiðsla staðfest og kvittun send.',
          packed: 'Pakkað',
          packedDescription: 'Vörur teknar til og pakkað í vöruhúsinu.',
          outForDelivery: 'Í útkeyrslu',
          outForDeliveryDescription: 'Sendillinn er á leiðinni.',
          delivered: 'Afhent',
          deliveredDescription: 'Áætlað fyrir lok dags.',
          newEvent: 'Nýr atburður',
          newEventDescription: 'Ný lýsing',
        },
        barChart: {
          fiction: 'Skáldsögur',
          nonFiction: 'Fræðirit',
          comics: 'Myndasögur',
          seasons: ['Vor', 'Sumar', 'Haust', 'Vetur'],
          category: 'Flokkur',
          referenceLines: 'Viðmiðunarlínur',
          goal: 'Markmið',
          value: 'Gildi',
        },
        candlestickChart: {
          candles: 'Kerti',
          period: 'Tímabil',
          open: 'Opnun',
          high: 'Hæst',
          low: 'Lægst',
          close: 'Lokun',
          volume: 'Velta',
          referenceLines: 'Viðmiðunarlínur',
          buyPrice: 'Kaupverð',
          price: 'Verð',
        },
        waterfallChart: {
          steps: 'Skref',
          step: 'Skref',
          value: 'Gildi',
          total: 'Samtala',
          referenceLines: 'Viðmiðunarlínur',
          opening: 'Upphaf árs',
          closing: 'Árslok',
          signUps: 'Skráningar',
          referrals: 'Meðmæli',
          unsubscribed: 'Afskráningar',
          event: 'Viðburður',
          inactive: 'Óvirkir',
          goal: 'Markmið',
        },
        lineChart: {
          visitors: 'Gestir',
          signUps: 'Nýskráningar',
          months: ['jan.', 'feb.', 'mar.', 'apr.', 'maí', 'jún.', 'júl.', 'ágú.'],
          points: 'Punktar',
          ticks: 'Merki X-áss',
          xPosition: 'X-staðsetning',
          value: 'Gildi',
          tooltipTitle: 'Titill ábendingar',
          referenceLines: 'Viðmiðunarlínur',
          average: 'Meðaltal',
        },
        pieChart: {
          desktop: 'Borðtölva',
          mobile: 'Farsími',
          tablet: 'Spjaldtölva',
          other: 'Annað',
          slices: 'Sneiðar',
          slice: 'Sneið',
          value: 'Gildi',
        },
        sparkline: {
          values: 'Gildi',
          valuesHint: 'Tölur aðskildar með kommum',
        },
        stat: {
          sparkline: 'Gildi sparkline',
          sparklineHint: 'Tölur aðskildar með kommum',
        },
        gauge: {
          bands: 'Bil',
          from: 'Frá',
          to: 'Til',
          low: 'Hljóðlátt',
          medium: 'Samtal',
          high: 'Hávært',
          unit: 'dB',
        },
        treemap: {
          folders: 'Möppur',
          folder: 'Mappa',
          value: 'Stærð (GB)',
          change: 'Breyting (%)',
          videos: 'Myndbönd',
          photos: 'Myndir',
          backups: 'Öryggisafrit',
          games: 'Leikir',
          apps: 'Forrit',
          music: 'Tónlist',
          documents: 'Skjöl',
          downloads: 'Niðurhal',
        },
        scatterChart: {
          dayHikes: 'Dagsgöngur',
          overnightHikes: 'Göngur með gistingu',
          trail: 'Gönguleið',
          distance: 'Vegalengd',
          climb: 'Hækkun',
          duration: 'Tími',
          climbLines: 'Viðmiðunarlínur fyrir hækkun',
          distanceLines: 'Viðmiðunarlínur fyrir vegalengd',
          steep: 'Bratt',
          dayLimit: 'Dagsmörk',
          lakeLoop: 'Hringur um vatnið',
          forestPath: 'Skógarstígur',
          ridgeWalk: 'Hryggjarganga',
          summitClimb: 'Tindaganga',
          coastalPath: 'Strandstígur',
          valleyTrail: 'Dalaleið',
          glacierHut: 'Jöklaskáli',
        },
      },
      playground: {
        preview: 'Forskoðun',
        controls: 'Stýringar',
        reset: 'Endurstilla',
        code: 'Kóði',
        apiReference: 'API tilvísun',
        inputs: 'Inntök',
        outputs: 'Úttök',
        methods: 'Aðferðir',
        colName: 'Nafn',
        colType: 'Tegund',
        colDefault: 'Sjálfgefið',
        colDescription: 'Lýsing',
        errorMessagesDescription:
          'Hnekkir staðfestingarskilaboðum eftir villulykli fyrir tengda formstýringu; ótilgreindir lyklar nota sjálfgefin staðfærð skilaboð, og lykill stilltur á null felur þá villu.',
        showErrorsOnDescription:
          'Ákveður hvenær staðfestingarvillan birtist: change (sjálfgefið) þegar notandinn hefur breytt reitnum og yfirgefið hann, blur um leið og hann yfirgefur hann, jafnvel óbreyttan, touch eins en jafnóðum á meðan hann breytir; ef ekki stillt fylgir það forms-valkosti provideEagamiUi fyrir allt forritið.',
        ariaLabelDescription:
          'Aðgengilegt nafn tilkynnt hjálpartækni þegar einingin birtir engan sýnilegan merkimiða.',
        focusDescription: 'Færir lyklaborðsfókus á stýringuna.',
        saveDescription:
          'Sækir grafið eins og það lítur út núna, sem png- eða svg-mynd með skýringum, litum og letri, eða gögn þess sem csv.',
        toFileDescription: 'Gefur það sem save myndi sækja, til að hlaða upp eða deila.',
        labelHelpDescription:
          'Hjálp sem birtist með upplýsingahnappi við hlið merkimiðans, sem hreinn texti eða sniðmát.',
        triggerErrorLabel: 'Sýna villu',
        requiredBadge: 'krafist',
        twoWayBadge: 'tvíátta',
        rangeHint: { between: 'til', min: 'Lágm.', max: 'Hám.' },
        knobLabels: {
          splitter: {
            orientation: 'Stefna',
            disabled: 'Óvirkt',
          },
          'table-of-contents': {
            size: 'Stærð',
            heading: 'Titill',
            minLevel: 'Efsta stig',
            maxLevel: 'Neðsta stig',
            offset: 'Bil að ofan',
          },
          'sortable-list': {
            label: 'Merkimiði',
            hint: 'Vísbending',
            size: 'Stærð',
            disabled: 'Óvirkt',
            readonly: 'Skrifvarið',
            required: 'Krafist',
            optional: 'Valfrjálst',
            labelIcon: 'Táknmynd merkimiða',
          },
          'tag-input': {
            label: 'Merkimiði',
            placeholder: 'Staðgengill',
            size: 'Stærð',
            disabled: 'Óvirkt',
            readonly: 'Skrifvarið',
            required: 'Krafist',
            optional: 'Valfrjálst',
            labelIcon: 'Táknmynd merkimiða',
            hint: 'Vísbending',
            maxTags: 'Hámarksfjöldi merkja',
            minTagLength: 'Stysta merki',
            separators: 'Skiltákn',
          },
          lightbox: {
            ariaLabel: 'Aðgengilegt nafn',
            size: 'Stærð',
            loop: 'Endurtaka',
          },
          calendar: {
            label: 'Merkimiði',
            mode: 'Hamur',
            size: 'Stærð',
            weekStartsOn: 'Vikan hefst á',
            minDate: 'Fyrsta dagsetning',
            maxDate: 'Síðasta dagsetning',
            disabledDates: 'Óvirkar dagsetningar',
            disabled: 'Óvirkt',
            readonly: 'Skrifvarið',
            required: 'Krafist',
            optional: 'Valfrjálst',
            disableMondays: 'Loka á mánudaga',
            disableTuesdays: 'Loka á þriðjudaga',
            disableWednesdays: 'Loka á miðvikudaga',
            disableThursdays: 'Loka á fimmtudaga',
            disableFridays: 'Loka á föstudaga',
            disableSaturdays: 'Loka á laugardaga',
            disableSundays: 'Loka á sunnudaga',
            labelIcon: 'Táknmynd merkimiða',
          },
          carousel: {
            ariaLabel: 'Aðgengilegt nafn',
            size: 'Stærð',
            interval: 'Tími á skyggnu',
            loop: 'Endurtaka',
            autoplay: 'Sjálfvirk spilun',
            slidesPerView: 'Skyggnur í einu',
            minSlideWidth: 'Lágmarksbreidd skyggnu',
            peek: 'Sýnishorn af næstu',
            gap: 'Bil',
          },
          'avatar-group': {
            ariaLabel: 'Aðgengilegt nafn',
            size: 'Stærð',
            shape: 'Lögun',
            max: 'Hámark',
          },
          'virtual-list': {
            variableHeight: 'Breytileg línuhæð',
            rowCount: 'Fjöldi raða',
            rowTitle: 'Titill raðar',
            rowDetail: 'Nánar um röð',
            itemHeight: 'Raðhæð',
            overscan: 'Aukaraðir',
            viewportHeight: 'Hæð sýnilega svæðisins',
          },
          drawer: {
            headerText: 'Haus',
            bodyText: 'Meginmál',
            cancelText: 'Texti á hætta við-hnappi',
            saveText: 'Texti á vistunarhnappi',
            mode: 'Hamur',
            position: 'Staðsetning',
            size: 'Stærð',
            closeOnBackdrop: 'Loka við smell á bakgrunn',
            closeOnEscape: 'Loka með Escape',
            animation: 'Hreyfimynd',
            showClose: 'Sýna lokunarhnapp',
          },
          dialog: {
            openWith: 'Opna með',
            headerText: 'Haus',
            bodyText: 'Meginmál',
            cancelText: 'Texti á hætta við-hnappi',
            confirmText: 'Texti á staðfestingarhnappi',
            confirmVariant: 'Stíll staðfestingarhnapps',
            width: 'Breidd',
            modal: 'Mótalgluggi',
            closeOnBackdrop: 'Loka við smell á bakgrunn',
            closeOnEscape: 'Loka með Escape',
            showClose: 'Sýna lokunarhnapp',
            closeDisabled: 'Gera lokunarhnapp óvirkan',
            manualClose: 'Handvirk lokun',
          },
          menu: {
            opensOn: 'Opnast við',
            placement: 'Staðsetning',
            size: 'Stærð',
            ariaLabel: 'Aðgengilegt nafn',
            disabled: 'Óvirkt',
            maxHeight: 'Hámarkshæð',
          },
          popover: {
            opensOn: 'Opnast við',
            contentText: 'Efni',
            placement: 'Staðsetning',
            role: 'Hlutverk',
            scrollBehavior: 'Hegðun við skrun',
            offset: 'Bil',
            flip: 'Snúa við ef pláss vantar',
            clamp: 'Halda í sýn',
            matchAnchorWidth: 'Sama breidd og akkeri',
            closeOnEscape: 'Loka með Escape',
            closeOnOutsideClick: 'Loka við smell fyrir utan',
          },
          accordion: {
            highlightExpanded: 'Auðkenna opin atriði',
            size: 'Stærð',
            multi: 'Mörg opin í einu',
            headingLevel: 'Fyrirsagnarstig',
          },
          'bar-chart': {
            orientation: 'Stefna',
            size: 'Stærð',
            animation: 'Hreyfimynd',
            animationDuration: 'Lengd hreyfimyndar',
            height: 'Hæð',
            stacked: 'Staflað',
            showValues: 'Sýna gildi',
            showGrid: 'Sýna hnitanet',
            showLegend: 'Sýna skýringar',
            showAxisBreak: 'Sýna ásrof',
            xLabelOrientation: 'Stefna merkja á x-ás',
          },
          'candlestick-chart': {
            size: 'Stærð',
            animation: 'Hreyfimynd',
            animationDuration: 'Lengd hreyfimyndar',
            height: 'Hæð',
            hollow: 'Hol hækkandi kerti',
            showVolume: 'Sýna veltu',
            showGrid: 'Sýna hnitanet',
            xLabelOrientation: 'Stefna merkja á x-ás',
            visibleXSpan: 'Kerti sýnd í einu',
          },
          'waterfall-chart': {
            size: 'Stærð',
            animation: 'Hreyfimynd',
            animationDuration: 'Lengd hreyfimyndar',
            height: 'Hæð',
            showValues: 'Sýna gildi',
            showConnectors: 'Sýna tengilínur',
            showGrid: 'Sýna hnitanet',
            xLabelOrientation: 'Stefna merkja á x-ás',
          },
          heatmap: {
            scale: 'Kvarði',
            size: 'Stærð',
            animation: 'Hreyfimynd',
            animationDuration: 'Lengd hreyfimyndar',
            height: 'Hæð',
            showValues: 'Sýna gildi',
            showLegend: 'Sýna skýringar',
            xLabelOrientation: 'Stefna merkja á x-ás',
            lowColor: 'Litur lágra gilda',
            highColor: 'Litur hárra gilda',
          },
          treemap: {
            size: 'Stærð',
            animation: 'Hreyfimynd',
            animationDuration: 'Lengd hreyfimyndar',
            height: 'Hæð',
            showValues: 'Sýna gildi',
            colorByChange: 'Lita eftir breytingu',
          },
          'scatter-chart': {
            size: 'Stærð',
            animation: 'Hreyfimynd',
            animationDuration: 'Lengd hreyfimyndar',
            height: 'Hæð',
            maxBubbleRadius: 'Radíus stærstu bólunnar',
            showGrid: 'Sýna hnitanet',
            showLegend: 'Sýna skýringar',
            xTitle: 'Titill X-áss',
            yTitle: 'Titill Y-áss',
            sizeTitle: 'Titill stærðar',
          },
          'line-chart': {
            stacked: 'Staflað',
            curve: 'Ferill',
            size: 'Stærð',
            animation: 'Hreyfimynd',
            animationDuration: 'Lengd hreyfimyndar',
            height: 'Hæð',
            showArea: 'Sýna flöt',
            showPoints: 'Sýna punkta',
            showGrid: 'Sýna hnitanet',
            showLegend: 'Sýna skýringar',
            showAxisBreak: 'Sýna ásrof',
            xLabelOrientation: 'Stefna merkja á x-ás',
            visibleXSpan: 'Sýnilegt x-bil',
          },
          'pie-chart': {
            variant: 'Afbrigði',
            size: 'Stærð',
            animation: 'Hreyfimynd',
            animationDuration: 'Lengd hreyfimyndar',
            height: 'Hæð',
            showLegend: 'Sýna skýringar',
            showPercentages: 'Sýna prósentur',
            showTotal: 'Sýna samtölu',
            totalLabel: 'Merking samtölu',
          },
          sparkline: {
            variant: 'Afbrigði',
            curve: 'Ferill',
            markers: 'Merki',
            startAtZero: 'Byrja í núlli',
            showTooltip: 'Sýna ábendingu',
            animation: 'Hreyfimynd',
            animationDuration: 'Lengd hreyfimyndar',
            height: 'Hæð',
            color: 'Litur',
          },
          stat: {
            label: 'Merki',
            value: 'Gildi',
            previousValue: 'Fyrra gildi',
            changeFormat: 'Snið breytingar',
            invertTone: 'Snúa við litatóni',
            caption: 'Skýringartexti',
            sparklineVariant: 'Afbrigði sparkline',
            variant: 'Afbrigði',
            size: 'Stærð',
          },
          gauge: {
            value: 'Gildi',
            min: 'Lágmark',
            max: 'Hámark',
            caption: 'Skýringartexti',
            showLimits: 'Sýna mörk',
            width: 'Breidd',
            size: 'Stærð',
            animation: 'Hreyfimynd',
            animationDuration: 'Lengd hreyfimyndar',
            color: 'Litur',
          },
          timeline: { orientation: 'Stefna', align: 'Jöfnun', size: 'Stærð' },
          'toggle-chip': {
            label: 'Merkimiði',
            icon: 'Táknmynd',
            size: 'Stærð',
            selected: 'Valið',
            disabled: 'Óvirkt',
          },
          tooltip: {
            eaTooltip: 'Efni ábendingar',
            tooltipPosition: 'Staðsetning',
            maxWidth: 'Hámarksbreidd',
            showDelay: 'Töf á birtingu',
            dismissDelay: 'Töf á lokun',
            flip: 'Snúa við ef pláss vantar',
            whenClipped: 'Aðeins ef texti er skorinn',
          },
          input: {
            label: 'Merkimiði',
            labelHelp: 'Hjálp merkimiða',
            labelIcon: 'Táknmynd merkimiða',
            icon: 'Táknmynd',
            placeholder: 'Staðgengill',
            size: 'Stærð',
            type: 'Tegund',
            disabled: 'Óvirkt',
            readonly: 'Skrifvarið',
            required: 'Krafist',
            optional: 'Valfrjálst',
            autofocus: 'Sjálfvirkur fókus',
            showPasswordToggle: 'Sýna lykilorðsvíxlun',
            clearable: 'Hreinsanlegt',
            autocomplete: 'Sjálfvirk útfylling',
            typedHints: 'Vélritaður staðgengill',
            keepIcon: 'Halda táknmynd',
          },
          'number-input': {
            allowNegative: 'Leyfa neikvæð gildi',
            label: 'Merkimiði',
            labelIcon: 'Táknmynd merkimiða',
            placeholder: 'Staðgengill',
            size: 'Stærð',
            min: 'Lágmark',
            max: 'Hámark',
            step: 'Skref',
            decimals: 'Aukastafir',
            maxDigits: 'Hámarksfjöldi stafa',
            disabled: 'Óvirkt',
            readonly: 'Skrifvarið',
            required: 'Krafist',
            optional: 'Valfrjálst',
            prefixText: 'Forskeyti',
            suffixText: 'Viðskeyti',
          },
          'form-field': {
            size: 'Stærð',
            label: 'Merkimiði',
            labelIcon: 'Táknmynd merkimiða',
            hint: 'Vísbending',
            required: 'Krafist',
            optional: 'Valfrjálst',
            inputType: 'Gerð innsláttar',
            inputPlaceholder: 'Staðgengill innsláttar',
          },
          alert: {
            variant: 'Afbrigði',
            dismissible: 'Lokanlegt',
            size: 'Stærð',
            icon: 'Táknmynd (yfirskrift)',
            live: 'Upplestur',
            text: 'Efni',
          },
          toast: {
            icon: 'Táknmynd (yfirskrift)',
            title: 'Titill',
            action: 'Texti aðgerðarhnapps',
            size: 'Stærð',
            dismissible: 'Lokanlegt',
            position: 'Staðsetning',
          },
          avatar: {
            size: 'Stærð',
            shape: 'Lögun',
            src: 'Uppspretta myndar',
            initials: 'Upphafsstafir',
            alt: 'Staðgengilstexti',
          },
          badge: {
            variant: 'Afbrigði',
            size: 'Stærð',
            shape: 'Lögun',
            uppercase: 'Hástafir',
            text: 'Efni',
          },
          button: {
            variant: 'Afbrigði',
            size: 'Stærð',
            type: 'Tegund',
            disabled: 'Óvirkt',
            loading: 'Hleður',
            fullWidth: 'Full breidd',
            align: 'Jöfnun',
            uppercase: 'Hástafir',
            icon: 'Táknmynd',
            label: 'Merkimiði',
          },
          card: {
            variant: 'Afbrigði',
            padding: 'Innfylling',
            headerAlign: 'Jöfnun hauss',
            fullWidth: 'Full breidd',
            headerDivider: 'Hausskilrúm',
            headerText: 'Haus',
            bodyText: 'Meginmál',
            footerText: 'Fótur',
          },
          checkbox: {
            label: 'Merkimiði',
            count: 'Fjöldi',
            size: 'Stærð',
            disabled: 'Óvirkt',
            readonly: 'Skrifvarið',
            required: 'Krafist',
            indeterminate: 'Óákveðið',
            truncate: 'Stytta merkimiða',
          },
          'code-input': {
            size: 'Stærð',
            length: 'Lengd',
            label: 'Merkimiði',
            labelIcon: 'Táknmynd merkimiða',
            placeholder: 'Staðgengill',
            disabled: 'Óvirkt',
            readonly: 'Skrifvarið',
            required: 'Krafist',
            optional: 'Valfrjálst',
            allowAllChars: 'Leyfa alla stafi',
          },
          'color-picker': {
            label: 'Merkimiði',
            labelIcon: 'Táknmynd merkimiða',
            placeholder: 'Staðgengill',
            size: 'Stærð',
            format: 'Snið',
            showAlpha: 'Sýna gegnsæi',
            clearable: 'Hreinsanlegt',
            disabled: 'Óvirkt',
            readonly: 'Skrifvarið',
            required: 'Krafist',
            optional: 'Valfrjálst',
            compact: 'Þjappað',
          },
          'copy-button': {
            value: 'Gildi',
            size: 'Stærð',
            ariaLabel: 'Aðgengilegt nafn',
          },
          divider: {
            orientation: 'Stefna',
            label: 'Merkimiði',
            thick: 'Þykk',
          },
          'eagami-wordmark': {
            variant: 'Afbrigði',
            layout: 'Uppsetning',
            size: 'Stærð',
            linked: 'Tengt',
          },
          'empty-state': {
            size: 'Stærð',
            icon: 'Táknmynd',
            headingLevel: 'Fyrirsagnarstig',
            title: 'Titill',
            description: 'Lýsing',
            bordered: 'Með ramma',
          },
          paginator: {
            align: 'Jafna',
            size: 'Stærð',
            showPageSizeSelector: 'Sýna velju fyrir síðustærð',
            showRangeLabel: 'Sýna bilsmerkimiða',
            disabled: 'Óvirkt',
            totalItems: 'Heildarfjöldi atriða',
            showAllOption: 'Sýna valkostinn „Allt“',
            pageSizeLabel: 'Merki síðustærðar',
            groupThousands: 'Hópa þúsundir',
          },
          'progress-bar': {
            variant: 'Afbrigði',
            size: 'Stærð',
            value: 'Gildi',
            max: 'Hám.',
            buffer: 'Biðminni',
            showPercentage: 'Sýna prósentu',
            indeterminate: 'Óákveðið',
            label: 'Merkimiði',
          },
          radio: {
            label: 'Merkimiði',
            labelIcon: 'Táknmynd merkimiða',
            size: 'Stærð',
            disabled: 'Óvirkt',
            readonly: 'Skrifvarið',
            optional: 'Valfrjálst',
          },
          'range-slider': {
            label: 'Merkimiði',
            labelIcon: 'Táknmynd merkimiða',
            hint: 'Vísbending',
            errorMsg: 'Villuboð',
            min: 'Lágmark',
            max: 'Hámark',
            step: 'Skref',
            size: 'Stærð',
            showValue: 'Sýna gildi',
            showMinMaxLabels: 'Sýna lágm./hám. merkimiða',
            disabled: 'Óvirkt',
            readonly: 'Skrifvarið',
            required: 'Krafist',
            optional: 'Valfrjálst',
            groupThousands: 'Hópa þúsundir',
          },
          rating: {
            label: 'Merkimiði',
            labelIcon: 'Táknmynd merkimiða',
            size: 'Stærð',
            min: 'Lágmark',
            max: 'Hámark',
            allowHalf: 'Leyfa hálf skref',
            readonly: 'Skrifvarið',
            disabled: 'Óvirkt',
            required: 'Krafist',
            optional: 'Valfrjálst',
            clearable: 'Hreinsanlegt',
            icon: 'Táknmynd',
          },
          skeleton: {
            variant: 'Afbrigði',
            animated: 'Hreyfanlegt',
            width: 'Breidd',
            height: 'Hæð',
          },
          slider: {
            size: 'Stærð',
            min: 'Lágm.',
            max: 'Hám.',
            step: 'Skref',
            showValue: 'Sýna gildi',
            showMinMaxLabels: 'Sýna lágm./hám. merkimiða',
            disabled: 'Óvirkt',
            readonly: 'Skrifvarið',
            required: 'Krafist',
            optional: 'Valfrjálst',
            label: 'Merkimiði',
            labelIcon: 'Táknmynd merkimiða',
            groupThousands: 'Hópa þúsundir',
          },
          spinner: {
            size: 'Stærð',
            label: 'Merkimiði',
          },
          switch: {
            label: 'Merkimiði',
            size: 'Stærð',
            variant: 'Afbrigði',
            onIcon: 'Táknmynd á',
            offIcon: 'Táknmynd af',
            disabled: 'Óvirkt',
            readonly: 'Skrifvarið',
            required: 'Krafist',
          },
          tag: {
            variant: 'Afbrigði',
            size: 'Stærð',
            icon: 'Táknmynd',
            removable: 'Fjarlægjanlegt',
            disabled: 'Óvirkt',
            removeLabel: 'Merkimiði fyrir fjarlægingarhnapp',
            uppercase: 'Hástafir',
            maxWidth: 'Hámarksbreidd',
            color: 'Litur',
            ink: 'Textalitur',
            tooltip: 'Ábending',
            text: 'Efni',
          },
          textarea: {
            label: 'Merkimiði',
            labelIcon: 'Táknmynd merkimiða',
            placeholder: 'Staðgengill',
            size: 'Stærð',
            resize: 'Stærðarbreyting',
            maxLength: 'Hámarkslengd (stafir)',
            minHeight: 'Lágmarkshæð',
            maxHeight: 'Hámarkshæð',
            disabled: 'Óvirkt',
            readonly: 'Skrifvarið',
            required: 'Krafist',
            optional: 'Valfrjálst',
            typedHints: 'Vélritaður staðgengill',
            showCount: 'Sýna stafafjölda',
          },
          autocomplete: {
            label: 'Merkimiði',
            placeholder: 'Staðgengill',
            size: 'Stærð',
            minLength: 'Lágmarkslengd (stafir)',
            maxLength: 'Hámarkslengd (stafir)',
            maxResults: 'Hámarksfjöldi niðurstaðna',
            clearable: 'Hreinsanlegt',
            loading: 'Hleður',
            disabled: 'Óvirkt',
            readonly: 'Skrifvarið',
            required: 'Krafist',
            optional: 'Valfrjálst',
            groupedOptions: 'Flokkaðir valkostir',
            firstGroup: 'Fyrsti hópur',
            firstGroupLabel: 'Merkimiði fyrsta hóps',
            secondGroup: 'Annar hópur',
            secondGroupLabel: 'Merkimiði annars hóps',
            labelIcon: 'Táknmynd merkimiða',
          },
          'avatar-editor': {
            shape: 'Lögun',
            canvasSize: 'Stærð striga',
            aspectRatio: 'Hlutföll',
            displayWidth: 'Birtingarbreidd',
            minZoom: 'Lágmarksaðdráttur',
            maxZoom: 'Hámarksaðdráttur',
            letterbox: 'Láta alla myndina passa',
            loading: 'Hleður',
          },
          breadcrumbs: {
            separator: 'Skiltákn',
            size: 'Stærð',
            maxItems: 'Hámarksfjöldi atriða',
            overflow: 'Yfirflæði',
            width: 'Breidd',
            ariaLabel: 'Aðgengilegt nafn',
          },
          'command-palette': {
            placeholder: 'Staðgengill',
            emptyMessage: 'Skilaboð þegar ekkert finnst',
          },
          'data-table': {
            remoteSort: 'Röðun á þjóni',
            loadingTime: 'Hleðslutími (ms)',
            resizable: 'Stillanleg dálkabreidd',
            rowDetails: 'Nánar um línur',
            expandOne: 'Ein opin í einu',
            caption: 'Skýringartexti',
            density: 'Þéttleiki',
            size: 'Stærð',
            striped: 'Röndóttar raðir',
            bordered: 'Með ramma',
            nowrap: 'Engin línuskipting',
            layout: 'Uppsetning',
            hoverable: 'Auðkenna við sveim',
            stickyHeader: 'Fastur haus',
            navigable: 'Lyklaborðsleiðsögn',
            clickable: 'Smellanlegar raðir',
            selectable: 'Veljanlegar raðir',
            loading: 'Hleður',
            loadingRowCount: 'Raðir meðan hleðst',
          },
          'date-picker': {
            label: 'Merkimiði',
            placeholder: 'Staðgengill',
            mode: 'Hamur',
            size: 'Stærð',
            format: 'Snið',
            disabled: 'Óvirkt',
            readonly: 'Skrifvarið',
            required: 'Krafist',
            optional: 'Valfrjálst',
            weekStartsOn: 'Vikan hefst á',
            disableMondays: 'Loka á mánudaga',
            disableTuesdays: 'Loka á þriðjudaga',
            disableWednesdays: 'Loka á miðvikudaga',
            disableThursdays: 'Loka á fimmtudaga',
            disableFridays: 'Loka á föstudaga',
            disableSaturdays: 'Loka á laugardaga',
            disableSundays: 'Loka á sunnudaga',
            disabledDates: 'Óvirkar dagsetningar',
            labelIcon: 'Táknmynd merkimiða',
          },
          'date-time-picker': {
            label: 'Merkimiði',
            placeholder: 'Staðgengill',
            size: 'Stærð',
            format: 'Snið',
            timeFormat: 'Tímasnið',
            includeSeconds: 'Með sekúndum',
            minuteStep: 'Mínútuskref',
            secondStep: 'Sekúnduskref',
            defaultTime: 'Sjálfgefinn tími',
            disabled: 'Óvirkt',
            readonly: 'Skrifvarið',
            required: 'Krafist',
            optional: 'Valfrjálst',
            weekStartsOn: 'Vikan hefst á',
            disableMondays: 'Loka á mánudaga',
            disableTuesdays: 'Loka á þriðjudaga',
            disableWednesdays: 'Loka á miðvikudaga',
            disableThursdays: 'Loka á fimmtudaga',
            disableFridays: 'Loka á föstudaga',
            disableSaturdays: 'Loka á laugardaga',
            disableSundays: 'Loka á sunnudaga',
            disabledDates: 'Óvirkar dagsetningar',
            labelIcon: 'Táknmynd merkimiða',
          },
          dropdown: {
            loading: 'Hleður',
            loadingTime: 'Hleðslutími (ms)',
            remoteSearch: 'Leit á þjóni',
            label: 'Merkimiði',
            placeholder: 'Staðgengill',
            size: 'Stærð',
            disabled: 'Óvirkt',
            readonly: 'Skrifvarið',
            required: 'Krafist',
            optional: 'Valfrjálst',
            clearable: 'Hreinsanlegt',
            searchable: 'Með leit',
            groupedOptions: 'Flokkaðir valkostir',
            firstGroup: 'Fyrsti hópur',
            firstGroupLabel: 'Merkimiði fyrsta hóps',
            secondGroup: 'Annar hópur',
            secondGroupLabel: 'Merkimiði annars hóps',
            labelIcon: 'Táknmynd merkimiða',
          },
          'file-uploader': {
            label: 'Merkimiði',
            size: 'Stærð',
            variant: 'Afbrigði',
            buttonLabel: 'Merkimiði hnapps',
            accept: 'Leyfðar skrár',
            multiple: 'Margar skrár',
            showThumbnails: 'Sýna smámyndir',
            showFileList: 'Sýna skráalista',
            showConstraints: 'Sýna takmarkanir',
            disabled: 'Óvirkt',
            readonly: 'Skrifvarið',
            required: 'Krafist',
            optional: 'Valfrjálst',
            maxFiles: 'Hámarksfjöldi skráa',
            maxSize: 'Hámarksstærð',
            labelIcon: 'Táknmynd merkimiða',
            buttonIcon: 'Táknmynd hnapps',
          },
          'multi-select': {
            loading: 'Hleður',
            loadingTime: 'Hleðslutími (ms)',
            remoteSearch: 'Leit á þjóni',
            label: 'Merkimiði',
            placeholder: 'Staðgengill',
            size: 'Stærð',
            searchable: 'Með leit',
            allowCreate: 'Leyfa nýja valkosti',
            disabled: 'Óvirkt',
            readonly: 'Skrifvarið',
            required: 'Krafist',
            optional: 'Valfrjálst',
            maxVisibleChips: 'Hámarksfjöldi sýnilegra merkja',
            maxChipWidth: 'Hámarksbreidd merkis',
            groupedOptions: 'Flokkaðir valkostir',
            firstGroup: 'Fyrsti hópur',
            firstGroupLabel: 'Merkimiði fyrsta hóps',
            secondGroup: 'Annar hópur',
            secondGroupLabel: 'Merkimiði annars hóps',
            labelIcon: 'Táknmynd merkimiða',
          },
          segmented: {
            label: 'Merkimiði',
            size: 'Stærð',
            fullWidth: 'Full breidd',
            disabled: 'Óvirkt',
            readonly: 'Skrifvarið',
            required: 'Krafist',
            optional: 'Valfrjálst',
            labelIcon: 'Táknmynd merkimiða',
          },
          stepper: {
            linear: 'Línulegt',
            orientation: 'Stefna',
            size: 'Stærð',
          },
          tabs: {
            size: 'Stærð',
            variant: 'Afbrigði',
            orientation: 'Stefna',
          },
          'time-picker': {
            label: 'Merkimiði',
            placeholder: 'Staðgengill',
            size: 'Stærð',
            format: 'Snið',
            includeSeconds: 'Með sekúndum',
            minuteStep: 'Mínútuskref',
            disabled: 'Óvirkt',
            readonly: 'Skrifvarið',
            required: 'Krafist',
            optional: 'Valfrjálst',
            labelIcon: 'Táknmynd merkimiða',
          },
          'transfer-list': {
            label: 'Merkimiði',
            size: 'Stærð',
            disabled: 'Óvirkt',
            readonly: 'Skrifvarið',
            optional: 'Valfrjálst',
            sourceLabel: 'Merkimiði uppruna',
            targetLabel: 'Merkimiði áfangastaðar',
            headingLevel: 'Fyrirsagnarstig',
          },
          tree: {
            loadingTime: 'Hleðslutími (ms)',
            multiple: 'Fjölval',
            selectionStyle: 'Valstíll',
            label: 'Merkimiði',
            size: 'Stærð',
            disabled: 'Óvirkt',
            readonly: 'Skrifvarið',
            optional: 'Valfrjálst',
          },
        },
        knobNotes: {
          calendar: {
            minDate: 'YYYY-MM-DD',
            maxDate: 'YYYY-MM-DD',
            disabledDates: 'YYYY-MM-DD, YYYY-MM-DD..YYYY-MM-DD',
          },
          accordion: { headingLevel: '(aðeins merkingarlegt)' },
          'date-picker': { disabledDates: 'YYYY-MM-DD, YYYY-MM-DD..YYYY-MM-DD' },
          'date-time-picker': { disabledDates: 'YYYY-MM-DD, YYYY-MM-DD..YYYY-MM-DD' },
          dialog: {
            openWith:
              'template og service opna sama gluggann; confirm spyr já- eða nei-spurningar.',
          },
          'transfer-list': { headingLevel: '(aðeins merkingarlegt)' },
          'virtual-list': {
            rowTitle: '{n} er númer raðar',
            rowDetail: '{n} er númer raðar',
          },
        },

        descriptions: {
          splitter: {
            orientation: 'Hvort hlutarnir eru hlið við hlið eða hver ofan á öðrum.',
            disabled: 'Heldur hlutunum í núverandi stærð.',
            paneSizes:
              'Hlutfall sem hver hluti tekur, tvíátta bindanlegt með [(paneSizes)]; hlutarnir skipta jafnt þar til stærð er gefin fyrir hvern.',
            changed: 'Sent með stærðunum þegar notandi hefur lokið við að færa handfang.',
          },
          'splitter-pane': {
            label: 'Nefnir hlutann í merki handfangsins.',
            minSize: 'Minnsta stærð hlutans, í prósentum.',
            maxSize: 'Mesta stærð hlutans, í prósentum.',
            collapsible:
              'Leyfir hlutanum að lokast alveg, með því að færa handfangið langt framhjá minSize eða ýta á Enter á því.',
          },
          'table-of-contents': {
            ariaLabelledby:
              'Auðkenni þeirra eininga sem gefa íhlutnum heiti með texta sínum, til dæmis fyrirsögn, notuð í stað ariaLabel.',
            target: 'Einingin með fyrirsögnunum; sjálfgefið main á síðunni.',
            minLevel: 'Efsta fyrirsagnastig í listanum, 2 fyrir h2.',
            maxLevel: 'Neðsta fyrirsagnastig í listanum, 3 fyrir h3.',
            offset:
              'Hæð í px á því sem hylur efri hluta sýnarinnar, eins og föstum haus, sem fyrirsagnir stöðvast fyrir neðan.',
            size: 'Sýnileg stærð tenglanna.',
            heading:
              'Titill yfir tenglunum, annars á virka tungumálinu; tómur strengur sýnir engan.',
            activeChange:
              'Sent með id fyrirsagnarinnar sem kemur í sýn, eða null fyrir ofan þá fyrstu.',
          },
          'sortable-list': {
            ariaLabelledby:
              'Auðkenni þeirra eininga sem gefa reitnum heiti með texta sínum, til dæmis merki utan íhlutarins, send áfram í innbyggða aria-labelledby eigindið.',
            disabled: 'Gerir reitinn óvirkan.',
            errorMsg:
              'Villuboð sýnd fyrir neðan reitinn, koma í stað vísbendingar og merkja reitinn ógildan.',
            hint: 'Hjálpartexti sýndur fyrir neðan reitinn, falinn á meðan villa er sýnd.',
            id: 'id sett á innbyggða inntakið og merkimiðann for, sjálfvirkt búið til þegar því er sleppt.',
            labelIcon:
              'Valfrjáls táknmyndareining sem birtist á undan merkimiðatextanum.',
            label: 'Textamerkimiði birtur fyrir ofan reitinn.',
            required: 'Merkir reitinn sem nauðsynlegan.',
            optional:
              'Bætir daufri athugasemd „(valfrjálst)“ aftan við merkimiðann, nema required sé einnig stillt.',
            size: 'Sjónræn stærð reitsins.',
            items: 'Atriðin sem á að raða, hvert með id, label og valfrjálst disabled.',
            value:
              'Auðkenni atriðanna í röð, tvíátta bindanleg með [(value)]; þau sem vantar koma á eftir í röð items.',
            changed: 'Sent með auðkennunum í nýrri röð þegar notandi hefur fært atriði.',
            readonly: 'Sýnir röðina án þess að hægt sé að breyta henni.',
          },
          'tag-input': {
            ariaLabelledby:
              'Auðkenni þeirra eininga sem gefa reitnum heiti með texta sínum, til dæmis merki utan íhlutarins, send áfram í innbyggða aria-labelledby eigindið.',
            disabled: 'Gerir reitinn óvirkan.',
            errorMsg:
              'Villuboð sýnd fyrir neðan reitinn, koma í stað vísbendingar og merkja reitinn ógildan.',
            hint: 'Hjálpartexti sýndur fyrir neðan reitinn, falinn á meðan villa er sýnd.',
            id: 'id sett á innbyggða inntakið og merkimiðann for, sjálfvirkt búið til þegar því er sleppt.',
            labelIcon:
              'Valfrjáls táknmyndareining sem birtist á undan merkimiðatextanum.',
            label: 'Textamerkimiði birtur fyrir ofan reitinn.',
            readonly: 'Birtir reitinn skrifvarinn.',
            required: 'Merkir reitinn sem nauðsynlegan.',
            optional:
              'Bætir daufri athugasemd „(valfrjálst)“ aftan við merkimiðann, nema required sé einnig stillt.',
            size: 'Sjónræn stærð reitsins.',
            placeholder: 'Staðgengilstexti sem sést þegar engin merki eru.',
            suggestions:
              'Merki sem boðin eru í lista undir reitnum og þrengjast eftir því sem slegið er inn.',
            separators:
              'Stafir sem ljúka merki þegar þeir eru slegnir inn og skipta límdum texta ásamt línuskilum.',
            maxTags: 'Mesti fjöldi merkja sem reiturinn tekur.',
            validateTag:
              'Athugar hvert merki áður en því er bætt við; skilaboðin sem það skilar birtast undir reitnum.',
            value: 'Merkin í reitnum, tvíátta bindanleg með [(value)].',
            changed:
              'Sent með öllum listanum þegar notandi bætir við eða fjarlægir merki.',
            focused: 'Sent þegar fókus fer í reitinn.',
            blurred: 'Sent þegar fókus fer úr reitnum.',
          },
          lightbox: {
            ariaLabelledby:
              'Auðkenni þeirra eininga sem gefa íhlutnum heiti með texta sínum, til dæmis fyrirsögn, notuð í stað ariaLabel.',
            size: 'Sýnileg stærð stýringa og myndatexta.',
            loop: 'Leiðir frá síðustu mynd að þeirri fyrstu og frá þeirri fyrstu að þeirri síðustu.',
            photos:
              'Myndirnar sem á að sýna, hver með src, alt-texta og valfrjálsri smámynd og myndatexta.',
            opened: 'Sent þegar mynd opnast, með stöðu hennar talið frá 0.',
            closed: 'Sent þegar opinni mynd er lokað.',
            open: 'Opnar myndina á tiltekinni stöðu, talið frá 0.',
            close: 'Lokar opinni mynd og færir fókus á smámynd hennar.',
          },
          calendar: {
            ariaLabelledby:
              'Auðkenni þeirra eininga sem gefa íhlutnum heiti með texta sínum, til dæmis fyrirsögn, notuð í stað ariaLabel.',
            size: 'Sjónræn stærð dagatalsins.',
            disabled: 'Gerir allar dagsetningar og flakk milli mánaða óaðgengilegt.',
            mode: 'Velur eina dagsetningu, eða upphafs- og lokadagsetningu í range-ham, þar sem aðeins endarnir tveir þurfa að vera lausir dagar.',
            minDate:
              'Fyrsta dagsetning sem notandinn getur valið; dagsetningar fyrir þessa eru óvirkar í dagatalinu.',
            maxDate:
              'Síðasta dagsetning sem notandinn getur valið; dagsetningar eftir þessa eru óvirkar í dagatalinu.',
            disabledWeekdays:
              'Vikudagar sem ekki er hægt að velja, sem tölur frá 0 fyrir sunnudag til 6 fyrir laugardag.',
            disabledDates:
              'Stakar dagsetningar og tímabil með upphafi og enda, að báðum meðtöldum, sem ekki er hægt að velja, til viðbótar við mörkin minDate og maxDate.',
            weekStartsOn:
              'Fyrsti dagur vikunnar í dagatalsrúðunetinu (0 fyrir sunnudag, 1 fyrir mánudag).',
            locale:
              'BCP 47 svæðismerki notað fyrir dagsetningarsnið, fellur aftur á altæka svæðið þegar því er sleppt.',
            value: 'Núverandi valda dagsetning, tvíátta bindanleg með [(value)].',
            range:
              'Valdar upphafs- og lokadagsetningar í range-ham, tvíátta bindanlegar með [(range)].',
            changed: 'Kviknar þegar notandinn velur dagsetningu.',
            rangeChanged:
              'Kviknar í range-ham þegar notandinn velur seinni enda tímabils.',
            label: 'Textamerkimiði birtur fyrir ofan reitinn.',
            labelIcon:
              'Valfrjáls táknmyndareining sem birtist á undan merkimiðatextanum.',
            hint: 'Hjálpartexti sýndur fyrir neðan reitinn, falinn á meðan villa er sýnd.',
            errorMsg:
              'Villuboð sýnd fyrir neðan reitinn, koma í stað vísbendingar og merkja reitinn ógildan.',
            required: 'Merkir reitinn sem nauðsynlegan.',
            optional:
              'Bætir daufri athugasemd „(valfrjálst)“ aftan við merkimiðann, nema required sé einnig stillt.',
            readonly:
              'Kemur í veg fyrir að dagsetningar séu valdar en áfram má fletta á milli mánaða.',
            monthChanged:
              'Kviknar með fyrsta degi mánaðarins sem sést, fyrir upphafsmánuðinn og hvern sem á eftir kemur, svo hægt sé að sækja framboð hans.',
            id: 'id sett á reitinn og merkimiðann for, sjálfvirkt búið til þegar því er sleppt.',
          },
          carousel: {
            next: 'Sýnir næstu skyggnu, eða heldur sig á þeirri síðustu án loop.',
            previous: 'Sýnir fyrri skyggnu, eða heldur sig á þeirri fyrstu án loop.',
            ariaLabelledby:
              'Auðkenni þeirra eininga sem gefa íhlutnum heiti með texta sínum, til dæmis fyrirsögn, notuð í stað ariaLabel.',
            size: 'Sjónræn stærð hnappa fyrir fyrri, næstu og hlé, og punktanna.',
            index:
              'Staða skyggnunnar sem sést, talin frá 0, tvíátta bindanleg með [(index)].',
            loop: 'Leiðir frá síðustu skyggnu á þá fyrstu og frá fyrstu á þá síðustu; autoplay fer alltaf hringinn.',
            autoplay:
              'Færir skyggnurnar sjálfkrafa áfram, með hnappi til að gera hlé; stöðvast undir bendli eða lyklaborðsfókus og bíður eftir hnappinum ef gesturinn kýs minni hreyfingu.',
            interval: 'Millisekúndur sem hver skyggna sést í autoplay.',
            slidesPerView:
              'Mesti fjöldi skyggna sem sést í einu; færri sjást þar sem þær yrðu mjórri en minSlideWidth.',
            minSlideWidth: 'Minnsta breidd skyggnu, í dílum, áður en færri sjást í einu.',
            peek: 'Dílar af næstu skyggnu sem sjást við jaðarinn, allt að fjórðungi hringekjunnar.',
            gap: 'Dílar á milli skyggna, þegar fleiri en ein sést.',
          },
          'carousel-slide': {
            label: 'Nefnir skyggnuna fyrir skjálesara, á undan stöðu hennar meðal hinna.',
          },
          'bar-chart': {
            ariaLabelledby:
              'Auðkenni þeirra eininga sem gefa íhlutnum heiti með texta sínum, til dæmis fyrirsögn, notuð í stað ariaLabel.',
            labels: 'Flokkamerki meðfram flokkaásnum, eitt fyrir hvert gildi.',
            series:
              'Raðirnar sem á að teikna, hver með nafni, einu gildi fyrir hvert merki og valfrjálsum lit.',
            orientation: 'Stefnan sem súlurnar teygja sig í frá grunnlínunni.',
            stacked:
              'Staflar röðum hvers merkis í eina súlu í stað þess að flokka þær hlið við hlið.',
            showGrid: 'Teiknar hnitalínur við hvert kvarðastrik gildisássins.',
            showLegend:
              'Sýnir skýringar fyrir neðan ritið þegar það teiknar fleiri en eina röð.',
            showValues:
              'Prentar gildi hverrar súlu við enda hennar, eða heildarsummu hvers stafla þegar staflað er.',
            height: 'Hæð teiknisvæðisins í pixlum; breiddin fyllir ílátið.',
            size: 'Sjónræn stærð texta á ás, í skýringum og í ábendingu.',
            animation:
              'Innkomuhreyfing, endurspiluð í hvert sinn sem gögnin breytast: vaxa frá grunnlínunni, birtast í röð eitt merki á eftir öðru, dofna inn eða engin.',
            animationDuration: 'Lengd innkomuhreyfingarinnar í millisekúndum.',
            formatValue:
              'Sniðsetur gildi á ásnum, í ábendingunni og í gagnatöflunni; flokkuð samkvæmt virka staðfanginu sjálfgefið.',
            pointClick:
              'Kviknar þegar smellt er á súlu eða hún valin með Enter eða bilslá.',
            activePointChange:
              'Kviknar þegar auðkennda súlan breytist með bendli eða lyklaborði, með null þegar auðkenning er hreinsuð.',
            showAxisBreak:
              'Í lóðréttu riti þar sem öll gildi eru jákvæð byrjar gildisásinn nálægt stysta súlunni í stað núlls og merkir rofið með roftákni.',
            xLabelOrientation:
              'Hvernig flokkamerki undir lóðréttu riti liggja: lárétt, í 45 gráðum, í 90 gráðum eða sjálfvirkt, sem snýr þeim 45 og svo 90 gráður þegar þrengist.',
            referenceLines:
              'Strikalínur þvert yfir teiknisvæðið við ákveðin gildi, svo sem markmið eða meðaltal, hver með valfrjálsri merkingu og lit; gildisásinn víkkar til að ná yfir þær.',
          },
          'candlestick-chart': {
            ariaLabelledby:
              'Auðkenni þeirra eininga sem gefa íhlutnum heiti með texta sínum, til dæmis fyrirsögn, notuð í stað ariaLabel.',
            data: 'Kertin sem á að teikna, elsta fyrst, hvert með merki og opnunar-, hæsta, lægsta og lokaverð; kerti sem vantar verð skilur eftir bil. Valfrjáls velta teiknar súlu í veltusvæðinu undir kertunum.',
            visibleXSpan:
              'Fjöldi kerta sem sjást í einu; lengri gögn opnast á nýjustu kertunum og má færa með snertifleti, Shift + skruni, drætti eða örvalyklum, og verðásinn og veltuásinn laga sig að sýnilegum kertum. Klemmubending á snertifleti eða Ctrl + hjól víkkar eða þrengir gluggann.',
            hollow:
              'Teiknar hækkandi kerti sem útlínur og lækkandi kerti fyllt, svo stefnan sjáist án litar.',
            risingColor:
              'Hvaða CSS-litur sem er fyrir hækkandi kerti; sjálfgefið árangurslitur.',
            fallingColor:
              'Hvaða CSS-litur sem er fyrir lækkandi kerti; sjálfgefið villulitur.',
            showGrid:
              'Teiknar hnitalínur við hvert kvarðastrik verðássins og veltuássins.',
            showVolume:
              'Teiknar svæði með veltusúlum og eigin ás undir kertunum hvenær sem kerti hefur veltu; veltan helst í ábendingunni og gagnatöflunni hvort sem er.',
            xLabelOrientation:
              'Hvernig tímabilsmerkin standa: lárétt, í 45 gráðum, í 90 gráðum eða sjálfvirkt, sem snýr þeim 45 og síðan 90 gráður þegar þau þrengjast.',
            referenceLines:
              'Brotalínur þvert yfir grafið við tiltekin verð, svo sem kaupverð eða hlaupandi meðaltal, hver með valfrjálsu merki og lit; verðásinn víkkar til að ná þeim.',
            height: 'Hæð teiknisvæðisins í pixlum; breiddin fyllir ílátið.',
            size: 'Sjónræn stærð texta á ás og í ábendingu.',
            animation:
              'Innkomuhreyfing, endurspiluð í hvert sinn sem gögnin breytast: hvert kerti vex frá opnunarverði sínu, birtast í röð eitt kerti á eftir öðru, dofna inn eða engin.',
            animationDuration: 'Lengd innkomuhreyfingarinnar í millisekúndum.',
            formatValue:
              'Sniðsetur gildi á ásnum, í ábendingunni og í gagnatöflunni; flokkuð samkvæmt virka staðfanginu sjálfgefið.',
            formatVolume:
              'Sniðsetur veltu á veltuásnum, í ábendingunni og í gagnatöflunni; stutt form samkvæmt virka staðfanginu, svo sem 1,2 m., sjálfgefið.',
            candleClick:
              'Kviknar þegar smellt er á kerti eða það valið með Enter eða bilslá.',
            activeCandleChange:
              'Kviknar þegar auðkennda kertið breytist með bendli eða lyklaborði, með null þegar auðkenningin hverfur.',
            visibleRangeChange:
              'Sendir upphaf og enda sýnilega bilsins, talið í kertum, í hvert sinn sem gluggarit er fært til. Kemur líka af stað þegar glugginn er aðdreginn.',
          },
          'waterfall-chart': {
            ariaLabelledby:
              'Auðkenni þeirra eininga sem gefa íhlutnum heiti með texta sínum, til dæmis fyrirsögn, notuð í stað ariaLabel.',
            data: 'Skrefin sem á að teikna, í röð, hvert með merki og hækkunina eða lækkunina sem það veldur í uppsafnaðri samtölu; samtöluskref stendur á grunnlínunni með uppsafnaðri samtölu fram að því, eða endurstillir hana á eigið gildi, svo sem upphafsstöðu. Breyting sem vantar gildi skilur eftir bil.',
            risingColor:
              'Hvaða CSS-litur sem er fyrir hækkanir; sjálfgefið árangurslitur.',
            fallingColor: 'Hvaða CSS-litur sem er fyrir lækkanir; sjálfgefið villulitur.',
            totalColor:
              'Hvaða CSS-litur sem er fyrir samtölur; sjálfgefið fyrsti litur litaspjalds grafa.',
            showGrid: 'Teiknar hnitalínur við hvert kvarðastrik gildisássins.',
            showValues:
              'Prentar hverja breytingu með formerki og hverja samtölu handan við enda súlunnar.',
            showConnectors:
              'Tengir hverja súlu við þá næstu við uppsöfnuðu samtöluna á milli þeirra.',
            xLabelOrientation:
              'Hvernig skrefamerkin standa: lárétt, í 45 gráðum, í 90 gráðum eða sjálfvirkt, sem snýr þeim 45 og síðan 90 gráður þegar þau þrengjast.',
            referenceLines:
              'Strikalínur þvert yfir teiknisvæðið við ákveðin gildi, svo sem markmið eða meðaltal, hver með valfrjálsri merkingu og lit; gildisásinn víkkar til að ná yfir þær.',
            height: 'Hæð teiknisvæðisins í pixlum; breiddin fyllir ílátið.',
            size: 'Sjónræn stærð texta á ás og í ábendingu.',
            animation:
              'Innkomuhreyfing, endurspiluð í hvert sinn sem gögnin breytast: hver súla vex frá þeirri hæð sem hún byrjar í, birtast í röð eitt skref á eftir öðru, dofna inn eða engin.',
            animationDuration: 'Lengd innkomuhreyfingarinnar í millisekúndum.',
            formatValue:
              'Sniðsetur gildi á ásnum, í ábendingunni og í gagnatöflunni; flokkuð samkvæmt virka staðfanginu sjálfgefið.',
            stepClick:
              'Kviknar þegar smellt er á súlu eða hún valin með Enter eða bilslá.',
            activeStepChange:
              'Kviknar þegar auðkennda súlan breytist með bendli eða lyklaborði, með null þegar auðkenningin hverfur.',
          },
          heatmap: {
            ariaLabelledby:
              'Auðkenni þeirra eininga sem gefa íhlutnum heiti með texta sínum, til dæmis fyrirsögn, notuð í stað ariaLabel.',
            rows: 'Línumerki að ofan og niður; hvert nefnir eitt fylki gilda.',
            columns:
              'Dálkamerki frá vinstri til hægri; hvert nefnir eitt gildi í hverri línu.',
            values:
              'Eitt fylki á línu með einu gildi á dálk; null eða gildi sem vantar skilur reitinn eftir auðan.',
            scale:
              'Hvernig gildi verða að lit: einn litblær frá daufum til sterks á raðkvarða, eða tveir litblæir sem ganga út frá hlutlausum miðpunkti á tvístefnukvarða.',
            min: 'Gildi við neðri enda kvarðans; sjálfgefið lægsta gildið. Lægri gildi fá lit endans.',
            max: 'Gildi við efri enda kvarðans; sjálfgefið hæsta gildið. Hærri gildi fá lit endans.',
            midpoint:
              'Gildi í hlutlausri miðju tvístefnukvarða; kvarðinn nær jafnlangt til beggja hliða og fjarlægari endinn, svo jöfn fjarlægð fær jafnan styrk.',
            color:
              'Hvaða CSS-litur sem er fyrir raðkvarða; sjálfgefið fyrsti litur litaspjalds grafa.',
            lowColor:
              'Hvaða CSS-litur sem er fyrir gildi undir miðpunkti tvístefnukvarða; sjálfgefið villulitur.',
            highColor:
              'Hvaða CSS-litur sem er fyrir gildi yfir miðpunkti tvístefnukvarða; sjálfgefið árangurslitur.',
            showValues: 'Prentar hvert gildi í reitinn sinn þar sem það kemst fyrir.',
            showLegend: 'Sýnir litakvarðann, með endagildum sínum, undir hnitanetinu.',
            xLabelOrientation:
              'Hvernig dálkamerkin standa: lárétt, í 45 gráðum, í 90 gráðum eða sjálfvirkt, sem snýr þeim 45 og síðan 90 gráður þegar þau þrengjast.',
            height: 'Hæð teiknisvæðisins í pixlum; breiddin fyllir ílátið.',
            size: 'Sjónræn stærð texta á merkjum, gildum, skýringum og í ábendingu.',
            animation:
              'Innkomuhreyfing, endurspiluð í hvert sinn sem gögnin breytast: allir reitir birtast saman, í fossi frá efra vinstra horni, eða engin.',
            animationDuration: 'Lengd innkomuhreyfingarinnar í millisekúndum.',
            formatValue:
              'Sniðsetur gildi í reitunum, skýringunum, ábendingunni og gagnatöflunni; flokkuð samkvæmt virka staðfanginu sjálfgefið.',
            cellClick:
              'Kviknar þegar smellt er á reit eða hann valinn með Enter eða bilslá.',
            activeCellChange:
              'Kviknar þegar auðkenndi reiturinn breytist með bendli eða lyklaborði, með null þegar auðkenningin hverfur.',
          },
          treemap: {
            ariaLabelledby:
              'Auðkenni þeirra eininga sem gefa íhlutnum heiti með texta sínum, til dæmis fyrirsögn, notuð í stað ariaLabel.',
            data: 'Atriðin sem á að teikna, hvert með merki og gildi sem ræður stærð flísarinnar, auk valfrjálsrar breytingar og litar; atriði án jákvæðs gildis teiknar enga flís.',
            color:
              'Hvaða CSS-litur sem er fyrir allar flísar; sjálfgefið fyrsti litur litaspjalds grafa.',
            colorByChange:
              'Litar í staðinn hverja flís eftir breytingu hennar: hækkanir og lækkanir fá jákvæða og neikvæða tóninn, sterkari eftir því sem breytingin er meiri, og flís án breytingar helst hlutlaus.',
            changeRange:
              'Stærð breytingar þar sem flís nær fullum lit; sjálfgefið stærsta breytingin.',
            risingColor:
              'Hvaða CSS-litur sem er fyrir hækkanir; sjálfgefið árangurslitur.',
            fallingColor: 'Hvaða CSS-litur sem er fyrir lækkanir; sjálfgefið villulitur.',
            showValues:
              'Prentar gildi hverrar flísar, eða breytingu hennar þegar litað er eftir breytingu, undir merkið þar sem það kemst fyrir.',
            height: 'Hæð teiknisvæðisins í pixlum; breiddin fyllir ílátið.',
            size: 'Sjónræn stærð texta á merkjum, gildum og í ábendingu.',
            animation:
              'Innkomuhreyfing, endurspiluð í hvert sinn sem gögnin breytast: hver flís vex út frá miðju sinni, birtist smám saman, eða engin.',
            animationDuration: 'Lengd innkomuhreyfingarinnar í millisekúndum.',
            formatValue:
              'Sniðsetur gildi á flísunum, í ábendingunni og í gagnatöflunni; flokkuð samkvæmt virka staðfanginu sjálfgefið.',
            formatChange:
              'Sniðsetur breytingar, sem fá plúsmerki þegar þær eru jákvæðar; sjálfgefið formatValue.',
            tileClick:
              'Kviknar þegar smellt er á flís eða hún valin með Enter eða bilslá.',
            activeTileChange:
              'Kviknar þegar auðkennda flísin breytist með bendli eða lyklaborði, með null þegar auðkenningin hverfur.',
          },
          'scatter-chart': {
            ariaLabelledby:
              'Auðkenni þeirra eininga sem gefa íhlutnum heiti með texta sínum, til dæmis fyrirsögn, notuð í stað ariaLabel.',
            series:
              'Raðirnar sem á að teikna, hver með nafni, valfrjálsum lit og punktum sínum: x-gildi og y-gildi, valfrjálsri merkingu eins og gönguleið og valfrjálsri stærð sem gerir punktinn að bólu. Punktur án endanlegs x- eða y-gildis er skilinn út undan.',
            xTitle:
              'Heiti lárétta ássins, svo sem Vegalengd; prentað undir honum og lesið upp með hverjum punkti.',
            yTitle:
              'Heiti lóðrétta ássins, svo sem Hækkun; prentað við hlið hans og lesið upp með hverjum punkti.',
            sizeTitle:
              'Heiti bólustærðarinnar, svo sem Tími; birt í ábendingunni og lesið upp með hverjum punkti.',
            maxBubbleRadius:
              'Radíus stærstu bólunnar í dílum; hinar minnka í hlutfalli við flatarmál.',
            showGrid: 'Teiknar hnitalínur við hvert kvarðastrik beggja ása.',
            showLegend:
              'Sýnir skýringar fyrir neðan ritið þegar það teiknar fleiri en eina röð.',
            referenceLines:
              'Strikalínur þvert yfir teiknisvæðið við ákveðin y-gildi, svo sem markhækkun, hver með valfrjálsri merkingu og lit; lóðrétti ásinn víkkar til að ná yfir þær.',
            xReferenceLines:
              'Strikalínur upp eftir teiknisvæðinu við ákveðin x-gildi, svo sem vegalengdarmörk, hver með valfrjálsri merkingu og lit; lárétti ásinn víkkar til að ná yfir þær.',
            height: 'Hæð teiknisvæðisins í pixlum; breiddin fyllir ílátið.',
            size: 'Sjónræn stærð texta á ás, í skýringum og í ábendingu.',
            animation:
              'Innkomuhreyfing, endurspiluð í hvert sinn sem gögnin breytast: hver punktur sprettur út frá miðju sinni frá vinstri til hægri, birtist smám saman, eða engin.',
            animationDuration: 'Lengd innkomuhreyfingarinnar í millisekúndum.',
            formatX:
              'Sniðsetur x-gildi á ásnum, í ábendingunni og í gagnatöflunni; flokkuð samkvæmt virka staðfanginu sjálfgefið.',
            formatY:
              'Sniðsetur y-gildi á ásnum, í ábendingunni og í gagnatöflunni; flokkuð samkvæmt virka staðfanginu sjálfgefið.',
            formatSize:
              'Sniðsetur bólustærðir í ábendingunni og í gagnatöflunni; flokkaðar samkvæmt virka staðfanginu sjálfgefið.',
            pointClick:
              'Kviknar þegar smellt er á punkt eða hann valinn með Enter eða bilslá.',
            activePointChange:
              'Kviknar þegar auðkenndi punkturinn breytist með bendli eða lyklaborði, með null þegar auðkenning er hreinsuð.',
          },
          'line-chart': {
            stacked:
              'Leggur hverja röð ofan á þær fyrri sem fyllt svæði, svo hæð staflans er samtala þeirra.',
            ariaLabelledby:
              'Auðkenni þeirra eininga sem gefa íhlutnum heiti með texta sínum, til dæmis fyrirsögn, notuð í stað ariaLabel.',
            labels:
              'Heiti hvers punkts, eitt fyrir hvert gildi, sem titill á vísbendingu hans og línu í gagnatöflunni; merkir einnig x-ásinn nema xTicks sé stillt.',
            series:
              'Raðirnar sem á að teikna, hver með nafni, einu gildi fyrir hvert merki (null skilur eftir bil) og valfrjálsum lit.',
            xValues:
              'Staðsetning hvers punkts á x-ásnum, ein fyrir hvert gildi í hækkandi röð, svo að bil milli punkta sé hlutfallslegt; jafnt dreift eftir vísi ef ekki stillt.',
            xTicks:
              'Merktar markalínur á x-ásnum í stað merkja hvers punkts, hver við sitt gildi á x-kvarðanum; þær þurfa ekki að standast á við neinn punkt. Ásinn víkkar til að ná yfir merki utan við punktana.',
            showAxisBreak: 'Merkir fót y-áss sem nær ekki niður í núll með roftákni.',
            xLabelOrientation:
              'Hvernig merki x-ássins liggja: lárétt, í 45 gráðum, í 90 gráðum eða sjálfvirkt, sem heldur þeim láréttum meðan þau passa og snýr þeim 45 og svo 90 gráður þegar þrengist.',
            visibleXSpan:
              'Breidd x-bilsins sem sést í einu, í einingum xValues (eða vísa); lengri gögn opnast á nýjasta hlutanum og má færa með snertifleti, Shift + skruni, drætti eða örvalyklum, og y-ásinn lagar sig að sýnilegum punktum. Klemmubending á snertifleti eða Ctrl + hjól víkkar eða þrengir gluggann.',
            curve: 'Hvernig línan sveigist milli punkta.',
            showArea: 'Fyllir flötinn undir hverri línu með ljósum blæ af lit hennar.',
            showPoints: 'Merkir hvert gildi með punkti.',
            connectGaps:
              'Heldur hverri línu áfram yfir gildi sem vantar í stað þess að rjúfa hana þar, svo raðir mældar á mismunandi stöðum haldist hver um sig ein lína.',
            showGrid: 'Teiknar láréttar hnitalínur við hvert kvarðastrik y-ássins.',
            showLegend:
              'Sýnir skýringar fyrir neðan ritið þegar það teiknar fleiri en eina röð.',
            yMin: 'Neðri mörk y-ássins; leidd af gögnunum þegar þau eru ekki stillt.',
            yMax: 'Efri mörk y-ássins; leidd af gögnunum þegar þau eru ekki stillt.',
            maxYStep:
              'Mesta bil á milli merkja á y-ásnum; stærra svið fær fleiri merki í stað breiðari bila.',
            height: 'Hæð teiknisvæðisins í pixlum; breiddin fyllir ílátið.',
            size: 'Sjónræn stærð texta á ás, í skýringum og í ábendingu.',
            animation:
              'Innkomuhreyfing, endurspiluð í hvert sinn sem gögnin breytast: teikna hverja línu, afhjúpa frá vinstri til hægri, dofna inn, rísa frá grunnlínunni eða engin.',
            animationDuration: 'Lengd innkomuhreyfingarinnar í millisekúndum.',
            formatValue:
              'Sniðsetur gildi á ásnum, í ábendingunni og í gagnatöflunni; flokkuð samkvæmt virka staðfanginu sjálfgefið.',
            pointClick:
              'Kviknar þegar smellt er á punkt eða hann valinn með Enter eða bilslá.',
            activePointChange:
              'Kviknar þegar auðkenndi punkturinn breytist með bendli eða lyklaborði, með null þegar auðkenning er hreinsuð.',
            visibleRangeChange:
              'Sendir upphaf og enda sýnilega x-bilsins í hvert sinn sem gluggarit er fært til. Kemur líka af stað þegar glugginn er aðdreginn.',
            referenceLines:
              'Strikalínur þvert yfir teiknisvæðið við ákveðin gildi, svo sem markmið eða meðaltal, hver með valfrjálsri merkingu og lit; y-ásinn víkkar til að ná yfir þær nema yMin eða yMax skeri þær af.',
          },
          'pie-chart': {
            ariaLabelledby:
              'Auðkenni þeirra eininga sem gefa íhlutnum heiti með texta sínum, til dæmis fyrirsögn, notuð í stað ariaLabel.',
            data: 'Sneiðarnar sem teiknaðar eru réttsælis frá klukkan tólf, hver með merki, gildi og valfrjálsum lit.',
            variant: 'Heil kaka, eða hringur með tómri miðju.',
            showLegend: 'Sýnir skýringar fyrir allar sneiðar fyrir neðan ritið.',
            showPercentages:
              'Bætir hlutdeild hverrar sneiðar af heildinni við skýringarfærslu hennar.',
            height:
              'Mesta þvermál ritsins í pixlum; það minnkar til að passa í þrengra ílát.',
            size: 'Sjónræn stærð texta í skýringum og í ábendingu.',
            animation:
              'Innkomuhreyfing, endurspiluð í hvert sinn sem gögnin breytast: sópa réttsælis, vaxa frá miðjunni, dofna inn eða engin.',
            animationDuration: 'Lengd innkomuhreyfingarinnar í millisekúndum.',
            formatValue:
              'Sniðsetur gildi í ábendingunni og í gagnatöflunni; flokkuð samkvæmt virka staðfanginu sjálfgefið.',
            sliceClick:
              'Kviknar þegar smellt er á sneið eða hún valin með Enter eða bilslá.',
            activeSliceChange:
              'Kviknar þegar auðkennda sneiðin breytist með bendli eða lyklaborði, með null þegar auðkenning er hreinsuð.',
            showTotal: 'Sýnir samtölu allra sneiða í miðju hringsins.',
            totalLabel:
              'Skýringartexti undir samtölu hringsins; sjálfgefið staðfært „Samtals“.',
          },
          sparkline: {
            ariaLabelledby:
              'Auðkenni þeirra eininga sem gefa íhlutnum heiti með texta sínum, til dæmis fyrirsögn, notuð í stað ariaLabel.',
            data: 'Gildin sem á að teikna, elstu fyrst; null skilur eftir bil.',
            variant: 'Teiknar gildin sem línu, línu yfir fylltum fleti eða súlur.',
            curve:
              'Hvernig lína eða flötur sveigist milli gilda: bein, mjúk eða í þrepum.',
            markers:
              'Gildi sem eru dregin fram: það nýjasta, það nýjasta ásamt því hæsta og lægsta, öll gildi, eða ekkert. Lína eða flötur merkir þau með punkti; á súlum dofna hinar súlurnar.',
            color: 'Hvaða CSS-litur sem er; sjálfgefið fyrsti litur litaspjalds ritanna.',
            startAtZero:
              'Lætur kvarða línu eða flatar byrja í núlli, svo hæðin sýni raunverulega stærð hvers gildis frekar en nærmynd af sveiflum þeirra. Súlur byrja alltaf í núlli.',
            showTooltip:
              'Sýnir gildið undir bendlinum í ábendingu, þegar bendillinn svífur yfir eða á meðan fingur rennur eftir því.',
            height: 'Hæð í pixlum; breiddin fyllir ílátið.',
            animation:
              'Innkomuhreyfing sem spilast aftur í hvert sinn sem gögnin breytast: teikna línuna eða láta súlurnar vaxa, birtast smám saman, eða engin.',
            animationDuration: 'Lengd innkomuhreyfingarinnar í millisekúndum.',
            formatValue:
              'Sníður gildin í ábendingunni og þau sem hjálpartækni les upp; sjálfgefið flokkuð eftir virku tungumáli.',
          },
          stat: {
            label: 'Heiti tölunnar, birt fyrir ofan hana.',
            value: 'Talan fyrir yfirstandandi tímabil.',
            previousValue:
              'Talan fyrir fyrra tímabil; breytingin miðað við hana birtist undir gildinu.',
            changeFormat:
              'Birtir breytinguna sem hlutfall af fyrra gildi eða sem mismun; breyting frá núlli birtist alltaf sem mismunur.',
            invertTone:
              'Telur hækkun slæma og lækkun góða, eins og fyrir kostnað, og víxlar jákvæða og neikvæða litatóninum.',
            caption: 'Texti á eftir breytingunni, til dæmis „miðað við síðasta mánuð“.',
            sparkline:
              'Gildi fyrir sparkline undir tölunni, elstu fyrst; null skilur eftir bil.',
            sparklineVariant:
              'Teiknar sparkline sem línu, línu yfir fylltum fleti eða súlur.',
            variant:
              'Reitur með ramma, dauf fylling eða enginn flötur, til að sitja inni í korti.',
            size: 'Sjónræn stærð texta, bila og sparkline.',
            formatValue:
              'Sníður gildið, algilda breytingu og gildi sparkline; sjálfgefið flokkað fyrir virkt tungumál.',
          },
          gauge: {
            ariaLabelledby:
              'Auðkenni þeirra eininga sem gefa íhlutnum heiti með texta sínum, til dæmis fyrirsögn, notuð í stað ariaLabel.',
            value:
              'Gildið sem á að sýna; gildi utan kvarðans fyllir bogann að nær endanum.',
            min: 'Upphaf kvarðans, við vinstri enda bogans.',
            max: 'Endir kvarðans, við hægri enda bogans.',
            bands:
              'Hlutar kvarðans teiknaðir í hring utan um bogann, hver með upphaf, endi og valfrjálst merki og lit; gildi á mörkum tveggja bila tilheyrir því síðara.',
            caption: 'Texti undir gildinu; sjálfgefið merki bilsins sem gildið fellur í.',
            color:
              'Hvaða CSS-litur sem er fyrir bogann; sjálfgefið litur bilsins sem gildið fellur í, eða fyrsti litur grafalitaspjaldsins.',
            showLimits: 'Sýnir lágmark og hámark undir endum bogans.',
            width:
              'Mesta breidd mælisins í dílum; hann minnkar til að passa í þrengra ílát.',
            size: 'Sjónræn stærð skýringartexta og marka.',
            animation:
              'Innkomuhreyfing, endurtekin þegar stillingum hreyfingar er breytt: fylla bogann upp að gildinu, birtast smám saman eða engin. Báðar færa bogann líka mjúklega að hverju nýju gildi.',
            animationDuration:
              'Lengd innkomuhreyfingar, og færslu að nýju gildi, í millisekúndum.',
            formatValue:
              'Sníður gildið, mörkin og gildin sem lesin eru upp; sjálfgefið flokkað fyrir virkt tungumál.',
          },
          timeline: {
            items: 'Atburðirnir sem á að birta, í röð.',
            orientation: 'Stefnan sem tímalínan liggur í.',
            align:
              'Staðsetning efnis miðað við línuna; alternate á aðeins við um lóðréttar tímalínur.',
            size: 'Sjónræn stærð tímalínunnar.',
          },
          toast: {
            size: 'Sjónræn stærð sem gildir um hverja tilkynningu í staflanum.',
            position: 'Horn eða brún sýnisvæðis sem tilkynningastaflinn er festur við.',
            dismissible: 'Sýna lokunarhnapp á hverri tilkynningu.',
            'ToastService.show':
              'Sýnir tilkynningu og skilar auðkenni hennar. Skilaboð hennar og titill taka venjulegan streng eða áherslubúta. Aðgerð bætir við hnappi sem lokar tilkynningunni líka.',
            'ToastService.success':
              'Sýnir tilkynningu um velgengni og skilar auðkenni hennar.',
            'ToastService.error': 'Sýnir villutilkynningu og skilar auðkenni hennar.',
            'ToastService.warning':
              'Sýnir viðvörunartilkynningu og skilar auðkenni hennar.',
            'ToastService.info': 'Sýnir upplýsingatilkynningu og skilar auðkenni hennar.',
            'ToastService.dismiss':
              'Fjarlægir tilkynninguna með uppgefnu auðkenni, sé hún enn sýnileg.',
            'ToastService.clear': 'Fjarlægir allar tilkynningar sem eru sýnilegar núna.',
            'ToastService.pause':
              'Frestar allri niðurtalningu sjálfvirkrar lokunar og heldur þeim tíma sem eftir er á hverri tilkynningu.',
            'ToastService.resume': 'Heldur áfram niðurtalningum sem pause frestaði.',
          },
          input: {
            ariaLabelledby:
              'Auðkenni þeirra eininga sem gefa reitnum heiti með texta sínum, til dæmis merki utan íhlutarins, send áfram í innbyggða aria-labelledby eigindið.',
            changed: 'Kviknar með nýja gildinu í hvert sinn sem það breytist.',
            spellcheck:
              'Gildi fyrir innbyggða spellcheck-eigindið, en sjálfgildi vafrans gildir sé það ekki sett.',
            keepIcon:
              'Heldur fremra tákninu sýnilegu meðan reiturinn hefur gildi; með false birtist táknið aðeins með staðgengilstextanum.',
            role: 'ARIA-hlutverk sett á innbyggða reitinn, t.d. combobox fyrir typeahead-hýsil.',
            ariaExpanded:
              'Útvíkkunarstaða stýrðs sprettiglugga, áframsend sem aria-expanded.',
            ariaControls:
              'Auðkenni sprettigluggans sem reiturinn stýrir, áframsent sem aria-controls.',
            ariaActivedescendant:
              'Auðkenni virka valkostsins í stýrða sprettiglugganum, áframsent sem aria-activedescendant.',
            ariaAutocomplete:
              'Vísbending um sjálfvirka útfyllingu, áframsend sem aria-autocomplete.',
            labelIcon:
              'Valfrjáls táknmyndareining sem birtist á undan merkimiðatextanum.',
            label: 'Textamerkimiði birtur fyrir ofan reitinn.',
            type: 'Innbyggð inntaksgerð (lykilorð bætir við innbyggðri sýna/fela víxlun).',
            placeholder: 'Staðgengill sýndur á meðan reiturinn er tómur.',
            typedPlaceholder:
              'Vísbendingar sem eru vélritaðar í tóma reitinn staf fyrir staf með blikkandi bendli og leysa hver aðra af í lykkju; með minnkaðri hreyfingu skiptast þær heilar. Kemur í stað placeholder meðan stillt.',
            size: 'Sjónræn stærð reitsins.',
            hint: 'Hjálpartexti sýndur fyrir neðan reitinn, falinn á meðan villa er sýnd.',
            errorMsg:
              'Villuboð sýnd fyrir neðan reitinn, koma í stað vísbendingar og merkja reitinn ógildan.',
            disabled: 'Gerir reitinn óvirkan.',
            readonly: 'Birtir reitinn skrifvarinn.',
            required: 'Merkir reitinn sem nauðsynlegan.',
            optional:
              'Bætir daufri athugasemd „(valfrjálst)“ aftan við merkimiðann, nema required sé einnig stillt.',
            autocomplete: 'Gildi fyrir innbyggða autocomplete eigindið.',
            list: 'id á <datalist> sem á að tengja fyrir innbyggðar tillögur.',
            autofocus: 'Setur fókus á reitinn einu sinni, eftir að hann birtist fyrst.',
            showPasswordToggle: 'Sýnir afhjúpunarvíxlun fyrir lykilorðsinntök.',
            clearable: 'Sýnir hreinsunarhnapp á meðan reiturinn hefur gildi.',
            id: 'id sett á innbyggða inntakið og merkimiðann for, sjálfvirkt búið til þegar því er sleppt.',
            value: 'Núverandi reitgildi, tvíátta bindanlegt með [(value)].',
            blurred: 'Kviknar þegar reiturinn missir fókus.',
            focused: 'Kviknar þegar reiturinn fær fókus.',
            clear: 'Hreinsar núverandi gildi og endurheimtir fókus á reitinn.',
            focus: 'Færir lyklaborðsfókus á undirliggjandi innbyggða reitinn.',
            togglePasswordVisibility:
              'Víxlar afhjúpunarástandi lykilorðs fyrir type="password" inntök.',
            icon: 'Forsetar táknmyndaeining birt á undan textanum.',
            maxLength: 'Hámarksfjöldi stafa sem innsláttarreiturinn tekur við.',
            minLength: 'Lágmarksfjöldi stafa, sendur sem innbyggða minlength eigindið.',
          },
          'number-input': {
            allowNegative: 'Hvort neikvæð gildi eru leyfð; þegar false er lágmarkið 0.',
            ariaLabelledby:
              'Auðkenni þeirra eininga sem gefa reitnum heiti með texta sínum, til dæmis merki utan íhlutarins, send áfram í innbyggða aria-labelledby eigindið.',
            labelIcon:
              'Valfrjáls táknmyndareining sem birtist á undan merkimiðatextanum.',
            label: 'Textamerkimiði birtur fyrir ofan reitinn.',
            placeholder: 'Staðgengill sýndur á meðan reiturinn er tómur.',
            size: 'Sjónræn stærð reitsins.',
            hint: 'Hjálpartexti sýndur fyrir neðan reitinn, falinn á meðan villa er sýnd.',
            errorMsg:
              'Villuboð sýnd fyrir neðan reitinn, koma í stað vísbendingar og merkja reitinn ógildan.',
            disabled: 'Gerir reitinn óvirkan.',
            readonly: 'Birtir reitinn skrifvarinn.',
            required: 'Merkir reitinn sem nauðsynlegan.',
            optional:
              'Bætir daufri athugasemd „(valfrjálst)“ aftan við merkimiðann, nema required sé einnig stillt.',
            min: 'Lágmarksgildi; innslegin gildi eru bundin við það þegar reiturinn missir fókus.',
            max: 'Hámarksgildi; innslegin gildi eru bundin við það þegar reiturinn missir fókus.',
            step: 'Upphæðin sem hvert skref með örvatökkunum bætir við eða dregur frá.',
            decimals:
              'Fastur fjöldi aukastafa, til dæmis 2 fyrir 4.50; innslegin gildi eru námunduð að honum þegar reiturinn missir fókus.',
            maxDigits:
              'Takmarkar hversu marga stafi reiturinn tekur við og hversu breiður hann er; sex stafir sé ekkert gefið.',
            id: 'id sett á innbyggða inntakið og merkimiðann for, sjálfvirkt búið til þegar því er sleppt.',
            value:
              'Núverandi reitgildi; null þegar tómt, tvíátta bindanlegt með [(value)].',
            changed: 'Kviknar með nýja gildinu í hvert sinn sem það breytist.',
            focused: 'Kviknar þegar reiturinn fær fókus.',
            blurred: 'Kviknar þegar reiturinn missir fókus.',
            focus: 'Færir lyklaborðsfókus á undirliggjandi innbyggða reitinn.',
          },
          accordion: {
            size: 'Sjónræn stærð harmonikkunnar; hvert atriði erfir hana.',
            multi: 'Leyfir mörgum atriðum að vera útbreidd í einu.',
            headingLevel:
              'Fyrirsagnarstig (1-6) sett á haus hvers atriðis, svo harmonikkan passi í uppbyggingu síðunnar.',
            highlightExpanded:
              'Litar haus opins atriðis og setur merki, tákn og ör þess í lit vörumerkisins svo það skeri sig frá lokuðu atriðunum.',
            expandedValues:
              'Gildi opnu atriðanna, tvíátta bindanlegt með [(expandedValues)]; þegar það er sett opnast atriði frá byrjun. Án multi helst aðeins fyrsta atriðið í röð skjalsins opið.',
          },
          alert: {
            dismissible:
              'Sýnir lokunarhnapp sem leyfir notandanum að loka tilkynningunni.',
            variant:
              'Merkingarlegt litakerfi sem keyrir táknmynd og litaspjald tilkynningarinnar.',
            visible: 'Hvort tilkynningin er sýnd, tvíátta bindanlegt með [(visible)].',
            dismissed:
              'Kviknar þegar notandinn lokar tilkynningunni með lokunarhnappi hennar.',
            dismiss: 'Felur tilkynninguna og sendir dismissed atburðinn.',
            size: 'Kvarðar texta, táknmynd og bil saman.',
            icon: 'Yfirskrifar sjálfgefna stöðutáknmynd afbrigðisins með hvaða táknmyndaeiningu sem er.',
            live: 'Hvernig hjálpartækni les upp tilkynninguna: auto grípur fram í fyrir error og warning og bíður síns tíma fyrir hin, assertive eða polite beitir öðru hvoru á öll afbrigði, og off les ekkert upp, fyrir kyrrstæðan texta á síðunni.',
          },
          avatar: {
            src: 'Mynd-URL til að birta; fellur aftur á upphafsstafi, svo almenna notendatáknmynd.',
            alt: 'Staðgengilstexti fyrir notandamyndina.',
            initials: 'Upphafsstafir sýndir þegar engin myndauppspretta er gefin.',
            size: 'Þvermálsforstilling fyrir notandamyndina.',
            shape: 'Útlína notandamyndarinnar: hringur eða rúnnaður ferningur.',
          },
          badge: {
            variant: 'Merkingarlegt litakerfi merkisins.',
            size: 'Sjónræn stærð merkisins.',
            shape:
              'Ytri lögun merkisins (pilla faðmar efnið, prjónn birtist sem hringur fyrir staka stafi).',
            uppercase: 'Birtir efnið eingöngu með hástöfum.',
          },
          button: {
            variant: 'Sjónrænn stíll hnappsins, keyrir lit hans og áherslu.',
            size: 'Sjónræn stærð hnappsins.',
            type: 'Innbyggt type eigindi sett á undirliggjandi hnappastakið.',
            disabled: 'Gerir hnappinn óvirkan og bælir smelliatburði.',
            loading: 'Skiptir merkimiðanum út fyrir snúning en heldur birtu breiddinni.',
            fullWidth: 'Teygir hnappinn til að fylla breidd ílátsins.',
            align:
              'Jafnar efnið innan hnapps sem er breiðari en það, til dæmis hnapps í fullri breidd. Upphaf og endir fylgja textastefnunni.',
            uppercase: 'Birtir merkimiðann eingöngu með hástöfum.',
            ariaLabel:
              'Aðgengilegur merkimiði fyrir hnappinn þegar efni hans er ekki nógu lýsandi.',
            ariaCurrent:
              'Gildi fyrir innbyggða aria-current eigindið, merkir hnappinn sem núverandi atriði í setti.',
            clicked:
              'Kviknar þegar hnappurinn er virkjaður, bælt á meðan óvirkt eða hleður.',
            icon: 'Valfrjáls táknmyndaeining birt vinstra megin við merkimiðann.',
            ariaLabelledby:
              'Auðkenni þeirra eininga sem gefa hnappnum heiti með texta sínum, send áfram í innbyggða aria-labelledby eigindið.',
            ariaDescribedby:
              'Auðkenni þeirra eininga sem lýsa hnappnum, t.d. vísbendingar, send áfram í innbyggða aria-describedby eigindið.',
            ariaExpanded:
              'Hvort efnið sem hnappurinn sýnir og felur er opið, sent áfram í innbyggða aria-expanded-eigindið.',
            ariaControls:
              'Auðkenni einingarinnar sem hnappurinn sýnir, felur eða stýrir á annan hátt, sent áfram í innbyggða aria-controls-eigindið.',
            focus: 'Færir lyklaborðsfókus á undirliggjandi innbyggða hnappinn.',
          },
          'button-link': {
            variant: 'Sjónrænn stíll tengilsins, keyrir lit hans og áherslu.',
            size: 'Sjónræn stærð tengilsins.',
            disabled:
              'Merkir tengilinn ótiltækan með aria-disabled, tekur hann úr tab-röðinni og hindrar leiðsögn.',
            fullWidth: 'Teygir tengilinn til að fylla breidd ílátsins.',
            align:
              'Jafnar efnið innan tengils sem er breiðari en það, til dæmis tengils í fullri breidd. Upphaf og endir fylgja textastefnunni.',
            uppercase: 'Birtir merkimiðann eingöngu með hástöfum.',
            icon: 'Valfrjáls táknmyndaeining birt á undan merkimiðanum.',
          },
          card: {
            variant: 'Sjónrænn stíll spjaldsyfirborðsins.',
            padding: 'Innfyllingarforstilling sett á efnissvæði spjaldsins.',
            headerAlign: 'Lárétt jöfnun hausefnisins.',
            fullWidth: 'Teygir spjaldið til að fylla tiltæka breidd.',
            headerDivider: 'Sýnir skilrúm milli hauss og meginmáls.',
          },
          checkbox: {
            ariaLabelledby:
              'Auðkenni þeirra eininga sem gefa reitnum heiti með texta sínum, til dæmis merki utan íhlutarins, send áfram í innbyggða aria-labelledby eigindið.',
            truncate: 'Styttir of langan merkimiða og sýnir allan textann í ábendingu.',
            ariaLabel:
              'Aðgengilegt nafn fyrir gátreitinn þegar enginn sýnilegur merkimiði er birtur.',
            checked: 'Núverandi valið ástand, tvíátta bindanlegt með [(checked)].',
            count: 'Viðbótargildi sýnt deyft strax á eftir merkimiðanum.',
            disabled: 'Gerir gátreitinn óvirkan.',
            readonly:
              'Heldur stýringunni fókusanlegri og tilkynntri en hindrar breytingar, ólíkt disabled.',
            errorMsg:
              'Villuboð sýnd fyrir neðan reitinn, koma í stað vísbendingar og merkja reitinn ógildan.',
            hint: 'Hjálpartexti sýndur fyrir neðan reitinn, falinn á meðan villa er sýnd.',
            id: 'id sett á innbyggða inntakið og merkimiðann for, sjálfvirkt búið til þegar því er sleppt.',
            indeterminate: 'Birtir gátreitinn í sjónrænt óákveðnu ástandi.',
            label: 'Textamerkimiði birtur við hlið gátreitsins.',
            required: 'Merkir gátreitinn sem nauðsynlegan.',
            size: 'Sjónræn stærð gátreitsins.',
            changed:
              'Kviknar með nýja valda ástandinu hvenær sem notandinn víxlar gátreitnum.',
          },
          'code-input': {
            changed: 'Kviknar með nýja gildinu í hvert sinn sem það breytist.',
            disabled: 'Gerir hvern tölustafsreit óvirkan.',
            errorMsg:
              'Villuboð sýnd fyrir neðan reitinn, koma í stað vísbendingar og merkja reitinn ógildan.',
            hint: 'Hjálpartexti sýndur fyrir neðan reitinn, falinn á meðan villa er sýnd.',
            id: 'id sett á tölustafsreitina og merkimiðann for, sjálfvirkt búið til þegar því er sleppt.',
            labelIcon:
              'Valfrjáls táknmyndareining sem birtist á undan merkimiðatextanum.',
            label: 'Textamerkimiði birtur fyrir ofan reitinn.',
            ariaLabelledby:
              'Auðkenni þeirra eininga sem gefa reitnum heiti með texta sínum, til dæmis merki utan íhlutarins, send áfram í innbyggða aria-labelledby eigindið.',
            length: 'Fjöldi tölustafsreita sem kóðinn er gerður úr.',
            placeholder: 'Staðgengilstexti dreifður einn stafur á reit.',
            readonly: 'Birtir reitinn skrifvarinn.',
            required: 'Merkir reitinn sem nauðsynlegan.',
            optional:
              'Bætir daufri athugasemd „(valfrjálst)“ aftan við merkimiðann, nema required sé einnig stillt.',
            size: 'Sjónræn stærð hvers tölustafsreits.',
            value: 'Núverandi kóðagildi, tvíátta bindanlegt með [(value)].',
            completed:
              'Kviknar með fullum kóða þegar hver tölustafur hefur verið sleginn inn.',
            focus:
              'Færir lyklaborðsfókus á næsta tóma tölustaf (eða þann síðasta þegar fullt).',
            allowAllChars:
              'Leyfa hvaða staf sem er án bils; þegar slökkt eru aðeins tölustafir samþykktir.',
          },
          'color-picker': {
            compact:
              'Sýnir hnappinn sem einfaldan litareit, án gildis og hreinsunarhnapps.',
            ariaLabelledby:
              'Auðkenni þeirra eininga sem gefa reitnum heiti með texta sínum, til dæmis merki utan íhlutarins, send áfram í innbyggða aria-labelledby eigindið.',
            disabled: 'Gerir reitinn óvirkan.',
            errorMsg:
              'Villuboð sýnd fyrir neðan reitinn, koma í stað vísbendingar og merkja reitinn ógildan.',
            format: 'Úttakssnið sendrar litgildis (hex, rgb eða hsl).',
            hint: 'Hjálpartexti sýndur fyrir neðan reitinn, falinn á meðan villa er sýnd.',
            id: 'id sett á kveikjuna og merkimiðann for, sjálfvirkt búið til þegar því er sleppt.',
            labelIcon:
              'Valfrjáls táknmyndareining sem birtist á undan merkimiðatextanum.',
            label: 'Textamerkimiði birtur fyrir ofan reitinn.',
            placeholder:
              'Staðgengill sýndur á kveikjunni á meðan enginn litur er valinn.',
            presets:
              'Forstilltir litareitir sýndir neðst í sprettiglugganum; sendu tóman fylki til að fela þá.',
            readonly:
              'Birtir reitinn skrifvarinn, kemur í veg fyrir að sprettiglugginn opnist.',
            required: 'Merkir reitinn sem nauðsynlegan.',
            optional:
              'Bætir daufri athugasemd „(valfrjálst)“ aftan við merkimiðann, nema required sé einnig stillt.',
            showAlpha: 'Sýnir gegnsæissleðann og hefur gegnsæi með í sendu gildi.',
            clearable: 'Hvort hreinsihnappurinn birtist þegar gildi er sett.',
            size: 'Sjónræn stærð veljukveikjunnar.',
            value: 'Núverandi litastrengur, tvíátta bindanlegur með [(value)].',
            changed: 'Kviknar með nýja litastrengnum hvenær sem valið breytist.',
            cycleInputMode:
              'Hringar inntaksröð sprettigluggans milli hex strengs og RGB rása.',
            hasEyeDropper: 'Skilar því hvort vafrinn styður EyeDropper API.',
            onHexInput:
              'Beitir innslegnum hex texta á núverandi lit á meðan notandinn breytir honum.',
            onPopoverCloseRequested:
              'Lokar sprettiglugganum þegar notandinn smellir utan veljunnar.',
          },
          'copy-button': {
            ariaLabel:
              'Aðgengilegt nafn hnappsins, fellur aftur á þýðingu virka svæðisins þegar óstillt.',
            size: 'Sjónræn stærð hnappsins.',
            value: 'Texti sem er afritaður á klippiborðið þegar ýtt er á hnappinn.',
          },
          divider: {
            label: 'Valfrjáls miðjaður merkimiði birtur innan skilrúmsstriksins.',
            orientation: 'Stefnan sem skilrúmsstrikið liggur í.',
            thick: 'Birtir þyngra strik.',
          },
          'eagami-wordmark': {
            variant:
              'Efnisafbrigði: sjálfgefið er bert orðmerki, byline bætir við hannað-af línunni, tagline bætir við slagorðinu.',
            layout: 'Raðar orðmerkinu staflað yfir línur eða innfellt á einni línu.',
            size: 'Leturstærð vörumerkjatextans í px, eða inherit til að fylgja textanum í kring; afgangur orðmerkisins kvarðast frá henni.',
            linked:
              'Birtir orðmerkið sem tengil á eagami.com; slökktu til að fella það inn í eigin tengil eða kyrrstætt samhengi.',
          },
          'empty-state': {
            title: 'Fyrirsagnartexti sýndur fyrir ofan lýsinguna.',
            description: 'Stuðningstexti sýndur fyrir neðan titilinn.',
            size: 'Sjónræn stærð tóma-ástandsblokkarinnar.',
            headingLevel:
              'Fyrirsagnarstig notað fyrir titilinn svo hann passi í umliggjandi skjalauppbyggingu.',
            bordered: 'Birtir punktaðan ramma um blokkina.',
            icon: 'Valfrjáls táknmyndaeining birt á miðlasvæðinu fyrir ofan titilinn.',
          },
          paginator: {
            groupThousands: 'Hópar þúsundir með kommum í bilinu og síðunúmerunum.',
            size: 'Sjónræn stærð síðuskiptingarinnar og stýringa hennar.',
            align: 'Lárétt jöfnun síðuskiptingarstýringanna innan íláts þeirra.',
            disabled: 'Gerir allar síðuskiptingarstýringar óvirkar.',
            page: 'Núverandi síðunúmer, tvíátta bindanlegt með [(page)].',
            pageSize:
              'Fjöldi atriða sýndur á síðu, tvíátta bindanlegur með [(pageSize)].',
            pageSizeOptions: 'Valanlegar síðustærðir boðnar í síðustærðarveljunni.',
            showPageSizeSelector: 'Sýnir síðustærðarveljustýringuna.',
            showRangeLabel: 'Sýnir merkimiðann sem lýsir sýnilega atriðabilinu.',
            totalItems: 'Heildarfjöldi atriða notaður til að reikna síðufjöldann.',
            changed:
              'Kviknar þegar notandinn breytir annaðhvort núverandi síðu eða síðustærð.',
            goToPage: 'Fer á gefnu síðuna, fest inn í gilda bilið.',
            nextPage: 'Fer á næstu síðu ef hún er til.',
            prevPage: 'Fer á fyrri síðu ef hún er til.',
            showAllOption:
              'Býður eftir valkostunum síðustærðina „Allt“ og sendir PAGE_SIZE_ALL sem síðustærð þegar hún er valin.',
            pageSizeLabel:
              'Hvað síðustærðarvalið telur: þýtt merki fyrir „Raðir“, „Atriði“, „Niðurstöður“, „Vörur“, „Færslur“, „Skráningar“, „Innlegg“, „Greinar“ eða „Mánuðir“ á síðu.',
          },
          'progress-bar': {
            variant: 'Litaafbrigði stikunnar.',
            size: 'Sjónræn þykkt stikunnar.',
            value: 'Núverandi framvindugildi.',
            max: 'Gildi sem stikan er full við.',
            buffer: 'Biðminnisstaða á undan gildinu, sýnd í fölari tóni af fyllilitnum.',
            showPercentage: 'Sýnir núverandi prósentu við hlið stikunnar.',
            indeterminate:
              'Birtir endurtekna hreyfingu fyrir framvindu af óþekktri tímalengd.',
            label: 'Textamerkimiði birtur fyrir ofan stikuna.',
          },
          radio: {
            disabled: 'Gerir þennan valkost óvirkan.',
            id: 'id sett á innbyggða valhnappinn og merkimiðann for, sjálfvirkt búið til þegar því er sleppt.',
            label: 'Textamerkimiði birtur við hlið valhnappsins.',
            value: 'Gildi sem þessi valkostur leggur til foreldrahóps síns þegar valinn.',
          },
          'range-slider': {
            ariaLabelHigh:
              'Aðgengilegur merkimiði fyrir háa (enda) þumalinn, fellur aftur á reitmerkimiðann þegar honum er sleppt.',
            ariaLabelledby:
              'Auðkenni þeirra eininga sem gefa reitnum heiti með texta sínum, til dæmis merki utan íhlutarins, send áfram í innbyggða aria-labelledby eigindið.',
            ariaLabelLow:
              'Aðgengilegur merkimiði fyrir lága (upphafs) þumalinn, fellur aftur á reitmerkimiðann þegar honum er sleppt.',
            disabled: 'Gerir sleðann óvirkan.',
            readonly:
              'Heldur stýringunni fókusanlegri og tilkynntri en hindrar breytingar, ólíkt disabled.',
            errorMsg:
              'Villuboð sýnd fyrir neðan sleðann, koma í stað vísbendingar og merkja reitinn ógildan.',
            formatValue: 'Sniðari beitt á hvert gildi áður en það er birt.',
            hint: 'Hjálpartexti sýndur fyrir neðan sleðann, falinn á meðan villa er sýnd.',
            id: 'id sett á sleðann, sjálfvirkt búið til þegar því er sleppt.',
            labelIcon:
              'Valfrjáls táknmyndareining sem birtist á undan merkimiðatextanum.',
            label: 'Textamerkimiði birtur fyrir ofan sleðann.',
            max: 'Hæsta gildi sem hvor þumall getur náð.',
            min: 'Lægsta gildi sem hvor þumall getur náð.',
            required: 'Merkir reitinn sem nauðsynlegan.',
            optional:
              'Bætir daufri athugasemd „(valfrjálst)“ aftan við merkimiðann, nema required sé einnig stillt.',
            showMinMaxLabels: 'Sýnir lágm. og hám. mörk á endum brautarinnar.',
            showValue: 'Sýnir núverandi lág og há gildi við hlið sleðans.',
            size: 'Sjónræn stærð brautarinnar og þumlanna.',
            step: 'Hækkun sem hver þumall smellur að þegar hann er hreyfður.',
            value: 'Núverandi [low, high] bilstvennd, tvíátta bindanleg með [(value)].',
            changed:
              'Kviknar með nýju [low, high] tvenndinni hvenær sem hvor þumall hreyfist.',
            commitThumb:
              'Smellir þumli að næsta skrefi, festir hann að mörkunum og takmarkar hann af gagnstæða þumlinum.',
            groupThousands:
              'Hópar birt gildi með þúsundaskiljum, hunsað þegar sérsniðið formatValue er gefið.',
            formatDisplay:
              'Sniðir gildi fyrir birtingu og beitir þúsundahópun nema sérsniðin formatValue aðgerð sé sett.',
          },
          rating: {
            allowHalf:
              'Leyfir hálfstjörnu nákvæmni, lætur gildið hreyfast í 0,5 skrefum.',
            changed: 'Kviknar með nýja gildinu í hvert sinn sem það breytist.',
            clearable: 'Smellur á núverandi gildi hreinsar einkunnina aftur í 0.',
            disabled: 'Gerir einkunnina óvirka.',
            errorMsg:
              'Villuboð sýnd fyrir neðan einkunnina, koma í stað vísbendingar og merkja hana ógilda.',
            halfIcon:
              'Sjálfstæður einingaklasi birtur fyrir hálfar stöður þegar allowHalf er satt.',
            hint: 'Hjálpartexti sýndur fyrir neðan einkunnina, falinn á meðan villa er sýnd.',
            icon: 'Sjálfstæður einingaklasi birtur fyrir tómar og fullar stöður.',
            id: 'id sett á einkunnina og merkimiða hennar, sjálfvirkt búið til þegar því er sleppt.',
            labelIcon:
              'Valfrjáls táknmyndareining sem birtist á undan merkimiðatextanum.',
            label: 'Textamerkimiði birtur fyrir ofan einkunnina.',
            ariaLabelledby:
              'Auðkenni þeirra eininga sem gefa reitnum heiti með texta sínum, til dæmis merki utan íhlutarins, send áfram í innbyggða aria-labelledby eigindið.',
            max: 'Hæsta einkunnargildi og fjöldi birtra stjarna.',
            min: 'Lægsta einkunnargildi sem notandinn getur valið.',
            readonly:
              'Birtir einkunnina aðeins til sýnis, hunsar smelli og lyklaborðsinntak.',
            required: 'Merkir einkunnina sem nauðsynlega.',
            optional:
              'Bætir daufri athugasemd „(valfrjálst)“ aftan við merkimiðann, nema required sé einnig stillt.',
            size: 'Sjónræn stærð einkunnarinnar.',
            value: 'Núverandi einkunnargildi, tvíátta bindanlegt með [(value)].',
            hoverChanged:
              'Kviknar með forskoðuðu gildi á meðan svifið er yfir, og null þegar bendillinn fer.',
            iconForState:
              'Skilar einingaklasanum sem á að búa til fyrir tiltekið stjörnuástand.',
            stateFor:
              'Leysir birtingarástandið (tómt, hálft eða fullt) fyrir stjörnustöðu.',
          },
          skeleton: {
            animated:
              'Spilar pulsandi glampahreyfinguna, sjálfvirkt bæld þegar notandinn kýs minnkaða hreyfingu.',
            height:
              'Skýr CSS hæð sett á staðgengilinn, sjálfgildir á eðlislæga stærð lögunarinnar þegar henni er sleppt.',
            variant:
              'Lögunarforstilling staðgengilsins: textalína, hringur eða rétthyrningur.',
            width:
              'Skýr CSS breidd sett á staðgengilinn, sjálfgildir á eðlislæga stærð lögunarinnar þegar henni er sleppt.',
          },
          slider: {
            ariaLabel:
              'Aðgengilegur merkimiði settur þegar enginn sýnilegur merkimiði er birtur.',
            ariaLabelledby:
              'Auðkenni þeirra eininga sem gefa reitnum heiti með texta sínum, til dæmis merki utan íhlutarins, send áfram í innbyggða aria-labelledby eigindið.',
            disabled: 'Gerir sleðann óvirkan.',
            readonly:
              'Heldur stýringunni fókusanlegri og tilkynntri en hindrar breytingar, ólíkt disabled.',
            errorMsg:
              'Villuboð sýnd fyrir neðan sleðann, koma í stað vísbendingar og merkja reitinn ógildan.',
            formatValue: 'Sniðari sem breytir tölugildinu í birta textann.',
            hint: 'Hjálpartexti sýndur fyrir neðan sleðann, falinn á meðan villa er sýnd.',
            labelIcon:
              'Valfrjáls táknmyndareining sem birtist á undan merkimiðatextanum.',
            id: 'id sett á sleðann og merkimiða hans, sjálfvirkt búið til þegar því er sleppt.',
            label: 'Textamerkimiði birtur fyrir ofan sleðann.',
            max: 'Hæsta gildi sem sleðinn getur náð.',
            min: 'Lægsta gildi sem sleðinn getur náð.',
            required: 'Merkir sleðann sem nauðsynlegan.',
            optional:
              'Bætir daufri athugasemd „(valfrjálst)“ aftan við merkimiðann, nema required sé einnig stillt.',
            showMinMaxLabels: 'Sýnir lágm. og hám. mörk fyrir neðan brautina.',
            snapValues:
              'Gildi sem sleðinn smellur á meðan dregið er; hvert þeirra er teiknað sem merki á brautina.',
            showValue: 'Sýnir núverandi gildi við hlið merkimiðans.',
            size: 'Sjónræn stærð sleðabrautar og þumals.',
            step: 'Hækkun sem gildið smellur að þegar sleðinn hreyfist.',
            value: 'Núverandi sleðagildi, tvíátta bindanlegt með [(value)].',
            changed: 'Kviknar með nýja smellta gildinu hvenær sem sleðinn hreyfist.',
            groupThousands:
              'Hópar birt gildi með þúsundaskiljum, hunsað þegar sérsniðið formatValue er gefið.',
            formatDisplay:
              'Sniðir gildi fyrir birtingu og beitir þúsundahópun nema sérsniðin formatValue aðgerð sé sett.',
          },
          spinner: {
            label:
              'Aðgengilegur merkimiði tilkynntur hjálpartækni, fellur aftur á þýðingu virka svæðisins þegar óstilltur. Tómur strengur sýnir hringinn einan.',
            size: 'Sjónræn stærð snúningsins.',
          },
          switch: {
            ariaLabel:
              'Aðgengilegur merkimiði fyrir rofann þegar enginn sýnilegur merkimiði er birtur.',
            ariaLabelledby:
              'Auðkenni þeirra eininga sem gefa reitnum heiti með texta sínum, til dæmis merki utan íhlutarins, send áfram í innbyggða aria-labelledby eigindið.',
            checked: 'Núverandi á/af ástand, tvíátta bindanlegt með [(checked)].',
            disabled: 'Gerir rofann óvirkan og hindrar víxlun.',
            readonly:
              'Heldur stýringunni fókusanlegri og tilkynntri en hindrar breytingar, ólíkt disabled.',
            errorMsg:
              'Villuboð sýnd fyrir neðan rofann, koma í stað vísbendingar og merkja reitinn ógildan.',
            hint: 'Hjálpartexti sýndur fyrir neðan rofann, falinn á meðan villa er sýnd.',
            id: 'id sett á undirliggjandi gátreitinn og merkimiðann for, sjálfvirkt búið til þegar því er sleppt.',
            label: 'Textamerkimiði birtur við hlið rofans.',
            required: 'Merkir rofann sem nauðsynlegan.',
            size: 'Sjónræn stærð rofans.',
            variant:
              'Stöðutónn brautarinnar, litaður þegar slökkt er á rofanum og heill þegar kveikt er á honum.',
            onIcon:
              'Valfrjáls táknmyndaeining teiknuð í þumalinn á meðan kveikt er á rofanum.',
            offIcon:
              'Valfrjáls táknmyndaeining teiknuð í þumalinn á meðan slökkt er á rofanum.',
            changed:
              'Kviknar með nýja valda ástandinu hvenær sem notandinn víxlar rofanum.',
          },
          tag: {
            color:
              'Fyllingarlitur sem litar merkið í stað afbrigðisins. Einn og sér verður hann að vera hex-gildi, sem merkið velur læsilegri textalit út frá; með ink tekur hann hvaða CSS-lit sem er, svo sem þemaháð var(--my-token).',
            ink: 'Textalitur, hvaða CSS-litur sem er, sem kemur í stað þess litar sem merkið myndi velja fyrir color. Þegar hann er gefinn má color vera gildi sem merkið getur ekki mælt, og þá ber sá sem kallar ábyrgð á birtuskilum milli þeirra.',
            variant: 'Merkingarlegt litakerfi merkisins.',
            size: 'Sjónræn stærð merkisins.',
            icon: 'Valfrjáls táknmyndareining sem birtist á undan merkimiðatextanum.',
            maxWidth:
              'Mesta breidd merkisins sem CSS-lengd; lengri texti styttist. Einnig stillanlegt sem --ea-tag-max-width.',
            tooltip:
              'Hvar texti sem maxWidth styttir birtir fulla útgáfu sína: fyrir ofan eða neðan merkið, eða none til að fela hana.',
            removable: 'Birtir fjarlægingarhnapp sem sendir removed þegar virkjaður.',
            disabled: 'Gerir merkið og fjarlægingarhnapp þess óvirk.',
            uppercase: 'Birtir merkimiðann eingöngu með hástöfum.',
            removeLabel:
              'Aðgengilegur merkimiði fyrir fjarlægingarhnappinn, fellur aftur á virka svæðið.',
            removeTabbable:
              'Hvort fjarlægingarhnappurinn sé Tab-viðkomustaður; stilltu á false inni í samsettri einingu sem stýrir sjálf lyklaborðsleiðsögninni.',
            removed:
              'Kviknar þegar notandinn virkjar fjarlægingarhnappinn á fjarlægjanlegu merki.',
          },
          textarea: {
            ariaLabelledby:
              'Auðkenni þeirra eininga sem gefa reitnum heiti með texta sínum, til dæmis merki utan íhlutarins, send áfram í innbyggða aria-labelledby eigindið.',
            changed: 'Kviknar með nýja gildinu í hvert sinn sem það breytist.',
            disabled: 'Gerir reitinn óvirkan.',
            errorMsg:
              'Villuboð sýnd fyrir neðan reitinn, koma í stað vísbendingar og merkja reitinn ógildan.',
            hint: 'Hjálpartexti sýndur fyrir neðan reitinn, falinn á meðan villa er sýnd.',
            id: 'id sett á innbyggða textasvæðið og merkimiðann for, sjálfvirkt búið til þegar því er sleppt.',
            labelIcon:
              'Valfrjáls táknmyndareining sem birtist á undan merkimiðatextanum.',
            label: 'Textamerkimiði birtur fyrir ofan reitinn.',
            maxHeight:
              'Þak fyrir hæð reitsins sem CSS-lengd; umfram það skrunast textasvæðið lóðrétt í stað þess að stækka.',
            minHeight: 'Lágmarkshæð sem CSS-lengd; aldrei minni en sjálfgefin hæð.',
            maxLength: 'Hámarksfjöldi stafa sem reiturinn tekur við.',
            showCount:
              'Sýnir fjölda innsleginna stafa fyrir neðan reitinn, á móti maxLength þegar það er stillt.',
            placeholder: 'Staðgengill sýndur á meðan reiturinn er tómur.',
            typedPlaceholder:
              'Vísbendingar sem eru vélritaðar í tóma reitinn staf fyrir staf með blikkandi bendli og leysa hver aðra af í lykkju; með minnkaðri hreyfingu skiptast þær heilar. Kemur í stað placeholder meðan stillt.',
            readonly: 'Birtir reitinn skrifvarinn.',
            required: 'Merkir reitinn sem nauðsynlegan.',
            optional:
              'Bætir daufri athugasemd „(valfrjálst)“ aftan við merkimiðann, nema required sé einnig stillt.',
            resize: 'Ás sem notandinn má breyta stærð reitsins eftir.',
            size: 'Sjónræn stærð reitsins.',
            value: 'Núverandi reitgildi, tvíátta bindanlegt með [(value)].',
            blurred: 'Kviknar þegar reiturinn missir fókus.',
            focused: 'Kviknar þegar reiturinn fær fókus.',
            focus: 'Færir lyklaborðsfókus á undirliggjandi innbyggða textasvæðið.',
            getSelection:
              'Skilar valda sviðinu sem upphafs- og lokastöðu stafa, sem helst eftir að reiturinn missir fókus.',
            insertText:
              'Setur gefna textann í stað valsins, setur bendilinn á eftir honum og lætur eyðublaðið vita eins og við innslátt.',
          },
          'avatar-editor': {
            accept:
              'Samþykktar MIME tegundir fyrir skráaveljuna, áframsendar á innbyggða inntakið.',
            aspectRatio:
              'Breidd deilt með hæð skurðrammans, þannig að 1 er ferningur og 1,6 er 16:10.',
            canvasSize: 'Pixlabreidd skurðstrigans; hæðin ræðst af aspectRatio.',
            cropState:
              'Upphafleg hreyfi/aðdráttarstaða til að endurheimta þegar uppsprettumynd er hlaðin.',
            currentSrc: 'URL myndarinnar til að hlaða í ritilinn við frumstillingu.',
            displayWidth:
              'Breidd í pixlum sem útflutta skurðinum verður sýnd í; ritillinn varar við þegar myndin í rammanum er mjórri og myndi virðast kornótt.',
            exportQuality:
              'JPEG/WebP gæði notuð við útflutning skurðmyndarinnar, milli 0 og 1.',
            exportType:
              'MIME tegund útfluttu myndarklessunnar (t.d. image/png eða image/jpeg).',
            letterbox:
              'Leyfir að minnka myndina þar til hún passar öll í rammann og fyllir afganginn af rammanum með --ea-avatar-editor-letterbox.',
            loading: 'Sýnir beinagrindaryfirlag á meðan ytri tilföng eru að hlaðast.',
            maxFileSize:
              'Hámarksleyfileg skráarstærð í bætum; skrár yfir þessum mörkum senda errored.',
            maxZoom: 'Hámarksaðdráttarmargfaldari sem notandinn getur náð.',
            minZoom: 'Lágmarksaðdráttarmargfaldari sem notandinn getur náð.',
            shape: 'Lögun skurðmaska sett á strigann og útfluttu myndina.',
            cropped:
              'Kviknar þegar notandinn flytur út skurð og veitir bæði Blob og data-URL.',
            cropStateChanged:
              'Kviknar hvenær sem notandinn hreyfir eða aðdráttar myndina, gagnlegt til að varðveita breytingarástandið.',
            errored: 'Kviknar með læsilegum skilaboðum þegar skráarstaðfesting mistekst.',
            fileSelected: 'Kviknar þegar skrá er valin af diski eða sleppt á ritilinn.',
            removed:
              'Kviknar þegar núverandi mynd er hreinsuð með fjarlægingarstýringunni.',
            captureOriginal:
              'Merkir núverandi mynd og skurðarástand sem grunnlínu fyrir revertImage.',
            exportCrop:
              'Birtir núverandi skurð á striga utan skjás, sendir cropped og leysir með Blob.',
            openFilePicker: 'Opnar innbyggða skráaveljugluggann.',
            removeImage:
              'Hreinsar hlöðnu myndina og endurstillir hreyfingu og aðdrátt í sjálfgildi.',
            revertImage:
              'Endurheimtir myndina og skurðarástandið sem síðasta captureOriginal kall náði.',
            setZoom:
              'Stillir aðdráttarstigið, fest við stillta minZoom og maxZoom bilið.',
            updateImageDarkness:
              'Sýnatekur sýnilega skurðsvæðið til að ákvarða hvort myndin er dekkri en miðgrá.',
          },
          'avatar-group': {
            ariaLabelledby:
              'Auðkenni þeirra eininga sem gefa íhlutnum heiti með texta sínum, til dæmis fyrirsögn, notuð í stað ariaLabel.',
            max: 'Mesti fjöldi notandamynda sem birtist, minnst 1, áður en hinar falla saman í „+N“ notandamynd; án gildis birtast allar.',
            shape: 'Útlínur hverrar notandamyndar í hópnum.',
            size: 'Fyrirfram stillt þvermál hverrar notandamyndar í hópnum.',
          },
          'context-menu-trigger': {
            target:
              'ea-menu eða ea-popover sem opnast sem samhengisvalmynd hýsilstaksins; null skilur valmynd vafrans eftir.',
            contextMenuPosition:
              'Hvar markið opnast: pointer opnar það við bendilinn, eða undir stakinu með fókus frá lyklaborði; anchor opnar það í staðsetningu sinni gagnvart hýslinum.',
            contextMenuData:
              'Gögn þessa hýsils, afhent ea-menu-markmiði þegar það opnast og lesin aftur í gegnum triggerData() þess, svo ein valmynd geti þjónað mörgum hýslum.',
          },
          'menu-trigger': {
            menu: 'ea-menu tilvikið sem þessi kveikja stjórnar.',
          },
          tooltip: {
            tooltipOpen:
              'Sýnir eða felur ábendinguna forritunarlega, fyrir hnapp sem fær hvorki bendil né fókus sjálfur; null lætur bendil og fókus ráða.',
            whenClipped:
              'Sýnir ábendinguna aðeins meðan hnappurinn klippir eigið innihald.',
            flip: 'Færir ábendinguna á gagnstæða hlið þegar ekki er pláss á umbeðinni hlið.',
            maxWidth:
              'Hámarksbreidd sem CSS-lengd; textinn brotnar við þessa breidd (50px gólf). Ábendingin fer aldrei út fyrir sýnisgluggann.',
            showDelay:
              'Töf í millisekúndum áður en ábendingin birtist við sveim eða lyklaborðsfókus. Ef farið er af kveikjunni innan hennar birtist ábendingin ekki.',
            dismissDelay:
              'Töf í millisekúndum áður en skrunanleg ábending hverfur eftir að bendillinn fer, nógu löng til að færa sig yfir á hana. Ábendingar sem komast fyrir hverfa strax.',
            eaTooltip:
              'Efni ábendingarinnar sem sýnt er við yfirsveiflu og lyklaborðsfókus. Tekur við einföldum texta eða TemplateRef fyrir stílað efni.',
            tooltipPosition: 'Staðsetning ábendingarinnar miðað við hýsilstak hennar.',
          },
          'time-picker': {
            ariaLabelledby:
              'Auðkenni þeirra eininga sem gefa reitnum heiti með texta sínum, til dæmis merki utan íhlutarins, send áfram í innbyggða aria-labelledby eigindið.',
            disabled: 'Gerir veljuna óvirka.',
            errorMsg:
              'Villuboð sýnd fyrir neðan reitinn, koma í stað vísbendingar og merkja reitinn ógildan.',
            format: 'Birtingarsnið kveikjumerkimiðans; vírgildið er alltaf 24 tíma.',
            hint: 'Hjálpartexti sýndur fyrir neðan reitinn, falinn á meðan villa er sýnd.',
            id: 'id sett á kveikjuna og merkimiðann for, sjálfvirkt búið til þegar því er sleppt.',
            includeSeconds: 'Sýnir sekúndudálk við hlið klukkustunda og mínútna.',
            labelIcon:
              'Valfrjáls táknmyndareining sem birtist á undan merkimiðatextanum.',
            label: 'Textamerkimiði birtur fyrir ofan reitinn.',
            minuteStep: 'Hækkun sem mínútudálkurinn smellur að þegar þrepað eða dregið.',
            placeholder: 'Staðgengill sýndur á kveikjunni á meðan enginn tími er valinn.',
            readonly:
              'Birtir reitinn skrifvarinn, kemur í veg fyrir að sprettiglugginn opnist.',
            required: 'Merkir reitinn sem nauðsynlegan.',
            optional:
              'Bætir daufri athugasemd „(valfrjálst)“ aftan við merkimiðann, nema required sé einnig stillt.',
            secondStep: 'Hækkun sem sekúndudálkurinn smellur að þegar þrepað eða dregið.',
            size: 'Sjónræn stærð veljukveikjunnar.',
            value:
              'Núverandi tímastrengur í HH:MM eða HH:MM:SS (24 tíma), tvíátta bindanlegur með [(value)], eða null þegar óstilltur.',
            changed:
              'Kviknar með nýja tímastrengnum hvenær sem notandinn breytir völdum tíma.',
            onPopoverCloseRequested:
              'Lokar sprettiglugganum þegar notandinn smellir utan veljunnar.',
            step: 'Þrepar gefna einingadálkinn upp eða niður um eina stillta hækkun.',
            togglePeriod:
              'Skiptir um f.h./e.h. tímabil í 12 tíma ham með því að víxla 12 tíma hliðruninni.',
          },
          autocomplete: {
            ariaLabelledby:
              'Auðkenni þeirra eininga sem gefa reitnum heiti með texta sínum, til dæmis merki utan íhlutarins, send áfram í innbyggða aria-labelledby eigindið.',
            clearable: 'Sýnir hreinsunarhnapp á meðan reiturinn hefur gildi.',
            disabled: 'Gerir reitinn óvirkan.',
            emptyMessage:
              'Skilaboð sýnd í listanum þegar engir valkostir passa við núverandi inntak, fellur aftur á þýðingu virka svæðisins þegar því er sleppt.',
            errorMsg:
              'Villuboð sýnd fyrir neðan reitinn, koma í stað vísbendingar og merkja reitinn ógildan.',
            hint: 'Hjálpartexti sýndur fyrir neðan reitinn, falinn á meðan villa er sýnd.',
            id: 'id sett á innbyggða inntakið og merkimiðann for, sjálfvirkt búið til þegar því er sleppt.',
            labelIcon:
              'Valfrjáls táknmyndareining sem birtist á undan merkimiðatextanum.',
            label: 'Textamerkimiði birtur fyrir ofan reitinn.',
            loading:
              'Sýnir hleðslulínu í stað tilkynningar um tóman lista á meðan niðurstöður eru sóttar, til dæmis við leit á þjóni.',
            maxResults: 'Hámarksfjöldi valkosta sýndur í tillögulistanum í einu.',
            minLength:
              'Lágmarksfjöldi stafa sem krafist er áður en tillögulistinn birtist.',
            maxLength: 'Hámarksfjöldi stafa sem innsláttarreiturinn tekur við.',
            options:
              'Fullur listi valkosta tiltækra til síunar og vals, flatur eða skiptur í hópa.',
            placeholder: 'Staðgengill sýndur á meðan reiturinn er tómur.',
            readonly: 'Birtir reitinn skrifvarinn.',
            required: 'Merkir reitinn sem nauðsynlegan.',
            optional:
              'Bætir daufri athugasemd „(valfrjálst)“ aftan við merkimiðann, nema required sé einnig stillt.',
            size: 'Sjónræn stærð reitsins.',
            value: 'Núverandi reitgildi, tvíátta bindanlegt með [(value)].',
            blurred: 'Kviknar þegar inntakið missir fókus.',
            changed:
              'Kviknar hvenær sem inntakstextinn breytist, þar á meðal við frjálsa textabreytingu.',
            focused: 'Kviknar þegar inntakið fær fókus.',
            selected: 'Kviknar þegar notandinn velur valkost úr tillögulistanum.',
            close: 'Lokar tillögulistanum án þess að breyta núverandi gildi.',
            focus: 'Færir lyklaborðsfókus á undirliggjandi textainntakið.',
            selectOption:
              'Velur gefna valkostinn forritunarlega, uppfærir gildið og lokar listanum.',
          },
          'command-palette': {
            disabledWhen:
              'Valkvætt skilyrði sem gerir hvert atriði óvirkt sem það skilar true fyrir, til viðbótar við disabled-flagg hvers atriðis.',
            emptyMessage:
              'Skilaboð sýnd þegar leitarfyrirspurnin passar við engin atriði, fellur aftur á þýðingu virka svæðisins þegar því er sleppt.',
            items: 'Fullur listi skipanaatriða tiltækra til leitar og keyrslu.',
            open: 'Hvort spjaldsglugginn er opinn, tvíátta bindanlegt með [(open)].',
            placeholder: 'Staðgengill sýndur inni í leitarinntakinu á meðan það er tómt.',
            execute: 'Kviknar þegar notandinn velur skipun, sendir valda atriðið.',
            showActiveHighlight:
              'Skilar því hvort virka röðin á að birta auðkenndan bakgrunn sinn fyrir gefinn flatan vísi.',
          },
          tabs: {
            ariaLabelledby:
              'Auðkenni þeirra eininga sem gefa íhlutnum heiti með texta sínum, til dæmis fyrirsögn, notuð í stað ariaLabel.',
            activeTab:
              'Gildi flipans sem nú er virkur, tvíátta bindanlegt með [(activeTab)].',
            size: 'Sjónræn stærð flipanna.',
            variant: 'Sjónrænn stíll flipastikunnar: undirstrik eða fyllt.',
            orientation:
              'Setur flipastikuna fyrir ofan spjaldið (horizontal) eða í dálk við hlið þess (vertical).',
            changed:
              'Kviknar með gildi nýja virka flipans hvenær sem virki flipinn breytist.',
            selectTab: 'Virkjar flipann með gefnu gildi forritunarlega.',
          },
          tab: {
            count:
              'Fjöldi sýndur í merki á eftir merkimiðanum og lesinn upp sem hluti af heiti flipans; tölur eru flokkaðar eftir tungumáli og texti eins og 99+ er sýndur óbreyttur.',
            icon: 'Valfrjáls táknaíhlutur sýndur á undan merkimiðanum.',
            disabled:
              'Gerir þennan flipa óvirkan, kemur í veg fyrir að notandinn velji hann.',
            id: 'id sett á flipahnappinn og spjald hans, sjálfvirkt búið til þegar því er sleppt.',
            label: 'Textamerkimiði sýndur á flipahnappinum.',
            value:
              'Einkvæmt gildi sem auðkennir þennan flipa innan foreldra ea-tabs hópsins.',
          },
          'date-picker': {
            shortcuts:
              'Dagsetningar og tímabil sem velja má í einu skrefi við hlið dagatalsins: tilbúin gildi eins og today og last7Days, eða label með eigið value. Í single-ham er tímabilum sleppt og tímabil stöðvast við minDate og maxDate.',
            disabled: 'Gerir dagsetningarveljuna óvirka.',
            errorMsg:
              'Villuboð sýnd fyrir neðan reitinn, koma í stað vísbendingar og merkja reitinn ógildan.',
            format: 'Birtingarsnið valdu dagsetningarinnar (stutt, miðlungs eða langt).',
            hint: 'Hjálpartexti sýndur fyrir neðan reitinn, falinn á meðan villa er sýnd.',
            id: 'id sett á reitinn og merkimiðann for, sjálfvirkt búið til þegar því er sleppt.',
            labelIcon:
              'Valfrjáls táknmyndareining sem birtist á undan merkimiðatextanum.',
            label: 'Textamerkimiði birtur fyrir ofan reitinn.',
            locale:
              'BCP 47 svæðismerki notað fyrir dagsetningarsnið, fellur aftur á altæka svæðið þegar því er sleppt.',
            maxDate:
              'Síðasta dagsetning sem notandinn getur valið; dagsetningar eftir þessa eru óvirkar í dagatalinu.',
            minDate:
              'Fyrsta dagsetning sem notandinn getur valið; dagsetningar fyrir þessa eru óvirkar í dagatalinu.',
            disabledWeekdays:
              'Vikudagar sem ekki er hægt að velja, sem tölur frá 0 fyrir sunnudag til 6 fyrir laugardag.',
            disabledDates:
              'Stakar dagsetningar og tímabil með upphafi og enda, að báðum meðtöldum, sem ekki er hægt að velja, til viðbótar við mörkin minDate og maxDate.',
            placeholder:
              'Staðgengill sýndur í reitnum á meðan engin dagsetning er valin.',
            ariaLabelledby:
              'Auðkenni þeirra eininga sem gefa reitnum heiti með texta sínum, til dæmis merki utan íhlutarins, send áfram í innbyggða aria-labelledby eigindið.',
            readonly:
              'Birtir reitinn skrifvarinn, kemur í veg fyrir að dagatalið opnist.',
            required: 'Merkir reitinn sem nauðsynlegan.',
            optional:
              'Bætir daufri athugasemd „(valfrjálst)“ aftan við merkimiðann, nema required sé einnig stillt.',
            size: 'Sjónræn stærð dagsetningarveljureitsins.',
            mode: 'Velur eina dagsetningu, eða upphafs- og lokadagsetningu í range-ham, þar sem aðeins endarnir tveir þurfa að vera lausir dagar.',
            range:
              'Valdar upphafs- og lokadagsetningar í range-ham, tvíátta bindanlegar með [(range)].',
            value: 'Núverandi valda dagsetning, tvíátta bindanleg með [(value)].',
            weekStartsOn:
              'Fyrsti dagur vikunnar í dagatalsrúðunetinu (0 fyrir sunnudag, 1 fyrir mánudag).',
            changed:
              'Kviknar þegar valda dagsetningin breytist, þar á meðal þegar hreinsuð.',
            rangeChanged:
              'Kviknar í range-ham þegar valda tímabilið breytist, þar á meðal þegar það er hreinsað.',
            clear:
              'Hreinsar völdu dagsetninguna eða tímabilið og sendir changed eða rangeChanged með null.',
            close: 'Lokar dagatalssprettiglugganum.',
            focus: 'Færir lyklaborðsfókus á dagsetningarreitinn.',
            onPopoverCloseRequested:
              'Lokar sprettiglugganum þegar notandinn smellir utan dagsetningarveljunnar.',
            open: 'Opnar dagatalssprettigluggann og færir fókus á fókusaða dagsreitinn.',
            toggle: 'Víxlar dagatalssprettiglugganum milli opins og lokaðs.',
          },
          'date-time-picker': {
            disabled: 'Gerir veljuna óvirka.',
            errorMsg:
              'Villuboð sýnd fyrir neðan reitinn, koma í stað vísbendingar og merkja reitinn ógildan.',
            format: 'Birtingarsnið valdu dagsetningarinnar (short, medium eða long).',
            timeFormat:
              'Klukkan sem tíminn er sýndur og stilltur á: 12h með f.h. og e.h., eða 24h.',
            includeSeconds: 'Sýnir sekúndudálk við hlið klukkustunda og mínútna.',
            minuteStep: 'Hækkun sem mínútudálkurinn smellur að þegar þrepað eða dregið.',
            secondStep: 'Hækkun sem sekúndudálkurinn smellur að þegar þrepað eða dregið.',
            defaultTime:
              'Tíminn sem dagur byrjar með þegar hann er valinn áður en tími er stilltur, sem HH:MM á 24 tíma sniði.',
            hint: 'Hjálpartexti sýndur fyrir neðan reitinn, falinn á meðan villa er sýnd.',
            id: 'id sett á reitinn og merkimiðann for, sjálfvirkt búið til þegar því er sleppt.',
            labelIcon:
              'Valfrjáls táknmyndareining sem birtist á undan merkimiðatextanum.',
            label: 'Textamerkimiði birtur fyrir ofan reitinn.',
            locale:
              'BCP 47 svæðismerki notað fyrir dagsetningarsnið, fellur aftur á altæka svæðið þegar því er sleppt.',
            maxDate:
              'Síðasta dagsetning og tími sem notandinn getur valið, upp á mínútu; síðari dagar eru óvirkir í dagatalinu.',
            minDate:
              'Fyrsta dagsetning og tími sem notandinn getur valið, upp á mínútu; fyrri dagar eru óvirkir í dagatalinu.',
            disabledWeekdays:
              'Vikudagar sem ekki er hægt að velja, sem tölur frá 0 fyrir sunnudag til 6 fyrir laugardag.',
            disabledDates:
              'Stakar dagsetningar og tímabil með upphafi og enda, að báðum meðtöldum, sem ekki er hægt að velja, til viðbótar við mörkin minDate og maxDate.',
            placeholder: 'Staðgengill sýndur í reitnum á meðan ekkert er valið.',
            ariaLabelledby:
              'Auðkenni þeirra eininga sem gefa reitnum heiti með texta sínum, til dæmis merki utan íhlutarins, send áfram í innbyggða aria-labelledby eigindið.',
            readonly:
              'Birtir reitinn skrifvarinn, kemur í veg fyrir að sprettiglugginn opnist.',
            required: 'Merkir reitinn sem nauðsynlegan.',
            optional:
              'Bætir daufri athugasemd „(valfrjálst)“ aftan við merkimiðann, nema required sé einnig stillt.',
            size: 'Sjónræn stærð dagsetningar- og tímavalsreitsins.',
            value: 'Núverandi valin dagsetning og tími, tvíátta bindanleg með [(value)].',
            weekStartsOn:
              'Fyrsti dagur vikunnar í dagatalsrúðunetinu (0 fyrir sunnudag, 1 fyrir mánudag).',
            changed:
              'Kviknar þegar dagsetningin eða tíminn breytist, þar á meðal við hreinsun.',
            clear: 'Hreinsar dagsetninguna og tímann og sendir changed með null.',
            close: 'Lokar dagatalssprettiglugganum.',
            focus: 'Færir lyklaborðsfókus á dagsetningar- og tímareitinn.',
            open: 'Opnar dagatalssprettigluggann og færir fókus á fókusaða dagsreitinn.',
            toggle: 'Víxlar dagatalssprettiglugganum milli opins og lokaðs.',
          },
          menu: {
            size: 'Sjónræn stærð valmyndarinnar; hvert atriði erfir hana.',
            maxHeight:
              'Hámarkshæð skrunlistans sem CSS-lengd; hærri valmyndir skruna umfram hana.',
            ariaLabel:
              'Aðgengilegur merkimiði fyrir valmyndarlistann, fellur aftur á virka svæðið þegar honum er sleppt.',
            disabled: 'Gerir valmyndina óvirka, kemur í veg fyrir að hún opnist.',
            id: 'id sett á valmyndarlistastakið, sjálfvirkt búið til þegar því er sleppt.',
            open: 'Hvort valmyndin er opin, tvíátta bindanlegt með [(open)].',
            placement: 'Staðsetning valmyndarlistans miðað við kveikjustak hans.',
            closed: 'Kviknar þegar valmyndin lokast.',
            opened: 'Kviknar þegar valmyndin opnast.',
            close: 'Lokar valmyndinni og endurheimtir valfrjálst fókus á kveikjustakið.',
            focusFirstItem: 'Færir lyklaborðsfókus á fyrsta virka atriðið í valmyndinni.',
            onPopoverCloseRequested:
              'Lokar valmyndinni þegar notandinn smellir utan hennar.',
            openAsContextMenu:
              'Opnar valmyndina sem samhengisvalmynd staks, í punkti á sýnisvæðinu eða við stakið, og skilar fókus þangað sem hann var þegar hún lokast.',
            openAt:
              'Opnar valmyndina festa við gefna kveikjustakið og setur fókus á fyrsta atriðið.',
            toggleAt:
              'Víxlar opnunarástandi valmyndarinnar og festir hana við gefna kveikjustakið.',
          },
          'menu-item': {
            submenu:
              'Annað ea-menu sem atriðið opnar við hlið sér þegar bent er á það, smellt eða ýtt á örvalykilinn í átt að því, í stað þess að keyra skipun.',
            disabled: 'Gerir atriðið óvirkt og bælir smelliatburði.',
            variant:
              'Sjónrænn stíll atriðisins; notaðu danger fyrir eyðileggjandi aðgerðir.',
            clicked:
              'Kviknar þegar atriðið er virkjað; foreldravalmyndin lokast strax á eftir.',
            type: 'Hvað atriðið gerir: action keyrir skipun, checkbox kveikir eða slekkur á valkosti og radio velur einn valkost í ea-menu-group sinni.',
            checked:
              'Hvort checkbox-atriði er virkt, tvíátta bindanlegt með [(checked)].',
            value:
              'Gildið sem radio-atriði gefur ea-menu-group sinni þegar það er valið.',
          },
          'menu-group': {
            label:
              'Fyrirsögn fyrir ofan atriði hópsins, sem nefnir hópinn líka fyrir skjálesara.',
            value:
              'Gildi valda radio-atriðisins í hópnum, tvíátta bindanlegt með [(value)].',
          },
          'menu-separator': {},
          'multi-select': {
            loading:
              'Sýnir hleðslulínu í stað tilkynningar um tóman lista á meðan niðurstöður eru sóttar, til dæmis við leit á þjóni.',
            remoteSearch:
              'Lætur forritið um að bera saman leitartextann þegar valkostir koma frá þjóni: þeir birtast eins og þeir eru gefnir og valdir valkostir haldast valdir þó síðari leit sleppi þeim.',
            searched:
              'Sent með leitartextanum á meðan slegið er inn og með tómum streng þegar hann er hreinsaður.',
            created: 'Kviknar með innslegnum texta þegar stofnlínan er valin.',
            allowCreate:
              'Býður upp á línu til að stofna gildi þegar leitartextinn passar við enga valmöguleika.',
            disabled: 'Gerir fjölvalið óvirkt.',
            errorMsg:
              'Villuboð sýnd fyrir neðan reitinn, koma í stað vísbendingar og merkja reitinn ógildan.',
            hint: 'Hjálpartexti sýndur fyrir neðan reitinn, falinn á meðan villa er sýnd.',
            id: 'id sett á kveikjuna og merkimiðann for, sjálfvirkt búið til þegar því er sleppt.',
            labelIcon:
              'Valfrjáls táknmyndareining sem birtist á undan merkimiðatextanum.',
            label: 'Textamerkimiði birtur fyrir ofan reitinn.',
            ariaLabelledby:
              'Auðkenni þeirra eininga sem gefa reitnum heiti með texta sínum, til dæmis merki utan íhlutarins, send áfram í innbyggða aria-labelledby eigindið.',
            maxVisibleChips:
              'Hámarksfjöldi merkja sýndur í kveikjunni áður en restin fellur saman í talningarpillu.',
            maxChipWidth:
              'Mesta breidd valins gildisflipa sem CSS-lengd; lengri texti styttist og birtir fulla útgáfu sína í ábendingu.',
            popoverMaxHeight:
              'Mesta hæð valglugga sem CSS-lengd áður en listinn skrunar.',
            popoverMaxWidth:
              'Mesta breidd valglugga sem CSS-lengd, eða anchor til að halda honum við breidd reitsins.',
            options:
              'Listi valanlegra valkosta birtur í fellilistanum, flatur eða skiptur í hópa.',
            placeholder:
              'Staðgengill sýndur á kveikjunni á meðan enginn valkostur er valinn.',
            readonly: 'Birtir reitinn skrifvarinn.',
            required: 'Merkir reitinn sem nauðsynlegan.',
            optional:
              'Bætir daufri athugasemd „(valfrjálst)“ aftan við merkimiðann, nema required sé einnig stillt.',
            searchable: 'Sýnir leitarinntakið efst í sprettiglugganum.',
            searchPlaceholder:
              'Staðgengill sýndur inni í leitarinntakinu þegar leitarorðið er tómt.',
            selectAll: 'Sýnir þríástands velja-allt röðina efst í valkostalistanum.',
            size: 'Sjónræn stærð fjölvalskveikjunnar.',
            value: 'Valin valkostagildi, tvíátta bindanleg með [(value)].',
            changed: 'Kviknar með nýja gildinu hvenær sem valið breytist.',
            clear: 'Hreinsar hvert val og stöðvar útbreiðslu atburðarins.',
            handlePopoverKeydown:
              'Meðhöndlar lyklaborðsleiðsögn inni í opnum sprettiglugga, beinir örvatökkum, Enter, bili og Escape.',
            onPopoverCloseRequested:
              'Kallað af sprettiglugganum þegar notandinn smellir utan eða skrunar; lokar spjaldinu og merkir reitinn snertan.',
            orderedValues:
              'Skilar gefnu gildasettinu endurraðað til að passa við inntaksvalkostafylkið.',
            removeChip: 'Fjarlægir gefna valkostinn úr núverandi vali.',
            toggleOption: 'Víxlar aðild gefna valkostsins í núverandi vali.',
            toggleSelectAll:
              'Velur alla síaða valkosti ef einhverjir eru óvaldir, eða afvelur alla síaða valkosti ef allir eru valdir.',
          },
          dropdown: {
            loading:
              'Sýnir hleðslulínu í stað tilkynningar um tóman lista á meðan niðurstöður eru sóttar, til dæmis við leit á þjóni.',
            remoteSearch:
              'Lætur forritið um að bera saman leitartextann þegar valkostir koma frá þjóni: þeir birtast eins og þeir eru gefnir og sá valdi heldur merki sínu þó síðari leit sleppi honum.',
            searched:
              'Sent með leitartextanum á meðan slegið er inn og með tómum streng þegar hann er hreinsaður.',
            disabled: 'Gerir fellilistann óvirkan.',
            errorMsg:
              'Villuboð sýnd fyrir neðan reitinn, koma í stað vísbendingar og merkja reitinn ógildan.',
            hint: 'Hjálpartexti sýndur fyrir neðan reitinn, falinn á meðan villa er sýnd.',
            id: 'id sett á kveikjuna og merkimiðann for, sjálfvirkt búið til þegar því er sleppt.',
            labelIcon:
              'Valfrjáls táknmyndareining sem birtist á undan merkimiðatextanum.',
            label: 'Textamerkimiði birtur fyrir ofan reitinn.',
            ariaLabelledby:
              'Auðkenni þeirra eininga sem gefa reitnum heiti með texta sínum, til dæmis merki utan íhlutarins, send áfram í innbyggða aria-labelledby eigindið.',
            options:
              'Listi valanlegra valkosta birtur í fellilistanum, flatur eða skiptur í hópa.',
            placeholder:
              'Staðgengill sýndur á kveikjunni á meðan enginn valkostur er valinn.',
            readonly: 'Birtir reitinn skrifvarinn.',
            required: 'Merkir reitinn sem nauðsynlegan.',
            optional:
              'Bætir daufri athugasemd „(valfrjálst)“ aftan við merkimiðann, nema required sé einnig stillt.',
            clearable: 'Sýnir hreinsihnapp á kveikjunni á meðan valkostur er valinn.',
            searchable:
              'Bætir við leitarreit fyrir ofan valkostina sem síar þá um leið og notandinn skrifar.',
            size: 'Sjónræn stærð fellilistakveikjunnar.',
            value: 'Núverandi valið gildi, tvíátta bindanlegt með [(value)].',
            changed:
              'Kviknar með nýja gildinu þegar notandinn velur valkost eða hreinsar valið.',
            close: 'Lokar fellilistanum án þess að breyta núverandi gildi.',
            focus: 'Færir lyklaborðsfókus á fellilistakveikjuna.',
            onPopoverCloseRequested:
              'Kallað af sprettiglugganum þegar notandinn smellir utan fellilistans; lokar spjaldinu og merkir reitinn snertan.',
            select: 'Velur gefna valkostinn forritunarlega og lokar listanum.',
            toggle: 'Víxlar fellilistanum milli opins og lokaðs.',
          },
          'file-uploader': {
            ariaLabelledby:
              'Auðkenni þeirra eininga sem gefa íhlutnum heiti með texta sínum, til dæmis fyrirsögn, notuð í stað ariaLabel.',
            accept:
              "Kommuaðskildar MIME tegundir og skráarendingar sem sleppisvæðið samþykkir, t.d. 'image/*,.pdf'.",
            ariaLabel:
              'Aðgengilegt heiti þegar ekkert sýnilegt nefnir stýringuna, fyrir sleppisvæðið eða hnapp með táknmynd eingöngu.',
            buttonIcon:
              'Valfrjáls táknmyndaeining birt á undan texta hnappaafbrigðisins.',
            buttonLabel:
              'Texti hnappaafbrigðisins, sjálfgefið staðfært "Velja skrár"; tómur strengur með táknmynd skilur eftir hnapp með táknmynd eingöngu.',
            disabled: 'Gerir upphlaðarann óvirkan.',
            readonly:
              'Heldur veljaranum fókusanlegum og skráalistanum læsilegum en hindrar að skrám sé bætt við eða þær fjarlægðar, ólíkt disabled.',
            errorMsg:
              'Villuboð sýnd fyrir neðan reitinn, koma í stað vísbendingar og merkja reitinn ógildan.',
            hint: 'Hjálpartexti sýndur fyrir neðan reitinn, falinn á meðan villa er sýnd.',
            id: 'id sett á sleppisvæðið og merkimiðann for, sjálfvirkt búið til þegar því er sleppt.',
            labelIcon:
              'Valfrjáls táknmyndareining sem birtist á undan merkimiðatextanum.',
            label: 'Textamerkimiði birtur fyrir ofan reitinn.',
            maxFiles: 'Hámarksheildarfjöldi skráa; skrám umfram mörkin er hafnað.',
            maxSize: 'Hámarksstærð á hverja skrá í bætum; stærri skrám er hafnað.',
            multiple: 'Leyfir að velja fleiri en eina skrá í einu.',
            progress:
              'Upphleðsluframvindukort á hverja skrá (0-100) lyklað eftir File auðkenni; sleppið til að fela framvindustikur.',
            required: 'Merkir reitinn sem nauðsynlegan.',
            optional:
              'Bætir daufri athugasemd „(valfrjálst)“ aftan við merkimiðann, nema required sé einnig stillt.',
            showConstraints:
              'Sýnir leyfðar skráartegundir og takmörk á stærð og fjölda fyrir neðan stýringuna; slökktu á því þar sem það myndi þrengja að þéttri staðsetningu.',
            showThumbnails:
              'Sýnir litla forskoðun af hverri mynd í skráalistanum í stað táknsins.',
            showFileList: 'Sýnir listann yfir valdar skrár fyrir neðan sleppisvæðið.',
            size: 'Sjónræn stærð upphlaðarans.',
            variant:
              'Framsetning upphlaðarans: draga-og-sleppa-svæði eða nettur hnappur sem opnar skráavalið.',
            value: 'Núverandi skráalisti, tvíátta bindanlegur með [(value)].',
            fileRemoved:
              'Kviknar þegar skrá er fjarlægð með fjarlægingarhnappi raðar hennar.',
            dragOverChanged:
              'Kviknar þegar dráttur kemur inn í eða fer út af sleppisvæðinu, fyrir umbúðir sem halda utan um eigin dráttarstíl.',
            rejected:
              'Kviknar þegar ein eða fleiri skrár standast ekki staðfestingu, með ástæðu fyrir hverri höfnun.',
            trackFile:
              'Skilar stöðugum raklykli fyrir skrá, notaður innbyrðis af skráalistanum.',
          },
          'form-field': {
            size: 'Sjónræn stærð reitsins; merkimiðinn, texti stýringarinnar, bil og skilaboð kvarðast með henni.',
            errorMsg:
              'Villuboð sýnd fyrir neðan stýringuna, koma í stað vísbendingar og merkja reitinn ógildan.',
            hint: 'Hjálpartexti sýndur fyrir neðan stýringuna, falinn á meðan villa er sýnd.',
            id: 'id grunnur fyrir tengingu merkimiða og skilaboða, sjálfvirkt búið til þegar því er sleppt.',
            labelIcon:
              'Valfrjáls táknmyndareining sem birtist á undan merkimiðatextanum.',
            label: 'Textamerkimiði birtur fyrir ofan stýringuna.',
            required: 'Merkir reitinn sem nauðsynlegan.',
            optional:
              'Bætir daufri athugasemd „(valfrjálst)“ aftan við merkimiðann, nema required sé einnig stillt.',
          },
          popover: {
            anchor:
              'Hýsilstak eða ElementRef sem sprettiglugginn staðsetur sig gagnvart.',
            ariaBusy:
              'Merkir yfirborð sprettigluggans sem upptekið á meðan efni þess uppfærist, til dæmis lista sem bíður eftir niðurstöðum, áframsent sem aria-busy.',
            ariaLabel:
              'Aðgengilegur merkimiði fyrir yfirborð sprettigluggans; gefðu einn þegar sprettiglugginn hefur enga sýnilega fyrirsögn.',
            ariaLabelledby:
              'Id staksins sem merkir yfirborð sprettigluggans, áframsent sem aria-labelledby.',
            clamp:
              'Festir sprettigluggann inni í sýnisvæðinu þegar hann myndi annars flæða út.',
            closeOnEscape: 'Lokar sprettiglugganum þegar ýtt er á Escape.',
            closeOnOutsideClick:
              'Lokar sprettiglugganum þegar notandinn smellir utan bæði sprettigluggans og festu hans.',
            flip: 'Snýr á gagnstæða hlið þegar umbeðin staðsetning flæðir út úr sýnisvæðinu.',
            matchAnchorWidth:
              'Stillir lágmarksbreidd sprettigluggans til að passa við breidd festunnar.',
            maxWidth:
              'Mesta breidd flatarins sem CSS-lengd, eða anchor til að takmarka hana við breidd akkerisins.',
            offset: 'Bil í px milli festunnar og yfirborðs sprettigluggans.',
            open: 'Hvort sprettiglugginn er nú opinn.',
            placement: 'Æskileg staðsetning sprettigluggans miðað við festu hans.',
            anchorPoint:
              'Punktur í sýnisvæðinu sem staðsett er gagnvart í stað festunnar, til dæmis þar sem beðið var um samhengisvalmynd; hann heldur fjarlægð sinni frá festunni þegar síðan skrunar.',
            contextMenu:
              'Lætur sprettigluggann haga sér eins og samhengisvalmynd: hann tekur fókus þegar hann birtist og skilar honum þegar hann lokast, og smellur á festuna eða hægrismellur hvar sem er utan hans lokar honum.',
            openRequested:
              'Kviknar þegar kveikja eins og eaContextMenuTrigger biður um að sprettiglugginn opnist, ásamt punktinum þar sem hann á að opnast; foreldrið ætti að spegla þetta í [open] og [anchorPoint].',
            role: 'ARIA hlutverk sett á yfirborð sprettigluggans.',
            scrollBehavior:
              'Hvernig sprettiglugginn bregst við skrun- og stærðarbreytingaratburðum á meðan opinn: endurstaðsetja, loka eða hunsa.',
            surfaceId:
              'DOM id fyrir yfirborð sprettigluggans, notað af kveikjustökum með aria-controls.',
            trapFocus:
              'Heldur Tab og Shift+Tab í hringrás innan yfirborðsins á meðan opið er, fyrir sprettiglugga í gluggastíl.',
            closeRequested:
              'Kviknar þegar sprettiglugginn óskar eftir að vera lokað; foreldrið ætti að spegla þetta í [open].',
          },
          'accordion-item': {
            icon: 'Táknmyndarhluti sem birtist á undan merkinu í hausahnappi atriðisins, stækkar með atriðinu og er falinn hjálpartækni.',
            disabled: 'Gerir þetta atriði óvirkt, kemur í veg fyrir að því sé víxlað.',
            id: 'id sett á hausshnapp atriðisins og spjald, sjálfvirkt búið til þegar því er sleppt.',
            label:
              'Hreinn texti sýndur í hausshnappinum. Fyrir ríkara efni tekur stak sem varpað er inn með slot="label" sæti hans, og texti þess nefnir þá hnappinn.',
            value:
              'Einkvæmur lykill sem auðkennir þetta atriði innan foreldra harmonikkunnar.',
          },
          breadcrumbs: {
            size: 'Sjónræn stærð brauðmolaslóðarinnar.',
            ariaLabel:
              'Aðgengilegur merkimiði fyrir brauðmolaleiðsögnina, fellur aftur á þýðingu virka svæðisins þegar honum er sleppt.',
            items:
              'Fylki brauðmolafærslna; atriði með href birtast sem tenglar, önnur sem hnappar, og það síðasta er óvirkt.',
            separator: 'Sjónrænn stíll skilrúmsins birts milli brauðmolaatriða.',
            maxItems:
              'Hámarksfjöldi atriða sem sýndur er í slóðinni í einu; fyrstu stigin á eftir fyrsta atriðinu færast í valmynd og fyrsta og síðasta atriðið haldast alltaf sýnileg.',
            overflow:
              'Hvað slóð gerir þegar hún er breiðari en ílátið: menu færir eins mörg af fyrstu stigunum á eftir fyrsta atriðinu og þarf í valmynd og skilar þeim þegar pláss losnar; scroll heldur öllum stigum og skrunar lárétt.',
            clicked: 'Kviknar þegar óvirkur, ekki-loka brauðmoli er virkjaður.',
          },
          drawer: {
            animation:
              'Rennihreyfing þegar skúffan opnast og lokast: none (samstundis), linear (jafn hraði) eða eased (mýkingarferill í lokin).',
            ariaLabel:
              'Aðgengilegur merkimiði fyrir skúffuspjaldið þegar fyrirsögn þess er ekki nógu lýsandi.',
            closeOnBackdrop: 'Lokar skúffunni þegar notandinn smellir á bakgrunninn.',
            closeOnEscape: 'Lokar skúffunni þegar notandinn ýtir á Escape takkann.',
            id: 'id sett á gluggastakið, sjálfvirkt búið til þegar því er sleppt.',
            mode: 'Hvernig skúffan tengist síðunni: overlay svífur yfir deyfðri síðu með fókusgildru, á meðan push opnast ekki mótað og ýtir efni síðunnar til hliðar.',
            open: 'Hvort skúffan er opin, tvíátta bindanlegt með [(open)].',
            position: 'Brún sýnisvæðis sem skúffan rennur inn frá.',
            pushTarget:
              'Stak sem efni þess er ýtt til hliðar í push ham, sem CSS veljari eða stakvísun; sjálfgefið er það body skjalsins.',
            showClose: 'Sýnir lokunarhnappinn í skúffuhausnum.',
            size: 'Stærð skúffuspjaldsins eftir aðalási þess: breidd fyrir hliðarskúffur, hæð fyrir efri og neðri skúffur.',
            closed:
              'Kviknar þegar skúffan lokast, hvort sem það er með lokunarhnappi, bakgrunni eða Escape.',
            opened: 'Kviknar þegar skúffan hefur verið sýnd.',
          },
          'data-table': {
            remoteSort:
              'Lætur forritið um röðun þegar línur koma frá þjóni: línurnar haldast í gefinni röð en hausarnir sýna og tilkynna röðunina áfram. Sæktu línurnar við sorted.',
            resizable:
              'Leyfir notanda að breyta dálkabreidd með handfangi í hverjum haus: með því að draga það, smella á það og síðan þar sem brúnin á að vera, eða með örvalyklum.',
            widths:
              'Dálkabreiddir í px eftir key dálks, tvíátta bindanlegar með [(widths)]; tómt þar til notandi breytir dálki í fyrsta sinn.',
            expanded:
              'trackBy-gildi línanna sem sýna #rowDetail-sniðmátið sitt, tvíátta bindanlegt með [(expanded)].',
            expandOne:
              'Heldur nánari upplýsingum einnar línu opnum í einu; ef önnur er opnuð lokast sú fyrri.',
            ariaLabelledby:
              'Auðkenni þeirra eininga sem gefa íhlutnum heiti með texta sínum, til dæmis fyrirsögn, notuð í stað ariaLabel.',
            selectable:
              'Bætir við gátreitadálki fremst til að velja línur, með gátreit í hausnum sem velur eða afvelur allar línur sem birtast. Krefst trackBy, en gildi þess auðkenna valið.',
            selection:
              'trackBy-gildi valinna lína, tvíátta bindanlegt með [(selection)]. Línur sem fara úr data, til dæmis á annarri síðu, haldast valdar.',
            rowLabel:
              'Nefnir línu í merki valgátreits hennar; sjálfgefið er fyrsti dálkur línunnar.',
            loading:
              'Sýnir staðgengilsraðir í stað gagnanna á meðan þau hlaðast og merkir töfluna upptekna fyrir hjálpartækni.',
            loadingRowCount:
              'Fjöldi staðgengilsraða sem sýndar eru meðan hleðsla stendur yfir.',
            rowContextMenu:
              'Kviknar þegar beðið er um samhengisvalmynd gagnaraðar með hægrismelli, löngu haldi eða Shift+F10, ásamt röðinni, staki hennar, punkti til að opna valmynd og atburðinum.',
            nowrap:
              'Heldur hverjum reit á einni línu, svo þröngur gluggi skrunar töflunni til hliðar í stað þess að brjóta textann.',
            layout:
              'Stillir breidd dálka eftir innihaldi þeirra (auto), eða heldur hverjum dálki í sinni breidd óháð innihaldi hólfanna (fixed), svo taflan haldi lögun sinni meðan hún hleðst og á mjóum skjám.',
            rowHref:
              'Gefur hverri röð tengilsmark, sem raunverulegur tengill í hverjum reit svo vafrinn sýni það og geti opnað það, meðan venjulegur smellur kveikir áfram rowActivate. Röð sem það skilar null fyrir er óvirk: enginn tengill, engin auðkenning undir bendli, enginn fókus og engin virkjun.',
            sizingRows:
              'Raðir með breiðasta efni hvers dálks, sem eru settar upp en aldrei sýndar, svo dálkabreiddir haldist óbreyttar milli síðna og meðan gögn hlaðast.',
            size: 'Sjónræn stærð töflunnar; þéttleikainnfylling og tákn kvarðast með henni.',
            clickable:
              'Merkir gagnaraðir sem smellanlegar: sýnir bendil og sendir rowActivate við smell eða Enter/Bil.',
            rowActivate:
              'Sendir gögn raðarinnar þegar smellanleg röð er virkjuð með smelli eða lyklaborði.',
            navigable:
              'Breytir töflunni í lyklaborðs-stýranlegt reitakerfi með færanlegum fókus og hreyfingu milli reita með örvalyklunum.',
            bordered: 'Birtir ramma um hverja reit.',
            caption:
              'Sýnilegur skýringartexti sem birtist fyrir ofan töfluna; nefnir hana einnig fyrir hjálpartækni.',
            columns:
              'Dálkaskilgreiningar sem lýsa lykli, merkimiða og valfrjálsri röðun eða sniðmáti hvers reits.',
            data: 'Fylki raðhluta til að birta í töflunni.',
            density:
              'Lóðrétt þéttleikaforstilling sem stjórnar innfyllingu raða og hausreita.',
            hoverable: 'Auðkennir röðina undir bendlinum við yfirsveiflu.',
            noDataText:
              'Texti sýndur í tóma ástandinu, fellur aftur á þýðingu virka svæðisins.',
            sort: 'Núverandi röðunarástand (dálkalykill og stefna), tvíátta bindanlegt með [(sort)].',
            stickyHeader: 'Festir hausröðina við topp töflunnar þegar efnið skrunast.',
            striped:
              'Beitir til skiptis bakgrunnsskygging á oddatölu- og jafntölu-raðir.',
            trackBy:
              'Raðeiginleikalykill notaður af breytingargreiningu Angular til að auðkenna raðir á skilvirkan hátt.',
            sorted:
              'Kviknar hvenær sem röðunardálkur eða stefna breytist með haussmelli.',
          },
          'radio-group': {
            ariaLabel:
              'Aðgengilegur merkimiði fyrir hópinn þegar enginn sýnilegur merkimiði er birtur.',
            ariaLabelledby:
              'Auðkenni þeirra eininga sem gefa reitnum heiti með texta sínum, til dæmis merki utan íhlutarins, send áfram í innbyggða aria-labelledby eigindið.',
            disabled: 'Gerir alla valhnappavalkosti í hópnum óvirka.',
            readonly:
              'Heldur stýringunni fókusanlegri og tilkynntri en hindrar breytingar, ólíkt disabled.',
            errorMsg:
              'Villuboð sýnd fyrir neðan hópinn, koma í stað vísbendingar og merkja reitinn ógildan.',
            hint: 'Hjálpartexti sýndur fyrir neðan hópinn, falinn á meðan villa er sýnd.',
            id: 'id sett á hópstakið og merkimiða þess for, sjálfvirkt búið til þegar því er sleppt.',
            labelIcon:
              'Valfrjáls táknmyndareining sem birtist á undan merkimiðatextanum.',
            label: 'Textamerkimiði birtur fyrir ofan hópinn.',
            name: 'Sameiginlegt name eigindi sett á öll valhnappainntök í hópnum, sjálfvirkt búið til þegar því er sleppt.',
            orientation: 'Uppsetningarstefna valhnappavalkostanna innan hópsins.',
            required: 'Merkir hópinn sem nauðsynlegan.',
            optional:
              'Bætir daufri athugasemd „(valfrjálst)“ aftan við merkimiðann, nema required sé einnig stillt.',
            size: 'Sjónræn stærð sett á alla valhnappavalkosti í hópnum.',
            value: 'Nú valið gildi, tvíátta bindanlegt með [(value)].',
            changed: 'Kviknar með nýja gildinu þegar notandinn velur valkost.',
            select: 'Velur valkostinn með gefnu gildi forritunarlega.',
          },
          segmented: {
            ariaLabel:
              'Aðgengilegur merkimiði fyrir stýringuna þegar enginn sýnilegur merkimiði er birtur.',
            ariaLabelledby:
              'Auðkenni þeirra eininga sem gefa reitnum heiti með texta sínum, til dæmis merki utan íhlutarins, send áfram í innbyggða aria-labelledby eigindið.',
            disabled: 'Gerir bútastýringuna óvirka.',
            readonly:
              'Heldur stýringunni fókusanlegri og tilkynntri en hindrar breytingar, ólíkt disabled.',
            errorMsg:
              'Villuboð sýnd fyrir neðan reitinn, koma í stað vísbendingar og merkja reitinn ógildan.',
            fullWidth: 'Teygir stýringuna til að fylla breidd ílátsins.',
            hint: 'Hjálpartexti sýndur fyrir neðan reitinn, falinn á meðan villa er sýnd.',
            id: 'id sett á stýringuna og merkimiðann for, sjálfvirkt búið til þegar því er sleppt.',
            labelIcon:
              'Valfrjáls táknmyndareining sem birtist á undan merkimiðatextanum.',
            label: 'Textamerkimiði birtur fyrir ofan stýringuna.',
            options: 'Fylki valkosta birtra sem víxlhnappar innan stýringarinnar.',
            required: 'Merkir reitinn sem nauðsynlegan.',
            optional:
              'Bætir daufri athugasemd „(valfrjálst)“ aftan við merkimiðann, nema required sé einnig stillt.',
            size: 'Sjónræn stærð bútastýringarinnar.',
            value: 'Nú valið valkostagildi, tvíátta bindanlegt með [(value)].',
            changed: 'Kviknar með nýja gildinu þegar notandinn velur annan valkost.',
            select: 'Velur gefna valkostinn forritunarlega.',
          },
          tree: {
            loadChildren:
              'Sent þegar hnútur með hasChildren en enn án children er opnaður, svo forritið geti sótt þau.',
            multiple:
              'Leyfir að velja marga hnúta í einu, á þann hátt sem selectionStyle segir til um.',
            selectionStyle:
              'Hvernig valið er í multiple tré: checkbox gefur hverjum hnút gátreit og grein stendur fyrir allt sem í henni er; highlight velur línur eins og skráastjóri, með Ctrl, Cmd og Shift.',
            selectedIds:
              'Auðkenni hnúta sem hakað er við í multiple tré, tvíátta bindanleg með [(selectedIds)].',
            ariaLabel: 'Aðgengilegur merkimiði fyrir trjáfítlið.',
            ariaLabelledby:
              'Auðkenni þeirra eininga sem gefa reitnum heiti með texta sínum, til dæmis merki utan íhlutarins, send áfram í innbyggða aria-labelledby eigindið.',
            disabled: 'Gerir alla hnúta í trénu óvirka.',
            errorMsg:
              'Villuboð sýnd fyrir neðan reitinn, koma í stað vísbendingar og merkja reitinn ógildan.',
            expandedIds:
              'Auðkenni nú útbreiddra greinahnúta, tvíátta bindanleg með [(expandedIds)].',
            hint: 'Hjálpartexti sýndur fyrir neðan reitinn, falinn á meðan villa er sýnd.',
            id: 'id sett á stýringuna og merkimiðann for, sjálfvirkt búið til þegar því er sleppt.',
            label: 'Textamerkimiði birtur fyrir ofan stýringuna.',
            labelIcon:
              'Valfrjáls táknmyndareining sem birtist á undan merkimiðatextanum.',
            nodes: 'Fylki trjáhnútagagnahluta sem skilgreinir stigveldið.',
            optional:
              'Bætir daufri athugasemd „(valfrjálst)“ aftan við merkimiðann, nema required sé einnig stillt.',
            readonly:
              'Heldur stýringunni fókusanlegri og tilkynntri en hindrar breytingar, ólíkt disabled.',
            required: 'Merkir reitinn sem nauðsynlegan.',
            selectedId:
              'Auðkenni nú valda hnútsins, tvíátta bindanlegt með [(selectedId)].',
            size: 'Sjónræn stærð trésins, kvarðar texta og bil hlutfallslega.',
            nodeClick: 'Kviknar með hnútagögnunum þegar notandinn velur hnút.',
          },
          step: {
            completed: 'Merkir skrefið sem lokið, uppfærir sjónræna vísi þess.',
            disabled: 'Kemur í veg fyrir að skrefið sé virkjað.',
            errorMsg:
              'Skilaboð um hvað þarf að laga í skrefinu, sýnd fyrir neðan merkimiða þess og lesin upp; á meðan þau eru stillt sýnir skrefið villutákn.',
            id: 'id sett á skrefspjaldið og flipa þess, sjálfvirkt búið til þegar því er sleppt.',
            label: 'Textamerkimiði sýndur í skrefavísinum.',
            optional:
              'Merkir skrefið sem valfrjálst, sýnt sem vísbending fyrir neðan skrefamerkimiðann.',
          },
          stepper: {
            activeStep:
              'Núllvísaður stuðull nú virka skrefsins, tvíátta bindanlegur með [(activeStep)].',
            disabled: 'Gerir allt skrefatólið og alla skrefaleiðsögn óvirka.',
            id: 'id sett á hýsilstak skrefatólsins, sjálfvirkt búið til þegar því er sleppt.',
            linear:
              'Krefst þess að hvert ekki-valfrjálst skref sé merkt lokið áður en notandinn getur haldið áfram.',
            orientation:
              'Ásinn sem þrepin raðast eftir; staflaðu þeim lóðrétt þar sem röð kemst ekki fyrir.',
            size: 'Sjónræn stærð skrefatólsins, kvarðar skrefavísana og merkimiðana saman.',
            changed:
              'Kviknar með nýja virka skrefastuðlinum þegar notandinn fer á annað skref.',
            canNavigateTo:
              'Skilar því hvort skrefið á gefnum stuðli er aðgengilegt frá núverandi ástandi.',
            indexOf: 'Skilar stuðli gefna skrefsins, eða -1 ef það er ekki skráð.',
            selectStep: 'Virkja skrefið á gefnum stuðli ef það er aðgengilegt.',
          },
          'transfer-list': {
            ariaLabelledby:
              'Auðkenni þeirra eininga sem gefa reitnum heiti með texta sínum, til dæmis merki utan íhlutarins, send áfram í innbyggða aria-labelledby eigindið.',
            disabled: 'Gerir allan flutningslistann og allar færslustýringar óvirkar.',
            errorMsg:
              'Villuboð sýnd fyrir neðan reitinn, koma í stað vísbendingar og merkja reitinn ógildan.',
            headingLevel:
              'Fyrirsagnarstig notað fyrir fyrirsagnir beggja hliða svo þær passi í umliggjandi skjalauppbyggingu.',
            hint: 'Hjálpartexti sýndur fyrir neðan reitinn, falinn á meðan villa er sýnd.',
            id: 'id sett á stýringuna og merkimiðann for, sjálfvirkt búið til þegar því er sleppt.',
            items: 'Fullt safn atriða tiltækra á báðum hliðum, auðkennt eftir auðkenni.',
            label: 'Textamerkimiði birtur fyrir ofan stýringuna.',
            labelIcon:
              'Valfrjáls táknmyndareining sem birtist á undan merkimiðatextanum.',
            optional:
              'Bætir daufri athugasemd „(valfrjálst)“ aftan við merkimiðann, nema required sé einnig stillt.',
            readonly:
              'Heldur stýringunni fókusanlegri og tilkynntri en hindrar breytingar, ólíkt disabled.',
            required: 'Merkir reitinn sem nauðsynlegan.',
            selectedIds:
              'Auðkenni atriðanna sem nú eru á markhliðinni (hægri), tvíátta bindanleg með [(selectedIds)].',
            size: 'Sjónræn stærð flutningslistans.',
            sourceLabel:
              'Fyrirsögn birt fyrir ofan upprunahliðina (vinstri), fellur aftur á sjálfgildi virka svæðisins.',
            targetLabel:
              'Fyrirsögn birt fyrir ofan markhliðina (hægri), fellur aftur á sjálfgildi virka svæðisins.',
          },
          'virtual-list': {
            itemHeight:
              'Hæð hverrar línu í pixlum, eða dæmigerð hæð með variableHeight fyrir línur sem hafa ekki sést.',
            variableHeight:
              'Leyfir hverri línu að vera jafn há og innihald hennar; línur eru mældar þegar þær birtast.',
            items:
              'Fullt fylki gagnaatriða til að birta; aðeins sýnilega sneiðin er fest í hverju sinni.',
            overscan:
              'Fjöldi aukaraða birtra fyrir ofan og neðan sýnilega gluggann til að draga úr auðum brúnum við hraða skrun.',
            viewportHeight: 'Pixlahæð skrunandi sýnisvæðisins.',
            scrollIndexChange:
              'Kviknar með stuðli fyrstu raðar sem er sýnileg efst í sýnisvæðinu hvenær sem notandinn skrunar.',
            scrollToIndex:
              'Skrunar sýnisvæðið svo röðin á gefnum stuðli birtist efst, fest við mörk listans.',
          },
          'field-label': {
            forId:
              'id tengdu stýringarinnar; birtir <label for> þegar sett, annars <span>.',
            help: 'Hjálp sem birtist með upplýsingahnappi við hlið merkimiðans og er tilkynnt þegar hún birtist, sem hreinn texti eða sniðmát.',
            icon: 'Valfrjáls táknmyndareining sem birtist á undan merkimiðatextanum.',
            labelId:
              'id sett á birta merkimiðastakið svo stýringar geti vísað í það með aria-labelledby.',
            required: 'Sýnir nauðsynlegan vísi á merkimiðanum.',
            optional:
              'Bætir daufri athugasemd „(valfrjálst)“ aftan við merkimiðann, nema required sé einnig stillt.',
            text: 'Merkimiðatexti birtur inni í merkimiðastakinu.',
          },
          'field-messages': {
            error:
              'Villuboð til að birta; þegar sett er vísbendingin falin og skilaboðin tilkynnt sem viðvörun.',
            hint: 'Hjálpartexti sýndur fyrir neðan reitinn þegar engin villa er til staðar.',
            id: 'Grunn-id notað til að leiða út aria auðkennin fyrir villu- og vísbendingastökin.',
          },
          dialog: {
            closeRequested:
              'Kviknar með manualClose í hvert sinn sem beðið er um lokun, án þess að loka.',
            manualClose:
              'Tilkynnir hverja lokun með closeRequested og heldur glugganum opnum þar til open verður false.',
            modal:
              'Sýnir gluggann sem mótalglugga með bakgrunni; ef false svífur hann ómótal og síðan fyrir aftan er áfram skrunanleg og gagnvirk.',
            closeDisabled:
              'Slekkur á innbyggða lokunarhnappnum, til dæmis meðan verið er að vista.',
            ariaLabel:
              'Aðgengilegur merkimiði fyrir gluggann þegar hausarauf hans inniheldur ekki sýnilegan titil.',
            closeOnBackdrop:
              'Lokar glugganum þegar notandinn smellir á bakgrunnssvæðið utan spjaldsins.',
            closeOnEscape: 'Lokar glugganum þegar notandinn ýtir á Escape.',
            id: 'id sett á innbyggða gluggastakið, sjálfvirkt búið til þegar því er sleppt.',
            open: 'Hvort glugginn er sýndur, tvíátta bindanlegt með [(open)].',
            showClose: 'Sýnir lokunarhnappinn í gluggahausnum.',
            width: 'Breiddarforstilling fyrir gluggaspjaldið.',
            closed:
              'Kviknar þegar glugginn lokast, óháð því hvort honum var lokað af notandanum eða forritunarlega.',
            opened: 'Kviknar þegar glugginn hefur verið sýndur með showModal().',
            'DialogService.open':
              'Birtir einingu sem glugga og skilar DialogRef hennar, en result þess leysist með gildinu sem glugginn lokast með, eða með undefined þegar honum er vísað frá. Tekur við inntaksgildum og injector.',
            'DialogService.confirm':
              'Spyr já- eða nei-spurningar í tilbúnum glugga og skilar true þegar hún er staðfest, eða false þegar hætt er við eða glugganum vísað frá. Tekur við titli, skilaboðum, hnappatextum, danger-afbrigði og breidd.',
            'DialogService.closeAll':
              'Lokar hverjum glugga í merkinu dialogs, þeim nýjasta fyrst, og leysir hvert result með undefined.',
          },

          'toggle-chip': {
            ariaDescribedby:
              'Auðkenni einingar sem lýsir því sem víxlhnappurinn kveikir á, tilkynnt ásamt heiti hans.',
            ariaLabel:
              'Aðgengilegur merkimiði fyrir víxlhnapp sem hefur engan sýnilegan texta.',
            changed:
              'Kviknar með nýja ástandinu í hvert sinn sem notandinn víxlar hnappnum.',
            disabled: 'Gerir víxlhnappinn óvirkan og hindrar víxlun.',
            icon: 'Valfrjáls táknmyndareining sem birtist á undan merkimiðatextanum.',
            selected:
              'Hvort kveikt er á víxlhnappnum, tvíátta bindanlegt með [(selected)].',
            size: 'Sjónræn stærð víxlhnappsins.',
          },
        },
        direction: 'Stefna',
        knobDefaults: {
          'table-of-contents': {
            heading: 'Á þessari síðu',
          },
          'sortable-list': {
            label: 'Áætlun dagsins',
            hint: 'Settu það mikilvægasta fremst.',
          },
          'tag-input': {
            label: 'Hráefni',
            placeholder: 'Sláðu inn eitt og ýttu á Enter',
            hint: 'Aðskildu með kommum.',
          },
          lightbox: {
            ariaLabel: 'Ferðamyndir',
          },
          calendar: {
            label: 'Viðburðir í hverfinu',
          },
          carousel: {
            ariaLabel: 'Helgargöngur',
          },
          autocomplete: {
            label: 'Hundategund',
            placeholder: 'Byrjaðu að skrifa…',
            firstGroupLabel: 'Nýlega notað',
            secondGroupLabel: 'Allt annað',
          },
          'avatar-group': {
            ariaLabel: 'Liðsmenn',
          },
          avatar: {
            alt: 'Notandamynd',
          },
          button: {
            label: 'Ýttu á mig',
          },
          card: {
            headerText: 'Titill spjalds',
            bodyText:
              'Þetta er meginmál kortsins. Það getur innihaldið hvaða texta eða einingar sem er.',
            footerText: 'Fótur',
          },
          checkbox: {
            label: 'Samþykkja skilmála og skilyrði',
          },
          'code-input': {
            label: 'Staðfestingarkóði',
          },
          'color-picker': {
            label: 'Litur',
            placeholder: 'Veldu lit…',
          },
          'command-palette': {
            placeholder: 'Sláðu inn skipun eða leitaðu…',
            emptyMessage: 'Engar samsvarandi skipanir',
          },
          'date-picker': {
            label: 'Dagsetning tíma',
          },
          'date-time-picker': {
            label: 'Æfing',
            placeholder: 'Veldu dagsetningu og tíma…',
          },
          divider: {
            label: 'EÐA',
          },
          dropdown: {
            label: 'Ávöxtur',
            placeholder: 'Veldu ávöxt…',
            firstGroupLabel: 'Nýlega notað',
            secondGroupLabel: 'Allt annað',
          },
          'empty-state': {
            title: 'Engin atriði enn',
            description: 'Byrjaðu með því að búa til fyrsta atriðið þitt.',
          },
          'file-uploader': {
            label: 'Viðhengi',
          },
          'form-field': {
            label: 'Netfang',
            hint: 'Við notum það aðeins til að ná í þig',
          },
          input: {
            label: 'Merkimiði',
            placeholder: 'Sláðu inn texta…',
          },
          menu: {
            ariaLabel: 'Aðgerðavalmynd',
          },
          'multi-select': {
            label: 'Ávextir',
            placeholder: 'Veldu…',
            firstGroupLabel: 'Nýlega notað',
            secondGroupLabel: 'Allt annað',
          },
          'number-input': {
            label: 'Gildi',
          },
          'progress-bar': {
            label: 'Hleð upp skrám',
          },
          radio: {
            label: 'Ávöxtur',
          },
          'range-slider': {
            label: 'Verðbil',
          },
          rating: {
            label: 'Gefðu reynslunni einkunn',
          },
          segmented: {
            label: 'Skoða',
          },
          slider: {
            label: 'Hljóðstyrkur',
          },
          spinner: {
            label: 'Hleður',
          },
          stat: {
            label: 'Skref í dag',
            caption: 'miðað við í gær',
          },
          switch: {
            label: 'Skiptu um',
          },
          tag: {
            removeLabel: 'Fjarlægja merki',
          },
          textarea: {
            label: 'Skilaboð',
            placeholder: 'Sláðu inn skilaboðin þín…',
          },
          'time-picker': {
            label: 'Tími',
            placeholder: 'Veldu tíma…',
          },
          'toggle-chip': { label: 'Dökkur hamur' },
          tooltip: {
            eaTooltip: 'Ábendingar bæta við samhengi við yfirsvif eða fókus',
          },
          'transfer-list': {
            label: 'Hlutverk',
          },
          tree: {
            label: 'Skráatré',
          },
        },
      },
      sharedOptions: {
        fruitOptions: [
          { value: 'apple', label: 'Epli' },
          { value: 'banana', label: 'Banani' },
          { value: 'cherry', label: 'Kirsuber' },
          { value: 'date', label: 'Döðlur' },
        ],
        appleDescription: 'Stökkt og sætt',
        bananaDescription: 'Mjúkur og þroskaður',
        viewOptions: [
          { value: 'day', label: 'Dagur' },
          { value: 'week', label: 'Vika' },
          { value: 'month', label: 'Mánuður' },
        ],
        themeOptions: [
          { value: 'light', label: 'Ljóst' },
          { value: 'dark', label: 'Dökkt' },
        ],
        monthOptions: [
          { value: 'jan', label: 'Janúar' },
          { value: 'feb', label: 'Febrúar' },
          { value: 'mar', label: 'Mars' },
          { value: 'apr', label: 'Apríl' },
          { value: 'may', label: 'Maí' },
          { value: 'jun', label: 'Júní' },
          { value: 'jul', label: 'Júlí' },
          { value: 'aug', label: 'Ágúst' },
          { value: 'sep', label: 'september' },
          { value: 'oct', label: 'Október' },
          { value: 'nov', label: 'Nóvember' },
          { value: 'dec', label: 'Desember' },
        ],
        breadcrumbHome: 'Heim',
        breadcrumbProducts: 'Vörur',
        breadcrumbElectronics: 'Raftæki',
        breadcrumbComputers: 'Tölvur',
        breadcrumbLaptops: 'Fartölvur',
        breadcrumbMacBookPro: 'MacBook Pro',
        breadcrumbDashboard: 'Stjórnborð',
        breadcrumbSettings: 'Stillingar',
        typedPlaceholderHints: [
          'Segðu okkur frá verkefninu þínu…',
          'Með hvað getum við aðstoðað?',
          'Deildu tengli á hönnun sem þér líkar…',
        ],
      },
    },
  },
};
