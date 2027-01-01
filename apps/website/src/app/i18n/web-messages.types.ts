export type HomeFeatureId =
  | 'accounts'
  | 'payments'
  | 'bookings'
  | 'events'
  | 'gallery'
  | 'reviews'
  | 'search'
  | 'cms'
  | 'languages'
  | 'theming'
  | 'analytics'
  | 'email'
  | 'chat'
  | 'maps'
  | 'pwa';

export type BrandLinkType =
  | 'brandAssets'
  | 'brandCenter'
  | 'brandGuidelines'
  | 'brandResources'
  | 'brandToolkit'
  | 'brandingGuidelines'
  | 'cncfBrandGuidelines'
  | 'designGuidelines'
  | 'logoAndBrandAssets'
  | 'logoAndUsage'
  | 'logoCenter'
  | 'logosAndGraphics'
  | 'logosAndUsage'
  | 'logosAndUsagePolicy'
  | 'mediaKit'
  | 'mediaResources'
  | 'pressKit'
  | 'signInBrandingGuidelines'
  | 'trademarkAndBrandGuidelines'
  | 'website';

export type HomeProjectId =
  'wawasocial' | 'chordbomb' | 'londonchess' | 'brewskibets' | 'circaesthetics';

export type HomeProjectTagId =
  | 'stripe'
  | 'affiliates'
  | 'songRecognition'
  | 'audioAnalysis'
  | 'playableChords'
  | 'midiExport'
  | 'cms'
  | 'spreadsheetImports'
  | 'gameReplays'
  | 'avatarUploads'
  | 'events'
  | 'accounts'
  | 'emailAlerts'
  | 'friendRequests'
  | 'tapToCall'
  | 'analytics'
  | 'charts'
  | 'search'
  | 'richResults'
  | 'darkMode'
  | 'installable'
  | 'sectionMenus'
  | 'ticketSales'
  | 'qrCheckIn'
  | 'venueMaps'
  | 'bilingual';

/**
 * Every user-facing string, grouped by page or shared section. Parameterized
 * strings are functions so each locale controls its own word order. Resolved by
 * `WebI18nService`; templates read `i18n.messages().<group>.<key>`.
 */
