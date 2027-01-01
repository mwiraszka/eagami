import type { WebMessages } from '../web-messages.types';

export const hi: WebMessages = {
  common: {
    skipToContent: 'मुख्य सामग्री पर जाएं',
    brandHome: 'Eagami होम',
    primaryNavLabel: 'प्राथमिक',
    themeToggleTooltip: 'थीम बदलें',
    themeToggleLabel: next => `${next === 'light' ? 'लाइट' : 'डार्क'} मोड पर स्विच करें`,
    localeMenuLabel: 'भाषा',
    localeMenuTooltip: 'भाषा बदलें',
    activeLocale: label => `वर्तमान भाषा: ${label}`,
    footer: {
      copyright: year => `© ${year} Eagami.`,
      allRightsReserved: 'सर्वाधिकार सुरक्षित।',
      navLabel: 'फ़ुटर',
      siteHeading: 'परिचय',
      libraryHeading: 'Eagami UI',
      guidesHeading: 'गाइड',
      integrationsHeading: 'एकीकरण',
      resourcesHeading: 'संसाधन',
      legalHeading: 'कानूनी',
      homeLink: 'होम',
      contactLink: 'संपर्क',
      sourceCodeLink: 'स्रोत कोड',
      npmLink: 'npm',
    },
    codeSnippet: {
      copyLabel: 'क्लिपबोर्ड पर कॉपी करें',
      label: 'कोड उदाहरण',
    },
    copyLinkLabel: 'इस सेक्शन का URL लिंक प्राप्त करें',
  },
  home: {
    metaTitle: 'Eagami',
    metaDescription:
      'सुरुचिपूर्ण वेब डिज़ाइन, और Eagami UI का घर: एक हल्की, सुलभ Angular कंपोनेंट लाइब्रेरी।',
    hero: {
      tagline: 'सुरुचिपूर्ण वेब डिज़ाइन।',
      ctaPrimary: 'संपर्क करें',
      scrollHint: 'सेवाओं तक स्क्रॉल करें',
    },
    services: {
      title: 'बिल्डिंग ब्लॉक्स',
      heading: 'पूरी तरह कस्टम, फ़ीचर से भरपूर वेबसाइटें',
      lede: 'हर साइट बिल्कुल शुरू से डिज़ाइन की और बनाई जाती है। अपने फ़ीचर चुनें और उसे जीवंत होते देखें।',
      features: [
        {
          id: 'accounts',
          title: 'उपयोगकर्ता खाते',
          hint: 'लॉग इन, खाता बनाना और एडमिन डैशबोर्ड',
        },
        { id: 'payments', title: 'भुगतान', hint: 'चेकआउट और आवर्ती बिलिंग' },
        { id: 'bookings', title: 'बुकिंग', hint: 'अपॉइंटमेंट और परामर्श' },
        { id: 'events', title: 'इवेंट कैलेंडर', hint: 'आगामी तारीखें और विवरण' },
        {
          id: 'gallery',
          title: 'फ़ोटो गैलरी',
          hint: 'हर स्क्रीन पर शानदार दिखने वाले एल्बम',
        },
        { id: 'reviews', title: 'समीक्षाएं', hint: 'असली ग्राहकों की रेटिंग' },
        { id: 'search', title: 'खोज', hint: 'साइट पर कुछ भी ढूंढें' },
        { id: 'cms', title: 'सामग्री संपादन', hint: 'डेवलपर के बिना पेज अपडेट करें' },
        { id: 'languages', title: 'बहुभाषी', hint: 'कोई भी भाषा, स्वतः पहचान के साथ' },
        { id: 'theming', title: 'थीमिंग', hint: 'डार्क मोड और कस्टम रंग' },
        { id: 'analytics', title: 'एनालिटिक्स', hint: 'ट्रैफ़िक स्रोत और कस्टम इवेंट' },
        { id: 'email', title: 'ईमेल', hint: 'रसीदें और सूचनाएं' },
        { id: 'chat', title: 'लाइव चैट', hint: 'विज़िटर को तुरंत जवाब दें' },
        { id: 'maps', title: 'मैप और लोकेशन', hint: 'रास्ता और खुलने का समय' },
        { id: 'pwa', title: 'इंस्टॉल करने योग्य ऐप', hint: 'होम स्क्रीन पर, ऑफ़लाइन भी' },
      ],
      showMore: 'और दिखाएँ',
      showFewer: 'कम दिखाएँ',
      uiNote: {
        before: 'सभी प्रोजेक्ट',
        link: 'Eagami UI',
        after:
          ' पर बनाए जाते हैं, जो हमारी अपनी कंपोनेंट लाइब्रेरी है, ताकि पूरी साइट की दृश्य भाषा सुसंगत और आधुनिक रहे।',
      },
      demo: {
        brand: 'आपका व्यवसाय',
        nav: ['उत्पाद', 'हमारे बारे में'],
        greeting: 'नमस्ते।',
        tagline: 'आपकी नई वेबसाइट में आपका स्वागत है।',
        product: 'आपका उत्पाद',
        price: '$32',
        addToCart: 'कार्ट में डालें',
        pay: '$32.00 का भुगतान करें',
        checkoutNote: 'सुरक्षित चेकआउट, कार्ड और वॉलेट',
        welcome: 'फिर से स्वागत है, Sam',
        orders: '2 ऑर्डर रास्ते में हैं',
        visitors: 'इस हफ़्ते के विज़िटर',
        aboutLabel: 'हमारे बारे में',
        aboutTitle: 'हमारी कहानी',
        receiptSent: 'रसीद sam@example.com पर भेजी गई',
        install: 'इंस्टॉल करें',
        search: 'खोजें',
        edit: 'संपादित करें',
        chatGreeting: 'नमस्ते! हम आपकी क्या मदद कर सकते हैं?',
        bookTitle: 'अपॉइंटमेंट बुक करें',
        book: 'बुक करें',
        eventsTitle: 'आगामी इवेंट',
        events: ['ओपन हाउस', 'प्रैक्टिकल वर्कशॉप', 'समर लॉन्च'],
        galleryTitle: 'गैलरी',
        mapTitle: 'हमारा पता',
        mapHours: 'आज खुला है, 9 से 5 बजे तक',
      },
    },
    process: {
      title: 'सफ़र',
      heading: 'शुरू से अंत तक, आपके साथ',
      websiteGroup: 'डेवलपमेंट',
      maintenanceGroup: 'रखरखाव',
      steps: [
        {
          title: 'डोमेन और होस्टिंग',
          description: 'पंजीकृत, कॉन्फ़िगर और हमेशा के लिए आपका।',
        },
        { title: 'ब्रांड और डिज़ाइन', description: 'लोगो, रंग-पैलेट और हर लेआउट।' },
        { title: 'निर्माण', description: 'तेज़, सुलभ और रिस्पॉन्सिव।' },
        { title: 'लॉन्च', description: 'लॉन्च के दिन तक असीमित संशोधन।' },
        {
          title: 'निरंतर देखभाल',
          description: 'होस्टिंग, अपडेट, बदलाव और एनालिटिक्स, हर महीने।',
        },
      ],
    },
    projects: {
      title: 'रिलीज़',
      heading: 'eagami असल दुनिया में',
      lede: 'लाइव साइटें और ऐप, जिन्हें हमने डिज़ाइन किया, बनाया और आज भी संभालते हैं।',
      visit: domain => `${domain} पर जाएं`,
      recordingLabel: project => `${project} की स्क्रीन रिकॉर्डिंग`,
      tags: {
        stripe: 'Stripe सब्सक्रिप्शन',
        affiliates: 'एफ़िलिएट ट्रैकिंग',
        songRecognition: 'गाने की पहचान',
        audioAnalysis: 'ऑडियो विश्लेषण',
        playableChords: 'बजाने योग्य कॉर्ड',
        midiExport: 'MIDI एक्सपोर्ट',
        cms: 'सामग्री संपादक',
        spreadsheetImports: 'स्प्रेडशीट इम्पोर्ट',
        gameReplays: 'गेम रीप्ले',
        avatarUploads: 'अवतार अपलोड',
        events: 'इवेंट कैलेंडर',
        accounts: 'उपयोगकर्ता खाते',
        emailAlerts: 'ईमेल अलर्ट',
        friendRequests: 'फ़्रेंड रिक्वेस्ट',
        tapToCall: 'टैप करके कॉल',
        analytics: 'कुकी-रहित एनालिटिक्स',
        charts: 'इंटरैक्टिव चार्ट',
        search: 'खोज',
        richResults: 'रिच सर्च रिज़ल्ट',
        darkMode: 'डार्क मोड',
        installable: 'इंस्टॉल करने योग्य ऐप',
        sectionMenus: 'सेक्शन मेनू',
        ticketSales: 'टिकट बिक्री',
        qrCheckIn: 'QR चेक-इन',
        venueMaps: 'स्थल के नक्शे',
        bilingual: 'द्विभाषी',
      },
      features: 'Features',
      stories: [
        {
          id: 'wawasocial',
          description:
            'वारसॉ में तरह-तरह के सामाजिक कार्यक्रम आयोजित करता है, जिनमें सिंगल्स नाइट, बोर्ड गेम नाइट और प्रवासियों के लिए मेलजोल शामिल हैं।',
        },
        {
          id: 'chordbomb',
          description:
            'आपके आस-पास बज रहे गाने को पहचानता है और उसकी कॉर्ड प्रोग्रेशन निकालता है।',
        },
        {
          id: 'londonchess',
          description: 'London Chess Club और London, ON के शतरंज आयोजनों का केंद्र।',
        },
        {
          id: 'brewskibets',
          description: 'दोस्तों के बीच हल्की-फुल्की शर्तों का ट्रैकर, जिनका हिसाब बीयर से होता है।',
        },
        {
          id: 'circaesthetics',
          description: 'London, ON स्थित कॉस्मेटिक इंटरवेंशनल रेडियोलॉजी क्लिनिक।',
        },
      ],
    },
    contact: {
      title: 'कोई प्रोजेक्ट मन में है?',
      lede: 'चलिए शुरू करते हैं!',
      success: 'संदेश के लिए धन्यवाद। आपको जल्द ही जवाब मिलेगा।',
      nameLabel: 'नाम',
      namePlaceholder: 'आपका नाम',
      emailLabel: 'ईमेल',
      emailPlaceholder: 'you@example.com',
      emailInvalid: 'कृपया एक मान्य ईमेल पता दर्ज करें',
      messageLabel: 'संदेश',
      placeholderHints: [
        'नमस्ते! मैं एक साइड प्रोजेक्ट पर काम कर रहा हूं और फ्रंटएंड में मदद चाहूंगा...',
        'हमारे छोटे व्यवसाय के लिए एक वेबसाइट बनाने वाले किसी की तलाश में...',
        'शुरू करने से पहले कंपोनेंट लाइब्रेरी के बारे में एक छोटा सवाल...',
      ],
      submit: 'संदेश भेजें',
      sentToast: 'संदेश भेजा गया',
      errorMessage: 'क्षमा करें, कुछ गलत हो गया। कृपया सीधे info@eagami.com पर ईमेल करें।',
    },
  },
  privacy: {
    metaTitle: 'गोपनीयता नीति | Eagami',
    metaDescription: 'eagami.com क्या एकत्र करता है और क्या नहीं।',
    title: 'गोपनीयता नीति',
    lastUpdated: date => `अंतिम अपडेट: ${date}`,
    languageNote:
      'यह नीति केवल अंग्रेज़ी में बनाए रखी जाती है। कोई भी अनूदित संस्करण केवल सुविधा के लिए दिया गया है।',
  },
  terms: {
    metaTitle: 'उपयोग की शर्तें | Eagami',
    metaDescription: 'eagami.com और Eagami UI कंपोनेंट लाइब्रेरी के उपयोग की शर्तें।',
    title: 'उपयोग की शर्तें',
    lastUpdated: date => `अंतिम अपडेट: ${date}`,
    languageNote:
      'ये शर्तें केवल अंग्रेज़ी में बनाए रखी जाती हैं। कोई भी अनूदित संस्करण केवल सुविधा के लिए दिया गया है।',
  },
  notFound: {
    metaTitle: 'पेज नहीं मिला | Eagami',
    metaDescription: 'पेज नहीं मिला।',
    eyebrow: '404',
    title: 'पेज नहीं मिला',
    lede: 'जिस पेज की आप तलाश कर रहे थे वह मौजूद नहीं है या स्थानांतरित हो गया है।',
    cta: 'होम पर वापस जाएं',
  },
  ui: {
    changelog: {
      title: 'चेंजलॉग',
      metaTitle: 'चेंजलॉग | Eagami UI',
      metaDescription: 'Eagami UI Angular कंपोनेंट लाइब्रेरी का रिलीज़ इतिहास।',
      lede: (pkg, version, history) =>
        `नीचे ${version} संस्करण के बाद से ${pkg} लाइब्रेरी के सभी उल्लेखनीय परिवर्तनों की सूची दी गई है। पूरे इतिहास के लिए ${history} देखें।`,
      historyInline: 'GitHub पर CHANGELOG.md',
      migrationGuide: 'माइग्रेशन गाइड',
    },
    shell: {
      changelog: 'चेंजलॉग',
      sidebarLabel: 'दस्तावेज़ साइडबार',
      menu: 'दस्तावेज़ मेनू',
      navLabel: 'दस्तावेज़',
      overview: 'अवलोकन',
      setup: 'सेटअप',
      designTokens: 'डिज़ाइन टोकन',
      themeBuilder: 'थीम बिल्डर',
      icons: 'आइकन',
      i18n: 'अंतर्राष्ट्रीयकरण',
      accessibility: 'सुलभता',
      components: 'कंपोनेंट',
    },
    index: {
      metaTitle: 'Eagami UI',
      metaDescription: 'CSS कस्टम प्रॉपर्टीज़ पर बनी हल्की, सुलभ Angular कंपोनेंट लाइब्रेरी।',
      title: 'अवलोकन',
      ledeBefore: 'एक हल्की, सुलभ Angular कंपोनेंट लाइब्रेरी है।',
      ledeAfter:
        'बॉक्स से बाहर समझदार डिफ़ॉल्ट, और किसी भी ब्रांड के अनुरूप पूरी तरह अनुकूलन योग्य डिज़ाइन।',
      principlesHeading: 'डिज़ाइन सिद्धांत',
      principles: [
        {
          title: 'सुलभ',
          body: 'कीबोर्ड नेविगेशन, फ़ोकस प्रबंधन, स्क्रीन-रीडर समर्थन और कम-गति हैंडलिंग हर कंपोनेंट में अंतर्निहित हैं।',
        },
        {
          title: 'हल्का',
          body: 'प्रत्येक कंपोनेंट स्वतंत्र रूप से इम्पोर्ट होता है और बंडल केवल वही शिप करता है जो आप उपयोग करते हैं।',
        },
        {
          title: 'थीम योग्य',
          body: 'हर पेज पर एकीकृत रूप बनाए रखते हुए डिज़ाइन टोकन के साथ पूरी तरह अनुकूलन योग्य। लाइट और डार्क वेरिएंट साथ शिप होते हैं और डिफ़ॉल्ट रूप से उपयोगकर्ता की सिस्टम वरीयता का अनुसरण करते हैं।',
        },
        {
          title: 'स्थानीयकृत',
          body: 'अंतर्निहित कंपोनेंट टेक्स्ट सभी समर्थित भाषाओं में शिप होता है।',
        },
        {
          title: 'आधुनिक',
          body: 'नवीनतम Angular सुविधाओं और आधुनिक वेब मानकों के साथ नियमित रूप से अद्यतन।',
        },
        {
          title: 'अनलॉक',
          body: 'प्रत्येक कंपोनेंट सादा Angular और CSS है, बिना किसी वेंडर लॉक-इन के, इसलिए स्रोत को आपके प्रोजेक्ट के किसी भी अन्य कोड की तरह पढ़ा, कॉपी या संशोधित किया जा सकता है।',
        },
      ],
      showcase: {
        button: 'मुझे दबाएं',
        toggle: 'मुझे टॉगल करें',
        tick: 'मुझे टिक करें',
        tag: 'टैग',
        badge: 'बैज',
        tooltip: 'टूलटिप में प्रदर्शित अतिरिक्त जानकारी',
        exploreMore: '...और कंपोनेंट का अन्वेषण करें',
        list: 'सूची',
        grid: 'ग्रिड',
        table: 'तालिका',
        radioThis: 'यह',
        radioThat: 'वह',
        option1: 'विकल्प 1',
        option2: 'विकल्प 2',
        option3: 'विकल्प 3',
        toastButton: 'बटन दबाया गया',
        toastToggleOn: 'टॉगल चालू किया गया',
        toastToggleOff: 'टॉगल बंद किया गया',
        toastTickOn: 'चेकबॉक्स टिक किया गया',
        toastTickOff: 'चेकबॉक्स अनटिक किया गया',
        ariaView: 'डेमो व्यू',
        ariaSlider: 'डेमो स्लाइडर',
        ariaRating: 'डेमो रेटिंग',
        ariaLayout: 'डेमो लेआउट',
        ariaColor: 'डेमो रंग',
        ariaSelect: 'डेमो चयन',
        ariaDate: 'डेमो तिथि',
        ariaMultiSelect: 'डेमो बहु-चयन',
        msMusic: 'संगीत',
        msTravel: 'यात्रा',
        msFood: 'भोजन',
      },
      theme: {
        heading: 'इसे अपना बनाएं',
        ledeBefore: '',
        ledeLink: 'डिज़ाइन टोकन',
        ledeAfter:
          ' ही हर Eagami प्रोजेक्ट को एक अलग पहचान देते हैं: अनुकूलन योग्य रंग, फ़ॉन्ट, स्पेसिंग, कोने, छायाएं और मोशन, जो पूरी साइट या ऐप पर लागू होते हैं। नीचे कुछ बदलें और देखें कि वे घटकों को कैसे प्रभावित करते हैं।',
        brandColor: 'ब्रांड रंग',
        radius: 'कोना त्रिज्या',
        font: 'फ़ॉन्ट',
        fontDefault: '(डिफ़ॉल्ट)',
        reset: 'रीसेट करें',
      },
      comparison: {
        heading: 'तुलना',
        lede: 'Angular कंपोनेंट लाइब्रेरी के साथ रोज़मर्रा के काम को आकार देने वाले विकल्प, आमने-सामने।',
        featureColumn: 'विशेषता',
        rows: [
          {
            feature: 'स्टाइलिंग मॉडल',
            eagami: 'CSS कस्टम प्रॉपर्टी',
            material: 'Sass और Material 3 टोकन',
            primeng: 'डिज़ाइन टोकन और थीम प्रीसेट',
            spartan: 'Tailwind CSS, आपके ऐप में कॉपी किया गया',
          },
          {
            feature: 'अंतर्निहित अनुवाद',
            eagami: '15 भाषाएँ, रनटाइम पर बदली जा सकती हैं',
            material: 'स्वयं उपलब्ध कराएँ',
            primeng: 'स्वयं उपलब्ध कराएँ',
            spartan: 'स्वयं उपलब्ध कराएँ',
          },
          {
            feature: 'CSS फ़्रेमवर्क आवश्यक',
            eagami: 'नहीं',
            material: 'नहीं',
            primeng: 'नहीं',
            spartan: 'Tailwind CSS',
          },
          {
            feature: 'Angular के अलावा निर्भरताएँ',
            eagami: 'कोई नहीं',
            material: 'Angular CDK',
            primeng: 'Angular CDK और PrimeUIX पैकेज',
            spartan: 'Angular CDK, Tailwind CSS और सहायक पैकेज',
          },
        ],
      },
    },
    setup: {
      metaTitle: 'सेटअप | Eagami UI',
      metaDescription:
        '@eagami/ui इंस्टॉल करें, ग्लोबल स्टाइलशीट तथा फ़ॉन्ट को जोड़ें, और डिप्लॉय के दौरान खुले रहे टैब को रीलोड करें।',
      title: 'सेटअप',
      ngAddLabel: 'एक कमांड से सब कुछ इंस्टॉल और कॉन्फ़िगर करें:',
      manualLabel: 'या इसे मैन्युअल रूप से सेट करें:',
      installLabel: 'पैकेज इंस्टॉल करें:',
      or: 'या',
      stylesheetLabel: {
        before: 'ग्लोबल स्टाइलशीट जोड़ें',
        after: ':',
      },
      fontsLabel: {
        before: 'फ़ॉन्ट लोड करें',
        after: ':',
      },
      reloadLabel: {
        before: 'डिप्लॉय के दौरान खुले रहे टैब के लिए रीलोड रजिस्टर करें',
        after: ':',
      },
      firstComponentHeading: 'आपका पहला कंपोनेंट',
      formsHeading: 'फ़ॉर्म',
      formsBody:
        'फ़ॉर्म कंपोनेंट सिग्नल, रिएक्टिव और टेम्पलेट-आधारित फ़ॉर्म के साथ काम करते हैं। सिग्नल फ़ॉर्म में अनिवार्य चिह्न, अक्षम स्थिति, सीमाएँ और त्रुटि संदेश फ़ील्ड के अनुसार चलते हैं।',
    },
    integrations: {
      heading: 'Angular से आगे',
      intro:
        'Eagami के डिज़ाइन टोकन किसी फ्रेमवर्क पर निर्भर नहीं हैं। किसी गैर-Angular प्रोजेक्ट में स्वतंत्र इंटीग्रेशन गाइड कॉपी करें या मशीन-पठनीय टोकन एक्सपोर्ट का सीधे उपयोग करें।',
      reactLink: 'React इंटीग्रेशन गाइड',
      flutterLink: 'Flutter इंटीग्रेशन गाइड',
      tokensLink: 'JSON के रूप में डिज़ाइन टोकन',
    },
    themeBuilder: {
      metaTitle: 'थीम बिल्डर | Eagami UI',
      metaDescription:
        'अपने ब्रांड रंगों से लाइट और डार्क मोड के लिए WCAG-जाँची गई पैलेट बनाएँ, फिर प्रोवाइडर कॉन्फ़िगरेशन या CSS कॉपी करें।',
      title: 'थीम बिल्डर',
      lede: 'अपने ब्रांड रंग चुनें और Eagami UI, OKLCH स्पेस में पूरी 50–900 स्केल बनाता है, लाइट और डार्क मोड में इसके WCAG कंट्रास्ट की जाँच करता है, और आपको सीधे उपयोग के लिए <code>provideEagamiUi()</code> कॉन्फ़िगरेशन देता है।',
      primaryLabel: 'प्राथमिक रंग',
      secondaryLabel: 'द्वितीयक रंग',
      focusLabel: 'फ़ोकस रंग',
      focusHint: 'वैकल्पिक। फ़ोकस को प्राथमिक रंग में दिखाने के लिए खाली छोड़ें।',
      contrastPass: 'लाइट और डार्क दोनों मोड में WCAG 2.2 AA कंट्रास्ट पूरा करता है',
      contrastFailIntro: 'कुछ संयोजन WCAG AA कंट्रास्ट सीमा से नीचे हैं:',
      previewHeading: 'पूर्वावलोकन',
      previewButton: 'शुरू करें',
      previewSwitch: 'सूचनाएँ',
      previewTimeline1: 'खाता',
      previewTimeline2: 'प्रोफ़ाइल',
      previewTimeline3: 'पूर्ण',
      previewNavOverview: 'अवलोकन',
      previewNavEvents: 'इवेंट',
      previewNavMembers: 'सदस्य',
      previewTitle: 'फिर से स्वागत है',
      previewBody: 'इस हफ़्ते आपका समुदाय ऐसे बढ़ा।',
      previewLink: 'सभी रिपोर्ट देखें',
      previewChartTitle: 'नए सदस्य',
      previewSeriesThisWeek: 'इस हफ़्ते',
      previewSeriesLastWeek: 'पिछले हफ़्ते',
      previewDateLabel: 'अगली मुलाक़ात',
      previewTimelineTitle: 'शुरुआत करें',
      exportHeading: 'एक्सपोर्ट',
      exportConfigLabel: 'Angular कॉन्फ़िग',
      exportCssLabel: 'CSS वेरिएबल',
    },
    tokens: {
      metaTitle: 'डिज़ाइन टोकन | Eagami UI',
      metaDescription:
        'रंगों, टाइपोग्राफी, स्पेसिंग, उन्नयन, आकार और गति के लिए CSS कस्टम प्रॉपर्टीज़।',
      title: 'डिज़ाइन टोकन',
      lede: 'डिज़ाइन टोकन वे CSS कस्टम प्रॉपर्टीज़ हैं जो लाइब्रेरी के हर कंपोनेंट को चलाती हैं: रंग, टाइपोग्राफी, स्पेसिंग, उन्नयन, आकार और गति। पूरे ऐप में दृश्य संगति बनाए रखने के लिए अपनी शैलियों में इन टोकन को <code>var(--token-name)</code> के माध्यम से संदर्भित करें।',
      sections: {
        theming: 'थीमिंग',
        palette: 'ब्रांड पैलेट',
        colors: 'रंग',
        typography: 'टाइपोग्राफी',
        spacing: 'स्पेसिंग',
        elevation: 'उन्नयन',
        shape: 'आकार',
        motion: 'गति',
      },
      themingRootBefore:
        'Eagami के हर डिज़ाइन टोकन को ओवरराइड किया जा सकता है, जिससे लाइब्रेरी किसी भी ब्रांड के अनुकूल हो जाती है। पूरी लाइब्रेरी को री-थीम करने के लिए <code>:root</code> पर किसी भी टोकन को ओवरराइड करें:',
      themingScopedBefore: 'या जहां उपयोगी हो, ओवरराइड को अलग-अलग कंपोनेंट तक सीमित करें:',
      paletteIntro:
        '<code>provideEagamiUi()</code> को एक अकेला ब्रांड hex पास करें और लाइब्रेरी <a href="https://www.w3.org/TR/css-color-4/#ok-lab" target="_blank" rel="noopener noreferrer"><span>OKLCH</span></a> स्पेस में दस-शेड का पूरा स्केल (50 से 900 तक) निकालती है, ह्यू और क्रोमा को स्थिर रखते हुए केवल लाइटनेस को बदलती है। निकाले गए शेड लाइट और डार्क दोनों मोड में हर <code>--color-brand-*</code> टोकन को फ़ीड करते हैं:',
      paletteOverrides:
        'विशिष्ट शेड पिन करें या यह रीमैप करें कि कौन सा निकाला गया शेड प्रत्येक सिमेंटिक भूमिका को सपोर्ट करता है:',
      paletteFocus:
        'फ़ोकस रिंग प्राथमिक रंग का अनुसरण करती हैं। जब ब्रांड का रंग त्रुटि या चेतावनी जैसा लगे, तो फ़ोकस को उसका अपना रंग दें:',
      paletteContrast:
        'प्रत्येक ब्रांड-भूमिका जोड़ी (सरफ़ेस पर टेक्स्ट, कैनवास पर सरफ़ेस) की बूटस्ट्रैप पर <a href="https://www.w3.org/TR/WCAG22/" target="_blank" rel="noopener noreferrer"><span>WCAG 2.2 Level AA</span></a> के विरुद्ध जांच की जाती है। एक विफल संयोजन ऐप लोड होने से पहले ही त्रुटि देता है, इसलिए ब्रांड रंग में कंट्रास्ट बग प्रोडक्शन के बजाय बूट पर पकड़ा जाता है।',
      paletteBuilderIntro: 'दृश्य रूप से पैलेट बनाने और उसका पूर्वावलोकन करने के लिए:',
      paletteBuilderLink: 'थीम बिल्डर',
      elevationDrop: 'ड्रॉप शैडो',
      elevationRelief: 'बेवल और वेल',
      elevationReliefBefore:
        '<code>--shadow-bevel</code> एक इनसेट हाइलाइट (शीर्ष) को एक इनसेट शैडो (तल) के साथ जोड़ता है उन सरफ़ेस के लिए जो उठी हुई पढ़ी जानी चाहिए। <code>--shadow-well</code> धंसे हुए रूप के लिए प्रकाश को उलट देता है। एम्बिएंट ड्रॉप के लिए <code>--shadow-*</code> के साथ मिलाएं: <code>box-shadow: var(--shadow-bevel), var(--shadow-sm);</code>',
      colorsPrimary: 'प्राथमिक',
      colorsSecondary: 'द्वितीयक',
      colorsNeutral: 'तटस्थ',
      colorsSemantic: 'सिमेंटिक',
      typographyFamilies: 'फ़ैमिली',
      typographySizes: 'आकार',
      typographyWeights: 'वज़न',
      typographyComposites: 'संयुक्त शैलियां',
      typographyCompositesBefore:
        'संयुक्त टोकन एक विशिष्ट भूमिका के लिए एक आकार, वज़न, लाइन-हाइट (और कभी-कभी फ़ैमिली) को बंडल करते हैं। <code>--text-section-heading-*</code> पहला संयुक्त टोकन है जो एक फ़ॉन्ट-फ़ैमिली को पिन करता है। इसे दस्तावेज़ और मार्केटिंग पेजों पर <code>&lt;h2&gt;</code> उपखंड शीर्षक के लिए उपयोग करें।',
      typographySectionHeadingSample: 'ब्रांड वॉइस सेक्शन शीर्षक',
      motionSimulate: 'अनुकरण करें',
      motionDurations: 'अवधि',
      motionEasings: 'ईज़िंग',
      integrationsIntro:
        'ऊपर दिए गए सभी डिज़ाइन टोकन किसी फ्रेमवर्क पर निर्भर नहीं हैं। गैर-Angular प्रोजेक्ट्स के लिए, बस अपने AI एजेंट को एक स्वतंत्र इंटीग्रेशन गाइड दें, या उससे मशीन-पठनीय टोकन एक्सपोर्ट का सीधे उपयोग करवाएँ।',
    },
    icons: {
      metaTitle: 'आइकन | Eagami UI',
      metaDescription: '@eagami/ui के साथ बंडल किया गया आइकन सेट।',
      title: 'आइकन',
      lede: 'स्टैंडअलोन Angular कंपोनेंट जो अपना रंग विरासत में लेते हैं और <code>font-size</code> के साथ स्केल होते हैं, इसलिए वे किसी भी आकार पर रेंडर होते हैं। अधिकांश <a href="https://github.com/colebemis" target="_blank" rel="noopener noreferrer"><span>Cole Bemis</span></a> द्वारा बनाए गए <a href="https://feathericons.com/" target="_blank" rel="noopener noreferrer"><span>Feather Icons</span></a> से <a href="https://github.com/feathericons/feather/blob/master/LICENSE" target="_blank" rel="noopener noreferrer"><span>MIT लाइसेंस</span></a> के तहत प्राप्त किए गए हैं; शेष मूल Eagami UI आइकन हैं। Feather आइकन को पतले या मोटे स्ट्रोक के साथ भी बनाया जा सकता है। किसी आइकन का सेलेक्टर कॉपी करने के लिए उस पर क्लिक करें।',
      filterLabel: 'आइकन फ़िल्टर करें',
      filterPlaceholder: 'आइकन खोजें',
      filterClearLabel: 'खोज साफ़ करें',
      categoryFeather: 'Feather',
      categoryEagami: 'Eagami UI',
      categoryBrand: 'ब्रांड',
      countAll: count => `${count} आइकन`,
      countFiltered: (shown, total) => `${total} में से ${shown} आइकन`,
      noResults: 'आपकी खोज से कोई आइकन मेल नहीं खाता',
      brandTitle: 'ब्रांड आइकन',
      brandIntro:
        'नीचे दी गई सूची में ब्रांड आइकन तृतीय-पक्ष ट्रेडमार्क को दर्शाते हैं और केवल नाममात्र उपयोग के लिए प्रदान किए जाते हैं, अर्थात UI में उस ब्रांड की पहचान के लिए जिसका वे प्रतिनिधित्व करते हैं ("Google से साइन इन करें" बटन, "Facebook पर शेयर करें" लिंक, इत्यादि)। वे सामान्य सजावटी उपयोग के लिए लाइसेंस प्राप्त नहीं हैं। उपभोक्ता प्रत्येक ब्रांड के दिशानिर्देशों का पालन करने के लिए जिम्मेदार हैं:',
      brandLinks: {
        brandAssets: 'ब्रांड एसेट',
        brandCenter: 'ब्रांड सेंटर',
        brandGuidelines: 'ब्रांड दिशानिर्देश',
        brandResources: 'ब्रांड संसाधन',
        brandToolkit: 'ब्रांड टूलकिट',
        brandingGuidelines: 'ब्रांडिंग दिशानिर्देश',
        cncfBrandGuidelines: 'CNCF ब्रांड दिशानिर्देश',
        designGuidelines: 'डिज़ाइन दिशानिर्देश',
        logoAndBrandAssets: 'लोगो और ब्रांड एसेट',
        logoAndUsage: 'लोगो और उपयोग',
        logoCenter: 'लोगो सेंटर',
        logosAndGraphics: 'लोगो और ग्राफ़िक्स',
        logosAndUsage: 'लोगो और उपयोग',
        logosAndUsagePolicy: 'लोगो और उपयोग नीति',
        mediaKit: 'मीडिया किट',
        mediaResources: 'मीडिया संसाधन',
        pressKit: 'प्रेस किट',
        signInBrandingGuidelines: 'लॉग इन ब्रांडिंग दिशानिर्देश',
        trademarkAndBrandGuidelines: 'ट्रेडमार्क और ब्रांड दिशानिर्देश',
        website: 'वेबसाइट',
      },
    },
    i18n: {
      metaTitle: 'अंतर्राष्ट्रीयकरण | Eagami UI',
      metaDescription:
        '15 लोकेल में अंतर्निहित कंपोनेंट टेक्स्ट, रनटाइम स्विचिंग और प्रति-स्ट्रिंग ओवरराइड के साथ।',
      title: 'अंतर्राष्ट्रीयकरण',
      lede: 'प्रत्येक अंतर्निहित स्ट्रिंग (ARIA लेबल, प्लेसहोल्डर, खाली स्थितियां, डेट-पिकर नियंत्रण) 15 लोकेल में शिप होती है। पूरे ऐप के लिए एक सेट करें, रनटाइम पर स्विच करें, या अलग-अलग स्ट्रिंग को ओवरराइड करें।',
      supportedHeading: 'समर्थित लोकेल',
      quickSetupHeading: 'त्वरित सेटअप',
      quickSetupBefore:
        'अपने ऐप कॉन्फ़िग में <code>provideEagamiUi()</code> जोड़ें और <code>locales</code> के माध्यम से उपयोग की जाने वाली भाषाएं पंजीकृत करें। अंग्रेज़ी हमेशा शामिल रहती है, और केवल वही भाषाएं आपके बंडल में जुड़ती हैं जिन्हें आप पंजीकृत करते हैं।',
      lazyHeading: 'लेज़ी लोडिंग',
      lazyBefore:
        '<code>locales</code> की जगह <code>localeLoaders</code> रजिस्टर करें: कोई भाषा पहली बार सक्रिय होने पर ही डाउनलोड होती है और शुरुआती बंडल से बाहर रहती है। हर लोडर को ऐसे मॉड्यूल की ओर इंगित करें जो एक ही लोकेल बंडल को री-एक्सपोर्ट करता हो, और स्विच तुरंत चाहिए तो <code>loadLocale()</code> से पहले से लोड कर लें।',
      liveDemoHeading: 'लाइव डेमो',
      liveDemoIntro:
        'एक लोकेल चुनें और देखें कि नीचे दिए गए कंपोनेंट कैसे मेल खाने वाली स्ट्रिंग और डेट फ़ॉर्मेटिंग को उठाते हैं।',
      runtimeSwitchHeading: 'रनटाइम स्विचिंग',
      runtimeSwitchBefore:
        '<code>EagamiI18nService</code> इंजेक्ट करें और <code>setLocale()</code> कॉल करें। सक्रिय लोकेल एक सिग्नल है, इसलिए प्रत्येक कंपोनेंट बिना रिफ़्रेश के नई स्ट्रिंग के साथ री-रेंडर होता है।',
      perStringHeading: 'प्रति-स्ट्रिंग ओवरराइड',
      perStringBefore:
        'अलग-अलग स्ट्रिंग को स्वैप करने के लिए लोकेल के साथ एक <code>messages</code> ऑब्जेक्ट पास करें। जो भी आप छोड़ देते हैं वह लोकेल के डिफ़ॉल्ट पर फ़ॉलबैक करता है।',
      perStringAfter:
        'अधिकांश कंपोनेंट कॉल साइट पर एक-बार के ओवरराइड के लिए अलग-अलग संदेश इनपुट भी उजागर करते हैं (उदाहरण के लिए <code>&lt;ea-dropdown&gt;</code> पर <code>placeholder</code>)।',
      frenchSpacingHeading: 'फ़्रेंच स्पेसिंग हेल्पर',
      frenchSpacingBody:
        'फ़्रेंच टाइपोग्राफी <code>? ! : ; »</code> से पहले और <code>«</code> के बाद एक संकीर्ण नॉन-ब्रेकिंग स्पेस की अपेक्षा करती है। एक्सपोर्ट किया गया <code>frenchSpacing()</code> हेल्पर आपकी अपनी फ़्रेंच स्ट्रिंग में नियमित स्पेस को बदलता है (लाइब्रेरी अपने बंडल किए गए फ़्रेंच संदेशों को आंतरिक रूप से संभालती है)।',
      demoLocaleLabel: 'लोकेल',
      demoDirectionLabel: 'दिशा',
    },
    accessibility: {
      metaTitle: 'सुलभता | Eagami UI',
      metaDescription:
        'WCAG 2.2 AA अनुरूपता, पूर्ण कीबोर्ड समर्थन और स्क्रीन-रीडर अनुकूल कंपोनेंट, हर रिलीज़ के साथ सत्यापित।',
      title: 'सुलभता',
      lede: 'प्रत्येक कंपोनेंट अग्रणी वेब सुलभता मानकों के अनुसार बनाया गया है: सही सिमेंटिक्स, पूर्ण कीबोर्ड समर्थन, फ़ोकस प्रबंधन और स्क्रीन-रीडर घोषणाएं बॉक्स से बाहर काम करती हैं।',
      conformanceHeading: 'अनुरूपता',
      conformanceBody:
        'लाइब्रेरी <a href="https://www.w3.org/TR/WCAG22/" target="_blank" rel="noopener">WCAG 2.2 Level AA</a> का अनुपालन करती है, वह मानक जिसे पूरा करना अधिकांश संगठनों के लिए आवश्यक है, और डायलॉग व मेनू से लेकर स्लाइडर और डेट पिकर तक हर प्रकार के नियंत्रण के लिए आधिकारिक W3C ऑथरिंग प्रथाओं का पालन करती है। स्क्रीन-रीडर घोषणाएं हर समर्थित भाषा में शिप होती हैं, इसलिए सहायक तकनीक हमेशा उपयोगकर्ता की भाषा बोलती है।',
      builtInHeading: 'अंतर्निहित सुलभता',
      builtInItems: [
        {
          title: 'सिमेंटिक्स',
          body: 'जहां संभव हो नेटिव एलिमेंट, जहां नहीं वहां स्पष्ट ARIA भूमिकाएं, स्थितियां और प्रॉपर्टीज़। expanded, selected, checked, invalid और busy जैसी स्थितियां हमेशा प्रोग्रामेटिक रूप से उजागर होती हैं, कभी केवल स्टाइलिंग के माध्यम से नहीं।',
        },
        {
          title: 'कीबोर्ड समर्थन',
          body: 'पूर्ण APG कीबोर्ड पैटर्न: रोविंग tabindex, तीर-कुंजी नेविगेशन, Home और End, खारिज करने के लिए Escape, और सक्रिय करने के लिए Enter या Space, RTL-जागरूक तीर हैंडलिंग के साथ।',
        },
        {
          title: 'फ़ोकस प्रबंधन',
          body: 'मोडल और पिकर खुले रहते हुए फ़ोकस को ट्रैप करते हैं और बंद होने पर उसे ट्रिगर पर लौटाते हैं। फ़ोकस संकेतक हमेशा दृश्यमान रहते हैं और कभी दबाए नहीं जाते।',
        },
        {
          title: 'स्क्रीन-रीडर घोषणाएं',
          body: 'टोस्ट, अलर्ट, सत्यापन त्रुटियां और async स्थिति परिवर्तन उपयुक्त शिष्टता स्तर के साथ लाइव रीजन के माध्यम से घोषित होते हैं।',
        },
        {
          title: 'कम गति',
          body: 'एनिमेशन हर जगह prefers-reduced-motion मीडिया क्वेरी का सम्मान करते हैं।',
        },
        {
          title: 'कंट्रास्ट',
          body: 'डिफ़ॉल्ट लाइट और डार्क थीम WCAG कंट्रास्ट आवश्यकताओं को पूरा करती हैं, और थीमिंग टूल AA से नीचे गिरने वाले संयोजनों को चिह्नित करते हैं।',
        },
      ],
      labelsHeading: 'सुलभ नाम',
      labelsBefore:
        'टेक्स्ट रेंडर करने वाले कंपोनेंट स्वयं को लेबल करते हैं। केवल-आइकन या ग्राफ़िकल कुछ भी एक <code>aria-label</code> इनपुट उजागर करता है (क्लियर, क्लोज़ और डिसमिस बटन जैसे अंतर्निहित नियंत्रणों के लिए स्थानीयकृत डिफ़ॉल्ट के साथ), और फ़ॉर्म फ़ील्ड <code>label</code>, संकेतों और त्रुटि संदेशों को <code>aria-describedby</code> के माध्यम से नियंत्रण से स्वचालित रूप से जोड़ते हैं।',
      labelsAfter:
        'बिना दृश्य टेक्स्ट वाले नियंत्रणों के लिए <code>label</code> या <code>aria-label</code> प्रदान करें और बाकी सब कंपोनेंट संभाल लेता है: नाम, संकेत और त्रुटि संदेश स्वचालित रूप से आपस में जुड़े रहते हैं।',
      testingHeading: 'हर रिलीज़ के साथ सत्यापित',
      testingBody:
        'जब भी किसी कंपोनेंट में बदलाव होता है, उसे उद्योग के सुलभता नियमों के आधार पर जांचा जाता है, और रिलीज़ तभी शिप होती है जब हर जांच पास हो, इसलिए जो सुलभता आप यहां देखते हैं वह लाइब्रेरी के विकसित होने के साथ बनी रहती है।',
    },
    component: {
      metaTitle: name => `${name} कंपोनेंट | Eagami UI`,
      metaDescription: name =>
        `Angular ${name} कंपोनेंट: लाइव डेमो, API संदर्भ, और CSS वेरिएबल्स के साथ थीमिंग।`,
      names: {
        accordion: 'अकॉर्डियन',
        alert: 'अलर्ट',
        autocomplete: 'स्वतः पूर्ण',
        avatar: 'अवतार',
        'avatar-editor': 'अवतार संपादक',
        'avatar-group': 'अवतार समूह',
        badge: 'बैज',
        'bar-chart': 'बार चार्ट',
        breadcrumbs: 'ब्रेडक्रंब',
        button: 'बटन',
        calendar: 'कैलेंडर',
        'candlestick-chart': 'कैंडलस्टिक चार्ट',
        card: 'कार्ड',
        carousel: 'कैरोसेल',
        checkbox: 'चेकबॉक्स',
        'code-input': 'कोड इनपुट',
        'color-picker': 'रंग चयनकर्ता',
        'command-palette': 'कमांड पैलेट',
        'copy-button': 'कॉपी बटन',
        'data-table': 'डेटा तालिका',
        'date-picker': 'तारीख चयनकर्ता',
        'date-time-picker': 'तारीख और समय चयनकर्ता',
        dialog: 'डायलॉग',
        divider: 'विभाजक',
        drawer: 'ड्रॉअर',
        dropdown: 'ड्रॉपडाउन',
        'eagami-wordmark': 'Eagami वर्डमार्क',
        'empty-state': 'खाली स्थिति',
        'file-uploader': 'फ़ाइल अपलोडर',
        'form-field': 'फ़ॉर्म फ़ील्ड',
        gauge: 'गेज',
        heatmap: 'हीटमैप',
        input: 'इनपुट',
        lightbox: 'लाइटबॉक्स',
        'line-chart': 'लाइन चार्ट',
        menu: 'मेनू',
        'multi-select': 'मल्टी-सेलेक्ट',
        'number-input': 'संख्या इनपुट',
        paginator: 'पेजिनेटर',
        'pie-chart': 'पाई चार्ट',
        popover: 'पॉपओवर',
        'progress-bar': 'प्रगति पट्टी',
        radio: 'रेडियो',
        'range-slider': 'रेंज स्लाइडर',
        rating: 'रेटिंग',
        'scatter-chart': 'स्कैटर चार्ट',
        segmented: 'सेगमेंटेड नियंत्रण',
        skeleton: 'स्केलेटन',
        slider: 'स्लाइडर',
        'sortable-list': 'क्रमबद्ध करने योग्य सूची',
        sparkline: 'स्पार्कलाइन',
        spinner: 'स्पिनर',
        splitter: 'स्प्लिटर',
        stat: 'आँकड़ा',
        stepper: 'स्टेपर',
        switch: 'स्विच',
        'table-of-contents': 'विषय सूची',
        tabs: 'टैब',
        tag: 'टैग',
        'tag-input': 'टैग इनपुट',
        textarea: 'टेक्स्ट क्षेत्र',
        'time-picker': 'समय चयनकर्ता',
        timeline: 'टाइमलाइन',
        toast: 'टोस्ट',
        'toggle-chip': 'टॉगल चिप',
        tooltip: 'टूलटिप',
        'transfer-list': 'ट्रांसफ़र सूची',
        tree: 'ट्री',
        treemap: 'ट्रीमैप',
        'virtual-list': 'वर्चुअल सूची',
        'waterfall-chart': 'वॉटरफ़ॉल चार्ट',
      },
      demoHeading: 'डेमो',
      notFoundTitle: 'कंपोनेंट नहीं मिला',
      notFoundBody: 'साइडबार से एक कंपोनेंट चुनें, या',
      notFoundLink: 'परिचय पर वापस जाएं',
      sectionHeadings: {
        basic: 'मूल',
        variants: 'वेरिएंट',
        sizes: 'आकार',
        states: 'स्थितियां',
        disabled: 'अक्षम',
        dismissible: 'खारिज करने योग्य',
        clearable: 'साफ़ करने योग्य',
        hintAndError: 'संकेत और त्रुटि',
        withHint: 'संकेत के साथ',
        withError: 'त्रुटि के साथ',
        withLabel: 'लेबल के साथ',
        withIcons: 'आइकन के साथ',
        withFooter: 'फ़ुटर के साथ',
        withPaginator: 'पेजिनेटर के साथ',
        withDisabledItem: 'अक्षम आइटम के साथ',
        withDisabledTab: 'अक्षम टैब के साथ',
        required: 'आवश्यक',
        requiredWithHint: 'संकेत के साथ आवश्यक',
        horizontal: 'क्षैतिज',
        vertical: 'लंबवत',
        single: 'एकल',
        multi: 'बहु',
        circle: 'वृत्त',
        square: 'वर्ग',
        shapes: 'आकृतियां',
        shapesAndFallbacks: 'आकृतियां और फ़ॉलबैक',
        chevronSeparator: 'शेवरॉन विभाजक',
        slashSeparator: 'स्लैश विभाजक',
        twoLevels: 'दो स्तर',
        fourDigitPin: '4-अंकीय PIN',
        defaultHeading: 'डिफ़ॉल्ट',
        stripedAndBordered: 'धारीदार और बॉर्डर वाला',
        compactDensity: 'सघन घनत्व',
        tinyList: 'छोटी सूची',
        stickyHeader: 'स्टिकी हेडर',
        emptyState: 'खाली स्थिति',
        formatVariants: 'फ़ॉर्मेट वेरिएंट',
        minMax: 'न्यूनतम और अधिकतम',
        positions: 'स्थितियां',
        trigger: 'ट्रिगर',
        alignLeft: 'संरेखण: बाएं',
        alignCenter: 'संरेखण: केंद्र',
        manyPages: 'कई पेज',
        minimal: 'न्यूनतम',
        indeterminate: 'अनिश्चित',
        noResize: 'आकार बदलाव नहीं',
        resizing: 'आकार बदलना',
        disabledAndReadonly: 'अक्षम और केवल-पढ़ने योग्य',
        password: 'पासवर्ड',
        autocompleteSection: 'ऑटोकम्प्लीट',
        twoOptions: 'दो विकल्प',
        fullWidth: 'पूरी चौड़ाई',
        minLengthMaxResults: 'न्यूनतम लंबाई और अधिकतम परिणाम',
        removable: 'हटाने योग्य',
        minMaxLabels: 'न्यूनतम/अधिकतम लेबल',
        underline: 'अंडरलाइन',
        filled: 'भरा हुआ',
        rect: 'आयत',
        inlineLayout: 'इनलाइन लेआउट',
        noResults: 'कोई परिणाम नहीं',
        titleOnly: 'केवल शीर्षक',
        iconTrigger: 'आइकन ट्रिगर',
        placements: 'स्थान',
        canvasSizes: 'कैनवास आकार',
        cappedChipCount: 'सीमित चिप संख्या',
        customIcon: 'कस्टम आइकन',
        customIconAndColor: 'कस्टम आइकन और रंग',
        customLabel: 'कस्टम लेबल',
        halfSteps: 'आधे चरण',
        customSize: 'कस्टम आकार',
        linearFlow: 'रैखिक प्रवाह',
        manyLevels: 'कई स्तर',
        notAnimated: 'एनिमेटेड नहीं',
        outputFormats: 'आउटपुट फ़ॉर्मेट',
        numberOfStars: 'तारों की संख्या',
        minimumOne: 'न्यूनतम 1 तारा',
        quarterHourSteps: 'पंद्रह-मिनट चरण',
        readonly: 'केवल-पढ़ने योग्य',
        singleFile: 'एकल फ़ाइल',
        stepped: 'चरणबद्ध',
        sundayStart: 'रविवार से शुरू',
        twelveHourFormat: '12-घंटे फ़ॉर्मेट',
        twoActions: 'दो क्रियाएं',
        withCompletedSteps: 'पूर्ण चरणों के साथ',
        withConstraints: 'बाधाओं के साथ',
        withInitialValue: 'प्रारंभिक मान के साथ',
        withMaxlength: 'अधिकतम लंबाई के साथ',
        withMaxHeight: 'अधिकतम ऊंचाई के साथ',
        withMinMaxLabels: 'न्यूनतम/अधिकतम लेबल के साथ',
        withOptionalStep: 'वैकल्पिक चरण के साथ',
        withSeconds: 'सेकंड के साथ',
        withSelection: 'चयन के साथ',
        withoutAlpha: 'अल्फ़ा के बिना',
        withoutSearch: 'खोज के बिना',
        withoutSelectAll: 'सभी-चुनें के बिना',
        wrapping: 'रैपिंग',
      },
      common: {
        small: 'छोटा',
        medium: 'मध्यम',
        large: 'बड़ा',
        cancel: 'रद्द करें',
        save: 'सहेजें',
        close: 'बंद करें',
        confirm: 'पुष्टि करें',
        rightClickHere: 'यहाँ राइट-क्लिक करें',
        disabled: 'अक्षम',
        defaultLabel: 'डिफ़ॉल्ट',
        successLabel: 'सफलता',
        warningLabel: 'चेतावनी',
        errorLabel: 'त्रुटि',
        infoLabel: 'जानकारी',
        heading: 'शीर्षक',
        content: 'सामग्री',
        icon: 'आइकन',
        time: 'समय',
        current: 'वर्तमान',
        emphasized: 'ज़ोर दिया गया',
        shortcut: 'शॉर्टकट',
        group: 'समूह',
        optionLabel: 'विकल्प लेबल',
        segmentText: 'खंड पाठ',
        addItem: 'आइटम जोड़ें',
        deleteItem: 'आइटम हटाएं',
        addOption: 'विकल्प जोड़ें',
        deleteOption: 'विकल्प हटाएं',
        addCommand: 'कमांड जोड़ें',
        deleteCommand: 'कमांड हटाएं',
        addSegment: 'खंड जोड़ें',
        deleteSegment: 'खंड हटाएं',
        description: 'विवरण',
        label: 'लेबल',
        addRow: 'पंक्ति जोड़ें',
        deleteRow: 'पंक्ति हटाएँ',
        addColumn: 'कॉलम जोड़ें',
        deleteColumn: 'कॉलम हटाएँ',
        addSeries: 'शृंखला जोड़ें',
        deleteSeries: 'शृंखला हटाएँ',
        columnLabel: 'कॉलम लेबल',
        rowLabel: 'पंक्ति लेबल',
        link: 'लिंक',
        completed: 'पूर्ण',
        count: 'गणना',
        errorMsg: 'त्रुटि संदेश',
        sortable: 'क्रमबद्ध करने योग्य',
        newItem: 'नया आइटम',
        addInside: 'अंदर आइटम जोड़ें',
        series: 'शृंखलाएँ',
        seriesName: 'शृंखला का नाम',
        data: 'डेटा',
        typedHint: 'प्लेसहोल्डर संकेत',
        value: 'मान',
        variant: 'वेरिएंट',
        optional: 'वैकल्पिक',
        alignment: 'संरेखण',
        initials: 'आद्याक्षर',
        altText: 'वैकल्पिक टेक्स्ट',
        imageSource: 'छवि स्रोत',
        saveAs: format => `${format} के रूप में सहेजें`,
      },
      demos: {
        splitter: {
          foldersLabel: 'फ़ोल्डर',
          messagesLabel: 'संदेश',
          readingLabel: 'पढ़ना',
          foldersText: 'इनबॉक्स, ड्राफ़्ट और भेजे गए',
          messagesText: 'रविवार को पिकनिक',
          readingText: 'दोपहर में झील के पास मिलें? ब्रेड और चीज़ मेरी ओर से।',
          minField: 'सबसे छोटा आकार (%)',
          collapsibleField: 'बंद हो सकता है',
        },
        tableOfContents: {
          article: 'द्वीप पर एक सप्ताहांत',
          travel: 'वहां कैसे पहुंचें',
          ferry: 'फ़ेरी से',
          bicycle: 'साइकिल से',
          sights: 'क्या देखें',
          food: 'कहां खाएं',
          paragraph:
            'पहली फ़ेरी आठ बजे निकलती है और पार करने में एक घंटा लगता है, रास्ते भर समुद्री पक्षी साथ रहते हैं। स्वेटर लाएं, क्योंकि हवा दिखने से तेज़ होती है, और पढ़ने के लिए कुछ।',
          levelField: 'स्तर',
        },
        sortableList: {
          plants: 'पौधों को पानी देना',
          dog: 'कुत्ते को घुमाना',
          breakfast: 'नाश्ता बनाना',
          letters: 'चिट्ठियों का जवाब देना',
          chapter: 'एक अध्याय पढ़ना',
        },
        tree: { onDemand: 'ज़रूरत पर लोड' },
        tagInput: {
          tomatoes: 'टमाटर',
          basil: 'तुलसी',
          garlic: 'लहसुन',
          mozzarella: 'मोज़ेरेला',
          oliveOil: 'जैतून का तेल',
          oregano: 'ऑरेगैनो',
          suggestions: 'सुझाव',
          tooShort: (tag, min) => `${tag} ${min} अक्षरों से छोटा है`,
        },
        lightbox: {
          thumbnailField: 'थंबनेल का स्रोत',
          captionField: 'कैप्शन',
          lighthouseAlt: 'बादलों भरे आसमान के नीचे पत्थर का लाइटहाउस',
          shedAlt: 'लकड़ी के शेड से टिकी हरी साइकिल',
          raspberriesAlt: 'लकड़ी की पट्टी पर रसभरी',
          villageAlt: 'समुद्र के ऊपर पहाड़ी पर सफ़ेद घर',
          blossomAlt: 'टहनी पर गुलाबी फूल',
          harvestAlt: 'खेत में पुआल की गांठें खींचता ट्रैक्टर',
          lighthouseCaption: 'लाइटहाउस',
          shedCaption: 'बगीचे का शेड',
          raspberriesCaption: 'रसभरी',
          villageCaption: 'द्वीप का गांव',
          blossomCaption: 'वसंत के फूल',
          harvestCaption: 'फसल',
        },
        calendar: {
          marksLabel: 'चिह्नित दिन',
          dateLabel: 'तारीख',
          bookClub: 'पुस्तक क्लब',
          market: 'किसान बाज़ार',
          openMic: 'ओपन माइक रात',
        },
        carousel: {
          lakeTitle: 'झील का दृश्य',
          lakeText: 'शांत पानी और किनारे का लंबा, समतल रास्ता।',
          riverTitle: 'नदी का मोड़',
          riverText: 'पेड़ों के नीचे पानी के साथ चलें।',
          ridgeTitle: 'पर्वत की चोटी',
          ridgeText: 'खड़ी चढ़ाई और नीचे पूरी घाटी।',
          waterfallTitle: 'छिपा हुआ झरना',
          waterfallText: 'ठंडे हरे कुंड तक छोटी सी चढ़ाई।',
          coastTitle: 'पथरीला तट',
          coastText: 'समुद्री हवा और पूरे रास्ते समुद्री पक्षी।',
        },
        accordion: {
          whatLabel: '@eagami/ui क्या है?',
          whatBody: 'CSS कस्टम प्रॉपर्टीज़ पर बनी एक हल्की, सुलभ Angular कंपोनेंट लाइब्रेरी।',
          installLabel: 'मैं इसे कैसे इंस्टॉल करूं?',
          installBody:
            'pnpm add @eagami/ui चलाएं, फिर अपने angular.json में ग्लोबल स्टाइलशीट जोड़ें।',
          themeLabel: 'क्या मैं थीम को अनुकूलित कर सकता हूं?',
          themeBody:
            'हां, :root पर किसी भी CSS कस्टम प्रॉपर्टी को ओवरराइड करें या ओवरराइड को अलग-अलग कंपोनेंट तक सीमित करें।',
          sectionOneLabel: 'खंड एक',
          sectionOneBody: 'multi मोड में एक साथ कई खंड खुले हो सकते हैं।',
          sectionTwoLabel: 'खंड दो',
          sectionTwoBody: 'खंड दो की सामग्री।',
          disabledSectionLabel: 'अक्षम खंड',
          disabledSectionBody: 'यह सामग्री पहुंच योग्य नहीं है।',
          newSectionHeading: 'नया अनुभाग',
          newSectionContent: 'नई सामग्री',
          newBadge: 'नया',
          expanded: 'खुला',
        },
        alert: {
          defaultText: 'यह एक डिफ़ॉल्ट अलर्ट है',
          successText: 'आपके परिवर्तन सहेजे गए हैं',
          warningText: 'आपका ट्रायल 3 दिनों में समाप्त हो रहा है',
          errorText: 'कुछ गलत हो गया, कृपया फिर से प्रयास करें',
          infoText: 'एक नया संस्करण उपलब्ध है',
          dismissibleText: 'इस अलर्ट को खारिज किया जा सकता है',
          tooltipSuppressed:
            'स्टिकी-होवर व्यवहार से बचने के लिए टच डिवाइस पर टूलटिप दबा दिए जाते हैं। डेमो को क्रिया में देखने के लिए इस खंड को माउस वाले डिवाइस पर देखें।',
          message: 'यह एक अलर्ट संदेश है।',
        },
        autocomplete: {
          startTyping: 'टाइप करना शुरू करें…',
          hintText: 'मेल देखने के लिए टाइप करना शुरू करें',
          errorText: 'कृपया एक कुत्ते की नस्ल चुनें',
          breedPlaceholder: 'कुत्ते की नस्ल…',
          minMaxLabel: 'न्यूनतम 2 अक्षर, अधिकतम 3 परिणाम',
          minMaxPlaceholder: 'कम से कम 2 अक्षर टाइप करें…',
          goldenRetriever: 'गोल्डन रिट्रीवर',
          goldenRetrieverDescription: 'बच्चों के साथ नरम',
          germanShepherd: 'जर्मन शेफर्ड',
          beagle: 'बीगल',
          beagleDescription: 'हर गंध का पीछा करता है',
          poodle: 'पूडल',
          boxer: 'बॉक्सर',
          dachshund: 'डछशुंड',
          newBreed: 'नई नस्ल',
        },
        avatarEditor: {
          result: 'परिणाम:',
        },
        badge: {
          successText: 'सक्रिय',
          warningText: 'लंबित',
          newText: 'नया',
        },
        button: {
          primary: 'प्राथमिक',
          secondary: 'द्वितीयक',
          ghost: 'घोस्ट',
          danger: 'खतरा',
          toggleLoading: 'लोडिंग टॉगल करें',
          fullWidth: 'पूरी चौड़ाई',
          clickedToast: 'बटन दबाया गया!',
        },
        card: {
          elevatedHeader: 'उन्नत',
          elevatedBody: 'शैडो उन्नयन वाला कार्ड।',
          outlinedHeader: 'रूपरेखित',
          outlinedBody: 'बॉर्डर रूपरेखा वाला कार्ड।',
          filledHeader: 'भरा हुआ',
          filledBody: 'सूक्ष्म पृष्ठभूमि वाला कार्ड।',
          cardWithFooterBody: 'इस कार्ड में एक हेडर, बॉडी और क्रियाओं के साथ एक फ़ुटर है।',
        },
        checkbox: {
          acceptTermsAndConditions: 'नियम और शर्तें स्वीकार करें',
          disabledChecked: 'अक्षम चेक किया गया',
          indeterminate: 'अनिश्चित',
          iAgreeToTerms: 'मैं शर्तों से सहमत हूं',
          subscribeToUpdates: 'अपडेट की सदस्यता लें',
          subscribeHint: 'एक मासिक डाइजेस्ट भेजा जाता है, कोई स्पैम नहीं',
          acceptTermsLabel: 'शर्तें स्वीकार करें',
          acceptTermsError: 'जारी रखने के लिए शर्तें स्वीकार करनी होंगी',
        },
        codeInput: {
          verificationCodeLabel: 'सत्यापन कोड',
          verificationCodeHint: '6-अंकीय कोड के लिए अपना ईमेल जांचें',
          verificationCodeError: 'अमान्य सत्यापन कोड',
          pinLabel: 'PIN',
          pinHint: 'अपना 4-अंकीय PIN दर्ज करें',
        },
        colorPicker: {
          brandLabel: 'ब्रांड रंग',
          hintBrandColor: 'प्राथमिक ब्रांड रंग के रूप में उपयोग किया जाता है',
          errorRequired: 'यह फ़ील्ड आवश्यक है',
          hexLabel: 'HEX फ़ॉर्मेट',
          rgbLabel: 'RGB फ़ॉर्मेट',
          hslLabel: 'HSL फ़ॉर्मेट',
          noAlphaHeading: 'केवल अपारदर्शी',
          opaqueOnlyLabel: 'ठोस रंग',
        },
        dataTable: {
          pinField: 'पिन करें',
          footerField: 'फ़ुटर',
          footerTotal: value => `कुल: ${value}`,
          footerAverage: value => `औसत: ${value}`,
          tableColumnId: 'ID',
          tableColumnFirstName: 'पहला नाम',
          tableColumnLastName: 'अंतिम नाम',
          tableColumnAdmin: 'एडमिन',
          tableColumnPosts: 'पोस्ट',
          rowMenuHint: 'किसी पंक्ति की क्रियाएँ देखने के लिए उस पर राइट-क्लिक करें।',
          rowMenuLabel: 'पंक्ति कार्रवाइयां',
          rowMenuView: 'विवरण देखें',
          rowMenuDelete: 'हटाएं',
          rowMenuToast: (action, name) => `आपने ${name} के लिए ${action} चुना।`,
        },
        datePicker: {
          shortcuts: 'शॉर्टकट',
          shortcut: 'शॉर्टकट',
          appointmentLabel: 'अपॉइंटमेंट',
          pickDatePlaceholder: 'एक तारीख चुनें…',
          hintAnyFutureDate: 'कोई भी भविष्य की तारीख चुनें',
          errorRequired: 'यह फ़ील्ड आवश्यक है',
          shortLabel: 'छोटा',
          mediumLabel: 'मध्यम',
          longLabel: 'लंबा',
          withinNextWeeksLabel: 'अगले 3 सप्ताह के भीतर',
          withinNextWeeksHint: 'आज से ±1 सप्ताह / +3 सप्ताह',
        },
        dialog: {
          openButton: 'डायलॉग खोलें',
          title: 'डायलॉग शीर्षक',
          body: 'यह डायलॉग बॉडी है। यह फ़ॉर्म, टेक्स्ट और अन्य कंपोनेंट सहित किसी भी सामग्री का समर्थन करती है।',
          pressedToast: label => `आपने ${label} दबाया।`,
          answeredToast: answer => `confirm() ने ${answer} लौटाया।`,
          dismissedToast: 'आपने बिना चुने डायलॉग बंद कर दिया।',
        },
        divider: {
          orLabel: 'या',
          sectionLabel: 'खंड',
          leftLabel: 'बाएं',
          rightLabel: 'दाएं',
        },
        drawer: {
          openButton: 'ड्रॉअर खोलें',
          rightButton: 'दाएं',
          leftButton: 'बाएं',
          topButton: 'ऊपर',
          bottomButton: 'नीचे',
          rightTitle: 'दायां ड्रॉअर',
          rightBody: 'दाएं किनारे से अंदर सरकता है, विवरण पैनल के लिए उपयोगी।',
          leftTitle: 'बायां ड्रॉअर',
          leftBody: 'बाएं से अंदर सरकता है, नेविगेशन मेनू के लिए उपयोगी।',
          topTitle: 'ऊपरी ड्रॉअर',
          topBody: 'ऊपर से नीचे सरकता है, सूचनाओं के लिए उपयोगी।',
          bottomTitle: 'निचला ड्रॉअर',
          bottomBody: 'नीचे से ऊपर सरकता है, मोबाइल पर एक्शन शीट के लिए सामान्य।',
        },
        dropdown: {
          fruitLabel: 'फल',
          fruitPlaceholder: 'एक फल चुनें…',
          hintFavourite: 'अपना पसंदीदा चुनें',
          errorRequired: 'यह फ़ील्ड आवश्यक है',
          selectPlaceholder: 'चुनें…',
        },
        emptyState: {
          noItemsTitle: 'अभी तक कोई आइटम नहीं',
          noItemsDescription: 'अपना पहला आइटम बनाकर शुरुआत करें।',
          createItem: 'आइटम बनाएं',
          noResultsTitle: 'कोई परिणाम नहीं मिला',
          noResultsDescription:
            'जो आप ढूंढ रहे हैं उसे खोजने के लिए अपनी खोज या फ़िल्टर समायोजित करने का प्रयास करें।',
          clearFilters: 'फ़िल्टर साफ़ करें',
          nothingHereTitle: 'यहां देखने के लिए कुछ नहीं है',
        },
        fileUploader: {
          attachmentsLabel: 'संलग्नक',
          imagesLabel: 'छवियां अपलोड करें',
          imagesHint: 'PNG या JPEG, प्रत्येक 2 MB तक, अधिकतम 4 फ़ाइलें',
          resumeLabel: 'रिज़्यूमे अपलोड करें',
          customIconLabel: 'फ़ाइलें संलग्न करें',
          withHintHint: 'प्रति फ़ाइल 10 MB तक',
          withErrorText: 'कम से कम एक छवि आवश्यक है',
        },
        formField: {
          emailPlaceholder: 'you@example.com',
        },
        input: {
          defaultLabel: 'डिफ़ॉल्ट',
          enterTextPlaceholder: 'टेक्स्ट दर्ज करें…',
          hintGuidance: 'सहायक मार्गदर्शन यहां जाता है',
          errorRequired: 'यह फ़ील्ड आवश्यक है',
          readonlyLabel: 'केवल-पढ़ने योग्य',
          readonlyValue: 'केवल-पढ़ने योग्य मान',
          passwordLabel: 'पासवर्ड',
          passwordPlaceholder: 'अपना पासवर्ड दर्ज करें…',
          passwordNoToggleLabel: 'पासवर्ड (टॉगल छिपा हुआ)',
          passwordNoTogglePlaceholder: 'कोई दृश्यता टॉगल नहीं',
          emailLabel: 'ईमेल',
          emailPlaceholder: 'you@example.com',
        },
        menu: {
          share: 'साझा करें',
          copyLink: 'लिंक कॉपी करें',
          email: 'ईमेल',
          submenuField: 'इसका उपमेनू',
          openButton: 'मेनू खोलें',
          edit: 'संपादित करें',
          duplicate: 'डुप्लिकेट करें',
          archive: 'संग्रहित करें',
          delete: 'हटाएं',
          file: 'फ़ाइल',
          moreOptionsLabel: 'अधिक विकल्प',
          view: 'देखें',
          rename: 'नाम बदलें',
          newItem: 'नया',
          open: 'खोलें',
          saveUnavailable: 'सहेजें (अनुपलब्ध)',
          saveAs: 'इस रूप में सहेजें',
          chosenToast: item => `आपने ${item} चुना।`,
          sortBy: 'इसके अनुसार क्रमबद्ध करें',
          sortName: 'नाम',
          sortDate: 'संशोधन की तारीख',
          sortSize: 'आकार',
          showHidden: 'छिपी फ़ाइलें दिखाएँ',
          typeField: 'प्रकार',
          checkedField: 'चयनित',
          separatorField: 'बाद में विभाजक',
        },
        popover: {
          openLabel: 'पॉपओवर खोलें',
          basicContent:
            'अपने ट्रिगर पर एंकर की गई एक तैरती सरफ़ेस। इसे मेनू, ड्रॉपडाउन और कस्टम ओवरले के लिए एक बिल्डिंग ब्लॉक के रूप में उपयोग करें।',
          placementTopLabel: 'ऊपर',
          placementTopStartLabel: 'ऊपर-शुरू',
          placementTopEndLabel: 'ऊपर-अंत',
          placementBottomLabel: 'नीचे',
          placementBottomStartLabel: 'नीचे-शुरू',
          placementBottomEndLabel: 'नीचे-अंत',
          placementLeftLabel: 'बाएं',
          placementRightLabel: 'दाएं',
          placementTopContent: 'ट्रिगर के ऊपर केंद्रित',
          placementTopStartContent: 'ट्रिगर के ऊपर, उसके बाएं किनारे से संरेखित',
          placementTopEndContent: 'ट्रिगर के ऊपर, उसके दाएं किनारे से संरेखित',
          placementBottomContent: 'ट्रिगर के नीचे केंद्रित',
          placementBottomStartContent: 'ट्रिगर के नीचे, उसके बाएं किनारे से संरेखित',
          placementBottomEndContent: 'ट्रिगर के नीचे, उसके दाएं किनारे से संरेखित',
          placementLeftContent: 'ट्रिगर के बाईं ओर केंद्रित',
          placementRightContent: 'ट्रिगर के दाईं ओर केंद्रित',
        },
        progressBar: {
          processing: 'प्रसंस्करण…',
        },
        radio: {
          appleLabel: 'सेब',
          bananaLabel: 'केला',
          cherryLabel: 'चेरी',
          optionALabel: 'विकल्प A',
          optionBLabel: 'विकल्प B',
          subscriptionPlanLabel: 'सदस्यता योजना',
          freeLabel: 'मुफ़्त',
          proLabel: 'Pro',
          enterpriseLabel: 'एंटरप्राइज़',
          deliverySpeedLabel: 'डिलीवरी गति',
          deliverySpeedHint: 'चुनें कि आप इसे कितनी जल्दी चाहते हैं',
          standardLabel: 'मानक',
          expressLabel: 'एक्सप्रेस',
          accountTypeLabel: 'खाता प्रकार',
          accountTypeError: 'कृपया एक खाता प्रकार चुनें',
          personalLabel: 'व्यक्तिगत',
          businessLabel: 'व्यवसाय',
        },
        rating: {
          experienceLabel: 'अपने अनुभव को रेट करें',
          halfStepsLabel: 'आधे-चरण रेटिंग',
          halfStepsHint:
            '0.5 की वृद्धि सेट करने के लिए किसी तारे के बाएं या दाएं आधे भाग पर क्लिक करें।',
          readonlyLabel: 'औसत रेटिंग',
          withHintHint: 'रेटिंग सेट करने के लिए किसी तारे पर टैप करें',
          withErrorText: 'एक रेटिंग आवश्यक है',
          numberOfStarsLabel: 'इसे रेट करें',
          customIconLabel: 'आप इसे कितना पसंद करते हैं?',
        },
        segmented: {
          viewLabel: 'व्यू',
          themeLabel: 'थीम',
          themeHint: 'पूरे ऐप को प्रभावित करता है',
          layoutLabel: 'लेआउट',
          layoutError: 'लेआउट चयन आवश्यक है',
          viewOptionList: 'सूची',
          viewOptionGrid: 'ग्रिड',
          viewOptionKanban: 'कानबन',
          themeOptionLight: 'लाइट',
          themeOptionDark: 'डार्क',
        },
        slider: {
          volumeLabel: 'वॉल्यूम',
          brightnessLabel: 'चमक',
          withHintLabel: 'संकेत के साथ',
          sliderHint: 'समायोजित करने के लिए हैंडल खींचें या तीर कुंजियों का उपयोग करें',
          withErrorLabel: 'त्रुटि के साथ',
          sliderError: 'कृपया 50 से ऊपर का मान चुनें',
        },
        switch: {
          enableNotificationsLabel: 'सूचनाएं सक्षम करें',
          disabledOnLabel: 'चालू पर अक्षम',
          confirmConsentLabel: 'सहमति की पुष्टि करें',
          marketingEmailsLabel: 'मार्केटिंग ईमेल',
          marketingEmailsHint: 'किसी भी समय सदस्यता समाप्त करें',
          twoFactorAuthLabel: 'दो-कारक प्रमाणीकरण',
          twoFactorAuthError: 'दो-कारक प्रमाणीकरण सक्षम होना चाहिए',
        },
        tabs: {
          account: 'खाता',
          accountContent: 'खाता सेटिंग सामग्री',
          security: 'सुरक्षा',
          securityContent: 'सुरक्षा सेटिंग सामग्री',
          notifications: 'सूचनाएं',
          notificationsContent: 'सूचना वरीयताएं',
          overview: 'अवलोकन',
          overviewContent: 'अवलोकन सामग्री',
          analytics: 'एनालिटिक्स',
          analyticsContent: 'एनालिटिक्स सामग्री',
          reports: 'रिपोर्ट',
          reportsContent: 'रिपोर्ट सामग्री',
          general: 'सामान्य',
          generalContent: 'सामान्य सेटिंग',
          billing: 'बिलिंग',
          billingContent: 'बिलिंग विवरण',
          admin: 'एडमिन',
          adminContent: 'एडमिन पैनल',
        },
        tag: {
          disabledSuccess: 'अक्षम सफलता',
        },
        textarea: {
          messageLabel: 'संदेश',
          messagePlaceholder: 'अपना संदेश दर्ज करें…',
          hintMaxCharacters: 'अधिकतम 500 अक्षर',
          errorRequired: 'यह फ़ील्ड आवश्यक है',
          fixedSizeLabel: 'स्थिर आकार',
          fixedSizePlaceholder: 'आकार नहीं बदला जा सकता',
          readonlyLabel: 'केवल-पढ़ने योग्य',
          readonlyValue: 'केवल-पढ़ने योग्य सामग्री',
        },
        toast: {
          message: variant => `यह एक ${variant} टोस्ट है`,
          segmentsLabel: 'खंड',
          movedSegment: 'स्थानांतरित: ',
          roadmapSegment: 'तीसरी तिमाही की रोडमैप',
          toSegment: ' को ',
          archivedSegment: 'संग्रहित प्रोजेक्ट',
          title: 'प्रोजेक्ट अपडेट किया गया',
          action: 'पूर्ववत करें',
          actionPressed: label => `“${label}” दबाया गया`,
          newSegment: ' नया खंड',
        },
        tooltip: {
          triggerLabel: '(मुझ पर होवर करें)',
          templateTriggerLabel: '(टेम्पलेट टूलटिप के लिए होवर करें)',
          templateTipStatus: 'अभी ऑनलाइन',
          topLabel: 'ऊपर',
          topTooltip: 'ऊपरी टूलटिप',
          bottomLabel: 'नीचे',
          bottomTooltip: 'निचला टूलटिप',
          leftLabel: 'बाएं',
          leftTooltip: 'बायां टूलटिप',
          rightLabel: 'दाएं',
          rightTooltip: 'दायां टूलटिप',
          templateTip: 'टेम्पलेट टूलटिप',
          name: 'नाम',
          role: 'भूमिका',
          company: 'कंपनी',
          location: 'स्थान',
          status: 'स्थिति',
        },
        transferList: {
          sourceLabel: 'उपलब्ध',
          targetLabel: 'चयनित',
          roleAdmin: 'एडमिन',
          roleEditor: 'संपादक',
          roleViewer: 'दर्शक',
          roleGuest: 'अतिथि',
          roleBilling: 'बिलिंग',
          roleOwner: 'मालिक',
        },
        virtualList: {
          row: 'पंक्ति',
          detail: 'उत्पन्न रिकॉर्ड #{n}',
          scrollPosition: (first, total) =>
            `${total.toLocaleString('hi-IN')} में से पंक्ति ${first.toLocaleString('hi-IN')} दिखाई जा रही है`,
        },
        commandPalette: {
          hint: 'इस पेज पर कहीं भी कमांड पैलेट खोलने के लिए Ctrl + K (या Cmd + K) दबाएं।',
          openButton: 'कमांड पैलेट खोलें',
          executedToast: label => `निष्पादित: ${label}`,
          newFile: 'नई फ़ाइल',
          openFile: 'फ़ाइल खोलें',
          save: 'सहेजें',
          find: 'खोजें',
          replace: 'बदलें',
          undo: 'पूर्ववत करें',
          toggleTheme: 'थीम बदलें',
          toggleThemeDescription: 'लाइट और डार्क मोड के बीच स्विच करें',
          lockWorkspace: 'कार्यक्षेत्र लॉक करें',
          lockWorkspaceDescription: 'अभी अक्षम (फ़ीचर बीटा में)',
          fileGroup: 'फ़ाइल',
          editGroup: 'संपादित करें',
          newCommand: 'नया कमांड',
        },
        avatarEditorActions: {
          avatarUpdatedToast: 'अवतार अपडेट किया गया',
        },
        stepper: {
          accountLabel: 'खाता',
          accountContent: 'चरण 1: खाते का विवरण।',
          profileLabel: 'प्रोफ़ाइल',
          profileContent: 'चरण 2: प्रोफ़ाइल जानकारी।',
          reviewLabel: 'समीक्षा',
          reviewContent: 'चरण 3: समीक्षा करें और सबमिट करें।',
        },
        timeline: {
          orderPlaced: 'ऑर्डर दिया गया',
          orderPlacedDescription: 'भुगतान की पुष्टि हुई और रसीद भेजी गई।',
          packed: 'पैक किया गया',
          packedDescription: 'सामान गोदाम में चुना और पैक किया गया।',
          outForDelivery: 'डिलीवरी के लिए निकला',
          outForDeliveryDescription: 'कूरियर रास्ते में है।',
          delivered: 'डिलीवर किया गया',
          deliveredDescription: 'दिन के अंत तक अनुमानित।',
          newEvent: 'नया इवेंट',
          newEventDescription: 'नया विवरण',
        },
        barChart: {
          fiction: 'उपन्यास',
          nonFiction: 'गैर-काल्पनिक',
          comics: 'कॉमिक्स',
          seasons: ['वसंत', 'गर्मी', 'पतझड़', 'सर्दी'],
          category: 'श्रेणी',
          referenceLines: 'संदर्भ रेखाएँ',
          goal: 'लक्ष्य',
          value: 'मान',
        },
        candlestickChart: {
          candles: 'कैंडल',
          period: 'अवधि',
          open: 'ओपन',
          high: 'हाई',
          low: 'लो',
          close: 'क्लोज़',
          volume: 'वॉल्यूम',
          referenceLines: 'संदर्भ रेखाएँ',
          buyPrice: 'ख़रीद मूल्य',
          price: 'भाव',
        },
        waterfallChart: {
          steps: 'चरण',
          step: 'चरण',
          value: 'मान',
          total: 'कुल',
          referenceLines: 'संदर्भ रेखाएँ',
          opening: 'साल की शुरुआत',
          closing: 'साल का अंत',
          signUps: 'साइन-अप',
          referrals: 'सिफ़ारिशें',
          unsubscribed: 'सदस्यता रद्द',
          event: 'लाइव इवेंट',
          inactive: 'निष्क्रिय',
          goal: 'लक्ष्य',
        },
        lineChart: {
          visitors: 'विज़िटर',
          signUps: 'पंजीकरण',
          months: ['जन॰', 'फ़र॰', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुल॰', 'अग॰'],
          points: 'बिंदु',
          ticks: 'X-अक्ष चिह्न',
          xPosition: 'X स्थिति',
          value: 'मान',
          tooltipTitle: 'टूलटिप शीर्षक',
          referenceLines: 'संदर्भ रेखाएँ',
          average: 'औसत',
        },
        pieChart: {
          desktop: 'डेस्कटॉप',
          mobile: 'मोबाइल',
          tablet: 'टैबलेट',
          other: 'अन्य',
          slices: 'हिस्से',
          slice: 'हिस्सा',
          value: 'मान',
        },
        sparkline: {
          values: 'मान',
          valuesHint: 'अल्पविराम से अलग की गई संख्याएँ',
        },
        stat: {
          sparkline: 'स्पार्कलाइन के मान',
          sparklineHint: 'अल्पविराम से अलग की गई संख्याएँ',
        },
        gauge: {
          bands: 'बैंड',
          from: 'शुरुआत',
          to: 'अंत',
          low: 'शांत',
          medium: 'बातचीत',
          high: 'तेज़',
          unit: 'dB',
        },
        treemap: {
          folders: 'फ़ोल्डर',
          folder: 'फ़ोल्डर',
          value: 'आकार (GB)',
          change: 'बदलाव (%)',
          videos: 'वीडियो',
          photos: 'फ़ोटो',
          backups: 'बैकअप',
          games: 'गेम',
          apps: 'ऐप',
          music: 'संगीत',
          documents: 'दस्तावेज़',
          downloads: 'डाउनलोड',
        },
        scatterChart: {
          dayHikes: 'दिन की पदयात्राएँ',
          overnightHikes: 'रात भर की पदयात्राएँ',
          trail: 'पगडंडी',
          distance: 'दूरी',
          climb: 'चढ़ाई',
          duration: 'अवधि',
          climbLines: 'चढ़ाई की संदर्भ रेखाएँ',
          distanceLines: 'दूरी की संदर्भ रेखाएँ',
          steep: 'खड़ी चढ़ाई',
          dayLimit: 'एक दिन की सीमा',
          lakeLoop: 'झील का चक्कर',
          forestPath: 'वन पथ',
          ridgeWalk: 'पर्वत श्रेणी की सैर',
          summitClimb: 'शिखर चढ़ाई',
          coastalPath: 'तटीय पथ',
          valleyTrail: 'घाटी पथ',
          glacierHut: 'हिमनद कुटिया',
        },
      },
      playground: {
        preview: 'पूर्वावलोकन',
        controls: 'नियंत्रण',
        reset: 'रीसेट करें',
        code: 'कोड',
        apiReference: 'API संदर्भ',
        inputs: 'इनपुट',
        outputs: 'आउटपुट',
        methods: 'विधियां',
        colName: 'नाम',
        colType: 'प्रकार',
        colDefault: 'डिफ़ॉल्ट',
        colDescription: 'विवरण',
        errorMessagesDescription:
          'एक बाउंड फ़ॉर्म कंट्रोल के लिए प्रति त्रुटि कुंजी सत्यापन संदेश को ओवरराइड करता है; अनसेट कुंजियां स्थानीयकृत डिफ़ॉल्ट का उपयोग करती हैं, और null पर सेट की गई कुंजी उस त्रुटि को छिपा देती है।',
        showErrorsOnDescription:
          'तय करता है कि सत्यापन त्रुटि कब दिखे: change (डिफ़ॉल्ट) जब उपयोगकर्ता फ़ील्ड बदलकर उसे छोड़ दे, blur जैसे ही वह फ़ील्ड छोड़े, बिना बदले भी, touch वैसे ही पर संपादन के दौरान भी; सेट न होने पर provideEagamiUi के ऐप-व्यापी forms विकल्प का पालन करता है।',
        ariaLabelDescription:
          'सहायक तकनीक द्वारा घोषित सुलभ नाम जब कंपोनेंट कोई दृश्य लेबल रेंडर नहीं करता।',
        focusDescription: 'कीबोर्ड फ़ोकस को कंट्रोल पर ले जाता है।',
        saveDescription:
          'चार्ट को जैसा अभी दिखता है वैसा ही, लेजेंड, रंगों और फ़ॉन्ट सहित png या svg इमेज के रूप में, या उसका डेटा csv के रूप में डाउनलोड करता है।',
        toFileDescription:
          'वही देता है जो save डाउनलोड करता, ताकि उसे अपलोड या साझा किया जा सके।',
        labelHelpDescription:
          'लेबल के पास एक जानकारी बटन से दिखाई जाने वाली सहायता, सादे टेक्स्ट या टेम्पलेट के रूप में।',
        triggerErrorLabel: 'त्रुटि ट्रिगर करें',
        requiredBadge: 'आवश्यक',
        twoWayBadge: 'दो-तरफ़ा',
        rangeHint: { between: 'से', min: 'न्यूनतम', max: 'अधिकतम' },
        knobLabels: {
          splitter: {
            orientation: 'अभिविन्यास',
            disabled: 'अक्षम',
          },
          'table-of-contents': {
            size: 'आकार',
            heading: 'शीर्षक',
            minLevel: 'सबसे ऊंचा स्तर',
            maxLevel: 'सबसे निचला स्तर',
            offset: 'ऊपर से दूरी',
          },
          'sortable-list': {
            label: 'लेबल',
            hint: 'संकेत',
            size: 'आकार',
            disabled: 'अक्षम',
            readonly: 'केवल-पढ़ने योग्य',
            required: 'आवश्यक',
            optional: 'वैकल्पिक',
            labelIcon: 'लेबल आइकन',
          },
          'tag-input': {
            label: 'लेबल',
            placeholder: 'प्लेसहोल्डर',
            size: 'आकार',
            disabled: 'अक्षम',
            readonly: 'केवल-पढ़ने योग्य',
            required: 'आवश्यक',
            optional: 'वैकल्पिक',
            labelIcon: 'लेबल आइकन',
            hint: 'संकेत',
            maxTags: 'अधिकतम टैग',
            minTagLength: 'सबसे छोटा टैग',
            separators: 'विभाजक',
          },
          lightbox: {
            ariaLabel: 'सुलभ नाम',
            size: 'आकार',
            loop: 'लूप',
          },
          calendar: {
            label: 'लेबल',
            mode: 'मोड',
            size: 'आकार',
            weekStartsOn: 'सप्ताह की शुरुआत',
            minDate: 'सबसे पहली तारीख',
            maxDate: 'सबसे आखिरी तारीख',
            disabledDates: 'अक्षम तारीखें',
            disabled: 'अक्षम',
            readonly: 'केवल-पढ़ने योग्य',
            required: 'आवश्यक',
            optional: 'वैकल्पिक',
            disableMondays: 'सोमवार अक्षम करें',
            disableTuesdays: 'मंगलवार अक्षम करें',
            disableWednesdays: 'बुधवार अक्षम करें',
            disableThursdays: 'गुरुवार अक्षम करें',
            disableFridays: 'शुक्रवार अक्षम करें',
            disableSaturdays: 'शनिवार अक्षम करें',
            disableSundays: 'रविवार अक्षम करें',
            labelIcon: 'लेबल आइकन',
          },
          carousel: {
            ariaLabel: 'सुलभ नाम',
            size: 'आकार',
            interval: 'प्रति स्लाइड समय',
            loop: 'लूप',
            autoplay: 'ऑटोप्ले',
            slidesPerView: 'प्रति दृश्य स्लाइड',
            minSlideWidth: 'न्यूनतम स्लाइड चौड़ाई',
            peek: 'अगली की झलक',
            gap: 'अंतराल',
          },
          'avatar-group': {
            ariaLabel: 'सुलभ नाम',
            size: 'आकार',
            shape: 'आकृति',
            max: 'अधिकतम',
          },
          'virtual-list': {
            variableHeight: 'अलग-अलग पंक्ति ऊंचाई',
            rowCount: 'पंक्तियों की संख्या',
            rowTitle: 'पंक्ति शीर्षक',
            rowDetail: 'पंक्ति विवरण',
            itemHeight: 'पंक्ति की ऊंचाई',
            overscan: 'अतिरिक्त पंक्तियां',
            viewportHeight: 'दृश्य क्षेत्र की ऊंचाई',
          },
          drawer: {
            headerText: 'हेडर',
            bodyText: 'बॉडी',
            cancelText: 'रद्द करें बटन का टेक्स्ट',
            saveText: 'सहेजें बटन का टेक्स्ट',
            mode: 'मोड',
            position: 'स्थिति',
            size: 'आकार',
            closeOnBackdrop: 'बैकड्रॉप पर क्लिक से बंद करें',
            closeOnEscape: 'Escape से बंद करें',
            animation: 'एनिमेशन',
            showClose: 'बंद बटन दिखाएं',
          },
          dialog: {
            openWith: 'इससे खोलें',
            headerText: 'हेडर',
            bodyText: 'बॉडी',
            cancelText: 'रद्द करें बटन का टेक्स्ट',
            confirmText: 'पुष्टि करें बटन का टेक्स्ट',
            confirmVariant: 'पुष्टि बटन की शैली',
            width: 'चौड़ाई',
            modal: 'मोडल',
            closeOnBackdrop: 'बैकड्रॉप पर क्लिक से बंद करें',
            closeOnEscape: 'Escape से बंद करें',
            showClose: 'बंद बटन दिखाएं',
            closeDisabled: 'बंद बटन अक्षम करें',
            manualClose: 'मैन्युअल रूप से बंद करना',
          },
          menu: {
            opensOn: 'इस पर खुलता है',
            placement: 'प्लेसमेंट',
            size: 'आकार',
            ariaLabel: 'सुलभ नाम',
            disabled: 'अक्षम',
            maxHeight: 'अधिकतम ऊंचाई',
          },
          popover: {
            opensOn: 'इस पर खुलता है',
            contentText: 'सामग्री',
            placement: 'प्लेसमेंट',
            role: 'भूमिका',
            scrollBehavior: 'स्क्रॉल पर व्यवहार',
            offset: 'दूरी',
            flip: 'जगह न होने पर पलटें',
            clamp: 'दृश्य में बनाए रखें',
            matchAnchorWidth: 'एंकर की चौड़ाई से मिलाएं',
            closeOnEscape: 'Escape से बंद करें',
            closeOnOutsideClick: 'बाहर क्लिक करने पर बंद करें',
          },
          accordion: {
            highlightExpanded: 'खुले आइटम हाइलाइट करें',
            size: 'आकार',
            multi: 'एक साथ कई खुले',
            headingLevel: 'शीर्षक स्तर',
          },
          'bar-chart': {
            orientation: 'अभिविन्यास',
            size: 'आकार',
            animation: 'एनिमेशन',
            animationDuration: 'एनिमेशन अवधि',
            height: 'ऊंचाई',
            stacked: 'स्टैक्ड',
            showValues: 'मान दिखाएं',
            showGrid: 'ग्रिड दिखाएं',
            showLegend: 'लीजेंड दिखाएं',
            showAxisBreak: 'अक्ष विराम दिखाएँ',
            xLabelOrientation: 'x-अक्ष लेबल की दिशा',
          },
          'candlestick-chart': {
            size: 'आकार',
            animation: 'एनिमेशन',
            animationDuration: 'एनिमेशन अवधि',
            height: 'ऊंचाई',
            hollow: 'खोखली बढ़ती कैंडल',
            showVolume: 'वॉल्यूम दिखाएँ',
            showGrid: 'ग्रिड दिखाएं',
            xLabelOrientation: 'x-अक्ष लेबल की दिशा',
            visibleXSpan: 'एक साथ दिखने वाली कैंडल',
          },
          'waterfall-chart': {
            size: 'आकार',
            animation: 'एनिमेशन',
            animationDuration: 'एनिमेशन अवधि',
            height: 'ऊंचाई',
            showValues: 'मान दिखाएं',
            showConnectors: 'कनेक्टर दिखाएं',
            showGrid: 'ग्रिड दिखाएं',
            xLabelOrientation: 'x-अक्ष लेबल की दिशा',
          },
          heatmap: {
            scale: 'स्केल',
            size: 'आकार',
            animation: 'एनिमेशन',
            animationDuration: 'एनिमेशन अवधि',
            height: 'ऊंचाई',
            showValues: 'मान दिखाएं',
            showLegend: 'लीजेंड दिखाएं',
            xLabelOrientation: 'x-अक्ष लेबल की दिशा',
            lowColor: 'कम मानों का रंग',
            highColor: 'अधिक मानों का रंग',
          },
          treemap: {
            size: 'आकार',
            animation: 'एनिमेशन',
            animationDuration: 'एनिमेशन अवधि',
            height: 'ऊंचाई',
            showValues: 'मान दिखाएं',
            colorByChange: 'बदलाव के अनुसार रंग',
          },
          'scatter-chart': {
            size: 'आकार',
            animation: 'एनिमेशन',
            animationDuration: 'एनिमेशन अवधि',
            height: 'ऊंचाई',
            maxBubbleRadius: 'सबसे बड़े बबल की त्रिज्या',
            showGrid: 'ग्रिड दिखाएं',
            showLegend: 'लीजेंड दिखाएं',
            xTitle: 'X-अक्ष शीर्षक',
            yTitle: 'Y-अक्ष शीर्षक',
            sizeTitle: 'आकार शीर्षक',
          },
          'line-chart': {
            stacked: 'स्टैक्ड',
            curve: 'वक्र',
            size: 'आकार',
            animation: 'एनिमेशन',
            animationDuration: 'एनिमेशन अवधि',
            height: 'ऊंचाई',
            showArea: 'क्षेत्र दिखाएं',
            showPoints: 'बिंदु दिखाएं',
            showGrid: 'ग्रिड दिखाएं',
            showLegend: 'लीजेंड दिखाएं',
            showAxisBreak: 'अक्ष विराम दिखाएँ',
            xLabelOrientation: 'x-अक्ष लेबल की दिशा',
            visibleXSpan: 'दृश्य x सीमा',
          },
          'pie-chart': {
            variant: 'वेरिएंट',
            size: 'आकार',
            animation: 'एनिमेशन',
            animationDuration: 'एनिमेशन अवधि',
            height: 'ऊंचाई',
            showLegend: 'लीजेंड दिखाएं',
            showPercentages: 'प्रतिशत दिखाएं',
            showTotal: 'कुल दिखाएँ',
            totalLabel: 'कुल का लेबल',
          },
          sparkline: {
            variant: 'वेरिएंट',
            curve: 'वक्र',
            markers: 'मार्कर',
            startAtZero: 'शून्य से शुरू करें',
            showTooltip: 'टूलटिप दिखाएँ',
            animation: 'एनिमेशन',
            animationDuration: 'एनिमेशन अवधि',
            height: 'ऊंचाई',
            color: 'रंग',
          },
          stat: {
            label: 'लेबल',
            value: 'मान',
            previousValue: 'पिछला मान',
            changeFormat: 'बदलाव का प्रारूप',
            invertTone: 'टोन उलटें',
            caption: 'कैप्शन',
            sparklineVariant: 'स्पार्कलाइन वेरिएंट',
            variant: 'वेरिएंट',
            size: 'आकार',
          },
          gauge: {
            value: 'मान',
            min: 'न्यूनतम',
            max: 'अधिकतम',
            caption: 'कैप्शन',
            showLimits: 'सीमाएँ दिखाएँ',
            width: 'चौड़ाई',
            size: 'आकार',
            animation: 'एनिमेशन',
            animationDuration: 'एनिमेशन अवधि',
            color: 'रंग',
          },
          timeline: { orientation: 'दिशा', align: 'संरेखण', size: 'आकार' },
          'toggle-chip': {
            label: 'लेबल',
            icon: 'आइकन',
            size: 'आकार',
            selected: 'चयनित',
            disabled: 'अक्षम',
          },
          tooltip: {
            eaTooltip: 'टूलटिप सामग्री',
            tooltipPosition: 'स्थिति',
            maxWidth: 'अधिकतम चौड़ाई',
            showDelay: 'दिखाने में विलंब',
            dismissDelay: 'छिपाने में विलंब',
            flip: 'जगह न होने पर पलटें',
            whenClipped: 'केवल कटने पर',
          },
          input: {
            label: 'लेबल',
            labelHelp: 'लेबल सहायता',
            labelIcon: 'लेबल आइकन',
            icon: 'आइकन',
            placeholder: 'प्लेसहोल्डर',
            size: 'आकार',
            type: 'प्रकार',
            disabled: 'अक्षम',
            readonly: 'केवल-पढ़ने योग्य',
            required: 'आवश्यक',
            optional: 'वैकल्पिक',
            autofocus: 'ऑटोफ़ोकस',
            showPasswordToggle: 'पासवर्ड टॉगल दिखाएं',
            clearable: 'साफ़ करने योग्य',
            autocomplete: 'ऑटोकम्प्लीट',
            typedHints: 'टाइप होता प्लेसहोल्डर',
            keepIcon: 'आइकन बनाए रखें',
          },
          'number-input': {
            allowNegative: 'ऋणात्मक की अनुमति दें',
            label: 'लेबल',
            labelIcon: 'लेबल आइकन',
            placeholder: 'प्लेसहोल्डर',
            size: 'आकार',
            min: 'न्यूनतम',
            max: 'अधिकतम',
            step: 'चरण',
            decimals: 'दशमलव स्थान',
            maxDigits: 'अधिकतम अंक',
            disabled: 'अक्षम',
            readonly: 'केवल-पढ़ने योग्य',
            required: 'आवश्यक',
            optional: 'वैकल्पिक',
            prefixText: 'उपसर्ग',
            suffixText: 'प्रत्यय',
          },
          'form-field': {
            size: 'आकार',
            label: 'लेबल',
            labelIcon: 'लेबल आइकन',
            hint: 'संकेत',
            required: 'आवश्यक',
            optional: 'वैकल्पिक',
            inputType: 'इनपुट प्रकार',
            inputPlaceholder: 'इनपुट प्लेसहोल्डर',
          },
          alert: {
            variant: 'वेरिएंट',
            dismissible: 'खारिज करने योग्य',
            size: 'आकार',
            icon: 'आइकन (ओवरराइड)',
            live: 'घोषणा',
            text: 'सामग्री',
          },
          toast: {
            icon: 'आइकन (ओवरराइड)',
            title: 'शीर्षक',
            action: 'कार्रवाई बटन का टेक्स्ट',
            size: 'आकार',
            dismissible: 'खारिज करने योग्य',
            position: 'स्थिति',
          },
          avatar: {
            size: 'आकार',
            shape: 'आकृति',
            src: 'छवि स्रोत',
            initials: 'आद्याक्षर',
            alt: 'वैकल्पिक टेक्स्ट',
          },
          badge: {
            variant: 'वेरिएंट',
            size: 'आकार',
            shape: 'आकृति',
            uppercase: 'अपरकेस',
            text: 'सामग्री',
          },
          button: {
            variant: 'वेरिएंट',
            size: 'आकार',
            type: 'प्रकार',
            disabled: 'अक्षम',
            loading: 'लोडिंग',
            fullWidth: 'पूरी चौड़ाई',
            align: 'संरेखण',
            uppercase: 'अपरकेस',
            icon: 'आइकन',
            label: 'लेबल',
          },
          card: {
            variant: 'वेरिएंट',
            padding: 'पैडिंग',
            headerAlign: 'हेडर संरेखण',
            fullWidth: 'पूरी चौड़ाई',
            headerDivider: 'हेडर विभाजक',
            headerText: 'हेडर',
            bodyText: 'बॉडी',
            footerText: 'फुटर',
          },
          checkbox: {
            label: 'लेबल',
            count: 'गणना',
            size: 'आकार',
            disabled: 'अक्षम',
            readonly: 'केवल-पढ़ने योग्य',
            required: 'आवश्यक',
            indeterminate: 'अनिश्चित',
            truncate: 'लेबल छोटा करें',
          },
          'code-input': {
            size: 'आकार',
            length: 'लंबाई',
            label: 'लेबल',
            labelIcon: 'लेबल आइकन',
            placeholder: 'प्लेसहोल्डर',
            disabled: 'अक्षम',
            readonly: 'केवल-पढ़ने योग्य',
            required: 'आवश्यक',
            optional: 'वैकल्पिक',
            allowAllChars: 'सभी अक्षरों की अनुमति दें',
          },
          'color-picker': {
            label: 'लेबल',
            labelIcon: 'लेबल आइकन',
            placeholder: 'प्लेसहोल्डर',
            size: 'आकार',
            format: 'फ़ॉर्मेट',
            showAlpha: 'अल्फ़ा दिखाएं',
            clearable: 'साफ़ करने योग्य',
            disabled: 'अक्षम',
            readonly: 'केवल-पढ़ने योग्य',
            required: 'आवश्यक',
            optional: 'वैकल्पिक',
            compact: 'कॉम्पैक्ट',
          },
          'copy-button': {
            value: 'मान',
            size: 'आकार',
            ariaLabel: 'सुलभ नाम',
          },
          divider: {
            orientation: 'अभिविन्यास',
            label: 'लेबल',
            thick: 'मोटा',
          },
          'eagami-wordmark': {
            variant: 'वेरिएंट',
            layout: 'लेआउट',
            size: 'आकार',
            linked: 'लिंक्ड',
          },
          'empty-state': {
            size: 'आकार',
            icon: 'आइकन',
            headingLevel: 'शीर्षक स्तर',
            title: 'शीर्षक',
            description: 'विवरण',
            bordered: 'बॉर्डर सहित',
          },
          paginator: {
            align: 'संरेखण',
            size: 'आकार',
            showPageSizeSelector: 'पेज आकार चयनकर्ता दिखाएं',
            showRangeLabel: 'रेंज लेबल दिखाएं',
            disabled: 'अक्षम',
            totalItems: 'कुल आइटम',
            showAllOption: '«सभी» विकल्प दिखाएँ',
            pageSizeLabel: 'पृष्ठ आकार का लेबल',
            groupThousands: 'हज़ारों को समूहित करें',
          },
          'progress-bar': {
            variant: 'वेरिएंट',
            size: 'आकार',
            value: 'मान',
            max: 'अधिकतम',
            buffer: 'बफ़र',
            showPercentage: 'प्रतिशत दिखाएं',
            indeterminate: 'अनिश्चित',
            label: 'लेबल',
          },
          radio: {
            label: 'लेबल',
            labelIcon: 'लेबल आइकन',
            size: 'आकार',
            disabled: 'अक्षम',
            readonly: 'केवल-पढ़ने योग्य',
            optional: 'वैकल्पिक',
          },
          'range-slider': {
            label: 'लेबल',
            labelIcon: 'लेबल आइकन',
            hint: 'संकेत',
            errorMsg: 'त्रुटि संदेश',
            min: 'न्यूनतम',
            max: 'अधिकतम',
            step: 'चरण',
            size: 'आकार',
            showValue: 'मान दिखाएं',
            showMinMaxLabels: 'न्यूनतम/अधिकतम लेबल दिखाएं',
            disabled: 'अक्षम',
            readonly: 'केवल-पढ़ने योग्य',
            required: 'आवश्यक',
            optional: 'वैकल्पिक',
            groupThousands: 'हज़ारों को समूहित करें',
          },
          rating: {
            label: 'लेबल',
            labelIcon: 'लेबल आइकन',
            size: 'आकार',
            min: 'न्यूनतम',
            max: 'अधिकतम',
            allowHalf: 'आधे चरण की अनुमति दें',
            readonly: 'केवल-पढ़ने योग्य',
            disabled: 'अक्षम',
            required: 'आवश्यक',
            optional: 'वैकल्पिक',
            clearable: 'साफ़ करने योग्य',
            icon: 'आइकन',
          },
          skeleton: {
            variant: 'वेरिएंट',
            animated: 'एनिमेटेड',
            width: 'चौड़ाई',
            height: 'ऊंचाई',
          },
          slider: {
            size: 'आकार',
            min: 'न्यूनतम',
            max: 'अधिकतम',
            step: 'चरण',
            showValue: 'मान दिखाएं',
            showMinMaxLabels: 'न्यूनतम/अधिकतम लेबल दिखाएं',
            disabled: 'अक्षम',
            readonly: 'केवल-पढ़ने योग्य',
            required: 'आवश्यक',
            optional: 'वैकल्पिक',
            label: 'लेबल',
            labelIcon: 'लेबल आइकन',
            groupThousands: 'हज़ारों को समूहित करें',
          },
          spinner: {
            size: 'आकार',
            label: 'लेबल',
          },
          switch: {
            label: 'लेबल',
            size: 'आकार',
            variant: 'वेरिएंट',
            onIcon: 'चालू आइकन',
            offIcon: 'बंद आइकन',
            disabled: 'अक्षम',
            readonly: 'केवल-पढ़ने योग्य',
            required: 'आवश्यक',
          },
          tag: {
            variant: 'वेरिएंट',
            size: 'आकार',
            icon: 'आइकन',
            removable: 'हटाने योग्य',
            disabled: 'अक्षम',
            removeLabel: 'हटाने का लेबल',
            uppercase: 'अपरकेस',
            maxWidth: 'अधिकतम चौड़ाई',
            color: 'रंग',
            ink: 'टेक्स्ट का रंग',
            tooltip: 'टूलटिप',
            text: 'सामग्री',
          },
          textarea: {
            label: 'लेबल',
            labelIcon: 'लेबल आइकन',
            placeholder: 'प्लेसहोल्डर',
            size: 'आकार',
            resize: 'आकार बदलें',
            maxLength: 'अधिकतम लंबाई (अक्षर)',
            minHeight: 'न्यूनतम ऊंचाई',
            maxHeight: 'अधिकतम ऊंचाई',
            disabled: 'अक्षम',
            readonly: 'केवल-पढ़ने योग्य',
            required: 'आवश्यक',
            optional: 'वैकल्पिक',
            typedHints: 'टाइप होता प्लेसहोल्डर',
            showCount: 'अक्षरों की संख्या दिखाएं',
          },
          autocomplete: {
            label: 'लेबल',
            placeholder: 'प्लेसहोल्डर',
            size: 'आकार',
            minLength: 'न्यूनतम लंबाई (अक्षर)',
            maxLength: 'अधिकतम लंबाई (अक्षर)',
            maxResults: 'अधिकतम परिणाम',
            clearable: 'साफ़ करने योग्य',
            loading: 'लोडिंग',
            disabled: 'अक्षम',
            readonly: 'केवल-पढ़ने योग्य',
            required: 'आवश्यक',
            optional: 'वैकल्पिक',
            groupedOptions: 'समूहित विकल्प',
            firstGroup: 'पहला समूह',
            firstGroupLabel: 'पहले समूह का लेबल',
            secondGroup: 'दूसरा समूह',
            secondGroupLabel: 'दूसरे समूह का लेबल',
            labelIcon: 'लेबल आइकन',
          },
          'avatar-editor': {
            shape: 'आकृति',
            canvasSize: 'कैनवास का आकार',
            aspectRatio: 'आस्पेक्ट रेशियो',
            displayWidth: 'प्रदर्शन चौड़ाई',
            minZoom: 'न्यूनतम ज़ूम',
            maxZoom: 'अधिकतम ज़ूम',
            letterbox: 'पूरी छवि फ़िट करें',
            loading: 'लोडिंग',
          },
          breadcrumbs: {
            separator: 'विभाजक',
            size: 'आकार',
            maxItems: 'अधिकतम आइटम',
            overflow: 'ओवरफ़्लो',
            width: 'चौड़ाई',
            ariaLabel: 'सुलभ नाम',
          },
          'command-palette': {
            placeholder: 'प्लेसहोल्डर',
            emptyMessage: 'कोई परिणाम न होने का संदेश',
          },
          'data-table': {
            remoteSort: 'सर्वर सॉर्ट',
            loadingTime: 'लोड होने का समय (ms)',
            resizable: 'आकार बदलने योग्य कॉलम',
            rowDetails: 'पंक्ति विवरण',
            expandOne: 'एक बार में एक खुला',
            caption: 'कैप्शन',
            density: 'घनत्व',
            size: 'आकार',
            striped: 'धारीदार पंक्तियां',
            bordered: 'बॉर्डर सहित',
            nowrap: 'टेक्स्ट रैप नहीं',
            layout: 'लेआउट',
            hoverable: 'होवर पर हाइलाइट करें',
            stickyHeader: 'स्थिर हेडर',
            navigable: 'कीबोर्ड नेविगेशन',
            clickable: 'क्लिक करने योग्य पंक्तियां',
            selectable: 'चुनने योग्य पंक्तियां',
            loading: 'लोडिंग',
            loadingRowCount: 'लोड होते समय पंक्तियां',
          },
          'date-picker': {
            label: 'लेबल',
            placeholder: 'प्लेसहोल्डर',
            mode: 'मोड',
            size: 'आकार',
            format: 'फ़ॉर्मेट',
            disabled: 'अक्षम',
            readonly: 'केवल-पढ़ने योग्य',
            required: 'आवश्यक',
            optional: 'वैकल्पिक',
            weekStartsOn: 'सप्ताह की शुरुआत',
            disableMondays: 'सोमवार अक्षम करें',
            disableTuesdays: 'मंगलवार अक्षम करें',
            disableWednesdays: 'बुधवार अक्षम करें',
            disableThursdays: 'गुरुवार अक्षम करें',
            disableFridays: 'शुक्रवार अक्षम करें',
            disableSaturdays: 'शनिवार अक्षम करें',
            disableSundays: 'रविवार अक्षम करें',
            disabledDates: 'अक्षम तारीखें',
            labelIcon: 'लेबल आइकन',
          },
          'date-time-picker': {
            label: 'लेबल',
            placeholder: 'प्लेसहोल्डर',
            size: 'आकार',
            format: 'फ़ॉर्मेट',
            timeFormat: 'समय फ़ॉर्मेट',
            includeSeconds: 'सेकंड शामिल करें',
            minuteStep: 'मिनट का चरण',
            secondStep: 'सेकंड का चरण',
            defaultTime: 'डिफ़ॉल्ट समय',
            disabled: 'अक्षम',
            readonly: 'केवल-पढ़ने योग्य',
            required: 'आवश्यक',
            optional: 'वैकल्पिक',
            weekStartsOn: 'सप्ताह की शुरुआत',
            disableMondays: 'सोमवार अक्षम करें',
            disableTuesdays: 'मंगलवार अक्षम करें',
            disableWednesdays: 'बुधवार अक्षम करें',
            disableThursdays: 'गुरुवार अक्षम करें',
            disableFridays: 'शुक्रवार अक्षम करें',
            disableSaturdays: 'शनिवार अक्षम करें',
            disableSundays: 'रविवार अक्षम करें',
            disabledDates: 'अक्षम तारीखें',
            labelIcon: 'लेबल आइकन',
          },
          dropdown: {
            loading: 'लोडिंग',
            loadingTime: 'लोड होने का समय (ms)',
            remoteSearch: 'सर्वर खोज',
            label: 'लेबल',
            placeholder: 'प्लेसहोल्डर',
            size: 'आकार',
            disabled: 'अक्षम',
            readonly: 'केवल-पढ़ने योग्य',
            required: 'आवश्यक',
            optional: 'वैकल्पिक',
            clearable: 'साफ़ करने योग्य',
            searchable: 'खोजने योग्य',
            groupedOptions: 'समूहित विकल्प',
            firstGroup: 'पहला समूह',
            firstGroupLabel: 'पहले समूह का लेबल',
            secondGroup: 'दूसरा समूह',
            secondGroupLabel: 'दूसरे समूह का लेबल',
            labelIcon: 'लेबल आइकन',
          },
          'file-uploader': {
            label: 'लेबल',
            size: 'आकार',
            variant: 'वेरिएंट',
            buttonLabel: 'बटन का लेबल',
            accept: 'स्वीकृत फ़ाइलें',
            multiple: 'एकाधिक फ़ाइलें',
            showThumbnails: 'थंबनेल दिखाएं',
            showFileList: 'फ़ाइल सूची दिखाएं',
            showConstraints: 'सीमाएं दिखाएं',
            disabled: 'अक्षम',
            readonly: 'केवल-पढ़ने योग्य',
            required: 'आवश्यक',
            optional: 'वैकल्पिक',
            maxFiles: 'अधिकतम फ़ाइलें',
            maxSize: 'अधिकतम आकार',
            labelIcon: 'लेबल आइकन',
            buttonIcon: 'बटन आइकन',
          },
          'multi-select': {
            loading: 'लोडिंग',
            loadingTime: 'लोड होने का समय (ms)',
            remoteSearch: 'सर्वर खोज',
            label: 'लेबल',
            placeholder: 'प्लेसहोल्डर',
            size: 'आकार',
            searchable: 'खोजने योग्य',
            allowCreate: 'नए विकल्पों की अनुमति दें',
            disabled: 'अक्षम',
            readonly: 'केवल-पढ़ने योग्य',
            required: 'आवश्यक',
            optional: 'वैकल्पिक',
            maxVisibleChips: 'अधिकतम दृश्य चिप्स',
            maxChipWidth: 'चिप की अधिकतम चौड़ाई',
            groupedOptions: 'समूहित विकल्प',
            firstGroup: 'पहला समूह',
            firstGroupLabel: 'पहले समूह का लेबल',
            secondGroup: 'दूसरा समूह',
            secondGroupLabel: 'दूसरे समूह का लेबल',
            labelIcon: 'लेबल आइकन',
          },
          segmented: {
            label: 'लेबल',
            size: 'आकार',
            fullWidth: 'पूरी चौड़ाई',
            disabled: 'अक्षम',
            readonly: 'केवल-पढ़ने योग्य',
            required: 'आवश्यक',
            optional: 'वैकल्पिक',
            labelIcon: 'लेबल आइकन',
          },
          stepper: {
            linear: 'क्रमबद्ध',
            orientation: 'अभिविन्यास',
            size: 'आकार',
          },
          tabs: {
            size: 'आकार',
            variant: 'वेरिएंट',
            orientation: 'अभिविन्यास',
          },
          'time-picker': {
            label: 'लेबल',
            placeholder: 'प्लेसहोल्डर',
            size: 'आकार',
            format: 'फ़ॉर्मेट',
            includeSeconds: 'सेकंड शामिल करें',
            minuteStep: 'मिनट का चरण',
            disabled: 'अक्षम',
            readonly: 'केवल-पढ़ने योग्य',
            required: 'आवश्यक',
            optional: 'वैकल्पिक',
            labelIcon: 'लेबल आइकन',
          },
          'transfer-list': {
            label: 'लेबल',
            size: 'आकार',
            disabled: 'अक्षम',
            readonly: 'केवल-पढ़ने योग्य',
            optional: 'वैकल्पिक',
            sourceLabel: 'स्रोत का लेबल',
            targetLabel: 'लक्ष्य का लेबल',
            headingLevel: 'शीर्षक स्तर',
          },
          tree: {
            loadingTime: 'लोड होने का समय (ms)',
            multiple: 'एकाधिक',
            selectionStyle: 'चयन शैली',
            label: 'लेबल',
            size: 'आकार',
            disabled: 'अक्षम',
            readonly: 'केवल-पढ़ने योग्य',
            optional: 'वैकल्पिक',
          },
        },
        knobNotes: {
          calendar: {
            minDate: 'YYYY-MM-DD',
            maxDate: 'YYYY-MM-DD',
            disabledDates: 'YYYY-MM-DD, YYYY-MM-DD..YYYY-MM-DD',
          },
          accordion: { headingLevel: '(केवल सिमैंटिक)' },
          'date-picker': { disabledDates: 'YYYY-MM-DD, YYYY-MM-DD..YYYY-MM-DD' },
          'date-time-picker': { disabledDates: 'YYYY-MM-DD, YYYY-MM-DD..YYYY-MM-DD' },
          dialog: {
            openWith:
              'template और service एक ही डायलॉग खोलते हैं; confirm हाँ या ना वाला सवाल पूछता है।',
          },
          'transfer-list': { headingLevel: '(केवल सिमैंटिक)' },
          'virtual-list': { rowTitle: '{n} पंक्ति संख्या है', rowDetail: '{n} पंक्ति संख्या है' },
        },

        descriptions: {
          splitter: {
            orientation: 'पैनल अगल-बगल हैं या एक के ऊपर एक।',
            disabled: 'पैनलों को उनके मौजूदा आकार पर रखता है।',
            paneSizes:
              'हर पैनल का प्रतिशत, [(paneSizes)] से दो-तरफ़ा बाइंड करने योग्य; जब तक हर एक का आकार न दिया हो, पैनल बराबर बंटते हैं।',
            changed: 'उपयोगकर्ता के हैंडल खिसकाना पूरा करने पर आकारों के साथ ट्रिगर होता है।',
          },
          'splitter-pane': {
            label: 'हैंडल के लेबल में पैनल का नाम देता है।',
            minSize: 'पैनल का सबसे छोटा आकार, प्रतिशत में।',
            maxSize: 'पैनल का सबसे बड़ा आकार, प्रतिशत में।',
            collapsible:
              'पैनल को पूरी तरह बंद होने देता है, हैंडल को minSize से काफ़ी आगे ले जाकर या उस पर Enter दबाकर।',
          },
          'table-of-contents': {
            ariaLabelledby:
              'उन तत्वों की id जिनका टेक्स्ट कंपोनेंट को नाम देता है, जैसे कोई शीर्षक, ariaLabel की जगह इस्तेमाल होती हैं।',
            target: 'शीर्षकों वाला एलिमेंट; डिफ़ॉल्ट रूप से पेज का main।',
            minLevel: 'सूची में सबसे ऊंचा शीर्षक स्तर, h2 के लिए 2।',
            maxLevel: 'सूची में सबसे निचला शीर्षक स्तर, h3 के लिए 3।',
            offset:
              'ऊपर के हिस्से को ढकने वाली चीज़ की px में ऊंचाई, जैसे स्थिर हेडर, जिसके नीचे शीर्षक रुकें।',
            size: 'लिंक का दृश्य आकार।',
            heading:
              'लिंक के ऊपर का शीर्षक, नहीं तो सक्रिय भाषा का; खाली स्ट्रिंग कोई नहीं दिखाती।',
            activeChange:
              'जिस शीर्षक का खंड दिखने लगे उसकी id के साथ, या पहले से ऊपर null के साथ ट्रिगर होता है।',
          },
          'sortable-list': {
            ariaLabelledby:
              'उन तत्वों की id जिनका टेक्स्ट फ़ील्ड को नाम देता है, जैसे कंपोनेंट के बाहर का लेबल, नेटिव aria-labelledby विशेषता को भेजी जाती हैं।',
            disabled: 'फ़ील्ड को अक्षम करता है।',
            errorMsg:
              'फ़ील्ड के नीचे दिखाया गया त्रुटि संदेश, संकेत को बदलता है और फ़ील्ड को अमान्य चिह्नित करता है।',
            hint: 'फ़ील्ड के नीचे दिखाया गया सहायक टेक्स्ट, त्रुटि दिखने पर छिपा रहता है।',
            id: 'नेटिव इनपुट और लेबल for पर लागू id, छोड़े जाने पर स्वतः-उत्पन्न।',
            labelIcon: 'वैकल्पिक आइकन कॉम्पोनेंट जो लेबल टेक्स्ट से पहले दिखाया जाता है।',
            label: 'फ़ील्ड के ऊपर रेंडर किया गया टेक्स्ट लेबल।',
            required: 'फ़ील्ड को आवश्यक के रूप में चिह्नित करता है।',
            optional:
              'लेबल के बाद एक हल्का "(वैकल्पिक)" नोट जोड़ता है, जब तक कि required भी सेट न हो।',
            size: 'फ़ील्ड का दृश्य आकार।',
            items: 'क्रम में लगाए जाने वाले आइटम, हर एक में id, label और चाहें तो disabled।',
            value:
              'क्रम में आइटम की id, [(value)] से दो-तरफ़ा बाइंड करने योग्य; छूटे हुए आइटम items के क्रम में बाद में आते हैं।',
            changed: 'उपयोगकर्ता के आइटम खिसकाने के बाद नए क्रम की id के साथ ट्रिगर होता है।',
            readonly: 'क्रम दिखाता है, पर उसे बदलने नहीं देता।',
          },
          'tag-input': {
            ariaLabelledby:
              'उन तत्वों की id जिनका टेक्स्ट फ़ील्ड को नाम देता है, जैसे कंपोनेंट के बाहर का लेबल, नेटिव aria-labelledby विशेषता को भेजी जाती हैं।',
            disabled: 'फ़ील्ड को अक्षम करता है।',
            errorMsg:
              'फ़ील्ड के नीचे दिखाया गया त्रुटि संदेश, संकेत को बदलता है और फ़ील्ड को अमान्य चिह्नित करता है।',
            hint: 'फ़ील्ड के नीचे दिखाया गया सहायक टेक्स्ट, त्रुटि दिखने पर छिपा रहता है।',
            id: 'नेटिव इनपुट और लेबल for पर लागू id, छोड़े जाने पर स्वतः-उत्पन्न।',
            labelIcon: 'वैकल्पिक आइकन कॉम्पोनेंट जो लेबल टेक्स्ट से पहले दिखाया जाता है।',
            label: 'फ़ील्ड के ऊपर रेंडर किया गया टेक्स्ट लेबल।',
            readonly: 'फ़ील्ड को केवल-पढ़ने योग्य रेंडर करता है।',
            required: 'फ़ील्ड को आवश्यक के रूप में चिह्नित करता है।',
            optional:
              'लेबल के बाद एक हल्का "(वैकल्पिक)" नोट जोड़ता है, जब तक कि required भी सेट न हो।',
            size: 'फ़ील्ड का दृश्य आकार।',
            placeholder: 'कोई टैग न होने पर दिखने वाला प्लेसहोल्डर।',
            suggestions: 'फ़ील्ड के नीचे सूची में दिए जाने वाले टैग, जो लिखे गए टेक्स्ट से छंटते हैं।',
            separators:
              'वे अक्षर जो लिखने पर टैग पूरा करते हैं और पेस्ट किए टेक्स्ट को पंक्ति विराम के साथ बांटते हैं।',
            maxTags: 'फ़ील्ड में अधिकतम कितने टैग हो सकते हैं।',
            validateTag: 'जोड़ने से पहले हर टैग जांचता है; लौटाया गया संदेश फ़ील्ड के नीचे दिखता है।',
            value: 'फ़ील्ड के टैग, [(value)] से दो-तरफ़ा बाइंड करने योग्य।',
            changed: 'जब भी उपयोगकर्ता टैग जोड़ता या हटाता है, पूरी सूची के साथ ट्रिगर होता है।',
            focused: 'फ़ील्ड में फ़ोकस आने पर ट्रिगर होता है।',
            blurred: 'फ़ील्ड से फ़ोकस जाने पर ट्रिगर होता है।',
          },
          lightbox: {
            ariaLabelledby:
              'उन तत्वों की id जिनका टेक्स्ट कंपोनेंट को नाम देता है, जैसे कोई शीर्षक, ariaLabel की जगह इस्तेमाल होती हैं।',
            size: 'नियंत्रणों और कैप्शन का दृश्य आकार।',
            loop: 'आखिरी फ़ोटो से पहली पर और पहली से आखिरी पर ले जाता है।',
            photos:
              'दिखाई जाने वाली फ़ोटो, हर एक में src, वैकल्पिक टेक्स्ट और चाहें तो थंबनेल व कैप्शन।',
            opened: 'फ़ोटो खुलने पर ट्रिगर होता है, 0 से गिनी गई उसकी स्थिति के साथ।',
            closed: 'खुली फ़ोटो बंद होने पर ट्रिगर होता है।',
            open: 'दी गई स्थिति की फ़ोटो खोलता है, गिनती 0 से।',
            close: 'खुली फ़ोटो बंद करता है और फ़ोकस उसके थंबनेल पर ले जाता है।',
          },
          calendar: {
            ariaLabelledby:
              'उन तत्वों की id जिनका टेक्स्ट कंपोनेंट को नाम देता है, जैसे कोई शीर्षक, ariaLabel की जगह इस्तेमाल होती हैं।',
            size: 'कैलेंडर का दृश्य आकार।',
            disabled: 'सभी तारीखों और महीनों के नेविगेशन को अनुपलब्ध कर देता है।',
            mode: 'एक तारीख चुनता है, या range मोड में आरंभ और अंतिम तारीख, जहाँ केवल दोनों छोरों का उपलब्ध दिन होना ज़रूरी है।',
            minDate:
              'सबसे पुरानी तारीख जिसे उपयोगकर्ता चुन सकता है; इससे पहले की तारीखें कैलेंडर में अक्षम होती हैं।',
            maxDate:
              'सबसे नई तारीख जिसे उपयोगकर्ता चुन सकता है; इसके बाद की तारीखें कैलेंडर में अक्षम होती हैं।',
            disabledWeekdays:
              'सप्ताह के वे दिन जिन्हें चुना नहीं जा सकता, रविवार के लिए 0 से शनिवार के लिए 6 तक की संख्याओं के रूप में।',
            disabledDates:
              'अलग-अलग तारीखें और आरंभ व अंत सहित श्रेणियाँ जिन्हें चुना नहीं जा सकता, minDate और maxDate की सीमाओं के अतिरिक्त।',
            weekStartsOn:
              'कैलेंडर ग्रिड में सप्ताह का पहला दिन (रविवार के लिए 0, सोमवार के लिए 1)।',
            locale:
              'तारीख फ़ॉर्मेटिंग के लिए उपयोग किया गया BCP 47 लोकेल टैग, छोड़े जाने पर ग्लोबल लोकेल पर फ़ॉलबैक करता है।',
            value: 'वर्तमान चयनित तारीख, [(value)] के माध्यम से दो-तरफ़ा बाइंड करने योग्य।',
            range:
              'range मोड में चयनित आरंभ और अंतिम तारीखें, [(range)] के माध्यम से दो-तरफ़ा बाइंड करने योग्य।',
            changed: 'जब उपयोगकर्ता कोई तारीख चुनता है तो ट्रिगर होता है।',
            rangeChanged:
              'range मोड में ट्रिगर होता है जब उपयोगकर्ता सीमा का दूसरा सिरा चुनता है।',
            label: 'फ़ील्ड के ऊपर रेंडर किया गया टेक्स्ट लेबल।',
            labelIcon: 'वैकल्पिक आइकन कॉम्पोनेंट जो लेबल टेक्स्ट से पहले दिखाया जाता है।',
            hint: 'फ़ील्ड के नीचे दिखाया गया सहायक टेक्स्ट, त्रुटि दिखने पर छिपा रहता है।',
            errorMsg:
              'फ़ील्ड के नीचे दिखाया गया त्रुटि संदेश, संकेत को बदलता है और फ़ील्ड को अमान्य चिह्नित करता है।',
            required: 'फ़ील्ड को आवश्यक के रूप में चिह्नित करता है।',
            optional:
              'लेबल के बाद एक हल्का "(वैकल्पिक)" नोट जोड़ता है, जब तक कि required भी सेट न हो।',
            readonly: 'तारीखें चुनने से रोकता है, जबकि महीने देखे जा सकते हैं।',
            monthChanged:
              'दिख रहे महीने के पहले दिन के साथ ट्रिगर होता है, शुरुआती महीने और उसके बाद हर महीने के लिए, ताकि उसकी उपलब्धता लोड की जा सके।',
            id: 'फ़ील्ड और लेबल for पर लागू id, छोड़े जाने पर स्वतः-उत्पन्न।',
          },
          carousel: {
            next: 'अगली स्लाइड दिखाता है, या loop के बिना आखिरी पर रहता है।',
            previous: 'पिछली स्लाइड दिखाता है, या loop के बिना पहली पर रहता है।',
            ariaLabelledby:
              'उन तत्वों की id जिनका टेक्स्ट कंपोनेंट को नाम देता है, जैसे कोई शीर्षक, ariaLabel की जगह इस्तेमाल होती हैं।',
            size: 'पिछला, अगला, रोकें और बिंदु नियंत्रणों का दृश्य आकार।',
            index:
              'दिख रही स्लाइड का स्थान, 0 से गिना हुआ, [(index)] के माध्यम से दो-तरफ़ा बाइंड करने योग्य।',
            loop: 'आखिरी स्लाइड से पहली पर और पहली से आखिरी पर ले जाता है; autoplay हमेशा घूमता रहता है।',
            autoplay:
              'स्लाइडों को अपने आप आगे बढ़ाता है, रोकने के बटन के साथ; पॉइंटर या कीबोर्ड फ़ोकस होने पर रुकता है, और कम गति पसंद करने वाले आगंतुक के लिए बटन की प्रतीक्षा करता है।',
            interval: 'autoplay में हर स्लाइड के रुकने का समय, मिलीसेकंड में।',
            slidesPerView:
              'एक साथ दिखने वाली अधिकतम स्लाइड; minSlideWidth से सँकरी होने पर कम दिखती हैं।',
            minSlideWidth:
              'स्लाइड की न्यूनतम चौड़ाई, पिक्सेल में, जिसके बाद एक साथ कम स्लाइड दिखती हैं।',
            peek: 'किनारे पर दिखती अगली स्लाइड के पिक्सेल, कैरोसेल के एक चौथाई तक।',
            gap: 'स्लाइडों के बीच के पिक्सेल, जब एक से अधिक दिख रही हों।',
          },
          'carousel-slide': {
            label: 'स्क्रीन रीडर के लिए स्लाइड का नाम, बाकी स्लाइडों में उसके स्थान से पहले।',
          },
          'bar-chart': {
            ariaLabelledby:
              'उन तत्वों की id जिनका टेक्स्ट कंपोनेंट को नाम देता है, जैसे कोई शीर्षक, ariaLabel की जगह इस्तेमाल होती हैं।',
            labels: 'श्रेणी अक्ष के साथ श्रेणी लेबल, प्रत्येक मान के लिए एक।',
            series:
              'प्लॉट की जाने वाली सीरीज़, प्रत्येक में एक नाम, प्रति लेबल एक मान और एक वैकल्पिक रंग।',
            orientation: 'वह दिशा जिसमें बार आधार रेखा से फैलते हैं।',
            stacked:
              'प्रत्येक लेबल की सीरीज़ को साथ-साथ समूहित करने के बजाय एक बार में स्टैक करता है।',
            showGrid: 'मान अक्ष के प्रत्येक टिक पर ग्रिड रेखाएं खींचता है।',
            showLegend:
              'जब चार्ट एक से अधिक सीरीज़ प्लॉट करता है तो उसके नीचे एक लीजेंड दिखाता है।',
            showValues:
              'प्रत्येक बार का मान उसके सिरे पर दिखाता है, या स्टैक्ड होने पर प्रत्येक स्टैक का कुल योग।',
            height: 'प्लॉट की ऊंचाई पिक्सेल में; चौड़ाई कंटेनर को भरती है।',
            size: 'अक्ष, लीजेंड और टूलटिप टेक्स्ट का दृश्य आकार।',
            animation:
              'प्रवेश एनिमेशन, जो हर बार डेटा बदलने पर फिर से चलता है: आधार रेखा से बढ़ना, एक के बाद एक लेबल का क्रमिक प्रकट होना, फ़ेड इन, या कोई नहीं।',
            animationDuration: 'प्रवेश एनिमेशन की अवधि मिलीसेकंड में।',
            formatValue:
              'अक्ष, टूलटिप और डेटा तालिका में मानों को फ़ॉर्मेट करता है; डिफ़ॉल्ट रूप से सक्रिय लोकेल के अनुसार समूहित।',
            pointClick:
              'जब किसी बार पर क्लिक किया जाता है, या Enter या Space से चुना जाता है तो ट्रिगर होता है।',
            activePointChange:
              'जब पॉइंटर या कीबोर्ड से हाइलाइट किया गया बार बदलता है तो ट्रिगर होता है, हाइलाइट हटने पर null के साथ।',
            showAxisBreak:
              'सभी धनात्मक मानों वाले ऊर्ध्वाधर चार्ट में, मान अक्ष को शून्य के बजाय सबसे छोटे बार के पास से शुरू करता है और कटाव को विराम चिह्न से दिखाता है।',
            xLabelOrientation:
              'ऊर्ध्वाधर चार्ट के नीचे श्रेणी लेबल कैसे रखे जाते हैं: सीधे, 45 डिग्री पर, 90 डिग्री पर, या ऑटो, जो भीड़ होने पर पहले 45 फिर 90 डिग्री घुमाता है।',
            referenceLines:
              'तय मानों पर प्लॉट के आर-पार डैश वाली रेखाएँ, जैसे कोई लक्ष्य या औसत, हर एक का वैकल्पिक लेबल और रंग; मान अक्ष उन्हें शामिल करने के लिए फैल जाता है।',
          },
          'candlestick-chart': {
            ariaLabelledby:
              'उन तत्वों की id जिनका टेक्स्ट कंपोनेंट को नाम देता है, जैसे कोई शीर्षक, ariaLabel की जगह इस्तेमाल होती हैं।',
            data: 'खींची जाने वाली कैंडल, सबसे पुरानी पहले, हर एक में एक लेबल और उसके ओपन, हाई, लो और क्लोज़ भाव; किसी भाव के बिना कैंडल एक खाली जगह छोड़ती है। वैकल्पिक वॉल्यूम कैंडल के नीचे वॉल्यूम पैन में एक बार खींचता है।',
            visibleXSpan:
              'एक बार में दिखने वाली कैंडल की संख्या; लंबा डेटा अपनी नवीनतम कैंडल पर खुलता है और ट्रैकपैड, Shift + व्हील, ड्रैग या तीर कुंजियों से खिसकता है, और भाव अक्ष तथा वॉल्यूम अक्ष दिख रही कैंडल के अनुसार ढल जाते हैं। ट्रैकपैड पर पिंच या Ctrl + व्हील विंडो को चौड़ा या संकरा करता है।',
            hollow:
              'बढ़ती कैंडल को रूपरेखा के रूप में और गिरती कैंडल को भरकर खींचता है, ताकि दिशा रंग के बिना भी समझ आए।',
            risingColor: 'बढ़ती कैंडल के लिए कोई भी CSS रंग; डिफ़ॉल्ट रूप से सफलता का रंग।',
            fallingColor: 'गिरती कैंडल के लिए कोई भी CSS रंग; डिफ़ॉल्ट रूप से त्रुटि का रंग।',
            showGrid: 'भाव अक्ष और वॉल्यूम अक्ष के प्रत्येक टिक पर ग्रिड रेखाएं खींचता है।',
            showVolume:
              'जब भी किसी कैंडल में वॉल्यूम हो, कैंडल के नीचे अपने अक्ष के साथ वॉल्यूम बार का एक पैन खींचता है; वॉल्यूम हर हाल में टूलटिप और डेटा तालिका में बना रहता है।',
            xLabelOrientation:
              'अवधि लेबल कैसे रखे जाते हैं: सीधे, 45 डिग्री पर, 90 डिग्री पर, या auto, जो भीड़ होने पर उन्हें पहले 45 फिर 90 डिग्री घुमा देता है।',
            referenceLines:
              'तय भावों पर प्लॉट के आर-पार डैश वाली रेखाएँ, जैसे ख़रीद मूल्य या मूविंग एवरेज, हर एक के साथ वैकल्पिक लेबल और रंग; भाव अक्ष उन्हें शामिल करने के लिए फैल जाता है।',
            height: 'प्लॉट की ऊंचाई पिक्सेल में; चौड़ाई कंटेनर को भरती है।',
            size: 'अक्ष और टूलटिप टेक्स्ट का दृश्य आकार।',
            animation:
              'प्रवेश एनिमेशन, जो हर बार डेटा बदलने पर फिर से चलता है: हर कैंडल का अपने ओपन भाव से बढ़ना, एक के बाद एक कैंडल का क्रमिक प्रकट होना, फ़ेड इन, या कोई नहीं।',
            animationDuration: 'प्रवेश एनिमेशन की अवधि मिलीसेकंड में।',
            formatValue:
              'अक्ष, टूलटिप और डेटा तालिका में मानों को फ़ॉर्मेट करता है; डिफ़ॉल्ट रूप से सक्रिय लोकेल के अनुसार समूहित।',
            formatVolume:
              'वॉल्यूम अक्ष, टूलटिप और डेटा तालिका में वॉल्यूम को फ़ॉर्मेट करता है; डिफ़ॉल्ट रूप से सक्रिय लोकेल का संक्षिप्त रूप, जैसे 12 लाख।',
            candleClick:
              'जब किसी कैंडल पर क्लिक किया जाता है, या Enter या Space से चुना जाता है तो ट्रिगर होता है।',
            activeCandleChange:
              'जब हाइलाइट की गई कैंडल पॉइंटर या कीबोर्ड से बदलती है तो ट्रिगर होता है, हाइलाइट हटने पर null के साथ।',
            visibleRangeChange:
              'जब भी विंडो वाला चार्ट खिसकता है, कैंडल में गिनी गई दृश्य सीमा के आरंभ और अंत के साथ ट्रिगर होता है। विंडो ज़ूम होने पर भी ट्रिगर होता है।',
          },
          'waterfall-chart': {
            ariaLabelledby:
              'उन तत्वों की id जिनका टेक्स्ट कंपोनेंट को नाम देता है, जैसे कोई शीर्षक, ariaLabel की जगह इस्तेमाल होती हैं।',
            data: 'खींचे जाने वाले चरण, क्रम में, हर एक में एक लेबल और चालू योग में उससे होने वाली बढ़त या गिरावट; कुल वाला चरण अब तक के चालू योग के साथ आधार रेखा पर खड़ा होता है, या उसे अपने मान पर रीसेट करता है, जैसे शुरुआती शेष। बिना मान वाला बदलाव एक खाली जगह छोड़ता है।',
            risingColor: 'बढ़त के लिए कोई भी CSS रंग; डिफ़ॉल्ट रूप से सफलता का रंग।',
            fallingColor: 'गिरावट के लिए कोई भी CSS रंग; डिफ़ॉल्ट रूप से त्रुटि का रंग।',
            totalColor: 'कुल के लिए कोई भी CSS रंग; डिफ़ॉल्ट रूप से चार्ट पैलेट का पहला रंग।',
            showGrid: 'मान अक्ष के प्रत्येक टिक पर ग्रिड रेखाएं खींचता है।',
            showValues:
              'हर बदलाव को उसके चिह्न के साथ और हर कुल को उसके बार के सिरे के आगे दिखाता है।',
            showConnectors: 'हर बार को अगले बार से उनके बीच के चालू योग पर जोड़ता है।',
            xLabelOrientation:
              'चरण लेबल कैसे रखे जाते हैं: सीधे, 45 डिग्री पर, 90 डिग्री पर, या auto, जो भीड़ होने पर उन्हें पहले 45 फिर 90 डिग्री घुमा देता है।',
            referenceLines:
              'तय मानों पर प्लॉट के आर-पार डैश वाली रेखाएँ, जैसे कोई लक्ष्य या औसत, हर एक का वैकल्पिक लेबल और रंग; मान अक्ष उन्हें शामिल करने के लिए फैल जाता है।',
            height: 'प्लॉट की ऊंचाई पिक्सेल में; चौड़ाई कंटेनर को भरती है।',
            size: 'अक्ष और टूलटिप टेक्स्ट का दृश्य आकार।',
            animation:
              'प्रवेश एनिमेशन, जो हर बार डेटा बदलने पर फिर से चलता है: हर बार का उस स्तर से बढ़ना जहाँ से वह शुरू होता है, एक के बाद एक चरण का क्रमिक प्रकट होना, फ़ेड इन, या कोई नहीं।',
            animationDuration: 'प्रवेश एनिमेशन की अवधि मिलीसेकंड में।',
            formatValue:
              'अक्ष, टूलटिप और डेटा तालिका में मानों को फ़ॉर्मेट करता है; डिफ़ॉल्ट रूप से सक्रिय लोकेल के अनुसार समूहित।',
            stepClick:
              'जब किसी बार पर क्लिक किया जाता है, या Enter या Space से चुना जाता है तो ट्रिगर होता है।',
            activeStepChange:
              'जब हाइलाइट किया गया बार पॉइंटर या कीबोर्ड से बदलता है तो ट्रिगर होता है, हाइलाइट हटने पर null के साथ।',
          },
          heatmap: {
            ariaLabelledby:
              'उन तत्वों की id जिनका टेक्स्ट कंपोनेंट को नाम देता है, जैसे कोई शीर्षक, ariaLabel की जगह इस्तेमाल होती हैं।',
            rows: 'पंक्ति लेबल, ऊपर से नीचे; हर लेबल मानों की एक array का नाम है।',
            columns: 'कॉलम लेबल, बाएं से दाएं; हर लेबल हर पंक्ति के एक मान का नाम है।',
            values:
              'हर पंक्ति के लिए एक array, जिसमें हर कॉलम का एक मान हो; null या अनुपस्थित मान अपनी सेल को खाली छोड़ता है।',
            scale:
              'मान रंग में कैसे बदलते हैं: अनुक्रमिक स्केल में एक रंगत हल्के से गहरे तक, या अपसारी स्केल में तटस्थ मध्य बिंदु से दोनों ओर फैलती दो रंगतें।',
            min: 'स्केल के निचले सिरे का मान; डिफ़ॉल्ट रूप से सबसे छोटा मान। इससे छोटे मान सिरे का रंग लेते हैं।',
            max: 'स्केल के ऊपरी सिरे का मान; डिफ़ॉल्ट रूप से सबसे बड़ा मान। इससे बड़े मान सिरे का रंग लेते हैं।',
            midpoint:
              'अपसारी स्केल के तटस्थ मध्य का मान; स्केल दोनों ओर उतनी दूर तक जाता है जितना दूर वाला सिरा, ताकि बराबर दूरी बराबर गहराई ले।',
            color: 'अनुक्रमिक स्केल के लिए कोई भी CSS रंग; डिफ़ॉल्ट रूप से चार्ट पैलेट का पहला रंग।',
            lowColor:
              'अपसारी स्केल में मध्य बिंदु से नीचे के मानों के लिए कोई भी CSS रंग; डिफ़ॉल्ट रूप से त्रुटि का रंग।',
            highColor:
              'अपसारी स्केल में मध्य बिंदु से ऊपर के मानों के लिए कोई भी CSS रंग; डिफ़ॉल्ट रूप से सफलता का रंग।',
            showValues: 'हर मान को उसकी सेल में दिखाता है, जहां वह समा सके।',
            showLegend: 'ग्रिड के नीचे रंग स्केल को उसके सिरों के मानों के साथ दिखाता है।',
            xLabelOrientation:
              'कॉलम लेबल कैसे रखे जाते हैं: सीधे, 45 डिग्री पर, 90 डिग्री पर, या auto, जो भीड़ होने पर उन्हें पहले 45 फिर 90 डिग्री घुमा देता है।',
            height: 'प्लॉट की ऊंचाई पिक्सेल में; चौड़ाई कंटेनर को भरती है।',
            size: 'लेबल, मान, लीजेंड और टूलटिप टेक्स्ट का दृश्य आकार।',
            animation:
              'प्रवेश एनिमेशन, जो हर बार डेटा बदलने पर फिर से चलता है: सभी सेल एक साथ फ़ेड इन हों, ऊपरी बाएं कोने से क्रम से आएं, या कोई नहीं।',
            animationDuration: 'प्रवेश एनिमेशन की अवधि मिलीसेकंड में।',
            formatValue:
              'सेल, लीजेंड, टूलटिप और डेटा तालिका में मानों को फ़ॉर्मेट करता है; डिफ़ॉल्ट रूप से सक्रिय लोकेल के अनुसार समूहित।',
            cellClick:
              'जब किसी सेल पर क्लिक किया जाता है, या Enter या Space से चुना जाता है तो ट्रिगर होता है।',
            activeCellChange:
              'जब हाइलाइट की गई सेल पॉइंटर या कीबोर्ड से बदलती है तो ट्रिगर होता है, हाइलाइट हटने पर null के साथ।',
          },
          treemap: {
            ariaLabelledby:
              'उन तत्वों की id जिनका टेक्स्ट कंपोनेंट को नाम देता है, जैसे कोई शीर्षक, ariaLabel की जगह इस्तेमाल होती हैं।',
            data: 'बनाए जाने वाले आइटम, हर एक के साथ एक लेबल और उसकी टाइल का आकार तय करने वाला मान, साथ में वैकल्पिक बदलाव और रंग; जिस आइटम का मान धनात्मक न हो, उसकी कोई टाइल नहीं बनती।',
            color: 'सभी टाइलों के लिए कोई भी CSS रंग; डिफ़ॉल्ट रूप से चार्ट पैलेट का पहला रंग।',
            colorByChange:
              'इसके बजाय हर टाइल को उसके बदलाव के अनुसार रंगता है: बढ़त और गिरावट धनात्मक और ऋणात्मक टोन लेती हैं, बदलाव जितना बड़ा उतना गहरा, और बिना बदलाव वाली टाइल तटस्थ रहती है।',
            changeRange:
              'बदलाव का वह आकार जिस पर टाइल अपना पूरा रंग लेती है; डिफ़ॉल्ट रूप से सबसे बड़ा बदलाव।',
            risingColor: 'बढ़त के लिए कोई भी CSS रंग; डिफ़ॉल्ट रूप से सफलता का रंग।',
            fallingColor: 'गिरावट के लिए कोई भी CSS रंग; डिफ़ॉल्ट रूप से त्रुटि का रंग।',
            showValues:
              'हर टाइल का मान, या बदलाव के अनुसार रंगने पर उसका बदलाव, उसके लेबल के नीचे दिखाता है, जहां वह समा सके।',
            height: 'प्लॉट की ऊंचाई पिक्सेल में; चौड़ाई कंटेनर को भरती है।',
            size: 'लेबल, मान और टूलटिप टेक्स्ट का दृश्य आकार।',
            animation:
              'प्रवेश एनिमेशन, जो हर बार डेटा बदलने पर फिर से चलता है: हर टाइल अपने केंद्र से बढ़े, फ़ेड इन हो, या कोई नहीं।',
            animationDuration: 'प्रवेश एनिमेशन की अवधि मिलीसेकंड में।',
            formatValue:
              'टाइलों, टूलटिप और डेटा तालिका में मानों को फ़ॉर्मेट करता है; डिफ़ॉल्ट रूप से सक्रिय लोकेल के अनुसार समूहित।',
            formatChange:
              'बदलावों को फ़ॉर्मेट करता है, जिन्हें धनात्मक होने पर धन चिह्न मिलता है; डिफ़ॉल्ट रूप से formatValue।',
            tileClick:
              'जब किसी टाइल पर क्लिक किया जाता है, या Enter या Space से चुना जाता है तो ट्रिगर होता है।',
            activeTileChange:
              'जब हाइलाइट की गई टाइल पॉइंटर या कीबोर्ड से बदलती है तो ट्रिगर होता है, हाइलाइट हटने पर null के साथ।',
          },
          'scatter-chart': {
            ariaLabelledby:
              'उन तत्वों की id जिनका टेक्स्ट कंपोनेंट को नाम देता है, जैसे कोई शीर्षक, ariaLabel की जगह इस्तेमाल होती हैं।',
            series:
              'प्लॉट की जाने वाली शृंखलाएँ, हर एक का नाम, वैकल्पिक रंग और उसके बिंदु: एक x और एक y मान, पगडंडी जैसा वैकल्पिक लेबल, और वैकल्पिक आकार जो बिंदु को बबल बना देता है। जिस बिंदु में सीमित x या y न हो, उसे छोड़ दिया जाता है।',
            xTitle:
              'क्षैतिज अक्ष का नाम, जैसे दूरी; उसके नीचे छपता है और हर बिंदु के साथ पढ़ा जाता है।',
            yTitle:
              'ऊर्ध्वाधर अक्ष का नाम, जैसे चढ़ाई; उसके बगल में छपता है और हर बिंदु के साथ पढ़ा जाता है।',
            sizeTitle:
              'बबल के आकार का नाम, जैसे अवधि; टूलटिप में दिखता है और हर बिंदु के साथ पढ़ा जाता है।',
            maxBubbleRadius:
              'सबसे बड़े बबल की त्रिज्या पिक्सेल में; बाकी बबल क्षेत्रफल के अनुपात में छोटे होते हैं।',
            showGrid: 'दोनों अक्षों के प्रत्येक टिक पर ग्रिड रेखाएं खींचता है।',
            showLegend:
              'जब चार्ट एक से अधिक सीरीज़ प्लॉट करता है तो उसके नीचे एक लीजेंड दिखाता है।',
            referenceLines:
              'तय y मानों पर प्लॉट के आर-पार डैश वाली रेखाएँ, जैसे कोई लक्ष्य चढ़ाई, हर एक का वैकल्पिक लेबल और रंग; ऊर्ध्वाधर अक्ष उन्हें शामिल करने के लिए फैल जाता है।',
            xReferenceLines:
              'तय x मानों पर प्लॉट में ऊपर की ओर डैश वाली रेखाएँ, जैसे कोई दूरी सीमा, हर एक का वैकल्पिक लेबल और रंग; क्षैतिज अक्ष उन्हें शामिल करने के लिए फैल जाता है।',
            height: 'प्लॉट की ऊंचाई पिक्सेल में; चौड़ाई कंटेनर को भरती है।',
            size: 'अक्ष, लीजेंड और टूलटिप टेक्स्ट का दृश्य आकार।',
            animation:
              'प्रवेश एनिमेशन, जो हर बार डेटा बदलने पर फिर से चलता है: हर बिंदु बाएँ से दाएँ क्रम में अपने केंद्र से उभरे, फ़ेड इन हो, या कोई नहीं।',
            animationDuration: 'प्रवेश एनिमेशन की अवधि मिलीसेकंड में।',
            formatX:
              'अक्ष, टूलटिप और डेटा तालिका में x मानों को फ़ॉर्मेट करता है; डिफ़ॉल्ट रूप से सक्रिय लोकेल के अनुसार समूहित।',
            formatY:
              'अक्ष, टूलटिप और डेटा तालिका में y मानों को फ़ॉर्मेट करता है; डिफ़ॉल्ट रूप से सक्रिय लोकेल के अनुसार समूहित।',
            formatSize:
              'टूलटिप और डेटा तालिका में बबल के आकारों को फ़ॉर्मेट करता है; डिफ़ॉल्ट रूप से सक्रिय लोकेल के अनुसार समूहित।',
            pointClick:
              'जब किसी बिंदु पर क्लिक किया जाता है, या Enter या Space से चुना जाता है तो ट्रिगर होता है।',
            activePointChange:
              'जब पॉइंटर या कीबोर्ड से हाइलाइट किया गया बिंदु बदलता है तो ट्रिगर होता है, हाइलाइट हटने पर null के साथ।',
          },
          'line-chart': {
            stacked:
              'हर सीरीज़ को पिछली सीरीज़ के ऊपर भरे हुए क्षेत्र के रूप में रखता है, ताकि ढेर की ऊंचाई उनका योग हो।',
            ariaLabelledby:
              'उन तत्वों की id जिनका टेक्स्ट कंपोनेंट को नाम देता है, जैसे कोई शीर्षक, ariaLabel की जगह इस्तेमाल होती हैं।',
            labels:
              'हर बिंदु का नाम, प्रत्येक मान के लिए एक, जो उसके टूलटिप और डेटा तालिका की पंक्ति का शीर्षक बनता है; xTicks सेट न होने पर x-अक्ष को भी लेबल करता है।',
            series:
              'प्लॉट की जाने वाली सीरीज़, प्रत्येक में एक नाम, प्रति लेबल एक मान (null एक अंतराल छोड़ता है) और एक वैकल्पिक रंग।',
            xValues:
              'x-अक्ष पर हर बिंदु की स्थिति, बढ़ते क्रम में प्रत्येक मान के लिए एक, ताकि बिंदु अनुपात में दूर रहें; सेट न होने पर बिंदु इंडेक्स के अनुसार समान दूरी पर रहते हैं।',
            xTicks:
              'x-अक्ष पर हर बिंदु के लेबल की जगह बनाए गए लेबल वाले चिह्न, हर एक x-पैमाने पर अपने मान पर; इनका किसी बिंदु से मेल खाना ज़रूरी नहीं। बिंदुओं से बाहर पड़ने वाले निशानों को शामिल करने के लिए अक्ष फैल जाता है।',
            showAxisBreak:
              'शून्य तक न पहुँचने वाले y-अक्ष के निचले सिरे को विराम चिह्न से चिह्नित करता है।',
            xLabelOrientation:
              'x-अक्ष के लेबल कैसे रखे जाते हैं: सीधे, 45 डिग्री पर, 90 डिग्री पर, या ऑटो, जो जगह रहने तक उन्हें सीधा रखता है और भीड़ होने पर पहले 45 फिर 90 डिग्री घुमाता है।',
            visibleXSpan:
              'एक बार में दिखने वाली x सीमा की चौड़ाई, xValues (या इंडेक्स) की इकाइयों में; लंबा डेटा अपने नवीनतम हिस्से पर खुलता है और ट्रैकपैड, Shift + व्हील, ड्रैग या तीर कुंजियों से खिसकता है, और y-अक्ष दिख रहे बिंदुओं के अनुसार ढल जाता है। ट्रैकपैड पर पिंच या Ctrl + व्हील विंडो को चौड़ा या संकरा करता है।',
            curve: 'बिंदुओं के बीच रेखा कैसे मुड़ती है।',
            showArea: 'प्रत्येक रेखा के नीचे के क्षेत्र को उसके रंग की हल्की छटा से भरता है।',
            showPoints: 'प्रत्येक मान को एक बिंदु से चिह्नित करता है।',
            connectGaps:
              'प्रत्येक रेखा को उसके लुप्त मानों पर तोड़ने के बजाय उनके पार जारी रखता है, ताकि अलग-अलग बिंदुओं पर मापी गई श्रृंखलाएँ एक-एक रेखा बनी रहें।',
            showGrid: 'y-अक्ष के प्रत्येक टिक पर क्षैतिज ग्रिड रेखाएं खींचता है।',
            showLegend:
              'जब चार्ट एक से अधिक सीरीज़ प्लॉट करता है तो उसके नीचे एक लीजेंड दिखाता है।',
            yMin: 'y-अक्ष की निचली सीमा; सेट न होने पर डेटा से निकाली जाती है।',
            yMax: 'y-अक्ष की ऊपरी सीमा; सेट न होने पर डेटा से निकाली जाती है।',
            maxYStep:
              'y-अक्ष के चिह्नों के बीच अधिकतम अंतर; बड़ी सीमा में अंतर बढ़ने के बजाय और चिह्न जुड़ते हैं।',
            height: 'प्लॉट की ऊंचाई पिक्सेल में; चौड़ाई कंटेनर को भरती है।',
            size: 'अक्ष, लीजेंड और टूलटिप टेक्स्ट का दृश्य आकार।',
            animation:
              'प्रवेश एनिमेशन, जो हर बार डेटा बदलने पर फिर से चलता है: प्रत्येक रेखा खींचना, बाएँ से दाएँ प्रकट करना, फ़ेड इन, आधार रेखा से ऊपर उठना, या कोई नहीं।',
            animationDuration: 'प्रवेश एनिमेशन की अवधि मिलीसेकंड में।',
            formatValue:
              'अक्ष, टूलटिप और डेटा तालिका में मानों को फ़ॉर्मेट करता है; डिफ़ॉल्ट रूप से सक्रिय लोकेल के अनुसार समूहित।',
            pointClick:
              'जब किसी बिंदु पर क्लिक किया जाता है, या Enter या Space से चुना जाता है तो ट्रिगर होता है।',
            activePointChange:
              'जब पॉइंटर या कीबोर्ड से हाइलाइट किया गया बिंदु बदलता है तो ट्रिगर होता है, हाइलाइट हटने पर null के साथ।',
            visibleRangeChange:
              'जब भी विंडो वाला चार्ट खिसकता है, दिख रही x सीमा के आरंभ और अंत के साथ ट्रिगर होता है। विंडो ज़ूम होने पर भी ट्रिगर होता है।',
            referenceLines:
              'तय मानों पर प्लॉट के आर-पार डैश वाली रेखाएँ, जैसे कोई लक्ष्य या औसत, हर एक का वैकल्पिक लेबल और रंग; y-अक्ष उन्हें शामिल करने के लिए फैल जाता है, जब तक yMin या yMax उन्हें काट न दें।',
          },
          'pie-chart': {
            ariaLabelledby:
              'उन तत्वों की id जिनका टेक्स्ट कंपोनेंट को नाम देता है, जैसे कोई शीर्षक, ariaLabel की जगह इस्तेमाल होती हैं।',
            data: 'बारह बजे की स्थिति से दक्षिणावर्त खींचे जाने वाले स्लाइस, प्रत्येक में एक लेबल, एक मान और एक वैकल्पिक रंग।',
            variant: 'एक ठोस पाई, या खाली केंद्र वाली एक रिंग।',
            showLegend: 'चार्ट के नीचे सभी स्लाइस का एक लीजेंड दिखाता है।',
            showPercentages: 'प्रत्येक स्लाइस की लीजेंड प्रविष्टि में कुल में उसका हिस्सा जोड़ता है।',
            height:
              'चार्ट का सबसे बड़ा व्यास पिक्सेल में; संकरे कंटेनर में फ़िट होने के लिए यह सिकुड़ जाता है।',
            size: 'लीजेंड और टूलटिप टेक्स्ट का दृश्य आकार।',
            animation:
              'प्रवेश एनिमेशन, जो हर बार डेटा बदलने पर फिर से चलता है: दक्षिणावर्त स्वीप, केंद्र से बढ़ना, फ़ेड इन, या कोई नहीं।',
            animationDuration: 'प्रवेश एनिमेशन की अवधि मिलीसेकंड में।',
            formatValue:
              'टूलटिप और डेटा तालिका में मानों को फ़ॉर्मेट करता है; डिफ़ॉल्ट रूप से सक्रिय लोकेल के अनुसार समूहित।',
            sliceClick:
              'जब किसी स्लाइस पर क्लिक किया जाता है, या Enter या Space से चुना जाता है तो ट्रिगर होता है।',
            activeSliceChange:
              'जब पॉइंटर या कीबोर्ड से हाइलाइट किया गया स्लाइस बदलता है तो ट्रिगर होता है, हाइलाइट हटने पर null के साथ।',
            showTotal: 'रिंग के बीच में सभी स्लाइस का कुल दिखाता है।',
            totalLabel: 'रिंग के कुल के नीचे का कैप्शन; डिफ़ॉल्ट रूप से सक्रिय भाषा में "कुल"।',
          },
          sparkline: {
            ariaLabelledby:
              'उन तत्वों की id जिनका टेक्स्ट कंपोनेंट को नाम देता है, जैसे कोई शीर्षक, ariaLabel की जगह इस्तेमाल होती हैं।',
            data: 'प्लॉट किए जाने वाले मान, सबसे पुराने पहले; null एक खाली जगह छोड़ता है।',
            variant: 'मानों को रेखा, भरे हुए क्षेत्र के ऊपर रेखा, या बार के रूप में बनाता है।',
            curve: 'रेखा या क्षेत्र मानों के बीच कैसे मुड़ता है: सीधा, स्मूद, या सीढ़ीनुमा।',
            markers:
              'अलग से दिखाए जाने वाले मान: सबसे नया, सबसे नया और साथ में सबसे ऊँचा और सबसे नीचा, सभी मान, या कोई नहीं। रेखा या क्षेत्र उन्हें बिंदु से चिह्नित करता है; बार में बाकी बार फीके हो जाते हैं।',
            color: 'कोई भी CSS रंग; डिफ़ॉल्ट रूप से चार्ट पैलेट का पहला रंग।',
            startAtZero:
              'रेखा या क्षेत्र का स्केल शून्य से शुरू करता है, ताकि ऊँचाई हर मान का असली आकार दिखाए, न कि उनके उतार-चढ़ाव का क़रीबी दृश्य। बार हमेशा शून्य से शुरू होते हैं।',
            showTooltip:
              'पॉइंटर के नीचे का मान टूलटिप में दिखाता है, होवर करने पर या उँगली सरकाते समय।',
            height: 'पिक्सेल में ऊँचाई; चौड़ाई कंटेनर को भरती है।',
            animation:
              'प्रवेश एनिमेशन, जो डेटा बदलने पर हर बार फिर से चलता है: रेखा खींचना या बार बढ़ाना, धीरे से दिखना, या कोई नहीं।',
            animationDuration: 'प्रवेश एनिमेशन की अवधि मिलीसेकंड में।',
            formatValue:
              'टूलटिप के मानों और सहायक तकनीक को पढ़कर सुनाए जाने वाले मानों को फ़ॉर्मेट करता है; डिफ़ॉल्ट रूप से सक्रिय भाषा के अनुसार समूहित।',
          },
          stat: {
            label: 'आंकड़े का नाम, उसके ऊपर दिखाया जाता है।',
            value: 'वर्तमान अवधि का आंकड़ा।',
            previousValue: 'पिछली अवधि का आंकड़ा; उसकी तुलना में बदलाव मान के नीचे दिखता है।',
            changeFormat:
              'बदलाव को पिछले मान के प्रतिशत या अंतर के रूप में दिखाता है; शून्य से हुआ बदलाव हमेशा अंतर के रूप में दिखता है।',
            invertTone:
              'बढ़त को बुरा और गिरावट को अच्छा मानता है, जैसे लागत के लिए, और सकारात्मक व नकारात्मक टोन को आपस में बदल देता है।',
            caption: 'बदलाव के बाद का टेक्स्ट, जैसे "पिछले महीने की तुलना में"।',
            sparkline:
              'आंकड़े के नीचे स्पार्कलाइन के मान, सबसे पुराने पहले; null एक खाली जगह छोड़ता है।',
            sparklineVariant:
              'स्पार्कलाइन को रेखा, भरे हुए क्षेत्र के ऊपर रेखा, या बार के रूप में बनाता है।',
            variant:
              'बॉर्डर वाली टाइल, हल्की भराई, या कोई सतह नहीं, ताकि इसे कार्ड के भीतर रखा जा सके।',
            size: 'टेक्स्ट, अंतराल और स्पार्कलाइन का दृश्य आकार।',
            formatValue:
              'मान, निरपेक्ष बदलाव और स्पार्कलाइन के मानों को फ़ॉर्मेट करता है; डिफ़ॉल्ट रूप से सक्रिय भाषा के अनुसार समूहित।',
          },
          gauge: {
            ariaLabelledby:
              'उन तत्वों की id जिनका टेक्स्ट कंपोनेंट को नाम देता है, जैसे कोई शीर्षक, ariaLabel की जगह इस्तेमाल होती हैं।',
            value:
              'दिखाया जाने वाला मान; पैमाने से बाहर का मान चाप को निकटतम छोर तक भर देता है।',
            min: 'पैमाने की शुरुआत, चाप के बाएँ छोर पर।',
            max: 'पैमाने का अंत, चाप के दाएँ छोर पर।',
            bands:
              'चाप के चारों ओर एक वलय में बने पैमाने के हिस्से, हर एक की शुरुआत, अंत, और वैकल्पिक लेबल व रंग के साथ; दो बैंड की सीमा पर का मान बाद वाले बैंड में आता है।',
            caption: 'मान के नीचे का टेक्स्ट; डिफ़ॉल्ट रूप से उस बैंड का लेबल जिसमें मान आता है।',
            color:
              'चाप के लिए कोई भी CSS रंग; डिफ़ॉल्ट रूप से उस बैंड का रंग जिसमें मान आता है, या चार्ट पैलेट का पहला रंग।',
            showLimits: 'चाप के छोरों के नीचे न्यूनतम और अधिकतम दिखाता है।',
            width: 'गेज की अधिकतम चौड़ाई पिक्सेल में; संकरे कंटेनर में यह सिकुड़ जाती है।',
            size: 'कैप्शन और सीमा टेक्स्ट का दृश्य आकार।',
            animation:
              'प्रवेश एनिमेशन, जो एनिमेशन सेटिंग बदलने पर दोबारा चलता है: चाप को मान तक भरना, धीरे-धीरे उभरना, या कोई नहीं। दोनों चाप को हर नए मान तक सहजता से ले भी जाते हैं।',
            animationDuration: 'प्रवेश एनिमेशन और नए मान तक जाने की अवधि, मिलीसेकंड में।',
            formatValue:
              'मान, सीमाओं और पढ़कर सुनाए जाने वाले मानों को फ़ॉर्मेट करता है; डिफ़ॉल्ट रूप से सक्रिय भाषा के अनुसार समूहित।',
          },
          timeline: {
            items: 'प्रदर्शित करने के लिए घटनाएँ, क्रम में।',
            orientation: 'वह दिशा जिसमें टाइमलाइन चलती है।',
            align:
              'रेखा के सापेक्ष सामग्री का स्थान; alternate केवल ऊर्ध्वाधर टाइमलाइन पर लागू होता है।',
            size: 'टाइमलाइन का दृश्य आकार।',
          },
          toast: {
            size: 'स्टैक के प्रत्येक टोस्ट पर लागू दृश्य आकार।',
            position: 'व्यूपोर्ट का कोना या किनारा जिससे टोस्ट स्टैक पिन किया गया है।',
            dismissible: 'प्रत्येक टोस्ट पर एक खारिज बटन दिखाएं।',
            'ToastService.show':
              'एक टोस्ट दिखाता है और उसकी id लौटाता है। इसका संदेश और शीर्षक सादा स्ट्रिंग या ज़ोर वाले खंड लेते हैं। कार्रवाई एक बटन जोड़ती है जो टोस्ट को बंद भी करता है।',
            'ToastService.success': 'सफलता टोस्ट दिखाता है और उसकी id लौटाता है।',
            'ToastService.error': 'त्रुटि टोस्ट दिखाता है और उसकी id लौटाता है।',
            'ToastService.warning': 'चेतावनी टोस्ट दिखाता है और उसकी id लौटाता है।',
            'ToastService.info': 'सूचना टोस्ट दिखाता है और उसकी id लौटाता है।',
            'ToastService.dismiss':
              'दी गई id वाला टोस्ट हटाता है, यदि वह अब भी दिख रहा हो।',
            'ToastService.clear': 'इस समय दिख रहे सभी टोस्ट हटाता है।',
            'ToastService.pause':
              'स्वतः बंद होने की सभी उलटी गिनतियाँ रोकता है और हर टोस्ट का बचा समय बनाए रखता है।',
            'ToastService.resume': 'pause द्वारा रोकी गई उलटी गिनतियाँ फिर से शुरू करता है।',
          },
          input: {
            ariaLabelledby:
              'उन तत्वों की id जिनका टेक्स्ट फ़ील्ड को नाम देता है, जैसे कंपोनेंट के बाहर का लेबल, नेटिव aria-labelledby विशेषता को भेजी जाती हैं।',
            changed: 'जब भी मान बदलता है तो नए मान के साथ ट्रिगर होता है।',
            spellcheck:
              'नेटिव spellcheck विशेषता का मान, सेट न होने पर ब्राउज़र का डिफ़ॉल्ट लागू रहता है।',
            keepIcon:
              'फ़ील्ड में मान होने पर भी अग्रणी आइकन दिखाए रखता है; false होने पर आइकन केवल प्लेसहोल्डर के साथ दिखता है।',
            role: 'नेटिव इनपुट पर लागू ARIA भूमिका, जैसे typeahead होस्ट के लिए combobox।',
            ariaExpanded: 'नियंत्रित पॉपअप की विस्तारित स्थिति, aria-expanded के रूप में अग्रेषित।',
            ariaControls:
              'उस पॉपअप तत्व की id जिसे इनपुट नियंत्रित करता है, aria-controls के रूप में अग्रेषित।',
            ariaActivedescendant:
              'नियंत्रित पॉपअप में सक्रिय विकल्प की id, aria-activedescendant के रूप में अग्रेषित।',
            ariaAutocomplete:
              'स्वतः पूर्णता व्यवहार का संकेत, aria-autocomplete के रूप में अग्रेषित।',
            labelIcon: 'वैकल्पिक आइकन कॉम्पोनेंट जो लेबल टेक्स्ट से पहले दिखाया जाता है।',
            label: 'फ़ील्ड के ऊपर रेंडर किया गया टेक्स्ट लेबल।',
            type: 'नेटिव इनपुट प्रकार (password एक अंतर्निहित दिखाएं/छिपाएं टॉगल जोड़ता है)।',
            placeholder: 'फ़ील्ड खाली होने पर दिखाया गया प्लेसहोल्डर।',
            typedPlaceholder:
              'संकेत जो खाली फ़ील्ड में झपकते कर्सर के साथ एक-एक अक्षर टाइप होते हैं और लूप में एक के बाद एक बदलते हैं; कम गति में वे पूरे के पूरे बदलते हैं। सेट होने पर placeholder की जगह लेता है।',
            size: 'फ़ील्ड का दृश्य आकार।',
            hint: 'फ़ील्ड के नीचे दिखाया गया सहायक टेक्स्ट, त्रुटि दिखने पर छिपा रहता है।',
            errorMsg:
              'फ़ील्ड के नीचे दिखाया गया त्रुटि संदेश, संकेत को बदलता है और फ़ील्ड को अमान्य चिह्नित करता है।',
            disabled: 'फ़ील्ड को अक्षम करता है।',
            readonly: 'फ़ील्ड को केवल-पढ़ने योग्य रेंडर करता है।',
            required: 'फ़ील्ड को आवश्यक के रूप में चिह्नित करता है।',
            optional:
              'लेबल के बाद एक हल्का "(वैकल्पिक)" नोट जोड़ता है, जब तक कि required भी सेट न हो।',
            autocomplete: 'नेटिव autocomplete विशेषता के लिए मान।',
            list: 'नेटिव सुझावों को जोड़ने के लिए किसी <datalist> की id।',
            autofocus: 'पहली बार रेंडर होने के बाद फ़ील्ड को एक बार फ़ोकस करता है।',
            showPasswordToggle: 'पासवर्ड इनपुट के लिए प्रकट टॉगल दिखाता है।',
            clearable: 'फ़ील्ड में मान होने पर एक साफ़ करें बटन दिखाता है।',
            id: 'नेटिव इनपुट और लेबल for पर लागू id, छोड़े जाने पर स्वतः-उत्पन्न।',
            value: 'वर्तमान फ़ील्ड मान, [(value)] के माध्यम से दो-तरफ़ा बाइंड करने योग्य।',
            blurred: 'जब फ़ील्ड फ़ोकस खोता है तो ट्रिगर होता है।',
            focused: 'जब फ़ील्ड फ़ोकस प्राप्त करता है तो ट्रिगर होता है।',
            clear: 'वर्तमान मान को साफ़ करता है और फ़ील्ड पर फ़ोकस बहाल करता है।',
            focus: 'अंतर्निहित नेटिव फ़ील्ड पर कीबोर्ड फ़ोकस ले जाता है।',
            togglePasswordVisibility:
              'type="password" इनपुट के लिए पासवर्ड प्रकट स्थिति को टॉगल करता है।',
            icon: 'टेक्स्ट से पहले रेंडर किया गया अग्रणी आइकन कंपोनेंट।',
            maxLength: 'इनपुट द्वारा स्वीकार किए जाने वाले अक्षरों की अधिकतम संख्या।',
            minLength: 'अक्षरों की न्यूनतम संख्या, नेटिव minlength विशेषता के रूप में पास की गई।',
          },
          'number-input': {
            allowNegative:
              'क्या ऋणात्मक मान की अनुमति है; false होने पर मान की न्यूनतम सीमा 0 है।',
            ariaLabelledby:
              'उन तत्वों की id जिनका टेक्स्ट फ़ील्ड को नाम देता है, जैसे कंपोनेंट के बाहर का लेबल, नेटिव aria-labelledby विशेषता को भेजी जाती हैं।',
            labelIcon: 'वैकल्पिक आइकन कॉम्पोनेंट जो लेबल टेक्स्ट से पहले दिखाया जाता है।',
            label: 'फ़ील्ड के ऊपर रेंडर किया गया टेक्स्ट लेबल।',
            placeholder: 'फ़ील्ड खाली होने पर दिखाया गया प्लेसहोल्डर।',
            size: 'फ़ील्ड का दृश्य आकार।',
            hint: 'फ़ील्ड के नीचे दिखाया गया सहायक टेक्स्ट, त्रुटि दिखने पर छिपा रहता है।',
            errorMsg:
              'फ़ील्ड के नीचे दिखाया गया त्रुटि संदेश, संकेत को बदलता है और फ़ील्ड को अमान्य चिह्नित करता है।',
            disabled: 'फ़ील्ड को अक्षम करता है।',
            readonly: 'फ़ील्ड को केवल-पढ़ने योग्य रेंडर करता है।',
            required: 'फ़ील्ड को आवश्यक के रूप में चिह्नित करता है।',
            optional:
              'लेबल के बाद एक हल्का "(वैकल्पिक)" नोट जोड़ता है, जब तक कि required भी सेट न हो।',
            min: 'न्यूनतम मान; टाइप किए गए मान फ़ोकस हटने पर इस तक सीमित कर दिए जाते हैं।',
            max: 'अधिकतम मान; टाइप किए गए मान फ़ोकस हटने पर इस तक सीमित कर दिए जाते हैं।',
            step: 'तीर कुंजियों से हर चरण में जुड़ने या घटने वाली मात्रा।',
            decimals:
              'दशमलव स्थानों की निश्चित संख्या, जैसे 4.50 के लिए 2; टाइप किए गए मान फ़ोकस हटने पर इसी तक पूर्णांकित किए जाते हैं।',
            maxDigits:
              'सीमित करता है कि फ़ील्ड कितने वर्ण स्वीकार करता है और वह कितना चौड़ा दिखता है; निर्दिष्ट न होने पर छह वर्ण।',
            id: 'नेटिव इनपुट और लेबल for पर लागू id, छोड़े जाने पर स्वतः-उत्पन्न।',
            value:
              'वर्तमान फ़ील्ड मान; खाली होने पर null, [(value)] के माध्यम से दो-तरफ़ा बाइंड करने योग्य।',
            changed: 'जब भी मान बदलता है तो नए मान के साथ ट्रिगर होता है।',
            focused: 'जब फ़ील्ड फ़ोकस प्राप्त करता है तो ट्रिगर होता है।',
            blurred: 'जब फ़ील्ड फ़ोकस खोता है तो ट्रिगर होता है।',
            focus: 'अंतर्निहित नेटिव फ़ील्ड पर कीबोर्ड फ़ोकस ले जाता है।',
          },
          accordion: {
            size: 'अकॉर्डियन का दृश्य आकार; प्रत्येक आइटम इसे इनहेरिट करता है।',
            multi: 'कई आइटम को एक साथ विस्तारित रहने की अनुमति देता है।',
            headingLevel:
              'प्रत्येक आइटम हेडर पर लागू शीर्षक स्तर (1-6), ताकि अकॉर्डियन पृष्ठ की रूपरेखा में फ़िट हो।',
            highlightExpanded:
              'खुले आइटम के हेडर को हल्का रंग देता है और उसके लेबल, आइकन और शेवरॉन को ब्रांड रंग में दिखाता है, ताकि वह बंद आइटम से अलग दिखे।',
            expandedValues:
              'खुले आइटम के मान, [(expandedValues)] के माध्यम से दो-तरफ़ा बाइंड करने योग्य; इसे सेट करने से आइटम शुरू से खुले रहते हैं। multi के बिना, दस्तावेज़ क्रम में केवल पहला खुला रहता है।',
          },
          alert: {
            dismissible: 'एक बंद बटन दिखाता है जो उपयोगकर्ता को अलर्ट खारिज करने देता है।',
            variant: 'सिमेंटिक रंग योजना जो अलर्ट के आइकन और पैलेट को चलाती है।',
            visible:
              'क्या अलर्ट दिखाया गया है, [(visible)] के माध्यम से दो-तरफ़ा बाइंड करने योग्य।',
            dismissed: 'जब उपयोगकर्ता बंद बटन के माध्यम से अलर्ट खारिज करता है तो ट्रिगर होता है।',
            dismiss: 'अलर्ट को छिपाता है और dismissed इवेंट उत्सर्जित करता है।',
            size: 'टेक्स्ट, आइकन और गैप को एक साथ स्केल करता है।',
            icon: 'किसी भी आइकन कंपोनेंट के साथ वेरिएंट के डिफ़ॉल्ट स्थिति आइकन को ओवरराइड करता है।',
            live: 'सहायक तकनीकें अलर्ट की घोषणा कैसे करती हैं: auto error और warning के लिए बीच में टोकता है और बाकी के लिए अपनी बारी का इंतज़ार करता है, assertive या polite इनमें से एक को हर वेरिएंट पर लागू करता है, और off कुछ भी घोषित नहीं करता, स्थिर पेज टेक्स्ट के लिए।',
          },
          avatar: {
            src: 'प्रदर्शित करने के लिए छवि URL; आद्याक्षरों पर, फिर एक सामान्य उपयोगकर्ता आइकन पर फ़ॉलबैक करता है।',
            alt: 'अवतार छवि के लिए वैकल्पिक टेक्स्ट।',
            initials: 'जब कोई छवि स्रोत प्रदान नहीं किया गया हो तो दिखाए गए आद्याक्षर।',
            size: 'अवतार के लिए व्यास प्रीसेट।',
            shape: 'अवतार की रूपरेखा: गोल या गोल-वर्ग।',
          },
          badge: {
            variant: 'बैज की सिमेंटिक रंग योजना।',
            size: 'बैज का दृश्य आकार।',
            shape:
              'बैज का बाहरी आकार (pill सामग्री से लिपटता है, pin एकल अक्षरों के लिए एक वृत्त के रूप में रेंडर होता है)।',
            uppercase: 'सामग्री को पूरी तरह अपरकेस अक्षरों में दिखाता है।',
          },
          button: {
            variant: 'बटन की दृश्य शैली, उसके रंग और जोर को चलाती है।',
            size: 'बटन का दृश्य आकार।',
            type: 'अंतर्निहित button एलिमेंट पर लागू नेटिव type विशेषता।',
            disabled: 'बटन को अक्षम करता है और क्लिक इवेंट को दबाता है।',
            loading: 'रेंडर की गई चौड़ाई को बनाए रखते हुए लेबल को एक स्पिनर से बदलता है।',
            fullWidth: 'बटन को उसके कंटेनर की चौड़ाई भरने के लिए खींचता है।',
            align:
              'सामग्री से चौड़े बटन (जैसे पूरी चौड़ाई वाले बटन) के भीतर सामग्री को संरेखित करता है। आरंभ और अंत टेक्स्ट की दिशा का पालन करते हैं।',
            uppercase: 'लेबल को पूरी तरह अपरकेस अक्षरों में दिखाता है।',
            ariaLabel: 'बटन के लिए सुलभ लेबल जब उसकी सामग्री पर्याप्त वर्णनात्मक नहीं होती।',
            ariaCurrent:
              'नेटिव aria-current विशेषता के लिए मान, बटन को एक सेट में वर्तमान आइटम के रूप में चिह्नित करता है।',
            clicked:
              'जब बटन सक्रिय होता है तो ट्रिगर होता है, अक्षम या लोडिंग के दौरान दबा रहता है।',
            icon: 'लेबल के बाईं ओर रेंडर किया गया वैकल्पिक आइकन कंपोनेंट।',
            ariaLabelledby:
              'उन तत्वों की id जिनका टेक्स्ट बटन को नाम देता है, नेटिव aria-labelledby विशेषता को भेजी जाती हैं।',
            ariaDescribedby:
              'उन तत्वों की id जो बटन का वर्णन करते हैं, जैसे संकेत, नेटिव aria-describedby विशेषता को भेजी जाती हैं।',
            ariaExpanded:
              'बटन जिस सामग्री को दिखाता और छिपाता है वह खुली है या नहीं, जो मूल aria-expanded विशेषता को भेजा जाता है।',
            ariaControls:
              'उस एलिमेंट की id जिसे बटन दिखाता, छिपाता या किसी और तरह नियंत्रित करता है, जो मूल aria-controls विशेषता को भेजी जाती है।',
            focus: 'अंतर्निहित नेटिव बटन पर कीबोर्ड फ़ोकस ले जाता है।',
          },
          'button-link': {
            variant: 'लिंक की दृश्य शैली, उसके रंग और जोर को चलाती है।',
            size: 'लिंक का दृश्य आकार।',
            disabled:
              'aria-disabled से लिंक को अनुपलब्ध चिह्नित करता है, उसे टैब क्रम से हटाता है और नेविगेशन रोकता है।',
            fullWidth: 'लिंक को उसके कंटेनर की चौड़ाई भरने के लिए खींचता है।',
            align:
              'सामग्री से चौड़े लिंक (जैसे पूरी चौड़ाई वाले लिंक) के भीतर सामग्री को संरेखित करता है। आरंभ और अंत टेक्स्ट की दिशा का पालन करते हैं।',
            uppercase: 'लेबल को पूरी तरह अपरकेस अक्षरों में दिखाता है।',
            icon: 'लेबल से पहले रेंडर किया गया वैकल्पिक आइकन कंपोनेंट।',
          },
          card: {
            variant: 'कार्ड सरफ़ेस की दृश्य शैली।',
            padding: 'कार्ड के सामग्री क्षेत्र पर लागू पैडिंग प्रीसेट।',
            headerAlign: 'हेडर सामग्री का क्षैतिज संरेखण।',
            fullWidth: 'कार्ड को उपलब्ध चौड़ाई भरने के लिए खींचता है।',
            headerDivider: 'हेडर और बॉडी के बीच एक विभाजक दिखाता है।',
          },
          checkbox: {
            ariaLabelledby:
              'उन तत्वों की id जिनका टेक्स्ट फ़ील्ड को नाम देता है, जैसे कंपोनेंट के बाहर का लेबल, नेटिव aria-labelledby विशेषता को भेजी जाती हैं।',
            truncate: 'कॉलम के लिए बहुत लंबे लेबल को छोटा करता है और पूरा पाठ टूलटिप में दिखाता है।',
            ariaLabel: 'चेकबॉक्स के लिए सुलभ नाम जब कोई दृश्य लेबल रेंडर नहीं होता।',
            checked: 'वर्तमान चेक स्थिति, [(checked)] के माध्यम से दो-तरफ़ा बाइंड करने योग्य।',
            count: 'लेबल के तुरंत बाद धुंधला दिखाया गया पूरक मान।',
            disabled: 'चेकबॉक्स को अक्षम करता है।',
            readonly:
              'नियंत्रण को फ़ोकस योग्य और घोषित रखता है, पर बदलावों को रोकता है, disabled के विपरीत।',
            errorMsg:
              'फ़ील्ड के नीचे दिखाया गया त्रुटि संदेश, संकेत को बदलता है और फ़ील्ड को अमान्य चिह्नित करता है।',
            hint: 'फ़ील्ड के नीचे दिखाया गया सहायक टेक्स्ट, त्रुटि दिखने पर छिपा रहता है।',
            id: 'नेटिव इनपुट और लेबल for पर लागू id, छोड़े जाने पर स्वतः-उत्पन्न।',
            indeterminate: 'चेकबॉक्स को दृश्य रूप से अनिश्चित स्थिति में रेंडर करता है।',
            label: 'चेकबॉक्स के बगल में रेंडर किया गया टेक्स्ट लेबल।',
            required: 'चेकबॉक्स को आवश्यक के रूप में चिह्नित करता है।',
            size: 'चेकबॉक्स का दृश्य आकार।',
            changed:
              'जब भी उपयोगकर्ता चेकबॉक्स को टॉगल करता है तो नई चेक स्थिति के साथ ट्रिगर होता है।',
          },
          'code-input': {
            changed: 'जब भी मान बदलता है तो नए मान के साथ ट्रिगर होता है।',
            disabled: 'प्रत्येक अंक सेल को अक्षम करता है।',
            errorMsg:
              'फ़ील्ड के नीचे दिखाया गया त्रुटि संदेश, संकेत को बदलता है और फ़ील्ड को अमान्य चिह्नित करता है।',
            hint: 'फ़ील्ड के नीचे दिखाया गया सहायक टेक्स्ट, त्रुटि दिखने पर छिपा रहता है।',
            id: 'अंक सेल और लेबल for पर लागू id, छोड़े जाने पर स्वतः-उत्पन्न।',
            labelIcon: 'वैकल्पिक आइकन कॉम्पोनेंट जो लेबल टेक्स्ट से पहले दिखाया जाता है।',
            label: 'फ़ील्ड के ऊपर रेंडर किया गया टेक्स्ट लेबल।',
            ariaLabelledby:
              'उन तत्वों की id जिनका टेक्स्ट फ़ील्ड को नाम देता है, जैसे कंपोनेंट के बाहर का लेबल, नेटिव aria-labelledby विशेषता को भेजी जाती हैं।',
            length: 'अंक सेल की संख्या जिनसे कोड बना है।',
            placeholder: 'प्रति सेल एक अक्षर फैलाया गया प्लेसहोल्डर टेक्स्ट।',
            readonly: 'फ़ील्ड को केवल-पढ़ने योग्य रेंडर करता है।',
            required: 'फ़ील्ड को आवश्यक के रूप में चिह्नित करता है।',
            optional:
              'लेबल के बाद एक हल्का "(वैकल्पिक)" नोट जोड़ता है, जब तक कि required भी सेट न हो।',
            size: 'प्रत्येक अंक सेल का दृश्य आकार।',
            value: 'वर्तमान कोड मान, [(value)] के माध्यम से दो-तरफ़ा बाइंड करने योग्य।',
            completed: 'प्रत्येक अंक दर्ज होने के बाद पूर्ण कोड के साथ ट्रिगर होता है।',
            focus: 'अगले खाली अंक पर (या पूर्ण होने पर अंतिम पर) कीबोर्ड फ़ोकस ले जाता है।',
            allowAllChars:
              'किसी भी गैर-व्हाइटस्पेस अक्षर की अनुमति दें; बंद होने पर केवल अंक स्वीकार किए जाते हैं।',
          },
          'color-picker': {
            compact: 'ट्रिगर को सिर्फ़ रंग के नमूने के रूप में दिखाता है, मान और क्लियर बटन के बिना।',
            ariaLabelledby:
              'उन तत्वों की id जिनका टेक्स्ट फ़ील्ड को नाम देता है, जैसे कंपोनेंट के बाहर का लेबल, नेटिव aria-labelledby विशेषता को भेजी जाती हैं।',
            disabled: 'फ़ील्ड को अक्षम करता है।',
            errorMsg:
              'फ़ील्ड के नीचे दिखाया गया त्रुटि संदेश, संकेत को बदलता है और फ़ील्ड को अमान्य चिह्नित करता है।',
            format: 'उत्सर्जित रंग मान का आउटपुट फ़ॉर्मेट (hex, rgb या hsl)।',
            hint: 'फ़ील्ड के नीचे दिखाया गया सहायक टेक्स्ट, त्रुटि दिखने पर छिपा रहता है।',
            id: 'ट्रिगर और लेबल for पर लागू id, छोड़े जाने पर स्वतः-उत्पन्न।',
            labelIcon: 'वैकल्पिक आइकन कॉम्पोनेंट जो लेबल टेक्स्ट से पहले दिखाया जाता है।',
            label: 'फ़ील्ड के ऊपर रेंडर किया गया टेक्स्ट लेबल।',
            placeholder: 'जब कोई रंग चयनित नहीं होता तो ट्रिगर पर दिखाया गया प्लेसहोल्डर।',
            presets:
              'पॉपओवर के नीचे दिखाए गए प्रीसेट स्वैच; उन्हें छिपाने के लिए एक खाली ऐरे पास करें।',
            readonly: 'फ़ील्ड को केवल-पढ़ने योग्य रेंडर करता है, पॉपओवर को खुलने से रोकता है।',
            required: 'फ़ील्ड को आवश्यक के रूप में चिह्नित करता है।',
            optional:
              'लेबल के बाद एक हल्का "(वैकल्पिक)" नोट जोड़ता है, जब तक कि required भी सेट न हो।',
            showAlpha: 'अल्फ़ा स्लाइडर दिखाता है और उत्सर्जित मान में अल्फ़ा शामिल करता है।',
            clearable: 'मान सेट होने पर साफ़ करने वाला बटन दिखाना है या नहीं।',
            size: 'पिकर ट्रिगर का दृश्य आकार।',
            value: 'वर्तमान रंग स्ट्रिंग, [(value)] के माध्यम से दो-तरफ़ा बाइंड करने योग्य।',
            changed: 'जब भी चयन बदलता है तो नई रंग स्ट्रिंग के साथ ट्रिगर होता है।',
            cycleInputMode:
              'पॉपओवर इनपुट पंक्ति को hex स्ट्रिंग और RGB चैनलों के बीच साइकल करता है।',
            hasEyeDropper: 'लौटाता है कि क्या ब्राउज़र EyeDropper API का समर्थन करता है।',
            onHexInput:
              'जैसे ही उपयोगकर्ता संपादित करता है, टाइप किए गए hex टेक्स्ट को वर्तमान रंग पर लागू करता है।',
            onPopoverCloseRequested:
              'जब उपयोगकर्ता पिकर के बाहर क्लिक करता है तो पॉपओवर बंद करता है।',
          },
          'copy-button': {
            ariaLabel: 'बटन का सुलभ नाम, अनसेट होने पर सक्रिय लोकेल के अनुवाद पर फ़ॉलबैक करता है।',
            size: 'बटन का दृश्य आकार।',
            value: 'बटन दबाने पर क्लिपबोर्ड में लिखा जाने वाला टेक्स्ट।',
          },
          divider: {
            label: 'विभाजक रूल के भीतर रेंडर किया गया वैकल्पिक केंद्रित लेबल।',
            orientation: 'अभिविन्यास जिसमें विभाजक रूल चलता है।',
            thick: 'एक भारी रूल रेंडर करता है।',
          },
          'eagami-wordmark': {
            variant:
              'सामग्री वेरिएंट: default नंगा वर्डमार्क है, byline designed-by लाइन जोड़ता है, tagline टैगलाइन जोड़ता है।',
            layout: 'वर्डमार्क को कई पंक्तियों में स्टैक करता है या एक अकेली पंक्ति पर इनलाइन करता है।',
            size: 'ब्रांड टेक्स्ट का फ़ॉन्ट आकार px में, या आसपास के टेक्स्ट से मेल खाने के लिए inherit; बाकी वर्डमार्क इसी से स्केल होता है।',
            linked:
              'वर्डमार्क को eagami.com के लिंक के रूप में दिखाता है; कस्टम लिंक या स्थिर संदर्भ में एम्बेड करने के लिए बंद करें।',
          },
          'empty-state': {
            title: 'विवरण के ऊपर दिखाया गया शीर्षक टेक्स्ट।',
            description: 'शीर्षक के नीचे दिखाया गया सहायक टेक्स्ट।',
            size: 'खाली-स्थिति ब्लॉक का दृश्य आकार।',
            headingLevel:
              'शीर्षक के लिए उपयोग किया गया शीर्षक स्तर ताकि यह आसपास की दस्तावेज़ रूपरेखा में फिट हो।',
            bordered: 'ब्लॉक के चारों ओर एक धराशायी फ़्रेम रेंडर करता है।',
            icon: 'शीर्षक के ऊपर मीडिया क्षेत्र में रेंडर किया गया वैकल्पिक आइकन कंपोनेंट।',
          },
          paginator: {
            groupThousands: 'रेंज और पेज संख्याओं में हजारों को अल्पविरामों से समूहित करता है।',
            size: 'पेजिनेटर और उसके नियंत्रणों का दृश्य आकार।',
            align: 'पेजिनेटर नियंत्रणों का उनके कंटेनर के भीतर क्षैतिज संरेखण।',
            disabled: 'सभी पेजिनेटर नियंत्रणों को अक्षम करता है।',
            page: 'वर्तमान पेज संख्या, [(page)] के माध्यम से दो-तरफ़ा बाइंड करने योग्य।',
            pageSize:
              'प्रति पेज दिखाए गए आइटम की संख्या, [(pageSize)] के माध्यम से दो-तरफ़ा बाइंड करने योग्य।',
            pageSizeOptions: 'पेज-आकार चयनकर्ता में पेश किए गए चयन योग्य पेज आकार।',
            showPageSizeSelector: 'पेज-आकार चयनकर्ता नियंत्रण दिखाता है।',
            showRangeLabel: 'दृश्य आइटम रेंज का वर्णन करने वाला लेबल दिखाता है।',
            totalItems: 'पेज गणना की गणना के लिए उपयोग किए गए आइटम की कुल संख्या।',
            changed:
              'जब उपयोगकर्ता वर्तमान पेज या पेज आकार में से किसी एक को बदलता है तो ट्रिगर होता है।',
            goToPage: 'दिए गए पेज पर नेविगेट करता है, वैध रेंज में सीमित।',
            nextPage: 'अगले पेज पर नेविगेट करता है यदि कोई मौजूद हो।',
            prevPage: 'पिछले पेज पर नेविगेट करता है यदि कोई मौजूद हो।',
            showAllOption:
              'विकल्पों के बाद «सभी» पृष्ठ आकार देता है, और चुने जाने पर पृष्ठ आकार के रूप में PAGE_SIZE_ALL भेजता है।',
            pageSizeLabel:
              'पृष्ठ आकार चयनकर्ता क्या गिनता है: प्रति पृष्ठ «पंक्तियाँ», «आइटम», «परिणाम», «उत्पाद», «रिकॉर्ड», «प्रविष्टियाँ», «पोस्ट», «लेख» या «महीने» का अनूदित लेबल।',
          },
          'progress-bar': {
            variant: 'बार का रंग वेरिएंट।',
            size: 'बार की दृश्य मोटाई।',
            value: 'वर्तमान प्रगति मान।',
            max: 'मान जिस पर बार भरा होता है।',
            buffer: 'मान से आगे बफ़र की गई स्थिति, भराव रंग के हल्के शेड में दिखाई जाती है।',
            showPercentage: 'बार के साथ वर्तमान प्रतिशत दिखाता है।',
            indeterminate: 'अज्ञात अवधि की प्रगति के लिए एक लूपिंग एनिमेशन रेंडर करता है।',
            label: 'बार के ऊपर रेंडर किया गया टेक्स्ट लेबल।',
          },
          radio: {
            disabled: 'इस विकल्प को अक्षम करता है।',
            id: 'नेटिव रेडियो इनपुट और लेबल for पर लागू id, छोड़े जाने पर स्वतः-उत्पन्न।',
            label: 'रेडियो के बगल में रेंडर किया गया टेक्स्ट लेबल।',
            value: 'चयनित होने पर यह विकल्प अपने मूल समूह में जो मान योगदान देता है।',
          },
          'range-slider': {
            ariaLabelHigh:
              'उच्च (अंत) थंब के लिए सुलभ लेबल, छोड़े जाने पर फ़ील्ड लेबल पर फ़ॉलबैक करता है।',
            ariaLabelledby:
              'उन तत्वों की id जिनका टेक्स्ट फ़ील्ड को नाम देता है, जैसे कंपोनेंट के बाहर का लेबल, नेटिव aria-labelledby विशेषता को भेजी जाती हैं।',
            ariaLabelLow:
              'निम्न (आरंभ) थंब के लिए सुलभ लेबल, छोड़े जाने पर फ़ील्ड लेबल पर फ़ॉलबैक करता है।',
            disabled: 'स्लाइडर को अक्षम करता है।',
            readonly:
              'नियंत्रण को फ़ोकस योग्य और घोषित रखता है, पर बदलावों को रोकता है, disabled के विपरीत।',
            errorMsg:
              'स्लाइडर के नीचे दिखाया गया त्रुटि संदेश, संकेत को बदलता है और फ़ील्ड को अमान्य चिह्नित करता है।',
            formatValue: 'प्रत्येक मान पर उसके प्रदर्शित होने से पहले लागू किया गया फ़ॉर्मेटर।',
            hint: 'स्लाइडर के नीचे दिखाया गया सहायक टेक्स्ट, त्रुटि दिखने पर छिपा रहता है।',
            id: 'स्लाइडर पर लागू id, छोड़े जाने पर स्वतः-उत्पन्न।',
            labelIcon: 'वैकल्पिक आइकन कॉम्पोनेंट जो लेबल टेक्स्ट से पहले दिखाया जाता है।',
            label: 'स्लाइडर के ऊपर रेंडर किया गया टेक्स्ट लेबल।',
            max: 'सबसे ऊंचा मान जिस तक कोई भी थंब पहुंच सकता है।',
            min: 'सबसे नीचा मान जिस तक कोई भी थंब पहुंच सकता है।',
            required: 'फ़ील्ड को आवश्यक के रूप में चिह्नित करता है।',
            optional:
              'लेबल के बाद एक हल्का "(वैकल्पिक)" नोट जोड़ता है, जब तक कि required भी सेट न हो।',
            showMinMaxLabels: 'ट्रैक के सिरों पर न्यूनतम और अधिकतम सीमाएं दिखाता है।',
            showValue: 'स्लाइडर के साथ वर्तमान निम्न और उच्च मान दिखाता है।',
            size: 'ट्रैक और थंब का दृश्य आकार।',
            step: 'वृद्धि जिस पर प्रत्येक थंब हिलने पर स्नैप करता है।',
            value:
              'वर्तमान [low, high] रेंज ट्यूपल, [(value)] के माध्यम से दो-तरफ़ा बाइंड करने योग्य।',
            changed: 'जब भी कोई थंब हिलता है तो नए [low, high] ट्यूपल के साथ ट्रिगर होता है।',
            commitThumb:
              'एक थंब को निकटतम चरण पर स्नैप करता है, उसे सीमाओं तक सीमित करता है और विपरीत थंब द्वारा बाधित करता है।',
            groupThousands:
              'प्रदर्शित मानों को हजारों विभाजकों से समूहित करता है, कस्टम formatValue प्रदान होने पर अनदेखा किया जाता है।',
            formatDisplay:
              'प्रदर्शन के लिए एक मान को फ़ॉर्मेट करता है, जब तक कोई कस्टम formatValue फ़ंक्शन सेट न हो, हजारों समूहन लागू करता है।',
          },
          rating: {
            allowHalf:
              'आधे-तारे की ग्रेन्युलैरिटी की अनुमति देता है, जिससे मान 0.5 की वृद्धि में चल सकता है।',
            changed: 'जब भी मान बदलता है तो नए मान के साथ ट्रिगर होता है।',
            clearable: 'वर्तमान मान पर क्लिक करने से रेटिंग 0 पर वापस साफ़ हो जाती है।',
            disabled: 'रेटिंग को अक्षम करता है।',
            errorMsg:
              'रेटिंग के नीचे दिखाया गया त्रुटि संदेश, संकेत को बदलता है और इसे अमान्य चिह्नित करता है।',
            halfIcon:
              'allowHalf के true होने पर आधी स्थितियों के लिए रेंडर किया गया स्टैंडअलोन कंपोनेंट क्लास।',
            hint: 'रेटिंग के नीचे दिखाया गया सहायक टेक्स्ट, त्रुटि दिखने पर छिपा रहता है।',
            icon: 'खाली और पूर्ण स्थितियों के लिए रेंडर किया गया स्टैंडअलोन कंपोनेंट क्लास।',
            id: 'रेटिंग और उसके लेबल पर लागू id, छोड़े जाने पर स्वतः-उत्पन्न।',
            labelIcon: 'वैकल्पिक आइकन कॉम्पोनेंट जो लेबल टेक्स्ट से पहले दिखाया जाता है।',
            label: 'रेटिंग के ऊपर रेंडर किया गया टेक्स्ट लेबल।',
            ariaLabelledby:
              'उन तत्वों की id जिनका टेक्स्ट फ़ील्ड को नाम देता है, जैसे कंपोनेंट के बाहर का लेबल, नेटिव aria-labelledby विशेषता को भेजी जाती हैं।',
            max: 'सबसे ऊंचा रेटिंग मान और रेंडर किए गए तारों की संख्या।',
            min: 'सबसे नीचा रेटिंग मान जिसे उपयोगकर्ता चुन सकता है।',
            readonly:
              'रेटिंग को केवल-प्रदर्शन के रूप में रेंडर करता है, क्लिक और कीबोर्ड इनपुट को अनदेखा करता है।',
            required: 'रेटिंग को आवश्यक के रूप में चिह्नित करता है।',
            optional:
              'लेबल के बाद एक हल्का "(वैकल्पिक)" नोट जोड़ता है, जब तक कि required भी सेट न हो।',
            size: 'रेटिंग का दृश्य आकार।',
            value: 'वर्तमान रेटिंग मान, [(value)] के माध्यम से दो-तरफ़ा बाइंड करने योग्य।',
            hoverChanged:
              'होवर करते समय पूर्वावलोकित मान के साथ, और जब कर्सर हटता है तो null के साथ ट्रिगर होता है।',
            iconForState:
              'किसी दी गई तारे की स्थिति के लिए इंस्टैंशिएट करने के लिए कंपोनेंट क्लास लौटाता है।',
            stateFor: 'किसी तारे की स्थिति के लिए रेंडर स्थिति (खाली, आधा या पूर्ण) हल करता है।',
          },
          skeleton: {
            animated:
              'स्पंदनशील शिमर एनिमेशन चलाता है, जब उपयोगकर्ता कम गति पसंद करता है तो स्वचालित रूप से दबा दिया जाता है।',
            height:
              'प्लेसहोल्डर पर लागू स्पष्ट CSS ऊंचाई, छोड़े जाने पर आकृति के आंतरिक आकार पर डिफ़ॉल्ट होती है।',
            variant: 'प्लेसहोल्डर का आकृति प्रीसेट: टेक्स्ट लाइन, वृत्त या आयत।',
            width:
              'प्लेसहोल्डर पर लागू स्पष्ट CSS चौड़ाई, छोड़े जाने पर आकृति के आंतरिक आकार पर डिफ़ॉल्ट होती है।',
          },
          slider: {
            ariaLabel: 'जब कोई दृश्य लेबल रेंडर नहीं होता तो लागू सुलभ लेबल।',
            ariaLabelledby:
              'उन तत्वों की id जिनका टेक्स्ट फ़ील्ड को नाम देता है, जैसे कंपोनेंट के बाहर का लेबल, नेटिव aria-labelledby विशेषता को भेजी जाती हैं।',
            disabled: 'स्लाइडर को अक्षम करता है।',
            readonly:
              'नियंत्रण को फ़ोकस योग्य और घोषित रखता है, पर बदलावों को रोकता है, disabled के विपरीत।',
            errorMsg:
              'स्लाइडर के नीचे दिखाया गया त्रुटि संदेश, संकेत को बदलता है और फ़ील्ड को अमान्य चिह्नित करता है।',
            formatValue: 'फ़ॉर्मेटर जो संख्यात्मक मान को प्रदर्शित टेक्स्ट में बदलता है।',
            hint: 'स्लाइडर के नीचे दिखाया गया सहायक टेक्स्ट, त्रुटि दिखने पर छिपा रहता है।',
            labelIcon: 'वैकल्पिक आइकन कॉम्पोनेंट जो लेबल टेक्स्ट से पहले दिखाया जाता है।',
            id: 'स्लाइडर और उसके लेबल पर लागू id, छोड़े जाने पर स्वतः-उत्पन्न।',
            label: 'स्लाइडर के ऊपर रेंडर किया गया टेक्स्ट लेबल।',
            max: 'सबसे ऊंचा मान जिस तक स्लाइडर पहुंच सकता है।',
            min: 'सबसे नीचा मान जिस तक स्लाइडर पहुंच सकता है।',
            required: 'स्लाइडर को आवश्यक के रूप में चिह्नित करता है।',
            optional:
              'लेबल के बाद एक हल्का "(वैकल्पिक)" नोट जोड़ता है, जब तक कि required भी सेट न हो।',
            showMinMaxLabels: 'ट्रैक के नीचे न्यूनतम और अधिकतम सीमाएं दिखाता है।',
            snapValues:
              'वे मान जिन पर खींचते समय थंब चिपक जाता है; प्रत्येक ट्रैक पर एक निशान के रूप में दिखता है।',
            showValue: 'लेबल के साथ वर्तमान मान दिखाता है।',
            size: 'स्लाइडर ट्रैक और थंब का दृश्य आकार।',
            step: 'वृद्धि जिस पर स्लाइडर हिलने पर मान स्नैप करता है।',
            value: 'वर्तमान स्लाइडर मान, [(value)] के माध्यम से दो-तरफ़ा बाइंड करने योग्य।',
            changed: 'जब भी स्लाइडर हिलता है तो नए स्नैप किए गए मान के साथ ट्रिगर होता है।',
            groupThousands:
              'प्रदर्शित मानों को हजारों विभाजकों से समूहित करता है, कस्टम formatValue प्रदान होने पर अनदेखा किया जाता है।',
            formatDisplay:
              'प्रदर्शन के लिए एक मान को फ़ॉर्मेट करता है, जब तक कोई कस्टम formatValue फ़ंक्शन सेट न हो, हजारों समूहन लागू करता है।',
          },
          spinner: {
            label:
              'सहायक तकनीक को घोषित सुलभ लेबल, अनसेट होने पर सक्रिय लोकेल के अनुवाद पर फ़ॉलबैक करता है। खाली स्ट्रिंग केवल वृत्त दिखाती है।',
            size: 'स्पिनर का दृश्य आकार।',
          },
          switch: {
            ariaLabel: 'स्विच के लिए सुलभ लेबल जब कोई दृश्य लेबल रेंडर नहीं होता।',
            ariaLabelledby:
              'उन तत्वों की id जिनका टेक्स्ट फ़ील्ड को नाम देता है, जैसे कंपोनेंट के बाहर का लेबल, नेटिव aria-labelledby विशेषता को भेजी जाती हैं।',
            checked: 'वर्तमान चालू/बंद स्थिति, [(checked)] के माध्यम से दो-तरफ़ा बाइंड करने योग्य।',
            disabled: 'स्विच को अक्षम करता है और टॉगलिंग को अवरुद्ध करता है।',
            readonly:
              'नियंत्रण को फ़ोकस योग्य और घोषित रखता है, पर बदलावों को रोकता है, disabled के विपरीत।',
            errorMsg:
              'स्विच के नीचे दिखाया गया त्रुटि संदेश, संकेत को बदलता है और फ़ील्ड को अमान्य चिह्नित करता है।',
            hint: 'स्विच के नीचे दिखाया गया सहायक टेक्स्ट, त्रुटि दिखने पर छिपा रहता है।',
            id: 'अंतर्निहित चेकबॉक्स और लेबल for पर लागू id, छोड़े जाने पर स्वतः-उत्पन्न।',
            label: 'स्विच के बगल में रेंडर किया गया टेक्स्ट लेबल।',
            required: 'स्विच को आवश्यक के रूप में चिह्नित करता है।',
            size: 'स्विच का दृश्य आकार।',
            variant: 'ट्रैक का स्थिति रंग, बंद होने पर हल्का रंगा हुआ और चालू होने पर ठोस।',
            onIcon: 'स्विच चालू रहने पर थंब में बनाया जाने वाला वैकल्पिक आइकन कंपोनेंट।',
            offIcon: 'स्विच बंद रहने पर थंब में बनाया जाने वाला वैकल्पिक आइकन कंपोनेंट।',
            changed:
              'जब भी उपयोगकर्ता स्विच को टॉगल करता है तो नई चेक स्थिति के साथ ट्रिगर होता है।',
          },
          tag: {
            color:
              'भरण रंग, जो वेरिएंट की जगह टैग को रंगता है। अकेले यह हेक्स मान होना चाहिए, जिससे टैग अधिक पठनीय पाठ रंग चुनता है; ink के साथ यह कोई भी CSS रंग लेता है, जैसे थीम के साथ बदलने वाला var(--my-token)।',
            ink: 'पाठ रंग, कोई भी CSS रंग, जो color के लिए टैग द्वारा चुने जाने वाले रंग को ओवरराइड करता है। इसे देने पर color ऐसा मान हो सकता है जिसे टैग माप नहीं सकता, और दोनों के बीच कंट्रास्ट की ज़िम्मेदारी कॉल करने वाले की होती है।',
            variant: 'टैग की सिमेंटिक रंग योजना।',
            size: 'टैग का दृश्य आकार।',
            icon: 'वैकल्पिक आइकन कॉम्पोनेंट जो लेबल टेक्स्ट से पहले दिखाया जाता है।',
            maxWidth:
              'टैग की अधिकतम चौड़ाई, CSS लंबाई के रूप में; लंबा लेबल छोटा कर दिया जाता है। --ea-tag-max-width के रूप में भी सेट किया जा सकता है।',
            tooltip:
              'maxWidth से कटी लेबल अपना पूरा टेक्स्ट कहाँ दिखाती है: टैग के ऊपर या नीचे, या छिपाने के लिए none।',
            removable: 'एक हटाएं बटन रेंडर करता है जो सक्रिय होने पर removed उत्सर्जित करता है।',
            disabled: 'टैग और उसके हटाएं बटन को अक्षम करता है।',
            uppercase: 'लेबल को पूरी तरह अपरकेस अक्षरों में दिखाता है।',
            removeLabel: 'हटाएं बटन के लिए सुलभ लेबल, सक्रिय लोकेल पर फ़ॉलबैक करता है।',
            removeTabbable:
              'क्या हटाएं बटन एक टैब स्टॉप है; कीबोर्ड नेविगेशन स्वयं संभालने वाले संयुक्त विजेट के अंदर इसे false सेट करें।',
            removed:
              'जब उपयोगकर्ता किसी हटाने योग्य टैग पर हटाएं बटन को सक्रिय करता है तो ट्रिगर होता है।',
          },
          textarea: {
            ariaLabelledby:
              'उन तत्वों की id जिनका टेक्स्ट फ़ील्ड को नाम देता है, जैसे कंपोनेंट के बाहर का लेबल, नेटिव aria-labelledby विशेषता को भेजी जाती हैं।',
            changed: 'जब भी मान बदलता है तो नए मान के साथ ट्रिगर होता है।',
            disabled: 'फ़ील्ड को अक्षम करता है।',
            errorMsg:
              'फ़ील्ड के नीचे दिखाया गया त्रुटि संदेश, संकेत को बदलता है और फ़ील्ड को अमान्य चिह्नित करता है।',
            hint: 'फ़ील्ड के नीचे दिखाया गया सहायक टेक्स्ट, त्रुटि दिखने पर छिपा रहता है।',
            id: 'नेटिव textarea और लेबल for पर लागू id, छोड़े जाने पर स्वतः-उत्पन्न।',
            labelIcon: 'वैकल्पिक आइकन कॉम्पोनेंट जो लेबल टेक्स्ट से पहले दिखाया जाता है।',
            label: 'फ़ील्ड के ऊपर रेंडर किया गया टेक्स्ट लेबल।',
            maxHeight:
              'फ़ील्ड की ऊंचाई की सीमा, CSS लंबाई के रूप में; उससे आगे textarea बढ़ने के बजाय लंबवत स्क्रॉल करता है।',
            minHeight: 'न्यूनतम ऊंचाई, CSS लंबाई के रूप में; कभी भी डिफ़ॉल्ट ऊंचाई से कम नहीं।',
            maxLength: 'अक्षरों की अधिकतम संख्या जो फ़ील्ड स्वीकार करता है।',
            showCount:
              'फ़ील्ड के नीचे टाइप किए गए अक्षरों की संख्या दिखाता है, maxLength सेट होने पर उसके मुक़ाबले।',
            placeholder: 'फ़ील्ड खाली होने पर दिखाया गया प्लेसहोल्डर।',
            typedPlaceholder:
              'संकेत जो खाली फ़ील्ड में झपकते कर्सर के साथ एक-एक अक्षर टाइप होते हैं और लूप में एक के बाद एक बदलते हैं; कम गति में वे पूरे के पूरे बदलते हैं। सेट होने पर placeholder की जगह लेता है।',
            readonly: 'फ़ील्ड को केवल-पढ़ने योग्य रेंडर करता है।',
            required: 'फ़ील्ड को आवश्यक के रूप में चिह्नित करता है।',
            optional:
              'लेबल के बाद एक हल्का "(वैकल्पिक)" नोट जोड़ता है, जब तक कि required भी सेट न हो।',
            resize: 'वह अक्ष जिसके साथ उपयोगकर्ता फ़ील्ड का आकार बदल सकता है।',
            size: 'फ़ील्ड का दृश्य आकार।',
            value: 'वर्तमान फ़ील्ड मान, [(value)] के माध्यम से दो-तरफ़ा बाइंड करने योग्य।',
            blurred: 'जब फ़ील्ड फ़ोकस खोता है तो ट्रिगर होता है।',
            focused: 'जब फ़ील्ड फ़ोकस प्राप्त करता है तो ट्रिगर होता है।',
            focus: 'अंतर्निहित नेटिव textarea पर कीबोर्ड फ़ोकस ले जाता है।',
            getSelection:
              'चयनित श्रेणी को आरंभ और अंत अक्षर स्थितियों के रूप में लौटाता है, जो फ़ील्ड से फ़ोकस हटने के बाद भी बनी रहती हैं।',
            insertText:
              'चयन को दिए गए टेक्स्ट से बदलता है, कर्सर को उसके बाद रखता है और टाइपिंग की तरह फ़ॉर्म को सूचित करता है।',
          },
          'avatar-editor': {
            accept: 'फ़ाइल पिकर के लिए स्वीकृत MIME प्रकार, नेटिव इनपुट को अग्रेषित।',
            aspectRatio:
              'क्रॉप फ़्रेम की चौड़ाई को ऊंचाई से भाग देने पर मिलने वाला अनुपात, यानी 1 वर्गाकार और 1.6 का अर्थ 16:10 है।',
            canvasSize: 'क्रॉप कैनवास की पिक्सेल चौड़ाई; ऊंचाई aspectRatio से तय होती है।',
            cropState: 'स्रोत छवि लोड होने पर बहाल करने के लिए प्रारंभिक पैन/ज़ूम स्थिति।',
            currentSrc: 'इनिशियलाइज़ेशन पर एडिटर में लोड करने के लिए छवि का URL।',
            displayWidth:
              'वह पिक्सेल चौड़ाई जिस पर निर्यात किया गया क्रॉप दिखाया जाएगा; फ़्रेम के अंदर की छवि इससे संकरी होने पर संपादक चेतावनी देता है कि वह पिक्सेलेटेड दिख सकती है।',
            exportQuality:
              'क्रॉप की गई छवि निर्यात करते समय उपयोग की गई JPEG/WebP गुणवत्ता, 0 और 1 के बीच।',
            exportType:
              'निर्यात की गई छवि blob का MIME प्रकार (उदाहरण के लिए image/png या image/jpeg)।',
            letterbox:
              'छवि को तब तक ज़ूम आउट करने देता है जब तक वह पूरी फ़्रेम में न समा जाए, और फ़्रेम का बाकी हिस्सा --ea-avatar-editor-letterbox से भरता है।',
            loading: 'जब कोई बाहरी संसाधन लोड हो रहा हो तो एक स्केलेटन ओवरले दिखाता है।',
            maxFileSize:
              'बाइट्स में अधिकतम अनुमत फ़ाइल आकार; इस सीमा से ऊपर की फ़ाइलें errored उत्सर्जित करती हैं।',
            maxZoom: 'अधिकतम ज़ूम गुणक जिस तक उपयोगकर्ता पहुंच सकता है।',
            minZoom: 'न्यूनतम ज़ूम गुणक जिस तक उपयोगकर्ता पहुंच सकता है।',
            shape: 'कैनवास और निर्यात की गई छवि पर लागू क्रॉप मास्क आकृति।',
            cropped:
              'जब उपयोगकर्ता एक क्रॉप निर्यात करता है तो ट्रिगर होता है, एक Blob और एक data URL दोनों प्रदान करता है।',
            cropStateChanged:
              'जब भी उपयोगकर्ता छवि को पैन या ज़ूम करता है तो ट्रिगर होता है, संपादन स्थिति को संरक्षित करने के लिए उपयोगी।',
            errored:
              'जब फ़ाइल सत्यापन विफल होता है तो एक मानव-पठनीय संदेश के साथ ट्रिगर होता है।',
            fileSelected:
              'जब डिस्क से कोई फ़ाइल चुनी जाती है या एडिटर पर छोड़ी जाती है तो ट्रिगर होता है।',
            removed: 'जब हटाएं नियंत्रण के माध्यम से वर्तमान छवि साफ़ की जाती है तो ट्रिगर होता है।',
            captureOriginal:
              'revertImage के लिए वर्तमान छवि और क्रॉप स्थिति को आधार रेखा के रूप में चिह्नित करता है।',
            exportCrop:
              'वर्तमान क्रॉप को एक ऑफ़स्क्रीन कैनवास पर रेंडर करता है, cropped उत्सर्जित करता है और Blob के साथ हल होता है।',
            openFilePicker: 'नेटिव फ़ाइल पिकर डायलॉग खोलता है।',
            removeImage:
              'लोड की गई छवि को साफ़ करता है और पैन तथा ज़ूम को डिफ़ॉल्ट पर रीसेट करता है।',
            revertImage:
              'सबसे हाल के captureOriginal कॉल द्वारा कैप्चर की गई छवि और क्रॉप स्थिति को बहाल करता है।',
            setZoom: 'ज़ूम स्तर सेट करता है, कॉन्फ़िगर की गई minZoom और maxZoom रेंज तक सीमित।',
            updateImageDarkness:
              'यह निर्धारित करने के लिए दृश्य क्रॉप क्षेत्र का नमूना लेता है कि क्या छवि मध्य-ग्रे से अधिक गहरी है।',
          },
          'avatar-group': {
            ariaLabelledby:
              'उन तत्वों की id जिनका टेक्स्ट कंपोनेंट को नाम देता है, जैसे कोई शीर्षक, ariaLabel की जगह इस्तेमाल होती हैं।',
            max: 'अधिकतम अवतार, कम से कम 1, जो दिखाए जाते हैं, उसके बाद बाकी एक "+N" अवतार में समेट दिए जाते हैं; मान न होने पर सभी दिखते हैं।',
            shape: 'समूह के हर अवतार पर लागू आकार।',
            size: 'समूह के हर अवतार पर लागू पूर्वनिर्धारित व्यास।',
          },
          'context-menu-trigger': {
            target:
              'वह ea-menu या ea-popover जो होस्ट एलिमेंट के संदर्भ मेनू के रूप में खुलता है; null ब्राउज़र का मेनू बना रहने देता है।',
            contextMenuPosition:
              'लक्ष्य कहां खुलता है: pointer इसे पॉइंटर पर, या कीबोर्ड से फ़ोकस किए गए एलिमेंट के नीचे खोलता है; anchor इसे होस्ट के सापेक्ष इसके प्लेसमेंट पर खोलता है।',
            contextMenuData:
              'इस होस्ट का डेटा, जो खुलते समय ea-menu लक्ष्य को दिया जाता है और उसके triggerData() से पढ़ा जाता है, ताकि एक मेनू कई होस्ट के काम आ सके।',
          },
          'menu-trigger': {
            menu: 'वह ea-menu इंस्टेंस जिसे यह ट्रिगर नियंत्रित करता है।',
          },
          tooltip: {
            tooltipOpen:
              'बुलबुले को प्रोग्राम से दिखाता या छिपाता है, ऐसे ट्रिगर के लिए जिस पर स्वयं होवर या फ़ोकस नहीं होता; null इसे होवर और फ़ोकस पर छोड़ता है।',
            whenClipped: 'बुलबुला केवल तब दिखाता है जब ट्रिगर अपनी सामग्री काट रहा हो।',
            flip: 'माँगी गई तरफ़ जगह न होने पर बुलबुले को विपरीत तरफ़ ले जाता है।',
            maxWidth:
              'अधिकतम चौड़ाई, CSS लंबाई के रूप में; टेक्स्ट इस चौड़ाई पर रैप होता है (50px फ़्लोर)। टूलटिप कभी भी व्यूपोर्ट से बाहर नहीं जाती।',
            showDelay:
              'होवर या कीबोर्ड फ़ोकस पर टूलटिप दिखने से पहले मिलीसेकंड में विलंब। इस दौरान ट्रिगर छोड़ देने पर टूलटिप नहीं दिखती।',
            dismissDelay:
              'पॉइंटर हटने के बाद स्क्रॉल होने वाली टूलटिप छिपने से पहले मिलीसेकंड में विलंब, ताकि उस पर जाया जा सके। जो टूलटिप पूरी दिखती हैं वे तुरंत छिप जाती हैं।',
            eaTooltip:
              'होवर और कीबोर्ड फ़ोकस पर दिखाई जाने वाली टूलटिप की सामग्री। सादा टेक्स्ट या स्टाइल की गई सामग्री के लिए TemplateRef स्वीकार करता है।',
            tooltipPosition: 'अपने होस्ट एलिमेंट के सापेक्ष टूलटिप का स्थान।',
          },
          'time-picker': {
            ariaLabelledby:
              'उन तत्वों की id जिनका टेक्स्ट फ़ील्ड को नाम देता है, जैसे कंपोनेंट के बाहर का लेबल, नेटिव aria-labelledby विशेषता को भेजी जाती हैं।',
            disabled: 'पिकर को अक्षम करता है।',
            errorMsg:
              'फ़ील्ड के नीचे दिखाया गया त्रुटि संदेश, संकेत को बदलता है और फ़ील्ड को अमान्य चिह्नित करता है।',
            format: 'ट्रिगर लेबल का प्रदर्शन फ़ॉर्मेट; वायर मान हमेशा 24-घंटे होता है।',
            hint: 'फ़ील्ड के नीचे दिखाया गया सहायक टेक्स्ट, त्रुटि दिखने पर छिपा रहता है।',
            id: 'ट्रिगर और लेबल for पर लागू id, छोड़े जाने पर स्वतः-उत्पन्न।',
            includeSeconds: 'घंटों और मिनटों के साथ एक सेकंड कॉलम दिखाता है।',
            labelIcon: 'वैकल्पिक आइकन कॉम्पोनेंट जो लेबल टेक्स्ट से पहले दिखाया जाता है।',
            label: 'फ़ील्ड के ऊपर रेंडर किया गया टेक्स्ट लेबल।',
            minuteStep: 'वृद्धि जिस पर मिनट कॉलम चरणबद्ध या खींचे जाने पर स्नैप करता है।',
            placeholder: 'जब कोई समय चयनित नहीं होता तो ट्रिगर पर दिखाया गया प्लेसहोल्डर।',
            readonly: 'फ़ील्ड को केवल-पढ़ने योग्य रेंडर करता है, पॉपओवर को खुलने से रोकता है।',
            required: 'फ़ील्ड को आवश्यक के रूप में चिह्नित करता है।',
            optional:
              'लेबल के बाद एक हल्का "(वैकल्पिक)" नोट जोड़ता है, जब तक कि required भी सेट न हो।',
            secondStep: 'वृद्धि जिस पर सेकंड कॉलम चरणबद्ध या खींचे जाने पर स्नैप करता है।',
            size: 'पिकर ट्रिगर का दृश्य आकार।',
            value:
              'HH:MM या HH:MM:SS (24-घंटे) में वर्तमान समय स्ट्रिंग, [(value)] के माध्यम से दो-तरफ़ा बाइंड करने योग्य, या अनसेट होने पर null।',
            changed:
              'जब भी उपयोगकर्ता चयनित समय बदलता है तो नई समय स्ट्रिंग के साथ ट्रिगर होता है।',
            onPopoverCloseRequested:
              'जब उपयोगकर्ता पिकर के बाहर क्लिक करता है तो पॉपओवर बंद करता है।',
            step: 'दिए गए इकाई कॉलम को एक कॉन्फ़िगर की गई वृद्धि से ऊपर या नीचे चरणबद्ध करता है।',
            togglePeriod: '12-घंटे ऑफ़सेट को टॉगल करके 12-घंटे मोड में AM/PM अवधि बदलता है।',
          },
          autocomplete: {
            ariaLabelledby:
              'उन तत्वों की id जिनका टेक्स्ट फ़ील्ड को नाम देता है, जैसे कंपोनेंट के बाहर का लेबल, नेटिव aria-labelledby विशेषता को भेजी जाती हैं।',
            clearable: 'फ़ील्ड में मान होने पर एक साफ़ करें बटन दिखाता है।',
            disabled: 'फ़ील्ड को अक्षम करता है।',
            emptyMessage:
              'जब कोई विकल्प वर्तमान इनपुट से मेल नहीं खाता तो सूची में दिखाया गया संदेश, छोड़े जाने पर सक्रिय लोकेल के अनुवाद पर फ़ॉलबैक करता है।',
            errorMsg:
              'फ़ील्ड के नीचे दिखाया गया त्रुटि संदेश, संकेत को बदलता है और फ़ील्ड को अमान्य चिह्नित करता है।',
            hint: 'फ़ील्ड के नीचे दिखाया गया सहायक टेक्स्ट, त्रुटि दिखने पर छिपा रहता है।',
            id: 'नेटिव इनपुट और लेबल for पर लागू id, छोड़े जाने पर स्वतः-उत्पन्न।',
            labelIcon: 'वैकल्पिक आइकन कॉम्पोनेंट जो लेबल टेक्स्ट से पहले दिखाया जाता है।',
            label: 'फ़ील्ड के ऊपर रेंडर किया गया टेक्स्ट लेबल।',
            loading:
              'परिणाम लाए जाते समय खाली सूची संदेश की जगह लोडिंग पंक्ति दिखाता है, जैसे सर्वर-साइड खोज के दौरान।',
            maxResults: 'सुझाव सूची में एक बार में दिखाए गए विकल्पों की अधिकतम संख्या।',
            minLength: 'सुझाव सूची दिखने से पहले आवश्यक अक्षरों की न्यूनतम संख्या।',
            maxLength: 'इनपुट द्वारा स्वीकार किए जाने वाले अक्षरों की अधिकतम संख्या।',
            options:
              'फ़िल्टरिंग और चयन के लिए उपलब्ध विकल्पों की पूरी सूची, सपाट या समूहों में विभाजित।',
            placeholder: 'फ़ील्ड खाली होने पर दिखाया गया प्लेसहोल्डर।',
            readonly: 'फ़ील्ड को केवल-पढ़ने योग्य रेंडर करता है।',
            required: 'फ़ील्ड को आवश्यक के रूप में चिह्नित करता है।',
            optional:
              'लेबल के बाद एक हल्का "(वैकल्पिक)" नोट जोड़ता है, जब तक कि required भी सेट न हो।',
            size: 'फ़ील्ड का दृश्य आकार।',
            value: 'वर्तमान फ़ील्ड मान, [(value)] के माध्यम से दो-तरफ़ा बाइंड करने योग्य।',
            blurred: 'जब इनपुट फ़ोकस खोता है तो ट्रिगर होता है।',
            changed: 'जब भी इनपुट टेक्स्ट बदलता है तो ट्रिगर होता है, मुक्त-टेक्स्ट संपादन सहित।',
            focused: 'जब इनपुट फ़ोकस प्राप्त करता है तो ट्रिगर होता है।',
            selected: 'जब उपयोगकर्ता सुझाव सूची से एक विकल्प चुनता है तो ट्रिगर होता है।',
            close: 'वर्तमान मान बदले बिना सुझाव सूची को बंद करता है।',
            focus: 'अंतर्निहित टेक्स्ट इनपुट पर कीबोर्ड फ़ोकस ले जाता है।',
            selectOption:
              'दिए गए विकल्प को प्रोग्रामेटिक रूप से चुनता है, मान को अपडेट करता है और सूची को बंद करता है।',
          },
          'command-palette': {
            disabledWhen:
              'वैकल्पिक प्रेडिकेट जो हर उस आइटम को अक्षम करता है जिसके लिए यह true लौटाता है, प्रत्येक आइटम के अपने disabled फ़्लैग के अतिरिक्त।',
            emptyMessage:
              'जब खोज क्वेरी किसी आइटम से मेल नहीं खाती तो दिखाया गया संदेश, छोड़े जाने पर सक्रिय लोकेल के अनुवाद पर फ़ॉलबैक करता है।',
            items: 'खोज और निष्पादन के लिए उपलब्ध कमांड आइटम की पूरी सूची।',
            open: 'क्या पैलेट डायलॉग खुला है, [(open)] के माध्यम से दो-तरफ़ा बाइंड करने योग्य।',
            placeholder: 'खोज इनपुट के खाली होने पर उसके अंदर दिखाया गया प्लेसहोल्डर।',
            execute:
              'जब उपयोगकर्ता एक कमांड चुनता है तो ट्रिगर होता है, चुने गए आइटम को उत्सर्जित करता है।',
            showActiveHighlight:
              'लौटाता है कि क्या सक्रिय पंक्ति को दिए गए फ़्लैट इंडेक्स के लिए अपनी हाइलाइट की गई पृष्ठभूमि रेंडर करनी चाहिए।',
          },
          tabs: {
            ariaLabelledby:
              'उन तत्वों की id जिनका टेक्स्ट कंपोनेंट को नाम देता है, जैसे कोई शीर्षक, ariaLabel की जगह इस्तेमाल होती हैं।',
            activeTab:
              'वर्तमान सक्रिय टैब का मान, [(activeTab)] के माध्यम से दो-तरफ़ा बाइंड करने योग्य।',
            size: 'टैब का दृश्य आकार।',
            variant: 'टैब बार की दृश्य शैली: underline या filled।',
            orientation:
              'टैब बार को पैनल के ऊपर (horizontal) या उसके बगल में एक कॉलम में (vertical) रखता है।',
            changed: 'जब भी सक्रिय टैब बदलता है तो नए सक्रिय टैब के मान के साथ ट्रिगर होता है।',
            selectTab: 'दिए गए मान वाले टैब को प्रोग्रामेटिक रूप से सक्रिय करता है।',
          },
          tab: {
            count:
              'लेबल के बाद बैज में दिखाई गई गिनती, जो टैब के नाम के हिस्से के रूप में पढ़ी जाती है; संख्याएँ भाषा के अनुसार समूहित होती हैं और 99+ जैसा टेक्स्ट ज्यों का त्यों दिखता है।',
            icon: 'लेबल से पहले दिखाया गया वैकल्पिक आइकन कंपोनेंट।',
            disabled: 'इस टैब को अक्षम करता है, उपयोगकर्ता को इसे चुनने से रोकता है।',
            id: 'टैब बटन और उसके पैनल पर लागू id, छोड़े जाने पर स्वतः-उत्पन्न।',
            label: 'टैब बटन पर दिखाया गया टेक्स्ट लेबल।',
            value: 'अद्वितीय मान जो इस टैब को उसके मूल ea-tabs समूह के भीतर पहचानता है।',
          },
          'date-picker': {
            shortcuts:
              'कैलेंडर के बगल में एक ही चरण में चुनने के लिए तारीखें और अवधियां: today और last7Days जैसे प्रीसेट, या अपने value के साथ कोई label। single मोड में अवधियां नहीं दिखतीं, और अवधियां minDate और maxDate पर रुक जाती हैं।',
            disabled: 'डेट पिकर को अक्षम करता है।',
            errorMsg:
              'फ़ील्ड के नीचे दिखाया गया त्रुटि संदेश, संकेत को बदलता है और फ़ील्ड को अमान्य चिह्नित करता है।',
            format: 'चयनित तारीख का प्रदर्शन फ़ॉर्मेट (short, medium या long)।',
            hint: 'फ़ील्ड के नीचे दिखाया गया सहायक टेक्स्ट, त्रुटि दिखने पर छिपा रहता है।',
            id: 'फ़ील्ड और लेबल for पर लागू id, छोड़े जाने पर स्वतः-उत्पन्न।',
            labelIcon: 'वैकल्पिक आइकन कॉम्पोनेंट जो लेबल टेक्स्ट से पहले दिखाया जाता है।',
            label: 'फ़ील्ड के ऊपर रेंडर किया गया टेक्स्ट लेबल।',
            locale:
              'तारीख फ़ॉर्मेटिंग के लिए उपयोग किया गया BCP 47 लोकेल टैग, छोड़े जाने पर ग्लोबल लोकेल पर फ़ॉलबैक करता है।',
            maxDate:
              'सबसे नई तारीख जिसे उपयोगकर्ता चुन सकता है; इसके बाद की तारीखें कैलेंडर में अक्षम होती हैं।',
            minDate:
              'सबसे पुरानी तारीख जिसे उपयोगकर्ता चुन सकता है; इससे पहले की तारीखें कैलेंडर में अक्षम होती हैं।',
            disabledWeekdays:
              'सप्ताह के वे दिन जिन्हें चुना नहीं जा सकता, रविवार के लिए 0 से शनिवार के लिए 6 तक की संख्याओं के रूप में।',
            disabledDates:
              'अलग-अलग तारीखें और आरंभ व अंत सहित श्रेणियाँ जिन्हें चुना नहीं जा सकता, minDate और maxDate की सीमाओं के अतिरिक्त।',
            placeholder: 'जब कोई तारीख चयनित नहीं होती तो फ़ील्ड में दिखाया गया प्लेसहोल्डर।',
            ariaLabelledby:
              'उन तत्वों की id जिनका टेक्स्ट फ़ील्ड को नाम देता है, जैसे कंपोनेंट के बाहर का लेबल, नेटिव aria-labelledby विशेषता को भेजी जाती हैं।',
            readonly: 'फ़ील्ड को केवल-पढ़ने योग्य रेंडर करता है, कैलेंडर को खुलने से रोकता है।',
            required: 'फ़ील्ड को आवश्यक के रूप में चिह्नित करता है।',
            optional:
              'लेबल के बाद एक हल्का "(वैकल्पिक)" नोट जोड़ता है, जब तक कि required भी सेट न हो।',
            size: 'डेट पिकर फ़ील्ड का दृश्य आकार।',
            mode: 'एक तारीख चुनता है, या range मोड में आरंभ और अंतिम तारीख, जहाँ केवल दोनों छोरों का उपलब्ध दिन होना ज़रूरी है।',
            range:
              'range मोड में चयनित आरंभ और अंतिम तारीखें, [(range)] के माध्यम से दो-तरफ़ा बाइंड करने योग्य।',
            value: 'वर्तमान चयनित तारीख, [(value)] के माध्यम से दो-तरफ़ा बाइंड करने योग्य।',
            weekStartsOn:
              'कैलेंडर ग्रिड में सप्ताह का पहला दिन (रविवार के लिए 0, सोमवार के लिए 1)।',
            changed: 'जब चयनित तारीख बदलती है तो ट्रिगर होता है, साफ़ होने पर भी।',
            rangeChanged: 'range मोड में चयनित सीमा बदलने पर ट्रिगर होता है, साफ़ होने पर भी।',
            clear:
              'चयनित तारीख या सीमा को साफ़ करता है और null के साथ changed या rangeChanged उत्सर्जित करता है।',
            close: 'कैलेंडर पॉपओवर को बंद करता है।',
            focus: 'तारीख फ़ील्ड पर कीबोर्ड फ़ोकस ले जाता है।',
            onPopoverCloseRequested:
              'जब उपयोगकर्ता डेट पिकर के बाहर क्लिक करता है तो पॉपओवर बंद करता है।',
            open: 'कैलेंडर पॉपओवर खोलता है और फ़ोकस किए गए दिन सेल पर फ़ोकस ले जाता है।',
            toggle: 'कैलेंडर पॉपओवर को खुले और बंद के बीच टॉगल करता है।',
          },
          'date-time-picker': {
            disabled: 'पिकर को अक्षम करता है।',
            errorMsg:
              'फ़ील्ड के नीचे दिखाया गया त्रुटि संदेश, संकेत को बदलता है और फ़ील्ड को अमान्य चिह्नित करता है।',
            format: 'चयनित तारीख का प्रदर्शन फ़ॉर्मेट (short, medium या long)।',
            timeFormat:
              'घड़ी जिसमें समय दिखाया और सेट किया जाता है: AM और PM के साथ 12h, या 24h।',
            includeSeconds: 'घंटों और मिनटों के साथ एक सेकंड कॉलम दिखाता है।',
            minuteStep: 'वृद्धि जिस पर मिनट कॉलम चरणबद्ध या खींचे जाने पर स्नैप करता है।',
            secondStep: 'वृद्धि जिस पर सेकंड कॉलम चरणबद्ध या खींचे जाने पर स्नैप करता है।',
            defaultTime:
              'कोई समय सेट करने से पहले दिन चुनने पर उसे मिलने वाला समय, 24-घंटे के HH:MM फ़ॉर्मेट में।',
            hint: 'फ़ील्ड के नीचे दिखाया गया सहायक टेक्स्ट, त्रुटि दिखने पर छिपा रहता है।',
            id: 'फ़ील्ड और लेबल for पर लागू id, छोड़े जाने पर स्वतः-उत्पन्न।',
            labelIcon: 'वैकल्पिक आइकन कॉम्पोनेंट जो लेबल टेक्स्ट से पहले दिखाया जाता है।',
            label: 'फ़ील्ड के ऊपर रेंडर किया गया टेक्स्ट लेबल।',
            locale:
              'तारीख फ़ॉर्मेटिंग के लिए उपयोग किया गया BCP 47 लोकेल टैग, छोड़े जाने पर ग्लोबल लोकेल पर फ़ॉलबैक करता है।',
            maxDate:
              'सबसे बाद की तारीख और समय जिसे उपयोगकर्ता चुन सकता है, मिनट तक सटीक; इसके बाद के दिन कैलेंडर में अक्षम होते हैं।',
            minDate:
              'सबसे पहली तारीख और समय जिसे उपयोगकर्ता चुन सकता है, मिनट तक सटीक; इससे पहले के दिन कैलेंडर में अक्षम होते हैं।',
            disabledWeekdays:
              'सप्ताह के वे दिन जिन्हें चुना नहीं जा सकता, रविवार के लिए 0 से शनिवार के लिए 6 तक की संख्याओं के रूप में।',
            disabledDates:
              'अलग-अलग तारीखें और आरंभ व अंत सहित श्रेणियाँ जिन्हें चुना नहीं जा सकता, minDate और maxDate की सीमाओं के अतिरिक्त।',
            placeholder: 'जब कुछ भी चयनित नहीं होता तो फ़ील्ड में दिखाया गया प्लेसहोल्डर।',
            ariaLabelledby:
              'उन तत्वों की id जिनका टेक्स्ट फ़ील्ड को नाम देता है, जैसे कंपोनेंट के बाहर का लेबल, नेटिव aria-labelledby विशेषता को भेजी जाती हैं।',
            readonly: 'फ़ील्ड को केवल-पढ़ने योग्य रेंडर करता है, पॉपओवर को खुलने से रोकता है।',
            required: 'फ़ील्ड को आवश्यक के रूप में चिह्नित करता है।',
            optional:
              'लेबल के बाद एक हल्का "(वैकल्पिक)" नोट जोड़ता है, जब तक कि required भी सेट न हो।',
            size: 'तारीख और समय चयनकर्ता फ़ील्ड का दृश्य आकार।',
            value:
              'वर्तमान चयनित तारीख और समय, [(value)] के माध्यम से दो-तरफ़ा बाइंड करने योग्य।',
            weekStartsOn:
              'कैलेंडर ग्रिड में सप्ताह का पहला दिन (रविवार के लिए 0, सोमवार के लिए 1)।',
            changed: 'जब तारीख या समय बदलता है तो ट्रिगर होता है, साफ़ होने पर भी।',
            clear: 'तारीख और समय को साफ़ करता है और null के साथ changed उत्सर्जित करता है।',
            close: 'कैलेंडर पॉपओवर को बंद करता है।',
            focus: 'तारीख और समय फ़ील्ड पर कीबोर्ड फ़ोकस ले जाता है।',
            open: 'कैलेंडर पॉपओवर खोलता है और फ़ोकस किए गए दिन सेल पर फ़ोकस ले जाता है।',
            toggle: 'कैलेंडर पॉपओवर को खुले और बंद के बीच टॉगल करता है।',
          },
          menu: {
            size: 'मेनू का दृश्य आकार; प्रत्येक आइटम इसे इनहेरिट करता है।',
            maxHeight:
              'CSS लंबाई के रूप में स्क्रॉल करने योग्य सूची की अधिकतम ऊंचाई; ऊंचे मेनू इसके आगे स्क्रॉल करते हैं।',
            ariaLabel: 'मेनू सूची के लिए सुलभ लेबल, छोड़े जाने पर सक्रिय लोकेल पर फ़ॉलबैक करता है।',
            disabled: 'मेनू को अक्षम करता है, इसे खुलने से रोकता है।',
            id: 'मेनू सूची एलिमेंट पर लागू id, छोड़े जाने पर स्वतः-उत्पन्न।',
            open: 'क्या मेनू खुला है, [(open)] के माध्यम से दो-तरफ़ा बाइंड करने योग्य।',
            placement: 'अपने ट्रिगर एलिमेंट के सापेक्ष मेनू सूची का स्थान।',
            closed: 'जब मेनू बंद होता है तो ट्रिगर होता है।',
            opened: 'जब मेनू खुलता है तो ट्रिगर होता है।',
            close: 'मेनू को बंद करता है और वैकल्पिक रूप से ट्रिगर एलिमेंट पर फ़ोकस बहाल करता है।',
            focusFirstItem: 'मेनू में पहले सक्षम आइटम पर कीबोर्ड फ़ोकस ले जाता है।',
            onPopoverCloseRequested:
              'जब उपयोगकर्ता मेनू के बाहर क्लिक करता है तो उसे बंद करता है।',
            openAsContextMenu:
              'मेनू को किसी एलिमेंट के संदर्भ मेनू के रूप में, व्यूपोर्ट के किसी बिंदु पर या एलिमेंट के सापेक्ष खोलता है, और बंद होने पर फ़ोकस वहीं लौटाता है जहां वह था।',
            openAt:
              'मेनू को दिए गए ट्रिगर एलिमेंट पर एंकर करके खोलता है और पहले आइटम को फ़ोकस करता है।',
            toggleAt:
              'मेनू की खुली स्थिति को टॉगल करता है, इसे दिए गए ट्रिगर एलिमेंट पर एंकर करता है।',
          },
          'menu-item': {
            submenu:
              'एक और ea-menu, जिसे आइटम कोई कमांड चलाने के बजाय होवर, क्लिक या उसकी ओर इशारा करने वाली तीर कुंजी पर अपने बगल में खोलता है।',
            disabled: 'आइटम को अक्षम करता है और क्लिक इवेंट को दबाता है।',
            variant: 'आइटम की दृश्य शैली; विनाशकारी क्रियाओं के लिए danger का उपयोग करें।',
            clicked:
              'जब आइटम सक्रिय होता है तो ट्रिगर होता है; मूल मेनू तुरंत बाद में बंद हो जाता है।',
            type: 'आइटम क्या करता है: action एक कमांड चलाता है, checkbox किसी विकल्प को चालू या बंद करता है, और radio अपने ea-menu-group का एक विकल्प चुनता है।',
            checked:
              'क्या checkbox आइटम चालू है, [(checked)] के माध्यम से दो-तरफ़ा बाइंड करने योग्य।',
            value: 'वह मान जो radio आइटम चुने जाने पर अपने ea-menu-group को देता है।',
          },
          'menu-group': {
            label:
              'समूह के आइटम के ऊपर दिखने वाला शीर्षक, जो स्क्रीन रीडर के लिए समूह का नाम भी बताता है।',
            value:
              'समूह में चुने गए radio आइटम का मान, [(value)] के माध्यम से दो-तरफ़ा बाइंड करने योग्य।',
          },
          'menu-separator': {},
          'multi-select': {
            loading:
              'परिणाम लाए जाते समय खाली सूची संदेश की जगह लोडिंग पंक्ति दिखाता है, जैसे सर्वर-साइड खोज के दौरान।',
            remoteSearch:
              'खोज टेक्स्ट का मिलान ऐप पर छोड़ता है, जब विकल्प सर्वर से आते हैं: विकल्प जैसे दिए गए वैसे दिखते हैं, और चुने गए विकल्प बाद की खोज में न होने पर भी चुने रहते हैं।',
            searched:
              'लिखते समय खोज टेक्स्ट के साथ और उसे हटाने पर खाली स्ट्रिंग के साथ ट्रिगर होता है।',
            created: 'बनाने की पंक्ति चुनने पर टाइप किए गए पाठ के साथ चलता है।',
            allowCreate: 'जब खोज पाठ किसी विकल्प से मेल नहीं खाता तो बनाने की पंक्ति दिखाता है।',
            disabled: 'मल्टी-सेलेक्ट को अक्षम करता है।',
            errorMsg:
              'फ़ील्ड के नीचे दिखाया गया त्रुटि संदेश, संकेत को बदलता है और फ़ील्ड को अमान्य चिह्नित करता है।',
            hint: 'फ़ील्ड के नीचे दिखाया गया सहायक टेक्स्ट, त्रुटि दिखने पर छिपा रहता है।',
            id: 'ट्रिगर और लेबल for पर लागू id, छोड़े जाने पर स्वतः-उत्पन्न।',
            labelIcon: 'वैकल्पिक आइकन कॉम्पोनेंट जो लेबल टेक्स्ट से पहले दिखाया जाता है।',
            label: 'फ़ील्ड के ऊपर रेंडर किया गया टेक्स्ट लेबल।',
            ariaLabelledby:
              'उन तत्वों की id जिनका टेक्स्ट फ़ील्ड को नाम देता है, जैसे कंपोनेंट के बाहर का लेबल, नेटिव aria-labelledby विशेषता को भेजी जाती हैं।',
            maxVisibleChips:
              'ट्रिगर में दिखाई गई चिप्स की अधिकतम संख्या इससे पहले कि बाकी एक गणना पिल में सिमट जाएं।',
            maxChipWidth:
              'चयनित मान चिप की अधिकतम चौड़ाई, CSS लंबाई के रूप में; लंबा लेबल छोटा होकर अपना पूरा टेक्स्ट टूलटिप में दिखाता है।',
            popoverMaxHeight:
              'विकल्प पॉपओवर की अधिकतम ऊँचाई, CSS लंबाई के रूप में, जिसके बाद सूची स्क्रॉल होती है।',
            popoverMaxWidth:
              'विकल्प पॉपओवर की अधिकतम चौड़ाई, CSS लंबाई के रूप में, या फ़ील्ड की चौड़ाई तक सीमित रखने के लिए anchor।',
            options:
              'ड्रॉपडाउन सूची में रेंडर किए गए चयन योग्य विकल्पों की सूची, सपाट या समूहों में विभाजित।',
            placeholder: 'जब कोई विकल्प चयनित नहीं होता तो ट्रिगर पर दिखाया गया प्लेसहोल्डर।',
            readonly: 'फ़ील्ड को केवल-पढ़ने योग्य रेंडर करता है।',
            required: 'फ़ील्ड को आवश्यक के रूप में चिह्नित करता है।',
            optional:
              'लेबल के बाद एक हल्का "(वैकल्पिक)" नोट जोड़ता है, जब तक कि required भी सेट न हो।',
            searchable: 'पॉपओवर के शीर्ष पर खोज इनपुट दिखाता है।',
            searchPlaceholder:
              'जब खोज शब्द खाली होता है तो खोज इनपुट के अंदर दिखाया गया प्लेसहोल्डर।',
            selectAll: 'विकल्प सूची के शीर्ष पर त्रि-स्थिति सभी-चुनें पंक्ति दिखाता है।',
            size: 'मल्टी-सेलेक्ट ट्रिगर का दृश्य आकार।',
            value: 'चयनित विकल्प मान, [(value)] के माध्यम से दो-तरफ़ा बाइंड करने योग्य।',
            changed: 'जब भी चयन बदलता है तो नए मान के साथ ट्रिगर होता है।',
            clear: 'हर चयन को साफ़ करता है और इवेंट को फैलने से रोकता है।',
            handlePopoverKeydown:
              'खुले पॉपओवर के अंदर कीबोर्ड नेविगेशन को संभालता है, तीर कुंजियों, Enter, Space और Escape को रूट करता है।',
            onPopoverCloseRequested:
              'पॉपओवर द्वारा कॉल किया जाता है जब उपयोगकर्ता बाहर क्लिक करता है या स्क्रॉल करता है; पैनल को बंद करता है और फ़ील्ड को स्पर्शित चिह्नित करता है।',
            orderedValues:
              'दिए गए मान सेट को इनपुट विकल्प ऐरे से मेल खाने के लिए पुनः क्रमित करके लौटाता है।',
            removeChip: 'दिए गए विकल्प को वर्तमान चयन से हटाता है।',
            toggleOption: 'वर्तमान चयन में दिए गए विकल्प की सदस्यता को टॉगल करता है।',
            toggleSelectAll:
              'यदि कोई अचयनित हों तो सभी फ़िल्टर किए गए विकल्प चुनता है, या यदि सभी चयनित हों तो सभी फ़िल्टर किए गए विकल्पों का चयन रद्द करता है।',
          },
          dropdown: {
            loading:
              'परिणाम लाए जाते समय खाली सूची संदेश की जगह लोडिंग पंक्ति दिखाता है, जैसे सर्वर-साइड खोज के दौरान।',
            remoteSearch:
              'खोज टेक्स्ट का मिलान ऐप पर छोड़ता है, जब विकल्प सर्वर से आते हैं: विकल्प जैसे दिए गए वैसे दिखते हैं, और चुना गया विकल्प बाद की खोज में न होने पर भी अपना लेबल रखता है।',
            searched:
              'लिखते समय खोज टेक्स्ट के साथ और उसे हटाने पर खाली स्ट्रिंग के साथ ट्रिगर होता है।',
            disabled: 'ड्रॉपडाउन को अक्षम करता है।',
            errorMsg:
              'फ़ील्ड के नीचे दिखाया गया त्रुटि संदेश, संकेत को बदलता है और फ़ील्ड को अमान्य चिह्नित करता है।',
            hint: 'फ़ील्ड के नीचे दिखाया गया सहायक टेक्स्ट, त्रुटि दिखने पर छिपा रहता है।',
            id: 'ट्रिगर और लेबल for पर लागू id, छोड़े जाने पर स्वतः-उत्पन्न।',
            labelIcon: 'वैकल्पिक आइकन कॉम्पोनेंट जो लेबल टेक्स्ट से पहले दिखाया जाता है।',
            label: 'फ़ील्ड के ऊपर रेंडर किया गया टेक्स्ट लेबल।',
            ariaLabelledby:
              'उन तत्वों की id जिनका टेक्स्ट फ़ील्ड को नाम देता है, जैसे कंपोनेंट के बाहर का लेबल, नेटिव aria-labelledby विशेषता को भेजी जाती हैं।',
            options:
              'ड्रॉपडाउन सूची में रेंडर किए गए चयन योग्य विकल्पों की सूची, सपाट या समूहों में विभाजित।',
            placeholder: 'जब कोई विकल्प चयनित नहीं होता तो ट्रिगर पर दिखाया गया प्लेसहोल्डर।',
            readonly: 'फ़ील्ड को केवल-पढ़ने योग्य रेंडर करता है।',
            required: 'फ़ील्ड को आवश्यक के रूप में चिह्नित करता है।',
            optional:
              'लेबल के बाद एक हल्का "(वैकल्पिक)" नोट जोड़ता है, जब तक कि required भी सेट न हो।',
            clearable: 'कोई विकल्प चयनित रहने तक ट्रिगर पर साफ़ करने वाला बटन दिखाता है।',
            searchable:
              'विकल्पों के ऊपर एक खोज फ़ील्ड जोड़ता है जो उपयोगकर्ता के टाइप करते ही उन्हें फ़िल्टर करता है।',
            size: 'ड्रॉपडाउन ट्रिगर का दृश्य आकार।',
            value: 'वर्तमान चयनित मान, [(value)] के माध्यम से दो-तरफ़ा बाइंड करने योग्य।',
            changed:
              'जब उपयोगकर्ता एक विकल्प चुनता है या चयन साफ़ करता है तो नए मान के साथ ट्रिगर होता है।',
            close: 'वर्तमान मान बदले बिना ड्रॉपडाउन सूची को बंद करता है।',
            focus: 'ड्रॉपडाउन ट्रिगर पर कीबोर्ड फ़ोकस ले जाता है।',
            onPopoverCloseRequested:
              'पॉपओवर द्वारा कॉल किया जाता है जब उपयोगकर्ता ड्रॉपडाउन के बाहर क्लिक करता है; पैनल को बंद करता है और फ़ील्ड को स्पर्शित चिह्नित करता है।',
            select: 'दिए गए विकल्प को प्रोग्रामेटिक रूप से चुनता है और सूची को बंद करता है।',
            toggle: 'ड्रॉपडाउन सूची को खुले और बंद के बीच टॉगल करता है।',
          },
          'file-uploader': {
            ariaLabelledby:
              'उन तत्वों की id जिनका टेक्स्ट कंपोनेंट को नाम देता है, जैसे कोई शीर्षक, ariaLabel की जगह इस्तेमाल होती हैं।',
            accept:
              "अल्पविराम से अलग किए गए MIME प्रकार और फ़ाइल एक्सटेंशन जो ड्रॉपज़ोन स्वीकार करता है, उदाहरण के लिए 'image/*,.pdf'।",
            ariaLabel:
              'जब कोई दृश्य तत्व कंट्रोल को नाम न दे, तब सुलभ नाम, ड्रॉपज़ोन या केवल-आइकन बटन के लिए।',
            buttonIcon: 'बटन वेरिएंट के टेक्स्ट से पहले रेंडर किया गया वैकल्पिक आइकन कंपोनेंट।',
            buttonLabel:
              'बटन वेरिएंट का टेक्स्ट, डिफ़ॉल्ट रूप से स्थानीयकृत "फ़ाइलें ब्राउज़ करें"; आइकन के साथ खाली स्ट्रिंग केवल-आइकन बटन छोड़ती है।',
            disabled: 'अपलोडर को अक्षम करता है।',
            readonly:
              'पिकर को फ़ोकस योग्य और फ़ाइल सूची को पढ़ने योग्य रखता है, पर फ़ाइलें जोड़ने और हटाने को रोकता है, disabled के विपरीत।',
            errorMsg:
              'फ़ील्ड के नीचे दिखाया गया त्रुटि संदेश, संकेत को बदलता है और फ़ील्ड को अमान्य चिह्नित करता है।',
            hint: 'फ़ील्ड के नीचे दिखाया गया सहायक टेक्स्ट, त्रुटि दिखने पर छिपा रहता है।',
            id: 'ड्रॉपज़ोन और लेबल for पर लागू id, छोड़े जाने पर स्वतः-उत्पन्न।',
            labelIcon: 'वैकल्पिक आइकन कॉम्पोनेंट जो लेबल टेक्स्ट से पहले दिखाया जाता है।',
            label: 'फ़ील्ड के ऊपर रेंडर किया गया टेक्स्ट लेबल।',
            maxFiles: 'फ़ाइलों की अधिकतम कुल संख्या; सीमा से अधिक फ़ाइलें अस्वीकृत होती हैं।',
            maxSize: 'बाइट्स में प्रति फ़ाइल अधिकतम आकार; बड़ी फ़ाइलें अस्वीकृत होती हैं।',
            multiple: 'एक बार में एक से अधिक फ़ाइल चुनने की अनुमति देता है।',
            progress:
              'File पहचान द्वारा कुंजीबद्ध प्रति-फ़ाइल अपलोड प्रगति मैप (0-100); प्रगति बार छिपाने के लिए छोड़ें।',
            required: 'फ़ील्ड को आवश्यक के रूप में चिह्नित करता है।',
            optional:
              'लेबल के बाद एक हल्का "(वैकल्पिक)" नोट जोड़ता है, जब तक कि required भी सेट न हो।',
            showConstraints:
              'नियंत्रण के नीचे स्वीकार्य फ़ाइल प्रकार और आकार व संख्या की सीमाएँ दिखाता है; जहाँ ये किसी संक्षिप्त स्थान को भर दें, वहाँ इसे बंद करें।',
            showThumbnails: 'फ़ाइल सूची में हर इमेज के आइकन की जगह उसका छोटा प्रीव्यू दिखाता है।',
            showFileList: 'ड्रॉपज़ोन के नीचे चयनित फ़ाइलों की सूची दिखाता है।',
            size: 'अपलोडर का दृश्य आकार।',
            variant:
              'अपलोडर की प्रस्तुति: ड्रैग-एंड-ड्रॉप ज़ोन, या फ़ाइल पिकर खोलने वाला कॉम्पैक्ट बटन।',
            value: 'वर्तमान फ़ाइल सूची, [(value)] के माध्यम से दो-तरफ़ा बाइंड करने योग्य।',
            fileRemoved:
              'जब किसी फ़ाइल को उसकी पंक्ति के हटाएं बटन के माध्यम से हटाया जाता है तो ट्रिगर होता है।',
            dragOverChanged:
              'तब चलता है जब कोई ड्रैग ड्रॉपज़ोन में आता या उससे बाहर जाता है, अपनी ड्रैग स्टाइलिंग रखने वाले रैपर के लिए।',
            rejected:
              'जब एक या अधिक फ़ाइलें सत्यापन में विफल होती हैं तो ट्रिगर होता है, प्रत्येक अस्वीकृति के कारण के साथ।',
            trackFile:
              'किसी फ़ाइल के लिए एक स्थिर ट्रैक कुंजी लौटाता है, जिसका उपयोग फ़ाइल सूची द्वारा आंतरिक रूप से किया जाता है।',
          },
          'form-field': {
            size: 'फ़ील्ड का दृश्य आकार; लेबल, कंट्रोल टेक्स्ट, स्पेसिंग और संदेश इसके साथ स्केल होते हैं।',
            errorMsg:
              'कंट्रोल के नीचे दिखाया गया त्रुटि संदेश, संकेत को बदलता है और फ़ील्ड को अमान्य चिह्नित करता है।',
            hint: 'कंट्रोल के नीचे दिखाया गया सहायक टेक्स्ट, त्रुटि दिखने पर छिपा रहता है।',
            id: 'लेबल और संदेश वायरिंग के लिए id आधार, छोड़े जाने पर स्वतः-उत्पन्न।',
            labelIcon: 'वैकल्पिक आइकन कॉम्पोनेंट जो लेबल टेक्स्ट से पहले दिखाया जाता है।',
            label: 'कंट्रोल के ऊपर रेंडर किया गया टेक्स्ट लेबल।',
            required: 'फ़ील्ड को आवश्यक के रूप में चिह्नित करता है।',
            optional:
              'लेबल के बाद एक हल्का "(वैकल्पिक)" नोट जोड़ता है, जब तक कि required भी सेट न हो।',
          },
          popover: {
            anchor: 'होस्ट एलिमेंट या ElementRef जिसके सापेक्ष पॉपओवर खुद को स्थिति देता है।',
            ariaBusy:
              'पॉपओवर सरफ़ेस की सामग्री अपडेट होते समय उसे व्यस्त चिह्नित करता है, जैसे परिणामों की प्रतीक्षा कर रही सूची, aria-busy के रूप में भेजा जाता है।',
            ariaLabel:
              'पॉपओवर सरफ़ेस के लिए सुलभ लेबल; जब पॉपओवर में कोई दृश्य शीर्षक न हो तो एक प्रदान करें।',
            ariaLabelledby:
              'उस एलिमेंट की id जो पॉपओवर सरफ़ेस को लेबल करता है, aria-labelledby के रूप में अग्रेषित।',
            clamp: 'जब पॉपओवर अन्यथा ओवरफ़्लो करता तो उसे व्यूपोर्ट के अंदर सीमित करता है।',
            closeOnEscape: 'Escape दबाने पर पॉपओवर को बंद करता है।',
            closeOnOutsideClick:
              'जब उपयोगकर्ता पॉपओवर और उसके एंकर दोनों के बाहर क्लिक करता है तो पॉपओवर को बंद करता है।',
            flip: 'जब अनुरोधित स्थान व्यूपोर्ट को ओवरफ़्लो करता है तो विपरीत दिशा में पलटता है।',
            matchAnchorWidth:
              'पॉपओवर की min-width को एंकर की चौड़ाई से मेल खाने के लिए सेट करता है।',
            maxWidth:
              'सतह की अधिकतम चौड़ाई, CSS लंबाई के रूप में, या एंकर तत्व की चौड़ाई तक सीमित रखने के लिए anchor।',
            offset: 'एंकर और पॉपओवर सरफ़ेस के बीच px में गैप।',
            open: 'क्या पॉपओवर वर्तमान में खुला है।',
            placement: 'अपने एंकर के सापेक्ष पॉपओवर की पसंदीदा स्थिति।',
            anchorPoint:
              'व्यूपोर्ट का वह बिंदु जिसके सापेक्ष एंकर के बजाय स्थिति दी जाती है, जैसे जहां संदर्भ मेनू का अनुरोध किया गया था; पेज स्क्रॉल होने पर यह एंकर से अपनी दूरी बनाए रखता है।',
            contextMenu:
              'पॉपओवर को संदर्भ मेनू की तरह व्यवहार कराता है: दिखते ही यह फ़ोकस लेता है और बंद होने पर लौटा देता है, और एंकर पर क्लिक या इसके बाहर कहीं भी राइट-क्लिक इसे बंद कर देता है।',
            openRequested:
              'जब eaContextMenuTrigger जैसा कोई ट्रिगर खोलने के बिंदु के साथ पॉपओवर खोलने का अनुरोध करता है तो ट्रिगर होता है; मूल को इसे [open] और [anchorPoint] में प्रतिबिंबित करना चाहिए।',
            role: 'पॉपओवर सरफ़ेस पर लागू ARIA भूमिका।',
            scrollBehavior:
              'खुले रहते हुए पॉपओवर स्क्रॉल और रीसाइज़ इवेंट पर कैसे प्रतिक्रिया देता है: reposition, close या ignore।',
            surfaceId:
              'पॉपओवर सरफ़ेस के लिए DOM id, ट्रिगर एलिमेंट द्वारा aria-controls के माध्यम से उपयोग किया जाता है।',
            trapFocus:
              'खुले रहते हुए Tab और Shift+Tab को सरफ़ेस के अंदर चक्रित रखता है, डायलॉग-शैली के पॉपओवर के लिए।',
            closeRequested:
              'जब पॉपओवर बंद होने का अनुरोध करता है तो ट्रिगर होता है; मूल को इसे [open] में प्रतिबिंबित करना चाहिए।',
          },
          'accordion-item': {
            icon: 'आइटम के हेडर बटन में लेबल से पहले दिखाया जाने वाला आइकन कंपोनेंट, जो आइटम के साथ आकार लेता है और सहायक तकनीकों से छिपा रहता है।',
            disabled: 'इस आइटम को अक्षम करता है, इसे टॉगल होने से रोकता है।',
            id: 'आइटम के हेडर बटन और पैनल पर लागू id, छोड़े जाने पर स्वतः-उत्पन्न।',
            label:
              'हेडर बटन में दिखाया गया सादा टेक्स्ट। समृद्ध सामग्री के लिए, slot="label" के साथ प्रोजेक्ट किया गया एलिमेंट इसकी जगह लेता है, और तब उसका टेक्स्ट बटन का नाम बनता है।',
            value: 'अद्वितीय कुंजी जो इस आइटम को उसके मूल अकॉर्डियन के भीतर पहचानती है।',
          },
          breadcrumbs: {
            size: 'ब्रेडक्रंब ट्रेल का दृश्य आकार।',
            ariaLabel:
              'ब्रेडक्रंब nav के लिए सुलभ लेबल, छोड़े जाने पर सक्रिय लोकेल के अनुवाद पर फ़ॉलबैक करता है।',
            items:
              'ब्रेडक्रंब प्रविष्टियों का ऐरे; href वाले आइटम लिंक के रूप में रेंडर होते हैं, अन्य बटन के रूप में, और अंतिम गैर-अंतःक्रियात्मक होता है।',
            separator: 'ब्रेडक्रंब आइटम के बीच रेंडर किए गए विभाजक की दृश्य शैली।',
            maxItems:
              'पथ में एक साथ दिखाए जाने वाले आइटम की अधिकतम संख्या; पहले आइटम के बाद के शुरुआती स्तर एक मेनू में चले जाते हैं, और पहला व आख़िरी आइटम हमेशा दिखते रहते हैं।',
            overflow:
              'जब पथ अपने कंटेनर से चौड़ा हो तो क्या होता है: menu पहले आइटम के बाद के शुरुआती स्तरों में से जितने ज़रूरी हों उतने एक मेनू में भेजता है और जगह मिलने पर उन्हें वापस लाता है; scroll सभी स्तर रखता है और क्षैतिज स्क्रॉल करता है।',
            clicked: 'जब कोई गैर-अक्षम, गैर-अंतिम ब्रेडक्रंब सक्रिय होता है तो ट्रिगर होता है।',
          },
          drawer: {
            animation:
              'ड्रॉअर के खुलने और बंद होने पर स्लाइड एनिमेशन: none (तत्काल), linear (स्थिर गति), या eased (अंत में धीमा होने वाला वक्र)।',
            ariaLabel: 'ड्रॉअर पैनल के लिए सुलभ लेबल जब उसका शीर्षक पर्याप्त वर्णनात्मक नहीं होता।',
            closeOnBackdrop: 'जब उपयोगकर्ता बैकड्रॉप पर क्लिक करता है तो ड्रॉअर बंद करता है।',
            closeOnEscape: 'जब उपयोगकर्ता Escape कुंजी दबाता है तो ड्रॉअर बंद करता है।',
            id: 'dialog एलिमेंट पर लागू id, छोड़े जाने पर स्वतः-उत्पन्न।',
            mode: 'ड्रॉअर पृष्ठ से कैसे संबंधित है: overlay एक धुंधले, फ़ोकस-ट्रैप किए गए पृष्ठ के ऊपर तैरता है, जबकि push गैर-मॉडल रूप से खुलता है और पृष्ठ की सामग्री को बगल में पुनः प्रवाहित करता है।',
            open: 'क्या ड्रॉअर खुला है, [(open)] के माध्यम से दो-तरफ़ा बाइंड करने योग्य।',
            position: 'व्यूपोर्ट का किनारा जिससे ड्रॉअर अंदर सरकता है।',
            pushTarget:
              'वह एलिमेंट जिसकी सामग्री push मोड में बगल में धकेली जाती है, CSS सेलेक्टर या एलिमेंट संदर्भ के रूप में, डिफ़ॉल्ट रूप से दस्तावेज़ बॉडी।',
            showClose: 'ड्रॉअर हेडर में बंद बटन दिखाता है।',
            size: 'अपनी मुख्य अक्ष के साथ ड्रॉअर पैनल का विस्तार: साइड ड्रॉअर के लिए चौड़ाई, तथा शीर्ष और नीचे के ड्रॉअर के लिए ऊँचाई।',
            closed:
              'जब ड्रॉअर बंद होता है तो ट्रिगर होता है, चाहे बंद बटन, बैकड्रॉप या Escape के माध्यम से हो।',
            opened: 'ड्रॉअर दिखने के बाद ट्रिगर होता है।',
          },
          'data-table': {
            remoteSort:
              'सॉर्टिंग ऐप पर छोड़ता है, जब पंक्तियां सर्वर से आती हैं: पंक्तियां दिए गए क्रम में रहती हैं, जबकि हेडर सॉर्ट दिखाते और बताते रहते हैं। sorted पर पंक्तियां लाएं।',
            resizable:
              'हर हेडर सेल के हैंडल से कॉलम की चौड़ाई बदलने देता है: उसे खींचकर, उस पर और फिर किनारे की जगह पर क्लिक करके, या तीर कुंजियों से।',
            widths:
              'कॉलम key के अनुसार px में चौड़ाई, [(widths)] से दो-तरफ़ा बाइंड करने योग्य; पहली बार कॉलम बदलने तक खाली।',
            expanded:
              'उन पंक्तियों के trackBy मान जिनका #rowDetail टेम्पलेट दिख रहा है, [(expanded)] के ज़रिए दो-तरफ़ा बाइंड करने योग्य।',
            expandOne:
              'एक बार में एक ही पंक्ति का विवरण खुला रखता है; दूसरी खोलने पर पिछली बंद हो जाती है।',
            ariaLabelledby:
              'उन तत्वों की id जिनका टेक्स्ट कंपोनेंट को नाम देता है, जैसे कोई शीर्षक, ariaLabel की जगह इस्तेमाल होती हैं।',
            selectable:
              'पंक्तियाँ चुनने के लिए शुरुआत में चेकबॉक्स कॉलम जोड़ता है, जिसके शीर्ष का चेकबॉक्स दिखाई गई सभी पंक्तियों को चुनता या उनका चयन हटाता है। इसके लिए trackBy आवश्यक है, जिसके मान चयन की कुंजी होते हैं।',
            selection:
              'चुनी गई पंक्तियों के trackBy मान, [(selection)] के ज़रिए दो-तरफ़ा बाइंड करने योग्य। data से बाहर जाने वाली पंक्तियाँ, जैसे किसी दूसरे पेज की, चुनी हुई रहती हैं।',
            rowLabel:
              'पंक्ति के चयन चेकबॉक्स के लेबल में उसका नाम देता है; डिफ़ॉल्ट रूप से पंक्ति का पहला कॉलम।',
            loading:
              'डेटा लोड होते समय उसकी जगह प्लेसहोल्डर पंक्तियां दिखाता है, और सहायक तकनीकों के लिए टेबल को व्यस्त चिह्नित करता है।',
            loadingRowCount: 'लोड होते समय दिखाई जाने वाली प्लेसहोल्डर पंक्तियों की संख्या।',
            rowContextMenu:
              'जब राइट-क्लिक, लंबे प्रेस या Shift+F10 से किसी बॉडी पंक्ति के संदर्भ मेनू का अनुरोध होता है, तब पंक्ति, उसके एलिमेंट, मेनू खोलने के बिंदु और इवेंट के साथ ट्रिगर होता है।',
            nowrap:
              'हर सेल को एक ही पंक्ति में रखता है, ताकि संकरा व्यूपोर्ट टेक्स्ट लपेटने के बजाय तालिका को बगल में स्क्रॉल करे।',
            layout:
              'कॉलम की चौड़ाई उनकी सामग्री के अनुसार तय करता है (auto), या हर कॉलम को उसकी चौड़ाई पर रखता है चाहे उसकी सेल में कुछ भी हो (fixed), ताकि लोड होते समय और संकरी स्क्रीन पर तालिका का आकार न बदले।',
            rowHref:
              'हर पंक्ति को एक लिंक लक्ष्य देता है, जो हर सेल में असली लिंक के रूप में रहता है ताकि ब्राउज़र उसे दिखा और खोल सके, जबकि सामान्य क्लिक अब भी rowActivate चलाता है। जिस पंक्ति के लिए यह null लौटाता है वह निष्क्रिय रहती है, बिना लिंक, होवर हाइलाइट, फ़ोकस या सक्रियण के।',
            sizingRows:
              'हर कॉलम की सबसे चौड़ी सामग्री वाली पंक्तियाँ, जो लेआउट में शामिल होती हैं पर कभी दिखाई नहीं जातीं, ताकि पृष्ठों के बीच और डेटा लोड होते समय कॉलम की चौड़ाई स्थिर रहे।',
            size: 'टेबल का दृश्य आकार; घनत्व पैडिंग और आइकन इसके साथ स्केल होते हैं।',
            clickable:
              'बॉडी पंक्तियों को क्लिक करने योग्य चिह्नित करता है: एक पॉइंटर कर्सर दिखाता है और क्लिक या Enter/Space पर rowActivate उत्सर्जित करता है।',
            rowActivate:
              'जब कोई क्लिक करने योग्य बॉडी पंक्ति क्लिक या कीबोर्ड द्वारा सक्रिय होती है तो पंक्ति डेटा के साथ ट्रिगर होता है।',
            navigable:
              'तालिका को रोविंग फ़ोकस और तीर-कुंजी सेल आंदोलन के साथ एक कीबोर्ड-नेविगेबल ग्रिड में बदल देता है।',
            bordered: 'हर सेल के चारों ओर एक बॉर्डर रेंडर करता है।',
            caption:
              'तालिका के ऊपर प्रदर्शित दृश्य कैप्शन; यह सहायक तकनीक के लिए उसे नाम भी देता है।',
            columns:
              'कॉलम परिभाषाएं जो प्रत्येक फ़ील्ड की कुंजी, लेबल और वैकल्पिक सॉर्टिंग या टेम्पलेट का वर्णन करती हैं।',
            data: 'तालिका में प्रदर्शित करने के लिए पंक्ति ऑब्जेक्ट का ऐरे।',
            density: 'पंक्ति और हेडर सेल पैडिंग को नियंत्रित करने वाला लंबवत घनत्व प्रीसेट।',
            hoverable: 'होवर पर पॉइंटर के नीचे की पंक्ति को हाइलाइट करता है।',
            noDataText:
              'खाली स्थिति में दिखाया गया टेक्स्ट, सक्रिय लोकेल के अनुवाद पर फ़ॉलबैक करता है।',
            sort: 'वर्तमान सॉर्ट स्थिति (कॉलम कुंजी और दिशा), [(sort)] के माध्यम से दो-तरफ़ा बाइंड करने योग्य।',
            stickyHeader: 'सामग्री स्क्रॉल होने पर हेडर पंक्ति को तालिका के शीर्ष पर स्थिर करता है।',
            striped: 'विषम और सम पंक्तियों पर वैकल्पिक पृष्ठभूमि छायांकन लागू करता है।',
            trackBy:
              'पंक्तियों को कुशलता से पहचानने के लिए Angular के परिवर्तन पहचान द्वारा उपयोग की गई पंक्ति प्रॉपर्टी कुंजी।',
            sorted: 'जब भी हेडर क्लिक के माध्यम से सॉर्ट कॉलम या दिशा बदलती है तो ट्रिगर होता है।',
          },
          'radio-group': {
            ariaLabel: 'जब कोई दृश्य लेबल रेंडर नहीं होता तो समूह के लिए सुलभ लेबल।',
            ariaLabelledby:
              'उन तत्वों की id जिनका टेक्स्ट फ़ील्ड को नाम देता है, जैसे कंपोनेंट के बाहर का लेबल, नेटिव aria-labelledby विशेषता को भेजी जाती हैं।',
            disabled: 'समूह में सभी रेडियो विकल्पों को अक्षम करता है।',
            readonly:
              'नियंत्रण को फ़ोकस योग्य और घोषित रखता है, पर बदलावों को रोकता है, disabled के विपरीत।',
            errorMsg:
              'समूह के नीचे दिखाया गया त्रुटि संदेश, संकेत को बदलता है और फ़ील्ड को अमान्य चिह्नित करता है।',
            hint: 'समूह के नीचे दिखाया गया सहायक टेक्स्ट, त्रुटि दिखने पर छिपा रहता है।',
            id: 'समूह एलिमेंट और उसके लेबल for पर लागू id, छोड़े जाने पर स्वतः-उत्पन्न।',
            labelIcon: 'वैकल्पिक आइकन कॉम्पोनेंट जो लेबल टेक्स्ट से पहले दिखाया जाता है।',
            label: 'समूह के ऊपर रेंडर किया गया टेक्स्ट लेबल।',
            name: 'समूह में सभी रेडियो इनपुट पर लागू साझा name विशेषता, छोड़े जाने पर स्वतः-उत्पन्न।',
            orientation: 'समूह के भीतर रेडियो विकल्पों की लेआउट दिशा।',
            required: 'समूह को आवश्यक के रूप में चिह्नित करता है।',
            optional:
              'लेबल के बाद एक हल्का "(वैकल्पिक)" नोट जोड़ता है, जब तक कि required भी सेट न हो।',
            size: 'समूह में सभी रेडियो विकल्पों पर लागू दृश्य आकार।',
            value: 'वर्तमान चयनित मान, [(value)] के माध्यम से दो-तरफ़ा बाइंड करने योग्य।',
            changed: 'जब उपयोगकर्ता एक विकल्प चुनता है तो नए मान के साथ ट्रिगर होता है।',
            select: 'दिए गए मान वाले विकल्प को प्रोग्रामेटिक रूप से चुनता है।',
          },
          segmented: {
            ariaLabel: 'जब कोई दृश्य लेबल रेंडर नहीं होता तो नियंत्रण के लिए सुलभ लेबल।',
            ariaLabelledby:
              'उन तत्वों की id जिनका टेक्स्ट फ़ील्ड को नाम देता है, जैसे कंपोनेंट के बाहर का लेबल, नेटिव aria-labelledby विशेषता को भेजी जाती हैं।',
            disabled: 'सेगमेंटेड नियंत्रण को अक्षम करता है।',
            readonly:
              'नियंत्रण को फ़ोकस योग्य और घोषित रखता है, पर बदलावों को रोकता है, disabled के विपरीत।',
            errorMsg:
              'फ़ील्ड के नीचे दिखाया गया त्रुटि संदेश, संकेत को बदलता है और फ़ील्ड को अमान्य चिह्नित करता है।',
            fullWidth: 'नियंत्रण को उसके कंटेनर की चौड़ाई भरने के लिए खींचता है।',
            hint: 'फ़ील्ड के नीचे दिखाया गया सहायक टेक्स्ट, त्रुटि दिखने पर छिपा रहता है।',
            id: 'नियंत्रण और लेबल for पर लागू id, छोड़े जाने पर स्वतः-उत्पन्न।',
            labelIcon: 'वैकल्पिक आइकन कॉम्पोनेंट जो लेबल टेक्स्ट से पहले दिखाया जाता है।',
            label: 'नियंत्रण के ऊपर रेंडर किया गया टेक्स्ट लेबल।',
            options: 'नियंत्रण के भीतर टॉगल बटन के रूप में रेंडर किए गए विकल्पों का ऐरे।',
            required: 'फ़ील्ड को आवश्यक के रूप में चिह्नित करता है।',
            optional:
              'लेबल के बाद एक हल्का "(वैकल्पिक)" नोट जोड़ता है, जब तक कि required भी सेट न हो।',
            size: 'सेगमेंटेड नियंत्रण का दृश्य आकार।',
            value: 'वर्तमान चयनित विकल्प मान, [(value)] के माध्यम से दो-तरफ़ा बाइंड करने योग्य।',
            changed: 'जब उपयोगकर्ता एक अलग विकल्प चुनता है तो नए मान के साथ ट्रिगर होता है।',
            select: 'दिए गए विकल्प को प्रोग्रामेटिक रूप से चुनता है।',
          },
          tree: {
            loadChildren:
              'जब hasChildren वाला लेकिन अभी बिना children का नोड खोला जाता है तब ट्रिगर होता है, ताकि ऐप उन्हें ला सके।',
            multiple: 'एक साथ कई नोड चुनने देता है, selectionStyle में तय तरीके से।',
            selectionStyle:
              'multiple ट्री में चयन का तरीका: checkbox हर नोड को चेकबॉक्स देता है और शाखा अपने अंदर की हर चीज़ को दर्शाती है; highlight फ़ाइल मैनेजर की तरह Ctrl, Cmd और Shift से पंक्तियाँ चुनता है।',
            selectedIds:
              'multiple ट्री के चुने गए नोड की id, [(selectedIds)] से दो-तरफ़ा बाइंड करने योग्य।',
            ariaLabel: 'ट्री विजेट के लिए सुलभ लेबल।',
            ariaLabelledby:
              'उन तत्वों की id जिनका टेक्स्ट फ़ील्ड को नाम देता है, जैसे कंपोनेंट के बाहर का लेबल, नेटिव aria-labelledby विशेषता को भेजी जाती हैं।',
            disabled: 'ट्री में सभी नोड्स को अक्षम करता है।',
            errorMsg:
              'फ़ील्ड के नीचे दिखाया गया त्रुटि संदेश, संकेत को बदलता है और फ़ील्ड को अमान्य चिह्नित करता है।',
            expandedIds:
              'वर्तमान विस्तारित शाखा नोड्स की Id, [(expandedIds)] के माध्यम से दो-तरफ़ा बाइंड करने योग्य।',
            hint: 'फ़ील्ड के नीचे दिखाया गया सहायक टेक्स्ट, त्रुटि दिखने पर छिपा रहता है।',
            id: 'नियंत्रण और लेबल for पर लागू id, छोड़े जाने पर स्वतः-उत्पन्न।',
            label: 'नियंत्रण के ऊपर रेंडर किया गया टेक्स्ट लेबल।',
            labelIcon: 'वैकल्पिक आइकन कॉम्पोनेंट जो लेबल टेक्स्ट से पहले दिखाया जाता है।',
            nodes: 'ट्री नोड डेटा ऑब्जेक्ट का ऐरे जो पदानुक्रम को परिभाषित करता है।',
            optional:
              'लेबल के बाद एक हल्का "(वैकल्पिक)" नोट जोड़ता है, जब तक कि required भी सेट न हो।',
            readonly:
              'नियंत्रण को फ़ोकस योग्य और घोषित रखता है, पर बदलावों को रोकता है, disabled के विपरीत।',
            required: 'फ़ील्ड को आवश्यक के रूप में चिह्नित करता है।',
            selectedId:
              'वर्तमान चयनित नोड की Id, [(selectedId)] के माध्यम से दो-तरफ़ा बाइंड करने योग्य।',
            size: 'ट्री का दृश्य आकार, टेक्स्ट और स्पेसिंग को आनुपातिक रूप से स्केल करता है।',
            nodeClick: 'जब उपयोगकर्ता एक नोड चुनता है तो नोड डेटा के साथ ट्रिगर होता है।',
          },
          step: {
            completed: 'चरण को पूर्ण के रूप में चिह्नित करता है, उसके दृश्य संकेतक को अपडेट करता है।',
            disabled: 'चरण को सक्रिय होने से रोकता है।',
            errorMsg:
              'चरण में क्या ठीक करना है यह बताने वाला संदेश, जो उसके लेबल के नीचे दिखता है और घोषित किया जाता है; सेट रहने तक चरण त्रुटि आइकन दिखाता है।',
            id: 'चरण पैनल और उसके टैब पर लागू id, छोड़े जाने पर स्वतः-उत्पन्न।',
            label: 'चरण संकेतक में दिखाया गया टेक्स्ट लेबल।',
            optional:
              'चरण को वैकल्पिक के रूप में चिह्नित करता है, चरण लेबल के नीचे एक संकेत के रूप में दिखाया जाता है।',
          },
          stepper: {
            activeStep:
              'वर्तमान सक्रिय चरण का शून्य-आधारित इंडेक्स, [(activeStep)] के माध्यम से दो-तरफ़ा बाइंड करने योग्य।',
            disabled: 'पूरे स्टेपर और सभी चरण नेविगेशन को अक्षम करता है।',
            id: 'स्टेपर होस्ट एलिमेंट पर लागू id, छोड़े जाने पर स्वतः-उत्पन्न।',
            linear:
              'उपयोगकर्ता के आगे बढ़ने से पहले प्रत्येक गैर-वैकल्पिक चरण को पूर्ण चिह्नित करने की आवश्यकता होती है।',
            orientation:
              'वह अक्ष जिस पर चरण व्यवस्थित होते हैं; जहाँ एक पंक्ति न समाए वहाँ उन्हें लंबवत रखें.',
            size: 'स्टेपर का दृश्य आकार, चरण संकेतकों और लेबल को एक साथ स्केल करता है।',
            changed:
              'जब उपयोगकर्ता किसी अलग चरण पर नेविगेट करता है तो नए सक्रिय चरण इंडेक्स के साथ ट्रिगर होता है।',
            canNavigateTo:
              'लौटाता है कि क्या दिए गए इंडेक्स पर चरण वर्तमान स्थिति से पहुंच योग्य है।',
            indexOf: 'दिए गए चरण का इंडेक्स लौटाता है, या -1 यदि यह पंजीकृत नहीं है।',
            selectStep: 'यदि दिए गए इंडेक्स पर चरण पहुंच योग्य है तो उसे सक्रिय करता है।',
          },
          'transfer-list': {
            ariaLabelledby:
              'उन तत्वों की id जिनका टेक्स्ट फ़ील्ड को नाम देता है, जैसे कंपोनेंट के बाहर का लेबल, नेटिव aria-labelledby विशेषता को भेजी जाती हैं।',
            disabled: 'पूरी ट्रांसफ़र सूची और सभी मूव नियंत्रणों को अक्षम करता है।',
            errorMsg:
              'फ़ील्ड के नीचे दिखाया गया त्रुटि संदेश, संकेत को बदलता है और फ़ील्ड को अमान्य चिह्नित करता है।',
            headingLevel:
              'दोनों पैन के शीर्षकों के लिए उपयोग किया गया शीर्षक स्तर ताकि वे आसपास की दस्तावेज़ रूपरेखा में फिट हों।',
            hint: 'फ़ील्ड के नीचे दिखाया गया सहायक टेक्स्ट, त्रुटि दिखने पर छिपा रहता है।',
            id: 'नियंत्रण और लेबल for पर लागू id, छोड़े जाने पर स्वतः-उत्पन्न।',
            items: 'दोनों पैन में उपलब्ध आइटम का पूरा पूल, id द्वारा पहचाना गया।',
            label: 'नियंत्रण के ऊपर रेंडर किया गया टेक्स्ट लेबल।',
            labelIcon: 'वैकल्पिक आइकन कॉम्पोनेंट जो लेबल टेक्स्ट से पहले दिखाया जाता है।',
            optional:
              'लेबल के बाद एक हल्का "(वैकल्पिक)" नोट जोड़ता है, जब तक कि required भी सेट न हो।',
            readonly:
              'नियंत्रण को फ़ोकस योग्य और घोषित रखता है, पर बदलावों को रोकता है, disabled के विपरीत।',
            required: 'फ़ील्ड को आवश्यक के रूप में चिह्नित करता है।',
            selectedIds:
              'वर्तमान में लक्ष्य (दाएं) ओर के आइटम की Id, [(selectedIds)] के माध्यम से दो-तरफ़ा बाइंड करने योग्य।',
            size: 'ट्रांसफ़र सूची का दृश्य आकार।',
            sourceLabel:
              'स्रोत (बाएं) पैन के ऊपर रेंडर किया गया शीर्षक, सक्रिय लोकेल के डिफ़ॉल्ट पर फ़ॉलबैक करता है।',
            targetLabel:
              'लक्ष्य (दाएं) पैन के ऊपर रेंडर किया गया शीर्षक, सक्रिय लोकेल के डिफ़ॉल्ट पर फ़ॉलबैक करता है।',
          },
          'virtual-list': {
            itemHeight:
              'हर पंक्ति की पिक्सेल ऊंचाई, या variableHeight के साथ अब तक न दिखी पंक्तियों के लिए एक सामान्य ऊंचाई।',
            variableHeight:
              'हर पंक्ति को उसकी सामग्री जितना ऊंचा होने देता है; पंक्तियां दिखने पर मापी जाती हैं।',
            items:
              'रेंडर करने के लिए डेटा आइटम का पूरा ऐरे; किसी भी समय केवल दृश्य स्लाइस माउंट होता है।',
            overscan:
              'तेज़ स्क्रॉलिंग के दौरान खाली किनारों को कम करने के लिए दृश्य विंडो के ऊपर और नीचे रेंडर की गई अतिरिक्त पंक्तियों की संख्या।',
            viewportHeight: 'स्क्रॉलिंग व्यूपोर्ट की पिक्सेल ऊंचाई।',
            scrollIndexChange:
              'जब भी उपयोगकर्ता स्क्रॉल करता है तो व्यूपोर्ट के शीर्ष पर दिखाई देने वाली पहली पंक्ति के इंडेक्स के साथ ट्रिगर होता है।',
            scrollToIndex:
              'व्यूपोर्ट को स्क्रॉल करता है ताकि दिए गए इंडेक्स पर पंक्ति शीर्ष पर दिखाई दे, सूची सीमाओं तक सीमित।',
          },
          'field-label': {
            forId:
              'संबद्ध नियंत्रण की id; सेट होने पर एक <label for> रेंडर करता है, अन्यथा एक <span>।',
            help: 'लेबल के पास एक जानकारी बटन से दिखाई जाने वाली सहायता, जो दिखने पर घोषित की जाती है, सादे टेक्स्ट या टेम्पलेट के रूप में।',
            icon: 'वैकल्पिक आइकन कॉम्पोनेंट जो लेबल टेक्स्ट से पहले दिखाया जाता है।',
            labelId:
              'रेंडर किए गए लेबल एलिमेंट पर लागू id ताकि नियंत्रण इसे aria-labelledby के माध्यम से संदर्भित कर सकें।',
            required: 'लेबल पर एक आवश्यक संकेतक दिखाता है।',
            optional:
              'लेबल के बाद एक हल्का "(वैकल्पिक)" नोट जोड़ता है, जब तक कि required भी सेट न हो।',
            text: 'लेबल एलिमेंट के अंदर रेंडर किया गया लेबल टेक्स्ट।',
          },
          'field-messages': {
            error:
              'प्रदर्शित करने के लिए त्रुटि संदेश; सेट होने पर, संकेत छिपा रहता है और संदेश को एक अलर्ट के रूप में घोषित किया जाता है।',
            hint: 'जब कोई त्रुटि मौजूद न हो तो फ़ील्ड के नीचे दिखाया गया सहायक टेक्स्ट।',
            id: 'त्रुटि और संकेत एलिमेंट के लिए aria id निकालने के लिए उपयोग की गई आधार id।',
          },
          dialog: {
            closeRequested:
              'manualClose के साथ हर बंद करने के अनुरोध पर चलता है, डायलॉग बंद किए बिना।',
            manualClose:
              'हर बंद होने की सूचना closeRequested से देता है और open के false होने तक डायलॉग खुला रखता है।',
            modal:
              'डायलॉग को बैकड्रॉप के साथ मोडल रूप में दिखाता है; false होने पर यह नॉन-मोडल रूप से तैरता है और पीछे का पेज स्क्रॉल करने योग्य और इंटरैक्टिव बना रहता है।',
            closeDisabled: 'अंतर्निहित बंद करने वाले बटन को निष्क्रिय करता है, जैसे सहेजने के दौरान।',
            ariaLabel: 'डायलॉग के लिए सुलभ लेबल जब उसके हेडर स्लॉट में दृश्य शीर्षक नहीं होता।',
            closeOnBackdrop:
              'जब उपयोगकर्ता पैनल के बाहर बैकड्रॉप क्षेत्र पर क्लिक करता है तो डायलॉग बंद करता है।',
            closeOnEscape: 'जब उपयोगकर्ता Escape दबाता है तो डायलॉग बंद करता है।',
            id: 'नेटिव dialog एलिमेंट पर लागू id, छोड़े जाने पर स्वतः-उत्पन्न।',
            open: 'क्या डायलॉग दिखाया गया है, [(open)] के माध्यम से दो-तरफ़ा बाइंड करने योग्य।',
            showClose: 'डायलॉग हेडर में बंद बटन दिखाता है।',
            width: 'डायलॉग पैनल के लिए चौड़ाई प्रीसेट।',
            closed:
              'जब डायलॉग बंद होता है तो ट्रिगर होता है, चाहे वह उपयोगकर्ता द्वारा या प्रोग्रामेटिक रूप से बंद किया गया हो।',
            opened: 'showModal() के माध्यम से डायलॉग दिखने के बाद ट्रिगर होता है।',
            'DialogService.open':
              'किसी कंपोनेंट को डायलॉग के रूप में दिखाता है और उसका DialogRef लौटाता है, जिसका result उस मान से पूरा होता है जिसके साथ डायलॉग बंद होता है, या खारिज होने पर undefined से। इनपुट मान और एक injector लेता है।',
            'DialogService.confirm':
              'तैयार डायलॉग में हाँ या ना वाला सवाल पूछता है और पुष्टि होने पर true, या रद्द अथवा खारिज होने पर false लौटाता है। शीर्षक, संदेश, बटन लेबल, danger वेरिएंट और चौड़ाई लेता है।',
            'DialogService.closeAll':
              'dialogs सिग्नल के हर डायलॉग को, सबसे नए से शुरू करके, बंद करता है और हर result को undefined से पूरा करता है।',
          },

          'toggle-chip': {
            ariaDescribedby:
              'उस एलिमेंट की id जो बताता है कि चिप क्या चालू करती है; इसे चिप के नाम के साथ पढ़ा जाता है।',
            ariaLabel: 'ऐसी चिप के लिए सुलभ लेबल जिसकी सामग्री में कोई दृश्य टेक्स्ट नहीं है।',
            changed: 'जब भी उपयोगकर्ता चिप को टॉगल करता है तो नई स्थिति के साथ ट्रिगर होता है।',
            disabled: 'चिप को अक्षम करता है और टॉगलिंग को अवरुद्ध करता है।',
            icon: 'वैकल्पिक आइकन कॉम्पोनेंट जो लेबल टेक्स्ट से पहले दिखाया जाता है।',
            selected: 'चिप चालू है या नहीं, [(selected)] के माध्यम से दो-तरफ़ा बाइंड करने योग्य।',
            size: 'चिप का दृश्य आकार।',
          },
        },
        direction: 'दिशा',
        knobDefaults: {
          'table-of-contents': {
            heading: 'इस पेज पर',
          },
          'sortable-list': {
            label: 'आज की योजना',
            hint: 'सबसे ज़रूरी चीज़ पहले रखें।',
          },
          'tag-input': {
            label: 'सामग्री',
            placeholder: 'एक लिखें और Enter दबाएं',
            hint: 'कई को अल्पविराम से अलग करें।',
          },
          lightbox: {
            ariaLabel: 'यात्रा की फ़ोटो',
          },
          calendar: {
            label: 'सामुदायिक कार्यक्रम',
          },
          carousel: {
            ariaLabel: 'सप्ताहांत की सैर',
          },
          autocomplete: {
            label: 'कुत्ते की नस्ल',
            placeholder: 'टाइप करना शुरू करें…',
            firstGroupLabel: 'हाल ही में उपयोग किए गए',
            secondGroupLabel: 'बाकी सब',
          },
          'avatar-group': {
            ariaLabel: 'टीम के सदस्य',
          },
          avatar: {
            alt: 'उपयोगकर्ता अवतार',
          },
          button: {
            label: 'मुझे दबाएं',
          },
          card: {
            headerText: 'कार्ड शीर्षक',
            bodyText: 'यह कार्ड की मुख्य सामग्री है। इसमें कोई भी पाठ या तत्व हो सकते हैं।',
            footerText: 'फुटर',
          },
          checkbox: {
            label: 'नियम और शर्तें स्वीकार करें',
          },
          'code-input': {
            label: 'सत्यापन कोड',
          },
          'color-picker': {
            label: 'रंग',
            placeholder: 'एक रंग चुनें…',
          },
          'command-palette': {
            placeholder: 'कमांड लिखें या खोजें…',
            emptyMessage: 'कोई मिलता-जुलता कमांड नहीं',
          },
          'date-picker': {
            label: 'अपॉइंटमेंट की तारीख',
          },
          'date-time-picker': { label: 'रिहर्सल', placeholder: 'तारीख और समय चुनें…' },
          divider: {
            label: 'या',
          },
          dropdown: {
            label: 'फल',
            placeholder: 'एक फल चुनें…',
            firstGroupLabel: 'हाल ही में उपयोग किए गए',
            secondGroupLabel: 'बाकी सब',
          },
          'empty-state': {
            title: 'अभी तक कोई आइटम नहीं',
            description: 'अपना पहला आइटम बनाकर शुरुआत करें।',
          },
          'file-uploader': {
            label: 'संलग्नक',
          },
          'form-field': {
            label: 'ईमेल पता',
            hint: 'हम इसका उपयोग केवल आपसे संपर्क करने के लिए करते हैं',
          },
          input: {
            label: 'लेबल',
            placeholder: 'टेक्स्ट दर्ज करें…',
          },
          menu: {
            ariaLabel: 'क्रिया मेनू',
          },
          'multi-select': {
            label: 'फल',
            placeholder: 'चुनें…',
            firstGroupLabel: 'हाल ही में उपयोग किए गए',
            secondGroupLabel: 'बाकी सब',
          },
          'number-input': {
            label: 'मान',
          },
          'progress-bar': {
            label: 'फ़ाइलें अपलोड हो रही हैं',
          },
          radio: {
            label: 'फल',
          },
          'range-slider': {
            label: 'मूल्य सीमा',
          },
          rating: {
            label: 'अपने अनुभव को रेट करें',
          },
          segmented: {
            label: 'देखें',
          },
          slider: {
            label: 'वॉल्यूम',
          },
          spinner: {
            label: 'लोडिंग',
          },
          stat: {
            label: 'आज के कदम',
            caption: 'कल की तुलना में',
          },
          switch: {
            label: 'मुझे टॉगल करें',
          },
          tag: {
            removeLabel: 'टैग हटाएं',
          },
          textarea: {
            label: 'संदेश',
            placeholder: 'अपना संदेश दर्ज करें…',
          },
          'time-picker': {
            label: 'समय',
            placeholder: 'समय चुनें…',
          },
          'toggle-chip': { label: 'डार्क मोड' },
          tooltip: {
            eaTooltip: 'टूलटिप होवर या फ़ोकस पर अतिरिक्त संदर्भ देते हैं',
          },
          'transfer-list': {
            label: 'भूमिकाएँ',
          },
          tree: {
            label: 'फ़ाइल ट्री',
          },
        },
      },
      sharedOptions: {
        fruitOptions: [
          { value: 'apple', label: 'सेब' },
          { value: 'banana', label: 'केला' },
          { value: 'cherry', label: 'चेरी' },
          { value: 'date', label: 'खजूर' },
        ],
        appleDescription: 'कुरकुरा और मीठा',
        bananaDescription: 'नरम और पका हुआ',
        viewOptions: [
          { value: 'day', label: 'दिन' },
          { value: 'week', label: 'सप्ताह' },
          { value: 'month', label: 'महीना' },
        ],
        themeOptions: [
          { value: 'light', label: 'लाइट' },
          { value: 'dark', label: 'डार्क' },
        ],
        monthOptions: [
          { value: 'jan', label: 'जनवरी' },
          { value: 'feb', label: 'फ़रवरी' },
          { value: 'mar', label: 'मार्च' },
          { value: 'apr', label: 'अप्रैल' },
          { value: 'may', label: 'मई' },
          { value: 'jun', label: 'जून' },
          { value: 'jul', label: 'जुलाई' },
          { value: 'aug', label: 'अगस्त' },
          { value: 'sep', label: 'सितंबर' },
          { value: 'oct', label: 'अक्टूबर' },
          { value: 'nov', label: 'नवंबर' },
          { value: 'dec', label: 'दिसंबर' },
        ],
        breadcrumbHome: 'होम',
        breadcrumbProducts: 'उत्पाद',
        breadcrumbElectronics: 'इलेक्ट्रॉनिक्स',
        breadcrumbComputers: 'कंप्यूटर',
        breadcrumbLaptops: 'लैपटॉप',
        breadcrumbMacBookPro: 'MacBook Pro',
        breadcrumbDashboard: 'डैशबोर्ड',
        breadcrumbSettings: 'सेटिंग',
        typedPlaceholderHints: [
          'हमें अपने प्रोजेक्ट के बारे में बताएं…',
          'हम किसमें मदद कर सकते हैं?',
          'अपनी पसंद के किसी डिज़ाइन का लिंक साझा करें…',
        ],
      },
    },
  },
};
