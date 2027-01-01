import type { WebMessages } from '../web-messages.types';

export const en: WebMessages = {
  common: {
    skipToContent: 'Skip to main content',
    brandHome: 'Eagami home',
    primaryNavLabel: 'Primary',
    themeToggleTooltip: 'Toggle theme',
    themeToggleLabel: next => `Switch to ${next} mode`,
    localeMenuLabel: 'Language',
    localeMenuTooltip: 'Change language',
    activeLocale: label => `Current language: ${label}`,
    footer: {
      copyright: year => `© ${year} Eagami.`,
      allRightsReserved: 'All rights reserved.',
      navLabel: 'Footer',
      siteHeading: 'About',
      libraryHeading: 'Eagami UI',
      guidesHeading: 'Guides',
      integrationsHeading: 'Integrations',
      resourcesHeading: 'Resources',
      legalHeading: 'Legal',
      homeLink: 'Home',
      contactLink: 'Contact',
      sourceCodeLink: 'Source code',
      npmLink: 'npm',
    },
    codeSnippet: {
      copyLabel: 'Copy to clipboard',
      label: 'Code example',
    },
    copyLinkLabel: 'Get URL link to this section',
  },
  home: {
    metaTitle: 'Eagami',
    metaDescription:
      'Elegant web design, and home of Eagami UI: a lightweight, accessible Angular component library.',
    hero: {
      tagline: 'elegant web design.',
      ctaPrimary: 'Get in touch',
      scrollHint: 'Scroll to services',
    },
    services: {
      title: 'Building blocks',
      heading: 'Custom-built, fully featured websites',
      lede: 'Every site is designed and built from scratch. Choose your features and watch it come to life.',
      features: [
        {
          id: 'accounts',
          title: 'User accounts',
          hint: 'Log in, sign up, and an admin dashboard',
        },
        { id: 'payments', title: 'Payments', hint: 'Checkout and recurring billing' },
        { id: 'bookings', title: 'Bookings', hint: 'Appointments and consultations' },
        { id: 'events', title: 'Events calendar', hint: 'Upcoming dates and details' },
        {
          id: 'gallery',
          title: 'Photo galleries',
          hint: 'Albums that look great anywhere',
        },
        { id: 'reviews', title: 'Reviews', hint: 'Ratings from real customers' },
        { id: 'search', title: 'Search', hint: 'Find anything on the site' },
        { id: 'cms', title: 'Content editing', hint: 'Update pages without a developer' },
        { id: 'languages', title: 'Multilingual', hint: 'Any language, auto-detected' },
        { id: 'theming', title: 'Theming', hint: 'Dark mode and custom colors' },
        {
          id: 'analytics',
          title: 'Analytics',
          hint: 'Traffic sources and custom events',
        },
        { id: 'email', title: 'Email', hint: 'Receipts and notifications' },
        { id: 'chat', title: 'Live chat', hint: 'Answer visitors in real time' },
        { id: 'maps', title: 'Maps and location', hint: 'Directions and opening hours' },
        { id: 'pwa', title: 'Installable app', hint: 'On the home screen, even offline' },
      ],
      showMore: 'Show more',
      showFewer: 'Show fewer',
      uiNote: {
        before: 'All projects are built on',
        link: 'Eagami UI',
        after:
          ', an in-house component library, for a consistent and modern visual language across the site.',
      },
      demo: {
        brand: 'Your Business',
        nav: ['Products', 'About'],
        greeting: 'Hello.',
        tagline: 'Welcome to your new website.',
        product: 'Your product',
        price: '$32',
        addToCart: 'Add to cart',
        pay: 'Pay $32.00',
        checkoutNote: 'Secure checkout, cards and wallets',
        welcome: 'Welcome back, Sam',
        orders: '2 orders on the way',
        visitors: 'Visitors this week',
        aboutLabel: 'About us',
        aboutTitle: 'Our story',
        receiptSent: 'Receipt sent to sam@example.com',
        install: 'Install',
        search: 'Search',
        edit: 'Edit',
        chatGreeting: 'Hi! How can we help?',
        bookTitle: 'Book a visit',
        book: 'Book',
        eventsTitle: 'Upcoming events',
        events: ['Open house', 'Hands-on workshop', 'Summer launch'],
        galleryTitle: 'Gallery',
        mapTitle: 'Find us',
        mapHours: 'Open today, 9 to 5',
      },
    },
    process: {
      title: 'The journey',
      heading: 'With you, start to finish',
      websiteGroup: 'Development',
      maintenanceGroup: 'Maintenance',
      steps: [
        {
          title: 'Domain and hosting',
          description: 'Registered, configured, and yours forever.',
        },
        { title: 'Brand and design', description: 'Logo, palette, and every layout.' },
        { title: 'Build', description: 'Fast, accessible, and responsive.' },
        { title: 'Launch', description: 'Unlimited revisions until launch day.' },
        {
          title: 'Ongoing care',
          description: 'Hosting, updates, edits, and analytics, every month.',
        },
      ],
    },
    projects: {
      title: 'Released',
      heading: 'eagami in the wild',
      lede: 'Live sites and apps we designed, built and still look after.',
      visit: domain => `Visit ${domain}`,
      recordingLabel: project => `Screen recording of ${project}`,
      tags: {
        stripe: 'Stripe subscriptions',
        affiliates: 'Affiliate tracking',
        songRecognition: 'Song recognition',
        audioAnalysis: 'Audio analysis',
        playableChords: 'Playable chords',
        midiExport: 'MIDI export',
        cms: 'Content editor',
        spreadsheetImports: 'Spreadsheet imports',
        gameReplays: 'Game replays',
        avatarUploads: 'Avatar uploads',
        events: 'Events calendar',
        accounts: 'User accounts',
        emailAlerts: 'Email alerts',
        friendRequests: 'Friend requests',
        tapToCall: 'Tap-to-call',
        analytics: 'Cookieless analytics',
        charts: 'Interactive charts',
        search: 'Search',
        richResults: 'Rich search results',
        darkMode: 'Dark mode',
        installable: 'Installable app',
        sectionMenus: 'Section menus',
        ticketSales: 'Ticket sales',
        qrCheckIn: 'QR check-in',
        venueMaps: 'Venue maps',
        bilingual: 'Bilingual',
      },
      features: 'Features',
      stories: [
        {
          id: 'wawasocial',
          description:
            'Hosts a variety of social events in Warsaw, including singles nights, board game nights, and mixers for expats.',
        },
        {
          id: 'chordbomb',
          description:
            'Identifies the song playing around you and works out its chord progression.',
        },
        {
          id: 'londonchess',
          description: 'A hub for the London Chess Club and chess events in London, ON.',
        },
        {
          id: 'brewskibets',
          description: 'A tracker for casual bets between friends, settled in beer.',
        },
        {
          id: 'circaesthetics',
          description: 'Cosmetic Interventional Radiology Clinic based in London, ON.',
        },
      ],
    },
    contact: {
      title: 'Got a project in mind?',
      lede: "Let's get started!",
      success: "Thanks for the message. You'll hear back soon.",
      nameLabel: 'Name',
      namePlaceholder: 'Your name',
      emailLabel: 'Email',
      emailPlaceholder: 'you@example.com',
      emailInvalid: 'Please enter a valid email address',
      messageLabel: 'Message',
      placeholderHints: [
        "Hi! I'm working on a side project and could use a hand with the frontend...",
        'Looking for someone to build a website for our small business...',
        'Quick question about the component library before I dig in...',
      ],
      submit: 'Send message',
      sentToast: 'Message sent',
      errorMessage: 'Sorry, something went wrong. Please email info@eagami.com directly.',
    },
  },
  privacy: {
    metaTitle: 'Privacy policy | Eagami',
    metaDescription: 'What eagami.com collects, and what it does not.',
    title: 'Privacy policy',
    lastUpdated: date => `Last updated ${date}`,
    languageNote:
      'This policy is only maintained in English. Any translated version is provided for convenience only.',
  },
  terms: {
    metaTitle: 'Terms of use | Eagami',
    metaDescription: 'Terms for using eagami.com and the Eagami UI component library.',
    title: 'Terms of use',
    lastUpdated: date => `Last updated ${date}`,
    languageNote:
      'These terms are only maintained in English. Any translated version is provided for convenience only.',
  },
  notFound: {
    metaTitle: 'Page not found | Eagami',
    metaDescription: 'Page not found.',
    eyebrow: '404',
    title: 'Page not found',
    lede: "The page you were looking for doesn't exist or has moved.",
    cta: 'Back to home',
  },
  ui: {
    changelog: {
      title: 'Changelog',
      metaTitle: 'Changelog | Eagami UI',
      metaDescription: 'Release history for the Eagami UI Angular component library.',
      lede: (pkg, version, history) =>
        `Below you will find a list of all notable changes to the ${pkg} library since the release of version ${version}. For the full history, see ${history}.`,
      historyInline: 'CHANGELOG.md on GitHub',
      migrationGuide: 'Migration guide',
    },
    shell: {
      changelog: 'Changelog',
      sidebarLabel: 'Documentation sidebar',
      menu: 'Documentation menu',
      navLabel: 'Documentation',
      overview: 'Overview',
      setup: 'Setup',
      designTokens: 'Design tokens',
      themeBuilder: 'Theme builder',
      icons: 'Icons',
      i18n: 'Internationalization',
      accessibility: 'Accessibility',
      components: 'Components',
    },
    index: {
      metaTitle: 'Eagami UI',
      metaDescription:
        'Lightweight, accessible Angular component library built on CSS custom properties.',
      title: 'Overview',
      ledeBefore: 'is a lightweight, accessible Angular component library.',
      ledeAfter:
        'Sensible defaults out of the box, with a fully customizable design to fit any brand.',
      principlesHeading: 'Design principles',
      principles: [
        {
          title: 'Accessible',
          body: 'Keyboard navigation, focus management, screen-reader support, and reduced-motion handling are built into every component.',
        },
        {
          title: 'Lightweight',
          body: 'Each component imports independently and the bundle only ships what you use.',
        },
        {
          title: 'Themeable',
          body: "Fully customizable with design tokens while maintaining a unified look across every page. Light and dark variants ship together and default to the user's system preference.",
        },
        {
          title: 'Localized',
          body: 'Built-in component text ships in all supported languages.',
        },
        {
          title: 'Modern',
          body: 'Regularly updated with the latest Angular features and modern web standards.',
        },
        {
          title: 'Unlocked',
          body: 'Every component is plain Angular and CSS with no vendor lock-in, so the source can be read, copied, or modified like any other code in your project.',
        },
      ],
      showcase: {
        button: 'Press me',
        toggle: 'Toggle me',
        tick: 'Tick me',
        tag: 'Tag',
        badge: 'Badge',
        tooltip: 'Additional information displayed in a tooltip',
        exploreMore: '...explore more components',
        list: 'List',
        grid: 'Grid',
        table: 'Table',
        radioThis: 'This',
        radioThat: 'That',
        option1: 'Option 1',
        option2: 'Option 2',
        option3: 'Option 3',
        toastButton: 'Button pressed',
        toastToggleOn: 'Toggle switched on',
        toastToggleOff: 'Toggle switched off',
        toastTickOn: 'Checkbox ticked',
        toastTickOff: 'Checkbox unticked',
        ariaView: 'Demo view',
        ariaSlider: 'Demo slider',
        ariaRating: 'Demo rating',
        ariaLayout: 'Demo layout',
        ariaColor: 'Demo color',
        ariaSelect: 'Demo select',
        ariaDate: 'Demo date',
        ariaMultiSelect: 'Demo multi-select',
        msMusic: 'Music',
        msTravel: 'Travel',
        msFood: 'Food',
      },
      theme: {
        heading: 'Make it your own',
        ledeBefore: '',
        ledeLink: 'Design tokens',
        ledeAfter:
          ' are what give each Eagami project a distinct personality: customizable colors, fonts, spacing, corners, shadows, and motion, all applied across the entire site or app. Modify a few below to see how they affect the components.',
        brandColor: 'Brand color',
        radius: 'Corner radius',
        font: 'Font',
        fontDefault: '(default)',
        reset: 'Reset',
      },
      comparison: {
        heading: 'How it compares',
        lede: 'A side-by-side look at the choices that shape day-to-day work with an Angular component library.',
        featureColumn: 'Feature',
        rows: [
          {
            feature: 'Styling model',
            eagami: 'CSS custom properties',
            material: 'Sass and Material 3 tokens',
            primeng: 'Design tokens and theme presets',
            spartan: 'Tailwind CSS, copied into your app',
          },
          {
            feature: 'Built-in translations',
            eagami: '15 languages, switchable at runtime',
            material: 'Provide your own',
            primeng: 'Provide your own',
            spartan: 'Provide your own',
          },
          {
            feature: 'Requires a CSS framework',
            eagami: 'No',
            material: 'No',
            primeng: 'No',
            spartan: 'Tailwind CSS',
          },
          {
            feature: 'Dependencies beyond Angular',
            eagami: 'None',
            material: 'Angular CDK',
            primeng: 'Angular CDK and PrimeUIX packages',
            spartan: 'Angular CDK, Tailwind CSS, and utility packages',
          },
        ],
      },
    },
    setup: {
      metaTitle: 'Setup | Eagami UI',
      metaDescription:
        'Install @eagami/ui, wire up the global stylesheet and fonts, and reload tabs left open across a deploy.',
      title: 'Setup',
      ngAddLabel: 'Install and configure everything with one command:',
      manualLabel: 'Or set it up manually:',
      installLabel: 'Install the package:',
      or: 'or',
      stylesheetLabel: {
        before: 'Add the global stylesheet in',
        after: ':',
      },
      fontsLabel: {
        before: 'Load the fonts in',
        after: ':',
      },
      reloadLabel: {
        before: 'Register the reload for tabs left open across a deploy in',
        after: ':',
      },
      firstComponentHeading: 'Your first component',
      formsHeading: 'Forms',
      formsBody:
        'Form components work with signal, reactive and template-driven forms. In a signal form, the required marker, the disabled state, the limits and the error messages all follow the field.',
    },
    integrations: {
      heading: 'Beyond Angular',
      intro:
        "Eagami's design tokens are framework-agnostic. Copy a self-contained integration guide into a non-Angular project, or consume the machine-readable token export directly.",
      reactLink: 'React integration guide',
      flutterLink: 'Flutter integration guide',
      tokensLink: 'Design tokens as JSON',
    },
    themeBuilder: {
      metaTitle: 'Theme builder | Eagami UI',
      metaDescription:
        'Generate a WCAG-checked light and dark palette from your brand colors, then copy the provider config or CSS.',
      title: 'Theme builder',
      lede: 'Pick your brand colors and Eagami UI derives a full 50–900 scale in OKLCH space, checks it for WCAG contrast in light and dark, and hands you the <code>provideEagamiUi()</code> config to drop in.',
      primaryLabel: 'Primary color',
      secondaryLabel: 'Secondary color',
      focusLabel: 'Focus color',
      focusHint: 'Optional. Leave empty to draw focus in the primary color.',
      contrastPass: 'Passes WCAG 2.2 AA contrast in both light and dark mode',
      contrastFailIntro: 'Some pairings fall below the WCAG AA contrast bar:',
      previewHeading: 'Preview',
      previewButton: 'Get started',
      previewSwitch: 'Notifications',
      previewTimeline1: 'Account',
      previewTimeline2: 'Profile',
      previewTimeline3: 'Done',
      previewNavOverview: 'Overview',
      previewNavEvents: 'Events',
      previewNavMembers: 'Members',
      previewTitle: 'Welcome back',
      previewBody: 'Here is how your community grew this week.',
      previewLink: 'See all reports',
      previewChartTitle: 'New members',
      previewSeriesThisWeek: 'This week',
      previewSeriesLastWeek: 'Last week',
      previewDateLabel: 'Next meetup',
      previewTimelineTitle: 'Getting started',
      exportHeading: 'Export',
      exportConfigLabel: 'Angular config',
      exportCssLabel: 'CSS variables',
    },
    tokens: {
      metaTitle: 'Design tokens | Eagami UI',
      metaDescription:
        'CSS custom properties for colors, typography, spacing, elevation, shape, and motion.',
      title: 'Design tokens',
      lede: 'Design tokens are the CSS custom properties that drive every component in the library: colors, typography, spacing, elevation, shape, and motion. Reference these tokens in your own styles via <code>var(--token-name)</code> to keep visual consistency across the app.',
      sections: {
        theming: 'Theming',
        palette: 'Brand palette',
        colors: 'Colors',
        typography: 'Typography',
        spacing: 'Spacing',
        elevation: 'Elevation',
        shape: 'Shape',
        motion: 'Motion',
      },
      themingRootBefore:
        'Every Eagami design token can be overridden, so the library adapts to any brand. Override any token on <code>:root</code> to retheme the entire library:',
      themingScopedBefore: 'Or scope overrides to individual components where useful:',
      paletteIntro:
        'Pass a single brand hex to <code>provideEagamiUi()</code> and the library derives a full ten-shade scale (50 through 900) in <a href="https://www.w3.org/TR/css-color-4/#ok-lab" target="_blank" rel="noopener noreferrer"><span>OKLCH</span></a> space, holding hue and chroma steady while stepping lightness. The derived shades feed every <code>--color-brand-*</code> token in both light and dark mode:',
      paletteOverrides:
        'Pin specific shades or remap which derived shade backs each semantic role:',
      paletteFocus:
        'Focus rings follow the primary color. When the brand hue reads as an error or a warning, give focus a color of its own:',
      paletteContrast:
        'Every brand-role pairing (text on surface, surface on canvas) is checked against <a href="https://www.w3.org/TR/WCAG22/" target="_blank" rel="noopener noreferrer"><span>WCAG 2.2 Level AA</span></a> at bootstrap. A failing combination throws an error before the app loads, so a contrast bug in the brand color is caught at boot rather than in production.',
      paletteBuilderIntro: 'Build and preview your palette visually in the',
      paletteBuilderLink: 'theme builder',
      elevationDrop: 'Drop shadows',
      elevationRelief: 'Bevel and well',
      elevationReliefBefore:
        '<code>--shadow-bevel</code> pairs an inset highlight (top) with an inset shadow (bottom) for surfaces that should read as raised. <code>--shadow-well</code> inverts the lighting for a recessed look. Combine with <code>--shadow-*</code> for an ambient drop: <code>box-shadow: var(--shadow-bevel), var(--shadow-sm);</code>',
      colorsPrimary: 'Primary',
      colorsSecondary: 'Secondary',
      colorsNeutral: 'Neutral',
      colorsSemantic: 'Semantic',
      typographyFamilies: 'Families',
      typographySizes: 'Sizes',
      typographyWeights: 'Weights',
      typographyComposites: 'Composite styles',
      typographyCompositesBefore:
        'Composite tokens bundle a size, weight, line-height (and sometimes family) for a specific role. <code>--text-section-heading-*</code> is the first composite that pins a font-family; use it for the <code>&lt;h2&gt;</code> subsection title on docs and marketing pages.',
      typographySectionHeadingSample: 'Brand voice section heading',
      motionSimulate: 'Simulate',
      motionDurations: 'Durations',
      motionEasings: 'Easings',
      integrationsIntro:
        'All of the above design tokens are framework-agnostic. For non-Angular projects, simply pass a self-contained integration guide to your AI agent, or have it consume the machine-readable token export directly.',
    },
    icons: {
      metaTitle: 'Icons | Eagami UI',
      metaDescription: 'Icon set bundled with @eagami/ui.',
      title: 'Icons',
      lede: 'Standalone Angular components that inherit their color and scale with <code>font-size</code>, so they render at any size. Most are derived from <a href="https://feathericons.com/" target="_blank" rel="noopener noreferrer"><span>Feather Icons</span></a> by <a href="https://github.com/colebemis" target="_blank" rel="noopener noreferrer"><span>Cole Bemis</span></a> under the <a href="https://github.com/feathericons/feather/blob/master/LICENSE" target="_blank" rel="noopener noreferrer"><span>MIT License</span></a>; the remainder are original Eagami UI icons. Feather icons can also be drawn with thinner or thicker strokes. Click an icon to copy its selector.',
      filterLabel: 'Filter icons',
      filterPlaceholder: 'Search icons',
      filterClearLabel: 'Clear search',
      categoryFeather: 'Feather',
      categoryEagami: 'Eagami UI',
      categoryBrand: 'Brand',
      countAll: count => `${count} icons`,
      countFiltered: (shown, total) => `${shown} of ${total} icons`,
      noResults: 'No icons match your search',
      brandTitle: 'Brand icons',
      brandIntro:
        'The brand icons in the list below depict third-party trademarks and are provided only for nominative use, i.e. identifying the brand they represent in a UI (a "Sign in with Google" button, a "Share to Facebook" link, etc.). They are not licensed for general decorative use. Consumers are responsible for following each brand\'s guidelines:',
      brandLinks: {
        brandAssets: 'Brand assets',
        brandCenter: 'Brand center',
        brandGuidelines: 'Brand guidelines',
        brandResources: 'Brand resources',
        brandToolkit: 'Brand toolkit',
        brandingGuidelines: 'Branding guidelines',
        cncfBrandGuidelines: 'CNCF brand guidelines',
        designGuidelines: 'Design guidelines',
        logoAndBrandAssets: 'Logo and brand assets',
        logoAndUsage: 'Logo and usage',
        logoCenter: 'Logo center',
        logosAndGraphics: 'Logos and graphics',
        logosAndUsage: 'Logos and usage',
        logosAndUsagePolicy: 'Logos and usage policy',
        mediaKit: 'Media kit',
        mediaResources: 'Media resources',
        pressKit: 'Press kit',
        signInBrandingGuidelines: 'Sign-in branding guidelines',
        trademarkAndBrandGuidelines: 'Trademark and brand guidelines',
        website: 'Website',
      },
    },
    i18n: {
      metaTitle: 'Internationalization | Eagami UI',
      metaDescription:
        'Built-in component text in 15 locales, with runtime switching and per-string overrides.',
      title: 'Internationalization',
      lede: 'Every built-in string (ARIA labels, placeholders, empty states, date-picker controls) ships in 15 locales. Set one for the whole app, switch at runtime, or override individual strings.',
      supportedHeading: 'Supported locales',
      quickSetupHeading: 'Quick setup',
      quickSetupBefore:
        'Add <code>provideEagamiUi()</code> to your app config and register the languages you use via <code>locales</code>. English is always included, and only the locales you register are added to your bundle.',
      lazyHeading: 'Lazy loading',
      lazyBefore:
        'Register <code>localeLoaders</code> instead of <code>locales</code> and a language is fetched the first time it becomes active, keeping it out of the initial bundle. Point each loader at a module that re-exports one locale bundle, and preload with <code>loadLocale()</code> when the switch needs to be instant.',
      liveDemoHeading: 'Live demo',
      liveDemoIntro:
        'Pick a locale and watch the components below pick up the matching strings and date formatting.',
      runtimeSwitchHeading: 'Runtime switching',
      runtimeSwitchBefore:
        'Inject <code>EagamiI18nService</code> and call <code>setLocale()</code>. The active locale is a signal, so every component re-renders with the new strings without a refresh.',
      perStringHeading: 'Per-string overrides',
      perStringBefore:
        "Pass a <code>messages</code> object alongside the locale to swap individual strings. Anything you omit falls back to the locale's defaults.",
      perStringAfter:
        'Most components also expose individual message inputs (e.g. <code>placeholder</code> on <code>&lt;ea-dropdown&gt;</code>) for one-off overrides at the call site.',
      frenchSpacingHeading: 'French spacing helper',
      frenchSpacingBody:
        'French typography expects a narrow non-breaking space before <code>? ! : ; »</code> and after <code>«</code>. The exported <code>frenchSpacing()</code> helper converts regular spaces in your own French strings (the library handles its bundled French messages internally).',
      demoLocaleLabel: 'Locale',
      demoDirectionLabel: 'Direction',
    },
    accessibility: {
      metaTitle: 'Accessibility | Eagami UI',
      metaDescription:
        'WCAG 2.2 AA conformance, full keyboard support, and screen-reader friendly components, verified with every release.',
      title: 'Accessibility',
      lede: 'Every component is built to the leading web accessibility standards: correct semantics, full keyboard support, focus management, and screen-reader announcements work out of the box.',
      conformanceHeading: 'Conformance',
      conformanceBody:
        'The library adheres to <a href="https://www.w3.org/TR/WCAG22/" target="_blank" rel="noopener">WCAG 2.2 Level AA</a>, the standard most organizations are required to meet, and follows the official W3C authoring practices for every kind of control, from dialogs and menus to sliders and date pickers. Screen-reader announcements ship in every supported language, so assistive technology always speaks the language of the user.',
      builtInHeading: 'Accessibility built in',
      builtInItems: [
        {
          title: 'Semantics',
          body: 'Native elements where possible, explicit ARIA roles, states, and properties where not. States like expanded, selected, checked, invalid, and busy are always exposed programmatically, never through styling alone.',
        },
        {
          title: 'Keyboard support',
          body: 'Complete APG keyboard patterns: roving tabindex, arrow-key navigation, Home and End, Escape to dismiss, and Enter or Space to activate, with RTL-aware arrow handling.',
        },
        {
          title: 'Focus management',
          body: 'Modals and pickers trap focus while open and return it to the trigger on close. Focus indicators are always visible and never suppressed.',
        },
        {
          title: 'Screen-reader announcements',
          body: 'Toasts, alerts, validation errors, and async state changes are announced through live regions with the appropriate politeness level.',
        },
        {
          title: 'Reduced motion',
          body: 'Animations respect the prefers-reduced-motion media query throughout.',
        },
        {
          title: 'Contrast',
          body: 'The default light and dark themes meet WCAG contrast requirements, and the theming tools flag combinations that fall below AA.',
        },
      ],
      labelsHeading: 'Accessible names',
      labelsBefore:
        'Components that render text label themselves. Anything icon-only or graphical exposes an <code>aria-label</code> input (with localized defaults for built-in controls like clear, close, and dismiss buttons), and form fields wire <code>label</code>, hints, and error messages to the control via <code>aria-describedby</code> automatically.',
      labelsAfter:
        'Provide a <code>label</code> or <code>aria-label</code> for controls without visible text and the component handles the rest: names, hints, and error messages stay wired together automatically.',
      testingHeading: 'Verified with every release',
      testingBody:
        'Every component is checked against industry accessibility rules whenever it changes, and a release only ships when every check passes, so the accessibility you see here holds as the library evolves.',
    },
    component: {
      metaTitle: name => `${name} Component | Eagami UI`,
      metaDescription: name =>
        `Angular ${name} component: live demo, API reference, and theming with CSS variables.`,
      names: {
        accordion: 'Accordion',
        alert: 'Alert',
        autocomplete: 'Autocomplete',
        avatar: 'Avatar',
        'avatar-editor': 'Avatar Editor',
        'avatar-group': 'Avatar Group',
        badge: 'Badge',
        'bar-chart': 'Bar Chart',
        breadcrumbs: 'Breadcrumbs',
        button: 'Button',
        calendar: 'Calendar',
        'candlestick-chart': 'Candlestick Chart',
        card: 'Card',
        carousel: 'Carousel',
        checkbox: 'Checkbox',
        'code-input': 'Code Input',
        'color-picker': 'Color Picker',
        'command-palette': 'Command Palette',
        'copy-button': 'Copy Button',
        'data-table': 'Data Table',
        'date-picker': 'Date Picker',
        'date-time-picker': 'Date and Time Picker',
        dialog: 'Dialog',
        divider: 'Divider',
        drawer: 'Drawer',
        dropdown: 'Dropdown',
        'eagami-wordmark': 'Eagami Wordmark',
        'empty-state': 'Empty State',
        'file-uploader': 'File Uploader',
        'form-field': 'Form Field',
        gauge: 'Gauge',
        heatmap: 'Heatmap',
        input: 'Input',
        lightbox: 'Lightbox',
        'line-chart': 'Line Chart',
        menu: 'Menu',
        'multi-select': 'Multi-Select',
        'number-input': 'Number Input',
        paginator: 'Paginator',
        'pie-chart': 'Pie Chart',
        popover: 'Popover',
        'progress-bar': 'Progress Bar',
        radio: 'Radio',
        'range-slider': 'Range Slider',
        rating: 'Rating',
        'scatter-chart': 'Scatter Chart',
        segmented: 'Segmented',
        skeleton: 'Skeleton',
        slider: 'Slider',
        'sortable-list': 'Sortable List',
        sparkline: 'Sparkline',
        spinner: 'Spinner',
        splitter: 'Splitter',
        stat: 'Stat',
        stepper: 'Stepper',
        switch: 'Switch',
        'table-of-contents': 'Table of Contents',
        tabs: 'Tabs',
        tag: 'Tag',
        'tag-input': 'Tag Input',
        textarea: 'Textarea',
        'time-picker': 'Time Picker',
        timeline: 'Timeline',
        toast: 'Toast',
        'toggle-chip': 'Toggle Chip',
        tooltip: 'Tooltip',
        'transfer-list': 'Transfer List',
        tree: 'Tree',
        treemap: 'Treemap',
        'virtual-list': 'Virtual List',
        'waterfall-chart': 'Waterfall Chart',
      },
      demoHeading: 'Demo',
      notFoundTitle: 'Component not found',
      notFoundBody: 'Pick a component from the sidebar, or',
      notFoundLink: 'return to the introduction',
      sectionHeadings: {
        basic: 'basic',
        variants: 'variants',
        sizes: 'sizes',
        states: 'states',
        disabled: 'disabled',
        dismissible: 'dismissible',
        clearable: 'clearable',
        hintAndError: 'hint & error',
        withHint: 'with hint',
        withError: 'with error',
        withLabel: 'with label',
        withIcons: 'with icons',
        withFooter: 'with footer',
        withPaginator: 'with paginator',
        withDisabledItem: 'with disabled item',
        withDisabledTab: 'with disabled tab',
        required: 'required',
        requiredWithHint: 'required with hint',
        horizontal: 'horizontal',
        vertical: 'vertical',
        single: 'single',
        multi: 'multi',
        circle: 'circle',
        square: 'square',
        shapes: 'shapes',
        shapesAndFallbacks: 'shapes & fallbacks',
        chevronSeparator: 'chevron separator',
        slashSeparator: 'slash separator',
        twoLevels: 'two levels',
        fourDigitPin: '4-digit PIN',
        defaultHeading: 'default',
        stripedAndBordered: 'striped & bordered',
        compactDensity: 'compact density',
        tinyList: 'tiny list',
        stickyHeader: 'sticky header',
        emptyState: 'empty state',
        formatVariants: 'format variants',
        minMax: 'min & max',
        positions: 'positions',
        trigger: 'trigger',
        alignLeft: 'align: left',
        alignCenter: 'align: center',
        manyPages: 'many pages',
        minimal: 'minimal',
        indeterminate: 'indeterminate',
        noResize: 'no resize',
        resizing: 'resizing',
        disabledAndReadonly: 'disabled & readonly',
        password: 'password',
        autocompleteSection: 'autocomplete',
        twoOptions: 'two options',
        fullWidth: 'full width',
        minLengthMaxResults: 'min length & max results',
        removable: 'removable',
        minMaxLabels: 'min/max labels',
        underline: 'underline',
        filled: 'filled',
        rect: 'rect',
        inlineLayout: 'inline layout',
        noResults: 'no results',
        titleOnly: 'title only',
        iconTrigger: 'icon trigger',
        placements: 'placements',
        canvasSizes: 'canvas sizes',
        cappedChipCount: 'capped chip count',
        customIcon: 'custom icon',
        customIconAndColor: 'custom icon & color',
        halfSteps: 'half steps',
        customLabel: 'custom label',
        customSize: 'custom size',
        linearFlow: 'linear flow',
        manyLevels: 'many levels',
        notAnimated: 'not animated',
        numberOfStars: 'number of stars',
        minimumOne: 'minimum 1 star',
        outputFormats: 'output formats',
        quarterHourSteps: 'quarter-hour steps',
        readonly: 'read-only',
        singleFile: 'single file',
        stepped: 'stepped',
        sundayStart: 'sunday start',
        twelveHourFormat: '12-hour format',
        twoActions: 'two actions',
        withCompletedSteps: 'with completed steps',
        withConstraints: 'with constraints',
        withInitialValue: 'with initial value',
        withMaxlength: 'with maxlength',
        withMaxHeight: 'with max-height',
        withMinMaxLabels: 'with min/max labels',
        withOptionalStep: 'with optional step',
        withSeconds: 'with seconds',
        withSelection: 'with selection',
        withoutAlpha: 'without alpha',
        withoutSearch: 'without search',
        withoutSelectAll: 'without select-all',
        wrapping: 'wrapping',
      },
      common: {
        small: 'Small',
        medium: 'Medium',
        large: 'Large',
        cancel: 'Cancel',
        save: 'Save',
        close: 'Close',
        confirm: 'Confirm',
        rightClickHere: 'Right-click here',
        disabled: 'Disabled',
        defaultLabel: 'Default',
        successLabel: 'Success',
        warningLabel: 'Warning',
        errorLabel: 'Error',
        infoLabel: 'Info',
        heading: 'Heading',
        content: 'Content',
        icon: 'Icon',
        time: 'Time',
        current: 'Current',
        emphasized: 'Emphasized',
        shortcut: 'Shortcut',
        group: 'Group',
        optionLabel: 'Option label',
        segmentText: 'Segment text',
        addItem: 'Add item',
        deleteItem: 'Delete item',
        addOption: 'Add option',
        deleteOption: 'Delete option',
        addCommand: 'Add command',
        deleteCommand: 'Delete command',
        addSegment: 'Add segment',
        deleteSegment: 'Delete segment',
        description: 'Description',
        label: 'Label',
        addRow: 'Add row',
        deleteRow: 'Delete row',
        addColumn: 'Add column',
        deleteColumn: 'Delete column',
        addSeries: 'Add series',
        deleteSeries: 'Delete series',
        columnLabel: 'Column label',
        rowLabel: 'Row label',
        link: 'Link',
        completed: 'Completed',
        count: 'Count',
        errorMsg: 'Error message',
        sortable: 'Sortable',
        newItem: 'New item',
        addInside: 'Add item inside',
        series: 'Series',
        seriesName: 'Series name',
        data: 'Data',
        typedHint: 'Placeholder hint',
        value: 'Value',
        variant: 'Variant',
        optional: 'Optional',
        alignment: 'Alignment',
        initials: 'Initials',
        altText: 'Alt text',
        imageSource: 'Image source',
        saveAs: format => `Save as ${format}`,
      },
      demos: {
        splitter: {
          foldersLabel: 'Folders',
          messagesLabel: 'Messages',
          readingLabel: 'Reading',
          foldersText: 'Inbox, drafts and sent mail',
          messagesText: 'Picnic on Sunday',
          readingText:
            'Shall we meet by the lake at noon? I will bring the bread and cheese.',
          minField: 'Smallest size (%)',
          collapsibleField: 'Can close',
        },
        tableOfContents: {
          article: 'A weekend on the island',
          travel: 'Getting there',
          ferry: 'By ferry',
          bicycle: 'By bicycle',
          sights: 'What to see',
          food: 'Where to eat',
          paragraph:
            'The first ferry leaves at eight and the crossing takes an hour, with gulls the whole way. Bring a jumper, as it is windier than it looks, and something to read.',
          levelField: 'Level',
        },
        sortableList: {
          plants: 'Water the plants',
          dog: 'Walk the dog',
          breakfast: 'Make breakfast',
          letters: 'Answer letters',
          chapter: 'Read a chapter',
        },
        tree: { onDemand: 'Loads on demand' },
        tagInput: {
          tomatoes: 'Tomatoes',
          basil: 'Basil',
          garlic: 'Garlic',
          mozzarella: 'Mozzarella',
          oliveOil: 'Olive oil',
          oregano: 'Oregano',
          suggestions: 'Suggestions',
          tooShort: (tag, min) => `${tag} is shorter than ${min} characters`,
        },
        lightbox: {
          thumbnailField: 'Thumbnail source',
          captionField: 'Caption',
          lighthouseAlt: 'A stone lighthouse under a cloudy sky',
          shedAlt: 'A green bicycle leaning on a wooden shed',
          raspberriesAlt: 'Raspberries on a wooden ledge',
          villageAlt: 'White houses on a hillside above the sea',
          blossomAlt: 'Pink blossom on a branch',
          harvestAlt: 'A tractor pulling hay bales across a field',
          lighthouseCaption: 'Lighthouse',
          shedCaption: 'Garden shed',
          raspberriesCaption: 'Raspberries',
          villageCaption: 'Island village',
          blossomCaption: 'Spring blossom',
          harvestCaption: 'Harvest',
        },
        calendar: {
          marksLabel: 'Marked days',
          dateLabel: 'Date',
          bookClub: 'Book club',
          market: 'Farmers’ market',
          openMic: 'Open mic night',
        },
        carousel: {
          lakeTitle: 'Lake view',
          lakeText: 'Calm water and a long, flat shore path.',
          riverTitle: 'River bend',
          riverText: 'Follow the water under the trees.',
          ridgeTitle: 'Mountain ridge',
          ridgeText: 'A steep climb with the whole valley below.',
          waterfallTitle: 'Hidden waterfall',
          waterfallText: 'A short scramble to a cool green pool.',
          coastTitle: 'Rocky coast',
          coastText: 'Sea air, and gulls the whole way.',
        },
        accordion: {
          whatLabel: 'What is @eagami/ui?',
          whatBody:
            'A lightweight, accessible Angular component library built on CSS custom properties.',
          installLabel: 'How do I install it?',
          installBody:
            'Run pnpm add @eagami/ui, then add the global stylesheet to your angular.json.',
          themeLabel: 'Can I customize the theme?',
          themeBody:
            'Yes, override any CSS custom property on :root or scope overrides to individual components.',
          sectionOneLabel: 'Section One',
          sectionOneBody: 'Multiple sections can be open at once in multi mode.',
          sectionTwoLabel: 'Section Two',
          sectionTwoBody: 'Content for section two.',
          disabledSectionLabel: 'Disabled Section',
          disabledSectionBody: 'This content is not reachable.',
          newSectionHeading: 'New section',
          newSectionContent: 'New content',
          newBadge: 'New',
          expanded: 'Expanded',
        },
        alert: {
          defaultText: 'This is a default alert',
          successText: 'Your changes have been saved',
          warningText: 'Your trial expires in 3 days',
          errorText: 'Something went wrong, please try again',
          infoText: 'A new version is available',
          dismissibleText: 'This alert can be dismissed',
          tooltipSuppressed:
            'Tooltips are suppressed on touch devices to avoid sticky-hover behavior. View this section on a device with a mouse to see the demos in action.',
          message: 'This is an alert message.',
        },
        autocomplete: {
          startTyping: 'Start typing…',
          hintText: 'Start typing to see matches',
          errorText: 'Please select a dog breed',
          breedPlaceholder: 'Dog breed…',
          minMaxLabel: 'Min 2 chars, max 3 results',
          minMaxPlaceholder: 'Type at least 2 characters…',
          goldenRetriever: 'Golden Retriever',
          goldenRetrieverDescription: 'Gentle with children',
          germanShepherd: 'German Shepherd',
          beagle: 'Beagle',
          beagleDescription: 'Follows every scent',
          poodle: 'Poodle',
          boxer: 'Boxer',
          dachshund: 'Dachshund',
          newBreed: 'New breed',
        },
        avatarEditor: {
          result: 'Result:',
        },
        badge: {
          successText: 'Active',
          warningText: 'Pending',
          newText: 'New',
        },
        button: {
          primary: 'Primary',
          secondary: 'Secondary',
          ghost: 'Ghost',
          danger: 'Danger',
          toggleLoading: 'Toggle loading',
          fullWidth: 'Full width',
          clickedToast: 'Button pressed!',
        },
        card: {
          elevatedHeader: 'Elevated',
          elevatedBody: 'Card with shadow elevation.',
          outlinedHeader: 'Outlined',
          outlinedBody: 'Card with border outline.',
          filledHeader: 'Filled',
          filledBody: 'Card with subtle background.',
          cardWithFooterBody: 'This card has a header, body, and footer with actions.',
        },
        checkbox: {
          acceptTermsAndConditions: 'Accept terms and conditions',
          disabledChecked: 'Disabled checked',
          indeterminate: 'Indeterminate',
          iAgreeToTerms: 'I agree to the terms',
          subscribeToUpdates: 'Subscribe to updates',
          subscribeHint: 'A monthly digest is sent, no spam',
          acceptTermsLabel: 'Accept terms',
          acceptTermsError: 'The terms must be accepted to continue',
        },
        codeInput: {
          verificationCodeLabel: 'Verification code',
          verificationCodeHint: 'Check your email for the 6-digit code',
          verificationCodeError: 'Invalid verification code',
          pinLabel: 'PIN',
          pinHint: 'Enter your 4-digit PIN',
        },
        colorPicker: {
          brandLabel: 'Brand color',
          hintBrandColor: 'Used as the primary brand color',
          errorRequired: 'This field is required',
          hexLabel: 'HEX format',
          rgbLabel: 'RGB format',
          hslLabel: 'HSL format',
          noAlphaHeading: 'Opaque only',
          opaqueOnlyLabel: 'Solid color',
        },
        dataTable: {
          pinField: 'Pin',
          footerField: 'Footer',
          footerTotal: value => `Total: ${value}`,
          footerAverage: value => `Average: ${value}`,
          tableColumnId: 'ID',
          tableColumnFirstName: 'First Name',
          tableColumnLastName: 'Last Name',
          tableColumnAdmin: 'Admin',
          tableColumnPosts: 'Posts',
          rowMenuHint: 'Right-click a row to see its actions.',
          rowMenuLabel: 'Row actions',
          rowMenuView: 'View details',
          rowMenuDelete: 'Delete',
          rowMenuToast: (action, name) => `You chose ${action} for ${name}.`,
        },
        datePicker: {
          shortcuts: 'Shortcuts',
          shortcut: 'Shortcut',
          appointmentLabel: 'Appointment',
          pickDatePlaceholder: 'Pick a date…',
          hintAnyFutureDate: 'Select any future date',
          errorRequired: 'This field is required',
          shortLabel: 'Short',
          mediumLabel: 'Medium',
          longLabel: 'Long',
          withinNextWeeksLabel: 'Within next 3 weeks',
          withinNextWeeksHint: '±1 week / +3 weeks from today',
        },
        dialog: {
          openButton: 'Open dialog',
          title: 'Dialog Title',
          body: 'This is the dialog body. It supports any content including forms, text, and other components.',
          pressedToast: label => `You pressed ${label}.`,
          answeredToast: answer => `confirm() resolved with ${answer}.`,
          dismissedToast: 'You closed the dialog without choosing.',
        },
        divider: {
          orLabel: 'or',
          sectionLabel: 'Section',
          leftLabel: 'Left',
          rightLabel: 'Right',
        },
        drawer: {
          openButton: 'Open drawer',
          rightButton: 'Right',
          leftButton: 'Left',
          topButton: 'Top',
          bottomButton: 'Bottom',
          rightTitle: 'Right Drawer',
          rightBody: 'Slides in from the right edge, useful for details panels.',
          leftTitle: 'Left Drawer',
          leftBody: 'Slides in from the left, useful for navigation menus.',
          topTitle: 'Top Drawer',
          topBody: 'Slides down from the top, useful for notifications.',
          bottomTitle: 'Bottom Drawer',
          bottomBody: 'Slides up from the bottom, common on mobile for action sheets.',
        },
        dropdown: {
          fruitLabel: 'Fruit',
          fruitPlaceholder: 'Select a fruit…',
          hintFavourite: 'Choose your favourite',
          errorRequired: 'This field is required',
          selectPlaceholder: 'Select…',
        },
        emptyState: {
          noItemsTitle: 'No items yet',
          noItemsDescription: 'Get started by creating your first item.',
          createItem: 'Create item',
          noResultsTitle: 'No results found',
          noResultsDescription:
            "Try adjusting your search or filter to find what you're looking for.",
          clearFilters: 'Clear filters',
          nothingHereTitle: 'Nothing to see here',
        },
        fileUploader: {
          attachmentsLabel: 'Attachments',
          imagesLabel: 'Upload images',
          imagesHint: 'PNG or JPEG, up to 2 MB each, max 4 files',
          resumeLabel: 'Upload resume',
          customIconLabel: 'Attach files',
          withHintHint: 'Up to 10 MB per file',
          withErrorText: 'At least one image is required',
        },
        formField: {
          emailPlaceholder: 'you@example.com',
        },
        input: {
          defaultLabel: 'Default',
          enterTextPlaceholder: 'Enter text…',
          hintGuidance: 'Helpful guidance goes here',
          errorRequired: 'This field is required',
          readonlyLabel: 'Readonly',
          readonlyValue: 'Read-only value',
          passwordLabel: 'Password',
          passwordPlaceholder: 'Enter your password…',
          passwordNoToggleLabel: 'Password (toggle hidden)',
          passwordNoTogglePlaceholder: 'No visibility toggle',
          emailLabel: 'Email',
          emailPlaceholder: 'you@example.com',
        },
        menu: {
          share: 'Share',
          copyLink: 'Copy link',
          email: 'Email',
          submenuField: 'Submenu of',
          openButton: 'Open menu',
          edit: 'Edit',
          duplicate: 'Duplicate',
          archive: 'Archive',
          delete: 'Delete',
          file: 'File',
          moreOptionsLabel: 'More options',
          view: 'View',
          rename: 'Rename',
          newItem: 'New',
          open: 'Open',
          saveUnavailable: 'Save (unavailable)',
          saveAs: 'Save As',
          chosenToast: item => `You chose ${item}.`,
          sortBy: 'Sort by',
          sortName: 'Name',
          sortDate: 'Date modified',
          sortSize: 'Size',
          showHidden: 'Show hidden files',
          typeField: 'Type',
          checkedField: 'Checked',
          separatorField: 'Separator after',
        },
        popover: {
          openLabel: 'Open popover',
          basicContent:
            'A floating surface anchored to its trigger. Use it as a building block for menus, dropdowns, and custom overlays.',
          placementTopLabel: 'top',
          placementTopStartLabel: 'top-start',
          placementTopEndLabel: 'top-end',
          placementBottomLabel: 'bottom',
          placementBottomStartLabel: 'bottom-start',
          placementBottomEndLabel: 'bottom-end',
          placementLeftLabel: 'left',
          placementRightLabel: 'right',
          placementTopContent: 'Centered above the trigger',
          placementTopStartContent: 'Above the trigger, aligned to its left edge',
          placementTopEndContent: 'Above the trigger, aligned to its right edge',
          placementBottomContent: 'Centered below the trigger',
          placementBottomStartContent: 'Below the trigger, aligned to its left edge',
          placementBottomEndContent: 'Below the trigger, aligned to its right edge',
          placementLeftContent: 'Centered to the left of the trigger',
          placementRightContent: 'Centered to the right of the trigger',
        },
        progressBar: {
          processing: 'Processing…',
        },
        radio: {
          appleLabel: 'Apple',
          bananaLabel: 'Banana',
          cherryLabel: 'Cherry',
          optionALabel: 'Option A',
          optionBLabel: 'Option B',
          subscriptionPlanLabel: 'Subscription plan',
          freeLabel: 'Free',
          proLabel: 'Pro',
          enterpriseLabel: 'Enterprise',
          deliverySpeedLabel: 'Delivery speed',
          deliverySpeedHint: 'Choose how fast you want it',
          standardLabel: 'Standard',
          expressLabel: 'Express',
          accountTypeLabel: 'Account type',
          accountTypeError: 'Please choose an account type',
          personalLabel: 'Personal',
          businessLabel: 'Business',
        },
        rating: {
          experienceLabel: 'Rate your experience',
          halfStepsLabel: 'Half-step rating',
          halfStepsHint: 'Click the left or right half of a star to set 0.5 increments.',
          readonlyLabel: 'Average rating',
          withHintHint: 'Tap a star to set the rating',
          withErrorText: 'A rating is required',
          numberOfStarsLabel: 'Rate it',
          customIconLabel: 'How much do you love it?',
        },
        segmented: {
          viewLabel: 'View',
          themeLabel: 'Theme',
          themeHint: 'Affects the entire app',
          layoutLabel: 'Layout',
          layoutError: 'Layout selection is required',
          viewOptionList: 'List',
          viewOptionGrid: 'Grid',
          viewOptionKanban: 'Kanban',
          themeOptionLight: 'Light',
          themeOptionDark: 'Dark',
        },
        slider: {
          volumeLabel: 'Volume',
          brightnessLabel: 'Brightness',
          withHintLabel: 'With hint',
          sliderHint: 'Drag the handle or use arrow keys to adjust',
          withErrorLabel: 'With error',
          sliderError: 'Please pick a value above 50',
        },
        switch: {
          enableNotificationsLabel: 'Enable notifications',
          disabledOnLabel: 'Disabled on',
          confirmConsentLabel: 'Confirm consent',
          marketingEmailsLabel: 'Marketing emails',
          marketingEmailsHint: 'Unsubscribe at any time',
          twoFactorAuthLabel: 'Two-factor auth',
          twoFactorAuthError: 'Two-factor authentication must be enabled',
        },
        tabs: {
          account: 'Account',
          accountContent: 'Account settings content',
          security: 'Security',
          securityContent: 'Security settings content',
          notifications: 'Notifications',
          notificationsContent: 'Notification preferences',
          overview: 'Overview',
          overviewContent: 'Overview content',
          analytics: 'Analytics',
          analyticsContent: 'Analytics content',
          reports: 'Reports',
          reportsContent: 'Reports content',
          general: 'General',
          generalContent: 'General settings',
          billing: 'Billing',
          billingContent: 'Billing details',
          admin: 'Admin',
          adminContent: 'Admin panel',
        },
        tag: {
          disabledSuccess: 'Disabled success',
        },
        textarea: {
          messageLabel: 'Message',
          messagePlaceholder: 'Enter your message…',
          hintMaxCharacters: 'Maximum 500 characters',
          errorRequired: 'This field is required',
          fixedSizeLabel: 'Fixed size',
          fixedSizePlaceholder: 'Cannot be resized',
          readonlyLabel: 'Readonly',
          readonlyValue: 'Read-only content',
        },
        toast: {
          message: variant => {
            const article = variant === 'error' || variant === 'info' ? 'an' : 'a';
            return `This is ${article} ${variant} toast`;
          },
          segmentsLabel: 'Segments',
          movedSegment: 'Moved ',
          roadmapSegment: 'Q3 roadmap',
          toSegment: ' to ',
          archivedSegment: 'Archived projects',
          title: 'Project updated',
          action: 'Undo',
          actionPressed: label => `“${label}” pressed`,
          newSegment: ' new segment',
        },
        tooltip: {
          triggerLabel: '(hover over me)',
          templateTriggerLabel: '(hover for a template tooltip)',
          templateTipStatus: 'Online now',
          topLabel: 'Top',
          topTooltip: 'Top tooltip',
          bottomLabel: 'Bottom',
          bottomTooltip: 'Bottom tooltip',
          leftLabel: 'Left',
          leftTooltip: 'Left tooltip',
          rightLabel: 'Right',
          rightTooltip: 'Right tooltip',
          templateTip: 'Template tooltip',
          name: 'Name',
          role: 'Role',
          company: 'Company',
          location: 'Location',
          status: 'Status',
        },
        transferList: {
          sourceLabel: 'Available',
          targetLabel: 'Selected',
          roleAdmin: 'Admin',
          roleEditor: 'Editor',
          roleViewer: 'Viewer',
          roleGuest: 'Guest',
          roleBilling: 'Billing',
          roleOwner: 'Owner',
        },
        virtualList: {
          row: 'Row',
          detail: 'Generated record #{n}',
          scrollPosition: (first, total) =>
            `Showing row ${first.toLocaleString('en-US')} of ${total.toLocaleString('en-US')}`,
        },
        commandPalette: {
          hint: 'Press Ctrl + K (or Cmd + K) to open the command palette anywhere on this page.',
          openButton: 'Open command palette',
          executedToast: label => `Executed: ${label}`,
          newFile: 'New file',
          openFile: 'Open file',
          save: 'Save',
          find: 'Find',
          replace: 'Replace',
          undo: 'Undo',
          toggleTheme: 'Toggle theme',
          toggleThemeDescription: 'Switch between light and dark mode',
          lockWorkspace: 'Lock workspace',
          lockWorkspaceDescription: 'Currently disabled (feature in beta)',
          fileGroup: 'File',
          editGroup: 'Edit',
          newCommand: 'New command',
        },
        avatarEditorActions: {
          avatarUpdatedToast: 'Avatar updated',
        },
        stepper: {
          accountLabel: 'Account',
          accountContent: 'Step 1: account details.',
          profileLabel: 'Profile',
          profileContent: 'Step 2: profile info.',
          reviewLabel: 'Review',
          reviewContent: 'Step 3: review and submit.',
        },
        timeline: {
          orderPlaced: 'Order placed',
          orderPlacedDescription: 'Payment confirmed and receipt sent.',
          packed: 'Packed',
          packedDescription: 'Items picked and boxed at the warehouse.',
          outForDelivery: 'Out for delivery',
          outForDeliveryDescription: 'The courier is on the way.',
          delivered: 'Delivered',
          deliveredDescription: 'Estimated by end of day.',
          newEvent: 'New event',
          newEventDescription: 'New description',
        },
        barChart: {
          fiction: 'Fiction',
          nonFiction: 'Non-fiction',
          comics: 'Comics',
          seasons: ['Spring', 'Summer', 'Autumn', 'Winter'],
          category: 'Category',
          referenceLines: 'Reference lines',
          goal: 'Goal',
          value: 'Value',
        },
        candlestickChart: {
          candles: 'Candles',
          period: 'Period',
          open: 'Open',
          high: 'High',
          low: 'Low',
          close: 'Close',
          volume: 'Volume',
          referenceLines: 'Reference lines',
          buyPrice: 'Buy price',
          price: 'Price',
        },
        waterfallChart: {
          steps: 'Steps',
          step: 'Step',
          value: 'Value',
          total: 'Total',
          referenceLines: 'Reference lines',
          opening: 'Start of year',
          closing: 'End of year',
          signUps: 'Sign-ups',
          referrals: 'Referrals',
          unsubscribed: 'Unsubscribed',
          event: 'Live event',
          inactive: 'Inactive',
          goal: 'Goal',
        },
        lineChart: {
          visitors: 'Visitors',
          signUps: 'Sign-ups',
          months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
          points: 'Points',
          ticks: 'X-axis ticks',
          xPosition: 'X position',
          value: 'Value',
          tooltipTitle: 'Tooltip title',
          referenceLines: 'Reference lines',
          average: 'Average',
        },
        pieChart: {
          desktop: 'Desktop',
          mobile: 'Mobile',
          tablet: 'Tablet',
          other: 'Other',
          slices: 'Slices',
          slice: 'Slice',
          value: 'Value',
        },
        sparkline: {
          values: 'Values',
          valuesHint: 'Numbers separated by commas',
        },
        stat: {
          sparkline: 'Sparkline values',
          sparklineHint: 'Numbers separated by commas',
        },
        gauge: {
          bands: 'Bands',
          from: 'From',
          to: 'To',
          low: 'Quiet',
          medium: 'Conversation',
          high: 'Loud',
          unit: 'dB',
        },
        treemap: {
          folders: 'Folders',
          folder: 'Folder',
          value: 'Size (GB)',
          change: 'Change (%)',
          videos: 'Videos',
          photos: 'Photos',
          backups: 'Backups',
          games: 'Games',
          apps: 'Apps',
          music: 'Music',
          documents: 'Documents',
          downloads: 'Downloads',
        },
        scatterChart: {
          dayHikes: 'Day hikes',
          overnightHikes: 'Overnight hikes',
          trail: 'Trail',
          distance: 'Distance',
          climb: 'Climb',
          duration: 'Duration',
          climbLines: 'Climb reference lines',
          distanceLines: 'Distance reference lines',
          steep: 'Steep',
          dayLimit: 'Day limit',
          lakeLoop: 'Lake loop',
          forestPath: 'Forest path',
          ridgeWalk: 'Ridge walk',
          summitClimb: 'Summit climb',
          coastalPath: 'Coastal path',
          valleyTrail: 'Valley trail',
          glacierHut: 'Glacier hut',
        },
      },
      playground: {
        preview: 'Preview',
        controls: 'Controls',
        reset: 'Reset',
        code: 'Code',
        apiReference: 'API reference',
        inputs: 'Inputs',
        outputs: 'Outputs',
        methods: 'Methods',
        colName: 'Name',
        colType: 'Type',
        colDefault: 'Default',
        colDescription: 'Description',
        errorMessagesDescription:
          'Overrides the validation message per error key for a bound form control; unset keys use the localized default, and a key set to null hides that error.',
        showErrorsOnDescription:
          'Sets when the validation error shows: change (the default) once the user changes the field and leaves it, blur once they leave it, even unchanged, touch the same but live while they edit; unset follows the app-wide forms option of provideEagamiUi.',
        ariaLabelDescription:
          'Accessible name announced by assistive technology when the component renders no visible label.',
        focusDescription: 'Moves keyboard focus to the control.',
        saveDescription:
          'Downloads the chart as it looks now, as a png or svg image with its legend, colors and fonts, or downloads its data as csv.',
        toFileDescription: 'Gives what save would download, to upload or share instead.',
        labelHelpDescription:
          'Help revealed by an info button beside the label, as plain text or a template.',
        triggerErrorLabel: 'Trigger error',
        requiredBadge: 'required',
        twoWayBadge: 'two-way',
        rangeHint: { between: 'to', min: 'Min', max: 'Max' },
        knobLabels: {
          splitter: {
            orientation: 'Orientation',
            disabled: 'Disabled',
          },
          'table-of-contents': {
            size: 'Size',
            heading: 'Title',
            minLevel: 'Highest level',
            maxLevel: 'Lowest level',
            offset: 'Top offset',
          },
          'sortable-list': {
            label: 'Label',
            hint: 'Hint',
            size: 'Size',
            disabled: 'Disabled',
            readonly: 'Read-only',
            required: 'Required',
            optional: 'Optional',
            labelIcon: 'Label icon',
          },
          'tag-input': {
            label: 'Label',
            placeholder: 'Placeholder',
            size: 'Size',
            disabled: 'Disabled',
            readonly: 'Read-only',
            required: 'Required',
            optional: 'Optional',
            labelIcon: 'Label icon',
            hint: 'Hint',
            maxTags: 'Most tags',
            minTagLength: 'Shortest tag',
            separators: 'Separators',
          },
          lightbox: {
            ariaLabel: 'Accessible name',
            size: 'Size',
            loop: 'Loop',
          },
          calendar: {
            label: 'Label',
            mode: 'Mode',
            size: 'Size',
            weekStartsOn: 'Week starts on',
            minDate: 'Earliest date',
            maxDate: 'Latest date',
            disabledDates: 'Disabled dates',
            disabled: 'Disabled',
            readonly: 'Read-only',
            required: 'Required',
            optional: 'Optional',
            disableMondays: 'Disable Mondays',
            disableTuesdays: 'Disable Tuesdays',
            disableWednesdays: 'Disable Wednesdays',
            disableThursdays: 'Disable Thursdays',
            disableFridays: 'Disable Fridays',
            disableSaturdays: 'Disable Saturdays',
            disableSundays: 'Disable Sundays',
            labelIcon: 'Label icon',
          },
          carousel: {
            ariaLabel: 'Accessible name',
            size: 'Size',
            interval: 'Time per slide',
            loop: 'Loop',
            autoplay: 'Autoplay',
            slidesPerView: 'Slides per view',
            minSlideWidth: 'Minimum slide width',
            peek: 'Peek',
            gap: 'Gap',
          },
          'avatar-group': {
            ariaLabel: 'Accessible name',
            size: 'Size',
            shape: 'Shape',
            max: 'Maximum',
          },
          'virtual-list': {
            variableHeight: 'Varying row height',
            rowCount: 'Number of rows',
            rowTitle: 'Row title',
            rowDetail: 'Row detail',
            itemHeight: 'Row height',
            overscan: 'Overscan',
            viewportHeight: 'Viewport height',
          },
          drawer: {
            headerText: 'Header',
            bodyText: 'Body',
            cancelText: 'Cancel button text',
            saveText: 'Save button text',
            mode: 'Mode',
            position: 'Position',
            size: 'Size',
            closeOnBackdrop: 'Close on backdrop click',
            closeOnEscape: 'Close on Escape',
            animation: 'Animation',
            showClose: 'Show close button',
          },
          dialog: {
            openWith: 'Open with',
            headerText: 'Header',
            bodyText: 'Body',
            cancelText: 'Cancel button text',
            confirmText: 'Confirm button text',
            confirmVariant: 'Confirm button style',
            width: 'Width',
            modal: 'Modal',
            closeOnBackdrop: 'Close on backdrop click',
            closeOnEscape: 'Close on Escape',
            showClose: 'Show close button',
            closeDisabled: 'Disable close button',
            manualClose: 'Manual close',
          },
          menu: {
            opensOn: 'Opens on',
            placement: 'Placement',
            size: 'Size',
            ariaLabel: 'Accessible name',
            disabled: 'Disabled',
            maxHeight: 'Max height',
          },
          popover: {
            opensOn: 'Opens on',
            contentText: 'Content',
            placement: 'Placement',
            role: 'Role',
            scrollBehavior: 'Scroll behavior',
            offset: 'Offset',
            flip: 'Flip to fit',
            clamp: 'Keep in view',
            matchAnchorWidth: 'Match anchor width',
            closeOnEscape: 'Close on Escape',
            closeOnOutsideClick: 'Close on outside click',
          },
          accordion: {
            highlightExpanded: 'Highlight open items',
            size: 'Size',
            multi: 'Multiple open',
            headingLevel: 'Heading level',
          },
          'bar-chart': {
            orientation: 'Orientation',
            size: 'Size',
            animation: 'Animation',
            animationDuration: 'Animation duration',
            height: 'Height',
            stacked: 'Stacked',
            showValues: 'Show values',
            showGrid: 'Show grid',
            showLegend: 'Show legend',
            showAxisBreak: 'Show axis break',
            xLabelOrientation: 'X-axis label orientation',
          },
          'candlestick-chart': {
            size: 'Size',
            animation: 'Animation',
            animationDuration: 'Animation duration',
            height: 'Height',
            hollow: 'Hollow rising candles',
            showVolume: 'Show volume',
            showGrid: 'Show grid',
            xLabelOrientation: 'X-axis label orientation',
            visibleXSpan: 'Candles shown at once',
          },
          'waterfall-chart': {
            size: 'Size',
            animation: 'Animation',
            animationDuration: 'Animation duration',
            height: 'Height',
            showValues: 'Show values',
            showConnectors: 'Show connectors',
            showGrid: 'Show grid',
            xLabelOrientation: 'X-axis label orientation',
          },
          heatmap: {
            scale: 'Scale',
            size: 'Size',
            animation: 'Animation',
            animationDuration: 'Animation duration',
            height: 'Height',
            showValues: 'Show values',
            showLegend: 'Show legend',
            xLabelOrientation: 'X-axis label orientation',
            lowColor: 'Low color',
            highColor: 'High color',
          },
          treemap: {
            size: 'Size',
            animation: 'Animation',
            animationDuration: 'Animation duration',
            height: 'Height',
            showValues: 'Show values',
            colorByChange: 'Color by change',
          },
          'scatter-chart': {
            size: 'Size',
            animation: 'Animation',
            animationDuration: 'Animation duration',
            height: 'Height',
            maxBubbleRadius: 'Largest bubble radius',
            showGrid: 'Show grid',
            showLegend: 'Show legend',
            xTitle: 'X-axis title',
            yTitle: 'Y-axis title',
            sizeTitle: 'Size title',
          },
          'line-chart': {
            stacked: 'Stacked',
            curve: 'Curve',
            size: 'Size',
            animation: 'Animation',
            animationDuration: 'Animation duration',
            height: 'Height',
            showArea: 'Show area',
            showPoints: 'Show points',
            showGrid: 'Show grid',
            showLegend: 'Show legend',
            showAxisBreak: 'Show axis break',
            xLabelOrientation: 'X-axis label orientation',
            visibleXSpan: 'Visible x span',
          },
          'pie-chart': {
            variant: 'Variant',
            size: 'Size',
            animation: 'Animation',
            animationDuration: 'Animation duration',
            height: 'Height',
            showLegend: 'Show legend',
            showPercentages: 'Show percentages',
            showTotal: 'Show total',
            totalLabel: 'Total label',
          },
          sparkline: {
            variant: 'Variant',
            curve: 'Curve',
            markers: 'Markers',
            startAtZero: 'Start at zero',
            showTooltip: 'Show tooltip',
            animation: 'Animation',
            animationDuration: 'Animation duration',
            height: 'Height',
            color: 'Color',
          },
          stat: {
            label: 'Label',
            value: 'Value',
            previousValue: 'Previous value',
            changeFormat: 'Change format',
            invertTone: 'Invert tone',
            caption: 'Caption',
            sparklineVariant: 'Sparkline variant',
            variant: 'Variant',
            size: 'Size',
          },
          gauge: {
            value: 'Value',
            min: 'Min',
            max: 'Max',
            caption: 'Caption',
            showLimits: 'Show limits',
            width: 'Width',
            size: 'Size',
            animation: 'Animation',
            animationDuration: 'Animation duration',
            color: 'Color',
          },
          timeline: { orientation: 'Orientation', align: 'Alignment', size: 'Size' },
          'toggle-chip': {
            label: 'Label',
            icon: 'Icon',
            size: 'Size',
            selected: 'Selected',
            disabled: 'Disabled',
          },
          tooltip: {
            eaTooltip: 'Tooltip Content',
            tooltipPosition: 'Position',
            maxWidth: 'Max width',
            showDelay: 'Show delay',
            dismissDelay: 'Dismiss delay',
            flip: 'Flip to fit',
            whenClipped: 'Only when clipped',
          },
          input: {
            label: 'Label',
            labelHelp: 'Label help',
            labelIcon: 'Label icon',
            icon: 'Icon',
            placeholder: 'Placeholder',
            size: 'Size',
            type: 'Type',
            disabled: 'Disabled',
            readonly: 'Read-only',
            required: 'Required',
            optional: 'Optional',
            autofocus: 'Autofocus',
            showPasswordToggle: 'Show password toggle',
            clearable: 'Clearable',
            autocomplete: 'Autocomplete',
            typedHints: 'Typed placeholder',
            keepIcon: 'Keep icon',
          },
          'number-input': {
            allowNegative: 'Allow negative',
            label: 'Label',
            labelIcon: 'Label icon',
            placeholder: 'Placeholder',
            size: 'Size',
            min: 'Minimum',
            max: 'Maximum',
            step: 'Step',
            decimals: 'Decimals',
            maxDigits: 'Max digits',
            disabled: 'Disabled',
            readonly: 'Read-only',
            required: 'Required',
            optional: 'Optional',
            prefixText: 'Prefix',
            suffixText: 'Suffix',
          },
          'form-field': {
            size: 'Size',
            label: 'Label',
            labelIcon: 'Label icon',
            hint: 'Hint',
            required: 'Required',
            optional: 'Optional',
            inputType: 'Input type',
            inputPlaceholder: 'Input placeholder',
          },
          alert: {
            variant: 'Variant',
            dismissible: 'Dismissible',
            size: 'Size',
            icon: 'Icon (override)',
            live: 'Announcement',
            text: 'Content',
          },
          toast: {
            icon: 'Icon (override)',
            title: 'Title',
            action: 'Action button text',
            size: 'Size',
            dismissible: 'Dismissible',
            position: 'Position',
          },
          avatar: {
            size: 'Size',
            shape: 'Shape',
            src: 'Image source',
            initials: 'Initials',
            alt: 'Alt text',
          },
          badge: {
            variant: 'Variant',
            size: 'Size',
            shape: 'Shape',
            uppercase: 'Uppercase',
            text: 'Content',
          },
          button: {
            variant: 'Variant',
            size: 'Size',
            type: 'Type',
            disabled: 'Disabled',
            loading: 'Loading',
            fullWidth: 'Full width',
            align: 'Alignment',
            uppercase: 'Uppercase',
            icon: 'Icon',
            label: 'Label',
          },
          card: {
            variant: 'Variant',
            padding: 'Padding',
            headerAlign: 'Header alignment',
            fullWidth: 'Full width',
            headerDivider: 'Header divider',
            headerText: 'Header',
            bodyText: 'Body',
            footerText: 'Footer',
          },
          checkbox: {
            label: 'Label',
            count: 'Count',
            size: 'Size',
            disabled: 'Disabled',
            readonly: 'Read-only',
            required: 'Required',
            indeterminate: 'Indeterminate',
            truncate: 'Truncate label',
          },
          'code-input': {
            size: 'Size',
            length: 'Length',
            label: 'Label',
            labelIcon: 'Label icon',
            placeholder: 'Placeholder',
            disabled: 'Disabled',
            readonly: 'Read-only',
            required: 'Required',
            optional: 'Optional',
            allowAllChars: 'Allow all characters',
          },
          'color-picker': {
            label: 'Label',
            labelIcon: 'Label icon',
            placeholder: 'Placeholder',
            size: 'Size',
            format: 'Format',
            showAlpha: 'Show alpha',
            clearable: 'Clearable',
            disabled: 'Disabled',
            readonly: 'Read-only',
            required: 'Required',
            optional: 'Optional',
            compact: 'Compact',
          },
          'copy-button': {
            value: 'Value',
            size: 'Size',
            ariaLabel: 'Accessible name',
          },
          divider: {
            orientation: 'Orientation',
            label: 'Label',
            thick: 'Thick',
          },
          'eagami-wordmark': {
            variant: 'Variant',
            layout: 'Layout',
            size: 'Size',
            linked: 'Linked',
          },
          'empty-state': {
            size: 'Size',
            icon: 'Icon',
            headingLevel: 'Heading level',
            title: 'Title',
            description: 'Description',
            bordered: 'Bordered',
          },
          paginator: {
            align: 'Align',
            size: 'Size',
            showPageSizeSelector: 'Show page size selector',
            showRangeLabel: 'Show range label',
            disabled: 'Disabled',
            totalItems: 'Total items',
            showAllOption: 'Show all option',
            pageSizeLabel: 'Page size label',
            groupThousands: 'Group thousands',
          },
          'progress-bar': {
            variant: 'Variant',
            size: 'Size',
            value: 'Value',
            max: 'Max',
            buffer: 'Buffer',
            showPercentage: 'Show percentage',
            indeterminate: 'Indeterminate',
            label: 'Label',
          },
          radio: {
            label: 'Label',
            labelIcon: 'Label icon',
            size: 'Size',
            disabled: 'Disabled',
            readonly: 'Read-only',
            optional: 'Optional',
          },
          'range-slider': {
            label: 'Label',
            labelIcon: 'Label icon',
            hint: 'Hint',
            errorMsg: 'Error message',
            min: 'Minimum',
            max: 'Maximum',
            step: 'Step',
            size: 'Size',
            showValue: 'Show value',
            showMinMaxLabels: 'Show min/max labels',
            disabled: 'Disabled',
            readonly: 'Read-only',
            required: 'Required',
            optional: 'Optional',
            groupThousands: 'Group thousands',
          },
          rating: {
            label: 'Label',
            labelIcon: 'Label icon',
            size: 'Size',
            min: 'Minimum',
            max: 'Maximum',
            allowHalf: 'Allow half steps',
            readonly: 'Read-only',
            disabled: 'Disabled',
            required: 'Required',
            optional: 'Optional',
            clearable: 'Clearable',
            icon: 'Icon',
          },
          skeleton: {
            variant: 'Variant',
            animated: 'Animated',
            width: 'Width',
            height: 'Height',
          },
          slider: {
            size: 'Size',
            min: 'Min',
            max: 'Max',
            step: 'Step',
            showValue: 'Show value',
            showMinMaxLabels: 'Show min/max labels',
            disabled: 'Disabled',
            readonly: 'Read-only',
            required: 'Required',
            optional: 'Optional',
            label: 'Label',
            labelIcon: 'Label icon',
            groupThousands: 'Group thousands',
          },
          spinner: {
            size: 'Size',
            label: 'Label',
          },
          switch: {
            label: 'Label',
            size: 'Size',
            variant: 'Variant',
            onIcon: 'On icon',
            offIcon: 'Off icon',
            disabled: 'Disabled',
            readonly: 'Read-only',
            required: 'Required',
          },
          tag: {
            variant: 'Variant',
            size: 'Size',
            icon: 'Icon',
            removable: 'Removable',
            disabled: 'Disabled',
            removeLabel: 'Remove label',
            uppercase: 'Uppercase',
            maxWidth: 'Max width',
            color: 'Color',
            ink: 'Text color',
            tooltip: 'Tooltip',
            text: 'Content',
          },
          textarea: {
            label: 'Label',
            labelIcon: 'Label icon',
            placeholder: 'Placeholder',
            size: 'Size',
            resize: 'Resize',
            maxLength: 'Max length (chars)',
            minHeight: 'Min height',
            maxHeight: 'Max height',
            disabled: 'Disabled',
            readonly: 'Read-only',
            required: 'Required',
            optional: 'Optional',
            typedHints: 'Typed placeholder',
            showCount: 'Show character count',
          },
          autocomplete: {
            label: 'Label',
            placeholder: 'Placeholder',
            size: 'Size',
            minLength: 'Min length (chars)',
            maxLength: 'Max length (chars)',
            maxResults: 'Max results',
            clearable: 'Clearable',
            loading: 'Loading',
            disabled: 'Disabled',
            readonly: 'Read-only',
            required: 'Required',
            optional: 'Optional',
            groupedOptions: 'Grouped options',
            firstGroup: 'First group',
            firstGroupLabel: 'First group label',
            secondGroup: 'Second group',
            secondGroupLabel: 'Second group label',
            labelIcon: 'Label icon',
          },
          'avatar-editor': {
            shape: 'Shape',
            canvasSize: 'Canvas size',
            aspectRatio: 'Aspect ratio',
            displayWidth: 'Display width',
            minZoom: 'Min zoom',
            maxZoom: 'Max zoom',
            letterbox: 'Letterbox',
            loading: 'Loading',
          },
          breadcrumbs: {
            separator: 'Separator',
            size: 'Size',
            maxItems: 'Max items',
            overflow: 'Overflow',
            width: 'Width',
            ariaLabel: 'Accessible name',
          },
          'command-palette': {
            placeholder: 'Placeholder',
            emptyMessage: 'Empty message',
          },
          'data-table': {
            remoteSort: 'Server sort',
            loadingTime: 'Loading time (ms)',
            resizable: 'Resizable columns',
            rowDetails: 'Row details',
            expandOne: 'One open at a time',
            caption: 'Caption',
            density: 'Density',
            size: 'Size',
            striped: 'Striped rows',
            bordered: 'Bordered',
            nowrap: 'No text wrapping',
            layout: 'Layout',
            hoverable: 'Highlight on hover',
            stickyHeader: 'Sticky header',
            navigable: 'Keyboard navigation',
            clickable: 'Clickable rows',
            selectable: 'Selectable rows',
            loading: 'Loading',
            loadingRowCount: 'Loading rows',
          },
          'date-picker': {
            label: 'Label',
            placeholder: 'Placeholder',
            mode: 'Mode',
            size: 'Size',
            format: 'Format',
            disabled: 'Disabled',
            readonly: 'Read-only',
            required: 'Required',
            optional: 'Optional',
            weekStartsOn: 'Week starts on',
            disableMondays: 'Disable Mondays',
            disableTuesdays: 'Disable Tuesdays',
            disableWednesdays: 'Disable Wednesdays',
            disableThursdays: 'Disable Thursdays',
            disableFridays: 'Disable Fridays',
            disableSaturdays: 'Disable Saturdays',
            disableSundays: 'Disable Sundays',
            disabledDates: 'Disabled dates',
            labelIcon: 'Label icon',
          },
          'date-time-picker': {
            label: 'Label',
            placeholder: 'Placeholder',
            size: 'Size',
            format: 'Format',
            timeFormat: 'Time format',
            includeSeconds: 'Include seconds',
            minuteStep: 'Minute step',
            secondStep: 'Second step',
            defaultTime: 'Default time',
            disabled: 'Disabled',
            readonly: 'Read-only',
            required: 'Required',
            optional: 'Optional',
            weekStartsOn: 'Week starts on',
            disableMondays: 'Disable Mondays',
            disableTuesdays: 'Disable Tuesdays',
            disableWednesdays: 'Disable Wednesdays',
            disableThursdays: 'Disable Thursdays',
            disableFridays: 'Disable Fridays',
            disableSaturdays: 'Disable Saturdays',
            disableSundays: 'Disable Sundays',
            disabledDates: 'Disabled dates',
            labelIcon: 'Label icon',
          },
          dropdown: {
            loading: 'Loading',
            loadingTime: 'Loading time (ms)',
            remoteSearch: 'Server search',
            label: 'Label',
            placeholder: 'Placeholder',
            size: 'Size',
            disabled: 'Disabled',
            readonly: 'Read-only',
            required: 'Required',
            optional: 'Optional',
            clearable: 'Clearable',
            searchable: 'Searchable',
            groupedOptions: 'Grouped options',
            firstGroup: 'First group',
            firstGroupLabel: 'First group label',
            secondGroup: 'Second group',
            secondGroupLabel: 'Second group label',
            labelIcon: 'Label icon',
          },
          'file-uploader': {
            label: 'Label',
            size: 'Size',
            variant: 'Variant',
            buttonLabel: 'Button label',
            accept: 'Accepted files',
            multiple: 'Multiple files',
            showThumbnails: 'Show thumbnails',
            showFileList: 'Show file list',
            showConstraints: 'Show constraints',
            disabled: 'Disabled',
            readonly: 'Read-only',
            required: 'Required',
            optional: 'Optional',
            maxFiles: 'Max files',
            maxSize: 'Max size',
            labelIcon: 'Label icon',
            buttonIcon: 'Button icon',
          },
          'multi-select': {
            loading: 'Loading',
            loadingTime: 'Loading time (ms)',
            remoteSearch: 'Server search',
            label: 'Label',
            placeholder: 'Placeholder',
            size: 'Size',
            searchable: 'Searchable',
            allowCreate: 'Allow new options',
            disabled: 'Disabled',
            readonly: 'Read-only',
            required: 'Required',
            optional: 'Optional',
            maxVisibleChips: 'Max visible chips',
            maxChipWidth: 'Max chip width',
            groupedOptions: 'Grouped options',
            firstGroup: 'First group',
            firstGroupLabel: 'First group label',
            secondGroup: 'Second group',
            secondGroupLabel: 'Second group label',
            labelIcon: 'Label icon',
          },
          segmented: {
            label: 'Label',
            size: 'Size',
            fullWidth: 'Full width',
            disabled: 'Disabled',
            readonly: 'Read-only',
            required: 'Required',
            optional: 'Optional',
            labelIcon: 'Label icon',
          },
          stepper: {
            linear: 'Linear',
            orientation: 'Orientation',
            size: 'Size',
          },
          tabs: {
            size: 'Size',
            variant: 'Variant',
            orientation: 'Orientation',
          },
          'time-picker': {
            label: 'Label',
            placeholder: 'Placeholder',
            size: 'Size',
            format: 'Format',
            includeSeconds: 'Include seconds',
            minuteStep: 'Minute step',
            disabled: 'Disabled',
            readonly: 'Read-only',
            required: 'Required',
            optional: 'Optional',
            labelIcon: 'Label icon',
          },
          'transfer-list': {
            label: 'Label',
            size: 'Size',
            disabled: 'Disabled',
            readonly: 'Read-only',
            optional: 'Optional',
            sourceLabel: 'Source label',
            targetLabel: 'Target label',
            headingLevel: 'Heading level',
          },
          tree: {
            loadingTime: 'Loading time (ms)',
            multiple: 'Multiple',
            selectionStyle: 'Selection style',
            label: 'Label',
            size: 'Size',
            disabled: 'Disabled',
            readonly: 'Read-only',
            optional: 'Optional',
          },
        },
        knobNotes: {
          calendar: {
            minDate: 'YYYY-MM-DD',
            maxDate: 'YYYY-MM-DD',
            disabledDates: 'YYYY-MM-DD, YYYY-MM-DD..YYYY-MM-DD',
          },
          accordion: { headingLevel: '(semantic-only)' },
          'date-picker': { disabledDates: 'YYYY-MM-DD, YYYY-MM-DD..YYYY-MM-DD' },
          'date-time-picker': { disabledDates: 'YYYY-MM-DD, YYYY-MM-DD..YYYY-MM-DD' },
          dialog: {
            openWith:
              'template and service open the same dialog; confirm asks a yes or no question.',
          },
          'transfer-list': { headingLevel: '(semantic-only)' },
          'virtual-list': {
            rowTitle: '{n} is the row number',
            rowDetail: '{n} is the row number',
          },
        },

        descriptions: {
          splitter: {
            orientation: 'Whether the panes sit side by side or one above the other.',
            disabled: 'Holds the panes at the sizes they have.',
            paneSizes:
              'Percent of the splitter each pane takes, two-way bindable via [(paneSizes)]; the panes share it equally until it lists one size for each.',
            changed: 'Fires with the sizes once the user has finished moving a handle.',
          },
          'splitter-pane': {
            label: 'Names the pane in the label of its handle.',
            minSize: 'Smallest the pane gets, in percent.',
            maxSize: 'Largest the pane gets, in percent.',
            collapsible:
              'Lets the pane close altogether, by moving its handle well past minSize or pressing Enter on it.',
          },
          'table-of-contents': {
            ariaLabelledby:
              'Ids of the elements whose text names the component, such as a heading, used in place of ariaLabel.',
            target:
              'Element holding the headings; the main element of the page by default.',
            minLevel: 'Highest heading level listed, 2 for h2.',
            maxLevel: 'Lowest heading level listed, 3 for h3.',
            offset:
              'Height in px of what covers the top of the view, such as a sticky header, for headings to stop below.',
            size: 'Visual size of the links.',
            heading:
              'Title above the links, falling back to the active locale; an empty string shows none.',
            activeChange:
              'Fires with the id of the heading whose section comes into view, or null above the first.',
          },
          'sortable-list': {
            ariaLabelledby:
              'Ids of the elements whose text names the field, such as a label outside the component, forwarded to the native aria-labelledby attribute.',
            disabled: 'Disables the field.',
            errorMsg:
              'Error message shown below the field, replacing the hint and flagging the field invalid.',
            hint: 'Helper text shown below the field, hidden while an error is showing.',
            id: 'id applied to the native input and label for, auto-generated when omitted.',
            labelIcon: 'Optional icon component rendered before the label text.',
            label: 'Text label rendered above the field.',
            required: 'Marks the field as required.',
            optional:
              'Adds a muted "(optional)" note after the label, unless required is also set.',
            size: 'Visual size of the field.',
            items:
              'The items to put in order, each with an id, a label and optionally disabled.',
            value:
              'Ids of the items in order, two-way bindable via [(value)]; items it leaves out follow in the order of items.',
            changed:
              'Fires with the ids in their new order once the user has moved an item.',
            readonly: 'Shows the order without a way to change it.',
          },
          'tag-input': {
            ariaLabelledby:
              'Ids of the elements whose text names the field, such as a label outside the component, forwarded to the native aria-labelledby attribute.',
            disabled: 'Disables the field.',
            errorMsg:
              'Error message shown below the field, replacing the hint and flagging the field invalid.',
            hint: 'Helper text shown below the field, hidden while an error is showing.',
            id: 'id applied to the native input and label for, auto-generated when omitted.',
            labelIcon: 'Optional icon component rendered before the label text.',
            label: 'Text label rendered above the field.',
            readonly: 'Renders the field read-only.',
            required: 'Marks the field as required.',
            optional:
              'Adds a muted "(optional)" note after the label, unless required is also set.',
            size: 'Visual size of the field.',
            placeholder: 'Placeholder shown while there are no tags.',
            suggestions:
              'Tags offered in a list below the field, narrowed down by what is typed.',
            separators:
              'Characters that end a tag as they are typed, and split pasted text along with line breaks.',
            maxTags: 'Most tags the field takes.',
            validateTag:
              'Checks each tag before it is added; the message it returns shows below the field.',
            value: 'The tags in the field, two-way bindable via [(value)].',
            changed: 'Fires with the whole list whenever the user adds or removes a tag.',
            focused: 'Fires when focus enters the field.',
            blurred: 'Fires when focus leaves the field.',
          },
          lightbox: {
            ariaLabelledby:
              'Ids of the elements whose text names the component, such as a heading, used in place of ariaLabel.',
            size: 'Visual size of the controls and captions.',
            loop: 'Leads the last photo on to the first and the first back to the last.',
            photos:
              'The photos to show, each with a src, alt text, and an optional thumbnail and caption.',
            opened: 'Fires when a photo opens, with its position counted from 0.',
            closed: 'Fires when the open photo is closed.',
            open: 'Opens the photo at the given position, counted from 0.',
            close: 'Closes the open photo and moves focus to its thumbnail.',
          },
          calendar: {
            ariaLabelledby:
              'Ids of the elements whose text names the component, such as a heading, used in place of ariaLabel.',
            size: 'Visual size of the calendar.',
            disabled: 'Makes every date and the month navigation unavailable.',
            mode: 'Picks a single date, or a start and end date in range mode, where only the two ends need to be available days.',
            minDate:
              'Earliest date the user can select; dates before this are disabled in the calendar.',
            maxDate:
              'Latest date the user can select; dates after this are disabled in the calendar.',
            disabledWeekdays:
              'Weekdays that cannot be picked, as numbers from 0 for Sunday to 6 for Saturday.',
            disabledDates:
              'Individual dates and inclusive start and end ranges that cannot be picked, on top of the minDate and maxDate bounds.',
            weekStartsOn:
              'First day of the week in the calendar grid (0 for Sunday, 1 for Monday).',
            locale:
              'BCP 47 locale tag used for date formatting, falling back to the global locale when omitted.',
            value: 'Current selected date, two-way bindable via [(value)].',
            range:
              'Selected start and end dates in range mode, two-way bindable via [(range)].',
            changed: 'Fires when the user picks a date.',
            rangeChanged:
              'Fires in range mode when the user picks the second end of a range.',
            label: 'Text label rendered above the field.',
            labelIcon: 'Optional icon component rendered before the label text.',
            hint: 'Helper text shown below the field, hidden while an error is showing.',
            errorMsg:
              'Error message shown below the field, replacing the hint and flagging the field invalid.',
            required: 'Marks the field as required.',
            optional:
              'Adds a muted "(optional)" note after the label, unless required is also set.',
            readonly:
              'Keeps the dates from being picked, while the months can still be browsed.',
            monthChanged:
              'Fires with the first day of the month on show, for the month it opens on and each one after, so its availability can be loaded.',
            id: 'id applied to the field and label for, auto-generated when omitted.',
          },
          carousel: {
            next: 'Shows the next slide, or stays on the last one without loop.',
            previous: 'Shows the previous slide, or stays on the first one without loop.',
            ariaLabelledby:
              'Ids of the elements whose text names the component, such as a heading, used in place of ariaLabel.',
            size: 'Visual size of the previous, next, pause and dot controls.',
            index:
              'Position of the slide on show, counted from 0, two-way bindable via [(index)].',
            loop: 'Leads the last slide on to the first and the first back to the last; autoplay always goes round.',
            autoplay:
              'Advances the slides by themselves, with a button to pause them; holds under the pointer or keyboard focus, and waits for the button when the visitor prefers reduced motion.',
            interval: 'Milliseconds each slide stays up under autoplay.',
            slidesPerView:
              'Most slides shown at once; fewer show where they would get narrower than minSlideWidth.',
            minSlideWidth:
              'Narrowest a slide gets, in pixels, before fewer of them show at once.',
            peek: 'Pixels of the next slide left in sight at the edge, up to a quarter of the carousel.',
            gap: 'Pixels between slides, where more than one is in sight.',
          },
          'carousel-slide': {
            label:
              'Names the slide for screen readers, ahead of its position among the others.',
          },
          'bar-chart': {
            ariaLabelledby:
              'Ids of the elements whose text names the component, such as a heading, used in place of ariaLabel.',
            labels: 'Category labels along the category axis, one per value.',
            series:
              'The series to plot, each with a name, one value per label, and an optional color.',
            orientation: 'Direction the bars extend from the baseline.',
            stacked:
              'Stacks the series of each label into one bar instead of grouping them side by side.',
            showGrid: 'Draws gridlines at each value-axis tick.',
            showLegend:
              'Shows a legend beneath the chart when it plots more than one series.',
            showValues:
              "Prints each bar's value at its end, or each stack's total when stacked.",
            height: 'Height of the plot in pixels; the width fills the container.',
            size: 'Visual size of the axis, legend, and tooltip text.',
            animation:
              'Entrance animation, replayed whenever the data changes: grow from the baseline, cascade one label after another, fade in, or none.',
            animationDuration: 'Length of the entrance animation in milliseconds.',
            formatValue:
              'Formats values on the axis, tooltip, and data table; grouped for the active locale by default.',
            pointClick: 'Fires when a bar is clicked, or chosen with Enter or Space.',
            activePointChange:
              'Fires when the highlighted bar changes by pointer or keyboard, with null once cleared.',
            showAxisBreak:
              'In a vertical chart whose values are all positive, starts the value axis near the shortest bar instead of at zero and marks the cut with a break symbol.',
            xLabelOrientation:
              'How the category labels under a vertical chart are set: level, at 45 degrees, at 90 degrees, or auto, which turns them 45 then 90 degrees as they crowd.',
            referenceLines:
              'Dashed rules across the plot at set values, such as a target or an average, each with an optional label and color; the value axis widens to take them in.',
          },
          'candlestick-chart': {
            ariaLabelledby:
              'Ids of the elements whose text names the component, such as a heading, used in place of ariaLabel.',
            data: 'The candles to draw, oldest first, each with a label and its open, high, low and close prices; a candle missing a price leaves a gap. An optional volume draws a bar in the volume pane beneath the candles.',
            visibleXSpan:
              'Number of candles shown at once; a longer run opens on its latest candles and pans by trackpad, Shift + wheel, drag, or the arrow keys, refitting the price and volume axes to the candles in view. A trackpad pinch or Ctrl + wheel widens or narrows the window.',
            hollow:
              'Draws rising candles as outlines and falling ones solid, so the direction reads without color.',
            risingColor:
              'Any CSS color for rising candles; the success color by default.',
            fallingColor:
              'Any CSS color for falling candles; the error color by default.',
            showGrid: 'Draws gridlines at each tick of the price and volume axes.',
            showVolume:
              'Draws a pane of volume bars beneath the candles, with its own axis, whenever a candle carries a volume; the volume stays in the tooltip and data table either way.',
            xLabelOrientation:
              'How the period labels are set: level, at 45 degrees, at 90 degrees, or auto, which turns them 45 then 90 degrees as they crowd.',
            referenceLines:
              'Dashed rules across the plot at set prices, such as a purchase price or a moving average, each with an optional label and color; the price axis widens to take them in.',
            height: 'Height of the plot in pixels; the width fills the container.',
            size: 'Visual size of the axis and tooltip text.',
            animation:
              'Entrance animation, replayed whenever the data changes: grow each candle out of its opening price, cascade one candle after another, fade in, or none.',
            animationDuration: 'Length of the entrance animation in milliseconds.',
            formatValue:
              'Formats values on the axis, tooltip, and data table; grouped for the active locale by default.',
            formatVolume:
              'Formats volumes on the volume axis, tooltip, and data table; a short form for the active locale, such as 1.2M, by default.',
            candleClick: 'Fires when a candle is clicked, or chosen with Enter or Space.',
            activeCandleChange:
              'Fires when the highlighted candle changes by pointer or keyboard, with null once cleared.',
            visibleRangeChange:
              'Fires with the start and end of the visible range, counted in candles, whenever a windowed chart pans. It also fires when the window is zoomed.',
          },
          'waterfall-chart': {
            ariaLabelledby:
              'Ids of the elements whose text names the component, such as a heading, used in place of ariaLabel.',
            data: 'The steps to draw, in order, each with a label and the rise or fall it makes in the running total; a total step stands on the baseline with the running total so far, or resets it to its own value, such as an opening balance. A change missing a value leaves a gap.',
            risingColor: 'Any CSS color for rises; the success color by default.',
            fallingColor: 'Any CSS color for falls; the error color by default.',
            totalColor:
              'Any CSS color for totals; the first chart palette color by default.',
            showGrid: 'Draws gridlines at each value-axis tick.',
            showValues:
              'Prints each change, signed, and each total beyond the end of its bar.',
            showConnectors:
              'Joins each bar to the next at the running total between them.',
            xLabelOrientation:
              'How the step labels are set: level, at 45 degrees, at 90 degrees, or auto, which turns them 45 then 90 degrees as they crowd.',
            referenceLines:
              'Dashed rules across the plot at set values, such as a target or an average, each with an optional label and color; the value axis widens to take them in.',
            height: 'Height of the plot in pixels; the width fills the container.',
            size: 'Visual size of the axis and tooltip text.',
            animation:
              'Entrance animation, replayed whenever the data changes: grow each bar out of the level it starts from, cascade one step after another, fade in, or none.',
            animationDuration: 'Length of the entrance animation in milliseconds.',
            formatValue:
              'Formats values on the axis, tooltip, and data table; grouped for the active locale by default.',
            stepClick: 'Fires when a bar is clicked, or chosen with Enter or Space.',
            activeStepChange:
              'Fires when the highlighted bar changes by pointer or keyboard, with null once cleared.',
          },
          heatmap: {
            ariaLabelledby:
              'Ids of the elements whose text names the component, such as a heading, used in place of ariaLabel.',
            rows: 'Row labels, top to bottom; each names one array of values.',
            columns: 'Column labels, left to right; each names one value in every row.',
            values:
              'One array per row with one value per column; a null or missing value leaves its cell empty.',
            scale:
              'How values map to color: one hue from faint to strong for a sequential scale, or two hues running out from a neutral midpoint for a diverging one.',
            min: 'Value at the low end of the scale; the lowest value by default. Lower values take the end color.',
            max: 'Value at the high end of the scale; the highest value by default. Higher values take the end color.',
            midpoint:
              'Value at the neutral middle of a diverging scale; the scale reaches as far either side of it as the farther end, so equal distances take equal strength.',
            color:
              'Any CSS color for a sequential scale; the first chart palette color by default.',
            lowColor:
              'Any CSS color for values below the midpoint of a diverging scale; the error color by default.',
            highColor:
              'Any CSS color for values above the midpoint of a diverging scale; the success color by default.',
            showValues: 'Prints each value in its cell, wherever it fits.',
            showLegend: 'Shows the color scale, with its end values, beneath the grid.',
            xLabelOrientation:
              'How the column labels are set: level, at 45 degrees, at 90 degrees, or auto, which turns them 45 then 90 degrees as they crowd.',
            height: 'Height of the plot in pixels; the width fills the container.',
            size: 'Visual size of the label, value, legend, and tooltip text.',
            animation:
              'Entrance animation, replayed whenever the data changes: fade every cell in together, cascade them in from the top-left corner, or none.',
            animationDuration: 'Length of the entrance animation in milliseconds.',
            formatValue:
              'Formats values in the cells, legend, tooltip, and data table; grouped for the active locale by default.',
            cellClick: 'Fires when a cell is clicked, or chosen with Enter or Space.',
            activeCellChange:
              'Fires when the highlighted cell changes by pointer or keyboard, with null once cleared.',
          },
          treemap: {
            ariaLabelledby:
              'Ids of the elements whose text names the component, such as a heading, used in place of ariaLabel.',
            data: 'The items to draw, each with a label and a value that sizes its tile, plus an optional change and color; an item without a positive value draws no tile.',
            color:
              'Any CSS color for every tile; the first chart palette color by default.',
            colorByChange:
              'Colors each tile by its change instead: rises and falls take the positive and negative tones, stronger the larger the change, and a tile without one stays neutral.',
            changeRange:
              'Size of a change at which a tile takes its full color; the largest change by default.',
            risingColor: 'Any CSS color for rises; the success color by default.',
            fallingColor: 'Any CSS color for falls; the error color by default.',
            showValues:
              "Prints each tile's value, or its change when colored by change, beneath its label where it fits.",
            height: 'Height of the plot in pixels; the width fills the container.',
            size: 'Visual size of the label, value, and tooltip text.',
            animation:
              'Entrance animation, replayed whenever the data changes: grow every tile out from its center, fade in, or none.',
            animationDuration: 'Length of the entrance animation in milliseconds.',
            formatValue:
              'Formats values on the tiles, tooltip, and data table; grouped for the active locale by default.',
            formatChange:
              'Formats changes, which then take a plus sign when positive; formatValue by default.',
            tileClick: 'Fires when a tile is clicked, or chosen with Enter or Space.',
            activeTileChange:
              'Fires when the highlighted tile changes by pointer or keyboard, with null once cleared.',
          },
          'scatter-chart': {
            ariaLabelledby:
              'Ids of the elements whose text names the component, such as a heading, used in place of ariaLabel.',
            series:
              'The series to plot, each with a name, an optional color, and its points: an x and y value, an optional label such as a trail, and an optional size that turns the point into a bubble. A point missing a finite x or y is left out.',
            xTitle:
              'Name of the horizontal axis, such as Distance; printed beneath it and read out with each point.',
            yTitle:
              'Name of the vertical axis, such as Climb; printed beside it and read out with each point.',
            sizeTitle:
              'Name of the bubble size, such as Duration; shown in the tooltip and read out with each point.',
            maxBubbleRadius:
              'Radius in pixels of the largest bubble; the others scale down by area.',
            showGrid: 'Draws gridlines at each tick of both axes.',
            showLegend:
              'Shows a legend beneath the chart when it plots more than one series.',
            referenceLines:
              'Dashed rules across the plot at set y values, such as a target climb, each with an optional label and color; the vertical axis widens to take them in.',
            xReferenceLines:
              'Dashed rules up the plot at set x values, such as a distance limit, each with an optional label and color; the horizontal axis widens to take them in.',
            height: 'Height of the plot in pixels; the width fills the container.',
            size: 'Visual size of the axis, legend, and tooltip text.',
            animation:
              'Entrance animation, replayed whenever the data changes: pop each point out of its center in a sweep from left to right, fade in, or none.',
            animationDuration: 'Length of the entrance animation in milliseconds.',
            formatX:
              'Formats x values on the axis, tooltip, and data table; grouped for the active locale by default.',
            formatY:
              'Formats y values on the axis, tooltip, and data table; grouped for the active locale by default.',
            formatSize:
              'Formats bubble sizes in the tooltip and data table; grouped for the active locale by default.',
            pointClick: 'Fires when a point is clicked, or chosen with Enter or Space.',
            activePointChange:
              'Fires when the highlighted point changes by pointer or keyboard, with null once cleared.',
          },
          'line-chart': {
            stacked:
              'Lays each series on top of the ones before it as a filled area, so the height of the stack is their total.',
            ariaLabelledby:
              'Ids of the elements whose text names the component, such as a heading, used in place of ariaLabel.',
            labels:
              "Each point's name, one per value, titling its tooltip and its row in the data table; also labels the x-axis unless xTicks is set.",
            series:
              'The series to plot, each with a name, one value per label (null leaves a gap), and an optional color.',
            xValues:
              'Position of each point along the x-axis, one per value in ascending order, so points sit proportionally apart; spaced evenly by index when unset.',
            xTicks:
              'Labelled marks drawn along the x-axis in place of the per-point labels, each at its value on the x scale; they need not line up with any point. The axis widens to take in any tick beyond the points.',
            showAxisBreak:
              'Marks the foot of a y-axis that stops short of zero with a break symbol.',
            xLabelOrientation:
              'How the x-axis labels are set: level, at 45 degrees, at 90 degrees, or auto, which stays level while the labels fit and turns them 45 then 90 degrees as they crowd.',
            visibleXSpan:
              'Width of the x range shown at once, in the units of xValues (or of indices); a longer run opens on its latest stretch and pans by trackpad, Shift + wheel, drag, or the arrow keys, refitting the y-axis to the points in view. A trackpad pinch or Ctrl + wheel widens or narrows the window.',
            curve: 'How the line bends between points.',
            showArea: 'Fills the area beneath each line with a light wash of its color.',
            showPoints: 'Marks every value with a point.',
            connectGaps:
              'Carries each line on across its missing values instead of breaking it there, so series measured at different points each stay one line.',
            showGrid: 'Draws horizontal gridlines at each y-axis tick.',
            showLegend:
              'Shows a legend beneath the chart when it plots more than one series.',
            yMin: 'Lower bound of the y-axis; derived from the data when unset.',
            yMax: 'Upper bound of the y-axis; derived from the data when unset.',
            maxYStep:
              'Largest gap between y-axis ticks; a wider range gets more ticks instead of wider gaps.',
            height: 'Height of the plot in pixels; the width fills the container.',
            size: 'Visual size of the axis, legend, and tooltip text.',
            animation:
              'Entrance animation, replayed whenever the data changes: draw each line, reveal them left to right, fade in, rise from the baseline, or none.',
            animationDuration: 'Length of the entrance animation in milliseconds.',
            formatValue:
              'Formats values on the axis, tooltip, and data table; grouped for the active locale by default.',
            pointClick: 'Fires when a point is clicked, or chosen with Enter or Space.',
            activePointChange:
              'Fires when the highlighted point changes by pointer or keyboard, with null once cleared.',
            visibleRangeChange:
              'Fires with the start and end of the visible x range whenever a windowed chart pans. It also fires when the window is zoomed.',
            referenceLines:
              'Dashed rules across the plot at set values, such as a target or an average, each with an optional label and color; the y-axis widens to take them in unless yMin or yMax cuts them off.',
          },
          'pie-chart': {
            ariaLabelledby:
              'Ids of the elements whose text names the component, such as a heading, used in place of ariaLabel.',
            data: "The slices to draw clockwise from twelve o'clock, each with a label, a value, and an optional color.",
            variant: 'A solid pie, or a donut ring with an empty center.',
            showLegend: 'Shows a legend of every slice beneath the chart.',
            showPercentages: "Adds each slice's share of the total to its legend entry.",
            height:
              'Largest diameter of the chart in pixels; it shrinks to fit a narrower container.',
            size: 'Visual size of the legend and tooltip text.',
            animation:
              'Entrance animation, replayed whenever the data changes: sweep clockwise, grow from the center, fade in, or none.',
            animationDuration: 'Length of the entrance animation in milliseconds.',
            formatValue:
              'Formats values in the tooltip and data table; grouped for the active locale by default.',
            sliceClick: 'Fires when a slice is clicked, or chosen with Enter or Space.',
            activeSliceChange:
              'Fires when the highlighted slice changes by pointer or keyboard, with null once cleared.',
            showTotal: 'Prints the total of every slice in the middle of a donut.',
            totalLabel: "Caption beneath a donut's total; a localized Total by default.",
          },
          sparkline: {
            ariaLabelledby:
              'Ids of the elements whose text names the component, such as a heading, used in place of ariaLabel.',
            data: 'The values to plot, oldest first; null leaves a gap.',
            variant: 'Draws the values as a line, a line over a filled area, or bars.',
            curve:
              'How a line or area bends between values: straight, smooth, or in steps.',
            markers:
              'Values singled out: the latest, the latest with the highest and lowest, every value, or none. A line or area marks them with a dot; bars dim every other bar.',
            color: 'Any CSS color; defaults to the first color of the chart palette.',
            startAtZero:
              'Starts the scale of a line or area at zero, so its height shows the true size of each value rather than a close-up of how they vary. Bars always start at zero.',
            showTooltip:
              'Shows the value under the pointer in a tooltip, on hover or while a finger slides along.',
            height: 'Height in pixels; the width fills the container.',
            animation:
              'Entrance animation, replayed whenever the data changes: trace the line or grow the bars, fade in, or none.',
            animationDuration: 'Length of the entrance animation in milliseconds.',
            formatValue:
              'Formats the values in the tooltip and those read out to assistive technology; grouped for the active locale by default.',
          },
          stat: {
            label: 'Name of the figure, shown above it.',
            value: 'The figure for the current period.',
            previousValue:
              'The figure for the previous period; the change against it shows beneath the value.',
            changeFormat:
              'Prints the change as a share of the previous value or as the difference; a change from zero always prints the difference.',
            invertTone:
              'Treats a rise as bad and a fall as good, as for costs, swapping the positive and negative tones.',
            caption: 'Text after the change, such as "vs last month".',
            sparkline:
              'Values for a sparkline under the figure, oldest first; null leaves a gap.',
            sparklineVariant:
              'Draws the sparkline as a line, a line over a filled area, or bars.',
            variant:
              'A bordered tile, a subtle fill, or no surface at all, to sit inside a card.',
            size: 'Visual size of the text, spacing, and sparkline.',
            formatValue:
              'Formats the value, an absolute change, and the sparkline values; grouped for the active locale by default.',
          },
          gauge: {
            ariaLabelledby:
              'Ids of the elements whose text names the component, such as a heading, used in place of ariaLabel.',
            value:
              'The value to show; one outside the scale fills the arc to the nearer end.',
            min: 'Start of the scale, at the left end of the arc.',
            max: 'End of the scale, at the right end of the arc.',
            bands:
              'Stretches of the scale drawn in a ring around the arc, each with a start, an end, and an optional label and color; a value on the boundary of two bands falls in the later one.',
            caption:
              'Text beneath the value; the label of the band the value falls in by default.',
            color:
              'Any CSS color for the arc; the color of the band the value falls in, or the first chart palette color, by default.',
            showLimits: 'Prints the minimum and maximum beneath the ends of the arc.',
            width:
              'Largest width of the gauge in pixels; it shrinks to fit a narrower container.',
            size: 'Visual size of the caption and limit text.',
            animation:
              'Entrance animation, replayed whenever the animation settings change: sweep the arc up to the value, fade in, or none. Either one also eases the arc to each new value.',
            animationDuration:
              'Length of the entrance animation, and of the move to a new value, in milliseconds.',
            formatValue:
              'Formats the value and limits, and the values read out; grouped for the active locale by default.',
          },
          timeline: {
            items: 'The events to render, in order.',
            orientation: 'Direction the timeline flows.',
            align:
              'Content placement relative to the line; alternate applies to vertical timelines only.',
            size: 'Visual size of the timeline.',
          },
          toast: {
            size: 'Visual size applied to every toast in the stack.',
            position: 'Viewport corner or edge the toast stack is pinned to.',
            dismissible: 'Show a dismiss button on each toast.',
            'ToastService.show':
              'Shows a toast and returns its id. Its message and title each take a plain string or emphasis segments. An action adds a button that also dismisses the toast.',
            'ToastService.success': 'Shows a success toast and returns its id.',
            'ToastService.error': 'Shows an error toast and returns its id.',
            'ToastService.warning': 'Shows a warning toast and returns its id.',
            'ToastService.info': 'Shows an info toast and returns its id.',
            'ToastService.dismiss':
              'Removes the toast with the given id, if it is still showing.',
            'ToastService.clear': 'Removes every toast currently on screen.',
            'ToastService.pause':
              'Suspends every auto-dismiss countdown, keeping the time each toast has left.',
            'ToastService.resume': 'Resumes the countdowns suspended by pause.',
          },
          input: {
            ariaLabelledby:
              'Ids of the elements whose text names the field, such as a label outside the component, forwarded to the native aria-labelledby attribute.',
            changed: 'Fires with the new value whenever it changes.',
            spellcheck:
              'Value for the native spellcheck attribute, left to the browser default when unset.',
            keepIcon:
              'Keeps the leading icon visible while the field has a value; when false the icon shows only while the placeholder does.',
            role: 'ARIA role applied to the native input, e.g. combobox for a typeahead host.',
            ariaExpanded:
              'Expanded state of a controlled popup, forwarded as aria-expanded.',
            ariaControls:
              'id of the popup element the input controls, forwarded as aria-controls.',
            ariaActivedescendant:
              'id of the active option in a controlled popup, forwarded as aria-activedescendant.',
            ariaAutocomplete:
              'Autocomplete behavior hint, forwarded as aria-autocomplete.',
            labelIcon: 'Optional icon component rendered before the label text.',
            label: 'Text label rendered above the field.',
            type: 'Native input type (password adds a built-in show/hide toggle).',
            placeholder: 'Placeholder shown while the field is empty.',
            typedPlaceholder:
              'Hints typed into the empty field one character at a time with a blinking cursor, each replaced by the next in a loop; under reduced motion they swap whole instead. Takes the place of placeholder while set.',
            size: 'Visual size of the field.',
            hint: 'Helper text shown below the field, hidden while an error is showing.',
            errorMsg:
              'Error message shown below the field, replacing the hint and flagging the field invalid.',
            disabled: 'Disables the field.',
            readonly: 'Renders the field read-only.',
            required: 'Marks the field as required.',
            optional:
              'Adds a muted "(optional)" note after the label, unless required is also set.',
            autocomplete: 'Value for the native autocomplete attribute.',
            list: 'id of a <datalist> to associate for native suggestions.',
            autofocus: 'Focuses the field once, after it first renders.',
            showPasswordToggle: 'Shows the reveal toggle for password inputs.',
            clearable: 'Shows a clear button while the field has a value.',
            id: 'id applied to the native input and label for, auto-generated when omitted.',
            value: 'Current field value, two-way bindable via [(value)].',
            blurred: 'Fires when the field loses focus.',
            focused: 'Fires when the field receives focus.',
            clear: 'Clears the current value and restores focus to the field.',
            focus: 'Moves keyboard focus to the underlying native field.',
            togglePasswordVisibility:
              'Toggles the password reveal state for type="password" inputs.',
            icon: 'Leading icon component rendered before the text.',
            maxLength: 'Maximum number of characters the input accepts.',
            minLength:
              'Minimum number of characters, passed as the native minlength attribute.',
          },
          'number-input': {
            allowNegative:
              'Whether negative values are allowed; when false the value floors at 0.',
            ariaLabelledby:
              'Ids of the elements whose text names the field, such as a label outside the component, forwarded to the native aria-labelledby attribute.',
            labelIcon: 'Optional icon component rendered before the label text.',
            label: 'Text label rendered above the field.',
            placeholder: 'Placeholder shown while the field is empty.',
            size: 'Visual size of the field.',
            hint: 'Helper text shown below the field, hidden while an error is showing.',
            errorMsg:
              'Error message shown below the field, replacing the hint and flagging the field invalid.',
            disabled: 'Disables the field.',
            readonly: 'Renders the field read-only.',
            required: 'Marks the field as required.',
            optional:
              'Adds a muted "(optional)" note after the label, unless required is also set.',
            min: 'Minimum value; typed values are clamped to it on blur.',
            max: 'Maximum value; typed values are clamped to it on blur.',
            step: 'Amount each arrow-key step adds or subtracts.',
            decimals:
              'Fixed number of decimals, such as 2 for 4.50; typed values are rounded to it on blur.',
            maxDigits:
              'Caps how many characters the field accepts and how wide it renders; six characters when unset.',
            id: 'id applied to the native input and label for, auto-generated when omitted.',
            value:
              'Current field value; null when empty, two-way bindable via [(value)].',
            changed: 'Fires with the new value whenever it changes.',
            focused: 'Fires when the input receives focus.',
            blurred: 'Fires when the input loses focus.',
            focus: 'Moves keyboard focus to the underlying native input.',
          },
          accordion: {
            size: 'Visual size of the accordion; every item inherits it.',
            multi: 'Allows multiple items to stay expanded at once.',
            headingLevel:
              'Heading level (1-6) applied to every item header, so the accordion slots into the page outline.',
            highlightExpanded:
              "Tints an open item's header and sets its label, icon, and chevron in the brand color, so it stands apart from the closed items.",
            expandedValues:
              'Values of the expanded items, two-way bindable via [(expandedValues)]; setting it opens items from the start. Without multi, only the first in document order stays open.',
          },
          alert: {
            dismissible: 'Shows a close button that lets the user dismiss the alert.',
            variant: "Semantic color scheme that drives the alert's icon and palette.",
            visible: 'Whether the alert is shown, two-way bindable via [(visible)].',
            dismissed: 'Fires when the user dismisses the alert via its close button.',
            dismiss: 'Hides the alert and emits the dismissed event.',
            size: 'Scales the text, icon, and gap together.',
            icon: "Overrides the variant's default status icon with any icon component.",
            live: 'How assistive technology announces the alert: auto interrupts for error and warning and waits its turn for the rest, assertive or polite applies one of those to every variant, and off announces nothing, for static page text.',
          },
          avatar: {
            src: 'Image URL to display; falls back to initials, then a generic user icon.',
            alt: 'Alternative text for the avatar image.',
            initials: 'Initials shown when no image source is provided.',
            size: 'Diameter preset for the avatar.',
            shape: 'Outline of the avatar: round or rounded-square.',
          },
          badge: {
            variant: 'Semantic color scheme of the badge.',
            size: 'Visual size of the badge.',
            shape:
              'Outer shape of the badge (pill hugs the content, pin renders as a circle for single characters).',
            uppercase: 'Renders the content in all capitals.',
          },
          button: {
            variant: 'Visual style of the button, driving its color and emphasis.',
            size: 'Visual size of the button.',
            type: 'Native type attribute applied to the underlying button element.',
            disabled: 'Disables the button and suppresses click events.',
            loading: 'Swaps the label for a spinner while preserving the rendered width.',
            fullWidth: 'Stretches the button to fill the width of its container.',
            align:
              'Aligns the content within a button wider than it, such as a full-width one; start and end follow the text direction.',
            uppercase: 'Renders the label in all capitals.',
            ariaLabel:
              'Accessible label for the button when its content is not descriptive enough.',
            ariaCurrent:
              'Value for the native aria-current attribute, marking the button as the current item in a set.',
            clicked:
              'Fires when the button is activated, suppressed while disabled or loading.',
            icon: 'Optional icon component rendered to the left of the label.',
            ariaLabelledby:
              'Ids of the elements whose text names the button, forwarded to the native aria-labelledby attribute.',
            ariaDescribedby:
              'Ids of the elements that describe the button, such as a hint, forwarded to the native aria-describedby attribute.',
            ariaExpanded:
              'Whether the content the button shows and hides is open, forwarded to the native aria-expanded attribute.',
            ariaControls:
              'Id of the element the button shows, hides or otherwise controls, forwarded to the native aria-controls attribute.',
            focus: 'Moves keyboard focus to the underlying native button.',
          },
          'button-link': {
            variant: 'Visual style of the link, driving its color and emphasis.',
            size: 'Visual size of the link.',
            disabled:
              'Marks the link unavailable with aria-disabled, takes it out of the tab order, and blocks navigation.',
            fullWidth: 'Stretches the link to fill the width of its container.',
            align:
              'Aligns the content within a link wider than it, such as a full-width one; start and end follow the text direction.',
            uppercase: 'Renders the label in all capitals.',
            icon: 'Optional icon component rendered before the label.',
          },
          card: {
            variant: 'Visual style of the card surface.',
            padding: "Padding preset applied to the card's content area.",
            headerAlign: 'Horizontal alignment of the header content.',
            fullWidth: 'Stretches the card to fill the available width.',
            headerDivider: 'Shows a divider between the header and the body.',
          },
          checkbox: {
            ariaLabelledby:
              'Ids of the elements whose text names the field, such as a label outside the component, forwarded to the native aria-labelledby attribute.',
            truncate:
              'Ellipsizes a label too long for its column and reveals the full text in a tooltip.',
            ariaLabel:
              'Accessible name for the checkbox when no visible label is rendered.',
            checked: 'Current checked state, two-way bindable via [(checked)].',
            count: 'Supplementary value shown dimmed right after the label.',
            disabled: 'Disables the checkbox.',
            readonly:
              'Keeps the control focusable and announced while blocking changes, unlike disabled.',
            errorMsg:
              'Error message shown below the field, replacing the hint and flagging the field invalid.',
            hint: 'Helper text shown below the field, hidden while an error is showing.',
            id: 'id applied to the native input and label for, auto-generated when omitted.',
            indeterminate: 'Renders the checkbox in a visually indeterminate state.',
            label: 'Text label rendered beside the checkbox.',
            required: 'Marks the checkbox as required.',
            size: 'Visual size of the checkbox.',
            changed:
              'Fires with the new checked state whenever the user toggles the checkbox.',
          },
          'code-input': {
            changed: 'Fires with the new value whenever it changes.',
            disabled: 'Disables every digit cell.',
            errorMsg:
              'Error message shown below the field, replacing the hint and flagging the field invalid.',
            hint: 'Helper text shown below the field, hidden while an error is showing.',
            id: 'id applied to the digit cells and label for, auto-generated when omitted.',
            labelIcon: 'Optional icon component rendered before the label text.',
            label: 'Text label rendered above the field.',
            ariaLabelledby:
              'Ids of the elements whose text names the field, such as a label outside the component, forwarded to the native aria-labelledby attribute.',
            length: 'Number of digit cells the code is made up of.',
            placeholder: 'Placeholder text spread one character per cell.',
            readonly: 'Renders the field read-only.',
            required: 'Marks the field as required.',
            optional:
              'Adds a muted "(optional)" note after the label, unless required is also set.',
            size: 'Visual size of each digit cell.',
            value: 'Current code value, two-way bindable via [(value)].',
            completed: 'Fires with the full code once every digit has been entered.',
            focus:
              'Moves keyboard focus to the next empty digit (or the last one when full).',
            allowAllChars:
              'Allow any non-whitespace character; when off only digits are accepted.',
          },
          'color-picker': {
            compact:
              'Renders the trigger as a bare swatch, without the value text or the clear button.',
            ariaLabelledby:
              'Ids of the elements whose text names the field, such as a label outside the component, forwarded to the native aria-labelledby attribute.',
            disabled: 'Disables the field.',
            errorMsg:
              'Error message shown below the field, replacing the hint and flagging the field invalid.',
            format: 'Output format of the emitted color value (hex, rgb, or hsl).',
            hint: 'Helper text shown below the field, hidden while an error is showing.',
            id: 'id applied to the trigger and label for, auto-generated when omitted.',
            labelIcon: 'Optional icon component rendered before the label text.',
            label: 'Text label rendered above the field.',
            placeholder: 'Placeholder shown on the trigger while no color is selected.',
            presets:
              'Preset swatches shown at the bottom of the popover; pass an empty array to hide them.',
            readonly: 'Renders the field read-only, keeping the popover from opening.',
            required: 'Marks the field as required.',
            optional:
              'Adds a muted "(optional)" note after the label, unless required is also set.',
            showAlpha: 'Shows the alpha slider and includes alpha in the emitted value.',
            clearable: 'Whether to show the clear button when a value is set.',
            size: 'Visual size of the picker trigger.',
            value: 'Current color string, two-way bindable via [(value)].',
            changed: 'Fires with the new color string whenever the selection changes.',
            cycleInputMode:
              'Cycles the popover input row between hex string and RGB channels.',
            hasEyeDropper: 'Returns whether the browser supports the EyeDropper API.',
            onHexInput:
              'Applies the typed hex text to the current color as the user edits it.',
            onPopoverCloseRequested:
              'Closes the popover when the user clicks outside the picker.',
          },
          'copy-button': {
            ariaLabel:
              "Accessible name of the button, falling back to the active locale's translation when unset.",
            size: 'Visual size of the button.',
            value: 'Text written to the clipboard when the button is pressed.',
          },
          divider: {
            label: 'Optional centered label rendered within the divider rule.',
            orientation: 'Orientation the divider rule runs in.',
            thick: 'Renders a heavier rule.',
          },
          'eagami-wordmark': {
            variant:
              'Content variant: default is the bare wordmark, byline adds the designed-by line, tagline adds the tagline.',
            layout:
              'Arranges the wordmark stacked across lines or inline on a single line.',
            size: 'Font size in px of the brand text, or inherit to match the surrounding text; the rest of the wordmark scales from it.',
            linked:
              'Renders the wordmark as a link to eagami.com; turn off to embed it in a custom link or static context.',
          },
          'empty-state': {
            title: 'Heading text shown above the description.',
            description: 'Supporting text shown below the title.',
            size: 'Visual size of the empty-state block.',
            headingLevel:
              'Heading level used for the title so it fits the surrounding document outline.',
            bordered: 'Renders a dashed frame around the block.',
            icon: 'Optional icon component rendered in the media area above the title.',
          },
          paginator: {
            groupThousands: 'Groups thousands with commas in the range and page numbers.',
            size: 'Visual size of the paginator and its controls.',
            align:
              'Horizontal alignment of the paginator controls within their container.',
            disabled: 'Disables all paginator controls.',
            page: 'Current page number, two-way bindable via [(page)].',
            pageSize:
              'Number of items shown per page, two-way bindable via [(pageSize)].',
            pageSizeOptions: 'Selectable page sizes offered in the page-size selector.',
            showPageSizeSelector: 'Shows the page-size selector control.',
            showRangeLabel: 'Shows the label describing the visible item range.',
            totalItems: 'Total number of items used to compute the page count.',
            changed:
              'Fires when the user changes either the current page or the page size.',
            goToPage: 'Navigates to the given page, clamped into the valid range.',
            nextPage: 'Navigates to the next page if one exists.',
            prevPage: 'Navigates to the previous page if one exists.',
            showAllOption:
              'Offers an "All" page size after the options, emitting PAGE_SIZE_ALL as the page size when chosen.',
            pageSizeLabel:
              'What the page-size selector counts, choosing the localized "Rows", "Items", "Results", "Products", "Records", "Entries", "Posts", "Articles" or "Months" per page label.',
          },
          'progress-bar': {
            variant: 'Color variant of the bar.',
            size: 'Visual thickness of the bar.',
            value: 'Current progress value.',
            max: 'Value the bar is full at.',
            buffer:
              'Buffered position ahead of the value, shown in a paler shade of the fill color.',
            showPercentage: 'Shows the current percentage alongside the bar.',
            indeterminate:
              'Renders a looping animation for progress of unknown duration.',
            label: 'Text label rendered above the bar.',
          },
          radio: {
            disabled: 'Disables this option.',
            id: 'id applied to the native radio input and label for, auto-generated when omitted.',
            label: 'Text label rendered beside the radio.',
            value: 'Value this option contributes to its parent group when selected.',
          },
          'range-slider': {
            ariaLabelHigh:
              'Accessible label for the high (end) thumb, falling back to the field label when omitted.',
            ariaLabelledby:
              'Ids of the elements whose text names the field, such as a label outside the component, forwarded to the native aria-labelledby attribute.',
            ariaLabelLow:
              'Accessible label for the low (start) thumb, falling back to the field label when omitted.',
            disabled: 'Disables the slider.',
            readonly:
              'Keeps the control focusable and announced while blocking changes, unlike disabled.',
            errorMsg:
              'Error message shown below the slider, replacing the hint and flagging the field invalid.',
            formatValue: 'Formatter applied to each value before it is displayed.',
            hint: 'Helper text shown below the slider, hidden while an error is showing.',
            id: 'id applied to the slider, auto-generated when omitted.',
            labelIcon: 'Optional icon component rendered before the label text.',
            label: 'Text label rendered above the slider.',
            max: 'Highest value either thumb can reach.',
            min: 'Lowest value either thumb can reach.',
            required: 'Marks the field as required.',
            optional:
              'Adds a muted "(optional)" note after the label, unless required is also set.',
            showMinMaxLabels: 'Shows the min and max bounds at the ends of the track.',
            showValue: 'Shows the current low and high values alongside the slider.',
            size: 'Visual size of the track and thumbs.',
            step: 'Increment each thumb snaps to when moved.',
            value: 'Current [low, high] range tuple, two-way bindable via [(value)].',
            changed: 'Fires with the new [low, high] tuple whenever either thumb moves.',
            commitThumb:
              'Snaps a thumb to the nearest step, clamps it to the bounds, and constrains it by the opposite thumb.',
            groupThousands:
              'Groups displayed values with thousands separators, ignored when a custom formatValue is provided.',
            formatDisplay:
              'Formats a value for display, applying thousand grouping unless a custom formatValue function is set.',
          },
          rating: {
            allowHalf:
              'Allows half-star granularity, letting the value move in 0.5 increments.',
            changed: 'Fires with the new value whenever it changes.',
            clearable: 'Clicking the current value clears the rating back to 0.',
            disabled: 'Disables the rating.',
            errorMsg:
              'Error message shown below the rating, replacing the hint and flagging it invalid.',
            halfIcon:
              'Standalone component class rendered for half positions when allowHalf is true.',
            hint: 'Helper text shown below the rating, hidden while an error is showing.',
            icon: 'Standalone component class rendered for empty and full positions.',
            id: 'id applied to the rating and its label, auto-generated when omitted.',
            labelIcon: 'Optional icon component rendered before the label text.',
            label: 'Text label rendered above the rating.',
            ariaLabelledby:
              'Ids of the elements whose text names the field, such as a label outside the component, forwarded to the native aria-labelledby attribute.',
            max: 'Highest rating value and the number of stars rendered.',
            min: 'Lowest rating value the user can select.',
            readonly:
              'Renders the rating as display-only, ignoring clicks and keyboard input.',
            required: 'Marks the rating as required.',
            optional:
              'Adds a muted "(optional)" note after the label, unless required is also set.',
            size: 'Visual size of the rating.',
            value: 'Current rating value, two-way bindable via [(value)].',
            hoverChanged:
              'Fires with the previewed value while hovering, and null when the cursor leaves.',
            iconForState:
              'Returns the component class to instantiate for a given star state.',
            stateFor:
              'Resolves the render state (empty, half, or full) for a star position.',
          },
          skeleton: {
            animated:
              'Plays the pulsing shimmer animation, automatically suppressed when the user prefers reduced motion.',
            height:
              "Explicit CSS height applied to the placeholder, defaulting to the shape's intrinsic size when omitted.",
            variant: 'Shape preset of the placeholder: text line, circle, or rectangle.',
            width:
              "Explicit CSS width applied to the placeholder, defaulting to the shape's intrinsic size when omitted.",
          },
          slider: {
            ariaLabel: 'Accessible label applied when no visible label is rendered.',
            ariaLabelledby:
              'Ids of the elements whose text names the field, such as a label outside the component, forwarded to the native aria-labelledby attribute.',
            disabled: 'Disables the slider.',
            readonly:
              'Keeps the control focusable and announced while blocking changes, unlike disabled.',
            errorMsg:
              'Error message shown below the slider, replacing the hint and flagging the field invalid.',
            formatValue:
              'Formatter that turns the numeric value into the displayed text.',
            hint: 'Helper text shown below the slider, hidden while an error is showing.',
            labelIcon: 'Optional icon component rendered before the label text.',
            id: 'id applied to the slider and its label, auto-generated when omitted.',
            label: 'Text label rendered above the slider.',
            max: 'Highest value the slider can reach.',
            min: 'Lowest value the slider can reach.',
            required: 'Marks the slider as required.',
            optional:
              'Adds a muted "(optional)" note after the label, unless required is also set.',
            showMinMaxLabels: 'Shows the min and max bounds beneath the track.',
            snapValues:
              'Values the thumb snaps onto while dragging, each drawn as a tick on the track.',
            showValue: 'Shows the current value alongside the label.',
            size: 'Visual size of the slider track and thumb.',
            step: 'Increment the value snaps to as the slider moves.',
            value: 'Current slider value, two-way bindable via [(value)].',
            changed: 'Fires with the new snapped value whenever the slider moves.',
            groupThousands:
              'Groups displayed values with thousands separators, ignored when a custom formatValue is provided.',
            formatDisplay:
              'Formats a value for display, applying thousand grouping unless a custom formatValue function is set.',
          },
          spinner: {
            label:
              "Accessible label announced to assistive technology, falling back to the active locale's translation when unset. An empty string shows the circle alone.",
            size: 'Visual size of the spinner.',
          },
          switch: {
            ariaLabel:
              'Accessible label for the switch when no visible label is rendered.',
            ariaLabelledby:
              'Ids of the elements whose text names the field, such as a label outside the component, forwarded to the native aria-labelledby attribute.',
            checked: 'Current on/off state, two-way bindable via [(checked)].',
            disabled: 'Disables the switch and blocks toggling.',
            readonly:
              'Keeps the control focusable and announced while blocking changes, unlike disabled.',
            errorMsg:
              'Error message shown below the switch, replacing the hint and flagging the field invalid.',
            hint: 'Helper text shown below the switch, hidden while an error is showing.',
            id: 'id applied to the underlying checkbox and label for, auto-generated when omitted.',
            label: 'Text label rendered beside the switch.',
            required: 'Marks the switch as required.',
            size: 'Visual size of the switch.',
            variant: 'Status tone for the track, tinted while off and solid while on.',
            onIcon: 'Optional icon component drawn in the thumb while the switch is on.',
            offIcon:
              'Optional icon component drawn in the thumb while the switch is off.',
            changed:
              'Fires with the new checked state whenever the user toggles the switch.',
          },
          tag: {
            color:
              'Fill color, painting the chip over its variant. On its own it must be a hex value, from which the tag picks whichever ink reads on it; alongside ink it takes any CSS color, such as a theme-aware var(--my-token).',
            ink: 'Text color as any CSS color, overriding the ink the tag would pick for color. Supplying it lets color be a value the tag cannot measure, leaving the contrast between the two to the caller.',
            variant: 'Semantic color scheme of the tag.',
            size: 'Visual size of the tag.',
            icon: 'Optional icon component rendered before the label.',
            maxWidth:
              'Widest the tag may grow, as a CSS length; a longer label ellipsizes instead. Also settable as --ea-tag-max-width.',
            tooltip:
              'Where a label clipped by maxWidth reveals its full text: top or bottom of the tag, or none to suppress it.',
            removable: 'Renders a remove button that emits removed when activated.',
            disabled: 'Disables the tag and its remove button.',
            uppercase: 'Renders the label in all capitals.',
            removeLabel:
              'Accessible label for the remove button, falling back to the active locale.',
            removeTabbable:
              'Whether the remove button is a tab stop; set false inside a composite widget that owns keyboard navigation.',
            removed:
              'Fires when the user activates the remove button on a removable tag.',
          },
          textarea: {
            ariaLabelledby:
              'Ids of the elements whose text names the field, such as a label outside the component, forwarded to the native aria-labelledby attribute.',
            changed: 'Fires with the new value whenever it changes.',
            disabled: 'Disables the field.',
            errorMsg:
              'Error message shown below the field, replacing the hint and flagging the field invalid.',
            hint: 'Helper text shown below the field, hidden while an error is showing.',
            id: 'id applied to the native textarea and label for, auto-generated when omitted.',
            labelIcon: 'Optional icon component rendered before the label text.',
            label: 'Text label rendered above the field.',
            maxHeight:
              "Ceiling for the field's height, as a CSS length; beyond it the textarea scrolls vertically instead of growing.",
            minHeight:
              'Minimum height as a CSS length; never less than the default height.',
            maxLength: 'Maximum number of characters the field accepts.',
            showCount:
              'Shows the number of characters typed below the field, against maxLength when one is set.',
            placeholder: 'Placeholder shown while the field is empty.',
            typedPlaceholder:
              'Hints typed into the empty field one character at a time with a blinking cursor, each replaced by the next in a loop; under reduced motion they swap whole instead. Takes the place of placeholder while set.',
            readonly: 'Renders the field read-only.',
            required: 'Marks the field as required.',
            optional:
              'Adds a muted "(optional)" note after the label, unless required is also set.',
            resize: 'Axis along which the user may resize the field.',
            size: 'Visual size of the field.',
            value: 'Current field value, two-way bindable via [(value)].',
            blurred: 'Fires when the field loses focus.',
            focused: 'Fires when the field receives focus.',
            focus: 'Moves keyboard focus to the underlying native textarea.',
            getSelection:
              'Returns the selected range as start and end character offsets, kept after the field loses focus.',
            insertText:
              'Replaces the selection with the given text, places the caret after it, and notifies the form as typing does.',
          },
          'avatar-editor': {
            accept:
              'Accepted MIME types for the file picker, forwarded to the native input.',
            aspectRatio:
              'Width divided by height of the crop frame, so 1 is square and 1.6 is 16:10.',
            canvasSize: 'Pixel width of the crop canvas; its height follows aspectRatio.',
            cropState: 'Initial pan/zoom state to restore when a source image is loaded.',
            currentSrc: 'URL of the image to load into the editor on initialisation.',
            displayWidth:
              'Width in pixels the exported crop will be shown at; the editor warns when the image inside the frame is narrower and would look pixelated.',
            exportQuality:
              'JPEG/WebP quality used when exporting the cropped image, between 0 and 1.',
            exportType:
              'MIME type of the exported image blob (e.g. image/png or image/jpeg).',
            letterbox:
              'Lets the image be zoomed out until it fits the frame whole, filling the frame around it with --ea-avatar-editor-letterbox.',
            loading: 'Shows a skeleton overlay while an external resource is loading.',
            maxFileSize:
              'Maximum allowed file size in bytes; files above this limit emit errored.',
            maxZoom: 'Maximum zoom multiplier the user can reach.',
            minZoom: 'Minimum zoom multiplier the user can reach.',
            shape: 'Crop mask shape applied to the canvas and exported image.',
            cropped:
              'Fires when the user exports a crop, providing both a Blob and a data URL.',
            cropStateChanged:
              'Fires whenever the user pans or zooms the image, useful for persisting the edit state.',
            errored: 'Fires with a human-readable message when file validation fails.',
            fileSelected:
              'Fires when a file is chosen from disk or dropped onto the editor.',
            removed: 'Fires when the current image is cleared via the remove control.',
            captureOriginal:
              'Marks the current image and crop state as the baseline for revertImage.',
            exportCrop:
              'Renders the current crop to an offscreen canvas, emits cropped, and resolves with the Blob.',
            openFilePicker: 'Opens the native file picker dialog.',
            removeImage: 'Clears the loaded image and resets pan and zoom to defaults.',
            revertImage:
              'Restores the image and crop state captured by the most recent captureOriginal call.',
            setZoom:
              'Sets the zoom level, clamped to the configured minZoom and maxZoom range.',
            updateImageDarkness:
              'Samples the visible crop region to determine whether the image is darker than mid-grey.',
          },
          'avatar-group': {
            ariaLabelledby:
              'Ids of the elements whose text names the component, such as a heading, used in place of ariaLabel.',
            max: 'Most avatars shown, at least 1, before the rest collapse into a "+N" avatar; unset shows them all.',
            shape: 'Outline applied to every avatar in the group.',
            size: 'Diameter preset applied to every avatar in the group.',
          },
          'context-menu-trigger': {
            target:
              'The ea-menu or ea-popover to open as the context menu of the host element; null leaves the browser menu in place.',
            contextMenuPosition:
              'Where the target opens: pointer opens it at the pointer, or below the focused element from the keyboard; anchor opens it at its placement against the host.',
            contextMenuData:
              'Data for this host, handed to an ea-menu target as it opens and read back through its triggerData(), so one menu can serve many hosts.',
          },
          'menu-trigger': {
            menu: 'The ea-menu instance this trigger controls.',
          },
          tooltip: {
            tooltipOpen:
              'Shows or hides the bubble programmatically, for a trigger that is not hovered or focused itself; null leaves it to hover and focus.',
            whenClipped:
              'Shows the bubble only while the trigger is cutting its own content off.',
            flip: 'Moves a bubble with no room on the requested side to the opposite one.',
            maxWidth:
              'Maximum width as a CSS length; the text wraps at this width (50px floor). The bubble never grows past the viewport.',
            showDelay:
              'Delay in milliseconds before the bubble appears on hover or keyboard focus. Leaving the trigger within it cancels the bubble.',
            dismissDelay:
              'Delay in milliseconds before a scrollable bubble hides once the pointer leaves, long enough to move onto it. Bubbles that fit hide immediately.',
            eaTooltip:
              'Tooltip content shown on hover and keyboard focus. Accepts a plain string or a TemplateRef for styled content.',
            tooltipPosition: 'Placement of the tooltip relative to its host element.',
          },
          'time-picker': {
            ariaLabelledby:
              'Ids of the elements whose text names the field, such as a label outside the component, forwarded to the native aria-labelledby attribute.',
            disabled: 'Disables the picker.',
            errorMsg:
              'Error message shown below the field, replacing the hint and flagging the field invalid.',
            format:
              'Display format of the trigger label; the wire value is always 24-hour.',
            hint: 'Helper text shown below the field, hidden while an error is showing.',
            id: 'id applied to the trigger and label for, auto-generated when omitted.',
            includeSeconds: 'Shows a seconds column alongside hours and minutes.',
            labelIcon: 'Optional icon component rendered before the label text.',
            label: 'Text label rendered above the field.',
            minuteStep: 'Increment the minutes column snaps to when stepped or dragged.',
            placeholder: 'Placeholder shown on the trigger while no time is selected.',
            readonly: 'Renders the field read-only, keeping the popover from opening.',
            required: 'Marks the field as required.',
            optional:
              'Adds a muted "(optional)" note after the label, unless required is also set.',
            secondStep: 'Increment the seconds column snaps to when stepped or dragged.',
            size: 'Visual size of the picker trigger.',
            value:
              'Current time string in HH:MM or HH:MM:SS (24-hour), two-way bindable via [(value)], or null when unset.',
            changed:
              'Fires with the new time string whenever the user changes the selected time.',
            onPopoverCloseRequested:
              'Closes the popover when the user clicks outside the picker.',
            step: 'Steps the given unit column up or down by one configured increment.',
            togglePeriod:
              'Switches the AM/PM period in 12-hour mode by toggling the 12-hour offset.',
          },
          autocomplete: {
            ariaLabelledby:
              'Ids of the elements whose text names the field, such as a label outside the component, forwarded to the native aria-labelledby attribute.',
            clearable: 'Shows a clear button while the field has a value.',
            disabled: 'Disables the field.',
            emptyMessage:
              "Message shown in the list when no options match the current input, falling back to the active locale's translation when omitted.",
            errorMsg:
              'Error message shown below the field, replacing the hint and flagging the field invalid.',
            hint: 'Helper text shown below the field, hidden while an error is showing.',
            id: 'id applied to the native input and label for, auto-generated when omitted.',
            labelIcon: 'Optional icon component rendered before the label text.',
            label: 'Text label rendered above the field.',
            loading:
              'Shows a loading row in place of the empty message while results are fetched, such as during a server-side search.',
            maxResults: 'Maximum number of options shown in the suggestion list at once.',
            minLength:
              'Minimum number of characters required before the suggestion list appears.',
            maxLength: 'Maximum number of characters the input accepts.',
            options:
              'Full list of options available for filtering and selection, flat or split into groups.',
            placeholder: 'Placeholder shown while the field is empty.',
            readonly: 'Renders the field read-only.',
            required: 'Marks the field as required.',
            optional:
              'Adds a muted "(optional)" note after the label, unless required is also set.',
            size: 'Visual size of the field.',
            value: 'Current field value, two-way bindable via [(value)].',
            blurred: 'Fires when the input loses focus.',
            changed:
              'Fires whenever the input text changes, including on free-text edits.',
            focused: 'Fires when the input receives focus.',
            selected: 'Fires when the user picks an option from the suggestion list.',
            close: 'Closes the suggestion list without changing the current value.',
            focus: 'Moves keyboard focus to the underlying text input.',
            selectOption:
              'Programmatically selects the given option, updating the value and closing the list.',
          },
          'command-palette': {
            disabledWhen:
              "Optional predicate that disables every item it returns true for, in addition to each item's own disabled flag.",
            emptyMessage:
              "Message shown when the search query matches no items, falling back to the active locale's translation when omitted.",
            items: 'Full list of command items available for search and execution.',
            open: 'Whether the palette dialog is open, two-way bindable via [(open)].',
            placeholder: 'Placeholder shown inside the search input while it is empty.',
            execute: 'Fires when the user selects a command, emitting the chosen item.',
            showActiveHighlight:
              'Returns whether the active row should render its highlighted background for the given flat index.',
          },
          tabs: {
            ariaLabelledby:
              'Ids of the elements whose text names the component, such as a heading, used in place of ariaLabel.',
            activeTab:
              'Value of the currently active tab, two-way bindable via [(activeTab)].',
            size: 'Visual size of the tabs.',
            variant: 'Visual style of the tab bar: underline or filled.',
            orientation:
              'Places the tab bar above the panel (horizontal) or in a column beside it (vertical).',
            changed:
              'Fires with the value of the newly active tab whenever the active tab changes.',
            selectTab: 'Programmatically activates the tab with the given value.',
          },
          tab: {
            count:
              'Count shown in a badge after the label and read out as part of the tab’s name; numbers are grouped for the locale, and text such as 99+ is shown as given.',
            icon: 'Optional icon component rendered before the label.',
            disabled: 'Disables this tab, preventing the user from selecting it.',
            id: 'id applied to the tab button and its panel, auto-generated when omitted.',
            label: 'Text label shown on the tab button.',
            value:
              'Unique value that identifies this tab within its parent ea-tabs group.',
          },
          'date-picker': {
            shortcuts:
              'Dates and ranges to pick in one step, listed beside the calendar: presets such as today and last7Days, or a label with a value of its own. Single mode leaves ranges out, and ranges stop at minDate and maxDate.',
            disabled: 'Disables the date picker.',
            errorMsg:
              'Error message shown below the field, replacing the hint and flagging the field invalid.',
            format: 'Display format of the selected date (short, medium, or long).',
            hint: 'Helper text shown below the field, hidden while an error is showing.',
            id: 'id applied to the field and label for, auto-generated when omitted.',
            labelIcon: 'Optional icon component rendered before the label text.',
            label: 'Text label rendered above the field.',
            locale:
              'BCP 47 locale tag used for date formatting, falling back to the global locale when omitted.',
            maxDate:
              'Latest date the user can select; dates after this are disabled in the calendar.',
            minDate:
              'Earliest date the user can select; dates before this are disabled in the calendar.',
            disabledWeekdays:
              'Weekdays that cannot be picked, as numbers from 0 for Sunday to 6 for Saturday.',
            disabledDates:
              'Individual dates and inclusive start and end ranges that cannot be picked, on top of the minDate and maxDate bounds.',
            placeholder: 'Placeholder shown in the field while no date is selected.',
            ariaLabelledby:
              'Ids of the elements whose text names the field, such as a label outside the component, forwarded to the native aria-labelledby attribute.',
            readonly: 'Renders the field read-only, keeping the calendar from opening.',
            required: 'Marks the field as required.',
            optional:
              'Adds a muted "(optional)" note after the label, unless required is also set.',
            size: 'Visual size of the date picker field.',
            mode: 'Picks a single date, or a start and end date in range mode, where only the two ends need to be available days.',
            range:
              'Selected start and end dates in range mode, two-way bindable via [(range)].',
            value: 'Current selected date, two-way bindable via [(value)].',
            weekStartsOn:
              'First day of the week in the calendar grid (0 for Sunday, 1 for Monday).',
            changed: 'Fires when the selected date changes, including when cleared.',
            rangeChanged:
              'Fires in range mode when the selected range changes, including when cleared.',
            clear:
              'Clears the selected date or range and emits changed or rangeChanged with null.',
            close: 'Closes the calendar popover.',
            focus: 'Moves keyboard focus to the date field.',
            onPopoverCloseRequested:
              'Closes the popover when the user clicks outside the date picker.',
            open: 'Opens the calendar popover and moves focus to the focused day cell.',
            toggle: 'Toggles the calendar popover between open and closed.',
          },
          'date-time-picker': {
            disabled: 'Disables the picker.',
            errorMsg:
              'Error message shown below the field, replacing the hint and flagging the field invalid.',
            format: 'Display format of the selected date (short, medium, or long).',
            timeFormat: 'Clock the time is shown and set on: 12h with AM and PM, or 24h.',
            includeSeconds: 'Shows a seconds column alongside hours and minutes.',
            minuteStep: 'Increment the minutes column snaps to when stepped or dragged.',
            secondStep: 'Increment the seconds column snaps to when stepped or dragged.',
            defaultTime:
              'Time a day starts out with when it is picked before any time is set, as HH:MM on the 24-hour clock.',
            hint: 'Helper text shown below the field, hidden while an error is showing.',
            id: 'id applied to the field and label for, auto-generated when omitted.',
            labelIcon: 'Optional icon component rendered before the label text.',
            label: 'Text label rendered above the field.',
            locale:
              'BCP 47 locale tag used for date formatting, falling back to the global locale when omitted.',
            maxDate:
              'Latest date and time the user can select, to the minute; later days are disabled in the calendar.',
            minDate:
              'Earliest date and time the user can select, to the minute; earlier days are disabled in the calendar.',
            disabledWeekdays:
              'Weekdays that cannot be picked, as numbers from 0 for Sunday to 6 for Saturday.',
            disabledDates:
              'Individual dates and inclusive start and end ranges that cannot be picked, on top of the minDate and maxDate bounds.',
            placeholder: 'Placeholder shown in the field while nothing is selected.',
            ariaLabelledby:
              'Ids of the elements whose text names the field, such as a label outside the component, forwarded to the native aria-labelledby attribute.',
            readonly: 'Renders the field read-only, keeping the popover from opening.',
            required: 'Marks the field as required.',
            optional:
              'Adds a muted "(optional)" note after the label, unless required is also set.',
            size: 'Visual size of the date and time picker field.',
            value: 'Current selected date and time, two-way bindable via [(value)].',
            weekStartsOn:
              'First day of the week in the calendar grid (0 for Sunday, 1 for Monday).',
            changed: 'Fires when the date or the time changes, including when cleared.',
            clear: 'Clears the date and time and emits changed with null.',
            close: 'Closes the calendar popover.',
            focus: 'Moves keyboard focus to the date and time field.',
            open: 'Opens the calendar popover and moves focus to the focused day cell.',
            toggle: 'Toggles the calendar popover between open and closed.',
          },
          menu: {
            size: 'Visual size of the menu; every item inherits it.',
            maxHeight:
              'Maximum height of the scrollable list as a CSS length; taller menus scroll past it.',
            ariaLabel:
              'Accessible label for the menu list, falling back to the active locale when omitted.',
            disabled: 'Disables the menu, preventing it from opening.',
            id: 'id applied to the menu list element, auto-generated when omitted.',
            open: 'Whether the menu is open, two-way bindable via [(open)].',
            placement: 'Placement of the menu list relative to its trigger element.',
            closed: 'Fires when the menu closes.',
            opened: 'Fires when the menu opens.',
            close:
              'Closes the menu and optionally restores focus to the trigger element.',
            focusFirstItem: 'Moves keyboard focus to the first enabled item in the menu.',
            onPopoverCloseRequested: 'Closes the menu when the user clicks outside it.',
            openAsContextMenu:
              'Opens the menu as the context menu of an element, at a viewport point or against the element, and returns focus to where it was on close.',
            openAt:
              'Opens the menu anchored to the given trigger element and focuses the first item.',
            toggleAt:
              'Toggles the menu open state, anchoring it to the given trigger element.',
          },
          'menu-item': {
            submenu:
              'Another ea-menu that the item opens beside itself on hover, click or the arrow key pointing at it, in place of running a command.',
            disabled: 'Disables the item and suppresses click events.',
            variant: 'Visual style of the item; use danger for destructive actions.',
            clicked:
              'Fires when the item is activated; the parent menu closes immediately afterwards.',
            type: 'What the item does: action runs a command, checkbox turns an option on or off, and radio picks one option of its ea-menu-group.',
            checked: 'Whether a checkbox item is on, two-way bindable via [(checked)].',
            value: 'The value a radio item gives its ea-menu-group when picked.',
          },
          'menu-group': {
            label:
              "Heading shown above the group's items, which also names the group for screen readers.",
            value:
              'Value of the checked radio item in the group, two-way bindable via [(value)].',
          },
          'menu-separator': {},
          'multi-select': {
            loading:
              'Shows a loading row in place of the empty message while results are fetched, such as during a server-side search.',
            remoteSearch:
              'Leaves matching the search text to the app, for options that come from a server: options are listed as given, and a chosen one stays selected when a later search leaves it out.',
            searched:
              'Fires with the search text as the user types, and with an empty string once it is cleared.',
            created: 'Fires with the typed text when the user takes the Create row.',
            allowCreate: 'Offers a Create row when the search text matches no option.',
            disabled: 'Disables the multi-select.',
            errorMsg:
              'Error message shown below the field, replacing the hint and flagging the field invalid.',
            hint: 'Helper text shown below the field, hidden while an error is showing.',
            id: 'id applied to the trigger and label for, auto-generated when omitted.',
            labelIcon: 'Optional icon component rendered before the label text.',
            label: 'Text label rendered above the field.',
            ariaLabelledby:
              'Ids of the elements whose text names the field, such as a label outside the component, forwarded to the native aria-labelledby attribute.',
            maxVisibleChips:
              'Maximum number of chips shown in the trigger before the rest collapse into a count pill.',
            maxChipWidth:
              'Widest a selected-value chip may grow, as a CSS length; a longer label ellipsizes and reveals its full text in a tooltip.',
            popoverMaxHeight:
              'Tallest the option popover may grow, as a CSS length, before the option list scrolls.',
            popoverMaxWidth:
              'Widest the option popover may grow, as a CSS length, or anchor to hold it to the field width.',
            options:
              'List of selectable options rendered in the dropdown list, flat or split into groups.',
            placeholder: 'Placeholder shown on the trigger while no option is selected.',
            readonly: 'Renders the field read-only.',
            required: 'Marks the field as required.',
            optional:
              'Adds a muted "(optional)" note after the label, unless required is also set.',
            searchable: 'Shows the search input at the top of the popover.',
            searchPlaceholder:
              'Placeholder shown inside the search input when the search term is empty.',
            selectAll:
              'Shows the tri-state select-all row at the top of the option list.',
            size: 'Visual size of the multi-select trigger.',
            value: 'Selected option values, two-way bindable via [(value)].',
            changed: 'Fires with the new value whenever the selection changes.',
            clear: 'Clears every selection and stops the event from propagating.',
            handlePopoverKeydown:
              'Handles keyboard navigation inside the open popover, routing arrow keys, Enter, Space, and Escape.',
            onPopoverCloseRequested:
              'Called by the popover when the user clicks outside or scrolls; closes the panel and marks the field touched.',
            orderedValues:
              'Returns the given value set reordered to match the input options array.',
            removeChip: 'Removes the given option from the current selection.',
            toggleOption:
              "Toggles the given option's membership in the current selection.",
            toggleSelectAll:
              'Selects all filtered options if any are unselected, or deselects all filtered options if all are selected.',
          },
          dropdown: {
            loading:
              'Shows a loading row in place of the empty message while results are fetched, such as during a server-side search.',
            remoteSearch:
              'Leaves matching the search text to the app, for options that come from a server: options are listed as given, and the chosen one keeps its label when a later search leaves it out.',
            searched:
              'Fires with the search text as the user types, and with an empty string once it is cleared.',
            disabled: 'Disables the dropdown.',
            errorMsg:
              'Error message shown below the field, replacing the hint and flagging the field invalid.',
            hint: 'Helper text shown below the field, hidden while an error is showing.',
            id: 'id applied to the trigger and label for, auto-generated when omitted.',
            labelIcon: 'Optional icon component rendered before the label text.',
            label: 'Text label rendered above the field.',
            ariaLabelledby:
              'Ids of the elements whose text names the field, such as a label outside the component, forwarded to the native aria-labelledby attribute.',
            options:
              'List of selectable options rendered in the dropdown list, flat or split into groups.',
            placeholder: 'Placeholder shown on the trigger while no option is selected.',
            readonly: 'Renders the field read-only.',
            required: 'Marks the field as required.',
            optional:
              'Adds a muted "(optional)" note after the label, unless required is also set.',
            clearable: 'Shows a clear button on the trigger while an option is selected.',
            searchable:
              'Adds a search field above the options that filters them as the user types.',
            size: 'Visual size of the dropdown trigger.',
            value: 'Current selected value, two-way bindable via [(value)].',
            changed:
              'Fires with the new value when the user selects an option or clears the selection.',
            close: 'Closes the dropdown list without changing the current value.',
            focus: 'Moves keyboard focus to the dropdown trigger.',
            onPopoverCloseRequested:
              'Called by the popover when the user clicks outside the dropdown; closes the panel and marks the field touched.',
            select: 'Programmatically selects the given option and closes the list.',
            toggle: 'Toggles the dropdown list between open and closed.',
          },
          'file-uploader': {
            ariaLabelledby:
              'Ids of the elements whose text names the component, such as a heading, used in place of ariaLabel.',
            accept:
              "Comma-separated MIME types and file extensions the dropzone accepts, e.g. 'image/*,.pdf'.",
            ariaLabel:
              'Accessible name when nothing visible names the control, for the dropzone or an icon-only button.',
            buttonIcon:
              'Optional icon component rendered before the text of the button variant.',
            buttonLabel:
              'Text of the button variant, defaulting to the localized "Browse files"; an empty string with an icon leaves an icon-only button.',
            disabled: 'Disables the uploader.',
            readonly:
              'Keeps the picker focusable and the file list readable while blocking adding and removing files, unlike disabled.',
            errorMsg:
              'Error message shown below the field, replacing the hint and flagging the field invalid.',
            hint: 'Helper text shown below the field, hidden while an error is showing.',
            id: 'id applied to the dropzone and label for, auto-generated when omitted.',
            labelIcon: 'Optional icon component rendered before the label text.',
            label: 'Text label rendered above the field.',
            maxFiles:
              'Maximum total number of files; files beyond the limit are rejected.',
            maxSize: 'Maximum size per file in bytes; larger files are rejected.',
            multiple: 'Allows selecting more than one file at a time.',
            progress:
              'Per-file upload progress map (0-100) keyed by File identity; omit to hide progress bars.',
            required: 'Marks the field as required.',
            optional:
              'Adds a muted "(optional)" note after the label, unless required is also set.',
            showConstraints:
              'Shows the accepted file types, size and count limits below the control; turn it off where they would crowd a compact placement.',
            showThumbnails:
              'Shows a small preview of each image in the file list, in place of its icon.',
            showFileList: 'Shows the list of selected files below the dropzone.',
            size: 'Visual size of the uploader.',
            variant:
              'Presentation of the uploader: a drag-and-drop zone, or a compact button that opens the file picker.',
            value: 'Current file list, two-way bindable via [(value)].',
            fileRemoved: "Fires when a file is removed via its row's remove button.",
            dragOverChanged:
              'Fires when a drag enters or leaves the dropzone, for a wrapper tracking its own drag styling.',
            rejected:
              'Fires when one or more files fail validation, with the reason for each rejection.',
            trackFile:
              'Returns a stable track key for a file, used internally by the file list.',
          },
          'form-field': {
            size: 'Visual size of the field; the label, control text, spacing, and messages scale with it.',
            errorMsg:
              'Error message shown below the control, replacing the hint and flagging the field invalid.',
            hint: 'Helper text shown below the control, hidden while an error is showing.',
            id: 'id seed for the label and message wiring, auto-generated when omitted.',
            labelIcon: 'Optional icon component rendered before the label text.',
            label: 'Text label rendered above the control.',
            required: 'Marks the field as required.',
            optional:
              'Adds a muted "(optional)" note after the label, unless required is also set.',
          },
          popover: {
            anchor: 'Host element or ElementRef the popover positions itself against.',
            ariaBusy:
              'Marks the popover surface busy while its content updates, such as a list waiting for results, forwarded as aria-busy.',
            ariaLabel:
              'Accessible label for the popover surface; provide one when the popover contains no visible heading.',
            ariaLabelledby:
              'Id of the element that labels the popover surface, forwarded as aria-labelledby.',
            clamp:
              'Clamps the popover inside the viewport when it would otherwise overflow.',
            closeOnEscape: 'Closes the popover when Escape is pressed.',
            closeOnOutsideClick:
              'Closes the popover when the user clicks outside both the popover and its anchor.',
            flip: 'Flips to the opposite side when the requested placement overflows the viewport.',
            matchAnchorWidth: "Sets the popover's min-width to match the anchor's width.",
            maxWidth:
              'Widest the surface may grow, as a CSS length, or anchor to cap it at the anchor element width.',
            offset: 'Gap in px between the anchor and the popover surface.',
            open: 'Whether the popover is currently open.',
            placement: 'Preferred position of the popover relative to its anchor.',
            anchorPoint:
              'Viewport point to position against instead of the anchor, such as where a context menu was requested; it keeps its offset from the anchor as the page scrolls.',
            contextMenu:
              'Makes the popover behave as a context menu: it takes focus once shown and hands it back on close, and a click on the anchor or a right-click anywhere outside it closes it.',
            openRequested:
              'Fires when a trigger such as eaContextMenuTrigger asks the popover to open, with the point to open at; the parent should mirror this into [open] and [anchorPoint].',
            role: 'ARIA role applied to the popover surface.',
            scrollBehavior:
              'How the popover responds to scroll and resize events while open: reposition, close, or ignore.',
            surfaceId:
              'DOM id for the popover surface, used by trigger elements via aria-controls.',
            trapFocus:
              'Keeps Tab and Shift+Tab cycling inside the surface while open, for dialog-style popovers.',
            closeRequested:
              'Fires when the popover requests to be closed; the parent should mirror this into [open].',
          },
          'accordion-item': {
            icon: "Icon component rendered before the label in the item's header button, sized with the item and hidden from assistive technology.",
            disabled: 'Disables this item, preventing it from being toggled.',
            id: "id applied to the item's header button and panel, auto-generated when omitted.",
            label:
              'Plain text shown in the header button. For richer content, an element projected with slot="label" takes its place, and its text then names the button.',
            value: 'Unique key that identifies this item within its parent accordion.',
          },
          breadcrumbs: {
            size: 'Visual size of the breadcrumb trail.',
            ariaLabel:
              "Accessible label for the breadcrumb nav, falling back to the active locale's translation when omitted.",
            items:
              'Array of breadcrumb entries; items with an href render as links, others as buttons, and the last is non-interactive.',
            separator: 'Visual style of the separator rendered between breadcrumb items.',
            maxItems:
              'Most items shown in the trail at once; the earliest levels after the first item move into a menu, and the first and last items always stay.',
            overflow:
              'What a trail wider than its container does: menu moves the earliest levels after the first item into a menu, as many as it takes, and brings them back as room opens up; scroll keeps every level and scrolls sideways.',
            clicked: 'Fires when a non-disabled, non-final breadcrumb is activated.',
          },
          drawer: {
            animation:
              'Slide animation as the drawer opens and closes: none (instant), linear (constant speed), or eased (an ease-out curve).',
            ariaLabel:
              'Accessible label for the drawer panel when its heading is not descriptive enough.',
            closeOnBackdrop: 'Closes the drawer when the user clicks the backdrop.',
            closeOnEscape: 'Closes the drawer when the user presses the Escape key.',
            id: 'id applied to the dialog element, auto-generated when omitted.',
            mode: 'How the drawer relates to the page: overlay floats over a dimmed, focus-trapped page, while push opens non-modally and reflows the page content aside.',
            open: 'Whether the drawer is open, two-way bindable via [(open)].',
            position: 'Edge of the viewport from which the drawer slides in.',
            pushTarget:
              'Element whose content is pushed aside in push mode, as a CSS selector or element reference; defaults to the document body.',
            showClose: 'Shows the close button in the drawer header.',
            size: 'Extent of the drawer panel along its main axis: width for side drawers, height for top and bottom drawers.',
            closed:
              'Fires when the drawer closes, whether via the close button, backdrop, or Escape.',
            opened: 'Fires once the drawer has been shown.',
          },
          'data-table': {
            remoteSort:
              'Leaves sorting to the app, for rows that come from a server: rows stay in the order given while the headers still show and report the sort. Fetch the rows on sorted.',
            resizable:
              'Lets the user resize columns from a handle at each header cell: by dragging it, by clicking it and then where the edge should go, or with the arrow keys.',
            widths:
              'Column widths in px by column key, two-way bindable via [(widths)]; empty until the user first resizes a column.',
            expanded:
              'The trackBy values of the rows whose #rowDetail template is showing, two-way bindable via [(expanded)].',
            expandOne:
              "Keeps one row's detail open at a time; opening another closes the one before.",
            ariaLabelledby:
              'Ids of the elements whose text names the component, such as a heading, used in place of ariaLabel.',
            selectable:
              'Adds a leading checkbox column for selecting rows, headed by a checkbox that selects or clears every row shown. Needs trackBy, whose values key the selection.',
            selection:
              'The trackBy values of the selected rows, two-way bindable via [(selection)]. Rows that leave data, such as those on another page, stay selected.',
            rowLabel:
              "Names a row in its selection checkbox's label, defaulting to the row's first column.",
            loading:
              'Shows placeholder rows in place of the data while it loads, and marks the table busy for assistive technology.',
            loadingRowCount: 'Number of placeholder rows shown while loading.',
            rowContextMenu:
              "Fires when a body row's context menu is requested by right-click, long press, or Shift+F10, with the row, its element, a point to open a menu at, and the event.",
            nowrap:
              'Keeps every cell on one line, so a narrow viewport scrolls the table sideways instead of wrapping its text.',
            layout:
              'Sizes columns by their content (auto), or holds each at its width whatever its cells contain (fixed), so the table keeps its shape while loading and on narrow screens.',
            rowHref:
              'Gives each row a link target, held by a real link in every cell so the browser shows and can open it, while a plain click still fires rowActivate. A row it returns null for is inert, with no link, hover highlight, focus or activation.',
            sizingRows:
              "Rows holding each column's widest content, laid out but never shown, so column widths stay put across pages and while data loads.",
            size: 'Visual size of the table; density paddings and icons scale with it.',
            clickable:
              'Marks body rows as clickable: shows a pointer cursor and emits rowActivate on click or Enter/Space.',
            rowActivate:
              'Fires with the row data when a clickable body row is activated by click or keyboard.',
            navigable:
              'Turns the table into a keyboard-navigable grid with roving focus and arrow-key cell movement.',
            bordered: 'Renders a border around every cell.',
            caption:
              'Visible caption rendered above the table; also names it for assistive technology.',
            columns:
              "Column definitions describing each field's key, label, and optional sorting or template.",
            data: 'Array of row objects to display in the table.',
            density:
              'Vertical density preset controlling the row and header cell padding.',
            hoverable: 'Highlights the row under the pointer on hover.',
            noDataText:
              "Text shown in the empty state, falling back to the active locale's translation.",
            sort: 'Current sort state (column key and direction), two-way bindable via [(sort)].',
            stickyHeader:
              'Fixes the header row to the top of the table when the content scrolls.',
            striped: 'Applies alternating background shading to odd and even rows.',
            trackBy:
              "Row property key used by Angular's change detection to identify rows efficiently.",
            sorted:
              'Fires whenever the sort column or direction changes via a header click.',
          },
          'radio-group': {
            ariaLabel:
              'Accessible label for the group when no visible label is rendered.',
            ariaLabelledby:
              'Ids of the elements whose text names the field, such as a label outside the component, forwarded to the native aria-labelledby attribute.',
            disabled: 'Disables all radio options in the group.',
            readonly:
              'Keeps the control focusable and announced while blocking changes, unlike disabled.',
            errorMsg:
              'Error message shown below the group, replacing the hint and flagging the field invalid.',
            hint: 'Helper text shown below the group, hidden while an error is showing.',
            id: 'id applied to the group element and its label for, auto-generated when omitted.',
            labelIcon: 'Optional icon component rendered before the label text.',
            label: 'Text label rendered above the group.',
            name: 'Shared name attribute applied to all radio inputs in the group, auto-generated when omitted.',
            orientation: 'Layout direction of the radio options within the group.',
            required: 'Marks the group as required.',
            optional:
              'Adds a muted "(optional)" note after the label, unless required is also set.',
            size: 'Visual size applied to all radio options in the group.',
            value: 'Currently selected value, two-way bindable via [(value)].',
            changed: 'Fires with the new value when the user selects an option.',
            select: 'Programmatically selects the option with the given value.',
          },
          segmented: {
            ariaLabel:
              'Accessible label for the control when no visible label is rendered.',
            ariaLabelledby:
              'Ids of the elements whose text names the field, such as a label outside the component, forwarded to the native aria-labelledby attribute.',
            disabled: 'Disables the segmented control.',
            readonly:
              'Keeps the control focusable and announced while blocking changes, unlike disabled.',
            errorMsg:
              'Error message shown below the field, replacing the hint and flagging the field invalid.',
            fullWidth: 'Stretches the control to fill the width of its container.',
            hint: 'Helper text shown below the field, hidden while an error is showing.',
            id: 'id applied to the control and label for, auto-generated when omitted.',
            labelIcon: 'Optional icon component rendered before the label text.',
            label: 'Text label rendered above the control.',
            options: 'Array of options rendered as toggle buttons within the control.',
            required: 'Marks the field as required.',
            optional:
              'Adds a muted "(optional)" note after the label, unless required is also set.',
            size: 'Visual size of the segmented control.',
            value: 'Currently selected option value, two-way bindable via [(value)].',
            changed: 'Fires with the new value when the user selects a different option.',
            select: 'Programmatically selects the given option.',
          },
          tree: {
            loadChildren:
              'Fires when a node with hasChildren but no children yet is expanded, so the app can fetch them.',
            multiple:
              'Lets several nodes be selected at once, in the way selectionStyle sets.',
            selectionStyle:
              'How a multiple tree is selected in: checkbox gives every node a checkbox, a branch standing for everything in it; highlight selects rows as a file manager does, with Ctrl, Cmd and Shift.',
            selectedIds:
              'Ids of the selected nodes of a multiple tree, two-way bindable via [(selectedIds)].',
            ariaLabel: 'Accessible label for the tree widget.',
            ariaLabelledby:
              'Ids of the elements whose text names the field, such as a label outside the component, forwarded to the native aria-labelledby attribute.',
            disabled: 'Disables all nodes in the tree.',
            errorMsg:
              'Error message shown below the field, replacing the hint and flagging the field invalid.',
            expandedIds:
              'Ids of currently expanded branch nodes, two-way bindable via [(expandedIds)].',
            hint: 'Helper text shown below the field, hidden while an error is showing.',
            id: 'id applied to the control and label for, auto-generated when omitted.',
            label: 'Text label rendered above the control.',
            labelIcon: 'Optional icon component rendered before the label text.',
            nodes: 'Array of tree node data objects that defines the hierarchy.',
            optional:
              'Adds a muted "(optional)" note after the label, unless required is also set.',
            readonly:
              'Keeps the control focusable and announced while blocking changes, unlike disabled.',
            required: 'Marks the field as required.',
            selectedId:
              'Id of the currently selected node, two-way bindable via [(selectedId)].',
            size: 'Visual size of the tree, scaling text and spacing proportionally.',
            nodeClick: 'Fires with the node data when the user selects a node.',
          },
          step: {
            completed: 'Marks the step as completed, updating its visual indicator.',
            disabled: 'Prevents the step from being activated.',
            errorMsg:
              'Message saying what needs fixing in the step, shown below its label and announced; while set, the step shows an error icon.',
            id: 'id applied to the step panel and its tab, auto-generated when omitted.',
            label: 'Text label shown in the step indicator.',
            optional: 'Marks the step as optional, shown as a hint below the step label.',
          },
          stepper: {
            activeStep:
              'Zero-based index of the currently active step, two-way bindable via [(activeStep)].',
            disabled: 'Disables the entire stepper and all step navigation.',
            id: 'id applied to the stepper host element, auto-generated when omitted.',
            linear:
              'Requires each non-optional step to be marked completed before the user can advance.',
            orientation:
              'Axis the steps are laid out along; stack them vertically where a row would not fit.',
            size: 'Visual size of the stepper, scaling the step indicators and labels together.',
            changed:
              'Fires with the new active step index when the user navigates to a different step.',
            canNavigateTo:
              'Returns whether the step at the given index is reachable from the current state.',
            indexOf:
              'Returns the index of the given step, or -1 if it is not registered.',
            selectStep: 'Activate the step at the given index if it is reachable.',
          },
          'transfer-list': {
            ariaLabelledby:
              'Ids of the elements whose text names the field, such as a label outside the component, forwarded to the native aria-labelledby attribute.',
            disabled: 'Disables the entire transfer list and all move controls.',
            errorMsg:
              'Error message shown below the field, replacing the hint and flagging the field invalid.',
            headingLevel:
              'Heading level used for both pane headings so they fit the surrounding document outline.',
            hint: 'Helper text shown below the field, hidden while an error is showing.',
            id: 'id applied to the control and label for, auto-generated when omitted.',
            items: 'Full pool of items available across both panes, identified by id.',
            label: 'Text label rendered above the control.',
            labelIcon: 'Optional icon component rendered before the label text.',
            optional:
              'Adds a muted "(optional)" note after the label, unless required is also set.',
            readonly:
              'Keeps the control focusable and announced while blocking changes, unlike disabled.',
            required: 'Marks the field as required.',
            selectedIds:
              'Ids of the items currently on the target (right) side, two-way bindable via [(selectedIds)].',
            size: 'Visual size of the transfer list.',
            sourceLabel:
              "Heading rendered above the source (left) pane, falling back to the active locale's default.",
            targetLabel:
              "Heading rendered above the target (right) pane, falling back to the active locale's default.",
          },
          'virtual-list': {
            itemHeight:
              'Pixel height of every row, or a typical one with variableHeight, used for rows not seen yet.',
            variableHeight:
              'Lets each row be as tall as its content; rows are measured as they come into view.',
            items:
              'Full array of data items to render; only the visible slice is mounted at any time.',
            overscan:
              'Number of extra rows rendered above and below the visible window to reduce blank edges during fast scrolling.',
            viewportHeight: 'Pixel height of the scrolling viewport.',
            scrollIndexChange:
              'Fires with the index of the first row visible at the top of the viewport whenever the user scrolls.',
            scrollToIndex:
              'Scrolls the viewport so the row at the given index appears at the top, clamped to the list bounds.',
          },
          'field-label': {
            forId:
              'id of the associated control; renders a <label for> when set, otherwise a <span>.',
            help: 'Help revealed by an info button beside the label, as plain text or a template, and announced when shown.',
            icon: 'Optional icon component rendered before the label text.',
            labelId:
              'id applied to the rendered label element so controls can reference it via aria-labelledby.',
            required: 'Shows a required indicator on the label.',
            optional:
              'Adds a muted "(optional)" note after the label, unless required is also set.',
            text: 'Label text rendered inside the label element.',
          },
          'field-messages': {
            error:
              'Error message to display; when set, the hint is hidden and the message is announced as an alert.',
            hint: 'Helper text shown below the field when no error is present.',
            id: 'Base id used to derive the aria ids for the error and hint elements.',
          },
          dialog: {
            closeRequested:
              'Fires under manualClose for every close the user asks for, leaving the dialog open.',
            manualClose:
              'Reports every close through closeRequested and leaves the dialog open until open is set false.',
            modal:
              'Shows the dialog as a modal with a backdrop; when false it floats non-modally, leaving the page behind scrollable and interactive.',
            closeDisabled:
              'Disables the built-in close button while a task is in flight; the other close routes have their own inputs.',
            ariaLabel:
              'Accessible label for the dialog when its header slot does not contain a visible title.',
            closeOnBackdrop:
              'Closes the dialog when the user clicks the backdrop area outside the panel.',
            closeOnEscape: 'Closes the dialog when the user presses Escape.',
            id: 'id applied to the native dialog element, auto-generated when omitted.',
            open: 'Whether the dialog is shown, two-way bindable via [(open)].',
            showClose: 'Shows the close button in the dialog header.',
            width: 'Width preset for the dialog panel.',
            closed:
              'Fires when the dialog closes, regardless of whether it was closed by the user or programmatically.',
            opened: 'Fires once the dialog has been shown via showModal().',
            'DialogService.open':
              'Renders a component as a dialog and returns its DialogRef, whose result settles with the value the dialog closes with, or undefined when it is dismissed. Takes input values and an injector.',
            'DialogService.confirm':
              'Asks a yes or no question in a ready-made dialog and resolves with true when it is confirmed, or false when it is cancelled or dismissed. Takes a title, a message, button labels, a danger variant and a width.',
            'DialogService.closeAll':
              'Closes every dialog in the dialogs signal, newest first, settling each result with undefined.',
          },

          'toggle-chip': {
            ariaDescribedby:
              'Id of an element describing what the chip turns on, announced along with its name.',
            ariaLabel: 'Accessible label for a chip whose content has no visible text.',
            changed: 'Fires with the new state whenever the user toggles the chip.',
            disabled: 'Disables the chip and blocks toggling.',
            icon: 'Optional icon component rendered before the label.',
            selected: 'Whether the chip is on, two-way bindable via [(selected)].',
            size: 'Visual size of the chip.',
          },
        },
        direction: 'Direction',
        knobDefaults: {
          'table-of-contents': {
            heading: 'On this page',
          },
          'sortable-list': {
            label: 'Plan for the day',
            hint: 'Put what matters most first.',
          },
          'tag-input': {
            label: 'Ingredients',
            placeholder: 'Type one and press Enter',
            hint: 'Separate several with commas.',
          },
          lightbox: {
            ariaLabel: 'Travel photos',
          },
          calendar: {
            label: 'Community events',
          },
          carousel: {
            ariaLabel: 'Weekend walks',
          },
          autocomplete: {
            label: 'Dog breed',
            placeholder: 'Start typing…',
            firstGroupLabel: 'Recently used',
            secondGroupLabel: 'Everything else',
          },
          'avatar-group': {
            ariaLabel: 'Team members',
          },
          avatar: {
            alt: 'User avatar',
          },
          button: {
            label: 'Press me',
          },
          card: {
            headerText: 'Card Title',
            bodyText:
              'This is the card body content. It can contain any text or elements.',
            footerText: 'Footer',
          },
          checkbox: {
            label: 'Accept terms and conditions',
          },
          'code-input': {
            label: 'Verification code',
          },
          'color-picker': {
            label: 'Color',
            placeholder: 'Pick a color…',
          },
          'command-palette': {
            placeholder: 'Type a command or search…',
            emptyMessage: 'No matching commands',
          },
          'date-picker': {
            label: 'Appointment date',
          },
          'date-time-picker': {
            label: 'Rehearsal',
            placeholder: 'Select date and time…',
          },
          divider: {
            label: 'OR',
          },
          dropdown: {
            label: 'Fruit',
            placeholder: 'Select a fruit…',
            firstGroupLabel: 'Recently used',
            secondGroupLabel: 'Everything else',
          },
          'empty-state': {
            title: 'No items yet',
            description: 'Get started by creating your first item.',
          },
          'file-uploader': {
            label: 'Attachments',
          },
          'form-field': {
            label: 'Email address',
            hint: 'We only use this to reach you',
          },
          input: {
            label: 'Label',
            placeholder: 'Enter text…',
          },
          menu: {
            ariaLabel: 'Actions menu',
          },
          'multi-select': {
            label: 'Fruits',
            placeholder: 'Select…',
            firstGroupLabel: 'Recently used',
            secondGroupLabel: 'Everything else',
          },
          'number-input': {
            label: 'Value',
          },
          'progress-bar': {
            label: 'Uploading files',
          },
          radio: {
            label: 'Fruit',
          },
          'range-slider': {
            label: 'Price range',
          },
          rating: {
            label: 'Rate your experience',
          },
          segmented: {
            label: 'View',
          },
          slider: {
            label: 'Volume',
          },
          spinner: {
            label: 'Loading',
          },
          stat: {
            label: 'Steps today',
            caption: 'vs yesterday',
          },
          switch: {
            label: 'Toggle me',
          },
          tag: {
            removeLabel: 'Remove tag',
          },
          textarea: {
            label: 'Message',
            placeholder: 'Enter your message…',
          },
          'time-picker': {
            label: 'Time',
            placeholder: 'Select time…',
          },
          'toggle-chip': { label: 'Dark mode' },
          tooltip: {
            eaTooltip: 'Tooltips add extra context on hover or focus',
          },
          'transfer-list': {
            label: 'Roles',
          },
          tree: {
            label: 'File tree',
          },
        },
      },
      sharedOptions: {
        fruitOptions: [
          { value: 'apple', label: 'Apple' },
          { value: 'banana', label: 'Banana' },
          { value: 'cherry', label: 'Cherry' },
          { value: 'date', label: 'Date' },
        ],
        appleDescription: 'Crisp and sweet',
        bananaDescription: 'Soft and ripe',
        viewOptions: [
          { value: 'day', label: 'Day' },
          { value: 'week', label: 'Week' },
          { value: 'month', label: 'Month' },
        ],
        themeOptions: [
          { value: 'light', label: 'Light' },
          { value: 'dark', label: 'Dark' },
        ],
        monthOptions: [
          { value: 'jan', label: 'January' },
          { value: 'feb', label: 'February' },
          { value: 'mar', label: 'March' },
          { value: 'apr', label: 'April' },
          { value: 'may', label: 'May' },
          { value: 'jun', label: 'June' },
          { value: 'jul', label: 'July' },
          { value: 'aug', label: 'August' },
          { value: 'sep', label: 'September' },
          { value: 'oct', label: 'October' },
          { value: 'nov', label: 'November' },
          { value: 'dec', label: 'December' },
        ],
        breadcrumbHome: 'Home',
        breadcrumbProducts: 'Products',
        breadcrumbElectronics: 'Electronics',
        breadcrumbComputers: 'Computers',
        breadcrumbLaptops: 'Laptops',
        breadcrumbMacBookPro: 'MacBook Pro',
        breadcrumbDashboard: 'Dashboard',
        breadcrumbSettings: 'Settings',
        typedPlaceholderHints: [
          'Tell us about your project…',
          'What would you like help with?',
          'Share a link to a design you like…',
        ],
      },
    },
  },
};