export interface WebMessages {
  common: {
    skipToContent: string;
    brandHome: string;
    primaryNavLabel: string;
    themeToggleTooltip: string;
    themeToggleLabel: (next: 'light' | 'dark') => string;
    localeMenuLabel: string;
    localeMenuTooltip: string;
    activeLocale: (label: string) => string;
    footer: {
      copyright: (year: number) => string;
      allRightsReserved: string;
      navLabel: string;
      siteHeading: string;
      libraryHeading: string;
      guidesHeading: string;
      integrationsHeading: string;
      resourcesHeading: string;
      legalHeading: string;
      homeLink: string;
      contactLink: string;
      sourceCodeLink: string;
      npmLink: string;
    };
    codeSnippet: {
      copyLabel: string;
      label: string;
    };
    copyLinkLabel: string;
  };
  home: {
    metaTitle: string;
    metaDescription: string;
    hero: {
      tagline: string;
      ctaPrimary: string;
      scrollHint: string;
    };
    services: {
      title: string;
      heading: string;
      lede: string;
      features: ReadonlyArray<{ id: HomeFeatureId; title: string; hint: string }>;
      showMore: string;
      showFewer: string;
      uiNote: {
        before: string;
        link: string;
        after: string;
      };
      demo: {
        brand: string;
        nav: ReadonlyArray<string>;
        greeting: string;
        tagline: string;
        product: string;
        price: string;
        addToCart: string;
        pay: string;
        checkoutNote: string;
        welcome: string;
        orders: string;
        visitors: string;
        aboutLabel: string;
        aboutTitle: string;
        receiptSent: string;
        install: string;
        search: string;
        edit: string;
        chatGreeting: string;
        bookTitle: string;
        book: string;
        eventsTitle: string;
        events: ReadonlyArray<string>;
        galleryTitle: string;
        mapTitle: string;
        mapHours: string;
      };
    };
    process: {
      title: string;
      heading: string;
      websiteGroup: string;
      maintenanceGroup: string;
      steps: ReadonlyArray<{ title: string; description: string }>;
    };
    projects: {
      title: string;
      /** Text either side of the eagami wordmark, so each locale controls word order */
      heading: string;
      lede: string;
      visit: (domain: string) => string;
      recordingLabel: (project: string) => string;
      tags: Record<HomeProjectTagId, string>;
      features: string;
      stories: ReadonlyArray<{
        id: HomeProjectId;
        description: string;
      }>;
    };
    contact: {
      title: string;
      lede: string;
      success: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      emailInvalid: string;
      messageLabel: string;
      placeholderHints: ReadonlyArray<string>;
      submit: string;
      sentToast: string;
      errorMessage: string;
    };
  };
  privacy: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    lastUpdated: (date: string) => string;
    languageNote: string;
  };
  terms: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    lastUpdated: (date: string) => string;
    languageNote: string;
  };
  notFound: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    lede: string;
    cta: string;
  };
  ui: {
    changelog: {
      title: string;
      metaTitle: string;
      metaDescription: string;
      lede: (pkg: string, version: string, history: string) => string;
      historyInline: string;
      migrationGuide: string;
    };
    shell: {
      changelog: string;
      sidebarLabel: string;
      menu: string;
      navLabel: string;
      overview: string;
      setup: string;
      designTokens: string;
      themeBuilder: string;
      icons: string;
      i18n: string;
      accessibility: string;
      components: string;
    };
    index: {
      metaTitle: string;
      metaDescription: string;
      title: string;
      ledeBefore: string;
      ledeAfter: string;
      principlesHeading: string;
      principles: ReadonlyArray<{ title: string; body: string }>;
      showcase: {
        button: string;
        toggle: string;
        tick: string;
        tag: string;
        badge: string;
        tooltip: string;
        exploreMore: string;
        list: string;
        grid: string;
        table: string;
        radioThis: string;
        radioThat: string;
        option1: string;
        option2: string;
        option3: string;
        toastButton: string;
        toastToggleOn: string;
        toastToggleOff: string;
        toastTickOn: string;
        toastTickOff: string;
        ariaView: string;
        ariaSlider: string;
        ariaRating: string;
        ariaLayout: string;
        ariaColor: string;
        ariaSelect: string;
        ariaDate: string;
        ariaMultiSelect: string;
        msMusic: string;
        msTravel: string;
        msFood: string;
      };
      theme: {
        heading: string;
        ledeBefore: string;
        ledeLink: string;
        ledeAfter: string;
        brandColor: string;
        radius: string;
        font: string;
        fontDefault: string;
        reset: string;
      };
      comparison: {
        heading: string;
        lede: string;
        featureColumn: string;
        rows: ReadonlyArray<{
          feature: string;
          eagami: string;
          material: string;
          primeng: string;
          spartan: string;
        }>;
      };
    };
    setup: {
      metaTitle: string;
      metaDescription: string;
      title: string;
      ngAddLabel: string;
      manualLabel: string;
      installLabel: string;
      or: string;
      stylesheetLabel: {
        before: string;
        after: string;
      };
      fontsLabel: {
        before: string;
        after: string;
      };
      reloadLabel: {
        before: string;
        after: string;
      };
      firstComponentHeading: string;
      formsHeading: string;
      formsBody: string;
    };
    integrations: {
      heading: string;
      intro: string;
      reactLink: string;
      flutterLink: string;
      tokensLink: string;
    };
    themeBuilder: {
      metaTitle: string;
      metaDescription: string;
      title: string;
      lede: string;
      primaryLabel: string;
      secondaryLabel: string;
      focusLabel: string;
      focusHint: string;
      contrastPass: string;
      contrastFailIntro: string;
      previewHeading: string;
      previewButton: string;
      previewSwitch: string;
      previewTimeline1: string;
      previewTimeline2: string;
      previewTimeline3: string;
      previewNavOverview: string;
      previewNavEvents: string;
      previewNavMembers: string;
      previewTitle: string;
      previewBody: string;
      previewLink: string;
      previewChartTitle: string;
      previewSeriesThisWeek: string;
      previewSeriesLastWeek: string;
      previewDateLabel: string;
      previewTimelineTitle: string;
      exportHeading: string;
      exportConfigLabel: string;
      exportCssLabel: string;
    };
    tokens: {
      metaTitle: string;
      metaDescription: string;
      title: string;
      lede: string;
      sections: {
        theming: string;
        palette: string;
        colors: string;
        typography: string;
        spacing: string;
        elevation: string;
        shape: string;
        motion: string;
      };
      themingRootBefore: string;
      themingScopedBefore: string;
      paletteIntro: string;
      paletteOverrides: string;
      paletteFocus: string;
      paletteContrast: string;
      paletteBuilderIntro: string;
      paletteBuilderLink: string;
      elevationDrop: string;
      elevationRelief: string;
      elevationReliefBefore: string;
      colorsPrimary: string;
      colorsSecondary: string;
      colorsNeutral: string;
      colorsSemantic: string;
      typographyFamilies: string;
      typographySizes: string;
      typographyWeights: string;
      typographyComposites: string;
      typographyCompositesBefore: string;
      typographySectionHeadingSample: string;
      motionSimulate: string;
      motionDurations: string;
      motionEasings: string;
      integrationsIntro: string;
    };
    icons: {
      metaTitle: string;
      metaDescription: string;
      title: string;
      lede: string;
      filterLabel: string;
      filterPlaceholder: string;
      filterClearLabel: string;
      categoryFeather: string;
      categoryEagami: string;
      categoryBrand: string;
      countAll: (count: number) => string;
      countFiltered: (shown: number, total: number) => string;
      noResults: string;
      brandTitle: string;
      brandIntro: string;
      brandLinks: Record<BrandLinkType, string>;
    };
    i18n: {
      metaTitle: string;
      metaDescription: string;
      title: string;
      lede: string;
      supportedHeading: string;
      quickSetupHeading: string;
      quickSetupBefore: string;
      lazyHeading: string;
      lazyBefore: string;
      liveDemoHeading: string;
      liveDemoIntro: string;
      runtimeSwitchHeading: string;
      runtimeSwitchBefore: string;
      perStringHeading: string;
      perStringBefore: string;
      perStringAfter: string;
      frenchSpacingHeading: string;
      frenchSpacingBody: string;
      demoLocaleLabel: string;
      demoDirectionLabel: string;
    };
    accessibility: {
      metaTitle: string;
      metaDescription: string;
      title: string;
      lede: string;
      conformanceHeading: string;
      conformanceBody: string;
      builtInHeading: string;
      builtInItems: ReadonlyArray<{ title: string; body: string }>;
      labelsHeading: string;
      labelsBefore: string;
      labelsAfter: string;
      testingHeading: string;
      testingBody: string;
    };
    component: {
      metaTitle: (name: string) => string;
      metaDescription: (name: string) => string;
      /** Display name of each component, keyed by its slug. */
      names: { readonly [slug: string]: string };
      demoHeading: string;
      notFoundTitle: string;
      notFoundBody: string;
      notFoundLink: string;
      sectionHeadings: {
        basic: string;
        variants: string;
        sizes: string;
        states: string;
        disabled: string;
        dismissible: string;
        clearable: string;
        hintAndError: string;
        withHint: string;
        withError: string;
        withLabel: string;
        withIcons: string;
        withFooter: string;
        withPaginator: string;
        withDisabledItem: string;
        withDisabledTab: string;
        required: string;
        requiredWithHint: string;
        horizontal: string;
        vertical: string;
        single: string;
        multi: string;
        circle: string;
        square: string;
        shapes: string;
        shapesAndFallbacks: string;
        chevronSeparator: string;
        slashSeparator: string;
        twoLevels: string;
        fourDigitPin: string;
        defaultHeading: string;
        stripedAndBordered: string;
        compactDensity: string;
        tinyList: string;
        stickyHeader: string;
        emptyState: string;
        formatVariants: string;
        minMax: string;
        positions: string;
        trigger: string;
        alignLeft: string;
        alignCenter: string;
        manyPages: string;
        minimal: string;
        indeterminate: string;
        noResize: string;
        resizing: string;
        disabledAndReadonly: string;
        password: string;
        autocompleteSection: string;
        twoOptions: string;
        fullWidth: string;
        minLengthMaxResults: string;
        removable: string;
        minMaxLabels: string;
        underline: string;
        filled: string;
        rect: string;
        inlineLayout: string;
        noResults: string;
        titleOnly: string;
        iconTrigger: string;
        placements: string;
        canvasSizes: string;
        cappedChipCount: string;
        customIcon: string;
        customIconAndColor: string;
        customLabel: string;
        halfSteps: string;
        customSize: string;
        linearFlow: string;
        manyLevels: string;
        notAnimated: string;
        outputFormats: string;
        numberOfStars: string;
        minimumOne: string;
        quarterHourSteps: string;
        readonly: string;
        singleFile: string;
        stepped: string;
        sundayStart: string;
        twelveHourFormat: string;
        twoActions: string;
        withCompletedSteps: string;
        withConstraints: string;
        withInitialValue: string;
        withMaxlength: string;
        withMaxHeight: string;
        withMinMaxLabels: string;
        withOptionalStep: string;
        withSeconds: string;
        withSelection: string;
        withoutAlpha: string;
        withoutSearch: string;
        withoutSelectAll: string;
        wrapping: string;
      };
      common: {
        small: string;
        medium: string;
        large: string;
        cancel: string;
        save: string;
        close: string;
        confirm: string;
        rightClickHere: string;
        disabled: string;
        defaultLabel: string;
        successLabel: string;
        warningLabel: string;
        errorLabel: string;
        infoLabel: string;
        heading: string;
        content: string;
        icon: string;
        description: string;
        time: string;
        current: string;
        emphasized: string;
        label: string;
        shortcut: string;
        group: string;
        optionLabel: string;
        segmentText: string;
        addItem: string;
        deleteItem: string;
        addOption: string;
        deleteOption: string;
        addCommand: string;
        deleteCommand: string;
        addSegment: string;
        deleteSegment: string;
        addRow: string;
        deleteRow: string;
        addColumn: string;
        deleteColumn: string;
        addSeries: string;
        deleteSeries: string;
        columnLabel: string;
        rowLabel: string;
        link: string;
        completed: string;
        count: string;
        errorMsg: string;
        sortable: string;
        newItem: string;
        addInside: string;
        series: string;
        seriesName: string;
        data: string;
        typedHint: string;
        value: string;
        variant: string;
        optional: string;
        alignment: string;
        initials: string;
        altText: string;
        imageSource: string;
        saveAs: (format: string) => string;
      };
      demos: {
        splitter: {
          foldersLabel: string;
          messagesLabel: string;
          readingLabel: string;
          foldersText: string;
          messagesText: string;
          readingText: string;
          minField: string;
          collapsibleField: string;
        };
        tableOfContents: {
          article: string;
          travel: string;
          ferry: string;
          bicycle: string;
          sights: string;
          food: string;
          paragraph: string;
          levelField: string;
        };
        sortableList: {
          plants: string;
          dog: string;
          breakfast: string;
          letters: string;
          chapter: string;
        };
        tree: { onDemand: string };
        tagInput: {
          tomatoes: string;
          basil: string;
          garlic: string;
          mozzarella: string;
          oliveOil: string;
          oregano: string;
          suggestions: string;
          tooShort: (tag: string, min: number) => string;
        };
        lightbox: {
          thumbnailField: string;
          captionField: string;
          lighthouseAlt: string;
          shedAlt: string;
          raspberriesAlt: string;
          villageAlt: string;
          blossomAlt: string;
          harvestAlt: string;
          lighthouseCaption: string;
          shedCaption: string;
          raspberriesCaption: string;
          villageCaption: string;
          blossomCaption: string;
          harvestCaption: string;
        };
        calendar: {
          marksLabel: string;
          dateLabel: string;
          bookClub: string;
          market: string;
          openMic: string;
        };
        carousel: {
          lakeTitle: string;
          lakeText: string;
          riverTitle: string;
          riverText: string;
          ridgeTitle: string;
          ridgeText: string;
          waterfallTitle: string;
          waterfallText: string;
          coastTitle: string;
          coastText: string;
        };
        accordion: {
          whatLabel: string;
          whatBody: string;
          installLabel: string;
          installBody: string;
          themeLabel: string;
          themeBody: string;
          sectionOneLabel: string;
          sectionOneBody: string;
          sectionTwoLabel: string;
          sectionTwoBody: string;
          disabledSectionLabel: string;
          disabledSectionBody: string;
          newSectionHeading: string;
          newSectionContent: string;
          newBadge: string;
          expanded: string;
        };
        alert: {
          defaultText: string;
          successText: string;
          warningText: string;
          errorText: string;
          infoText: string;
          dismissibleText: string;
          tooltipSuppressed: string;
          message: string;
        };
        autocomplete: {
          startTyping: string;
          hintText: string;
          errorText: string;
          breedPlaceholder: string;
          minMaxLabel: string;
          minMaxPlaceholder: string;
          goldenRetriever: string;
          goldenRetrieverDescription: string;
          germanShepherd: string;
          beagle: string;
          beagleDescription: string;
          poodle: string;
          boxer: string;
          dachshund: string;
          newBreed: string;
        };
        avatarEditor: {
          result: string;
        };
        badge: {
          successText: string;
          warningText: string;
          newText: string;
        };
        button: {
          primary: string;
          secondary: string;
          ghost: string;
          danger: string;
          toggleLoading: string;
          fullWidth: string;
          clickedToast: string;
        };
        card: {
          elevatedHeader: string;
          elevatedBody: string;
          outlinedHeader: string;
          outlinedBody: string;
          filledHeader: string;
          filledBody: string;
          cardWithFooterBody: string;
        };
        checkbox: {
          acceptTermsAndConditions: string;
          disabledChecked: string;
          indeterminate: string;
          iAgreeToTerms: string;
          subscribeToUpdates: string;
          subscribeHint: string;
          acceptTermsLabel: string;
          acceptTermsError: string;
        };
        codeInput: {
          verificationCodeLabel: string;
          verificationCodeHint: string;
          verificationCodeError: string;
          pinLabel: string;
          pinHint: string;
        };
        colorPicker: {
          brandLabel: string;
          hintBrandColor: string;
          errorRequired: string;
          hexLabel: string;
          rgbLabel: string;
          hslLabel: string;
          noAlphaHeading: string;
          opaqueOnlyLabel: string;
        };
        dataTable: {
          pinField: string;
          footerField: string;
          footerTotal: (value: string) => string;
          footerAverage: (value: string) => string;
          tableColumnId: string;
          tableColumnFirstName: string;
          tableColumnLastName: string;
          tableColumnAdmin: string;
          tableColumnPosts: string;
          rowMenuHint: string;
          rowMenuLabel: string;
          rowMenuView: string;
          rowMenuDelete: string;
          rowMenuToast: (action: string, name: string) => string;
        };
        datePicker: {
          shortcuts: string;
          shortcut: string;
          appointmentLabel: string;
          pickDatePlaceholder: string;
          hintAnyFutureDate: string;
          errorRequired: string;
          shortLabel: string;
          mediumLabel: string;
          longLabel: string;
          withinNextWeeksLabel: string;
          withinNextWeeksHint: string;
        };
        dialog: {
          openButton: string;
          title: string;
          body: string;
          pressedToast: (label: string) => string;
          answeredToast: (answer: string) => string;
          dismissedToast: string;
        };
        divider: {
          orLabel: string;
          sectionLabel: string;
          leftLabel: string;
          rightLabel: string;
        };
        drawer: {
          openButton: string;
          rightButton: string;
          leftButton: string;
          topButton: string;
          bottomButton: string;
          rightTitle: string;
          rightBody: string;
          leftTitle: string;
          leftBody: string;
          topTitle: string;
          topBody: string;
          bottomTitle: string;
          bottomBody: string;
        };
        dropdown: {
          fruitLabel: string;
          fruitPlaceholder: string;
          hintFavourite: string;
          errorRequired: string;
          selectPlaceholder: string;
        };
        emptyState: {
          noItemsTitle: string;
          noItemsDescription: string;
          createItem: string;
          noResultsTitle: string;
          noResultsDescription: string;
          clearFilters: string;
          nothingHereTitle: string;
        };
        fileUploader: {
          attachmentsLabel: string;
          imagesLabel: string;
          imagesHint: string;
          resumeLabel: string;
          customIconLabel: string;
          withHintHint: string;
          withErrorText: string;
        };
        formField: {
          emailPlaceholder: string;
        };
        input: {
          defaultLabel: string;
          enterTextPlaceholder: string;
          hintGuidance: string;
          errorRequired: string;
          readonlyLabel: string;
          readonlyValue: string;
          passwordLabel: string;
          passwordPlaceholder: string;
          passwordNoToggleLabel: string;
          passwordNoTogglePlaceholder: string;
          emailLabel: string;
          emailPlaceholder: string;
        };
        menu: {
          share: string;
          copyLink: string;
          email: string;
          submenuField: string;
          openButton: string;
          edit: string;
          duplicate: string;
          archive: string;
          delete: string;
          file: string;
          moreOptionsLabel: string;
          view: string;
          rename: string;
          newItem: string;
          open: string;
          saveUnavailable: string;
          saveAs: string;
          chosenToast: (item: string) => string;
          sortBy: string;
          sortName: string;
          sortDate: string;
          sortSize: string;
          showHidden: string;
          typeField: string;
          checkedField: string;
          separatorField: string;
        };
        popover: {
          openLabel: string;
          basicContent: string;
          placementTopLabel: string;
          placementTopStartLabel: string;
          placementTopEndLabel: string;
          placementBottomLabel: string;
          placementBottomStartLabel: string;
          placementBottomEndLabel: string;
          placementLeftLabel: string;
          placementRightLabel: string;
          placementTopContent: string;
          placementTopStartContent: string;
          placementTopEndContent: string;
          placementBottomContent: string;
          placementBottomStartContent: string;
          placementBottomEndContent: string;
          placementLeftContent: string;
          placementRightContent: string;
        };
        progressBar: {
          processing: string;
        };
        radio: {
          appleLabel: string;
          bananaLabel: string;
          cherryLabel: string;
          optionALabel: string;
          optionBLabel: string;
          subscriptionPlanLabel: string;
          freeLabel: string;
          proLabel: string;
          enterpriseLabel: string;
          deliverySpeedLabel: string;
          deliverySpeedHint: string;
          standardLabel: string;
          expressLabel: string;
          accountTypeLabel: string;
          accountTypeError: string;
          personalLabel: string;
          businessLabel: string;
        };
        rating: {
          experienceLabel: string;
          halfStepsLabel: string;
          halfStepsHint: string;
          readonlyLabel: string;
          withHintHint: string;
          withErrorText: string;
          numberOfStarsLabel: string;
          customIconLabel: string;
        };
        segmented: {
          viewLabel: string;
          themeLabel: string;
          themeHint: string;
          layoutLabel: string;
          layoutError: string;
          viewOptionList: string;
          viewOptionGrid: string;
          viewOptionKanban: string;
          themeOptionLight: string;
          themeOptionDark: string;
        };
        slider: {
          volumeLabel: string;
          brightnessLabel: string;
          withHintLabel: string;
          sliderHint: string;
          withErrorLabel: string;
          sliderError: string;
        };
        switch: {
          enableNotificationsLabel: string;
          disabledOnLabel: string;
          confirmConsentLabel: string;
          marketingEmailsLabel: string;
          marketingEmailsHint: string;
          twoFactorAuthLabel: string;
          twoFactorAuthError: string;
        };
        tabs: {
          account: string;
          accountContent: string;
          security: string;
          securityContent: string;
          notifications: string;
          notificationsContent: string;
          overview: string;
          overviewContent: string;
          analytics: string;
          analyticsContent: string;
          reports: string;
          reportsContent: string;
          general: string;
          generalContent: string;
          billing: string;
          billingContent: string;
          admin: string;
          adminContent: string;
        };
        tag: {
          disabledSuccess: string;
        };
        textarea: {
          messageLabel: string;
          messagePlaceholder: string;
          hintMaxCharacters: string;
          errorRequired: string;
          fixedSizeLabel: string;
          fixedSizePlaceholder: string;
          readonlyLabel: string;
          readonlyValue: string;
        };
        toast: {
          message: (variant: string) => string;
          segmentsLabel: string;
          movedSegment: string;
          roadmapSegment: string;
          toSegment: string;
          archivedSegment: string;
          title: string;
          action: string;
          actionPressed: (label: string) => string;
          newSegment: string;
        };
        tooltip: {
          triggerLabel: string;
          templateTriggerLabel: string;
          templateTipStatus: string;
          topLabel: string;
          topTooltip: string;
          bottomLabel: string;
          bottomTooltip: string;
          leftLabel: string;
          leftTooltip: string;
          rightLabel: string;
          rightTooltip: string;
          templateTip: string;
          name: string;
          role: string;
          company: string;
          location: string;
          status: string;
        };
        transferList: {
          sourceLabel: string;
          targetLabel: string;
          roleAdmin: string;
          roleEditor: string;
          roleViewer: string;
          roleGuest: string;
          roleBilling: string;
          roleOwner: string;
        };
        virtualList: {
          row: string;
          /** `{n}` stands for the row number. */
          detail: string;
          scrollPosition: (first: number, total: number) => string;
        };
        stepper: {
          accountLabel: string;
          accountContent: string;
          profileLabel: string;
          profileContent: string;
          reviewLabel: string;
          reviewContent: string;
        };
        timeline: {
          orderPlaced: string;
          orderPlacedDescription: string;
          packed: string;
          packedDescription: string;
          outForDelivery: string;
          outForDeliveryDescription: string;
          delivered: string;
          deliveredDescription: string;
          newEvent: string;
          newEventDescription: string;
        };
        barChart: {
          fiction: string;
          nonFiction: string;
          comics: string;
          seasons: readonly string[];
          category: string;
          referenceLines: string;
          goal: string;
          value: string;
        };
        lineChart: {
          visitors: string;
          signUps: string;
          months: readonly string[];
          points: string;
          ticks: string;
          xPosition: string;
          value: string;
          tooltipTitle: string;
          referenceLines: string;
          average: string;
        };
        candlestickChart: {
          candles: string;
          period: string;
          open: string;
          high: string;
          low: string;
          close: string;
          volume: string;
          referenceLines: string;
          buyPrice: string;
          price: string;
        };
        waterfallChart: {
          steps: string;
          step: string;
          value: string;
          total: string;
          referenceLines: string;
          opening: string;
          closing: string;
          signUps: string;
          referrals: string;
          unsubscribed: string;
          event: string;
          inactive: string;
          goal: string;
        };
        pieChart: {
          desktop: string;
          mobile: string;
          tablet: string;
          other: string;
          slices: string;
          slice: string;
          value: string;
        };
        sparkline: {
          values: string;
          valuesHint: string;
        };
        stat: {
          sparkline: string;
          sparklineHint: string;
        };
        gauge: {
          unit: string;
          bands: string;
          from: string;
          to: string;
          low: string;
          medium: string;
          high: string;
        };
        treemap: {
          folders: string;
          folder: string;
          value: string;
          change: string;
          videos: string;
          photos: string;
          backups: string;
          games: string;
          apps: string;
          music: string;
          documents: string;
          downloads: string;
        };
        scatterChart: {
          dayHikes: string;
          overnightHikes: string;
          trail: string;
          distance: string;
          climb: string;
          duration: string;
          climbLines: string;
          distanceLines: string;
          steep: string;
          dayLimit: string;
          lakeLoop: string;
          forestPath: string;
          ridgeWalk: string;
          summitClimb: string;
          coastalPath: string;
          valleyTrail: string;
          glacierHut: string;
        };
        commandPalette: {
          hint: string;
          openButton: string;
          executedToast: (label: string) => string;
          newFile: string;
          openFile: string;
          save: string;
          find: string;
          replace: string;
          undo: string;
          toggleTheme: string;
          toggleThemeDescription: string;
          lockWorkspace: string;
          lockWorkspaceDescription: string;
          fileGroup: string;
          editGroup: string;
          newCommand: string;
        };
        avatarEditorActions: {
          avatarUpdatedToast: string;
        };
      };
      playground: {
        preview: string;
        controls: string;
        reset: string;
        code: string;
        apiReference: string;
        inputs: string;
        outputs: string;
        methods: string;
        colName: string;
        colType: string;
        colDefault: string;
        colDescription: string;
        errorMessagesDescription: string;
        showErrorsOnDescription: string;
        ariaLabelDescription: string;
        focusDescription: string;
        saveDescription: string;
        toFileDescription: string;
        labelHelpDescription: string;
        triggerErrorLabel: string;
        requiredBadge: string;
        twoWayBadge: string;
        rangeHint: { between: string; min: string; max: string };
        knobLabels: { readonly [slug: string]: { readonly [prop: string]: string } };
        knobNotes: { readonly [slug: string]: { readonly [prop: string]: string } };
        descriptions: { readonly [slug: string]: { readonly [member: string]: string } };
        direction: string;
        /** Localized sample values for a component's playground knobs, keyed by slug then knob name. */
        knobDefaults: { readonly [slug: string]: { readonly [knob: string]: string } };
      };
      sharedOptions: {
        fruitOptions: ReadonlyArray<{ value: string; label: string }>;
        appleDescription: string;
        bananaDescription: string;
        viewOptions: ReadonlyArray<{ value: string; label: string }>;
        themeOptions: ReadonlyArray<{ value: string; label: string }>;
        monthOptions: ReadonlyArray<{ value: string; label: string }>;
        breadcrumbHome: string;
        breadcrumbProducts: string;
        breadcrumbElectronics: string;
        breadcrumbComputers: string;
        breadcrumbLaptops: string;
        breadcrumbMacBookPro: string;
        breadcrumbDashboard: string;
        breadcrumbSettings: string;
        typedPlaceholderHints: ReadonlyArray<string>;
      };
    };
  };
}
