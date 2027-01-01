import type { WebMessages } from '../web-messages.types';

export const ru: WebMessages = {
  common: {
    skipToContent: 'Перейти к основному содержимому',
    brandHome: 'Главная Eagami',
    primaryNavLabel: 'Основная',
    themeToggleTooltip: 'Переключить тему',
    themeToggleLabel: next =>
      `Переключиться на ${next === 'light' ? 'светлый' : 'тёмный'} режим`,
    localeMenuLabel: 'Язык',
    localeMenuTooltip: 'Сменить язык',
    activeLocale: label => `Текущий язык: ${label}`,
    footer: {
      copyright: year => `© ${year} Eagami.`,
      allRightsReserved: 'Все права защищены.',
      navLabel: 'Подвал',
      siteHeading: 'О нас',
      libraryHeading: 'Eagami UI',
      guidesHeading: 'Руководства',
      integrationsHeading: 'Интеграции',
      resourcesHeading: 'Ресурсы',
      legalHeading: 'Правовая информация',
      homeLink: 'Главная',
      contactLink: 'Контакты',
      sourceCodeLink: 'Исходный код',
      npmLink: 'npm',
    },
    codeSnippet: {
      copyLabel: 'Скопировать в буфер обмена',
      label: 'Пример кода',
    },
    copyLinkLabel: 'Получить URL-ссылку на этот раздел',
  },
  home: {
    metaTitle: 'Eagami',
    metaDescription:
      'Элегантный веб-дизайн и дом Eagami UI: лёгкой и доступной библиотеки компонентов Angular.',
    hero: {
      tagline: 'элегантный веб-дизайн.',
      ctaPrimary: 'Связаться',
      scrollHint: 'Прокрутить к услугам',
    },
    services: {
      title: 'Строительные блоки',
      heading: 'Сайты на заказ, со всеми функциями',
      lede: 'Каждый сайт проектируется и создаётся с нуля. Выберите нужные функции и посмотрите, как он оживает.',
      features: [
        {
          id: 'accounts',
          title: 'Аккаунты пользователей',
          hint: 'Вход, регистрация и панель администратора',
        },
        {
          id: 'payments',
          title: 'Платежи',
          hint: 'Оформление заказа и регулярные платежи',
        },
        { id: 'bookings', title: 'Бронирование', hint: 'Запись на приём и консультации' },
        {
          id: 'events',
          title: 'Календарь событий',
          hint: 'Ближайшие даты и подробности',
        },
        {
          id: 'gallery',
          title: 'Фотогалереи',
          hint: 'Альбомы, которые хорошо смотрятся везде',
        },
        { id: 'reviews', title: 'Отзывы', hint: 'Оценки реальных клиентов' },
        { id: 'search', title: 'Поиск', hint: 'Найти что угодно на сайте' },
        {
          id: 'cms',
          title: 'Управление контентом',
          hint: 'Обновляйте страницы без разработчика',
        },
        {
          id: 'languages',
          title: 'Многоязычность',
          hint: 'Любой язык, с автоопределением',
        },
        { id: 'theming', title: 'Темы', hint: 'Тёмный режим и свои цвета' },
        { id: 'analytics', title: 'Аналитика', hint: 'Источники трафика и свои события' },
        { id: 'email', title: 'Email', hint: 'Чеки и уведомления' },
        {
          id: 'chat',
          title: 'Онлайн-чат',
          hint: 'Отвечайте посетителям в реальном времени',
        },
        { id: 'maps', title: 'Карты и адрес', hint: 'Как добраться и часы работы' },
        {
          id: 'pwa',
          title: 'Сайт как приложение',
          hint: 'На главном экране, даже офлайн',
        },
      ],
      showMore: 'Показать ещё',
      showFewer: 'Свернуть',
      uiNote: {
        before: 'Все проекты построены на',
        link: 'Eagami UI',
        after:
          ', собственной библиотеке компонентов, для единого и современного визуального языка по всему сайту.',
      },
      demo: {
        brand: 'Ваша компания',
        nav: ['Товары', 'О нас'],
        greeting: 'Привет.',
        tagline: 'Добро пожаловать на ваш новый сайт.',
        product: 'Ваш товар',
        price: '32 $',
        addToCart: 'В корзину',
        pay: 'Оплатить 32,00 $',
        checkoutNote: 'Безопасная оплата картой или кошельком',
        welcome: 'С возвращением, Sam',
        orders: '2 заказа в пути',
        visitors: 'Посетители за неделю',
        aboutLabel: 'О нас',
        aboutTitle: 'Наша история',
        receiptSent: 'Чек отправлен на sam@example.com',
        install: 'Установить',
        search: 'Поиск',
        edit: 'Изменить',
        chatGreeting: 'Здравствуйте! Чем можем помочь?',
        bookTitle: 'Записаться на приём',
        book: 'Записаться',
        eventsTitle: 'Ближайшие события',
        events: ['День открытых дверей', 'Мастер-класс', 'Летняя презентация'],
        galleryTitle: 'Галерея',
        mapTitle: 'Как нас найти',
        mapHours: 'Сегодня работаем с 9 до 17',
      },
    },
    process: {
      title: 'Путь проекта',
      heading: 'С вами от начала до конца',
      websiteGroup: 'Разработка',
      maintenanceGroup: 'Поддержка',
      steps: [
        {
          title: 'Домен и хостинг',
          description: 'Зарегистрированы, настроены и ваши навсегда.',
        },
        { title: 'Бренд и дизайн', description: 'Логотип, палитра и каждый макет.' },
        { title: 'Создание', description: 'Быстрый, доступный и адаптивный.' },
        { title: 'Запуск', description: 'Неограниченные правки до дня запуска.' },
        {
          title: 'Регулярное обслуживание',
          description: 'Хостинг, обновления, правки и аналитика каждый месяц.',
        },
      ],
    },
    projects: {
      title: 'Запущено',
      heading: 'eagami в деле',
      lede: 'Работающие сайты и приложения, которые мы спроектировали, создали и до сих пор поддерживаем.',
      visit: domain => `Перейти на ${domain}`,
      recordingLabel: project => `Запись экрана: ${project}`,
      tags: {
        stripe: 'Подписки Stripe',
        affiliates: 'Партнёрский трекинг',
        songRecognition: 'Распознавание песен',
        audioAnalysis: 'Анализ аудио',
        playableChords: 'Проигрывание аккордов',
        midiExport: 'Экспорт в MIDI',
        cms: 'Редактор контента',
        spreadsheetImports: 'Импорт таблиц',
        gameReplays: 'Просмотр партий',
        avatarUploads: 'Загрузка аватаров',
        events: 'Календарь событий',
        accounts: 'Аккаунты пользователей',
        emailAlerts: 'Email-оповещения',
        friendRequests: 'Заявки в друзья',
        tapToCall: 'Звонок в одно касание',
        analytics: 'Аналитика без cookie',
        charts: 'Интерактивные графики',
        search: 'Поиск',
        richResults: 'Расширенные результаты поиска',
        darkMode: 'Тёмный режим',
        installable: 'Сайт как приложение',
        sectionMenus: 'Меню разделов',
        ticketSales: 'Продажа билетов',
        qrCheckIn: 'Вход по QR-коду',
        venueMaps: 'Карты площадок',
        bilingual: 'Два языка',
      },
      features: 'Features',
      stories: [
        {
          id: 'wawasocial',
          description:
            'Проводит самые разные встречи в Варшаве, в том числе вечеринки для одиноких, вечера настольных игр и встречи для экспатов.',
        },
        {
          id: 'chordbomb',
          description:
            'Распознаёт играющую рядом песню и подбирает её последовательность аккордов.',
        },
        {
          id: 'londonchess',
          description: 'Площадка London Chess Club и шахматных событий в London, ON.',
        },
        {
          id: 'brewskibets',
          description: 'Трекер дружеских пари, которые рассчитываются пивом.',
        },
        {
          id: 'circaesthetics',
          description: 'Клиника косметической интервенционной радиологии в London, ON.',
        },
      ],
    },
    contact: {
      title: 'Есть проект на примете?',
      lede: 'Давайте начнём!',
      success: 'Спасибо за сообщение. Скоро мы вам ответим.',
      nameLabel: 'Имя',
      namePlaceholder: 'Ваше имя',
      emailLabel: 'Электронная почта',
      emailPlaceholder: 'you@example.com',
      emailInvalid: 'Введите действительный адрес электронной почты',
      messageLabel: 'Сообщение',
      placeholderHints: [
        'Здравствуйте! Я работаю над сторонним проектом, и мне пригодилась бы помощь с фронтендом...',
        'Ищу того, кто создаст сайт для нашего малого бизнеса...',
        'Небольшой вопрос о библиотеке компонентов, прежде чем я приступлю...',
      ],
      submit: 'Отправить сообщение',
      sentToast: 'Сообщение отправлено',
      errorMessage:
        'Извините, что-то пошло не так. Напишите напрямую на info@eagami.com.',
    },
  },
  privacy: {
    metaTitle: 'Политика конфиденциальности | Eagami',
    metaDescription: 'Что собирает eagami.com и что не собирает.',
    title: 'Политика конфиденциальности',
    lastUpdated: date => `Последнее обновление: ${date}`,
    languageNote:
      'Эта политика ведётся только на английском языке. Любой перевод предоставляется исключительно для удобства.',
  },
  terms: {
    metaTitle: 'Условия использования | Eagami',
    metaDescription:
      'Условия использования eagami.com и библиотеки компонентов Eagami UI.',
    title: 'Условия использования',
    lastUpdated: date => `Последнее обновление: ${date}`,
    languageNote:
      'Эти условия ведутся только на английском языке. Любой перевод предоставляется исключительно для удобства.',
  },
  notFound: {
    metaTitle: 'Страница не найдена | Eagami',
    metaDescription: 'Страница не найдена.',
    eyebrow: '404',
    title: 'Страница не найдена',
    lede: 'Страница, которую вы искали, не существует или была перемещена.',
    cta: 'Вернуться на главную',
  },
  ui: {
    changelog: {
      title: 'История изменений',
      metaTitle: 'История изменений | Eagami UI',
      metaDescription: 'История релизов библиотеки компонентов Angular Eagami UI.',
      lede: (pkg, version, history) =>
        `Ниже перечислены все значимые изменения библиотеки ${pkg}, начиная с версии ${version}. Полную историю можно посмотреть в ${history}.`,
      historyInline: 'файле CHANGELOG.md на GitHub',
      migrationGuide: 'Руководство по миграции',
    },
    shell: {
      changelog: 'История изменений',
      sidebarLabel: 'Боковая панель документации',
      menu: 'Меню документации',
      navLabel: 'Документация',
      overview: 'Обзор',
      setup: 'Установка',
      designTokens: 'Дизайн-токены',
      themeBuilder: 'Конструктор темы',
      icons: 'Иконки',
      i18n: 'Интернационализация',
      accessibility: 'Доступность',
      components: 'Компоненты',
    },
    index: {
      metaTitle: 'Eagami UI',
      metaDescription:
        'Лёгкая, доступная библиотека компонентов Angular на основе CSS-переменных.',
      title: 'Обзор',
      ledeBefore: 'это лёгкая, доступная библиотека компонентов Angular.',
      ledeAfter:
        'Разумные настройки по умолчанию из коробки и полностью настраиваемый дизайн под любой бренд.',
      principlesHeading: 'Принципы дизайна',
      principles: [
        {
          title: 'Доступность',
          body: 'Навигация с клавиатуры, управление фокусом, поддержка программ чтения с экрана и учёт предпочтения уменьшенной анимации встроены в каждый компонент.',
        },
        {
          title: 'Лёгкость',
          body: 'Каждый компонент импортируется независимо, и в сборку попадает только то, что вы используете.',
        },
        {
          title: 'Настраиваемость',
          body: 'Полностью настраиваемый с помощью дизайн-токенов, сохраняя единый облик на каждой странице. Светлая и тёмная варианты поставляются вместе и по умолчанию следуют системным настройкам пользователя.',
        },
        {
          title: 'Локализация',
          body: 'Встроенный текст компонентов поставляется на всех поддерживаемых языках.',
        },
        {
          title: 'Современность',
          body: 'Регулярно обновляется с учётом новейших возможностей Angular и современных веб-стандартов.',
        },
        {
          title: 'Открытость',
          body: 'Каждый компонент это обычный Angular и CSS без привязки к поставщику, поэтому исходный код можно читать, копировать или изменять, как любой другой код в вашем проекте.',
        },
      ],
      showcase: {
        button: 'Нажми меня',
        toggle: 'Переключи меня',
        tick: 'Отметь меня',
        tag: 'Тег',
        badge: 'Бейдж',
        tooltip: 'Дополнительная информация, отображаемая во всплывающей подсказке',
        exploreMore: '...изучить больше компонентов',
        list: 'Список',
        grid: 'Сетка',
        table: 'Таблица',
        radioThis: 'Это',
        radioThat: 'То',
        option1: 'Вариант 1',
        option2: 'Вариант 2',
        option3: 'Вариант 3',
        toastButton: 'Кнопка нажата',
        toastToggleOn: 'Переключатель включён',
        toastToggleOff: 'Переключатель выключен',
        toastTickOn: 'Флажок установлен',
        toastTickOff: 'Флажок снят',
        ariaView: 'Демо-вид',
        ariaSlider: 'Демо-ползунок',
        ariaRating: 'Демо-рейтинг',
        ariaLayout: 'Демо-макет',
        ariaColor: 'Демо-цвет',
        ariaSelect: 'Демо-выбор',
        ariaDate: 'Демо-дата',
        ariaMultiSelect: 'Демо-множественный выбор',
        msMusic: 'Музыка',
        msTravel: 'Путешествия',
        msFood: 'Еда',
      },
      theme: {
        heading: 'Сделайте по-своему',
        ledeBefore: '',
        ledeLink: 'Токены дизайна',
        ledeAfter:
          ' — это то, что придаёт каждому проекту Eagami особый характер: настраиваемые цвета, шрифты, отступы, скругления, тени и анимация, применяемые ко всему сайту или приложению. Измените несколько ниже и посмотрите, как они влияют на компоненты.',
        brandColor: 'Цвет бренда',
        radius: 'Радиус скругления',
        font: 'Шрифт',
        fontDefault: '(по умолчанию)',
        reset: 'Сбросить',
      },
      comparison: {
        heading: 'Сравнение',
        lede: 'Решения, которые определяют повседневную работу с библиотекой компонентов Angular, бок о бок.',
        featureColumn: 'Характеристика',
        rows: [
          {
            feature: 'Модель стилизации',
            eagami: 'Пользовательские свойства CSS',
            material: 'Sass и токены Material 3',
            primeng: 'Дизайн-токены и пресеты тем',
            spartan: 'Tailwind CSS, копируется в приложение',
          },
          {
            feature: 'Встроенные переводы',
            eagami: '15 языков, переключаются во время выполнения',
            material: 'Добавляете сами',
            primeng: 'Добавляете сами',
            spartan: 'Добавляете сами',
          },
          {
            feature: 'Требует CSS-фреймворк',
            eagami: 'Нет',
            material: 'Нет',
            primeng: 'Нет',
            spartan: 'Tailwind CSS',
          },
          {
            feature: 'Зависимости помимо Angular',
            eagami: 'Нет',
            material: 'Angular CDK',
            primeng: 'Angular CDK и пакеты PrimeUIX',
            spartan: 'Angular CDK, Tailwind CSS и вспомогательные пакеты',
          },
        ],
      },
    },
    setup: {
      metaTitle: 'Установка | Eagami UI',
      metaDescription:
        'Установите @eagami/ui, подключите глобальную таблицу стилей и шрифты и перезагружайте вкладки, оставшиеся открытыми во время развёртывания.',
      title: 'Установка',
      ngAddLabel: 'Установите и настройте всё одной командой:',
      manualLabel: 'Или настройте вручную:',
      installLabel: 'Установите пакет:',
      or: 'или',
      stylesheetLabel: {
        before: 'Добавьте глобальную таблицу стилей в',
        after: ':',
      },
      fontsLabel: {
        before: 'Загрузите шрифты в',
        after: ':',
      },
      reloadLabel: {
        before:
          'Зарегистрируйте перезагрузку вкладок, оставшихся открытыми во время развёртывания, в',
        after: ':',
      },
      firstComponentHeading: 'Ваш первый компонент',
      formsHeading: 'Формы',
      formsBody:
        'Компоненты форм работают с сигнальными, реактивными и шаблонными формами. В сигнальной форме отметка обязательного поля, отключённое состояние, ограничения и сообщения об ошибках берутся из поля.',
    },
    integrations: {
      heading: 'За пределами Angular',
      intro:
        'Дизайн-токены Eagami не зависят от фреймворка. Скопируйте самодостаточное руководство по интеграции в проект без Angular или используйте машиночитаемый экспорт токенов напрямую.',
      reactLink: 'Руководство по интеграции с React',
      flutterLink: 'Руководство по интеграции с Flutter',
      tokensLink: 'Дизайн-токены в формате JSON',
    },
    themeBuilder: {
      metaTitle: 'Конструктор темы | Eagami UI',
      metaDescription:
        'Создайте проверенную по WCAG палитру для светлой и тёмной темы на основе цветов вашего бренда и скопируйте конфигурацию провайдера или CSS.',
      title: 'Конструктор темы',
      lede: 'Выберите цвета бренда, и Eagami UI построит полную шкалу 50–900 в пространстве OKLCH, проверит её контраст по WCAG в светлой и тёмной теме и выдаст готовую конфигурацию <code>provideEagamiUi()</code>.',
      primaryLabel: 'Основной цвет',
      secondaryLabel: 'Дополнительный цвет',
      focusLabel: 'Цвет фокуса',
      focusHint:
        'Необязательно. Оставьте пустым, чтобы фокус отображался основным цветом.',
      contrastPass: 'Соответствует контрасту WCAG 2.2 AA в светлой и тёмной теме',
      contrastFailIntro: 'Некоторые сочетания не достигают порога контраста WCAG AA:',
      previewHeading: 'Предпросмотр',
      previewButton: 'Начать',
      previewSwitch: 'Уведомления',
      previewTimeline1: 'Аккаунт',
      previewTimeline2: 'Профиль',
      previewTimeline3: 'Готово',
      previewNavOverview: 'Обзор',
      previewNavEvents: 'События',
      previewNavMembers: 'Участники',
      previewTitle: 'С возвращением',
      previewBody: 'Вот как ваше сообщество выросло на этой неделе.',
      previewLink: 'Все отчёты',
      previewChartTitle: 'Новые участники',
      previewSeriesThisWeek: 'Эта неделя',
      previewSeriesLastWeek: 'Прошлая неделя',
      previewDateLabel: 'Следующая встреча',
      previewTimelineTitle: 'Первые шаги',
      exportHeading: 'Экспорт',
      exportConfigLabel: 'Конфигурация Angular',
      exportCssLabel: 'CSS-переменные',
    },
    tokens: {
      metaTitle: 'Дизайн-токены | Eagami UI',
      metaDescription:
        'CSS-переменные для цветов, типографики, отступов, возвышения, формы и движения.',
      title: 'Дизайн-токены',
      lede: 'Дизайн-токены — это CSS-переменные, которые управляют каждым компонентом библиотеки: цвета, типографика, отступы, возвышение, форма и движение. Ссылайтесь на эти токены в своих стилях через <code>var(--token-name)</code>, чтобы сохранить визуальную согласованность во всём приложении.',
      sections: {
        theming: 'Темизация',
        palette: 'Палитра бренда',
        colors: 'Цвета',
        typography: 'Типографика',
        spacing: 'Отступы',
        elevation: 'Возвышение',
        shape: 'Форма',
        motion: 'Движение',
      },
      themingRootBefore:
        'Каждый дизайн-токен Eagami можно переопределить, поэтому библиотека адаптируется под любой бренд. Переопределите любой токен на <code>:root</code>, чтобы перетемизировать всю библиотеку:',
      themingScopedBefore:
        'Или ограничьте переопределения отдельными компонентами, где это удобно:',
      paletteIntro:
        'Передайте один hex-цвет бренда в <code>provideEagamiUi()</code>, и библиотека выведет полную шкалу из десяти оттенков (от 50 до 900) в пространстве <a href="https://www.w3.org/TR/css-color-4/#ok-lab" target="_blank" rel="noopener noreferrer"><span>OKLCH</span></a>, удерживая постоянными тон и насыщенность и меняя только светлоту. Выведенные оттенки питают каждый токен <code>--color-brand-*</code> как в светлом, так и в тёмном режиме:',
      paletteOverrides:
        'Закрепите конкретные оттенки или переназначьте, какой выведенный оттенок лежит в основе каждой семантической роли:',
      paletteFocus:
        'Кольца фокуса следуют основному цвету. Если оттенок бренда напоминает ошибку или предупреждение, задайте фокусу собственный цвет:',
      paletteContrast:
        'Каждая пара ролей бренда (текст на поверхности, поверхность на фоне) проверяется на соответствие <a href="https://www.w3.org/TR/WCAG22/" target="_blank" rel="noopener noreferrer"><span>WCAG 2.2 Level AA</span></a> при инициализации. Несоответствующая комбинация выбрасывает ошибку до загрузки приложения, поэтому проблема контраста в цвете бренда выявляется при запуске, а не в продакшене.',
      paletteBuilderIntro: 'Создавайте и просматривайте палитру визуально в',
      paletteBuilderLink: 'конструкторе темы',
      elevationDrop: 'Отбрасываемые тени',
      elevationRelief: 'Фаска и углубление',
      elevationReliefBefore:
        '<code>--shadow-bevel</code> сочетает внутреннюю подсветку (сверху) с внутренней тенью (снизу) для поверхностей, которые должны читаться как приподнятые. <code>--shadow-well</code> инвертирует освещение для утопленного вида. Комбинируйте с <code>--shadow-*</code> для рассеянной тени: <code>box-shadow: var(--shadow-bevel), var(--shadow-sm);</code>',
      colorsPrimary: 'Основной',
      colorsSecondary: 'Дополнительный',
      colorsNeutral: 'Нейтральный',
      colorsSemantic: 'Семантический',
      typographyFamilies: 'Семейства',
      typographySizes: 'Размеры',
      typographyWeights: 'Начертания',
      typographyComposites: 'Составные стили',
      typographyCompositesBefore:
        'Составные токены объединяют размер, начертание, межстрочный интервал (а иногда и семейство) для конкретной роли. <code>--text-section-heading-*</code> это первый составной токен, закрепляющий font-family. Используйте его для подзаголовка <code>&lt;h2&gt;</code> на страницах документации и маркетинга.',
      typographySectionHeadingSample: 'Заголовок раздела голоса бренда',
      motionSimulate: 'Симулировать',
      motionDurations: 'Длительности',
      motionEasings: 'Функции плавности',
      integrationsIntro:
        'Все перечисленные выше дизайн-токены не зависят от фреймворка. Для проектов без Angular просто передайте самодостаточное руководство по интеграции своему ИИ-агенту или позвольте ему напрямую использовать машиночитаемый экспорт токенов.',
    },
    icons: {
      metaTitle: 'Иконки | Eagami UI',
      metaDescription: 'Набор иконок, поставляемый с @eagami/ui.',
      title: 'Иконки',
      lede: 'Самостоятельные компоненты Angular, которые наследуют свой цвет и масштабируются по <code>font-size</code>, поэтому отрисовываются в любом размере. Большинство получено из <a href="https://feathericons.com/" target="_blank" rel="noopener noreferrer"><span>Feather Icons</span></a> авторства <a href="https://github.com/colebemis" target="_blank" rel="noopener noreferrer"><span>Cole Bemis</span></a> по <a href="https://github.com/feathericons/feather/blob/master/LICENSE" target="_blank" rel="noopener noreferrer"><span>лицензии MIT</span></a>; остальные это оригинальные иконки Eagami UI. Иконки Feather также можно рисовать более тонкими или более толстыми штрихами. Нажмите на иконку, чтобы скопировать её селектор.',
      filterLabel: 'Фильтровать иконки',
      filterPlaceholder: 'Поиск иконок',
      filterClearLabel: 'Очистить поиск',
      categoryFeather: 'Feather',
      categoryEagami: 'Eagami UI',
      categoryBrand: 'Бренды',
      countAll: count => `${count} иконок`,
      countFiltered: (shown, total) => `${shown} из ${total} иконок`,
      noResults: 'Нет иконок, соответствующих вашему запросу',
      brandTitle: 'Иконки брендов',
      brandIntro:
        'Иконки брендов в списке ниже изображают товарные знаки третьих сторон и предоставляются только для номинативного использования, то есть для идентификации бренда, который они представляют в интерфейсе (кнопка «Войти через Google», ссылка «Поделиться в Facebook» и т. п.). Они не лицензированы для общего декоративного использования. Потребители обязаны следовать рекомендациям каждого бренда:',
      brandLinks: {
        brandAssets: 'Материалы бренда',
        brandCenter: 'Центр бренда',
        brandGuidelines: 'Руководство по бренду',
        brandResources: 'Ресурсы бренда',
        brandToolkit: 'Набор материалов бренда',
        brandingGuidelines: 'Руководство по брендингу',
        cncfBrandGuidelines: 'Руководство по бренду CNCF',
        designGuidelines: 'Руководство по дизайну',
        logoAndBrandAssets: 'Логотип и материалы бренда',
        logoAndUsage: 'Логотип и его использование',
        logoCenter: 'Центр логотипов',
        logosAndGraphics: 'Логотипы и графика',
        logosAndUsage: 'Логотипы и их использование',
        logosAndUsagePolicy: 'Правила использования логотипов',
        mediaKit: 'Медиакит',
        mediaResources: 'Материалы для СМИ',
        pressKit: 'Пресс-кит',
        signInBrandingGuidelines: 'Руководство по оформлению кнопки входа',
        trademarkAndBrandGuidelines: 'Правила использования товарных знаков и бренда',
        website: 'Сайт',
      },
    },
    i18n: {
      metaTitle: 'Интернационализация | Eagami UI',
      metaDescription:
        'Встроенный текст компонентов на 15 языках с переключением во время выполнения и переопределением отдельных строк.',
      title: 'Интернационализация',
      lede: 'Каждая встроенная строка (ARIA-метки, плейсхолдеры, пустые состояния, элементы управления выбором даты) поставляется на 15 языках. Задайте один для всего приложения, переключайте во время выполнения или переопределяйте отдельные строки.',
      supportedHeading: 'Поддерживаемые языки',
      quickSetupHeading: 'Быстрая настройка',
      quickSetupBefore:
        'Добавьте <code>provideEagamiUi()</code> в конфигурацию приложения и зарегистрируйте используемые языки через <code>locales</code>. Английский включён всегда, а в сборку добавляются только те языки, которые вы регистрируете.',
      lazyHeading: 'Ленивая загрузка',
      lazyBefore:
        'Зарегистрируйте <code>localeLoaders</code> вместо <code>locales</code>: язык загружается при первой активации и не попадает в начальный бандл. Направьте каждый загрузчик на модуль, реэкспортирующий один языковой пакет, а если переключение должно быть мгновенным, предзагрузите его через <code>loadLocale()</code>.',
      liveDemoHeading: 'Живая демонстрация',
      liveDemoIntro:
        'Выберите язык и понаблюдайте, как компоненты ниже подхватывают соответствующие строки и форматирование даты.',
      runtimeSwitchHeading: 'Переключение во время выполнения',
      runtimeSwitchBefore:
        'Внедрите <code>EagamiI18nService</code> и вызовите <code>setLocale()</code>. Активный язык это сигнал, поэтому каждый компонент перерисовывается с новыми строками без перезагрузки.',
      perStringHeading: 'Переопределение отдельных строк',
      perStringBefore:
        'Передайте объект <code>messages</code> вместе с языком, чтобы заменить отдельные строки. Всё, что вы опустите, откатывается к значениям по умолчанию для данного языка.',
      perStringAfter:
        'Большинство компонентов также предоставляют отдельные входные параметры для сообщений (например, <code>placeholder</code> у <code>&lt;ea-dropdown&gt;</code>) для разовых переопределений в месте вызова.',
      frenchSpacingHeading: 'Помощник для французских пробелов',
      frenchSpacingBody:
        'Французская типографика требует узкого неразрывного пробела перед <code>? ! : ; »</code> и после <code>«</code>. Экспортируемый помощник <code>frenchSpacing()</code> преобразует обычные пробелы в ваших собственных французских строках (библиотека обрабатывает свои встроенные французские сообщения внутри).',
      demoLocaleLabel: 'Язык',
      demoDirectionLabel: 'Направление',
    },
    accessibility: {
      metaTitle: 'Доступность | Eagami UI',
      metaDescription:
        'Соответствие WCAG 2.2 AA, полная поддержка клавиатуры и компоненты, дружественные к программам чтения с экрана, с проверкой при каждом релизе.',
      title: 'Доступность',
      lede: 'Каждый компонент построен по ведущим стандартам веб-доступности: корректная семантика, полная поддержка клавиатуры, управление фокусом и объявления для программ чтения с экрана работают из коробки.',
      conformanceHeading: 'Соответствие',
      conformanceBody:
        'Библиотека придерживается <a href="https://www.w3.org/TR/WCAG22/" target="_blank" rel="noopener">WCAG 2.2 Level AA</a>, стандарта, которому обязаны соответствовать большинство организаций, и следует официальным рекомендациям W3C для каждого вида элементов управления, от диалогов и меню до слайдеров и пикеров дат. Объявления для программ чтения с экрана поставляются на всех поддерживаемых языках, поэтому ассистивные технологии всегда говорят на языке пользователя.',
      builtInHeading: 'Встроенная доступность',
      builtInItems: [
        {
          title: 'Семантика',
          body: 'Нативные элементы там, где это возможно, и явные ARIA-роли, состояния и свойства там, где нет. Состояния вроде expanded, selected, checked, invalid и busy всегда доступны программно, а не только через оформление.',
        },
        {
          title: 'Поддержка клавиатуры',
          body: 'Полные клавиатурные паттерны APG: перемещаемый tabindex, навигация стрелками, Home и End, Escape для закрытия и Enter или пробел для активации, с учётом RTL при обработке стрелок.',
        },
        {
          title: 'Управление фокусом',
          body: 'Модальные окна и пикеры удерживают фокус, пока открыты, и возвращают его триггеру при закрытии. Индикаторы фокуса всегда видимы и никогда не подавляются.',
        },
        {
          title: 'Объявления для программ чтения с экрана',
          body: 'Тосты, оповещения, ошибки валидации и изменения асинхронного состояния объявляются через живые области с подходящим уровнем вежливости.',
        },
        {
          title: 'Уменьшенная анимация',
          body: 'Анимации повсюду учитывают медиазапрос prefers-reduced-motion.',
        },
        {
          title: 'Контрастность',
          body: 'Светлая и тёмная темы по умолчанию соответствуют требованиям WCAG к контрастности, а инструменты темизации помечают сочетания, не дотягивающие до AA.',
        },
      ],
      labelsHeading: 'Доступные имена',
      labelsBefore:
        'Компоненты, отображающие текст, именуют себя сами. Всё, что состоит только из иконки или является графическим, предоставляет входной параметр <code>aria-label</code> (с локализованными значениями по умолчанию для встроенных элементов управления, таких как кнопки очистки, закрытия и скрытия), а поля форм автоматически связывают <code>label</code>, подсказки и сообщения об ошибках с элементом управления через <code>aria-describedby</code>.',
      labelsAfter:
        'Укажите <code>label</code> или <code>aria-label</code> для элементов управления без видимого текста, а компонент позаботится об остальном: имена, подсказки и сообщения об ошибках остаются связанными автоматически.',
      testingHeading: 'Проверка при каждом релизе',
      testingBody:
        'Каждый компонент проверяется по отраслевым правилам доступности при каждом изменении, а релиз выходит только тогда, когда пройдены все проверки, поэтому доступность, которую вы видите здесь, сохраняется по мере развития библиотеки.',
    },
    component: {
      metaTitle: name => `Компонент ${name} | Eagami UI`,
      metaDescription: name =>
        `Компонент Angular ${name}: живая демонстрация, справочник API и темизация через CSS-переменные.`,
      names: {
        accordion: 'Аккордеон',
        alert: 'Оповещение',
        autocomplete: 'Автодополнение',
        avatar: 'Аватар',
        'avatar-editor': 'Редактор аватара',
        'avatar-group': 'Группа аватаров',
        badge: 'Значок',
        'bar-chart': 'Столбчатая диаграмма',
        breadcrumbs: 'Хлебные крошки',
        button: 'Кнопка',
        calendar: 'Календарь',
        'candlestick-chart': 'Свечной график',
        card: 'Карточка',
        carousel: 'Карусель',
        checkbox: 'Флажок',
        'code-input': 'Ввод кода',
        'color-picker': 'Выбор цвета',
        'command-palette': 'Палитра команд',
        'copy-button': 'Кнопка копирования',
        'data-table': 'Таблица данных',
        'date-picker': 'Выбор даты',
        'date-time-picker': 'Выбор даты и времени',
        dialog: 'Диалог',
        divider: 'Разделитель',
        drawer: 'Выдвижная панель',
        dropdown: 'Выпадающий список',
        'eagami-wordmark': 'Логотип Eagami',
        'empty-state': 'Пустое состояние',
        'file-uploader': 'Загрузка файлов',
        'form-field': 'Поле формы',
        gauge: 'Шкала',
        heatmap: 'Тепловая карта',
        input: 'Поле ввода',
        lightbox: 'Просмотр фотографий',
        'line-chart': 'Линейный график',
        menu: 'Меню',
        'multi-select': 'Множественный выбор',
        'number-input': 'Числовое поле',
        paginator: 'Пагинация',
        'pie-chart': 'Круговая диаграмма',
        popover: 'Поповер',
        'progress-bar': 'Индикатор выполнения',
        radio: 'Радиокнопка',
        'range-slider': 'Ползунок диапазона',
        rating: 'Рейтинг',
        'scatter-chart': 'Точечная диаграмма',
        segmented: 'Сегментированный переключатель',
        skeleton: 'Скелетон',
        slider: 'Ползунок',
        'sortable-list': 'Сортируемый список',
        sparkline: 'Спарклайн',
        spinner: 'Индикатор загрузки',
        splitter: 'Разделитель панелей',
        stat: 'Показатель',
        stepper: 'Пошаговый индикатор',
        switch: 'Переключатель',
        'table-of-contents': 'Оглавление',
        tabs: 'Вкладки',
        tag: 'Тег',
        'tag-input': 'Поле тегов',
        textarea: 'Многострочное поле',
        'time-picker': 'Выбор времени',
        timeline: 'Временная шкала',
        toast: 'Всплывающее уведомление',
        'toggle-chip': 'Переключаемый чип',
        tooltip: 'Подсказка',
        'transfer-list': 'Список переноса',
        tree: 'Дерево',
        treemap: 'Древовидная карта',
        'virtual-list': 'Виртуальный список',
        'waterfall-chart': 'Каскадная диаграмма',
      },
      demoHeading: 'Демо',
      notFoundTitle: 'Компонент не найден',
      notFoundBody: 'Выберите компонент на боковой панели или',
      notFoundLink: 'вернитесь к введению',
      sectionHeadings: {
        basic: 'базовый',
        variants: 'варианты',
        sizes: 'размеры',
        states: 'состояния',
        disabled: 'отключённый',
        dismissible: 'закрываемый',
        clearable: 'очищаемый',
        hintAndError: 'подсказка и ошибка',
        withHint: 'с подсказкой',
        withError: 'с ошибкой',
        withLabel: 'с меткой',
        withIcons: 'с иконками',
        withFooter: 'с подвалом',
        withPaginator: 'с пагинатором',
        withDisabledItem: 'с отключённым элементом',
        withDisabledTab: 'с отключённой вкладкой',
        required: 'обязательный',
        requiredWithHint: 'обязательный с подсказкой',
        horizontal: 'горизонтальный',
        vertical: 'вертикальный',
        single: 'одиночный',
        multi: 'множественный',
        circle: 'круг',
        square: 'квадрат',
        shapes: 'формы',
        shapesAndFallbacks: 'формы и запасные варианты',
        chevronSeparator: 'разделитель-шеврон',
        slashSeparator: 'разделитель-слеш',
        twoLevels: 'два уровня',
        fourDigitPin: '4-значный PIN',
        defaultHeading: 'по умолчанию',
        stripedAndBordered: 'полосатый и с рамкой',
        compactDensity: 'компактная плотность',
        tinyList: 'крошечный список',
        stickyHeader: 'закреплённый заголовок',
        emptyState: 'пустое состояние',
        formatVariants: 'варианты формата',
        minMax: 'мин и макс',
        positions: 'позиции',
        trigger: 'триггер',
        alignLeft: 'выравнивание: влево',
        alignCenter: 'выравнивание: по центру',
        manyPages: 'много страниц',
        minimal: 'минимальный',
        indeterminate: 'неопределённый',
        noResize: 'без изменения размера',
        resizing: 'изменение размера',
        disabledAndReadonly: 'отключённый и только для чтения',
        password: 'пароль',
        autocompleteSection: 'автозаполнение',
        twoOptions: 'два варианта',
        fullWidth: 'на всю ширину',
        minLengthMaxResults: 'мин. длина и макс. результаты',
        removable: 'удаляемый',
        minMaxLabels: 'метки мин/макс',
        underline: 'подчёркивание',
        filled: 'заливка',
        rect: 'прямоугольник',
        inlineLayout: 'строчный макет',
        noResults: 'нет результатов',
        titleOnly: 'только заголовок',
        iconTrigger: 'триггер-иконка',
        placements: 'размещения',
        canvasSizes: 'размеры холста',
        cappedChipCount: 'ограниченное число чипов',
        customIcon: 'своя иконка',
        customIconAndColor: 'своя иконка и цвет',
        customLabel: 'своя метка',
        halfSteps: 'половинные шаги',
        customSize: 'свой размер',
        linearFlow: 'линейный поток',
        manyLevels: 'много уровней',
        notAnimated: 'без анимации',
        outputFormats: 'форматы вывода',
        numberOfStars: 'количество звёзд',
        minimumOne: 'минимум 1 звезда',
        quarterHourSteps: 'шаги по четверти часа',
        readonly: 'только для чтения',
        singleFile: 'один файл',
        stepped: 'со ступенями',
        sundayStart: 'начало с воскресенья',
        twelveHourFormat: '12-часовой формат',
        twoActions: 'два действия',
        withCompletedSteps: 'с завершёнными шагами',
        withConstraints: 'с ограничениями',
        withInitialValue: 'с начальным значением',
        withMaxlength: 'с максимальной длиной',
        withMaxHeight: 'с максимальной высотой',
        withMinMaxLabels: 'с метками мин/макс',
        withOptionalStep: 'с необязательным шагом',
        withSeconds: 'с секундами',
        withSelection: 'с выбором',
        withoutAlpha: 'без альфа-канала',
        withoutSearch: 'без поиска',
        withoutSelectAll: 'без «выбрать всё»',
        wrapping: 'с переносом',
      },
      common: {
        small: 'Маленький',
        medium: 'Средний',
        large: 'Большой',
        cancel: 'Отмена',
        save: 'Сохранить',
        close: 'Закрыть',
        confirm: 'Подтвердить',
        rightClickHere: 'Щёлкните здесь правой кнопкой',
        disabled: 'Отключено',
        defaultLabel: 'По умолчанию',
        successLabel: 'Успех',
        warningLabel: 'Предупреждение',
        errorLabel: 'Ошибка',
        infoLabel: 'Информация',
        heading: 'Заголовок',
        content: 'Содержимое',
        icon: 'Иконка',
        time: 'Время',
        current: 'Текущий',
        emphasized: 'Выделенный',
        shortcut: 'Сочетание клавиш',
        group: 'Группа',
        optionLabel: 'Метка варианта',
        segmentText: 'Текст сегмента',
        addItem: 'Добавить элемент',
        deleteItem: 'Удалить элемент',
        addOption: 'Добавить вариант',
        deleteOption: 'Удалить вариант',
        addCommand: 'Добавить команду',
        deleteCommand: 'Удалить команду',
        addSegment: 'Добавить сегмент',
        deleteSegment: 'Удалить сегмент',
        description: 'Описание',
        label: 'Метка',
        addRow: 'Добавить строку',
        deleteRow: 'Удалить строку',
        addColumn: 'Добавить столбец',
        deleteColumn: 'Удалить столбец',
        addSeries: 'Добавить серию',
        deleteSeries: 'Удалить серию',
        columnLabel: 'Подпись столбца',
        rowLabel: 'Подпись строки',
        link: 'Ссылка',
        completed: 'Завершён',
        count: 'Счётчик',
        errorMsg: 'Сообщение об ошибке',
        sortable: 'Сортируемый',
        newItem: 'Новый элемент',
        addInside: 'Добавить элемент внутрь',
        series: 'Серии',
        seriesName: 'Название серии',
        data: 'Данные',
        typedHint: 'Подсказка в поле',
        value: 'Значение',
        variant: 'Вариант',
        optional: 'Необязательно',
        alignment: 'Выравнивание',
        initials: 'Инициалы',
        altText: 'Альтернативный текст',
        imageSource: 'Источник изображения',
        saveAs: format => `Сохранить как ${format}`,
      },
      demos: {
        splitter: {
          foldersLabel: 'Папки',
          messagesLabel: 'Письма',
          readingLabel: 'Чтение',
          foldersText: 'Входящие, черновики и отправленные',
          messagesText: 'Пикник в воскресенье',
          readingText: 'Встретимся у озера в полдень? Я принесу хлеб и сыр.',
          minField: 'Наименьший размер (%)',
          collapsibleField: 'Закрывается',
        },
        tableOfContents: {
          article: 'Выходные на острове',
          travel: 'Как добраться',
          ferry: 'На пароме',
          bicycle: 'На велосипеде',
          sights: 'Что посмотреть',
          food: 'Где поесть',
          paragraph:
            'Первый паром отходит в восемь, переправа занимает час, и всю дорогу рядом чайки. Возьмите свитер, ведь ветер сильнее, чем кажется, и что-нибудь почитать.',
          levelField: 'Уровень',
        },
        sortableList: {
          plants: 'Полить цветы',
          dog: 'Погулять с собакой',
          breakfast: 'Приготовить завтрак',
          letters: 'Ответить на письма',
          chapter: 'Прочитать главу',
        },
        tree: { onDemand: 'Загрузка по требованию' },
        tagInput: {
          tomatoes: 'Помидоры',
          basil: 'Базилик',
          garlic: 'Чеснок',
          mozzarella: 'Моцарелла',
          oliveOil: 'Оливковое масло',
          oregano: 'Орегано',
          suggestions: 'Подсказки',
          tooShort: (tag, min) => `Короче ${min} симв.: ${tag}`,
        },
        lightbox: {
          thumbnailField: 'Источник миниатюры',
          captionField: 'Подпись',
          lighthouseAlt: 'Каменный маяк под облачным небом',
          shedAlt: 'Зелёный велосипед у деревянного сарая',
          raspberriesAlt: 'Малина на деревянном выступе',
          villageAlt: 'Белые дома на склоне над морем',
          blossomAlt: 'Розовые цветы на ветке',
          harvestAlt: 'Трактор везёт тюки сена по полю',
          lighthouseCaption: 'Маяк',
          shedCaption: 'Садовый сарай',
          raspberriesCaption: 'Малина',
          villageCaption: 'Деревня на острове',
          blossomCaption: 'Весенние цветы',
          harvestCaption: 'Урожай',
        },
        calendar: {
          marksLabel: 'Отмеченные дни',
          dateLabel: 'Дата',
          bookClub: 'Книжный клуб',
          market: 'Фермерский рынок',
          openMic: 'Вечер открытого микрофона',
        },
        carousel: {
          lakeTitle: 'Вид на озеро',
          lakeText: 'Спокойная вода и длинная ровная тропа вдоль берега.',
          riverTitle: 'Излучина реки',
          riverText: 'Следуйте за водой под деревьями.',
          ridgeTitle: 'Горный хребет',
          ridgeText: 'Крутой подъём, а внизу вся долина.',
          waterfallTitle: 'Скрытый водопад',
          waterfallText: 'Короткий подъём к прохладной зелёной заводи.',
          coastTitle: 'Скалистый берег',
          coastText: 'Морской воздух и чайки всю дорогу.',
        },
        accordion: {
          whatLabel: 'Что такое @eagami/ui?',
          whatBody:
            'Лёгкая, доступная библиотека компонентов Angular на основе CSS-переменных.',
          installLabel: 'Как её установить?',
          installBody:
            'Выполните pnpm add @eagami/ui, затем добавьте глобальную таблицу стилей в ваш angular.json.',
          themeLabel: 'Могу ли я настроить тему?',
          themeBody:
            'Да, переопределите любую CSS-переменную на :root или ограничьте переопределения отдельными компонентами.',
          sectionOneLabel: 'Раздел один',
          sectionOneBody:
            'В режиме multi несколько разделов могут быть открыты одновременно.',
          sectionTwoLabel: 'Раздел два',
          sectionTwoBody: 'Содержимое раздела два.',
          disabledSectionLabel: 'Отключённый раздел',
          disabledSectionBody: 'Это содержимое недоступно.',
          newSectionHeading: 'Новый раздел',
          newSectionContent: 'Новое содержимое',
          newBadge: 'Новое',
          expanded: 'Раскрыт',
        },
        alert: {
          defaultText: 'Это оповещение по умолчанию',
          successText: 'Ваши изменения сохранены',
          warningText: 'Ваш пробный период истекает через 3 дня',
          errorText: 'Что-то пошло не так, попробуйте ещё раз',
          infoText: 'Доступна новая версия',
          dismissibleText: 'Это оповещение можно закрыть',
          tooltipSuppressed:
            'На сенсорных устройствах всплывающие подсказки подавляются во избежание «залипающего» наведения. Откройте этот раздел на устройстве с мышью, чтобы увидеть демонстрации в действии.',
          message: 'Это сообщение уведомления.',
        },
        autocomplete: {
          startTyping: 'Начните вводить…',
          hintText: 'Начните вводить, чтобы увидеть совпадения',
          errorText: 'Выберите породу собаки',
          breedPlaceholder: 'Порода собаки…',
          minMaxLabel: 'Мин. 2 символа, макс. 3 результата',
          minMaxPlaceholder: 'Введите не менее 2 символов…',
          goldenRetriever: 'Золотистый ретривер',
          goldenRetrieverDescription: 'Ласков с детьми',
          germanShepherd: 'Немецкая овчарка',
          beagle: 'Бигль',
          beagleDescription: 'Идёт по любому следу',
          poodle: 'Пудель',
          boxer: 'Боксёр',
          dachshund: 'Такса',
          newBreed: 'Новая порода',
        },
        avatarEditor: {
          result: 'Результат:',
        },
        badge: {
          successText: 'Активно',
          warningText: 'Ожидание',
          newText: 'Новое',
        },
        button: {
          primary: 'Основная',
          secondary: 'Вторичная',
          ghost: 'Призрачная',
          danger: 'Опасная',
          toggleLoading: 'Переключить загрузку',
          fullWidth: 'На всю ширину',
          clickedToast: 'Кнопка нажата!',
        },
        card: {
          elevatedHeader: 'Приподнятая',
          elevatedBody: 'Карточка с тенью возвышения.',
          outlinedHeader: 'С обводкой',
          outlinedBody: 'Карточка с рамкой по контуру.',
          filledHeader: 'С заливкой',
          filledBody: 'Карточка с лёгким фоном.',
          cardWithFooterBody:
            'У этой карточки есть заголовок, тело и подвал с действиями.',
        },
        checkbox: {
          acceptTermsAndConditions: 'Принять условия использования',
          disabledChecked: 'Отключённый отмеченный',
          indeterminate: 'Неопределённый',
          iAgreeToTerms: 'Я согласен с условиями',
          subscribeToUpdates: 'Подписаться на обновления',
          subscribeHint: 'Раз в месяц приходит дайджест, без спама',
          acceptTermsLabel: 'Принять условия',
          acceptTermsError: 'Для продолжения необходимо принять условия',
        },
        codeInput: {
          verificationCodeLabel: 'Код подтверждения',
          verificationCodeHint: 'Проверьте почту на наличие 6-значного кода',
          verificationCodeError: 'Неверный код подтверждения',
          pinLabel: 'PIN',
          pinHint: 'Введите ваш 4-значный PIN',
        },
        colorPicker: {
          brandLabel: 'Цвет бренда',
          hintBrandColor: 'Используется как основной цвет бренда',
          errorRequired: 'Это поле обязательно',
          hexLabel: 'Формат HEX',
          rgbLabel: 'Формат RGB',
          hslLabel: 'Формат HSL',
          noAlphaHeading: 'Только непрозрачный',
          opaqueOnlyLabel: 'Сплошной цвет',
        },
        dataTable: {
          pinField: 'Закрепить',
          footerField: 'Итоговая строка',
          footerTotal: value => `Итого: ${value}`,
          footerAverage: value => `Среднее: ${value}`,
          tableColumnId: 'ID',
          tableColumnFirstName: 'Имя',
          tableColumnLastName: 'Фамилия',
          tableColumnAdmin: 'Админ',
          tableColumnPosts: 'Посты',
          rowMenuHint: 'Щёлкните строку правой кнопкой, чтобы увидеть её действия.',
          rowMenuLabel: 'Действия со строкой',
          rowMenuView: 'Подробнее',
          rowMenuDelete: 'Удалить',
          rowMenuToast: (action, name) => `Вы выбрали «${action}» для: ${name}.`,
        },
        datePicker: {
          shortcuts: 'Быстрый выбор',
          shortcut: 'Вариант',
          appointmentLabel: 'Запись',
          pickDatePlaceholder: 'Выберите дату…',
          hintAnyFutureDate: 'Выберите любую дату в будущем',
          errorRequired: 'Это поле обязательно',
          shortLabel: 'Короткий',
          mediumLabel: 'Средний',
          longLabel: 'Длинный',
          withinNextWeeksLabel: 'В течение следующих 3 недель',
          withinNextWeeksHint: '±1 неделя / +3 недели от сегодня',
        },
        dialog: {
          openButton: 'Открыть диалог',
          title: 'Заголовок диалога',
          body: 'Это тело диалога. Оно поддерживает любое содержимое, включая формы, текст и другие компоненты.',
          pressedToast: label => `Вы нажали «${label}».`,
          answeredToast: answer => `confirm() вернул ${answer}.`,
          dismissedToast: 'Вы закрыли диалог, ничего не выбрав.',
        },
        divider: {
          orLabel: 'или',
          sectionLabel: 'Раздел',
          leftLabel: 'Слева',
          rightLabel: 'Справа',
        },
        drawer: {
          openButton: 'Открыть выдвижную панель',
          rightButton: 'Справа',
          leftButton: 'Слева',
          topButton: 'Сверху',
          bottomButton: 'Снизу',
          rightTitle: 'Правая панель',
          rightBody: 'Выезжает с правого края, удобна для панелей с деталями.',
          leftTitle: 'Левая панель',
          leftBody: 'Выезжает слева, удобна для навигационных меню.',
          topTitle: 'Верхняя панель',
          topBody: 'Опускается сверху, удобна для уведомлений.',
          bottomTitle: 'Нижняя панель',
          bottomBody:
            'Поднимается снизу, часто используется на мобильных для листов действий.',
        },
        dropdown: {
          fruitLabel: 'Фрукт',
          fruitPlaceholder: 'Выберите фрукт…',
          hintFavourite: 'Выберите свой любимый',
          errorRequired: 'Это поле обязательно',
          selectPlaceholder: 'Выберите…',
        },
        emptyState: {
          noItemsTitle: 'Пока нет элементов',
          noItemsDescription: 'Начните, создав свой первый элемент.',
          createItem: 'Создать элемент',
          noResultsTitle: 'Результаты не найдены',
          noResultsDescription:
            'Попробуйте изменить поисковый запрос или фильтр, чтобы найти то, что ищете.',
          clearFilters: 'Очистить фильтры',
          nothingHereTitle: 'Здесь ничего нет',
        },
        fileUploader: {
          attachmentsLabel: 'Вложения',
          imagesLabel: 'Загрузить изображения',
          imagesHint: 'PNG или JPEG, до 2 МБ каждое, максимум 4 файла',
          resumeLabel: 'Загрузить резюме',
          customIconLabel: 'Прикрепить файлы',
          withHintHint: 'До 10 МБ на файл',
          withErrorText: 'Требуется хотя бы одно изображение',
        },
        formField: {
          emailPlaceholder: 'you@example.com',
        },
        input: {
          defaultLabel: 'По умолчанию',
          enterTextPlaceholder: 'Введите текст…',
          hintGuidance: 'Здесь размещается полезная подсказка',
          errorRequired: 'Это поле обязательно',
          readonlyLabel: 'Только для чтения',
          readonlyValue: 'Значение только для чтения',
          passwordLabel: 'Пароль',
          passwordPlaceholder: 'Введите ваш пароль…',
          passwordNoToggleLabel: 'Пароль (переключатель скрыт)',
          passwordNoTogglePlaceholder: 'Без переключателя видимости',
          emailLabel: 'Электронная почта',
          emailPlaceholder: 'you@example.com',
        },
        menu: {
          share: 'Поделиться',
          copyLink: 'Копировать ссылку',
          email: 'Эл. почта',
          submenuField: 'Подменю пункта',
          openButton: 'Открыть меню',
          edit: 'Редактировать',
          duplicate: 'Дублировать',
          archive: 'Архивировать',
          delete: 'Удалить',
          file: 'Файл',
          moreOptionsLabel: 'Больше опций',
          view: 'Просмотр',
          rename: 'Переименовать',
          newItem: 'Создать',
          open: 'Открыть',
          saveUnavailable: 'Сохранить (недоступно)',
          saveAs: 'Сохранить как',
          chosenToast: item => `Вы выбрали «${item}».`,
          sortBy: 'Сортировать по',
          sortName: 'Имя',
          sortDate: 'Дата изменения',
          sortSize: 'Размер',
          showHidden: 'Показывать скрытые файлы',
          typeField: 'Тип',
          checkedField: 'Отмечено',
          separatorField: 'Разделитель после',
        },
        popover: {
          openLabel: 'Открыть поповер',
          basicContent:
            'Плавающая поверхность, привязанная к своему триггеру. Используйте её как строительный блок для меню, выпадающих списков и пользовательских оверлеев.',
          placementTopLabel: 'сверху',
          placementTopStartLabel: 'сверху-в начале',
          placementTopEndLabel: 'сверху-в конце',
          placementBottomLabel: 'снизу',
          placementBottomStartLabel: 'снизу-в начале',
          placementBottomEndLabel: 'снизу-в конце',
          placementLeftLabel: 'слева',
          placementRightLabel: 'справа',
          placementTopContent: 'По центру над триггером',
          placementTopStartContent: 'Над триггером, выровнено по его левому краю',
          placementTopEndContent: 'Над триггером, выровнено по его правому краю',
          placementBottomContent: 'По центру под триггером',
          placementBottomStartContent: 'Под триггером, выровнено по его левому краю',
          placementBottomEndContent: 'Под триггером, выровнено по его правому краю',
          placementLeftContent: 'По центру слева от триггера',
          placementRightContent: 'По центру справа от триггера',
        },
        progressBar: {
          processing: 'Обработка…',
        },
        radio: {
          appleLabel: 'Яблоко',
          bananaLabel: 'Банан',
          cherryLabel: 'Вишня',
          optionALabel: 'Вариант A',
          optionBLabel: 'Вариант B',
          subscriptionPlanLabel: 'Тарифный план',
          freeLabel: 'Бесплатный',
          proLabel: 'Pro',
          enterpriseLabel: 'Корпоративный',
          deliverySpeedLabel: 'Скорость доставки',
          deliverySpeedHint: 'Выберите, как быстро вы хотите получить',
          standardLabel: 'Стандартная',
          expressLabel: 'Экспресс',
          accountTypeLabel: 'Тип аккаунта',
          accountTypeError: 'Выберите тип аккаунта',
          personalLabel: 'Личный',
          businessLabel: 'Бизнес',
        },
        rating: {
          experienceLabel: 'Оцените свой опыт',
          halfStepsLabel: 'Рейтинг с половинными шагами',
          halfStepsHint:
            'Нажмите на левую или правую половину звезды, чтобы задать приращение 0,5.',
          readonlyLabel: 'Средний рейтинг',
          withHintHint: 'Коснитесь звезды, чтобы задать рейтинг',
          withErrorText: 'Рейтинг обязателен',
          numberOfStarsLabel: 'Оцените',
          customIconLabel: 'Насколько вам нравится?',
        },
        segmented: {
          viewLabel: 'Вид',
          themeLabel: 'Тема',
          themeHint: 'Влияет на всё приложение',
          layoutLabel: 'Макет',
          layoutError: 'Необходимо выбрать макет',
          viewOptionList: 'Список',
          viewOptionGrid: 'Сетка',
          viewOptionKanban: 'Канбан',
          themeOptionLight: 'Светлая',
          themeOptionDark: 'Тёмная',
        },
        slider: {
          volumeLabel: 'Громкость',
          brightnessLabel: 'Яркость',
          withHintLabel: 'С подсказкой',
          sliderHint: 'Перетащите ползунок или используйте клавиши-стрелки для настройки',
          withErrorLabel: 'С ошибкой',
          sliderError: 'Выберите значение выше 50',
        },
        switch: {
          enableNotificationsLabel: 'Включить уведомления',
          disabledOnLabel: 'Отключён во включённом состоянии',
          confirmConsentLabel: 'Подтвердить согласие',
          marketingEmailsLabel: 'Маркетинговые письма',
          marketingEmailsHint: 'Отписаться можно в любое время',
          twoFactorAuthLabel: 'Двухфакторная аутентификация',
          twoFactorAuthError: 'Двухфакторная аутентификация должна быть включена',
        },
        tabs: {
          account: 'Аккаунт',
          accountContent: 'Содержимое настроек аккаунта',
          security: 'Безопасность',
          securityContent: 'Содержимое настроек безопасности',
          notifications: 'Уведомления',
          notificationsContent: 'Настройки уведомлений',
          overview: 'Обзор',
          overviewContent: 'Содержимое обзора',
          analytics: 'Аналитика',
          analyticsContent: 'Содержимое аналитики',
          reports: 'Отчёты',
          reportsContent: 'Содержимое отчётов',
          general: 'Общие',
          generalContent: 'Общие настройки',
          billing: 'Оплата',
          billingContent: 'Платёжные данные',
          admin: 'Админ',
          adminContent: 'Панель администратора',
        },
        tag: {
          disabledSuccess: 'Отключённый успех',
        },
        textarea: {
          messageLabel: 'Сообщение',
          messagePlaceholder: 'Введите ваше сообщение…',
          hintMaxCharacters: 'Максимум 500 символов',
          errorRequired: 'Это поле обязательно',
          fixedSizeLabel: 'Фиксированный размер',
          fixedSizePlaceholder: 'Размер изменить нельзя',
          readonlyLabel: 'Только для чтения',
          readonlyValue: 'Содержимое только для чтения',
        },
        toast: {
          message: variant => `Это тост варианта ${variant}`,
          segmentsLabel: 'Сегменты',
          movedSegment: 'Перемещено: ',
          roadmapSegment: 'Дорожная карта на 3-й квартал',
          toSegment: ' в ',
          archivedSegment: 'Архив проектов',
          title: 'Проект обновлён',
          action: 'Отменить',
          actionPressed: label => `Нажато «${label}»`,
          newSegment: ' новый сегмент',
        },
        tooltip: {
          triggerLabel: '(наведите на меня)',
          templateTriggerLabel: '(наведите для подсказки из шаблона)',
          templateTipStatus: 'Сейчас в сети',
          topLabel: 'Сверху',
          topTooltip: 'Подсказка сверху',
          bottomLabel: 'Снизу',
          bottomTooltip: 'Подсказка снизу',
          leftLabel: 'Слева',
          leftTooltip: 'Подсказка слева',
          rightLabel: 'Справа',
          rightTooltip: 'Подсказка справа',
          templateTip: 'Подсказка с шаблоном',
          name: 'Имя',
          role: 'Роль',
          company: 'Компания',
          location: 'Местоположение',
          status: 'Статус',
        },
        transferList: {
          sourceLabel: 'Доступно',
          targetLabel: 'Выбрано',
          roleAdmin: 'Админ',
          roleEditor: 'Редактор',
          roleViewer: 'Наблюдатель',
          roleGuest: 'Гость',
          roleBilling: 'Биллинг',
          roleOwner: 'Владелец',
        },
        virtualList: {
          row: 'Строка',
          detail: 'Сгенерированная запись #{n}',
          scrollPosition: (first, total) =>
            `Показана строка ${first.toLocaleString('ru-RU')} из ${total.toLocaleString('ru-RU')}`,
        },
        commandPalette: {
          hint: 'Нажмите Ctrl + K (или Cmd + K), чтобы открыть палитру команд в любом месте этой страницы.',
          openButton: 'Открыть палитру команд',
          executedToast: label => `Выполнено: ${label}`,
          newFile: 'Новый файл',
          openFile: 'Открыть файл',
          save: 'Сохранить',
          find: 'Найти',
          replace: 'Заменить',
          undo: 'Отменить',
          toggleTheme: 'Сменить тему',
          toggleThemeDescription: 'Переключение между светлой и тёмной темой',
          lockWorkspace: 'Заблокировать рабочую область',
          lockWorkspaceDescription: 'Сейчас отключено (функция в бета-версии)',
          fileGroup: 'Файл',
          editGroup: 'Редактировать',
          newCommand: 'Новая команда',
        },
        avatarEditorActions: {
          avatarUpdatedToast: 'Аватар обновлён',
        },
        stepper: {
          accountLabel: 'Аккаунт',
          accountContent: 'Шаг 1: данные аккаунта.',
          profileLabel: 'Профиль',
          profileContent: 'Шаг 2: данные профиля.',
          reviewLabel: 'Проверка',
          reviewContent: 'Шаг 3: проверка и отправка.',
        },
        timeline: {
          orderPlaced: 'Заказ оформлен',
          orderPlacedDescription: 'Оплата подтверждена, чек отправлен.',
          packed: 'Упаковано',
          packedDescription: 'Товары собраны и упакованы на складе.',
          outForDelivery: 'Передано курьеру',
          outForDeliveryDescription: 'Курьер уже в пути.',
          delivered: 'Доставлено',
          deliveredDescription: 'Ожидается до конца дня.',
          newEvent: 'Новое событие',
          newEventDescription: 'Новое описание',
        },
        barChart: {
          fiction: 'Романы',
          nonFiction: 'Нон-фикшн',
          comics: 'Комиксы',
          seasons: ['Весна', 'Лето', 'Осень', 'Зима'],
          category: 'Категория',
          referenceLines: 'Опорные линии',
          goal: 'Цель',
          value: 'Значение',
        },
        candlestickChart: {
          candles: 'Свечи',
          period: 'Период',
          open: 'Открытие',
          high: 'Максимум',
          low: 'Минимум',
          close: 'Закрытие',
          volume: 'Объём',
          referenceLines: 'Опорные линии',
          buyPrice: 'Цена покупки',
          price: 'Цена',
        },
        waterfallChart: {
          steps: 'Шаги',
          step: 'Шаг',
          value: 'Значение',
          total: 'Итог',
          referenceLines: 'Опорные линии',
          opening: 'Начало года',
          closing: 'Конец года',
          signUps: 'Подписки',
          referrals: 'Рекомендации',
          unsubscribed: 'Отписки',
          event: 'Живое мероприятие',
          inactive: 'Неактивные',
          goal: 'Цель',
        },
        lineChart: {
          visitors: 'Посетители',
          signUps: 'Регистрации',
          months: ['янв.', 'февр.', 'март', 'апр.', 'май', 'июнь', 'июль', 'авг.'],
          points: 'Точки',
          ticks: 'Деления оси X',
          xPosition: 'Позиция X',
          value: 'Значение',
          tooltipTitle: 'Заголовок подсказки',
          referenceLines: 'Опорные линии',
          average: 'Среднее',
        },
        pieChart: {
          desktop: 'Компьютер',
          mobile: 'Телефон',
          tablet: 'Планшет',
          other: 'Другое',
          slices: 'Сегменты',
          slice: 'Сегмент',
          value: 'Значение',
        },
        sparkline: {
          values: 'Значения',
          valuesHint: 'Числа через запятую',
        },
        stat: {
          sparkline: 'Значения спарклайна',
          sparklineHint: 'Числа через запятую',
        },
        gauge: {
          bands: 'Диапазоны',
          from: 'От',
          to: 'До',
          low: 'Тихо',
          medium: 'Разговор',
          high: 'Громко',
          unit: 'дБ',
        },
        treemap: {
          folders: 'Папки',
          folder: 'Папка',
          value: 'Размер (ГБ)',
          change: 'Изменение (%)',
          videos: 'Видео',
          photos: 'Фотографии',
          backups: 'Резервные копии',
          games: 'Игры',
          apps: 'Приложения',
          music: 'Музыка',
          documents: 'Документы',
          downloads: 'Загрузки',
        },
        scatterChart: {
          dayHikes: 'Однодневные походы',
          overnightHikes: 'Походы с ночёвкой',
          trail: 'Маршрут',
          distance: 'Расстояние',
          climb: 'Подъём',
          duration: 'Время',
          climbLines: 'Опорные линии подъёма',
          distanceLines: 'Опорные линии расстояния',
          steep: 'Круто',
          dayLimit: 'Предел на день',
          lakeLoop: 'Вокруг озера',
          forestPath: 'Лесная тропа',
          ridgeWalk: 'Прогулка по хребту',
          summitClimb: 'Восхождение на вершину',
          coastalPath: 'Прибрежная тропа',
          valleyTrail: 'Маршрут по долине',
          glacierHut: 'Приют у ледника',
        },
      },
      playground: {
        preview: 'Предпросмотр',
        controls: 'Элементы управления',
        reset: 'Сбросить',
        code: 'Код',
        apiReference: 'Справочник API',
        inputs: 'Входные параметры',
        outputs: 'Выходные параметры',
        methods: 'Методы',
        colName: 'Имя',
        colType: 'Тип',
        colDefault: 'По умолчанию',
        colDescription: 'Описание',
        errorMessagesDescription:
          'Переопределяет сообщение валидации для каждого ключа ошибки привязанного элемента формы; для незаданных ключей используется локализованное значение по умолчанию, а ключ со значением null скрывает эту ошибку.',
        showErrorsOnDescription:
          'Определяет, когда появляется ошибка валидации: change (по умолчанию) после того, как пользователь изменил поле и покинул его, blur сразу, как только он покидает поле, даже без изменений, touch так же, но и во время редактирования; если не задано, действует общая опция forms из provideEagamiUi.',
        ariaLabelDescription:
          'Доступное имя, объявляемое ассистивными технологиями, когда компонент не отрисовывает видимую метку.',
        focusDescription: 'Переводит фокус клавиатуры на элемент управления.',
        saveDescription:
          'Скачивает график в его текущем виде как изображение png или svg с легендой, цветами и шрифтами, либо его данные как csv.',
        toFileDescription:
          'Возвращает то, что скачал бы save, чтобы загрузить куда-то или поделиться.',
        labelHelpDescription:
          'Справка, которая открывается кнопкой информации рядом с меткой, в виде обычного текста или шаблона.',
        triggerErrorLabel: 'Вызвать ошибку',
        requiredBadge: 'обязательно',
        twoWayBadge: 'двусторонняя',
        rangeHint: { between: 'до', min: 'Мин', max: 'Макс' },
        knobLabels: {
          splitter: {
            orientation: 'Ориентация',
            disabled: 'Отключено',
          },
          'table-of-contents': {
            size: 'Размер',
            heading: 'Заголовок',
            minLevel: 'Верхний уровень',
            maxLevel: 'Нижний уровень',
            offset: 'Отступ сверху',
          },
          'sortable-list': {
            label: 'Метка',
            hint: 'Подсказка',
            size: 'Размер',
            disabled: 'Отключено',
            readonly: 'Только для чтения',
            required: 'Обязательно',
            optional: 'Необязательно',
            labelIcon: 'Иконка метки',
          },
          'tag-input': {
            label: 'Метка',
            placeholder: 'Плейсхолдер',
            size: 'Размер',
            disabled: 'Отключено',
            readonly: 'Только для чтения',
            required: 'Обязательно',
            optional: 'Необязательно',
            labelIcon: 'Иконка метки',
            hint: 'Подсказка',
            maxTags: 'Максимум тегов',
            minTagLength: 'Самый короткий тег',
            separators: 'Разделители',
          },
          lightbox: {
            ariaLabel: 'Доступное имя',
            size: 'Размер',
            loop: 'По кругу',
          },
          calendar: {
            label: 'Метка',
            mode: 'Режим',
            size: 'Размер',
            weekStartsOn: 'Начало недели',
            minDate: 'Самая ранняя дата',
            maxDate: 'Самая поздняя дата',
            disabledDates: 'Отключённые даты',
            disabled: 'Отключено',
            readonly: 'Только для чтения',
            required: 'Обязательно',
            optional: 'Необязательно',
            disableMondays: 'Отключить понедельники',
            disableTuesdays: 'Отключить вторники',
            disableWednesdays: 'Отключить среды',
            disableThursdays: 'Отключить четверги',
            disableFridays: 'Отключить пятницы',
            disableSaturdays: 'Отключить субботы',
            disableSundays: 'Отключить воскресенья',
            labelIcon: 'Иконка метки',
          },
          carousel: {
            ariaLabel: 'Доступное имя',
            size: 'Размер',
            interval: 'Время на слайд',
            loop: 'По кругу',
            autoplay: 'Автопрокрутка',
            slidesPerView: 'Слайдов на экране',
            minSlideWidth: 'Мин. ширина слайда',
            peek: 'Край следующего',
            gap: 'Отступ',
          },
          'avatar-group': {
            ariaLabel: 'Доступное имя',
            size: 'Размер',
            shape: 'Форма',
            max: 'Максимум',
          },
          'virtual-list': {
            variableHeight: 'Разная высота строк',
            rowCount: 'Количество строк',
            rowTitle: 'Заголовок строки',
            rowDetail: 'Описание строки',
            itemHeight: 'Высота строки',
            overscan: 'Дополнительные строки',
            viewportHeight: 'Высота видимой области',
          },
          drawer: {
            headerText: 'Заголовок',
            bodyText: 'Содержимое',
            cancelText: 'Текст кнопки отмены',
            saveText: 'Текст кнопки сохранения',
            mode: 'Режим',
            position: 'Положение',
            size: 'Размер',
            closeOnBackdrop: 'Закрывать по клику на подложку',
            closeOnEscape: 'Закрывать по Escape',
            animation: 'Анимация',
            showClose: 'Показать кнопку закрытия',
          },
          dialog: {
            openWith: 'Открыть через',
            headerText: 'Заголовок',
            bodyText: 'Содержимое',
            cancelText: 'Текст кнопки отмены',
            confirmText: 'Текст кнопки подтверждения',
            confirmVariant: 'Стиль кнопки подтверждения',
            width: 'Ширина',
            modal: 'Модальный',
            closeOnBackdrop: 'Закрывать по клику на подложку',
            closeOnEscape: 'Закрывать по Escape',
            showClose: 'Показать кнопку закрытия',
            closeDisabled: 'Отключить кнопку закрытия',
            manualClose: 'Закрытие вручную',
          },
          menu: {
            opensOn: 'Открывается по',
            placement: 'Размещение',
            size: 'Размер',
            ariaLabel: 'Доступное имя',
            disabled: 'Отключено',
            maxHeight: 'Макс. высота',
          },
          popover: {
            opensOn: 'Открывается по',
            contentText: 'Содержимое',
            placement: 'Размещение',
            role: 'Роль',
            scrollBehavior: 'Поведение при прокрутке',
            offset: 'Отступ',
            flip: 'Переворачивать, если нет места',
            clamp: 'Удерживать в области видимости',
            matchAnchorWidth: 'По ширине якоря',
            closeOnEscape: 'Закрывать по Escape',
            closeOnOutsideClick: 'Закрывать по клику снаружи',
          },
          accordion: {
            highlightExpanded: 'Выделять открытые элементы',
            size: 'Размер',
            multi: 'Несколько открытых',
            headingLevel: 'Уровень заголовка',
          },
          'bar-chart': {
            orientation: 'Ориентация',
            size: 'Размер',
            animation: 'Анимация',
            animationDuration: 'Длительность анимации',
            height: 'Высота',
            stacked: 'С накоплением',
            showValues: 'Показать значения',
            showGrid: 'Показать сетку',
            showLegend: 'Показать легенду',
            showAxisBreak: 'Показывать разрыв оси',
            xLabelOrientation: 'Ориентация подписей оси x',
          },
          'candlestick-chart': {
            size: 'Размер',
            animation: 'Анимация',
            animationDuration: 'Длительность анимации',
            height: 'Высота',
            hollow: 'Полые растущие свечи',
            showVolume: 'Показывать объём',
            showGrid: 'Показать сетку',
            xLabelOrientation: 'Ориентация подписей оси x',
            visibleXSpan: 'Свечей на экране',
          },
          'waterfall-chart': {
            size: 'Размер',
            animation: 'Анимация',
            animationDuration: 'Длительность анимации',
            height: 'Высота',
            showValues: 'Показать значения',
            showConnectors: 'Показать соединительные линии',
            showGrid: 'Показать сетку',
            xLabelOrientation: 'Ориентация подписей оси x',
          },
          heatmap: {
            scale: 'Шкала',
            size: 'Размер',
            animation: 'Анимация',
            animationDuration: 'Длительность анимации',
            height: 'Высота',
            showValues: 'Показать значения',
            showLegend: 'Показать легенду',
            xLabelOrientation: 'Ориентация подписей оси x',
            lowColor: 'Цвет низких значений',
            highColor: 'Цвет высоких значений',
          },
          treemap: {
            size: 'Размер',
            animation: 'Анимация',
            animationDuration: 'Длительность анимации',
            height: 'Высота',
            showValues: 'Показать значения',
            colorByChange: 'Окрашивать по изменению',
          },
          'scatter-chart': {
            size: 'Размер',
            animation: 'Анимация',
            animationDuration: 'Длительность анимации',
            height: 'Высота',
            maxBubbleRadius: 'Радиус самого большого пузырька',
            showGrid: 'Показать сетку',
            showLegend: 'Показать легенду',
            xTitle: 'Заголовок оси X',
            yTitle: 'Заголовок оси Y',
            sizeTitle: 'Заголовок размера',
          },
          'line-chart': {
            stacked: 'С накоплением',
            curve: 'Кривая',
            size: 'Размер',
            animation: 'Анимация',
            animationDuration: 'Длительность анимации',
            height: 'Высота',
            showArea: 'Показать область',
            showPoints: 'Показать точки',
            showGrid: 'Показать сетку',
            showLegend: 'Показать легенду',
            showAxisBreak: 'Показывать разрыв оси',
            xLabelOrientation: 'Ориентация подписей оси x',
            visibleXSpan: 'Видимый диапазон x',
          },
          'pie-chart': {
            variant: 'Вариант',
            size: 'Размер',
            animation: 'Анимация',
            animationDuration: 'Длительность анимации',
            height: 'Высота',
            showLegend: 'Показать легенду',
            showPercentages: 'Показать проценты',
            showTotal: 'Показывать итог',
            totalLabel: 'Подпись итога',
          },
          sparkline: {
            variant: 'Вариант',
            curve: 'Кривая',
            markers: 'Маркеры',
            startAtZero: 'Начинать с нуля',
            showTooltip: 'Показывать подсказку',
            animation: 'Анимация',
            animationDuration: 'Длительность анимации',
            height: 'Высота',
            color: 'Цвет',
          },
          stat: {
            label: 'Подпись',
            value: 'Значение',
            previousValue: 'Предыдущее значение',
            changeFormat: 'Формат изменения',
            invertTone: 'Инвертировать тон',
            caption: 'Пояснение',
            sparklineVariant: 'Вариант спарклайна',
            variant: 'Вариант',
            size: 'Размер',
          },
          gauge: {
            value: 'Значение',
            min: 'Минимум',
            max: 'Максимум',
            caption: 'Пояснение',
            showLimits: 'Показывать границы',
            width: 'Ширина',
            size: 'Размер',
            animation: 'Анимация',
            animationDuration: 'Длительность анимации',
            color: 'Цвет',
          },
          timeline: { orientation: 'Ориентация', align: 'Выравнивание', size: 'Размер' },
          'toggle-chip': {
            label: 'Метка',
            icon: 'Иконка',
            size: 'Размер',
            selected: 'Выбрано',
            disabled: 'Отключено',
          },
          tooltip: {
            eaTooltip: 'Содержимое подсказки',
            tooltipPosition: 'Положение',
            maxWidth: 'Макс. ширина',
            showDelay: 'Задержка показа',
            dismissDelay: 'Задержка скрытия',
            flip: 'Переворачивать, если нет места',
            whenClipped: 'Только при обрезке',
          },
          input: {
            label: 'Метка',
            labelHelp: 'Справка к метке',
            labelIcon: 'Иконка метки',
            icon: 'Иконка',
            placeholder: 'Плейсхолдер',
            size: 'Размер',
            type: 'Тип',
            disabled: 'Отключено',
            readonly: 'Только для чтения',
            required: 'Обязательно',
            optional: 'Необязательно',
            autofocus: 'Автофокус',
            showPasswordToggle: 'Показать переключатель пароля',
            clearable: 'Очищаемое',
            autocomplete: 'Автозаполнение',
            typedHints: 'Печатаемый плейсхолдер',
            keepIcon: 'Сохранять иконку',
          },
          'number-input': {
            allowNegative: 'Разрешить отрицательные',
            label: 'Метка',
            labelIcon: 'Иконка метки',
            placeholder: 'Плейсхолдер',
            size: 'Размер',
            min: 'Минимум',
            max: 'Максимум',
            step: 'Шаг',
            decimals: 'Знаки после запятой',
            maxDigits: 'Макс. цифр',
            disabled: 'Отключено',
            readonly: 'Только для чтения',
            required: 'Обязательно',
            optional: 'Необязательно',
            prefixText: 'Префикс',
            suffixText: 'Суффикс',
          },
          'form-field': {
            size: 'Размер',
            label: 'Метка',
            labelIcon: 'Иконка метки',
            hint: 'Подсказка',
            required: 'Обязательно',
            optional: 'Необязательно',
            inputType: 'Тип поля',
            inputPlaceholder: 'Заполнитель поля',
          },
          alert: {
            variant: 'Вариант',
            dismissible: 'Закрываемое',
            size: 'Размер',
            icon: 'Иконка (переопределение)',
            live: 'Объявление',
            text: 'Содержимое',
          },
          toast: {
            icon: 'Иконка (переопределение)',
            title: 'Заголовок',
            action: 'Текст кнопки действия',
            size: 'Размер',
            dismissible: 'Закрываемое',
            position: 'Положение',
          },
          avatar: {
            size: 'Размер',
            shape: 'Форма',
            src: 'Источник изображения',
            initials: 'Инициалы',
            alt: 'Альтернативный текст',
          },
          badge: {
            variant: 'Вариант',
            size: 'Размер',
            shape: 'Форма',
            uppercase: 'Заглавные буквы',
            text: 'Содержимое',
          },
          button: {
            variant: 'Вариант',
            size: 'Размер',
            type: 'Тип',
            disabled: 'Отключено',
            loading: 'Загрузка',
            fullWidth: 'На всю ширину',
            align: 'Выравнивание',
            uppercase: 'Заглавные буквы',
            icon: 'Иконка',
            label: 'Метка',
          },
          card: {
            variant: 'Вариант',
            padding: 'Отступы',
            headerAlign: 'Выравнивание заголовка',
            fullWidth: 'На всю ширину',
            headerDivider: 'Разделитель заголовка',
            headerText: 'Заголовок',
            bodyText: 'Содержимое',
            footerText: 'Нижний колонтитул',
          },
          checkbox: {
            label: 'Метка',
            count: 'Счётчик',
            size: 'Размер',
            disabled: 'Отключено',
            readonly: 'Только для чтения',
            required: 'Обязательно',
            indeterminate: 'Неопределённое',
            truncate: 'Обрезать метку',
          },
          'code-input': {
            size: 'Размер',
            length: 'Длина',
            label: 'Метка',
            labelIcon: 'Иконка метки',
            placeholder: 'Плейсхолдер',
            disabled: 'Отключено',
            readonly: 'Только для чтения',
            required: 'Обязательно',
            optional: 'Необязательно',
            allowAllChars: 'Разрешить все символы',
          },
          'color-picker': {
            label: 'Метка',
            labelIcon: 'Иконка метки',
            placeholder: 'Плейсхолдер',
            size: 'Размер',
            format: 'Формат',
            showAlpha: 'Показать альфа-канал',
            clearable: 'Очищаемое',
            disabled: 'Отключено',
            readonly: 'Только для чтения',
            required: 'Обязательно',
            optional: 'Необязательно',
            compact: 'Компактный',
          },
          'copy-button': {
            value: 'Значение',
            size: 'Размер',
            ariaLabel: 'Доступное имя',
          },
          divider: {
            orientation: 'Ориентация',
            label: 'Метка',
            thick: 'Толстая',
          },
          'eagami-wordmark': {
            variant: 'Вариант',
            layout: 'Макет',
            size: 'Размер',
            linked: 'Ссылка',
          },
          'empty-state': {
            size: 'Размер',
            icon: 'Иконка',
            headingLevel: 'Уровень заголовка',
            title: 'Заголовок',
            description: 'Описание',
            bordered: 'С рамкой',
          },
          paginator: {
            align: 'Выравнивание',
            size: 'Размер',
            showPageSizeSelector: 'Показать выбор размера страницы',
            showRangeLabel: 'Показать метку диапазона',
            disabled: 'Отключено',
            totalItems: 'Всего элементов',
            showAllOption: 'Показывать вариант «Все»',
            pageSizeLabel: 'Подпись размера страницы',
            groupThousands: 'Группировать тысячи',
          },
          'progress-bar': {
            variant: 'Вариант',
            size: 'Размер',
            value: 'Значение',
            max: 'Максимум',
            buffer: 'Буфер',
            showPercentage: 'Показать проценты',
            indeterminate: 'Неопределённый',
            label: 'Метка',
          },
          radio: {
            label: 'Метка',
            labelIcon: 'Иконка метки',
            size: 'Размер',
            disabled: 'Отключено',
            readonly: 'Только для чтения',
            optional: 'Необязательно',
          },
          'range-slider': {
            label: 'Метка',
            labelIcon: 'Иконка метки',
            hint: 'Подсказка',
            errorMsg: 'Сообщение об ошибке',
            min: 'Минимум',
            max: 'Максимум',
            step: 'Шаг',
            size: 'Размер',
            showValue: 'Показать значение',
            showMinMaxLabels: 'Показать метки мин/макс',
            disabled: 'Отключено',
            readonly: 'Только для чтения',
            required: 'Обязательно',
            optional: 'Необязательно',
            groupThousands: 'Группировать тысячи',
          },
          rating: {
            label: 'Метка',
            labelIcon: 'Иконка метки',
            size: 'Размер',
            min: 'Минимум',
            max: 'Максимум',
            allowHalf: 'Разрешить половинные шаги',
            readonly: 'Только для чтения',
            disabled: 'Отключено',
            required: 'Обязательно',
            optional: 'Необязательно',
            clearable: 'Очищаемое',
            icon: 'Иконка',
          },
          skeleton: {
            variant: 'Вариант',
            animated: 'Анимировано',
            width: 'Ширина',
            height: 'Высота',
          },
          slider: {
            size: 'Размер',
            min: 'Мин',
            max: 'Макс',
            step: 'Шаг',
            showValue: 'Показать значение',
            showMinMaxLabels: 'Показать метки мин/макс',
            disabled: 'Отключено',
            readonly: 'Только для чтения',
            required: 'Обязательно',
            optional: 'Необязательно',
            label: 'Метка',
            labelIcon: 'Иконка метки',
            groupThousands: 'Группировать тысячи',
          },
          spinner: {
            size: 'Размер',
            label: 'Метка',
          },
          switch: {
            label: 'Метка',
            size: 'Размер',
            variant: 'Вариант',
            onIcon: 'Иконка включения',
            offIcon: 'Иконка выключения',
            disabled: 'Отключено',
            readonly: 'Только для чтения',
            required: 'Обязательно',
          },
          tag: {
            variant: 'Вариант',
            size: 'Размер',
            icon: 'Иконка',
            removable: 'Удаляемый',
            disabled: 'Отключено',
            removeLabel: 'Метка удаления',
            uppercase: 'Заглавные буквы',
            maxWidth: 'Макс. ширина',
            color: 'Цвет',
            ink: 'Цвет текста',
            tooltip: 'Подсказка',
            text: 'Содержимое',
          },
          textarea: {
            label: 'Метка',
            labelIcon: 'Иконка метки',
            placeholder: 'Плейсхолдер',
            size: 'Размер',
            resize: 'Изменение размера',
            maxLength: 'Макс. длина (симв.)',
            minHeight: 'Мин. высота',
            maxHeight: 'Макс. высота',
            disabled: 'Отключено',
            readonly: 'Только для чтения',
            required: 'Обязательно',
            optional: 'Необязательно',
            typedHints: 'Печатаемый плейсхолдер',
            showCount: 'Показать число символов',
          },
          autocomplete: {
            label: 'Метка',
            placeholder: 'Плейсхолдер',
            size: 'Размер',
            minLength: 'Мин. длина (симв.)',
            maxLength: 'Макс. длина (симв.)',
            maxResults: 'Макс. результатов',
            clearable: 'Очищаемое',
            loading: 'Загрузка',
            disabled: 'Отключено',
            readonly: 'Только для чтения',
            required: 'Обязательно',
            optional: 'Необязательно',
            groupedOptions: 'Сгруппированные варианты',
            firstGroup: 'Первая группа',
            firstGroupLabel: 'Метка первой группы',
            secondGroup: 'Вторая группа',
            secondGroupLabel: 'Метка второй группы',
            labelIcon: 'Иконка метки',
          },
          'avatar-editor': {
            shape: 'Форма',
            canvasSize: 'Размер холста',
            aspectRatio: 'Соотношение сторон',
            displayWidth: 'Ширина показа',
            minZoom: 'Мин. масштаб',
            maxZoom: 'Макс. масштаб',
            letterbox: 'Вписывать изображение целиком',
            loading: 'Загрузка',
          },
          breadcrumbs: {
            separator: 'Разделитель',
            size: 'Размер',
            maxItems: 'Макс. элементов',
            overflow: 'Переполнение',
            width: 'Ширина',
            ariaLabel: 'Доступное имя',
          },
          'command-palette': {
            placeholder: 'Плейсхолдер',
            emptyMessage: 'Сообщение без результатов',
          },
          'data-table': {
            remoteSort: 'Сортировка на сервере',
            loadingTime: 'Время загрузки (мс)',
            resizable: 'Изменяемая ширина столбцов',
            rowDetails: 'Подробности строк',
            expandOne: 'Только одна открыта',
            caption: 'Подпись',
            density: 'Плотность',
            size: 'Размер',
            striped: 'Чередование строк',
            bordered: 'С рамкой',
            nowrap: 'Без переноса текста',
            layout: 'Макет',
            hoverable: 'Выделять при наведении',
            stickyHeader: 'Закреплённый заголовок',
            navigable: 'Навигация с клавиатуры',
            clickable: 'Кликабельные строки',
            selectable: 'Выбираемые строки',
            loading: 'Загрузка',
            loadingRowCount: 'Строк при загрузке',
          },
          'date-picker': {
            label: 'Метка',
            placeholder: 'Плейсхолдер',
            mode: 'Режим',
            size: 'Размер',
            format: 'Формат',
            disabled: 'Отключено',
            readonly: 'Только для чтения',
            required: 'Обязательно',
            optional: 'Необязательно',
            weekStartsOn: 'Начало недели',
            disableMondays: 'Отключить понедельники',
            disableTuesdays: 'Отключить вторники',
            disableWednesdays: 'Отключить среды',
            disableThursdays: 'Отключить четверги',
            disableFridays: 'Отключить пятницы',
            disableSaturdays: 'Отключить субботы',
            disableSundays: 'Отключить воскресенья',
            disabledDates: 'Отключённые даты',
            labelIcon: 'Иконка метки',
          },
          'date-time-picker': {
            label: 'Метка',
            placeholder: 'Плейсхолдер',
            size: 'Размер',
            format: 'Формат',
            timeFormat: 'Формат времени',
            includeSeconds: 'С секундами',
            minuteStep: 'Шаг минут',
            secondStep: 'Шаг секунд',
            defaultTime: 'Время по умолчанию',
            disabled: 'Отключено',
            readonly: 'Только для чтения',
            required: 'Обязательно',
            optional: 'Необязательно',
            weekStartsOn: 'Начало недели',
            disableMondays: 'Отключить понедельники',
            disableTuesdays: 'Отключить вторники',
            disableWednesdays: 'Отключить среды',
            disableThursdays: 'Отключить четверги',
            disableFridays: 'Отключить пятницы',
            disableSaturdays: 'Отключить субботы',
            disableSundays: 'Отключить воскресенья',
            disabledDates: 'Отключённые даты',
            labelIcon: 'Иконка метки',
          },
          dropdown: {
            loading: 'Загрузка',
            loadingTime: 'Время загрузки (мс)',
            remoteSearch: 'Поиск на сервере',
            label: 'Метка',
            placeholder: 'Плейсхолдер',
            size: 'Размер',
            disabled: 'Отключено',
            readonly: 'Только для чтения',
            required: 'Обязательно',
            optional: 'Необязательно',
            clearable: 'Очищаемое',
            searchable: 'С поиском',
            groupedOptions: 'Сгруппированные варианты',
            firstGroup: 'Первая группа',
            firstGroupLabel: 'Метка первой группы',
            secondGroup: 'Вторая группа',
            secondGroupLabel: 'Метка второй группы',
            labelIcon: 'Иконка метки',
          },
          'file-uploader': {
            label: 'Метка',
            size: 'Размер',
            variant: 'Вариант',
            buttonLabel: 'Метка кнопки',
            accept: 'Допустимые файлы',
            multiple: 'Несколько файлов',
            showThumbnails: 'Показывать миниатюры',
            showFileList: 'Показать список файлов',
            showConstraints: 'Показать ограничения',
            disabled: 'Отключено',
            readonly: 'Только для чтения',
            required: 'Обязательно',
            optional: 'Необязательно',
            maxFiles: 'Макс. файлов',
            maxSize: 'Макс. размер',
            labelIcon: 'Иконка метки',
            buttonIcon: 'Иконка кнопки',
          },
          'multi-select': {
            loading: 'Загрузка',
            loadingTime: 'Время загрузки (мс)',
            remoteSearch: 'Поиск на сервере',
            label: 'Метка',
            placeholder: 'Плейсхолдер',
            size: 'Размер',
            searchable: 'С поиском',
            allowCreate: 'Разрешить новые варианты',
            disabled: 'Отключено',
            readonly: 'Только для чтения',
            required: 'Обязательно',
            optional: 'Необязательно',
            maxVisibleChips: 'Макс. видимых чипов',
            maxChipWidth: 'Макс. ширина чипа',
            groupedOptions: 'Сгруппированные варианты',
            firstGroup: 'Первая группа',
            firstGroupLabel: 'Метка первой группы',
            secondGroup: 'Вторая группа',
            secondGroupLabel: 'Метка второй группы',
            labelIcon: 'Иконка метки',
          },
          segmented: {
            label: 'Метка',
            size: 'Размер',
            fullWidth: 'На всю ширину',
            disabled: 'Отключено',
            readonly: 'Только для чтения',
            required: 'Обязательно',
            optional: 'Необязательно',
            labelIcon: 'Иконка метки',
          },
          stepper: {
            linear: 'Последовательный',
            orientation: 'Ориентация',
            size: 'Размер',
          },
          tabs: {
            size: 'Размер',
            variant: 'Вариант',
            orientation: 'Ориентация',
          },
          'time-picker': {
            label: 'Метка',
            placeholder: 'Плейсхолдер',
            size: 'Размер',
            format: 'Формат',
            includeSeconds: 'С секундами',
            minuteStep: 'Шаг минут',
            disabled: 'Отключено',
            readonly: 'Только для чтения',
            required: 'Обязательно',
            optional: 'Необязательно',
            labelIcon: 'Иконка метки',
          },
          'transfer-list': {
            label: 'Метка',
            size: 'Размер',
            disabled: 'Отключено',
            readonly: 'Только для чтения',
            optional: 'Необязательно',
            sourceLabel: 'Метка источника',
            targetLabel: 'Метка назначения',
            headingLevel: 'Уровень заголовка',
          },
          tree: {
            loadingTime: 'Время загрузки (мс)',
            multiple: 'Множественный выбор',
            selectionStyle: 'Стиль выбора',
            label: 'Метка',
            size: 'Размер',
            disabled: 'Отключено',
            readonly: 'Только для чтения',
            optional: 'Необязательно',
          },
        },
        knobNotes: {
          calendar: {
            minDate: 'YYYY-MM-DD',
            maxDate: 'YYYY-MM-DD',
            disabledDates: 'YYYY-MM-DD, YYYY-MM-DD..YYYY-MM-DD',
          },
          accordion: { headingLevel: '(только семантически)' },
          'date-picker': { disabledDates: 'YYYY-MM-DD, YYYY-MM-DD..YYYY-MM-DD' },
          'date-time-picker': { disabledDates: 'YYYY-MM-DD, YYYY-MM-DD..YYYY-MM-DD' },
          dialog: {
            openWith:
              'template и service открывают один и тот же диалог; confirm задаёт вопрос с ответом «да» или «нет».',
          },
          'transfer-list': { headingLevel: '(только семантически)' },
          'virtual-list': {
            rowTitle: '{n} — номер строки',
            rowDetail: '{n} — номер строки',
          },
        },

        descriptions: {
          splitter: {
            orientation: 'Стоят ли панели рядом или одна над другой.',
            disabled: 'Удерживает панели в их текущем размере.',
            paneSizes:
              'Доля каждой панели в процентах, с двусторонней привязкой через [(paneSizes)]; место делится поровну, пока размер не указан для каждой.',
            changed:
              'Срабатывает с размерами, когда пользователь закончил двигать маркер.',
          },
          'splitter-pane': {
            label: 'Называет панель в подписи её маркера.',
            minSize: 'Наименьший размер панели в процентах.',
            maxSize: 'Наибольший размер панели в процентах.',
            collapsible:
              'Позволяет закрыть панель полностью, сдвинув маркер далеко за minSize или нажав на нём Enter.',
          },
          'table-of-contents': {
            ariaLabelledby:
              'Идентификаторы элементов, текст которых задаёт имя компонента, например заголовка, используются вместо ariaLabel.',
            target: 'Элемент с заголовками; по умолчанию main страницы.',
            minLevel: 'Верхний уровень заголовков в списке, 2 для h2.',
            maxLevel: 'Нижний уровень заголовков в списке, 3 для h3.',
            offset:
              'Высота в px того, что закрывает верх области, например закреплённой шапки, под которой останавливаются заголовки.',
            size: 'Визуальный размер ссылок.',
            heading:
              'Заголовок над ссылками, иначе из активного языка; пустая строка не показывает ничего.',
            activeChange:
              'Срабатывает с id заголовка, чей раздел появился в области видимости, или null выше первого.',
          },
          'sortable-list': {
            ariaLabelledby:
              'Идентификаторы элементов, текст которых задаёт имя поля, например подписи вне компонента, передаются в нативный атрибут aria-labelledby.',
            disabled: 'Отключает поле.',
            errorMsg:
              'Сообщение об ошибке под полем, заменяет подсказку и помечает поле недействительным.',
            hint: 'Вспомогательный текст под полем, скрывается при отображении ошибки.',
            id: 'id, применяемый к нативному input и атрибуту for метки, генерируется автоматически, если не задан.',
            labelIcon:
              'Необязательный компонент значка, отображаемый перед текстом подписи.',
            label: 'Текстовая метка, отображаемая над полем.',
            required: 'Помечает поле как обязательное.',
            optional:
              'Добавляет после метки приглушённую пометку «(необязательно)», если не задан также required.',
            size: 'Визуальный размер поля.',
            items:
              'Элементы для упорядочивания, у каждого id, label и при желании disabled.',
            value:
              'Идентификаторы элементов по порядку, с двусторонней привязкой через [(value)]; пропущенные следуют в порядке items.',
            changed:
              'Срабатывает с идентификаторами в новом порядке, когда пользователь переместил элемент.',
            readonly: 'Показывает порядок без возможности его изменить.',
          },
          'tag-input': {
            ariaLabelledby:
              'Идентификаторы элементов, текст которых задаёт имя поля, например подписи вне компонента, передаются в нативный атрибут aria-labelledby.',
            disabled: 'Отключает поле.',
            errorMsg:
              'Сообщение об ошибке под полем, заменяет подсказку и помечает поле недействительным.',
            hint: 'Вспомогательный текст под полем, скрывается при отображении ошибки.',
            id: 'id, применяемый к нативному input и атрибуту for метки, генерируется автоматически, если не задан.',
            labelIcon:
              'Необязательный компонент значка, отображаемый перед текстом подписи.',
            label: 'Текстовая метка, отображаемая над полем.',
            readonly: 'Делает поле только для чтения.',
            required: 'Помечает поле как обязательное.',
            optional:
              'Добавляет после метки приглушённую пометку «(необязательно)», если не задан также required.',
            size: 'Визуальный размер поля.',
            placeholder: 'Текст-подсказка, пока тегов нет.',
            suggestions:
              'Теги, которые предлагаются в списке под полем и отбираются по введённому тексту.',
            separators:
              'Символы, которые завершают тег при вводе и делят вставленный текст вместе с переносами строк.',
            maxTags: 'Наибольшее число тегов в поле.',
            validateTag:
              'Проверяет каждый тег перед добавлением; возвращённое сообщение появляется под полем.',
            value: 'Теги в поле, с двусторонней привязкой через [(value)].',
            changed:
              'Срабатывает со всем списком, когда пользователь добавляет или удаляет тег.',
            focused: 'Срабатывает, когда фокус попадает в поле.',
            blurred: 'Срабатывает, когда фокус покидает поле.',
          },
          lightbox: {
            ariaLabelledby:
              'Идентификаторы элементов, текст которых задаёт имя компонента, например заголовка, используются вместо ariaLabel.',
            size: 'Визуальный размер кнопок и подписей.',
            loop: 'Ведёт от последней фотографии к первой и от первой к последней.',
            photos:
              'Фотографии для показа, у каждой src, альтернативный текст и необязательные миниатюра и подпись.',
            opened:
              'Срабатывает при открытии фотографии и передаёт её позицию, считая с 0.',
            closed: 'Срабатывает при закрытии открытой фотографии.',
            open: 'Открывает фотографию на заданной позиции, считая с 0.',
            close: 'Закрывает открытую фотографию и переводит фокус на её миниатюру.',
          },
          calendar: {
            ariaLabelledby:
              'Идентификаторы элементов, текст которых задаёт имя компонента, например заголовка, используются вместо ariaLabel.',
            size: 'Визуальный размер календаря.',
            disabled: 'Делает недоступными все даты и переход между месяцами.',
            mode: 'Выбирает одну дату или, в режиме range, даты начала и окончания, причём доступными днями должны быть только оба конца.',
            minDate:
              'Самая ранняя дата, которую может выбрать пользователь; даты до неё отключены в календаре.',
            maxDate:
              'Самая поздняя дата, которую может выбрать пользователь; даты после неё отключены в календаре.',
            disabledWeekdays:
              'Дни недели, которые нельзя выбрать, в виде чисел от 0 для воскресенья до 6 для субботы.',
            disabledDates:
              'Отдельные даты и диапазоны с началом и концом включительно, которые нельзя выбрать, в дополнение к границам minDate и maxDate.',
            weekStartsOn:
              'Первый день недели в сетке календаря (0 для воскресенья, 1 для понедельника).',
            locale:
              'Тег языка BCP 47, используемый для форматирования даты, откатывается к глобальному языку, если не задан.',
            value: 'Текущая выбранная дата, двусторонняя привязка через [(value)].',
            range:
              'Выбранные даты начала и окончания в режиме range, двусторонняя привязка через [(range)].',
            changed: 'Срабатывает, когда пользователь выбирает дату.',
            rangeChanged:
              'Срабатывает в режиме range, когда пользователь выбирает второй конец диапазона.',
            label: 'Текстовая метка, отображаемая над полем.',
            labelIcon:
              'Необязательный компонент значка, отображаемый перед текстом подписи.',
            hint: 'Вспомогательный текст под полем, скрывается при отображении ошибки.',
            errorMsg:
              'Сообщение об ошибке под полем, заменяет подсказку и помечает поле недействительным.',
            required: 'Помечает поле как обязательное.',
            optional:
              'Добавляет после метки приглушённую пометку «(необязательно)», если не задан также required.',
            readonly: 'Не даёт выбирать даты, но месяцы можно листать.',
            monthChanged:
              'Срабатывает с первым днём показанного месяца, для начального месяца и каждого следующего, чтобы можно было загрузить его доступность.',
            id: 'id, применяемый к полю и атрибуту for метки, генерируется автоматически, если не задан.',
          },
          carousel: {
            next: 'Показывает следующий слайд или остаётся на последнем без loop.',
            previous: 'Показывает предыдущий слайд или остаётся на первом без loop.',
            ariaLabelledby:
              'Идентификаторы элементов, текст которых задаёт имя компонента, например заголовка, используются вместо ariaLabel.',
            size: 'Визуальный размер кнопок «назад», «вперёд», «пауза» и точек.',
            index:
              'Позиция показанного слайда, считая с 0, двусторонняя привязка через [(index)].',
            loop: 'Ведёт с последнего слайда на первый и с первого на последний; autoplay всегда идёт по кругу.',
            autoplay:
              'Сам листает слайды, с кнопкой паузы; останавливается под указателем или фокусом клавиатуры и ждёт кнопки, если посетитель предпочитает меньше движения.',
            interval: 'Сколько миллисекунд каждый слайд остаётся на экране при autoplay.',
            slidesPerView:
              'Наибольшее число слайдов, показанных одновременно; их меньше, если они стали бы уже minSlideWidth.',
            minSlideWidth:
              'Наименьшая ширина слайда в пикселях, прежде чем их станет видно меньше.',
            peek: 'Сколько пикселей следующего слайда видно у края, не больше четверти карусели.',
            gap: 'Расстояние между слайдами в пикселях, когда их видно больше одного.',
          },
          'carousel-slide': {
            label:
              'Называет слайд для программ чтения с экрана, перед его позицией среди остальных.',
          },
          'bar-chart': {
            ariaLabelledby:
              'Идентификаторы элементов, текст которых задаёт имя компонента, например заголовка, используются вместо ariaLabel.',
            labels: 'Подписи категорий вдоль оси категорий, по одной на значение.',
            series:
              'Отображаемые ряды, каждый с именем, одним значением на подпись и необязательным цветом.',
            orientation: 'Направление, в котором столбцы отходят от базовой линии.',
            stacked:
              'Объединяет ряды каждой подписи в один столбец вместо того, чтобы группировать их рядом.',
            showGrid: 'Рисует линии сетки на каждом делении оси значений.',
            showLegend:
              'Показывает легенду под диаграммой, когда на ней больше одного ряда.',
            showValues:
              'Выводит значение каждого столбца у его конца, а в режиме накопления итог каждого стека.',
            height: 'Высота области построения в пикселях; ширина заполняет контейнер.',
            size: 'Визуальный размер текста оси, легенды и подсказки.',
            animation:
              'Анимация появления, повторяемая при каждом изменении данных: рост от базовой линии, каскад по одной подписи за другой, плавное появление или без анимации.',
            animationDuration: 'Длительность анимации появления в миллисекундах.',
            formatValue:
              'Форматирует значения на оси, в подсказке и в таблице данных; по умолчанию группируются согласно активной локали.',
            pointClick:
              'Срабатывает, когда по столбцу щёлкают или выбирают его клавишей Enter или пробелом.',
            activePointChange:
              'Срабатывает, когда выделенный столбец меняется указателем или с клавиатуры, со значением null после снятия выделения.',
            showAxisBreak:
              'В вертикальной диаграмме только с положительными значениями начинает ось значений у самого короткого столбца, а не с нуля, и отмечает разрыв символом.',
            xLabelOrientation:
              'Как располагаются подписи категорий под вертикальной диаграммой: горизонтально, под углом 45 градусов, под углом 90 градусов или автоматически, с поворотом на 45, затем на 90 градусов, когда становится тесно.',
            referenceLines:
              'Пунктирные линии поперёк области построения на заданных значениях, например цели или среднего, каждая с необязательными подписью и цветом; ось значений расширяется, чтобы вместить их.',
          },
          'candlestick-chart': {
            ariaLabelledby:
              'Идентификаторы элементов, текст которых задаёт имя компонента, например заголовка, используются вместо ariaLabel.',
            data: 'Свечи для отрисовки, от самой старой, каждая с подписью и ценами открытия, максимума, минимума и закрытия; свеча без какой-либо цены оставляет пропуск. Необязательный объём рисует столбик на панели объёма под свечами.',
            visibleXSpan:
              'Число одновременно видимых свечей; более длинные данные открываются на последних свечах и прокручиваются тачпадом, Shift + колесом, перетаскиванием или стрелками, а оси цен и объёма подстраиваются под видимые свечи. Щипок на трекпаде или Ctrl + колесо расширяет или сужает окно.',
            hollow:
              'Рисует растущие свечи контуром, а падающие закрашенными, чтобы направление читалось без цвета.',
            risingColor: 'Любой цвет CSS для растущих свечей; по умолчанию цвет успеха.',
            fallingColor: 'Любой цвет CSS для падающих свечей; по умолчанию цвет ошибки.',
            showGrid: 'Рисует линии сетки на каждом делении оси цен и оси объёма.',
            showVolume:
              'Рисует под свечами панель столбиков объёма с собственной осью, когда у какой-либо свечи есть объём; в подсказке и таблице данных объём остаётся в любом случае.',
            xLabelOrientation:
              'Как расположены подписи периодов: горизонтально, под углом 45 градусов, 90 градусов или автоматически, поворачивая их на 45, затем на 90 градусов, когда им становится тесно.',
            referenceLines:
              'Пунктирные линии поперёк графика на заданных ценах, например цене покупки или скользящей средней, каждая с необязательной подписью и цветом; ценовая ось расширяется, чтобы их вместить.',
            height: 'Высота области построения в пикселях; ширина заполняет контейнер.',
            size: 'Визуальный размер текста оси и подсказки.',
            animation:
              'Анимация появления, повторяемая при каждом изменении данных: рост каждой свечи от цены открытия, каскад по одной свече за другой, плавное появление или без анимации.',
            animationDuration: 'Длительность анимации появления в миллисекундах.',
            formatValue:
              'Форматирует значения на оси, в подсказке и в таблице данных; по умолчанию группируются согласно активной локали.',
            formatVolume:
              'Форматирует объёмы на оси объёма, в подсказке и в таблице данных; по умолчанию в краткой форме активной локали, например 1,2 млн.',
            candleClick:
              'Срабатывает, когда по свече щёлкают или выбирают её клавишей Enter или пробелом.',
            activeCandleChange:
              'Срабатывает, когда выделенная свеча меняется указателем или клавиатурой, с null после снятия выделения.',
            visibleRangeChange:
              'Срабатывает с началом и концом видимого диапазона, считая в свечах, при каждой прокрутке графика с окном. Также срабатывает при масштабировании окна.',
          },
          'waterfall-chart': {
            ariaLabelledby:
              'Идентификаторы элементов, текст которых задаёт имя компонента, например заголовка, используются вместо ariaLabel.',
            data: 'Шаги для отрисовки по порядку, каждый с подписью и ростом или падением, которое он вносит в нарастающий итог; шаг итога стоит на базовой линии с нарастающим итогом на этот момент или сбрасывает его к собственному значению, например начальному остатку. Изменение без значения оставляет пропуск.',
            risingColor: 'Любой цвет CSS для роста; по умолчанию цвет успеха.',
            fallingColor: 'Любой цвет CSS для падения; по умолчанию цвет ошибки.',
            totalColor:
              'Любой цвет CSS для итогов; по умолчанию первый цвет палитры диаграмм.',
            showGrid: 'Рисует линии сетки на каждом делении оси значений.',
            showValues:
              'Выводит каждое изменение со знаком и каждый итог за концом его столбца.',
            showConnectors:
              'Соединяет каждый столбец со следующим на уровне нарастающего итога между ними.',
            xLabelOrientation:
              'Как располагаются подписи шагов: горизонтально, под углом 45 градусов, под углом 90 градусов или автоматически, с поворотом на 45, а затем на 90 градусов, когда им становится тесно.',
            referenceLines:
              'Пунктирные линии поперёк области построения на заданных значениях, например цели или среднего, каждая с необязательными подписью и цветом; ось значений расширяется, чтобы вместить их.',
            height: 'Высота области построения в пикселях; ширина заполняет контейнер.',
            size: 'Визуальный размер текста оси и подсказки.',
            animation:
              'Анимация появления, повторяемая при каждом изменении данных: рост каждого столбца от уровня, с которого он начинается, каскад шаг за шагом, плавное появление или без анимации.',
            animationDuration: 'Длительность анимации появления в миллисекундах.',
            formatValue:
              'Форматирует значения на оси, в подсказке и в таблице данных; по умолчанию группируются согласно активной локали.',
            stepClick:
              'Срабатывает при щелчке по столбцу или его выборе клавишей Enter или пробелом.',
            activeStepChange:
              'Срабатывает, когда выделенный столбец меняется указателем или клавиатурой, со значением null после снятия выделения.',
          },
          heatmap: {
            ariaLabelledby:
              'Идентификаторы элементов, текст которых задаёт имя компонента, например заголовка, используются вместо ariaLabel.',
            rows: 'Подписи строк сверху вниз; каждая называет один массив значений.',
            columns:
              'Подписи столбцов слева направо; каждая называет одно значение в каждой строке.',
            values:
              'По одному массиву на строку с одним значением на столбец; значение null или отсутствующее значение оставляет ячейку пустой.',
            scale:
              'Как значения переводятся в цвет: один оттенок от бледного к насыщенному на последовательной шкале или два оттенка, расходящиеся от нейтральной середины, на расходящейся.',
            min: 'Значение на нижнем конце шкалы; по умолчанию наименьшее значение. Меньшие значения получают цвет конца шкалы.',
            max: 'Значение на верхнем конце шкалы; по умолчанию наибольшее значение. Большие значения получают цвет конца шкалы.',
            midpoint:
              'Значение в нейтральной середине расходящейся шкалы; шкала простирается в обе стороны так же далеко, как более удалённый конец, поэтому равные расстояния окрашиваются с равной насыщенностью.',
            color:
              'Любой цвет CSS для последовательной шкалы; по умолчанию первый цвет палитры диаграмм.',
            lowColor:
              'Любой цвет CSS для значений ниже середины расходящейся шкалы; по умолчанию цвет ошибки.',
            highColor:
              'Любой цвет CSS для значений выше середины расходящейся шкалы; по умолчанию цвет успеха.',
            showValues: 'Выводит каждое значение в его ячейке, если оно помещается.',
            showLegend: 'Показывает цветовую шкалу с её крайними значениями под сеткой.',
            xLabelOrientation:
              'Как располагаются подписи столбцов: горизонтально, под углом 45 градусов, под углом 90 градусов или автоматически, с поворотом на 45, а затем на 90 градусов, когда им становится тесно.',
            height: 'Высота области построения в пикселях; ширина заполняет контейнер.',
            size: 'Визуальный размер текста подписей, значений, легенды и подсказки.',
            animation:
              'Анимация появления, повторяемая при каждом изменении данных: проявление всех ячеек сразу, каскадом от левого верхнего угла или без анимации.',
            animationDuration: 'Длительность анимации появления в миллисекундах.',
            formatValue:
              'Форматирует значения в ячейках, легенде, подсказке и таблице данных; по умолчанию группируются согласно активной локали.',
            cellClick:
              'Срабатывает при щелчке по ячейке или её выборе клавишей Enter или пробелом.',
            activeCellChange:
              'Срабатывает, когда выделенная ячейка меняется указателем или клавиатурой, со значением null после снятия выделения.',
          },
          treemap: {
            ariaLabelledby:
              'Идентификаторы элементов, текст которых задаёт имя компонента, например заголовка, используются вместо ariaLabel.',
            data: 'Элементы для отрисовки, каждый с подписью и значением, задающим размер его плитки, а также с необязательными изменением и цветом; элемент без положительного значения не рисует плитку.',
            color:
              'Любой цвет CSS для всех плиток; по умолчанию первый цвет палитры диаграмм.',
            colorByChange:
              'Вместо этого окрашивает каждую плитку по её изменению: рост и падение получают положительный и отрицательный тона, тем насыщеннее, чем больше изменение, а плитка без изменения остаётся нейтральной.',
            changeRange:
              'Величина изменения, при которой плитка получает полный цвет; по умолчанию наибольшее изменение.',
            risingColor: 'Любой цвет CSS для роста; по умолчанию цвет успеха.',
            fallingColor: 'Любой цвет CSS для падения; по умолчанию цвет ошибки.',
            showValues:
              'Выводит под подписью каждой плитки её значение, а при окраске по изменению само изменение, если оно помещается.',
            height: 'Высота области построения в пикселях; ширина заполняет контейнер.',
            size: 'Визуальный размер текста подписей, значений и подсказки.',
            animation:
              'Анимация появления, повторяемая при каждом изменении данных: рост каждой плитки из её центра, проявление или без анимации.',
            animationDuration: 'Длительность анимации появления в миллисекундах.',
            formatValue:
              'Форматирует значения на плитках, в подсказке и в таблице данных; по умолчанию группируются согласно активной локали.',
            formatChange:
              'Форматирует изменения, которые при положительном значении получают знак плюс; по умолчанию formatValue.',
            tileClick:
              'Срабатывает при щелчке по плитке или её выборе клавишей Enter или пробелом.',
            activeTileChange:
              'Срабатывает, когда выделенная плитка меняется указателем или клавиатурой, со значением null после снятия выделения.',
          },
          'scatter-chart': {
            ariaLabelledby:
              'Идентификаторы элементов, текст которых задаёт имя компонента, например заголовка, используются вместо ariaLabel.',
            series:
              'Ряды для построения, каждый с названием, необязательным цветом и своими точками: значением x и значением y, необязательной подписью, например маршрутом, и необязательным размером, который превращает точку в пузырёк. Точка без конечного x или y пропускается.',
            xTitle:
              'Название горизонтальной оси, например Расстояние; выводится под ней и зачитывается с каждой точкой.',
            yTitle:
              'Название вертикальной оси, например Подъём; выводится рядом с ней и зачитывается с каждой точкой.',
            sizeTitle:
              'Название размера пузырька, например Время; показывается в подсказке и зачитывается с каждой точкой.',
            maxBubbleRadius:
              'Радиус самого большого пузырька в пикселях; остальные уменьшаются пропорционально площади.',
            showGrid: 'Рисует линии сетки на каждом делении обеих осей.',
            showLegend:
              'Показывает легенду под диаграммой, когда на ней больше одного ряда.',
            referenceLines:
              'Пунктирные линии поперёк области построения на заданных значениях y, например целевом подъёме, каждая с необязательными подписью и цветом; вертикальная ось расширяется, чтобы вместить их.',
            xReferenceLines:
              'Пунктирные линии вверх по области построения на заданных значениях x, например пределе расстояния, каждая с необязательными подписью и цветом; горизонтальная ось расширяется, чтобы вместить их.',
            height: 'Высота области построения в пикселях; ширина заполняет контейнер.',
            size: 'Визуальный размер текста оси, легенды и подсказки.',
            animation:
              'Анимация появления, повторяемая при каждом изменении данных: каждая точка возникает из своего центра слева направо, проявление или без анимации.',
            animationDuration: 'Длительность анимации появления в миллисекундах.',
            formatX:
              'Форматирует значения x на оси, в подсказке и в таблице данных; по умолчанию группируются согласно активной локали.',
            formatY:
              'Форматирует значения y на оси, в подсказке и в таблице данных; по умолчанию группируются согласно активной локали.',
            formatSize:
              'Форматирует размеры пузырьков в подсказке и в таблице данных; по умолчанию группируются согласно активной локали.',
            pointClick:
              'Срабатывает, когда по точке щёлкают или выбирают её клавишей Enter или пробелом.',
            activePointChange:
              'Срабатывает, когда выделенная точка меняется указателем или с клавиатуры, со значением null после снятия выделения.',
          },
          'line-chart': {
            stacked:
              'Кладёт каждый ряд на предыдущие закрашенной областью, так что высота стопки равна их сумме.',
            ariaLabelledby:
              'Идентификаторы элементов, текст которых задаёт имя компонента, например заголовка, используются вместо ariaLabel.',
            labels:
              'Название каждой точки, по одному на значение, для заголовка её подсказки и строки в таблице данных; также подписывает ось x, если не задан xTicks.',
            series:
              'Отображаемые ряды, каждый с именем, одним значением на подпись (null оставляет разрыв) и необязательным цветом.',
            xValues:
              'Положение каждой точки на оси x, по одному на значение в порядке возрастания, чтобы точки располагались пропорционально; если не задано, точки распределяются равномерно по индексу.',
            xTicks:
              'Подписанные деления вдоль оси x вместо подписей отдельных точек, каждое на своём значении шкалы x; они не обязаны совпадать с какой-либо точкой. Ось расширяется, чтобы вместить метки за пределами точек.',
            showAxisBreak:
              'Отмечает символом разрыва основание оси y, которая не доходит до нуля.',
            xLabelOrientation:
              'Как располагаются подписи оси x: горизонтально, под углом 45 градусов, под углом 90 градусов или автоматически, то есть горизонтально, пока помещаются, и с поворотом на 45, затем на 90 градусов, когда становится тесно.',
            visibleXSpan:
              'Ширина одновременно видимого диапазона x в единицах xValues (или индексов); более длинные данные открываются на последнем отрезке и прокручиваются тачпадом, Shift + колесом, перетаскиванием или стрелками, а ось y подстраивается под видимые точки. Щипок на трекпаде или Ctrl + колесо расширяет или сужает окно.',
            curve: 'Как линия изгибается между точками.',
            showArea: 'Заливает область под каждой линией светлым оттенком её цвета.',
            showPoints: 'Отмечает каждое значение точкой.',
            connectGaps:
              'Продолжает каждую линию через пропущенные значения, а не прерывает её на них, чтобы ряды, измеренные в разных точках, оставались каждый одной линией.',
            showGrid: 'Рисует горизонтальные линии сетки на каждом делении оси y.',
            showLegend:
              'Показывает легенду под диаграммой, когда на ней больше одного ряда.',
            yMin: 'Нижняя граница оси y; вычисляется по данным, если не задана.',
            yMax: 'Верхняя граница оси y; вычисляется по данным, если не задана.',
            maxYStep:
              'Наибольший шаг между делениями оси y; при более широком диапазоне добавляются деления, а не растёт шаг.',
            height: 'Высота области построения в пикселях; ширина заполняет контейнер.',
            size: 'Визуальный размер текста оси, легенды и подсказки.',
            animation:
              'Анимация появления, повторяемая при каждом изменении данных: прорисовка каждой линии, раскрытие слева направо, плавное появление, подъём от базовой линии или без анимации.',
            animationDuration: 'Длительность анимации появления в миллисекундах.',
            formatValue:
              'Форматирует значения на оси, в подсказке и в таблице данных; по умолчанию группируются согласно активной локали.',
            pointClick:
              'Срабатывает, когда по точке щёлкают или выбирают её клавишей Enter или пробелом.',
            activePointChange:
              'Срабатывает, когда выделенная точка меняется указателем или с клавиатуры, со значением null после снятия выделения.',
            visibleRangeChange:
              'Срабатывает с началом и концом видимого диапазона x при каждой прокрутке графика с окном. Также срабатывает при масштабировании окна.',
            referenceLines:
              'Пунктирные линии поперёк области построения на заданных значениях, например цели или среднего, каждая с необязательными подписью и цветом; ось y расширяется, чтобы вместить их, если только yMin или yMax их не отсекают.',
          },
          'pie-chart': {
            ariaLabelledby:
              'Идентификаторы элементов, текст которых задаёт имя компонента, например заголовка, используются вместо ariaLabel.',
            data: 'Сегменты, рисуемые по часовой стрелке от отметки двенадцати часов, каждый с подписью, значением и необязательным цветом.',
            variant: 'Сплошной круг или кольцо с пустым центром.',
            showLegend: 'Показывает под диаграммой легенду всех сегментов.',
            showPercentages:
              'Добавляет к записи легенды каждого сегмента его долю от общей суммы.',
            height:
              'Наибольший диаметр диаграммы в пикселях; она уменьшается, чтобы поместиться в более узкий контейнер.',
            size: 'Визуальный размер текста легенды и подсказки.',
            animation:
              'Анимация появления, повторяемая при каждом изменении данных: развёртка по часовой стрелке, рост из центра, плавное появление или без анимации.',
            animationDuration: 'Длительность анимации появления в миллисекундах.',
            formatValue:
              'Форматирует значения в подсказке и в таблице данных; по умолчанию группируются согласно активной локали.',
            sliceClick:
              'Срабатывает, когда по сегменту щёлкают или выбирают его клавишей Enter или пробелом.',
            activeSliceChange:
              'Срабатывает, когда выделенный сегмент меняется указателем или с клавиатуры, со значением null после снятия выделения.',
            showTotal: 'Показывает сумму всех сегментов в центре кольца.',
            totalLabel:
              'Подпись под итогом в центре кольца; по умолчанию локализованное «Итого».',
          },
          sparkline: {
            ariaLabelledby:
              'Идентификаторы элементов, текст которых задаёт имя компонента, например заголовка, используются вместо ariaLabel.',
            data: 'Значения для построения, от самых ранних; null оставляет разрыв.',
            variant:
              'Рисует значения линией, линией над закрашенной областью или столбцами.',
            curve:
              'Как линия или область изгибается между значениями: прямо, плавно или ступенями.',
            markers:
              'Выделяемые значения: последнее, последнее вместе с наибольшим и наименьшим, все значения или никакие. Линия или область отмечает их точкой; у столбцов остальные приглушаются.',
            color: 'Любой цвет CSS; по умолчанию первый цвет палитры диаграмм.',
            startAtZero:
              'Начинает шкалу линии или области с нуля, чтобы высота показывала истинную величину каждого значения, а не крупный план их колебаний. Столбцы всегда начинаются с нуля.',
            showTooltip:
              'Показывает значение под указателем во всплывающей подсказке, при наведении или пока палец скользит по графику.',
            height: 'Высота в пикселях; ширина заполняет контейнер.',
            animation:
              'Анимация появления, повторяемая при каждом изменении данных: прорисовка линии или рост столбцов, плавное появление или без анимации.',
            animationDuration: 'Длительность анимации появления в миллисекундах.',
            formatValue:
              'Форматирует значения в подсказке и те, что зачитываются вспомогательным технологиям; по умолчанию с группировкой разрядов по активному языку.',
          },
          stat: {
            label: 'Название показателя, выводится над ним.',
            value: 'Показатель за текущий период.',
            previousValue:
              'Показатель за предыдущий период; изменение относительно него выводится под значением.',
            changeFormat:
              'Выводит изменение как долю предыдущего значения или как разницу; изменение от нуля всегда выводится как разница.',
            invertTone:
              'Считает рост плохим, а снижение хорошим, как для расходов, меняя местами положительный и отрицательный тон.',
            caption: 'Текст после изменения, например «к прошлому месяцу».',
            sparkline:
              'Значения спарклайна под показателем, от самых ранних; null оставляет разрыв.',
            sparklineVariant:
              'Рисует спарклайн линией, линией над закрашенной областью или столбцами.',
            variant:
              'Плитка с рамкой, лёгкая заливка или без подложки, чтобы разместить внутри карточки.',
            size: 'Визуальный размер текста, отступов и спарклайна.',
            formatValue:
              'Форматирует значение, абсолютное изменение и значения спарклайна; по умолчанию с группировкой для активного языка.',
          },
          gauge: {
            ariaLabelledby:
              'Идентификаторы элементов, текст которых задаёт имя компонента, например заголовка, используются вместо ariaLabel.',
            value:
              'Отображаемое значение; значение вне шкалы заполняет дугу до ближайшего конца.',
            min: 'Начало шкалы, на левом конце дуги.',
            max: 'Конец шкалы, на правом конце дуги.',
            bands:
              'Участки шкалы, нарисованные кольцом вокруг дуги, каждый с началом, концом и необязательными подписью и цветом; значение на границе двух диапазонов относится к последующему.',
            caption:
              'Текст под значением; по умолчанию подпись диапазона, в который попадает значение.',
            color:
              'Любой цвет CSS для дуги; по умолчанию цвет диапазона, в который попадает значение, или первый цвет палитры диаграмм.',
            showLimits: 'Выводит минимум и максимум под концами дуги.',
            width:
              'Наибольшая ширина индикатора в пикселях; в более узком контейнере он сжимается.',
            size: 'Визуальный размер пояснения и подписей границ.',
            animation:
              'Анимация появления, повторяемая при каждом изменении настроек анимации: заполнить дугу до значения, плавно проявиться или без анимации. Обе также плавно переводят дугу к каждому новому значению.',
            animationDuration:
              'Длительность анимации появления и перехода к новому значению в миллисекундах.',
            formatValue:
              'Форматирует значение, границы и зачитываемые значения; по умолчанию с группировкой для активного языка.',
          },
          timeline: {
            items: 'Отображаемые события по порядку.',
            orientation: 'Направление, в котором идёт временная шкала.',
            align:
              'Расположение содержимого относительно линии; alternate применяется только к вертикальным шкалам.',
            size: 'Визуальный размер временной шкалы.',
          },
          toast: {
            size: 'Визуальный размер, применяемый к каждому тосту в стеке.',
            position:
              'Угол или край области просмотра, к которому прикреплён стек тостов.',
            dismissible: 'Показывать кнопку закрытия на каждом тосте.',
            'ToastService.show':
              'Показывает тост и возвращает его id. Его сообщение и заголовок принимают обычную строку или сегменты с акцентом. Действие добавляет кнопку, которая также закрывает тост.',
            'ToastService.success': 'Показывает тост об успехе и возвращает его id.',
            'ToastService.error': 'Показывает тост об ошибке и возвращает его id.',
            'ToastService.warning':
              'Показывает тост с предупреждением и возвращает его id.',
            'ToastService.info': 'Показывает информационный тост и возвращает его id.',
            'ToastService.dismiss': 'Удаляет тост с указанным id, если он ещё показан.',
            'ToastService.clear': 'Удаляет все показанные сейчас тосты.',
            'ToastService.pause':
              'Приостанавливает все отсчёты автоматического закрытия, сохраняя оставшееся время каждого тоста.',
            'ToastService.resume': 'Возобновляет отсчёты, приостановленные pause.',
          },
          input: {
            ariaLabelledby:
              'Идентификаторы элементов, текст которых задаёт имя поля, например подписи вне компонента, передаются в нативный атрибут aria-labelledby.',
            changed: 'Срабатывает с новым значением при каждом его изменении.',
            spellcheck:
              'Значение нативного атрибута spellcheck, а без него действует настройка браузера по умолчанию.',
            keepIcon:
              'Сохраняет ведущий значок видимым, пока в поле есть значение; при false значок отображается только вместе с плейсхолдером.',
            role: 'Роль ARIA, применяемая к нативному полю, например combobox для typeahead.',
            ariaExpanded:
              'Состояние раскрытия управляемого всплывающего списка, передается как aria-expanded.',
            ariaControls:
              'id всплывающего элемента, которым управляет поле, передается как aria-controls.',
            ariaActivedescendant:
              'id активного пункта в управляемом всплывающем списке, передается как aria-activedescendant.',
            ariaAutocomplete:
              'Подсказка поведения автозаполнения, передается как aria-autocomplete.',
            labelIcon:
              'Необязательный компонент значка, отображаемый перед текстом подписи.',
            label: 'Текстовая метка, отображаемая над полем.',
            type: 'Нативный тип input (password добавляет встроенный переключатель показа/скрытия).',
            placeholder: 'Плейсхолдер, отображаемый, пока поле пустое.',
            typedPlaceholder:
              'Подсказки, которые печатаются в пустом поле по одному символу с мигающим курсором и по кругу сменяют друг друга; при уменьшенной анимации они меняются целиком. Заменяет placeholder, пока задан.',
            size: 'Визуальный размер поля.',
            hint: 'Вспомогательный текст под полем, скрывается при отображении ошибки.',
            errorMsg:
              'Сообщение об ошибке под полем, заменяет подсказку и помечает поле недействительным.',
            disabled: 'Отключает поле.',
            readonly: 'Делает поле только для чтения.',
            required: 'Помечает поле как обязательное.',
            optional:
              'Добавляет после метки приглушённую пометку «(необязательно)», если не задан также required.',
            autocomplete: 'Значение для нативного атрибута autocomplete.',
            list: 'id элемента <datalist> для привязки нативных подсказок.',
            autofocus: 'Фокусирует поле один раз, после первой отрисовки.',
            showPasswordToggle: 'Показывает переключатель раскрытия для полей пароля.',
            clearable: 'Показывает кнопку очистки, пока в поле есть значение.',
            id: 'id, применяемый к нативному input и атрибуту for метки, генерируется автоматически, если не задан.',
            value: 'Текущее значение поля, двусторонняя привязка через [(value)].',
            blurred: 'Срабатывает, когда поле теряет фокус.',
            focused: 'Срабатывает, когда поле получает фокус.',
            clear: 'Очищает текущее значение и возвращает фокус полю.',
            focus: 'Перемещает фокус клавиатуры на лежащее в основе нативное поле.',
            togglePasswordVisibility:
              'Переключает состояние раскрытия пароля для полей type="password".',
            icon: 'Компонент ведущей иконки, отрисовываемый перед текстом.',
            maxLength: 'Максимальное число символов, которое принимает поле ввода.',
            minLength:
              'Минимальное число символов, передаётся как нативный атрибут minlength.',
          },
          'number-input': {
            allowNegative:
              'Разрешены ли отрицательные значения; при false нижняя граница равна 0.',
            ariaLabelledby:
              'Идентификаторы элементов, текст которых задаёт имя поля, например подписи вне компонента, передаются в нативный атрибут aria-labelledby.',
            labelIcon:
              'Необязательный компонент значка, отображаемый перед текстом подписи.',
            label: 'Текстовая метка, отображаемая над полем.',
            placeholder: 'Плейсхолдер, отображаемый, пока поле пустое.',
            size: 'Визуальный размер поля.',
            hint: 'Вспомогательный текст под полем, скрывается при отображении ошибки.',
            errorMsg:
              'Сообщение об ошибке под полем, заменяет подсказку и помечает поле недействительным.',
            disabled: 'Отключает поле.',
            readonly: 'Делает поле только для чтения.',
            required: 'Помечает поле как обязательное.',
            optional:
              'Добавляет после метки приглушённую пометку «(необязательно)», если не задан также required.',
            min: 'Минимальное значение; введённые значения ограничиваются им при потере фокуса.',
            max: 'Максимальное значение; введённые значения ограничиваются им при потере фокуса.',
            step: 'Величина, которую каждый шаг стрелками прибавляет или вычитает.',
            decimals:
              'Фиксированное число знаков после запятой, например 2 для 4.50; введённые значения округляются до него при потере фокуса.',
            maxDigits:
              'Ограничивает количество символов, принимаемых полем, и его ширину; шесть символов, если не задано.',
            id: 'id, применяемый к нативному input и атрибуту for метки, генерируется автоматически, если не задан.',
            value:
              'Текущее значение поля; null, когда пусто, двусторонняя привязка через [(value)].',
            changed: 'Срабатывает с новым значением при каждом его изменении.',
            focused: 'Срабатывает, когда поле получает фокус.',
            blurred: 'Срабатывает, когда поле теряет фокус.',
            focus: 'Перемещает фокус клавиатуры на лежащее в основе нативное поле.',
          },
          accordion: {
            size: 'Визуальный размер аккордеона; каждый элемент наследует его.',
            multi: 'Позволяет нескольким элементам оставаться раскрытыми одновременно.',
            headingLevel:
              'Уровень заголовка (1-6), применяемый к заголовку каждого элемента, чтобы аккордеон вписывался в структуру страницы.',
            highlightExpanded:
              'Подкрашивает заголовок открытого элемента и выводит его подпись, значок и стрелку в цвете бренда, чтобы он выделялся среди закрытых.',
            expandedValues:
              'Значения раскрытых элементов, двусторонняя привязка через [(expandedValues)]; заданное значение открывает элементы с самого начала. Без multi открытым остаётся только первый в порядке документа.',
          },
          alert: {
            dismissible:
              'Показывает кнопку закрытия, позволяющую пользователю закрыть оповещение.',
            variant:
              'Семантическая цветовая схема, определяющая иконку и палитру оповещения.',
            visible:
              'Отображается ли оповещение, двусторонняя привязка через [(visible)].',
            dismissed:
              'Срабатывает, когда пользователь закрывает оповещение кнопкой закрытия.',
            dismiss: 'Скрывает оповещение и испускает событие dismissed.',
            size: 'Масштабирует текст, иконку и отступ вместе.',
            icon: 'Переопределяет статусную иконку варианта по умолчанию любым компонентом иконки.',
            live: 'Как вспомогательные технологии объявляют оповещение: auto прерывает для error и warning и дожидается очереди для остальных, assertive или polite применяет один из этих режимов к любому варианту, а off ничего не объявляет, для статичного текста страницы.',
          },
          avatar: {
            src: 'URL изображения для отображения; откатывается к инициалам, затем к универсальной иконке пользователя.',
            alt: 'Альтернативный текст для изображения аватара.',
            initials: 'Инициалы, отображаемые, когда источник изображения не указан.',
            size: 'Предустановка диаметра аватара.',
            shape: 'Контур аватара: круг или скруглённый квадрат.',
          },
          badge: {
            variant: 'Семантическая цветовая схема бейджа.',
            size: 'Визуальный размер бейджа.',
            shape:
              'Внешняя форма бейджа (pill облегает содержимое, pin отрисовывается как круг для одиночных символов).',
            uppercase: 'Отображает содержимое полностью заглавными буквами.',
          },
          button: {
            variant: 'Визуальный стиль кнопки, определяющий её цвет и акцент.',
            size: 'Визуальный размер кнопки.',
            type: 'Нативный атрибут type, применяемый к лежащему в основе элементу button.',
            disabled: 'Отключает кнопку и подавляет события клика.',
            loading: 'Заменяет метку спиннером, сохраняя отрисованную ширину.',
            fullWidth: 'Растягивает кнопку на всю ширину контейнера.',
            align:
              'Выравнивает содержимое внутри кнопки, которая шире него, например растянутой на всю ширину. Начало и конец следуют направлению текста.',
            uppercase: 'Отображает метку полностью заглавными буквами.',
            ariaLabel:
              'Доступная метка для кнопки, когда её содержимого недостаточно для описания.',
            ariaCurrent:
              'Значение для нативного атрибута aria-current, помечающее кнопку как текущий элемент в наборе.',
            clicked:
              'Срабатывает при активации кнопки, подавляется в отключённом состоянии или при загрузке.',
            icon: 'Необязательный компонент иконки, отрисовываемый слева от метки.',
            ariaLabelledby:
              'Идентификаторы элементов, текст которых задаёт имя кнопки, передаются в нативный атрибут aria-labelledby.',
            ariaDescribedby:
              'Идентификаторы элементов, описывающих кнопку, например подсказки, передаются в нативный атрибут aria-describedby.',
            ariaExpanded:
              'Открыто ли содержимое, которое кнопка показывает и скрывает, передаётся в нативный атрибут aria-expanded.',
            ariaControls:
              'Id элемента, который кнопка показывает, скрывает или иным образом контролирует, передаётся в нативный атрибут aria-controls.',
            focus: 'Перемещает фокус клавиатуры на лежащую в основе нативную кнопку.',
          },
          'button-link': {
            variant: 'Визуальный стиль ссылки, определяющий её цвет и акцент.',
            size: 'Визуальный размер ссылки.',
            disabled:
              'Помечает ссылку недоступной через aria-disabled, убирает её из порядка табуляции и блокирует переход.',
            fullWidth: 'Растягивает ссылку на всю ширину контейнера.',
            align:
              'Выравнивает содержимое внутри ссылки, которая шире него, например растянутой на всю ширину. Начало и конец следуют направлению текста.',
            uppercase: 'Отображает метку полностью заглавными буквами.',
            icon: 'Необязательный компонент иконки, отрисовываемый перед меткой.',
          },
          card: {
            variant: 'Визуальный стиль поверхности карточки.',
            padding:
              'Предустановка отступов, применяемая к области содержимого карточки.',
            headerAlign: 'Горизонтальное выравнивание содержимого заголовка.',
            fullWidth: 'Растягивает карточку на всю доступную ширину.',
            headerDivider: 'Показывает разделитель между заголовком и телом.',
          },
          checkbox: {
            ariaLabelledby:
              'Идентификаторы элементов, текст которых задаёт имя поля, например подписи вне компонента, передаются в нативный атрибут aria-labelledby.',
            truncate:
              'Обрезает слишком длинную подпись многоточием и показывает полный текст во всплывающей подсказке.',
            ariaLabel: 'Доступное имя для флажка, когда видимая метка не отрисовывается.',
            checked:
              'Текущее состояние отметки, двусторонняя привязка через [(checked)].',
            count: 'Дополнительное значение, отображаемое приглушённо сразу после метки.',
            disabled: 'Отключает флажок.',
            readonly:
              'Оставляет элемент управления фокусируемым и озвучиваемым, но блокирует изменения, в отличие от disabled.',
            errorMsg:
              'Сообщение об ошибке под полем, заменяет подсказку и помечает поле недействительным.',
            hint: 'Вспомогательный текст под полем, скрывается при отображении ошибки.',
            id: 'id, применяемый к нативному input и атрибуту for метки, генерируется автоматически, если не задан.',
            indeterminate: 'Отрисовывает флажок в визуально неопределённом состоянии.',
            label: 'Текстовая метка, отрисовываемая рядом с флажком.',
            required: 'Помечает флажок как обязательный.',
            size: 'Визуальный размер флажка.',
            changed:
              'Срабатывает с новым состоянием отметки всякий раз, когда пользователь переключает флажок.',
          },
          'code-input': {
            changed: 'Срабатывает с новым значением при каждом его изменении.',
            disabled: 'Отключает каждую ячейку цифры.',
            errorMsg:
              'Сообщение об ошибке под полем, заменяет подсказку и помечает поле недействительным.',
            hint: 'Вспомогательный текст под полем, скрывается при отображении ошибки.',
            id: 'id, применяемый к ячейкам цифр и атрибуту for метки, генерируется автоматически, если не задан.',
            labelIcon:
              'Необязательный компонент значка, отображаемый перед текстом подписи.',
            label: 'Текстовая метка, отображаемая над полем.',
            ariaLabelledby:
              'Идентификаторы элементов, текст которых задаёт имя поля, например подписи вне компонента, передаются в нативный атрибут aria-labelledby.',
            length: 'Число ячеек цифр, из которых состоит код.',
            placeholder:
              'Текст плейсхолдера, распределяемый по одному символу на ячейку.',
            readonly: 'Делает поле только для чтения.',
            required: 'Помечает поле как обязательное.',
            optional:
              'Добавляет после метки приглушённую пометку «(необязательно)», если не задан также required.',
            size: 'Визуальный размер каждой ячейки цифры.',
            value: 'Текущее значение кода, двусторонняя привязка через [(value)].',
            completed: 'Срабатывает с полным кодом, как только введена каждая цифра.',
            focus:
              'Перемещает фокус клавиатуры на следующую пустую цифру (или на последнюю, когда всё заполнено).',
            allowAllChars:
              'Разрешить любой непробельный символ; когда выключено, принимаются только цифры.',
          },
          'color-picker': {
            compact:
              'Показывает триггер как простой образец цвета, без значения и кнопки очистки.',
            ariaLabelledby:
              'Идентификаторы элементов, текст которых задаёт имя поля, например подписи вне компонента, передаются в нативный атрибут aria-labelledby.',
            disabled: 'Отключает поле.',
            errorMsg:
              'Сообщение об ошибке под полем, заменяет подсказку и помечает поле недействительным.',
            format: 'Формат вывода испускаемого значения цвета (hex, rgb или hsl).',
            hint: 'Вспомогательный текст под полем, скрывается при отображении ошибки.',
            id: 'id, применяемый к триггеру и атрибуту for метки, генерируется автоматически, если не задан.',
            labelIcon:
              'Необязательный компонент значка, отображаемый перед текстом подписи.',
            label: 'Текстовая метка, отображаемая над полем.',
            placeholder: 'Плейсхолдер, отображаемый на триггере, пока цвет не выбран.',
            presets:
              'Предустановленные образцы, отображаемые внизу поповера; передайте пустой массив, чтобы скрыть их.',
            readonly: 'Делает поле только для чтения, не давая поповеру открываться.',
            required: 'Помечает поле как обязательное.',
            optional:
              'Добавляет после метки приглушённую пометку «(необязательно)», если не задан также required.',
            showAlpha:
              'Показывает альфа-ползунок и включает альфа-канал в испускаемое значение.',
            clearable: 'Показывать ли кнопку очистки, когда задано значение.',
            size: 'Визуальный размер триггера выбора цвета.',
            value: 'Текущая строка цвета, двусторонняя привязка через [(value)].',
            changed:
              'Срабатывает с новой строкой цвета всякий раз, когда выбор меняется.',
            cycleInputMode:
              'Переключает строку ввода поповера между hex-строкой и каналами RGB.',
            hasEyeDropper: 'Возвращает, поддерживает ли браузер EyeDropper API.',
            onHexInput:
              'Применяет введённый hex-текст к текущему цвету по мере редактирования пользователем.',
            onPopoverCloseRequested:
              'Закрывает поповер, когда пользователь нажимает за пределами выбора цвета.',
          },
          'copy-button': {
            ariaLabel:
              'Доступное имя кнопки, откатывается к переводу активного языка, если не задано.',
            size: 'Визуальный размер кнопки.',
            value: 'Текст, который записывается в буфер обмена при нажатии кнопки.',
          },
          divider: {
            label:
              'Необязательная центрированная метка, отрисовываемая внутри линии разделителя.',
            orientation: 'Ориентация, в которой проходит линия разделителя.',
            thick: 'Отрисовывает более толстую линию.',
          },
          'eagami-wordmark': {
            variant:
              'Вариант содержимого: default это голый логотип-надпись, byline добавляет строку «designed-by», tagline добавляет слоган.',
            layout: 'Размещает логотип-надпись в столбик по строкам или в одну строку.',
            size: 'Размер шрифта текста бренда в px или inherit, чтобы совпадать с окружающим текстом; остальной логотип масштабируется от него.',
            linked:
              'Отображает логотип как ссылку на eagami.com; отключите, чтобы встроить его в свою ссылку или статический контекст.',
          },
          'empty-state': {
            title: 'Текст заголовка, отображаемый над описанием.',
            description: 'Вспомогательный текст, отображаемый под заголовком.',
            size: 'Визуальный размер блока пустого состояния.',
            headingLevel:
              'Уровень заголовка, используемый для заголовка, чтобы он вписывался в структуру окружающего документа.',
            bordered: 'Отрисовывает пунктирную рамку вокруг блока.',
            icon: 'Необязательный компонент иконки, отрисовываемый в области медиа над заголовком.',
          },
          paginator: {
            groupThousands: 'Группирует тысячи запятыми в диапазоне и номерах страниц.',
            size: 'Визуальный размер пагинатора и его элементов управления.',
            align:
              'Горизонтальное выравнивание элементов управления пагинатора внутри их контейнера.',
            disabled: 'Отключает все элементы управления пагинатора.',
            page: 'Текущий номер страницы, двусторонняя привязка через [(page)].',
            pageSize:
              'Число элементов на странице, двусторонняя привязка через [(pageSize)].',
            pageSizeOptions:
              'Доступные размеры страниц, предлагаемые в селекторе размера страницы.',
            showPageSizeSelector:
              'Показывает элемент управления выбором размера страницы.',
            showRangeLabel: 'Показывает метку, описывающую видимый диапазон элементов.',
            totalItems:
              'Общее число элементов, используемое для вычисления количества страниц.',
            changed:
              'Срабатывает, когда пользователь меняет текущую страницу или размер страницы.',
            goToPage:
              'Переходит на заданную страницу, ограниченную допустимым диапазоном.',
            nextPage: 'Переходит на следующую страницу, если она существует.',
            prevPage: 'Переходит на предыдущую страницу, если она существует.',
            showAllOption:
              'Предлагает после вариантов размер страницы «Все», передавая при выборе PAGE_SIZE_ALL как размер страницы.',
            pageSizeLabel:
              'Что считает выбор размера страницы: локализованную подпись «Строк», «Элементов», «Результатов», «Товаров», «Записей», «Позиций», «Публикаций», «Статей» или «Месяцев» на странице.',
          },
          'progress-bar': {
            variant: 'Цветовой вариант полосы.',
            size: 'Визуальная толщина полосы.',
            value: 'Текущее значение прогресса.',
            max: 'Значение, при котором полоса заполнена.',
            buffer:
              'Буферизованная позиция впереди значения, показанная более бледным оттенком цвета заливки.',
            showPercentage: 'Показывает текущий процент рядом с полосой.',
            indeterminate:
              'Отрисовывает зацикленную анимацию для прогресса неизвестной длительности.',
            label: 'Текстовая метка, отображаемая над полосой.',
          },
          radio: {
            disabled: 'Отключает этот вариант.',
            id: 'id, применяемый к нативному radio-input и атрибуту for метки, генерируется автоматически, если не задан.',
            label: 'Текстовая метка, отрисовываемая рядом с радиокнопкой.',
            value:
              'Значение, которое этот вариант вносит в родительскую группу при выборе.',
          },
          'range-slider': {
            ariaLabelHigh:
              'Доступная метка для верхнего (конечного) ползунка, откатывается к метке поля, если не задана.',
            ariaLabelledby:
              'Идентификаторы элементов, текст которых задаёт имя поля, например подписи вне компонента, передаются в нативный атрибут aria-labelledby.',
            ariaLabelLow:
              'Доступная метка для нижнего (начального) ползунка, откатывается к метке поля, если не задана.',
            disabled: 'Отключает слайдер.',
            readonly:
              'Оставляет элемент управления фокусируемым и озвучиваемым, но блокирует изменения, в отличие от disabled.',
            errorMsg:
              'Сообщение об ошибке под слайдером, заменяет подсказку и помечает поле недействительным.',
            formatValue:
              'Форматтер, применяемый к каждому значению перед его отображением.',
            hint: 'Вспомогательный текст под слайдером, скрывается при отображении ошибки.',
            id: 'id, применяемый к слайдеру, генерируется автоматически, если не задан.',
            labelIcon:
              'Необязательный компонент значка, отображаемый перед текстом подписи.',
            label: 'Текстовая метка, отображаемая над слайдером.',
            max: 'Наибольшее значение, которого может достичь любой ползунок.',
            min: 'Наименьшее значение, которого может достичь любой ползунок.',
            required: 'Помечает поле как обязательное.',
            optional:
              'Добавляет после метки приглушённую пометку «(необязательно)», если не задан также required.',
            showMinMaxLabels: 'Показывает границы мин и макс на концах дорожки.',
            showValue: 'Показывает текущие нижнее и верхнее значения рядом со слайдером.',
            size: 'Визуальный размер дорожки и ползунков.',
            step: 'Приращение, к которому привязывается каждый ползунок при перемещении.',
            value:
              'Текущий кортеж диапазона [low, high], двусторонняя привязка через [(value)].',
            changed:
              'Срабатывает с новым кортежем [low, high] всякий раз, когда любой ползунок перемещается.',
            commitThumb:
              'Привязывает ползунок к ближайшему шагу, ограничивает его границами и сдерживает противоположным ползунком.',
            groupThousands:
              'Группирует отображаемые значения разделителями тысяч, игнорируется, когда предоставлен пользовательский formatValue.',
            formatDisplay:
              'Форматирует значение для отображения, применяя группировку тысяч, если не задана пользовательская функция formatValue.',
          },
          rating: {
            allowHalf:
              'Разрешает гранулярность в половину звезды, позволяя значению двигаться шагами по 0,5.',
            changed: 'Срабатывает с новым значением при каждом его изменении.',
            clearable: 'Клик по текущему значению сбрасывает рейтинг обратно к 0.',
            disabled: 'Отключает рейтинг.',
            errorMsg:
              'Сообщение об ошибке под рейтингом, заменяет подсказку и помечает его недействительным.',
            halfIcon:
              'Класс самостоятельного компонента, отрисовываемый для половинных позиций, когда allowHalf равно true.',
            hint: 'Вспомогательный текст под рейтингом, скрывается при отображении ошибки.',
            icon: 'Класс самостоятельного компонента, отрисовываемый для пустых и полных позиций.',
            id: 'id, применяемый к рейтингу и его метке, генерируется автоматически, если не задан.',
            labelIcon:
              'Необязательный компонент значка, отображаемый перед текстом подписи.',
            label: 'Текстовая метка, отображаемая над рейтингом.',
            ariaLabelledby:
              'Идентификаторы элементов, текст которых задаёт имя поля, например подписи вне компонента, передаются в нативный атрибут aria-labelledby.',
            max: 'Наибольшее значение рейтинга и число отрисовываемых звёзд.',
            min: 'Наименьшее значение рейтинга, которое может выбрать пользователь.',
            readonly:
              'Отрисовывает рейтинг только для отображения, игнорируя клики и ввод с клавиатуры.',
            required: 'Помечает рейтинг как обязательный.',
            optional:
              'Добавляет после метки приглушённую пометку «(необязательно)», если не задан также required.',
            size: 'Визуальный размер рейтинга.',
            value: 'Текущее значение рейтинга, двусторонняя привязка через [(value)].',
            hoverChanged:
              'Срабатывает с предпросматриваемым значением при наведении и с null, когда курсор уходит.',
            iconForState:
              'Возвращает класс компонента для создания экземпляра для заданного состояния звезды.',
            stateFor:
              'Определяет состояние отрисовки (пустое, половинное или полное) для позиции звезды.',
          },
          skeleton: {
            animated:
              'Воспроизводит пульсирующую анимацию мерцания, автоматически подавляется, когда пользователь предпочитает уменьшенную анимацию.',
            height:
              'Явная CSS-высота, применяемая к плейсхолдеру, по умолчанию равна собственному размеру формы, если не задана.',
            variant:
              'Предустановка формы плейсхолдера: текстовая строка, круг или прямоугольник.',
            width:
              'Явная CSS-ширина, применяемая к плейсхолдеру, по умолчанию равна собственному размеру формы, если не задана.',
          },
          slider: {
            ariaLabel:
              'Доступная метка, применяемая, когда видимая метка не отрисовывается.',
            ariaLabelledby:
              'Идентификаторы элементов, текст которых задаёт имя поля, например подписи вне компонента, передаются в нативный атрибут aria-labelledby.',
            disabled: 'Отключает слайдер.',
            readonly:
              'Оставляет элемент управления фокусируемым и озвучиваемым, но блокирует изменения, в отличие от disabled.',
            errorMsg:
              'Сообщение об ошибке под слайдером, заменяет подсказку и помечает поле недействительным.',
            formatValue:
              'Форматтер, превращающий числовое значение в отображаемый текст.',
            hint: 'Вспомогательный текст под слайдером, скрывается при отображении ошибки.',
            labelIcon:
              'Необязательный компонент значка, отображаемый перед текстом подписи.',
            id: 'id, применяемый к слайдеру и его метке, генерируется автоматически, если не задан.',
            label: 'Текстовая метка, отображаемая над слайдером.',
            max: 'Наибольшее значение, которого может достичь слайдер.',
            min: 'Наименьшее значение, которого может достичь слайдер.',
            required: 'Помечает слайдер как обязательный.',
            optional:
              'Добавляет после метки приглушённую пометку «(необязательно)», если не задан также required.',
            showMinMaxLabels: 'Показывает границы мин и макс под дорожкой.',
            snapValues:
              'Значения, к которым ползунок примагничивается при перетаскивании; каждое отмечено насечкой на шкале.',
            showValue: 'Показывает текущее значение рядом с меткой.',
            size: 'Визуальный размер дорожки и ползунка слайдера.',
            step: 'Приращение, к которому привязывается значение при движении слайдера.',
            value: 'Текущее значение слайдера, двусторонняя привязка через [(value)].',
            changed:
              'Срабатывает с новым привязанным значением всякий раз, когда слайдер перемещается.',
            groupThousands:
              'Группирует отображаемые значения разделителями тысяч, игнорируется, когда предоставлен пользовательский formatValue.',
            formatDisplay:
              'Форматирует значение для отображения, применяя группировку тысяч, если не задана пользовательская функция formatValue.',
          },
          spinner: {
            label:
              'Доступная метка, объявляемая ассистивным технологиям, откатывается к переводу активного языка, если не задана. Пустая строка показывает только круг.',
            size: 'Визуальный размер спиннера.',
          },
          switch: {
            ariaLabel:
              'Доступная метка для переключателя, когда видимая метка не отрисовывается.',
            ariaLabelledby:
              'Идентификаторы элементов, текст которых задаёт имя поля, например подписи вне компонента, передаются в нативный атрибут aria-labelledby.',
            checked:
              'Текущее состояние вкл/выкл, двусторонняя привязка через [(checked)].',
            disabled: 'Отключает переключатель и блокирует переключение.',
            readonly:
              'Оставляет элемент управления фокусируемым и озвучиваемым, но блокирует изменения, в отличие от disabled.',
            errorMsg:
              'Сообщение об ошибке под переключателем, заменяет подсказку и помечает поле недействительным.',
            hint: 'Вспомогательный текст под переключателем, скрывается при отображении ошибки.',
            id: 'id, применяемый к лежащему в основе флажку и атрибуту for метки, генерируется автоматически, если не задан.',
            label: 'Текстовая метка, отрисовываемая рядом с переключателем.',
            required: 'Помечает переключатель как обязательный.',
            size: 'Визуальный размер переключателя.',
            variant:
              'Статусный тон дорожки: тонированная в выключенном состоянии и сплошная во включённом.',
            onIcon:
              'Необязательный компонент иконки, отрисовываемый в ползунке, пока переключатель включён.',
            offIcon:
              'Необязательный компонент иконки, отрисовываемый в ползунке, пока переключатель выключен.',
            changed:
              'Срабатывает с новым состоянием отметки всякий раз, когда пользователь переключает переключатель.',
          },
          tag: {
            color:
              'Цвет заливки: красит тег вместо варианта. Сам по себе должен быть шестнадцатеричным значением, по которому тег подбирает более читаемый цвет текста; вместе с ink принимает любой цвет CSS, например зависящий от темы var(--my-token).',
            ink: 'Цвет текста в виде любого цвета CSS, заменяющий цвет, который тег подобрал бы для color. С ним color может быть значением, которое тег не умеет измерить, а за контраст между ними отвечает вызывающая сторона.',
            variant: 'Семантическая цветовая схема тега.',
            size: 'Визуальный размер тега.',
            icon: 'Необязательный компонент значка, отображаемый перед текстом подписи.',
            maxWidth:
              'Максимальная ширина тега в виде длины CSS; более длинная подпись обрезается. Также задаётся через --ea-tag-max-width.',
            tooltip:
              'Где подпись, обрезанная maxWidth, показывает полный текст: над тегом или под ним, либо none, чтобы скрыть его.',
            removable:
              'Отрисовывает кнопку удаления, которая испускает removed при активации.',
            disabled: 'Отключает тег и его кнопку удаления.',
            uppercase: 'Отображает метку полностью заглавными буквами.',
            removeLabel:
              'Доступная метка для кнопки удаления, откатывается к активному языку.',
            removeTabbable:
              'Является ли кнопка удаления точкой остановки табуляции; задайте false внутри составного виджета, который сам управляет навигацией с клавиатуры.',
            removed:
              'Срабатывает, когда пользователь активирует кнопку удаления на удаляемом теге.',
          },
          textarea: {
            ariaLabelledby:
              'Идентификаторы элементов, текст которых задаёт имя поля, например подписи вне компонента, передаются в нативный атрибут aria-labelledby.',
            changed: 'Срабатывает с новым значением при каждом его изменении.',
            disabled: 'Отключает поле.',
            errorMsg:
              'Сообщение об ошибке под полем, заменяет подсказку и помечает поле недействительным.',
            hint: 'Вспомогательный текст под полем, скрывается при отображении ошибки.',
            id: 'id, применяемый к нативному textarea и атрибуту for метки, генерируется автоматически, если не задан.',
            labelIcon:
              'Необязательный компонент значка, отображаемый перед текстом подписи.',
            label: 'Текстовая метка, отображаемая над полем.',
            maxHeight:
              'Потолок высоты поля в виде длины CSS; за его пределами textarea прокручивается вертикально, а не растёт.',
            minHeight:
              'Минимальная высота в виде длины CSS; никогда не меньше высоты по умолчанию.',
            maxLength: 'Максимальное число символов, которое принимает поле.',
            showCount:
              'Показывает под полем число введённых символов, относительно maxLength, если оно задано.',
            placeholder: 'Плейсхолдер, отображаемый, пока поле пустое.',
            typedPlaceholder:
              'Подсказки, которые печатаются в пустом поле по одному символу с мигающим курсором и по кругу сменяют друг друга; при уменьшенной анимации они меняются целиком. Заменяет placeholder, пока задан.',
            readonly: 'Делает поле только для чтения.',
            required: 'Помечает поле как обязательное.',
            optional:
              'Добавляет после метки приглушённую пометку «(необязательно)», если не задан также required.',
            resize: 'Ось, вдоль которой пользователь может изменять размер поля.',
            size: 'Визуальный размер поля.',
            value: 'Текущее значение поля, двусторонняя привязка через [(value)].',
            blurred: 'Срабатывает, когда поле теряет фокус.',
            focused: 'Срабатывает, когда поле получает фокус.',
            focus: 'Перемещает фокус клавиатуры на лежащее в основе нативное textarea.',
            getSelection:
              'Возвращает выделенный диапазон как начальную и конечную позиции символов, сохраняющиеся после потери полем фокуса.',
            insertText:
              'Заменяет выделение переданным текстом, ставит курсор после него и уведомляет форму так же, как при вводе.',
          },
          'avatar-editor': {
            accept:
              'Принимаемые MIME-типы для выбора файла, передаваемые нативному input.',
            aspectRatio:
              'Ширина, делённая на высоту рамки кадрирования: 1 означает квадрат, 1,6 означает 16:10.',
            canvasSize:
              'Ширина холста кадрирования в пикселях; высота определяется aspectRatio.',
            cropState:
              'Начальное состояние панорамирования/масштаба для восстановления при загрузке исходного изображения.',
            currentSrc: 'URL изображения для загрузки в редактор при инициализации.',
            displayWidth:
              'Ширина в пикселях, в которой будет показан экспортированный кадр; редактор предупреждает, если изображение в рамке уже и будет выглядеть пикселизированным.',
            exportQuality:
              'Качество JPEG/WebP, используемое при экспорте кадрированного изображения, от 0 до 1.',
            exportType:
              'MIME-тип экспортируемого blob изображения (например, image/png или image/jpeg).',
            letterbox:
              'Позволяет уменьшить изображение, пока оно целиком не поместится в рамку, а остаток рамки заполняет цветом --ea-avatar-editor-letterbox.',
            loading: 'Показывает оверлей-скелет, пока загружается внешний ресурс.',
            maxFileSize:
              'Максимально допустимый размер файла в байтах; файлы сверх этого лимита испускают errored.',
            maxZoom:
              'Максимальный множитель масштаба, которого может достичь пользователь.',
            minZoom:
              'Минимальный множитель масштаба, которого может достичь пользователь.',
            shape:
              'Форма маски кадрирования, применяемая к холсту и экспортируемому изображению.',
            cropped:
              'Срабатывает, когда пользователь экспортирует кадр, предоставляя и Blob, и data URL.',
            cropStateChanged:
              'Срабатывает всякий раз, когда пользователь панорамирует или масштабирует изображение, полезно для сохранения состояния правки.',
            errored:
              'Срабатывает с понятным человеку сообщением, когда валидация файла не проходит.',
            fileSelected:
              'Срабатывает, когда файл выбран с диска или перетащен в редактор.',
            removed:
              'Срабатывает, когда текущее изображение очищается через элемент управления удаления.',
            captureOriginal:
              'Помечает текущее изображение и состояние кадрирования как базовое для revertImage.',
            exportCrop:
              'Отрисовывает текущий кадр на внеэкранный холст, испускает cropped и разрешается с Blob.',
            openFilePicker: 'Открывает нативный диалог выбора файла.',
            removeImage:
              'Очищает загруженное изображение и сбрасывает панорамирование и масштаб к значениям по умолчанию.',
            revertImage:
              'Восстанавливает изображение и состояние кадрирования, захваченные последним вызовом captureOriginal.',
            setZoom:
              'Задаёт уровень масштаба, ограниченный настроенным диапазоном minZoom и maxZoom.',
            updateImageDarkness:
              'Сэмплирует видимую область кадрирования, чтобы определить, темнее ли изображение, чем средне-серый.',
          },
          'avatar-group': {
            ariaLabelledby:
              'Идентификаторы элементов, текст которых задаёт имя компонента, например заголовка, используются вместо ariaLabel.',
            max: 'Наибольшее число показанных аватаров, не меньше 1, после которого остальные сворачиваются в аватар «+N»; без значения показываются все.',
            shape: 'Форма каждого аватара в группе.',
            size: 'Предустановленный диаметр каждого аватара в группе.',
          },
          'context-menu-trigger': {
            target:
              'ea-menu или ea-popover, открываемый как контекстное меню хост-элемента; null оставляет меню браузера.',
            contextMenuPosition:
              'Где открывается цель: pointer открывает её у указателя, а с клавиатуры под элементом в фокусе; anchor открывает её в её позиции относительно хоста.',
            contextMenuData:
              'Данные этого хоста, передаваемые цели ea-menu при открытии и читаемые через её triggerData(), чтобы одно меню обслуживало много хостов.',
          },
          'menu-trigger': {
            menu: 'Экземпляр ea-menu, которым управляет этот триггер.',
          },
          tooltip: {
            tooltipOpen:
              'Программно показывает или скрывает подсказку для триггера, на который не наводят указатель и не ставят фокус; null оставляет это наведению и фокусу.',
            whenClipped:
              'Показывает подсказку, только пока триггер обрезает собственное содержимое.',
            flip: 'Переносит подсказку на противоположную сторону, если с запрошенной нет места.',
            maxWidth:
              'Максимальная ширина в виде длины CSS; текст переносится на этой ширине (нижний предел 50px). Подсказка никогда не выходит за пределы окна просмотра.',
            showDelay:
              'Задержка в миллисекундах перед появлением подсказки при наведении или фокусе с клавиатуры. Если указатель уходит с триггера раньше, подсказка не появляется.',
            dismissDelay:
              'Задержка в миллисекундах перед скрытием прокручиваемой подсказки после ухода указателя, достаточная, чтобы навести на неё. Подсказки, которые помещаются, скрываются сразу.',
            eaTooltip:
              'Содержимое подсказки, отображаемой при наведении и фокусе с клавиатуры. Принимает обычную строку или TemplateRef для стилизованного содержимого.',
            tooltipPosition: 'Размещение подсказки относительно её хост-элемента.',
          },
          'time-picker': {
            ariaLabelledby:
              'Идентификаторы элементов, текст которых задаёт имя поля, например подписи вне компонента, передаются в нативный атрибут aria-labelledby.',
            disabled: 'Отключает выбор времени.',
            errorMsg:
              'Сообщение об ошибке под полем, заменяет подсказку и помечает поле недействительным.',
            format:
              'Формат отображения метки триггера; значение для передачи всегда в 24-часовом формате.',
            hint: 'Вспомогательный текст под полем, скрывается при отображении ошибки.',
            id: 'id, применяемый к триггеру и атрибуту for метки, генерируется автоматически, если не задан.',
            includeSeconds: 'Показывает столбец секунд рядом с часами и минутами.',
            labelIcon:
              'Необязательный компонент значка, отображаемый перед текстом подписи.',
            label: 'Текстовая метка, отображаемая над полем.',
            minuteStep:
              'Приращение, к которому привязывается столбец минут при пошаговом изменении или перетаскивании.',
            placeholder: 'Плейсхолдер, отображаемый на триггере, пока время не выбрано.',
            readonly: 'Делает поле только для чтения, не давая поповеру открываться.',
            required: 'Помечает поле как обязательное.',
            optional:
              'Добавляет после метки приглушённую пометку «(необязательно)», если не задан также required.',
            secondStep:
              'Приращение, к которому привязывается столбец секунд при пошаговом изменении или перетаскивании.',
            size: 'Визуальный размер триггера выбора времени.',
            value:
              'Текущая строка времени в формате HH:MM или HH:MM:SS (24-часовой), двусторонняя привязка через [(value)], или null, если не задана.',
            changed:
              'Срабатывает с новой строкой времени всякий раз, когда пользователь меняет выбранное время.',
            onPopoverCloseRequested:
              'Закрывает поповер, когда пользователь нажимает за пределами выбора времени.',
            step: 'Изменяет заданный столбец единицы вверх или вниз на одно настроенное приращение.',
            togglePeriod:
              'Переключает период AM/PM в 12-часовом режиме, переключая 12-часовое смещение.',
          },
          autocomplete: {
            ariaLabelledby:
              'Идентификаторы элементов, текст которых задаёт имя поля, например подписи вне компонента, передаются в нативный атрибут aria-labelledby.',
            clearable: 'Показывает кнопку очистки, пока в поле есть значение.',
            disabled: 'Отключает поле.',
            emptyMessage:
              'Сообщение, отображаемое в списке, когда ни один вариант не соответствует текущему вводу, откатывается к переводу активного языка, если не задано.',
            errorMsg:
              'Сообщение об ошибке под полем, заменяет подсказку и помечает поле недействительным.',
            hint: 'Вспомогательный текст под полем, скрывается при отображении ошибки.',
            id: 'id, применяемый к нативному input и атрибуту for метки, генерируется автоматически, если не задан.',
            labelIcon:
              'Необязательный компонент значка, отображаемый перед текстом подписи.',
            label: 'Текстовая метка, отображаемая над полем.',
            loading:
              'Показывает строку загрузки вместо сообщения о пустом списке, пока загружаются результаты, например при поиске на сервере.',
            maxResults:
              'Максимальное число вариантов, отображаемых в списке подсказок одновременно.',
            minLength:
              'Минимальное число символов, требуемое перед появлением списка подсказок.',
            maxLength: 'Максимальное число символов, которое принимает поле ввода.',
            options:
              'Полный список вариантов, доступных для фильтрации и выбора, плоский или разделённый на группы.',
            placeholder: 'Плейсхолдер, отображаемый, пока поле пустое.',
            readonly: 'Делает поле только для чтения.',
            required: 'Помечает поле как обязательное.',
            optional:
              'Добавляет после метки приглушённую пометку «(необязательно)», если не задан также required.',
            size: 'Визуальный размер поля.',
            value: 'Текущее значение поля, двусторонняя привязка через [(value)].',
            blurred: 'Срабатывает, когда input теряет фокус.',
            changed:
              'Срабатывает всякий раз, когда меняется текст ввода, включая правки свободного текста.',
            focused: 'Срабатывает, когда input получает фокус.',
            selected:
              'Срабатывает, когда пользователь выбирает вариант из списка подсказок.',
            close: 'Закрывает список подсказок без изменения текущего значения.',
            focus: 'Перемещает фокус клавиатуры на лежащий в основе текстовый input.',
            selectOption:
              'Программно выбирает заданный вариант, обновляя значение и закрывая список.',
          },
          'command-palette': {
            disabledWhen:
              'Необязательный предикат, отключающий каждый элемент, для которого он возвращает true, в дополнение к собственному флагу disabled элемента.',
            emptyMessage:
              'Сообщение, отображаемое, когда поисковый запрос не соответствует ни одному элементу, откатывается к переводу активного языка, если не задано.',
            items: 'Полный список элементов-команд, доступных для поиска и выполнения.',
            open: 'Открыт ли диалог палитры, двусторонняя привязка через [(open)].',
            placeholder: 'Плейсхолдер, отображаемый внутри поля поиска, пока оно пустое.',
            execute:
              'Срабатывает, когда пользователь выбирает команду, испуская выбранный элемент.',
            showActiveHighlight:
              'Возвращает, должна ли активная строка отрисовывать свой подсвеченный фон для заданного плоского индекса.',
          },
          tabs: {
            ariaLabelledby:
              'Идентификаторы элементов, текст которых задаёт имя компонента, например заголовка, используются вместо ariaLabel.',
            activeTab:
              'Значение текущей активной вкладки, двусторонняя привязка через [(activeTab)].',
            size: 'Визуальный размер вкладок.',
            variant: 'Визуальный стиль панели вкладок: underline или filled.',
            orientation:
              'Размещает панель вкладок над содержимым (horizontal) или в колонке рядом с ним (vertical).',
            changed:
              'Срабатывает со значением вновь активной вкладки всякий раз, когда активная вкладка меняется.',
            selectTab: 'Программно активирует вкладку с заданным значением.',
          },
          tab: {
            count:
              'Число, отображаемое в значке-счётчике после метки и читаемое как часть имени вкладки; числа группируются по правилам языка, а текст вроде 99+ показывается как есть.',
            icon: 'Необязательный компонент значка, отображаемый перед меткой.',
            disabled: 'Отключает эту вкладку, не давая пользователю выбрать её.',
            id: 'id, применяемый к кнопке вкладки и её панели, генерируется автоматически, если не задан.',
            label: 'Текстовая метка, отображаемая на кнопке вкладки.',
            value:
              'Уникальное значение, идентифицирующее эту вкладку внутри родительской группы ea-tabs.',
          },
          'date-picker': {
            shortcuts:
              'Даты и диапазоны, которые выбираются одним шагом рядом с календарём: готовые, например today и last7Days, или label со своим value. Режим single опускает диапазоны, а сами диапазоны ограничены minDate и maxDate.',
            disabled: 'Отключает выбор даты.',
            errorMsg:
              'Сообщение об ошибке под полем, заменяет подсказку и помечает поле недействительным.',
            format: 'Формат отображения выбранной даты (short, medium или long).',
            hint: 'Вспомогательный текст под полем, скрывается при отображении ошибки.',
            id: 'id, применяемый к полю и атрибуту for метки, генерируется автоматически, если не задан.',
            labelIcon:
              'Необязательный компонент значка, отображаемый перед текстом подписи.',
            label: 'Текстовая метка, отображаемая над полем.',
            locale:
              'Тег языка BCP 47, используемый для форматирования даты, откатывается к глобальному языку, если не задан.',
            maxDate:
              'Самая поздняя дата, которую может выбрать пользователь; даты после неё отключены в календаре.',
            minDate:
              'Самая ранняя дата, которую может выбрать пользователь; даты до неё отключены в календаре.',
            disabledWeekdays:
              'Дни недели, которые нельзя выбрать, в виде чисел от 0 для воскресенья до 6 для субботы.',
            disabledDates:
              'Отдельные даты и диапазоны с началом и концом включительно, которые нельзя выбрать, в дополнение к границам minDate и maxDate.',
            placeholder: 'Плейсхолдер, отображаемый в поле, пока дата не выбрана.',
            ariaLabelledby:
              'Идентификаторы элементов, текст которых задаёт имя поля, например подписи вне компонента, передаются в нативный атрибут aria-labelledby.',
            readonly: 'Делает поле только для чтения, не давая календарю открываться.',
            required: 'Помечает поле как обязательное.',
            optional:
              'Добавляет после метки приглушённую пометку «(необязательно)», если не задан также required.',
            size: 'Визуальный размер поля выбора даты.',
            mode: 'Выбирает одну дату или, в режиме range, даты начала и окончания, причём доступными днями должны быть только оба конца.',
            range:
              'Выбранные даты начала и окончания в режиме range, двусторонняя привязка через [(range)].',
            value: 'Текущая выбранная дата, двусторонняя привязка через [(value)].',
            weekStartsOn:
              'Первый день недели в сетке календаря (0 для воскресенья, 1 для понедельника).',
            changed:
              'Срабатывает, когда выбранная дата меняется, в том числе при очистке.',
            rangeChanged:
              'Срабатывает в режиме range, когда выбранный период меняется, в том числе при очистке.',
            clear:
              'Очищает выбранную дату или период и испускает changed или rangeChanged со значением null.',
            close: 'Закрывает поповер календаря.',
            focus: 'Перемещает фокус клавиатуры на поле даты.',
            onPopoverCloseRequested:
              'Закрывает поповер, когда пользователь нажимает за пределами выбора даты.',
            open: 'Открывает поповер календаря и перемещает фокус на сфокусированную ячейку дня.',
            toggle: 'Переключает поповер календаря между открытым и закрытым состоянием.',
          },
          'date-time-picker': {
            disabled: 'Отключает выбор времени.',
            errorMsg:
              'Сообщение об ошибке под полем, заменяет подсказку и помечает поле недействительным.',
            format: 'Формат отображения выбранной даты (short, medium или long).',
            timeFormat:
              'Формат, в котором время отображается и задаётся: 12h с AM и PM или 24h.',
            includeSeconds: 'Показывает столбец секунд рядом с часами и минутами.',
            minuteStep:
              'Приращение, к которому привязывается столбец минут при пошаговом изменении или перетаскивании.',
            secondStep:
              'Приращение, к которому привязывается столбец секунд при пошаговом изменении или перетаскивании.',
            defaultTime:
              'Время, которое получает день, выбранный до установки времени, в формате HH:MM (24-часовом).',
            hint: 'Вспомогательный текст под полем, скрывается при отображении ошибки.',
            id: 'id, применяемый к полю и атрибуту for метки, генерируется автоматически, если не задан.',
            labelIcon:
              'Необязательный компонент значка, отображаемый перед текстом подписи.',
            label: 'Текстовая метка, отображаемая над полем.',
            locale:
              'Тег языка BCP 47, используемый для форматирования даты, откатывается к глобальному языку, если не задан.',
            maxDate:
              'Самые поздние дата и время, которые может выбрать пользователь, с точностью до минуты; более поздние дни отключены в календаре.',
            minDate:
              'Самые ранние дата и время, которые может выбрать пользователь, с точностью до минуты; более ранние дни отключены в календаре.',
            disabledWeekdays:
              'Дни недели, которые нельзя выбрать, в виде чисел от 0 для воскресенья до 6 для субботы.',
            disabledDates:
              'Отдельные даты и диапазоны с началом и концом включительно, которые нельзя выбрать, в дополнение к границам minDate и maxDate.',
            placeholder: 'Плейсхолдер, отображаемый в поле, пока ничего не выбрано.',
            ariaLabelledby:
              'Идентификаторы элементов, текст которых задаёт имя поля, например подписи вне компонента, передаются в нативный атрибут aria-labelledby.',
            readonly: 'Делает поле только для чтения, не давая поповеру открываться.',
            required: 'Помечает поле как обязательное.',
            optional:
              'Добавляет после метки приглушённую пометку «(необязательно)», если не задан также required.',
            size: 'Визуальный размер поля выбора даты и времени.',
            value:
              'Текущие выбранные дата и время, двусторонняя привязка через [(value)].',
            weekStartsOn:
              'Первый день недели в сетке календаря (0 для воскресенья, 1 для понедельника).',
            changed:
              'Срабатывает, когда меняется дата или время, в том числе при очистке.',
            clear: 'Очищает дату и время и испускает changed со значением null.',
            close: 'Закрывает поповер календаря.',
            focus: 'Перемещает фокус клавиатуры на поле даты и времени.',
            open: 'Открывает поповер календаря и перемещает фокус на сфокусированную ячейку дня.',
            toggle: 'Переключает поповер календаря между открытым и закрытым состоянием.',
          },
          menu: {
            size: 'Визуальный размер меню; каждый элемент наследует его.',
            maxHeight:
              'Максимальная высота прокручиваемого списка как CSS-длина; более высокие меню прокручиваются за её пределы.',
            ariaLabel:
              'Доступная метка для списка меню, откатывается к активному языку, если не задана.',
            disabled: 'Отключает меню, не давая ему открываться.',
            id: 'id, применяемый к элементу списка меню, генерируется автоматически, если не задан.',
            open: 'Открыто ли меню, двусторонняя привязка через [(open)].',
            placement: 'Размещение списка меню относительно его элемента-триггера.',
            closed: 'Срабатывает, когда меню закрывается.',
            opened: 'Срабатывает, когда меню открывается.',
            close: 'Закрывает меню и по желанию возвращает фокус элементу-триггеру.',
            focusFirstItem:
              'Перемещает фокус клавиатуры на первый включённый элемент в меню.',
            onPopoverCloseRequested:
              'Закрывает меню, когда пользователь нажимает за его пределами.',
            openAsContextMenu:
              'Открывает меню как контекстное меню элемента, в точке области просмотра или у самого элемента, и при закрытии возвращает фокус туда, где он был.',
            openAt:
              'Открывает меню, привязанное к заданному элементу-триггеру, и фокусирует первый элемент.',
            toggleAt:
              'Переключает состояние открытия меню, привязывая его к заданному элементу-триггеру.',
          },
          'menu-item': {
            submenu:
              'Другое ea-menu, которое пункт открывает рядом с собой при наведении, щелчке или нажатии стрелки в его сторону, вместо выполнения команды.',
            disabled: 'Отключает элемент и подавляет события клика.',
            variant:
              'Визуальный стиль элемента; используйте danger для деструктивных действий.',
            clicked:
              'Срабатывает при активации элемента; родительское меню закрывается сразу после.',
            type: 'Что делает элемент: action выполняет команду, checkbox включает или выключает параметр, а radio выбирает один вариант своей ea-menu-group.',
            checked:
              'Включён ли элемент checkbox, двусторонняя привязка через [(checked)].',
            value:
              'Значение, которое элемент radio передаёт своей ea-menu-group при выборе.',
          },
          'menu-group': {
            label:
              'Заголовок над элементами группы, который также называет группу для программ чтения с экрана.',
            value:
              'Значение отмеченного элемента radio в группе, двусторонняя привязка через [(value)].',
          },
          'menu-separator': {},
          'multi-select': {
            loading:
              'Показывает строку загрузки вместо сообщения о пустом списке, пока загружаются результаты, например при поиске на сервере.',
            remoteSearch:
              'Оставляет сопоставление с текстом поиска приложению, если варианты приходят с сервера: они показываются как есть, а выбранные остаются выбранными, даже если следующий поиск их не вернул.',
            searched:
              'Срабатывает с текстом поиска по мере ввода и с пустой строкой после его очистки.',
            created: 'Срабатывает с введённым текстом, когда выбрана строка создания.',
            allowCreate:
              'Предлагает строку создания, когда текст поиска не совпадает ни с одной опцией.',
            disabled: 'Отключает мультивыбор.',
            errorMsg:
              'Сообщение об ошибке под полем, заменяет подсказку и помечает поле недействительным.',
            hint: 'Вспомогательный текст под полем, скрывается при отображении ошибки.',
            id: 'id, применяемый к триггеру и атрибуту for метки, генерируется автоматически, если не задан.',
            labelIcon:
              'Необязательный компонент значка, отображаемый перед текстом подписи.',
            label: 'Текстовая метка, отображаемая над полем.',
            ariaLabelledby:
              'Идентификаторы элементов, текст которых задаёт имя поля, например подписи вне компонента, передаются в нативный атрибут aria-labelledby.',
            maxVisibleChips:
              'Максимальное число чипов, отображаемых в триггере, прежде чем остальные сворачиваются в счётчик-пилюлю.',
            maxChipWidth:
              'Максимальная ширина чипа выбранного значения в виде длины CSS; более длинная подпись обрезается и показывает полный текст в подсказке.',
            popoverMaxHeight:
              'Максимальная высота списка вариантов в виде длины CSS, после которой список прокручивается.',
            popoverMaxWidth:
              'Максимальная ширина списка вариантов в виде длины CSS или anchor, чтобы ограничить её шириной поля.',
            options:
              'Список выбираемых вариантов, отрисовываемых в выпадающем списке, плоский или разделённый на группы.',
            placeholder: 'Плейсхолдер, отображаемый на триггере, пока вариант не выбран.',
            readonly: 'Делает поле только для чтения.',
            required: 'Помечает поле как обязательное.',
            optional:
              'Добавляет после метки приглушённую пометку «(необязательно)», если не задан также required.',
            searchable: 'Показывает поле поиска вверху поповера.',
            searchPlaceholder:
              'Плейсхолдер, отображаемый внутри поля поиска, когда поисковый запрос пустой.',
            selectAll:
              'Показывает трёхпозиционную строку «выбрать всё» вверху списка вариантов.',
            size: 'Визуальный размер триггера мультивыбора.',
            value: 'Выбранные значения вариантов, двусторонняя привязка через [(value)].',
            changed: 'Срабатывает с новым значением всякий раз, когда выбор меняется.',
            clear: 'Очищает каждый выбор и останавливает распространение события.',
            handlePopoverKeydown:
              'Обрабатывает навигацию с клавиатуры внутри открытого поповера, маршрутизируя клавиши-стрелки, Enter, Space и Escape.',
            onPopoverCloseRequested:
              'Вызывается поповером, когда пользователь нажимает за его пределами или прокручивает; закрывает панель и помечает поле тронутым.',
            orderedValues:
              'Возвращает заданный набор значений, переупорядоченный в соответствии с массивом входных вариантов.',
            removeChip: 'Удаляет заданный вариант из текущего выбора.',
            toggleOption:
              'Переключает принадлежность заданного варианта к текущему выбору.',
            toggleSelectAll:
              'Выбирает все отфильтрованные варианты, если какие-либо не выбраны, или снимает выбор со всех отфильтрованных вариантов, если выбраны все.',
          },
          dropdown: {
            loading:
              'Показывает строку загрузки вместо сообщения о пустом списке, пока загружаются результаты, например при поиске на сервере.',
            remoteSearch:
              'Оставляет сопоставление с текстом поиска приложению, если варианты приходят с сервера: они показываются как есть, а выбранный сохраняет подпись, даже если следующий поиск его не вернул.',
            searched:
              'Срабатывает с текстом поиска по мере ввода и с пустой строкой после его очистки.',
            disabled: 'Отключает выпадающий список.',
            errorMsg:
              'Сообщение об ошибке под полем, заменяет подсказку и помечает поле недействительным.',
            hint: 'Вспомогательный текст под полем, скрывается при отображении ошибки.',
            id: 'id, применяемый к триггеру и атрибуту for метки, генерируется автоматически, если не задан.',
            labelIcon:
              'Необязательный компонент значка, отображаемый перед текстом подписи.',
            label: 'Текстовая метка, отображаемая над полем.',
            ariaLabelledby:
              'Идентификаторы элементов, текст которых задаёт имя поля, например подписи вне компонента, передаются в нативный атрибут aria-labelledby.',
            options:
              'Список выбираемых вариантов, отрисовываемых в выпадающем списке, плоский или разделённый на группы.',
            placeholder: 'Плейсхолдер, отображаемый на триггере, пока вариант не выбран.',
            readonly: 'Делает поле только для чтения.',
            required: 'Помечает поле как обязательное.',
            optional:
              'Добавляет после метки приглушённую пометку «(необязательно)», если не задан также required.',
            clearable: 'Показывает кнопку очистки на триггере, пока выбран вариант.',
            searchable:
              'Добавляет над вариантами поле поиска, которое фильтрует их по мере ввода.',
            size: 'Визуальный размер триггера выпадающего списка.',
            value: 'Текущее выбранное значение, двусторонняя привязка через [(value)].',
            changed:
              'Срабатывает с новым значением, когда пользователь выбирает вариант или очищает выбор.',
            close: 'Закрывает выпадающий список без изменения текущего значения.',
            focus: 'Перемещает фокус клавиатуры на триггер выпадающего списка.',
            onPopoverCloseRequested:
              'Вызывается поповером, когда пользователь нажимает за пределами выпадающего списка; закрывает панель и помечает поле тронутым.',
            select: 'Программно выбирает заданный вариант и закрывает список.',
            toggle: 'Переключает выпадающий список между открытым и закрытым состоянием.',
          },
          'file-uploader': {
            ariaLabelledby:
              'Идентификаторы элементов, текст которых задаёт имя компонента, например заголовка, используются вместо ariaLabel.',
            accept:
              "Разделённые запятыми MIME-типы и расширения файлов, которые принимает зона перетаскивания, например 'image/*,.pdf'.",
            ariaLabel:
              'Доступное имя, когда ничто видимое не называет элемент управления: для зоны перетаскивания или кнопки только с иконкой.',
            buttonIcon:
              'Необязательный компонент иконки, отрисовываемый перед текстом варианта кнопки.',
            buttonLabel:
              'Текст варианта кнопки, по умолчанию локализованное «Обзор файлов»; пустая строка вместе с иконкой оставляет кнопку только с иконкой.',
            disabled: 'Отключает загрузчик.',
            readonly:
              'Оставляет выбор файлов фокусируемым, а список файлов читаемым, но блокирует добавление и удаление файлов, в отличие от disabled.',
            errorMsg:
              'Сообщение об ошибке под полем, заменяет подсказку и помечает поле недействительным.',
            hint: 'Вспомогательный текст под полем, скрывается при отображении ошибки.',
            id: 'id, применяемый к зоне перетаскивания и атрибуту for метки, генерируется автоматически, если не задан.',
            labelIcon:
              'Необязательный компонент значка, отображаемый перед текстом подписи.',
            label: 'Текстовая метка, отображаемая над полем.',
            maxFiles: 'Максимальное общее число файлов; файлы сверх лимита отклоняются.',
            maxSize:
              'Максимальный размер на файл в байтах; более крупные файлы отклоняются.',
            multiple: 'Позволяет выбирать более одного файла за раз.',
            progress:
              'Карта прогресса загрузки на файл (0-100), ключом служит идентичность File; опустите, чтобы скрыть полосы прогресса.',
            required: 'Помечает поле как обязательное.',
            optional:
              'Добавляет после метки приглушённую пометку «(необязательно)», если не задан также required.',
            showConstraints:
              'Показывает допустимые типы файлов и ограничения по размеру и количеству под элементом управления; отключите, где они загромождали бы компактное размещение.',
            showThumbnails:
              'Показывает в списке файлов маленькое превью каждого изображения вместо значка.',
            showFileList: 'Показывает список выбранных файлов под зоной перетаскивания.',
            size: 'Визуальный размер загрузчика.',
            variant:
              'Вид загрузчика: зона перетаскивания или компактная кнопка, открывающая выбор файлов.',
            value: 'Текущий список файлов, двусторонняя привязка через [(value)].',
            fileRemoved:
              'Срабатывает, когда файл удаляется кнопкой удаления в его строке.',
            dragOverChanged:
              'Срабатывает, когда перетаскивание входит в зону сброса или покидает её, для обёртки со своим стилем перетаскивания.',
            rejected:
              'Срабатывает, когда один или несколько файлов не проходят валидацию, с причиной каждого отклонения.',
            trackFile:
              'Возвращает стабильный ключ отслеживания для файла, используемый внутри списком файлов.',
          },
          'form-field': {
            size: 'Визуальный размер поля; метка, текст элемента управления, отступы и сообщения масштабируются вместе с ним.',
            errorMsg:
              'Сообщение об ошибке под элементом управления, заменяет подсказку и помечает поле недействительным.',
            hint: 'Вспомогательный текст под элементом управления, скрывается при отображении ошибки.',
            id: 'Основа id для связывания метки и сообщения, генерируется автоматически, если не задана.',
            labelIcon:
              'Необязательный компонент значка, отображаемый перед текстом подписи.',
            label: 'Текстовая метка, отображаемая над элементом управления.',
            required: 'Помечает поле как обязательное.',
            optional:
              'Добавляет после метки приглушённую пометку «(необязательно)», если не задан также required.',
          },
          popover: {
            anchor:
              'Хост-элемент или ElementRef, относительно которого поповер позиционирует себя.',
            ariaBusy:
              'Помечает поверхность поповера как занятую, пока обновляется её содержимое, например список в ожидании результатов, передаётся как aria-busy.',
            ariaLabel:
              'Доступная метка для поверхности поповера; укажите её, когда поповер не содержит видимого заголовка.',
            ariaLabelledby:
              'Id элемента, который именует поверхность поповера, передаётся как aria-labelledby.',
            clamp:
              'Ограничивает поповер внутри области просмотра, когда он иначе вышел бы за её пределы.',
            closeOnEscape: 'Закрывает поповер при нажатии Escape.',
            closeOnOutsideClick:
              'Закрывает поповер, когда пользователь нажимает за пределами и поповера, и его якоря.',
            flip: 'Переворачивается на противоположную сторону, когда запрошенное размещение выходит за пределы области просмотра.',
            matchAnchorWidth: 'Задаёт min-width поповера равным ширине якоря.',
            maxWidth:
              'Максимальная ширина поверхности в виде длины CSS или anchor, чтобы ограничить её шириной якорного элемента.',
            offset: 'Зазор в px между якорем и поверхностью поповера.',
            open: 'Открыт ли поповер в данный момент.',
            placement: 'Предпочтительная позиция поповера относительно его якоря.',
            anchorPoint:
              'Точка в области просмотра, относительно которой поповер позиционируется вместо якоря, например там, где запрошено контекстное меню; при прокрутке страницы сохраняет своё смещение относительно якоря.',
            contextMenu:
              'Заставляет поповер вести себя как контекстное меню: он забирает фокус после показа и возвращает его при закрытии, а щелчок по якорю или щелчок правой кнопкой где угодно вне его закрывает его.',
            openRequested:
              'Срабатывает, когда триггер, например eaContextMenuTrigger, запрашивает открытие поповера, с точкой, в которой его открыть; родитель должен отразить это в [open] и [anchorPoint].',
            role: 'ARIA-роль, применяемая к поверхности поповера.',
            scrollBehavior:
              'Как поповер реагирует на события прокрутки и изменения размера, пока открыт: reposition, close или ignore.',
            surfaceId:
              'DOM id для поверхности поповера, используемый элементами-триггерами через aria-controls.',
            trapFocus:
              'Удерживает циклическое перемещение Tab и Shift+Tab внутри поверхности, пока поповер открыт, для поповеров в стиле диалога.',
            closeRequested:
              'Срабатывает, когда поповер запрашивает закрытие; родитель должен отразить это в [open].',
          },
          'accordion-item': {
            icon: 'Компонент значка перед подписью в кнопке заголовка элемента, масштабируется вместе с элементом и скрыт от вспомогательных технологий.',
            disabled: 'Отключает этот элемент, не давая его переключать.',
            id: 'id, применяемый к кнопке заголовка элемента и панели, генерируется автоматически, если не задан.',
            label:
              'Простой текст в кнопке заголовка. Для более насыщенного содержимого его место занимает элемент, спроецированный с slot="label", и его текст становится названием кнопки.',
            value:
              'Уникальный ключ, идентифицирующий этот элемент внутри родительского аккордеона.',
          },
          breadcrumbs: {
            size: 'Визуальный размер цепочки хлебных крошек.',
            ariaLabel:
              'Доступная метка для навигации по хлебным крошкам, откатывается к переводу активного языка, если не задана.',
            items:
              'Массив записей хлебных крошек; элементы с href отрисовываются как ссылки, остальные как кнопки, а последний неинтерактивен.',
            separator:
              'Визуальный стиль разделителя, отрисовываемого между элементами хлебных крошек.',
            maxItems:
              'Наибольшее число элементов, одновременно отображаемых в цепочке; самые ранние уровни после первого элемента переходят в меню, а первый и последний элементы всегда остаются видимыми.',
            overflow:
              'Что делает цепочка, которая шире своего контейнера: menu переносит в меню столько самых ранних уровней после первого элемента, сколько нужно, и возвращает их, когда появляется место; scroll оставляет все уровни и прокручивается по горизонтали.',
            clicked:
              'Срабатывает, когда активируется неотключённая, непоследняя хлебная крошка.',
          },
          drawer: {
            animation:
              'Анимация выдвижения при открытии и закрытии выдвижной панели: none (мгновенно), linear (постоянная скорость) или eased (кривая замедления в конце).',
            ariaLabel:
              'Доступная метка для панели, когда её заголовка недостаточно для описания.',
            closeOnBackdrop:
              'Закрывает панель, когда пользователь нажимает на затемнение.',
            closeOnEscape:
              'Закрывает панель, когда пользователь нажимает клавишу Escape.',
            id: 'id, применяемый к элементу dialog, генерируется автоматически, если не задан.',
            mode: 'Как выдвижная панель соотносится со страницей: overlay плавает над затемнённой страницей с ловушкой фокуса, тогда как push открывается немодально и отодвигает содержимое страницы в сторону.',
            open: 'Открыта ли панель, двусторонняя привязка через [(open)].',
            position: 'Край области просмотра, из которого выдвигается панель.',
            pushTarget:
              'Элемент, содержимое которого отодвигается в сторону в режиме push, в виде CSS-селектора или ссылки на элемент; по умолчанию это body документа.',
            showClose: 'Показывает кнопку закрытия в заголовке панели.',
            size: 'Размер выдвижной панели вдоль её основной оси: ширина для боковых панелей, высота для верхних и нижних панелей.',
            closed:
              'Срабатывает, когда панель закрывается, будь то кнопкой закрытия, затемнением или Escape.',
            opened: 'Срабатывает, как только панель показана.',
          },
          'data-table': {
            remoteSort:
              'Оставляет сортировку приложению, если строки приходят с сервера: строки остаются в заданном порядке, а заголовки по-прежнему показывают сортировку и сообщают о ней. Загружайте строки по sorted.',
            resizable:
              'Позволяет менять ширину столбцов маркером в каждой ячейке заголовка: перетащить его, щёлкнуть по нему, а затем по нужному месту края, или нажимать стрелки.',
            widths:
              'Ширина столбцов в px по key столбца, с двусторонней привязкой через [(widths)]; пусто, пока пользователь впервые не изменит столбец.',
            expanded:
              'Значения trackBy строк, у которых показан шаблон #rowDetail, с двусторонней привязкой через [(expanded)].',
            expandOne:
              'Оставляет открытыми подробности только одной строки; открытие другой закрывает предыдущую.',
            ariaLabelledby:
              'Идентификаторы элементов, текст которых задаёт имя компонента, например заголовка, используются вместо ariaLabel.',
            selectable:
              'Добавляет в начало столбец флажков для выбора строк, с флажком в заголовке, который выбирает все показанные строки или снимает с них выбор. Требует trackBy, значения которого служат ключами выбора.',
            selection:
              'Значения trackBy выбранных строк, с двусторонней привязкой через [(selection)]. Строки, покинувшие data, например на другой странице, остаются выбранными.',
            rowLabel:
              'Называет строку в подписи её флажка выбора; по умолчанию первый столбец строки.',
            loading:
              'Показывает строки-заполнители вместо данных, пока они загружаются, и помечает таблицу как занятую для вспомогательных технологий.',
            loadingRowCount:
              'Количество строк-заполнителей, показываемых во время загрузки.',
            rowContextMenu:
              'Срабатывает, когда запрошено контекстное меню строки тела щелчком правой кнопкой, долгим нажатием или Shift+F10, со строкой, её элементом, точкой для открытия меню и событием.',
            nowrap:
              'Держит каждую ячейку в одну строку, поэтому в узком окне таблица прокручивается вбок, а не переносит текст.',
            layout:
              'Задаёт ширину столбцов по содержимому (auto) или сохраняет у каждого его ширину независимо от содержимого ячеек (fixed), чтобы таблица не меняла форму при загрузке и на узких экранах.',
            rowHref:
              'Задаёт каждой строке цель ссылки, размещённую настоящей ссылкой в каждой ячейке, чтобы браузер показывал и мог открыть её, а обычный щелчок по-прежнему вызывал rowActivate. Строка, для которой она возвращает null, остаётся инертной: без ссылки, подсветки при наведении, фокуса и активации.',
            sizingRows:
              'Строки с самым широким содержимым каждого столбца, которые размещаются, но никогда не отображаются, чтобы ширина столбцов не менялась между страницами и во время загрузки данных.',
            size: 'Визуальный размер таблицы; отступы плотности и значки масштабируются вместе с ним.',
            clickable:
              'Помечает строки тела как кликабельные: показывает курсор-указатель и испускает rowActivate по клику или Enter/Space.',
            rowActivate:
              'Срабатывает с данными строки, когда кликабельная строка тела активируется кликом или клавиатурой.',
            navigable:
              'Превращает таблицу в навигируемую с клавиатуры сетку с перемещающимся фокусом и движением по ячейкам клавишами-стрелками.',
            bordered: 'Отрисовывает рамку вокруг каждой ячейки.',
            caption:
              'Видимая подпись, отображаемая над таблицей; также задаёт её имя для ассистивных технологий.',
            columns:
              'Определения столбцов, описывающие ключ, метку и необязательную сортировку или шаблон каждого поля.',
            data: 'Массив объектов строк для отображения в таблице.',
            density:
              'Предустановка вертикальной плотности, управляющая отступами строк и ячеек заголовка.',
            hoverable: 'Подсвечивает строку под указателем при наведении.',
            noDataText:
              'Текст, отображаемый в пустом состоянии, откатывается к переводу активного языка.',
            sort: 'Текущее состояние сортировки (ключ столбца и направление), двусторонняя привязка через [(sort)].',
            stickyHeader:
              'Фиксирует строку заголовка вверху таблицы при прокрутке содержимого.',
            striped:
              'Применяет чередующееся фоновое затенение к нечётным и чётным строкам.',
            trackBy:
              'Ключ свойства строки, используемый механизмом обнаружения изменений Angular для эффективной идентификации строк.',
            sorted:
              'Срабатывает всякий раз, когда столбец или направление сортировки меняется кликом по заголовку.',
          },
          'radio-group': {
            ariaLabel:
              'Доступная метка для группы, когда видимая метка не отрисовывается.',
            ariaLabelledby:
              'Идентификаторы элементов, текст которых задаёт имя поля, например подписи вне компонента, передаются в нативный атрибут aria-labelledby.',
            disabled: 'Отключает все радиоварианты в группе.',
            readonly:
              'Оставляет элемент управления фокусируемым и озвучиваемым, но блокирует изменения, в отличие от disabled.',
            errorMsg:
              'Сообщение об ошибке под группой, заменяет подсказку и помечает поле недействительным.',
            hint: 'Вспомогательный текст под группой, скрывается при отображении ошибки.',
            id: 'id, применяемый к элементу группы и атрибуту for её метки, генерируется автоматически, если не задан.',
            labelIcon:
              'Необязательный компонент значка, отображаемый перед текстом подписи.',
            label: 'Текстовая метка, отображаемая над группой.',
            name: 'Общий атрибут name, применяемый ко всем радиоинпутам в группе, генерируется автоматически, если не задан.',
            orientation: 'Направление раскладки радиовариантов внутри группы.',
            required: 'Помечает группу как обязательную.',
            optional:
              'Добавляет после метки приглушённую пометку «(необязательно)», если не задан также required.',
            size: 'Визуальный размер, применяемый ко всем радиовариантам в группе.',
            value: 'Текущее выбранное значение, двусторонняя привязка через [(value)].',
            changed:
              'Срабатывает с новым значением, когда пользователь выбирает вариант.',
            select: 'Программно выбирает вариант с заданным значением.',
          },
          segmented: {
            ariaLabel:
              'Доступная метка для элемента управления, когда видимая метка не отрисовывается.',
            ariaLabelledby:
              'Идентификаторы элементов, текст которых задаёт имя поля, например подписи вне компонента, передаются в нативный атрибут aria-labelledby.',
            disabled: 'Отключает сегментированный элемент управления.',
            readonly:
              'Оставляет элемент управления фокусируемым и озвучиваемым, но блокирует изменения, в отличие от disabled.',
            errorMsg:
              'Сообщение об ошибке под полем, заменяет подсказку и помечает поле недействительным.',
            fullWidth: 'Растягивает элемент управления на всю ширину контейнера.',
            hint: 'Вспомогательный текст под полем, скрывается при отображении ошибки.',
            id: 'id, применяемый к элементу управления и атрибуту for метки, генерируется автоматически, если не задан.',
            labelIcon:
              'Необязательный компонент значка, отображаемый перед текстом подписи.',
            label: 'Текстовая метка, отображаемая над элементом управления.',
            options:
              'Массив вариантов, отрисовываемых как кнопки-переключатели внутри элемента управления.',
            required: 'Помечает поле как обязательное.',
            optional:
              'Добавляет после метки приглушённую пометку «(необязательно)», если не задан также required.',
            size: 'Визуальный размер сегментированного элемента управления.',
            value:
              'Текущее выбранное значение варианта, двусторонняя привязка через [(value)].',
            changed:
              'Срабатывает с новым значением, когда пользователь выбирает другой вариант.',
            select: 'Программно выбирает заданный вариант.',
          },
          tree: {
            loadChildren:
              'Срабатывает при раскрытии узла с hasChildren, но ещё без children, чтобы приложение их загрузило.',
            multiple:
              'Позволяет выбирать несколько узлов сразу способом, заданным в selectionStyle.',
            selectionStyle:
              'Способ выбора в дереве multiple: checkbox даёт каждому узлу флажок, а ветвь означает всё внутри неё; highlight выделяет строки, как в файловом менеджере, с Ctrl, Cmd и Shift.',
            selectedIds:
              'Идентификаторы отмеченных узлов дерева multiple, с двусторонней привязкой через [(selectedIds)].',
            ariaLabel: 'Доступная метка для виджета дерева.',
            ariaLabelledby:
              'Идентификаторы элементов, текст которых задаёт имя поля, например подписи вне компонента, передаются в нативный атрибут aria-labelledby.',
            disabled: 'Отключает все узлы в дереве.',
            errorMsg:
              'Сообщение об ошибке под полем, заменяет подсказку и помечает поле недействительным.',
            expandedIds:
              'Id текущих раскрытых узлов-ветвей, двусторонняя привязка через [(expandedIds)].',
            hint: 'Вспомогательный текст под полем, скрывается при отображении ошибки.',
            id: 'id, применяемый к элементу управления и атрибуту for метки, генерируется автоматически, если не задан.',
            label: 'Текстовая метка, отображаемая над элементом управления.',
            labelIcon:
              'Необязательный компонент значка, отображаемый перед текстом подписи.',
            nodes: 'Массив объектов данных узлов дерева, определяющий иерархию.',
            optional:
              'Добавляет после метки приглушённую пометку «(необязательно)», если не задан также required.',
            readonly:
              'Оставляет элемент управления фокусируемым и озвучиваемым, но блокирует изменения, в отличие от disabled.',
            required: 'Помечает поле как обязательное.',
            selectedId:
              'Id текущего выбранного узла, двусторонняя привязка через [(selectedId)].',
            size: 'Визуальный размер дерева, пропорционально масштабирующий текст и отступы.',
            nodeClick: 'Срабатывает с данными узла, когда пользователь выбирает узел.',
          },
          step: {
            completed: 'Помечает шаг как завершённый, обновляя его визуальный индикатор.',
            disabled: 'Не даёт активировать шаг.',
            errorMsg:
              'Сообщение о том, что нужно исправить на шаге, показывается под его меткой и объявляется; пока оно задано, шаг показывает значок ошибки.',
            id: 'id, применяемый к панели шага и его вкладке, генерируется автоматически, если не задан.',
            label: 'Текстовая метка, отображаемая в индикаторе шага.',
            optional:
              'Помечает шаг как необязательный, отображается как подсказка под меткой шага.',
          },
          stepper: {
            activeStep:
              'Индекс (с отсчётом от нуля) текущего активного шага, двусторонняя привязка через [(activeStep)].',
            disabled: 'Отключает весь степпер и всю навигацию по шагам.',
            id: 'id, применяемый к хост-элементу степпера, генерируется автоматически, если не задан.',
            linear:
              'Требует, чтобы каждый необязательный шаг был помечен завершённым, прежде чем пользователь сможет продвинуться.',
            orientation:
              'Ось, вдоль которой расположены шаги; располагайте их вертикально там, где строка не помещается.',
            size: 'Визуальный размер степпера, масштабирующий индикаторы шагов и метки вместе.',
            changed:
              'Срабатывает с новым индексом активного шага, когда пользователь переходит к другому шагу.',
            canNavigateTo:
              'Возвращает, достижим ли шаг с заданным индексом из текущего состояния.',
            indexOf:
              'Возвращает индекс заданного шага или -1, если он не зарегистрирован.',
            selectStep: 'Активирует шаг с заданным индексом, если он достижим.',
          },
          'transfer-list': {
            ariaLabelledby:
              'Идентификаторы элементов, текст которых задаёт имя поля, например подписи вне компонента, передаются в нативный атрибут aria-labelledby.',
            disabled:
              'Отключает весь список передачи и все элементы управления перемещением.',
            errorMsg:
              'Сообщение об ошибке под полем, заменяет подсказку и помечает поле недействительным.',
            headingLevel:
              'Уровень заголовка, используемый для заголовков обеих панелей, чтобы они вписывались в структуру окружающего документа.',
            hint: 'Вспомогательный текст под полем, скрывается при отображении ошибки.',
            id: 'id, применяемый к элементу управления и атрибуту for метки, генерируется автоматически, если не задан.',
            items:
              'Полный пул элементов, доступных в обеих панелях, идентифицируемых по id.',
            label: 'Текстовая метка, отображаемая над элементом управления.',
            labelIcon:
              'Необязательный компонент значка, отображаемый перед текстом подписи.',
            optional:
              'Добавляет после метки приглушённую пометку «(необязательно)», если не задан также required.',
            readonly:
              'Оставляет элемент управления фокусируемым и озвучиваемым, но блокирует изменения, в отличие от disabled.',
            required: 'Помечает поле как обязательное.',
            selectedIds:
              'Id элементов, находящихся сейчас на целевой (правой) стороне, двусторонняя привязка через [(selectedIds)].',
            size: 'Визуальный размер списка передачи.',
            sourceLabel:
              'Заголовок, отрисовываемый над исходной (левой) панелью, откатывается к значению по умолчанию активного языка.',
            targetLabel:
              'Заголовок, отрисовываемый над целевой (правой) панелью, откатывается к значению по умолчанию активного языка.',
          },
          'virtual-list': {
            itemHeight:
              'Высота каждой строки в пикселях, а с variableHeight типичная, для ещё не показанных строк.',
            variableHeight:
              'Позволяет каждой строке быть по высоте содержимого; строки измеряются, когда появляются.',
            items:
              'Полный массив элементов данных для отрисовки; в любой момент монтируется только видимая часть.',
            overscan:
              'Число дополнительных строк, отрисовываемых выше и ниже видимого окна, чтобы уменьшить пустые края при быстрой прокрутке.',
            viewportHeight: 'Высота прокручиваемой области просмотра в пикселях.',
            scrollIndexChange:
              'Срабатывает с индексом первой строки, видимой вверху области просмотра, всякий раз, когда пользователь прокручивает.',
            scrollToIndex:
              'Прокручивает область просмотра так, чтобы строка с заданным индексом появилась вверху, ограниченная границами списка.',
          },
          'field-label': {
            forId:
              'id связанного элемента управления; отрисовывает <label for>, когда задан, иначе <span>.',
            help: 'Справка, которая открывается кнопкой информации рядом с меткой и объявляется при показе, в виде обычного текста или шаблона.',
            icon: 'Необязательный компонент значка, отображаемый перед текстом подписи.',
            labelId:
              'id, применяемый к отрисованному элементу метки, чтобы элементы управления могли ссылаться на него через aria-labelledby.',
            required: 'Показывает индикатор обязательности на метке.',
            optional:
              'Добавляет после метки приглушённую пометку «(необязательно)», если не задан также required.',
            text: 'Текст метки, отрисовываемый внутри элемента метки.',
          },
          'field-messages': {
            error:
              'Сообщение об ошибке для отображения; когда задано, подсказка скрывается, а сообщение объявляется как оповещение.',
            hint: 'Вспомогательный текст под полем, когда ошибки нет.',
            id: 'Базовый id, используемый для вывода aria-id элементов ошибки и подсказки.',
          },
          dialog: {
            closeRequested:
              'Срабатывает при manualClose на каждую попытку закрытия, не закрывая диалог.',
            manualClose:
              'Сообщает о каждом закрытии через closeRequested и оставляет диалог открытым, пока open не станет false.',
            modal:
              'Показывает диалог как модальный с подложкой; при false он отображается немодально, и страница позади остаётся прокручиваемой и интерактивной.',
            closeDisabled:
              'Отключает встроенную кнопку закрытия, например пока идёт сохранение.',
            ariaLabel:
              'Доступная метка для диалога, когда его слот заголовка не содержит видимого заголовка.',
            closeOnBackdrop:
              'Закрывает диалог, когда пользователь нажимает на область затемнения за пределами панели.',
            closeOnEscape: 'Закрывает диалог, когда пользователь нажимает Escape.',
            id: 'id, применяемый к нативному элементу dialog, генерируется автоматически, если не задан.',
            open: 'Отображается ли диалог, двусторонняя привязка через [(open)].',
            showClose: 'Показывает кнопку закрытия в заголовке диалога.',
            width: 'Предустановка ширины для панели диалога.',
            closed:
              'Срабатывает, когда диалог закрывается, независимо от того, закрыт ли он пользователем или программно.',
            opened: 'Срабатывает, как только диалог показан через showModal().',
            'DialogService.open':
              'Отображает компонент как диалог и возвращает его DialogRef, чей result разрешается значением, с которым диалог закрылся, или значением undefined, если его отклонили. Принимает значения входов и injector.',
            'DialogService.confirm':
              'Задаёт вопрос с ответом «да» или «нет» в готовом диалоге и возвращает true при подтверждении или false, если его отменили или отклонили. Принимает заголовок, сообщение, подписи кнопок, вариант danger и ширину.',
            'DialogService.closeAll':
              'Закрывает все диалоги из сигнала dialogs, начиная с самого нового, и разрешает каждый result значением undefined.',
          },

          'toggle-chip': {
            ariaDescribedby:
              'Идентификатор элемента, описывающего, что включает чип; объявляется вместе с его именем.',
            ariaLabel:
              'Доступная метка для чипа, содержимое которого не имеет видимого текста.',
            changed:
              'Срабатывает с новым состоянием всякий раз, когда пользователь переключает чип.',
            disabled: 'Отключает чип и блокирует переключение.',
            icon: 'Необязательный компонент значка, отображаемый перед текстом подписи.',
            selected: 'Включён ли чип, двусторонняя привязка через [(selected)].',
            size: 'Визуальный размер чипа.',
          },
        },
        direction: 'Направление',
        knobDefaults: {
          'table-of-contents': {
            heading: 'На этой странице',
          },
          'sortable-list': {
            label: 'План на день',
            hint: 'Самое важное поставьте первым.',
          },
          'tag-input': {
            label: 'Ингредиенты',
            placeholder: 'Введите один и нажмите Enter',
            hint: 'Разделяйте несколько запятыми.',
          },
          lightbox: {
            ariaLabel: 'Фотографии из поездок',
          },
          calendar: {
            label: 'События района',
          },
          carousel: {
            ariaLabel: 'Прогулки выходного дня',
          },
          autocomplete: {
            label: 'Порода собаки',
            placeholder: 'Начните вводить…',
            firstGroupLabel: 'Недавно использованные',
            secondGroupLabel: 'Всё остальное',
          },
          'avatar-group': {
            ariaLabel: 'Участники команды',
          },
          avatar: {
            alt: 'Аватар пользователя',
          },
          button: {
            label: 'Нажми меня',
          },
          card: {
            headerText: 'Заголовок карточки',
            bodyText:
              'Это содержимое карточки. Оно может включать любой текст или элементы.',
            footerText: 'Нижний колонтитул',
          },
          checkbox: {
            label: 'Принять условия использования',
          },
          'code-input': {
            label: 'Код подтверждения',
          },
          'color-picker': {
            label: 'Цвет',
            placeholder: 'Выберите цвет…',
          },
          'command-palette': {
            placeholder: 'Введите команду или выполните поиск…',
            emptyMessage: 'Нет подходящих команд',
          },
          'date-picker': {
            label: 'Дата встречи',
          },
          'date-time-picker': {
            label: 'Репетиция',
            placeholder: 'Выберите дату и время…',
          },
          divider: {
            label: 'ИЛИ',
          },
          dropdown: {
            label: 'Фрукт',
            placeholder: 'Выберите фрукт…',
            firstGroupLabel: 'Недавно использованные',
            secondGroupLabel: 'Всё остальное',
          },
          'empty-state': {
            title: 'Пока нет элементов',
            description: 'Начните, создав свой первый элемент.',
          },
          'file-uploader': {
            label: 'Вложения',
          },
          'form-field': {
            label: 'Адрес электронной почты',
            hint: 'Используется только для связи с вами',
          },
          input: {
            label: 'Метка',
            placeholder: 'Введите текст…',
          },
          menu: {
            ariaLabel: 'Меню действий',
          },
          'multi-select': {
            label: 'Фрукты',
            placeholder: 'Выберите…',
            firstGroupLabel: 'Недавно использованные',
            secondGroupLabel: 'Всё остальное',
          },
          'number-input': {
            label: 'Значение',
          },
          'progress-bar': {
            label: 'Загрузка файлов',
          },
          radio: {
            label: 'Фрукт',
          },
          'range-slider': {
            label: 'Диапазон цен',
          },
          rating: {
            label: 'Оцените свой опыт',
          },
          segmented: {
            label: 'Просмотр',
          },
          slider: {
            label: 'Громкость',
          },
          spinner: {
            label: 'Загрузка',
          },
          stat: {
            label: 'Шаги сегодня',
            caption: 'по сравнению со вчера',
          },
          switch: {
            label: 'Переключи меня',
          },
          tag: {
            removeLabel: 'Удалить тег',
          },
          textarea: {
            label: 'Сообщение',
            placeholder: 'Введите ваше сообщение…',
          },
          'time-picker': {
            label: 'Время',
            placeholder: 'Выберите время…',
          },
          'toggle-chip': { label: 'Тёмный режим' },
          tooltip: {
            eaTooltip: 'Подсказки добавляют контекст при наведении или фокусе',
          },
          'transfer-list': {
            label: 'Роли',
          },
          tree: {
            label: 'Дерево файлов',
          },
        },
      },
      sharedOptions: {
        fruitOptions: [
          { value: 'apple', label: 'Яблоко' },
          { value: 'banana', label: 'Банан' },
          { value: 'cherry', label: 'Вишня' },
          { value: 'date', label: 'Финик' },
        ],
        appleDescription: 'Хрустящее и сладкое',
        bananaDescription: 'Мягкий и спелый',
        viewOptions: [
          { value: 'day', label: 'День' },
          { value: 'week', label: 'Неделя' },
          { value: 'month', label: 'Месяц' },
        ],
        themeOptions: [
          { value: 'light', label: 'Светлая' },
          { value: 'dark', label: 'Тёмная' },
        ],
        monthOptions: [
          { value: 'jan', label: 'Январь' },
          { value: 'feb', label: 'Февраль' },
          { value: 'mar', label: 'Март' },
          { value: 'apr', label: 'Апрель' },
          { value: 'may', label: 'Май' },
          { value: 'jun', label: 'Июнь' },
          { value: 'jul', label: 'Июль' },
          { value: 'aug', label: 'Август' },
          { value: 'sep', label: 'Сентябрь' },
          { value: 'oct', label: 'Октябрь' },
          { value: 'nov', label: 'Ноябрь' },
          { value: 'dec', label: 'Декабрь' },
        ],
        breadcrumbHome: 'Главная',
        breadcrumbProducts: 'Продукты',
        breadcrumbElectronics: 'Электроника',
        breadcrumbComputers: 'Компьютеры',
        breadcrumbLaptops: 'Ноутбуки',
        breadcrumbMacBookPro: 'MacBook Pro',
        breadcrumbDashboard: 'Панель управления',
        breadcrumbSettings: 'Настройки',
        typedPlaceholderHints: [
          'Расскажите о своём проекте…',
          'Чем мы можем помочь?',
          'Поделитесь ссылкой на дизайн, который вам нравится…',
        ],
      },
    },
  },
};
