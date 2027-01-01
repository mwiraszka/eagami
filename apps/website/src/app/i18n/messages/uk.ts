import type { WebMessages } from '../web-messages.types';

export const uk: WebMessages = {
  common: {
    skipToContent: 'Перейти до основного вмісту',
    brandHome: 'Головна Eagami',
    primaryNavLabel: 'Основна',
    themeToggleTooltip: 'Перемкнути тему',
    themeToggleLabel: next =>
      `Перемкнути на ${next === 'light' ? 'світлий' : 'темний'} режим`,
    localeMenuLabel: 'Мова',
    localeMenuTooltip: 'Змінити мову',
    activeLocale: label => `Поточна мова: ${label}`,
    footer: {
      copyright: year => `© ${year} Eagami.`,
      allRightsReserved: 'Усі права захищені.',
      navLabel: 'Нижній колонтитул',
      siteHeading: 'Про нас',
      libraryHeading: 'Eagami UI',
      guidesHeading: 'Посібники',
      integrationsHeading: 'Інтеграції',
      resourcesHeading: 'Ресурси',
      legalHeading: 'Правова інформація',
      homeLink: 'Головна',
      contactLink: 'Контакти',
      sourceCodeLink: 'Вихідний код',
      npmLink: 'npm',
    },
    codeSnippet: {
      copyLabel: 'Скопіювати до буфера обміну',
      label: 'Приклад коду',
    },
    copyLinkLabel: 'Отримати URL-посилання на цей розділ',
  },
  home: {
    metaTitle: 'Eagami',
    metaDescription:
      'Елегантний вебдизайн і дім Eagami UI: легкої та доступної бібліотеки компонентів Angular.',
    hero: {
      tagline: 'елегантний вебдизайн.',
      ctaPrimary: "Зв'язатися",
      scrollHint: 'Прогорнути до послуг',
    },
    services: {
      title: 'Будівельні блоки',
      heading: 'Сайти на замовлення, з усіма функціями',
      lede: 'Кожен сайт проєктується й створюється з нуля. Оберіть потрібні функції й подивіться, як він оживає.',
      features: [
        {
          id: 'accounts',
          title: 'Облікові записи',
          hint: 'Вхід, реєстрація та адмінпанель',
        },
        {
          id: 'payments',
          title: 'Платежі',
          hint: 'Оформлення замовлення й регулярні платежі',
        },
        { id: 'bookings', title: 'Бронювання', hint: 'Запис на прийом і консультації' },
        { id: 'events', title: 'Календар подій', hint: 'Найближчі дати й подробиці' },
        {
          id: 'gallery',
          title: 'Фотогалереї',
          hint: 'Альбоми, що чудово виглядають усюди',
        },
        { id: 'reviews', title: 'Відгуки', hint: 'Оцінки від справжніх клієнтів' },
        { id: 'search', title: 'Пошук', hint: 'Знайти будь-що на сайті' },
        {
          id: 'cms',
          title: 'Керування контентом',
          hint: 'Оновлюйте сторінки без розробника',
        },
        {
          id: 'languages',
          title: 'Багатомовність',
          hint: 'Будь-яка мова, з автовизначенням',
        },
        { id: 'theming', title: 'Теми', hint: 'Темний режим і власні кольори' },
        { id: 'analytics', title: 'Аналітика', hint: 'Джерела трафіку й власні події' },
        { id: 'email', title: 'Електронна пошта', hint: 'Квитанції та сповіщення' },
        {
          id: 'chat',
          title: 'Онлайн-чат',
          hint: 'Відповідайте відвідувачам у реальному часі',
        },
        { id: 'maps', title: 'Карти й адреса', hint: 'Як дістатися та години роботи' },
        {
          id: 'pwa',
          title: 'Сайт як застосунок',
          hint: 'На головному екрані, навіть офлайн',
        },
      ],
      showMore: 'Показати ще',
      showFewer: 'Згорнути',
      uiNote: {
        before: 'Усі проєкти побудовані на',
        link: 'Eagami UI',
        after:
          ', власній бібліотеці компонентів, заради послідовної та сучасної візуальної мови на всьому сайті.',
      },
      demo: {
        brand: 'Ваша компанія',
        nav: ['Товари', 'Про нас'],
        greeting: 'Привіт.',
        tagline: 'Ласкаво просимо на ваш новий сайт.',
        product: 'Ваш товар',
        price: '32 $',
        addToCart: 'Додати в кошик',
        pay: 'Сплатити 32,00 $',
        checkoutNote: 'Безпечна оплата карткою або гаманцем',
        welcome: 'З поверненням, Sam',
        orders: '2 замовлення в дорозі',
        visitors: 'Відвідувачі за тиждень',
        aboutLabel: 'Про нас',
        aboutTitle: 'Наша історія',
        receiptSent: 'Квитанцію надіслано на sam@example.com',
        install: 'Встановити',
        search: 'Пошук',
        edit: 'Редагувати',
        chatGreeting: 'Вітаємо! Чим можемо допомогти?',
        bookTitle: 'Записатися на прийом',
        book: 'Записатися',
        eventsTitle: 'Найближчі події',
        events: ['День відкритих дверей', 'Майстер-клас', 'Літня презентація'],
        galleryTitle: 'Галерея',
        mapTitle: 'Як нас знайти',
        mapHours: 'Сьогодні працюємо з 9 до 17',
      },
    },
    process: {
      title: 'Шлях проєкту',
      heading: 'З вами від початку до кінця',
      websiteGroup: 'Розробка',
      maintenanceGroup: 'Обслуговування',
      steps: [
        {
          title: 'Домен і хостинг',
          description: 'Зареєстровані, налаштовані й ваші назавжди.',
        },
        { title: 'Бренд і дизайн', description: 'Логотип, палітра й кожен макет.' },
        { title: 'Створення', description: 'Швидкий, доступний і адаптивний.' },
        { title: 'Запуск', description: 'Необмежені правки аж до дня запуску.' },
        {
          title: 'Постійна підтримка',
          description: 'Хостинг, оновлення, правки й аналітика щомісяця.',
        },
      ],
    },
    projects: {
      title: 'Запущено',
      heading: 'eagami в дії',
      lede: 'Робочі сайти й застосунки, які ми спроєктували, створили й досі підтримуємо.',
      visit: domain => `Перейти на ${domain}`,
      recordingLabel: project => `Запис екрана: ${project}`,
      tags: {
        stripe: 'Підписки Stripe',
        affiliates: 'Партнерське відстеження',
        songRecognition: 'Розпізнавання пісень',
        audioAnalysis: 'Аналіз аудіо',
        playableChords: 'Програвання акордів',
        midiExport: 'Експорт у MIDI',
        cms: 'Редактор контенту',
        spreadsheetImports: 'Імпорт таблиць',
        gameReplays: 'Перегляд партій',
        avatarUploads: 'Завантаження аватарів',
        events: 'Календар подій',
        accounts: 'Облікові записи',
        emailAlerts: 'Email-сповіщення',
        friendRequests: 'Запити в друзі',
        tapToCall: 'Дзвінок одним дотиком',
        analytics: 'Аналітика без cookie',
        charts: 'Інтерактивні графіки',
        search: 'Пошук',
        richResults: 'Розширені результати пошуку',
        darkMode: 'Темний режим',
        installable: 'Сайт як застосунок',
        sectionMenus: 'Меню розділів',
        ticketSales: 'Продаж квитків',
        qrCheckIn: 'Вхід за QR-кодом',
        venueMaps: 'Мапи локацій',
        bilingual: 'Дві мови',
      },
      features: 'Features',
      stories: [
        {
          id: 'wawasocial',
          description:
            'Проводить різноманітні зустрічі у Варшаві, зокрема вечірки для самотніх, вечори настільних ігор і зустрічі для експатів.',
        },
        {
          id: 'chordbomb',
          description:
            'Розпізнає пісню, що грає поруч, і визначає її послідовність акордів.',
        },
        {
          id: 'londonchess',
          description: 'Осередок London Chess Club і шахових подій у London, ON.',
        },
        {
          id: 'brewskibets',
          description: 'Трекер дружніх ставок, що розраховуються пивом.',
        },
        {
          id: 'circaesthetics',
          description: 'Клініка косметичної інтервенційної радіології в London, ON.',
        },
      ],
    },
    contact: {
      title: 'Маєте на думці проєкт?',
      lede: 'Почнімо!',
      success: 'Дякуємо за повідомлення. Незабаром ви отримаєте відповідь.',
      nameLabel: "Ім'я",
      namePlaceholder: "Ваше ім'я",
      emailLabel: 'Електронна пошта',
      emailPlaceholder: 'you@example.com',
      emailInvalid: 'Введіть дійсну адресу електронної пошти',
      messageLabel: 'Повідомлення',
      placeholderHints: [
        'Привіт! Я працюю над побічним проєктом і не завадила б допомога з фронтендом...',
        'Шукаємо когось, хто створить сайт для нашого малого бізнесу...',
        'Коротке питання щодо бібліотеки компонентів, перш ніж я візьмуся...',
      ],
      submit: 'Надіслати повідомлення',
      sentToast: 'Повідомлення надіслано',
      errorMessage:
        'Вибачте, щось пішло не так. Напишіть, будь ласка, безпосередньо на info@eagami.com.',
    },
  },
  privacy: {
    metaTitle: 'Політика конфіденційності | Eagami',
    metaDescription: 'Що збирає eagami.com і чого не збирає.',
    title: 'Політика конфіденційності',
    lastUpdated: date => `Останнє оновлення: ${date}`,
    languageNote:
      'Ця політика ведеться лише англійською мовою. Будь-який переклад надається виключно для зручності.',
  },
  terms: {
    metaTitle: 'Умови використання | Eagami',
    metaDescription: 'Умови користування eagami.com і бібліотекою компонентів Eagami UI.',
    title: 'Умови використання',
    lastUpdated: date => `Останнє оновлення: ${date}`,
    languageNote:
      'Ці умови ведуться лише англійською мовою. Будь-який переклад надається виключно для зручності.',
  },
  notFound: {
    metaTitle: 'Сторінку не знайдено | Eagami',
    metaDescription: 'Сторінку не знайдено.',
    eyebrow: '404',
    title: 'Сторінку не знайдено',
    lede: 'Сторінка, яку ви шукали, не існує або була переміщена.',
    cta: 'На головну',
  },
  ui: {
    changelog: {
      title: 'Журнал змін',
      metaTitle: 'Журнал змін | Eagami UI',
      metaDescription: 'Історія випусків бібліотеки компонентів Angular Eagami UI.',
      lede: (pkg, version, history) =>
        `Нижче наведено всі помітні зміни бібліотеки ${pkg}, починаючи з версії ${version}. Повну історію можна переглянути у ${history}.`,
      historyInline: 'файлі CHANGELOG.md на GitHub',
      migrationGuide: 'Посібник з міграції',
    },
    shell: {
      changelog: 'Журнал змін',
      sidebarLabel: 'Бічна панель документації',
      menu: 'Меню документації',
      navLabel: 'Документація',
      overview: 'Огляд',
      setup: 'Налаштування',
      designTokens: 'Дизайн-токени',
      themeBuilder: 'Конструктор теми',
      icons: 'Іконки',
      i18n: 'Інтернаціоналізація',
      accessibility: 'Доступність',
      components: 'Компоненти',
    },
    index: {
      metaTitle: 'Eagami UI',
      metaDescription:
        'Легка, доступна бібліотека компонентів Angular на основі CSS-змінних.',
      title: 'Огляд',
      ledeBefore: 'це легка, доступна бібліотека компонентів Angular.',
      ledeAfter:
        'Розумні налаштування за замовчуванням від початку, з повністю налаштовуваним дизайном під будь-який бренд.',
      principlesHeading: 'Принципи дизайну',
      principles: [
        {
          title: 'Доступний',
          body: 'Навігація клавіатурою, керування фокусом, підтримка зчитувачів екрана й обробка зменшеного руху вбудовані в кожен компонент.',
        },
        {
          title: 'Легкий',
          body: 'Кожен компонент імпортується незалежно, і збірка постачає лише те, що ви використовуєте.',
        },
        {
          title: 'Налаштовуваний',
          body: 'Повністю налаштовуваний за допомогою дизайн-токенів зі збереженням єдиного вигляду на кожній сторінці. Світлий і темний варіанти постачаються разом і за замовчуванням орієнтуються на системні налаштування користувача.',
        },
        {
          title: 'Локалізований',
          body: 'Вбудований текст компонентів постачається всіма підтримуваними мовами.',
        },
        {
          title: 'Сучасний',
          body: 'Регулярно оновлюється з найновішими можливостями Angular і сучасними вебстандартами.',
        },
        {
          title: 'Відкритий',
          body: 'Кожен компонент це чистий Angular і CSS без прив’язки до постачальника, тож вихідний код можна читати, копіювати чи змінювати, як і будь-який інший код у вашому проєкті.',
        },
      ],
      showcase: {
        button: 'Натисни мене',
        toggle: 'Перемкни мене',
        tick: 'Постав позначку',
        tag: 'Тег',
        badge: 'Бейдж',
        tooltip: 'Додаткова інформація, показана у спливаючій підказці',
        exploreMore: '...дослідіть більше компонентів',
        list: 'Список',
        grid: 'Сітка',
        table: 'Таблиця',
        radioThis: 'Це',
        radioThat: 'Те',
        option1: 'Варіант 1',
        option2: 'Варіант 2',
        option3: 'Варіант 3',
        toastButton: 'Кнопку натиснуто',
        toastToggleOn: 'Перемикач увімкнено',
        toastToggleOff: 'Перемикач вимкнено',
        toastTickOn: 'Прапорець поставлено',
        toastTickOff: 'Прапорець знято',
        ariaView: 'Демоперегляд',
        ariaSlider: 'Демоповзунок',
        ariaRating: 'Демооцінювання',
        ariaLayout: 'Демомакет',
        ariaColor: 'Демоколір',
        ariaSelect: 'Демовибір',
        ariaDate: 'Демодата',
        ariaMultiSelect: 'Демо-множинний вибір',
        msMusic: 'Музика',
        msTravel: 'Подорожі',
        msFood: 'Їжа',
      },
      theme: {
        heading: 'Зробіть по-своєму',
        ledeBefore: '',
        ledeLink: 'Токени дизайну',
        ledeAfter:
          ' — це те, що надає кожному проєкту Eagami особливий характер: налаштовувані кольори, шрифти, відступи, заокруглення, тіні та анімація, застосовані до всього сайту чи застосунку. Змініть кілька нижче й подивіться, як вони впливають на компоненти.',
        brandColor: 'Колір бренду',
        radius: 'Радіус заокруглення',
        font: 'Шрифт',
        fontDefault: '(за замовчуванням)',
        reset: 'Скинути',
      },
      comparison: {
        heading: 'Порівняння',
        lede: 'Рішення, що визначають повсякденну роботу з бібліотекою компонентів Angular, поруч одне з одним.',
        featureColumn: 'Характеристика',
        rows: [
          {
            feature: 'Модель стилізації',
            eagami: 'Користувацькі властивості CSS',
            material: 'Sass і токени Material 3',
            primeng: 'Дизайн-токени та пресети тем',
            spartan: 'Tailwind CSS, копіюється в застосунок',
          },
          {
            feature: 'Вбудовані переклади',
            eagami: '15 мов, перемикаються під час виконання',
            material: 'Додаєте самі',
            primeng: 'Додаєте самі',
            spartan: 'Додаєте самі',
          },
          {
            feature: 'Потребує CSS-фреймворк',
            eagami: 'Ні',
            material: 'Ні',
            primeng: 'Ні',
            spartan: 'Tailwind CSS',
          },
          {
            feature: 'Залежності поза Angular',
            eagami: 'Немає',
            material: 'Angular CDK',
            primeng: 'Angular CDK і пакети PrimeUIX',
            spartan: 'Angular CDK, Tailwind CSS і допоміжні пакети',
          },
        ],
      },
    },
    setup: {
      metaTitle: 'Налаштування | Eagami UI',
      metaDescription:
        'Встановіть @eagami/ui, підключіть глобальну таблицю стилів і шрифти та перезавантажуйте вкладки, що лишилися відкритими під час розгортання.',
      title: 'Налаштування',
      ngAddLabel: 'Встановіть і налаштуйте все однією командою:',
      manualLabel: 'Або налаштуйте вручну:',
      installLabel: 'Встановіть пакет:',
      or: 'або',
      stylesheetLabel: {
        before: 'Додайте глобальну таблицю стилів у',
        after: ':',
      },
      fontsLabel: {
        before: 'Завантажте шрифти у',
        after: ':',
      },
      reloadLabel: {
        before:
          'Зареєструйте перезавантаження вкладок, що лишилися відкритими під час розгортання, у',
        after: ':',
      },
      firstComponentHeading: 'Ваш перший компонент',
      formsHeading: 'Форми',
      formsBody:
        'Компоненти форм працюють із сигнальними, реактивними та шаблонними формами. У сигнальній формі позначка обов’язкового поля, вимкнений стан, обмеження та повідомлення про помилки беруться з поля.',
    },
    integrations: {
      heading: 'За межами Angular',
      intro:
        'Дизайн-токени Eagami не залежать від фреймворку. Скопіюйте самодостатній посібник з інтеграції у проєкт без Angular або використовуйте машинозчитуваний експорт токенів напряму.',
      reactLink: 'Посібник з інтеграції з React',
      flutterLink: 'Посібник з інтеграції з Flutter',
      tokensLink: 'Дизайн-токени у форматі JSON',
    },
    themeBuilder: {
      metaTitle: 'Конструктор теми | Eagami UI',
      metaDescription:
        'Створіть перевірену за WCAG палітру для світлої та темної теми на основі кольорів вашого бренду й скопіюйте конфігурацію провайдера або CSS.',
      title: 'Конструктор теми',
      lede: 'Виберіть кольори бренду, і Eagami UI побудує повну шкалу 50–900 у просторі OKLCH, перевірить її контраст за WCAG у світлій і темній темі та надасть готову конфігурацію <code>provideEagamiUi()</code>.',
      primaryLabel: 'Основний колір',
      secondaryLabel: 'Додатковий колір',
      focusLabel: 'Колір фокуса',
      focusHint:
        "Необов'язково. Залиште порожнім, щоб фокус відображався основним кольором.",
      contrastPass: 'Відповідає контрасту WCAG 2.2 AA у світлій і темній темі',
      contrastFailIntro: 'Деякі поєднання не досягають порога контрасту WCAG AA:',
      previewHeading: 'Попередній перегляд',
      previewButton: 'Почати',
      previewSwitch: 'Сповіщення',
      previewTimeline1: 'Акаунт',
      previewTimeline2: 'Профіль',
      previewTimeline3: 'Готово',
      previewNavOverview: 'Огляд',
      previewNavEvents: 'Події',
      previewNavMembers: 'Учасники',
      previewTitle: 'З поверненням',
      previewBody: 'Ось як ваша спільнота зросла цього тижня.',
      previewLink: 'Усі звіти',
      previewChartTitle: 'Нові учасники',
      previewSeriesThisWeek: 'Цей тиждень',
      previewSeriesLastWeek: 'Минулий тиждень',
      previewDateLabel: 'Наступна зустріч',
      previewTimelineTitle: 'Перші кроки',
      exportHeading: 'Експорт',
      exportConfigLabel: 'Конфігурація Angular',
      exportCssLabel: 'CSS-змінні',
    },
    tokens: {
      metaTitle: 'Дизайн-токени | Eagami UI',
      metaDescription:
        'CSS-змінні для кольорів, типографіки, відступів, висоти, форми та руху.',
      title: 'Дизайн-токени',
      lede: 'Дизайн-токени — це CSS-змінні, що керують кожним компонентом бібліотеки: кольори, типографіка, відступи, висота, форма та рух. Посилайтеся на ці токени у власних стилях через <code>var(--token-name)</code>, щоб зберігати візуальну послідовність у всьому застосунку.',
      sections: {
        theming: 'Темізація',
        palette: 'Палітра бренду',
        colors: 'Кольори',
        typography: 'Типографіка',
        spacing: 'Відступи',
        elevation: 'Висота',
        shape: 'Форма',
        motion: 'Рух',
      },
      themingRootBefore:
        'Кожен дизайн-токен Eagami можна перевизначити, тож бібліотека адаптується під будь-який бренд. Перевизначте будь-який токен на <code>:root</code>, щоб переоформити всю бібліотеку:',
      themingScopedBefore:
        'Або обмежте перевизначення окремими компонентами, де це доречно:',
      paletteIntro:
        'Передайте єдиний hex-код бренду до <code>provideEagamiUi()</code>, і бібліотека виведе повну шкалу з десяти відтінків (від 50 до 900) у просторі <a href="https://www.w3.org/TR/css-color-4/#ok-lab" target="_blank" rel="noopener noreferrer"><span>OKLCH</span></a>, утримуючи відтінок і насиченість сталими, поки крокує яскравість. Виведені відтінки живлять кожен токен <code>--color-brand-*</code> як у світлому, так і в темному режимі:',
      paletteOverrides:
        'Зафіксуйте конкретні відтінки або перепризначте, який виведений відтінок стоїть за кожною семантичною роллю:',
      paletteFocus:
        'Кільця фокуса мають основний колір. Якщо відтінок бренду нагадує помилку чи попередження, задайте фокусу власний колір:',
      paletteContrast:
        'Кожна пара бренд-роль (текст на поверхні, поверхня на полотні) перевіряється на відповідність <a href="https://www.w3.org/TR/WCAG22/" target="_blank" rel="noopener noreferrer"><span>WCAG 2.2 Level AA</span></a> під час старту. Невдала комбінація викидає помилку ще до завантаження застосунку, тож баг контрасту в кольорі бренду виявляється на старті, а не у продакшені.',
      paletteBuilderIntro: 'Створюйте й переглядайте палітру візуально в',
      paletteBuilderLink: 'конструкторі теми',
      elevationDrop: 'Падаючі тіні',
      elevationRelief: 'Фаска та заглиблення',
      elevationReliefBefore:
        '<code>--shadow-bevel</code> поєднує внутрішнє підсвічування (зверху) з внутрішньою тінню (знизу) для поверхонь, що мають читатися як підняті. <code>--shadow-well</code> інвертує освітлення для заглибленого вигляду. Поєднайте з <code>--shadow-*</code> для навколишньої падаючої тіні: <code>box-shadow: var(--shadow-bevel), var(--shadow-sm);</code>',
      colorsPrimary: 'Основний',
      colorsSecondary: 'Додатковий',
      colorsNeutral: 'Нейтральний',
      colorsSemantic: 'Семантичний',
      typographyFamilies: 'Гарнітури',
      typographySizes: 'Розміри',
      typographyWeights: 'Насиченість',
      typographyComposites: 'Складені стилі',
      typographyCompositesBefore:
        'Складені токени об’єднують розмір, насиченість, висоту рядка (а інколи й гарнітуру) для конкретної ролі. <code>--text-section-heading-*</code> це перший складений токен, що фіксує гарнітуру: використовуйте його для підзаголовка <code>&lt;h2&gt;</code> на сторінках документації та маркетингу.',
      typographySectionHeadingSample: 'Заголовок розділу в стилі бренду',
      motionSimulate: 'Симулювати',
      motionDurations: 'Тривалості',
      motionEasings: 'Згладжування',
      integrationsIntro:
        'Усі наведені вище дизайн-токени не залежать від фреймворку. Для проєктів без Angular просто передайте самодостатній посібник з інтеграції своєму ШІ-агенту або дозвольте йому напряму використовувати машинозчитуваний експорт токенів.',
    },
    icons: {
      metaTitle: 'Іконки | Eagami UI',
      metaDescription: 'Набір іконок, що постачається з @eagami/ui.',
      title: 'Іконки',
      lede: 'Самостійні компоненти Angular, що успадковують свій колір і масштабуються разом з <code>font-size</code>, тож вони рендеряться в будь-якому розмірі. Більшість походить з <a href="https://feathericons.com/" target="_blank" rel="noopener noreferrer"><span>Feather Icons</span></a> від <a href="https://github.com/colebemis" target="_blank" rel="noopener noreferrer"><span>Cole Bemis</span></a> за <a href="https://github.com/feathericons/feather/blob/master/LICENSE" target="_blank" rel="noopener noreferrer"><span>ліцензією MIT</span></a>; решта це оригінальні іконки Eagami UI. Іконки Feather також можна малювати тоншими або товщими штрихами. Клацніть іконку, щоб скопіювати її селектор.',
      filterLabel: 'Фільтрувати іконки',
      filterPlaceholder: 'Шукати іконки',
      filterClearLabel: 'Очистити пошук',
      categoryFeather: 'Feather',
      categoryEagami: 'Eagami UI',
      categoryBrand: 'Бренд',
      countAll: count => `${count} іконок`,
      countFiltered: (shown, total) => `${shown} з ${total} іконок`,
      noResults: 'Жодна іконка не відповідає вашому пошуку',
      brandTitle: 'Іконки брендів',
      brandIntro:
        'Іконки брендів у списку нижче зображують торговельні марки третіх сторін і надаються лише для номінативного використання, тобто для позначення бренду, який вони представляють в інтерфейсі (кнопка «Увійти через Google», посилання «Поділитися у Facebook» тощо). Вони не ліцензовані для загального декоративного використання. Споживачі відповідають за дотримання настанов кожного бренду:',
      brandLinks: {
        brandAssets: 'Матеріали бренду',
        brandCenter: 'Центр бренду',
        brandGuidelines: 'Настанови щодо бренду',
        brandResources: 'Ресурси бренду',
        brandToolkit: 'Набір матеріалів бренду',
        brandingGuidelines: 'Настанови щодо брендингу',
        cncfBrandGuidelines: 'Настанови щодо бренду CNCF',
        designGuidelines: 'Настанови з дизайну',
        logoAndBrandAssets: 'Логотип і матеріали бренду',
        logoAndUsage: 'Логотип і його використання',
        logoCenter: 'Центр логотипів',
        logosAndGraphics: 'Логотипи та графіка',
        logosAndUsage: 'Логотипи та їх використання',
        logosAndUsagePolicy: 'Правила використання логотипів',
        mediaKit: 'Медіакіт',
        mediaResources: 'Медіаресурси',
        pressKit: 'Матеріали для преси',
        signInBrandingGuidelines: 'Настанови щодо оформлення кнопки входу',
        trademarkAndBrandGuidelines: 'Правила використання торговельних марок і бренду',
        website: 'Вебсайт',
      },
    },
    i18n: {
      metaTitle: 'Інтернаціоналізація | Eagami UI',
      metaDescription:
        'Вбудований текст компонентів 15 мовами, з перемиканням під час виконання та перевизначеннями для окремих рядків.',
      title: 'Інтернаціоналізація',
      lede: 'Кожен вбудований рядок (ARIA-мітки, заповнювачі, порожні стани, елементи керування вибору дати) постачається 15 мовами. Встановіть одну для всього застосунку, перемикайте під час виконання або перевизначайте окремі рядки.',
      supportedHeading: 'Підтримувані мови',
      quickSetupHeading: 'Швидке налаштування',
      quickSetupBefore:
        'Додайте <code>provideEagamiUi()</code> до конфігурації застосунку та зареєструйте мови, які ви використовуєте, через <code>locales</code>. Англійська включена завжди, а до збірки додаються лише ті мови, які ви реєструєте.',
      lazyHeading: 'Ліниве завантаження',
      lazyBefore:
        'Зареєструйте <code>localeLoaders</code> замість <code>locales</code>: мова завантажується під час першої активації й не потрапляє до початкового бандла. Спрямуйте кожен завантажувач на модуль, що реекспортує один мовний пакет, а коли перемикання має бути миттєвим, попередньо завантажте його через <code>loadLocale()</code>.',
      liveDemoHeading: 'Жива демонстрація',
      liveDemoIntro:
        'Оберіть мову й поспостерігайте, як компоненти нижче підхоплюють відповідні рядки та форматування дати.',
      runtimeSwitchHeading: 'Перемикання під час виконання',
      runtimeSwitchBefore:
        'Інжектуйте <code>EagamiI18nService</code> та викличте <code>setLocale()</code>. Активна мова це сигнал, тож кожен компонент перерендериться з новими рядками без перезавантаження.',
      perStringHeading: 'Перевизначення для окремих рядків',
      perStringBefore:
        'Передайте об’єкт <code>messages</code> разом з мовою, щоб замінити окремі рядки. Усе, що ви пропустите, повертається до значень за замовчуванням мови.',
      perStringAfter:
        'Більшість компонентів також надає окремі вхідні параметри повідомлень (наприклад, <code>placeholder</code> на <code>&lt;ea-dropdown&gt;</code>) для разових перевизначень у місці виклику.',
      frenchSpacingHeading: 'Помічник французьких відступів',
      frenchSpacingBody:
        'Французька типографіка очікує вузький нерозривний пробіл перед <code>? ! : ; »</code> та після <code>«</code>. Експортований помічник <code>frenchSpacing()</code> перетворює звичайні пробіли у ваших власних французьких рядках (вбудовані французькі повідомлення бібліотека опрацьовує внутрішньо).',
      demoLocaleLabel: 'Мова',
      demoDirectionLabel: 'Напрямок',
    },
    accessibility: {
      metaTitle: 'Доступність | Eagami UI',
      metaDescription:
        'Відповідність WCAG 2.2 AA, повна підтримка клавіатури та компоненти, дружні до зчитувачів екрана, перевірені з кожним релізом.',
      title: 'Доступність',
      lede: 'Кожен компонент побудований за провідними стандартами вебдоступності: коректна семантика, повна підтримка клавіатури, керування фокусом та оголошення для зчитувачів екрана працюють одразу, без додаткових налаштувань.',
      conformanceHeading: 'Відповідність',
      conformanceBody:
        'Бібліотека відповідає <a href="https://www.w3.org/TR/WCAG22/" target="_blank" rel="noopener">WCAG 2.2 Level AA</a>, стандарту, якому мусить відповідати більшість організацій, і дотримується офіційних настанов W3C для кожного типу елементів керування, від діалогових вікон і меню до повзунків і пікерів дат. Оголошення для зчитувачів екрана постачаються всіма підтримуваними мовами, тож допоміжні технології завжди говорять мовою користувача.',
      builtInHeading: 'Вбудована доступність',
      builtInItems: [
        {
          title: 'Семантика',
          body: 'Нативні елементи, де це можливо, явні ARIA-ролі, стани та властивості, де ні. Стани на кшталт expanded, selected, checked, invalid і busy завжди доступні програмно, ніколи лише через стилі.',
        },
        {
          title: 'Підтримка клавіатури',
          body: 'Повні клавіатурні патерни APG: рухомий tabindex, навігація стрілками, Home і End, Escape для закриття та Enter або пробіл для активації, з обробкою стрілок з урахуванням RTL.',
        },
        {
          title: 'Керування фокусом',
          body: 'Модальні вікна та пікери утримують фокус, поки відкриті, і повертають його на тригер після закриття. Індикатори фокуса завжди видимі й ніколи не приховуються.',
        },
        {
          title: 'Оголошення для зчитувачів екрана',
          body: 'Тости, сповіщення, помилки валідації та асинхронні зміни стану оголошуються через живі регіони з відповідним рівнем ввічливості.',
        },
        {
          title: 'Зменшений рух',
          body: 'Анімації всюди поважають медіазапит prefers-reduced-motion.',
        },
        {
          title: 'Контраст',
          body: 'Стандартні світла й темна теми відповідають вимогам контрасту WCAG, а інструменти тем позначають комбінації, що опускаються нижче AA.',
        },
      ],
      labelsHeading: 'Доступні імена',
      labelsBefore:
        'Компоненти, що рендерять текст, маркують себе самі. Усе, що складається лише з іконки або графіки, надає вхідний параметр <code>aria-label</code> (з локалізованими значеннями за замовчуванням для вбудованих елементів керування, як-от кнопки очищення, закриття та відхилення), а поля форм автоматично зв’язують <code>label</code>, підказки й повідомлення про помилки з елементом керування через <code>aria-describedby</code>.',
      labelsAfter:
        'Надайте <code>label</code> або <code>aria-label</code> для елементів керування без видимого тексту, а компонент подбає про решту: імена, підказки й повідомлення про помилки залишаються автоматично зв’язаними.',
      testingHeading: 'Перевірено з кожним релізом',
      testingBody:
        'Кожен компонент перевіряється за галузевими правилами доступності при кожній зміні, а реліз виходить лише тоді, коли всі перевірки пройдено, тож доступність, яку ви бачите тут, зберігається в міру розвитку бібліотеки.',
    },
    component: {
      metaTitle: name => `Компонент ${name} | Eagami UI`,
      metaDescription: name =>
        `Компонент Angular ${name}: жива демонстрація, довідник API і темізація через CSS-змінні.`,
      names: {
        accordion: 'Акордеон',
        alert: 'Сповіщення',
        autocomplete: 'Автодоповнення',
        avatar: 'Аватар',
        'avatar-editor': 'Редактор аватара',
        'avatar-group': 'Група аватарів',
        badge: 'Значок',
        'bar-chart': 'Стовпчикова діаграма',
        breadcrumbs: 'Хлібні крихти',
        button: 'Кнопка',
        calendar: 'Календар',
        'candlestick-chart': 'Свічковий графік',
        card: 'Картка',
        carousel: 'Карусель',
        checkbox: 'Прапорець',
        'code-input': 'Введення коду',
        'color-picker': 'Вибір кольору',
        'command-palette': 'Палітра команд',
        'copy-button': 'Кнопка копіювання',
        'data-table': 'Таблиця даних',
        'date-picker': 'Вибір дати',
        'date-time-picker': 'Вибір дати й часу',
        dialog: 'Діалог',
        divider: 'Роздільник',
        drawer: 'Висувна панель',
        dropdown: 'Випадний список',
        'eagami-wordmark': 'Логотип Eagami',
        'empty-state': 'Порожній стан',
        'file-uploader': 'Завантаження файлів',
        'form-field': 'Поле форми',
        gauge: 'Шкала',
        heatmap: 'Теплова карта',
        input: 'Поле введення',
        lightbox: 'Перегляд фотографій',
        'line-chart': 'Лінійний графік',
        menu: 'Меню',
        'multi-select': 'Множинний вибір',
        'number-input': 'Числове поле',
        paginator: 'Пагінація',
        'pie-chart': 'Кругова діаграма',
        popover: 'Поповер',
        'progress-bar': 'Індикатор виконання',
        radio: 'Радіокнопка',
        'range-slider': 'Повзунок діапазону',
        rating: 'Рейтинг',
        'scatter-chart': 'Точкова діаграма',
        segmented: 'Сегментований перемикач',
        skeleton: 'Скелетон',
        slider: 'Повзунок',
        'sortable-list': 'Список із сортуванням',
        sparkline: 'Спарклайн',
        spinner: 'Індикатор завантаження',
        splitter: 'Роздільник панелей',
        stat: 'Показник',
        stepper: 'Покроковий індикатор',
        switch: 'Перемикач',
        'table-of-contents': 'Зміст',
        tabs: 'Вкладки',
        tag: 'Тег',
        'tag-input': 'Поле тегів',
        textarea: 'Багаторядкове поле',
        'time-picker': 'Вибір часу',
        timeline: 'Часова шкала',
        toast: 'Спливне сповіщення',
        'toggle-chip': 'Перемикний чип',
        tooltip: 'Підказка',
        'transfer-list': 'Список перенесення',
        tree: 'Дерево',
        treemap: 'Деревоподібна карта',
        'virtual-list': 'Віртуальний список',
        'waterfall-chart': 'Каскадна діаграма',
      },
      demoHeading: 'Демонстрація',
      notFoundTitle: 'Компонент не знайдено',
      notFoundBody: 'Оберіть компонент на бічній панелі або',
      notFoundLink: 'поверніться до вступу',
      sectionHeadings: {
        basic: 'базовий',
        variants: 'варіанти',
        sizes: 'розміри',
        states: 'стани',
        disabled: 'вимкнено',
        dismissible: 'закриваний',
        clearable: 'очищуваний',
        hintAndError: 'підказка та помилка',
        withHint: 'з підказкою',
        withError: 'з помилкою',
        withLabel: 'з міткою',
        withIcons: 'з іконками',
        withFooter: 'з нижнім колонтитулом',
        withPaginator: 'з пагінатором',
        withDisabledItem: 'з вимкненим елементом',
        withDisabledTab: 'з вимкненою вкладкою',
        required: 'обов’язковий',
        requiredWithHint: 'обов’язковий з підказкою',
        horizontal: 'горизонтальний',
        vertical: 'вертикальний',
        single: 'одиночний',
        multi: 'множинний',
        circle: 'коло',
        square: 'квадрат',
        shapes: 'форми',
        shapesAndFallbacks: 'форми та запасні варіанти',
        chevronSeparator: 'роздільник-шеврон',
        slashSeparator: 'роздільник-слеш',
        twoLevels: 'два рівні',
        fourDigitPin: '4-значний PIN',
        defaultHeading: 'за замовчуванням',
        stripedAndBordered: 'смугастий і з рамкою',
        compactDensity: 'компактна щільність',
        tinyList: 'крихітний список',
        stickyHeader: 'прилиплий заголовок',
        emptyState: 'порожній стан',
        formatVariants: 'варіанти форматування',
        minMax: 'мін і макс',
        positions: 'позиції',
        trigger: 'тригер',
        alignLeft: 'вирівнювання: ліворуч',
        alignCenter: 'вирівнювання: по центру',
        manyPages: 'багато сторінок',
        minimal: 'мінімальний',
        indeterminate: 'невизначений',
        noResize: 'без зміни розміру',
        resizing: 'зміна розміру',
        disabledAndReadonly: 'вимкнено та лише для читання',
        password: 'пароль',
        autocompleteSection: 'автозаповнення',
        twoOptions: 'два варіанти',
        fullWidth: 'на всю ширину',
        minLengthMaxResults: 'мін. довжина та макс. результатів',
        removable: 'видаляний',
        minMaxLabels: 'мін/макс мітки',
        underline: 'підкреслення',
        filled: 'заповнений',
        rect: 'прямокутник',
        inlineLayout: 'вбудований макет',
        noResults: 'немає результатів',
        titleOnly: 'лише заголовок',
        iconTrigger: 'тригер-іконка',
        placements: 'розташування',
        canvasSizes: 'розміри полотна',
        cappedChipCount: 'обмежена кількість чипів',
        customIcon: 'власна іконка',
        customIconAndColor: 'власна іконка та колір',
        halfSteps: 'половинні кроки',
        customLabel: 'власна мітка',
        customSize: 'власний розмір',
        linearFlow: 'лінійний потік',
        manyLevels: 'багато рівнів',
        notAnimated: 'без анімації',
        numberOfStars: 'кількість зірок',
        minimumOne: 'мінімум 1 зірка',
        outputFormats: 'формати виводу',
        quarterHourSteps: 'кроки по чверть години',
        readonly: 'лише для читання',
        singleFile: 'один файл',
        stepped: 'покроковий',
        sundayStart: 'початок з неділі',
        twelveHourFormat: '12-годинний формат',
        twoActions: 'дві дії',
        withCompletedSteps: 'із завершеними кроками',
        withConstraints: 'з обмеженнями',
        withInitialValue: 'з початковим значенням',
        withMaxlength: 'з максимальною довжиною',
        withMaxHeight: 'з максимальною висотою',
        withMinMaxLabels: 'з мін/макс мітками',
        withOptionalStep: 'з необов’язковим кроком',
        withSeconds: 'із секундами',
        withSelection: 'з вибором',
        withoutAlpha: 'без прозорості',
        withoutSearch: 'без пошуку',
        withoutSelectAll: 'без вибору всіх',
        wrapping: 'перенесення',
      },
      common: {
        small: 'Малий',
        medium: 'Середній',
        large: 'Великий',
        cancel: 'Скасувати',
        save: 'Зберегти',
        close: 'Закрити',
        confirm: 'Підтвердити',
        rightClickHere: 'Клацніть тут правою кнопкою',
        disabled: 'Вимкнено',
        defaultLabel: 'За замовчуванням',
        successLabel: 'Успіх',
        warningLabel: 'Попередження',
        errorLabel: 'Помилка',
        infoLabel: 'Інформація',
        heading: 'Заголовок',
        content: 'Вміст',
        icon: 'Іконка',
        time: 'Час',
        current: 'Поточний',
        emphasized: 'Виділений',
        shortcut: 'Комбінація клавіш',
        group: 'Група',
        optionLabel: 'Мітка варіанта',
        segmentText: 'Текст сегмента',
        addItem: 'Додати елемент',
        deleteItem: 'Видалити елемент',
        addOption: 'Додати варіант',
        deleteOption: 'Видалити варіант',
        addCommand: 'Додати команду',
        deleteCommand: 'Видалити команду',
        addSegment: 'Додати сегмент',
        deleteSegment: 'Видалити сегмент',
        description: 'Опис',
        label: 'Мітка',
        addRow: 'Додати рядок',
        deleteRow: 'Видалити рядок',
        addColumn: 'Додати стовпець',
        deleteColumn: 'Видалити стовпець',
        addSeries: 'Додати серію',
        deleteSeries: 'Видалити серію',
        columnLabel: 'Підпис стовпця',
        rowLabel: 'Підпис рядка',
        link: 'Посилання',
        completed: 'Завершено',
        count: 'Лічильник',
        errorMsg: 'Повідомлення про помилку',
        sortable: 'Сортований',
        newItem: 'Новий елемент',
        addInside: 'Додати елемент усередину',
        series: 'Серії',
        seriesName: 'Назва серії',
        data: 'Дані',
        typedHint: 'Підказка в полі',
        value: 'Значення',
        variant: 'Варіант',
        optional: 'Необов’язковий',
        alignment: 'Вирівнювання',
        initials: 'Ініціали',
        altText: 'Альтернативний текст',
        imageSource: 'Джерело зображення',
        saveAs: format => `Зберегти як ${format}`,
      },
      demos: {
        splitter: {
          foldersLabel: 'Папки',
          messagesLabel: 'Листи',
          readingLabel: 'Читання',
          foldersText: 'Вхідні, чернетки та надіслані',
          messagesText: 'Пікнік у неділю',
          readingText: 'Зустрінемося біля озера опівдні? Я принесу хліб і сир.',
          minField: 'Найменший розмір (%)',
          collapsibleField: 'Закривається',
        },
        tableOfContents: {
          article: 'Вихідні на острові',
          travel: 'Як дістатися',
          ferry: 'Поромом',
          bicycle: 'Велосипедом',
          sights: 'Що подивитися',
          food: 'Де поїсти',
          paragraph:
            'Перший пором відходить о восьмій, переправа триває годину, і всю дорогу поруч чайки. Візьміть светр, бо вітер сильніший, ніж здається, і щось почитати.',
          levelField: 'Рівень',
        },
        sortableList: {
          plants: 'Полити квіти',
          dog: 'Погуляти з собакою',
          breakfast: 'Приготувати сніданок',
          letters: 'Відповісти на листи',
          chapter: 'Прочитати розділ',
        },
        tree: { onDemand: 'Завантаження на вимогу' },
        tagInput: {
          tomatoes: 'Помідори',
          basil: 'Базилік',
          garlic: 'Часник',
          mozzarella: 'Моцарела',
          oliveOil: 'Оливкова олія',
          oregano: 'Орегано',
          suggestions: 'Підказки',
          tooShort: (tag, min) => `Коротше за ${min} симв.: ${tag}`,
        },
        lightbox: {
          thumbnailField: 'Джерело мініатюри',
          captionField: 'Підпис',
          lighthouseAlt: 'Кам’яний маяк під хмарним небом',
          shedAlt: 'Зелений велосипед біля дерев’яного сараю',
          raspberriesAlt: 'Малина на дерев’яному виступі',
          villageAlt: 'Білі будинки на схилі над морем',
          blossomAlt: 'Рожеві квіти на гілці',
          harvestAlt: 'Трактор везе тюки сіна полем',
          lighthouseCaption: 'Маяк',
          shedCaption: 'Садовий сарай',
          raspberriesCaption: 'Малина',
          villageCaption: 'Село на острові',
          blossomCaption: 'Весняні квіти',
          harvestCaption: 'Врожай',
        },
        calendar: {
          marksLabel: 'Позначені дні',
          dateLabel: 'Дата',
          bookClub: 'Книжковий клуб',
          market: 'Фермерський ринок',
          openMic: 'Вечір відкритого мікрофона',
        },
        carousel: {
          lakeTitle: 'Краєвид на озеро',
          lakeText: 'Спокійна вода й довга рівна стежка вздовж берега.',
          riverTitle: 'Вигин річки',
          riverText: 'Ідіть за водою під деревами.',
          ridgeTitle: 'Гірський хребет',
          ridgeText: 'Крутий підйом, а внизу вся долина.',
          waterfallTitle: 'Прихований водоспад',
          waterfallText: 'Короткий підйом до прохолодної зеленої заводі.',
          coastTitle: 'Скелястий берег',
          coastText: 'Морське повітря й чайки всю дорогу.',
        },
        accordion: {
          whatLabel: 'Що таке @eagami/ui?',
          whatBody:
            'Легка, доступна бібліотека компонентів Angular на основі CSS-змінних.',
          installLabel: 'Як його встановити?',
          installBody:
            'Виконайте pnpm add @eagami/ui, потім додайте глобальну таблицю стилів до вашого angular.json.',
          themeLabel: 'Чи можу я налаштувати тему?',
          themeBody:
            'Так, перевизначте будь-яку CSS-змінну на :root або обмежте перевизначення окремими компонентами.',
          sectionOneLabel: 'Розділ перший',
          sectionOneBody:
            'У множинному режимі кілька розділів можуть бути відкритими одночасно.',
          sectionTwoLabel: 'Розділ другий',
          sectionTwoBody: 'Вміст другого розділу.',
          disabledSectionLabel: 'Вимкнений розділ',
          disabledSectionBody: 'Цей вміст недоступний.',
          newSectionHeading: 'Новий розділ',
          newSectionContent: 'Новий вміст',
          newBadge: 'Нове',
          expanded: 'Розгорнуто',
        },
        alert: {
          defaultText: 'Це стандартне сповіщення',
          successText: 'Ваші зміни збережено',
          warningText: 'Ваш пробний період закінчується через 3 дні',
          errorText: 'Щось пішло не так, спробуйте ще раз',
          infoText: 'Доступна нова версія',
          dismissibleText: 'Це сповіщення можна закрити',
          tooltipSuppressed:
            'Спливаючі підказки пригнічуються на сенсорних пристроях, щоб уникнути липкої поведінки наведення. Перегляньте цей розділ на пристрої з мишею, щоб побачити демонстрації в дії.',
          message: 'Це повідомлення сповіщення.',
        },
        autocomplete: {
          startTyping: 'Почніть вводити…',
          hintText: 'Почніть вводити, щоб побачити збіги',
          errorText: 'Оберіть, будь ласка, породу собаки',
          breedPlaceholder: 'Порода собаки…',
          minMaxLabel: 'Мін. 2 символи, макс. 3 результати',
          minMaxPlaceholder: 'Введіть щонайменше 2 символи…',
          goldenRetriever: 'Золотистий ретривер',
          goldenRetrieverDescription: 'Лагідний із дітьми',
          germanShepherd: 'Німецька вівчарка',
          beagle: 'Бігль',
          beagleDescription: 'Іде за кожним слідом',
          poodle: 'Пудель',
          boxer: 'Боксер',
          dachshund: 'Такса',
          newBreed: 'Нова порода',
        },
        avatarEditor: {
          result: 'Результат:',
        },
        badge: {
          successText: 'Активний',
          warningText: 'Очікує',
          newText: 'Новий',
        },
        button: {
          primary: 'Основна',
          secondary: 'Додаткова',
          ghost: 'Прозора',
          danger: 'Небезпека',
          toggleLoading: 'Перемкнути завантаження',
          fullWidth: 'На всю ширину',
          clickedToast: 'Кнопку натиснуто!',
        },
        card: {
          elevatedHeader: 'Піднята',
          elevatedBody: 'Картка з тінню.',
          outlinedHeader: 'З контуром',
          outlinedBody: 'Картка з рамкою.',
          filledHeader: 'Заповнена',
          filledBody: 'Картка з ненав’язливим тлом.',
          cardWithFooterBody:
            'Ця картка має заголовок, тіло та нижній колонтитул з діями.',
        },
        checkbox: {
          acceptTermsAndConditions: 'Прийняти умови та положення',
          disabledChecked: 'Вимкнено з позначкою',
          indeterminate: 'Невизначено',
          iAgreeToTerms: 'Я погоджуюся з умовами',
          subscribeToUpdates: 'Підписатися на оновлення',
          subscribeHint: 'Надсилається щомісячний дайджест, без спаму',
          acceptTermsLabel: 'Прийняти умови',
          acceptTermsError: 'Щоб продовжити, потрібно прийняти умови',
        },
        codeInput: {
          verificationCodeLabel: 'Код підтвердження',
          verificationCodeHint: 'Перевірте електронну пошту на 6-значний код',
          verificationCodeError: 'Недійсний код підтвердження',
          pinLabel: 'PIN',
          pinHint: 'Введіть свій 4-значний PIN',
        },
        colorPicker: {
          brandLabel: 'Колір бренду',
          hintBrandColor: 'Використовується як основний колір бренду',
          errorRequired: 'Це поле обов’язкове',
          hexLabel: 'Формат HEX',
          rgbLabel: 'Формат RGB',
          hslLabel: 'Формат HSL',
          noAlphaHeading: 'Лише непрозорий',
          opaqueOnlyLabel: 'Суцільний колір',
        },
        dataTable: {
          pinField: 'Закріпити',
          footerField: 'Підсумковий рядок',
          footerTotal: value => `Усього: ${value}`,
          footerAverage: value => `Середнє: ${value}`,
          tableColumnId: 'ID',
          tableColumnFirstName: 'Ім’я',
          tableColumnLastName: 'Прізвище',
          tableColumnAdmin: 'Адмін',
          tableColumnPosts: 'Дописи',
          rowMenuHint: 'Клацніть рядок правою кнопкою, щоб побачити його дії.',
          rowMenuLabel: 'Дії з рядком',
          rowMenuView: 'Докладніше',
          rowMenuDelete: 'Видалити',
          rowMenuToast: (action, name) => `Ви вибрали «${action}» для: ${name}.`,
        },
        datePicker: {
          shortcuts: 'Швидкий вибір',
          shortcut: 'Варіант',
          appointmentLabel: 'Зустріч',
          pickDatePlaceholder: 'Оберіть дату…',
          hintAnyFutureDate: 'Оберіть будь-яку майбутню дату',
          errorRequired: 'Це поле обов’язкове',
          shortLabel: 'Короткий',
          mediumLabel: 'Середній',
          longLabel: 'Довгий',
          withinNextWeeksLabel: 'Протягом наступних 3 тижнів',
          withinNextWeeksHint: '±1 тиждень / +3 тижні від сьогодні',
        },
        dialog: {
          openButton: 'Відкрити діалог',
          title: 'Заголовок діалогу',
          body: 'Це тіло діалогу. Воно підтримує будь-який вміст, включно з формами, текстом та іншими компонентами.',
          pressedToast: label => `Ви натиснули «${label}».`,
          answeredToast: answer => `confirm() повернув ${answer}.`,
          dismissedToast: 'Ви закрили діалог, нічого не вибравши.',
        },
        divider: {
          orLabel: 'або',
          sectionLabel: 'Розділ',
          leftLabel: 'Ліворуч',
          rightLabel: 'Праворуч',
        },
        drawer: {
          openButton: 'Відкрити панель',
          rightButton: 'Праворуч',
          leftButton: 'Ліворуч',
          topButton: 'Зверху',
          bottomButton: 'Знизу',
          rightTitle: 'Права панель',
          rightBody: 'Висувається з правого краю, корисна для панелей деталей.',
          leftTitle: 'Ліва панель',
          leftBody: 'Висувається зліва, корисна для меню навігації.',
          topTitle: 'Верхня панель',
          topBody: 'Опускається згори, корисна для сповіщень.',
          bottomTitle: 'Нижня панель',
          bottomBody: 'Піднімається знизу, поширена на мобільних для аркушів дій.',
        },
        dropdown: {
          fruitLabel: 'Фрукт',
          fruitPlaceholder: 'Оберіть фрукт…',
          hintFavourite: 'Оберіть свій улюблений',
          errorRequired: 'Це поле обов’язкове',
          selectPlaceholder: 'Оберіть…',
        },
        emptyState: {
          noItemsTitle: 'Ще немає елементів',
          noItemsDescription: 'Почніть зі створення свого першого елемента.',
          createItem: 'Створити елемент',
          noResultsTitle: 'Результатів не знайдено',
          noResultsDescription:
            'Спробуйте скоригувати пошук або фільтр, щоб знайти те, що шукаєте.',
          clearFilters: 'Очистити фільтри',
          nothingHereTitle: 'Тут немає на що дивитися',
        },
        fileUploader: {
          attachmentsLabel: 'Вкладення',
          imagesLabel: 'Завантажити зображення',
          imagesHint: 'PNG або JPEG, до 2 МБ кожне, макс. 4 файли',
          resumeLabel: 'Завантажити резюме',
          customIconLabel: 'Прикріпити файли',
          withHintHint: 'До 10 МБ на файл',
          withErrorText: 'Потрібне щонайменше одне зображення',
        },
        formField: {
          emailPlaceholder: 'you@example.com',
        },
        input: {
          defaultLabel: 'За замовчуванням',
          enterTextPlaceholder: 'Введіть текст…',
          hintGuidance: 'Тут наводиться корисна підказка',
          errorRequired: 'Це поле обов’язкове',
          readonlyLabel: 'Лише для читання',
          readonlyValue: 'Значення лише для читання',
          passwordLabel: 'Пароль',
          passwordPlaceholder: 'Введіть свій пароль…',
          passwordNoToggleLabel: 'Пароль (перемикач прихований)',
          passwordNoTogglePlaceholder: 'Без перемикача видимості',
          emailLabel: 'Електронна пошта',
          emailPlaceholder: 'you@example.com',
        },
        menu: {
          share: 'Поділитися',
          copyLink: 'Копіювати посилання',
          email: 'Ел. пошта',
          submenuField: 'Підменю пункту',
          openButton: 'Відкрити меню',
          edit: 'Редагувати',
          duplicate: 'Дублювати',
          archive: 'Архівувати',
          delete: 'Видалити',
          file: 'Файл',
          moreOptionsLabel: 'Більше параметрів',
          view: 'Перегляд',
          rename: 'Перейменувати',
          newItem: 'Новий',
          open: 'Відкрити',
          saveUnavailable: 'Зберегти (недоступно)',
          saveAs: 'Зберегти як',
          chosenToast: item => `Ви вибрали «${item}».`,
          sortBy: 'Сортувати за',
          sortName: 'Ім’я',
          sortDate: 'Дата зміни',
          sortSize: 'Розмір',
          showHidden: 'Показувати приховані файли',
          typeField: 'Тип',
          checkedField: 'Позначено',
          separatorField: 'Роздільник після',
        },
        popover: {
          openLabel: 'Відкрити поповер',
          basicContent:
            'Плаваюча поверхня, прив’язана до свого тригера. Використовуйте її як будівельний блок для меню, випадних списків та власних накладок.',
          placementTopLabel: 'зверху',
          placementTopStartLabel: 'зверху-початок',
          placementTopEndLabel: 'зверху-кінець',
          placementBottomLabel: 'знизу',
          placementBottomStartLabel: 'знизу-початок',
          placementBottomEndLabel: 'знизу-кінець',
          placementLeftLabel: 'ліворуч',
          placementRightLabel: 'праворуч',
          placementTopContent: 'По центру над тригером',
          placementTopStartContent: 'Над тригером, вирівняно по його лівому краю',
          placementTopEndContent: 'Над тригером, вирівняно по його правому краю',
          placementBottomContent: 'По центру під тригером',
          placementBottomStartContent: 'Під тригером, вирівняно по його лівому краю',
          placementBottomEndContent: 'Під тригером, вирівняно по його правому краю',
          placementLeftContent: 'По центру ліворуч від тригера',
          placementRightContent: 'По центру праворуч від тригера',
        },
        progressBar: {
          processing: 'Обробка…',
        },
        radio: {
          appleLabel: 'Яблуко',
          bananaLabel: 'Банан',
          cherryLabel: 'Вишня',
          optionALabel: 'Варіант A',
          optionBLabel: 'Варіант B',
          subscriptionPlanLabel: 'Тарифний план',
          freeLabel: 'Безкоштовний',
          proLabel: 'Pro',
          enterpriseLabel: 'Корпоративний',
          deliverySpeedLabel: 'Швидкість доставки',
          deliverySpeedHint: 'Оберіть, наскільки швидко ви це хочете',
          standardLabel: 'Стандартна',
          expressLabel: 'Експрес',
          accountTypeLabel: 'Тип облікового запису',
          accountTypeError: 'Оберіть, будь ласка, тип облікового запису',
          personalLabel: 'Особистий',
          businessLabel: 'Бізнес',
        },
        rating: {
          experienceLabel: 'Оцініть свій досвід',
          halfStepsLabel: 'Оцінювання з половинним кроком',
          halfStepsHint:
            'Клацніть ліву або праву половину зірки, щоб задати кроки по 0,5.',
          readonlyLabel: 'Середня оцінка',
          withHintHint: 'Торкніться зірки, щоб задати оцінку',
          withErrorText: 'Оцінка обов’язкова',
          numberOfStarsLabel: 'Оцініть',
          customIconLabel: 'Наскільки сильно ви це любите?',
        },
        segmented: {
          viewLabel: 'Перегляд',
          themeLabel: 'Тема',
          themeHint: 'Впливає на весь застосунок',
          layoutLabel: 'Макет',
          layoutError: 'Вибір макета обов’язковий',
          viewOptionList: 'Список',
          viewOptionGrid: 'Сітка',
          viewOptionKanban: 'Канбан',
          themeOptionLight: 'Світла',
          themeOptionDark: 'Темна',
        },
        slider: {
          volumeLabel: 'Гучність',
          brightnessLabel: 'Яскравість',
          withHintLabel: 'З підказкою',
          sliderHint:
            'Перетягніть повзунок або скористайтеся клавішами зі стрілками для коригування',
          withErrorLabel: 'З помилкою',
          sliderError: 'Оберіть, будь ласка, значення понад 50',
        },
        switch: {
          enableNotificationsLabel: 'Увімкнути сповіщення',
          disabledOnLabel: 'Вимкнено в увімкненому стані',
          confirmConsentLabel: 'Підтвердити згоду',
          marketingEmailsLabel: 'Маркетингові листи',
          marketingEmailsHint: 'Можна скасувати будь-коли',
          twoFactorAuthLabel: 'Двофакторна автентифікація',
          twoFactorAuthError: 'Двофакторна автентифікація має бути увімкнена',
        },
        tabs: {
          account: 'Обліковий запис',
          accountContent: 'Вміст налаштувань облікового запису',
          security: 'Безпека',
          securityContent: 'Вміст налаштувань безпеки',
          notifications: 'Сповіщення',
          notificationsContent: 'Налаштування сповіщень',
          overview: 'Огляд',
          overviewContent: 'Вміст огляду',
          analytics: 'Аналітика',
          analyticsContent: 'Вміст аналітики',
          reports: 'Звіти',
          reportsContent: 'Вміст звітів',
          general: 'Загальне',
          generalContent: 'Загальні налаштування',
          billing: 'Оплата',
          billingContent: 'Деталі оплати',
          admin: 'Адмін',
          adminContent: 'Адмінпанель',
        },
        tag: {
          disabledSuccess: 'Вимкнений успіх',
        },
        textarea: {
          messageLabel: 'Повідомлення',
          messagePlaceholder: 'Введіть своє повідомлення…',
          hintMaxCharacters: 'Максимум 500 символів',
          errorRequired: 'Це поле обов’язкове',
          fixedSizeLabel: 'Фіксований розмір',
          fixedSizePlaceholder: 'Розмір неможливо змінити',
          readonlyLabel: 'Лише для читання',
          readonlyValue: 'Вміст лише для читання',
        },
        toast: {
          message: variant => {
            return `Це ${variant} тост`;
          },
          segmentsLabel: 'Сегменти',
          movedSegment: 'Переміщено: ',
          roadmapSegment: 'Дорожня карта на 3-й квартал',
          toSegment: ' до ',
          archivedSegment: 'Архів проєктів',
          title: 'Проєкт оновлено',
          action: 'Скасувати',
          actionPressed: label => `Натиснуто «${label}»`,
          newSegment: ' новий сегмент',
        },
        tooltip: {
          triggerLabel: '(наведи на мене)',
          templateTriggerLabel: '(наведи для підказки з шаблону)',
          templateTipStatus: 'Зараз онлайн',
          topLabel: 'Зверху',
          topTooltip: 'Підказка зверху',
          bottomLabel: 'Знизу',
          bottomTooltip: 'Підказка знизу',
          leftLabel: 'Ліворуч',
          leftTooltip: 'Підказка ліворуч',
          rightLabel: 'Праворуч',
          rightTooltip: 'Підказка праворуч',
          templateTip: 'Підказка із шаблоном',
          name: 'Ім’я',
          role: 'Роль',
          company: 'Компанія',
          location: 'Розташування',
          status: 'Статус',
        },
        transferList: {
          sourceLabel: 'Доступні',
          targetLabel: 'Обрані',
          roleAdmin: 'Адмін',
          roleEditor: 'Редактор',
          roleViewer: 'Глядач',
          roleGuest: 'Гість',
          roleBilling: 'Оплата',
          roleOwner: 'Власник',
        },
        virtualList: {
          row: 'Рядок',
          detail: 'Згенерований запис #{n}',
          scrollPosition: (first, total) =>
            `Показано рядок ${first.toLocaleString('uk-UA')} з ${total.toLocaleString('uk-UA')}`,
        },
        commandPalette: {
          hint: 'Натисніть Ctrl + K (або Cmd + K), щоб відкрити палітру команд будь-де на цій сторінці.',
          openButton: 'Відкрити палітру команд',
          executedToast: label => `Виконано: ${label}`,
          newFile: 'Новий файл',
          openFile: 'Відкрити файл',
          save: 'Зберегти',
          find: 'Знайти',
          replace: 'Замінити',
          undo: 'Скасувати',
          toggleTheme: 'Змінити тему',
          toggleThemeDescription: 'Перемикання між світлою та темною темою',
          lockWorkspace: 'Заблокувати робочу область',
          lockWorkspaceDescription: 'Наразі вимкнено (функція в бета-версії)',
          fileGroup: 'Файл',
          editGroup: 'Редагувати',
          newCommand: 'Нова команда',
        },
        avatarEditorActions: {
          avatarUpdatedToast: 'Аватар оновлено',
        },
        stepper: {
          accountLabel: 'Обліковий запис',
          accountContent: 'Крок 1: дані облікового запису.',
          profileLabel: 'Профіль',
          profileContent: 'Крок 2: дані профілю.',
          reviewLabel: 'Перевірка',
          reviewContent: 'Крок 3: перевірка та надсилання.',
        },
        timeline: {
          orderPlaced: 'Замовлення оформлено',
          orderPlacedDescription: 'Оплату підтверджено, чек надіслано.',
          packed: 'Упаковано',
          packedDescription: 'Товари зібрано та запаковано на складі.',
          outForDelivery: 'Передано кур’єру',
          outForDeliveryDescription: 'Кур’єр уже в дорозі.',
          delivered: 'Доставлено',
          deliveredDescription: 'Очікується до кінця дня.',
          newEvent: 'Нова подія',
          newEventDescription: 'Новий опис',
        },
        barChart: {
          fiction: 'Романи',
          nonFiction: 'Нон-фікшн',
          comics: 'Комікси',
          seasons: ['Весна', 'Літо', 'Осінь', 'Зима'],
          category: 'Категорія',
          referenceLines: 'Опорні лінії',
          goal: 'Ціль',
          value: 'Значення',
        },
        candlestickChart: {
          candles: 'Свічки',
          period: 'Період',
          open: 'Відкриття',
          high: 'Максимум',
          low: 'Мінімум',
          close: 'Закриття',
          volume: 'Обсяг',
          referenceLines: 'Опорні лінії',
          buyPrice: 'Ціна купівлі',
          price: 'Ціна',
        },
        waterfallChart: {
          steps: 'Кроки',
          step: 'Крок',
          value: 'Значення',
          total: 'Підсумок',
          referenceLines: 'Опорні лінії',
          opening: 'Початок року',
          closing: 'Кінець року',
          signUps: 'Підписки',
          referrals: 'Рекомендації',
          unsubscribed: 'Відписки',
          event: 'Жива подія',
          inactive: 'Неактивні',
          goal: 'Ціль',
        },
        lineChart: {
          visitors: 'Відвідувачі',
          signUps: 'Реєстрації',
          months: ['січ.', 'лют.', 'бер.', 'квіт.', 'трав.', 'черв.', 'лип.', 'серп.'],
          points: 'Точки',
          ticks: 'Поділки осі X',
          xPosition: 'Позиція X',
          value: 'Значення',
          tooltipTitle: 'Заголовок підказки',
          referenceLines: 'Опорні лінії',
          average: 'Середнє',
        },
        pieChart: {
          desktop: 'Комп’ютер',
          mobile: 'Телефон',
          tablet: 'Планшет',
          other: 'Інше',
          slices: 'Сегменти',
          slice: 'Сегмент',
          value: 'Значення',
        },
        sparkline: {
          values: 'Значення',
          valuesHint: 'Числа через кому',
        },
        stat: {
          sparkline: 'Значення спарклайна',
          sparklineHint: 'Числа через кому',
        },
        gauge: {
          bands: 'Діапазони',
          from: 'Від',
          to: 'До',
          low: 'Тихо',
          medium: 'Розмова',
          high: 'Гучно',
          unit: 'дБ',
        },
        treemap: {
          folders: 'Папки',
          folder: 'Папка',
          value: 'Розмір (ГБ)',
          change: 'Зміна (%)',
          videos: 'Відео',
          photos: 'Фотографії',
          backups: 'Резервні копії',
          games: 'Ігри',
          apps: 'Застосунки',
          music: 'Музика',
          documents: 'Документи',
          downloads: 'Завантаження',
        },
        scatterChart: {
          dayHikes: 'Одноденні походи',
          overnightHikes: 'Походи з ночівлею',
          trail: 'Маршрут',
          distance: 'Відстань',
          climb: 'Підйом',
          duration: 'Час',
          climbLines: 'Опорні лінії підйому',
          distanceLines: 'Опорні лінії відстані',
          steep: 'Круто',
          dayLimit: 'Межа на день',
          lakeLoop: 'Навколо озера',
          forestPath: 'Лісова стежка',
          ridgeWalk: 'Прогулянка хребтом',
          summitClimb: 'Сходження на вершину',
          coastalPath: 'Прибережна стежка',
          valleyTrail: 'Маршрут долиною',
          glacierHut: 'Притулок біля льодовика',
        },
      },
      playground: {
        preview: 'Попередній перегляд',
        controls: 'Елементи керування',
        reset: 'Скинути',
        code: 'Код',
        apiReference: 'Довідник API',
        inputs: 'Вхідні параметри',
        outputs: 'Вихідні параметри',
        methods: 'Методи',
        colName: 'Назва',
        colType: 'Тип',
        colDefault: 'За замовчуванням',
        colDescription: 'Опис',
        errorMessagesDescription:
          'Перевизначає повідомлення валідації для кожного ключа помилки для прив’язаного елемента керування формою; невстановлені ключі використовують локалізоване значення за замовчуванням, а ключ зі значенням null приховує цю помилку.',
        showErrorsOnDescription:
          'Визначає, коли з’являється помилка валідації: change (за замовчуванням) після того, як користувач змінив поле й залишив його, blur щойно він залишає поле, навіть без змін, touch так само, але й під час редагування; якщо не задано, діє загальна опція forms із provideEagamiUi.',
        ariaLabelDescription:
          'Доступне ім’я, що оголошується допоміжними технологіями, коли компонент не рендерить видимої мітки.',
        focusDescription: 'Переводить фокус клавіатури на елемент керування.',
        saveDescription:
          'Завантажує графік у його поточному вигляді як зображення png або svg з легендою, кольорами та шрифтами, або його дані як csv.',
        toFileDescription:
          'Повертає те, що завантажив би save, щоб вивантажити кудись або поділитися.',
        labelHelpDescription:
          'Довідка, що відкривається кнопкою інформації поруч із міткою, у вигляді звичайного тексту або шаблону.',
        triggerErrorLabel: 'Викликати помилку',
        requiredBadge: 'обов’язковий',
        twoWayBadge: 'двостороннє',
        rangeHint: { between: 'до', min: 'Мін', max: 'Макс' },
        knobLabels: {
          splitter: {
            orientation: 'Орієнтація',
            disabled: 'Вимкнено',
          },
          'table-of-contents': {
            size: 'Розмір',
            heading: 'Заголовок',
            minLevel: 'Найвищий рівень',
            maxLevel: 'Найнижчий рівень',
            offset: 'Відступ згори',
          },
          'sortable-list': {
            label: 'Мітка',
            hint: 'Підказка',
            size: 'Розмір',
            disabled: 'Вимкнено',
            readonly: 'Лише для читання',
            required: 'Обов’язковий',
            optional: 'Необов’язковий',
            labelIcon: 'Іконка мітки',
          },
          'tag-input': {
            label: 'Мітка',
            placeholder: 'Заповнювач',
            size: 'Розмір',
            disabled: 'Вимкнено',
            readonly: 'Лише для читання',
            required: 'Обов’язковий',
            optional: 'Необов’язковий',
            labelIcon: 'Іконка мітки',
            hint: 'Підказка',
            maxTags: 'Максимум тегів',
            minTagLength: 'Найкоротший тег',
            separators: 'Роздільники',
          },
          lightbox: {
            ariaLabel: 'Доступне ім’я',
            size: 'Розмір',
            loop: 'По колу',
          },
          calendar: {
            label: 'Мітка',
            mode: 'Режим',
            size: 'Розмір',
            weekStartsOn: 'Початок тижня',
            minDate: 'Найраніша дата',
            maxDate: 'Найпізніша дата',
            disabledDates: 'Вимкнені дати',
            disabled: 'Вимкнено',
            readonly: 'Лише для читання',
            required: 'Обов’язковий',
            optional: 'Необов’язковий',
            disableMondays: 'Вимкнути понеділки',
            disableTuesdays: 'Вимкнути вівторки',
            disableWednesdays: 'Вимкнути середи',
            disableThursdays: 'Вимкнути четверги',
            disableFridays: 'Вимкнути п’ятниці',
            disableSaturdays: 'Вимкнути суботи',
            disableSundays: 'Вимкнути неділі',
            labelIcon: 'Іконка мітки',
          },
          carousel: {
            ariaLabel: 'Доступне ім’я',
            size: 'Розмір',
            interval: 'Час на слайд',
            loop: 'По колу',
            autoplay: 'Автопрокручування',
            slidesPerView: 'Слайдів на екрані',
            minSlideWidth: 'Мін. ширина слайда',
            peek: 'Край наступного',
            gap: 'Відступ',
          },
          'avatar-group': {
            ariaLabel: 'Доступне ім’я',
            size: 'Розмір',
            shape: 'Форма',
            max: 'Максимум',
          },
          'virtual-list': {
            variableHeight: 'Різна висота рядків',
            rowCount: 'Кількість рядків',
            rowTitle: 'Заголовок рядка',
            rowDetail: 'Опис рядка',
            itemHeight: 'Висота рядка',
            overscan: 'Додаткові рядки',
            viewportHeight: 'Висота видимої області',
          },
          drawer: {
            headerText: 'Заголовок',
            bodyText: 'Вміст',
            cancelText: 'Текст кнопки скасування',
            saveText: 'Текст кнопки збереження',
            mode: 'Режим',
            position: 'Розташування',
            size: 'Розмір',
            closeOnBackdrop: 'Закривати клацанням на підкладці',
            closeOnEscape: 'Закривати клавішею Escape',
            animation: 'Анімація',
            showClose: 'Показати кнопку закриття',
          },
          dialog: {
            openWith: 'Відкрити через',
            headerText: 'Заголовок',
            bodyText: 'Вміст',
            cancelText: 'Текст кнопки скасування',
            confirmText: 'Текст кнопки підтвердження',
            confirmVariant: 'Стиль кнопки підтвердження',
            width: 'Ширина',
            modal: 'Модальний',
            closeOnBackdrop: 'Закривати клацанням на підкладці',
            closeOnEscape: 'Закривати клавішею Escape',
            showClose: 'Показати кнопку закриття',
            closeDisabled: 'Вимкнути кнопку закриття',
            manualClose: 'Закриття вручну',
          },
          menu: {
            opensOn: 'Відкривається за',
            placement: 'Розміщення',
            size: 'Розмір',
            ariaLabel: 'Доступне ім’я',
            disabled: 'Вимкнено',
            maxHeight: 'Максимальна висота',
          },
          popover: {
            opensOn: 'Відкривається за',
            contentText: 'Вміст',
            placement: 'Розміщення',
            role: 'Роль',
            scrollBehavior: 'Поведінка при прокручуванні',
            offset: 'Відступ',
            flip: 'Перевертати, якщо бракує місця',
            clamp: 'Утримувати в полі зору',
            matchAnchorWidth: 'За шириною якоря',
            closeOnEscape: 'Закривати клавішею Escape',
            closeOnOutsideClick: 'Закривати клацанням зовні',
          },
          accordion: {
            highlightExpanded: 'Виділяти відкриті елементи',
            size: 'Розмір',
            multi: 'Кілька відкритих',
            headingLevel: 'Рівень заголовка',
          },
          'bar-chart': {
            orientation: 'Орієнтація',
            size: 'Розмір',
            animation: 'Анімація',
            animationDuration: 'Тривалість анімації',
            height: 'Висота',
            stacked: 'З накопиченням',
            showValues: 'Показати значення',
            showGrid: 'Показати сітку',
            showLegend: 'Показати легенду',
            showAxisBreak: 'Показувати розрив осі',
            xLabelOrientation: 'Орієнтація підписів осі x',
          },
          'candlestick-chart': {
            size: 'Розмір',
            animation: 'Анімація',
            animationDuration: 'Тривалість анімації',
            height: 'Висота',
            hollow: 'Порожнисті зростаючі свічки',
            showVolume: 'Показувати обсяг',
            showGrid: 'Показати сітку',
            xLabelOrientation: 'Орієнтація підписів осі x',
            visibleXSpan: 'Свічок на екрані',
          },
          'waterfall-chart': {
            size: 'Розмір',
            animation: 'Анімація',
            animationDuration: 'Тривалість анімації',
            height: 'Висота',
            showValues: 'Показати значення',
            showConnectors: 'Показати сполучні лінії',
            showGrid: 'Показати сітку',
            xLabelOrientation: 'Орієнтація підписів осі x',
          },
          heatmap: {
            scale: 'Шкала',
            size: 'Розмір',
            animation: 'Анімація',
            animationDuration: 'Тривалість анімації',
            height: 'Висота',
            showValues: 'Показати значення',
            showLegend: 'Показати легенду',
            xLabelOrientation: 'Орієнтація підписів осі x',
            lowColor: 'Колір низьких значень',
            highColor: 'Колір високих значень',
          },
          treemap: {
            size: 'Розмір',
            animation: 'Анімація',
            animationDuration: 'Тривалість анімації',
            height: 'Висота',
            showValues: 'Показати значення',
            colorByChange: 'Забарвлювати за зміною',
          },
          'scatter-chart': {
            size: 'Розмір',
            animation: 'Анімація',
            animationDuration: 'Тривалість анімації',
            height: 'Висота',
            maxBubbleRadius: 'Радіус найбільшої бульбашки',
            showGrid: 'Показати сітку',
            showLegend: 'Показати легенду',
            xTitle: 'Заголовок осі X',
            yTitle: 'Заголовок осі Y',
            sizeTitle: 'Заголовок розміру',
          },
          'line-chart': {
            stacked: 'З накопиченням',
            curve: 'Крива',
            size: 'Розмір',
            animation: 'Анімація',
            animationDuration: 'Тривалість анімації',
            height: 'Висота',
            showArea: 'Показати область',
            showPoints: 'Показати точки',
            showGrid: 'Показати сітку',
            showLegend: 'Показати легенду',
            showAxisBreak: 'Показувати розрив осі',
            xLabelOrientation: 'Орієнтація підписів осі x',
            visibleXSpan: 'Видимий діапазон x',
          },
          'pie-chart': {
            variant: 'Варіант',
            size: 'Розмір',
            animation: 'Анімація',
            animationDuration: 'Тривалість анімації',
            height: 'Висота',
            showLegend: 'Показати легенду',
            showPercentages: 'Показати відсотки',
            showTotal: 'Показувати підсумок',
            totalLabel: 'Підпис підсумку',
          },
          sparkline: {
            variant: 'Варіант',
            curve: 'Крива',
            markers: 'Маркери',
            startAtZero: 'Починати з нуля',
            showTooltip: 'Показувати підказку',
            animation: 'Анімація',
            animationDuration: 'Тривалість анімації',
            height: 'Висота',
            color: 'Колір',
          },
          stat: {
            label: 'Підпис',
            value: 'Значення',
            previousValue: 'Попереднє значення',
            changeFormat: 'Формат зміни',
            invertTone: 'Інвертувати тон',
            caption: 'Пояснення',
            sparklineVariant: 'Варіант спарклайна',
            variant: 'Варіант',
            size: 'Розмір',
          },
          gauge: {
            value: 'Значення',
            min: 'Мінімум',
            max: 'Максимум',
            caption: 'Пояснення',
            showLimits: 'Показувати межі',
            width: 'Ширина',
            size: 'Розмір',
            animation: 'Анімація',
            animationDuration: 'Тривалість анімації',
            color: 'Колір',
          },
          timeline: { orientation: 'Орієнтація', align: 'Вирівнювання', size: 'Розмір' },
          'toggle-chip': {
            label: 'Мітка',
            icon: 'Іконка',
            size: 'Розмір',
            selected: 'Обрано',
            disabled: 'Вимкнено',
          },
          tooltip: {
            eaTooltip: 'Вміст підказки',
            tooltipPosition: 'Розташування',
            maxWidth: 'Максимальна ширина',
            showDelay: 'Затримка показу',
            dismissDelay: 'Затримка приховування',
            flip: 'Перевертати, якщо бракує місця',
            whenClipped: 'Лише при обрізанні',
          },
          input: {
            label: 'Мітка',
            labelHelp: 'Довідка до мітки',
            labelIcon: 'Іконка мітки',
            icon: 'Іконка',
            placeholder: 'Заповнювач',
            size: 'Розмір',
            type: 'Тип',
            disabled: 'Вимкнено',
            readonly: 'Лише для читання',
            required: 'Обов’язковий',
            optional: 'Необов’язковий',
            autofocus: 'Автофокус',
            showPasswordToggle: 'Показати перемикач пароля',
            clearable: 'Очищуваний',
            autocomplete: 'Автозаповнення',
            typedHints: 'Друкований заповнювач',
            keepIcon: 'Зберігати іконку',
          },
          'number-input': {
            allowNegative: 'Дозволити від’ємні',
            label: 'Мітка',
            labelIcon: 'Іконка мітки',
            placeholder: 'Заповнювач',
            size: 'Розмір',
            min: 'Мінімум',
            max: 'Максимум',
            step: 'Крок',
            decimals: 'Знаки після коми',
            maxDigits: 'Макс. цифр',
            disabled: 'Вимкнено',
            readonly: 'Лише для читання',
            required: 'Обов’язковий',
            optional: 'Необов’язковий',
            prefixText: 'Префікс',
            suffixText: 'Суфікс',
          },
          'form-field': {
            size: 'Розмір',
            label: 'Мітка',
            labelIcon: 'Іконка мітки',
            hint: 'Підказка',
            required: 'Обов’язковий',
            optional: 'Необов’язковий',
            inputType: 'Тип поля',
            inputPlaceholder: 'Заповнювач поля',
          },
          alert: {
            variant: 'Варіант',
            dismissible: 'Закриваний',
            size: 'Розмір',
            icon: 'Іконка (перевизначення)',
            live: 'Оголошення',
            text: 'Вміст',
          },
          toast: {
            icon: 'Іконка (перевизначення)',
            title: 'Заголовок',
            action: 'Текст кнопки дії',
            size: 'Розмір',
            dismissible: 'Закриваний',
            position: 'Розташування',
          },
          avatar: {
            size: 'Розмір',
            shape: 'Форма',
            src: 'Джерело зображення',
            initials: 'Ініціали',
            alt: 'Альтернативний текст',
          },
          badge: {
            variant: 'Варіант',
            size: 'Розмір',
            shape: 'Форма',
            uppercase: 'Великі літери',
            text: 'Вміст',
          },
          button: {
            variant: 'Варіант',
            size: 'Розмір',
            type: 'Тип',
            disabled: 'Вимкнено',
            loading: 'Завантаження',
            fullWidth: 'На всю ширину',
            align: 'Вирівнювання',
            uppercase: 'Великі літери',
            icon: 'Іконка',
            label: 'Мітка',
          },
          card: {
            variant: 'Варіант',
            padding: 'Внутрішній відступ',
            headerAlign: 'Вирівнювання заголовка',
            fullWidth: 'На всю ширину',
            headerDivider: 'Роздільник заголовка',
            headerText: 'Заголовок',
            bodyText: 'Вміст',
            footerText: 'Нижній колонтитул',
          },
          checkbox: {
            label: 'Мітка',
            count: 'Лічильник',
            size: 'Розмір',
            disabled: 'Вимкнено',
            readonly: 'Лише для читання',
            required: 'Обов’язковий',
            indeterminate: 'Невизначений',
            truncate: 'Обрізати мітку',
          },
          'code-input': {
            size: 'Розмір',
            length: 'Довжина',
            label: 'Мітка',
            labelIcon: 'Іконка мітки',
            placeholder: 'Заповнювач',
            disabled: 'Вимкнено',
            readonly: 'Лише для читання',
            required: 'Обов’язковий',
            optional: 'Необов’язковий',
            allowAllChars: 'Дозволити всі символи',
          },
          'color-picker': {
            label: 'Мітка',
            labelIcon: 'Іконка мітки',
            placeholder: 'Заповнювач',
            size: 'Розмір',
            format: 'Формат',
            showAlpha: 'Показати прозорість',
            clearable: 'Очищуваний',
            disabled: 'Вимкнено',
            readonly: 'Лише для читання',
            required: 'Обов’язковий',
            optional: 'Необов’язковий',
            compact: 'Компактний',
          },
          'copy-button': {
            value: 'Значення',
            size: 'Розмір',
            ariaLabel: 'Доступне ім’я',
          },
          divider: {
            orientation: 'Орієнтація',
            label: 'Мітка',
            thick: 'Товста',
          },
          'eagami-wordmark': {
            variant: 'Варіант',
            layout: 'Макет',
            size: 'Розмір',
            linked: 'Посилання',
          },
          'empty-state': {
            size: 'Розмір',
            icon: 'Іконка',
            headingLevel: 'Рівень заголовка',
            title: 'Заголовок',
            description: 'Опис',
            bordered: 'З рамкою',
          },
          paginator: {
            align: 'Вирівнювання',
            size: 'Розмір',
            showPageSizeSelector: 'Показати вибір розміру сторінки',
            showRangeLabel: 'Показати мітку діапазону',
            disabled: 'Вимкнено',
            totalItems: 'Загальна кількість елементів',
            showAllOption: 'Показувати варіант «Усі»',
            pageSizeLabel: 'Підпис розміру сторінки',
            groupThousands: 'Групувати тисячі',
          },
          'progress-bar': {
            variant: 'Варіант',
            size: 'Розмір',
            value: 'Значення',
            max: 'Макс',
            buffer: 'Буфер',
            showPercentage: 'Показати відсоток',
            indeterminate: 'Невизначений',
            label: 'Мітка',
          },
          radio: {
            label: 'Мітка',
            labelIcon: 'Іконка мітки',
            size: 'Розмір',
            disabled: 'Вимкнено',
            readonly: 'Лише для читання',
            optional: 'Необов’язковий',
          },
          'range-slider': {
            label: 'Мітка',
            labelIcon: 'Іконка мітки',
            hint: 'Підказка',
            errorMsg: 'Повідомлення про помилку',
            min: 'Мінімум',
            max: 'Максимум',
            step: 'Крок',
            size: 'Розмір',
            showValue: 'Показати значення',
            showMinMaxLabels: 'Показати мін/макс мітки',
            disabled: 'Вимкнено',
            readonly: 'Лише для читання',
            required: 'Обов’язковий',
            optional: 'Необов’язковий',
            groupThousands: 'Групувати тисячі',
          },
          rating: {
            label: 'Мітка',
            labelIcon: 'Іконка мітки',
            size: 'Розмір',
            min: 'Мінімум',
            max: 'Максимум',
            allowHalf: 'Дозволити половинні кроки',
            readonly: 'Лише для читання',
            disabled: 'Вимкнено',
            required: 'Обов’язковий',
            optional: 'Необов’язковий',
            clearable: 'Очищуваний',
            icon: 'Іконка',
          },
          skeleton: {
            variant: 'Варіант',
            animated: 'Анімований',
            width: 'Ширина',
            height: 'Висота',
          },
          slider: {
            size: 'Розмір',
            min: 'Мін',
            max: 'Макс',
            step: 'Крок',
            showValue: 'Показати значення',
            showMinMaxLabels: 'Показати мін/макс мітки',
            disabled: 'Вимкнено',
            readonly: 'Лише для читання',
            required: 'Обов’язковий',
            optional: 'Необов’язковий',
            label: 'Мітка',
            labelIcon: 'Іконка мітки',
            groupThousands: 'Групувати тисячі',
          },
          spinner: {
            size: 'Розмір',
            label: 'Мітка',
          },
          switch: {
            label: 'Мітка',
            size: 'Розмір',
            variant: 'Варіант',
            onIcon: 'Іконка ввімкнення',
            offIcon: 'Іконка вимкнення',
            disabled: 'Вимкнено',
            readonly: 'Лише для читання',
            required: 'Обов’язковий',
          },
          tag: {
            variant: 'Варіант',
            size: 'Розмір',
            icon: 'Іконка',
            removable: 'Видаляний',
            disabled: 'Вимкнено',
            removeLabel: 'Мітка видалення',
            uppercase: 'Великі літери',
            maxWidth: 'Максимальна ширина',
            color: 'Колір',
            ink: 'Колір тексту',
            tooltip: 'Підказка',
            text: 'Вміст',
          },
          textarea: {
            label: 'Мітка',
            labelIcon: 'Іконка мітки',
            placeholder: 'Заповнювач',
            size: 'Розмір',
            resize: 'Зміна розміру',
            maxLength: 'Максимальна довжина (символів)',
            minHeight: 'Мінімальна висота',
            maxHeight: 'Максимальна висота',
            disabled: 'Вимкнено',
            readonly: 'Лише для читання',
            required: 'Обов’язковий',
            optional: 'Необов’язковий',
            typedHints: 'Друкований заповнювач',
            showCount: 'Показати кількість символів',
          },
          autocomplete: {
            label: 'Мітка',
            placeholder: 'Заповнювач',
            size: 'Розмір',
            minLength: 'Мінімальна довжина (символів)',
            maxLength: 'Максимальна довжина (символів)',
            maxResults: 'Макс. результатів',
            clearable: 'Очищуваний',
            loading: 'Завантаження',
            disabled: 'Вимкнено',
            readonly: 'Лише для читання',
            required: 'Обов’язковий',
            optional: 'Необов’язковий',
            groupedOptions: 'Згруповані варіанти',
            firstGroup: 'Перша група',
            firstGroupLabel: 'Мітка першої групи',
            secondGroup: 'Друга група',
            secondGroupLabel: 'Мітка другої групи',
            labelIcon: 'Іконка мітки',
          },
          'avatar-editor': {
            shape: 'Форма',
            canvasSize: 'Розмір полотна',
            aspectRatio: 'Співвідношення сторін',
            displayWidth: 'Ширина показу',
            minZoom: 'Мін. масштаб',
            maxZoom: 'Макс. масштаб',
            letterbox: 'Вписувати зображення повністю',
            loading: 'Завантаження',
          },
          breadcrumbs: {
            separator: 'Роздільник',
            size: 'Розмір',
            maxItems: 'Макс. елементів',
            overflow: 'Переповнення',
            width: 'Ширина',
            ariaLabel: 'Доступне ім’я',
          },
          'command-palette': {
            placeholder: 'Заповнювач',
            emptyMessage: 'Повідомлення без результатів',
          },
          'data-table': {
            remoteSort: 'Сортування на сервері',
            loadingTime: 'Час завантаження (мс)',
            resizable: 'Змінна ширина стовпців',
            rowDetails: 'Подробиці рядків',
            expandOne: 'Лише один відкритий',
            caption: 'Підпис',
            density: 'Щільність',
            size: 'Розмір',
            striped: 'Чергування рядків',
            bordered: 'З рамкою',
            nowrap: 'Без перенесення тексту',
            layout: 'Макет',
            hoverable: 'Виділяти при наведенні',
            stickyHeader: 'Закріплений заголовок',
            navigable: 'Навігація з клавіатури',
            clickable: 'Клікабельні рядки',
            selectable: 'Рядки з вибором',
            loading: 'Завантаження',
            loadingRowCount: 'Рядків під час завантаження',
          },
          'date-picker': {
            label: 'Мітка',
            placeholder: 'Заповнювач',
            mode: 'Режим',
            size: 'Розмір',
            format: 'Формат',
            disabled: 'Вимкнено',
            readonly: 'Лише для читання',
            required: 'Обов’язковий',
            optional: 'Необов’язковий',
            weekStartsOn: 'Початок тижня',
            disableMondays: 'Вимкнути понеділки',
            disableTuesdays: 'Вимкнути вівторки',
            disableWednesdays: 'Вимкнути середи',
            disableThursdays: 'Вимкнути четверги',
            disableFridays: 'Вимкнути п’ятниці',
            disableSaturdays: 'Вимкнути суботи',
            disableSundays: 'Вимкнути неділі',
            disabledDates: 'Вимкнені дати',
            labelIcon: 'Іконка мітки',
          },
          'date-time-picker': {
            label: 'Мітка',
            placeholder: 'Заповнювач',
            size: 'Розмір',
            format: 'Формат',
            timeFormat: 'Формат часу',
            includeSeconds: 'Із секундами',
            minuteStep: 'Крок хвилин',
            secondStep: 'Крок секунд',
            defaultTime: 'Час за замовчуванням',
            disabled: 'Вимкнено',
            readonly: 'Лише для читання',
            required: 'Обов’язковий',
            optional: 'Необов’язковий',
            weekStartsOn: 'Початок тижня',
            disableMondays: 'Вимкнути понеділки',
            disableTuesdays: 'Вимкнути вівторки',
            disableWednesdays: 'Вимкнути середи',
            disableThursdays: 'Вимкнути четверги',
            disableFridays: 'Вимкнути п’ятниці',
            disableSaturdays: 'Вимкнути суботи',
            disableSundays: 'Вимкнути неділі',
            disabledDates: 'Вимкнені дати',
            labelIcon: 'Іконка мітки',
          },
          dropdown: {
            loading: 'Завантаження',
            loadingTime: 'Час завантаження (мс)',
            remoteSearch: 'Пошук на сервері',
            label: 'Мітка',
            placeholder: 'Заповнювач',
            size: 'Розмір',
            disabled: 'Вимкнено',
            readonly: 'Лише для читання',
            required: 'Обов’язковий',
            optional: 'Необов’язковий',
            clearable: 'Очищуваний',
            searchable: 'З пошуком',
            groupedOptions: 'Згруповані варіанти',
            firstGroup: 'Перша група',
            firstGroupLabel: 'Мітка першої групи',
            secondGroup: 'Друга група',
            secondGroupLabel: 'Мітка другої групи',
            labelIcon: 'Іконка мітки',
          },
          'file-uploader': {
            label: 'Мітка',
            size: 'Розмір',
            variant: 'Варіант',
            buttonLabel: 'Мітка кнопки',
            accept: 'Дозволені файли',
            multiple: 'Кілька файлів',
            showThumbnails: 'Показувати мініатюри',
            showFileList: 'Показати список файлів',
            showConstraints: 'Показати обмеження',
            disabled: 'Вимкнено',
            readonly: 'Лише для читання',
            required: 'Обов’язковий',
            optional: 'Необов’язковий',
            maxFiles: 'Макс. файлів',
            maxSize: 'Макс. розмір',
            labelIcon: 'Іконка мітки',
            buttonIcon: 'Іконка кнопки',
          },
          'multi-select': {
            loading: 'Завантаження',
            loadingTime: 'Час завантаження (мс)',
            remoteSearch: 'Пошук на сервері',
            label: 'Мітка',
            placeholder: 'Заповнювач',
            size: 'Розмір',
            searchable: 'З пошуком',
            allowCreate: 'Дозволити нові варіанти',
            disabled: 'Вимкнено',
            readonly: 'Лише для читання',
            required: 'Обов’язковий',
            optional: 'Необов’язковий',
            maxVisibleChips: 'Макс. видимих чипів',
            maxChipWidth: 'Макс. ширина чипа',
            groupedOptions: 'Згруповані варіанти',
            firstGroup: 'Перша група',
            firstGroupLabel: 'Мітка першої групи',
            secondGroup: 'Друга група',
            secondGroupLabel: 'Мітка другої групи',
            labelIcon: 'Іконка мітки',
          },
          segmented: {
            label: 'Мітка',
            size: 'Розмір',
            fullWidth: 'На всю ширину',
            disabled: 'Вимкнено',
            readonly: 'Лише для читання',
            required: 'Обов’язковий',
            optional: 'Необов’язковий',
            labelIcon: 'Іконка мітки',
          },
          stepper: {
            linear: 'Послідовний',
            orientation: 'Орієнтація',
            size: 'Розмір',
          },
          tabs: {
            size: 'Розмір',
            variant: 'Варіант',
            orientation: 'Орієнтація',
          },
          'time-picker': {
            label: 'Мітка',
            placeholder: 'Заповнювач',
            size: 'Розмір',
            format: 'Формат',
            includeSeconds: 'Із секундами',
            minuteStep: 'Крок хвилин',
            disabled: 'Вимкнено',
            readonly: 'Лише для читання',
            required: 'Обов’язковий',
            optional: 'Необов’язковий',
            labelIcon: 'Іконка мітки',
          },
          'transfer-list': {
            label: 'Мітка',
            size: 'Розмір',
            disabled: 'Вимкнено',
            readonly: 'Лише для читання',
            optional: 'Необов’язковий',
            sourceLabel: 'Мітка джерела',
            targetLabel: 'Мітка призначення',
            headingLevel: 'Рівень заголовка',
          },
          tree: {
            loadingTime: 'Час завантаження (мс)',
            multiple: 'Множинний вибір',
            selectionStyle: 'Стиль вибору',
            label: 'Мітка',
            size: 'Розмір',
            disabled: 'Вимкнено',
            readonly: 'Лише для читання',
            optional: 'Необов’язковий',
          },
        },
        knobNotes: {
          calendar: {
            minDate: 'YYYY-MM-DD',
            maxDate: 'YYYY-MM-DD',
            disabledDates: 'YYYY-MM-DD, YYYY-MM-DD..YYYY-MM-DD',
          },
          accordion: { headingLevel: '(лише семантично)' },
          'date-picker': { disabledDates: 'YYYY-MM-DD, YYYY-MM-DD..YYYY-MM-DD' },
          'date-time-picker': { disabledDates: 'YYYY-MM-DD, YYYY-MM-DD..YYYY-MM-DD' },
          dialog: {
            openWith:
              'template і service відкривають той самий діалог; confirm ставить запитання з відповіддю «так» або «ні».',
          },
          'transfer-list': { headingLevel: '(лише семантично)' },
          'virtual-list': {
            rowTitle: '{n} — номер рядка',
            rowDetail: '{n} — номер рядка',
          },
        },

        descriptions: {
          splitter: {
            orientation: 'Чи панелі стоять поруч, чи одна над одною.',
            disabled: 'Утримує панелі в їхньому поточному розмірі.',
            paneSizes:
              'Частка кожної панелі у відсотках, з двобічним зв’язуванням через [(paneSizes)]; місце ділиться порівну, доки розмір не вказано для кожної.',
            changed: 'Спрацьовує з розмірами, коли користувач закінчив рухати маркер.',
          },
          'splitter-pane': {
            label: 'Називає панель у підписі її маркера.',
            minSize: 'Найменший розмір панелі у відсотках.',
            maxSize: 'Найбільший розмір панелі у відсотках.',
            collapsible:
              'Дає змогу закрити панель повністю, посунувши маркер далеко за minSize або натиснувши на ньому Enter.',
          },
          'table-of-contents': {
            ariaLabelledby:
              'Ідентифікатори елементів, текст яких називає компонент, наприклад заголовка, використовуються замість ariaLabel.',
            target: 'Елемент із заголовками; типово main сторінки.',
            minLevel: 'Найвищий рівень заголовків у списку, 2 для h2.',
            maxLevel: 'Найнижчий рівень заголовків у списку, 3 для h3.',
            offset:
              'Висота в px того, що закриває верх області, наприклад закріпленої шапки, під якою зупиняються заголовки.',
            size: 'Візуальний розмір посилань.',
            heading:
              'Заголовок над посиланнями, інакше з активної мови; порожній рядок не показує нічого.',
            activeChange:
              'Спрацьовує з id заголовка, чий розділ з’явився в полі зору, або null вище першого.',
          },
          'sortable-list': {
            ariaLabelledby:
              'Ідентифікатори елементів, текст яких називає поле, наприклад підпису поза компонентом, передаються в нативний атрибут aria-labelledby.',
            disabled: 'Вимикає поле.',
            errorMsg:
              'Повідомлення про помилку під полем, що замінює підказку та позначає поле недійсним.',
            hint: 'Допоміжний текст під полем, прихований, поки показується помилка.',
            id: 'id, що застосовується до нативного input і label for, генерується автоматично, якщо пропущено.',
            labelIcon:
              "Необов'язковий компонент значка, що відображається перед текстом підпису.",
            label: 'Текстова мітка, що рендериться над полем.',
            required: 'Позначає поле як обов’язкове.',
            optional:
              'Додає після мітки приглушену позначку «(необов’язково)», якщо не задано також required.',
            size: 'Візуальний розмір поля.',
            items:
              'Елементи для впорядкування, кожен з id, label і за бажанням disabled.',
            value:
              'Ідентифікатори елементів за порядком, з двобічним зв’язуванням через [(value)]; пропущені йдуть далі в порядку items.',
            changed:
              'Спрацьовує з ідентифікаторами в новому порядку, коли користувач перемістив елемент.',
            readonly: 'Показує порядок без можливості його змінити.',
          },
          'tag-input': {
            ariaLabelledby:
              'Ідентифікатори елементів, текст яких називає поле, наприклад підпису поза компонентом, передаються в нативний атрибут aria-labelledby.',
            disabled: 'Вимикає поле.',
            errorMsg:
              'Повідомлення про помилку під полем, що замінює підказку та позначає поле недійсним.',
            hint: 'Допоміжний текст під полем, прихований, поки показується помилка.',
            id: 'id, що застосовується до нативного input і label for, генерується автоматично, якщо пропущено.',
            labelIcon:
              "Необов'язковий компонент значка, що відображається перед текстом підпису.",
            label: 'Текстова мітка, що рендериться над полем.',
            readonly: 'Рендерить поле лише для читання.',
            required: 'Позначає поле як обов’язкове.',
            optional:
              'Додає після мітки приглушену позначку «(необов’язково)», якщо не задано також required.',
            size: 'Візуальний розмір поля.',
            placeholder: 'Текст-підказка, доки тегів немає.',
            suggestions:
              'Теги, які пропонуються у списку під полем і відбираються за введеним текстом.',
            separators:
              'Символи, які завершують тег під час введення та ділять вставлений текст разом із розривами рядків.',
            maxTags: 'Найбільша кількість тегів у полі.',
            validateTag:
              'Перевіряє кожен тег перед додаванням; повернуте повідомлення з’являється під полем.',
            value: 'Теги в полі, з двобічним зв’язуванням через [(value)].',
            changed: 'Спрацьовує з усім списком, коли користувач додає або вилучає тег.',
            focused: 'Спрацьовує, коли фокус потрапляє в поле.',
            blurred: 'Спрацьовує, коли фокус залишає поле.',
          },
          lightbox: {
            ariaLabelledby:
              'Ідентифікатори елементів, текст яких називає компонент, наприклад заголовка, використовуються замість ariaLabel.',
            size: 'Візуальний розмір кнопок і підписів.',
            loop: 'Веде від останньої фотографії до першої та від першої до останньої.',
            photos:
              'Фотографії для показу, кожна з src, альтернативним текстом і необов’язковими мініатюрою та підписом.',
            opened:
              'Спрацьовує при відкритті фотографії та передає її позицію, рахуючи з 0.',
            closed: 'Спрацьовує при закритті відкритої фотографії.',
            open: 'Відкриває фотографію на заданій позиції, рахуючи з 0.',
            close: 'Закриває відкриту фотографію та переводить фокус на її мініатюру.',
          },
          calendar: {
            ariaLabelledby:
              'Ідентифікатори елементів, текст яких називає компонент, наприклад заголовка, використовуються замість ariaLabel.',
            size: 'Візуальний розмір календаря.',
            disabled: 'Робить недоступними всі дати й перехід між місяцями.',
            mode: 'Вибирає одну дату або, в режимі range, дати початку й завершення, причому доступними днями мають бути лише обидва кінці.',
            minDate:
              'Найраніша дата, яку користувач може обрати; дати до неї вимкнено в календарі.',
            maxDate:
              'Найпізніша дата, яку користувач може обрати; дати після неї вимкнено в календарі.',
            disabledWeekdays:
              'Дні тижня, які не можна обрати, у вигляді чисел від 0 для неділі до 6 для суботи.',
            disabledDates:
              'Окремі дати та діапазони з початком і кінцем включно, які не можна обрати, на додачу до меж minDate і maxDate.',
            weekStartsOn:
              'Перший день тижня в сітці календаря (0 для неділі, 1 для понеділка).',
            locale:
              'Тег мови BCP 47, що використовується для форматування дати, повертається до глобальної мови, якщо пропущено.',
            value: 'Поточна обрана дата, двостороннє прив’язування через [(value)].',
            range:
              'Обрані дати початку й завершення в режимі range, двостороннє прив’язування через [(range)].',
            changed: 'Спрацьовує, коли користувач вибирає дату.',
            rangeChanged:
              'Спрацьовує в режимі range, коли користувач вибирає другий кінець діапазону.',
            label: 'Текстова мітка, що рендериться над полем.',
            labelIcon:
              "Необов'язковий компонент значка, що відображається перед текстом підпису.",
            hint: 'Допоміжний текст під полем, прихований, поки показується помилка.',
            errorMsg:
              'Повідомлення про помилку під полем, що замінює підказку та позначає поле недійсним.',
            required: 'Позначає поле як обов’язкове.',
            optional:
              'Додає після мітки приглушену позначку «(необов’язково)», якщо не задано також required.',
            readonly: 'Не дає вибирати дати, але місяці можна гортати.',
            monthChanged:
              'Спрацьовує з першим днем показаного місяця, для початкового місяця й кожного наступного, щоб можна було завантажити його доступність.',
            id: 'id, що застосовується до поля і label for, генерується автоматично, якщо пропущено.',
          },
          carousel: {
            next: 'Показує наступний слайд або залишається на останньому без loop.',
            previous: 'Показує попередній слайд або залишається на першому без loop.',
            ariaLabelledby:
              'Ідентифікатори елементів, текст яких називає компонент, наприклад заголовка, використовуються замість ariaLabel.',
            size: 'Візуальний розмір кнопок «назад», «вперед», «пауза» та крапок.',
            index:
              'Позиція показаного слайда, рахуючи з 0, двостороннє прив’язування через [(index)].',
            loop: 'Веде з останнього слайда на перший і з першого на останній; autoplay завжди йде по колу.',
            autoplay:
              'Сам гортає слайди, з кнопкою паузи; зупиняється під вказівником або фокусом клавіатури й чекає на кнопку, якщо відвідувач надає перевагу меншій кількості руху.',
            interval:
              'Скільки мілісекунд кожен слайд лишається на екрані під час autoplay.',
            slidesPerView:
              'Найбільша кількість слайдів, показаних одночасно; їх менше, якщо вони стали б вужчими за minSlideWidth.',
            minSlideWidth:
              'Найменша ширина слайда в пікселях, перш ніж їх стане видно менше.',
            peek: 'Скільки пікселів наступного слайда видно біля краю, не більше чверті каруселі.',
            gap: 'Відстань між слайдами в пікселях, коли їх видно більше одного.',
          },
          'carousel-slide': {
            label:
              'Називає слайд для програм зчитування з екрана, перед його позицією серед інших.',
          },
          'bar-chart': {
            ariaLabelledby:
              'Ідентифікатори елементів, текст яких називає компонент, наприклад заголовка, використовуються замість ariaLabel.',
            labels: 'Підписи категорій уздовж осі категорій, по одному на значення.',
            series:
              'Ряди для відображення, кожен з назвою, одним значенням на підпис і необов’язковим кольором.',
            orientation: 'Напрямок, у якому стовпці відходять від базової лінії.',
            stacked:
              'Об’єднує ряди кожного підпису в один стовпець замість групування поруч.',
            showGrid: 'Малює лінії сітки на кожній поділці осі значень.',
            showLegend: 'Показує легенду під діаграмою, коли на ній більше одного ряду.',
            showValues:
              'Виводить значення кожного стовпця біля його кінця, а в режимі накопичення підсумок кожного стосу.',
            height: 'Висота області побудови в пікселях; ширина заповнює контейнер.',
            size: 'Візуальний розмір тексту осі, легенди та підказки.',
            animation:
              'Анімація появи, що повторюється за кожної зміни даних: зростання від базової лінії, каскад підпис за підписом, плавна поява або без анімації.',
            animationDuration: 'Тривалість анімації появи в мілісекундах.',
            formatValue:
              'Форматує значення на осі, у підказці та в таблиці даних; за замовчуванням групуються згідно з активною локаллю.',
            pointClick:
              'Спрацьовує, коли на стовпець клацають або вибирають його клавішею Enter чи пробілом.',
            activePointChange:
              'Спрацьовує, коли виділений стовпець змінюється вказівником або з клавіатури, зі значенням null після зняття виділення.',
            showAxisBreak:
              'У вертикальній діаграмі лише з додатними значеннями починає вісь значень біля найкоротшого стовпця, а не з нуля, і позначає розрив символом.',
            xLabelOrientation:
              'Як розташовуються підписи категорій під вертикальною діаграмою: горизонтально, під кутом 45 градусів, під кутом 90 градусів або автоматично, з поворотом на 45, а потім на 90 градусів, коли стає тісно.',
            referenceLines:
              'Пунктирні лінії впоперек області побудови на заданих значеннях, як-от мети чи середнього, кожна з необов’язковими підписом і кольором; вісь значень розширюється, щоб їх умістити.',
          },
          'candlestick-chart': {
            ariaLabelledby:
              'Ідентифікатори елементів, текст яких називає компонент, наприклад заголовка, використовуються замість ariaLabel.',
            data: 'Свічки для відображення, від найстарішої, кожна з підписом і цінами відкриття, максимуму, мінімуму та закриття; свічка без якоїсь із цін залишає пропуск. Необов’язковий обсяг малює стовпчик на панелі обсягу під свічками.',
            visibleXSpan:
              'Кількість одночасно видимих свічок; довші дані відкриваються на останніх свічках і прокручуються тачпадом, Shift + коліщатком, перетягуванням або стрілками, а осі цін та обсягу підлаштовуються під видимі свічки. Щипок на трекпаді або Ctrl + колесо розширює чи звужує вікно.',
            hollow:
              'Малює зростаючі свічки контуром, а спадні зафарбованими, щоб напрям читався без кольору.',
            risingColor:
              'Будь-який колір CSS для зростаючих свічок; за замовчуванням колір успіху.',
            fallingColor:
              'Будь-який колір CSS для спадних свічок; за замовчуванням колір помилки.',
            showGrid: 'Малює лінії сітки на кожній поділці осі цін і осі обсягу.',
            showVolume:
              'Малює під свічками панель стовпчиків обсягу з власною віссю, коли будь-яка свічка має обсяг; у підказці та таблиці даних обсяг лишається в будь-якому разі.',
            xLabelOrientation:
              'Як розташовано підписи періодів: горизонтально, під кутом 45 градусів, 90 градусів або автоматично, що повертає їх на 45, потім на 90 градусів, коли стає тісно.',
            referenceLines:
              'Пунктирні лінії впоперек графіка на заданих цінах, як-от ціна купівлі чи ковзна середня, кожна з необовʼязковим підписом і кольором; цінова вісь розширюється, щоб їх умістити.',
            height: 'Висота області побудови в пікселях; ширина заповнює контейнер.',
            size: 'Візуальний розмір тексту осі та підказки.',
            animation:
              'Анімація появи, що повторюється за кожної зміни даних: зростання кожної свічки від ціни відкриття, каскад свічка за свічкою, плавна поява або без анімації.',
            animationDuration: 'Тривалість анімації появи в мілісекундах.',
            formatValue:
              'Форматує значення на осі, у підказці та в таблиці даних; за замовчуванням групуються згідно з активною локаллю.',
            formatVolume:
              'Форматує обсяги на осі обсягу, у підказці та в таблиці даних; за замовчуванням у скороченій формі активної локалі, як-от 1,2 млн.',
            candleClick:
              'Спрацьовує, коли на свічку клацають або вибирають її клавішею Enter чи пробілом.',
            activeCandleChange:
              'Спрацьовує, коли виділена свічка змінюється вказівником або клавіатурою, з null після зняття виділення.',
            visibleRangeChange:
              'Спрацьовує з початком і кінцем видимого діапазону, рахуючи у свічках, під час кожного прокручування графіка з вікном. Також спрацьовує під час масштабування вікна.',
          },
          'waterfall-chart': {
            ariaLabelledby:
              'Ідентифікатори елементів, текст яких називає компонент, наприклад заголовка, використовуються замість ariaLabel.',
            data: 'Кроки для відображення по порядку, кожен із підписом і зростанням чи падінням, яке він вносить у наростаючий підсумок; крок підсумку стоїть на базовій лінії з наростаючим підсумком на цей момент або скидає його до власного значення, наприклад початкового залишку. Зміна без значення залишає пропуск.',
            risingColor:
              'Будь-який колір CSS для зростання; за замовчуванням колір успіху.',
            fallingColor:
              'Будь-який колір CSS для падіння; за замовчуванням колір помилки.',
            totalColor:
              'Будь-який колір CSS для підсумків; за замовчуванням перший колір палітри діаграм.',
            showGrid: 'Малює лінії сітки на кожній поділці осі значень.',
            showValues:
              'Виводить кожну зміну зі знаком і кожен підсумок за кінцем його стовпця.',
            showConnectors:
              'Поєднує кожен стовпець із наступним на рівні наростаючого підсумку між ними.',
            xLabelOrientation:
              'Як розташовуються підписи кроків: горизонтально, під кутом 45 градусів, під кутом 90 градусів або автоматично, з поворотом на 45, а потім на 90 градусів, коли їм стає тісно.',
            referenceLines:
              'Пунктирні лінії впоперек області побудови на заданих значеннях, як-от мети чи середнього, кожна з необов’язковими підписом і кольором; вісь значень розширюється, щоб їх умістити.',
            height: 'Висота області побудови в пікселях; ширина заповнює контейнер.',
            size: 'Візуальний розмір тексту осі та підказки.',
            animation:
              'Анімація появи, що повторюється за кожної зміни даних: зростання кожного стовпця від рівня, з якого він починається, каскад крок за кроком, плавна поява або без анімації.',
            animationDuration: 'Тривалість анімації появи в мілісекундах.',
            formatValue:
              'Форматує значення на осі, у підказці та в таблиці даних; за замовчуванням групуються згідно з активною локаллю.',
            stepClick:
              'Спрацьовує під час клацання по стовпцю або його вибору клавішею Enter чи пробілом.',
            activeStepChange:
              'Спрацьовує, коли виділений стовпець змінюється вказівником або клавіатурою, зі значенням null після зняття виділення.',
          },
          heatmap: {
            ariaLabelledby:
              'Ідентифікатори елементів, текст яких називає компонент, наприклад заголовка, використовуються замість ariaLabel.',
            rows: 'Підписи рядків згори донизу; кожен називає один масив значень.',
            columns:
              'Підписи стовпців зліва направо; кожен називає одне значення в кожному рядку.',
            values:
              'По одному масиву на рядок з одним значенням на стовпець; значення null або відсутнє значення залишає клітинку порожньою.',
            scale:
              'Як значення перетворюються на колір: один відтінок від блідого до насиченого на послідовній шкалі або два відтінки, що розходяться від нейтральної середини, на розбіжній.',
            min: 'Значення на нижньому кінці шкали; за замовчуванням найменше значення. Менші значення отримують колір кінця шкали.',
            max: 'Значення на верхньому кінці шкали; за замовчуванням найбільше значення. Більші значення отримують колір кінця шкали.',
            midpoint:
              'Значення в нейтральній середині розбіжної шкали; шкала сягає в обидва боки так само далеко, як віддаленіший кінець, тож рівні відстані забарвлюються з рівною насиченістю.',
            color:
              'Будь-який колір CSS для послідовної шкали; за замовчуванням перший колір палітри діаграм.',
            lowColor:
              'Будь-який колір CSS для значень нижче середини розбіжної шкали; за замовчуванням колір помилки.',
            highColor:
              'Будь-який колір CSS для значень вище середини розбіжної шкали; за замовчуванням колір успіху.',
            showValues: 'Виводить кожне значення в його клітинці, якщо воно вміщується.',
            showLegend: 'Показує колірну шкалу з її крайніми значеннями під сіткою.',
            xLabelOrientation:
              'Як розташовуються підписи стовпців: горизонтально, під кутом 45 градусів, під кутом 90 градусів або автоматично, з поворотом на 45, а потім на 90 градусів, коли їм стає тісно.',
            height: 'Висота області побудови в пікселях; ширина заповнює контейнер.',
            size: 'Візуальний розмір тексту підписів, значень, легенди та підказки.',
            animation:
              'Анімація появи, що повторюється за кожної зміни даних: проявлення всіх клітинок разом, каскадом від лівого верхнього кута або без анімації.',
            animationDuration: 'Тривалість анімації появи в мілісекундах.',
            formatValue:
              'Форматує значення в клітинках, легенді, підказці та таблиці даних; за замовчуванням групуються згідно з активною локаллю.',
            cellClick:
              'Спрацьовує під час клацання по клітинці або її вибору клавішею Enter чи пробілом.',
            activeCellChange:
              'Спрацьовує, коли виділена клітинка змінюється вказівником або клавіатурою, зі значенням null після зняття виділення.',
          },
          treemap: {
            ariaLabelledby:
              'Ідентифікатори елементів, текст яких називає компонент, наприклад заголовка, використовуються замість ariaLabel.',
            data: 'Елементи для малювання, кожен з підписом і значенням, що задає розмір його плитки, а також з необов’язковими зміною та кольором; елемент без додатного значення не малює плитку.',
            color:
              'Будь-який колір CSS для всіх плиток; за замовчуванням перший колір палітри діаграм.',
            colorByChange:
              'Натомість забарвлює кожну плитку за її зміною: зростання і падіння отримують додатний і від’ємний тони, тим насиченіші, чим більша зміна, а плитка без зміни залишається нейтральною.',
            changeRange:
              'Величина зміни, за якої плитка отримує повний колір; за замовчуванням найбільша зміна.',
            risingColor:
              'Будь-який колір CSS для зростання; за замовчуванням колір успіху.',
            fallingColor:
              'Будь-який колір CSS для падіння; за замовчуванням колір помилки.',
            showValues:
              'Виводить під підписом кожної плитки її значення, а при забарвленні за зміною саму зміну, якщо вона вміщується.',
            height: 'Висота області побудови в пікселях; ширина заповнює контейнер.',
            size: 'Візуальний розмір тексту підписів, значень і підказки.',
            animation:
              'Анімація появи, що повторюється за кожної зміни даних: зростання кожної плитки з її центру, проявлення або без анімації.',
            animationDuration: 'Тривалість анімації появи в мілісекундах.',
            formatValue:
              'Форматує значення на плитках, у підказці та в таблиці даних; за замовчуванням групуються згідно з активною локаллю.',
            formatChange:
              'Форматує зміни, які за додатного значення отримують знак плюс; за замовчуванням formatValue.',
            tileClick:
              'Спрацьовує під час клацання по плитці або її вибору клавішею Enter чи пробілом.',
            activeTileChange:
              'Спрацьовує, коли виділена плитка змінюється вказівником або клавіатурою, зі значенням null після зняття виділення.',
          },
          'scatter-chart': {
            ariaLabelledby:
              'Ідентифікатори елементів, текст яких називає компонент, наприклад заголовка, використовуються замість ariaLabel.',
            series:
              'Ряди для побудови, кожен із назвою, необов’язковим кольором і своїми точками: значенням x і значенням y, необов’язковим підписом, як-от маршрутом, і необов’язковим розміром, що перетворює точку на бульбашку. Точку без скінченного x або y пропускають.',
            xTitle:
              'Назва горизонтальної осі, як-от Відстань; виводиться під нею і зачитується з кожною точкою.',
            yTitle:
              'Назва вертикальної осі, як-от Підйом; виводиться поруч із нею і зачитується з кожною точкою.',
            sizeTitle:
              'Назва розміру бульбашки, як-от Час; показується в підказці і зачитується з кожною точкою.',
            maxBubbleRadius:
              'Радіус найбільшої бульбашки в пікселях; решта зменшуються пропорційно до площі.',
            showGrid: 'Малює лінії сітки на кожній поділці обох осей.',
            showLegend: 'Показує легенду під діаграмою, коли на ній більше одного ряду.',
            referenceLines:
              'Пунктирні лінії впоперек області побудови на заданих значеннях y, як-от цільового підйому, кожна з необов’язковими підписом і кольором; вертикальна вісь розширюється, щоб їх умістити.',
            xReferenceLines:
              'Пунктирні лінії вгору областю побудови на заданих значеннях x, як-от межі відстані, кожна з необов’язковими підписом і кольором; горизонтальна вісь розширюється, щоб їх умістити.',
            height: 'Висота області побудови в пікселях; ширина заповнює контейнер.',
            size: 'Візуальний розмір тексту осі, легенди та підказки.',
            animation:
              'Анімація появи, що повторюється за кожної зміни даних: кожна точка виникає зі свого центру зліва направо, проявлення або без анімації.',
            animationDuration: 'Тривалість анімації появи в мілісекундах.',
            formatX:
              'Форматує значення x на осі, у підказці та в таблиці даних; за замовчуванням групуються згідно з активною локаллю.',
            formatY:
              'Форматує значення y на осі, у підказці та в таблиці даних; за замовчуванням групуються згідно з активною локаллю.',
            formatSize:
              'Форматує розміри бульбашок у підказці та в таблиці даних; за замовчуванням групуються згідно з активною локаллю.',
            pointClick:
              'Спрацьовує, коли на точку клацають або вибирають її клавішею Enter чи пробілом.',
            activePointChange:
              'Спрацьовує, коли виділена точка змінюється вказівником або з клавіатури, зі значенням null після зняття виділення.',
          },
          'line-chart': {
            stacked:
              'Кладе кожен ряд на попередні зафарбованою областю, тож висота стопки дорівнює їхній сумі.',
            ariaLabelledby:
              'Ідентифікатори елементів, текст яких називає компонент, наприклад заголовка, використовуються замість ariaLabel.',
            labels:
              'Назва кожної точки, по одній на значення, для заголовка її підказки та рядка в таблиці даних; також підписує вісь x, якщо не задано xTicks.',
            series:
              'Ряди для відображення, кожен з назвою, одним значенням на підпис (null залишає розрив) і необов’язковим кольором.',
            xValues:
              'Положення кожної точки на осі x, по одному на значення в порядку зростання, щоб точки розташовувалися пропорційно; якщо не задано, точки розподіляються рівномірно за індексом.',
            xTicks:
              'Підписані поділки вздовж осі x замість підписів окремих точок, кожна на своєму значенні шкали x; вони не мусять збігатися з жодною точкою. Вісь розширюється, щоб охопити позначки за межами точок.',
            showAxisBreak:
              'Позначає символом розриву основу осі y, яка не доходить до нуля.',
            xLabelOrientation:
              'Як розташовуються підписи осі x: горизонтально, під кутом 45 градусів, під кутом 90 градусів або автоматично, тобто горизонтально, доки вміщуються, і з поворотом на 45, а потім на 90 градусів, коли стає тісно.',
            visibleXSpan:
              'Ширина одночасно видимого діапазону x в одиницях xValues (або індексів); довші дані відкриваються на останньому відрізку й прокручуються тачпадом, Shift + коліщатком, перетягуванням або стрілками, а вісь y підлаштовується під видимі точки. Щипок на трекпаді або Ctrl + колесо розширює чи звужує вікно.',
            curve: 'Як лінія вигинається між точками.',
            showArea: 'Заливає область під кожною лінією світлим відтінком її кольору.',
            showPoints: 'Позначає кожне значення точкою.',
            connectGaps:
              'Продовжує кожну лінію через пропущені значення, а не перериває її на них, щоб ряди, виміряні в різних точках, залишалися кожен однією лінією.',
            showGrid: 'Малює горизонтальні лінії сітки на кожній поділці осі y.',
            showLegend: 'Показує легенду під діаграмою, коли на ній більше одного ряду.',
            yMin: 'Нижня межа осі y; обчислюється з даних, якщо не задана.',
            yMax: 'Верхня межа осі y; обчислюється з даних, якщо не задана.',
            maxYStep:
              'Найбільший крок між поділками осі y; для ширшого діапазону додаються поділки, а не зростає крок.',
            height: 'Висота області побудови в пікселях; ширина заповнює контейнер.',
            size: 'Візуальний розмір тексту осі, легенди та підказки.',
            animation:
              'Анімація появи, що повторюється за кожної зміни даних: промальовування кожної лінії, розкриття зліва направо, плавна поява, підйом від базової лінії або без анімації.',
            animationDuration: 'Тривалість анімації появи в мілісекундах.',
            formatValue:
              'Форматує значення на осі, у підказці та в таблиці даних; за замовчуванням групуються згідно з активною локаллю.',
            pointClick:
              'Спрацьовує, коли на точку клацають або вибирають її клавішею Enter чи пробілом.',
            activePointChange:
              'Спрацьовує, коли виділена точка змінюється вказівником або з клавіатури, зі значенням null після зняття виділення.',
            visibleRangeChange:
              'Спрацьовує з початком і кінцем видимого діапазону x під час кожного прокручування графіка з вікном. Також спрацьовує під час масштабування вікна.',
            referenceLines:
              'Пунктирні лінії впоперек області побудови на заданих значеннях, як-от мети чи середнього, кожна з необов’язковими підписом і кольором; вісь y розширюється, щоб їх умістити, якщо тільки yMin або yMax їх не відтинають.',
          },
          'pie-chart': {
            ariaLabelledby:
              'Ідентифікатори елементів, текст яких називає компонент, наприклад заголовка, використовуються замість ariaLabel.',
            data: 'Сегменти, що малюються за годинниковою стрілкою від позначки дванадцятої години, кожен з підписом, значенням і необов’язковим кольором.',
            variant: 'Суцільне коло або кільце з порожнім центром.',
            showLegend: 'Показує під діаграмою легенду всіх сегментів.',
            showPercentages:
              'Додає до запису легенди кожного сегмента його частку від загальної суми.',
            height:
              'Найбільший діаметр діаграми в пікселях; вона зменшується, щоб поміститися у вужчий контейнер.',
            size: 'Візуальний розмір тексту легенди та підказки.',
            animation:
              'Анімація появи, що повторюється за кожної зміни даних: розгортання за годинниковою стрілкою, зростання з центру, плавна поява або без анімації.',
            animationDuration: 'Тривалість анімації появи в мілісекундах.',
            formatValue:
              'Форматує значення в підказці та в таблиці даних; за замовчуванням групуються згідно з активною локаллю.',
            sliceClick:
              'Спрацьовує, коли на сегмент клацають або вибирають його клавішею Enter чи пробілом.',
            activeSliceChange:
              'Спрацьовує, коли виділений сегмент змінюється вказівником або з клавіатури, зі значенням null після зняття виділення.',
            showTotal: 'Показує суму всіх сегментів у центрі кільця.',
            totalLabel:
              'Підпис під підсумком у центрі кільця; типово локалізоване «Разом».',
          },
          sparkline: {
            ariaLabelledby:
              'Ідентифікатори елементів, текст яких називає компонент, наприклад заголовка, використовуються замість ariaLabel.',
            data: 'Значення для побудови, від найдавніших; null залишає розрив.',
            variant:
              'Малює значення лінією, лінією над зафарбованою областю або стовпцями.',
            curve:
              'Як лінія чи область вигинається між значеннями: прямо, плавно чи сходинками.',
            markers:
              'Виділені значення: останнє, останнє разом із найбільшим і найменшим, усі значення або жодне. Лінія чи область позначає їх крапкою; у стовпців решта приглушується.',
            color: 'Будь-який колір CSS; типово перший колір палітри діаграм.',
            startAtZero:
              'Починає шкалу лінії чи області з нуля, щоб висота показувала справжню величину кожного значення, а не великий план їхніх коливань. Стовпці завжди починаються з нуля.',
            showTooltip:
              'Показує значення під вказівником у спливній підказці, під час наведення або поки палець ковзає графіком.',
            height: 'Висота в пікселях; ширина заповнює контейнер.',
            animation:
              'Анімація появи, що повторюється за кожної зміни даних: промальовування лінії або зростання стовпців, плавна поява або без анімації.',
            animationDuration: 'Тривалість анімації появи в мілісекундах.',
            formatValue:
              'Форматує значення в підказці та ті, що зачитуються допоміжним технологіям; типово з групуванням розрядів за активною мовою.',
          },
          stat: {
            label: 'Назва показника, виводиться над ним.',
            value: 'Показник за поточний період.',
            previousValue:
              'Показник за попередній період; зміна відносно нього виводиться під значенням.',
            changeFormat:
              'Виводить зміну як частку попереднього значення або як різницю; зміна від нуля завжди виводиться як різниця.',
            invertTone:
              'Вважає зростання поганим, а зниження добрим, як для витрат, міняючи місцями позитивний і негативний тон.',
            caption: 'Текст після зміни, наприклад «до минулого місяця».',
            sparkline:
              'Значення спарклайна під показником, від найдавніших; null залишає розрив.',
            sparklineVariant:
              'Малює спарклайн лінією, лінією над зафарбованою областю або стовпцями.',
            variant:
              'Плитка з рамкою, легка заливка або без підкладки, щоб розмістити всередині картки.',
            size: 'Візуальний розмір тексту, відступів і спарклайна.',
            formatValue:
              'Форматує значення, абсолютну зміну та значення спарклайна; за замовчуванням із групуванням для активної мови.',
          },
          gauge: {
            ariaLabelledby:
              'Ідентифікатори елементів, текст яких називає компонент, наприклад заголовка, використовуються замість ariaLabel.',
            value:
              'Значення для показу; значення поза шкалою заповнює дугу до ближчого кінця.',
            min: 'Початок шкали, на лівому кінці дуги.',
            max: 'Кінець шкали, на правому кінці дуги.',
            bands:
              'Ділянки шкали, намальовані кільцем навколо дуги, кожна з початком, кінцем і необовʼязковими підписом і кольором; значення на межі двох діапазонів належить до наступного.',
            caption:
              'Текст під значенням; за замовчуванням підпис діапазону, у який потрапляє значення.',
            color:
              'Будь-який колір CSS для дуги; за замовчуванням колір діапазону, у який потрапляє значення, або перший колір палітри діаграм.',
            showLimits: 'Виводить мінімум і максимум під кінцями дуги.',
            width:
              'Найбільша ширина індикатора в пікселях; у вужчому контейнері він стискається.',
            size: 'Візуальний розмір пояснення та підписів меж.',
            animation:
              'Анімація появи, що повторюється при кожній зміні налаштувань анімації: заповнити дугу до значення, плавно проявитися або без анімації. Обидві також плавно переводять дугу до кожного нового значення.',
            animationDuration:
              'Тривалість анімації появи та переходу до нового значення в мілісекундах.',
            formatValue:
              'Форматує значення, межі та значення, що зачитуються; за замовчуванням із групуванням для активної мови.',
          },
          timeline: {
            items: 'Події для відображення, за порядком.',
            orientation: 'Напрямок, у якому йде часова шкала.',
            align:
              'Розташування вмісту відносно лінії; alternate застосовується лише до вертикальних шкал.',
            size: 'Візуальний розмір часової шкали.',
          },
          toast: {
            size: 'Візуальний розмір, застосований до кожного тоста в стеку.',
            position: 'Кут або край вікна перегляду, до якого прикріплено стек тостів.',
            dismissible: 'Показує кнопку закриття на кожному тості.',
            'ToastService.show':
              'Показує тост і повертає його id. Його повідомлення та заголовок приймають звичайний рядок або сегменти з акцентом. Дія додає кнопку, яка також закриває тост.',
            'ToastService.success': 'Показує тост про успіх і повертає його id.',
            'ToastService.error': 'Показує тост про помилку і повертає його id.',
            'ToastService.warning': 'Показує тост із попередженням і повертає його id.',
            'ToastService.info': 'Показує інформаційний тост і повертає його id.',
            'ToastService.dismiss': 'Видаляє тост із вказаним id, якщо він ще показаний.',
            'ToastService.clear': 'Видаляє всі показані наразі тости.',
            'ToastService.pause':
              'Призупиняє всі відліки автоматичного закриття, зберігаючи час, що лишився кожному тосту.',
            'ToastService.resume': 'Відновлює відліки, призупинені pause.',
          },
          input: {
            ariaLabelledby:
              'Ідентифікатори елементів, текст яких називає поле, наприклад підпису поза компонентом, передаються в нативний атрибут aria-labelledby.',
            changed: 'Спрацьовує з новим значенням щоразу, коли воно змінюється.',
            spellcheck:
              'Значення нативного атрибута spellcheck, а якщо не задано, діє типова поведінка браузера.',
            keepIcon:
              'Зберігає провідну піктограму видимою, поки поле має значення; при false піктограма зʼявляється лише разом із плейсхолдером.',
            role: 'Роль ARIA, застосована до нативного поля, наприклад combobox для typeahead.',
            ariaExpanded:
              'Стан розгортання керованого спливаючого списку, передається як aria-expanded.',
            ariaControls:
              'id спливаючого елемента, яким керує поле, передається як aria-controls.',
            ariaActivedescendant:
              'id активного пункту в керованому спливаючому списку, передається як aria-activedescendant.',
            ariaAutocomplete:
              'Підказка поведінки автозаповнення, передається як aria-autocomplete.',
            labelIcon:
              "Необов'язковий компонент значка, що відображається перед текстом підпису.",
            label: 'Текстова мітка, що рендериться над полем.',
            type: 'Нативний тип input (password додає вбудований перемикач показати/приховати).',
            placeholder: 'Заповнювач, що показується, поки поле порожнє.',
            typedPlaceholder:
              'Підказки, що друкуються в порожньому полі по одному символу з блимаючим курсором і по колу змінюють одна одну; за зменшеного руху вони змінюються повністю. Замінює placeholder, поки заданий.',
            size: 'Візуальний розмір поля.',
            hint: 'Допоміжний текст під полем, прихований, поки показується помилка.',
            errorMsg:
              'Повідомлення про помилку під полем, що замінює підказку та позначає поле недійсним.',
            disabled: 'Вимикає поле.',
            readonly: 'Рендерить поле лише для читання.',
            required: 'Позначає поле як обов’язкове.',
            optional:
              'Додає після мітки приглушену позначку «(необов’язково)», якщо не задано також required.',
            autocomplete: 'Значення для нативного атрибута autocomplete.',
            list: 'id <datalist>, що пов’язується для нативних пропозицій.',
            autofocus: 'Фокусує поле один раз, після його першого рендеру.',
            showPasswordToggle: 'Показує перемикач розкриття для полів пароля.',
            clearable: 'Показує кнопку очищення, поки поле має значення.',
            id: 'id, що застосовується до нативного input і label for, генерується автоматично, якщо пропущено.',
            value: 'Поточне значення поля, двостороннє прив’язування через [(value)].',
            blurred: 'Спрацьовує, коли поле втрачає фокус.',
            focused: 'Спрацьовує, коли поле отримує фокус.',
            clear: 'Очищає поточне значення та повертає фокус на поле.',
            focus: 'Переміщує фокус клавіатури на нативне поле, що лежить в основі.',
            togglePasswordVisibility:
              'Перемикає стан розкриття пароля для полів type="password".',
            icon: 'Провідний компонент іконки, що рендериться перед текстом.',
            maxLength: 'Максимальна кількість символів, яку приймає поле введення.',
            minLength:
              'Мінімальна кількість символів, передається як нативний атрибут minlength.',
          },
          'number-input': {
            allowNegative:
              'Чи дозволені від’ємні значення; при false нижня межа дорівнює 0.',
            ariaLabelledby:
              'Ідентифікатори елементів, текст яких називає поле, наприклад підпису поза компонентом, передаються в нативний атрибут aria-labelledby.',
            labelIcon:
              "Необов'язковий компонент значка, що відображається перед текстом підпису.",
            label: 'Текстова мітка, що рендериться над полем.',
            placeholder: 'Заповнювач, що показується, поки поле порожнє.',
            size: 'Візуальний розмір поля.',
            hint: 'Допоміжний текст під полем, прихований, поки показується помилка.',
            errorMsg:
              'Повідомлення про помилку під полем, що замінює підказку та позначає поле недійсним.',
            disabled: 'Вимикає поле.',
            readonly: 'Рендерить поле лише для читання.',
            required: 'Позначає поле як обов’язкове.',
            optional:
              'Додає після мітки приглушену позначку «(необов’язково)», якщо не задано також required.',
            min: 'Мінімальне значення; введені значення обмежуються ним при втраті фокуса.',
            max: 'Максимальне значення; введені значення обмежуються ним при втраті фокуса.',
            step: 'Величина, яку кожен крок стрілками додає або віднімає.',
            decimals:
              'Фіксована кількість знаків після коми, наприклад 2 для 4.50; введені значення округлюються до неї при втраті фокуса.',
            maxDigits:
              'Обмежує кількість символів, які приймає поле, та його ширину; шість символів, якщо не задано.',
            id: 'id, що застосовується до нативного input і label for, генерується автоматично, якщо пропущено.',
            value:
              'Поточне значення поля; null, коли порожнє, двостороннє прив’язування через [(value)].',
            changed: 'Спрацьовує з новим значенням щоразу, коли воно змінюється.',
            focused: 'Спрацьовує, коли поле отримує фокус.',
            blurred: 'Спрацьовує, коли поле втрачає фокус.',
            focus: 'Переміщує фокус клавіатури на нативне поле, що лежить в основі.',
          },
          accordion: {
            size: 'Візуальний розмір акордеона; кожен елемент успадковує його.',
            multi: 'Дозволяє кільком елементам залишатися розгорнутими одночасно.',
            headingLevel:
              'Рівень заголовка (1-6), що застосовується до заголовка кожного елемента, щоб акордеон вписувався в структуру сторінки.',
            highlightExpanded:
              'Підфарбовує заголовок відкритого елемента й показує його підпис, значок і стрілку в кольорі бренду, щоб він вирізнявся серед закритих.',
            expandedValues:
              'Значення розгорнутих елементів, двостороннє прив’язування через [(expandedValues)]; задане значення відкриває елементи від самого початку. Без multi відкритим лишається тільки перший у порядку документа.',
          },
          alert: {
            dismissible:
              'Показує кнопку закриття, що дозволяє користувачу закрити сповіщення.',
            variant:
              'Семантична кольорова схема, що керує іконкою та палітрою сповіщення.',
            visible:
              'Чи показано сповіщення, двостороннє прив’язування через [(visible)].',
            dismissed:
              'Спрацьовує, коли користувач закриває сповіщення через його кнопку закриття.',
            dismiss: 'Приховує сповіщення та видає подію dismissed.',
            size: 'Масштабує текст, іконку та проміжок разом.',
            icon: 'Перевизначає стандартну статусну іконку варіанта будь-яким компонентом іконки.',
            live: 'Як допоміжні технології оголошують сповіщення: auto перериває для error і warning та чекає своєї черги для решти, assertive або polite застосовує один із цих режимів до будь-якого варіанта, а off нічого не оголошує, для статичного тексту сторінки.',
          },
          avatar: {
            src: 'URL зображення для відображення; повертається до ініціалів, потім до загальної іконки користувача.',
            alt: 'Альтернативний текст для зображення аватара.',
            initials: 'Ініціали, що показуються, коли джерело зображення не надано.',
            size: 'Передустановка діаметра для аватара.',
            shape: 'Контур аватара: круглий або заокруглений квадрат.',
          },
          badge: {
            variant: 'Семантична кольорова схема бейджа.',
            size: 'Візуальний розмір бейджа.',
            shape:
              'Зовнішня форма бейджа (pill облягає вміст, pin рендериться як коло для одиночних символів).',
            uppercase: 'Відображає вміст повністю великими літерами.',
          },
          button: {
            variant: 'Візуальний стиль кнопки, що визначає її колір і акцент.',
            size: 'Візуальний розмір кнопки.',
            type: 'Нативний атрибут type, що застосовується до елемента button, який лежить в основі.',
            disabled: 'Вимикає кнопку та пригнічує події кліку.',
            loading: 'Замінює мітку на спінер, зберігаючи відрендерену ширину.',
            fullWidth: 'Розтягує кнопку, щоб заповнити ширину свого контейнера.',
            align:
              'Вирівнює вміст усередині кнопки, ширшої за нього, наприклад розтягнутої на всю ширину. Початок і кінець слідують напрямку тексту.',
            uppercase: 'Відображає мітку повністю великими літерами.',
            ariaLabel: 'Доступна мітка для кнопки, коли її вміст недостатньо описовий.',
            ariaCurrent:
              'Значення для нативного атрибута aria-current, що позначає кнопку як поточний елемент у наборі.',
            clicked:
              'Спрацьовує, коли кнопку активовано, пригнічено у вимкненому стані або під час завантаження.',
            icon: 'Необов’язковий компонент іконки, що рендериться ліворуч від мітки.',
            ariaLabelledby:
              'Ідентифікатори елементів, текст яких називає кнопку, передаються в нативний атрибут aria-labelledby.',
            ariaDescribedby:
              'Ідентифікатори елементів, що описують кнопку, наприклад підказки, передаються в нативний атрибут aria-describedby.',
            ariaExpanded:
              'Чи відкритий вміст, який кнопка показує та приховує, передається в нативний атрибут aria-expanded.',
            ariaControls:
              'Id елемента, який кнопка показує, приховує або іншим чином контролює, передається в нативний атрибут aria-controls.',
            focus: 'Переміщує фокус клавіатури на нативну кнопку, що лежить в основі.',
          },
          'button-link': {
            variant: 'Візуальний стиль посилання, що визначає його колір і акцент.',
            size: 'Візуальний розмір посилання.',
            disabled:
              'Позначає посилання недоступним через aria-disabled, прибирає його з порядку табуляції та блокує перехід.',
            fullWidth: 'Розтягує посилання, щоб заповнити ширину свого контейнера.',
            align:
              'Вирівнює вміст усередині посилання, ширшого за нього, наприклад розтягнутого на всю ширину. Початок і кінець слідують напрямку тексту.',
            uppercase: 'Відображає мітку повністю великими літерами.',
            icon: 'Необов’язковий компонент іконки, що рендериться перед міткою.',
          },
          card: {
            variant: 'Візуальний стиль поверхні картки.',
            padding: 'Передустановка внутрішнього відступу для області вмісту картки.',
            headerAlign: 'Горизонтальне вирівнювання вмісту заголовка.',
            fullWidth: 'Розтягує картку, щоб заповнити доступну ширину.',
            headerDivider: 'Показує роздільник між заголовком і тілом.',
          },
          checkbox: {
            ariaLabelledby:
              'Ідентифікатори елементів, текст яких називає поле, наприклад підпису поза компонентом, передаються в нативний атрибут aria-labelledby.',
            truncate: 'Обрізає надто довгий підпис і показує повний текст у підказці.',
            ariaLabel: 'Доступне ім’я для прапорця, коли не рендериться видима мітка.',
            checked:
              'Поточний стан позначки, двостороннє прив’язування через [(checked)].',
            count: 'Додаткове значення, що показується приглушеним одразу після мітки.',
            disabled: 'Вимикає прапорець.',
            readonly:
              'Залишає елемент керування фокусованим і озвучуваним, але блокує зміни, на відміну від disabled.',
            errorMsg:
              'Повідомлення про помилку під полем, що замінює підказку та позначає поле недійсним.',
            hint: 'Допоміжний текст під полем, прихований, поки показується помилка.',
            id: 'id, що застосовується до нативного input і label for, генерується автоматично, якщо пропущено.',
            indeterminate: 'Рендерить прапорець у візуально невизначеному стані.',
            label: 'Текстова мітка, що рендериться поряд із прапорцем.',
            required: 'Позначає прапорець як обов’язковий.',
            size: 'Візуальний розмір прапорця.',
            changed:
              'Спрацьовує з новим станом позначки щоразу, коли користувач перемикає прапорець.',
          },
          'code-input': {
            changed: 'Спрацьовує з новим значенням щоразу, коли воно змінюється.',
            disabled: 'Вимикає кожну комірку цифри.',
            errorMsg:
              'Повідомлення про помилку під полем, що замінює підказку та позначає поле недійсним.',
            hint: 'Допоміжний текст під полем, прихований, поки показується помилка.',
            id: 'id, що застосовується до комірок цифр і label for, генерується автоматично, якщо пропущено.',
            labelIcon:
              "Необов'язковий компонент значка, що відображається перед текстом підпису.",
            label: 'Текстова мітка, що рендериться над полем.',
            ariaLabelledby:
              'Ідентифікатори елементів, текст яких називає поле, наприклад підпису поза компонентом, передаються в нативний атрибут aria-labelledby.',
            length: 'Кількість комірок цифр, з яких складається код.',
            placeholder: 'Текст заповнювача, розподілений по одному символу на комірку.',
            readonly: 'Рендерить поле лише для читання.',
            required: 'Позначає поле як обов’язкове.',
            optional:
              'Додає після мітки приглушену позначку «(необов’язково)», якщо не задано також required.',
            size: 'Візуальний розмір кожної комірки цифри.',
            value: 'Поточне значення коду, двостороннє прив’язування через [(value)].',
            completed: 'Спрацьовує з повним кодом, щойно введено кожну цифру.',
            focus:
              'Переміщує фокус клавіатури на наступну порожню цифру (або останню, коли заповнено).',
            allowAllChars:
              'Дозволяє будь-який символ без пробілів; коли вимкнено, приймаються лише цифри.',
          },
          'color-picker': {
            compact:
              'Показує тригер як простий зразок кольору, без значення та кнопки очищення.',
            ariaLabelledby:
              'Ідентифікатори елементів, текст яких називає поле, наприклад підпису поза компонентом, передаються в нативний атрибут aria-labelledby.',
            disabled: 'Вимикає поле.',
            errorMsg:
              'Повідомлення про помилку під полем, що замінює підказку та позначає поле недійсним.',
            format: 'Формат виводу видаваного значення кольору (hex, rgb або hsl).',
            hint: 'Допоміжний текст під полем, прихований, поки показується помилка.',
            id: 'id, що застосовується до тригера і label for, генерується автоматично, якщо пропущено.',
            labelIcon:
              "Необов'язковий компонент значка, що відображається перед текстом підпису.",
            label: 'Текстова мітка, що рендериться над полем.',
            placeholder: 'Заповнювач, що показується на тригері, поки колір не обрано.',
            presets:
              'Передустановлені зразки внизу поповера; передайте порожній масив, щоб приховати їх.',
            readonly: 'Рендерить поле лише для читання, не даючи поповеру відкритися.',
            required: 'Позначає поле як обов’язкове.',
            optional:
              'Додає після мітки приглушену позначку «(необов’язково)», якщо не задано також required.',
            showAlpha:
              'Показує повзунок прозорості та включає прозорість у видаване значення.',
            clearable: 'Чи показувати кнопку очищення, коли задано значення.',
            size: 'Візуальний розмір тригера вибору.',
            value: 'Поточний рядок кольору, двостороннє прив’язування через [(value)].',
            changed: 'Спрацьовує з новим рядком кольору щоразу, коли змінюється вибір.',
            cycleInputMode:
              'Перемикає рядок вводу поповера між hex-рядком і RGB-каналами.',
            hasEyeDropper: 'Повертає, чи підтримує браузер API EyeDropper.',
            onHexInput:
              'Застосовує введений hex-текст до поточного кольору, поки користувач його редагує.',
            onPopoverCloseRequested:
              'Закриває поповер, коли користувач клацає поза вибором.',
          },
          'copy-button': {
            ariaLabel:
              'Доступне ім’я кнопки, повертається до перекладу активної мови, якщо не встановлено.',
            size: 'Візуальний розмір кнопки.',
            value: 'Текст, що записується в буфер обміну після натискання кнопки.',
          },
          divider: {
            label:
              'Необов’язкова центрована мітка, що рендериться в межах лінії роздільника.',
            orientation: 'Орієнтація, у якій пролягає лінія роздільника.',
            thick: 'Рендерить товщу лінію.',
          },
          'eagami-wordmark': {
            variant:
              'Варіант вмісту: default це чистий вордмарк, byline додає рядок «дизайн від», tagline додає слоган.',
            layout: 'Розташовує вордмарк у стос по рядках або вбудовано в один рядок.',
            size: 'Розмір шрифту тексту бренду в px або inherit, щоб збігатися з навколишнім текстом; решта вордмарка масштабується від нього.',
            linked:
              'Показує вордмарк як посилання на eagami.com; вимкніть, щоб вбудувати його у власне посилання або статичний контекст.',
          },
          'empty-state': {
            title: 'Текст заголовка, що показується над описом.',
            description: 'Допоміжний текст, що показується під заголовком.',
            size: 'Візуальний розмір блока порожнього стану.',
            headingLevel:
              'Рівень заголовка, що використовується для заголовка, аби він вписувався в навколишню структуру документа.',
            bordered: 'Рендерить пунктирну рамку навколо блока.',
            icon: 'Необов’язковий компонент іконки, що рендериться в медіаобласті над заголовком.',
          },
          paginator: {
            groupThousands: 'Групує тисячі комами в діапазоні та номерах сторінок.',
            size: 'Візуальний розмір пагінатора та його елементів керування.',
            align:
              'Горизонтальне вирівнювання елементів керування пагінатора в межах їхнього контейнера.',
            disabled: 'Вимикає всі елементи керування пагінатора.',
            page: 'Поточний номер сторінки, двостороннє прив’язування через [(page)].',
            pageSize:
              'Кількість елементів, що показуються на сторінці, двостороннє прив’язування через [(pageSize)].',
            pageSizeOptions:
              'Доступні для вибору розміри сторінок, пропоновані у виборі розміру сторінки.',
            showPageSizeSelector: 'Показує елемент керування вибору розміру сторінки.',
            showRangeLabel: 'Показує мітку, що описує видимий діапазон елементів.',
            totalItems:
              'Загальна кількість елементів, що використовується для обчислення кількості сторінок.',
            changed:
              'Спрацьовує, коли користувач змінює або поточну сторінку, або розмір сторінки.',
            goToPage:
              'Переходить на задану сторінку, обмежену в межах дійсного діапазону.',
            nextPage: 'Переходить на наступну сторінку, якщо така існує.',
            prevPage: 'Переходить на попередню сторінку, якщо така існує.',
            showAllOption:
              'Пропонує після варіантів розмір сторінки «Усі», передаючи при виборі PAGE_SIZE_ALL як розмір сторінки.',
            pageSizeLabel:
              'Що рахує вибір розміру сторінки: локалізований підпис «Рядків», «Елементів», «Результатів», «Товарів», «Записів», «Позицій», «Дописів», «Статей» або «Місяців» на сторінці.',
          },
          'progress-bar': {
            variant: 'Кольоровий варіант смуги.',
            size: 'Візуальна товщина смуги.',
            value: 'Поточне значення прогресу.',
            max: 'Значення, при якому смуга заповнена.',
            buffer:
              'Буферизована позиція попереду значення, показана блідішим відтінком кольору заливки.',
            showPercentage: 'Показує поточний відсоток поряд зі смугою.',
            indeterminate:
              'Рендерить циклічну анімацію для прогресу невідомої тривалості.',
            label: 'Текстова мітка, що рендериться над смугою.',
          },
          radio: {
            disabled: 'Вимикає цей варіант.',
            id: 'id, що застосовується до нативного radio input і label for, генерується автоматично, якщо пропущено.',
            label: 'Текстова мітка, що рендериться поряд із радіокнопкою.',
            value:
              'Значення, яке цей варіант передає своїй батьківській групі при виборі.',
          },
          'range-slider': {
            ariaLabelHigh:
              'Доступна мітка для верхнього (кінцевого) повзунка, повертається до мітки поля, якщо пропущено.',
            ariaLabelledby:
              'Ідентифікатори елементів, текст яких називає поле, наприклад підпису поза компонентом, передаються в нативний атрибут aria-labelledby.',
            ariaLabelLow:
              'Доступна мітка для нижнього (початкового) повзунка, повертається до мітки поля, якщо пропущено.',
            disabled: 'Вимикає повзунок.',
            readonly:
              'Залишає елемент керування фокусованим і озвучуваним, але блокує зміни, на відміну від disabled.',
            errorMsg:
              'Повідомлення про помилку під повзунком, що замінює підказку та позначає поле недійсним.',
            formatValue:
              'Форматувальник, що застосовується до кожного значення перед його відображенням.',
            hint: 'Допоміжний текст під повзунком, прихований, поки показується помилка.',
            id: 'id, що застосовується до повзунка, генерується автоматично, якщо пропущено.',
            labelIcon:
              "Необов'язковий компонент значка, що відображається перед текстом підпису.",
            label: 'Текстова мітка, що рендериться над повзунком.',
            max: 'Найвище значення, якого може досягти будь-який повзунок.',
            min: 'Найнижче значення, якого може досягти будь-який повзунок.',
            required: 'Позначає поле як обов’язкове.',
            optional:
              'Додає після мітки приглушену позначку «(необов’язково)», якщо не задано також required.',
            showMinMaxLabels: 'Показує межі мін і макс на кінцях доріжки.',
            showValue: 'Показує поточні нижнє та верхнє значення поряд із повзунком.',
            size: 'Візуальний розмір доріжки та повзунків.',
            step: 'Крок збільшення, до якого прив’язується кожен повзунок під час руху.',
            value:
              'Поточний кортеж діапазону [low, high], двостороннє прив’язування через [(value)].',
            changed:
              'Спрацьовує з новим кортежем [low, high] щоразу, коли рухається будь-який повзунок.',
            commitThumb:
              'Прив’язує повзунок до найближчого кроку, обмежує його межами та обмежує протилежним повзунком.',
            groupThousands:
              'Групує відображувані значення розділювачами тисяч, ігнорується, коли надано власне formatValue.',
            formatDisplay:
              'Форматує значення для відображення, застосовуючи групування тисяч, якщо не встановлено власну функцію formatValue.',
          },
          rating: {
            allowHalf:
              'Дозволяє гранулярність півзірки, дозволяючи значенню рухатися кроками по 0,5.',
            changed: 'Спрацьовує з новим значенням щоразу, коли воно змінюється.',
            clearable: 'Клік по поточному значенню скидає оцінку назад до 0.',
            disabled: 'Вимикає оцінювання.',
            errorMsg:
              'Повідомлення про помилку під оцінюванням, що замінює підказку та позначає його недійсним.',
            halfIcon:
              'Клас самостійного компонента, що рендериться для половинних позицій, коли allowHalf увімкнено.',
            hint: 'Допоміжний текст під оцінюванням, прихований, поки показується помилка.',
            icon: 'Клас самостійного компонента, що рендериться для порожніх і повних позицій.',
            id: 'id, що застосовується до оцінювання та його мітки, генерується автоматично, якщо пропущено.',
            labelIcon:
              "Необов'язковий компонент значка, що відображається перед текстом підпису.",
            label: 'Текстова мітка, що рендериться над оцінюванням.',
            ariaLabelledby:
              'Ідентифікатори елементів, текст яких називає поле, наприклад підпису поза компонентом, передаються в нативний атрибут aria-labelledby.',
            max: 'Найвище значення оцінки та кількість відрендерених зірок.',
            min: 'Найнижче значення оцінки, яке користувач може обрати.',
            readonly:
              'Рендерить оцінювання лише для відображення, ігноруючи кліки та ввід з клавіатури.',
            required: 'Позначає оцінювання як обов’язкове.',
            optional:
              'Додає після мітки приглушену позначку «(необов’язково)», якщо не задано також required.',
            size: 'Візуальний розмір оцінювання.',
            value: 'Поточне значення оцінки, двостороннє прив’язування через [(value)].',
            hoverChanged:
              'Спрацьовує з попередньо переглянутим значенням під час наведення та з null, коли курсор залишає елемент.',
            iconForState:
              'Повертає клас компонента для інстанціювання для заданого стану зірки.',
            stateFor:
              'Визначає стан рендеру (порожній, половинний або повний) для позиції зірки.',
          },
          skeleton: {
            animated:
              'Програє пульсуючу анімацію мерехтіння, автоматично пригнічену, коли користувач надає перевагу зменшеному руху.',
            height:
              'Явна CSS-висота, що застосовується до заповнювача, зі стандартним поверненням до власного розміру форми, якщо пропущено.',
            variant:
              'Передустановка форми заповнювача: текстовий рядок, коло або прямокутник.',
            width:
              'Явна CSS-ширина, що застосовується до заповнювача, зі стандартним поверненням до власного розміру форми, якщо пропущено.',
          },
          slider: {
            ariaLabel:
              'Доступна мітка, що застосовується, коли не рендериться видима мітка.',
            ariaLabelledby:
              'Ідентифікатори елементів, текст яких називає поле, наприклад підпису поза компонентом, передаються в нативний атрибут aria-labelledby.',
            disabled: 'Вимикає повзунок.',
            readonly:
              'Залишає елемент керування фокусованим і озвучуваним, але блокує зміни, на відміну від disabled.',
            errorMsg:
              'Повідомлення про помилку під повзунком, що замінює підказку та позначає поле недійсним.',
            formatValue:
              'Форматувальник, що перетворює числове значення на відображуваний текст.',
            hint: 'Допоміжний текст під повзунком, прихований, поки показується помилка.',
            labelIcon:
              "Необов'язковий компонент значка, що відображається перед текстом підпису.",
            id: 'id, що застосовується до повзунка та його мітки, генерується автоматично, якщо пропущено.',
            label: 'Текстова мітка, що рендериться над повзунком.',
            max: 'Найвище значення, якого може досягти повзунок.',
            min: 'Найнижче значення, якого може досягти повзунок.',
            required: 'Позначає повзунок як обов’язковий.',
            optional:
              'Додає після мітки приглушену позначку «(необов’язково)», якщо не задано також required.',
            showMinMaxLabels: 'Показує межі мін і макс під доріжкою.',
            snapValues:
              'Значення, до яких повзунок примагнічується під час перетягування; кожне позначене рискою на шкалі.',
            showValue: 'Показує поточне значення поряд із міткою.',
            size: 'Візуальний розмір доріжки та повзунка слайдера.',
            step: 'Крок збільшення, до якого прив’язується значення під час руху повзунка.',
            value:
              'Поточне значення повзунка, двостороннє прив’язування через [(value)].',
            changed:
              'Спрацьовує з новим прив’язаним значенням щоразу, коли рухається повзунок.',
            groupThousands:
              'Групує відображувані значення розділювачами тисяч, ігнорується, коли надано власне formatValue.',
            formatDisplay:
              'Форматує значення для відображення, застосовуючи групування тисяч, якщо не встановлено власну функцію formatValue.',
          },
          spinner: {
            label:
              'Доступна мітка, що оголошується допоміжним технологіям, повертається до перекладу активної мови, якщо не встановлено. Порожній рядок показує лише коло.',
            size: 'Візуальний розмір спінера.',
          },
          switch: {
            ariaLabel: 'Доступна мітка для перемикача, коли не рендериться видима мітка.',
            ariaLabelledby:
              'Ідентифікатори елементів, текст яких називає поле, наприклад підпису поза компонентом, передаються в нативний атрибут aria-labelledby.',
            checked:
              'Поточний стан увімкнено/вимкнено, двостороннє прив’язування через [(checked)].',
            disabled: 'Вимикає перемикач і блокує перемикання.',
            readonly:
              'Залишає елемент керування фокусованим і озвучуваним, але блокує зміни, на відміну від disabled.',
            errorMsg:
              'Повідомлення про помилку під перемикачем, що замінює підказку та позначає поле недійсним.',
            hint: 'Допоміжний текст під перемикачем, прихований, поки показується помилка.',
            id: 'id, що застосовується до прапорця, який лежить в основі, і label for, генерується автоматично, якщо пропущено.',
            label: 'Текстова мітка, що рендериться поряд із перемикачем.',
            required: 'Позначає перемикач як обов’язковий.',
            size: 'Візуальний розмір перемикача.',
            variant:
              'Статусний тон доріжки: тонована у вимкненому стані й суцільна в увімкненому.',
            onIcon:
              'Необов’язковий компонент іконки, що малюється в повзунку, поки перемикач увімкнено.',
            offIcon:
              'Необов’язковий компонент іконки, що малюється в повзунку, поки перемикач вимкнено.',
            changed:
              'Спрацьовує з новим станом позначки щоразу, коли користувач перемикає перемикач.',
          },
          tag: {
            color:
              'Колір заливки: фарбує тег замість варіанта. Сам по собі має бути шістнадцятковим значенням, за яким тег добирає читабельніший колір тексту; разом з ink приймає будь-який колір CSS, наприклад залежний від теми var(--my-token).',
            ink: 'Колір тексту як будь-який колір CSS, що замінює колір, який тег дібрав би для color. З ним color може бути значенням, яке тег не вміє виміряти, а за контраст між ними відповідає сторона, що викликає.',
            variant: 'Семантична кольорова схема тега.',
            size: 'Візуальний розмір тега.',
            icon: "Необов'язковий компонент значка, що відображається перед текстом підпису.",
            maxWidth:
              'Максимальна ширина тегу у вигляді довжини CSS; довший підпис обрізається. Також задається через --ea-tag-max-width.',
            tooltip:
              'Де підпис, обрізаний maxWidth, показує повний текст: над тегом чи під ним, або none, щоб приховати його.',
            removable: 'Рендерить кнопку видалення, що видає removed при активації.',
            disabled: 'Вимикає тег і його кнопку видалення.',
            uppercase: 'Відображає мітку повністю великими літерами.',
            removeLabel:
              'Доступна мітка для кнопки видалення, повертається до активної мови.',
            removeTabbable:
              'Чи є кнопка видалення зупинкою табуляції; задайте false всередині складеного віджета, який сам керує навігацією клавіатурою.',
            removed:
              'Спрацьовує, коли користувач активує кнопку видалення на видаляному тезі.',
          },
          textarea: {
            ariaLabelledby:
              'Ідентифікатори елементів, текст яких називає поле, наприклад підпису поза компонентом, передаються в нативний атрибут aria-labelledby.',
            changed: 'Спрацьовує з новим значенням щоразу, коли воно змінюється.',
            disabled: 'Вимикає поле.',
            errorMsg:
              'Повідомлення про помилку під полем, що замінює підказку та позначає поле недійсним.',
            hint: 'Допоміжний текст під полем, прихований, поки показується помилка.',
            id: 'id, що застосовується до нативного textarea і label for, генерується автоматично, якщо пропущено.',
            labelIcon:
              "Необов'язковий компонент значка, що відображається перед текстом підпису.",
            label: 'Текстова мітка, що рендериться над полем.',
            maxHeight:
              'Стеля для висоти поля у вигляді довжини CSS; поза нею textarea прокручується вертикально, замість того щоб рости.',
            minHeight:
              'Мінімальна висота у вигляді довжини CSS; ніколи не менша за стандартну висоту.',
            maxLength: 'Максимальна кількість символів, яку приймає поле.',
            showCount:
              'Показує під полем кількість введених символів, відносно maxLength, якщо його задано.',
            placeholder: 'Заповнювач, що показується, поки поле порожнє.',
            typedPlaceholder:
              'Підказки, що друкуються в порожньому полі по одному символу з блимаючим курсором і по колу змінюють одна одну; за зменшеного руху вони змінюються повністю. Замінює placeholder, поки заданий.',
            readonly: 'Рендерить поле лише для читання.',
            required: 'Позначає поле як обов’язкове.',
            optional:
              'Додає після мітки приглушену позначку «(необов’язково)», якщо не задано також required.',
            resize: 'Вісь, уздовж якої користувач може змінювати розмір поля.',
            size: 'Візуальний розмір поля.',
            value: 'Поточне значення поля, двостороннє прив’язування через [(value)].',
            blurred: 'Спрацьовує, коли поле втрачає фокус.',
            focused: 'Спрацьовує, коли поле отримує фокус.',
            focus: 'Переміщує фокус клавіатури на нативне textarea, що лежить в основі.',
            getSelection:
              'Повертає виділений діапазон як початкову й кінцеву позиції символів, що зберігаються після втрати полем фокуса.',
            insertText:
              'Замінює виділення переданим текстом, ставить курсор після нього й сповіщає форму так само, як під час введення.',
          },
          'avatar-editor': {
            accept:
              'Прийнятні MIME-типи для вибору файлів, передаються до нативного input.',
            aspectRatio:
              'Ширина, поділена на висоту рамки обрізки: 1 означає квадрат, 1,6 означає 16:10.',
            canvasSize:
              'Ширина полотна обрізки в пікселях; висота визначається aspectRatio.',
            cropState:
              'Початковий стан панорамування/масштабу, що відновлюється при завантаженні вихідного зображення.',
            currentSrc:
              'URL зображення для завантаження в редактор під час ініціалізації.',
            displayWidth:
              'Ширина в пікселях, у якій буде показано експортовану обрізку; редактор попереджає, якщо зображення в рамці вужче й виглядатиме піксельованим.',
            exportQuality:
              'Якість JPEG/WebP, що використовується при експорті обрізаного зображення, між 0 і 1.',
            exportType:
              'MIME-тип експортованого blob зображення (наприклад, image/png або image/jpeg).',
            letterbox:
              'Дозволяє зменшити зображення, доки воно повністю не вміститься в рамку, а решту рамки заповнює кольором --ea-avatar-editor-letterbox.',
            loading: 'Показує накладку-скелет, поки завантажується зовнішній ресурс.',
            maxFileSize:
              'Максимально дозволений розмір файлу в байтах; файли понад цю межу видають errored.',
            maxZoom: 'Максимальний множник масштабу, якого може досягти користувач.',
            minZoom: 'Мінімальний множник масштабу, якого може досягти користувач.',
            shape:
              'Форма маски обрізки, що застосовується до полотна та експортованого зображення.',
            cropped:
              'Спрацьовує, коли користувач експортує обрізку, надаючи як Blob, так і data URL.',
            cropStateChanged:
              'Спрацьовує щоразу, коли користувач панорамує або масштабує зображення, корисно для збереження стану редагування.',
            errored:
              'Спрацьовує з людиночитним повідомленням, коли валідація файлу не вдається.',
            fileSelected:
              'Спрацьовує, коли файл обрано з диска або перетягнуто на редактор.',
            removed:
              'Спрацьовує, коли поточне зображення очищено через елемент керування видалення.',
            captureOriginal:
              'Позначає поточне зображення та стан обрізки як базовий для revertImage.',
            exportCrop:
              'Рендерить поточну обрізку на позаекранне полотно, видає cropped і вирішується з Blob.',
            openFilePicker: 'Відкриває нативний діалог вибору файлів.',
            removeImage:
              'Очищає завантажене зображення та скидає панорамування й масштаб до стандартних.',
            revertImage:
              'Відновлює зображення та стан обрізки, захоплені останнім викликом captureOriginal.',
            setZoom:
              'Встановлює рівень масштабу, обмежений налаштованим діапазоном minZoom і maxZoom.',
            updateImageDarkness:
              'Зчитує видиму область обрізки, щоб визначити, чи зображення темніше за середньо-сіре.',
          },
          'avatar-group': {
            ariaLabelledby:
              'Ідентифікатори елементів, текст яких називає компонент, наприклад заголовка, використовуються замість ariaLabel.',
            max: 'Найбільша кількість показаних аватарів, не менше 1, після якої решта згортаються в аватар «+N»; без значення показуються всі.',
            shape: 'Форма кожного аватара в групі.',
            size: 'Попередньо заданий діаметр кожного аватара в групі.',
          },
          'context-menu-trigger': {
            target:
              'ea-menu або ea-popover, що відкривається як контекстне меню host-елемента; null залишає меню браузера.',
            contextMenuPosition:
              'Де відкривається ціль: pointer відкриває її біля вказівника, а з клавіатури під елементом у фокусі; anchor відкриває її в її позиції відносно host-елемента.',
            contextMenuData:
              'Дані цього хоста, що передаються цілі ea-menu під час відкриття й читаються через її triggerData(), щоб одне меню обслуговувало багато хостів.',
          },
          'menu-trigger': {
            menu: 'Екземпляр ea-menu, яким керує цей тригер.',
          },
          tooltip: {
            tooltipOpen:
              'Програмно показує або приховує підказку для тригера, на який не наводять вказівник і не ставлять фокус; null залишає це наведенню та фокусу.',
            whenClipped: 'Показує підказку, лише поки тригер обрізає власний вміст.',
            flip: 'Переносить підказку на протилежний бік, якщо із запитаного немає місця.',
            maxWidth:
              'Максимальна ширина у вигляді довжини CSS; текст переноситься на цій ширині (нижня межа 50px). Підказка ніколи не виходить за межі вікна перегляду.',
            showDelay:
              'Затримка в мілісекундах перед появою підказки при наведенні або фокусі з клавіатури. Якщо вказівник залишає тригер раніше, підказка не з’являється.',
            dismissDelay:
              'Затримка в мілісекундах перед приховуванням прокручуваної підказки після відведення вказівника, достатня, щоб навести на неї. Підказки, які вміщуються, зникають одразу.',
            eaTooltip:
              'Вміст підказки, що показується при наведенні та фокусі з клавіатури. Приймає звичайний рядок або TemplateRef для стилізованого вмісту.',
            tooltipPosition: 'Розташування підказки відносно її host-елемента.',
          },
          'time-picker': {
            ariaLabelledby:
              'Ідентифікатори елементів, текст яких називає поле, наприклад підпису поза компонентом, передаються в нативний атрибут aria-labelledby.',
            disabled: 'Вимикає вибір.',
            errorMsg:
              'Повідомлення про помилку під полем, що замінює підказку та позначає поле недійсним.',
            format:
              'Формат відображення мітки тригера; значення в даних завжди 24-годинне.',
            hint: 'Допоміжний текст під полем, прихований, поки показується помилка.',
            id: 'id, що застосовується до тригера і label for, генерується автоматично, якщо пропущено.',
            includeSeconds: 'Показує стовпець секунд поряд з годинами та хвилинами.',
            labelIcon:
              "Необов'язковий компонент значка, що відображається перед текстом підпису.",
            label: 'Текстова мітка, що рендериться над полем.',
            minuteStep:
              'Крок збільшення, до якого прив’язується стовпець хвилин при кроці або перетягуванні.',
            placeholder: 'Заповнювач, що показується на тригері, поки час не обрано.',
            readonly: 'Рендерить поле лише для читання, не даючи поповеру відкритися.',
            required: 'Позначає поле як обов’язкове.',
            optional:
              'Додає після мітки приглушену позначку «(необов’язково)», якщо не задано також required.',
            secondStep:
              'Крок збільшення, до якого прив’язується стовпець секунд при кроці або перетягуванні.',
            size: 'Візуальний розмір тригера вибору.',
            value:
              'Поточний рядок часу у форматі HH:MM або HH:MM:SS (24-годинний), двостороннє прив’язування через [(value)], або null, коли не встановлено.',
            changed:
              'Спрацьовує з новим рядком часу щоразу, коли користувач змінює обраний час.',
            onPopoverCloseRequested:
              'Закриває поповер, коли користувач клацає поза вибором.',
            step: 'Крокує заданий стовпець одиниць угору або вниз на один налаштований крок.',
            togglePeriod:
              'Перемикає період AM/PM у 12-годинному режимі, перемикаючи 12-годинне зміщення.',
          },
          autocomplete: {
            ariaLabelledby:
              'Ідентифікатори елементів, текст яких називає поле, наприклад підпису поза компонентом, передаються в нативний атрибут aria-labelledby.',
            clearable: 'Показує кнопку очищення, поки поле має значення.',
            disabled: 'Вимикає поле.',
            emptyMessage:
              'Повідомлення, що показується у списку, коли жоден варіант не відповідає поточному вводу, повертається до перекладу активної мови, якщо пропущено.',
            errorMsg:
              'Повідомлення про помилку під полем, що замінює підказку та позначає поле недійсним.',
            hint: 'Допоміжний текст під полем, прихований, поки показується помилка.',
            id: 'id, що застосовується до нативного input і label for, генерується автоматично, якщо пропущено.',
            labelIcon:
              "Необов'язковий компонент значка, що відображається перед текстом підпису.",
            label: 'Текстова мітка, що рендериться над полем.',
            loading:
              'Показує рядок завантаження замість повідомлення про порожній список, поки завантажуються результати, наприклад під час пошуку на сервері.',
            maxResults:
              'Максимальна кількість варіантів, що показуються у списку пропозицій одночасно.',
            minLength:
              'Мінімальна кількість символів, потрібна перед появою списку пропозицій.',
            maxLength: 'Максимальна кількість символів, яку приймає поле введення.',
            options:
              'Повний список варіантів, доступних для фільтрування та вибору, плоский або розділений на групи.',
            placeholder: 'Заповнювач, що показується, поки поле порожнє.',
            readonly: 'Рендерить поле лише для читання.',
            required: 'Позначає поле як обов’язкове.',
            optional:
              'Додає після мітки приглушену позначку «(необов’язково)», якщо не задано також required.',
            size: 'Візуальний розмір поля.',
            value: 'Поточне значення поля, двостороннє прив’язування через [(value)].',
            blurred: 'Спрацьовує, коли ввід втрачає фокус.',
            changed:
              'Спрацьовує щоразу, коли змінюється текст вводу, зокрема при вільному редагуванні.',
            focused: 'Спрацьовує, коли ввід отримує фокус.',
            selected: 'Спрацьовує, коли користувач обирає варіант зі списку пропозицій.',
            close: 'Закриває список пропозицій, не змінюючи поточного значення.',
            focus: 'Переміщує фокус клавіатури на текстовий ввід, що лежить в основі.',
            selectOption:
              'Програмно обирає заданий варіант, оновлюючи значення та закриваючи список.',
          },
          'command-palette': {
            disabledWhen:
              'Необов’язковий предикат, що вимикає кожен елемент, для якого він повертає true, додатково до власного прапорця disabled елемента.',
            emptyMessage:
              'Повідомлення, що показується, коли пошуковий запит не відповідає жодному елементу, повертається до перекладу активної мови, якщо пропущено.',
            items:
              'Повний список командних елементів, доступних для пошуку та виконання.',
            open: 'Чи відкрито діалог палітри, двостороннє прив’язування через [(open)].',
            placeholder:
              'Заповнювач, що показується всередині поля пошуку, поки воно порожнє.',
            execute:
              'Спрацьовує, коли користувач обирає команду, видаючи обраний елемент.',
            showActiveHighlight:
              'Повертає, чи має активний рядок рендерити своє підсвічене тло для заданого плаского індексу.',
          },
          tabs: {
            ariaLabelledby:
              'Ідентифікатори елементів, текст яких називає компонент, наприклад заголовка, використовуються замість ariaLabel.',
            activeTab:
              'Значення поточно активної вкладки, двостороннє прив’язування через [(activeTab)].',
            size: 'Візуальний розмір вкладок.',
            variant: 'Візуальний стиль панелі вкладок: підкреслення або заповнення.',
            orientation:
              'Розміщує панель вкладок над вмістом (horizontal) або в колонці поруч із ним (vertical).',
            changed:
              'Спрацьовує зі значенням нової активної вкладки щоразу, коли активна вкладка змінюється.',
            selectTab: 'Програмно активує вкладку із заданим значенням.',
          },
          tab: {
            count:
              'Кількість, що показується у позначці після мітки та читається як частина назви вкладки; числа групуються за правилами мови, а текст на кшталт 99+ показується як є.',
            icon: 'Необов’язковий компонент піктограми, що показується перед міткою.',
            disabled: 'Вимикає цю вкладку, не даючи користувачу обрати її.',
            id: 'id, що застосовується до кнопки вкладки та її панелі, генерується автоматично, якщо пропущено.',
            label: 'Текстова мітка, що показується на кнопці вкладки.',
            value:
              'Унікальне значення, що ідентифікує цю вкладку в межах її батьківської групи ea-tabs.',
          },
          'date-picker': {
            shortcuts:
              'Дати й діапазони, які обираються одним кроком поруч із календарем: готові, як-от today і last7Days, або label із власним value. Режим single пропускає діапазони, а самі діапазони обмежені minDate і maxDate.',
            disabled: 'Вимикає вибір дати.',
            errorMsg:
              'Повідомлення про помилку під полем, що замінює підказку та позначає поле недійсним.',
            format: 'Формат відображення обраної дати (короткий, середній або довгий).',
            hint: 'Допоміжний текст під полем, прихований, поки показується помилка.',
            id: 'id, що застосовується до поля і label for, генерується автоматично, якщо пропущено.',
            labelIcon:
              "Необов'язковий компонент значка, що відображається перед текстом підпису.",
            label: 'Текстова мітка, що рендериться над полем.',
            locale:
              'Тег мови BCP 47, що використовується для форматування дати, повертається до глобальної мови, якщо пропущено.',
            maxDate:
              'Найпізніша дата, яку користувач може обрати; дати після неї вимкнено в календарі.',
            minDate:
              'Найраніша дата, яку користувач може обрати; дати до неї вимкнено в календарі.',
            disabledWeekdays:
              'Дні тижня, які не можна обрати, у вигляді чисел від 0 для неділі до 6 для суботи.',
            disabledDates:
              'Окремі дати та діапазони з початком і кінцем включно, які не можна обрати, на додачу до меж minDate і maxDate.',
            placeholder: 'Заповнювач, що показується в полі, поки дату не обрано.',
            ariaLabelledby:
              'Ідентифікатори елементів, текст яких називає поле, наприклад підпису поза компонентом, передаються в нативний атрибут aria-labelledby.',
            readonly: 'Рендерить поле лише для читання, не даючи календарю відкритися.',
            required: 'Позначає поле як обов’язкове.',
            optional:
              'Додає після мітки приглушену позначку «(необов’язково)», якщо не задано також required.',
            size: 'Візуальний розмір поля вибору дати.',
            mode: 'Вибирає одну дату або, в режимі range, дати початку й завершення, причому доступними днями мають бути лише обидва кінці.',
            range:
              'Обрані дати початку й завершення в режимі range, двостороннє прив’язування через [(range)].',
            value: 'Поточна обрана дата, двостороннє прив’язування через [(value)].',
            weekStartsOn:
              'Перший день тижня в сітці календаря (0 для неділі, 1 для понеділка).',
            changed: 'Спрацьовує, коли обрана дата змінюється, зокрема при очищенні.',
            rangeChanged:
              'Спрацьовує в режимі range, коли обраний період змінюється, зокрема при очищенні.',
            clear:
              'Очищає обрану дату або період та видає changed чи rangeChanged з null.',
            close: 'Закриває поповер календаря.',
            focus: 'Переміщує фокус клавіатури на поле дати.',
            onPopoverCloseRequested:
              'Закриває поповер, коли користувач клацає поза вибором дати.',
            open: 'Відкриває поповер календаря та переміщує фокус на сфокусовану комірку дня.',
            toggle: 'Перемикає поповер календаря між відкритим і закритим.',
          },
          'date-time-picker': {
            disabled: 'Вимикає вибір.',
            errorMsg:
              'Повідомлення про помилку під полем, що замінює підказку та позначає поле недійсним.',
            format: 'Формат відображення обраної дати (short, medium або long).',
            timeFormat:
              'Формат, у якому час показується та встановлюється: 12h з AM і PM або 24h.',
            includeSeconds: 'Показує стовпець секунд поряд з годинами та хвилинами.',
            minuteStep:
              'Крок збільшення, до якого прив’язується стовпець хвилин при кроці або перетягуванні.',
            secondStep:
              'Крок збільшення, до якого прив’язується стовпець секунд при кроці або перетягуванні.',
            defaultTime:
              'Час, який отримує день, обраний до встановлення часу, у форматі HH:MM (24-годинному).',
            hint: 'Допоміжний текст під полем, прихований, поки показується помилка.',
            id: 'id, що застосовується до поля і label for, генерується автоматично, якщо пропущено.',
            labelIcon:
              "Необов'язковий компонент значка, що відображається перед текстом підпису.",
            label: 'Текстова мітка, що рендериться над полем.',
            locale:
              'Тег мови BCP 47, що використовується для форматування дати, повертається до глобальної мови, якщо пропущено.',
            maxDate:
              'Найпізніші дата й час, які користувач може обрати, з точністю до хвилини; пізніші дні вимкнено в календарі.',
            minDate:
              'Найраніші дата й час, які користувач може обрати, з точністю до хвилини; раніші дні вимкнено в календарі.',
            disabledWeekdays:
              'Дні тижня, які не можна обрати, у вигляді чисел від 0 для неділі до 6 для суботи.',
            disabledDates:
              'Окремі дати та діапазони з початком і кінцем включно, які не можна обрати, на додачу до меж minDate і maxDate.',
            placeholder: 'Заповнювач, що показується в полі, поки нічого не обрано.',
            ariaLabelledby:
              'Ідентифікатори елементів, текст яких називає поле, наприклад підпису поза компонентом, передаються в нативний атрибут aria-labelledby.',
            readonly: 'Рендерить поле лише для читання, не даючи поповеру відкритися.',
            required: 'Позначає поле як обов’язкове.',
            optional:
              'Додає після мітки приглушену позначку «(необов’язково)», якщо не задано також required.',
            size: 'Візуальний розмір поля вибору дати й часу.',
            value:
              'Поточні обрані дата й час, двостороннє прив’язування через [(value)].',
            weekStartsOn:
              'Перший день тижня в сітці календаря (0 для неділі, 1 для понеділка).',
            changed: 'Спрацьовує, коли змінюється дата або час, зокрема при очищенні.',
            clear: 'Очищає дату й час та видає changed з null.',
            close: 'Закриває поповер календаря.',
            focus: 'Переміщує фокус клавіатури на поле дати й часу.',
            open: 'Відкриває поповер календаря та переміщує фокус на сфокусовану комірку дня.',
            toggle: 'Перемикає поповер календаря між відкритим і закритим.',
          },
          menu: {
            size: 'Візуальний розмір меню; кожен елемент успадковує його.',
            maxHeight:
              'Максимальна висота прокручуваного списку як CSS-довжина; вищі меню прокручуються за неї.',
            ariaLabel:
              'Доступна мітка для списку меню, повертається до активної мови, якщо пропущено.',
            disabled: 'Вимикає меню, не даючи йому відкритися.',
            id: 'id, що застосовується до елемента списку меню, генерується автоматично, якщо пропущено.',
            open: 'Чи відкрито меню, двостороннє прив’язування через [(open)].',
            placement: 'Розташування списку меню відносно його елемента-тригера.',
            closed: 'Спрацьовує, коли меню закривається.',
            opened: 'Спрацьовує, коли меню відкривається.',
            close: 'Закриває меню та за бажанням повертає фокус на елемент-тригер.',
            focusFirstItem:
              'Переміщує фокус клавіатури на перший увімкнений елемент у меню.',
            onPopoverCloseRequested: 'Закриває меню, коли користувач клацає поза ним.',
            openAsContextMenu:
              'Відкриває меню як контекстне меню елемента, у точці вікна перегляду або біля самого елемента, і під час закриття повертає фокус туди, де він був.',
            openAt:
              'Відкриває меню, прив’язане до заданого елемента-тригера, та фокусує перший елемент.',
            toggleAt:
              'Перемикає стан відкриття меню, прив’язуючи його до заданого елемента-тригера.',
          },
          'menu-item': {
            submenu:
              'Інше ea-menu, яке пункт відкриває поруч із собою при наведенні, клацанні або натисканні стрілки в його бік, замість виконання команди.',
            disabled: 'Вимикає елемент і пригнічує події кліку.',
            variant:
              'Візуальний стиль елемента; використовуйте danger для деструктивних дій.',
            clicked:
              'Спрацьовує, коли елемент активовано; батьківське меню закривається одразу після цього.',
            type: 'Що робить елемент: action виконує команду, checkbox вмикає або вимикає параметр, а radio вибирає один варіант своєї ea-menu-group.',
            checked:
              'Чи увімкнено елемент checkbox, двостороннє прив’язування через [(checked)].',
            value:
              'Значення, яке елемент radio передає своїй ea-menu-group, коли його вибрано.',
          },
          'menu-group': {
            label:
              'Заголовок над елементами групи, який також називає групу для програм зчитування з екрана.',
            value:
              'Значення позначеного елемента radio в групі, двостороннє прив’язування через [(value)].',
          },
          'menu-separator': {},
          'multi-select': {
            loading:
              'Показує рядок завантаження замість повідомлення про порожній список, поки завантажуються результати, наприклад під час пошуку на сервері.',
            remoteSearch:
              'Залишає зіставлення з текстом пошуку застосунку, якщо варіанти надходять із сервера: вони показуються як є, а вибрані лишаються вибраними, навіть якщо наступний пошук їх не повернув.',
            searched:
              'Спрацьовує з текстом пошуку під час введення та з порожнім рядком після його очищення.',
            created: 'Спрацьовує з введеним текстом, коли обрано рядок створення.',
            allowCreate:
              'Пропонує рядок створення, коли текст пошуку не збігається з жодною опцією.',
            disabled: 'Вимикає множинний вибір.',
            errorMsg:
              'Повідомлення про помилку під полем, що замінює підказку та позначає поле недійсним.',
            hint: 'Допоміжний текст під полем, прихований, поки показується помилка.',
            id: 'id, що застосовується до тригера і label for, генерується автоматично, якщо пропущено.',
            labelIcon:
              "Необов'язковий компонент значка, що відображається перед текстом підпису.",
            label: 'Текстова мітка, що рендериться над полем.',
            ariaLabelledby:
              'Ідентифікатори елементів, текст яких називає поле, наприклад підпису поза компонентом, передаються в нативний атрибут aria-labelledby.',
            maxVisibleChips:
              'Максимальна кількість чипів, що показуються на тригері, перш ніж решта згорнеться в пігулку з лічильником.',
            maxChipWidth:
              'Максимальна ширина чипа обраного значення у вигляді довжини CSS; довший підпис обрізається і показує повний текст у підказці.',
            popoverMaxHeight:
              'Максимальна висота списку варіантів у вигляді довжини CSS, після якої список прокручується.',
            popoverMaxWidth:
              'Максимальна ширина списку варіантів у вигляді довжини CSS або anchor, щоб обмежити її шириною поля.',
            options:
              'Список варіантів для вибору, що рендеряться у випадному списку, плоский або розділений на групи.',
            placeholder: 'Заповнювач, що показується на тригері, поки варіант не обрано.',
            readonly: 'Рендерить поле лише для читання.',
            required: 'Позначає поле як обов’язкове.',
            optional:
              'Додає після мітки приглушену позначку «(необов’язково)», якщо не задано також required.',
            searchable: 'Показує поле пошуку вгорі поповера.',
            searchPlaceholder:
              'Заповнювач, що показується всередині поля пошуку, коли пошуковий термін порожній.',
            selectAll: 'Показує тристановий рядок вибору всіх угорі списку варіантів.',
            size: 'Візуальний розмір тригера множинного вибору.',
            value:
              'Обрані значення варіантів, двостороннє прив’язування через [(value)].',
            changed: 'Спрацьовує з новим значенням щоразу, коли змінюється вибір.',
            clear: 'Очищає кожен вибір і зупиняє поширення події.',
            handlePopoverKeydown:
              'Опрацьовує навігацію клавіатурою всередині відкритого поповера, маршрутизуючи клавіші стрілок, Enter, Space та Escape.',
            onPopoverCloseRequested:
              'Викликається поповером, коли користувач клацає поза ним або прокручує; закриває панель і позначає поле торкнутим.',
            orderedValues:
              'Повертає заданий набір значень, переупорядкований відповідно до масиву вхідних варіантів.',
            removeChip: 'Видаляє заданий варіант з поточного вибору.',
            toggleOption: 'Перемикає членство заданого варіанта в поточному виборі.',
            toggleSelectAll:
              'Обирає всі відфільтровані варіанти, якщо хоч один не обрано, або знімає вибір з усіх відфільтрованих варіантів, якщо всі обрано.',
          },
          dropdown: {
            loading:
              'Показує рядок завантаження замість повідомлення про порожній список, поки завантажуються результати, наприклад під час пошуку на сервері.',
            remoteSearch:
              'Залишає зіставлення з текстом пошуку застосунку, якщо варіанти надходять із сервера: вони показуються як є, а вибраний зберігає підпис, навіть якщо наступний пошук його не повернув.',
            searched:
              'Спрацьовує з текстом пошуку під час введення та з порожнім рядком після його очищення.',
            disabled: 'Вимикає випадний список.',
            errorMsg:
              'Повідомлення про помилку під полем, що замінює підказку та позначає поле недійсним.',
            hint: 'Допоміжний текст під полем, прихований, поки показується помилка.',
            id: 'id, що застосовується до тригера і label for, генерується автоматично, якщо пропущено.',
            labelIcon:
              "Необов'язковий компонент значка, що відображається перед текстом підпису.",
            label: 'Текстова мітка, що рендериться над полем.',
            ariaLabelledby:
              'Ідентифікатори елементів, текст яких називає поле, наприклад підпису поза компонентом, передаються в нативний атрибут aria-labelledby.',
            options:
              'Список варіантів для вибору, що рендеряться у випадному списку, плоский або розділений на групи.',
            placeholder: 'Заповнювач, що показується на тригері, поки варіант не обрано.',
            readonly: 'Рендерить поле лише для читання.',
            required: 'Позначає поле як обов’язкове.',
            optional:
              'Додає після мітки приглушену позначку «(необов’язково)», якщо не задано також required.',
            clearable: 'Показує кнопку очищення на тригері, поки обрано варіант.',
            searchable:
              'Додає над варіантами поле пошуку, яке фільтрує їх під час введення.',
            size: 'Візуальний розмір тригера випадного списку.',
            value: 'Поточне обране значення, двостороннє прив’язування через [(value)].',
            changed:
              'Спрацьовує з новим значенням, коли користувач обирає варіант або очищає вибір.',
            close: 'Закриває випадний список, не змінюючи поточного значення.',
            focus: 'Переміщує фокус клавіатури на тригер випадного списку.',
            onPopoverCloseRequested:
              'Викликається поповером, коли користувач клацає поза випадним списком; закриває панель і позначає поле торкнутим.',
            select: 'Програмно обирає заданий варіант і закриває список.',
            toggle: 'Перемикає випадний список між відкритим і закритим.',
          },
          'file-uploader': {
            ariaLabelledby:
              'Ідентифікатори елементів, текст яких називає компонент, наприклад заголовка, використовуються замість ariaLabel.',
            accept:
              "MIME-типи та розширення файлів, розділені комами, які приймає зона перетягування, наприклад 'image/*,.pdf'.",
            ariaLabel:
              'Доступна назва, коли ніщо видиме не називає елемент керування: для зони перетягування або кнопки лише з іконкою.',
            buttonIcon:
              'Необов’язковий компонент іконки, що рендериться перед текстом варіанта кнопки.',
            buttonLabel:
              'Текст варіанта кнопки, типово локалізоване «Огляд файлів»; порожній рядок з іконкою залишає кнопку лише з іконкою.',
            disabled: 'Вимикає завантажувач.',
            readonly:
              'Залишає вибір файлів фокусованим, а список файлів читабельним, але блокує додавання й видалення файлів, на відміну від disabled.',
            errorMsg:
              'Повідомлення про помилку під полем, що замінює підказку та позначає поле недійсним.',
            hint: 'Допоміжний текст під полем, прихований, поки показується помилка.',
            id: 'id, що застосовується до зони перетягування і label for, генерується автоматично, якщо пропущено.',
            labelIcon:
              "Необов'язковий компонент значка, що відображається перед текстом підпису.",
            label: 'Текстова мітка, що рендериться над полем.',
            maxFiles:
              'Максимальна загальна кількість файлів; файли понад межу відхиляються.',
            maxSize: 'Максимальний розмір на файл у байтах; більші файли відхиляються.',
            multiple: 'Дозволяє обирати більше одного файлу за раз.',
            progress:
              'Карта прогресу завантаження для кожного файлу (0-100) за ідентичністю File; пропустіть, щоб приховати смуги прогресу.',
            required: 'Позначає поле як обов’язкове.',
            optional:
              'Додає після мітки приглушену позначку «(необов’язково)», якщо не задано також required.',
            showConstraints:
              'Показує дозволені типи файлів і обмеження розміру та кількості під елементом керування; вимкніть, де вони захаращували б компактне розміщення.',
            showThumbnails:
              'Показує у списку файлів маленький перегляд кожного зображення замість значка.',
            showFileList: 'Показує список обраних файлів під зоною перетягування.',
            size: 'Візуальний розмір завантажувача.',
            variant:
              'Вигляд завантажувача: зона перетягування або компактна кнопка, що відкриває вибір файлів.',
            value: 'Поточний список файлів, двостороннє прив’язування через [(value)].',
            fileRemoved:
              'Спрацьовує, коли файл видаляється через кнопку видалення в його рядку.',
            dragOverChanged:
              'Спрацьовує, коли перетягування входить у зону скидання або залишає її, для обгортки з власним стилем перетягування.',
            rejected:
              'Спрацьовує, коли один або більше файлів не проходять валідацію, із причиною кожного відхилення.',
            trackFile:
              'Повертає стабільний ключ відстеження для файлу, використовується внутрішньо списком файлів.',
          },
          'form-field': {
            size: 'Візуальний розмір поля; мітка, текст елемента керування, відступи та повідомлення масштабуються разом із ним.',
            errorMsg:
              'Повідомлення про помилку під елементом керування, що замінює підказку та позначає поле недійсним.',
            hint: 'Допоміжний текст під елементом керування, прихований, поки показується помилка.',
            id: 'Основа id для зв’язування мітки та повідомлення, генерується автоматично, якщо пропущено.',
            labelIcon:
              "Необов'язковий компонент значка, що відображається перед текстом підпису.",
            label: 'Текстова мітка, що рендериться над елементом керування.',
            required: 'Позначає поле як обов’язкове.',
            optional:
              'Додає після мітки приглушену позначку «(необов’язково)», якщо не задано також required.',
          },
          popover: {
            anchor:
              'Host-елемент або ElementRef, відносно якого поповер себе позиціонує.',
            ariaBusy:
              'Позначає поверхню поповера як зайняту, поки оновлюється її вміст, наприклад список, що чекає на результати, передається як aria-busy.',
            ariaLabel:
              'Доступна мітка для поверхні поповера; надайте її, коли поповер не містить видимого заголовка.',
            ariaLabelledby:
              'Id елемента, що маркує поверхню поповера, передається як aria-labelledby.',
            clamp:
              'Обмежує поповер усередині вікна перегляду, коли він інакше переповнював би його.',
            closeOnEscape: 'Закриває поповер при натисканні Escape.',
            closeOnOutsideClick:
              'Закриває поповер, коли користувач клацає поза як поповером, так і його якорем.',
            flip: 'Перевертає на протилежний бік, коли запитуване розташування переповнює вікно перегляду.',
            matchAnchorWidth:
              'Встановлює min-width поповера, щоб відповідати ширині якоря.',
            maxWidth:
              'Максимальна ширина поверхні у вигляді довжини CSS або anchor, щоб обмежити її шириною якірного елемента.',
            offset: 'Проміжок у px між якорем і поверхнею поповера.',
            open: 'Чи відкрито поповер наразі.',
            placement: 'Бажана позиція поповера відносно його якоря.',
            anchorPoint:
              'Точка у вікні перегляду, відносно якої поповер позиціонується замість якоря, наприклад там, де запитано контекстне меню; під час прокручування сторінки зберігає своє зміщення відносно якоря.',
            contextMenu:
              'Змушує поповер поводитися як контекстне меню: він забирає фокус після показу й повертає його під час закриття, а клацання по якорю чи клацання правою кнопкою будь-де поза ним його закриває.',
            openRequested:
              'Спрацьовує, коли тригер, як-от eaContextMenuTrigger, запитує відкриття поповера, з точкою, де його відкрити; батько має віддзеркалити це в [open] і [anchorPoint].',
            role: 'ARIA-роль, що застосовується до поверхні поповера.',
            scrollBehavior:
              'Як поповер реагує на події прокрутки та зміни розміру, поки відкритий: репозиціонувати, закрити або ігнорувати.',
            surfaceId:
              'DOM id для поверхні поповера, що використовується елементами-тригерами через aria-controls.',
            trapFocus:
              'Утримує циклічне переміщення Tab і Shift+Tab всередині поверхні, поки поповер відкритий, для поповерів у стилі діалогу.',
            closeRequested:
              'Спрацьовує, коли поповер запитує закриття; батько має віддзеркалити це в [open].',
          },
          'accordion-item': {
            icon: 'Компонент значка перед підписом у кнопці заголовка елемента, масштабується разом з елементом і прихований від допоміжних технологій.',
            disabled: 'Вимикає цей елемент, не даючи його перемикати.',
            id: 'id, що застосовується до кнопки заголовка елемента та панелі, генерується автоматично, якщо пропущено.',
            label:
              'Простий текст у кнопці заголовка. Для багатшого вмісту його місце займає елемент, спроєктований з slot="label", і його текст стає назвою кнопки.',
            value:
              'Унікальний ключ, що ідентифікує цей елемент у межах його батьківського акордеона.',
          },
          breadcrumbs: {
            size: 'Візуальний розмір стежки хлібних крихт.',
            ariaLabel:
              'Доступна мітка для навігації хлібних крихт, повертається до перекладу активної мови, якщо пропущено.',
            items:
              'Масив записів хлібних крихт; елементи з href рендеряться як посилання, інші як кнопки, а останній неінтерактивний.',
            separator:
              'Візуальний стиль роздільника, що рендериться між елементами хлібних крихт.',
            maxItems:
              'Найбільша кількість елементів, що одночасно показуються в ланцюжку; найраніші рівні після першого елемента переходять у меню, а перший і останній елементи завжди залишаються видимими.',
            overflow:
              'Що робить ланцюжок, ширший за свій контейнер: menu переносить у меню стільки найраніших рівнів після першого елемента, скільки потрібно, і повертає їх, коли з’являється місце; scroll залишає всі рівні й прокручується горизонтально.',
            clicked: 'Спрацьовує, коли активовано невимкнену, неостанню хлібну крихту.',
          },
          drawer: {
            animation:
              'Анімація висування під час відкриття та закриття висувної панелі: none (миттєво), linear (стала швидкість) або eased (крива сповільнення наприкінці).',
            ariaLabel:
              'Доступна мітка для висувної панелі, коли її заголовок недостатньо описовий.',
            closeOnBackdrop: 'Закриває висувну панель, коли користувач клацає підкладку.',
            closeOnEscape:
              'Закриває висувну панель, коли користувач натискає клавішу Escape.',
            id: 'id, що застосовується до елемента dialog, генерується автоматично, якщо пропущено.',
            mode: 'Як висувна панель співвідноситься зі сторінкою: overlay плаває над затемненою сторінкою з пасткою фокуса, тоді як push відкривається немодально та відсуває вміст сторінки вбік.',
            open: 'Чи відкрито висувну панель, двостороннє прив’язування через [(open)].',
            position: 'Край вікна перегляду, з якого висувається панель.',
            pushTarget:
              'Елемент, вміст якого відсувається вбік у режимі push, як CSS-селектор або посилання на елемент; за замовчуванням це body документа.',
            showClose: 'Показує кнопку закриття в заголовку висувної панелі.',
            size: 'Розмір панелі висувної панелі вздовж її основної осі: ширина для бічних панелей, висота для верхніх і нижніх панелей.',
            closed:
              'Спрацьовує, коли висувна панель закривається, чи то через кнопку закриття, підкладку або Escape.',
            opened: 'Спрацьовує, щойно висувну панель показано.',
          },
          'data-table': {
            remoteSort:
              'Залишає сортування застосунку, якщо рядки надходять із сервера: рядки лишаються в заданому порядку, а заголовки й далі показують сортування та повідомляють про нього. Завантажуйте рядки за sorted.',
            resizable:
              'Дає змогу змінювати ширину стовпців маркером у кожній клітинці заголовка: перетягнути його, клацнути його, а потім потрібне місце краю, або натискати стрілки.',
            widths:
              'Ширина стовпців у px за key стовпця, з двобічним зв’язуванням через [(widths)]; порожньо, доки користувач уперше не змінить стовпець.',
            expanded:
              'Значення trackBy рядків, у яких показано шаблон #rowDetail, із двобічною прив’язкою через [(expanded)].',
            expandOne:
              'Залишає відкритими подробиці лише одного рядка; відкриття іншого закриває попередній.',
            ariaLabelledby:
              'Ідентифікатори елементів, текст яких називає компонент, наприклад заголовка, використовуються замість ariaLabel.',
            selectable:
              'Додає на початок стовпець прапорців для вибору рядків, із прапорцем у заголовку, що вибирає всі показані рядки або знімає з них вибір. Потребує trackBy, значення якого є ключами вибору.',
            selection:
              'Значення trackBy вибраних рядків, із двобічною прив’язкою через [(selection)]. Рядки, що залишають data, наприклад на іншій сторінці, лишаються вибраними.',
            rowLabel:
              'Називає рядок у підписі його прапорця вибору; типово перший стовпець рядка.',
            loading:
              'Показує рядки-заповнювачі замість даних, поки вони завантажуються, і позначає таблицю як зайняту для допоміжних технологій.',
            loadingRowCount:
              'Кількість рядків-заповнювачів, що показуються під час завантаження.',
            rowContextMenu:
              'Спрацьовує, коли запитано контекстне меню рядка тіла клацанням правою кнопкою, довгим натисканням або Shift+F10, з рядком, його елементом, точкою для відкриття меню та подією.',
            nowrap:
              'Тримає кожну комірку в один рядок, тож у вузькому вікні таблиця прокручується вбік замість переносити текст.',
            layout:
              'Визначає ширину стовпців за вмістом (auto) або зберігає для кожного його ширину незалежно від вмісту клітинок (fixed), щоб таблиця не змінювала форму під час завантаження та на вузьких екранах.',
            rowHref:
              'Задає кожному рядку ціль посилання, розміщену справжнім посиланням у кожній комірці, щоб браузер показував і міг відкрити її, а звичайний клік і далі викликав rowActivate. Рядок, для якого вона повертає null, лишається інертним: без посилання, підсвічування при наведенні, фокуса й активації.',
            sizingRows:
              'Рядки з найширшим вмістом кожного стовпця, які розмічаються, але ніколи не показуються, щоб ширина стовпців не змінювалася між сторінками та під час завантаження даних.',
            size: 'Візуальний розмір таблиці; відступи щільності та іконки масштабуються разом із ним.',
            clickable:
              'Позначає рядки тіла як клікабельні: показує курсор-вказівник і видає rowActivate при кліку або Enter/Space.',
            rowActivate:
              'Спрацьовує з даними рядка, коли клікабельний рядок тіла активовано кліком або клавіатурою.',
            navigable:
              'Перетворює таблицю на сітку з навігацією клавіатурою з блукаючим фокусом і переміщенням по комірках клавішами стрілок.',
            bordered: 'Рендерить рамку навколо кожної комірки.',
            caption:
              'Видимий підпис, що відображається над таблицею; також задає її ім’я для допоміжних технологій.',
            columns:
              'Визначення стовпців, що описують ключ кожного поля, мітку та необов’язкове сортування чи шаблон.',
            data: 'Масив об’єктів рядків для відображення в таблиці.',
            density:
              'Передустановка вертикальної щільності, що керує відступом комірок рядка та заголовка.',
            hoverable: 'Підсвічує рядок під вказівником при наведенні.',
            noDataText:
              'Текст, що показується в порожньому стані, повертається до перекладу активної мови.',
            sort: 'Поточний стан сортування (ключ стовпця та напрямок), двостороннє прив’язування через [(sort)].',
            stickyHeader:
              'Фіксує рядок заголовка вгорі таблиці, коли вміст прокручується.',
            striped: 'Застосовує почергове затінення тла до непарних і парних рядків.',
            trackBy:
              'Ключ властивості рядка, що використовується виявленням змін Angular для ефективної ідентифікації рядків.',
            sorted:
              'Спрацьовує щоразу, коли стовпець або напрямок сортування змінюється через клік по заголовку.',
          },
          'radio-group': {
            ariaLabel: 'Доступна мітка для групи, коли не рендериться видима мітка.',
            ariaLabelledby:
              'Ідентифікатори елементів, текст яких називає поле, наприклад підпису поза компонентом, передаються в нативний атрибут aria-labelledby.',
            disabled: 'Вимикає всі радіоваріанти в групі.',
            readonly:
              'Залишає елемент керування фокусованим і озвучуваним, але блокує зміни, на відміну від disabled.',
            errorMsg:
              'Повідомлення про помилку під групою, що замінює підказку та позначає поле недійсним.',
            hint: 'Допоміжний текст під групою, прихований, поки показується помилка.',
            id: 'id, що застосовується до елемента групи та його label for, генерується автоматично, якщо пропущено.',
            labelIcon:
              "Необов'язковий компонент значка, що відображається перед текстом підпису.",
            label: 'Текстова мітка, що рендериться над групою.',
            name: 'Спільний атрибут name, що застосовується до всіх радіовводів у групі, генерується автоматично, якщо пропущено.',
            orientation: 'Напрямок розташування радіоваріантів у межах групи.',
            required: 'Позначає групу як обов’язкову.',
            optional:
              'Додає після мітки приглушену позначку «(необов’язково)», якщо не задано також required.',
            size: 'Візуальний розмір, що застосовується до всіх радіоваріантів у групі.',
            value: 'Поточно обране значення, двостороннє прив’язування через [(value)].',
            changed: 'Спрацьовує з новим значенням, коли користувач обирає варіант.',
            select: 'Програмно обирає варіант із заданим значенням.',
          },
          segmented: {
            ariaLabel:
              'Доступна мітка для елемента керування, коли не рендериться видима мітка.',
            ariaLabelledby:
              'Ідентифікатори елементів, текст яких називає поле, наприклад підпису поза компонентом, передаються в нативний атрибут aria-labelledby.',
            disabled: 'Вимикає сегментований елемент керування.',
            readonly:
              'Залишає елемент керування фокусованим і озвучуваним, але блокує зміни, на відміну від disabled.',
            errorMsg:
              'Повідомлення про помилку під полем, що замінює підказку та позначає поле недійсним.',
            fullWidth:
              'Розтягує елемент керування, щоб заповнити ширину свого контейнера.',
            hint: 'Допоміжний текст під полем, прихований, поки показується помилка.',
            id: 'id, що застосовується до елемента керування і label for, генерується автоматично, якщо пропущено.',
            labelIcon:
              "Необов'язковий компонент значка, що відображається перед текстом підпису.",
            label: 'Текстова мітка, що рендериться над елементом керування.',
            options:
              'Масив варіантів, що рендеряться як кнопки-перемикачі в межах елемента керування.',
            required: 'Позначає поле як обов’язкове.',
            optional:
              'Додає після мітки приглушену позначку «(необов’язково)», якщо не задано також required.',
            size: 'Візуальний розмір сегментованого елемента керування.',
            value:
              'Поточно обране значення варіанта, двостороннє прив’язування через [(value)].',
            changed:
              'Спрацьовує з новим значенням, коли користувач обирає інший варіант.',
            select: 'Програмно обирає заданий варіант.',
          },
          tree: {
            loadChildren:
              'Спрацьовує під час розгортання вузла з hasChildren, але ще без children, щоб застосунок їх завантажив.',
            multiple:
              'Дозволяє вибирати кілька вузлів одразу у спосіб, заданий у selectionStyle.',
            selectionStyle:
              'Спосіб вибору в дереві multiple: checkbox дає кожному вузлу прапорець, а гілка означає все в ній; highlight виділяє рядки, як у файловому менеджері, з Ctrl, Cmd і Shift.',
            selectedIds:
              'Ідентифікатори позначених вузлів дерева multiple, з двобічним зв’язуванням через [(selectedIds)].',
            ariaLabel: 'Доступна мітка для віджета дерева.',
            ariaLabelledby:
              'Ідентифікатори елементів, текст яких називає поле, наприклад підпису поза компонентом, передаються в нативний атрибут aria-labelledby.',
            disabled: 'Вимикає всі вузли в дереві.',
            errorMsg:
              'Повідомлення про помилку під полем, що замінює підказку та позначає поле недійсним.',
            expandedIds:
              'Id поточно розгорнутих вузлів-гілок, двостороннє прив’язування через [(expandedIds)].',
            hint: 'Допоміжний текст під полем, прихований, поки показується помилка.',
            id: 'id, що застосовується до елемента керування і label for, генерується автоматично, якщо пропущено.',
            label: 'Текстова мітка, що рендериться над елементом керування.',
            labelIcon:
              "Необов'язковий компонент значка, що відображається перед текстом підпису.",
            nodes: 'Масив об’єктів даних вузлів дерева, що визначає ієрархію.',
            optional:
              'Додає після мітки приглушену позначку «(необов’язково)», якщо не задано також required.',
            readonly:
              'Залишає елемент керування фокусованим і озвучуваним, але блокує зміни, на відміну від disabled.',
            required: 'Позначає поле як обов’язкове.',
            selectedId:
              'Id поточно обраного вузла, двостороннє прив’язування через [(selectedId)].',
            size: 'Візуальний розмір дерева, що масштабує текст і відступи пропорційно.',
            nodeClick: 'Спрацьовує з даними вузла, коли користувач обирає вузол.',
          },
          step: {
            completed:
              'Позначає крок як завершений, оновлюючи його візуальний індикатор.',
            disabled: 'Не дає кроку бути активованим.',
            errorMsg:
              'Повідомлення про те, що потрібно виправити на кроці, показується під його міткою та оголошується; поки його задано, крок показує піктограму помилки.',
            id: 'id, що застосовується до панелі кроку та його вкладки, генерується автоматично, якщо пропущено.',
            label: 'Текстова мітка, що показується в індикаторі кроку.',
            optional:
              'Позначає крок як необов’язковий, показується як підказка під міткою кроку.',
          },
          stepper: {
            activeStep:
              'Індекс поточно активного кроку (з основою 0), двостороннє прив’язування через [(activeStep)].',
            disabled: 'Вимикає весь степер і всю навігацію по кроках.',
            id: 'id, що застосовується до host-елемента степера, генерується автоматично, якщо пропущено.',
            linear:
              'Вимагає, щоб кожен необов’язковий крок було позначено завершеним, перш ніж користувач зможе просунутися.',
            orientation:
              'Вісь, уздовж якої розташовані кроки; розміщуйте їх вертикально там, де рядок не вміщується.',
            size: 'Візуальний розмір степера, що масштабує індикатори кроків і мітки разом.',
            changed:
              'Спрацьовує з індексом нового активного кроку, коли користувач переходить до іншого кроку.',
            canNavigateTo:
              'Повертає, чи досяжний крок із заданим індексом з поточного стану.',
            indexOf: 'Повертає індекс заданого кроку або -1, якщо його не зареєстровано.',
            selectStep: 'Активує крок із заданим індексом, якщо він досяжний.',
          },
          'transfer-list': {
            ariaLabelledby:
              'Ідентифікатори елементів, текст яких називає поле, наприклад підпису поза компонентом, передаються в нативний атрибут aria-labelledby.',
            disabled:
              'Вимикає весь список передавання та всі елементи керування переміщенням.',
            errorMsg:
              'Повідомлення про помилку під полем, що замінює підказку та позначає поле недійсним.',
            headingLevel:
              'Рівень заголовка, що використовується для заголовків обох панелей, аби вони вписувалися в навколишню структуру документа.',
            hint: 'Допоміжний текст під полем, прихований, поки показується помилка.',
            id: 'id, що застосовується до елемента керування і label for, генерується автоматично, якщо пропущено.',
            items:
              'Повний пул елементів, доступних в обох панелях, ідентифікованих за id.',
            label: 'Текстова мітка, що рендериться над елементом керування.',
            labelIcon:
              "Необов'язковий компонент значка, що відображається перед текстом підпису.",
            optional:
              'Додає після мітки приглушену позначку «(необов’язково)», якщо не задано також required.',
            readonly:
              'Залишає елемент керування фокусованим і озвучуваним, але блокує зміни, на відміну від disabled.',
            required: 'Позначає поле як обов’язкове.',
            selectedIds:
              'Id елементів, що наразі на цільовому (правому) боці, двостороннє прив’язування через [(selectedIds)].',
            size: 'Візуальний розмір списку передавання.',
            sourceLabel:
              'Заголовок, що рендериться над вихідною (лівою) панеллю, повертається до значення за замовчуванням активної мови.',
            targetLabel:
              'Заголовок, що рендериться над цільовою (правою) панеллю, повертається до значення за замовчуванням активної мови.',
          },
          'virtual-list': {
            itemHeight:
              'Висота кожного рядка в пікселях, а з variableHeight типова, для ще не показаних рядків.',
            variableHeight:
              'Дає кожному рядку змогу бути за висотою вмісту; рядки вимірюються, коли з’являються.',
            items:
              'Повний масив елементів даних для рендеру; у будь-який момент монтується лише видимий зріз.',
            overscan:
              'Кількість додаткових рядків, відрендерених над і під видимим вікном, щоб зменшити порожні краї під час швидкого прокручування.',
            viewportHeight: 'Висота прокручуваного вікна перегляду в пікселях.',
            scrollIndexChange:
              'Спрацьовує з індексом першого рядка, видимого вгорі вікна перегляду, щоразу, коли користувач прокручує.',
            scrollToIndex:
              'Прокручує вікно перегляду так, щоб рядок із заданим індексом з’явився вгорі, обмежений межами списку.',
          },
          'field-label': {
            forId:
              'id пов’язаного елемента керування; рендерить <label for>, коли встановлено, інакше <span>.',
            help: 'Довідка, що відкривається кнопкою інформації поруч із міткою й оголошується під час показу, у вигляді звичайного тексту або шаблону.',
            icon: "Необов'язковий компонент значка, що відображається перед текстом підпису.",
            labelId:
              'id, що застосовується до відрендереного елемента label, щоб елементи керування могли посилатися на нього через aria-labelledby.',
            required: 'Показує індикатор обов’язковості на мітці.',
            optional:
              'Додає після мітки приглушену позначку «(необов’язково)», якщо не задано також required.',
            text: 'Текст мітки, що рендериться всередині елемента label.',
          },
          'field-messages': {
            error:
              'Повідомлення про помилку для відображення; коли встановлено, підказка приховується, а повідомлення оголошується як сповіщення.',
            hint: 'Допоміжний текст, що показується під полем, коли немає помилки.',
            id: 'Базовий id, що використовується для виведення aria-id для елементів помилки та підказки.',
          },
          dialog: {
            closeRequested:
              'Спрацьовує за manualClose на кожну спробу закриття, не закриваючи діалог.',
            manualClose:
              'Повідомляє про кожне закриття через closeRequested і залишає діалог відкритим, доки open не стане false.',
            modal:
              'Показує діалог як модальний із підкладкою; при false він відображається немодально, а сторінка позаду залишається прокручуваною та інтерактивною.',
            closeDisabled:
              'Вимикає вбудовану кнопку закриття, наприклад поки триває збереження.',
            ariaLabel:
              'Доступна мітка для діалогу, коли його слот заголовка не містить видимого заголовка.',
            closeOnBackdrop:
              'Закриває діалог, коли користувач клацає область підкладки поза панеллю.',
            closeOnEscape: 'Закриває діалог, коли користувач натискає Escape.',
            id: 'id, що застосовується до нативного елемента dialog, генерується автоматично, якщо пропущено.',
            open: 'Чи показано діалог, двостороннє прив’язування через [(open)].',
            showClose: 'Показує кнопку закриття в заголовку діалогу.',
            width: 'Передустановка ширини для панелі діалогу.',
            closed:
              'Спрацьовує, коли діалог закривається, незалежно від того, чи закрив його користувач, чи це сталося програмно.',
            opened: 'Спрацьовує, щойно діалог показано через showModal().',
            'DialogService.open':
              'Відображає компонент як діалог і повертає його DialogRef, чий result розв’язується значенням, з яким діалог закрився, або значенням undefined, якщо його відхилили. Приймає значення входів та injector.',
            'DialogService.confirm':
              'Ставить запитання з відповіддю «так» або «ні» в готовому діалозі та повертає true після підтвердження або false, якщо його скасували чи відхилили. Приймає заголовок, повідомлення, підписи кнопок, варіант danger і ширину.',
            'DialogService.closeAll':
              'Закриває всі діалоги із сигналу dialogs, починаючи з найновішого, і розв’язує кожен result значенням undefined.',
          },

          'toggle-chip': {
            ariaDescribedby:
              'Ідентифікатор елемента, що описує, що вмикає чип; оголошується разом із його назвою.',
            ariaLabel: 'Доступна мітка для чипа, вміст якого не має видимого тексту.',
            changed: 'Спрацьовує з новим станом щоразу, коли користувач перемикає чип.',
            disabled: 'Вимикає чип і блокує перемикання.',
            icon: "Необов'язковий компонент значка, що відображається перед текстом підпису.",
            selected: 'Чи ввімкнено чип, двостороннє прив’язування через [(selected)].',
            size: 'Візуальний розмір чипа.',
          },
        },
        direction: 'Напрямок',
        knobDefaults: {
          'table-of-contents': {
            heading: 'На цій сторінці',
          },
          'sortable-list': {
            label: 'План на день',
            hint: 'Найважливіше поставте першим.',
          },
          'tag-input': {
            label: 'Інгредієнти',
            placeholder: 'Введіть один і натисніть Enter',
            hint: 'Розділяйте кілька комами.',
          },
          lightbox: {
            ariaLabel: 'Фотографії з подорожей',
          },
          calendar: {
            label: 'Події громади',
          },
          carousel: {
            ariaLabel: 'Прогулянки вихідного дня',
          },
          autocomplete: {
            label: 'Порода собаки',
            placeholder: 'Почніть вводити…',
            firstGroupLabel: 'Нещодавно використані',
            secondGroupLabel: 'Усе інше',
          },
          'avatar-group': {
            ariaLabel: 'Учасники команди',
          },
          avatar: {
            alt: 'Аватар користувача',
          },
          button: {
            label: 'Натисни мене',
          },
          card: {
            headerText: 'Заголовок картки',
            bodyText: 'Це вміст картки. Він може містити будь-який текст або елементи.',
            footerText: 'Нижній колонтитул',
          },
          checkbox: {
            label: 'Прийняти умови та положення',
          },
          'code-input': {
            label: 'Код підтвердження',
          },
          'color-picker': {
            label: 'Колір',
            placeholder: 'Виберіть колір…',
          },
          'command-palette': {
            placeholder: 'Введіть команду або виконайте пошук…',
            emptyMessage: 'Немає відповідних команд',
          },
          'date-picker': {
            label: 'Дата зустрічі',
          },
          'date-time-picker': { label: 'Репетиція', placeholder: 'Виберіть дату й час…' },
          divider: {
            label: 'АБО',
          },
          dropdown: {
            label: 'Фрукт',
            placeholder: 'Оберіть фрукт…',
            firstGroupLabel: 'Нещодавно використані',
            secondGroupLabel: 'Усе інше',
          },
          'empty-state': {
            title: 'Ще немає елементів',
            description: 'Почніть зі створення свого першого елемента.',
          },
          'file-uploader': {
            label: 'Вкладення',
          },
          'form-field': {
            label: 'Адреса електронної пошти',
            hint: 'Використовується лише для зв’язку з вами',
          },
          input: {
            label: 'Мітка',
            placeholder: 'Введіть текст…',
          },
          menu: {
            ariaLabel: 'Меню дій',
          },
          'multi-select': {
            label: 'Фрукти',
            placeholder: 'Оберіть…',
            firstGroupLabel: 'Нещодавно використані',
            secondGroupLabel: 'Усе інше',
          },
          'number-input': {
            label: 'Значення',
          },
          'progress-bar': {
            label: 'Завантаження файлів',
          },
          radio: {
            label: 'Фрукт',
          },
          'range-slider': {
            label: 'Діапазон цін',
          },
          rating: {
            label: 'Оцініть свій досвід',
          },
          segmented: {
            label: 'Перегляд',
          },
          slider: {
            label: 'Гучність',
          },
          spinner: {
            label: 'Завантаження',
          },
          stat: {
            label: 'Кроки сьогодні',
            caption: 'порівняно з учора',
          },
          switch: {
            label: 'Перемкни мене',
          },
          tag: {
            removeLabel: 'Видалити тег',
          },
          textarea: {
            label: 'Повідомлення',
            placeholder: 'Введіть своє повідомлення…',
          },
          'time-picker': {
            label: 'Час',
            placeholder: 'Виберіть час…',
          },
          'toggle-chip': { label: 'Темний режим' },
          tooltip: {
            eaTooltip: 'Підказки додають контекст під час наведення або фокусування',
          },
          'transfer-list': {
            label: 'Ролі',
          },
          tree: {
            label: 'Дерево файлів',
          },
        },
      },
      sharedOptions: {
        fruitOptions: [
          { value: 'apple', label: 'Яблуко' },
          { value: 'banana', label: 'Банан' },
          { value: 'cherry', label: 'Вишня' },
          { value: 'date', label: 'Фінік' },
        ],
        appleDescription: 'Хрустке й солодке',
        bananaDescription: 'М’який і стиглий',
        viewOptions: [
          { value: 'day', label: 'День' },
          { value: 'week', label: 'Тиждень' },
          { value: 'month', label: 'Місяць' },
        ],
        themeOptions: [
          { value: 'light', label: 'Світла' },
          { value: 'dark', label: 'Темна' },
        ],
        monthOptions: [
          { value: 'jan', label: 'Січень' },
          { value: 'feb', label: 'Лютий' },
          { value: 'mar', label: 'Березень' },
          { value: 'apr', label: 'Квітень' },
          { value: 'may', label: 'Травень' },
          { value: 'jun', label: 'Червень' },
          { value: 'jul', label: 'Липень' },
          { value: 'aug', label: 'Серпень' },
          { value: 'sep', label: 'Вересень' },
          { value: 'oct', label: 'Жовтень' },
          { value: 'nov', label: 'Листопад' },
          { value: 'dec', label: 'Грудень' },
        ],
        breadcrumbHome: 'Головна',
        breadcrumbProducts: 'Продукти',
        breadcrumbElectronics: 'Електроніка',
        breadcrumbComputers: 'Комп’ютери',
        breadcrumbLaptops: 'Ноутбуки',
        breadcrumbMacBookPro: 'MacBook Pro',
        breadcrumbDashboard: 'Панель керування',
        breadcrumbSettings: 'Налаштування',
        typedPlaceholderHints: [
          'Розкажіть про свій проєкт…',
          'З чим ми можемо допомогти?',
          'Поділіться посиланням на дизайн, який вам подобається…',
        ],
      },
    },
  },
};
