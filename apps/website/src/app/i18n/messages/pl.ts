import type { WebMessages } from '../web-messages.types';

export const pl: WebMessages = {
  common: {
    skipToContent: 'Przejdź do treści głównej',
    brandHome: 'Strona główna Eagami',
    primaryNavLabel: 'Główna',
    themeToggleTooltip: 'Przełącz motyw',
    themeToggleLabel: next =>
      `Przełącz na motyw ${next === 'light' ? 'jasny' : 'ciemny'}`,
    localeMenuLabel: 'Język',
    localeMenuTooltip: 'Zmień język',
    activeLocale: label => `Aktualny język: ${label}`,
    footer: {
      copyright: year => `© ${year} Eagami.`,
      allRightsReserved: 'Wszelkie prawa zastrzeżone.',
      navLabel: 'Stopka',
      siteHeading: 'O nas',
      libraryHeading: 'Eagami UI',
      guidesHeading: 'Przewodniki',
      integrationsHeading: 'Integracje',
      resourcesHeading: 'Zasoby',
      legalHeading: 'Informacje prawne',
      homeLink: 'Strona główna',
      contactLink: 'Kontakt',
      sourceCodeLink: 'Kod źródłowy',
      npmLink: 'npm',
    },
    codeSnippet: {
      copyLabel: 'Skopiuj do schowka',
      label: 'Przykład kodu',
    },
    copyLinkLabel: 'Uzyskaj link URL do tej sekcji',
  },
  home: {
    metaTitle: 'Eagami',
    metaDescription:
      'Eleganckie projektowanie stron internetowych i dom Eagami UI: lekkiej, dostępnej biblioteki komponentów Angular.',
    hero: {
      tagline: 'eleganckie projektowanie stron.',
      ctaPrimary: 'Skontaktuj się',
      scrollHint: 'Przewiń do usług',
    },
    services: {
      title: 'Cegiełki',
      heading: 'Strony szyte na miarę, z kompletem funkcji',
      lede: 'Każda strona jest projektowana i budowana od zera. Wybierz funkcje i zobacz, jak ożywa.',
      features: [
        {
          id: 'accounts',
          title: 'Konta użytkowników',
          hint: 'Logowanie, rejestracja i panel administratora',
        },
        {
          id: 'payments',
          title: 'Płatności',
          hint: 'Finalizacja zakupu i płatności cykliczne',
        },
        { id: 'bookings', title: 'Rezerwacje', hint: 'Wizyty i konsultacje' },
        {
          id: 'events',
          title: 'Kalendarz wydarzeń',
          hint: 'Nadchodzące terminy i szczegóły',
        },
        {
          id: 'gallery',
          title: 'Galerie zdjęć',
          hint: 'Albumy, które świetnie wyglądają na każdym ekranie',
        },
        { id: 'reviews', title: 'Opinie', hint: 'Oceny od prawdziwych klientów' },
        { id: 'search', title: 'Wyszukiwarka', hint: 'Znajdź wszystko na stronie' },
        { id: 'cms', title: 'Edycja treści', hint: 'Zmieniaj strony bez programisty' },
        {
          id: 'languages',
          title: 'Wielojęzyczność',
          hint: 'Dowolny język, wykrywany automatycznie',
        },
        { id: 'theming', title: 'Motywy', hint: 'Tryb ciemny i własne kolory' },
        { id: 'analytics', title: 'Analityka', hint: 'Źródła ruchu i własne zdarzenia' },
        { id: 'email', title: 'E-mail', hint: 'Potwierdzenia zakupu i powiadomienia' },
        {
          id: 'chat',
          title: 'Czat na żywo',
          hint: 'Odpowiadaj odwiedzającym w czasie rzeczywistym',
        },
        {
          id: 'maps',
          title: 'Mapa i dojazd',
          hint: 'Wskazówki dojazdu i godziny otwarcia',
        },
        {
          id: 'pwa',
          title: 'Aplikacja do instalacji',
          hint: 'Na ekranie głównym, nawet offline',
        },
      ],
      showMore: 'Pokaż więcej',
      showFewer: 'Pokaż mniej',
      uiNote: {
        before: 'Wszystkie projekty powstają w oparciu o',
        link: 'Eagami UI',
        after:
          ', autorską bibliotekę komponentów, dla spójnego i nowoczesnego języka wizualnego w całym serwisie.',
      },
      demo: {
        brand: 'Twoja firma',
        nav: ['Produkty', 'O nas'],
        greeting: 'Cześć.',
        tagline: 'Witaj na swojej nowej stronie.',
        product: 'Twój produkt',
        price: '32 $',
        addToCart: 'Dodaj do koszyka',
        pay: 'Zapłać 32,00 $',
        checkoutNote: 'Bezpieczna płatność kartą lub portfelem',
        welcome: 'Witaj ponownie, Sam',
        orders: '2 zamówienia w drodze',
        visitors: 'Odwiedzający w tym tygodniu',
        aboutLabel: 'O nas',
        aboutTitle: 'Nasza historia',
        receiptSent: 'Potwierdzenie wysłane na sam@example.com',
        install: 'Zainstaluj',
        search: 'Szukaj',
        edit: 'Edytuj',
        chatGreeting: 'Cześć! W czym możemy pomóc?',
        bookTitle: 'Umów wizytę',
        book: 'Zarezerwuj',
        eventsTitle: 'Nadchodzące wydarzenia',
        events: ['Dzień otwarty', 'Warsztaty praktyczne', 'Letnia premiera'],
        galleryTitle: 'Galeria',
        mapTitle: 'Znajdź nas',
        mapHours: 'Dziś czynne od 9 do 17',
      },
    },
    process: {
      title: 'Krok po kroku',
      heading: 'Z Tobą od początku do końca',
      websiteGroup: 'Tworzenie',
      maintenanceGroup: 'Utrzymanie',
      steps: [
        {
          title: 'Domena i hosting',
          description: 'Zarejestrowane, skonfigurowane i Twoje na zawsze.',
        },
        { title: 'Marka i projekt', description: 'Logo, paleta barw i każdy układ.' },
        { title: 'Budowa', description: 'Strona szybka, dostępna i responsywna.' },
        { title: 'Premiera', description: 'Nieograniczone poprawki do dnia premiery.' },
        {
          title: 'Stała opieka',
          description: 'Hosting, aktualizacje, zmiany i analityka co miesiąc.',
        },
      ],
    },
    projects: {
      title: 'Realizacje',
      heading: 'eagami w praktyce',
      lede: 'Działające strony i aplikacje, które zaprojektowaliśmy, zbudowaliśmy i którymi wciąż się opiekujemy.',
      visit: domain => `Odwiedź ${domain}`,
      recordingLabel: project => `Nagranie ekranu: ${project}`,
      tags: {
        stripe: 'Subskrypcje Stripe',
        affiliates: 'Śledzenie afiliacji',
        songRecognition: 'Rozpoznawanie utworów',
        audioAnalysis: 'Analiza dźwięku',
        playableChords: 'Odtwarzanie akordów',
        midiExport: 'Eksport MIDI',
        cms: 'Edytor treści',
        spreadsheetImports: 'Import arkuszy',
        gameReplays: 'Powtórki partii',
        avatarUploads: 'Przesyłanie awatarów',
        events: 'Kalendarz wydarzeń',
        accounts: 'Konta użytkowników',
        emailAlerts: 'Powiadomienia e-mail',
        friendRequests: 'Zaproszenia do znajomych',
        tapToCall: 'Połączenie jednym dotknięciem',
        analytics: 'Analityka bez ciasteczek',
        charts: 'Interaktywne wykresy',
        search: 'Wyszukiwarka',
        richResults: 'Rozszerzone wyniki wyszukiwania',
        darkMode: 'Tryb ciemny',
        installable: 'Aplikacja do instalacji',
        sectionMenus: 'Menu sekcji',
        ticketSales: 'Sprzedaż biletów',
        qrCheckIn: 'Wejście z kodem QR',
        venueMaps: 'Mapy miejsc',
        bilingual: 'Dwie wersje językowe',
      },
      features: 'Features',
      stories: [
        {
          id: 'wawasocial',
          description:
            'Organizuje różnorodne wydarzenia towarzyskie w Warszawie, w tym wieczory dla singli, wieczory gier planszowych i spotkania dla obcokrajowców.',
        },
        {
          id: 'chordbomb',
          description:
            'Rozpoznaje utwór grający w pobliżu i ustala jego progresję akordów.',
        },
        {
          id: 'londonchess',
          description: 'Serwis London Chess Club i wydarzeń szachowych w London, ON.',
        },
        {
          id: 'brewskibets',
          description:
            'Aplikacja do śledzenia luźnych zakładów między znajomymi, rozliczanych piwem.',
        },
        {
          id: 'circaesthetics',
          description:
            'Klinika kosmetycznej radiologii interwencyjnej z siedzibą w London, ON.',
        },
      ],
    },
    contact: {
      title: 'Masz projekt na oku?',
      lede: 'Zaczynajmy!',
      success: 'Dziękujemy za wiadomość. Wkrótce się odezwiemy.',
      nameLabel: 'Imię',
      namePlaceholder: 'Twoje imię',
      emailLabel: 'E-mail',
      emailPlaceholder: 'ty@przyklad.com',
      emailInvalid: 'Wprowadź poprawny adres e-mail',
      messageLabel: 'Wiadomość',
      placeholderHints: [
        'Cześć! Pracuję nad projektem ubocznym i przydałaby mi się pomoc z frontendem…',
        'Szukam kogoś, kto zbuduje stronę dla naszej małej firmy…',
        'Krótkie pytanie o bibliotekę komponentów zanim zacznę…',
      ],
      submit: 'Wyślij wiadomość',
      sentToast: 'Wiadomość wysłana',
      errorMessage:
        'Niestety coś poszło nie tak. Proszę o wysłanie e-maila bezpośrednio na info@eagami.com.',
    },
  },
  privacy: {
    metaTitle: 'Polityka prywatności | Eagami',
    metaDescription: 'Co zbiera eagami.com, a czego nie.',
    title: 'Polityka prywatności',
    lastUpdated: date => `Ostatnia aktualizacja: ${date}`,
    languageNote:
      'Ta polityka jest prowadzona wyłącznie w języku angielskim. Wszelkie tłumaczenia mają charakter wyłącznie pomocniczy.',
  },
  terms: {
    metaTitle: 'Regulamin | Eagami',
    metaDescription:
      'Warunki korzystania z eagami.com i biblioteki komponentów Eagami UI.',
    title: 'Regulamin',
    lastUpdated: date => `Ostatnia aktualizacja: ${date}`,
    languageNote:
      'Ten regulamin jest prowadzony wyłącznie w języku angielskim. Wszelkie tłumaczenia mają charakter wyłącznie pomocniczy.',
  },
  notFound: {
    metaTitle: 'Strona nie znaleziona | Eagami',
    metaDescription: 'Strona nie znaleziona.',
    eyebrow: '404',
    title: 'Strona nie znaleziona',
    lede: 'Strona, której szukasz, nie istnieje lub została przeniesiona.',
    cta: 'Wróć na stronę główną',
  },
  ui: {
    changelog: {
      title: 'Dziennik zmian',
      metaTitle: 'Dziennik zmian | Eagami UI',
      metaDescription: 'Historia wersji biblioteki komponentów Angular Eagami UI.',
      lede: (pkg, version, history) =>
        `Poniżej znajdziesz wszystkie istotne zmiany w bibliotece ${pkg} od wersji ${version}. Pełny zapis znajdziesz w ${history}.`,
      historyInline: 'pliku CHANGELOG.md na GitHubie',
      migrationGuide: 'Przewodnik migracji',
    },
    shell: {
      changelog: 'Dziennik zmian',
      sidebarLabel: 'Pasek boczny dokumentacji',
      menu: 'Menu dokumentacji',
      navLabel: 'Dokumentacja',
      overview: 'Przegląd',
      setup: 'Instalacja',
      designTokens: 'Tokeny designu',
      themeBuilder: 'Kreator motywu',
      icons: 'Ikony',
      i18n: 'Internacjonalizacja',
      accessibility: 'Dostępność',
      components: 'Komponenty',
    },
    index: {
      metaTitle: 'Eagami UI',
      metaDescription:
        'Lekka, dostępna biblioteka komponentów Angular oparta na niestandardowych właściwościach CSS.',
      title: 'Przegląd',
      ledeBefore: 'to lekka, dostępna biblioteka komponentów Angular.',
      ledeAfter:
        'Sensowne domyślne ustawienia od razu po instalacji, z w pełni konfigurowalnym designem, dopasowanym do każdej marki.',
      principlesHeading: 'Zasady projektowania',
      principles: [
        {
          title: 'Dostępne',
          body: 'Nawigacja klawiaturą, zarządzanie focusem, wsparcie czytników ekranu i obsługa zredukowanego ruchu są wbudowane w każdy komponent.',
        },
        {
          title: 'Lekkie',
          body: 'Każdy komponent importuje się niezależnie, a bundle zawiera tylko to, czego używasz.',
        },
        {
          title: 'Z motywami',
          body: 'W pełni konfigurowalne za pomocą tokenów designu, przy zachowaniu spójnego wyglądu na każdej stronie. Warianty jasny i ciemny dostarczane są razem i domyślnie podążają za preferencją systemu użytkownika.',
        },
        {
          title: 'Zlokalizowane',
          body: 'Wbudowane teksty komponentów dostępne są we wszystkich obsługiwanych językach.',
        },
        {
          title: 'Nowoczesne',
          body: 'Regularnie aktualizowane o najnowsze funkcje Angulara i nowoczesne standardy webowe.',
        },
        {
          title: 'Bez zamknięcia',
          body: 'Każdy komponent to czysty Angular i CSS bez żadnego uzależnienia od dostawcy, więc źródło można czytać, kopiować lub modyfikować jak każdy inny kod w projekcie.',
        },
      ],
      showcase: {
        button: 'Naciśnij mnie',
        toggle: 'Przełącz mnie',
        tick: 'Zaznacz mnie',
        tag: 'Etykieta',
        badge: 'Odznaka',
        tooltip: 'Dodatkowe informacje wyświetlane w podpowiedzi',
        exploreMore: '...odkryj więcej komponentów',
        list: 'Lista',
        grid: 'Siatka',
        table: 'Tabela',
        radioThis: 'To',
        radioThat: 'Tamto',
        option1: 'Opcja 1',
        option2: 'Opcja 2',
        option3: 'Opcja 3',
        toastButton: 'Przycisk naciśnięty',
        toastToggleOn: 'Przełącznik włączony',
        toastToggleOff: 'Przełącznik wyłączony',
        toastTickOn: 'Pole zaznaczone',
        toastTickOff: 'Pole odznaczone',
        ariaView: 'Widok demonstracyjny',
        ariaSlider: 'Suwak demonstracyjny',
        ariaRating: 'Ocena demonstracyjna',
        ariaLayout: 'Układ demonstracyjny',
        ariaColor: 'Kolor demonstracyjny',
        ariaSelect: 'Wybór demonstracyjny',
        ariaDate: 'Data demonstracyjna',
        ariaMultiSelect: 'Wybór wielokrotny demonstracyjny',
        msMusic: 'Muzyka',
        msTravel: 'Podróże',
        msFood: 'Jedzenie',
      },
      theme: {
        heading: 'Dostosuj do siebie',
        ledeBefore: '',
        ledeLink: 'Tokeny designu',
        ledeAfter:
          ' nadają każdemu projektowi Eagami odrębny charakter: konfigurowalne kolory, czcionki, odstępy, narożniki, cienie i ruch, wszystko zastosowane w całej witrynie lub aplikacji. Zmień kilka poniżej i zobacz, jak wpływają na komponenty.',
        brandColor: 'Kolor marki',
        radius: 'Promień zaokrąglenia',
        font: 'Czcionka',
        fontDefault: '(domyślnie)',
        reset: 'Resetuj',
      },
      comparison: {
        heading: 'Porównanie',
        lede: 'Decyzje, które kształtują codzienną pracę z biblioteką komponentów Angular, zestawione obok siebie.',
        featureColumn: 'Cecha',
        rows: [
          {
            feature: 'Model stylowania',
            eagami: 'Właściwości niestandardowe CSS',
            material: 'Sass i tokeny Material 3',
            primeng: 'Tokeny projektowe i presety motywów',
            spartan: 'Tailwind CSS, kopiowany do aplikacji',
          },
          {
            feature: 'Wbudowane tłumaczenia',
            eagami: '15 języków, przełączanych w czasie działania',
            material: 'Dostarczasz własne',
            primeng: 'Dostarczasz własne',
            spartan: 'Dostarczasz własne',
          },
          {
            feature: 'Wymaga frameworka CSS',
            eagami: 'Nie',
            material: 'Nie',
            primeng: 'Nie',
            spartan: 'Tailwind CSS',
          },
          {
            feature: 'Zależności poza Angularem',
            eagami: 'Brak',
            material: 'Angular CDK',
            primeng: 'Angular CDK i pakiety PrimeUIX',
            spartan: 'Angular CDK, Tailwind CSS i pakiety pomocnicze',
          },
        ],
      },
    },
    setup: {
      metaTitle: 'Instalacja | Eagami UI',
      metaDescription:
        'Zainstaluj @eagami/ui, podłącz globalny arkusz stylów oraz fonty i przeładuj karty otwarte podczas wdrożenia.',
      title: 'Instalacja',
      ngAddLabel: 'Zainstaluj i skonfiguruj wszystko jednym poleceniem:',
      manualLabel: 'Lub skonfiguruj ręcznie:',
      installLabel: 'Zainstaluj pakiet:',
      or: 'lub',
      stylesheetLabel: {
        before: 'Dodaj globalny arkusz stylów w',
        after: ':',
      },
      fontsLabel: {
        before: 'Załaduj fonty w',
        after: ':',
      },
      reloadLabel: {
        before: 'Zarejestruj przeładowanie kart otwartych podczas wdrożenia w',
        after: ':',
      },
      firstComponentHeading: 'Twój pierwszy komponent',
      formsHeading: 'Formularze',
      formsBody:
        'Komponenty formularzy działają z formularzami sygnałowymi, reaktywnymi i opartymi na szablonach. W formularzu sygnałowym oznaczenie pola wymaganego, stan wyłączenia, limity i komunikaty o błędach wynikają z pola.',
    },
    integrations: {
      heading: 'Poza Angularem',
      intro:
        'Tokeny designu Eagami są niezależne od frameworka. Skopiuj samodzielny przewodnik integracji do projektu spoza Angulara albo korzystaj bezpośrednio z maszynowo odczytywalnego eksportu tokenów.',
      reactLink: 'Przewodnik integracji z React',
      flutterLink: 'Przewodnik integracji z Flutter',
      tokensLink: 'Tokeny designu jako JSON',
    },
    themeBuilder: {
      metaTitle: 'Kreator motywu | Eagami UI',
      metaDescription:
        'Wygeneruj sprawdzoną pod kątem WCAG paletę dla trybu jasnego i ciemnego na podstawie kolorów marki, a następnie skopiuj konfigurację dostawcy lub CSS.',
      title: 'Kreator motywu',
      lede: 'Wybierz kolory swojej marki, a Eagami UI wyprowadzi pełną skalę 50–900 w przestrzeni OKLCH, sprawdzi jej kontrast WCAG w trybie jasnym i ciemnym oraz przekaże Ci gotową konfigurację <code>provideEagamiUi()</code>.',
      primaryLabel: 'Kolor podstawowy',
      secondaryLabel: 'Kolor dodatkowy',
      focusLabel: 'Kolor fokusu',
      focusHint: 'Opcjonalnie. Zostaw puste, aby fokus był w kolorze podstawowym.',
      contrastPass: 'Spełnia kontrast WCAG 2.2 AA w trybie jasnym i ciemnym',
      contrastFailIntro: 'Niektóre zestawienia nie osiągają progu kontrastu WCAG AA:',
      previewHeading: 'Podgląd',
      previewButton: 'Rozpocznij',
      previewSwitch: 'Powiadomienia',
      previewTimeline1: 'Konto',
      previewTimeline2: 'Profil',
      previewTimeline3: 'Gotowe',
      previewNavOverview: 'Przegląd',
      previewNavEvents: 'Wydarzenia',
      previewNavMembers: 'Członkowie',
      previewTitle: 'Witaj ponownie',
      previewBody: 'Tak w tym tygodniu rosła Twoja społeczność.',
      previewLink: 'Zobacz wszystkie raporty',
      previewChartTitle: 'Nowi członkowie',
      previewSeriesThisWeek: 'Ten tydzień',
      previewSeriesLastWeek: 'Poprzedni tydzień',
      previewDateLabel: 'Następne spotkanie',
      previewTimelineTitle: 'Pierwsze kroki',
      exportHeading: 'Eksport',
      exportConfigLabel: 'Konfiguracja Angulara',
      exportCssLabel: 'Zmienne CSS',
    },
    tokens: {
      metaTitle: 'Tokeny designu | Eagami UI',
      metaDescription:
        'Niestandardowe właściwości CSS dla kolorów, typografii, odstępów, elewacji, kształtu i ruchu.',
      title: 'Tokeny designu',
      lede: 'Tokeny designu to niestandardowe właściwości CSS, które napędzają każdy komponent biblioteki: kolory, typografia, odstępy, elewacja, kształt i ruch. Odwołuj się do tych tokenów we własnych stylach przez <code>var(--token-name)</code>, aby zachować spójność wizualną w całej aplikacji.',
      sections: {
        theming: 'Motywy',
        palette: 'Paleta marki',
        colors: 'Kolory',
        typography: 'Typografia',
        spacing: 'Odstępy',
        elevation: 'Elewacja',
        shape: 'Kształt',
        motion: 'Ruch',
      },
      themingRootBefore:
        'Każdy token designu Eagami można nadpisać, dzięki czemu biblioteka dopasowuje się do dowolnej marki. Nadpisz dowolny token na <code>:root</code>, aby zmienić motyw całej biblioteki:',
      themingScopedBefore:
        'Lub zawęź nadpisania do pojedynczych komponentów tam, gdzie to przydatne:',
      paletteIntro:
        'Przekaż jeden hex marki do <code>provideEagamiUi()</code>, a biblioteka wyprowadzi pełną skalę dziesięciu odcieni (50 do 900) w przestrzeni <a href="https://www.w3.org/TR/css-color-4/#ok-lab" target="_blank" rel="noopener noreferrer"><span>OKLCH</span></a>, utrzymując stały odcień i nasycenie przy zmianie jasności. Wyprowadzone odcienie zasilają każdy token <code>--color-brand-*</code> w trybie jasnym i ciemnym:',
      paletteOverrides:
        'Przypnij konkretne odcienie albo zmień, który wyprowadzony odcień obsługuje daną rolę semantyczną:',
      paletteFocus:
        'Obramowania fokusu mają kolor podstawowy. Gdy barwa marki kojarzy się z błędem lub ostrzeżeniem, nadaj fokusowi własny kolor:',
      paletteContrast:
        'Każda para roli marki (tekst na powierzchni, powierzchnia na tle) jest weryfikowana względem <a href="https://www.w3.org/TR/WCAG22/" target="_blank" rel="noopener noreferrer"><span>WCAG 2.2 Level AA</span></a> przy starcie aplikacji. Niezgodna kombinacja rzuca błąd przed załadowaniem aplikacji, więc problem z kontrastem koloru marki wychodzi na jaw przy boot, a nie na produkcji.',
      paletteBuilderIntro: 'Twórz i podglądaj paletę wizualnie w',
      paletteBuilderLink: 'kreatorze motywu',
      elevationDrop: 'Cienie rzucane',
      elevationRelief: 'Wypukłość i wgłębienie',
      elevationReliefBefore:
        '<code>--shadow-bevel</code> łączy wewnętrzne podświetlenie (góra) z wewnętrznym cieniem (dół), dzięki czemu powierzchnia wygląda na uniesioną. <code>--shadow-well</code> odwraca oświetlenie i daje efekt wgłębienia. Połącz z <code>--shadow-*</code>, aby dodać cień otoczenia: <code>box-shadow: var(--shadow-bevel), var(--shadow-sm);</code>',
      colorsPrimary: 'Główny',
      colorsSecondary: 'Drugorzędny',
      colorsNeutral: 'Neutralny',
      colorsSemantic: 'Semantyczny',
      typographyComposites: 'Style złożone',
      typographyCompositesBefore:
        'Tokeny złożone łączą rozmiar, grubość, interlinię (a czasem rodzinę) dla konkretnej roli. <code>--text-section-heading-*</code> to pierwszy złożony token, który ustawia rodzinę kroju; używaj go w tytułach <code>&lt;h2&gt;</code> sekcji na stronach dokumentacji i marketingu.',
      typographySectionHeadingSample: 'Tytuł sekcji w głosie marki',
      typographyFamilies: 'Rodziny',
      typographySizes: 'Rozmiary',
      typographyWeights: 'Grubości',
      motionSimulate: 'Symuluj',
      motionDurations: 'Czasy trwania',
      motionEasings: 'Krzywe',
      integrationsIntro:
        'Wszystkie powyższe tokeny designu są niezależne od frameworka. W projektach spoza Angulara wystarczy przekazać samodzielny przewodnik integracji swojemu agentowi AI albo pozwolić mu korzystać bezpośrednio z maszynowo odczytywalnego eksportu tokenów.',
    },
    icons: {
      metaTitle: 'Ikony | Eagami UI',
      metaDescription: 'Zestaw ikon dołączony do @eagami/ui.',
      title: 'Ikony',
      lede: 'Samodzielne komponenty Angular, które dziedziczą kolor i skalują się wraz z <code>font-size</code>, dzięki czemu renderują się w dowolnym rozmiarze. Większość pochodzi z <a href="https://feathericons.com/" target="_blank" rel="noopener noreferrer"><span>Feather Icons</span></a> autorstwa <a href="https://github.com/colebemis" target="_blank" rel="noopener noreferrer"><span>Cole’a Bemisa</span></a> i używana jest na <a href="https://github.com/feathericons/feather/blob/master/LICENSE" target="_blank" rel="noopener noreferrer"><span>licencji MIT</span></a>; pozostałe to oryginalne ikony Eagami UI. Ikony Feather mogą być również rysowane z cieńszymi lub grubszymi liniami. Kliknij ikonę, aby skopiować jej selektor.',
      filterLabel: 'Filtruj ikony',
      filterPlaceholder: 'Szukaj ikon',
      filterClearLabel: 'Wyczyść wyszukiwanie',
      categoryFeather: 'Feather',
      categoryEagami: 'Eagami UI',
      categoryBrand: 'Marka',
      countAll: count => `${count} ikon`,
      countFiltered: (shown, total) => `${shown} z ${total} ikon`,
      noResults: 'Żadna ikona nie pasuje do wyszukiwania',
      brandTitle: 'Ikony marek',
      brandIntro:
        'Ikony marek na poniższej liście przedstawiają znaki towarowe podmiotów trzecich i udostępnione są wyłącznie do użytku nominatywnego, to znaczy do identyfikacji marki, którą reprezentują w interfejsie (przycisk „Zaloguj się przez Google”, link „Udostępnij na Facebooku” itp.). Nie są licencjonowane do ogólnego użytku dekoracyjnego. Konsumenci są odpowiedzialni za przestrzeganie wytycznych każdej marki:',
      brandLinks: {
        brandAssets: 'Zasoby marki',
        brandCenter: 'Centrum marki',
        brandGuidelines: 'Wytyczne marki',
        brandResources: 'Materiały marki',
        brandToolkit: 'Zestaw narzędzi marki',
        brandingGuidelines: 'Wytyczne dotyczące brandingu',
        cncfBrandGuidelines: 'Wytyczne marki CNCF',
        designGuidelines: 'Wytyczne projektowe',
        logoAndBrandAssets: 'Logo i zasoby marki',
        logoAndUsage: 'Logo i zasady użycia',
        logoCenter: 'Centrum logo',
        logosAndGraphics: 'Logotypy i grafiki',
        logosAndUsage: 'Logotypy i zasady użycia',
        logosAndUsagePolicy: 'Zasady używania logotypów',
        mediaKit: 'Pakiet medialny',
        mediaResources: 'Materiały dla mediów',
        pressKit: 'Materiały prasowe',
        signInBrandingGuidelines: 'Wytyczne brandingu przycisku logowania',
        trademarkAndBrandGuidelines: 'Wytyczne dotyczące znaków towarowych i marki',
        website: 'Strona internetowa',
      },
    },
    i18n: {
      metaTitle: 'Internacjonalizacja | Eagami UI',
      metaDescription:
        'Wbudowane teksty komponentów w 15 językach, z przełączaniem w czasie wykonywania i nadpisaniami pojedynczych ciągów.',
      title: 'Internacjonalizacja',
      lede: 'Każdy wbudowany ciąg (etykiety ARIA, podpowiedzi, stany puste, kontrolki kalendarza) dostarczany jest w 15 językach. Ustaw jeden dla całej aplikacji, zmieniaj w czasie wykonywania lub nadpisuj pojedyncze ciągi.',
      supportedHeading: 'Obsługiwane języki',
      quickSetupHeading: 'Szybka konfiguracja',
      quickSetupBefore:
        'Dodaj <code>provideEagamiUi()</code> do konfiguracji aplikacji i zarejestruj używane języki przez <code>locales</code>. Angielski jest zawsze wbudowany, a do paczki trafiają tylko języki, które zarejestrujesz.',
      lazyHeading: 'Leniwe ładowanie',
      lazyBefore:
        'Zarejestruj <code>localeLoaders</code> zamiast <code>locales</code>: język jest pobierany przy pierwszej aktywacji i nie trafia do początkowej paczki. Skieruj każdy loader na moduł reeksportujący pojedynczy pakiet językowy, a gdy przełączenie ma być natychmiastowe, załaduj go wcześniej przez <code>loadLocale()</code>.',
      liveDemoHeading: 'Demo na żywo',
      liveDemoIntro:
        'Wybierz język i obserwuj, jak poniższe komponenty przyjmują pasujące ciągi i formatowanie dat.',
      runtimeSwitchHeading: 'Przełączanie w czasie wykonywania',
      runtimeSwitchBefore:
        'Wstrzyknij <code>EagamiI18nService</code> i wywołaj <code>setLocale()</code>. Aktywny język jest sygnałem, więc każdy komponent renderuje się ponownie z nowymi ciągami bez odświeżenia.',
      perStringHeading: 'Nadpisania pojedynczych ciągów',
      perStringBefore:
        'Przekaż obiekt <code>messages</code> razem z językiem, aby zamienić pojedyncze ciągi. Wszystko, co pominiesz, wraca do wartości domyślnych dla danego języka.',
      perStringAfter:
        'Większość komponentów udostępnia również indywidualne wejścia komunikatów (np. <code>placeholder</code> w <code>&lt;ea-dropdown&gt;</code>) do jednorazowych nadpisań w miejscu wywołania.',
      frenchSpacingHeading: 'Pomocnik francuskich odstępów',
      frenchSpacingBody:
        'Typografia francuska wymaga wąskiej, niełamliwej spacji przed <code>? ! : ; »</code> oraz po <code>«</code>. Wyeksportowany pomocnik <code>frenchSpacing()</code> konwertuje zwykłe spacje we własnych francuskich ciągach (biblioteka obsługuje swoje wbudowane francuskie komunikaty wewnętrznie).',
      demoLocaleLabel: 'Język',
      demoDirectionLabel: 'Kierunek',
    },
    accessibility: {
      metaTitle: 'Dostępność | Eagami UI',
      metaDescription:
        'Zgodność z WCAG 2.2 AA, pełna obsługa klawiatury i komponenty przyjazne czytnikom ekranu, weryfikowane przy każdym wydaniu.',
      title: 'Dostępność',
      lede: 'Każdy komponent jest budowany zgodnie z wiodącymi standardami dostępności w sieci: poprawna semantyka, pełna obsługa klawiatury, zarządzanie fokusem i komunikaty czytników ekranu działają od razu, bez dodatkowej konfiguracji.',
      conformanceHeading: 'Zgodność',
      conformanceBody:
        'Biblioteka jest zgodna z <a href="https://www.w3.org/TR/WCAG22/" target="_blank" rel="noopener">WCAG 2.2 Level AA</a>, standardem, który musi spełniać większość organizacji, i stosuje oficjalne wytyczne W3C dla każdego rodzaju formantu, od okien dialogowych i menu po suwaki i selektory dat. Komunikaty czytników ekranu są dostarczane we wszystkich obsługiwanych językach, więc technologie wspomagające zawsze mówią językiem użytkownika.',
      builtInHeading: 'Dostępność wbudowana',
      builtInItems: [
        {
          title: 'Semantyka',
          body: 'Natywne elementy tam, gdzie to możliwe, jawne role, stany i właściwości ARIA tam, gdzie nie. Stany takie jak expanded, selected, checked, invalid i busy są zawsze udostępniane programowo, nigdy wyłącznie przez stylowanie.',
        },
        {
          title: 'Obsługa klawiatury',
          body: 'Kompletne wzorce klawiaturowe APG: przechodzący tabindex, nawigacja strzałkami, Home i End, Escape do zamykania oraz Enter lub spacja do aktywacji, z obsługą strzałek uwzględniającą RTL.',
        },
        {
          title: 'Zarządzanie fokusem',
          body: 'Okna modalne i selektory przechwytują fokus, gdy są otwarte, i zwracają go do elementu wyzwalającego po zamknięciu. Wskaźniki fokusu są zawsze widoczne i nigdy nie są wyłączane.',
        },
        {
          title: 'Komunikaty czytników ekranu',
          body: 'Toasty, alerty, błędy walidacji i asynchroniczne zmiany stanu są ogłaszane przez regiony na żywo z odpowiednim poziomem uprzejmości.',
        },
        {
          title: 'Zredukowany ruch',
          body: 'Animacje respektują zapytanie o media prefers-reduced-motion w całej bibliotece.',
        },
        {
          title: 'Kontrast',
          body: 'Domyślne motywy jasny i ciemny spełniają wymagania kontrastu WCAG, a narzędzia motywów oznaczają kombinacje spadające poniżej AA.',
        },
      ],
      labelsHeading: 'Dostępne nazwy',
      labelsBefore:
        'Komponenty renderujące tekst etykietują się same. Wszystko, co składa się tylko z ikony lub grafiki, udostępnia wejście <code>aria-label</code> (ze zlokalizowanymi wartościami domyślnymi dla wbudowanych kontrolek, takich jak przyciski czyszczenia, zamykania i odrzucania), a pola formularzy automatycznie wiążą <code>label</code>, podpowiedzi i komunikaty błędów z formantem przez <code>aria-describedby</code>.',
      labelsAfter:
        'Podaj <code>label</code> lub <code>aria-label</code> dla formantów bez widocznego tekstu, a komponent zajmie się resztą: nazwy, podpowiedzi i komunikaty błędów pozostają automatycznie powiązane.',
      testingHeading: 'Weryfikowane przy każdym wydaniu',
      testingBody:
        'Każdy komponent jest sprawdzany pod kątem branżowych reguł dostępności przy każdej zmianie, a wydanie ukazuje się tylko wtedy, gdy wszystkie kontrole przechodzą pomyślnie, więc dostępność, którą tu widzisz, utrzymuje się w miarę rozwoju biblioteki.',
    },
    component: {
      metaTitle: name => `Komponent ${name} | Eagami UI`,
      metaDescription: name =>
        `Komponent Angular ${name}: demo na żywo, dokumentacja API i tworzenie motywów za pomocą zmiennych CSS.`,
      names: {
        accordion: 'Akordeon',
        alert: 'Alert',
        autocomplete: 'Autouzupełnianie',
        avatar: 'Awatar',
        'avatar-editor': 'Edytor awatara',
        'avatar-group': 'Grupa awatarów',
        badge: 'Plakietka',
        'bar-chart': 'Wykres słupkowy',
        breadcrumbs: 'Okruszki',
        button: 'Przycisk',
        calendar: 'Kalendarz',
        'candlestick-chart': 'Wykres świecowy',
        card: 'Karta',
        carousel: 'Karuzela',
        checkbox: 'Pole wyboru',
        'code-input': 'Pole kodu',
        'color-picker': 'Selektor koloru',
        'command-palette': 'Paleta poleceń',
        'copy-button': 'Przycisk kopiowania',
        'data-table': 'Tabela danych',
        'date-picker': 'Selektor daty',
        'date-time-picker': 'Selektor daty i godziny',
        dialog: 'Okno dialogowe',
        divider: 'Separator',
        drawer: 'Szuflada',
        dropdown: 'Lista rozwijana',
        'eagami-wordmark': 'Logotyp Eagami',
        'empty-state': 'Stan pusty',
        'file-uploader': 'Przesyłanie plików',
        'form-field': 'Pole formularza',
        gauge: 'Wskaźnik',
        heatmap: 'Mapa cieplna',
        input: 'Pole tekstowe',
        lightbox: 'Przeglądarka zdjęć',
        'line-chart': 'Wykres liniowy',
        menu: 'Menu',
        'multi-select': 'Wielokrotny wybór',
        'number-input': 'Pole liczbowe',
        paginator: 'Paginacja',
        'pie-chart': 'Wykres kołowy',
        popover: 'Popover',
        'progress-bar': 'Pasek postępu',
        radio: 'Przycisk opcji',
        'range-slider': 'Suwak zakresu',
        rating: 'Ocena',
        'scatter-chart': 'Wykres punktowy',
        segmented: 'Kontrolka segmentowa',
        skeleton: 'Szkielet',
        slider: 'Suwak',
        'sortable-list': 'Lista do porządkowania',
        sparkline: 'Wykres sparkline',
        spinner: 'Wskaźnik ładowania',
        splitter: 'Podział paneli',
        stat: 'Statystyka',
        stepper: 'Kroki',
        switch: 'Przełącznik',
        'table-of-contents': 'Spis treści',
        tabs: 'Karty',
        tag: 'Tag',
        'tag-input': 'Pole tagów',
        textarea: 'Obszar tekstowy',
        'time-picker': 'Selektor godziny',
        timeline: 'Oś czasu',
        toast: 'Powiadomienie toast',
        'toggle-chip': 'Przełączany chip',
        tooltip: 'Podpowiedź',
        'transfer-list': 'Lista transferowa',
        tree: 'Drzewo',
        treemap: 'Mapa drzewa',
        'virtual-list': 'Lista wirtualna',
        'waterfall-chart': 'Wykres kaskadowy',
      },
      demoHeading: 'Demo',
      notFoundTitle: 'Nie znaleziono komponentu',
      notFoundBody: 'Wybierz komponent z paska bocznego lub',
      notFoundLink: 'wróć do wprowadzenia',
      sectionHeadings: {
        basic: 'podstawowy',
        variants: 'warianty',
        sizes: 'rozmiary',
        states: 'stany',
        disabled: 'wyłączony',
        dismissible: 'zamykalny',
        clearable: 'z czyszczeniem',
        hintAndError: 'wskazówka i błąd',
        withHint: 'ze wskazówką',
        withError: 'z błędem',
        withLabel: 'z etykietą',
        withIcons: 'z ikonami',
        withFooter: 'ze stopką',
        withPaginator: 'z paginatorem',
        withDisabledItem: 'z wyłączonym elementem',
        withDisabledTab: 'z wyłączoną kartą',
        required: 'wymagane',
        requiredWithHint: 'wymagane ze wskazówką',
        horizontal: 'poziomo',
        vertical: 'pionowo',
        single: 'pojedynczy',
        multi: 'wielokrotny',
        circle: 'koło',
        square: 'kwadrat',
        shapes: 'kształty',
        shapesAndFallbacks: 'kształty i wartości zapasowe',
        chevronSeparator: 'separator chevron',
        slashSeparator: 'separator ukośnik',
        twoLevels: 'dwa poziomy',
        fourDigitPin: '4-cyfrowy PIN',
        defaultHeading: 'domyślny',
        stripedAndBordered: 'paski i obramowanie',
        compactDensity: 'gęstość kompaktowa',
        tinyList: 'mała lista',
        stickyHeader: 'przyklejony nagłówek',
        emptyState: 'stan pusty',
        formatVariants: 'warianty formatu',
        minMax: 'min i maks',
        positions: 'pozycje',
        trigger: 'wyzwalacz',
        alignLeft: 'wyrównany do lewej',
        alignCenter: 'wyrównany do środka',
        manyPages: 'wiele stron',
        minimal: 'minimalny',
        indeterminate: 'nieokreślony',
        noResize: 'bez zmiany rozmiaru',
        resizing: 'zmiana rozmiaru',
        disabledAndReadonly: 'wyłączony i tylko do odczytu',
        password: 'hasło',
        autocompleteSection: 'autouzupełnianie',
        twoOptions: 'dwie opcje',
        fullWidth: 'pełna szerokość',
        minLengthMaxResults: 'min. długość i maks. wyników',
        removable: 'usuwalny',
        minMaxLabels: 'etykiety min/maks',
        underline: 'podkreślenie',
        filled: 'wypełnione',
        rect: 'prostokąt',
        inlineLayout: 'układ wbudowany',
        noResults: 'brak wyników',
        titleOnly: 'tylko tytuł',
        iconTrigger: 'wyzwalacz ikoną',
        placements: 'umiejscowienia',
        canvasSizes: 'rozmiary płótna',
        cappedChipCount: 'ograniczona liczba chipów',
        customIcon: 'niestandardowa ikona',
        customIconAndColor: 'niestandardowa ikona i kolor',
        customLabel: 'etykieta niestandardowa',
        halfSteps: 'półkroki',
        customSize: 'rozmiar niestandardowy',
        linearFlow: 'przepływ liniowy',
        manyLevels: 'wiele poziomów',
        notAnimated: 'bez animacji',
        numberOfStars: 'liczba gwiazdek',
        minimumOne: 'minimum 1 gwiazdka',
        outputFormats: 'formaty wyjściowe',
        quarterHourSteps: 'kwadransowe kroki',
        readonly: 'tylko do odczytu',
        singleFile: 'pojedynczy plik',
        stepped: 'krokowo',
        sundayStart: 'tydzień zaczyna się w niedzielę',
        twelveHourFormat: 'format 12-godzinny',
        twoActions: 'dwie akcje',
        withCompletedSteps: 'z ukończonymi krokami',
        withConstraints: 'z ograniczeniami',
        withInitialValue: 'z wartością początkową',
        withMaxlength: 'z maksymalną długością',
        withMaxHeight: 'z maksymalną wysokością',
        withMinMaxLabels: 'z etykietami min/maks',
        withOptionalStep: 'z opcjonalnym krokiem',
        withSeconds: 'z sekundami',
        withSelection: 'z zaznaczeniem',
        withoutAlpha: 'bez kanału alfa',
        withoutSearch: 'bez wyszukiwania',
        withoutSelectAll: 'bez „zaznacz wszystko”',
        wrapping: 'zawijanie',
      },
      common: {
        small: 'Mały',
        medium: 'Średni',
        large: 'Duży',
        cancel: 'Anuluj',
        save: 'Zapisz',
        close: 'Zamknij',
        confirm: 'Potwierdź',
        rightClickHere: 'Kliknij tutaj prawym przyciskiem',
        disabled: 'Wyłączony',
        defaultLabel: 'Domyślny',
        successLabel: 'Sukces',
        warningLabel: 'Ostrzeżenie',
        errorLabel: 'Błąd',
        infoLabel: 'Informacja',
        heading: 'Nagłówek',
        content: 'Treść',
        icon: 'Ikona',
        time: 'Godzina',
        current: 'Bieżący',
        emphasized: 'Wyróżniony',
        shortcut: 'Skrót',
        group: 'Grupa',
        optionLabel: 'Etykieta opcji',
        segmentText: 'Tekst segmentu',
        addItem: 'Dodaj element',
        deleteItem: 'Usuń element',
        addOption: 'Dodaj opcję',
        deleteOption: 'Usuń opcję',
        addCommand: 'Dodaj polecenie',
        deleteCommand: 'Usuń polecenie',
        addSegment: 'Dodaj segment',
        deleteSegment: 'Usuń segment',
        description: 'Opis',
        label: 'Etykieta',
        addRow: 'Dodaj wiersz',
        deleteRow: 'Usuń wiersz',
        addColumn: 'Dodaj kolumnę',
        deleteColumn: 'Usuń kolumnę',
        addSeries: 'Dodaj serię',
        deleteSeries: 'Usuń serię',
        columnLabel: 'Etykieta kolumny',
        rowLabel: 'Etykieta wiersza',
        link: 'Link',
        completed: 'Ukończony',
        count: 'Liczba',
        errorMsg: 'Komunikat o błędzie',
        sortable: 'Sortowalna',
        newItem: 'Nowy element',
        addInside: 'Dodaj element wewnątrz',
        series: 'Serie',
        seriesName: 'Nazwa serii',
        data: 'Dane',
        typedHint: 'Podpowiedź w polu',
        value: 'Wartość',
        variant: 'Wariant',
        optional: 'Opcjonalne',
        alignment: 'Wyrównanie',
        initials: 'Inicjały',
        altText: 'Tekst alternatywny',
        imageSource: 'Źródło obrazu',
        saveAs: format => `Zapisz jako ${format}`,
      },
      demos: {
        splitter: {
          foldersLabel: 'Foldery',
          messagesLabel: 'Wiadomości',
          readingLabel: 'Podgląd',
          foldersText: 'Odebrane, szkice i wysłane',
          messagesText: 'Piknik w niedzielę',
          readingText: 'Spotkamy się w południe nad jeziorem? Przyniosę chleb i ser.',
          minField: 'Najmniejszy rozmiar (%)',
          collapsibleField: 'Można zamknąć',
        },
        tableOfContents: {
          article: 'Weekend na wyspie',
          travel: 'Jak dotrzeć',
          ferry: 'Promem',
          bicycle: 'Rowerem',
          sights: 'Co zobaczyć',
          food: 'Gdzie zjeść',
          paragraph:
            'Pierwszy prom odpływa o ósmej, a rejs trwa godzinę, z mewami przez całą drogę. Weź sweter, bo wieje mocniej, niż się wydaje, i coś do czytania.',
          levelField: 'Poziom',
        },
        sortableList: {
          plants: 'Podlać rośliny',
          dog: 'Wyprowadzić psa',
          breakfast: 'Zrobić śniadanie',
          letters: 'Odpisać na listy',
          chapter: 'Przeczytać rozdział',
        },
        tree: { onDemand: 'Wczytywane na żądanie' },
        tagInput: {
          tomatoes: 'Pomidory',
          basil: 'Bazylia',
          garlic: 'Czosnek',
          mozzarella: 'Mozzarella',
          oliveOil: 'Oliwa z oliwek',
          oregano: 'Oregano',
          suggestions: 'Podpowiedzi',
          tooShort: (tag, min) => `Mniej niż ${min} zn.: ${tag}`,
        },
        lightbox: {
          thumbnailField: 'Źródło miniatury',
          captionField: 'Podpis',
          lighthouseAlt: 'Kamienna latarnia morska pod zachmurzonym niebem',
          shedAlt: 'Zielony rower oparty o drewnianą szopę',
          raspberriesAlt: 'Maliny na drewnianej półce',
          villageAlt: 'Białe domy na zboczu nad morzem',
          blossomAlt: 'Różowe kwiaty na gałęzi',
          harvestAlt: 'Traktor ciągnie bele siana przez pole',
          lighthouseCaption: 'Latarnia morska',
          shedCaption: 'Szopa w ogrodzie',
          raspberriesCaption: 'Maliny',
          villageCaption: 'Wioska na wyspie',
          blossomCaption: 'Wiosenne kwiaty',
          harvestCaption: 'Żniwa',
        },
        calendar: {
          marksLabel: 'Oznaczone dni',
          dateLabel: 'Data',
          bookClub: 'Klub książki',
          market: 'Targ rolny',
          openMic: 'Wieczór otwartej sceny',
        },
        carousel: {
          lakeTitle: 'Widok na jezioro',
          lakeText: 'Spokojna woda i długa, płaska ścieżka wzdłuż brzegu.',
          riverTitle: 'Zakole rzeki',
          riverText: 'Idź za wodą pod drzewami.',
          ridgeTitle: 'Górska grań',
          ridgeText: 'Strome podejście z całą doliną w dole.',
          waterfallTitle: 'Ukryty wodospad',
          waterfallText: 'Krótka wspinaczka do chłodnej, zielonej sadzawki.',
          coastTitle: 'Skaliste wybrzeże',
          coastText: 'Morskie powietrze i mewy przez całą drogę.',
        },
        accordion: {
          whatLabel: 'Czym jest @eagami/ui?',
          whatBody:
            'Lekka, dostępna biblioteka komponentów Angular oparta na niestandardowych właściwościach CSS.',
          installLabel: 'Jak ją zainstalować?',
          installBody:
            'Uruchom pnpm add @eagami/ui, a następnie dodaj globalny arkusz stylów do swojego angular.json.',
          themeLabel: 'Czy mogę dostosować motyw?',
          themeBody:
            'Tak, nadpisz dowolną niestandardową właściwość CSS na :root lub zawęź nadpisania do pojedynczych komponentów.',
          sectionOneLabel: 'Sekcja pierwsza',
          sectionOneBody:
            'W trybie wielokrotnym może być otwartych wiele sekcji jednocześnie.',
          sectionTwoLabel: 'Sekcja druga',
          sectionTwoBody: 'Treść drugiej sekcji.',
          disabledSectionLabel: 'Sekcja wyłączona',
          disabledSectionBody: 'Ta treść jest niedostępna.',
          newSectionHeading: 'Nowa sekcja',
          newSectionContent: 'Nowa treść',
          newBadge: 'Nowe',
          expanded: 'Rozwinięty',
        },
        alert: {
          defaultText: 'To jest domyślny alert',
          successText: 'Zmiany zostały zapisane',
          warningText: 'Twój okres próbny wygasa za 3 dni',
          errorText: 'Coś poszło nie tak, spróbuj ponownie',
          infoText: 'Dostępna jest nowa wersja',
          dismissibleText: 'Ten alert można zamknąć',
          tooltipSuppressed:
            'Podpowiedzi są wyłączone na urządzeniach dotykowych, aby uniknąć przyklejonego stanu hover. Otwórz tę sekcję na urządzeniu z myszą, aby zobaczyć demonstracje w działaniu.',
          message: 'To jest komunikat alertu.',
        },
        autocomplete: {
          startTyping: 'Zacznij wpisywać…',
          hintText: 'Zacznij wpisywać, aby zobaczyć dopasowania',
          errorText: 'Wybierz rasę psa',
          breedPlaceholder: 'Rasa psa…',
          minMaxLabel: 'Min. 2 znaki, maks. 3 wyniki',
          minMaxPlaceholder: 'Wpisz co najmniej 2 znaki…',
          goldenRetriever: 'Golden retriever',
          goldenRetrieverDescription: 'Łagodny dla dzieci',
          germanShepherd: 'Owczarek niemiecki',
          beagle: 'Beagle',
          beagleDescription: 'Podąża za każdym tropem',
          poodle: 'Pudel',
          boxer: 'Bokser',
          dachshund: 'Jamnik',
          newBreed: 'Nowa rasa',
        },
        avatarEditor: {
          result: 'Wynik:',
        },
        badge: {
          successText: 'Aktywny',
          warningText: 'Oczekujący',
          newText: 'Nowy',
        },
        button: {
          primary: 'Główny',
          secondary: 'Drugorzędny',
          ghost: 'Duch',
          danger: 'Niebezpieczny',
          toggleLoading: 'Przełącz ładowanie',
          fullWidth: 'Pełna szerokość',
          clickedToast: 'Przycisk naciśnięty!',
        },
        card: {
          elevatedHeader: 'Wyniesiona',
          elevatedBody: 'Karta z cieniem.',
          outlinedHeader: 'Z obramowaniem',
          outlinedBody: 'Karta z obramowaniem.',
          filledHeader: 'Wypełniona',
          filledBody: 'Karta z subtelnym tłem.',
          cardWithFooterBody: 'Ta karta ma nagłówek, treść i stopkę z akcjami.',
        },
        checkbox: {
          acceptTermsAndConditions: 'Zaakceptuj regulamin i warunki',
          disabledChecked: 'Wyłączony zaznaczony',
          indeterminate: 'Nieokreślony',
          iAgreeToTerms: 'Akceptuję warunki',
          subscribeToUpdates: 'Subskrybuj aktualizacje',
          subscribeHint: 'Co miesiąc wysyłany jest skrót, bez spamu',
          acceptTermsLabel: 'Zaakceptuj warunki',
          acceptTermsError: 'Aby kontynuować, należy zaakceptować warunki',
        },
        codeInput: {
          verificationCodeLabel: 'Kod weryfikacyjny',
          verificationCodeHint: 'Sprawdź swoją skrzynkę, aby znaleźć 6-cyfrowy kod',
          verificationCodeError: 'Nieprawidłowy kod weryfikacyjny',
          pinLabel: 'PIN',
          pinHint: 'Wprowadź swój 4-cyfrowy PIN',
        },
        colorPicker: {
          brandLabel: 'Kolor marki',
          hintBrandColor: 'Używany jako główny kolor marki',
          errorRequired: 'To pole jest wymagane',
          hexLabel: 'Format HEX',
          rgbLabel: 'Format RGB',
          hslLabel: 'Format HSL',
          noAlphaHeading: 'Tylko nieprzezroczyste',
          opaqueOnlyLabel: 'Kolor pełny',
        },
        dataTable: {
          pinField: 'Przypnij',
          footerField: 'Stopka',
          footerTotal: value => `Suma: ${value}`,
          footerAverage: value => `Średnia: ${value}`,
          tableColumnId: 'ID',
          tableColumnFirstName: 'Imię',
          tableColumnLastName: 'Nazwisko',
          tableColumnAdmin: 'Administrator',
          tableColumnPosts: 'Posty',
          rowMenuHint: 'Kliknij wiersz prawym przyciskiem, aby zobaczyć jego akcje.',
          rowMenuLabel: 'Akcje wiersza',
          rowMenuView: 'Pokaż szczegóły',
          rowMenuDelete: 'Usuń',
          rowMenuToast: (action, name) => `Wybrano „${action}” dla: ${name}.`,
        },
        datePicker: {
          shortcuts: 'Skróty',
          shortcut: 'Skrót',
          appointmentLabel: 'Spotkanie',
          pickDatePlaceholder: 'Wybierz datę…',
          hintAnyFutureDate: 'Wybierz dowolną przyszłą datę',
          errorRequired: 'To pole jest wymagane',
          shortLabel: 'Krótki',
          mediumLabel: 'Średni',
          longLabel: 'Długi',
          withinNextWeeksLabel: 'W ciągu najbliższych 3 tygodni',
          withinNextWeeksHint: '±1 tydzień / +3 tygodnie od dziś',
        },
        dialog: {
          openButton: 'Otwórz okno',
          title: 'Tytuł okna',
          body: 'To jest treść okna dialogowego. Obsługuje dowolną zawartość, w tym formularze, tekst i inne komponenty.',
          pressedToast: label => `Naciśnięto „${label}”.`,
          answeredToast: answer => `confirm() zwróciło ${answer}.`,
          dismissedToast: 'Okno zamknięto bez wyboru.',
        },
        divider: {
          orLabel: 'lub',
          sectionLabel: 'Sekcja',
          leftLabel: 'Lewo',
          rightLabel: 'Prawo',
        },
        drawer: {
          openButton: 'Otwórz szufladę',
          rightButton: 'Prawy',
          leftButton: 'Lewy',
          topButton: 'Górny',
          bottomButton: 'Dolny',
          rightTitle: 'Panel prawy',
          rightBody: 'Wysuwa się od prawej krawędzi, przydatny do paneli szczegółów.',
          leftTitle: 'Panel lewy',
          leftBody: 'Wysuwa się od lewej, przydatny do menu nawigacyjnych.',
          topTitle: 'Panel górny',
          topBody: 'Opada z góry, przydatny do powiadomień.',
          bottomTitle: 'Panel dolny',
          bottomBody:
            'Podnosi się od dołu, popularny na urządzeniach mobilnych do arkuszy akcji.',
        },
        dropdown: {
          fruitLabel: 'Owoc',
          fruitPlaceholder: 'Wybierz owoc…',
          hintFavourite: 'Wybierz swój ulubiony',
          errorRequired: 'To pole jest wymagane',
          selectPlaceholder: 'Wybierz…',
        },
        emptyState: {
          noItemsTitle: 'Jeszcze nic tu nie ma',
          noItemsDescription: 'Zacznij od stworzenia swojego pierwszego elementu.',
          createItem: 'Utwórz element',
          noResultsTitle: 'Nie znaleziono wyników',
          noResultsDescription:
            'Spróbuj zmienić wyszukiwanie lub filtr, aby znaleźć to, czego szukasz.',
          clearFilters: 'Wyczyść filtry',
          nothingHereTitle: 'Nic tu nie ma',
        },
        fileUploader: {
          attachmentsLabel: 'Załączniki',
          imagesLabel: 'Prześlij obrazy',
          imagesHint: 'PNG lub JPEG, do 2 MB każdy, maks. 4 pliki',
          resumeLabel: 'Prześlij CV',
          customIconLabel: 'Załącz pliki',
          withHintHint: 'Do 10 MB na plik',
          withErrorText: 'Wymagany jest co najmniej jeden obraz',
        },
        formField: {
          emailPlaceholder: 'you@example.com',
        },
        input: {
          defaultLabel: 'Domyślny',
          enterTextPlaceholder: 'Wprowadź tekst…',
          hintGuidance: 'Pomocne wskazówki znajdują się tutaj',
          errorRequired: 'To pole jest wymagane',
          readonlyLabel: 'Tylko do odczytu',
          readonlyValue: 'Wartość tylko do odczytu',
          passwordLabel: 'Hasło',
          passwordPlaceholder: 'Wprowadź swoje hasło…',
          passwordNoToggleLabel: 'Hasło (przełącznik ukryty)',
          passwordNoTogglePlaceholder: 'Brak przełącznika widoczności',
          emailLabel: 'E-mail',
          emailPlaceholder: 'ty@przyklad.com',
        },
        menu: {
          share: 'Udostępnij',
          copyLink: 'Kopiuj link',
          email: 'E-mail',
          submenuField: 'Podmenu w',
          openButton: 'Otwórz menu',
          edit: 'Edytuj',
          duplicate: 'Duplikuj',
          archive: 'Archiwizuj',
          delete: 'Usuń',
          file: 'Plik',
          moreOptionsLabel: 'Więcej opcji',
          view: 'Zobacz',
          rename: 'Zmień nazwę',
          newItem: 'Nowy',
          open: 'Otwórz',
          saveUnavailable: 'Zapisz (niedostępne)',
          saveAs: 'Zapisz jako',
          chosenToast: item => `Wybrano „${item}”.`,
          sortBy: 'Sortuj według',
          sortName: 'Nazwa',
          sortDate: 'Data modyfikacji',
          sortSize: 'Rozmiar',
          showHidden: 'Pokaż ukryte pliki',
          typeField: 'Typ',
          checkedField: 'Zaznaczone',
          separatorField: 'Separator po',
        },
        popover: {
          openLabel: 'Otwórz popover',
          basicContent:
            'Pływająca powierzchnia zakotwiczona w swoim wyzwalaczu. Użyj jej jako elementu bazowego dla menu, list rozwijanych i niestandardowych nakładek.',
          placementTopLabel: 'top',
          placementTopStartLabel: 'top-start',
          placementTopEndLabel: 'top-end',
          placementBottomLabel: 'bottom',
          placementBottomStartLabel: 'bottom-start',
          placementBottomEndLabel: 'bottom-end',
          placementLeftLabel: 'left',
          placementRightLabel: 'right',
          placementTopContent: 'Wyśrodkowana nad wyzwalaczem',
          placementTopStartContent: 'Nad wyzwalaczem, wyrównana do jego lewej krawędzi',
          placementTopEndContent: 'Nad wyzwalaczem, wyrównana do jego prawej krawędzi',
          placementBottomContent: 'Wyśrodkowana pod wyzwalaczem',
          placementBottomStartContent:
            'Pod wyzwalaczem, wyrównana do jego lewej krawędzi',
          placementBottomEndContent: 'Pod wyzwalaczem, wyrównana do jego prawej krawędzi',
          placementLeftContent: 'Wyśrodkowana na lewo od wyzwalacza',
          placementRightContent: 'Wyśrodkowana na prawo od wyzwalacza',
        },
        progressBar: {
          processing: 'Przetwarzanie…',
        },
        radio: {
          appleLabel: 'Jabłko',
          bananaLabel: 'Banan',
          cherryLabel: 'Wiśnia',
          optionALabel: 'Opcja A',
          optionBLabel: 'Opcja B',
          subscriptionPlanLabel: 'Plan subskrypcji',
          freeLabel: 'Darmowy',
          proLabel: 'Pro',
          enterpriseLabel: 'Korporacyjny',
          deliverySpeedLabel: 'Szybkość dostawy',
          deliverySpeedHint: 'Wybierz, jak szybko ma dotrzeć',
          standardLabel: 'Standard',
          expressLabel: 'Ekspres',
          accountTypeLabel: 'Typ konta',
          accountTypeError: 'Wybierz typ konta',
          personalLabel: 'Osobiste',
          businessLabel: 'Firmowe',
        },
        rating: {
          experienceLabel: 'Oceń swoje doświadczenie',
          halfStepsLabel: 'Ocena z pół-krokami',
          halfStepsHint:
            'Kliknij lewą lub prawą połowę gwiazdki, aby ustawić wartość co 0,5.',
          readonlyLabel: 'Średnia ocena',
          withHintHint: 'Stuknij gwiazdkę, aby ustawić ocenę',
          withErrorText: 'Ocena jest wymagana',
          numberOfStarsLabel: 'Oceń',
          customIconLabel: 'Jak bardzo to lubisz?',
        },
        segmented: {
          viewLabel: 'Widok',
          themeLabel: 'Motyw',
          themeHint: 'Wpływa na całą aplikację',
          layoutLabel: 'Układ',
          layoutError: 'Wybór układu jest wymagany',
          viewOptionList: 'Lista',
          viewOptionGrid: 'Siatka',
          viewOptionKanban: 'Kanban',
          themeOptionLight: 'Jasny',
          themeOptionDark: 'Ciemny',
        },
        slider: {
          volumeLabel: 'Głośność',
          brightnessLabel: 'Jasność',
          withHintLabel: 'Ze wskazówką',
          sliderHint: 'Przeciągnij uchwyt lub użyj strzałek, aby dostosować',
          withErrorLabel: 'Z błędem',
          sliderError: 'Wybierz wartość powyżej 50',
        },
        switch: {
          enableNotificationsLabel: 'Włącz powiadomienia',
          disabledOnLabel: 'Wyłączony włączony',
          confirmConsentLabel: 'Potwierdź zgodę',
          marketingEmailsLabel: 'E-maile marketingowe',
          marketingEmailsHint: 'Można zrezygnować w dowolnym momencie',
          twoFactorAuthLabel: 'Uwierzytelnianie dwuskładnikowe',
          twoFactorAuthError: 'Uwierzytelnianie dwuskładnikowe musi być włączone',
        },
        tabs: {
          account: 'Konto',
          accountContent: 'Treść ustawień konta',
          security: 'Bezpieczeństwo',
          securityContent: 'Treść ustawień bezpieczeństwa',
          notifications: 'Powiadomienia',
          notificationsContent: 'Preferencje powiadomień',
          overview: 'Przegląd',
          overviewContent: 'Treść przeglądu',
          analytics: 'Analityka',
          analyticsContent: 'Treść analityki',
          reports: 'Raporty',
          reportsContent: 'Treść raportów',
          general: 'Ogólne',
          generalContent: 'Ustawienia ogólne',
          billing: 'Rozliczenia',
          billingContent: 'Szczegóły rozliczeń',
          admin: 'Administrator',
          adminContent: 'Panel administratora',
        },
        tag: {
          disabledSuccess: 'Wyłączony sukces',
        },
        textarea: {
          messageLabel: 'Wiadomość',
          messagePlaceholder: 'Wprowadź swoją wiadomość…',
          hintMaxCharacters: 'Maksymalnie 500 znaków',
          errorRequired: 'To pole jest wymagane',
          fixedSizeLabel: 'Stały rozmiar',
          fixedSizePlaceholder: 'Nie można zmienić rozmiaru',
          readonlyLabel: 'Tylko do odczytu',
          readonlyValue: 'Treść tylko do odczytu',
        },
        toast: {
          message: variant => {
            const labels: Record<string, string> = {
              default: 'domyślny',
              success: 'sukcesu',
              warning: 'ostrzegawczy',
              error: 'błędu',
              info: 'informacyjny',
            };
            return `To jest toast ${labels[variant] ?? variant}`;
          },
          segmentsLabel: 'Segmenty',
          movedSegment: 'Przeniesiono: ',
          roadmapSegment: 'Plan na III kwartał',
          toSegment: ' do ',
          archivedSegment: 'Zarchiwizowane projekty',
          title: 'Zaktualizowano projekt',
          action: 'Cofnij',
          actionPressed: label => `Naciśnięto „${label}”`,
          newSegment: ' nowy segment',
        },
        tooltip: {
          triggerLabel: '(najedź na mnie)',
          templateTriggerLabel: '(najedź, aby zobaczyć podpowiedź z szablonu)',
          templateTipStatus: 'Teraz online',
          topLabel: 'Góra',
          topTooltip: 'Podpowiedź u góry',
          bottomLabel: 'Dół',
          bottomTooltip: 'Podpowiedź u dołu',
          leftLabel: 'Lewo',
          leftTooltip: 'Podpowiedź po lewej',
          rightLabel: 'Prawo',
          rightTooltip: 'Podpowiedź po prawej',
          templateTip: 'Dymek z szablonem',
          name: 'Imię i nazwisko',
          role: 'Rola',
          company: 'Firma',
          location: 'Lokalizacja',
          status: 'Status',
        },
        transferList: {
          sourceLabel: 'Dostępne',
          targetLabel: 'Wybrane',
          roleAdmin: 'Administrator',
          roleEditor: 'Edytor',
          roleViewer: 'Czytelnik',
          roleGuest: 'Gość',
          roleBilling: 'Rozliczenia',
          roleOwner: 'Właściciel',
        },
        virtualList: {
          row: 'Wiersz',
          detail: 'Wygenerowany rekord nr {n}',
          scrollPosition: (first, total) =>
            `Wyświetlanie wiersza ${first.toLocaleString('pl-PL')} z ${total.toLocaleString('pl-PL')}`,
        },
        commandPalette: {
          hint: 'Naciśnij Ctrl + K (lub Cmd + K), aby otworzyć paletę poleceń w dowolnym miejscu strony.',
          openButton: 'Otwórz paletę poleceń',
          executedToast: label => `Wykonano: ${label}`,
          newFile: 'Nowy plik',
          openFile: 'Otwórz plik',
          save: 'Zapisz',
          find: 'Znajdź',
          replace: 'Zamień',
          undo: 'Cofnij',
          toggleTheme: 'Przełącz motyw',
          toggleThemeDescription: 'Przełączanie między trybem jasnym a ciemnym',
          lockWorkspace: 'Zablokuj obszar roboczy',
          lockWorkspaceDescription: 'Obecnie wyłączone (funkcja w wersji beta)',
          fileGroup: 'Plik',
          editGroup: 'Edytuj',
          newCommand: 'Nowe polecenie',
        },
        avatarEditorActions: {
          avatarUpdatedToast: 'Awatar zaktualizowany',
        },
        stepper: {
          accountLabel: 'Konto',
          accountContent: 'Krok 1: dane konta.',
          profileLabel: 'Profil',
          profileContent: 'Krok 2: dane profilu.',
          reviewLabel: 'Podsumowanie',
          reviewContent: 'Krok 3: sprawdź i wyślij.',
        },
        timeline: {
          orderPlaced: 'Zamówienie złożone',
          orderPlacedDescription: 'Płatność potwierdzona, wysłano potwierdzenie.',
          packed: 'Spakowano',
          packedDescription: 'Produkty skompletowano i zapakowano w magazynie.',
          outForDelivery: 'W doręczeniu',
          outForDeliveryDescription: 'Kurier jest w drodze.',
          delivered: 'Dostarczono',
          deliveredDescription: 'Przewidywane do końca dnia.',
          newEvent: 'Nowe zdarzenie',
          newEventDescription: 'Nowy opis',
        },
        barChart: {
          fiction: 'Powieści',
          nonFiction: 'Literatura faktu',
          comics: 'Komiksy',
          seasons: ['Wiosna', 'Lato', 'Jesień', 'Zima'],
          category: 'Kategoria',
          referenceLines: 'Linie odniesienia',
          goal: 'Cel',
          value: 'Wartość',
        },
        candlestickChart: {
          candles: 'Świece',
          period: 'Okres',
          open: 'Otwarcie',
          high: 'Maksimum',
          low: 'Minimum',
          close: 'Zamknięcie',
          volume: 'Wolumen',
          referenceLines: 'Linie odniesienia',
          buyPrice: 'Cena zakupu',
          price: 'Cena',
        },
        waterfallChart: {
          steps: 'Kroki',
          step: 'Krok',
          value: 'Wartość',
          total: 'Suma',
          referenceLines: 'Linie odniesienia',
          opening: 'Początek roku',
          closing: 'Koniec roku',
          signUps: 'Zapisy',
          referrals: 'Polecenia',
          unsubscribed: 'Wypisani',
          event: 'Wydarzenie na żywo',
          inactive: 'Nieaktywni',
          goal: 'Cel',
        },
        lineChart: {
          visitors: 'Odwiedzający',
          signUps: 'Rejestracje',
          months: ['sty', 'lut', 'mar', 'kwi', 'maj', 'cze', 'lip', 'sie'],
          points: 'Punkty',
          ticks: 'Znaczniki osi X',
          xPosition: 'Pozycja X',
          value: 'Wartość',
          tooltipTitle: 'Tytuł podpowiedzi',
          referenceLines: 'Linie odniesienia',
          average: 'Średnia',
        },
        pieChart: {
          desktop: 'Komputer',
          mobile: 'Telefon',
          tablet: 'Tablet',
          other: 'Inne',
          slices: 'Wycinki',
          slice: 'Wycinek',
          value: 'Wartość',
        },
        sparkline: {
          values: 'Wartości',
          valuesHint: 'Liczby oddzielone przecinkami',
        },
        stat: {
          sparkline: 'Wartości sparkline',
          sparklineHint: 'Liczby oddzielone przecinkami',
        },
        gauge: {
          bands: 'Przedziały',
          from: 'Od',
          to: 'Do',
          low: 'Cicho',
          medium: 'Rozmowa',
          high: 'Głośno',
          unit: 'dB',
        },
        treemap: {
          folders: 'Foldery',
          folder: 'Folder',
          value: 'Rozmiar (GB)',
          change: 'Zmiana (%)',
          videos: 'Filmy',
          photos: 'Zdjęcia',
          backups: 'Kopie zapasowe',
          games: 'Gry',
          apps: 'Aplikacje',
          music: 'Muzyka',
          documents: 'Dokumenty',
          downloads: 'Pobrane',
        },
        scatterChart: {
          dayHikes: 'Wycieczki jednodniowe',
          overnightHikes: 'Wycieczki z noclegiem',
          trail: 'Szlak',
          distance: 'Dystans',
          climb: 'Podejście',
          duration: 'Czas',
          climbLines: 'Linie odniesienia podejścia',
          distanceLines: 'Linie odniesienia dystansu',
          steep: 'Stromo',
          dayLimit: 'Limit dzienny',
          lakeLoop: 'Pętla wokół jeziora',
          forestPath: 'Leśna ścieżka',
          ridgeWalk: 'Spacer granią',
          summitClimb: 'Wejście na szczyt',
          coastalPath: 'Ścieżka nadmorska',
          valleyTrail: 'Szlak doliną',
          glacierHut: 'Schronisko pod lodowcem',
        },
      },
      playground: {
        preview: 'Podgląd',
        controls: 'Opcje',
        reset: 'Resetuj',
        code: 'Kod',
        apiReference: 'Dokumentacja API',
        inputs: 'Wejścia',
        outputs: 'Wyjścia',
        methods: 'Metody',
        colName: 'Nazwa',
        colType: 'Typ',
        colDefault: 'Domyślnie',
        colDescription: 'Opis',
        errorMessagesDescription:
          'Zastępuje komunikat walidacji dla danego klucza błędu w powiązanym formancie formularza; nieustawione klucze używają zlokalizowanej wartości domyślnej, a klucz ustawiony na null ukrywa ten błąd.',
        showErrorsOnDescription:
          'Określa, kiedy pojawia się błąd walidacji: change (domyślnie) gdy użytkownik zmieni pole i je opuści, blur gdy tylko je opuści, nawet bez zmian, touch tak samo, ale na bieżąco podczas edycji; gdy nieustawione, stosuje ogólną opcję forms z provideEagamiUi.',
        ariaLabelDescription:
          'Dostępna nazwa ogłaszana przez technologie wspomagające, gdy komponent nie renderuje widocznej etykiety.',
        focusDescription: 'Przenosi fokus klawiatury na kontrolkę.',
        saveDescription:
          'Pobiera wykres tak, jak teraz wygląda, jako obraz png lub svg z legendą, kolorami i czcionkami, albo jego dane jako csv.',
        toFileDescription: 'Daje to, co pobrałoby save, do przesłania lub udostępnienia.',
        labelHelpDescription:
          'Pomoc wyświetlana przez przycisk informacji obok etykiety, jako zwykły tekst lub szablon.',
        triggerErrorLabel: 'Wywołaj błąd',
        requiredBadge: 'wymagane',
        twoWayBadge: 'dwukierunkowe',
        rangeHint: { between: 'do', min: 'Min', max: 'Maks' },
        knobLabels: {
          splitter: {
            orientation: 'Orientacja',
            disabled: 'Wyłączone',
          },
          'table-of-contents': {
            size: 'Rozmiar',
            heading: 'Tytuł',
            minLevel: 'Najwyższy poziom',
            maxLevel: 'Najniższy poziom',
            offset: 'Odstęp od góry',
          },
          'sortable-list': {
            label: 'Etykieta',
            hint: 'Podpowiedź',
            size: 'Rozmiar',
            disabled: 'Wyłączone',
            readonly: 'Tylko do odczytu',
            required: 'Wymagane',
            optional: 'Opcjonalne',
            labelIcon: 'Ikona etykiety',
          },
          'tag-input': {
            label: 'Etykieta',
            placeholder: 'Tekst zastępczy',
            size: 'Rozmiar',
            disabled: 'Wyłączone',
            readonly: 'Tylko do odczytu',
            required: 'Wymagane',
            optional: 'Opcjonalne',
            labelIcon: 'Ikona etykiety',
            hint: 'Podpowiedź',
            maxTags: 'Maksymalna liczba tagów',
            minTagLength: 'Najkrótszy tag',
            separators: 'Separatory',
          },
          lightbox: {
            ariaLabel: 'Dostępna nazwa',
            size: 'Rozmiar',
            loop: 'Pętla',
          },
          calendar: {
            label: 'Etykieta',
            mode: 'Tryb',
            size: 'Rozmiar',
            weekStartsOn: 'Początek tygodnia',
            minDate: 'Najwcześniejsza data',
            maxDate: 'Najpóźniejsza data',
            disabledDates: 'Wyłączone daty',
            disabled: 'Wyłączone',
            readonly: 'Tylko do odczytu',
            required: 'Wymagane',
            optional: 'Opcjonalne',
            disableMondays: 'Wyłącz poniedziałki',
            disableTuesdays: 'Wyłącz wtorki',
            disableWednesdays: 'Wyłącz środy',
            disableThursdays: 'Wyłącz czwartki',
            disableFridays: 'Wyłącz piątki',
            disableSaturdays: 'Wyłącz soboty',
            disableSundays: 'Wyłącz niedziele',
            labelIcon: 'Ikona etykiety',
          },
          carousel: {
            ariaLabel: 'Dostępna nazwa',
            size: 'Rozmiar',
            interval: 'Czas na slajd',
            loop: 'Pętla',
            autoplay: 'Autoodtwarzanie',
            slidesPerView: 'Slajdy w widoku',
            minSlideWidth: 'Minimalna szerokość slajdu',
            peek: 'Podgląd następnego',
            gap: 'Odstęp',
          },
          'avatar-group': {
            ariaLabel: 'Dostępna nazwa',
            size: 'Rozmiar',
            shape: 'Kształt',
            max: 'Maksimum',
          },
          'virtual-list': {
            variableHeight: 'Zmienna wysokość wierszy',
            rowCount: 'Liczba wierszy',
            rowTitle: 'Tytuł wiersza',
            rowDetail: 'Szczegóły wiersza',
            itemHeight: 'Wysokość wiersza',
            overscan: 'Dodatkowe wiersze',
            viewportHeight: 'Wysokość widocznego obszaru',
          },
          drawer: {
            headerText: 'Nagłówek',
            bodyText: 'Treść',
            cancelText: 'Tekst przycisku anulowania',
            saveText: 'Tekst przycisku zapisu',
            mode: 'Tryb',
            position: 'Położenie',
            size: 'Rozmiar',
            closeOnBackdrop: 'Zamknij po kliknięciu tła',
            closeOnEscape: 'Zamknij klawiszem Escape',
            animation: 'Animacja',
            showClose: 'Pokaż przycisk zamknięcia',
          },
          dialog: {
            openWith: 'Otwórz przez',
            headerText: 'Nagłówek',
            bodyText: 'Treść',
            cancelText: 'Tekst przycisku anulowania',
            confirmText: 'Tekst przycisku potwierdzenia',
            confirmVariant: 'Styl przycisku potwierdzenia',
            width: 'Szerokość',
            modal: 'Modalne',
            closeOnBackdrop: 'Zamknij po kliknięciu tła',
            closeOnEscape: 'Zamknij klawiszem Escape',
            showClose: 'Pokaż przycisk zamknięcia',
            closeDisabled: 'Wyłącz przycisk zamknięcia',
            manualClose: 'Zamykanie ręczne',
          },
          menu: {
            opensOn: 'Otwiera się po',
            placement: 'Umiejscowienie',
            size: 'Rozmiar',
            ariaLabel: 'Dostępna nazwa',
            disabled: 'Wyłączone',
            maxHeight: 'Maksymalna wysokość',
          },
          popover: {
            opensOn: 'Otwiera się po',
            contentText: 'Treść',
            placement: 'Umiejscowienie',
            role: 'Rola',
            scrollBehavior: 'Zachowanie przy przewijaniu',
            offset: 'Odstęp',
            flip: 'Odwróć przy braku miejsca',
            clamp: 'Utrzymuj w widoku',
            matchAnchorWidth: 'Dopasuj do szerokości kotwicy',
            closeOnEscape: 'Zamknij klawiszem Escape',
            closeOnOutsideClick: 'Zamknij po kliknięciu poza',
          },
          accordion: {
            highlightExpanded: 'Wyróżnij otwarte elementy',
            size: 'Rozmiar',
            multi: 'Wiele otwartych naraz',
            headingLevel: 'Poziom nagłówka',
          },
          'bar-chart': {
            orientation: 'Orientacja',
            size: 'Rozmiar',
            animation: 'Animacja',
            animationDuration: 'Czas trwania animacji',
            height: 'Wysokość',
            stacked: 'Skumulowany',
            showValues: 'Pokaż wartości',
            showGrid: 'Pokaż siatkę',
            showLegend: 'Pokaż legendę',
            showAxisBreak: 'Pokaż przerwanie osi',
            xLabelOrientation: 'Orientacja etykiet osi x',
          },
          'candlestick-chart': {
            size: 'Rozmiar',
            animation: 'Animacja',
            animationDuration: 'Czas trwania animacji',
            height: 'Wysokość',
            hollow: 'Puste świece wzrostowe',
            showVolume: 'Pokaż wolumen',
            showGrid: 'Pokaż siatkę',
            xLabelOrientation: 'Orientacja etykiet osi x',
            visibleXSpan: 'Liczba świec naraz',
          },
          'waterfall-chart': {
            size: 'Rozmiar',
            animation: 'Animacja',
            animationDuration: 'Czas trwania animacji',
            height: 'Wysokość',
            showValues: 'Pokaż wartości',
            showConnectors: 'Pokaż łączniki',
            showGrid: 'Pokaż siatkę',
            xLabelOrientation: 'Orientacja etykiet osi x',
          },
          heatmap: {
            scale: 'Skala',
            size: 'Rozmiar',
            animation: 'Animacja',
            animationDuration: 'Czas trwania animacji',
            height: 'Wysokość',
            showValues: 'Pokaż wartości',
            showLegend: 'Pokaż legendę',
            xLabelOrientation: 'Orientacja etykiet osi x',
            lowColor: 'Kolor niskich wartości',
            highColor: 'Kolor wysokich wartości',
          },
          treemap: {
            size: 'Rozmiar',
            animation: 'Animacja',
            animationDuration: 'Czas trwania animacji',
            height: 'Wysokość',
            showValues: 'Pokaż wartości',
            colorByChange: 'Koloruj według zmiany',
          },
          'scatter-chart': {
            size: 'Rozmiar',
            animation: 'Animacja',
            animationDuration: 'Czas trwania animacji',
            height: 'Wysokość',
            maxBubbleRadius: 'Promień największego bąbla',
            showGrid: 'Pokaż siatkę',
            showLegend: 'Pokaż legendę',
            xTitle: 'Tytuł osi X',
            yTitle: 'Tytuł osi Y',
            sizeTitle: 'Tytuł rozmiaru',
          },
          'line-chart': {
            stacked: 'Skumulowany',
            curve: 'Krzywa',
            size: 'Rozmiar',
            animation: 'Animacja',
            animationDuration: 'Czas trwania animacji',
            height: 'Wysokość',
            showArea: 'Pokaż obszar',
            showPoints: 'Pokaż punkty',
            showGrid: 'Pokaż siatkę',
            showLegend: 'Pokaż legendę',
            showAxisBreak: 'Pokaż przerwanie osi',
            xLabelOrientation: 'Orientacja etykiet osi x',
            visibleXSpan: 'Widoczny zakres x',
          },
          'pie-chart': {
            variant: 'Wariant',
            size: 'Rozmiar',
            animation: 'Animacja',
            animationDuration: 'Czas trwania animacji',
            height: 'Wysokość',
            showLegend: 'Pokaż legendę',
            showPercentages: 'Pokaż wartości procentowe',
            showTotal: 'Pokaż sumę',
            totalLabel: 'Etykieta sumy',
          },
          sparkline: {
            variant: 'Wariant',
            curve: 'Krzywa',
            markers: 'Znaczniki',
            startAtZero: 'Zacznij od zera',
            showTooltip: 'Pokaż podpowiedź',
            animation: 'Animacja',
            animationDuration: 'Czas trwania animacji',
            height: 'Wysokość',
            color: 'Kolor',
          },
          stat: {
            label: 'Etykieta',
            value: 'Wartość',
            previousValue: 'Poprzednia wartość',
            changeFormat: 'Format zmiany',
            invertTone: 'Odwróć ton',
            caption: 'Podpis',
            sparklineVariant: 'Wariant sparkline',
            variant: 'Wariant',
            size: 'Rozmiar',
          },
          gauge: {
            value: 'Wartość',
            min: 'Minimum',
            max: 'Maksimum',
            caption: 'Podpis',
            showLimits: 'Pokaż granice',
            width: 'Szerokość',
            size: 'Rozmiar',
            animation: 'Animacja',
            animationDuration: 'Czas trwania animacji',
            color: 'Kolor',
          },
          timeline: { orientation: 'Orientacja', align: 'Wyrównanie', size: 'Rozmiar' },
          'toggle-chip': {
            label: 'Etykieta',
            icon: 'Ikona',
            size: 'Rozmiar',
            selected: 'Wybrane',
            disabled: 'Wyłączone',
          },
          tooltip: {
            eaTooltip: 'Treść podpowiedzi',
            tooltipPosition: 'Położenie',
            maxWidth: 'Maksymalna szerokość',
            showDelay: 'Opóźnienie pokazania',
            dismissDelay: 'Opóźnienie ukrycia',
            flip: 'Odwróć przy braku miejsca',
            whenClipped: 'Tylko przy przyciętym tekście',
          },
          input: {
            label: 'Etykieta',
            labelHelp: 'Pomoc etykiety',
            labelIcon: 'Ikona etykiety',
            icon: 'Ikona',
            placeholder: 'Tekst zastępczy',
            size: 'Rozmiar',
            type: 'Typ',
            disabled: 'Wyłączone',
            readonly: 'Tylko do odczytu',
            required: 'Wymagane',
            optional: 'Opcjonalne',
            autofocus: 'Autofokus',
            showPasswordToggle: 'Przycisk pokazywania hasła',
            clearable: 'Z czyszczeniem',
            autocomplete: 'Autouzupełnianie',
            typedHints: 'Pisany tekst zastępczy',
            keepIcon: 'Zachowaj ikonę',
          },
          'number-input': {
            allowNegative: 'Zezwól na ujemne',
            label: 'Etykieta',
            labelIcon: 'Ikona etykiety',
            placeholder: 'Tekst zastępczy',
            size: 'Rozmiar',
            min: 'Minimum',
            max: 'Maksimum',
            step: 'Krok',
            decimals: 'Miejsca dziesiętne',
            maxDigits: 'Maks. cyfr',
            disabled: 'Wyłączone',
            readonly: 'Tylko do odczytu',
            required: 'Wymagane',
            optional: 'Opcjonalne',
            prefixText: 'Prefiks',
            suffixText: 'Sufiks',
          },
          'form-field': {
            size: 'Rozmiar',
            label: 'Etykieta',
            labelIcon: 'Ikona etykiety',
            hint: 'Podpowiedź',
            required: 'Wymagane',
            optional: 'Opcjonalne',
            inputType: 'Typ pola',
            inputPlaceholder: 'Tekst zastępczy pola',
          },
          alert: {
            variant: 'Wariant',
            dismissible: 'Z możliwością zamknięcia',
            size: 'Rozmiar',
            icon: 'Ikona (zastąp)',
            live: 'Ogłaszanie',
            text: 'Treść',
          },
          toast: {
            icon: 'Ikona (zastąp)',
            title: 'Tytuł',
            action: 'Tekst przycisku akcji',
            size: 'Rozmiar',
            dismissible: 'Z możliwością zamknięcia',
            position: 'Położenie',
          },
          avatar: {
            size: 'Rozmiar',
            shape: 'Kształt',
            src: 'Źródło obrazu',
            initials: 'Inicjały',
            alt: 'Tekst alternatywny',
          },
          badge: {
            variant: 'Wariant',
            size: 'Rozmiar',
            shape: 'Kształt',
            uppercase: 'Wielkie litery',
            text: 'Treść',
          },
          button: {
            variant: 'Wariant',
            size: 'Rozmiar',
            type: 'Typ',
            disabled: 'Wyłączone',
            loading: 'Ładowanie',
            fullWidth: 'Pełna szerokość',
            align: 'Wyrównanie',
            uppercase: 'Wielkie litery',
            icon: 'Ikona',
            label: 'Etykieta',
          },
          card: {
            variant: 'Wariant',
            padding: 'Wypełnienie',
            headerAlign: 'Wyrównanie nagłówka',
            fullWidth: 'Pełna szerokość',
            headerDivider: 'Linia oddzielająca nagłówek',
            headerText: 'Nagłówek',
            bodyText: 'Treść',
            footerText: 'Stopka',
          },
          checkbox: {
            label: 'Etykieta',
            count: 'Liczba',
            size: 'Rozmiar',
            disabled: 'Wyłączone',
            readonly: 'Tylko do odczytu',
            required: 'Wymagane',
            indeterminate: 'Stan nieokreślony',
            truncate: 'Skróć etykietę',
          },
          'code-input': {
            size: 'Rozmiar',
            length: 'Długość',
            label: 'Etykieta',
            labelIcon: 'Ikona etykiety',
            placeholder: 'Tekst zastępczy',
            disabled: 'Wyłączone',
            readonly: 'Tylko do odczytu',
            required: 'Wymagane',
            optional: 'Opcjonalne',
            allowAllChars: 'Zezwól na wszystkie znaki',
          },
          'color-picker': {
            label: 'Etykieta',
            labelIcon: 'Ikona etykiety',
            placeholder: 'Tekst zastępczy',
            size: 'Rozmiar',
            format: 'Format',
            showAlpha: 'Pokaż kanał alfa',
            clearable: 'Z czyszczeniem',
            disabled: 'Wyłączone',
            readonly: 'Tylko do odczytu',
            required: 'Wymagane',
            optional: 'Opcjonalne',
            compact: 'Kompaktowy',
          },
          'copy-button': {
            value: 'Wartość',
            size: 'Rozmiar',
            ariaLabel: 'Dostępna nazwa',
          },
          divider: {
            orientation: 'Orientacja',
            label: 'Etykieta',
            thick: 'Gruba',
          },
          'eagami-wordmark': {
            variant: 'Wariant',
            layout: 'Układ',
            size: 'Rozmiar',
            linked: 'Z linkiem',
          },
          'empty-state': {
            size: 'Rozmiar',
            icon: 'Ikona',
            headingLevel: 'Poziom nagłówka',
            title: 'Tytuł',
            description: 'Opis',
            bordered: 'Z obramowaniem',
          },
          paginator: {
            align: 'Wyrównanie',
            size: 'Rozmiar',
            showPageSizeSelector: 'Pokaż wybór rozmiaru strony',
            showRangeLabel: 'Pokaż etykietę zakresu',
            disabled: 'Wyłączone',
            totalItems: 'Łączna liczba elementów',
            showAllOption: 'Pokaż opcję „Wszystkie”',
            pageSizeLabel: 'Etykieta rozmiaru strony',
            groupThousands: 'Grupuj tysiące',
          },
          'progress-bar': {
            variant: 'Wariant',
            size: 'Rozmiar',
            value: 'Wartość',
            max: 'Maksimum',
            buffer: 'Bufor',
            showPercentage: 'Pokaż procent',
            indeterminate: 'Stan nieokreślony',
            label: 'Etykieta',
          },
          radio: {
            label: 'Etykieta',
            labelIcon: 'Ikona etykiety',
            size: 'Rozmiar',
            disabled: 'Wyłączone',
            readonly: 'Tylko do odczytu',
            optional: 'Opcjonalne',
          },
          'range-slider': {
            label: 'Etykieta',
            labelIcon: 'Ikona etykiety',
            hint: 'Podpowiedź',
            errorMsg: 'Komunikat o błędzie',
            min: 'Minimum',
            max: 'Maksimum',
            step: 'Krok',
            size: 'Rozmiar',
            showValue: 'Pokaż wartość',
            showMinMaxLabels: 'Pokaż etykiety min/maks',
            disabled: 'Wyłączone',
            readonly: 'Tylko do odczytu',
            required: 'Wymagane',
            optional: 'Opcjonalne',
            groupThousands: 'Grupuj tysiące',
          },
          rating: {
            label: 'Etykieta',
            labelIcon: 'Ikona etykiety',
            size: 'Rozmiar',
            min: 'Minimum',
            max: 'Maksimum',
            allowHalf: 'Zezwól na połówki',
            readonly: 'Tylko do odczytu',
            disabled: 'Wyłączone',
            required: 'Wymagane',
            optional: 'Opcjonalne',
            clearable: 'Z czyszczeniem',
            icon: 'Ikona',
          },
          skeleton: {
            variant: 'Wariant',
            animated: 'Animowane',
            width: 'Szerokość',
            height: 'Wysokość',
          },
          slider: {
            size: 'Rozmiar',
            min: 'Minimum',
            max: 'Maksimum',
            step: 'Krok',
            showValue: 'Pokaż wartość',
            showMinMaxLabels: 'Pokaż etykiety min/maks',
            disabled: 'Wyłączone',
            readonly: 'Tylko do odczytu',
            required: 'Wymagane',
            optional: 'Opcjonalne',
            label: 'Etykieta',
            labelIcon: 'Ikona etykiety',
            groupThousands: 'Grupuj tysiące',
          },
          spinner: {
            size: 'Rozmiar',
            label: 'Etykieta',
          },
          switch: {
            label: 'Etykieta',
            size: 'Rozmiar',
            variant: 'Wariant',
            onIcon: 'Ikona włączenia',
            offIcon: 'Ikona wyłączenia',
            disabled: 'Wyłączone',
            readonly: 'Tylko do odczytu',
            required: 'Wymagane',
          },
          tag: {
            variant: 'Wariant',
            size: 'Rozmiar',
            icon: 'Ikona',
            removable: 'Z możliwością usunięcia',
            disabled: 'Wyłączone',
            removeLabel: 'Etykieta usuwania',
            uppercase: 'Wielkie litery',
            maxWidth: 'Maksymalna szerokość',
            color: 'Kolor',
            ink: 'Kolor tekstu',
            tooltip: 'Podpowiedź',
            text: 'Treść',
          },
          textarea: {
            label: 'Etykieta',
            labelIcon: 'Ikona etykiety',
            placeholder: 'Tekst zastępczy',
            size: 'Rozmiar',
            resize: 'Zmiana rozmiaru',
            maxLength: 'Maksymalna długość (znaków)',
            minHeight: 'Minimalna wysokość',
            maxHeight: 'Maksymalna wysokość',
            disabled: 'Wyłączone',
            readonly: 'Tylko do odczytu',
            required: 'Wymagane',
            optional: 'Opcjonalne',
            typedHints: 'Pisany tekst zastępczy',
            showCount: 'Pokaż liczbę znaków',
          },
          autocomplete: {
            label: 'Etykieta',
            placeholder: 'Tekst zastępczy',
            size: 'Rozmiar',
            minLength: 'Minimalna długość (znaków)',
            maxLength: 'Maksymalna długość (znaków)',
            maxResults: 'Maks. wyników',
            clearable: 'Z czyszczeniem',
            loading: 'Ładowanie',
            disabled: 'Wyłączone',
            readonly: 'Tylko do odczytu',
            required: 'Wymagane',
            optional: 'Opcjonalne',
            groupedOptions: 'Grupowane opcje',
            firstGroup: 'Pierwsza grupa',
            firstGroupLabel: 'Etykieta pierwszej grupy',
            secondGroup: 'Druga grupa',
            secondGroupLabel: 'Etykieta drugiej grupy',
            labelIcon: 'Ikona etykiety',
          },
          'avatar-editor': {
            shape: 'Kształt',
            canvasSize: 'Rozmiar obszaru roboczego',
            aspectRatio: 'Proporcje',
            displayWidth: 'Szerokość wyświetlania',
            minZoom: 'Minimalny zoom',
            maxZoom: 'Maksymalny zoom',
            letterbox: 'Zmieść cały obraz',
            loading: 'Ładowanie',
          },
          breadcrumbs: {
            separator: 'Separator',
            size: 'Rozmiar',
            maxItems: 'Maks. elementów',
            overflow: 'Przepełnienie',
            width: 'Szerokość',
            ariaLabel: 'Dostępna nazwa',
          },
          'command-palette': {
            placeholder: 'Tekst zastępczy',
            emptyMessage: 'Komunikat o braku wyników',
          },
          'data-table': {
            remoteSort: 'Sortowanie na serwerze',
            loadingTime: 'Czas wczytywania (ms)',
            resizable: 'Zmienna szerokość kolumn',
            rowDetails: 'Szczegóły wierszy',
            expandOne: 'Jeden otwarty naraz',
            caption: 'Podpis',
            density: 'Gęstość',
            size: 'Rozmiar',
            striped: 'Wiersze w paski',
            bordered: 'Z obramowaniem',
            nowrap: 'Bez zawijania tekstu',
            layout: 'Układ',
            hoverable: 'Wyróżnij po najechaniu',
            stickyHeader: 'Przypięty nagłówek',
            navigable: 'Nawigacja klawiaturą',
            clickable: 'Klikalne wiersze',
            selectable: 'Wiersze do zaznaczania',
            loading: 'Ładowanie',
            loadingRowCount: 'Wiersze podczas ładowania',
          },
          'date-picker': {
            label: 'Etykieta',
            placeholder: 'Tekst zastępczy',
            mode: 'Tryb',
            size: 'Rozmiar',
            format: 'Format',
            disabled: 'Wyłączone',
            readonly: 'Tylko do odczytu',
            required: 'Wymagane',
            optional: 'Opcjonalne',
            weekStartsOn: 'Początek tygodnia',
            disableMondays: 'Wyłącz poniedziałki',
            disableTuesdays: 'Wyłącz wtorki',
            disableWednesdays: 'Wyłącz środy',
            disableThursdays: 'Wyłącz czwartki',
            disableFridays: 'Wyłącz piątki',
            disableSaturdays: 'Wyłącz soboty',
            disableSundays: 'Wyłącz niedziele',
            disabledDates: 'Wyłączone daty',
            labelIcon: 'Ikona etykiety',
          },
          'date-time-picker': {
            label: 'Etykieta',
            placeholder: 'Tekst zastępczy',
            size: 'Rozmiar',
            format: 'Format',
            timeFormat: 'Format godziny',
            includeSeconds: 'Z sekundami',
            minuteStep: 'Krok minut',
            secondStep: 'Krok sekund',
            defaultTime: 'Domyślna godzina',
            disabled: 'Wyłączone',
            readonly: 'Tylko do odczytu',
            required: 'Wymagane',
            optional: 'Opcjonalne',
            weekStartsOn: 'Początek tygodnia',
            disableMondays: 'Wyłącz poniedziałki',
            disableTuesdays: 'Wyłącz wtorki',
            disableWednesdays: 'Wyłącz środy',
            disableThursdays: 'Wyłącz czwartki',
            disableFridays: 'Wyłącz piątki',
            disableSaturdays: 'Wyłącz soboty',
            disableSundays: 'Wyłącz niedziele',
            disabledDates: 'Wyłączone daty',
            labelIcon: 'Ikona etykiety',
          },
          dropdown: {
            loading: 'Ładowanie',
            loadingTime: 'Czas wczytywania (ms)',
            remoteSearch: 'Wyszukiwanie na serwerze',
            label: 'Etykieta',
            placeholder: 'Tekst zastępczy',
            size: 'Rozmiar',
            disabled: 'Wyłączone',
            readonly: 'Tylko do odczytu',
            required: 'Wymagane',
            optional: 'Opcjonalne',
            clearable: 'Z czyszczeniem',
            searchable: 'Z wyszukiwaniem',
            groupedOptions: 'Grupowane opcje',
            firstGroup: 'Pierwsza grupa',
            firstGroupLabel: 'Etykieta pierwszej grupy',
            secondGroup: 'Druga grupa',
            secondGroupLabel: 'Etykieta drugiej grupy',
            labelIcon: 'Ikona etykiety',
          },
          'file-uploader': {
            label: 'Etykieta',
            size: 'Rozmiar',
            variant: 'Wariant',
            buttonLabel: 'Etykieta przycisku',
            accept: 'Akceptowane pliki',
            multiple: 'Wiele plików',
            showThumbnails: 'Pokaż miniatury',
            showFileList: 'Pokaż listę plików',
            showConstraints: 'Pokaż ograniczenia',
            disabled: 'Wyłączone',
            readonly: 'Tylko do odczytu',
            required: 'Wymagane',
            optional: 'Opcjonalne',
            maxFiles: 'Maks. plików',
            maxSize: 'Maks. rozmiar',
            labelIcon: 'Ikona etykiety',
            buttonIcon: 'Ikona przycisku',
          },
          'multi-select': {
            loading: 'Ładowanie',
            loadingTime: 'Czas wczytywania (ms)',
            remoteSearch: 'Wyszukiwanie na serwerze',
            label: 'Etykieta',
            placeholder: 'Tekst zastępczy',
            size: 'Rozmiar',
            searchable: 'Z wyszukiwaniem',
            allowCreate: 'Zezwól na nowe opcje',
            disabled: 'Wyłączone',
            readonly: 'Tylko do odczytu',
            required: 'Wymagane',
            optional: 'Opcjonalne',
            maxVisibleChips: 'Maks. widocznych chipów',
            maxChipWidth: 'Maks. szerokość chipa',
            groupedOptions: 'Grupowane opcje',
            firstGroup: 'Pierwsza grupa',
            firstGroupLabel: 'Etykieta pierwszej grupy',
            secondGroup: 'Druga grupa',
            secondGroupLabel: 'Etykieta drugiej grupy',
            labelIcon: 'Ikona etykiety',
          },
          segmented: {
            label: 'Etykieta',
            size: 'Rozmiar',
            fullWidth: 'Pełna szerokość',
            disabled: 'Wyłączone',
            readonly: 'Tylko do odczytu',
            required: 'Wymagane',
            optional: 'Opcjonalne',
            labelIcon: 'Ikona etykiety',
          },
          stepper: {
            linear: 'Liniowy',
            orientation: 'Orientacja',
            size: 'Rozmiar',
          },
          tabs: {
            size: 'Rozmiar',
            variant: 'Wariant',
            orientation: 'Orientacja',
          },
          'time-picker': {
            label: 'Etykieta',
            placeholder: 'Tekst zastępczy',
            size: 'Rozmiar',
            format: 'Format',
            includeSeconds: 'Z sekundami',
            minuteStep: 'Krok minut',
            disabled: 'Wyłączone',
            readonly: 'Tylko do odczytu',
            required: 'Wymagane',
            optional: 'Opcjonalne',
            labelIcon: 'Ikona etykiety',
          },
          'transfer-list': {
            label: 'Etykieta',
            size: 'Rozmiar',
            disabled: 'Wyłączone',
            readonly: 'Tylko do odczytu',
            optional: 'Opcjonalne',
            sourceLabel: 'Etykieta źródła',
            targetLabel: 'Etykieta celu',
            headingLevel: 'Poziom nagłówka',
          },
          tree: {
            loadingTime: 'Czas wczytywania (ms)',
            multiple: 'Wielokrotny wybór',
            selectionStyle: 'Styl zaznaczania',
            label: 'Etykieta',
            size: 'Rozmiar',
            disabled: 'Wyłączone',
            readonly: 'Tylko do odczytu',
            optional: 'Opcjonalne',
          },
        },
        knobNotes: {
          calendar: {
            minDate: 'YYYY-MM-DD',
            maxDate: 'YYYY-MM-DD',
            disabledDates: 'YYYY-MM-DD, YYYY-MM-DD..YYYY-MM-DD',
          },
          accordion: { headingLevel: '(tylko semantycznie)' },
          'date-picker': { disabledDates: 'YYYY-MM-DD, YYYY-MM-DD..YYYY-MM-DD' },
          'date-time-picker': { disabledDates: 'YYYY-MM-DD, YYYY-MM-DD..YYYY-MM-DD' },
          dialog: {
            openWith:
              'template i service otwierają to samo okno; confirm zadaje pytanie typu tak lub nie.',
          },
          'transfer-list': { headingLevel: '(tylko semantycznie)' },
          'virtual-list': {
            rowTitle: '{n} to numer wiersza',
            rowDetail: '{n} to numer wiersza',
          },
        },

        descriptions: {
          splitter: {
            orientation: 'Czy panele leżą obok siebie, czy jeden nad drugim.',
            disabled: 'Utrzymuje panele w ich obecnym rozmiarze.',
            paneSizes:
              'Procent zajmowany przez każdy panel, z dwukierunkowym wiązaniem przez [(paneSizes)]; panele dzielą miejsce po równo, dopóki nie podano rozmiaru każdego.',
            changed: 'Emitowane z rozmiarami, gdy użytkownik skończy przesuwać uchwyt.',
          },
          'splitter-pane': {
            label: 'Nazywa panel w etykiecie jego uchwytu.',
            minSize: 'Najmniejszy rozmiar panelu w procentach.',
            maxSize: 'Największy rozmiar panelu w procentach.',
            collapsible:
              'Pozwala całkiem zamknąć panel, przesuwając uchwyt daleko poza minSize lub naciskając na nim Enter.',
          },
          'table-of-contents': {
            ariaLabelledby:
              'Identyfikatory elementów, których tekst nazywa komponent, na przykład nagłówka, używane zamiast ariaLabel.',
            target: 'Element z nagłówkami; domyślnie main strony.',
            minLevel: 'Najwyższy poziom nagłówków na liście, 2 dla h2.',
            maxLevel: 'Najniższy poziom nagłówków na liście, 3 dla h3.',
            offset:
              'Wysokość w px tego, co zasłania górę widoku, np. przypiętego nagłówka, pod którym zatrzymują się nagłówki.',
            size: 'Rozmiar wizualny linków.',
            heading:
              'Tytuł nad linkami, w innym razie z aktywnego języka; pusty tekst nie pokazuje żadnego.',
            activeChange:
              'Emitowane z id nagłówka, którego sekcja pojawia się w widoku, lub null powyżej pierwszego.',
          },
          'sortable-list': {
            ariaLabelledby:
              'Identyfikatory elementów, których tekst nazywa pole, na przykład etykiety poza komponentem, przekazywane do natywnego atrybutu aria-labelledby.',
            disabled: 'Wyłącza pole.',
            errorMsg:
              'Komunikat o błędzie pod polem, zastępujący podpowiedź i oznaczający pole jako nieprawidłowe.',
            hint: 'Tekst pomocniczy pod polem, ukryty gdy występuje błąd.',
            id: 'id stosowane do natywnego pola i atrybutu for etykiety, generowane automatycznie gdy pominięte.',
            labelIcon: 'Opcjonalny komponent ikony wyświetlany przed tekstem etykiety.',
            label: 'Etykieta wyświetlana nad polem.',
            required: 'Oznacza pole jako wymagane.',
            optional:
              'Dodaje po etykiecie wyszarzony dopisek „(opcjonalnie)”, chyba że ustawiono też required.',
            size: 'Wizualny rozmiar pola.',
            items: 'Pozycje do uporządkowania, każda z id, label i opcjonalnie disabled.',
            value:
              'Identyfikatory pozycji w kolejności, z dwukierunkowym wiązaniem przez [(value)]; pominięte następują w kolejności items.',
            changed:
              'Emitowane z identyfikatorami w nowej kolejności, gdy użytkownik przeniesie pozycję.',
            readonly: 'Pokazuje kolejność bez możliwości jej zmiany.',
          },
          'tag-input': {
            ariaLabelledby:
              'Identyfikatory elementów, których tekst nazywa pole, na przykład etykiety poza komponentem, przekazywane do natywnego atrybutu aria-labelledby.',
            disabled: 'Wyłącza pole.',
            errorMsg:
              'Komunikat o błędzie pod polem, zastępujący podpowiedź i oznaczający pole jako nieprawidłowe.',
            hint: 'Tekst pomocniczy pod polem, ukryty gdy występuje błąd.',
            id: 'id stosowane do natywnego pola i atrybutu for etykiety, generowane automatycznie gdy pominięte.',
            labelIcon: 'Opcjonalny komponent ikony wyświetlany przed tekstem etykiety.',
            label: 'Etykieta wyświetlana nad polem.',
            readonly: 'Wyświetla pole tylko do odczytu.',
            required: 'Oznacza pole jako wymagane.',
            optional:
              'Dodaje po etykiecie wyszarzony dopisek „(opcjonalnie)”, chyba że ustawiono też required.',
            size: 'Wizualny rozmiar pola.',
            placeholder: 'Tekst zastępczy widoczny, gdy nie ma tagów.',
            suggestions:
              'Tagi proponowane na liście pod polem, zawężane w miarę pisania.',
            separators:
              'Znaki, które kończą tag po wpisaniu i dzielą wklejony tekst razem ze znakami nowego wiersza.',
            maxTags: 'Największa liczba tagów, jaką przyjmuje pole.',
            validateTag:
              'Sprawdza każdy tag przed dodaniem; zwrócony komunikat pojawia się pod polem.',
            value: 'Tagi w polu, z dwukierunkowym wiązaniem przez [(value)].',
            changed: 'Emitowane z całą listą, gdy użytkownik doda lub usunie tag.',
            focused: 'Emitowane, gdy pole otrzyma fokus.',
            blurred: 'Emitowane, gdy pole straci fokus.',
          },
          lightbox: {
            ariaLabelledby:
              'Identyfikatory elementów, których tekst nazywa komponent, na przykład nagłówka, używane zamiast ariaLabel.',
            size: 'Rozmiar wizualny przycisków i podpisów.',
            loop: 'Prowadzi z ostatniego zdjęcia do pierwszego i z pierwszego do ostatniego.',
            photos:
              'Zdjęcia do pokazania, każde z src, tekstem alternatywnym oraz opcjonalną miniaturą i podpisem.',
            opened: 'Emitowane po otwarciu zdjęcia, z jego pozycją liczoną od 0.',
            closed: 'Emitowane po zamknięciu otwartego zdjęcia.',
            open: 'Otwiera zdjęcie na podanej pozycji, licząc od 0.',
            close: 'Zamyka otwarte zdjęcie i przenosi fokus na jego miniaturę.',
          },
          calendar: {
            ariaLabelledby:
              'Identyfikatory elementów, których tekst nazywa komponent, na przykład nagłówka, używane zamiast ariaLabel.',
            size: 'Wizualny rozmiar kalendarza.',
            disabled:
              'Sprawia, że wszystkie daty i nawigacja po miesiącach są niedostępne.',
            mode: 'Wybiera jedną datę albo, w trybie range, datę początkową i końcową, przy czym tylko oba końce muszą być dostępnymi dniami.',
            minDate:
              'Najwcześniejsza data do wyboru; wcześniejsze daty są wyłączone w kalendarzu.',
            maxDate:
              'Najpóźniejsza data do wyboru; późniejsze daty są wyłączone w kalendarzu.',
            disabledWeekdays:
              'Dni tygodnia, których nie można wybrać, jako liczby od 0 dla niedzieli do 6 dla soboty.',
            disabledDates:
              'Pojedyncze daty oraz zakresy z początkiem i końcem (włącznie), których nie można wybrać, niezależnie od ograniczeń minDate i maxDate.',
            weekStartsOn:
              'Pierwszy dzień tygodnia w siatce kalendarza (0 dla niedzieli, 1 dla poniedziałku).',
            locale:
              'Znacznik locale BCP 47 używany do formatowania dat, domyślnie globalna locale gdy pominięty.',
            value: 'Bieżąca wybrana data, dwukierunkowo wiązalna przez [(value)].',
            range:
              'Wybrane daty początkowa i końcowa w trybie range, dwukierunkowo wiązalne przez [(range)].',
            changed: 'Emitowane, gdy użytkownik wybierze datę.',
            rangeChanged:
              'Emitowane w trybie range, gdy użytkownik wybierze drugi koniec zakresu.',
            label: 'Etykieta wyświetlana nad polem.',
            labelIcon: 'Opcjonalny komponent ikony wyświetlany przed tekstem etykiety.',
            hint: 'Tekst pomocniczy pod polem, ukryty gdy występuje błąd.',
            errorMsg:
              'Komunikat o błędzie pod polem, zastępujący podpowiedź i oznaczający pole jako nieprawidłowe.',
            required: 'Oznacza pole jako wymagane.',
            optional:
              'Dodaje po etykiecie wyszarzony dopisek „(opcjonalnie)”, chyba że ustawiono też required.',
            readonly: 'Uniemożliwia wybór dat, ale nadal pozwala przeglądać miesiące.',
            monthChanged:
              'Emitowane z pierwszym dniem widocznego miesiąca, dla miesiąca początkowego i każdego kolejnego, aby można było wczytać jego dostępność.',
            id: 'id stosowane do pola i atrybutu for etykiety, generowane automatycznie gdy pominięte.',
          },
          carousel: {
            next: 'Pokazuje następny slajd albo zostaje na ostatnim bez loop.',
            previous: 'Pokazuje poprzedni slajd albo zostaje na pierwszym bez loop.',
            ariaLabelledby:
              'Identyfikatory elementów, których tekst nazywa komponent, na przykład nagłówka, używane zamiast ariaLabel.',
            size: 'Wizualny rozmiar przycisków poprzedni, następny i pauza oraz kropek.',
            index:
              'Pozycja widocznego slajdu, liczona od 0, dwukierunkowo wiązalna przez [(index)].',
            loop: 'Prowadzi z ostatniego slajdu do pierwszego i z pierwszego do ostatniego; autoplay zawsze krąży.',
            autoplay:
              'Samo przewija slajdy, z przyciskiem do ich wstrzymania; zatrzymuje się pod wskaźnikiem lub fokusem klawiatury i czeka na przycisk, gdy odwiedzający woli mniej ruchu.',
            interval: 'Liczba milisekund wyświetlania każdego slajdu w trybie autoplay.',
            slidesPerView:
              'Największa liczba slajdów widocznych naraz; jest ich mniej, gdy byłyby węższe niż minSlideWidth.',
            minSlideWidth:
              'Najmniejsza szerokość slajdu w pikselach, zanim naraz widać ich mniej.',
            peek: 'Liczba pikseli następnego slajdu widoczna przy krawędzi, do jednej czwartej karuzeli.',
            gap: 'Liczba pikseli między slajdami, gdy widać więcej niż jeden.',
          },
          'carousel-slide': {
            label:
              'Nazywa slajd dla czytników ekranu, przed jego pozycją wśród pozostałych.',
          },
          'bar-chart': {
            ariaLabelledby:
              'Identyfikatory elementów, których tekst nazywa komponent, na przykład nagłówka, używane zamiast ariaLabel.',
            labels: 'Etykiety kategorii wzdłuż osi kategorii, po jednej na wartość.',
            series:
              'Serie do wykreślenia, każda z nazwą, jedną wartością na etykietę i opcjonalnym kolorem.',
            orientation: 'Kierunek, w którym słupki wychodzą od linii bazowej.',
            stacked:
              'Układa serie każdej etykiety w jeden słupek zamiast grupować je obok siebie.',
            showGrid: 'Rysuje linie siatki przy każdej podziałce osi wartości.',
            showLegend:
              'Wyświetla legendę pod wykresem, gdy przedstawia on więcej niż jedną serię.',
            showValues:
              'Wypisuje wartość każdego słupka na jego końcu, a w trybie skumulowanym sumę każdego stosu.',
            height: 'Wysokość obszaru wykresu w pikselach; szerokość wypełnia kontener.',
            size: 'Wizualny rozmiar tekstu osi, legendy i podpowiedzi.',
            animation:
              'Animacja wejścia, odtwarzana ponownie przy każdej zmianie danych: wzrost od linii bazowej, kaskada etykieta po etykiecie, pojawienie się lub brak.',
            animationDuration: 'Czas trwania animacji wejścia w milisekundach.',
            formatValue:
              'Formatuje wartości na osi, w podpowiedzi i w tabeli danych; domyślnie grupowane według aktywnych ustawień regionalnych.',
            pointClick:
              'Emitowane, gdy słupek zostanie kliknięty lub wybrany klawiszem Enter lub spacją.',
            activePointChange:
              'Emitowane, gdy wyróżniony słupek zmieni się za pomocą wskaźnika lub klawiatury, z null po wyczyszczeniu.',
            showAxisBreak:
              'Na pionowym wykresie z samymi dodatnimi wartościami zaczyna oś wartości przy najkrótszym słupku zamiast od zera i oznacza cięcie symbolem przerwania.',
            xLabelOrientation:
              'Sposób ułożenia etykiet kategorii pod pionowym wykresem: poziomo, pod kątem 45 stopni, pod kątem 90 stopni lub automatycznie, z obrotem o 45, potem o 90 stopni przy ścisku.',
            referenceLines:
              'Przerywane linie biegnące w poprzek obszaru wykresu przy ustalonych wartościach, np. celu lub średniej, każda z opcjonalną etykietą i kolorem; oś wartości poszerza się, aby je objąć.',
          },
          'candlestick-chart': {
            ariaLabelledby:
              'Identyfikatory elementów, których tekst nazywa komponent, na przykład nagłówka, używane zamiast ariaLabel.',
            data: 'Świece do narysowania, od najstarszej, każda z etykietą i cenami otwarcia, maksimum, minimum i zamknięcia; świeca bez którejś z cen zostawia lukę. Opcjonalny wolumen rysuje słupek w panelu wolumenu pod świecami.',
            visibleXSpan:
              'Liczba świec widocznych naraz; dłuższe dane otwierają się na najnowszych świecach i przesuwają się gładzikiem, Shift + kółkiem, przeciąganiem lub strzałkami, a osie cen i wolumenu dopasowują się do widocznych świec. Uszczypnięcie na gładziku lub Ctrl + kółko poszerza lub zawęża okno.',
            hollow:
              'Rysuje świece wzrostowe jako kontury, a spadkowe jako wypełnione, by kierunek był czytelny bez koloru.',
            risingColor:
              'Dowolny kolor CSS dla świec wzrostowych; domyślnie kolor sukcesu.',
            fallingColor:
              'Dowolny kolor CSS dla świec spadkowych; domyślnie kolor błędu.',
            showGrid: 'Rysuje linie siatki przy każdej podziałce osi cen i osi wolumenu.',
            showVolume:
              'Rysuje pod świecami panel słupków wolumenu z własną osią, gdy którakolwiek świeca ma wolumen; wolumen pozostaje w podpowiedzi i tabeli danych w każdym przypadku.',
            xLabelOrientation:
              'Ułożenie etykiet okresów: poziomo, pod kątem 45 stopni, 90 stopni lub automatycznie, co obraca je o 45, a potem 90 stopni, gdy robi się ciasno.',
            referenceLines:
              'Przerywane linie w poprzek wykresu przy ustalonych cenach, takich jak cena zakupu czy średnia krocząca, każda z opcjonalną etykietą i kolorem; oś cen poszerza się, by je objąć.',
            height: 'Wysokość obszaru wykresu w pikselach; szerokość wypełnia kontener.',
            size: 'Wizualny rozmiar tekstu osi i podpowiedzi.',
            animation:
              'Animacja wejścia, odtwarzana ponownie przy każdej zmianie danych: wzrost każdej świecy od ceny otwarcia, kaskada świeca po świecy, pojawienie się lub brak.',
            animationDuration: 'Czas trwania animacji wejścia w milisekundach.',
            formatValue:
              'Formatuje wartości na osi, w podpowiedzi i w tabeli danych; domyślnie grupowane według aktywnych ustawień regionalnych.',
            formatVolume:
              'Formatuje wolumeny na osi wolumenu, w podpowiedzi i w tabeli danych; domyślnie w skróconej formie dla aktywnych ustawień regionalnych, np. 1,2 mln.',
            candleClick:
              'Emitowane, gdy świeca zostanie kliknięta lub wybrana klawiszem Enter lub spacją.',
            activeCandleChange:
              'Emitowane, gdy wyróżniona świeca zmieni się wskaźnikiem lub klawiaturą, z null po wyczyszczeniu.',
            visibleRangeChange:
              'Emitowane z początkiem i końcem widocznego zakresu, liczonymi w świecach, przy każdym przesunięciu wykresu z oknem. Wywoływane także przy powiększaniu okna.',
          },
          'waterfall-chart': {
            ariaLabelledby:
              'Identyfikatory elementów, których tekst nazywa komponent, na przykład nagłówka, używane zamiast ariaLabel.',
            data: 'Kroki do narysowania, po kolei, każdy z etykietą i wzrostem lub spadkiem, jaki wnosi do sumy narastającej; krok sumy stoi na linii bazowej z dotychczasową sumą narastającą albo ustawia ją na własną wartość, jak saldo otwarcia. Zmiana bez wartości zostawia lukę.',
            risingColor: 'Dowolny kolor CSS dla wzrostów; domyślnie kolor sukcesu.',
            fallingColor: 'Dowolny kolor CSS dla spadków; domyślnie kolor błędu.',
            totalColor:
              'Dowolny kolor CSS dla sum; domyślnie pierwszy kolor palety wykresów.',
            showGrid: 'Rysuje linie siatki przy każdej podziałce osi wartości.',
            showValues:
              'Wypisuje każdą zmianę ze znakiem i każdą sumę za końcem jej słupka.',
            showConnectors:
              'Łączy każdy słupek z następnym na wysokości sumy narastającej między nimi.',
            xLabelOrientation:
              'Ułożenie etykiet kroków: poziomo, pod kątem 45 stopni, 90 stopni lub automatycznie, co obraca je o 45, a potem 90 stopni, gdy robi się ciasno.',
            referenceLines:
              'Przerywane linie biegnące w poprzek obszaru wykresu przy ustalonych wartościach, np. celu lub średniej, każda z opcjonalną etykietą i kolorem; oś wartości poszerza się, aby je objąć.',
            height: 'Wysokość obszaru wykresu w pikselach; szerokość wypełnia kontener.',
            size: 'Wizualny rozmiar tekstu osi i podpowiedzi.',
            animation:
              'Animacja wejścia, odtwarzana ponownie przy każdej zmianie danych: wzrost każdego słupka od poziomu, na którym się zaczyna, kaskada krok po kroku, pojawienie się lub brak.',
            animationDuration: 'Czas trwania animacji wejścia w milisekundach.',
            formatValue:
              'Formatuje wartości na osi, w podpowiedzi i w tabeli danych; domyślnie grupowane według aktywnych ustawień regionalnych.',
            stepClick:
              'Emitowane, gdy słupek zostanie kliknięty lub wybrany klawiszem Enter lub spacją.',
            activeStepChange:
              'Emitowane, gdy wyróżniony słupek zmieni się wskaźnikiem lub klawiaturą, z null po wyczyszczeniu.',
          },
          heatmap: {
            ariaLabelledby:
              'Identyfikatory elementów, których tekst nazywa komponent, na przykład nagłówka, używane zamiast ariaLabel.',
            rows: 'Etykiety wierszy od góry do dołu; każda nazywa jedną tablicę wartości.',
            columns:
              'Etykiety kolumn od lewej do prawej; każda nazywa jedną wartość w każdym wierszu.',
            values:
              'Jedna tablica na wiersz z jedną wartością na kolumnę; wartość null lub brakująca pozostawia komórkę pustą.',
            scale:
              'Sposób przypisania kolorów wartościom: jeden odcień od bladego do intensywnego w skali sekwencyjnej lub dwa odcienie rozchodzące się od neutralnego środka w skali rozbieżnej.',
            min: 'Wartość na dolnym końcu skali; domyślnie najmniejsza wartość. Mniejsze wartości przyjmują kolor końca.',
            max: 'Wartość na górnym końcu skali; domyślnie największa wartość. Większe wartości przyjmują kolor końca.',
            midpoint:
              'Wartość w neutralnym środku skali rozbieżnej; skala sięga w obie strony tak daleko jak dalszy koniec, więc równe odległości mają równą intensywność.',
            color:
              'Dowolny kolor CSS dla skali sekwencyjnej; domyślnie pierwszy kolor palety wykresów.',
            lowColor:
              'Dowolny kolor CSS dla wartości poniżej środka skali rozbieżnej; domyślnie kolor błędu.',
            highColor:
              'Dowolny kolor CSS dla wartości powyżej środka skali rozbieżnej; domyślnie kolor sukcesu.',
            showValues: 'Wypisuje każdą wartość w jej komórce, o ile się mieści.',
            showLegend: 'Pokazuje skalę kolorów z jej skrajnymi wartościami pod siatką.',
            xLabelOrientation:
              'Ułożenie etykiet kolumn: poziomo, pod kątem 45 stopni, 90 stopni lub automatycznie, co obraca je o 45, a potem 90 stopni, gdy robi się ciasno.',
            height: 'Wysokość obszaru wykresu w pikselach; szerokość wypełnia kontener.',
            size: 'Wizualny rozmiar tekstu etykiet, wartości, legendy i podpowiedzi.',
            animation:
              'Animacja wejścia, odtwarzana ponownie przy każdej zmianie danych: pojawienie się wszystkich komórek naraz, kaskadowo od lewego górnego rogu lub brak.',
            animationDuration: 'Czas trwania animacji wejścia w milisekundach.',
            formatValue:
              'Formatuje wartości w komórkach, legendzie, podpowiedzi i tabeli danych; domyślnie grupowane według aktywnych ustawień regionalnych.',
            cellClick:
              'Emitowane, gdy komórka zostanie kliknięta lub wybrana klawiszem Enter lub spacją.',
            activeCellChange:
              'Emitowane, gdy wyróżniona komórka zmieni się wskaźnikiem lub klawiaturą, z null po wyczyszczeniu.',
          },
          treemap: {
            ariaLabelledby:
              'Identyfikatory elementów, których tekst nazywa komponent, na przykład nagłówka, używane zamiast ariaLabel.',
            data: 'Elementy do narysowania, każdy z etykietą i wartością wyznaczającą rozmiar kafelka oraz opcjonalną zmianą i kolorem; element bez dodatniej wartości nie rysuje kafelka.',
            color:
              'Dowolny kolor CSS dla wszystkich kafelków; domyślnie pierwszy kolor palety wykresów.',
            colorByChange:
              'Koloruje zamiast tego każdy kafelek według jego zmiany: wzrosty i spadki przyjmują tony dodatni i ujemny, tym intensywniejsze, im większa zmiana, a kafelek bez zmiany pozostaje neutralny.',
            changeRange:
              'Wielkość zmiany, przy której kafelek osiąga pełny kolor; domyślnie największa zmiana.',
            risingColor: 'Dowolny kolor CSS dla wzrostów; domyślnie kolor sukcesu.',
            fallingColor: 'Dowolny kolor CSS dla spadków; domyślnie kolor błędu.',
            showValues:
              'Wypisuje wartość każdego kafelka, lub jego zmianę przy kolorowaniu według zmiany, pod etykietą, o ile się mieści.',
            height: 'Wysokość obszaru wykresu w pikselach; szerokość wypełnia kontener.',
            size: 'Wizualny rozmiar tekstu etykiet, wartości i podpowiedzi.',
            animation:
              'Animacja wejścia, odtwarzana ponownie przy każdej zmianie danych: wyrastanie każdego kafelka od środka, pojawienie się lub brak.',
            animationDuration: 'Czas trwania animacji wejścia w milisekundach.',
            formatValue:
              'Formatuje wartości na kafelkach, w podpowiedzi i w tabeli danych; domyślnie grupowane według aktywnych ustawień regionalnych.',
            formatChange:
              'Formatuje zmiany, które przy wartości dodatniej otrzymują znak plus; domyślnie formatValue.',
            tileClick:
              'Emitowane, gdy kafelek zostanie kliknięty lub wybrany klawiszem Enter lub spacją.',
            activeTileChange:
              'Emitowane, gdy wyróżniony kafelek zmieni się wskaźnikiem lub klawiaturą, z null po wyczyszczeniu.',
          },
          'scatter-chart': {
            ariaLabelledby:
              'Identyfikatory elementów, których tekst nazywa komponent, na przykład nagłówka, używane zamiast ariaLabel.',
            series:
              'Serie do narysowania, każda z nazwą, opcjonalnym kolorem i swoimi punktami: wartością x i wartością y, opcjonalną etykietą, np. szlakiem, oraz opcjonalnym rozmiarem, który zamienia punkt w bąbel. Punkt bez skończonej wartości x lub y jest pomijany.',
            xTitle:
              'Nazwa osi poziomej, np. Dystans; wyświetlana pod nią i odczytywana z każdym punktem.',
            yTitle:
              'Nazwa osi pionowej, np. Podejście; wyświetlana obok niej i odczytywana z każdym punktem.',
            sizeTitle:
              'Nazwa rozmiaru bąbla, np. Czas; wyświetlana w podpowiedzi i odczytywana z każdym punktem.',
            maxBubbleRadius:
              'Promień największego bąbla w pikselach; pozostałe zmniejszają się proporcjonalnie do pola.',
            showGrid: 'Rysuje linie siatki przy każdej podziałce obu osi.',
            showLegend:
              'Wyświetla legendę pod wykresem, gdy przedstawia on więcej niż jedną serię.',
            referenceLines:
              'Przerywane linie biegnące w poprzek obszaru wykresu przy ustalonych wartościach y, np. docelowym podejściu, każda z opcjonalną etykietą i kolorem; oś pionowa poszerza się, aby je objąć.',
            xReferenceLines:
              'Przerywane linie biegnące w górę obszaru wykresu przy ustalonych wartościach x, np. limicie dystansu, każda z opcjonalną etykietą i kolorem; oś pozioma poszerza się, aby je objąć.',
            height: 'Wysokość obszaru wykresu w pikselach; szerokość wypełnia kontener.',
            size: 'Wizualny rozmiar tekstu osi, legendy i podpowiedzi.',
            animation:
              'Animacja wejścia, odtwarzana ponownie przy każdej zmianie danych: wyskakiwanie każdego punktu z jego środka od lewej do prawej, pojawienie się lub brak.',
            animationDuration: 'Czas trwania animacji wejścia w milisekundach.',
            formatX:
              'Formatuje wartości x na osi, w podpowiedzi i w tabeli danych; domyślnie grupowane według aktywnych ustawień regionalnych.',
            formatY:
              'Formatuje wartości y na osi, w podpowiedzi i w tabeli danych; domyślnie grupowane według aktywnych ustawień regionalnych.',
            formatSize:
              'Formatuje rozmiary bąbli w podpowiedzi i w tabeli danych; domyślnie grupowane według aktywnych ustawień regionalnych.',
            pointClick:
              'Emitowane, gdy punkt zostanie kliknięty lub wybrany klawiszem Enter lub spacją.',
            activePointChange:
              'Emitowane, gdy wyróżniony punkt zmieni się za pomocą wskaźnika lub klawiatury, z null po wyczyszczeniu.',
          },
          'line-chart': {
            stacked:
              'Układa każdą serię na poprzednich jako wypełniony obszar, tak że wysokość stosu to ich suma.',
            ariaLabelledby:
              'Identyfikatory elementów, których tekst nazywa komponent, na przykład nagłówka, używane zamiast ariaLabel.',
            labels:
              'Nazwa każdego punktu, po jednej na wartość, będąca tytułem jego podpowiedzi i wiersza w tabeli danych; opisuje też oś x, chyba że ustawiono xTicks.',
            series:
              'Serie do wykreślenia, każda z nazwą, jedną wartością na etykietę (null pozostawia przerwę) i opcjonalnym kolorem.',
            xValues:
              'Położenie każdego punktu na osi x, po jednym na wartość w kolejności rosnącej, aby odstępy między punktami były proporcjonalne; bez ustawienia punkty są rozłożone równo według indeksu.',
            xTicks:
              'Opisane znaczniki na osi x zamiast etykiet poszczególnych punktów, każdy przy swojej wartości na skali x; nie muszą pokrywać się z żadnym punktem. Oś poszerza się, aby objąć znaczniki leżące poza punktami.',
            showAxisBreak:
              'Oznacza symbolem przerwania podstawę osi y, która nie sięga zera.',
            xLabelOrientation:
              'Sposób ułożenia etykiet osi x: poziomo, pod kątem 45 stopni, pod kątem 90 stopni lub automatycznie, czyli poziomo, dopóki się mieszczą, a przy ścisku obrócone o 45, potem o 90 stopni.',
            visibleXSpan:
              'Szerokość zakresu x widocznego naraz, w jednostkach xValues (lub indeksów); dłuższe dane otwierają się na najnowszym odcinku i przesuwają się gładzikiem, Shift + kółkiem, przeciąganiem lub strzałkami, a oś y dopasowuje się do widocznych punktów. Uszczypnięcie na gładziku lub Ctrl + kółko poszerza lub zawęża okno.',
            curve: 'Sposób, w jaki linia wygina się między punktami.',
            showArea: 'Wypełnia obszar pod każdą linią jasnym odcieniem jej koloru.',
            showPoints: 'Oznacza każdą wartość punktem.',
            connectGaps:
              'Prowadzi każdą linię dalej przez brakujące wartości zamiast ją tam przerywać, dzięki czemu serie mierzone w różnych punktach pozostają każda jedną linią.',
            showGrid: 'Rysuje poziome linie siatki przy każdej podziałce osi y.',
            showLegend:
              'Wyświetla legendę pod wykresem, gdy przedstawia on więcej niż jedną serię.',
            yMin: 'Dolna granica osi y; wyznaczana na podstawie danych, gdy nie jest ustawiona.',
            yMax: 'Górna granica osi y; wyznaczana na podstawie danych, gdy nie jest ustawiona.',
            maxYStep:
              'Największy odstęp między znacznikami osi y; szerszy zakres dostaje więcej znaczników zamiast większych odstępów.',
            height: 'Wysokość obszaru wykresu w pikselach; szerokość wypełnia kontener.',
            size: 'Wizualny rozmiar tekstu osi, legendy i podpowiedzi.',
            animation:
              'Animacja wejścia, odtwarzana ponownie przy każdej zmianie danych: rysowanie każdej linii, odsłanianie od lewej do prawej, pojawienie się, wyrastanie od linii bazowej lub brak.',
            animationDuration: 'Czas trwania animacji wejścia w milisekundach.',
            formatValue:
              'Formatuje wartości na osi, w podpowiedzi i w tabeli danych; domyślnie grupowane według aktywnych ustawień regionalnych.',
            pointClick:
              'Emitowane, gdy punkt zostanie kliknięty lub wybrany klawiszem Enter lub spacją.',
            activePointChange:
              'Emitowane, gdy wyróżniony punkt zmieni się za pomocą wskaźnika lub klawiatury, z null po wyczyszczeniu.',
            visibleRangeChange:
              'Emitowane z początkiem i końcem widocznego zakresu x przy każdym przesunięciu wykresu z oknem. Wywoływane także przy powiększaniu okna.',
            referenceLines:
              'Przerywane linie biegnące w poprzek obszaru wykresu przy ustalonych wartościach, np. celu lub średniej, każda z opcjonalną etykietą i kolorem; oś y poszerza się, aby je objąć, chyba że yMin lub yMax je odcina.',
          },
          'pie-chart': {
            ariaLabelledby:
              'Identyfikatory elementów, których tekst nazywa komponent, na przykład nagłówka, używane zamiast ariaLabel.',
            data: 'Wycinki rysowane zgodnie z ruchem wskazówek zegara od godziny dwunastej, każdy z etykietą, wartością i opcjonalnym kolorem.',
            variant: 'Pełne koło lub pierścień z pustym środkiem.',
            showLegend: 'Wyświetla pod wykresem legendę wszystkich wycinków.',
            showPercentages:
              'Dodaje do wpisu legendy każdego wycinka jego udział w całości.',
            height:
              'Największa średnica wykresu w pikselach; zmniejsza się, aby zmieścić się w węższym kontenerze.',
            size: 'Wizualny rozmiar tekstu legendy i podpowiedzi.',
            animation:
              'Animacja wejścia, odtwarzana ponownie przy każdej zmianie danych: zakreślenie zgodnie z ruchem wskazówek zegara, wzrost od środka, pojawienie się lub brak.',
            animationDuration: 'Czas trwania animacji wejścia w milisekundach.',
            formatValue:
              'Formatuje wartości w podpowiedzi i w tabeli danych; domyślnie grupowane według aktywnych ustawień regionalnych.',
            sliceClick:
              'Emitowane, gdy wycinek zostanie kliknięty lub wybrany klawiszem Enter lub spacją.',
            activeSliceChange:
              'Emitowane, gdy wyróżniony wycinek zmieni się za pomocą wskaźnika lub klawiatury, z null po wyczyszczeniu.',
            showTotal: 'Pokazuje sumę wszystkich wycinków na środku pierścienia.',
            totalLabel: 'Podpis pod sumą pierścienia; domyślnie zlokalizowane „Suma”.',
          },
          sparkline: {
            ariaLabelledby:
              'Identyfikatory elementów, których tekst nazywa komponent, na przykład nagłówka, używane zamiast ariaLabel.',
            data: 'Wartości do narysowania, od najstarszej; null zostawia lukę.',
            variant:
              'Rysuje wartości jako linię, linię nad wypełnionym obszarem lub słupki.',
            curve:
              'Jak linia lub obszar wygina się między wartościami: prosto, płynnie lub schodkowo.',
            markers:
              'Wyróżnione wartości: najnowsza, najnowsza wraz z najwyższą i najniższą, wszystkie wartości lub żadna. Linia lub obszar oznacza je kropką; przy słupkach pozostałe są przygaszone.',
            color: 'Dowolny kolor CSS; domyślnie pierwszy kolor palety wykresów.',
            startAtZero:
              'Zaczyna skalę linii lub obszaru od zera, aby wysokość pokazywała rzeczywistą wielkość każdej wartości, a nie zbliżenie jej wahań. Słupki zawsze zaczynają się od zera.',
            showTooltip:
              'Pokazuje wartość pod wskaźnikiem w podpowiedzi, po najechaniu lub podczas przesuwania po niej palcem.',
            height: 'Wysokość w pikselach; szerokość wypełnia kontener.',
            animation:
              'Animacja wejścia, odtwarzana ponownie przy każdej zmianie danych: rysowanie linii lub wzrost słupków, stopniowe pojawienie się lub brak.',
            animationDuration: 'Czas trwania animacji wejścia w milisekundach.',
            formatValue:
              'Formatuje wartości w podpowiedzi i te odczytywane technologiom wspomagającym; domyślnie grupowane według aktywnego języka.',
          },
          stat: {
            label: 'Nazwa wskaźnika, wyświetlana nad nim.',
            value: 'Wartość dla bieżącego okresu.',
            previousValue:
              'Wartość dla poprzedniego okresu; zmiana względem niej pojawia się pod wartością.',
            changeFormat:
              'Pokazuje zmianę jako procent poprzedniej wartości albo jako różnicę; zmiana od zera zawsze pokazuje różnicę.',
            invertTone:
              'Traktuje wzrost jako zły, a spadek jako dobry, jak w przypadku kosztów, zamieniając ton pozytywny i negatywny.',
            caption: 'Tekst po zmianie, np. „w porównaniu z poprzednim miesiącem”.',
            sparkline:
              'Wartości sparkline pod wskaźnikiem, od najstarszej; null zostawia lukę.',
            sparklineVariant:
              'Rysuje sparkline jako linię, linię nad wypełnionym obszarem lub słupki.',
            variant:
              'Kafelek z obramowaniem, subtelne wypełnienie lub brak powierzchni, do umieszczenia w karcie.',
            size: 'Wizualny rozmiar tekstu, odstępów i sparkline.',
            formatValue:
              'Formatuje wartość, zmianę bezwzględną i wartości sparkline; domyślnie grupowane według aktywnego języka.',
          },
          gauge: {
            ariaLabelledby:
              'Identyfikatory elementów, których tekst nazywa komponent, na przykład nagłówka, używane zamiast ariaLabel.',
            value:
              'Wartość do pokazania; wartość spoza skali wypełnia łuk do bliższego końca.',
            min: 'Początek skali, na lewym końcu łuku.',
            max: 'Koniec skali, na prawym końcu łuku.',
            bands:
              'Odcinki skali rysowane w pierścieniu wokół łuku, każdy z początkiem, końcem oraz opcjonalną etykietą i kolorem; wartość na granicy dwóch przedziałów należy do późniejszego.',
            caption:
              'Tekst pod wartością; domyślnie etykieta przedziału, w którym leży wartość.',
            color:
              'Dowolny kolor CSS łuku; domyślnie kolor przedziału, w którym leży wartość, lub pierwszy kolor palety wykresów.',
            showLimits: 'Pokazuje minimum i maksimum pod końcami łuku.',
            width:
              'Największa szerokość wskaźnika w pikselach; zwęża się w węższym kontenerze.',
            size: 'Wizualny rozmiar podpisu i granic.',
            animation:
              'Animacja wejścia, odtwarzana ponownie przy każdej zmianie ustawień animacji: wypełnienie łuku do wartości, pojawienie się lub brak. Obie płynnie przesuwają też łuk do każdej nowej wartości.',
            animationDuration:
              'Czas trwania animacji wejścia oraz przejścia do nowej wartości w milisekundach.',
            formatValue:
              'Formatuje wartość, granice i odczytywane wartości; domyślnie grupowane według aktywnego języka.',
          },
          timeline: {
            items: 'Zdarzenia do wyświetlenia, w kolejności.',
            orientation: 'Kierunek, w którym biegnie oś czasu.',
            align:
              'Rozmieszczenie treści względem linii; alternate dotyczy tylko pionowych osi czasu.',
            size: 'Wizualny rozmiar osi czasu.',
          },
          toast: {
            size: 'Wizualny rozmiar stosowany do każdego powiadomienia w stosie.',
            position: 'Róg lub krawędź okna, do której przypięty jest stos powiadomień.',
            dismissible: 'Pokazuje przycisk zamknięcia na każdym powiadomieniu.',
            'ToastService.show':
              'Pokazuje powiadomienie i zwraca jego id. Jego treść i tytuł przyjmują zwykły tekst albo segmenty z wyróżnieniem. Akcja dodaje przycisk, który także zamyka powiadomienie.',
            'ToastService.success':
              'Pokazuje powiadomienie o powodzeniu i zwraca jego id.',
            'ToastService.error': 'Pokazuje powiadomienie o błędzie i zwraca jego id.',
            'ToastService.warning':
              'Pokazuje powiadomienie ostrzegawcze i zwraca jego id.',
            'ToastService.info': 'Pokazuje powiadomienie informacyjne i zwraca jego id.',
            'ToastService.dismiss':
              'Usuwa powiadomienie o podanym id, jeśli nadal jest widoczne.',
            'ToastService.clear': 'Usuwa wszystkie widoczne obecnie powiadomienia.',
            'ToastService.pause':
              'Wstrzymuje każde odliczanie do automatycznego zamknięcia, zachowując czas pozostały każdemu powiadomieniu.',
            'ToastService.resume': 'Wznawia odliczania wstrzymane przez pause.',
          },
          input: {
            ariaLabelledby:
              'Identyfikatory elementów, których tekst nazywa pole, na przykład etykiety poza komponentem, przekazywane do natywnego atrybutu aria-labelledby.',
            changed: 'Emitowane z nową wartością przy każdej jej zmianie.',
            spellcheck:
              'Wartość natywnego atrybutu spellcheck, a przy braku ustawienia obowiązuje domyślne zachowanie przeglądarki.',
            keepIcon:
              'Zachowuje widoczność wiodącej ikony, gdy pole ma wartość; przy false ikona pojawia się tylko razem z placeholderem.',
            role: 'Rola ARIA zastosowana do natywnego pola, np. combobox dla hosta typeahead.',
            ariaExpanded:
              'Stan rozwinięcia kontrolowanego okienka, przekazywany jako aria-expanded.',
            ariaControls:
              'id elementu okienka kontrolowanego przez pole, przekazywane jako aria-controls.',
            ariaActivedescendant:
              'id aktywnej opcji w kontrolowanym okienku, przekazywane jako aria-activedescendant.',
            ariaAutocomplete:
              'Wskazówka zachowania autouzupełniania, przekazywana jako aria-autocomplete.',
            labelIcon: 'Opcjonalny komponent ikony wyświetlany przed tekstem etykiety.',
            label: 'Etykieta wyświetlana nad polem.',
            type: 'Natywny typ pola (password dodaje wbudowany przycisk pokaż/ukryj).',
            placeholder: 'Tekst zastępczy wyświetlany, gdy pole jest puste.',
            typedPlaceholder:
              'Podpowiedzi wpisywane do pustego pola znak po znaku z migającym kursorem, zastępowane kolejno w pętli; przy ograniczonym ruchu zmieniają się w całości. Zastępuje placeholder, gdy jest ustawiony.',
            size: 'Wizualny rozmiar pola.',
            hint: 'Tekst pomocniczy pod polem, ukryty gdy występuje błąd.',
            errorMsg:
              'Komunikat o błędzie pod polem, zastępujący podpowiedź i oznaczający pole jako nieprawidłowe.',
            disabled: 'Wyłącza pole.',
            readonly: 'Wyświetla pole tylko do odczytu.',
            required: 'Oznacza pole jako wymagane.',
            optional:
              'Dodaje po etykiecie wyszarzony dopisek „(opcjonalnie)”, chyba że ustawiono też required.',
            autocomplete: 'Wartość natywnego atrybutu autocomplete.',
            list: 'id elementu <datalist> do powiązania z natywnymi podpowiedziami.',
            autofocus: 'Ustawia fokus na polu raz, po pierwszym renderowaniu.',
            showPasswordToggle: 'Wyświetla przycisk pokaż/ukryj dla pól password.',
            clearable: 'Wyświetla przycisk czyszczenia, gdy pole ma wartość.',
            id: 'id stosowane do natywnego pola i atrybutu for etykiety, generowane automatycznie gdy pominięte.',
            value: 'Bieżąca wartość pola, dwukierunkowo wiązalna przez [(value)].',
            blurred: 'Emitowane, gdy pole traci fokus.',
            focused: 'Emitowane, gdy pole otrzymuje fokus.',
            clear: 'Czyści bieżącą wartość i przywraca fokus do pola.',
            focus: 'Przenosi fokus klawiatury na natywne pole bazowe.',
            togglePasswordVisibility:
              'Przełącza widoczność hasła dla pól type="password".',
            icon: 'Komponent ikony wiodącej renderowany przed tekstem.',
            maxLength: 'Maksymalna liczba znaków akceptowana przez pole.',
            minLength:
              'Minimalna liczba znaków, przekazywana jako natywny atrybut minlength.',
          },
          'number-input': {
            allowNegative:
              'Czy dozwolone są wartości ujemne; gdy false, wartość ma dolną granicę 0.',
            ariaLabelledby:
              'Identyfikatory elementów, których tekst nazywa pole, na przykład etykiety poza komponentem, przekazywane do natywnego atrybutu aria-labelledby.',
            labelIcon: 'Opcjonalny komponent ikony wyświetlany przed tekstem etykiety.',
            label: 'Etykieta wyświetlana nad polem.',
            placeholder: 'Tekst zastępczy wyświetlany, gdy pole jest puste.',
            size: 'Wizualny rozmiar pola.',
            hint: 'Tekst pomocniczy pod polem, ukryty gdy występuje błąd.',
            errorMsg:
              'Komunikat o błędzie pod polem, zastępujący podpowiedź i oznaczający pole jako nieprawidłowe.',
            disabled: 'Wyłącza pole.',
            readonly: 'Wyświetla pole tylko do odczytu.',
            required: 'Oznacza pole jako wymagane.',
            optional:
              'Dodaje po etykiecie wyszarzony dopisek „(opcjonalnie)”, chyba że ustawiono też required.',
            min: 'Wartość minimalna; wpisane wartości są do niej ograniczane po opuszczeniu pola.',
            max: 'Wartość maksymalna; wpisane wartości są do niej ograniczane po opuszczeniu pola.',
            step: 'Wartość dodawana lub odejmowana przy każdym kroku klawiszami strzałek.',
            decimals:
              'Stała liczba miejsc dziesiętnych, np. 2 dla 4.50; wpisane wartości są do niej zaokrąglane po opuszczeniu pola.',
            maxDigits:
              'Ogranicza liczbę znaków przyjmowanych przez pole oraz jego szerokość; sześć znaków, gdy nie podano.',
            id: 'id stosowane do natywnego pola i atrybutu for etykiety, generowane automatycznie gdy pominięte.',
            value:
              'Bieżąca wartość pola; null gdy puste, dwukierunkowo wiązalna przez [(value)].',
            changed: 'Emitowane z nową wartością przy każdej jej zmianie.',
            focused: 'Emitowane, gdy pole otrzymuje fokus.',
            blurred: 'Emitowane, gdy pole traci fokus.',
            focus: 'Przenosi fokus klawiatury na natywne pole bazowe.',
          },
          accordion: {
            size: 'Wizualny rozmiar akordeonu; każdy element go dziedziczy.',
            multi: 'Pozwala rozwinąć wiele elementów jednocześnie.',
            headingLevel:
              'Poziom nagłówka (1-6) stosowany do nagłówka każdego elementu, dzięki czemu akordeon wpasowuje się w konspekt strony.',
            highlightExpanded:
              'Zabarwia nagłówek otwartego elementu i nadaje etykiecie, ikonie i strzałce kolor marki, aby wyróżniał się na tle zamkniętych.',
            expandedValues:
              'Wartości rozwiniętych elementów, dwukierunkowo wiązalne przez [(expandedValues)]; ich ustawienie otwiera elementy od początku. Bez multi otwarty pozostaje tylko pierwszy w kolejności dokumentu.',
          },
          alert: {
            dismissible:
              'Wyświetla przycisk zamknięcia, który pozwala użytkownikowi zamknąć alert.',
            variant: 'Semantyczny schemat kolorów sterujący ikoną i paletą alertu.',
            visible:
              'Określa, czy alert jest widoczny, dwukierunkowo wiązalne przez [(visible)].',
            dismissed: 'Emitowane, gdy użytkownik zamknie alert przyciskiem zamknięcia.',
            dismiss: 'Ukrywa alert i emituje zdarzenie dismissed.',
            size: 'Skaluje razem tekst, ikonę i odstęp.',
            icon: 'Zastępuje domyślną ikonę statusu wariantu dowolnym komponentem ikony.',
            live: 'Sposób, w jaki technologie wspomagające ogłaszają alert: auto przerywa przy error i warning, a przy pozostałych czeka na swoją kolej, assertive lub polite stosuje jeden z tych trybów do każdego wariantu, a off niczego nie ogłasza, dla statycznego tekstu strony.',
          },
          avatar: {
            src: 'Adres URL obrazu do wyświetlenia; w razie braku używa inicjałów, a następnie ogólnej ikony użytkownika.',
            alt: 'Tekst alternatywny dla obrazu awatara.',
            initials: 'Inicjały wyświetlane, gdy nie podano źródła obrazu.',
            size: 'Predefiniowana średnica awatara.',
            shape: 'Kontur awatara: okrągły lub zaokrąglony kwadrat.',
          },
          badge: {
            variant: 'Semantyczny schemat kolorów odznaki.',
            size: 'Wizualny rozmiar odznaki.',
            shape:
              'Zewnętrzny kształt odznaki (pill dopasowuje się do treści, pin renderuje się jako koło dla pojedynczych znaków).',
            uppercase: 'Wyświetla treść w całości wielkimi literami.',
          },
          button: {
            variant: 'Wizualny styl przycisku, sterujący jego kolorem i wyróżnieniem.',
            size: 'Wizualny rozmiar przycisku.',
            type: 'Natywny atrybut type stosowany do bazowego elementu button.',
            disabled: 'Wyłącza przycisk i blokuje zdarzenia kliknięcia.',
            loading: 'Zamienia etykietę na spinner, zachowując renderowaną szerokość.',
            fullWidth: 'Rozciąga przycisk, aby wypełnił szerokość swojego kontenera.',
            align:
              'Wyrównuje zawartość w przycisku szerszym od niej, na przykład o pełnej szerokości. Początek i koniec podążają za kierunkiem tekstu.',
            uppercase: 'Wyświetla etykietę w całości wielkimi literami.',
            ariaLabel:
              'Dostępna etykieta przycisku, gdy jego treść nie jest wystarczająco opisowa.',
            ariaCurrent:
              'Wartość natywnego atrybutu aria-current, oznaczająca przycisk jako bieżący element w zestawie.',
            clicked:
              'Emitowane po aktywacji przycisku, blokowane gdy wyłączony lub ładuje się.',
            icon: 'Opcjonalny komponent ikony renderowany po lewej stronie etykiety.',
            ariaLabelledby:
              'Identyfikatory elementów, których tekst nazywa przycisk, przekazywane do natywnego atrybutu aria-labelledby.',
            ariaDescribedby:
              'Identyfikatory elementów opisujących przycisk, np. podpowiedzi, przekazywane do natywnego atrybutu aria-describedby.',
            ariaExpanded:
              'Czy treść, którą przycisk pokazuje i ukrywa, jest rozwinięta, przekazywane do natywnego atrybutu aria-expanded.',
            ariaControls:
              'Identyfikator elementu, który przycisk pokazuje, ukrywa lub w inny sposób kontroluje, przekazywany do natywnego atrybutu aria-controls.',
            focus: 'Przenosi fokus klawiatury na bazowy natywny przycisk.',
          },
          'button-link': {
            variant: 'Wizualny styl odnośnika, sterujący jego kolorem i wyróżnieniem.',
            size: 'Wizualny rozmiar odnośnika.',
            disabled:
              'Oznacza odnośnik jako niedostępny przez aria-disabled, usuwa go z kolejności tabulacji i blokuje nawigację.',
            fullWidth: 'Rozciąga odnośnik, aby wypełnił szerokość swojego kontenera.',
            align:
              'Wyrównuje zawartość w odnośniku szerszym od niej, na przykład o pełnej szerokości. Początek i koniec podążają za kierunkiem tekstu.',
            uppercase: 'Wyświetla etykietę w całości wielkimi literami.',
            icon: 'Opcjonalny komponent ikony renderowany przed etykietą.',
          },
          card: {
            variant: 'Wizualny styl powierzchni karty.',
            padding: 'Predefiniowane wypełnienie obszaru treści karty.',
            headerAlign: 'Poziome wyrównanie treści nagłówka.',
            fullWidth: 'Rozciąga kartę, aby wypełniła dostępną szerokość.',
            headerDivider: 'Wyświetla linię oddzielającą nagłówek od treści.',
          },
          checkbox: {
            ariaLabelledby:
              'Identyfikatory elementów, których tekst nazywa pole, na przykład etykiety poza komponentem, przekazywane do natywnego atrybutu aria-labelledby.',
            truncate: 'Skraca zbyt długą etykietę i pokazuje pełny tekst w dymku.',
            ariaLabel:
              'Dostępna nazwa pola wyboru, gdy nie jest renderowana widoczna etykieta.',
            checked:
              'Bieżący stan zaznaczenia, dwukierunkowo wiązalny przez [(checked)].',
            count: 'Dodatkowa wartość wyświetlana przyciemniona zaraz po etykiecie.',
            disabled: 'Wyłącza pole wyboru.',
            readonly:
              'Pozostawia kontrolkę fokusowalną i ogłaszaną, blokując zmiany, w przeciwieństwie do disabled.',
            errorMsg:
              'Komunikat o błędzie pod polem, zastępujący podpowiedź i oznaczający pole jako nieprawidłowe.',
            hint: 'Tekst pomocniczy pod polem, ukryty gdy występuje błąd.',
            id: 'id stosowane do natywnego pola i atrybutu for etykiety, generowane automatycznie gdy pominięte.',
            indeterminate: 'Renderuje pole wyboru w wizualnie nieokreślonym stanie.',
            label: 'Etykieta tekstowa renderowana obok pola wyboru.',
            required: 'Oznacza pole wyboru jako wymagane.',
            size: 'Wizualny rozmiar pola wyboru.',
            changed:
              'Emitowane z nowym stanem zaznaczenia, gdy użytkownik przełączy pole wyboru.',
          },
          'code-input': {
            changed: 'Emitowane z nową wartością przy każdej jej zmianie.',
            disabled: 'Wyłącza wszystkie komórki cyfr.',
            errorMsg:
              'Komunikat o błędzie pod polem, zastępujący podpowiedź i oznaczający pole jako nieprawidłowe.',
            hint: 'Tekst pomocniczy pod polem, ukryty gdy występuje błąd.',
            id: 'id stosowane do komórek cyfr i atrybutu for etykiety, generowane automatycznie gdy pominięte.',
            labelIcon: 'Opcjonalny komponent ikony wyświetlany przed tekstem etykiety.',
            label: 'Etykieta tekstowa renderowana nad polem.',
            ariaLabelledby:
              'Identyfikatory elementów, których tekst nazywa pole, na przykład etykiety poza komponentem, przekazywane do natywnego atrybutu aria-labelledby.',
            length: 'Liczba komórek cyfr, z których składa się kod.',
            placeholder: 'Tekst zastępczy rozłożony po jednym znaku na komórkę.',
            readonly: 'Wyświetla pole tylko do odczytu.',
            required: 'Oznacza pole jako wymagane.',
            optional:
              'Dodaje po etykiecie wyszarzony dopisek „(opcjonalnie)”, chyba że ustawiono też required.',
            size: 'Wizualny rozmiar każdej komórki cyfry.',
            value: 'Bieżąca wartość kodu, dwukierunkowo wiązalna przez [(value)].',
            completed: 'Emitowane z pełnym kodem, gdy wprowadzono każdą cyfrę.',
            focus:
              'Przenosi fokus klawiatury na następną pustą cyfrę (lub ostatnią, gdy pole jest pełne).',
            allowAllChars:
              'Zezwala na dowolny znak niebędący białym; w przeciwnym razie akceptowane są tylko cyfry.',
          },
          'color-picker': {
            compact:
              'Pokazuje przycisk jako samą próbkę koloru, bez wartości i przycisku czyszczenia.',
            ariaLabelledby:
              'Identyfikatory elementów, których tekst nazywa pole, na przykład etykiety poza komponentem, przekazywane do natywnego atrybutu aria-labelledby.',
            disabled: 'Wyłącza pole.',
            errorMsg:
              'Komunikat o błędzie pod polem, zastępujący podpowiedź i oznaczający pole jako nieprawidłowe.',
            format: 'Format wyjściowy emitowanej wartości koloru (hex, rgb lub hsl).',
            hint: 'Tekst pomocniczy pod polem, ukryty gdy występuje błąd.',
            id: 'id stosowane do elementu wyzwalającego i atrybutu for etykiety, generowane automatycznie gdy pominięte.',
            labelIcon: 'Opcjonalny komponent ikony wyświetlany przed tekstem etykiety.',
            label: 'Etykieta tekstowa renderowana nad polem.',
            placeholder:
              'Tekst zastępczy wyświetlany na elemencie wyzwalającym, gdy nie wybrano koloru.',
            presets:
              'Predefiniowane próbki kolorów wyświetlane na dole popovera; przekaż pustą tablicę, aby je ukryć.',
            readonly:
              'Wyświetla pole tylko do odczytu, uniemożliwiając otwarcie popovera.',
            required: 'Oznacza pole jako wymagane.',
            optional:
              'Dodaje po etykiecie wyszarzony dopisek „(opcjonalnie)”, chyba że ustawiono też required.',
            showAlpha: 'Wyświetla suwak alfa i uwzględnia alfę w emitowanej wartości.',
            clearable: 'Czy pokazywać przycisk czyszczenia, gdy wartość jest ustawiona.',
            size: 'Wizualny rozmiar elementu wyzwalającego selektor.',
            value: 'Bieżący ciąg koloru, dwukierunkowo wiązalny przez [(value)].',
            changed: 'Emitowane z nowym ciągiem koloru, gdy zmieni się wybór.',
            cycleInputMode:
              'Przełącza wiersz wprowadzania popovera między ciągiem hex a kanałami RGB.',
            hasEyeDropper:
              'Zwraca informację, czy przeglądarka obsługuje API EyeDropper.',
            onHexInput:
              'Stosuje wpisany tekst hex do bieżącego koloru w trakcie edycji przez użytkownika.',
            onPopoverCloseRequested:
              'Zamyka popover, gdy użytkownik kliknie poza selektorem.',
          },
          'copy-button': {
            ariaLabel:
              'Dostępna nazwa przycisku, w razie braku używa tłumaczenia z aktywnej lokalizacji.',
            size: 'Wizualny rozmiar przycisku.',
            value: 'Tekst zapisywany do schowka po naciśnięciu przycisku.',
          },
          divider: {
            label: 'Opcjonalna wyśrodkowana etykieta renderowana w linii separatora.',
            orientation: 'Orientacja, w której biegnie linia separatora.',
            thick: 'Renderuje grubszą linię podziału.',
          },
          'eagami-wordmark': {
            variant:
              'Wariant treści: default to sam znak słowny, byline dodaje wiersz autorski, tagline dodaje hasło.',
            layout: 'Układa znak słowny w stos wielowierszowy lub w jednej linii.',
            size: 'Rozmiar czcionki tekstu marki w px lub inherit, aby dopasować go do otaczającego tekstu; reszta znaku słownego skaluje się od niego.',
            linked:
              'Wyświetla znak słowny jako link do eagami.com; wyłącz, aby osadzić go we własnym linku lub kontekście statycznym.',
          },
          'empty-state': {
            title: 'Tekst nagłówka wyświetlany nad opisem.',
            description: 'Tekst pomocniczy wyświetlany pod tytułem.',
            size: 'Wizualny rozmiar bloku stanu pustego.',
            headingLevel:
              'Poziom nagłówka użyty dla tytułu, aby pasował do otaczającej struktury dokumentu.',
            bordered: 'Renderuje przerywane obramowanie wokół bloku.',
            icon: 'Opcjonalny komponent ikony renderowany w obszarze mediów nad tytułem.',
          },
          paginator: {
            groupThousands: 'Grupuje tysiące przecinkami w zakresie i numerach stron.',
            size: 'Rozmiar wizualny paginatora i jego elementów.',
            align:
              'Poziome wyrównanie elementów sterujących paginatora w ich kontenerze.',
            disabled: 'Wyłącza wszystkie elementy sterujące paginatora.',
            page: 'Bieżący numer strony, dwukierunkowo wiązalny przez [(page)].',
            pageSize:
              'Liczba elementów wyświetlanych na stronie, dwukierunkowo wiązalna przez [(pageSize)].',
            pageSizeOptions:
              'Wybieralne rozmiary stron dostępne w selektorze rozmiaru strony.',
            showPageSizeSelector: 'Wyświetla element sterujący wyboru rozmiaru strony.',
            showRangeLabel: 'Wyświetla etykietę opisującą zakres widocznych elementów.',
            totalItems: 'Łączna liczba elementów używana do obliczenia liczby stron.',
            changed:
              'Emitowane, gdy użytkownik zmieni bieżącą stronę lub rozmiar strony.',
            goToPage:
              'Przechodzi do podanej strony, ograniczonej do prawidłowego zakresu.',
            nextPage: 'Przechodzi do następnej strony, jeśli istnieje.',
            prevPage: 'Przechodzi do poprzedniej strony, jeśli istnieje.',
            showAllOption:
              'Oferuje po opcjach rozmiar strony „Wszystkie”, emitując po wybraniu PAGE_SIZE_ALL jako rozmiar strony.',
            pageSizeLabel:
              'Co liczy wybór rozmiaru strony: zlokalizowaną etykietę „Wierszy”, „Elementów”, „Wyników”, „Produktów”, „Rekordów”, „Wpisów”, „Postów”, „Artykułów” lub „Miesięcy” na stronę.',
          },
          'progress-bar': {
            variant: 'Wariant kolorystyczny paska.',
            size: 'Wizualna grubość paska.',
            value: 'Bieżąca wartość postępu.',
            max: 'Wartość, przy której pasek jest pełny.',
            buffer:
              'Zbuforowana pozycja przed wartością, pokazana w bledszym odcieniu koloru wypełnienia.',
            showPercentage: 'Wyświetla bieżący procent obok paska.',
            indeterminate:
              'Odtwarza zapętloną animację dla postępu o nieznanym czasie trwania.',
            label: 'Etykieta tekstowa renderowana nad paskiem.',
          },
          radio: {
            disabled: 'Wyłącza tę opcję.',
            id: 'id stosowane do natywnego pola radio i atrybutu for etykiety, generowane automatycznie gdy pominięte.',
            label: 'Etykieta tekstowa renderowana obok pola radio.',
            value:
              'Wartość, którą ta opcja wnosi do swojej grupy nadrzędnej po zaznaczeniu.',
          },
          'range-slider': {
            ariaLabelHigh:
              'Dostępna etykieta dla wysokiego (końcowego) uchwytu, w razie braku używa etykiety pola.',
            ariaLabelledby:
              'Identyfikatory elementów, których tekst nazywa pole, na przykład etykiety poza komponentem, przekazywane do natywnego atrybutu aria-labelledby.',
            ariaLabelLow:
              'Dostępna etykieta dla niskiego (początkowego) uchwytu, w razie braku używa etykiety pola.',
            disabled: 'Wyłącza suwak.',
            readonly:
              'Pozostawia kontrolkę fokusowalną i ogłaszaną, blokując zmiany, w przeciwieństwie do disabled.',
            errorMsg:
              'Komunikat o błędzie pod suwakiem, zastępujący podpowiedź i oznaczający pole jako nieprawidłowe.',
            formatValue: 'Formater stosowany do każdej wartości przed jej wyświetleniem.',
            hint: 'Tekst pomocniczy pod suwakiem, ukryty gdy występuje błąd.',
            id: 'id stosowane do suwaka, generowane automatycznie gdy pominięte.',
            labelIcon: 'Opcjonalny komponent ikony wyświetlany przed tekstem etykiety.',
            label: 'Etykieta tekstowa renderowana nad suwakiem.',
            max: 'Najwyższa wartość, jaką może osiągnąć którykolwiek uchwyt.',
            min: 'Najniższa wartość, jaką może osiągnąć którykolwiek uchwyt.',
            required: 'Oznacza pole jako wymagane.',
            optional:
              'Dodaje po etykiecie wyszarzony dopisek „(opcjonalnie)”, chyba że ustawiono też required.',
            showMinMaxLabels: 'Wyświetla granice min i maks na końcach ścieżki.',
            showValue: 'Wyświetla bieżące wartości niską i wysoką obok suwaka.',
            size: 'Wizualny rozmiar ścieżki i uchwytów.',
            step: 'Przyrost, do którego każdy uchwyt przyciąga się podczas przesuwania.',
            value:
              'Bieżąca krotka zakresu [low, high], dwukierunkowo wiązalna przez [(value)].',
            changed:
              'Emitowane z nową krotką [low, high], gdy przesunie się którykolwiek uchwyt.',
            commitThumb:
              'Przyciąga uchwyt do najbliższego kroku, ogranicza go do granic i wiąże przeciwnym uchwytem.',
            groupThousands:
              'Grupuje wyświetlane wartości separatorami tysięcy, ignorowane gdy podano niestandardowy formatValue.',
            formatDisplay:
              'Formatuje wartość do wyświetlenia, stosując grupowanie tysięcy, chyba że ustawiono niestandardową funkcję formatValue.',
          },
          rating: {
            allowHalf:
              'Zezwala na dokładność do połowy gwiazdki, umożliwiając zmianę wartości o 0,5.',
            changed: 'Emitowane z nową wartością przy każdej jej zmianie.',
            clearable: 'Kliknięcie bieżącej wartości czyści ocenę z powrotem do 0.',
            disabled: 'Wyłącza ocenę.',
            errorMsg:
              'Komunikat o błędzie pod oceną, zastępujący podpowiedź i oznaczający ją jako nieprawidłową.',
            halfIcon:
              'Klasa komponentu standalone renderowana dla pozycji połówkowych, gdy allowHalf jest włączone.',
            hint: 'Tekst pomocniczy pod oceną, ukryty gdy występuje błąd.',
            icon: 'Klasa komponentu standalone renderowana dla pozycji pustych i pełnych.',
            id: 'id stosowane do oceny i jej etykiety, generowane automatycznie gdy pominięte.',
            labelIcon: 'Opcjonalny komponent ikony wyświetlany przed tekstem etykiety.',
            label: 'Etykieta tekstowa renderowana nad oceną.',
            ariaLabelledby:
              'Identyfikatory elementów, których tekst nazywa pole, na przykład etykiety poza komponentem, przekazywane do natywnego atrybutu aria-labelledby.',
            max: 'Najwyższa wartość oceny i liczba renderowanych gwiazdek.',
            min: 'Najniższa wartość oceny, jaką użytkownik może wybrać.',
            readonly:
              'Renderuje ocenę tylko do wyświetlania, ignorując kliknięcia i wprowadzanie z klawiatury.',
            required: 'Oznacza ocenę jako wymaganą.',
            optional:
              'Dodaje po etykiecie wyszarzony dopisek „(opcjonalnie)”, chyba że ustawiono też required.',
            size: 'Wizualny rozmiar oceny.',
            value: 'Bieżąca wartość oceny, dwukierunkowo wiązalna przez [(value)].',
            hoverChanged:
              'Emitowane z podglądaną wartością podczas najechania, oraz null, gdy kursor opuści element.',
            iconForState:
              'Zwraca klasę komponentu do utworzenia dla danego stanu gwiazdki.',
            stateFor:
              'Ustala stan renderowania (pusty, połówkowy lub pełny) dla pozycji gwiazdki.',
          },
          skeleton: {
            animated:
              'Odtwarza pulsujący efekt poświaty, automatycznie wyłączany, gdy użytkownik preferuje ograniczony ruch.',
            height:
              'Jawna wysokość CSS stosowana do elementu zastępczego, domyślnie przyjmująca naturalny rozmiar kształtu, gdy pominięta.',
            variant:
              'Predefiniowany kształt elementu zastępczego: linia tekstu, koło lub prostokąt.',
            width:
              'Jawna szerokość CSS stosowana do elementu zastępczego, domyślnie przyjmująca naturalny rozmiar kształtu, gdy pominięta.',
          },
          slider: {
            ariaLabel:
              'Dostępna etykieta stosowana, gdy nie jest renderowana widoczna etykieta.',
            ariaLabelledby:
              'Identyfikatory elementów, których tekst nazywa pole, na przykład etykiety poza komponentem, przekazywane do natywnego atrybutu aria-labelledby.',
            disabled: 'Wyłącza suwak.',
            readonly:
              'Pozostawia kontrolkę fokusowalną i ogłaszaną, blokując zmiany, w przeciwieństwie do disabled.',
            errorMsg:
              'Komunikat o błędzie pod suwakiem, zastępujący podpowiedź i oznaczający pole jako nieprawidłowe.',
            formatValue: 'Formater zamieniający wartość liczbową na wyświetlany tekst.',
            hint: 'Tekst pomocniczy pod suwakiem, ukryty gdy występuje błąd.',
            labelIcon: 'Opcjonalny komponent ikony wyświetlany przed tekstem etykiety.',
            id: 'id stosowane do suwaka i jego etykiety, generowane automatycznie gdy pominięte.',
            label: 'Etykieta tekstowa renderowana nad suwakiem.',
            max: 'Najwyższa wartość, jaką może osiągnąć suwak.',
            min: 'Najniższa wartość, jaką może osiągnąć suwak.',
            required: 'Oznacza suwak jako wymagany.',
            optional:
              'Dodaje po etykiecie wyszarzony dopisek „(opcjonalnie)”, chyba że ustawiono też required.',
            showMinMaxLabels: 'Wyświetla granice min i maks pod ścieżką.',
            snapValues:
              'Wartości, do których uchwyt przyciąga się podczas przeciągania; każda jest rysowana jako znacznik na osi.',
            showValue: 'Wyświetla bieżącą wartość obok etykiety.',
            size: 'Wizualny rozmiar ścieżki i uchwytu suwaka.',
            step: 'Przyrost, do którego wartość przyciąga się podczas przesuwania suwaka.',
            value: 'Bieżąca wartość suwaka, dwukierunkowo wiązalna przez [(value)].',
            changed: 'Emitowane z nową przyciągniętą wartością, gdy suwak się przesunie.',
            groupThousands:
              'Grupuje wyświetlane wartości separatorami tysięcy, ignorowane gdy podano niestandardowy formatValue.',
            formatDisplay:
              'Formatuje wartość do wyświetlenia, stosując grupowanie tysięcy, chyba że ustawiono niestandardową funkcję formatValue.',
          },
          spinner: {
            label:
              'Dostępna etykieta odczytywana przez technologie wspomagające, w razie braku używa tłumaczenia z aktywnej lokalizacji. Pusty ciąg wyświetla sam okrąg.',
            size: 'Wizualny rozmiar spinnera.',
          },
          switch: {
            ariaLabel:
              'Dostępna etykieta przełącznika, gdy nie jest renderowana widoczna etykieta.',
            ariaLabelledby:
              'Identyfikatory elementów, których tekst nazywa pole, na przykład etykiety poza komponentem, przekazywane do natywnego atrybutu aria-labelledby.',
            checked:
              'Bieżący stan włączony/wyłączony, dwukierunkowo wiązalny przez [(checked)].',
            disabled: 'Wyłącza przełącznik i blokuje przełączanie.',
            readonly:
              'Pozostawia kontrolkę fokusowalną i ogłaszaną, blokując zmiany, w przeciwieństwie do disabled.',
            errorMsg:
              'Komunikat o błędzie pod przełącznikiem, zastępujący podpowiedź i oznaczający pole jako nieprawidłowe.',
            hint: 'Tekst pomocniczy pod przełącznikiem, ukryty gdy występuje błąd.',
            id: 'id stosowane do bazowego pola wyboru i atrybutu for etykiety, generowane automatycznie gdy pominięte.',
            label: 'Etykieta tekstowa renderowana obok przełącznika.',
            required: 'Oznacza przełącznik jako wymagany.',
            size: 'Wizualny rozmiar przełącznika.',
            variant:
              'Ton statusu ścieżki, zabarwionej po wyłączeniu i pełnej po włączeniu.',
            onIcon:
              'Opcjonalny komponent ikony rysowany w uchwycie, gdy przełącznik jest włączony.',
            offIcon:
              'Opcjonalny komponent ikony rysowany w uchwycie, gdy przełącznik jest wyłączony.',
            changed:
              'Emitowane z nowym stanem zaznaczenia, gdy użytkownik przełączy przełącznik.',
          },
          tag: {
            color:
              'Kolor wypełnienia, który maluje tag zamiast wariantu. Samodzielnie musi być wartością szesnastkową, na podstawie której tag dobiera czytelniejszy kolor tekstu; razem z ink przyjmuje dowolny kolor CSS, na przykład zależny od motywu var(--my-token).',
            ink: 'Kolor tekstu jako dowolny kolor CSS, zastępujący kolor, który tag dobrałby dla color. Jego podanie pozwala, by color był wartością, której tag nie potrafi zmierzyć, a za kontrast między nimi odpowiada wtedy wywołujący.',
            variant: 'Semantyczny schemat kolorów tagu.',
            size: 'Wizualny rozmiar tagu.',
            icon: 'Opcjonalny komponent ikony wyświetlany przed tekstem etykiety.',
            maxWidth:
              'Maksymalna szerokość tagu jako długość CSS; dłuższa etykieta jest skracana. Można też ustawić jako --ea-tag-max-width.',
            tooltip:
              'Gdzie etykieta skrócona przez maxWidth pokazuje pełny tekst: nad tagiem lub pod nim, albo none, aby go ukryć.',
            removable: 'Renderuje przycisk usuwania emitujący removed po aktywacji.',
            disabled: 'Wyłącza tag i jego przycisk usuwania.',
            uppercase: 'Wyświetla etykietę w całości wielkimi literami.',
            removeLabel:
              'Dostępna etykieta przycisku usuwania, w razie braku używa aktywnej lokalizacji.',
            removeTabbable:
              'Czy przycisk usuwania jest przystankiem tabulacji; ustaw false wewnątrz złożonego widżetu, który sam obsługuje nawigację klawiaturową.',
            removed:
              'Emitowane, gdy użytkownik aktywuje przycisk usuwania na tagu z możliwością usunięcia.',
          },
          textarea: {
            ariaLabelledby:
              'Identyfikatory elementów, których tekst nazywa pole, na przykład etykiety poza komponentem, przekazywane do natywnego atrybutu aria-labelledby.',
            changed: 'Emitowane z nową wartością przy każdej jej zmianie.',
            disabled: 'Wyłącza pole.',
            errorMsg:
              'Komunikat o błędzie pod polem, zastępujący podpowiedź i oznaczający pole jako nieprawidłowe.',
            hint: 'Tekst pomocniczy pod polem, ukryty gdy występuje błąd.',
            id: 'id stosowane do natywnego pola textarea i atrybutu for etykiety, generowane automatycznie gdy pominięte.',
            labelIcon: 'Opcjonalny komponent ikony wyświetlany przed tekstem etykiety.',
            label: 'Etykieta tekstowa renderowana nad polem.',
            maxHeight:
              'Górny limit wysokości pola jako długość CSS; powyżej niego textarea przewija się pionowo zamiast rosnąć.',
            minHeight:
              'Minimalna wysokość jako długość CSS; nigdy mniejsza niż wysokość domyślna.',
            maxLength: 'Maksymalna liczba znaków akceptowana przez pole.',
            showCount:
              'Wyświetla pod polem liczbę wpisanych znaków, w odniesieniu do maxLength, gdy jest ustawione.',
            placeholder: 'Tekst zastępczy wyświetlany, gdy pole jest puste.',
            typedPlaceholder:
              'Podpowiedzi wpisywane do pustego pola znak po znaku z migającym kursorem, zastępowane kolejno w pętli; przy ograniczonym ruchu zmieniają się w całości. Zastępuje placeholder, gdy jest ustawiony.',
            readonly: 'Wyświetla pole tylko do odczytu.',
            required: 'Oznacza pole jako wymagane.',
            optional:
              'Dodaje po etykiecie wyszarzony dopisek „(opcjonalnie)”, chyba że ustawiono też required.',
            resize: 'Oś, wzdłuż której użytkownik może zmieniać rozmiar pola.',
            size: 'Wizualny rozmiar pola.',
            value: 'Bieżąca wartość pola, dwukierunkowo wiązalna przez [(value)].',
            blurred: 'Emitowane, gdy pole traci fokus.',
            focused: 'Emitowane, gdy pole otrzymuje fokus.',
            focus: 'Przenosi fokus klawiatury na bazowe natywne pole textarea.',
            getSelection:
              'Zwraca zaznaczony zakres jako początkową i końcową pozycję znaku, zachowaną po utracie fokusu przez pole.',
            insertText:
              'Zastępuje zaznaczenie podanym tekstem, ustawia kursor za nim i powiadamia formularz tak jak przy pisaniu.',
          },
          'avatar-editor': {
            accept:
              'Akceptowane typy MIME w selektorze plików, przekazywane do natywnego pola.',
            aspectRatio:
              'Szerokość podzielona przez wysokość obszaru kadrowania, więc 1 to kwadrat, a 1,6 to 16:10.',
            canvasSize:
              'Szerokość obszaru kadrowania w pikselach; wysokość wynika z aspectRatio.',
            cropState:
              'Początkowy stan przesunięcia/zoomu do przywrócenia przy wczytywaniu obrazu źródłowego.',
            currentSrc: 'URL obrazu wczytywanego do edytora przy inicjalizacji.',
            displayWidth:
              'Szerokość w pikselach, w jakiej kadr zostanie wyświetlony; edytor ostrzega, gdy obraz w ramce jest węższy i wyglądałby na rozpikselowany.',
            exportQuality:
              'Jakość JPEG/WebP przy eksporcie przyciętego obrazu, w przedziale 0-1.',
            exportType:
              'Typ MIME eksportowanego bloba obrazu (np. image/png lub image/jpeg).',
            letterbox:
              'Pozwala pomniejszyć obraz, aż zmieści się w całości w ramce, a resztę ramki wypełnia kolorem --ea-avatar-editor-letterbox.',
            loading:
              'Wyświetla szkielet ładowania, gdy zewnętrzny zasób jest wczytywany.',
            maxFileSize:
              'Maksymalny dozwolony rozmiar pliku w bajtach; pliki przekraczające limit emitują errored.',
            maxZoom: 'Maksymalny mnożnik zoomu dostępny dla użytkownika.',
            minZoom: 'Minimalny mnożnik zoomu dostępny dla użytkownika.',
            shape:
              'Kształt maski kadrowania stosowany do obszaru roboczego i eksportowanego obrazu.',
            cropped:
              'Emitowane gdy użytkownik eksportuje kadr, dostarczając Blob i adres URL danych.',
            cropStateChanged:
              'Emitowane przy każdym przesunięciu lub przybliżeniu obrazu przez użytkownika, przydatne do zachowania stanu edycji.',
            errored:
              'Emitowane z czytelnym komunikatem gdy walidacja pliku się nie powiedzie.',
            fileSelected:
              'Emitowane gdy plik zostanie wybrany z dysku lub upuszczony na edytor.',
            removed:
              'Emitowane gdy bieżący obraz zostanie usunięty za pomocą kontrolki usuwania.',
            captureOriginal:
              'Oznacza bieżący obraz i stan kadrowania jako punkt odniesienia dla revertImage.',
            exportCrop:
              'Renderuje bieżący kadr na pozaekranowym obszarze roboczym, emituje cropped i zwraca Blob.',
            openFilePicker: 'Otwiera natywne okno dialogowe wyboru pliku.',
            removeImage:
              'Usuwa wczytany obraz i resetuje przesunięcie oraz zoom do wartości domyślnych.',
            revertImage:
              'Przywraca obraz i stan kadrowania uchwycone przez ostatnie wywołanie captureOriginal.',
            setZoom:
              'Ustawia poziom zoomu, ograniczony do skonfigurowanego zakresu minZoom/maxZoom.',
            updateImageDarkness:
              'Próbkuje widoczny obszar kadrowania, aby określić czy obraz jest ciemniejszy niż średnia szarość.',
          },
          'avatar-group': {
            ariaLabelledby:
              'Identyfikatory elementów, których tekst nazywa komponent, na przykład nagłówka, używane zamiast ariaLabel.',
            max: 'Największa liczba wyświetlanych awatarów, co najmniej 1, zanim pozostałe zostaną zwinięte w awatar „+N”; bez wartości wyświetlane są wszystkie.',
            shape: 'Kształt każdego awatara w grupie.',
            size: 'Predefiniowana średnica każdego awatara w grupie.',
          },
          'context-menu-trigger': {
            target:
              'ea-menu lub ea-popover otwierany jako menu kontekstowe elementu hosta; null pozostawia menu przeglądarki.',
            contextMenuPosition:
              'Gdzie otwiera się cel: pointer otwiera go przy wskaźniku, a z klawiatury pod elementem z fokusem; anchor otwiera go w jego pozycji względem hosta.',
            contextMenuData:
              'Dane tego hosta, przekazywane do celu ea-menu przy otwarciu i odczytywane przez jego triggerData(), dzięki czemu jedno menu może obsłużyć wiele hostów.',
          },
          'menu-trigger': {
            menu: 'Instancja ea-menu kontrolowana przez ten wyzwalacz.',
          },
          tooltip: {
            tooltipOpen:
              'Pokazuje lub ukrywa dymek programowo, dla elementu, który sam nie jest wskazywany ani nie ma fokusu; null zostawia to najechaniu i fokusowi.',
            whenClipped: 'Pokazuje dymek tylko wtedy, gdy element przycina własną treść.',
            flip: 'Przenosi dymek na przeciwną stronę, gdy po wskazanej stronie brakuje miejsca.',
            maxWidth:
              'Maksymalna szerokość jako długość CSS; tekst zawija się przy tej szerokości (minimum 50px). Podpowiedź nigdy nie wykracza poza widoczny obszar.',
            showDelay:
              'Opóźnienie w milisekundach, zanim podpowiedź pojawi się po najechaniu kursorem lub ustawieniu fokusu klawiaturą. Opuszczenie elementu wyzwalającego w tym czasie anuluje jej wyświetlenie.',
            dismissDelay:
              'Opóźnienie w milisekundach, zanim przewijalna podpowiedź zniknie po opuszczeniu jej przez kursor, wystarczające, aby na nią najechać. Podpowiedzi, które się mieszczą, znikają natychmiast.',
            eaTooltip:
              'Treść podpowiedzi wyświetlanej przy najechaniu kursorem i fokusie klawiatury. Przyjmuje zwykły tekst lub TemplateRef dla stylizowanej treści.',
            tooltipPosition: 'Pozycja podpowiedzi względem elementu nadrzędnego.',
          },
          'time-picker': {
            ariaLabelledby:
              'Identyfikatory elementów, których tekst nazywa pole, na przykład etykiety poza komponentem, przekazywane do natywnego atrybutu aria-labelledby.',
            disabled: 'Wyłącza selektor.',
            errorMsg:
              'Komunikat o błędzie pod polem, zastępujący podpowiedź i oznaczający pole jako nieprawidłowe.',
            format:
              'Format wyświetlania etykiety wyzwalacza; wartość przewodowa jest zawsze w formacie 24-godzinnym.',
            hint: 'Tekst pomocniczy pod polem, ukryty gdy występuje błąd.',
            id: 'id stosowane do wyzwalacza i atrybutu for etykiety, generowane automatycznie gdy pominięte.',
            includeSeconds: 'Wyświetla kolumnę sekund obok godzin i minut.',
            labelIcon: 'Opcjonalny komponent ikony wyświetlany przed tekstem etykiety.',
            label: 'Etykieta tekstowa renderowana nad polem.',
            minuteStep:
              'Przyrost, do którego kolumna minut przyciąga się podczas kroku lub przeciągania.',
            placeholder:
              'Tekst zastępczy wyświetlany na wyzwalaczu, gdy nie wybrano godziny.',
            readonly:
              'Wyświetla pole tylko do odczytu, uniemożliwiając otwarcie popovera.',
            required: 'Oznacza pole jako wymagane.',
            optional:
              'Dodaje po etykiecie wyszarzony dopisek „(opcjonalnie)”, chyba że ustawiono też required.',
            secondStep:
              'Przyrost, do którego kolumna sekund przyciąga się podczas kroku lub przeciągania.',
            size: 'Wizualny rozmiar wyzwalacza selektora.',
            value:
              'Bieżący ciąg czasu w formacie HH:MM lub HH:MM:SS (24-godzinnym), dwukierunkowo wiązalny przez [(value)], lub null gdy nieustawiony.',
            changed:
              'Emitowane z nowym ciągiem czasu, gdy użytkownik zmieni wybraną godzinę.',
            onPopoverCloseRequested:
              'Zamyka popover, gdy użytkownik kliknie poza selektorem.',
            step: 'Przesuwa daną kolumnę jednostki w górę lub dół o jeden skonfigurowany przyrost.',
            togglePeriod:
              'Przełącza okres AM/PM w trybie 12-godzinnym przez zmianę przesunięcia o 12 godzin.',
          },
          autocomplete: {
            ariaLabelledby:
              'Identyfikatory elementów, których tekst nazywa pole, na przykład etykiety poza komponentem, przekazywane do natywnego atrybutu aria-labelledby.',
            clearable: 'Wyświetla przycisk czyszczenia, gdy pole ma wartość.',
            disabled: 'Wyłącza pole.',
            emptyMessage:
              'Komunikat wyświetlany na liście, gdy żadna opcja nie pasuje do wpisanego tekstu; w razie pominięcia używane jest tłumaczenie aktywnego języka.',
            errorMsg:
              'Komunikat o błędzie pod polem, zastępujący podpowiedź i oznaczający pole jako nieprawidłowe.',
            hint: 'Tekst pomocniczy pod polem, ukryty gdy występuje błąd.',
            id: 'id stosowane do natywnego pola i atrybutu for etykiety, generowane automatycznie gdy pominięte.',
            labelIcon: 'Opcjonalny komponent ikony wyświetlany przed tekstem etykiety.',
            label: 'Etykieta wyświetlana nad polem.',
            loading:
              'Pokazuje wiersz ładowania zamiast komunikatu o pustej liście podczas pobierania wyników, na przykład przy wyszukiwaniu po stronie serwera.',
            maxResults:
              'Maksymalna liczba opcji wyświetlanych jednocześnie na liście sugestii.',
            minLength:
              'Minimalna liczba znaków wymagana przed pojawieniem się listy sugestii.',
            maxLength: 'Maksymalna liczba znaków akceptowana przez pole.',
            options:
              'Pełna lista opcji dostępnych do filtrowania i wyboru, płaska lub podzielona na grupy.',
            placeholder: 'Tekst zastępczy wyświetlany, gdy pole jest puste.',
            readonly: 'Wyświetla pole tylko do odczytu.',
            required: 'Oznacza pole jako wymagane.',
            optional:
              'Dodaje po etykiecie wyszarzony dopisek „(opcjonalnie)”, chyba że ustawiono też required.',
            size: 'Wizualny rozmiar pola.',
            value: 'Bieżąca wartość pola, dwukierunkowo wiązalna przez [(value)].',
            blurred: 'Emitowane, gdy pole traci fokus.',
            changed:
              'Emitowane przy każdej zmianie tekstu w polu, w tym przy swobodnym wpisywaniu.',
            focused: 'Emitowane, gdy pole otrzymuje fokus.',
            selected: 'Emitowane, gdy użytkownik wybiera opcję z listy sugestii.',
            close: 'Zamyka listę sugestii bez zmiany bieżącej wartości.',
            focus: 'Przenosi fokus klawiatury na bazowe pole tekstowe.',
            selectOption:
              'Programowo zaznacza podaną opcję, aktualizuje wartość i zamyka listę.',
          },
          'command-palette': {
            disabledWhen:
              'Opcjonalny predykat wyłączający każdy element, dla którego zwraca true, oprócz własnej flagi disabled danego elementu.',
            emptyMessage:
              'Komunikat wyświetlany gdy zapytanie nie pasuje do żadnego elementu; w razie pominięcia używane jest tłumaczenie aktywnego języka.',
            items:
              'Pełna lista elementów poleceń dostępnych do wyszukiwania i wykonania.',
            open: 'Określa, czy okno dialogowe palety jest otwarte, dwukierunkowo wiązalne przez [(open)].',
            placeholder:
              'Tekst zastępczy wyświetlany w polu wyszukiwania gdy jest puste.',
            execute:
              'Emitowane, gdy użytkownik wybiera polecenie, przekazując wybrany element.',
            showActiveHighlight:
              'Zwraca, czy aktywny wiersz powinien renderować podświetlone tło dla podanego indeksu płaskiego.',
          },
          tabs: {
            ariaLabelledby:
              'Identyfikatory elementów, których tekst nazywa komponent, na przykład nagłówka, używane zamiast ariaLabel.',
            activeTab:
              'Wartość aktualnie aktywnej karty, dwukierunkowo wiązalna przez [(activeTab)].',
            size: 'Wizualny rozmiar kart.',
            variant: 'Wizualny styl paska kart: podkreślony lub wypełniony.',
            orientation:
              'Umieszcza pasek kart nad panelem (horizontal) lub w kolumnie obok niego (vertical).',
            changed:
              'Emitowane z wartością nowo aktywnej karty przy każdej zmianie aktywnej karty.',
            selectTab: 'Programowo aktywuje kartę o podanej wartości.',
          },
          tab: {
            count:
              'Liczba wyświetlana w plakietce po etykiecie i odczytywana jako część nazwy zakładki; liczby są grupowane zgodnie z językiem, a tekst taki jak 99+ jest pokazywany bez zmian.',
            icon: 'Opcjonalny komponent ikony wyświetlany przed etykietą.',
            disabled: 'Wyłącza tę kartę, uniemożliwiając użytkownikowi jej wybranie.',
            id: 'id stosowane do przycisku karty i jej panelu, generowane automatycznie gdy pominięte.',
            label: 'Etykieta tekstowa wyświetlana na przycisku karty.',
            value:
              'Unikalna wartość identyfikująca tę kartę w obrębie nadrzędnej grupy ea-tabs.',
          },
          'date-picker': {
            shortcuts:
              'Daty i zakresy wybierane jednym krokiem obok kalendarza: gotowe, takie jak today i last7Days, albo label z własną wartością value. Tryb single pomija zakresy, a zakresy kończą się na minDate i maxDate.',
            disabled: 'Wyłącza selektor daty.',
            errorMsg:
              'Komunikat o błędzie pod polem, zastępujący podpowiedź i oznaczający pole jako nieprawidłowe.',
            format: 'Format wyświetlania wybranej daty (short, medium lub long).',
            hint: 'Tekst pomocniczy pod polem, ukryty gdy występuje błąd.',
            id: 'id stosowane do pola i atrybutu for etykiety, generowane automatycznie gdy pominięte.',
            labelIcon: 'Opcjonalny komponent ikony wyświetlany przed tekstem etykiety.',
            label: 'Etykieta wyświetlana nad polem.',
            locale:
              'Znacznik locale BCP 47 używany do formatowania dat, domyślnie globalna locale gdy pominięty.',
            maxDate:
              'Najpóźniejsza data do wyboru; późniejsze daty są wyłączone w kalendarzu.',
            minDate:
              'Najwcześniejsza data do wyboru; wcześniejsze daty są wyłączone w kalendarzu.',
            disabledWeekdays:
              'Dni tygodnia, których nie można wybrać, jako liczby od 0 dla niedzieli do 6 dla soboty.',
            disabledDates:
              'Pojedyncze daty oraz zakresy z początkiem i końcem (włącznie), których nie można wybrać, niezależnie od ograniczeń minDate i maxDate.',
            placeholder: 'Tekst zastępczy w polu, gdy żadna data nie jest wybrana.',
            ariaLabelledby:
              'Identyfikatory elementów, których tekst nazywa pole, na przykład etykiety poza komponentem, przekazywane do natywnego atrybutu aria-labelledby.',
            readonly:
              'Wyświetla pole tylko do odczytu, uniemożliwiając otwarcie kalendarza.',
            required: 'Oznacza pole jako wymagane.',
            optional:
              'Dodaje po etykiecie wyszarzony dopisek „(opcjonalnie)”, chyba że ustawiono też required.',
            size: 'Wizualny rozmiar pola selektora daty.',
            mode: 'Wybiera jedną datę albo, w trybie range, datę początkową i końcową, przy czym tylko oba końce muszą być dostępnymi dniami.',
            range:
              'Wybrane daty początkowa i końcowa w trybie range, dwukierunkowo wiązalne przez [(range)].',
            value: 'Bieżąca wybrana data, dwukierunkowo wiązalna przez [(value)].',
            weekStartsOn:
              'Pierwszy dzień tygodnia w siatce kalendarza (0 dla niedzieli, 1 dla poniedziałku).',
            changed: 'Emitowane, gdy wybrana data zmienia się, w tym po wyczyszczeniu.',
            rangeChanged:
              'Emitowane w trybie range, gdy wybrany zakres zmienia się, w tym po wyczyszczeniu.',
            clear:
              'Czyści wybraną datę lub zakres i emituje changed albo rangeChanged z wartością null.',
            close: 'Zamyka popover kalendarza.',
            focus: 'Przenosi fokus klawiatury na pole daty.',
            onPopoverCloseRequested:
              'Zamyka popover, gdy użytkownik kliknie poza selektorem daty.',
            open: 'Otwiera popover kalendarza i przenosi fokus na aktywną komórkę dnia.',
            toggle: 'Przełącza popover kalendarza między otwarciem a zamknięciem.',
          },
          'date-time-picker': {
            disabled: 'Wyłącza selektor.',
            errorMsg:
              'Komunikat o błędzie pod polem, zastępujący podpowiedź i oznaczający pole jako nieprawidłowe.',
            format: 'Format wyświetlania wybranej daty (short, medium lub long).',
            timeFormat:
              'Zegar, w którym godzina jest wyświetlana i ustawiana: 12h z AM i PM lub 24h.',
            includeSeconds: 'Wyświetla kolumnę sekund obok godzin i minut.',
            minuteStep:
              'Przyrost, do którego kolumna minut przyciąga się podczas kroku lub przeciągania.',
            secondStep:
              'Przyrost, do którego kolumna sekund przyciąga się podczas kroku lub przeciągania.',
            defaultTime:
              'Godzina przypisywana dniowi wybranemu przed ustawieniem godziny, w formacie HH:MM (24-godzinnym).',
            hint: 'Tekst pomocniczy pod polem, ukryty gdy występuje błąd.',
            id: 'id stosowane do pola i atrybutu for etykiety, generowane automatycznie gdy pominięte.',
            labelIcon: 'Opcjonalny komponent ikony wyświetlany przed tekstem etykiety.',
            label: 'Etykieta wyświetlana nad polem.',
            locale:
              'Znacznik locale BCP 47 używany do formatowania dat, domyślnie globalna locale gdy pominięty.',
            maxDate:
              'Najpóźniejsza data i godzina do wyboru, z dokładnością do minuty; późniejsze dni są wyłączone w kalendarzu.',
            minDate:
              'Najwcześniejsza data i godzina do wyboru, z dokładnością do minuty; wcześniejsze dni są wyłączone w kalendarzu.',
            disabledWeekdays:
              'Dni tygodnia, których nie można wybrać, jako liczby od 0 dla niedzieli do 6 dla soboty.',
            disabledDates:
              'Pojedyncze daty oraz zakresy z początkiem i końcem (włącznie), których nie można wybrać, niezależnie od ograniczeń minDate i maxDate.',
            placeholder: 'Tekst zastępczy w polu, gdy nic nie jest wybrane.',
            ariaLabelledby:
              'Identyfikatory elementów, których tekst nazywa pole, na przykład etykiety poza komponentem, przekazywane do natywnego atrybutu aria-labelledby.',
            readonly:
              'Wyświetla pole tylko do odczytu, uniemożliwiając otwarcie popovera.',
            required: 'Oznacza pole jako wymagane.',
            optional:
              'Dodaje po etykiecie wyszarzony dopisek „(opcjonalnie)”, chyba że ustawiono też required.',
            size: 'Wizualny rozmiar pola selektora daty i godziny.',
            value:
              'Bieżąca wybrana data i godzina, dwukierunkowo wiązalna przez [(value)].',
            weekStartsOn:
              'Pierwszy dzień tygodnia w siatce kalendarza (0 dla niedzieli, 1 dla poniedziałku).',
            changed:
              'Emitowane, gdy zmienia się data lub godzina, w tym po wyczyszczeniu.',
            clear: 'Czyści datę i godzinę i emituje changed z wartością null.',
            close: 'Zamyka popover kalendarza.',
            focus: 'Przenosi fokus klawiatury na pole daty i godziny.',
            open: 'Otwiera popover kalendarza i przenosi fokus na aktywną komórkę dnia.',
            toggle: 'Przełącza popover kalendarza między otwarciem a zamknięciem.',
          },
          menu: {
            size: 'Wizualny rozmiar menu; każdy element go dziedziczy.',
            maxHeight:
              'Maksymalna wysokość przewijanej listy jako długość CSS; wyższe menu są przewijane.',
            ariaLabel:
              'Dostępna etykieta listy menu, domyślnie aktywna locale gdy pominięta.',
            disabled: 'Wyłącza menu, uniemożliwiając jego otwarcie.',
            id: 'id stosowane do elementu listy menu, generowane automatycznie gdy pominięte.',
            open: 'Określa, czy menu jest otwarte, dwukierunkowo wiązalne przez [(open)].',
            placement: 'Umiejscowienie listy menu względem elementu wyzwalacza.',
            closed: 'Emitowane, gdy menu się zamknie.',
            opened: 'Emitowane, gdy menu się otworzy.',
            close: 'Zamyka menu i opcjonalnie przywraca fokus do elementu wyzwalacza.',
            focusFirstItem:
              'Przenosi fokus klawiatury na pierwszy dostępny element menu.',
            onPopoverCloseRequested: 'Zamyka menu, gdy użytkownik kliknie poza nim.',
            openAsContextMenu:
              'Otwiera menu jako menu kontekstowe elementu, w punkcie obszaru widoku lub przy elemencie, i po zamknięciu przywraca fokus tam, gdzie był.',
            openAt:
              'Otwiera menu zakotwiczone do podanego elementu wyzwalacza i ustawia fokus na pierwszym elemencie.',
            toggleAt:
              'Przełącza stan otwarcia menu, zakotwiczając je do podanego elementu wyzwalacza.',
          },
          'menu-item': {
            submenu:
              'Inne ea-menu, które pozycja otwiera obok siebie po najechaniu, kliknięciu lub naciśnięciu strzałki w jego stronę, zamiast wykonywać polecenie.',
            disabled: 'Wyłącza element i blokuje zdarzenia kliknięcia.',
            variant: 'Wizualny styl elementu; użyj danger dla destrukcyjnych akcji.',
            clicked:
              'Emitowane po aktywacji elementu; menu nadrzędne zamyka się natychmiast po tym.',
            type: 'Co robi element: action wykonuje polecenie, checkbox włącza lub wyłącza opcję, a radio wybiera jedną opcję swojej ea-menu-group.',
            checked:
              'Określa, czy element checkbox jest włączony, dwukierunkowo wiązalne przez [(checked)].',
            value:
              'Wartość, którą element radio przekazuje swojej ea-menu-group po wybraniu.',
          },
          'menu-group': {
            label:
              'Nagłówek nad elementami grupy, który nazywa też grupę dla czytników ekranu.',
            value:
              'Wartość zaznaczonego elementu radio w grupie, dwukierunkowo wiązalna przez [(value)].',
          },
          'menu-separator': {},
          'multi-select': {
            loading:
              'Pokazuje wiersz ładowania zamiast komunikatu o pustej liście podczas pobierania wyników, na przykład przy wyszukiwaniu po stronie serwera.',
            remoteSearch:
              'Pozostawia aplikacji dopasowanie szukanego tekstu, gdy opcje pochodzą z serwera: są pokazywane tak, jak je podano, a wybrane pozostają zaznaczone, gdy późniejsze wyszukiwanie je pominie.',
            searched:
              'Emitowane z szukanym tekstem podczas pisania, a po jego wyczyszczeniu z pustym tekstem.',
            created:
              'Zgłaszane z wpisanym tekstem, gdy użytkownik wybierze wiersz tworzenia.',
            allowCreate:
              'Proponuje wiersz tworzenia, gdy wyszukiwany tekst nie pasuje do żadnej opcji.',
            disabled: 'Wyłącza multi-select.',
            errorMsg:
              'Komunikat o błędzie pod polem, zastępujący podpowiedź i oznaczający pole jako nieprawidłowe.',
            hint: 'Tekst pomocniczy pod polem, ukryty gdy występuje błąd.',
            id: 'id stosowane do elementu wyzwalającego i atrybutu for etykiety, generowane automatycznie gdy pominięte.',
            labelIcon: 'Opcjonalny komponent ikony wyświetlany przed tekstem etykiety.',
            label: 'Etykieta tekstowa renderowana nad polem.',
            ariaLabelledby:
              'Identyfikatory elementów, których tekst nazywa pole, na przykład etykiety poza komponentem, przekazywane do natywnego atrybutu aria-labelledby.',
            maxVisibleChips:
              'Maksymalna liczba chipów widocznych w elemencie wyzwalającym, zanim pozostałe zostaną zwinięte do pastylki z licznikiem.',
            maxChipWidth:
              'Maksymalna szerokość chipu wybranej wartości jako długość CSS; dłuższa etykieta jest skracana i pokazuje pełny tekst w podpowiedzi.',
            popoverMaxHeight:
              'Maksymalna wysokość listy opcji jako długość CSS, po przekroczeniu której lista się przewija.',
            popoverMaxWidth:
              'Maksymalna szerokość listy opcji jako długość CSS albo anchor, aby ograniczyć ją do szerokości pola.',
            options:
              'Lista opcji do wyboru renderowanych na liście rozwijanej, płaska lub podzielona na grupy.',
            placeholder:
              'Tekst zastępczy wyświetlany na elemencie wyzwalającym, gdy nie wybrano żadnej opcji.',
            readonly: 'Wyświetla pole tylko do odczytu.',
            required: 'Oznacza pole jako wymagane.',
            optional:
              'Dodaje po etykiecie wyszarzony dopisek „(opcjonalnie)”, chyba że ustawiono też required.',
            searchable: 'Wyświetla pole wyszukiwania na górze popovera.',
            searchPlaceholder:
              'Tekst zastępczy wyświetlany w polu wyszukiwania, gdy wyszukiwany termin jest pusty.',
            selectAll:
              'Wyświetla wiersz zaznacz wszystko o trzech stanach na górze listy opcji.',
            size: 'Wizualny rozmiar elementu wyzwalającego multi-select.',
            value: 'Wartości wybranych opcji, dwukierunkowo wiązalne przez [(value)].',
            changed: 'Emitowane z nową wartością za każdym razem, gdy zmieni się wybór.',
            clear: 'Czyści wszystkie wybory i zatrzymuje propagację zdarzenia.',
            handlePopoverKeydown:
              'Obsługuje nawigację klawiaturową wewnątrz otwartego popovera, przekierowując klawisze strzałek, Enter, Spację i Escape.',
            onPopoverCloseRequested:
              'Wywoływane przez popover, gdy użytkownik kliknie poza nim lub przewinie stronę; zamyka panel i oznacza pole jako dotknięte.',
            orderedValues:
              'Zwraca podany zestaw wartości posortowany zgodnie z kolejnością tablicy opcji wejściowych.',
            removeChip: 'Usuwa podaną opcję z bieżącego wyboru.',
            toggleOption: 'Przełącza przynależność podanej opcji do bieżącego wyboru.',
            toggleSelectAll:
              'Zaznacza wszystkie przefiltrowane opcje, jeśli którakolwiek jest odznaczona, albo odznacza wszystkie, jeśli są zaznaczone.',
          },
          dropdown: {
            loading:
              'Pokazuje wiersz ładowania zamiast komunikatu o pustej liście podczas pobierania wyników, na przykład przy wyszukiwaniu po stronie serwera.',
            remoteSearch:
              'Pozostawia aplikacji dopasowanie szukanego tekstu, gdy opcje pochodzą z serwera: są pokazywane tak, jak je podano, a wybrana zachowuje etykietę, gdy późniejsze wyszukiwanie ją pominie.',
            searched:
              'Emitowane z szukanym tekstem podczas pisania, a po jego wyczyszczeniu z pustym tekstem.',
            disabled: 'Wyłącza listę rozwijaną.',
            errorMsg:
              'Komunikat o błędzie pod polem, zastępujący podpowiedź i oznaczający pole jako nieprawidłowe.',
            hint: 'Tekst pomocniczy pod polem, ukryty gdy występuje błąd.',
            id: 'id stosowane do elementu wyzwalającego i atrybutu for etykiety, generowane automatycznie gdy pominięte.',
            labelIcon: 'Opcjonalny komponent ikony wyświetlany przed tekstem etykiety.',
            label: 'Etykieta tekstowa renderowana nad polem.',
            ariaLabelledby:
              'Identyfikatory elementów, których tekst nazywa pole, na przykład etykiety poza komponentem, przekazywane do natywnego atrybutu aria-labelledby.',
            options:
              'Lista opcji do wyboru renderowanych na liście rozwijanej, płaska lub podzielona na grupy.',
            placeholder:
              'Tekst zastępczy wyświetlany na elemencie wyzwalającym, gdy nie wybrano żadnej opcji.',
            readonly: 'Wyświetla pole tylko do odczytu.',
            required: 'Oznacza pole jako wymagane.',
            optional:
              'Dodaje po etykiecie wyszarzony dopisek „(opcjonalnie)”, chyba że ustawiono też required.',
            clearable:
              'Pokazuje przycisk czyszczenia na elemencie wyzwalającym, gdy wybrano opcję.',
            searchable:
              'Dodaje nad opcjami pole wyszukiwania, które filtruje je w trakcie pisania.',
            size: 'Wizualny rozmiar elementu wyzwalającego listę rozwijaną.',
            value: 'Bieżąca wybrana wartość, dwukierunkowo wiązalna przez [(value)].',
            changed:
              'Emitowane z nową wartością, gdy użytkownik wybierze opcję lub wyczyści wybór.',
            close: 'Zamyka listę rozwijaną bez zmiany bieżącej wartości.',
            focus: 'Przenosi fokus klawiatury na element wyzwalający listę rozwijaną.',
            onPopoverCloseRequested:
              'Wywoływane przez popover, gdy użytkownik kliknie poza listą rozwijaną; zamyka panel i oznacza pole jako dotknięte.',
            select: 'Programowo wybiera podaną opcję i zamyka listę.',
            toggle: 'Przełącza listę rozwijaną między stanem otwartym a zamkniętym.',
          },
          'file-uploader': {
            ariaLabelledby:
              'Identyfikatory elementów, których tekst nazywa komponent, na przykład nagłówka, używane zamiast ariaLabel.',
            accept:
              "Oddzielone przecinkami typy MIME i rozszerzenia plików akceptowane przez strefę upuszczania, np. 'image/*,.pdf'.",
            ariaLabel:
              'Dostępna nazwa, gdy nic widocznego nie nazywa kontrolki, dla strefy upuszczania lub przycisku z samą ikoną.',
            buttonIcon:
              'Opcjonalny komponent ikony renderowany przed tekstem wariantu przycisku.',
            buttonLabel:
              'Tekst wariantu przycisku, domyślnie zlokalizowane "Przeglądaj pliki"; pusty ciąg z ikoną daje przycisk z samą ikoną.',
            disabled: 'Wyłącza uploader.',
            readonly:
              'Pozostawia przycisk wyboru fokusowalny, a listę plików czytelną, blokując dodawanie i usuwanie plików, w przeciwieństwie do disabled.',
            errorMsg:
              'Komunikat o błędzie pod polem, zastępujący podpowiedź i oznaczający pole jako nieprawidłowe.',
            hint: 'Tekst pomocniczy pod polem, ukryty gdy występuje błąd.',
            id: 'id stosowane do strefy upuszczania i atrybutu for etykiety, generowane automatycznie gdy pominięte.',
            labelIcon: 'Opcjonalny komponent ikony wyświetlany przed tekstem etykiety.',
            label: 'Etykieta wyświetlana nad polem.',
            maxFiles: 'Maksymalna łączna liczba plików; nadmiarowe pliki są odrzucane.',
            maxSize: 'Maksymalny rozmiar pliku w bajtach; większe pliki są odrzucane.',
            multiple: 'Pozwala wybrać więcej niż jeden plik naraz.',
            progress:
              'Mapa postępu przesyłania per plik (0-100) indeksowana tożsamością File; pomiń, aby ukryć paski postępu.',
            required: 'Oznacza pole jako wymagane.',
            optional:
              'Dodaje po etykiecie wyszarzony dopisek „(opcjonalnie)”, chyba że ustawiono też required.',
            showConstraints:
              'Wyświetla dozwolone typy plików oraz limity rozmiaru i liczby pod kontrolką; wyłącz, gdy zagracałyby kompaktowe miejsce.',
            showThumbnails:
              'Pokazuje na liście plików mały podgląd każdego obrazu zamiast jego ikony.',
            showFileList: 'Wyświetla listę wybranych plików pod strefą upuszczania.',
            size: 'Wizualny rozmiar uploadera.',
            variant:
              'Sposób prezentacji uploadera: strefa przeciągnij i upuść lub kompaktowy przycisk otwierający wybór plików.',
            value: 'Bieżąca lista plików, dwukierunkowo wiązalna przez [(value)].',
            fileRemoved:
              'Emitowane, gdy plik zostanie usunięty przyciskiem usuwania jego wiersza.',
            dragOverChanged:
              'Emitowane, gdy przeciąganie wchodzi w obszar upuszczania lub go opuszcza, dla kontenera z własnym stylem przeciągania.',
            rejected:
              'Emitowane, gdy jeden lub więcej plików nie przejdzie walidacji, wraz z powodem każdego odrzucenia.',
            trackFile:
              'Zwraca stabilny klucz śledzenia pliku, używany wewnętrznie przez listę plików.',
          },
          'form-field': {
            size: 'Wizualny rozmiar pola; etykieta, tekst kontrolki, odstępy i komunikaty skalują się wraz z nim.',
            errorMsg:
              'Komunikat o błędzie pod kontrolką, zastępujący podpowiedź i oznaczający pole jako nieprawidłowe.',
            hint: 'Tekst pomocniczy pod kontrolką, ukryty gdy występuje błąd.',
            id: 'Podstawa id do powiązania etykiety i komunikatów, generowana automatycznie gdy pominięta.',
            labelIcon: 'Opcjonalny komponent ikony wyświetlany przed tekstem etykiety.',
            label: 'Etykieta wyświetlana nad kontrolką.',
            required: 'Oznacza pole jako wymagane.',
            optional:
              'Dodaje po etykiecie wyszarzony dopisek „(opcjonalnie)”, chyba że ustawiono też required.',
          },
          popover: {
            anchor:
              'Element hosta lub ElementRef, względem którego popover się pozycjonuje.',
            ariaBusy:
              'Oznacza powierzchnię popovera jako zajętą, gdy jej zawartość się aktualizuje, na przykład lista czekająca na wyniki, przekazywany jako aria-busy.',
            ariaLabel:
              'Dostępna etykieta powierzchni popovera; podaj ją, gdy popover nie zawiera widocznego nagłówka.',
            ariaLabelledby:
              'Id elementu, który etykietuje powierzchnię popovera, przekazywany jako aria-labelledby.',
            clamp:
              'Ogranicza popover do obszaru widoku, gdy w przeciwnym razie by go przekraczał.',
            closeOnEscape: 'Zamyka popover po naciśnięciu klawisza Escape.',
            closeOnOutsideClick:
              'Zamyka popover po kliknięciu przez użytkownika poza popoverem i jego kotwicą.',
            flip: 'Przełącza na przeciwną stronę, gdy żądane umieszczenie przekracza obszar widoku.',
            matchAnchorWidth:
              'Ustawia min-width popovera tak, aby odpowiadało szerokości kotwicy.',
            maxWidth:
              'Maksymalna szerokość powierzchni jako długość CSS albo anchor, aby ograniczyć ją do szerokości elementu kotwiczącego.',
            offset: 'Odstęp w px między kotwicą a powierzchnią popovera.',
            open: 'Określa, czy popover jest aktualnie otwarty.',
            placement: 'Preferowana pozycja popovera względem jego kotwicy.',
            anchorPoint:
              'Punkt w obszarze widoku, względem którego popover się pozycjonuje zamiast kotwicy, np. tam, gdzie zażądano menu kontekstowego; podczas przewijania strony zachowuje swoje przesunięcie względem kotwicy.',
            contextMenu:
              'Sprawia, że popover działa jak menu kontekstowe: przejmuje fokus po wyświetleniu i oddaje go przy zamknięciu, a kliknięcie kotwicy lub kliknięcie prawym przyciskiem gdziekolwiek poza nim go zamyka.',
            openRequested:
              'Emitowane, gdy wyzwalacz taki jak eaContextMenuTrigger żąda otwarcia popovera, wraz z punktem, w którym ma się otworzyć; rodzic powinien odzwierciedlić to w [open] i [anchorPoint].',
            role: 'Rola ARIA stosowana do powierzchni popovera.',
            scrollBehavior:
              'Zachowanie popovera podczas zdarzeń przewijania i zmiany rozmiaru gdy jest otwarty: reposition, close lub ignore.',
            surfaceId:
              'Id DOM powierzchni popovera, używany przez elementy wyzwalające przez aria-controls.',
            trapFocus:
              'Utrzymuje przechodzenie Tab i Shift+Tab w pętli wewnątrz powierzchni, gdy popover jest otwarty, dla popoverów w stylu okna dialogowego.',
            closeRequested:
              'Emitowane, gdy popover żąda zamknięcia; rodzic powinien odzwierciedlić to w [open].',
          },
          'accordion-item': {
            icon: 'Komponent ikony wyświetlany przed etykietą w przycisku nagłówka elementu, skalowany razem z elementem i ukryty przed technologiami wspomagającymi.',
            disabled: 'Wyłącza ten element, uniemożliwiając jego przełączanie.',
            id: 'id stosowane do przycisku nagłówka i panelu elementu, generowane automatycznie gdy pominięte.',
            label:
              'Zwykły tekst wyświetlany w przycisku nagłówka. Przy bogatszej treści jego miejsce zajmuje element przekazany z atrybutem slot="label", a jego tekst staje się nazwą przycisku.',
            value: 'Unikalny klucz identyfikujący ten element w nadrzędnym akordeonie.',
          },
          breadcrumbs: {
            size: 'Wizualny rozmiar ścieżki okruszkowej.',
            ariaLabel:
              'Dostępna etykieta nawigacji okruszkowej, domyślnie używająca tłumaczenia aktywnej lokalizacji gdy pominięta.',
            items:
              'Tablica wpisów okruszkowych; elementy z href renderowane są jako linki, pozostałe jako przyciski, a ostatni jest nieinteraktywny.',
            separator:
              'Wizualny styl separatora renderowanego między elementami okruszkowymi.',
            maxItems:
              'Maksymalna liczba elementów wyświetlanych jednocześnie w ścieżce; najwcześniejsze poziomy po pierwszym elemencie trafiają do menu, a pierwszy i ostatni element zawsze pozostają widoczne.',
            overflow:
              'Co robi ścieżka szersza niż jej kontener: menu przenosi do menu tyle najwcześniejszych poziomów po pierwszym elemencie, ile trzeba, i przywraca je, gdy pojawia się miejsce; scroll zachowuje wszystkie poziomy i przewija się w poziomie.',
            clicked:
              'Emitowane, gdy aktywowany zostanie element okruszkowy niebędący wyłączonym ani ostatnim.',
          },
          drawer: {
            animation:
              'Animacja wsuwania podczas otwierania i zamykania szuflady: none (natychmiast), linear (stała prędkość) lub eased (krzywa spowolnienia na końcu).',
            ariaLabel:
              'Dostępna etykieta panelu szuflady, gdy jego nagłówek nie jest wystarczająco opisowy.',
            closeOnBackdrop: 'Zamyka szufladę, gdy użytkownik kliknie tło.',
            closeOnEscape: 'Zamyka szufladę, gdy użytkownik naciśnie klawisz Escape.',
            id: 'id stosowane do elementu dialog, generowane automatycznie gdy pominięte.',
            mode: 'Relacja szuflady ze stroną: overlay unosi się nad przyciemnioną stroną z pułapką fokusu, a push otwiera się niemodalnie i przesuwa treść strony na bok.',
            open: 'Określa, czy szuflada jest otwarta, dwukierunkowo wiązalne przez [(open)].',
            position: 'Krawędź widocznego obszaru, od której wysuwa się szuflada.',
            pushTarget:
              'Element, którego treść jest przesuwana na bok w trybie push, jako selektor CSS lub referencja do elementu; domyślnie jest to body dokumentu.',
            showClose: 'Wyświetla przycisk zamknięcia w nagłówku szuflady.',
            size: 'Rozmiar panelu szuflady wzdłuż jej głównej osi: szerokość dla szuflad bocznych, wysokość dla szuflad górnych i dolnych.',
            closed:
              'Emitowane, gdy szuflada zamyka się, niezależnie od sposobu (przycisk, tło lub Escape).',
            opened: 'Emitowane po wyświetleniu szuflady.',
          },
          'data-table': {
            remoteSort:
              'Pozostawia sortowanie aplikacji, gdy wiersze pochodzą z serwera: wiersze zachowują podaną kolejność, a nagłówki nadal pokazują i zgłaszają sortowanie. Pobierz wiersze przy sorted.',
            resizable:
              'Pozwala zmieniać szerokość kolumn uchwytem w każdej komórce nagłówka: przeciągając go, klikając go, a potem miejsce na krawędź, lub strzałkami.',
            widths:
              'Szerokości kolumn w px według key kolumny, z dwukierunkowym wiązaniem przez [(widths)]; puste do pierwszej zmiany szerokości.',
            expanded:
              'Wartości trackBy wierszy, których szablon #rowDetail jest widoczny, z wiązaniem dwukierunkowym przez [(expanded)].',
            expandOne:
              'Utrzymuje otwarte szczegóły tylko jednego wiersza; otwarcie innego zamyka poprzedni.',
            ariaLabelledby:
              'Identyfikatory elementów, których tekst nazywa komponent, na przykład nagłówka, używane zamiast ariaLabel.',
            selectable:
              'Dodaje na początku kolumnę pól wyboru do zaznaczania wierszy, z polem w nagłówku, które zaznacza lub odznacza wszystkie wyświetlane wiersze. Wymaga trackBy, którego wartości identyfikują zaznaczenie.',
            selection:
              'Wartości trackBy zaznaczonych wierszy, z wiązaniem dwukierunkowym przez [(selection)]. Wiersze, które opuszczają data, na przykład z innej strony, pozostają zaznaczone.',
            rowLabel:
              'Nazywa wiersz w etykiecie jego pola zaznaczenia; domyślnie pierwsza kolumna wiersza.',
            loading:
              'Pokazuje wiersze zastępcze zamiast danych podczas ich ładowania i oznacza tabelę jako zajętą dla technologii wspomagających.',
            loadingRowCount:
              'Liczba wierszy zastępczych wyświetlanych podczas ładowania.',
            rowContextMenu:
              'Emitowane, gdy zażądano menu kontekstowego wiersza danych prawym przyciskiem, długim naciśnięciem lub Shift+F10, wraz z wierszem, jego elementem, punktem do otwarcia menu i zdarzeniem.',
            nowrap:
              'Utrzymuje każdą komórkę w jednym wierszu, dzięki czemu wąski widok przewija tabelę w bok zamiast zawijać jej tekst.',
            layout:
              'Dopasowuje kolumny do ich zawartości (auto) lub utrzymuje każdą w jej szerokości niezależnie od zawartości komórek (fixed), dzięki czemu tabela zachowuje kształt podczas ładowania i na wąskich ekranach.',
            rowHref:
              'Nadaje każdemu wierszowi cel łącza, obecny jako prawdziwy odnośnik w każdej komórce, aby przeglądarka go pokazywała i mogła otworzyć, podczas gdy zwykłe kliknięcie nadal wywołuje rowActivate. Wiersz, dla którego zwraca null, pozostaje bierny: bez łącza, podświetlenia po najechaniu, fokusu ani aktywacji.',
            sizingRows:
              'Wiersze z najszerszą zawartością każdej kolumny, układane, lecz nigdy niewyświetlane, dzięki czemu szerokości kolumn nie zmieniają się między stronami ani podczas ładowania danych.',
            size: 'Wizualny rozmiar tabeli; wypełnienia gęstości i ikony skalują się wraz z nim.',
            clickable:
              'Oznacza wiersze danych jako klikalne: pokazuje kursor wskaźnika i emituje rowActivate po kliknięciu lub Enter/Spacji.',
            rowActivate:
              'Emituje dane wiersza, gdy klikalny wiersz zostanie aktywowany kliknięciem lub klawiaturą.',
            navigable:
              'Zmienia tabelę w siatkę obsługiwaną z klawiatury z przesuwanym fokusem i przechodzeniem między komórkami strzałkami.',
            bordered: 'Renderuje obramowanie wokół każdej komórki.',
            caption:
              'Widoczny podpis wyświetlany nad tabelą; nadaje jej także nazwę dla technologii wspomagających.',
            columns:
              'Definicje kolumn opisujące klucz, etykietę i opcjonalnie sortowanie lub szablon każdego pola.',
            data: 'Tablica obiektów wierszy do wyświetlenia w tabeli.',
            density:
              'Predefiniowana pionowa gęstość sterująca wypełnieniem wierszy i komórek nagłówka.',
            hoverable: 'Podświetla wiersz pod wskaźnikiem po najechaniu kursorem.',
            noDataText:
              'Tekst wyświetlany w stanie pustym; w razie pominięcia używane jest tłumaczenie aktywnego języka.',
            sort: 'Bieżący stan sortowania (klucz kolumny i kierunek), dwukierunkowo wiązalny przez [(sort)].',
            stickyHeader:
              'Przytwierdza wiersz nagłówka do góry tabeli podczas przewijania zawartości.',
            striped:
              'Stosuje naprzemienne cieniowanie tła do nieparzystych i parzystych wierszy.',
            trackBy:
              'Klucz właściwości wiersza używany przez wykrywanie zmian Angulara do efektywnej identyfikacji wierszy.',
            sorted:
              'Emitowane za każdym razem, gdy kolumna lub kierunek sortowania zmienia się przez kliknięcie nagłówka.',
          },
          'radio-group': {
            ariaLabel:
              'Dostępna etykieta grupy, gdy nie jest renderowana widoczna etykieta.',
            ariaLabelledby:
              'Identyfikatory elementów, których tekst nazywa pole, na przykład etykiety poza komponentem, przekazywane do natywnego atrybutu aria-labelledby.',
            disabled: 'Wyłącza wszystkie opcje radia w grupie.',
            readonly:
              'Pozostawia kontrolkę fokusowalną i ogłaszaną, blokując zmiany, w przeciwieństwie do disabled.',
            errorMsg:
              'Komunikat o błędzie pod grupą, zastępujący podpowiedź i oznaczający pole jako nieprawidłowe.',
            hint: 'Tekst pomocniczy pod grupą, ukryty gdy występuje błąd.',
            id: 'id stosowane do elementu grupy i atrybutu for etykiety, generowane automatycznie gdy pominięte.',
            labelIcon: 'Opcjonalny komponent ikony wyświetlany przed tekstem etykiety.',
            label: 'Etykieta tekstowa renderowana nad grupą.',
            name: 'Wspólny atrybut name stosowany do wszystkich pól radio w grupie, generowany automatycznie gdy pominięty.',
            orientation: 'Kierunek układu opcji radio w grupie.',
            required: 'Oznacza grupę jako wymaganą.',
            optional:
              'Dodaje po etykiecie wyszarzony dopisek „(opcjonalnie)”, chyba że ustawiono też required.',
            size: 'Wizualny rozmiar stosowany do wszystkich opcji radia w grupie.',
            value: 'Aktualnie wybrana wartość, dwukierunkowo wiązalna przez [(value)].',
            changed: 'Emitowane z nową wartością, gdy użytkownik wybiera opcję.',
            select: 'Programowo wybiera opcję o podanej wartości.',
          },
          segmented: {
            ariaLabel:
              'Dostępna etykieta kontrolki, gdy nie jest renderowana widoczna etykieta.',
            ariaLabelledby:
              'Identyfikatory elementów, których tekst nazywa pole, na przykład etykiety poza komponentem, przekazywane do natywnego atrybutu aria-labelledby.',
            disabled: 'Wyłącza kontrolkę segmentową.',
            readonly:
              'Pozostawia kontrolkę fokusowalną i ogłaszaną, blokując zmiany, w przeciwieństwie do disabled.',
            errorMsg:
              'Komunikat o błędzie pod polem, zastępujący podpowiedź i oznaczający pole jako nieprawidłowe.',
            fullWidth: 'Rozciąga kontrolkę, aby wypełniła szerokość swojego kontenera.',
            hint: 'Tekst pomocniczy pod polem, ukryty gdy występuje błąd.',
            id: 'id stosowane do kontrolki i atrybutu for etykiety, generowane automatycznie gdy pominięte.',
            labelIcon: 'Opcjonalny komponent ikony wyświetlany przed tekstem etykiety.',
            label: 'Etykieta wyświetlana nad kontrolką.',
            options:
              'Tablica opcji renderowanych jako przyciski przełączające w kontrolce.',
            required: 'Oznacza pole jako wymagane.',
            optional:
              'Dodaje po etykiecie wyszarzony dopisek „(opcjonalnie)”, chyba że ustawiono też required.',
            size: 'Wizualny rozmiar kontrolki segmentowej.',
            value:
              'Wartość aktualnie wybranej opcji, dwukierunkowo wiązalna przez [(value)].',
            changed: 'Emitowane z nową wartością, gdy użytkownik wybiera inną opcję.',
            select: 'Programowo zaznacza podaną opcję.',
          },
          tree: {
            loadChildren:
              'Emitowane po rozwinięciu węzła z hasChildren, ale jeszcze bez children, aby aplikacja mogła je pobrać.',
            multiple:
              'Pozwala zaznaczyć kilka węzłów naraz, w sposób określony przez selectionStyle.',
            selectionStyle:
              'Sposób zaznaczania w drzewie multiple: checkbox daje każdemu węzłowi pole wyboru, a gałąź oznacza całą swoją zawartość; highlight zaznacza wiersze jak menedżer plików, z klawiszami Ctrl, Cmd i Shift.',
            selectedIds:
              'Identyfikatory zaznaczonych węzłów drzewa multiple, z dwukierunkowym wiązaniem przez [(selectedIds)].',
            ariaLabel: 'Dostępna etykieta widżetu drzewa.',
            ariaLabelledby:
              'Identyfikatory elementów, których tekst nazywa pole, na przykład etykiety poza komponentem, przekazywane do natywnego atrybutu aria-labelledby.',
            disabled: 'Wyłącza wszystkie węzły drzewa.',
            errorMsg:
              'Komunikat o błędzie pod polem, zastępujący podpowiedź i oznaczający pole jako nieprawidłowe.',
            expandedIds:
              'Identyfikatory aktualnie rozwiniętych węzłów gałęzi, dwukierunkowo wiązalne przez [(expandedIds)].',
            hint: 'Tekst pomocniczy pod polem, ukryty gdy występuje błąd.',
            id: 'id stosowane do kontrolki i atrybutu for etykiety, generowane automatycznie gdy pominięte.',
            label: 'Etykieta wyświetlana nad kontrolką.',
            labelIcon: 'Opcjonalny komponent ikony wyświetlany przed tekstem etykiety.',
            nodes: 'Tablica obiektów danych węzłów drzewa definiująca hierarchię.',
            optional:
              'Dodaje po etykiecie wyszarzony dopisek „(opcjonalnie)”, chyba że ustawiono też required.',
            readonly:
              'Pozostawia kontrolkę fokusowalną i ogłaszaną, blokując zmiany, w przeciwieństwie do disabled.',
            required: 'Oznacza pole jako wymagane.',
            selectedId:
              'Identyfikator aktualnie wybranego węzła, dwukierunkowo wiązalny przez [(selectedId)].',
            size: 'Wizualny rozmiar drzewa, skalujący tekst i odstępy proporcjonalnie.',
            nodeClick: 'Emitowane z danymi węzła, gdy użytkownik wybiera węzeł.',
          },
          step: {
            completed:
              'Oznacza krok jako ukończony, aktualizując jego wskaźnik wizualny.',
            disabled: 'Uniemożliwia aktywację kroku.',
            errorMsg:
              'Komunikat o tym, co trzeba poprawić w kroku, wyświetlany pod jego etykietą i ogłaszany; dopóki jest ustawiony, krok pokazuje ikonę błędu.',
            id: 'id stosowane do panelu kroku i jego zakładki, generowane automatycznie gdy pominięte.',
            label: 'Etykieta wyświetlana we wskaźniku kroku.',
            optional:
              'Oznacza krok jako opcjonalny, wyświetlane jako podpowiedź pod etykietą kroku.',
          },
          stepper: {
            activeStep:
              'Indeks aktywnego kroku (od zera), dwukierunkowo wiązalny przez [(activeStep)].',
            disabled: 'Wyłącza cały stepper i nawigację między krokami.',
            id: 'id stosowane do elementu hosta steppera, generowane automatycznie gdy pominięte.',
            linear:
              'Wymaga oznaczenia każdego nieobowiązkowego kroku jako ukończonego przed przejściem dalej.',
            orientation:
              'Oś, wzdłuż której układane są kroki; ułóż je pionowo tam, gdzie wiersz się nie mieści.',
            size: 'Wizualny rozmiar steppera, skalujący wskaźniki kroków i etykiety razem.',
            changed:
              'Emitowane z nowym indeksem aktywnego kroku, gdy użytkownik przechodzi do innego kroku.',
            canNavigateTo:
              'Zwraca, czy krok o podanym indeksie jest osiągalny z bieżącego stanu.',
            indexOf:
              'Zwraca indeks podanego kroku lub -1, jeśli nie jest zarejestrowany.',
            selectStep: 'Aktywuje krok o podanym indeksie, jeśli jest osiągalny.',
          },
          'transfer-list': {
            ariaLabelledby:
              'Identyfikatory elementów, których tekst nazywa pole, na przykład etykiety poza komponentem, przekazywane do natywnego atrybutu aria-labelledby.',
            disabled: 'Wyłącza całą listę transferu i wszystkie kontrolki przesuwania.',
            errorMsg:
              'Komunikat o błędzie pod polem, zastępujący podpowiedź i oznaczający pole jako nieprawidłowe.',
            headingLevel:
              'Poziom nagłówka użyty dla nagłówków obu paneli, aby pasowały do otaczającej struktury dokumentu.',
            hint: 'Tekst pomocniczy pod polem, ukryty gdy występuje błąd.',
            id: 'id stosowane do kontrolki i atrybutu for etykiety, generowane automatycznie gdy pominięte.',
            items:
              'Pełna pula elementów dostępnych w obu panelach, identyfikowanych przez id.',
            label: 'Etykieta wyświetlana nad kontrolką.',
            labelIcon: 'Opcjonalny komponent ikony wyświetlany przed tekstem etykiety.',
            optional:
              'Dodaje po etykiecie wyszarzony dopisek „(opcjonalnie)”, chyba że ustawiono też required.',
            readonly:
              'Pozostawia kontrolkę fokusowalną i ogłaszaną, blokując zmiany, w przeciwieństwie do disabled.',
            required: 'Oznacza pole jako wymagane.',
            selectedIds:
              'Identyfikatory elementów aktualnie po stronie docelowej (prawej), dwukierunkowo wiązalne przez [(selectedIds)].',
            size: 'Wizualny rozmiar listy transferu.',
            sourceLabel:
              'Nagłówek renderowany nad panelem źródłowym (lewym), z powrotem do domyślnej wartości aktywnej lokalizacji.',
            targetLabel:
              'Nagłówek renderowany nad panelem docelowym (prawym), z powrotem do domyślnej wartości aktywnej lokalizacji.',
          },
          'virtual-list': {
            itemHeight:
              'Wysokość każdego wiersza w pikselach, a z variableHeight typowa, używana dla wierszy jeszcze niewidzianych.',
            variableHeight:
              'Pozwala każdemu wierszowi mieć wysokość jego treści; wiersze są mierzone, gdy się pojawiają.',
            items:
              'Pełna tablica elementów danych do renderowania; w danym momencie montowana jest tylko widoczna część.',
            overscan:
              'Liczba dodatkowych wierszy renderowanych powyżej i poniżej widocznego okna, aby zmniejszyć puste krawędzie podczas szybkiego przewijania.',
            viewportHeight: 'Wysokość w pikselach widocznego obszaru przewijania.',
            scrollIndexChange:
              'Emitowane z indeksem pierwszego widocznego wiersza u góry widoku podczas przewijania przez użytkownika.',
            scrollToIndex:
              'Przewija widoczny obszar tak, aby wiersz o podanym indeksie pojawił się u góry, ograniczony do granic listy.',
          },
          'field-label': {
            forId:
              'id powiązanego elementu sterującego; renderuje <label for> gdy ustawione, w przeciwnym razie <span>.',
            help: 'Pomoc wyświetlana przez przycisk informacji obok etykiety i ogłaszana po wyświetleniu, jako zwykły tekst lub szablon.',
            icon: 'Opcjonalny komponent ikony wyświetlany przed tekstem etykiety.',
            labelId:
              'id stosowane do renderowanego elementu etykiety, aby elementy sterujące mogły odwoływać się do niego przez aria-labelledby.',
            required: 'Wyświetla wskaźnik wymaganego pola na etykiecie.',
            optional:
              'Dodaje po etykiecie wyszarzony dopisek „(opcjonalnie)”, chyba że ustawiono też required.',
            text: 'Tekst etykiety renderowany wewnątrz elementu etykiety.',
          },
          'field-messages': {
            error:
              'Komunikat o błędzie do wyświetlenia; gdy ustawiony, podpowiedź jest ukryta, a komunikat ogłaszany jest jako alert.',
            hint: 'Tekst pomocniczy wyświetlany pod polem, gdy nie ma błędu.',
            id: 'Bazowe id używane do wyprowadzania identyfikatorów ARIA dla elementów błędu i podpowiedzi.',
          },
          dialog: {
            closeRequested:
              'Zgłaszane przy manualClose za każdym razem, gdy użytkownik chce zamknąć okno.',
            manualClose:
              'Zgłasza każde zamknięcie przez closeRequested i zostawia okno otwarte, dopóki open nie będzie false.',
            modal:
              'Wyświetla okno dialogowe jako modalne z tłem; przy false unosi się niemodalnie, a strona pod spodem pozostaje przewijalna i interaktywna.',
            closeDisabled:
              'Wyłącza wbudowany przycisk zamykania, na przykład podczas zapisywania.',
            ariaLabel:
              'Dostępna etykieta okna dialogowego, gdy jego slot nagłówka nie zawiera widocznego tytułu.',
            closeOnBackdrop:
              'Zamyka okno dialogowe po kliknięciu przez użytkownika obszaru tła poza panelem.',
            closeOnEscape:
              'Zamyka okno dialogowe po naciśnięciu przez użytkownika klawisza Escape.',
            id: 'id stosowane do natywnego elementu dialog, generowane automatycznie gdy pominięte.',
            open: 'Określa, czy okno dialogowe jest wyświetlane, dwukierunkowo wiązalne przez [(open)].',
            showClose: 'Wyświetla przycisk zamknięcia w nagłówku okna dialogowego.',
            width: 'Wstępnie ustawiona szerokość panelu okna dialogowego.',
            closed:
              'Emitowane po zamknięciu okna dialogowego, niezależnie od tego, czy zamknął je użytkownik, czy nastąpiło to programowo.',
            opened: 'Emitowane po wyświetleniu okna dialogowego przez showModal().',
            'DialogService.open':
              'Renderuje komponent jako okno dialogowe i zwraca jego DialogRef, którego result rozstrzyga się wartością, z jaką okno zostało zamknięte, lub wartością undefined, gdy zostało odrzucone. Przyjmuje wartości wejść i injector.',
            'DialogService.confirm':
              'Zadaje pytanie typu tak lub nie w gotowym oknie dialogowym i zwraca true po potwierdzeniu lub false po anulowaniu albo odrzuceniu. Przyjmuje tytuł, komunikat, etykiety przycisków, wariant danger i szerokość.',
            'DialogService.closeAll':
              'Zamyka każde okno dialogowe z sygnału dialogs, zaczynając od najnowszego, i rozstrzyga każdy result wartością undefined.',
          },

          'toggle-chip': {
            ariaDescribedby:
              'Id elementu opisującego, co włącza chip, odczytywany razem z jego nazwą.',
            ariaLabel: 'Dostępna etykieta chipu, którego treść nie ma widocznego tekstu.',
            changed: 'Emitowane z nowym stanem, gdy użytkownik przełączy chip.',
            disabled: 'Wyłącza chip i blokuje przełączanie.',
            icon: 'Opcjonalny komponent ikony wyświetlany przed tekstem etykiety.',
            selected:
              'Określa, czy chip jest włączony, dwukierunkowo wiązalne przez [(selected)].',
            size: 'Wizualny rozmiar chipu.',
          },
        },
        direction: 'Kierunek',
        knobDefaults: {
          'table-of-contents': {
            heading: 'Na tej stronie',
          },
          'sortable-list': {
            label: 'Plan dnia',
            hint: 'Najważniejsze na początku.',
          },
          'tag-input': {
            label: 'Składniki',
            placeholder: 'Wpisz składnik i naciśnij Enter',
            hint: 'Kilka rozdziel przecinkami.',
          },
          lightbox: {
            ariaLabel: 'Zdjęcia z podróży',
          },
          calendar: {
            label: 'Wydarzenia w okolicy',
          },
          carousel: {
            ariaLabel: 'Weekendowe spacery',
          },
          autocomplete: {
            label: 'Rasa psa',
            placeholder: 'Zacznij wpisywać…',
            firstGroupLabel: 'Ostatnio używane',
            secondGroupLabel: 'Pozostałe',
          },
          'avatar-group': {
            ariaLabel: 'Członkowie zespołu',
          },
          avatar: {
            alt: 'Awatar użytkownika',
          },
          button: {
            label: 'Naciśnij mnie',
          },
          card: {
            headerText: 'Tytuł karty',
            bodyText: 'To jest treść karty. Może zawierać dowolny tekst lub elementy.',
            footerText: 'Stopka',
          },
          checkbox: {
            label: 'Zaakceptuj regulamin i warunki',
          },
          'code-input': {
            label: 'Kod weryfikacyjny',
          },
          'color-picker': {
            label: 'Kolor',
            placeholder: 'Wybierz kolor…',
          },
          'command-palette': {
            placeholder: 'Wpisz polecenie lub wyszukaj…',
            emptyMessage: 'Brak pasujących poleceń',
          },
          'date-picker': {
            label: 'Data wizyty',
          },
          'date-time-picker': { label: 'Próba', placeholder: 'Wybierz datę i godzinę…' },
          divider: {
            label: 'LUB',
          },
          dropdown: {
            label: 'Owoc',
            placeholder: 'Wybierz owoc…',
            firstGroupLabel: 'Ostatnio używane',
            secondGroupLabel: 'Pozostałe',
          },
          'empty-state': {
            title: 'Jeszcze nic tu nie ma',
            description: 'Zacznij od stworzenia swojego pierwszego elementu.',
          },
          'file-uploader': {
            label: 'Załączniki',
          },
          'form-field': {
            label: 'Adres e-mail',
            hint: 'Używamy go tylko, aby się z Tobą skontaktować',
          },
          input: {
            label: 'Etykieta',
            placeholder: 'Wprowadź tekst…',
          },
          menu: {
            ariaLabel: 'Menu akcji',
          },
          'multi-select': {
            label: 'Owoce',
            placeholder: 'Wybierz…',
            firstGroupLabel: 'Ostatnio używane',
            secondGroupLabel: 'Pozostałe',
          },
          'number-input': {
            label: 'Wartość',
          },
          'progress-bar': {
            label: 'Przesyłanie plików',
          },
          radio: {
            label: 'Owoc',
          },
          'range-slider': {
            label: 'Zakres cen',
          },
          rating: {
            label: 'Oceń swoje doświadczenie',
          },
          segmented: {
            label: 'Zobacz',
          },
          slider: {
            label: 'Głośność',
          },
          spinner: {
            label: 'Ładowanie',
          },
          stat: {
            label: 'Kroki dzisiaj',
            caption: 'w porównaniu z wczoraj',
          },
          switch: {
            label: 'Przełącz mnie',
          },
          tag: {
            removeLabel: 'Usuń tag',
          },
          textarea: {
            label: 'Wiadomość',
            placeholder: 'Wprowadź swoją wiadomość…',
          },
          'time-picker': {
            label: 'Godzina',
            placeholder: 'Wybierz godzinę…',
          },
          'toggle-chip': { label: 'Tryb ciemny' },
          tooltip: {
            eaTooltip: 'Podpowiedzi dodają kontekst po najechaniu lub sfokusowaniu',
          },
          'transfer-list': {
            label: 'Role',
          },
          tree: {
            label: 'Drzewo plików',
          },
        },
      },
      sharedOptions: {
        fruitOptions: [
          { value: 'apple', label: 'Jabłko' },
          { value: 'banana', label: 'Banan' },
          { value: 'cherry', label: 'Wiśnia' },
          { value: 'date', label: 'Daktyl' },
        ],
        appleDescription: 'Chrupiące i słodkie',
        bananaDescription: 'Miękki i dojrzały',
        viewOptions: [
          { value: 'day', label: 'Dzień' },
          { value: 'week', label: 'Tydzień' },
          { value: 'month', label: 'Miesiąc' },
        ],
        themeOptions: [
          { value: 'light', label: 'Jasny' },
          { value: 'dark', label: 'Ciemny' },
        ],
        monthOptions: [
          { value: 'jan', label: 'Styczeń' },
          { value: 'feb', label: 'Luty' },
          { value: 'mar', label: 'Marzec' },
          { value: 'apr', label: 'Kwiecień' },
          { value: 'may', label: 'Maj' },
          { value: 'jun', label: 'Czerwiec' },
          { value: 'jul', label: 'Lipiec' },
          { value: 'aug', label: 'Sierpień' },
          { value: 'sep', label: 'Wrzesień' },
          { value: 'oct', label: 'Październik' },
          { value: 'nov', label: 'Listopad' },
          { value: 'dec', label: 'Grudzień' },
        ],
        breadcrumbHome: 'Strona główna',
        breadcrumbProducts: 'Produkty',
        breadcrumbElectronics: 'Elektronika',
        breadcrumbComputers: 'Komputery',
        breadcrumbLaptops: 'Laptopy',
        breadcrumbMacBookPro: 'MacBook Pro',
        breadcrumbDashboard: 'Pulpit',
        breadcrumbSettings: 'Ustawienia',
        typedPlaceholderHints: [
          'Kilka słów o projekcie…',
          'W czym możemy pomóc?',
          'Link do inspirującego projektu…',
        ],
      },
    },
  },
};
