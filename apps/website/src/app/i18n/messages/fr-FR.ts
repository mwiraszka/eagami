import type { WebMessages } from '../web-messages.types';

/* Narrow no-break space (U+202F) inserted by hand before high French
   punctuation (? ! : ; ») and after («) so the typography looks right
   without running every string through `frenchSpacing()` at render time. */

export const frFR: WebMessages = {
  common: {
    skipToContent: 'Aller au contenu principal',
    brandHome: 'Accueil Eagami',
    primaryNavLabel: 'Principale',
    themeToggleTooltip: 'Changer de thème',
    themeToggleLabel: next => `Passer en mode ${next === 'light' ? 'clair' : 'sombre'}`,
    localeMenuLabel: 'Langue',
    localeMenuTooltip: 'Changer de langue',
    activeLocale: label => `Langue actuelle : ${label}`,
    footer: {
      copyright: year => `© ${year} Eagami.`,
      allRightsReserved: 'Tous droits réservés.',
      navLabel: 'Pied de page',
      siteHeading: 'À propos',
      libraryHeading: 'Eagami UI',
      guidesHeading: 'Guides',
      integrationsHeading: 'Intégrations',
      resourcesHeading: 'Ressources',
      legalHeading: 'Mentions légales',
      homeLink: 'Accueil',
      contactLink: 'Contact',
      sourceCodeLink: 'Code source',
      npmLink: 'npm',
    },
    codeSnippet: {
      copyLabel: 'Copier dans le presse-papiers',
      label: 'Exemple de code',
    },
    copyLinkLabel: 'Obtenir le lien URL vers cette section',
  },
  home: {
    metaTitle: 'Eagami',
    metaDescription:
      'Conception web élégante, et maison d’Eagami UI : une bibliothèque de composants Angular légère et accessible.',
    hero: {
      tagline: 'conception web élégante.',
      ctaPrimary: 'Prendre contact',
      scrollHint: 'Faire défiler jusqu’aux services',
    },
    services: {
      title: 'Briques de base',
      heading: 'Des sites sur mesure, riches en fonctionnalités',
      lede: 'Chaque site est conçu et développé de zéro. Choisissez vos fonctionnalités et regardez-le prendre vie.',
      features: [
        {
          id: 'accounts',
          title: 'Comptes utilisateurs',
          hint: 'Connexion, inscription et tableau de bord admin',
        },
        {
          id: 'payments',
          title: 'Paiements',
          hint: 'Paiement en ligne et facturation récurrente',
        },
        { id: 'bookings', title: 'Réservations', hint: 'Rendez-vous et consultations' },
        {
          id: 'events',
          title: 'Agenda d’événements',
          hint: 'Dates à venir et informations pratiques',
        },
        {
          id: 'gallery',
          title: 'Galeries photo',
          hint: 'Des albums superbes sur tous les écrans',
        },
        { id: 'reviews', title: 'Avis', hint: 'Notes laissées par de vrais clients' },
        { id: 'search', title: 'Recherche', hint: 'Tout trouver sur le site' },
        {
          id: 'cms',
          title: 'Édition de contenu',
          hint: 'Modifiez vos pages sans développeur',
        },
        {
          id: 'languages',
          title: 'Multilingue',
          hint: 'Toutes les langues, détection automatique',
        },
        {
          id: 'theming',
          title: 'Thèmes',
          hint: 'Mode sombre et couleurs personnalisées',
        },
        {
          id: 'analytics',
          title: 'Statistiques',
          hint: 'Sources de trafic et événements personnalisés',
        },
        { id: 'email', title: 'E-mails', hint: 'Reçus et notifications' },
        {
          id: 'chat',
          title: 'Chat en direct',
          hint: 'Répondez aux visiteurs en temps réel',
        },
        {
          id: 'maps',
          title: 'Carte et accès',
          hint: 'Itinéraire et horaires d’ouverture',
        },
        {
          id: 'pwa',
          title: 'Application installable',
          hint: 'Sur l’écran d’accueil, même hors ligne',
        },
      ],
      showMore: 'Afficher plus',
      showFewer: 'Afficher moins',
      uiNote: {
        before: 'Tous les projets s’appuient sur',
        link: 'Eagami UI',
        after:
          ', une bibliothèque de composants développée en interne, pour un langage visuel cohérent et moderne sur tout le site.',
      },
      demo: {
        brand: 'Votre entreprise',
        nav: ['Produits', 'À propos'],
        greeting: 'Bonjour.',
        tagline: 'Bienvenue sur votre nouveau site.',
        product: 'Votre produit',
        price: '32 $',
        addToCart: 'Ajouter au panier',
        pay: 'Payer 32,00 $',
        checkoutNote: 'Paiement sécurisé par carte ou portefeuille',
        welcome: 'Bon retour, Sam',
        orders: '2 commandes en route',
        visitors: 'Visiteurs cette semaine',
        aboutLabel: 'À propos',
        aboutTitle: 'Notre histoire',
        receiptSent: 'Reçu envoyé à sam@example.com',
        install: 'Installer',
        search: 'Rechercher',
        edit: 'Modifier',
        chatGreeting: 'Bonjour ! Comment pouvons-nous vous aider ?',
        bookTitle: 'Prendre rendez-vous',
        book: 'Réserver',
        eventsTitle: 'Événements à venir',
        events: ['Portes ouvertes', 'Atelier pratique', 'Lancement estival'],
        galleryTitle: 'Galerie',
        mapTitle: 'Nous trouver',
        mapHours: 'Ouvert aujourd’hui de 9 h à 17 h',
      },
    },
    process: {
      title: 'Le parcours',
      heading: 'À vos côtés, du début à la fin',
      websiteGroup: 'Développement',
      maintenanceGroup: 'Maintenance',
      steps: [
        {
          title: 'Domaine et hébergement',
          description: 'Enregistré, configuré et à vous pour toujours.',
        },
        {
          title: 'Identité et design',
          description: 'Logo, palette et chaque mise en page.',
        },
        { title: 'Réalisation', description: 'Rapide, accessible et responsive.' },
        {
          title: 'Lancement',
          description: 'Révisions illimitées jusqu’à la mise en ligne.',
        },
        {
          title: 'Suivi continu',
          description:
            'Hébergement, mises à jour, retouches et statistiques, chaque mois.',
        },
      ],
    },
    projects: {
      title: 'Réalisations',
      heading: 'eagami en conditions réelles',
      lede: 'Des sites et applications en ligne, conçus, développés et toujours suivis par nos soins.',
      visit: domain => `Visiter ${domain}`,
      recordingLabel: project => `Enregistrement d’écran de ${project}`,
      tags: {
        stripe: 'Abonnements Stripe',
        affiliates: 'Suivi d’affiliation',
        songRecognition: 'Reconnaissance musicale',
        audioAnalysis: 'Analyse audio',
        playableChords: 'Accords jouables',
        midiExport: 'Export MIDI',
        cms: 'Éditeur de contenu',
        spreadsheetImports: 'Import de tableurs',
        gameReplays: 'Rejeu des parties',
        avatarUploads: 'Envoi d’avatars',
        events: 'Agenda d’événements',
        accounts: 'Comptes utilisateurs',
        emailAlerts: 'Alertes e-mail',
        friendRequests: 'Demandes d’ami',
        tapToCall: 'Appel en un clic',
        analytics: 'Statistiques sans cookies',
        charts: 'Graphiques interactifs',
        search: 'Recherche',
        richResults: 'Résultats enrichis',
        darkMode: 'Mode sombre',
        installable: 'Application installable',
        sectionMenus: 'Menus de section',
        ticketSales: 'Billetterie',
        qrCheckIn: 'Enregistrement par QR code',
        venueMaps: 'Plans des lieux',
        bilingual: 'Bilingue',
      },
      features: 'Features',
      stories: [
        {
          id: 'wawasocial',
          description:
            'Organise toutes sortes d’événements sociaux à Varsovie, dont des soirées célibataires, des soirées jeux de société et des rencontres pour expatriés.',
        },
        {
          id: 'chordbomb',
          description:
            'Identifie la chanson qui joue autour de vous et en déduit la progression d’accords.',
        },
        {
          id: 'londonchess',
          description:
            'Le point de ralliement du London Chess Club et des événements d’échecs à London, ON.',
        },
        {
          id: 'brewskibets',
          description: 'Un suivi des paris entre amis, qui se règlent en bières.',
        },
        {
          id: 'circaesthetics',
          description:
            'Clinique de radiologie interventionnelle esthétique située à London, ON.',
        },
      ],
    },
    contact: {
      title: 'Un projet en tête ?',
      lede: 'C’est parti !',
      success: 'Merci pour votre message. Vous aurez bientôt des nouvelles.',
      nameLabel: 'Nom',
      namePlaceholder: 'Votre nom',
      emailLabel: 'E-mail',
      emailPlaceholder: 'vous@exemple.com',
      emailInvalid: 'Veuillez saisir une adresse e-mail valide',
      messageLabel: 'Message',
      placeholderHints: [
        'Bonjour ! Je travaille sur un projet personnel et j’aurais besoin d’aide sur le frontend…',
        'Je cherche quelqu’un pour créer un site web pour notre petite entreprise…',
        'Petite question sur la bibliothèque de composants avant de me lancer…',
      ],
      submit: 'Envoyer le message',
      sentToast: 'Message envoyé',
      errorMessage:
        'Désolé, une erreur s’est produite. Merci d’écrire directement à info@eagami.com.',
    },
  },
  privacy: {
    metaTitle: 'Politique de confidentialité | Eagami',
    metaDescription: 'Ce qu’eagami.com collecte, et ce qu’il ne collecte pas.',
    title: 'Politique de confidentialité',
    lastUpdated: date => `Dernière mise à jour : ${date}`,
    languageNote:
      'Cette politique n’est tenue à jour qu’en anglais. Toute version traduite est fournie à titre indicatif.',
  },
  terms: {
    metaTitle: 'Conditions d’utilisation | Eagami',
    metaDescription:
      'Conditions d’utilisation d’eagami.com et de la bibliothèque de composants Eagami UI.',
    title: 'Conditions d’utilisation',
    lastUpdated: date => `Dernière mise à jour : ${date}`,
    languageNote:
      'Ces conditions ne sont tenues à jour qu’en anglais. Toute version traduite est fournie à titre indicatif.',
  },
  notFound: {
    metaTitle: 'Page introuvable | Eagami',
    metaDescription: 'Page introuvable.',
    eyebrow: '404',
    title: 'Page introuvable',
    lede: 'La page que vous cherchiez n’existe pas ou a été déplacée.',
    cta: 'Retour à l’accueil',
  },
  ui: {
    changelog: {
      title: 'Journal des modifications',
      metaTitle: 'Journal des modifications | Eagami UI',
      metaDescription:
        'Historique des versions de la bibliothèque de composants Angular Eagami UI.',
      lede: (pkg, version, history) =>
        `Vous trouverez ci-dessous tous les changements notables de la bibliothèque ${pkg} depuis la version ${version}. Pour l’historique complet, voir ${history}.`,
      historyInline: 'CHANGELOG.md sur GitHub',
      migrationGuide: 'Guide de migration',
    },
    shell: {
      changelog: 'Journal des modifications',
      sidebarLabel: 'Barre latérale de documentation',
      menu: 'Menu de documentation',
      navLabel: 'Documentation',
      overview: 'Aperçu',
      setup: 'Installation',
      designTokens: 'Tokens de design',
      themeBuilder: 'Générateur de thème',
      icons: 'Icônes',
      i18n: 'Internationalisation',
      accessibility: 'Accessibilité',
      components: 'Composants',
    },
    index: {
      metaTitle: 'Eagami UI',
      metaDescription:
        'Bibliothèque de composants Angular légère et accessible, construite sur des propriétés CSS personnalisées.',
      title: 'Aperçu',
      ledeBefore: 'est une bibliothèque de composants Angular légère et accessible.',
      ledeAfter:
        'Valeurs par défaut sensées prêtes à l’emploi, avec un design entièrement personnalisable pour s’adapter à toute marque.',
      principlesHeading: 'Principes de conception',
      principles: [
        {
          title: 'Accessible',
          body: 'Navigation au clavier, gestion du focus, prise en charge des lecteurs d’écran et respect des mouvements réduits sont intégrés à chaque composant.',
        },
        {
          title: 'Léger',
          body: 'Chaque composant s’importe indépendamment et le bundle ne livre que ce que vous utilisez.',
        },
        {
          title: 'Thémable',
          body: 'Entièrement personnalisable via les tokens de design, tout en conservant une apparence cohérente sur chaque page. Les variantes claire et sombre sont livrées ensemble et suivent par défaut la préférence système de l’utilisateur.',
        },
        {
          title: 'Localisé',
          body: 'Les textes intégrés des composants sont disponibles dans toutes les langues prises en charge.',
        },
        {
          title: 'Moderne',
          body: 'Mise à jour régulière avec les dernières fonctionnalités d’Angular et les standards web modernes.',
        },
        {
          title: 'Sans verrouillage',
          body: 'Chaque composant est du simple Angular et CSS, sans dépendance propriétaire : la source peut être lue, copiée ou modifiée comme tout autre code de votre projet.',
        },
      ],
      showcase: {
        button: 'Cliquez-moi',
        toggle: 'Basculez-moi',
        tick: 'Cochez-moi',
        tag: 'Étiquette',
        badge: 'Badge',
        tooltip: 'Informations supplémentaires affichées dans une infobulle',
        exploreMore: '...explorer plus de composants',
        list: 'Liste',
        grid: 'Grille',
        table: 'Tableau',
        radioThis: 'Ceci',
        radioThat: 'Cela',
        option1: 'Option 1',
        option2: 'Option 2',
        option3: 'Option 3',
        toastButton: 'Bouton pressé',
        toastToggleOn: 'Interrupteur activé',
        toastToggleOff: 'Interrupteur désactivé',
        toastTickOn: 'Case cochée',
        toastTickOff: 'Case décochée',
        ariaView: 'Vue de démonstration',
        ariaSlider: 'Curseur de démonstration',
        ariaRating: 'Note de démonstration',
        ariaLayout: 'Disposition de démonstration',
        ariaColor: 'Couleur de démonstration',
        ariaSelect: 'Sélection de démonstration',
        ariaDate: 'Date de démonstration',
        ariaMultiSelect: 'Sélection multiple de démonstration',
        msMusic: 'Musique',
        msTravel: 'Voyages',
        msFood: 'Nourriture',
      },
      theme: {
        heading: 'Personnalisez-le',
        ledeBefore: 'Les',
        ledeLink: 'tokens de design',
        ledeAfter:
          ' sont ce qui donne à chaque projet Eagami une personnalité distincte : couleurs, polices, espacements, coins, ombres et mouvements personnalisables, le tout appliqué au site ou à l’application entière. Modifiez-en quelques-uns ci-dessous pour voir comment ils influencent les composants.',
        brandColor: 'Couleur de marque',
        radius: 'Rayon des coins',
        font: 'Police',
        fontDefault: '(par défaut)',
        reset: 'Réinitialiser',
      },
      comparison: {
        heading: 'En comparaison',
        lede: 'Les choix qui façonnent le travail quotidien avec une bibliothèque de composants Angular, côte à côte.',
        featureColumn: 'Fonctionnalité',
        rows: [
          {
            feature: 'Modèle de style',
            eagami: 'Propriétés personnalisées CSS',
            material: 'Sass et tokens Material 3',
            primeng: 'Tokens de design et presets de thème',
            spartan: 'Tailwind CSS, copié dans votre application',
          },
          {
            feature: 'Traductions intégrées',
            eagami: '15 langues, commutables à l’exécution',
            material: 'À fournir vous-même',
            primeng: 'À fournir vous-même',
            spartan: 'À fournir vous-même',
          },
          {
            feature: 'Nécessite un framework CSS',
            eagami: 'Non',
            material: 'Non',
            primeng: 'Non',
            spartan: 'Tailwind CSS',
          },
          {
            feature: 'Dépendances au-delà d’Angular',
            eagami: 'Aucune',
            material: 'Angular CDK',
            primeng: 'Angular CDK et paquets PrimeUIX',
            spartan: 'Angular CDK, Tailwind CSS et paquets utilitaires',
          },
        ],
      },
    },
    setup: {
      metaTitle: 'Installation | Eagami UI',
      metaDescription:
        'Installer @eagami/ui, brancher la feuille de style globale et les polices, et recharger les onglets restés ouverts pendant un déploiement.',
      title: 'Installation',
      ngAddLabel: 'Tout installer et configurer avec une seule commande :',
      manualLabel: 'Ou configurer manuellement :',
      installLabel: 'Installer le paquet :',
      or: 'ou',
      stylesheetLabel: {
        before: 'Ajouter la feuille de style globale dans',
        after: ' :',
      },
      fontsLabel: {
        before: 'Charger les polices dans',
        after: ' :',
      },
      reloadLabel: {
        before:
          'Enregistrer le rechargement des onglets restés ouverts pendant un déploiement dans',
        after: ' :',
      },
      firstComponentHeading: 'Votre premier composant',
      formsHeading: 'Formulaires',
      formsBody:
        'Les composants de formulaire fonctionnent avec les formulaires à signaux, réactifs et pilotés par template. Dans un formulaire à signaux, la marque de champ obligatoire, l’état désactivé, les limites et les messages d’erreur suivent le champ.',
    },
    integrations: {
      heading: 'Au-delà d’Angular',
      intro:
        'Les tokens de design d’Eagami sont indépendants du framework. Copier un guide d’intégration autonome dans un projet non Angular, ou consommer directement l’export de tokens lisible par machine.',
      reactLink: 'Guide d’intégration React',
      flutterLink: 'Guide d’intégration Flutter',
      tokensLink: 'Tokens de design en JSON',
    },
    themeBuilder: {
      metaTitle: 'Générateur de thème | Eagami UI',
      metaDescription:
        'Générez une palette vérifiée WCAG pour les modes clair et sombre à partir des couleurs de votre marque, puis copiez la configuration du fournisseur ou le CSS.',
      title: 'Générateur de thème',
      lede: 'Choisissez les couleurs de votre marque et Eagami UI en dérive une échelle complète 50–900 dans l’espace OKLCH, en vérifie le contraste WCAG en mode clair et sombre, et vous fournit la configuration <code>provideEagamiUi()</code> prête à l’emploi.',
      primaryLabel: 'Couleur primaire',
      secondaryLabel: 'Couleur secondaire',
      focusLabel: 'Couleur du focus',
      focusHint:
        'Facultatif. Laissez vide pour afficher le focus dans la couleur primaire.',
      contrastPass: 'Respecte le contraste WCAG 2.2 AA en mode clair et sombre',
      contrastFailIntro:
        'Certaines associations n’atteignent pas le seuil de contraste WCAG AA :',
      previewHeading: 'Aperçu',
      previewButton: 'Commencer',
      previewSwitch: 'Notifications',
      previewTimeline1: 'Compte',
      previewTimeline2: 'Profil',
      previewTimeline3: 'Terminé',
      previewNavOverview: 'Aperçu',
      previewNavEvents: 'Événements',
      previewNavMembers: 'Membres',
      previewTitle: 'Bon retour',
      previewBody: 'Voici comment votre communauté a grandi cette semaine.',
      previewLink: 'Voir tous les rapports',
      previewChartTitle: 'Nouveaux membres',
      previewSeriesThisWeek: 'Cette semaine',
      previewSeriesLastWeek: 'Semaine dernière',
      previewDateLabel: 'Prochaine rencontre',
      previewTimelineTitle: 'Premiers pas',
      exportHeading: 'Exporter',
      exportConfigLabel: 'Configuration Angular',
      exportCssLabel: 'Variables CSS',
    },
    tokens: {
      metaTitle: 'Tokens de design | Eagami UI',
      metaDescription:
        'Propriétés CSS personnalisées pour les couleurs, la typographie, l’espacement, l’élévation, la forme et le mouvement.',
      title: 'Tokens de design',
      lede: 'Les tokens de design sont les propriétés CSS personnalisées qui pilotent chaque composant de la bibliothèque : couleurs, typographie, espacement, élévation, forme et mouvement. Référencez ces tokens dans vos propres styles via <code>var(--token-name)</code> pour conserver une cohérence visuelle sur toute l’application.',
      sections: {
        theming: 'Thèmes',
        palette: 'Palette de marque',
        colors: 'Couleurs',
        typography: 'Typographie',
        spacing: 'Espacement',
        elevation: 'Élévation',
        shape: 'Forme',
        motion: 'Mouvement',
      },
      themingRootBefore:
        'Chaque token de design Eagami peut être remplacé, de sorte que la bibliothèque s’adapte à n’importe quelle marque. Remplacez n’importe quel token sur <code>:root</code> pour rethémer toute la bibliothèque :',
      themingScopedBefore:
        'Ou limitez les remplacements à des composants individuels là où c’est utile :',
      paletteIntro:
        'Passez un seul hex de marque à <code>provideEagamiUi()</code> et la bibliothèque dérive une échelle complète de dix nuances (50 à 900) dans l’espace <a href="https://www.w3.org/TR/css-color-4/#ok-lab" target="_blank" rel="noopener noreferrer"><span>OKLCH</span></a>, en conservant la teinte et le chroma stables tout en faisant varier la luminance. Les nuances dérivées alimentent chaque token <code>--color-brand-*</code> en mode clair comme en mode sombre :',
      paletteOverrides:
        'Épinglez des nuances précises ou remappez la nuance dérivée qui sous-tend chaque rôle sémantique :',
      paletteFocus:
        'Les anneaux de focus suivent la couleur primaire. Si la teinte de la marque évoque une erreur ou un avertissement, donnez au focus sa propre couleur :',
      paletteContrast:
        'Chaque appariement de rôle de marque (texte sur surface, surface sur fond) est vérifié face à <a href="https://www.w3.org/TR/WCAG22/" target="_blank" rel="noopener noreferrer"><span>WCAG 2.2 Level AA</span></a> au démarrage. Une combinaison non conforme lève une erreur avant le chargement de l’application, de sorte qu’un défaut de contraste dans la couleur de marque est repéré au boot plutôt qu’en production.',
      paletteBuilderIntro: 'Composez et prévisualisez votre palette visuellement dans le',
      paletteBuilderLink: 'générateur de thème',
      elevationDrop: 'Ombres portées',
      elevationRelief: 'Relief et creux',
      elevationReliefBefore:
        '<code>--shadow-bevel</code> associe un reflet intérieur (haut) à une ombre intérieure (bas) pour les surfaces qui doivent paraître surélevées. <code>--shadow-well</code> inverse l’éclairage pour un effet en creux. Combinez avec <code>--shadow-*</code> pour ajouter une ombre portée : <code>box-shadow: var(--shadow-bevel), var(--shadow-sm);</code>',
      colorsPrimary: 'Primaire',
      colorsSecondary: 'Secondaire',
      colorsNeutral: 'Neutre',
      colorsSemantic: 'Sémantique',
      typographyFamilies: 'Familles',
      typographySizes: 'Tailles',
      typographyWeights: 'Graisses',
      typographyComposites: 'Styles composites',
      typographyCompositesBefore:
        'Les tokens composites regroupent une taille, une graisse, une hauteur de ligne (et parfois une famille) pour un rôle précis. <code>--text-section-heading-*</code> est le premier composite qui fixe une famille ; utilisez-le pour les titres <code>&lt;h2&gt;</code> de sous-section sur les pages de docs et marketing.',
      typographySectionHeadingSample: 'Titre de section voix de marque',
      motionSimulate: 'Simuler',
      motionDurations: 'Durées',
      motionEasings: 'Courbes',
      integrationsIntro:
        'Tous les tokens de design ci-dessus sont indépendants du framework. Pour les projets non Angular, il suffit de transmettre un guide d’intégration autonome à votre agent IA, ou de le laisser consommer directement l’export de tokens lisible par machine.',
    },
    icons: {
      metaTitle: 'Icônes | Eagami UI',
      metaDescription: 'Jeu d’icônes intégré à @eagami/ui.',
      title: 'Icônes',
      lede: 'Composants Angular autonomes qui héritent de leur couleur et s’adaptent à <code>font-size</code>, pour un rendu à toute taille. La plupart sont dérivées de <a href="https://feathericons.com/" target="_blank" rel="noopener noreferrer"><span>Feather Icons</span></a> de <a href="https://github.com/colebemis" target="_blank" rel="noopener noreferrer"><span>Cole Bemis</span></a> sous la <a href="https://github.com/feathericons/feather/blob/master/LICENSE" target="_blank" rel="noopener noreferrer"><span>licence MIT</span></a> ; les autres sont des icônes originales d’Eagami UI. Les icônes Feather peuvent aussi être dessinées avec des traits plus fins ou plus épais. Cliquez sur une icône pour copier son sélecteur.',
      filterLabel: 'Filtrer les icônes',
      filterPlaceholder: 'Rechercher des icônes',
      filterClearLabel: 'Effacer la recherche',
      categoryFeather: 'Feather',
      categoryEagami: 'Eagami UI',
      categoryBrand: 'Marque',
      countAll: count => `${count} icônes`,
      countFiltered: (shown, total) => `${shown} icônes sur ${total}`,
      noResults: 'Aucune icône ne correspond à votre recherche',
      brandTitle: 'Icônes de marques',
      brandIntro:
        'Les icônes de marques ci-dessous représentent des marques tierces et sont fournies uniquement pour un usage nominatif, c’est-à-dire pour identifier la marque qu’elles représentent dans une interface (un bouton « Se connecter avec Google », un lien « Partager sur Facebook », etc.). Elles ne sont pas concédées sous licence pour un usage décoratif général. Les consommateurs sont responsables du respect des directives de chaque marque :',
      brandLinks: {
        brandAssets: 'Éléments de marque',
        brandCenter: 'Centre de marque',
        brandGuidelines: 'Charte de marque',
        brandResources: 'Ressources de marque',
        brandToolkit: 'Boîte à outils de marque',
        brandingGuidelines: 'Charte graphique',
        cncfBrandGuidelines: 'Charte de marque de la CNCF',
        designGuidelines: 'Directives de design',
        logoAndBrandAssets: 'Logo et éléments de marque',
        logoAndUsage: 'Logo et utilisation',
        logoCenter: 'Centre des logos',
        logosAndGraphics: 'Logos et graphismes',
        logosAndUsage: 'Logos et utilisation',
        logosAndUsagePolicy: "Politique d'utilisation des logos",
        mediaKit: 'Kit média',
        mediaResources: 'Ressources médias',
        pressKit: 'Kit presse',
        signInBrandingGuidelines: 'Charte graphique de connexion',
        trademarkAndBrandGuidelines: 'Directives relatives aux marques',
        website: 'Site web',
      },
    },
    i18n: {
      metaTitle: 'Internationalisation | Eagami UI',
      metaDescription:
        'Textes intégrés des composants en 15 langues, avec changement à l’exécution et remplacements chaîne par chaîne.',
      title: 'Internationalisation',
      lede: 'Toutes les chaînes intégrées (labels ARIA, espaces réservés, états vides, contrôles du sélecteur de date) sont livrées dans 15 langues. Définissez-en une pour toute l’application, changez-en à l’exécution ou remplacez des chaînes individuelles.',
      supportedHeading: 'Langues prises en charge',
      quickSetupHeading: 'Mise en place rapide',
      quickSetupBefore:
        'Ajoutez <code>provideEagamiUi()</code> à votre configuration d’application et enregistrez les langues que vous utilisez via <code>locales</code>. L’anglais est toujours inclus, et seules les langues que vous enregistrez sont ajoutées à votre bundle.',
      lazyHeading: 'Chargement différé',
      lazyBefore:
        'Enregistrez <code>localeLoaders</code> au lieu de <code>locales</code> : une langue est téléchargée à sa première activation et reste hors du bundle initial. Faites pointer chaque loader vers un module qui réexporte un seul paquet de langue, et préchargez avec <code>loadLocale()</code> pour un changement instantané.',
      liveDemoHeading: 'Démo en direct',
      liveDemoIntro:
        'Choisissez une langue et observez les composants ci-dessous reprendre les chaînes et le formatage des dates correspondants.',
      runtimeSwitchHeading: 'Changement à l’exécution',
      runtimeSwitchBefore:
        'Injectez <code>EagamiI18nService</code> et appelez <code>setLocale()</code>. La langue active est un signal : chaque composant se re-rend avec les nouvelles chaînes sans actualisation.',
      perStringHeading: 'Remplacements chaîne par chaîne',
      perStringBefore:
        'Transmettez un objet <code>messages</code> avec la langue pour remplacer des chaînes individuelles. Tout ce que vous omettez retombe sur les valeurs par défaut de la langue.',
      perStringAfter:
        'La plupart des composants exposent aussi des entrées de message individuelles (par ex. <code>placeholder</code> sur <code>&lt;ea-dropdown&gt;</code>) pour des remplacements ponctuels sur place.',
      frenchSpacingHeading: 'Aide à l’espacement français',
      frenchSpacingBody:
        'La typographie française attend une espace fine insécable avant <code>? ! : ; »</code> et après <code>«</code>. L’assistant <code>frenchSpacing()</code> exporté convertit les espaces ordinaires dans vos propres chaînes françaises (la bibliothèque gère ses messages français intégrés en interne).',
      demoLocaleLabel: 'Langue',
      demoDirectionLabel: 'Direction',
    },
    accessibility: {
      metaTitle: 'Accessibilité | Eagami UI',
      metaDescription:
        'Conformité WCAG 2.2 AA, prise en charge complète du clavier et composants adaptés aux lecteurs d’écran, le tout vérifié à chaque version.',
      title: 'Accessibilité',
      lede: 'Chaque composant est construit selon les principaux standards d’accessibilité du web : sémantique correcte, prise en charge complète du clavier, gestion du focus et annonces aux lecteurs d’écran fonctionnent d’emblée.',
      conformanceHeading: 'Conformité',
      conformanceBody:
        'La bibliothèque se conforme à <a href="https://www.w3.org/TR/WCAG22/" target="_blank" rel="noopener">WCAG 2.2 Level AA</a>, le standard que la plupart des organisations sont tenues de respecter, et suit les pratiques de conception officielles du W3C pour chaque type de contrôle, des modales et des menus aux curseurs et aux sélecteurs de date. Les annonces aux lecteurs d’écran sont fournies dans toutes les langues prises en charge, de sorte que les technologies d’assistance parlent toujours la langue de l’utilisateur.',
      builtInHeading: 'Accessibilité intégrée',
      builtInItems: [
        {
          title: 'Sémantique',
          body: 'Des éléments natifs lorsque c’est possible, des rôles, états et propriétés ARIA explicites sinon. Les états comme expanded, selected, checked, invalid et busy sont toujours exposés programmatiquement, jamais par le seul style.',
        },
        {
          title: 'Prise en charge du clavier',
          body: 'Motifs clavier APG complets : roving tabindex, navigation aux touches fléchées, Début et Fin, Échap pour fermer, Entrée ou Espace pour activer, avec une gestion des flèches adaptée au RTL.',
        },
        {
          title: 'Gestion du focus',
          body: 'Les modales et les sélecteurs piègent le focus tant qu’ils sont ouverts et le rendent au déclencheur à la fermeture. Les indicateurs de focus sont toujours visibles et jamais supprimés.',
        },
        {
          title: 'Annonces aux lecteurs d’écran',
          body: 'Les toasts, les alertes, les erreurs de validation et les changements d’état asynchrones sont annoncés via des régions live avec le niveau de politesse approprié.',
        },
        {
          title: 'Mouvements réduits',
          body: 'Les animations respectent partout la requête média prefers-reduced-motion.',
        },
        {
          title: 'Contraste',
          body: 'Les thèmes clair et sombre par défaut respectent les exigences de contraste WCAG, et les outils de thématisation signalent les combinaisons qui passent sous le niveau AA.',
        },
      ],
      labelsHeading: 'Noms accessibles',
      labelsBefore:
        'Les composants qui affichent du texte se nomment eux-mêmes. Tout élément graphique ou constitué d’une seule icône expose une entrée <code>aria-label</code> (avec des valeurs par défaut localisées pour les contrôles intégrés comme les boutons d’effacement, de fermeture et de masquage), et les champs de formulaire relient automatiquement <code>label</code>, indices et messages d’erreur au contrôle via <code>aria-describedby</code>.',
      labelsAfter:
        'Fournissez un <code>label</code> ou un <code>aria-label</code> pour les contrôles sans texte visible et le composant s’occupe du reste : noms, indices et messages d’erreur restent reliés automatiquement.',
      testingHeading: 'Vérifié à chaque version',
      testingBody:
        'Chaque composant est vérifié selon les règles d’accessibilité du secteur à chaque modification, et une version n’est publiée que lorsque toutes les vérifications passent, de sorte que l’accessibilité que vous voyez ici se maintient à mesure que la bibliothèque évolue.',
    },
    component: {
      metaTitle: name => `Composant ${name} | Eagami UI`,
      metaDescription: name =>
        `Composant Angular ${name} : démo en direct, référence API et thématisation avec des variables CSS.`,
      names: {
        accordion: 'Accordéon',
        alert: 'Alerte',
        autocomplete: 'Saisie semi-automatique',
        avatar: 'Avatar',
        'avatar-editor': 'Éditeur d’avatar',
        'avatar-group': 'Groupe d’avatars',
        badge: 'Badge',
        'bar-chart': 'Graphique à barres',
        breadcrumbs: 'Fil d’Ariane',
        button: 'Bouton',
        calendar: 'Calendrier',
        'candlestick-chart': 'Graphique en chandeliers',
        card: 'Carte',
        carousel: 'Carrousel',
        checkbox: 'Case à cocher',
        'code-input': 'Saisie de code',
        'color-picker': 'Sélecteur de couleur',
        'command-palette': 'Palette de commandes',
        'copy-button': 'Bouton de copie',
        'data-table': 'Tableau de données',
        'date-picker': 'Sélecteur de date',
        'date-time-picker': 'Sélecteur de date et d’heure',
        dialog: 'Boîte de dialogue',
        divider: 'Séparateur',
        drawer: 'Tiroir',
        dropdown: 'Liste déroulante',
        'eagami-wordmark': 'Logotype Eagami',
        'empty-state': 'État vide',
        'file-uploader': 'Téléversement de fichiers',
        'form-field': 'Champ de formulaire',
        gauge: 'Jauge',
        heatmap: 'Carte de chaleur',
        input: 'Champ de saisie',
        lightbox: 'Visionneuse',
        'line-chart': 'Graphique linéaire',
        menu: 'Menu',
        'multi-select': 'Sélection multiple',
        'number-input': 'Saisie numérique',
        paginator: 'Pagination',
        'pie-chart': 'Graphique circulaire',
        popover: 'Popover',
        'progress-bar': 'Barre de progression',
        radio: 'Bouton radio',
        'range-slider': 'Curseur de plage',
        rating: 'Notation',
        'scatter-chart': 'Nuage de points',
        segmented: 'Contrôle segmenté',
        skeleton: 'Squelette',
        slider: 'Curseur',
        'sortable-list': 'Liste ordonnable',
        sparkline: 'Sparkline',
        spinner: 'Indicateur de chargement',
        splitter: 'Séparateur de volets',
        stat: 'Statistique',
        stepper: 'Étapes',
        switch: 'Interrupteur',
        'table-of-contents': 'Table des matières',
        tabs: 'Onglets',
        tag: 'Étiquette',
        'tag-input': 'Champ d’étiquettes',
        textarea: 'Zone de texte',
        'time-picker': 'Sélecteur d’heure',
        timeline: 'Chronologie',
        toast: 'Notification toast',
        'toggle-chip': 'Puce à bascule',
        tooltip: 'Info-bulle',
        'transfer-list': 'Liste de transfert',
        tree: 'Arborescence',
        treemap: 'Treemap',
        'virtual-list': 'Liste virtuelle',
        'waterfall-chart': 'Graphique en cascade',
      },
      demoHeading: 'Démo',
      notFoundTitle: 'Composant introuvable',
      notFoundBody: 'Choisissez un composant dans la barre latérale, ou',
      notFoundLink: 'revenez à l’introduction',
      sectionHeadings: {
        basic: 'de base',
        variants: 'variantes',
        sizes: 'tailles',
        states: 'états',
        disabled: 'désactivé',
        dismissible: 'fermable',
        clearable: 'effaçable',
        hintAndError: 'indice et erreur',
        withHint: 'avec indice',
        withError: 'avec erreur',
        withLabel: 'avec libellé',
        withIcons: 'avec icônes',
        withFooter: 'avec pied',
        withPaginator: 'avec paginateur',
        withDisabledItem: 'avec élément désactivé',
        withDisabledTab: 'avec onglet désactivé',
        required: 'requis',
        requiredWithHint: 'requis avec indice',
        horizontal: 'horizontal',
        vertical: 'vertical',
        single: 'unique',
        multi: 'multiple',
        circle: 'cercle',
        square: 'carré',
        shapes: 'formes',
        shapesAndFallbacks: 'formes et secours',
        chevronSeparator: 'séparateur chevron',
        slashSeparator: 'séparateur barre oblique',
        twoLevels: 'deux niveaux',
        fourDigitPin: 'code PIN à 4 chiffres',
        defaultHeading: 'par défaut',
        stripedAndBordered: 'rayé et bordé',
        compactDensity: 'densité compacte',
        tinyList: 'petite liste',
        stickyHeader: 'en-tête fixe',
        emptyState: 'état vide',
        formatVariants: 'variantes de format',
        minMax: 'min et max',
        positions: 'positions',
        trigger: 'déclencheur',
        alignLeft: 'aligné à gauche',
        alignCenter: 'aligné au centre',
        manyPages: 'plusieurs pages',
        minimal: 'minimal',
        indeterminate: 'indéterminé',
        noResize: 'non redimensionnable',
        resizing: 'redimensionnement',
        disabledAndReadonly: 'désactivé et lecture seule',
        password: 'mot de passe',
        autocompleteSection: 'autocomplétion',
        twoOptions: 'deux options',
        fullWidth: 'pleine largeur',
        minLengthMaxResults: 'longueur min. et résultats max.',
        removable: 'amovible',
        minMaxLabels: 'libellés min/max',
        underline: 'souligné',
        filled: 'rempli',
        rect: 'rectangle',
        inlineLayout: 'disposition en ligne',
        noResults: 'aucun résultat',
        titleOnly: 'titre seul',
        iconTrigger: 'déclencheur icône',
        placements: 'positions',
        canvasSizes: 'tailles de canevas',
        cappedChipCount: 'nombre de chips plafonné',
        customIcon: 'icône personnalisée',
        customIconAndColor: 'icône et couleur personnalisées',
        customLabel: 'libellé personnalisé',
        halfSteps: 'demi-étapes',
        customSize: 'taille personnalisée',
        linearFlow: 'flux linéaire',
        manyLevels: 'plusieurs niveaux',
        notAnimated: 'sans animation',
        numberOfStars: 'nombre d’étoiles',
        minimumOne: 'minimum 1 étoile',
        outputFormats: 'formats de sortie',
        quarterHourSteps: 'pas d’un quart d’heure',
        readonly: 'lecture seule',
        singleFile: 'fichier unique',
        stepped: 'incréments',
        sundayStart: 'semaine commençant le dimanche',
        twelveHourFormat: 'format 12 heures',
        twoActions: 'deux actions',
        withCompletedSteps: 'avec étapes terminées',
        withConstraints: 'avec contraintes',
        withInitialValue: 'avec valeur initiale',
        withMaxlength: 'avec longueur maximale',
        withMaxHeight: 'avec hauteur maximale',
        withMinMaxLabels: 'avec libellés min/max',
        withOptionalStep: 'avec étape optionnelle',
        withSeconds: 'avec secondes',
        withSelection: 'avec sélection',
        withoutAlpha: 'sans alpha',
        withoutSearch: 'sans recherche',
        withoutSelectAll: 'sans tout sélectionner',
        wrapping: 'retour à la ligne',
      },
      common: {
        small: 'Petit',
        medium: 'Moyen',
        large: 'Grand',
        cancel: 'Annuler',
        save: 'Enregistrer',
        close: 'Fermer',
        confirm: 'Confirmer',
        rightClickHere: 'Faites un clic droit ici',
        disabled: 'Désactivé',
        defaultLabel: 'Par défaut',
        successLabel: 'Succès',
        warningLabel: 'Avertissement',
        errorLabel: 'Erreur',
        infoLabel: 'Info',
        heading: 'Titre',
        content: 'Contenu',
        icon: 'Icône',
        time: 'Heure',
        current: 'Actuel',
        emphasized: 'Mis en évidence',
        shortcut: 'Raccourci',
        group: 'Groupe',
        optionLabel: 'Libellé de l’option',
        segmentText: 'Texte du segment',
        addItem: 'Ajouter un élément',
        deleteItem: 'Supprimer l’élément',
        addOption: 'Ajouter une option',
        deleteOption: 'Supprimer l’option',
        addCommand: 'Ajouter une commande',
        deleteCommand: 'Supprimer la commande',
        addSegment: 'Ajouter un segment',
        deleteSegment: 'Supprimer le segment',
        description: 'Description',
        label: 'Libellé',
        addRow: 'Ajouter une ligne',
        deleteRow: 'Supprimer la ligne',
        addColumn: 'Ajouter une colonne',
        deleteColumn: 'Supprimer la colonne',
        addSeries: 'Ajouter une série',
        deleteSeries: 'Supprimer la série',
        columnLabel: 'Libellé de colonne',
        rowLabel: 'Libellé de ligne',
        link: 'Lien',
        completed: 'Terminé',
        count: 'Compteur',
        errorMsg: 'Message d’erreur',
        sortable: 'Triable',
        newItem: 'Nouvel élément',
        addInside: 'Ajouter un élément à l’intérieur',
        series: 'Séries',
        seriesName: 'Nom de la série',
        data: 'Données',
        typedHint: 'Suggestion de saisie',
        value: 'Valeur',
        variant: 'Variante',
        optional: 'Facultatif',
        alignment: 'Alignement',
        initials: 'Initiales',
        altText: 'Texte alternatif',
        imageSource: 'Source de l’image',
        saveAs: format => `Enregistrer en ${format}`,
      },
      demos: {
        splitter: {
          foldersLabel: 'Dossiers',
          messagesLabel: 'Messages',
          readingLabel: 'Lecture',
          foldersText: 'Réception, brouillons et envoyés',
          messagesText: 'Pique-nique dimanche',
          readingText:
            'On se retrouve au bord du lac à midi ? J’apporte le pain et le fromage.',
          minField: 'Taille minimale (%)',
          collapsibleField: 'Refermable',
        },
        tableOfContents: {
          article: 'Un week-end sur l’île',
          travel: 'S’y rendre',
          ferry: 'En ferry',
          bicycle: 'À vélo',
          sights: 'À voir',
          food: 'Où manger',
          paragraph:
            'Le premier ferry part à huit heures et la traversée dure une heure, avec des mouettes tout du long. Prenez un pull, car il y a plus de vent qu’il n’y paraît, et de quoi lire.',
          levelField: 'Niveau',
        },
        sortableList: {
          plants: 'Arroser les plantes',
          dog: 'Promener le chien',
          breakfast: 'Préparer le petit-déjeuner',
          letters: 'Répondre au courrier',
          chapter: 'Lire un chapitre',
        },
        tree: { onDemand: 'Chargement à la demande' },
        tagInput: {
          tomatoes: 'Tomates',
          basil: 'Basilic',
          garlic: 'Ail',
          mozzarella: 'Mozzarella',
          oliveOil: 'Huile d’olive',
          oregano: 'Origan',
          suggestions: 'Suggestions',
          tooShort: (tag, min) => `${tag} compte moins de ${min} caractères`,
        },
        lightbox: {
          thumbnailField: 'Source de la miniature',
          captionField: 'Légende',
          lighthouseAlt: 'Un phare en pierre sous un ciel nuageux',
          shedAlt: 'Un vélo vert appuyé contre une cabane en bois',
          raspberriesAlt: 'Des framboises sur un rebord en bois',
          villageAlt: 'Des maisons blanches sur une colline au-dessus de la mer',
          blossomAlt: 'Des fleurs roses sur une branche',
          harvestAlt: 'Un tracteur tire des bottes de foin dans un champ',
          lighthouseCaption: 'Phare',
          shedCaption: 'Cabane de jardin',
          raspberriesCaption: 'Framboises',
          villageCaption: 'Village de l’île',
          blossomCaption: 'Fleurs de printemps',
          harvestCaption: 'Récolte',
        },
        calendar: {
          marksLabel: 'Jours marqués',
          dateLabel: 'Date',
          bookClub: 'Club de lecture',
          market: 'Marché des producteurs',
          openMic: 'Scène ouverte',
        },
        carousel: {
          lakeTitle: 'Vue sur le lac',
          lakeText: 'Une eau calme et un long sentier plat sur la rive.',
          riverTitle: 'Méandre de la rivière',
          riverText: 'Suivez l’eau sous les arbres.',
          ridgeTitle: 'Crête de la montagne',
          ridgeText: 'Une montée raide avec toute la vallée en contrebas.',
          waterfallTitle: 'Cascade cachée',
          waterfallText: 'Une courte grimpette jusqu’à un bassin vert et frais.',
          coastTitle: 'Côte rocheuse',
          coastText: 'L’air marin, et des mouettes tout du long.',
        },
        accordion: {
          whatLabel: 'Qu’est-ce que @eagami/ui ?',
          whatBody:
            'Une bibliothèque de composants Angular légère et accessible, construite sur des propriétés CSS personnalisées.',
          installLabel: 'Comment l’installer ?',
          installBody:
            'Lancez pnpm add @eagami/ui, puis ajoutez la feuille de style globale à votre angular.json.',
          themeLabel: 'Puis-je personnaliser le thème ?',
          themeBody:
            'Oui, remplacez n’importe quelle propriété CSS personnalisée sur :root ou limitez les remplacements à des composants individuels.',
          sectionOneLabel: 'Section un',
          sectionOneBody:
            'Plusieurs sections peuvent être ouvertes en même temps en mode multiple.',
          sectionTwoLabel: 'Section deux',
          sectionTwoBody: 'Contenu de la section deux.',
          disabledSectionLabel: 'Section désactivée',
          disabledSectionBody: 'Ce contenu n’est pas accessible.',
          newSectionHeading: 'Nouvelle section',
          newSectionContent: 'Nouveau contenu',
          newBadge: 'Nouveau',
          expanded: 'Ouvert',
        },
        alert: {
          defaultText: 'Ceci est une alerte par défaut',
          successText: 'Vos modifications ont été enregistrées',
          warningText: 'Votre essai expire dans 3 jours',
          errorText: 'Une erreur s’est produite, veuillez réessayer',
          infoText: 'Une nouvelle version est disponible',
          dismissibleText: 'Cette alerte peut être fermée',
          tooltipSuppressed:
            'Les infobulles sont supprimées sur les appareils tactiles pour éviter un survol persistant. Consultez cette section sur un appareil avec une souris pour voir les démos en action.',
          message: 'Ceci est un message d’alerte.',
        },
        autocomplete: {
          startTyping: 'Commencez à saisir…',
          hintText: 'Commencez à saisir pour voir les correspondances',
          errorText: 'Veuillez sélectionner une race de chien',
          breedPlaceholder: 'Race de chien…',
          minMaxLabel: 'Min. 2 caractères, max. 3 résultats',
          minMaxPlaceholder: 'Saisissez au moins 2 caractères…',
          goldenRetriever: 'Golden retriever',
          goldenRetrieverDescription: 'Doux avec les enfants',
          germanShepherd: 'Berger allemand',
          beagle: 'Beagle',
          beagleDescription: 'Suit chaque piste',
          poodle: 'Caniche',
          boxer: 'Boxer',
          dachshund: 'Teckel',
          newBreed: 'Nouvelle race',
        },
        avatarEditor: {
          result: 'Résultat :',
        },
        badge: {
          successText: 'Actif',
          warningText: 'En attente',
          newText: 'Nouveau',
        },
        button: {
          primary: 'Primaire',
          secondary: 'Secondaire',
          ghost: 'Fantôme',
          danger: 'Danger',
          toggleLoading: 'Basculer le chargement',
          fullWidth: 'Pleine largeur',
          clickedToast: 'Bouton pressé !',
        },
        card: {
          elevatedHeader: 'Surélevé',
          elevatedBody: 'Carte avec ombre portée.',
          outlinedHeader: 'Contouré',
          outlinedBody: 'Carte avec bordure.',
          filledHeader: 'Rempli',
          filledBody: 'Carte avec arrière-plan subtil.',
          cardWithFooterBody:
            'Cette carte comporte un en-tête, un corps et un pied avec actions.',
        },
        checkbox: {
          acceptTermsAndConditions: 'Accepter les conditions générales',
          disabledChecked: 'Désactivé coché',
          indeterminate: 'Indéterminé',
          iAgreeToTerms: 'J’accepte les conditions',
          subscribeToUpdates: 'S’abonner aux mises à jour',
          subscribeHint: 'Un résumé mensuel est envoyé, sans spam',
          acceptTermsLabel: 'Accepter les conditions',
          acceptTermsError: 'Les conditions doivent être acceptées pour continuer',
        },
        codeInput: {
          verificationCodeLabel: 'Code de vérification',
          verificationCodeHint:
            'Consultez votre e-mail pour trouver le code à 6 chiffres',
          verificationCodeError: 'Code de vérification invalide',
          pinLabel: 'PIN',
          pinHint: 'Saisissez votre code PIN à 4 chiffres',
        },
        colorPicker: {
          brandLabel: 'Couleur de la marque',
          hintBrandColor: 'Utilisée comme couleur principale de la marque',
          errorRequired: 'Ce champ est obligatoire',
          hexLabel: 'Format HEX',
          rgbLabel: 'Format RGB',
          hslLabel: 'Format HSL',
          noAlphaHeading: 'Opaque uniquement',
          opaqueOnlyLabel: 'Couleur unie',
        },
        dataTable: {
          pinField: 'Épingler',
          footerField: 'Pied',
          footerTotal: value => `Total : ${value}`,
          footerAverage: value => `Moyenne : ${value}`,
          tableColumnId: 'ID',
          tableColumnFirstName: 'Prénom',
          tableColumnLastName: 'Nom',
          tableColumnAdmin: 'Admin',
          tableColumnPosts: 'Publications',
          rowMenuHint: 'Faites un clic droit sur une ligne pour voir ses actions.',
          rowMenuLabel: 'Actions de la ligne',
          rowMenuView: 'Voir les détails',
          rowMenuDelete: 'Supprimer',
          rowMenuToast: (action, name) => `Vous avez choisi « ${action} » pour ${name}.`,
        },
        datePicker: {
          shortcuts: 'Raccourcis',
          shortcut: 'Raccourci',
          appointmentLabel: 'Rendez-vous',
          pickDatePlaceholder: 'Choisissez une date…',
          hintAnyFutureDate: 'Sélectionnez n’importe quelle date future',
          errorRequired: 'Ce champ est obligatoire',
          shortLabel: 'Court',
          mediumLabel: 'Moyen',
          longLabel: 'Long',
          withinNextWeeksLabel: 'Dans les 3 prochaines semaines',
          withinNextWeeksHint: '±1 semaine / +3 semaines à partir d’aujourd’hui',
        },
        dialog: {
          openButton: 'Ouvrir la boîte de dialogue',
          title: 'Titre de la boîte de dialogue',
          body: 'Ceci est le corps de la boîte de dialogue. Il prend en charge tout contenu, y compris formulaires, texte et autres composants.',
          pressedToast: label => `Vous avez appuyé sur « ${label} ».`,
          answeredToast: answer => `confirm() a renvoyé ${answer}.`,
          dismissedToast: 'Vous avez fermé la boîte de dialogue sans faire de choix.',
        },
        divider: {
          orLabel: 'ou',
          sectionLabel: 'Section',
          leftLabel: 'Gauche',
          rightLabel: 'Droite',
        },
        drawer: {
          openButton: 'Ouvrir le tiroir',
          rightButton: 'Droite',
          leftButton: 'Gauche',
          topButton: 'Haut',
          bottomButton: 'Bas',
          rightTitle: 'Tiroir droit',
          rightBody: 'Glisse depuis le bord droit, utile pour les panneaux de détails.',
          leftTitle: 'Tiroir gauche',
          leftBody: 'Glisse depuis la gauche, utile pour les menus de navigation.',
          topTitle: 'Tiroir supérieur',
          topBody: 'Descend depuis le haut, utile pour les notifications.',
          bottomTitle: 'Tiroir inférieur',
          bottomBody:
            'Monte depuis le bas, courant sur mobile pour les feuilles d’action.',
        },
        dropdown: {
          fruitLabel: 'Fruit',
          fruitPlaceholder: 'Sélectionnez un fruit…',
          hintFavourite: 'Choisissez votre préféré',
          errorRequired: 'Ce champ est obligatoire',
          selectPlaceholder: 'Sélectionnez…',
        },
        emptyState: {
          noItemsTitle: 'Aucun élément pour le moment',
          noItemsDescription: 'Commencez par créer votre premier élément.',
          createItem: 'Créer un élément',
          noResultsTitle: 'Aucun résultat trouvé',
          noResultsDescription:
            'Essayez d’ajuster votre recherche ou votre filtre pour trouver ce que vous cherchez.',
          clearFilters: 'Effacer les filtres',
          nothingHereTitle: 'Rien à voir ici',
        },
        fileUploader: {
          attachmentsLabel: 'Pièces jointes',
          imagesLabel: 'Téléverser des images',
          imagesHint: 'PNG ou JPEG, jusqu’à 2 Mo chacun, max 4 fichiers',
          resumeLabel: 'Téléverser un CV',
          customIconLabel: 'Joindre des fichiers',
          withHintHint: 'Jusqu’à 10 Mo par fichier',
          withErrorText: 'Au moins une image est requise',
        },
        formField: {
          emailPlaceholder: 'you@example.com',
        },
        input: {
          defaultLabel: 'Par défaut',
          enterTextPlaceholder: 'Saisissez du texte…',
          hintGuidance: 'Conseils utiles ici',
          errorRequired: 'Ce champ est obligatoire',
          readonlyLabel: 'Lecture seule',
          readonlyValue: 'Valeur en lecture seule',
          passwordLabel: 'Mot de passe',
          passwordPlaceholder: 'Saisissez votre mot de passe…',
          passwordNoToggleLabel: 'Mot de passe (bascule masquée)',
          passwordNoTogglePlaceholder: 'Pas de bascule de visibilité',
          emailLabel: 'E-mail',
          emailPlaceholder: 'vous@exemple.com',
        },
        menu: {
          share: 'Partager',
          copyLink: 'Copier le lien',
          email: 'E-mail',
          submenuField: 'Sous-menu de',
          openButton: 'Ouvrir le menu',
          edit: 'Modifier',
          duplicate: 'Dupliquer',
          archive: 'Archiver',
          delete: 'Supprimer',
          file: 'Fichier',
          moreOptionsLabel: 'Plus d’options',
          view: 'Voir',
          rename: 'Renommer',
          newItem: 'Nouveau',
          open: 'Ouvrir',
          saveUnavailable: 'Enregistrer (indisponible)',
          saveAs: 'Enregistrer sous',
          chosenToast: item => `Vous avez choisi « ${item} ».`,
          sortBy: 'Trier par',
          sortName: 'Nom',
          sortDate: 'Date de modification',
          sortSize: 'Taille',
          showHidden: 'Afficher les fichiers masqués',
          typeField: 'Type',
          checkedField: 'Coché',
          separatorField: 'Séparateur après',
        },
        popover: {
          openLabel: 'Ouvrir la popover',
          basicContent:
            'Une surface flottante ancrée à son déclencheur. À utiliser comme brique de base pour les menus, listes déroulantes et incrustations personnalisées.',
          placementTopLabel: 'top',
          placementTopStartLabel: 'top-start',
          placementTopEndLabel: 'top-end',
          placementBottomLabel: 'bottom',
          placementBottomStartLabel: 'bottom-start',
          placementBottomEndLabel: 'bottom-end',
          placementLeftLabel: 'left',
          placementRightLabel: 'right',
          placementTopContent: 'Centrée au-dessus du déclencheur',
          placementTopStartContent:
            'Au-dessus du déclencheur, alignée sur son bord gauche',
          placementTopEndContent: 'Au-dessus du déclencheur, alignée sur son bord droit',
          placementBottomContent: 'Centrée sous le déclencheur',
          placementBottomStartContent: 'Sous le déclencheur, alignée sur son bord gauche',
          placementBottomEndContent: 'Sous le déclencheur, alignée sur son bord droit',
          placementLeftContent: 'Centrée à gauche du déclencheur',
          placementRightContent: 'Centrée à droite du déclencheur',
        },
        progressBar: {
          processing: 'Traitement en cours…',
        },
        radio: {
          appleLabel: 'Pomme',
          bananaLabel: 'Banane',
          cherryLabel: 'Cerise',
          optionALabel: 'Option A',
          optionBLabel: 'Option B',
          subscriptionPlanLabel: 'Forfait d’abonnement',
          freeLabel: 'Gratuit',
          proLabel: 'Pro',
          enterpriseLabel: 'Entreprise',
          deliverySpeedLabel: 'Vitesse de livraison',
          deliverySpeedHint: 'Choisissez la rapidité souhaitée',
          standardLabel: 'Standard',
          expressLabel: 'Express',
          accountTypeLabel: 'Type de compte',
          accountTypeError: 'Veuillez choisir un type de compte',
          personalLabel: 'Personnel',
          businessLabel: 'Professionnel',
        },
        rating: {
          experienceLabel: 'Évaluez votre expérience',
          halfStepsLabel: 'Note avec demi-étapes',
          halfStepsHint:
            'Cliquez sur la moitié gauche ou droite d’une étoile pour incrémenter de 0,5.',
          readonlyLabel: 'Note moyenne',
          withHintHint: 'Cliquez sur une étoile pour définir la note',
          withErrorText: 'Une note est requise',
          numberOfStarsLabel: 'Évaluez',
          customIconLabel: 'À quel point vous l’aimez ?',
        },
        segmented: {
          viewLabel: 'Vue',
          themeLabel: 'Thème',
          themeHint: 'Affecte toute l’application',
          layoutLabel: 'Disposition',
          layoutError: 'La sélection de la disposition est obligatoire',
          viewOptionList: 'Liste',
          viewOptionGrid: 'Grille',
          viewOptionKanban: 'Kanban',
          themeOptionLight: 'Clair',
          themeOptionDark: 'Sombre',
        },
        slider: {
          volumeLabel: 'Volume',
          brightnessLabel: 'Luminosité',
          withHintLabel: 'Avec indice',
          sliderHint: 'Faites glisser la poignée ou utilisez les flèches pour ajuster',
          withErrorLabel: 'Avec erreur',
          sliderError: 'Veuillez choisir une valeur supérieure à 50',
        },
        switch: {
          enableNotificationsLabel: 'Activer les notifications',
          disabledOnLabel: 'Désactivé activé',
          confirmConsentLabel: 'Confirmer le consentement',
          marketingEmailsLabel: 'E-mails marketing',
          marketingEmailsHint: 'Se désabonner à tout moment',
          twoFactorAuthLabel: 'Authentification à deux facteurs',
          twoFactorAuthError: 'L’authentification à deux facteurs doit être activée',
        },
        tabs: {
          account: 'Compte',
          accountContent: 'Contenu des paramètres du compte',
          security: 'Sécurité',
          securityContent: 'Contenu des paramètres de sécurité',
          notifications: 'Notifications',
          notificationsContent: 'Préférences de notification',
          overview: 'Aperçu',
          overviewContent: 'Contenu de l’aperçu',
          analytics: 'Analyses',
          analyticsContent: 'Contenu des analyses',
          reports: 'Rapports',
          reportsContent: 'Contenu des rapports',
          general: 'Général',
          generalContent: 'Paramètres généraux',
          billing: 'Facturation',
          billingContent: 'Détails de facturation',
          admin: 'Admin',
          adminContent: 'Panneau d’administration',
        },
        tag: {
          disabledSuccess: 'Succès désactivé',
        },
        textarea: {
          messageLabel: 'Message',
          messagePlaceholder: 'Saisissez votre message…',
          hintMaxCharacters: 'Maximum 500 caractères',
          errorRequired: 'Ce champ est obligatoire',
          fixedSizeLabel: 'Taille fixe',
          fixedSizePlaceholder: 'Ne peut pas être redimensionné',
          readonlyLabel: 'Lecture seule',
          readonlyValue: 'Contenu en lecture seule',
        },
        toast: {
          message: variant => {
            const labels: Record<string, string> = {
              default: 'par défaut',
              success: 'de succès',
              warning: 'd’avertissement',
              error: 'd’erreur',
              info: 'd’information',
            };
            return `Ceci est un toast ${labels[variant] ?? variant}`;
          },
          segmentsLabel: 'Segments',
          movedSegment: 'Déplacé : ',
          roadmapSegment: 'Feuille de route T3',
          toSegment: ' vers ',
          archivedSegment: 'Projets archivés',
          title: 'Projet mis à jour',
          action: 'Annuler',
          actionPressed: label => `« ${label} » activé`,
          newSegment: ' nouveau segment',
        },
        tooltip: {
          triggerLabel: '(survolez-moi)',
          templateTriggerLabel: '(survolez pour une infobulle à template)',
          templateTipStatus: 'En ligne',
          topLabel: 'Haut',
          topTooltip: 'Infobulle en haut',
          bottomLabel: 'Bas',
          bottomTooltip: 'Infobulle en bas',
          leftLabel: 'Gauche',
          leftTooltip: 'Infobulle à gauche',
          rightLabel: 'Droite',
          rightTooltip: 'Infobulle à droite',
          templateTip: 'Infobulle avec modèle',
          name: 'Nom',
          role: 'Rôle',
          company: 'Entreprise',
          location: 'Lieu',
          status: 'Statut',
        },
        transferList: {
          sourceLabel: 'Disponibles',
          targetLabel: 'Sélectionnés',
          roleAdmin: 'Administrateur',
          roleEditor: 'Éditeur',
          roleViewer: 'Lecteur',
          roleGuest: 'Invité',
          roleBilling: 'Facturation',
          roleOwner: 'Propriétaire',
        },
        virtualList: {
          row: 'Ligne',
          detail: 'Enregistrement généré n°{n}',
          scrollPosition: (first, total) =>
            `Affichage de la ligne ${first.toLocaleString('fr-FR')} sur ${total.toLocaleString('fr-FR')}`,
        },
        commandPalette: {
          hint: 'Appuyez sur Ctrl + K (ou Cmd + K) pour ouvrir la palette de commandes depuis cette page.',
          openButton: 'Ouvrir la palette de commandes',
          executedToast: label => `Exécuté : ${label}`,
          newFile: 'Nouveau fichier',
          openFile: 'Ouvrir un fichier',
          save: 'Enregistrer',
          find: 'Rechercher',
          replace: 'Remplacer',
          undo: 'Annuler',
          toggleTheme: 'Changer de thème',
          toggleThemeDescription: 'Basculer entre le mode clair et le mode sombre',
          lockWorkspace: 'Verrouiller l’espace de travail',
          lockWorkspaceDescription: 'Actuellement désactivé (fonctionnalité en bêta)',
          fileGroup: 'Fichier',
          editGroup: 'Modifier',
          newCommand: 'Nouvelle commande',
        },
        avatarEditorActions: {
          avatarUpdatedToast: 'Avatar mis à jour',
        },
        stepper: {
          accountLabel: 'Compte',
          accountContent: 'Étape 1 : informations du compte.',
          profileLabel: 'Profil',
          profileContent: 'Étape 2 : informations du profil.',
          reviewLabel: 'Vérification',
          reviewContent: 'Étape 3 : vérifier et envoyer.',
        },
        timeline: {
          orderPlaced: 'Commande passée',
          orderPlacedDescription: 'Paiement confirmé et reçu envoyé.',
          packed: 'Emballé',
          packedDescription: 'Articles préparés et emballés à l’entrepôt.',
          outForDelivery: 'En cours de livraison',
          outForDeliveryDescription: 'Le coursier est en route.',
          delivered: 'Livré',
          deliveredDescription: 'Prévu d’ici la fin de la journée.',
          newEvent: 'Nouvel événement',
          newEventDescription: 'Nouvelle description',
        },
        barChart: {
          fiction: 'Fiction',
          nonFiction: 'Essais',
          comics: 'Bandes dessinées',
          seasons: ['Printemps', 'Été', 'Automne', 'Hiver'],
          category: 'Catégorie',
          referenceLines: 'Lignes de référence',
          goal: 'Objectif',
          value: 'Valeur',
        },
        candlestickChart: {
          candles: 'Chandeliers',
          period: 'Période',
          open: 'Ouverture',
          high: 'Plus haut',
          low: 'Plus bas',
          close: 'Clôture',
          volume: 'Volume',
          referenceLines: 'Lignes de référence',
          buyPrice: 'Prix d’achat',
          price: 'Cours',
        },
        waterfallChart: {
          steps: 'Étapes',
          step: 'Étape',
          value: 'Valeur',
          total: 'Total',
          referenceLines: 'Lignes de référence',
          opening: 'Début d’année',
          closing: 'Fin d’année',
          signUps: 'Inscriptions',
          referrals: 'Recommandations',
          unsubscribed: 'Désinscriptions',
          event: 'Événement en direct',
          inactive: 'Inactifs',
          goal: 'Objectif',
        },
        lineChart: {
          visitors: 'Visiteurs',
          signUps: 'Inscriptions',
          months: ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août'],
          points: 'Points',
          ticks: "Graduations de l'axe X",
          xPosition: 'Position X',
          value: 'Valeur',
          tooltipTitle: "Titre de l'infobulle",
          referenceLines: 'Lignes de référence',
          average: 'Moyenne',
        },
        pieChart: {
          desktop: 'Ordinateur',
          mobile: 'Mobile',
          tablet: 'Tablette',
          other: 'Autre',
          slices: 'Parts',
          slice: 'Part',
          value: 'Valeur',
        },
        sparkline: {
          values: 'Valeurs',
          valuesHint: 'Nombres séparés par des virgules',
        },
        stat: {
          sparkline: 'Valeurs de la sparkline',
          sparklineHint: 'Nombres séparés par des virgules',
        },
        gauge: {
          bands: 'Plages',
          from: 'Début',
          to: 'Fin',
          low: 'Calme',
          medium: 'Conversation',
          high: 'Bruyant',
          unit: 'dB',
        },
        treemap: {
          folders: 'Dossiers',
          folder: 'Dossier',
          value: 'Taille (Go)',
          change: 'Variation (%)',
          videos: 'Vidéos',
          photos: 'Photos',
          backups: 'Sauvegardes',
          games: 'Jeux',
          apps: 'Applications',
          music: 'Musique',
          documents: 'Documents',
          downloads: 'Téléchargements',
        },
        scatterChart: {
          dayHikes: 'Randonnées à la journée',
          overnightHikes: 'Randonnées avec nuitée',
          trail: 'Sentier',
          distance: 'Distance',
          climb: 'Dénivelé',
          duration: 'Durée',
          climbLines: 'Lignes de référence du dénivelé',
          distanceLines: 'Lignes de référence de la distance',
          steep: 'Raide',
          dayLimit: 'Limite à la journée',
          lakeLoop: 'Tour du lac',
          forestPath: 'Sentier forestier',
          ridgeWalk: 'Balade sur la crête',
          summitClimb: 'Ascension du sommet',
          coastalPath: 'Sentier côtier',
          valleyTrail: 'Sentier de la vallée',
          glacierHut: 'Refuge du glacier',
        },
      },
      playground: {
        preview: 'Aperçu',
        controls: 'Options',
        reset: 'Réinitialiser',
        code: 'Code',
        apiReference: 'Référence de l’API',
        inputs: 'Entrées',
        outputs: 'Sorties',
        methods: 'Méthodes',
        colName: 'Nom',
        colType: 'Type',
        colDefault: 'Défaut',
        colDescription: 'Description',
        errorMessagesDescription:
          'Remplace le message de validation par clé d’erreur pour un contrôle de formulaire lié ; les clés non définies utilisent le message localisé par défaut, et une clé définie à null masque cette erreur.',
        showErrorsOnDescription:
          'Définit quand l’erreur de validation s’affiche : change (par défaut) une fois que l’utilisateur a modifié le champ et l’a quitté, blur dès qu’il le quitte, même sans modification, touch de même mais en direct pendant la saisie ; non défini, suit l’option globale forms de provideEagamiUi.',
        ariaLabelDescription:
          'Nom accessible annoncé par les technologies d’assistance lorsque le composant n’affiche aucun libellé visible.',
        focusDescription: 'Déplace le focus clavier vers le contrôle.',
        saveDescription:
          'Télécharge le graphique tel qu’il apparaît, en image png ou svg avec sa légende, ses couleurs et ses polices, ou ses données en csv.',
        toFileDescription:
          'Donne ce que save téléchargerait, pour l’envoyer ou le partager.',
        labelHelpDescription:
          'Aide affichée par un bouton d’information à côté du libellé, sous forme de texte brut ou de modèle.',
        triggerErrorLabel: 'Déclencher l’erreur',
        requiredBadge: 'requis',
        twoWayBadge: 'bidirectionnel',
        rangeHint: { between: 'à', min: 'Min', max: 'Max' },
        knobLabels: {
          splitter: {
            orientation: 'Orientation',
            disabled: 'Désactivé',
          },
          'table-of-contents': {
            size: 'Taille',
            heading: 'Titre',
            minLevel: 'Niveau le plus haut',
            maxLevel: 'Niveau le plus bas',
            offset: 'Décalage en haut',
          },
          'sortable-list': {
            label: 'Libellé',
            hint: 'Indication',
            size: 'Taille',
            disabled: 'Désactivé',
            readonly: 'Lecture seule',
            required: 'Requis',
            optional: 'Facultatif',
            labelIcon: 'Icône du libellé',
          },
          'tag-input': {
            label: 'Libellé',
            placeholder: 'Texte indicatif',
            size: 'Taille',
            disabled: 'Désactivé',
            readonly: 'Lecture seule',
            required: 'Requis',
            optional: 'Facultatif',
            labelIcon: 'Icône du libellé',
            hint: 'Indication',
            maxTags: 'Nombre maximal d’étiquettes',
            minTagLength: 'Étiquette la plus courte',
            separators: 'Séparateurs',
          },
          lightbox: {
            ariaLabel: 'Nom accessible',
            size: 'Taille',
            loop: 'Boucle',
          },
          calendar: {
            label: 'Libellé',
            mode: 'Mode',
            size: 'Taille',
            weekStartsOn: 'La semaine commence le',
            minDate: 'Première date',
            maxDate: 'Dernière date',
            disabledDates: 'Dates désactivées',
            disabled: 'Désactivé',
            readonly: 'Lecture seule',
            required: 'Requis',
            optional: 'Facultatif',
            disableMondays: 'Désactiver les lundis',
            disableTuesdays: 'Désactiver les mardis',
            disableWednesdays: 'Désactiver les mercredis',
            disableThursdays: 'Désactiver les jeudis',
            disableFridays: 'Désactiver les vendredis',
            disableSaturdays: 'Désactiver les samedis',
            disableSundays: 'Désactiver les dimanches',
            labelIcon: 'Icône du libellé',
          },
          carousel: {
            ariaLabel: 'Nom accessible',
            size: 'Taille',
            interval: 'Durée par diapositive',
            loop: 'Boucle',
            autoplay: 'Lecture automatique',
            slidesPerView: 'Diapositives par vue',
            minSlideWidth: 'Largeur minimale',
            peek: 'Aperçu',
            gap: 'Espacement',
          },
          'avatar-group': {
            ariaLabel: 'Nom accessible',
            size: 'Taille',
            shape: 'Forme',
            max: 'Maximum',
          },
          'virtual-list': {
            variableHeight: 'Hauteur de ligne variable',
            rowCount: 'Nombre de lignes',
            rowTitle: 'Titre de la ligne',
            rowDetail: 'Détail de la ligne',
            itemHeight: 'Hauteur de ligne',
            overscan: 'Lignes supplémentaires',
            viewportHeight: 'Hauteur de la zone visible',
          },
          drawer: {
            headerText: 'En-tête',
            bodyText: 'Corps',
            cancelText: 'Texte du bouton Annuler',
            saveText: 'Texte du bouton Enregistrer',
            mode: 'Mode',
            position: 'Position',
            size: 'Taille',
            closeOnBackdrop: 'Fermer au clic sur l’arrière-plan',
            closeOnEscape: 'Fermer avec Échap',
            animation: 'Animation',
            showClose: 'Afficher le bouton de fermeture',
          },
          dialog: {
            openWith: 'Ouvrir avec',
            headerText: 'En-tête',
            bodyText: 'Corps',
            cancelText: 'Texte du bouton Annuler',
            confirmText: 'Texte du bouton Confirmer',
            confirmVariant: 'Style du bouton de confirmation',
            width: 'Largeur',
            modal: 'Modal',
            closeOnBackdrop: 'Fermer au clic sur l’arrière-plan',
            closeOnEscape: 'Fermer avec Échap',
            showClose: 'Afficher le bouton de fermeture',
            closeDisabled: 'Désactiver le bouton de fermeture',
            manualClose: 'Fermeture manuelle',
          },
          menu: {
            opensOn: 'Ouverture par',
            placement: 'Placement',
            size: 'Taille',
            ariaLabel: 'Nom accessible',
            disabled: 'Désactivé',
            maxHeight: 'Hauteur maximale',
          },
          popover: {
            opensOn: 'Ouverture par',
            contentText: 'Contenu',
            placement: 'Placement',
            role: 'Rôle',
            scrollBehavior: 'Comportement au défilement',
            offset: 'Décalage',
            flip: 'Inverser si la place manque',
            clamp: 'Garder visible',
            matchAnchorWidth: 'Adopter la largeur de l’ancre',
            closeOnEscape: 'Fermer avec Échap',
            closeOnOutsideClick: 'Fermer au clic extérieur',
          },
          accordion: {
            highlightExpanded: 'Mettre en valeur les éléments ouverts',
            size: 'Taille',
            multi: 'Plusieurs ouverts',
            headingLevel: 'Niveau de titre',
          },
          'bar-chart': {
            orientation: 'Orientation',
            size: 'Taille',
            animation: 'Animation',
            animationDuration: 'Durée de l’animation',
            height: 'Hauteur',
            stacked: 'Empilé',
            showValues: 'Afficher les valeurs',
            showGrid: 'Afficher la grille',
            showLegend: 'Afficher la légende',
            showAxisBreak: "Afficher la rupture d'axe",
            xLabelOrientation: "Orientation des libellés de l'axe x",
          },
          'candlestick-chart': {
            size: 'Taille',
            animation: 'Animation',
            animationDuration: 'Durée de l’animation',
            height: 'Hauteur',
            hollow: 'Chandeliers haussiers creux',
            showVolume: 'Afficher le volume',
            showGrid: 'Afficher la grille',
            xLabelOrientation: "Orientation des libellés de l'axe x",
            visibleXSpan: 'Bougies affichées à la fois',
          },
          'waterfall-chart': {
            size: 'Taille',
            animation: 'Animation',
            animationDuration: 'Durée de l’animation',
            height: 'Hauteur',
            showValues: 'Afficher les valeurs',
            showConnectors: 'Afficher les connecteurs',
            showGrid: 'Afficher la grille',
            xLabelOrientation: "Orientation des libellés de l'axe x",
          },
          heatmap: {
            scale: 'Échelle',
            size: 'Taille',
            animation: 'Animation',
            animationDuration: 'Durée de l’animation',
            height: 'Hauteur',
            showValues: 'Afficher les valeurs',
            showLegend: 'Afficher la légende',
            xLabelOrientation: "Orientation des libellés de l'axe x",
            lowColor: 'Couleur des valeurs basses',
            highColor: 'Couleur des valeurs hautes',
          },
          treemap: {
            size: 'Taille',
            animation: 'Animation',
            animationDuration: 'Durée de l’animation',
            height: 'Hauteur',
            showValues: 'Afficher les valeurs',
            colorByChange: 'Colorer selon la variation',
          },
          'scatter-chart': {
            size: 'Taille',
            animation: 'Animation',
            animationDuration: 'Durée de l’animation',
            height: 'Hauteur',
            maxBubbleRadius: 'Rayon de la plus grande bulle',
            showGrid: 'Afficher la grille',
            showLegend: 'Afficher la légende',
            xTitle: 'Titre de l’axe X',
            yTitle: 'Titre de l’axe Y',
            sizeTitle: 'Titre de la taille',
          },
          'line-chart': {
            stacked: 'Empilé',
            curve: 'Courbe',
            size: 'Taille',
            animation: 'Animation',
            animationDuration: 'Durée de l’animation',
            height: 'Hauteur',
            showArea: 'Afficher l’aire',
            showPoints: 'Afficher les points',
            showGrid: 'Afficher la grille',
            showLegend: 'Afficher la légende',
            showAxisBreak: "Afficher la rupture d'axe",
            xLabelOrientation: "Orientation des libellés de l'axe x",
            visibleXSpan: 'Plage x visible',
          },
          'pie-chart': {
            variant: 'Variante',
            size: 'Taille',
            animation: 'Animation',
            animationDuration: 'Durée de l’animation',
            height: 'Hauteur',
            showLegend: 'Afficher la légende',
            showPercentages: 'Afficher les pourcentages',
            showTotal: 'Afficher le total',
            totalLabel: 'Libellé du total',
          },
          sparkline: {
            variant: 'Variante',
            curve: 'Courbe',
            markers: 'Marqueurs',
            startAtZero: 'Partir de zéro',
            showTooltip: 'Afficher l’infobulle',
            animation: 'Animation',
            animationDuration: 'Durée de l’animation',
            height: 'Hauteur',
            color: 'Couleur',
          },
          stat: {
            label: 'Libellé',
            value: 'Valeur',
            previousValue: 'Valeur précédente',
            changeFormat: 'Format de la variation',
            invertTone: 'Inverser la tonalité',
            caption: 'Légende',
            sparklineVariant: 'Variante de la sparkline',
            variant: 'Variante',
            size: 'Taille',
          },
          gauge: {
            value: 'Valeur',
            min: 'Minimum',
            max: 'Maximum',
            caption: 'Légende',
            showLimits: 'Afficher les limites',
            width: 'Largeur',
            size: 'Taille',
            animation: 'Animation',
            animationDuration: 'Durée de l’animation',
            color: 'Couleur',
          },
          timeline: { orientation: 'Orientation', align: 'Alignement', size: 'Taille' },
          'toggle-chip': {
            label: 'Libellé',
            icon: 'Icône',
            size: 'Taille',
            selected: 'Sélectionné',
            disabled: 'Désactivé',
          },
          tooltip: {
            eaTooltip: 'Contenu de l’infobulle',
            tooltipPosition: 'Position',
            maxWidth: 'Largeur maximale',
            showDelay: 'Délai d’affichage',
            dismissDelay: 'Délai de masquage',
            flip: 'Inverser si la place manque',
            whenClipped: 'Seulement si tronqué',
          },
          input: {
            label: 'Libellé',
            labelHelp: 'Aide du libellé',
            labelIcon: 'Icône du libellé',
            icon: 'Icône',
            placeholder: 'Texte indicatif',
            size: 'Taille',
            type: 'Type',
            disabled: 'Désactivé',
            readonly: 'Lecture seule',
            required: 'Requis',
            optional: 'Facultatif',
            autofocus: 'Focus auto',
            showPasswordToggle: 'Bouton d’affichage du mot de passe',
            clearable: 'Effaçable',
            autocomplete: 'Autocomplétion',
            typedHints: 'Texte indicatif tapé',
            keepIcon: 'Conserver l’icône',
          },
          'number-input': {
            allowNegative: 'Autoriser les négatifs',
            label: 'Libellé',
            labelIcon: 'Icône du libellé',
            placeholder: 'Texte indicatif',
            size: 'Taille',
            min: 'Minimum',
            max: 'Maximum',
            step: 'Pas',
            decimals: 'Décimales',
            maxDigits: 'Chiffres max.',
            disabled: 'Désactivé',
            readonly: 'Lecture seule',
            required: 'Requis',
            optional: 'Facultatif',
            prefixText: 'Préfixe',
            suffixText: 'Suffixe',
          },
          'form-field': {
            size: 'Taille',
            label: 'Libellé',
            labelIcon: 'Icône du libellé',
            hint: 'Indication',
            required: 'Requis',
            optional: 'Facultatif',
            inputType: 'Type de champ',
            inputPlaceholder: 'Texte indicatif du champ',
          },
          alert: {
            variant: 'Variante',
            dismissible: 'Fermable',
            size: 'Taille',
            icon: 'Icône (remplacer)',
            live: 'Annonce',
            text: 'Contenu',
          },
          toast: {
            icon: 'Icône (remplacer)',
            title: 'Titre',
            action: 'Texte du bouton d’action',
            size: 'Taille',
            dismissible: 'Fermable',
            position: 'Position',
          },
          avatar: {
            size: 'Taille',
            shape: 'Forme',
            src: 'Source de l’image',
            initials: 'Initiales',
            alt: 'Texte alternatif',
          },
          badge: {
            variant: 'Variante',
            size: 'Taille',
            shape: 'Forme',
            uppercase: 'Majuscules',
            text: 'Contenu',
          },
          button: {
            variant: 'Variante',
            size: 'Taille',
            type: 'Type',
            disabled: 'Désactivé',
            loading: 'Chargement',
            fullWidth: 'Pleine largeur',
            align: 'Alignement',
            uppercase: 'Majuscules',
            icon: 'Icône',
            label: 'Libellé',
          },
          card: {
            variant: 'Variante',
            padding: 'Espacement',
            headerAlign: 'Alignement de l’en-tête',
            fullWidth: 'Pleine largeur',
            headerDivider: 'Séparateur d’en-tête',
            headerText: 'En-tête',
            bodyText: 'Corps',
            footerText: 'Pied de page',
          },
          checkbox: {
            label: 'Libellé',
            count: 'Compteur',
            size: 'Taille',
            disabled: 'Désactivé',
            readonly: 'Lecture seule',
            required: 'Requis',
            indeterminate: 'Indéterminé',
            truncate: 'Tronquer le libellé',
          },
          'code-input': {
            size: 'Taille',
            length: 'Longueur',
            label: 'Libellé',
            labelIcon: 'Icône du libellé',
            placeholder: 'Texte indicatif',
            disabled: 'Désactivé',
            readonly: 'Lecture seule',
            required: 'Requis',
            optional: 'Facultatif',
            allowAllChars: 'Autoriser tous les caractères',
          },
          'color-picker': {
            label: 'Libellé',
            labelIcon: 'Icône du libellé',
            placeholder: 'Texte indicatif',
            size: 'Taille',
            format: 'Format',
            showAlpha: 'Afficher l’alpha',
            clearable: 'Effaçable',
            disabled: 'Désactivé',
            readonly: 'Lecture seule',
            required: 'Requis',
            optional: 'Facultatif',
            compact: 'Compact',
          },
          'copy-button': {
            value: 'Valeur',
            size: 'Taille',
            ariaLabel: 'Nom accessible',
          },
          divider: {
            orientation: 'Orientation',
            label: 'Libellé',
            thick: 'Épais',
          },
          'eagami-wordmark': {
            variant: 'Variante',
            layout: 'Disposition',
            size: 'Taille',
            linked: 'Lié',
          },
          'empty-state': {
            size: 'Taille',
            icon: 'Icône',
            headingLevel: 'Niveau de titre',
            title: 'Titre',
            description: 'Description',
            bordered: 'Avec bordure',
          },
          paginator: {
            align: 'Alignement',
            size: 'Taille',
            showPageSizeSelector: 'Afficher le sélecteur de taille de page',
            showRangeLabel: 'Afficher l’étiquette de plage',
            disabled: 'Désactivé',
            totalItems: 'Nombre total d’éléments',
            showAllOption: 'Afficher l’option « Tous »',
            pageSizeLabel: 'Libellé de la taille de page',
            groupThousands: 'Grouper les milliers',
          },
          'progress-bar': {
            variant: 'Variante',
            size: 'Taille',
            value: 'Valeur',
            max: 'Maximum',
            buffer: 'Tampon',
            showPercentage: 'Afficher le pourcentage',
            indeterminate: 'Indéterminé',
            label: 'Libellé',
          },
          radio: {
            label: 'Libellé',
            labelIcon: 'Icône du libellé',
            size: 'Taille',
            disabled: 'Désactivé',
            readonly: 'Lecture seule',
            optional: 'Facultatif',
          },
          'range-slider': {
            label: 'Libellé',
            labelIcon: 'Icône du libellé',
            hint: 'Indication',
            errorMsg: 'Message d’erreur',
            min: 'Minimum',
            max: 'Maximum',
            step: 'Pas',
            size: 'Taille',
            showValue: 'Afficher la valeur',
            showMinMaxLabels: 'Afficher les libellés min/max',
            disabled: 'Désactivé',
            readonly: 'Lecture seule',
            required: 'Requis',
            optional: 'Facultatif',
            groupThousands: 'Grouper les milliers',
          },
          rating: {
            label: 'Libellé',
            labelIcon: 'Icône du libellé',
            size: 'Taille',
            min: 'Minimum',
            max: 'Maximum',
            allowHalf: 'Autoriser les demi-pas',
            readonly: 'Lecture seule',
            disabled: 'Désactivé',
            required: 'Requis',
            optional: 'Facultatif',
            clearable: 'Effaçable',
            icon: 'Icône',
          },
          skeleton: {
            variant: 'Variante',
            animated: 'Animé',
            width: 'Largeur',
            height: 'Hauteur',
          },
          slider: {
            size: 'Taille',
            min: 'Min',
            max: 'Max',
            step: 'Pas',
            showValue: 'Afficher la valeur',
            showMinMaxLabels: 'Afficher les libellés min/max',
            disabled: 'Désactivé',
            readonly: 'Lecture seule',
            required: 'Requis',
            optional: 'Facultatif',
            label: 'Libellé',
            labelIcon: 'Icône du libellé',
            groupThousands: 'Grouper les milliers',
          },
          spinner: {
            size: 'Taille',
            label: 'Libellé',
          },
          switch: {
            label: 'Libellé',
            size: 'Taille',
            variant: 'Variante',
            onIcon: 'Icône marche',
            offIcon: 'Icône arrêt',
            disabled: 'Désactivé',
            readonly: 'Lecture seule',
            required: 'Requis',
          },
          tag: {
            variant: 'Variante',
            size: 'Taille',
            icon: 'Icône',
            removable: 'Supprimable',
            disabled: 'Désactivé',
            removeLabel: 'Libellé de suppression',
            uppercase: 'Majuscules',
            maxWidth: 'Largeur maximale',
            color: 'Couleur',
            ink: 'Couleur du texte',
            tooltip: 'Infobulle',
            text: 'Contenu',
          },
          textarea: {
            label: 'Libellé',
            labelIcon: 'Icône du libellé',
            placeholder: 'Texte indicatif',
            size: 'Taille',
            resize: 'Redimensionnement',
            maxLength: 'Longueur maximale (caractères)',
            minHeight: 'Hauteur minimale',
            maxHeight: 'Hauteur maximale',
            disabled: 'Désactivé',
            readonly: 'Lecture seule',
            required: 'Requis',
            optional: 'Facultatif',
            typedHints: 'Texte indicatif tapé',
            showCount: 'Afficher le nombre de caractères',
          },
          autocomplete: {
            label: 'Libellé',
            placeholder: 'Texte indicatif',
            size: 'Taille',
            minLength: 'Longueur minimale (caractères)',
            maxLength: 'Longueur maximale (caractères)',
            maxResults: 'Résultats max.',
            clearable: 'Effaçable',
            loading: 'Chargement',
            disabled: 'Désactivé',
            readonly: 'Lecture seule',
            required: 'Requis',
            optional: 'Facultatif',
            groupedOptions: 'Options groupées',
            firstGroup: 'Premier groupe',
            firstGroupLabel: 'Libellé du premier groupe',
            secondGroup: 'Deuxième groupe',
            secondGroupLabel: 'Libellé du deuxième groupe',
            labelIcon: 'Icône du libellé',
          },
          'avatar-editor': {
            shape: 'Forme',
            canvasSize: 'Taille du canevas',
            aspectRatio: 'Rapport d’aspect',
            displayWidth: 'Largeur d’affichage',
            minZoom: 'Zoom minimal',
            maxZoom: 'Zoom maximal',
            letterbox: 'Image entière dans le cadre',
            loading: 'Chargement',
          },
          breadcrumbs: {
            separator: 'Séparateur',
            size: 'Taille',
            maxItems: 'Éléments max.',
            overflow: 'Débordement',
            width: 'Largeur',
            ariaLabel: 'Nom accessible',
          },
          'command-palette': {
            placeholder: 'Texte indicatif',
            emptyMessage: 'Message sans résultat',
          },
          'data-table': {
            remoteSort: 'Tri côté serveur',
            loadingTime: 'Temps de chargement (ms)',
            resizable: 'Colonnes redimensionnables',
            rowDetails: 'Détails des lignes',
            expandOne: 'Un seul ouvert à la fois',
            caption: 'Légende',
            density: 'Densité',
            size: 'Taille',
            striped: 'Lignes alternées',
            bordered: 'Avec bordure',
            nowrap: 'Sans retour à la ligne',
            layout: 'Disposition',
            hoverable: 'Mettre en valeur au survol',
            stickyHeader: 'En-tête fixe',
            navigable: 'Navigation au clavier',
            clickable: 'Lignes cliquables',
            selectable: 'Lignes sélectionnables',
            loading: 'Chargement',
            loadingRowCount: 'Lignes pendant le chargement',
          },
          'date-picker': {
            label: 'Libellé',
            placeholder: 'Texte indicatif',
            mode: 'Mode',
            size: 'Taille',
            format: 'Format',
            disabled: 'Désactivé',
            readonly: 'Lecture seule',
            required: 'Requis',
            optional: 'Facultatif',
            weekStartsOn: 'La semaine commence le',
            disableMondays: 'Désactiver les lundis',
            disableTuesdays: 'Désactiver les mardis',
            disableWednesdays: 'Désactiver les mercredis',
            disableThursdays: 'Désactiver les jeudis',
            disableFridays: 'Désactiver les vendredis',
            disableSaturdays: 'Désactiver les samedis',
            disableSundays: 'Désactiver les dimanches',
            disabledDates: 'Dates désactivées',
            labelIcon: 'Icône du libellé',
          },
          'date-time-picker': {
            label: 'Libellé',
            placeholder: 'Texte indicatif',
            size: 'Taille',
            format: 'Format',
            timeFormat: 'Format de l’heure',
            includeSeconds: 'Inclure les secondes',
            minuteStep: 'Pas des minutes',
            secondStep: 'Pas des secondes',
            defaultTime: 'Heure par défaut',
            disabled: 'Désactivé',
            readonly: 'Lecture seule',
            required: 'Requis',
            optional: 'Facultatif',
            weekStartsOn: 'La semaine commence le',
            disableMondays: 'Désactiver les lundis',
            disableTuesdays: 'Désactiver les mardis',
            disableWednesdays: 'Désactiver les mercredis',
            disableThursdays: 'Désactiver les jeudis',
            disableFridays: 'Désactiver les vendredis',
            disableSaturdays: 'Désactiver les samedis',
            disableSundays: 'Désactiver les dimanches',
            disabledDates: 'Dates désactivées',
            labelIcon: 'Icône du libellé',
          },
          dropdown: {
            loading: 'Chargement',
            loadingTime: 'Temps de chargement (ms)',
            remoteSearch: 'Recherche côté serveur',
            label: 'Libellé',
            placeholder: 'Texte indicatif',
            size: 'Taille',
            disabled: 'Désactivé',
            readonly: 'Lecture seule',
            required: 'Requis',
            optional: 'Facultatif',
            clearable: 'Effaçable',
            searchable: 'Avec recherche',
            groupedOptions: 'Options groupées',
            firstGroup: 'Premier groupe',
            firstGroupLabel: 'Libellé du premier groupe',
            secondGroup: 'Deuxième groupe',
            secondGroupLabel: 'Libellé du deuxième groupe',
            labelIcon: 'Icône du libellé',
          },
          'file-uploader': {
            label: 'Libellé',
            size: 'Taille',
            variant: 'Variante',
            buttonLabel: 'Libellé du bouton',
            accept: 'Fichiers acceptés',
            multiple: 'Plusieurs fichiers',
            showThumbnails: 'Afficher les vignettes',
            showFileList: 'Afficher la liste des fichiers',
            showConstraints: 'Afficher les contraintes',
            disabled: 'Désactivé',
            readonly: 'Lecture seule',
            required: 'Requis',
            optional: 'Facultatif',
            maxFiles: 'Fichiers max.',
            maxSize: 'Taille max.',
            labelIcon: 'Icône du libellé',
            buttonIcon: 'Icône du bouton',
          },
          'multi-select': {
            loading: 'Chargement',
            loadingTime: 'Temps de chargement (ms)',
            remoteSearch: 'Recherche côté serveur',
            label: 'Libellé',
            placeholder: 'Texte indicatif',
            size: 'Taille',
            searchable: 'Avec recherche',
            allowCreate: 'Autoriser de nouvelles options',
            disabled: 'Désactivé',
            readonly: 'Lecture seule',
            required: 'Requis',
            optional: 'Facultatif',
            maxVisibleChips: 'Chips visibles max.',
            maxChipWidth: 'Largeur max. d’une chip',
            groupedOptions: 'Options groupées',
            firstGroup: 'Premier groupe',
            firstGroupLabel: 'Libellé du premier groupe',
            secondGroup: 'Deuxième groupe',
            secondGroupLabel: 'Libellé du deuxième groupe',
            labelIcon: 'Icône du libellé',
          },
          segmented: {
            label: 'Libellé',
            size: 'Taille',
            fullWidth: 'Pleine largeur',
            disabled: 'Désactivé',
            readonly: 'Lecture seule',
            required: 'Requis',
            optional: 'Facultatif',
            labelIcon: 'Icône du libellé',
          },
          stepper: {
            linear: 'Linéaire',
            orientation: 'Orientation',
            size: 'Taille',
          },
          tabs: {
            size: 'Taille',
            variant: 'Variante',
            orientation: 'Orientation',
          },
          'time-picker': {
            label: 'Libellé',
            placeholder: 'Texte indicatif',
            size: 'Taille',
            format: 'Format',
            includeSeconds: 'Inclure les secondes',
            minuteStep: 'Pas des minutes',
            disabled: 'Désactivé',
            readonly: 'Lecture seule',
            required: 'Requis',
            optional: 'Facultatif',
            labelIcon: 'Icône du libellé',
          },
          'transfer-list': {
            label: 'Libellé',
            size: 'Taille',
            disabled: 'Désactivé',
            readonly: 'Lecture seule',
            optional: 'Facultatif',
            sourceLabel: 'Libellé de la source',
            targetLabel: 'Libellé de la cible',
            headingLevel: 'Niveau de titre',
          },
          tree: {
            loadingTime: 'Temps de chargement (ms)',
            multiple: 'Multiple',
            selectionStyle: 'Style de sélection',
            label: 'Libellé',
            size: 'Taille',
            disabled: 'Désactivé',
            readonly: 'Lecture seule',
            optional: 'Facultatif',
          },
        },
        knobNotes: {
          calendar: {
            minDate: 'YYYY-MM-DD',
            maxDate: 'YYYY-MM-DD',
            disabledDates: 'YYYY-MM-DD, YYYY-MM-DD..YYYY-MM-DD',
          },
          accordion: { headingLevel: '(sémantique uniquement)' },
          'date-picker': { disabledDates: 'YYYY-MM-DD, YYYY-MM-DD..YYYY-MM-DD' },
          'date-time-picker': { disabledDates: 'YYYY-MM-DD, YYYY-MM-DD..YYYY-MM-DD' },
          dialog: {
            openWith:
              'template et service ouvrent la même boîte de dialogue ; confirm pose une question fermée.',
          },
          'transfer-list': { headingLevel: '(sémantique uniquement)' },
          'virtual-list': {
            rowTitle: '{n} est le numéro de ligne',
            rowDetail: '{n} est le numéro de ligne',
          },
        },

        descriptions: {
          splitter: {
            orientation: 'Si les volets sont côte à côte ou l’un au-dessus de l’autre.',
            disabled: 'Garde les volets à leur taille actuelle.',
            paneSizes:
              'Pourcentage occupé par chaque volet, liable dans les deux sens via [(paneSizes)] ; réparti également tant qu’il n’y a pas une taille pour chacun.',
            changed:
              'Émis avec les tailles une fois qu’une poignée a fini d’être déplacée.',
          },
          'splitter-pane': {
            label: 'Nomme le volet dans le libellé de sa poignée.',
            minSize: 'Taille minimale du volet, en pourcentage.',
            maxSize: 'Taille maximale du volet, en pourcentage.',
            collapsible:
              'Permet de refermer entièrement le volet, en déplaçant sa poignée bien au-delà de minSize ou en appuyant sur Entrée.',
          },
          'table-of-contents': {
            ariaLabelledby:
              'Identifiants des éléments dont le texte nomme le composant, comme un titre, utilisés à la place d’ariaLabel.',
            target: 'Élément contenant les titres ; par défaut, le main de la page.',
            minLevel: 'Niveau de titre le plus haut listé, 2 pour h2.',
            maxLevel: 'Niveau de titre le plus bas listé, 3 pour h3.',
            offset:
              'Hauteur en px de ce qui couvre le haut de la vue, comme un en-tête fixe, sous lequel les titres s’arrêtent.',
            size: 'Taille visuelle des liens.',
            heading:
              'Titre au-dessus des liens, sinon celui de la langue active ; une chaîne vide n’en affiche aucun.',
            activeChange:
              'Émis avec l’id du titre dont la section apparaît, ou null au-dessus du premier.',
          },
          'sortable-list': {
            ariaLabelledby:
              'Identifiants des éléments dont le texte nomme le champ, comme un libellé placé hors du composant, transmis à l’attribut natif aria-labelledby.',
            disabled: 'Désactive le champ.',
            errorMsg:
              'Message d’erreur affiché sous le champ, remplaçant l’indication et marquant le champ comme invalide.',
            hint: 'Texte d’aide affiché sous le champ, masqué en cas d’erreur.',
            id: 'id appliqué au champ natif et au for du libellé, généré automatiquement si omis.',
            labelIcon: "Composant d'icône facultatif affiché avant le texte du libellé.",
            label: 'Libellé affiché au-dessus du champ.',
            required: 'Marque le champ comme requis.',
            optional:
              'Ajoute une mention atténuée « (facultatif) » après le libellé, sauf si required est aussi défini.',
            size: 'Taille visuelle du champ.',
            items:
              'Les éléments à ordonner, chacun avec un id, un label et éventuellement disabled.',
            value:
              'Identifiants des éléments dans l’ordre, liables dans les deux sens via [(value)] ; ceux qui manquent suivent dans l’ordre de items.',
            changed:
              'Émis avec les identifiants dans leur nouvel ordre une fois un élément déplacé.',
            readonly: 'Affiche l’ordre sans permettre de le modifier.',
          },
          'tag-input': {
            ariaLabelledby:
              'Identifiants des éléments dont le texte nomme le champ, comme un libellé placé hors du composant, transmis à l’attribut natif aria-labelledby.',
            disabled: 'Désactive le champ.',
            errorMsg:
              'Message d’erreur affiché sous le champ, remplaçant l’indication et marquant le champ comme invalide.',
            hint: 'Texte d’aide affiché sous le champ, masqué en cas d’erreur.',
            id: 'id appliqué au champ natif et au for du libellé, généré automatiquement si omis.',
            labelIcon: "Composant d'icône facultatif affiché avant le texte du libellé.",
            label: 'Libellé affiché au-dessus du champ.',
            readonly: 'Affiche le champ en lecture seule.',
            required: 'Marque le champ comme requis.',
            optional:
              'Ajoute une mention atténuée « (facultatif) » après le libellé, sauf si required est aussi défini.',
            size: 'Taille visuelle du champ.',
            placeholder: 'Texte indicatif affiché tant qu’il n’y a pas d’étiquette.',
            suggestions:
              'Étiquettes proposées dans une liste sous le champ, filtrées selon la saisie.',
            separators:
              'Caractères qui terminent une étiquette à la saisie et découpent le texte collé, avec les sauts de ligne.',
            maxTags: 'Nombre maximal d’étiquettes acceptées par le champ.',
            validateTag:
              'Vérifie chaque étiquette avant son ajout ; le message renvoyé s’affiche sous le champ.',
            value: 'Les étiquettes du champ, liables dans les deux sens via [(value)].',
            changed:
              'Émis avec la liste complète chaque fois que l’utilisateur ajoute ou supprime une étiquette.',
            focused: 'Émis lorsque le focus entre dans le champ.',
            blurred: 'Émis lorsque le focus quitte le champ.',
          },
          lightbox: {
            ariaLabelledby:
              'Identifiants des éléments dont le texte nomme le composant, comme un titre, utilisés à la place d’ariaLabel.',
            size: 'Taille visuelle des commandes et des légendes.',
            loop: 'Mène de la dernière photo à la première et de la première à la dernière.',
            photos:
              'Les photos à afficher, chacune avec un src, un texte alternatif, et une miniature et une légende facultatives.',
            opened:
              'Émis à l’ouverture d’une photo, avec sa position comptée à partir de 0.',
            closed: 'Émis à la fermeture de la photo ouverte.',
            open: 'Ouvre la photo à la position donnée, comptée à partir de 0.',
            close: 'Ferme la photo ouverte et place le focus sur sa miniature.',
          },
          calendar: {
            ariaLabelledby:
              'Identifiants des éléments dont le texte nomme le composant, comme un titre, utilisés à la place d’ariaLabel.',
            size: 'Taille visuelle du calendrier.',
            disabled:
              'Rend indisponibles toutes les dates et la navigation entre les mois.',
            mode: 'Choisit une seule date, ou une date de début et une date de fin en mode range, où seules les deux extrémités doivent être des jours disponibles.',
            minDate:
              'Date la plus ancienne sélectionnable ; les dates antérieures sont désactivées dans le calendrier.',
            maxDate:
              'Date la plus tardive sélectionnable ; les dates suivantes sont désactivées dans le calendrier.',
            disabledWeekdays:
              'Jours de la semaine non sélectionnables, sous forme de nombres de 0 pour dimanche à 6 pour samedi.',
            disabledDates:
              'Dates isolées et plages inclusives avec début et fin non sélectionnables, en plus des bornes minDate et maxDate.',
            weekStartsOn:
              'Premier jour de la semaine dans la grille du calendrier (0 pour dimanche, 1 pour lundi).',
            locale:
              'Balise de locale BCP 47 pour le formatage des dates, revenant à la locale globale si omise.',
            value: 'Date sélectionnée actuelle, liable en deux sens via [(value)].',
            range:
              'Dates de début et de fin sélectionnées en mode range, liables en deux sens via [(range)].',
            changed: 'Émis lorsque l’utilisateur choisit une date.',
            rangeChanged:
              'Émis en mode range lorsque l’utilisateur choisit la seconde extrémité d’une plage.',
            label: 'Libellé affiché au-dessus du champ.',
            labelIcon: "Composant d'icône facultatif affiché avant le texte du libellé.",
            hint: 'Texte d’aide affiché sous le champ, masqué en cas d’erreur.',
            errorMsg:
              'Message d’erreur affiché sous le champ, remplaçant l’indication et marquant le champ comme invalide.',
            required: 'Marque le champ comme requis.',
            optional:
              'Ajoute une mention atténuée « (facultatif) » après le libellé, sauf si required est aussi défini.',
            readonly:
              'Empêche de choisir des dates, tout en laissant parcourir les mois.',
            monthChanged:
              'Émis avec le premier jour du mois affiché, pour le mois d’ouverture et chacun des suivants, afin de charger ses disponibilités.',
            id: 'id appliqué au champ et au for du libellé, généré automatiquement si omis.',
          },
          carousel: {
            next: 'Affiche la diapositive suivante, ou reste sur la dernière sans loop.',
            previous:
              'Affiche la diapositive précédente, ou reste sur la première sans loop.',
            ariaLabelledby:
              'Identifiants des éléments dont le texte nomme le composant, comme un titre, utilisés à la place d’ariaLabel.',
            size: 'Taille visuelle des commandes précédent, suivant, pause et des points.',
            index:
              'Position de la diapositive affichée, comptée à partir de 0, liable en deux sens via [(index)].',
            loop: 'Mène de la dernière diapositive à la première et de la première à la dernière ; autoplay tourne toujours en boucle.',
            autoplay:
              'Fait défiler les diapositives d’elles-mêmes, avec un bouton pour les mettre en pause ; s’arrête sous le pointeur ou le focus clavier, et attend le bouton si le visiteur préfère moins d’animations.',
            interval:
              'Durée d’affichage de chaque diapositive en millisecondes avec autoplay.',
            slidesPerView:
              'Nombre maximal de diapositives affichées à la fois ; il y en a moins lorsqu’elles deviendraient plus étroites que minSlideWidth.',
            minSlideWidth:
              'Largeur minimale d’une diapositive, en pixels, avant qu’il s’en affiche moins à la fois.',
            peek: 'Pixels de la diapositive suivante laissés visibles au bord, jusqu’à un quart du carrousel.',
            gap: 'Pixels entre les diapositives, lorsque plusieurs sont visibles.',
          },
          'carousel-slide': {
            label:
              'Nomme la diapositive pour les lecteurs d’écran, avant sa position parmi les autres.',
          },
          'bar-chart': {
            ariaLabelledby:
              'Identifiants des éléments dont le texte nomme le composant, comme un titre, utilisés à la place d’ariaLabel.',
            labels:
              'Libellés de catégorie le long de l’axe des catégories, un par valeur.',
            series:
              'Les séries à tracer, chacune avec un nom, une valeur par libellé et une couleur facultative.',
            orientation:
              'Sens dans lequel les barres s’étendent depuis la ligne de base.',
            stacked:
              'Empile les séries de chaque libellé en une seule barre au lieu de les regrouper côte à côte.',
            showGrid:
              'Trace des lignes de grille à chaque graduation de l’axe des valeurs.',
            showLegend:
              'Affiche une légende sous le graphique lorsqu’il trace plus d’une série.',
            showValues:
              'Affiche la valeur de chaque barre à son extrémité, ou le total de chaque pile en mode empilé.',
            height:
              'Hauteur de la zone de tracé en pixels ; la largeur remplit le conteneur.',
            size: 'Taille visuelle du texte de l’axe, de la légende et de l’infobulle.',
            animation:
              'Animation d’entrée, rejouée à chaque changement des données : croissance depuis la ligne de base, cascade d’un libellé après l’autre, fondu ou aucune.',
            animationDuration: 'Durée de l’animation d’entrée en millisecondes.',
            formatValue:
              'Formate les valeurs sur l’axe, dans l’infobulle et dans le tableau de données ; groupées selon la locale active par défaut.',
            pointClick:
              'Émis lorsqu’une barre est cliquée, ou choisie avec Entrée ou Espace.',
            activePointChange:
              'Émis lorsque la barre mise en évidence change via le pointeur ou le clavier, avec null une fois effacée.',
            showAxisBreak:
              "Dans un graphique vertical aux valeurs toutes positives, fait partir l'axe des valeurs près de la barre la plus courte plutôt que de zéro et signale la coupure par un symbole.",
            xLabelOrientation:
              'Disposition des libellés de catégorie sous un graphique vertical : horizontaux, à 45 degrés, à 90 degrés ou automatique, qui les tourne de 45 puis 90 degrés quand ils se serrent.',
            referenceLines:
              'Lignes pointillées qui traversent la zone de tracé à des valeurs fixées, comme un objectif ou une moyenne, chacune avec un libellé et une couleur facultatifs ; l’axe des valeurs s’élargit pour les inclure.',
          },
          'candlestick-chart': {
            ariaLabelledby:
              'Identifiants des éléments dont le texte nomme le composant, comme un titre, utilisés à la place d’ariaLabel.',
            data: 'Les chandeliers à dessiner, du plus ancien au plus récent, chacun avec un libellé et ses cours d’ouverture, plus haut, plus bas et de clôture ; un chandelier auquel il manque un cours laisse un vide. Un volume facultatif dessine une barre dans le panneau de volume sous les chandeliers.',
            visibleXSpan:
              'Nombre de chandeliers affichés à la fois ; des données plus longues s’ouvrent sur leurs chandeliers les plus récents et se déplacent au pavé tactile, avec Maj + molette, par glisser ou aux flèches, l’axe des cours et l’axe des volumes s’ajustant aux chandeliers visibles. Un pincement sur le trackpad ou Ctrl + molette élargit ou resserre la fenêtre.',
            hollow:
              'Dessine les chandeliers haussiers en contour et les baissiers pleins, pour que le sens se lise sans la couleur.',
            risingColor:
              'Toute couleur CSS pour les chandeliers haussiers ; la couleur de succès par défaut.',
            fallingColor:
              'Toute couleur CSS pour les chandeliers baissiers ; la couleur d’erreur par défaut.',
            showGrid:
              'Trace des lignes de grille à chaque graduation de l’axe des cours et de l’axe des volumes.',
            showVolume:
              'Dessine sous les chandeliers un panneau de barres de volume, avec son propre axe, dès qu’un chandelier porte un volume ; le volume reste dans l’infobulle et le tableau de données dans tous les cas.',
            xLabelOrientation:
              'Disposition des libellés de période : horizontaux, à 45 degrés, à 90 degrés ou automatique, qui les tourne de 45 puis 90 degrés quand ils se serrent.',
            referenceLines:
              'Lignes pointillées en travers du graphique à des cours donnés, comme un prix d’achat ou une moyenne mobile, chacune avec un libellé et une couleur facultatifs ; l’axe des cours s’élargit pour les inclure.',
            height:
              'Hauteur de la zone de tracé en pixels ; la largeur remplit le conteneur.',
            size: 'Taille visuelle du texte de l’axe et de l’infobulle.',
            animation:
              'Animation d’entrée, rejouée à chaque changement des données : croissance de chaque chandelier depuis son cours d’ouverture, cascade d’un chandelier après l’autre, fondu ou aucune.',
            animationDuration: 'Durée de l’animation d’entrée en millisecondes.',
            formatValue:
              'Formate les valeurs sur l’axe, dans l’infobulle et dans le tableau de données ; groupées selon la locale active par défaut.',
            formatVolume:
              'Formate les volumes sur l’axe des volumes, dans l’infobulle et dans le tableau de données ; une forme abrégée selon la locale active, comme 1,2 M, par défaut.',
            candleClick:
              'Émis lorsqu’un chandelier est cliqué, ou choisi avec Entrée ou Espace.',
            activeCandleChange:
              'Émis lorsque le chandelier mis en évidence change via le pointeur ou le clavier, avec null une fois effacé.',
            visibleRangeChange:
              'Émis avec le début et la fin de la plage visible, comptés en chandeliers, chaque fois qu’un graphique fenêtré se déplace. Se déclenche aussi lors d’un zoom sur la fenêtre.',
          },
          'waterfall-chart': {
            ariaLabelledby:
              'Identifiants des éléments dont le texte nomme le composant, comme un titre, utilisés à la place d’ariaLabel.',
            data: 'Les étapes à dessiner, dans l’ordre, chacune avec un libellé et la hausse ou la baisse qu’elle apporte au total cumulé ; une étape de total repose sur la ligne de base avec le total cumulé jusque-là, ou le remet à sa propre valeur, comme un solde d’ouverture. Une variation sans valeur laisse un vide.',
            risingColor:
              'Toute couleur CSS pour les hausses ; la couleur de succès par défaut.',
            fallingColor:
              'Toute couleur CSS pour les baisses ; la couleur d’erreur par défaut.',
            totalColor:
              'Toute couleur CSS pour les totaux ; la première couleur de la palette des graphiques par défaut.',
            showGrid:
              'Trace des lignes de grille à chaque graduation de l’axe des valeurs.',
            showValues:
              'Affiche chaque variation avec son signe et chaque total au-delà de l’extrémité de sa barre.',
            showConnectors:
              'Relie chaque barre à la suivante au niveau du total cumulé entre elles.',
            xLabelOrientation:
              'Disposition des libellés d’étape : horizontaux, à 45 degrés, à 90 degrés ou automatique, qui les tourne de 45 puis 90 degrés quand ils se serrent.',
            referenceLines:
              'Lignes pointillées qui traversent la zone de tracé à des valeurs fixées, comme un objectif ou une moyenne, chacune avec un libellé et une couleur facultatifs ; l’axe des valeurs s’élargit pour les inclure.',
            height:
              'Hauteur de la zone de tracé en pixels ; la largeur remplit le conteneur.',
            size: 'Taille visuelle du texte de l’axe et de l’infobulle.',
            animation:
              'Animation d’entrée, rejouée à chaque changement des données : croissance de chaque barre depuis le niveau où elle commence, cascade d’une étape après l’autre, fondu ou aucune.',
            animationDuration: 'Durée de l’animation d’entrée en millisecondes.',
            formatValue:
              'Formate les valeurs sur l’axe, dans l’infobulle et dans le tableau de données ; groupées selon la locale active par défaut.',
            stepClick:
              'Émis lorsqu’une barre est cliquée, ou choisie avec Entrée ou Espace.',
            activeStepChange:
              'Émis lorsque la barre mise en évidence change via le pointeur ou le clavier, avec null une fois effacée.',
          },
          heatmap: {
            ariaLabelledby:
              'Identifiants des éléments dont le texte nomme le composant, comme un titre, utilisés à la place d’ariaLabel.',
            rows: 'Libellés des lignes, de haut en bas ; chacun nomme un tableau de valeurs.',
            columns:
              'Libellés des colonnes, de gauche à droite ; chacun nomme une valeur de chaque ligne.',
            values:
              'Un tableau par ligne avec une valeur par colonne ; une valeur null ou absente laisse sa cellule vide.',
            scale:
              'Correspondance entre valeurs et couleurs : une teinte allant de pâle à intense pour une échelle séquentielle, ou deux teintes partant d’un milieu neutre pour une échelle divergente.',
            min: 'Valeur à l’extrémité basse de l’échelle ; la plus petite valeur par défaut. Les valeurs inférieures prennent la couleur de l’extrémité.',
            max: 'Valeur à l’extrémité haute de l’échelle ; la plus grande valeur par défaut. Les valeurs supérieures prennent la couleur de l’extrémité.',
            midpoint:
              'Valeur au milieu neutre d’une échelle divergente ; l’échelle s’étend de part et d’autre aussi loin que l’extrémité la plus éloignée, afin que des écarts égaux aient la même intensité.',
            color:
              'Toute couleur CSS pour une échelle séquentielle ; la première couleur de la palette des graphiques par défaut.',
            lowColor:
              'Toute couleur CSS pour les valeurs sous le milieu d’une échelle divergente ; la couleur d’erreur par défaut.',
            highColor:
              'Toute couleur CSS pour les valeurs au-dessus du milieu d’une échelle divergente ; la couleur de succès par défaut.',
            showValues: 'Affiche chaque valeur dans sa cellule, là où elle tient.',
            showLegend:
              'Affiche l’échelle de couleurs, avec ses valeurs extrêmes, sous la grille.',
            xLabelOrientation:
              'Disposition des libellés de colonne : horizontaux, à 45 degrés, à 90 degrés ou automatique, qui les tourne de 45 puis 90 degrés quand ils se serrent.',
            height:
              'Hauteur de la zone de tracé en pixels ; la largeur remplit le conteneur.',
            size: 'Taille visuelle du texte des libellés, des valeurs, de la légende et de l’infobulle.',
            animation:
              'Animation d’entrée, rejouée à chaque changement des données : faire apparaître toutes les cellules ensemble, en cascade depuis le coin supérieur gauche, ou aucune.',
            animationDuration: 'Durée de l’animation d’entrée en millisecondes.',
            formatValue:
              'Formate les valeurs dans les cellules, la légende, l’infobulle et le tableau de données ; groupées selon la locale active par défaut.',
            cellClick:
              'Émis lorsqu’une cellule est cliquée, ou choisie avec Entrée ou Espace.',
            activeCellChange:
              'Émis lorsque la cellule mise en évidence change via le pointeur ou le clavier, avec null une fois effacée.',
          },
          treemap: {
            ariaLabelledby:
              'Identifiants des éléments dont le texte nomme le composant, comme un titre, utilisés à la place d’ariaLabel.',
            data: 'Les éléments à dessiner, chacun avec un libellé et une valeur qui dimensionne sa tuile, ainsi qu’une variation et une couleur facultatives ; un élément sans valeur positive ne dessine aucune tuile.',
            color:
              'Toute couleur CSS pour toutes les tuiles ; la première couleur de la palette des graphiques par défaut.',
            colorByChange:
              'Colore plutôt chaque tuile selon sa variation : les hausses et les baisses prennent les tons positif et négatif, d’autant plus intenses que la variation est grande, et une tuile sans variation reste neutre.',
            changeRange:
              'Ampleur de la variation à laquelle une tuile atteint sa pleine couleur ; la plus grande variation par défaut.',
            risingColor:
              'Toute couleur CSS pour les hausses ; la couleur de succès par défaut.',
            fallingColor:
              'Toute couleur CSS pour les baisses ; la couleur d’erreur par défaut.',
            showValues:
              'Affiche la valeur de chaque tuile, ou sa variation lorsqu’elle est colorée selon la variation, sous son libellé là où elle tient.',
            height:
              'Hauteur de la zone de tracé en pixels ; la largeur remplit le conteneur.',
            size: 'Taille visuelle du texte des libellés, des valeurs et de l’infobulle.',
            animation:
              'Animation d’entrée, rejouée à chaque changement des données : faire grandir chaque tuile depuis son centre, fondu, ou aucune.',
            animationDuration: 'Durée de l’animation d’entrée en millisecondes.',
            formatValue:
              'Formate les valeurs sur les tuiles, dans l’infobulle et dans le tableau de données ; groupées selon la locale active par défaut.',
            formatChange:
              'Formate les variations, qui prennent alors un signe plus lorsqu’elles sont positives ; formatValue par défaut.',
            tileClick:
              'Émis lorsqu’une tuile est cliquée, ou choisie avec Entrée ou Espace.',
            activeTileChange:
              'Émis lorsque la tuile mise en évidence change via le pointeur ou le clavier, avec null une fois effacée.',
          },
          'scatter-chart': {
            ariaLabelledby:
              'Identifiants des éléments dont le texte nomme le composant, comme un titre, utilisés à la place d’ariaLabel.',
            series:
              'Les séries à tracer, chacune avec un nom, une couleur facultative et ses points : une valeur x et une valeur y, un libellé facultatif comme un sentier, et une taille facultative qui transforme le point en bulle. Un point sans x ou y fini est ignoré.',
            xTitle:
              'Nom de l’axe horizontal, comme Distance ; affiché sous l’axe et lu avec chaque point.',
            yTitle:
              'Nom de l’axe vertical, comme Dénivelé ; affiché à côté de l’axe et lu avec chaque point.',
            sizeTitle:
              'Nom de la taille des bulles, comme Durée ; affiché dans l’infobulle et lu avec chaque point.',
            maxBubbleRadius:
              'Rayon en pixels de la plus grande bulle ; les autres sont réduites selon leur aire.',
            showGrid: 'Trace des lignes de grille à chaque graduation des deux axes.',
            showLegend:
              'Affiche une légende sous le graphique lorsqu’il trace plus d’une série.',
            referenceLines:
              'Lignes pointillées qui traversent la zone de tracé à des valeurs y fixées, comme un dénivelé cible, chacune avec un libellé et une couleur facultatifs ; l’axe vertical s’élargit pour les inclure.',
            xReferenceLines:
              'Lignes pointillées qui montent dans la zone de tracé à des valeurs x fixées, comme une limite de distance, chacune avec un libellé et une couleur facultatifs ; l’axe horizontal s’élargit pour les inclure.',
            height:
              'Hauteur de la zone de tracé en pixels ; la largeur remplit le conteneur.',
            size: 'Taille visuelle du texte de l’axe, de la légende et de l’infobulle.',
            animation:
              'Animation d’entrée, rejouée à chaque changement des données : faire surgir chaque point depuis son centre, de gauche à droite, fondu, ou aucune.',
            animationDuration: 'Durée de l’animation d’entrée en millisecondes.',
            formatX:
              'Formate les valeurs x sur l’axe, dans l’infobulle et dans le tableau de données ; groupées selon la locale active par défaut.',
            formatY:
              'Formate les valeurs y sur l’axe, dans l’infobulle et dans le tableau de données ; groupées selon la locale active par défaut.',
            formatSize:
              'Formate les tailles des bulles dans l’infobulle et dans le tableau de données ; groupées selon la locale active par défaut.',
            pointClick:
              'Émis lorsqu’un point est cliqué, ou choisi avec Entrée ou Espace.',
            activePointChange:
              'Émis lorsque le point mis en évidence change via le pointeur ou le clavier, avec null une fois effacé.',
          },
          'line-chart': {
            stacked:
              'Pose chaque série sur les précédentes sous forme d’aire remplie, la hauteur de la pile étant leur total.',
            ariaLabelledby:
              'Identifiants des éléments dont le texte nomme le composant, comme un titre, utilisés à la place d’ariaLabel.',
            labels:
              'Nom de chaque point, un par valeur, qui titre son infobulle et sa ligne du tableau de données ; libelle aussi l’axe des x sauf si xTicks est défini.',
            series:
              'Les séries à tracer, chacune avec un nom, une valeur par libellé (null laisse un vide) et une couleur facultative.',
            xValues:
              'Position de chaque point le long de l’axe des x, une par valeur dans l’ordre croissant, pour que les points soient espacés proportionnellement ; répartis régulièrement par index si non définie.',
            xTicks:
              'Repères libellés tracés le long de l’axe des x à la place des libellés par point, chacun à sa valeur sur l’échelle x ; ils n’ont pas à coïncider avec un point. L’axe s’élargit pour inclure les graduations situées au-delà des points.',
            showAxisBreak:
              "Signale par un symbole de rupture le pied d'un axe y qui ne descend pas jusqu'à zéro.",
            xLabelOrientation:
              "Disposition des libellés de l'axe x : horizontaux, à 45 degrés, à 90 degrés ou automatique, qui les garde horizontaux tant qu'ils tiennent puis les tourne de 45 puis 90 degrés quand ils se serrent.",
            visibleXSpan:
              'Largeur de la plage x affichée à la fois, dans les unités de xValues (ou des index) ; des données plus longues s’ouvrent sur leur partie la plus récente et se déplacent au pavé tactile, avec Maj + molette, par glisser ou aux flèches, l’axe des y s’ajustant aux points visibles. Un pincement sur le trackpad ou Ctrl + molette élargit ou resserre la fenêtre.',
            curve: 'Manière dont la ligne s’incurve entre les points.',
            showArea: 'Remplit l’aire sous chaque ligne d’un léger voile de sa couleur.',
            showPoints: 'Marque chaque valeur d’un point.',
            connectGaps:
              'Prolonge chaque ligne par-dessus ses valeurs manquantes au lieu de l’interrompre, afin que des séries mesurées à des points différents restent chacune une seule ligne.',
            showGrid:
              'Trace des lignes de grille horizontales à chaque graduation de l’axe des y.',
            showLegend:
              'Affiche une légende sous le graphique lorsqu’il trace plus d’une série.',
            yMin: 'Borne inférieure de l’axe des y ; déduite des données si non définie.',
            yMax: 'Borne supérieure de l’axe des y ; déduite des données si non définie.',
            maxYStep:
              'Écart maximal entre les graduations de l’axe des y ; une plage plus large reçoit davantage de graduations plutôt que des écarts plus grands.',
            height:
              'Hauteur de la zone de tracé en pixels ; la largeur remplit le conteneur.',
            size: 'Taille visuelle du texte de l’axe, de la légende et de l’infobulle.',
            animation:
              'Animation d’entrée, rejouée à chaque changement des données : tracé de chaque ligne, dévoilement de gauche à droite, fondu, montée depuis la ligne de base ou aucune.',
            animationDuration: 'Durée de l’animation d’entrée en millisecondes.',
            formatValue:
              'Formate les valeurs sur l’axe, dans l’infobulle et dans le tableau de données ; groupées selon la locale active par défaut.',
            pointClick:
              'Émis lorsqu’un point est cliqué, ou choisi avec Entrée ou Espace.',
            activePointChange:
              'Émis lorsque le point mis en évidence change via le pointeur ou le clavier, avec null une fois effacé.',
            visibleRangeChange:
              'Émis avec le début et la fin de la plage x visible chaque fois qu’un graphique fenêtré se déplace. Se déclenche aussi lors d’un zoom sur la fenêtre.',
            referenceLines:
              'Lignes pointillées qui traversent la zone de tracé à des valeurs fixées, comme un objectif ou une moyenne, chacune avec un libellé et une couleur facultatifs ; l’axe des y s’élargit pour les inclure, sauf si yMin ou yMax les coupe.',
          },
          'pie-chart': {
            ariaLabelledby:
              'Identifiants des éléments dont le texte nomme le composant, comme un titre, utilisés à la place d’ariaLabel.',
            data: 'Les parts à dessiner dans le sens horaire à partir de midi, chacune avec un libellé, une valeur et une couleur facultative.',
            variant: 'Un disque plein, ou un anneau au centre vide.',
            showLegend: 'Affiche sous le graphique une légende de toutes les parts.',
            showPercentages:
              'Ajoute à l’entrée de légende de chaque part sa proportion du total.',
            height:
              'Diamètre maximal du graphique en pixels ; il se réduit pour tenir dans un conteneur plus étroit.',
            size: 'Taille visuelle du texte de la légende et de l’infobulle.',
            animation:
              'Animation d’entrée, rejouée à chaque changement des données : balayage dans le sens horaire, croissance depuis le centre, fondu ou aucune.',
            animationDuration: 'Durée de l’animation d’entrée en millisecondes.',
            formatValue:
              'Formate les valeurs dans l’infobulle et dans le tableau de données ; groupées selon la locale active par défaut.',
            sliceClick:
              'Émis lorsqu’une part est cliquée, ou choisie avec Entrée ou Espace.',
            activeSliceChange:
              'Émis lorsque la part mise en évidence change via le pointeur ou le clavier, avec null une fois effacée.',
            showTotal: 'Affiche le total de toutes les parts au centre d’un anneau.',
            totalLabel:
              'Légende sous le total d’un anneau ; par défaut, « Total » dans la langue active.',
          },
          sparkline: {
            ariaLabelledby:
              'Identifiants des éléments dont le texte nomme le composant, comme un titre, utilisés à la place d’ariaLabel.',
            data: 'Les valeurs à tracer, de la plus ancienne à la plus récente ; null laisse un vide.',
            variant:
              'Dessine les valeurs sous forme de ligne, de ligne au-dessus d’une aire remplie, ou de barres.',
            curve:
              'Comment une ligne ou une aire s’infléchit entre les valeurs : droite, lissée ou en escalier.',
            markers:
              'Valeurs mises en évidence : la plus récente, la plus récente avec la plus haute et la plus basse, toutes les valeurs, ou aucune. Une ligne ou une aire les marque d’un point ; sur les barres, les autres sont estompées.',
            color:
              'N’importe quelle couleur CSS ; par défaut, la première couleur de la palette des graphiques.',
            startAtZero:
              'Fait partir de zéro l’échelle d’une ligne ou d’une aire, pour que la hauteur montre la taille réelle de chaque valeur plutôt qu’un gros plan de leurs variations. Les barres partent toujours de zéro.',
            showTooltip:
              'Affiche la valeur sous le pointeur dans une infobulle, au survol ou pendant qu’un doigt glisse dessus.',
            height: 'Hauteur en pixels ; la largeur remplit le conteneur.',
            animation:
              'Animation d’entrée, rejouée à chaque changement des données : tracer la ligne ou faire pousser les barres, apparaître en fondu, ou aucune.',
            animationDuration: 'Durée de l’animation d’entrée en millisecondes.',
            formatValue:
              'Met en forme les valeurs de l’infobulle et celles lues aux technologies d’assistance ; groupées selon la langue active par défaut.',
          },
          stat: {
            label: 'Nom de l’indicateur, affiché au-dessus.',
            value: 'La valeur pour la période en cours.',
            previousValue:
              'La valeur pour la période précédente ; la variation par rapport à elle s’affiche sous la valeur.',
            changeFormat:
              'Affiche la variation en pourcentage de la valeur précédente ou en différence ; une variation depuis zéro s’affiche toujours en différence.',
            invertTone:
              'Considère une hausse comme mauvaise et une baisse comme bonne, comme pour des coûts, en inversant les tonalités positive et négative.',
            caption:
              'Texte après la variation, par exemple « par rapport au mois dernier ».',
            sparkline:
              'Valeurs d’une sparkline sous l’indicateur, de la plus ancienne à la plus récente ; null laisse un vide.',
            sparklineVariant:
              'Dessine la sparkline sous forme de ligne, de ligne au-dessus d’une aire remplie ou de barres.',
            variant:
              'Une tuile bordée, un fond discret ou aucune surface, pour se placer dans une carte.',
            size: 'Taille visuelle du texte, des espacements et de la sparkline.',
            formatValue:
              'Formate la valeur, une variation absolue et les valeurs de la sparkline ; groupées selon la langue active par défaut.',
          },
          gauge: {
            ariaLabelledby:
              'Identifiants des éléments dont le texte nomme le composant, comme un titre, utilisés à la place d’ariaLabel.',
            value:
              'La valeur à afficher ; une valeur hors de l’échelle remplit l’arc jusqu’à l’extrémité la plus proche.',
            min: 'Début de l’échelle, à l’extrémité gauche de l’arc.',
            max: 'Fin de l’échelle, à l’extrémité droite de l’arc.',
            bands:
              'Portions de l’échelle tracées dans un anneau autour de l’arc, chacune avec un début, une fin, ainsi qu’un libellé et une couleur facultatifs ; une valeur à la limite de deux plages appartient à la suivante.',
            caption:
              'Texte sous la valeur ; par défaut, le libellé de la plage où se trouve la valeur.',
            color:
              'Toute couleur CSS pour l’arc ; par défaut, la couleur de la plage où se trouve la valeur, ou la première couleur de la palette des graphiques.',
            showLimits: 'Affiche le minimum et le maximum sous les extrémités de l’arc.',
            width:
              'Largeur maximale de la jauge en pixels ; elle se réduit dans un conteneur plus étroit.',
            size: 'Taille visuelle de la légende et des limites.',
            animation:
              'Animation d’entrée, rejouée à chaque changement des réglages d’animation : remplir l’arc jusqu’à la valeur, apparition en fondu ou aucune. Les deux font aussi glisser l’arc en douceur vers chaque nouvelle valeur.',
            animationDuration:
              'Durée de l’animation d’entrée, et du passage à une nouvelle valeur, en millisecondes.',
            formatValue:
              'Formate la valeur, les limites et les valeurs lues à voix haute ; groupées selon la langue active par défaut.',
          },
          timeline: {
            items: 'Les événements à afficher, dans l’ordre.',
            orientation: 'Sens dans lequel la frise chronologique se déroule.',
            align:
              'Placement du contenu par rapport à la ligne ; alternate ne s’applique qu’aux frises verticales.',
            size: 'Taille visuelle de la frise chronologique.',
          },
          toast: {
            size: 'Taille visuelle appliquée à chaque toast de la pile.',
            position: 'Coin ou bord de la fenêtre où la pile de toasts est ancrée.',
            dismissible: 'Affiche un bouton de fermeture sur chaque toast.',
            'ToastService.show':
              'Affiche un toast et renvoie son id. Son message et son titre acceptent une chaîne simple ou des segments mis en avant. Une action ajoute un bouton qui ferme aussi le toast.',
            'ToastService.success': 'Affiche un toast de succès et renvoie son id.',
            'ToastService.error': 'Affiche un toast d’erreur et renvoie son id.',
            'ToastService.warning': 'Affiche un toast d’avertissement et renvoie son id.',
            'ToastService.info': 'Affiche un toast d’information et renvoie son id.',
            'ToastService.dismiss':
              'Supprime le toast portant l’id indiqué, s’il est encore affiché.',
            'ToastService.clear': 'Supprime tous les toasts actuellement affichés.',
            'ToastService.pause':
              'Suspend tous les comptes à rebours de fermeture automatique en conservant le temps restant de chaque toast.',
            'ToastService.resume': 'Reprend les comptes à rebours suspendus par pause.',
          },
          input: {
            ariaLabelledby:
              'Identifiants des éléments dont le texte nomme le champ, comme un libellé placé hors du composant, transmis à l’attribut natif aria-labelledby.',
            changed: 'Émis avec la nouvelle valeur à chaque changement.',
            spellcheck:
              'Valeur de l’attribut natif spellcheck, laissée au réglage par défaut du navigateur si elle n’est pas définie.',
            keepIcon:
              'Garde l’icône de tête visible tant que le champ a une valeur ; avec false, l’icône n’apparaît qu’avec le placeholder.',
            role: 'Rôle ARIA appliqué au champ natif, p. ex. combobox pour un hôte de saisie semi-automatique.',
            ariaExpanded:
              'État déplié d’une fenêtre contextuelle contrôlée, transmis via aria-expanded.',
            ariaControls:
              'id de l’élément contextuel que le champ contrôle, transmis via aria-controls.',
            ariaActivedescendant:
              'id de l’option active dans la fenêtre contextuelle contrôlée, transmis via aria-activedescendant.',
            ariaAutocomplete:
              'Indice de comportement de saisie semi-automatique, transmis via aria-autocomplete.',
            labelIcon: "Composant d'icône facultatif affiché avant le texte du libellé.",
            label: 'Libellé affiché au-dessus du champ.',
            type: 'Type natif du champ (password ajoute un bouton afficher/masquer intégré).',
            placeholder: 'Texte indicatif affiché lorsque le champ est vide.',
            typedPlaceholder:
              'Indications tapées caractère par caractère dans le champ vide avec un curseur clignotant, chacune remplacée par la suivante en boucle ; avec le mouvement réduit, elles changent d’un bloc. Remplace placeholder lorsqu’il est défini.',
            size: 'Taille visuelle du champ.',
            hint: 'Texte d’aide affiché sous le champ, masqué en cas d’erreur.',
            errorMsg:
              'Message d’erreur affiché sous le champ, remplaçant l’indication et marquant le champ comme invalide.',
            disabled: 'Désactive le champ.',
            readonly: 'Affiche le champ en lecture seule.',
            required: 'Marque le champ comme requis.',
            optional:
              'Ajoute une mention atténuée « (facultatif) » après le libellé, sauf si required est aussi défini.',
            autocomplete: 'Valeur de l’attribut natif autocomplete.',
            list: 'id d’un <datalist> à associer pour les suggestions natives.',
            autofocus: 'Place le focus sur le champ une fois, après son premier rendu.',
            showPasswordToggle:
              'Affiche le bouton afficher/masquer pour les champs password.',
            clearable:
              'Affiche un bouton d’effacement lorsque le champ contient une valeur.',
            id: 'id appliqué au champ natif et au for du libellé, généré automatiquement si omis.',
            value: 'Valeur actuelle du champ, liable en deux sens via [(value)].',
            blurred: 'Émis lorsque le champ perd le focus.',
            focused: 'Émis lorsque le champ reçoit le focus.',
            clear: 'Efface la valeur actuelle et redonne le focus au champ.',
            focus: 'Place le focus clavier sur le champ natif sous-jacent.',
            togglePasswordVisibility:
              'Bascule l’affichage du mot de passe pour les champs type="password".',
            icon: 'Composant d’icône de tête affiché avant le texte.',
            maxLength: 'Nombre maximal de caractères acceptés par le champ.',
            minLength:
              'Nombre minimal de caractères, transmis en tant qu’attribut natif minlength.',
          },
          'number-input': {
            allowNegative:
              'Si les valeurs négatives sont autorisées ; avec false, la valeur ne descend pas sous 0.',
            ariaLabelledby:
              'Identifiants des éléments dont le texte nomme le champ, comme un libellé placé hors du composant, transmis à l’attribut natif aria-labelledby.',
            labelIcon: "Composant d'icône facultatif affiché avant le texte du libellé.",
            label: 'Libellé affiché au-dessus du champ.',
            placeholder: 'Texte indicatif affiché lorsque le champ est vide.',
            size: 'Taille visuelle du champ.',
            hint: 'Texte d’aide affiché sous le champ, masqué en cas d’erreur.',
            errorMsg:
              'Message d’erreur affiché sous le champ, remplaçant l’indication et marquant le champ comme invalide.',
            disabled: 'Désactive le champ.',
            readonly: 'Affiche le champ en lecture seule.',
            required: 'Marque le champ comme requis.',
            optional:
              'Ajoute une mention atténuée « (facultatif) » après le libellé, sauf si required est aussi défini.',
            min: 'Valeur minimale ; les valeurs saisies y sont ramenées à la perte du focus.',
            max: 'Valeur maximale ; les valeurs saisies y sont ramenées à la perte du focus.',
            step: 'Valeur ajoutée ou retranchée à chaque pas avec les touches fléchées.',
            decimals:
              'Nombre fixe de décimales, par exemple 2 pour 4.50 ; les valeurs saisies y sont arrondies à la perte du focus.',
            maxDigits:
              'Limite le nombre de caractères acceptés par le champ ainsi que sa largeur ; six caractères par défaut.',
            id: 'id appliqué au champ natif et au for du libellé, généré automatiquement si omis.',
            value:
              'Valeur actuelle du champ ; null quand vide, liable en deux sens via [(value)].',
            changed: 'Émis avec la nouvelle valeur à chaque changement.',
            focused: 'Émis lorsque le champ reçoit le focus.',
            blurred: 'Émis lorsque le champ perd le focus.',
            focus: 'Place le focus clavier sur le champ natif sous-jacent.',
          },
          accordion: {
            size: 'Taille visuelle de l’accordéon ; chaque élément en hérite.',
            multi: 'Permet de garder plusieurs éléments ouverts à la fois.',
            headingLevel:
              'Niveau de titre (1-6) appliqué à chaque en-tête d’élément, pour que l’accordéon s’insère dans le plan de la page.',
            highlightExpanded:
              "Teinte l'en-tête d'un élément ouvert et met son libellé, son icône et son chevron à la couleur de la marque, pour le distinguer des éléments fermés.",
            expandedValues:
              'Valeurs des éléments ouverts, liable en deux sens via [(expandedValues)] ; le définir ouvre des éléments dès le départ. Sans multi, seul le premier dans l’ordre du document reste ouvert.',
          },
          alert: {
            dismissible:
              'Affiche un bouton de fermeture permettant à l’utilisateur de fermer l’alerte.',
            variant:
              'Schéma de couleurs sémantique qui détermine l’icône et la palette de l’alerte.',
            visible:
              'Indique si l’alerte est affichée, liable en deux sens via [(visible)].',
            dismissed:
              'Émis lorsque l’utilisateur ferme l’alerte via son bouton de fermeture.',
            dismiss: 'Masque l’alerte et émet l’événement dismissed.',
            size: 'Met à l’échelle le texte, l’icône et l’espacement ensemble.',
            icon: 'Remplace l’icône de statut par défaut de la variante par n’importe quel composant d’icône.',
            live: 'Manière dont les technologies d’assistance annoncent l’alerte : auto interrompt pour error et warning et attend son tour pour les autres, assertive ou polite applique l’un des deux à chaque variante, et off n’annonce rien, pour un texte statique de la page.',
          },
          avatar: {
            src: 'URL de l’image à afficher ; bascule sur les initiales, puis sur une icône d’utilisateur générique.',
            alt: 'Texte alternatif de l’image de l’avatar.',
            initials: 'Initiales affichées lorsqu’aucune source d’image n’est fournie.',
            size: 'Préréglage de diamètre de l’avatar.',
            shape: 'Contour de l’avatar : rond ou carré arrondi.',
          },
          badge: {
            variant: 'Schéma de couleurs sémantique du badge.',
            size: 'Taille visuelle du badge.',
            shape:
              'Forme extérieure du badge (pill épouse le contenu, pin s’affiche en cercle pour les caractères uniques).',
            uppercase: 'Affiche le contenu entièrement en majuscules.',
          },
          button: {
            variant: 'Style visuel du bouton, déterminant sa couleur et son emphase.',
            size: 'Taille visuelle du bouton.',
            type: 'Attribut type natif appliqué à l’élément bouton sous-jacent.',
            disabled: 'Désactive le bouton et supprime les événements de clic.',
            loading:
              'Remplace le libellé par un indicateur de chargement tout en conservant la largeur rendue.',
            fullWidth: 'Étire le bouton pour remplir la largeur de son conteneur.',
            align:
              'Aligne le contenu d’un bouton plus large que lui, comme un bouton pleine largeur. Le début et la fin suivent le sens du texte.',
            uppercase: 'Affiche le libellé entièrement en majuscules.',
            ariaLabel:
              'Libellé accessible du bouton lorsque son contenu n’est pas suffisamment descriptif.',
            ariaCurrent:
              'Valeur de l’attribut natif aria-current, marquant le bouton comme l’élément actuel d’un ensemble.',
            clicked:
              'Émis lorsque le bouton est activé, supprimé lorsqu’il est désactivé ou en chargement.',
            icon: 'Composant d’icône optionnel rendu à gauche du libellé.',
            ariaLabelledby:
              'Identifiants des éléments dont le texte nomme le bouton, transmis à l’attribut natif aria-labelledby.',
            ariaDescribedby:
              'Identifiants des éléments qui décrivent le bouton, comme une indication, transmis à l’attribut natif aria-describedby.',
            ariaExpanded:
              'Indique si le contenu que le bouton affiche et masque est ouvert, transmis à l’attribut natif aria-expanded.',
            ariaControls:
              'Identifiant de l’élément que le bouton affiche, masque ou contrôle autrement, transmis à l’attribut natif aria-controls.',
            focus: 'Place le focus clavier sur le bouton natif sous-jacent.',
          },
          'button-link': {
            variant: 'Style visuel du lien, déterminant sa couleur et son emphase.',
            size: 'Taille visuelle du lien.',
            disabled:
              'Signale le lien comme indisponible via aria-disabled, le retire de l’ordre de tabulation et bloque la navigation.',
            fullWidth: 'Étire le lien pour remplir la largeur de son conteneur.',
            align:
              'Aligne le contenu d’un lien plus large que lui, comme un lien pleine largeur. Le début et la fin suivent le sens du texte.',
            uppercase: 'Affiche le libellé entièrement en majuscules.',
            icon: 'Composant d’icône optionnel rendu avant le libellé.',
          },
          card: {
            variant: 'Style visuel de la surface de la carte.',
            padding: 'Préréglage d’espacement appliqué à la zone de contenu de la carte.',
            headerAlign: 'Alignement horizontal du contenu de l’en-tête.',
            fullWidth: 'Étire la carte pour remplir la largeur disponible.',
            headerDivider: 'Affiche un séparateur entre l’en-tête et le corps.',
          },
          checkbox: {
            ariaLabelledby:
              'Identifiants des éléments dont le texte nomme le champ, comme un libellé placé hors du composant, transmis à l’attribut natif aria-labelledby.',
            truncate:
              'Tronque un libellé trop long pour sa colonne et révèle le texte complet dans une infobulle.',
            ariaLabel:
              'Nom accessible de la case à cocher lorsqu’aucun libellé visible n’est rendu.',
            checked: 'État coché actuel, liable en deux sens via [(checked)].',
            count: 'Valeur complémentaire affichée en grisé juste après le libellé.',
            disabled: 'Désactive la case à cocher.',
            readonly:
              'Garde le contrôle focalisable et annoncé tout en bloquant les modifications, contrairement à disabled.',
            errorMsg:
              'Message d’erreur affiché sous le champ, remplaçant l’indication et marquant le champ comme invalide.',
            hint: 'Texte d’aide affiché sous le champ, masqué en cas d’erreur.',
            id: 'id appliqué au champ natif et au for du libellé, généré automatiquement si omis.',
            indeterminate:
              'Affiche la case à cocher dans un état visuellement indéterminé.',
            label: 'Libellé textuel rendu à côté de la case à cocher.',
            required: 'Marque la case à cocher comme requise.',
            size: 'Taille visuelle de la case à cocher.',
            changed:
              'Émis avec le nouvel état coché chaque fois que l’utilisateur bascule la case à cocher.',
          },
          'code-input': {
            changed: 'Émis avec la nouvelle valeur à chaque changement.',
            disabled: 'Désactive toutes les cases de chiffres.',
            errorMsg:
              'Message d’erreur affiché sous le champ, remplaçant l’indication et marquant le champ comme invalide.',
            hint: 'Texte d’aide affiché sous le champ, masqué en cas d’erreur.',
            id: 'id appliqué aux cases de chiffres et au for du libellé, généré automatiquement si omis.',
            labelIcon: "Composant d'icône facultatif affiché avant le texte du libellé.",
            label: 'Libellé textuel rendu au-dessus du champ.',
            ariaLabelledby:
              'Identifiants des éléments dont le texte nomme le champ, comme un libellé placé hors du composant, transmis à l’attribut natif aria-labelledby.',
            length: 'Nombre de cases de chiffres composant le code.',
            placeholder: 'Texte indicatif réparti un caractère par cellule.',
            readonly: 'Affiche le champ en lecture seule.',
            required: 'Marque le champ comme requis.',
            optional:
              'Ajoute une mention atténuée « (facultatif) » après le libellé, sauf si required est aussi défini.',
            size: 'Taille visuelle de chaque case de chiffre.',
            value: 'Valeur actuelle du code, liable en deux sens via [(value)].',
            completed: 'Émis avec le code complet une fois chaque chiffre saisi.',
            focus:
              'Place le focus clavier sur le prochain chiffre vide (ou le dernier lorsque tout est rempli).',
            allowAllChars:
              'Autorise tout caractère non blanc ; sinon, seuls les chiffres sont acceptés.',
          },
          'color-picker': {
            compact:
              'Affiche le déclencheur comme une simple pastille, sans la valeur ni le bouton d’effacement.',
            ariaLabelledby:
              'Identifiants des éléments dont le texte nomme le champ, comme un libellé placé hors du composant, transmis à l’attribut natif aria-labelledby.',
            disabled: 'Désactive le champ.',
            errorMsg:
              'Message d’erreur affiché sous le champ, remplaçant l’indication et marquant le champ comme invalide.',
            format: 'Format de sortie de la valeur de couleur émise (hex, rgb ou hsl).',
            hint: 'Texte d’aide affiché sous le champ, masqué en cas d’erreur.',
            id: 'id appliqué au déclencheur et au for du libellé, généré automatiquement si omis.',
            labelIcon: "Composant d'icône facultatif affiché avant le texte du libellé.",
            label: 'Libellé textuel rendu au-dessus du champ.',
            placeholder:
              'Texte indicatif affiché sur le déclencheur lorsqu’aucune couleur n’est sélectionnée.',
            presets:
              'Échantillons prédéfinis affichés au bas de la popover ; passez un tableau vide pour les masquer.',
            readonly:
              'Affiche le champ en lecture seule, empêchant l’ouverture de la popover.',
            required: 'Marque le champ comme requis.',
            optional:
              'Ajoute une mention atténuée « (facultatif) » après le libellé, sauf si required est aussi défini.',
            showAlpha: 'Affiche le curseur alpha et inclut l’alpha dans la valeur émise.',
            clearable:
              'Affiche ou non le bouton d’effacement lorsqu’une valeur est définie.',
            size: 'Taille visuelle du déclencheur du sélecteur.',
            value: 'Chaîne de couleur actuelle, liable en deux sens via [(value)].',
            changed:
              'Émis avec la nouvelle chaîne de couleur chaque fois que la sélection change.',
            cycleInputMode:
              'Fait alterner la ligne de saisie de la popover entre chaîne hex et canaux RGB.',
            hasEyeDropper: 'Indique si le navigateur prend en charge l’API EyeDropper.',
            onHexInput:
              'Applique le texte hex saisi à la couleur actuelle au fur et à mesure de l’édition.',
            onPopoverCloseRequested:
              'Ferme la popover lorsque l’utilisateur clique en dehors du sélecteur.',
          },
          'copy-button': {
            ariaLabel:
              'Nom accessible du bouton, revenant à la traduction de la locale active si non défini.',
            size: 'Taille visuelle du bouton.',
            value: 'Texte écrit dans le presse-papiers quand le bouton est activé.',
          },
          divider: {
            label: 'Libellé centré facultatif rendu au sein du trait de séparation.',
            orientation: 'Orientation dans laquelle s’étend le trait de séparation.',
            thick: 'Affiche un trait plus épais.',
          },
          'eagami-wordmark': {
            variant:
              'Variante de contenu : default est le logotype seul, byline ajoute la mention de conception, tagline ajoute la signature.',
            layout:
              'Dispose le logotype empilé sur plusieurs lignes ou en ligne sur une seule ligne.',
            size: 'Taille de police en px du texte de marque, ou inherit pour suivre le texte environnant ; le reste du logotype est mis à l’échelle à partir de celle-ci.',
            linked:
              'Affiche le logotype sous forme de lien vers eagami.com ; désactivez-le pour l’intégrer dans un lien personnalisé ou un contexte statique.',
          },
          'empty-state': {
            title: 'Texte du titre affiché au-dessus de la description.',
            description: 'Texte d’accompagnement affiché sous le titre.',
            size: 'Taille visuelle du bloc d’état vide.',
            headingLevel:
              'Niveau de titre utilisé pour le titre afin qu’il s’intègre au plan du document environnant.',
            bordered: 'Affiche un cadre en pointillés autour du bloc.',
            icon: 'Composant d’icône optionnel rendu dans la zone média au-dessus du titre.',
          },
          paginator: {
            groupThousands:
              'Groupe les milliers par des virgules dans la plage et les numéros de page.',
            size: 'Taille visuelle du paginateur et de ses contrôles.',
            align:
              'Alignement horizontal des contrôles du paginateur au sein de leur conteneur.',
            disabled: 'Désactive tous les contrôles du paginateur.',
            page: 'Numéro de page actuel, liable en deux sens via [(page)].',
            pageSize:
              'Nombre d’éléments affichés par page, liable en deux sens via [(pageSize)].',
            pageSizeOptions:
              'Tailles de page sélectionnables proposées dans le sélecteur de taille de page.',
            showPageSizeSelector: 'Affiche le contrôle de sélection de taille de page.',
            showRangeLabel: 'Affiche le libellé décrivant la plage d’éléments visibles.',
            totalItems:
              'Nombre total d’éléments utilisé pour calculer le nombre de pages.',
            changed:
              'Émis lorsque l’utilisateur change la page actuelle ou la taille de page.',
            goToPage: 'Navigue vers la page indiquée, ramenée dans la plage valide.',
            nextPage: 'Navigue vers la page suivante s’il en existe une.',
            prevPage: 'Navigue vers la page précédente s’il en existe une.',
            showAllOption:
              'Propose après les options la taille de page « Tous », en émettant PAGE_SIZE_ALL comme taille de page lorsqu’elle est choisie.',
            pageSizeLabel:
              'Ce que compte le sélecteur de taille de page : le libellé localisé « Lignes », « Éléments », « Résultats », « Produits », « Enregistrements », « Entrées », « Publications », « Articles » ou « Mois » par page.',
          },
          'progress-bar': {
            variant: 'Variante de couleur de la barre.',
            size: 'Épaisseur visuelle de la barre.',
            value: 'Valeur de progression actuelle.',
            max: 'Valeur à laquelle la barre est pleine.',
            buffer:
              'Position tamponnée en avance sur la valeur, affichée dans une teinte plus pâle de la couleur de remplissage.',
            showPercentage: 'Affiche le pourcentage actuel à côté de la barre.',
            indeterminate:
              'Joue une animation en boucle pour une progression de durée inconnue.',
            label: 'Libellé textuel rendu au-dessus de la barre.',
          },
          radio: {
            disabled: 'Désactive cette option.',
            id: 'id appliqué au champ radio natif et au for du libellé, généré automatiquement si omis.',
            label: 'Libellé textuel rendu à côté du bouton radio.',
            value:
              'Valeur que cette option apporte à son groupe parent lorsqu’elle est sélectionnée.',
          },
          'range-slider': {
            ariaLabelHigh:
              'Libellé accessible du curseur haut (fin), revenant au libellé du champ si omis.',
            ariaLabelledby:
              'Identifiants des éléments dont le texte nomme le champ, comme un libellé placé hors du composant, transmis à l’attribut natif aria-labelledby.',
            ariaLabelLow:
              'Libellé accessible du curseur bas (début), revenant au libellé du champ si omis.',
            disabled: 'Désactive le curseur.',
            readonly:
              'Garde le contrôle focalisable et annoncé tout en bloquant les modifications, contrairement à disabled.',
            errorMsg:
              'Message d’erreur affiché sous le curseur, remplaçant l’indication et marquant le champ comme invalide.',
            formatValue: 'Formateur appliqué à chaque valeur avant son affichage.',
            hint: 'Texte d’aide affiché sous le curseur, masqué en cas d’erreur.',
            id: 'id appliqué au curseur, généré automatiquement si omis.',
            labelIcon: "Composant d'icône facultatif affiché avant le texte du libellé.",
            label: 'Libellé textuel rendu au-dessus du curseur.',
            max: 'Valeur la plus élevée que l’un ou l’autre curseur peut atteindre.',
            min: 'Valeur la plus basse que l’un ou l’autre curseur peut atteindre.',
            required: 'Marque le champ comme requis.',
            optional:
              'Ajoute une mention atténuée « (facultatif) » après le libellé, sauf si required est aussi défini.',
            showMinMaxLabels: 'Affiche les bornes min et max aux extrémités de la piste.',
            showValue: 'Affiche les valeurs basse et haute actuelles à côté du curseur.',
            size: 'Taille visuelle de la piste et des curseurs.',
            step: 'Incrément auquel chaque curseur s’aligne lors de son déplacement.',
            value:
              'Tuple de plage [low, high] actuel, liable en deux sens via [(value)].',
            changed:
              'Émis avec le nouveau tuple [low, high] chaque fois que l’un des curseurs se déplace.',
            commitThumb:
              'Aligne un curseur sur le pas le plus proche, le borne aux limites et le contraint par le curseur opposé.',
            groupThousands:
              'Regroupe les valeurs affichées avec des séparateurs de milliers, ignoré lorsqu’un formatValue personnalisé est fourni.',
            formatDisplay:
              'Formate une valeur pour l’affichage en appliquant le regroupement des milliers, sauf si une fonction formatValue personnalisée est définie.',
          },
          rating: {
            allowHalf:
              'Autorise une granularité d’une demi-étoile, permettant à la valeur d’évoluer par pas de 0,5.',
            changed: 'Émis avec la nouvelle valeur à chaque changement.',
            clearable: 'Cliquer sur la valeur actuelle réinitialise la note à 0.',
            disabled: 'Désactive la note.',
            errorMsg:
              'Message d’erreur affiché sous la note, remplaçant l’indication et la marquant comme invalide.',
            halfIcon:
              'Classe de composant autonome rendue pour les positions de demi-étoile lorsque allowHalf est true.',
            hint: 'Texte d’aide affiché sous la note, masqué en cas d’erreur.',
            icon: 'Classe de composant autonome rendue pour les positions vides et pleines.',
            id: 'id appliqué à la note et à son libellé, généré automatiquement si omis.',
            labelIcon: "Composant d'icône facultatif affiché avant le texte du libellé.",
            label: 'Libellé textuel rendu au-dessus de la note.',
            ariaLabelledby:
              'Identifiants des éléments dont le texte nomme le champ, comme un libellé placé hors du composant, transmis à l’attribut natif aria-labelledby.',
            max: 'Valeur de note la plus élevée et nombre d’étoiles rendues.',
            min: 'Valeur de note la plus basse que l’utilisateur peut sélectionner.',
            readonly:
              'Affiche la note en lecture seule, ignorant les clics et la saisie clavier.',
            required: 'Marque la note comme requise.',
            optional:
              'Ajoute une mention atténuée « (facultatif) » après le libellé, sauf si required est aussi défini.',
            size: 'Taille visuelle de la note.',
            value: 'Valeur de note actuelle, liable en deux sens via [(value)].',
            hoverChanged:
              'Émis avec la valeur prévisualisée lors du survol, et null lorsque le curseur quitte la zone.',
            iconForState:
              'Renvoie la classe de composant à instancier pour un état d’étoile donné.',
            stateFor:
              'Détermine l’état de rendu (vide, demi ou plein) pour la position d’une étoile.',
          },
          skeleton: {
            animated:
              'Joue l’animation de scintillement pulsé, automatiquement supprimée lorsque l’utilisateur préfère les mouvements réduits.',
            height:
              'Hauteur CSS explicite appliquée au placeholder, revenant à la taille intrinsèque de la forme si omise.',
            variant:
              'Préréglage de forme du placeholder : ligne de texte, cercle ou rectangle.',
            width:
              'Largeur CSS explicite appliquée au placeholder, revenant à la taille intrinsèque de la forme si omise.',
          },
          slider: {
            ariaLabel:
              'Libellé accessible appliqué lorsqu’aucun libellé visible n’est rendu.',
            ariaLabelledby:
              'Identifiants des éléments dont le texte nomme le champ, comme un libellé placé hors du composant, transmis à l’attribut natif aria-labelledby.',
            disabled: 'Désactive le curseur.',
            readonly:
              'Garde le contrôle focalisable et annoncé tout en bloquant les modifications, contrairement à disabled.',
            errorMsg:
              'Message d’erreur affiché sous le curseur, remplaçant l’indication et marquant le champ comme invalide.',
            formatValue: 'Formateur qui transforme la valeur numérique en texte affiché.',
            hint: 'Texte d’aide affiché sous le curseur, masqué en cas d’erreur.',
            labelIcon: "Composant d'icône facultatif affiché avant le texte du libellé.",
            id: 'id appliqué au curseur et à son libellé, généré automatiquement si omis.',
            label: 'Libellé textuel rendu au-dessus du curseur.',
            max: 'Valeur la plus élevée que le curseur peut atteindre.',
            min: 'Valeur la plus basse que le curseur peut atteindre.',
            required: 'Marque le curseur comme requis.',
            optional:
              'Ajoute une mention atténuée « (facultatif) » après le libellé, sauf si required est aussi défini.',
            showMinMaxLabels: 'Affiche les bornes min et max sous la piste.',
            snapValues:
              'Valeurs sur lesquelles le curseur s’accroche pendant le glissement ; chacune est tracée comme un repère sur la piste.',
            showValue: 'Affiche la valeur actuelle à côté du libellé.',
            size: 'Taille visuelle de la piste et du curseur.',
            step: 'Incrément auquel la valeur s’aligne lors du déplacement du curseur.',
            value: 'Valeur actuelle du curseur, liable en deux sens via [(value)].',
            changed:
              'Émis avec la nouvelle valeur alignée chaque fois que le curseur se déplace.',
            groupThousands:
              'Regroupe les valeurs affichées avec des séparateurs de milliers, ignoré lorsqu’un formatValue personnalisé est fourni.',
            formatDisplay:
              'Formate une valeur pour l’affichage en appliquant le regroupement des milliers, sauf si une fonction formatValue personnalisée est définie.',
          },
          spinner: {
            label:
              'Libellé accessible annoncé aux technologies d’assistance, revenant à la traduction de la locale active si non défini. Une chaîne vide affiche le cercle seul.',
            size: 'Taille visuelle de l’indicateur de chargement.',
          },
          switch: {
            ariaLabel:
              'Libellé accessible de l’interrupteur lorsqu’aucun libellé visible n’est rendu.',
            ariaLabelledby:
              'Identifiants des éléments dont le texte nomme le champ, comme un libellé placé hors du composant, transmis à l’attribut natif aria-labelledby.',
            checked: 'État actuel marche/arrêt, liable en deux sens via [(checked)].',
            disabled: 'Désactive l’interrupteur et bloque la bascule.',
            readonly:
              'Garde le contrôle focalisable et annoncé tout en bloquant les modifications, contrairement à disabled.',
            errorMsg:
              'Message d’erreur affiché sous l’interrupteur, remplaçant l’indication et marquant le champ comme invalide.',
            hint: 'Texte d’aide affiché sous l’interrupteur, masqué en cas d’erreur.',
            id: 'id appliqué à la case à cocher sous-jacente et au for du libellé, généré automatiquement si omis.',
            label: 'Libellé textuel rendu à côté de l’interrupteur.',
            required: 'Marque l’interrupteur comme requis.',
            size: 'Taille visuelle de l’interrupteur.',
            variant:
              'Tonalité de statut de la piste, teintée à l’arrêt et pleine en marche.',
            onIcon:
              'Composant d’icône optionnel dessiné dans le curseur lorsque l’interrupteur est en marche.',
            offIcon:
              'Composant d’icône optionnel dessiné dans le curseur lorsque l’interrupteur est à l’arrêt.',
            changed:
              'Émis avec le nouvel état coché chaque fois que l’utilisateur bascule l’interrupteur.',
          },
          tag: {
            color:
              'Couleur de remplissage, qui peint la puce à la place de sa variante. Seule, elle doit être une valeur hexadécimale, d’après laquelle l’étiquette choisit l’encre la plus lisible ; avec ink, elle accepte toute couleur CSS, comme un var(--my-token) qui suit le thème.',
            ink: 'Couleur du texte, toute couleur CSS, qui remplace l’encre que l’étiquette choisirait pour color. La fournir permet à color d’être une valeur que l’étiquette ne peut pas mesurer, le contraste entre les deux revenant alors à l’appelant.',
            variant: 'Schéma de couleurs sémantique de l’étiquette.',
            size: 'Taille visuelle de l’étiquette.',
            icon: "Composant d'icône facultatif affiché avant le texte du libellé.",
            maxWidth:
              'Largeur maximale du tag en longueur CSS ; un libellé plus long est tronqué. Définissable aussi via --ea-tag-max-width.',
            tooltip:
              'Où un libellé tronqué par maxWidth révèle son texte complet : au-dessus ou en dessous du tag, ou none pour le masquer.',
            removable:
              'Affiche un bouton de suppression qui émet removed lorsqu’il est activé.',
            disabled: 'Désactive l’étiquette et son bouton de suppression.',
            uppercase: 'Affiche le libellé entièrement en majuscules.',
            removeLabel:
              'Libellé accessible du bouton de suppression, revenant à la locale active.',
            removeTabbable:
              'Indique si le bouton de suppression est un arrêt de tabulation ; définir false à l’intérieur d’un widget composite qui gère lui-même la navigation clavier.',
            removed:
              'Émis lorsque l’utilisateur active le bouton de suppression d’une étiquette supprimable.',
          },
          textarea: {
            ariaLabelledby:
              'Identifiants des éléments dont le texte nomme le champ, comme un libellé placé hors du composant, transmis à l’attribut natif aria-labelledby.',
            changed: 'Émis avec la nouvelle valeur à chaque changement.',
            disabled: 'Désactive le champ.',
            errorMsg:
              'Message d’erreur affiché sous le champ, remplaçant l’indication et marquant le champ comme invalide.',
            hint: 'Texte d’aide affiché sous le champ, masqué en cas d’erreur.',
            id: 'id appliqué au textarea natif et au for du libellé, généré automatiquement si omis.',
            labelIcon: "Composant d'icône facultatif affiché avant le texte du libellé.",
            label: 'Libellé textuel rendu au-dessus du champ.',
            maxHeight:
              'Plafond de hauteur du champ en longueur CSS ; au-delà, le textarea défile verticalement au lieu de grandir.',
            minHeight:
              'Hauteur minimale en longueur CSS ; jamais inférieure à la hauteur par défaut.',
            maxLength: 'Nombre maximal de caractères que le champ accepte.',
            showCount:
              'Affiche sous le champ le nombre de caractères saisis, rapporté à maxLength lorsqu’il est défini.',
            placeholder: 'Texte indicatif affiché lorsque le champ est vide.',
            typedPlaceholder:
              'Indications tapées caractère par caractère dans le champ vide avec un curseur clignotant, chacune remplacée par la suivante en boucle ; avec le mouvement réduit, elles changent d’un bloc. Remplace placeholder lorsqu’il est défini.',
            readonly: 'Affiche le champ en lecture seule.',
            required: 'Marque le champ comme requis.',
            optional:
              'Ajoute une mention atténuée « (facultatif) » après le libellé, sauf si required est aussi défini.',
            resize: 'Axe selon lequel l’utilisateur peut redimensionner le champ.',
            size: 'Taille visuelle du champ.',
            value: 'Valeur actuelle du champ, liable en deux sens via [(value)].',
            blurred: 'Émis lorsque le champ perd le focus.',
            focused: 'Émis lorsque le champ reçoit le focus.',
            focus: 'Place le focus clavier sur le textarea natif sous-jacent.',
            getSelection:
              'Renvoie la plage sélectionnée sous forme de positions de caractère de début et de fin, conservée après la perte du focus.',
            insertText:
              'Remplace la sélection par le texte donné, place le curseur après celui-ci et notifie le formulaire comme lors d’une saisie.',
          },
          'avatar-editor': {
            accept:
              'Types MIME acceptés par le sélecteur de fichiers, transmis à l’entrée native.',
            aspectRatio:
              'Largeur divisée par la hauteur du cadre de recadrage, soit 1 pour un carré et 1,6 pour du 16/10.',
            canvasSize:
              'Largeur en pixels du canevas de recadrage, sa hauteur découlant de aspectRatio.',
            cropState:
              'État de panoramique/zoom initial à restaurer lors du chargement d’une image source.',
            currentSrc: 'URL de l’image à charger dans l’éditeur à l’initialisation.',
            displayWidth:
              'Largeur en pixels à laquelle le recadrage exporté sera affiché, l’éditeur avertissant lorsque l’image dans le cadre est plus étroite et paraîtrait pixélisée.',
            exportQuality:
              'Qualité JPEG/WebP utilisée lors de l’exportation de l’image recadrée, entre 0 et 1.',
            exportType:
              'Type MIME du blob d’image exporté (par ex. image/png ou image/jpeg).',
            letterbox:
              'Permet de dézoomer l’image jusqu’à ce qu’elle tienne entière dans le cadre, le reste du cadre étant rempli avec --ea-avatar-editor-letterbox.',
            loading:
              'Affiche un squelette de chargement pendant qu’une ressource externe se charge.',
            maxFileSize:
              'Taille maximale autorisée en octets ; les fichiers dépassant cette limite émettent errored.',
            maxZoom: 'Facteur de zoom maximal que l’utilisateur peut atteindre.',
            minZoom: 'Facteur de zoom minimal que l’utilisateur peut atteindre.',
            shape:
              'Forme du masque de recadrage appliquée au canevas et à l’image exportée.',
            cropped:
              'Émis lorsque l’utilisateur exporte un recadrage, fournissant à la fois un Blob et une URL de données.',
            cropStateChanged:
              'Émis à chaque fois que l’utilisateur déplace ou zoome l’image, utile pour conserver l’état d’édition.',
            errored:
              'Émis avec un message lisible lorsque la validation du fichier échoue.',
            fileSelected:
              'Émis lorsqu’un fichier est choisi depuis le disque ou déposé sur l’éditeur.',
            removed:
              'Émis lorsque l’image actuelle est supprimée via le contrôle de suppression.',
            captureOriginal:
              'Marque l’image actuelle et l’état de recadrage comme référence pour revertImage.',
            exportCrop:
              'Rend le recadrage actuel sur un canevas hors écran, émet cropped et résout avec le Blob.',
            openFilePicker: 'Ouvre la boîte de dialogue native de sélection de fichiers.',
            removeImage:
              'Efface l’image chargée et réinitialise le panoramique et le zoom aux valeurs par défaut.',
            revertImage:
              'Restaure l’image et l’état de recadrage capturés par le dernier appel à captureOriginal.',
            setZoom:
              'Définit le niveau de zoom, limité à la plage minZoom/maxZoom configurée.',
            updateImageDarkness:
              'Échantillonne la région de recadrage visible pour déterminer si l’image est plus sombre que le gris moyen.',
          },
          'avatar-group': {
            ariaLabelledby:
              'Identifiants des éléments dont le texte nomme le composant, comme un titre, utilisés à la place d’ariaLabel.',
            max: 'Nombre maximal d’avatars affichés, au moins 1, avant que les autres soient regroupés dans un avatar « +N » ; sans valeur, tous sont affichés.',
            shape: 'Contour appliqué à chaque avatar du groupe.',
            size: 'Diamètre prédéfini appliqué à chaque avatar du groupe.',
          },
          'context-menu-trigger': {
            target:
              'Le ea-menu ou ea-popover à ouvrir comme menu contextuel de l’élément hôte ; null laisse le menu du navigateur.',
            contextMenuPosition:
              'Où la cible s’ouvre : pointer l’ouvre au pointeur, ou sous l’élément ayant le focus depuis le clavier ; anchor l’ouvre à son placement par rapport à l’hôte.',
            contextMenuData:
              'Données de cet hôte, transmises à une cible ea-menu à son ouverture et relues via son triggerData(), pour qu’un seul menu serve de nombreux hôtes.',
          },
          'menu-trigger': {
            menu: 'L’instance ea-menu que ce déclencheur contrôle.',
          },
          tooltip: {
            tooltipOpen:
              'Affiche ou masque la bulle par programme, pour un déclencheur qui n’est ni survolé ni focalisé lui-même ; null s’en remet au survol et au focus.',
            whenClipped:
              'N’affiche la bulle que lorsque le déclencheur tronque son contenu.',
            flip: 'Déplace une bulle sans place du côté demandé vers le côté opposé.',
            maxWidth:
              'Largeur maximale en longueur CSS ; le texte passe à la ligne à cette largeur (minimum 50px). L’infobulle ne dépasse jamais la zone d’affichage.',
            showDelay:
              'Délai en millisecondes avant que l’infobulle n’apparaisse au survol ou au focus clavier. Quitter le déclencheur avant la fin du délai annule son affichage.',
            dismissDelay:
              'Délai en millisecondes avant qu’une infobulle défilante ne se ferme après le départ du pointeur, assez long pour l’atteindre. Celles qui tiennent se ferment immédiatement.',
            eaTooltip:
              'Contenu de l’infobulle affichée au survol et au focus clavier. Accepte une chaîne de texte ou un TemplateRef pour du contenu stylisé.',
            tooltipPosition: 'Position de l’infobulle par rapport à son élément hôte.',
          },
          'time-picker': {
            ariaLabelledby:
              'Identifiants des éléments dont le texte nomme le champ, comme un libellé placé hors du composant, transmis à l’attribut natif aria-labelledby.',
            disabled: 'Désactive le sélecteur.',
            errorMsg:
              'Message d’erreur affiché sous le champ, remplaçant l’indication et marquant le champ comme invalide.',
            format:
              'Format d’affichage du libellé déclencheur ; la valeur transmise est toujours en 24 h.',
            hint: 'Texte d’aide affiché sous le champ, masqué en cas d’erreur.',
            id: 'id appliqué au déclencheur et au for du libellé, généré automatiquement si omis.',
            includeSeconds:
              'Affiche une colonne des secondes en plus des heures et des minutes.',
            labelIcon: "Composant d'icône facultatif affiché avant le texte du libellé.",
            label: 'Libellé affiché au-dessus du champ.',
            minuteStep:
              'Incrément auquel la colonne des minutes s’aligne lors d’un déplacement.',
            placeholder:
              'Texte indicatif affiché sur le déclencheur lorsqu’aucune heure n’est sélectionnée.',
            readonly:
              'Affiche le champ en lecture seule, empêchant l’ouverture de la popover.',
            required: 'Marque le champ comme requis.',
            optional:
              'Ajoute une mention atténuée « (facultatif) » après le libellé, sauf si required est aussi défini.',
            secondStep:
              'Incrément auquel la colonne des secondes s’aligne lors d’un déplacement.',
            size: 'Taille visuelle du déclencheur du sélecteur.',
            value:
              'Heure actuelle au format HH:MM ou HH:MM:SS (24 h), liable en deux sens via [(value)], ou null si non définie.',
            changed:
              'Émis avec la nouvelle heure chaque fois que l’utilisateur modifie l’heure sélectionnée.',
            onPopoverCloseRequested:
              'Ferme la popover lorsque l’utilisateur clique en dehors du sélecteur.',
            step: 'Incrémente ou décrémente la colonne d’unité donnée d’un incrément configuré.',
            togglePeriod:
              'Bascule la période AM/PM en mode 12 h en inversant le décalage de 12 heures.',
          },
          autocomplete: {
            ariaLabelledby:
              'Identifiants des éléments dont le texte nomme le champ, comme un libellé placé hors du composant, transmis à l’attribut natif aria-labelledby.',
            clearable:
              'Affiche un bouton d’effacement lorsque le champ contient une valeur.',
            disabled: 'Désactive le champ.',
            emptyMessage:
              'Message affiché dans la liste lorsqu’aucune option ne correspond à la saisie, avec repli sur la traduction de la locale active si omis.',
            errorMsg:
              'Message d’erreur affiché sous le champ, remplaçant l’indication et marquant le champ comme invalide.',
            hint: 'Texte d’aide affiché sous le champ, masqué en cas d’erreur.',
            id: 'id appliqué au champ natif et au for du libellé, généré automatiquement si omis.',
            labelIcon: "Composant d'icône facultatif affiché avant le texte du libellé.",
            label: 'Libellé affiché au-dessus du champ.',
            loading:
              'Affiche une ligne de chargement à la place du message de liste vide pendant la récupération des résultats, par exemple lors d’une recherche côté serveur.',
            maxResults:
              'Nombre maximum d’options affichées à la fois dans la liste de suggestions.',
            minLength:
              'Nombre minimal de caractères requis avant l’affichage de la liste de suggestions.',
            maxLength: 'Nombre maximal de caractères acceptés par le champ.',
            options:
              'Liste complète des options disponibles pour le filtrage et la sélection, plate ou répartie en groupes.',
            placeholder: 'Texte indicatif affiché lorsque le champ est vide.',
            readonly: 'Affiche le champ en lecture seule.',
            required: 'Marque le champ comme requis.',
            optional:
              'Ajoute une mention atténuée « (facultatif) » après le libellé, sauf si required est aussi défini.',
            size: 'Taille visuelle du champ.',
            value: 'Valeur actuelle du champ, liable en deux sens via [(value)].',
            blurred: 'Émis lorsque le champ perd le focus.',
            changed:
              'Émis à chaque modification du texte saisi, y compris lors des éditions libres.',
            focused: 'Émis lorsque le champ reçoit le focus.',
            selected:
              'Émis lorsque l’utilisateur sélectionne une option dans la liste de suggestions.',
            close: 'Ferme la liste de suggestions sans modifier la valeur actuelle.',
            focus: 'Place le focus clavier sur le champ texte sous-jacent.',
            selectOption:
              'Sélectionne par programme l’option donnée, met à jour la valeur et ferme la liste.',
          },
          'command-palette': {
            disabledWhen:
              'Prédicat facultatif qui désactive chaque élément pour lequel il renvoie true, en plus de l’indicateur disabled propre à chaque élément.',
            emptyMessage:
              'Message affiché lorsque la recherche ne correspond à aucun élément, avec repli sur la traduction de la locale active si omis.',
            items:
              'Liste complète des commandes disponibles pour la recherche et l’exécution.',
            open: 'Indique si la boîte de dialogue est ouverte, liable en deux sens via [(open)].',
            placeholder:
              'Texte indicatif affiché dans le champ de recherche lorsqu’il est vide.',
            execute:
              'Émis lorsque l’utilisateur sélectionne une commande, transmettant l’élément choisi.',
            showActiveHighlight:
              'Indique si la ligne active doit afficher son arrière-plan mis en évidence pour l’index plat donné.',
          },
          tabs: {
            ariaLabelledby:
              'Identifiants des éléments dont le texte nomme le composant, comme un titre, utilisés à la place d’ariaLabel.',
            activeTab:
              'Valeur de l’onglet actuellement actif, liable en deux sens via [(activeTab)].',
            size: 'Taille visuelle des onglets.',
            variant: 'Style visuel de la barre d’onglets : souligné ou rempli.',
            orientation:
              'Place la barre d’onglets au-dessus du panneau (horizontal) ou en colonne à côté de lui (vertical).',
            changed:
              'Émis avec la valeur du nouvel onglet actif à chaque changement d’onglet actif.',
            selectTab: 'Active par programme l’onglet correspondant à la valeur donnée.',
          },
          tab: {
            count:
              'Nombre affiché dans un badge après le libellé et lu avec le nom de l’onglet ; les nombres sont groupés selon la langue et un texte comme 99+ est affiché tel quel.',
            icon: 'Composant d’icône facultatif affiché avant le libellé.',
            disabled: 'Désactive cet onglet, empêchant l’utilisateur de le sélectionner.',
            id: 'id appliqué au bouton de l’onglet et à son panneau, généré automatiquement si omis.',
            label: 'Libellé affiché sur le bouton de l’onglet.',
            value:
              'Valeur unique identifiant cet onglet au sein de son groupe ea-tabs parent.',
          },
          'date-picker': {
            shortcuts:
              'Dates et périodes à choisir en une étape, à côté du calendrier\u00a0: des préréglages comme today et last7Days, ou un label avec sa propre value. Le mode single écarte les périodes, qui s’arrêtent à minDate et maxDate.',
            disabled: 'Désactive le sélecteur de date.',
            errorMsg:
              'Message d’erreur affiché sous le champ, remplaçant l’indication et marquant le champ comme invalide.',
            format: 'Format d’affichage de la date sélectionnée (short, medium ou long).',
            hint: 'Texte d’aide affiché sous le champ, masqué en cas d’erreur.',
            id: 'id appliqué au champ et au for du libellé, généré automatiquement si omis.',
            labelIcon: "Composant d'icône facultatif affiché avant le texte du libellé.",
            label: 'Libellé affiché au-dessus du champ.',
            locale:
              'Balise de locale BCP 47 pour le formatage des dates, revenant à la locale globale si omise.',
            maxDate:
              'Date la plus tardive sélectionnable ; les dates suivantes sont désactivées dans le calendrier.',
            minDate:
              'Date la plus ancienne sélectionnable ; les dates antérieures sont désactivées dans le calendrier.',
            disabledWeekdays:
              'Jours de la semaine non sélectionnables, sous forme de nombres de 0 pour dimanche à 6 pour samedi.',
            disabledDates:
              'Dates isolées et plages inclusives avec début et fin non sélectionnables, en plus des bornes minDate et maxDate.',
            placeholder:
              'Texte indicatif affiché dans le champ lorsqu’aucune date n’est sélectionnée.',
            ariaLabelledby:
              'Identifiants des éléments dont le texte nomme le champ, comme un libellé placé hors du composant, transmis à l’attribut natif aria-labelledby.',
            readonly:
              'Affiche le champ en lecture seule, empêchant l’ouverture du calendrier.',
            required: 'Marque le champ comme requis.',
            optional:
              'Ajoute une mention atténuée « (facultatif) » après le libellé, sauf si required est aussi défini.',
            size: 'Taille visuelle du champ du sélecteur de date.',
            mode: 'Choisit une seule date, ou une date de début et une date de fin en mode range, où seules les deux extrémités doivent être des jours disponibles.',
            range:
              'Dates de début et de fin sélectionnées en mode range, liables en deux sens via [(range)].',
            value: 'Date sélectionnée actuelle, liable en deux sens via [(value)].',
            weekStartsOn:
              'Premier jour de la semaine dans la grille du calendrier (0 pour dimanche, 1 pour lundi).',
            changed:
              'Émis lorsque la date sélectionnée change, y compris lors d’un effacement.',
            rangeChanged:
              'Émis en mode range lorsque la période sélectionnée change, y compris lors d’un effacement.',
            clear:
              'Efface la date ou la période sélectionnée et émet changed ou rangeChanged avec null.',
            close: 'Ferme la popover du calendrier.',
            focus: 'Place le focus clavier sur le champ de date.',
            onPopoverCloseRequested:
              'Ferme la popover lorsque l’utilisateur clique en dehors du sélecteur de date.',
            open: 'Ouvre la popover du calendrier et place le focus sur la cellule du jour ciblé.',
            toggle: 'Bascule la popover du calendrier entre ouvert et fermé.',
          },
          'date-time-picker': {
            disabled: 'Désactive le sélecteur.',
            errorMsg:
              'Message d’erreur affiché sous le champ, remplaçant l’indication et marquant le champ comme invalide.',
            format: 'Format d’affichage de la date sélectionnée (short, medium ou long).',
            timeFormat:
              'Système dans lequel l’heure est affichée et réglée : 12h avec AM et PM, ou 24h.',
            includeSeconds:
              'Affiche une colonne des secondes en plus des heures et des minutes.',
            minuteStep:
              'Incrément auquel la colonne des minutes s’aligne lors d’un déplacement.',
            secondStep:
              'Incrément auquel la colonne des secondes s’aligne lors d’un déplacement.',
            defaultTime:
              'Heure attribuée à un jour choisi avant tout réglage de l’heure, au format HH:MM sur 24 h.',
            hint: 'Texte d’aide affiché sous le champ, masqué en cas d’erreur.',
            id: 'id appliqué au champ et au for du libellé, généré automatiquement si omis.',
            labelIcon: "Composant d'icône facultatif affiché avant le texte du libellé.",
            label: 'Libellé affiché au-dessus du champ.',
            locale:
              'Balise de locale BCP 47 pour le formatage des dates, revenant à la locale globale si omise.',
            maxDate:
              'Date et heure les plus tardives sélectionnables, à la minute près ; les jours suivants sont désactivés dans le calendrier.',
            minDate:
              'Date et heure les plus anciennes sélectionnables, à la minute près ; les jours antérieurs sont désactivés dans le calendrier.',
            disabledWeekdays:
              'Jours de la semaine non sélectionnables, sous forme de nombres de 0 pour dimanche à 6 pour samedi.',
            disabledDates:
              'Dates isolées et plages inclusives avec début et fin non sélectionnables, en plus des bornes minDate et maxDate.',
            placeholder:
              'Texte indicatif affiché dans le champ lorsque rien n’est sélectionné.',
            ariaLabelledby:
              'Identifiants des éléments dont le texte nomme le champ, comme un libellé placé hors du composant, transmis à l’attribut natif aria-labelledby.',
            readonly:
              'Affiche le champ en lecture seule, empêchant l’ouverture de la popover.',
            required: 'Marque le champ comme requis.',
            optional:
              'Ajoute une mention atténuée « (facultatif) » après le libellé, sauf si required est aussi défini.',
            size: 'Taille visuelle du champ du sélecteur de date et d’heure.',
            value:
              'Date et heure sélectionnées actuelles, liables en deux sens via [(value)].',
            weekStartsOn:
              'Premier jour de la semaine dans la grille du calendrier (0 pour dimanche, 1 pour lundi).',
            changed:
              'Émis lorsque la date ou l’heure change, y compris lors d’un effacement.',
            clear: 'Efface la date et l’heure et émet changed avec null.',
            close: 'Ferme la popover du calendrier.',
            focus: 'Place le focus clavier sur le champ de date et d’heure.',
            open: 'Ouvre la popover du calendrier et place le focus sur la cellule du jour ciblé.',
            toggle: 'Bascule la popover du calendrier entre ouvert et fermé.',
          },
          menu: {
            size: 'Taille visuelle du menu ; chaque élément en hérite.',
            maxHeight:
              'Hauteur maximale de la liste défilante (longueur CSS) ; les menus plus hauts défilent au-delà.',
            ariaLabel:
              'Libellé accessible de la liste du menu, revenant à la locale active si omis.',
            disabled: 'Désactive le menu et l’empêche de s’ouvrir.',
            id: 'id appliqué à l’élément de liste du menu, généré automatiquement si omis.',
            open: 'Indique si le menu est ouvert, liable en deux sens via [(open)].',
            placement:
              'Position de la liste du menu par rapport à son élément déclencheur.',
            closed: 'Émis lorsque le menu se ferme.',
            opened: 'Émis lorsque le menu s’ouvre.',
            close:
              'Ferme le menu et rétablit optionnellement le focus sur l’élément déclencheur.',
            focusFirstItem:
              'Place le focus clavier sur le premier élément activé du menu.',
            onPopoverCloseRequested:
              'Ferme le menu lorsque l’utilisateur clique en dehors.',
            openAsContextMenu:
              'Ouvre le menu comme menu contextuel d’un élément, à un point de la fenêtre d’affichage ou contre l’élément, et rend le focus là où il était à la fermeture.',
            openAt:
              'Ouvre le menu ancré à l’élément déclencheur donné et place le focus sur le premier élément.',
            toggleAt:
              'Bascule l’état du menu, en l’ancrant à l’élément déclencheur donné.',
          },
          'menu-item': {
            submenu:
              'Un autre ea-menu que l’élément ouvre à côté de lui au survol, au clic ou avec la flèche qui pointe vers lui, au lieu d’exécuter une commande.',
            disabled: 'Désactive l’élément et supprime les événements de clic.',
            variant:
              'Style visuel de l’élément ; utiliser danger pour les actions destructives.',
            clicked:
              'Émis lorsque l’élément est activé ; le menu parent se ferme immédiatement après.',
            type: 'Ce que fait l’élément : action exécute une commande, checkbox active ou désactive une option, et radio choisit une option de son ea-menu-group.',
            checked:
              'Indique si un élément checkbox est activé, liable en deux sens via [(checked)].',
            value:
              'La valeur qu’un élément radio donne à son ea-menu-group lorsqu’il est choisi.',
          },
          'menu-group': {
            label:
              'Titre affiché au-dessus des éléments du groupe, qui nomme aussi le groupe pour les lecteurs d’écran.',
            value:
              'Valeur de l’élément radio coché du groupe, liable en deux sens via [(value)].',
          },
          'menu-separator': {},
          'multi-select': {
            loading:
              'Affiche une ligne de chargement à la place du message de liste vide pendant la récupération des résultats, par exemple lors d’une recherche côté serveur.',
            remoteSearch:
              'Laisse à l’application la correspondance avec le texte recherché, pour des options venant d’un serveur : elles sont listées telles quelles, et les options choisies restent sélectionnées si une recherche suivante les omet.',
            searched:
              'Émis avec le texte recherché pendant la saisie, et avec une chaîne vide une fois effacé.',
            created: 'Émis avec le texte saisi lorsque la ligne de création est choisie.',
            allowCreate:
              'Propose une ligne de création lorsque le texte saisi ne correspond à aucune option.',
            disabled: 'Désactive le multi-select.',
            errorMsg:
              'Message d’erreur affiché sous le champ, remplaçant l’indication et marquant le champ comme invalide.',
            hint: 'Texte d’aide affiché sous le champ, masqué en cas d’erreur.',
            id: 'id appliqué au déclencheur et au for du libellé, généré automatiquement si omis.',
            labelIcon: "Composant d'icône facultatif affiché avant le texte du libellé.",
            label: 'Libellé affiché au-dessus du champ.',
            ariaLabelledby:
              'Identifiants des éléments dont le texte nomme le champ, comme un libellé placé hors du composant, transmis à l’attribut natif aria-labelledby.',
            maxVisibleChips:
              'Nombre maximum de chips affichées dans le déclencheur avant que le reste soit regroupé en une pastille de décompte.',
            maxChipWidth:
              'Largeur maximale d’une puce de valeur sélectionnée en longueur CSS ; un libellé plus long est tronqué et révèle son texte complet dans une infobulle.',
            popoverMaxHeight:
              'Hauteur maximale du popover d’options en longueur CSS avant que la liste ne défile.',
            popoverMaxWidth:
              'Largeur maximale du popover d’options en longueur CSS, ou anchor pour la limiter à celle du champ.',
            options:
              'Liste des options sélectionnables affichées dans la liste déroulante, plate ou répartie en groupes.',
            placeholder:
              'Texte indicatif affiché sur le déclencheur lorsqu’aucune option n’est sélectionnée.',
            readonly: 'Affiche le champ en lecture seule.',
            required: 'Marque le champ comme requis.',
            optional:
              'Ajoute une mention atténuée « (facultatif) » après le libellé, sauf si required est aussi défini.',
            searchable: 'Affiche le champ de recherche en haut de la popover.',
            searchPlaceholder:
              'Texte indicatif affiché dans le champ de recherche lorsque la saisie est vide.',
            selectAll:
              'Affiche la ligne de sélection totale à trois états en haut de la liste d’options.',
            size: 'Taille visuelle du déclencheur du multi-select.',
            value:
              'Valeurs des options sélectionnées, liables en deux sens via [(value)].',
            changed: 'Émis avec la nouvelle valeur chaque fois que la sélection change.',
            clear:
              'Efface toutes les sélections et arrête la propagation de l’événement.',
            handlePopoverKeydown:
              'Gère la navigation clavier dans la popover ouverte, en traitant les touches fléchées, Entrée, Espace et Échap.',
            onPopoverCloseRequested:
              'Appelé par la popover lorsque l’utilisateur clique en dehors ou fait défiler ; ferme le panneau et marque le champ comme touché.',
            orderedValues:
              'Renvoie l’ensemble de valeurs donné réordonné pour correspondre au tableau d’options d’entrée.',
            removeChip: 'Supprime l’option donnée de la sélection actuelle.',
            toggleOption:
              'Bascule l’appartenance de l’option donnée à la sélection actuelle.',
            toggleSelectAll:
              'Sélectionne toutes les options filtrées si certaines sont désélectionnées, ou désélectionne toutes les options filtrées si toutes sont sélectionnées.',
          },
          dropdown: {
            loading:
              'Affiche une ligne de chargement à la place du message de liste vide pendant la récupération des résultats, par exemple lors d’une recherche côté serveur.',
            remoteSearch:
              'Laisse à l’application la correspondance avec le texte recherché, pour des options venant d’un serveur : elles sont listées telles quelles, et l’option choisie garde son libellé si une recherche suivante l’omet.',
            searched:
              'Émis avec le texte recherché pendant la saisie, et avec une chaîne vide une fois effacé.',
            disabled: 'Désactive le menu déroulant.',
            errorMsg:
              'Message d’erreur affiché sous le champ, remplaçant l’indication et marquant le champ comme invalide.',
            hint: 'Texte d’aide affiché sous le champ, masqué en cas d’erreur.',
            id: 'id appliqué au déclencheur et au for du libellé, généré automatiquement si omis.',
            labelIcon: "Composant d'icône facultatif affiché avant le texte du libellé.",
            label: 'Libellé affiché au-dessus du champ.',
            ariaLabelledby:
              'Identifiants des éléments dont le texte nomme le champ, comme un libellé placé hors du composant, transmis à l’attribut natif aria-labelledby.',
            options:
              'Liste des options sélectionnables affichées dans la liste déroulante, plate ou répartie en groupes.',
            placeholder:
              'Texte indicatif affiché sur le déclencheur lorsqu’aucune option n’est sélectionnée.',
            readonly: 'Affiche le champ en lecture seule.',
            required: 'Marque le champ comme requis.',
            optional:
              'Ajoute une mention atténuée « (facultatif) » après le libellé, sauf si required est aussi défini.',
            clearable:
              'Affiche un bouton d’effacement sur le déclencheur tant qu’une option est sélectionnée.',
            searchable:
              'Ajoute au-dessus des options un champ de recherche qui les filtre au fil de la saisie.',
            size: 'Taille visuelle du déclencheur du menu déroulant.',
            value: 'Valeur sélectionnée actuelle, liable en deux sens via [(value)].',
            changed:
              'Émis avec la nouvelle valeur lorsque l’utilisateur sélectionne une option ou efface la sélection.',
            close: 'Ferme la liste déroulante sans modifier la valeur actuelle.',
            focus: 'Place le focus clavier sur le déclencheur du menu déroulant.',
            onPopoverCloseRequested:
              'Appelé par la popover lorsque l’utilisateur clique en dehors du menu déroulant ; ferme le panneau et marque le champ comme touché.',
            select: 'Sélectionne l’option donnée par programmation et ferme la liste.',
            toggle: 'Bascule la liste déroulante entre ouverte et fermée.',
          },
          'file-uploader': {
            ariaLabelledby:
              'Identifiants des éléments dont le texte nomme le composant, comme un titre, utilisés à la place d’ariaLabel.',
            accept:
              'Types MIME et extensions de fichier acceptés par la zone de dépôt, séparés par des virgules, ex. ’image/*,.pdf’.',
            ariaLabel:
              'Nom accessible lorsque rien de visible ne nomme le contrôle, pour la zone de dépôt ou un bouton à icône seule.',
            buttonIcon:
              'Composant d’icône optionnel rendu avant le texte de la variante bouton.',
            buttonLabel:
              'Texte de la variante bouton, par défaut "Parcourir les fichiers" localisé ; une chaîne vide avec une icône donne un bouton à icône seule.',
            disabled: 'Désactive le téléverseur.',
            readonly:
              'Garde le sélecteur focalisable et la liste des fichiers lisible tout en bloquant l’ajout et le retrait de fichiers, contrairement à disabled.',
            errorMsg:
              'Message d’erreur affiché sous le champ, remplaçant l’indication et marquant le champ comme invalide.',
            hint: 'Texte d’aide affiché sous le champ, masqué en cas d’erreur.',
            id: 'id appliqué à la zone de dépôt et au for du libellé, généré automatiquement si omis.',
            labelIcon: "Composant d'icône facultatif affiché avant le texte du libellé.",
            label: 'Libellé affiché au-dessus du champ.',
            maxFiles:
              'Nombre total maximal de fichiers ; les fichiers excédentaires sont rejetés.',
            maxSize:
              'Taille maximale par fichier en octets ; les fichiers plus volumineux sont rejetés.',
            multiple: 'Permet de sélectionner plusieurs fichiers à la fois.',
            progress:
              'Carte de progression du téléversement par fichier (0-100) indexée par identité de File ; omettez-la pour masquer les barres de progression.',
            required: 'Marque le champ comme requis.',
            optional:
              'Ajoute une mention atténuée « (facultatif) » après le libellé, sauf si required est aussi défini.',
            showConstraints:
              'Affiche les types de fichiers acceptés et les limites de taille et de nombre sous le contrôle ; désactivez-le là où ils encombreraient un emplacement compact.',
            showThumbnails:
              'Affiche un petit aperçu de chaque image dans la liste des fichiers, à la place de son icône.',
            showFileList:
              'Affiche la liste des fichiers sélectionnés sous la zone de dépôt.',
            size: 'Taille visuelle du téléverseur.',
            variant:
              'Présentation du téléverseur : une zone de glisser-déposer, ou un bouton compact qui ouvre le sélecteur de fichiers.',
            value: 'Liste de fichiers actuelle, liable en deux sens via [(value)].',
            fileRemoved:
              'Émis lorsqu’un fichier est supprimé via le bouton de suppression de sa ligne.',
            dragOverChanged:
              'Émis quand un glisser entre dans la zone de dépôt ou en sort, pour un conteneur qui gère son propre style de glisser.',
            rejected:
              'Émis lorsqu’un ou plusieurs fichiers échouent à la validation, avec la raison de chaque rejet.',
            trackFile:
              'Retourne une clé de suivi stable pour un fichier, utilisée en interne par la liste de fichiers.',
          },
          'form-field': {
            size: 'Taille visuelle du champ ; le libellé, le texte du contrôle, les espacements et les messages évoluent avec elle.',
            errorMsg:
              'Message d’erreur affiché sous le contrôle, remplaçant l’indication et marquant le champ comme invalide.',
            hint: 'Texte d’aide affiché sous le contrôle, masqué en cas d’erreur.',
            id: 'Base d’id pour relier le libellé et le message, générée automatiquement si omise.',
            labelIcon: "Composant d'icône facultatif affiché avant le texte du libellé.",
            label: 'Libellé affiché au-dessus du contrôle.',
            required: 'Marque le champ comme requis.',
            optional:
              'Ajoute une mention atténuée « (facultatif) » après le libellé, sauf si required est aussi défini.',
          },
          popover: {
            anchor:
              'Élément hôte ou ElementRef par rapport auquel le popover se positionne.',
            ariaBusy:
              'Marque la surface du popover comme occupée pendant la mise à jour de son contenu, par exemple une liste en attente de résultats, transmis comme aria-busy.',
            ariaLabel:
              'Libellé accessible de la surface du popover ; à fournir lorsque le popover ne contient pas de titre visible.',
            ariaLabelledby:
              'Id de l’élément qui labellise la surface du popover, transmis comme aria-labelledby.',
            clamp:
              'Maintient le popover dans la fenêtre d’affichage lorsqu’il déborderait sinon.',
            closeOnEscape: 'Ferme le popover lorsque la touche Échap est pressée.',
            closeOnOutsideClick:
              'Ferme le popover lorsque l’utilisateur clique en dehors du popover et de son ancre.',
            flip: 'Bascule vers le côté opposé lorsque le placement demandé déborde de la fenêtre d’affichage.',
            matchAnchorWidth:
              'Définit la largeur minimale du popover pour correspondre à celle de l’ancre.',
            maxWidth:
              'Largeur maximale de la surface en longueur CSS, ou anchor pour la limiter à celle de l’élément d’ancrage.',
            offset: 'Écart en px entre l’ancre et la surface du popover.',
            open: 'Indique si le popover est actuellement ouvert.',
            placement: 'Position préférée du popover par rapport à son ancre.',
            anchorPoint:
              'Point de la fenêtre d’affichage par rapport auquel se positionner au lieu de l’ancre, par exemple là où un menu contextuel a été demandé ; il garde son décalage par rapport à l’ancre lors du défilement.',
            contextMenu:
              'Fait se comporter le popover comme un menu contextuel : il prend le focus une fois affiché et le rend à la fermeture, et un clic sur l’ancre ou un clic droit n’importe où en dehors le ferme.',
            openRequested:
              'Émis lorsqu’un déclencheur tel que eaContextMenuTrigger demande l’ouverture du popover, avec le point où l’ouvrir ; le parent doit répercuter cela dans [open] et [anchorPoint].',
            role: 'Rôle ARIA appliqué à la surface du popover.',
            scrollBehavior:
              'Comportement du popover lors des événements de défilement et de redimensionnement lorsqu’il est ouvert : reposition, close ou ignore.',
            surfaceId:
              'id DOM de la surface du popover, utilisé par les éléments déclencheurs via aria-controls.',
            trapFocus:
              'Maintient Tab et Maj+Tab en cycle à l’intérieur de la surface tant qu’elle est ouverte, pour les popovers de type dialogue.',
            closeRequested:
              'Émis lorsque le popover demande à être fermé ; le parent doit répercuter cela dans [open].',
          },
          'accordion-item': {
            icon: 'Composant d’icône affiché avant le libellé dans le bouton d’en-tête de l’élément, dimensionné avec l’élément et masqué aux technologies d’assistance.',
            disabled: 'Désactive cet élément et empêche son ouverture/fermeture.',
            id: 'id appliqué au bouton d’en-tête et au panneau de l’élément, généré automatiquement si omis.',
            label:
              'Texte brut affiché dans le bouton d’en-tête. Pour un contenu plus riche, un élément projeté avec slot="label" prend sa place, et son texte nomme alors le bouton.',
            value: 'Clé unique qui identifie cet élément dans son accordéon parent.',
          },
          breadcrumbs: {
            size: 'Taille visuelle du fil d’Ariane.',
            ariaLabel:
              'Libellé accessible de la navigation de fil d’Ariane, basculant sur la traduction de la locale active si omis.',
            items:
              'Tableau d’entrées de fil d’Ariane ; les éléments avec href s’affichent comme liens, les autres comme boutons, et le dernier est non interactif.',
            separator:
              'Style visuel du séparateur affiché entre les éléments du fil d’Ariane.',
            maxItems:
              'Nombre maximal d’éléments affichés à la fois dans le fil d’Ariane. Les premiers niveaux après le premier élément passent dans un menu, tandis que le premier et le dernier élément restent toujours visibles.',
            overflow:
              'Comportement d’un fil d’Ariane plus large que son conteneur. Avec menu, autant de premiers niveaux que nécessaire après le premier élément passent dans un menu, puis reviennent dès que la place se libère. Avec scroll, tous les niveaux restent et le fil défile horizontalement.',
            clicked:
              'Émis lorsqu’un élément du fil d’Ariane non désactivé et non final est activé.',
          },
          drawer: {
            animation:
              'Animation de glissement à l’ouverture et à la fermeture du tiroir : none (instantané), linear (vitesse constante) ou eased (une courbe d’atténuation en sortie).',
            ariaLabel:
              'Libellé accessible du panneau du tiroir lorsque son titre n’est pas suffisamment descriptif.',
            closeOnBackdrop:
              'Ferme le tiroir lorsque l’utilisateur clique sur l’arrière-plan.',
            closeOnEscape:
              'Ferme le tiroir lorsque l’utilisateur appuie sur la touche Échap.',
            id: 'id appliqué à l’élément dialog, généré automatiquement si omis.',
            mode: 'Comment le tiroir se rapporte à la page : overlay flotte au-dessus d’une page assombrie où le focus est piégé, tandis que push s’ouvre de façon non modale et réagence le contenu de la page sur le côté.',
            open: 'Indique si le tiroir est ouvert, liable en deux sens via [(open)].',
            position: 'Bord de la fenêtre depuis lequel le tiroir s’ouvre en glissant.',
            pushTarget:
              'Élément dont le contenu est poussé sur le côté en mode push, sous forme de sélecteur CSS ou de référence d’élément ; par défaut, le corps du document.',
            showClose: 'Affiche le bouton de fermeture dans l’en-tête du tiroir.',
            size: 'Étendue du panneau du tiroir sur son axe principal : largeur pour les tiroirs latéraux, hauteur pour les tiroirs supérieurs et inférieurs.',
            closed:
              'Émis lorsque le tiroir se ferme, que ce soit via le bouton, l’arrière-plan ou Échap.',
            opened: 'Émis une fois le tiroir affiché.',
          },
          'data-table': {
            remoteSort:
              'Laisse le tri à l’application, pour des lignes venant d’un serveur : les lignes gardent l’ordre fourni, et les en-têtes continuent d’afficher et de signaler le tri. Récupérez les lignes sur sorted.',
            resizable:
              'Permet de redimensionner les colonnes avec une poignée dans chaque cellule d’en-tête : en la faisant glisser, en cliquant dessus puis là où le bord doit aller, ou avec les flèches.',
            widths:
              'Largeurs des colonnes en px par key de colonne, liables dans les deux sens via [(widths)] ; vide jusqu’au premier redimensionnement.',
            expanded:
              'Les valeurs trackBy des lignes dont le modèle #rowDetail est affiché, liable en deux sens via [(expanded)].',
            expandOne:
              'Garde le détail d’une seule ligne ouvert à la fois ; en ouvrir une autre ferme la précédente.',
            ariaLabelledby:
              'Identifiants des éléments dont le texte nomme le composant, comme un titre, utilisés à la place d’ariaLabel.',
            selectable:
              'Ajoute en tête une colonne de cases à cocher pour sélectionner des lignes, coiffée d’une case qui sélectionne ou désélectionne toutes les lignes affichées. Nécessite trackBy, dont les valeurs identifient la sélection.',
            selection:
              'Les valeurs trackBy des lignes sélectionnées, liable en deux sens via [(selection)]. Les lignes qui quittent data, comme celles d’une autre page, restent sélectionnées.',
            rowLabel:
              'Nomme une ligne dans le libellé de sa case de sélection ; par défaut, la première colonne de la ligne.',
            loading:
              'Affiche des lignes d’espace réservé à la place des données pendant leur chargement et signale le tableau comme occupé aux technologies d’assistance.',
            loadingRowCount:
              'Nombre de lignes d’espace réservé affichées pendant le chargement.',
            rowContextMenu:
              'Émis lorsque le menu contextuel d’une ligne de données est demandé par clic droit, appui long ou Maj+F10, avec la ligne, son élément, un point où ouvrir un menu et l’événement.',
            nowrap:
              'Garde chaque cellule sur une seule ligne, afin qu’une fenêtre étroite fasse défiler le tableau latéralement au lieu de renvoyer son texte à la ligne.',
            layout:
              'Dimensionne les colonnes selon leur contenu (auto), ou maintient chacune à sa largeur quel que soit le contenu de ses cellules (fixed), pour que le tableau garde sa forme pendant le chargement et sur les écrans étroits.',
            rowHref:
              'Donne à chaque ligne une cible de lien, portée par un vrai lien dans chaque cellule pour que le navigateur l’affiche et puisse l’ouvrir, tandis qu’un clic simple déclenche toujours rowActivate. Une ligne pour laquelle il renvoie null reste inerte, sans lien, surbrillance au survol, focus ni activation.',
            sizingRows:
              'Lignes contenant le contenu le plus large de chaque colonne, mises en page mais jamais affichées, afin que les largeurs de colonne restent stables d’une page à l’autre et pendant le chargement des données.',
            size: 'Taille visuelle du tableau ; les marges de densité et les icônes évoluent avec elle.',
            clickable:
              'Marque les lignes de données comme cliquables : affiche un curseur en forme de main et émet rowActivate au clic ou avec Entrée/Espace.',
            rowActivate:
              'Émis avec les données de la ligne lorsqu’une ligne cliquable est activée au clic ou au clavier.',
            navigable:
              'Transforme le tableau en une grille navigable au clavier, avec un focus mobile et un déplacement entre cellules via les flèches.',
            bordered: 'Affiche une bordure autour de chaque cellule.',
            caption:
              'Légende visible affichée au-dessus du tableau ; le nomme également pour les technologies d’assistance.',
            columns:
              'Définitions de colonnes décrivant la clé, le libellé et, éventuellement, le tri ou le modèle de chaque champ.',
            data: 'Tableau d’objets de lignes à afficher dans le tableau.',
            density:
              'Préréglage de densité verticale contrôlant le rembourrage des lignes et des cellules d’en-tête.',
            hoverable: 'Met en évidence la ligne sous le pointeur au survol.',
            noDataText:
              'Texte affiché dans l’état vide, avec repli sur la traduction de la locale active.',
            sort: 'État de tri actuel (clé de colonne et direction), liable en deux sens via [(sort)].',
            stickyHeader:
              'Fixe la ligne d’en-tête en haut du tableau lorsque le contenu défile.',
            striped:
              'Applique un ombrage d’arrière-plan alterné aux lignes paires et impaires.',
            trackBy:
              'Clé de propriété de ligne utilisée par la détection de changement d’Angular pour identifier les lignes efficacement.',
            sorted:
              'Émis chaque fois que la colonne ou la direction de tri change via un clic sur l’en-tête.',
          },
          'radio-group': {
            ariaLabel:
              'Libellé accessible du groupe lorsqu’aucun libellé visible n’est rendu.',
            ariaLabelledby:
              'Identifiants des éléments dont le texte nomme le champ, comme un libellé placé hors du composant, transmis à l’attribut natif aria-labelledby.',
            disabled: 'Désactive toutes les options radio du groupe.',
            readonly:
              'Garde le contrôle focalisable et annoncé tout en bloquant les modifications, contrairement à disabled.',
            errorMsg:
              'Message d’erreur affiché sous le groupe, remplaçant l’indication et marquant le champ comme invalide.',
            hint: 'Texte d’aide affiché sous le groupe, masqué en cas d’erreur.',
            id: 'id appliqué à l’élément du groupe et au for de son libellé, généré automatiquement si omis.',
            labelIcon: "Composant d'icône facultatif affiché avant le texte du libellé.",
            label: 'Libellé textuel rendu au-dessus du groupe.',
            name: 'Attribut name partagé appliqué à tous les boutons radio du groupe, généré automatiquement si omis.',
            orientation: 'Direction de disposition des options radio au sein du groupe.',
            required: 'Marque le groupe comme requis.',
            optional:
              'Ajoute une mention atténuée « (facultatif) » après le libellé, sauf si required est aussi défini.',
            size: 'Taille visuelle appliquée à toutes les options radio du groupe.',
            value: 'Valeur actuellement sélectionnée, liable en deux sens via [(value)].',
            changed:
              'Émis avec la nouvelle valeur lorsque l’utilisateur sélectionne une option.',
            select: 'Sélectionne par programmation l’option avec la valeur donnée.',
          },
          segmented: {
            ariaLabel:
              'Libellé accessible du contrôle lorsqu’aucun libellé visible n’est affiché.',
            ariaLabelledby:
              'Identifiants des éléments dont le texte nomme le champ, comme un libellé placé hors du composant, transmis à l’attribut natif aria-labelledby.',
            disabled: 'Désactive le contrôle segmenté.',
            readonly:
              'Garde le contrôle focalisable et annoncé tout en bloquant les modifications, contrairement à disabled.',
            errorMsg:
              'Message d’erreur affiché sous le champ, remplaçant l’indication et marquant le champ comme invalide.',
            fullWidth: 'Étire le contrôle pour remplir la largeur de son conteneur.',
            hint: 'Texte d’aide affiché sous le champ, masqué en cas d’erreur.',
            id: 'id appliqué au contrôle et au for du libellé, généré automatiquement si omis.',
            labelIcon: "Composant d'icône facultatif affiché avant le texte du libellé.",
            label: 'Libellé affiché au-dessus du contrôle.',
            options:
              'Tableau d’options affichées sous forme de boutons bascule dans le contrôle.',
            required: 'Marque le champ comme requis.',
            optional:
              'Ajoute une mention atténuée « (facultatif) » après le libellé, sauf si required est aussi défini.',
            size: 'Taille visuelle du contrôle segmenté.',
            value:
              'Valeur de l’option actuellement sélectionnée, liable en deux sens via [(value)].',
            changed:
              'Émis avec la nouvelle valeur lorsque l’utilisateur sélectionne une autre option.',
            select: 'Sélectionne l’option donnée par programmation.',
          },
          tree: {
            loadChildren:
              'Émis lorsqu’un nœud avec hasChildren mais encore sans children est déplié, pour que l’application les récupère.',
            multiple:
              'Permet de sélectionner plusieurs nœuds à la fois, de la manière définie par selectionStyle.',
            selectionStyle:
              'Mode de sélection d’un arbre multiple : checkbox donne à chaque nœud une case à cocher, une branche représentant tout son contenu ; highlight sélectionne les lignes comme un gestionnaire de fichiers, avec Ctrl, Cmd et Maj.',
            selectedIds:
              'Identifiants des nœuds cochés d’un arbre multiple, liables dans les deux sens via [(selectedIds)].',
            ariaLabel: 'Libellé accessible du composant arbre.',
            ariaLabelledby:
              'Identifiants des éléments dont le texte nomme le champ, comme un libellé placé hors du composant, transmis à l’attribut natif aria-labelledby.',
            disabled: 'Désactive tous les nœuds de l’arbre.',
            errorMsg:
              'Message d’erreur affiché sous le champ, remplaçant l’indication et marquant le champ comme invalide.',
            expandedIds:
              'Identifiants des nœuds branche actuellement développés, liables en deux sens via [(expandedIds)].',
            hint: 'Texte d’aide affiché sous le champ, masqué en cas d’erreur.',
            id: 'id appliqué au contrôle et au for du libellé, généré automatiquement si omis.',
            label: 'Libellé affiché au-dessus du contrôle.',
            labelIcon: "Composant d'icône facultatif affiché avant le texte du libellé.",
            nodes: 'Tableau d’objets de données de nœuds définissant la hiérarchie.',
            optional:
              'Ajoute une mention atténuée « (facultatif) » après le libellé, sauf si required est aussi défini.',
            readonly:
              'Garde le contrôle focalisable et annoncé tout en bloquant les modifications, contrairement à disabled.',
            required: 'Marque le champ comme requis.',
            selectedId:
              'Identifiant du nœud actuellement sélectionné, liable en deux sens via [(selectedId)].',
            size: 'Taille visuelle de l’arbre, mettant à l’échelle le texte et l’espacement proportionnellement.',
            nodeClick:
              'Émis avec les données du nœud lorsque l’utilisateur sélectionne un nœud.',
          },
          step: {
            completed:
              'Marque l’étape comme terminée, mettant à jour son indicateur visuel.',
            disabled: 'Empêche l’activation de l’étape.',
            errorMsg:
              'Message indiquant ce qui est à corriger dans l’étape, affiché sous son libellé et annoncé ; tant qu’il est défini, l’étape affiche une icône d’erreur.',
            id: 'id appliqué au panneau de l’étape et à son onglet, généré automatiquement si omis.',
            label: 'Libellé affiché dans l’indicateur d’étape.',
            optional:
              'Marque l’étape comme facultative, affichée en indication sous le libellé.',
          },
          stepper: {
            activeStep:
              'Indice de l’étape active (base zéro), liable en deux sens via [(activeStep)].',
            disabled:
              'Désactive l’intégralité du stepper et toute navigation entre étapes.',
            id: 'id appliqué à l’élément hôte du stepper, généré automatiquement si omis.',
            linear:
              'Exige que chaque étape non optionnelle soit marquée comme terminée avant que l’utilisateur puisse avancer.',
            orientation:
              'Axe selon lequel les étapes sont disposées ; empilez-les verticalement là où une ligne ne tient pas.',
            size: 'Taille visuelle du stepper, mettant à l’échelle les indicateurs et les libellés ensemble.',
            changed:
              'Émis avec le nouvel indice d’étape active lorsque l’utilisateur navigue vers une autre étape.',
            canNavigateTo:
              'Retourne si l’étape à l’indice donné est accessible depuis l’état actuel.',
            indexOf:
              'Retourne l’indice de l’étape donnée, ou -1 si elle n’est pas enregistrée.',
            selectStep: 'Active l’étape à l’indice donné si elle est accessible.',
          },
          'transfer-list': {
            ariaLabelledby:
              'Identifiants des éléments dont le texte nomme le champ, comme un libellé placé hors du composant, transmis à l’attribut natif aria-labelledby.',
            disabled:
              'Désactive l’intégralité de la liste de transfert et tous les contrôles de déplacement.',
            errorMsg:
              'Message d’erreur affiché sous le champ, remplaçant l’indication et marquant le champ comme invalide.',
            headingLevel:
              'Niveau de titre utilisé pour les en-têtes des deux volets afin qu’ils s’intègrent au plan du document environnant.',
            hint: 'Texte d’aide affiché sous le champ, masqué en cas d’erreur.',
            id: 'id appliqué au contrôle et au for du libellé, généré automatiquement si omis.',
            items:
              'Ensemble complet des éléments disponibles dans les deux volets, identifiés par id.',
            label: 'Libellé affiché au-dessus du contrôle.',
            labelIcon: "Composant d'icône facultatif affiché avant le texte du libellé.",
            optional:
              'Ajoute une mention atténuée « (facultatif) » après le libellé, sauf si required est aussi défini.',
            readonly:
              'Garde le contrôle focalisable et annoncé tout en bloquant les modifications, contrairement à disabled.',
            required: 'Marque le champ comme requis.',
            selectedIds:
              'Ids des éléments actuellement dans le volet cible (droite), liables en deux sens via [(selectedIds)].',
            size: 'Taille visuelle de la liste de transfert.',
            sourceLabel:
              'En-tête affiché au-dessus du volet source (gauche), revenant à la valeur locale active par défaut.',
            targetLabel:
              'En-tête affiché au-dessus du volet cible (droite), revenant à la valeur locale active par défaut.',
          },
          'virtual-list': {
            itemHeight:
              'Hauteur de chaque ligne en pixels ou, avec variableHeight, une hauteur type pour les lignes pas encore vues.',
            variableHeight:
              'Laisse chaque ligne prendre la hauteur de son contenu ; les lignes sont mesurées à leur apparition.',
            items:
              'Tableau complet des données à afficher ; seule la tranche visible est montée à tout moment.',
            overscan:
              'Nombre de lignes supplémentaires rendues au-dessus et en dessous de la fenêtre visible pour réduire les bords vides lors du défilement rapide.',
            viewportHeight: 'Hauteur en pixels de la fenêtre de défilement.',
            scrollIndexChange:
              'Émis avec l’indice de la première ligne visible en haut de la fenêtre chaque fois que l’utilisateur fait défiler.',
            scrollToIndex:
              'Faire défiler la fenêtre pour que la ligne à l’indice donné apparaisse en haut, limité aux bornes de la liste.',
          },
          'field-label': {
            forId:
              'id du contrôle associé ; rend un <label for> si défini, sinon un <span>.',
            help: 'Aide affichée par un bouton d’information à côté du libellé et annoncée à l’affichage, sous forme de texte brut ou de modèle.',
            icon: "Composant d'icône facultatif affiché avant le texte du libellé.",
            labelId:
              'id appliqué à l’élément de libellé rendu pour que les contrôles puissent y faire référence via aria-labelledby.',
            required: 'Affiche un indicateur de champ requis sur le libellé.',
            optional:
              'Ajoute une mention atténuée « (facultatif) » après le libellé, sauf si required est aussi défini.',
            text: 'Texte du libellé affiché dans l’élément de libellé.',
          },
          'field-messages': {
            error:
              'Message d’erreur à afficher ; lorsqu’il est défini, l’indication est masquée et le message est annoncé comme une alerte.',
            hint: 'Texte d’aide affiché sous le champ en l’absence d’erreur.',
            id: 'id de base utilisé pour dériver les ids ARIA des éléments d’erreur et d’indication.',
          },
          dialog: {
            closeRequested:
              'Émis avec manualClose à chaque demande de fermeture, sans fermer la boîte.',
            manualClose:
              'Signale chaque fermeture via closeRequested et laisse la boîte ouverte jusqu’à ce que open passe à false.',
            modal:
              'Affiche le dialogue en mode modal avec un arrière-plan ; à false, il flotte en non modal et la page derrière reste défilable et interactive.',
            closeDisabled:
              'Désactive le bouton de fermeture intégré, par exemple pendant un enregistrement.',
            ariaLabel:
              'Libellé accessible de la boîte de dialogue lorsque son emplacement d’en-tête ne contient pas de titre visible.',
            closeOnBackdrop:
              'Ferme la boîte de dialogue lorsque l’utilisateur clique sur la zone d’arrière-plan en dehors du panneau.',
            closeOnEscape:
              'Ferme la boîte de dialogue lorsque l’utilisateur appuie sur Échap.',
            id: 'id appliqué à l’élément dialog natif, généré automatiquement si omis.',
            open: 'Indique si la boîte de dialogue est affichée, liable en deux sens via [(open)].',
            showClose:
              'Affiche le bouton de fermeture dans l’en-tête de la boîte de dialogue.',
            width: 'Préréglage de largeur du panneau de la boîte de dialogue.',
            closed:
              'Émis lorsque la boîte de dialogue se ferme, que ce soit par l’utilisateur ou de façon programmatique.',
            opened:
              'Émis une fois que la boîte de dialogue est affichée via showModal().',
            'DialogService.open':
              'Affiche un composant comme boîte de dialogue et renvoie son DialogRef, dont le result se résout avec la valeur de fermeture de la boîte, ou avec undefined si elle est fermée sans réponse. Accepte des valeurs d’entrée et un injecteur.',
            'DialogService.confirm':
              'Pose une question fermée dans une boîte de dialogue prête à l’emploi et se résout avec true si elle est confirmée, ou avec false si elle est annulée ou fermée sans réponse. Accepte un titre, un message, les libellés des boutons, une variante danger et une largeur.',
            'DialogService.closeAll':
              'Ferme chaque boîte de dialogue du signal dialogs, de la plus récente à la plus ancienne, en résolvant chaque result avec undefined.',
          },

          'toggle-chip': {
            ariaDescribedby:
              'Id de l’élément décrivant ce qu’active la puce, annoncé avec son nom.',
            ariaLabel:
              'Libellé accessible d’une puce dont le contenu n’a aucun texte visible.',
            changed:
              'Émis avec le nouvel état chaque fois que l’utilisateur bascule la puce.',
            disabled: 'Désactive la puce et bloque la bascule.',
            icon: "Composant d'icône facultatif affiché avant le texte du libellé.",
            selected:
              'Indique si la puce est activée, liable en deux sens via [(selected)].',
            size: 'Taille visuelle de la puce.',
          },
        },
        direction: 'Direction',
        knobDefaults: {
          'table-of-contents': {
            heading: 'Sur cette page',
          },
          'sortable-list': {
            label: 'Programme du jour',
            hint: 'Placez le plus important en premier.',
          },
          'tag-input': {
            label: 'Ingrédients',
            placeholder: 'Saisissez-en un et appuyez sur Entrée',
            hint: 'Séparez-les par des virgules.',
          },
          lightbox: {
            ariaLabel: 'Photos de voyage',
          },
          calendar: {
            label: 'Événements du quartier',
          },
          carousel: {
            ariaLabel: 'Balades du week-end',
          },
          autocomplete: {
            label: 'Race de chien',
            placeholder: 'Commencez à saisir…',
            firstGroupLabel: 'Utilisés récemment',
            secondGroupLabel: 'Tout le reste',
          },
          'avatar-group': {
            ariaLabel: 'Membres de l’équipe',
          },
          avatar: {
            alt: 'Avatar de l’utilisateur',
          },
          button: {
            label: 'Cliquez-moi',
          },
          card: {
            headerText: 'Titre de la carte',
            bodyText:
              'Ceci est le corps de la carte. Il peut contenir n’importe quel texte ou élément.',
            footerText: 'Pied de page',
          },
          checkbox: {
            label: 'Accepter les conditions générales',
          },
          'code-input': {
            label: 'Code de vérification',
          },
          'color-picker': {
            label: 'Couleur',
            placeholder: 'Choisissez une couleur…',
          },
          'command-palette': {
            placeholder: 'Saisissez une commande ou recherchez…',
            emptyMessage: 'Aucune commande correspondante',
          },
          'date-picker': {
            label: 'Date du rendez-vous',
          },
          'date-time-picker': {
            label: 'Répétition',
            placeholder: 'Sélectionner une date et une heure…',
          },
          divider: {
            label: 'OU',
          },
          dropdown: {
            label: 'Fruit',
            placeholder: 'Sélectionnez un fruit…',
            firstGroupLabel: 'Utilisés récemment',
            secondGroupLabel: 'Tout le reste',
          },
          'empty-state': {
            title: 'Aucun élément pour le moment',
            description: 'Commencez par créer votre premier élément.',
          },
          'file-uploader': {
            label: 'Pièces jointes',
          },
          'form-field': {
            label: 'Adresse e-mail',
            hint: 'Nous l’utilisons uniquement pour vous contacter',
          },
          input: {
            label: 'Libellé',
            placeholder: 'Saisissez du texte…',
          },
          menu: {
            ariaLabel: 'Menu d’actions',
          },
          'multi-select': {
            label: 'Fruits',
            placeholder: 'Sélectionnez…',
            firstGroupLabel: 'Utilisés récemment',
            secondGroupLabel: 'Tout le reste',
          },
          'number-input': {
            label: 'Valeur',
          },
          'progress-bar': {
            label: 'Téléversement des fichiers',
          },
          radio: {
            label: 'Fruit',
          },
          'range-slider': {
            label: 'Fourchette de prix',
          },
          rating: {
            label: 'Évaluez votre expérience',
          },
          segmented: {
            label: 'Voir',
          },
          slider: {
            label: 'Volume',
          },
          spinner: {
            label: 'Chargement',
          },
          stat: {
            label: 'Pas aujourd’hui',
            caption: 'par rapport à hier',
          },
          switch: {
            label: 'Basculez-moi',
          },
          tag: {
            removeLabel: 'Supprimer l’étiquette',
          },
          textarea: {
            label: 'Message',
            placeholder: 'Saisissez votre message…',
          },
          'time-picker': {
            label: 'Heure',
            placeholder: 'Sélectionnez une heure…',
          },
          'toggle-chip': { label: 'Mode sombre' },
          tooltip: {
            eaTooltip: 'Les infobulles ajoutent du contexte au survol ou au focus',
          },
          'transfer-list': {
            label: 'Rôles',
          },
          tree: {
            label: 'Arborescence de fichiers',
          },
        },
      },
      sharedOptions: {
        fruitOptions: [
          { value: 'apple', label: 'Pomme' },
          { value: 'banana', label: 'Banane' },
          { value: 'cherry', label: 'Cerise' },
          { value: 'date', label: 'Datte' },
        ],
        appleDescription: 'Croquante et sucrée',
        bananaDescription: 'Tendre et mûre',
        viewOptions: [
          { value: 'day', label: 'Jour' },
          { value: 'week', label: 'Semaine' },
          { value: 'month', label: 'Mois' },
        ],
        themeOptions: [
          { value: 'light', label: 'Clair' },
          { value: 'dark', label: 'Sombre' },
        ],
        monthOptions: [
          { value: 'jan', label: 'Janvier' },
          { value: 'feb', label: 'Février' },
          { value: 'mar', label: 'Mars' },
          { value: 'apr', label: 'Avril' },
          { value: 'may', label: 'Mai' },
          { value: 'jun', label: 'Juin' },
          { value: 'jul', label: 'Juillet' },
          { value: 'aug', label: 'Août' },
          { value: 'sep', label: 'Septembre' },
          { value: 'oct', label: 'Octobre' },
          { value: 'nov', label: 'Novembre' },
          { value: 'dec', label: 'Décembre' },
        ],
        breadcrumbHome: 'Accueil',
        breadcrumbProducts: 'Produits',
        breadcrumbElectronics: 'Électronique',
        breadcrumbComputers: 'Ordinateurs',
        breadcrumbLaptops: 'Portables',
        breadcrumbMacBookPro: 'MacBook Pro',
        breadcrumbDashboard: 'Tableau de bord',
        breadcrumbSettings: 'Paramètres',
        typedPlaceholderHints: [
          'Parlez-nous de votre projet…',
          'Sur quoi pouvons-nous vous aider ?',
          'Partagez le lien d’un design qui vous plaît…',
        ],
      },
    },
  },
};
