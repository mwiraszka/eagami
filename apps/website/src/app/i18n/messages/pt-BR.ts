import type { WebMessages } from '../web-messages.types';

export const ptBR: WebMessages = {
  common: {
    skipToContent: 'Pular para o conteúdo principal',
    brandHome: 'página inicial da Eagami',
    primaryNavLabel: 'Principal',
    themeToggleTooltip: 'Alternar tema',
    themeToggleLabel: next =>
      `Mudar para o modo ${next === 'light' ? 'claro' : 'escuro'}`,
    localeMenuLabel: 'Idioma',
    localeMenuTooltip: 'Mudar idioma',
    activeLocale: label => `Idioma atual: ${label}`,
    footer: {
      copyright: year => `© ${year} Eagami.`,
      allRightsReserved: 'Todos os direitos reservados.',
      navLabel: 'Rodapé',
      siteHeading: 'Sobre',
      libraryHeading: 'Eagami UI',
      guidesHeading: 'Guias',
      integrationsHeading: 'Integrações',
      resourcesHeading: 'Recursos',
      legalHeading: 'Jurídico',
      homeLink: 'Início',
      contactLink: 'Contato',
      sourceCodeLink: 'Código-fonte',
      npmLink: 'npm',
    },
    codeSnippet: {
      copyLabel: 'Copiar para a área de transferência',
      label: 'Exemplo de código',
    },
    copyLinkLabel: 'Obter link URL para esta seção',
  },
  home: {
    metaTitle: 'Eagami',
    metaDescription:
      'Web design elegante e a casa da Eagami UI: uma biblioteca de componentes Angular leve e acessível.',
    hero: {
      tagline: 'web design elegante.',
      ctaPrimary: 'Entre em contato',
      scrollHint: 'Rolar até os serviços',
    },
    services: {
      title: 'Blocos de construção',
      heading: 'Sites sob medida, com todos os recursos',
      lede: 'Cada site é projetado e construído do zero. Escolha seus recursos e veja-o ganhar vida.',
      features: [
        {
          id: 'accounts',
          title: 'Contas de usuário',
          hint: 'Login, cadastro e painel administrativo',
        },
        { id: 'payments', title: 'Pagamentos', hint: 'Checkout e cobrança recorrente' },
        { id: 'bookings', title: 'Reservas', hint: 'Agendamentos e consultas' },
        { id: 'events', title: 'Agenda de eventos', hint: 'Próximas datas e detalhes' },
        {
          id: 'gallery',
          title: 'Galerias de fotos',
          hint: 'Álbuns que ficam ótimos em qualquer tela',
        },
        { id: 'reviews', title: 'Avaliações', hint: 'Notas de clientes reais' },
        { id: 'search', title: 'Busca', hint: 'Encontre qualquer coisa no site' },
        {
          id: 'cms',
          title: 'Edição de conteúdo',
          hint: 'Atualize as páginas sem depender de um desenvolvedor',
        },
        {
          id: 'languages',
          title: 'Multilíngue',
          hint: 'Qualquer idioma, detectado automaticamente',
        },
        { id: 'theming', title: 'Temas', hint: 'Modo escuro e cores personalizadas' },
        {
          id: 'analytics',
          title: 'Análises',
          hint: 'Origens de tráfego e eventos personalizados',
        },
        { id: 'email', title: 'E-mail', hint: 'Recibos e notificações' },
        { id: 'chat', title: 'Chat ao vivo', hint: 'Atenda os visitantes em tempo real' },
        {
          id: 'maps',
          title: 'Mapas e localização',
          hint: 'Como chegar e horário de funcionamento',
        },
        { id: 'pwa', title: 'App instalável', hint: 'Na tela inicial, mesmo offline' },
      ],
      showMore: 'Mostrar mais',
      showFewer: 'Mostrar menos',
      uiNote: {
        before: 'Todos os projetos são construídos sobre',
        link: 'Eagami UI',
        after:
          ', uma biblioteca de componentes própria, para uma linguagem visual consistente e moderna em todo o site.',
      },
      demo: {
        brand: 'Sua empresa',
        nav: ['Produtos', 'Sobre'],
        greeting: 'Olá.',
        tagline: 'Boas-vindas ao seu novo site.',
        product: 'Seu produto',
        price: 'US$ 32',
        addToCart: 'Adicionar ao carrinho',
        pay: 'Pagar US$ 32,00',
        checkoutNote: 'Pagamento seguro com cartão ou carteira digital',
        welcome: 'Olá de novo, Sam',
        orders: '2 pedidos a caminho',
        visitors: 'Visitantes nesta semana',
        aboutLabel: 'Sobre nós',
        aboutTitle: 'Nossa história',
        receiptSent: 'Recibo enviado para sam@example.com',
        install: 'Instalar',
        search: 'Buscar',
        edit: 'Editar',
        chatGreeting: 'Olá! Como podemos ajudar?',
        bookTitle: 'Agende uma visita',
        book: 'Agendar',
        eventsTitle: 'Próximos eventos',
        events: ['Portas abertas', 'Oficina prática', 'Lançamento de verão'],
        galleryTitle: 'Galeria',
        mapTitle: 'Onde estamos',
        mapHours: 'Aberto hoje, das 9h às 17h',
      },
    },
    process: {
      title: 'A jornada',
      heading: 'Com você, do início ao fim',
      websiteGroup: 'Desenvolvimento',
      maintenanceGroup: 'Manutenção',
      steps: [
        {
          title: 'Domínio e hospedagem',
          description: 'Registrado, configurado e seu para sempre.',
        },
        { title: 'Marca e design', description: 'Logo, paleta e cada layout.' },
        { title: 'Construção', description: 'Rápido, acessível e responsivo.' },
        {
          title: 'Lançamento',
          description: 'Revisões ilimitadas até o dia do lançamento.',
        },
        {
          title: 'Suporte contínuo',
          description: 'Hospedagem, atualizações, ajustes e análises, todo mês.',
        },
      ],
    },
    projects: {
      title: 'Lançados',
      heading: 'eagami no mundo real',
      lede: 'Sites e apps no ar que projetamos, desenvolvemos e continuamos cuidando.',
      visit: domain => `Visitar ${domain}`,
      recordingLabel: project => `Gravação de tela de ${project}`,
      tags: {
        stripe: 'Assinaturas com Stripe',
        affiliates: 'Rastreamento de afiliados',
        songRecognition: 'Reconhecimento de músicas',
        audioAnalysis: 'Análise de áudio',
        playableChords: 'Acordes tocáveis',
        midiExport: 'Exportação MIDI',
        cms: 'Editor de conteúdo',
        spreadsheetImports: 'Importação de planilhas',
        gameReplays: 'Reprodução de partidas',
        avatarUploads: 'Upload de avatares',
        events: 'Agenda de eventos',
        accounts: 'Contas de usuário',
        emailAlerts: 'Alertas por e-mail',
        friendRequests: 'Pedidos de amizade',
        tapToCall: 'Toque para ligar',
        analytics: 'Análises sem cookies',
        charts: 'Gráficos interativos',
        search: 'Busca',
        richResults: 'Resultados de pesquisa enriquecidos',
        darkMode: 'Modo escuro',
        installable: 'App instalável',
        sectionMenus: 'Menus por seção',
        ticketSales: 'Venda de ingressos',
        qrCheckIn: 'Check-in por QR',
        venueMaps: 'Mapas dos locais',
        bilingual: 'Bilíngue',
      },
      features: 'Features',
      stories: [
        {
          id: 'wawasocial',
          description:
            'Promove uma variedade de eventos sociais em Varsóvia, incluindo noites para solteiros, noites de jogos de tabuleiro e encontros para expatriados.',
        },
        {
          id: 'chordbomb',
          description:
            'Identifica a música tocando ao seu redor e deduz sua progressão de acordes.',
        },
        {
          id: 'londonchess',
          description:
            'Um ponto de encontro para o London Chess Club e eventos de xadrez em London, ON.',
        },
        {
          id: 'brewskibets',
          description:
            'Um rastreador de apostas casuais entre amigos, acertadas em cerveja.',
        },
        {
          id: 'circaesthetics',
          description:
            'Clínica de Radiologia Intervencionista Cosmética sediada em London, ON.',
        },
      ],
    },
    contact: {
      title: 'Tem um projeto em mente?',
      lede: 'Vamos começar!',
      success: 'Obrigado pela mensagem. Em breve você terá um retorno.',
      nameLabel: 'Nome',
      namePlaceholder: 'Seu nome',
      emailLabel: 'E-mail',
      emailPlaceholder: 'voce@exemplo.com',
      emailInvalid: 'Insira um endereço de e-mail válido',
      messageLabel: 'Mensagem',
      placeholderHints: [
        'Olá! Estou trabalhando em um projeto paralelo e gostaria de uma ajuda com o frontend...',
        'Procuro alguém para criar um site para o nosso pequeno negócio...',
        'Uma pergunta rápida sobre a biblioteca de componentes antes de começar...',
      ],
      submit: 'Enviar mensagem',
      sentToast: 'Mensagem enviada',
      errorMessage:
        'Desculpe, algo deu errado. Envie um e-mail diretamente para info@eagami.com.',
    },
  },
  privacy: {
    metaTitle: 'Política de privacidade | Eagami',
    metaDescription: 'O que o eagami.com coleta e o que não coleta.',
    title: 'Política de privacidade',
    lastUpdated: date => `Última atualização: ${date}`,
    languageNote:
      'Esta política é mantida apenas em inglês. Qualquer versão traduzida é fornecida somente para facilitar a leitura.',
  },
  terms: {
    metaTitle: 'Termos de uso | Eagami',
    metaDescription:
      'Termos de uso do eagami.com e da biblioteca de componentes Eagami UI.',
    title: 'Termos de uso',
    lastUpdated: date => `Última atualização: ${date}`,
    languageNote:
      'Estes termos são mantidos apenas em inglês. Qualquer versão traduzida é fornecida somente para facilitar a leitura.',
  },
  notFound: {
    metaTitle: 'Página não encontrada | Eagami',
    metaDescription: 'Página não encontrada.',
    eyebrow: '404',
    title: 'Página não encontrada',
    lede: 'A página que você procurava não existe ou foi movida.',
    cta: 'Voltar ao início',
  },
  ui: {
    changelog: {
      title: 'Registro de alterações',
      metaTitle: 'Registro de alterações | Eagami UI',
      metaDescription:
        'Histórico de versões da biblioteca de componentes Angular Eagami UI.',
      lede: (pkg, version, history) =>
        `Abaixo você encontra todas as alterações notáveis da biblioteca ${pkg} desde a versão ${version}. Para o histórico completo, veja ${history}.`,
      historyInline: 'CHANGELOG.md no GitHub',
      migrationGuide: 'Guia de migração',
    },
    shell: {
      changelog: 'Registro de alterações',
      sidebarLabel: 'Barra lateral da documentação',
      menu: 'Menu da documentação',
      navLabel: 'Documentação',
      overview: 'Visão geral',
      setup: 'Configuração',
      designTokens: 'Tokens de design',
      themeBuilder: 'Gerador de temas',
      icons: 'Ícones',
      i18n: 'Internacionalização',
      accessibility: 'Acessibilidade',
      components: 'Componentes',
    },
    index: {
      metaTitle: 'Eagami UI',
      metaDescription:
        'Biblioteca de componentes Angular leve e acessível, construída sobre propriedades personalizadas de CSS.',
      title: 'Visão geral',
      ledeBefore: 'é uma biblioteca de componentes Angular leve e acessível.',
      ledeAfter:
        'Padrões sensatos prontos para uso, com um design totalmente personalizável para se adequar a qualquer marca.',
      principlesHeading: 'Princípios de design',
      principles: [
        {
          title: 'Acessível',
          body: 'Navegação por teclado, gerenciamento de foco, suporte a leitores de tela e tratamento de movimento reduzido estão integrados em cada componente.',
        },
        {
          title: 'Leve',
          body: 'Cada componente é importado de forma independente e o pacote só inclui o que você usa.',
        },
        {
          title: 'Personalizável',
          body: 'Totalmente personalizável com tokens de design, mantendo uma aparência unificada em todas as páginas. As variantes clara e escura vêm juntas e seguem por padrão a preferência do sistema do usuário.',
        },
        {
          title: 'Localizado',
          body: 'O texto integrado dos componentes vem em todos os idiomas suportados.',
        },
        {
          title: 'Moderno',
          body: 'Atualizado regularmente com os recursos mais recentes do Angular e os padrões web modernos.',
        },
        {
          title: 'Sem amarras',
          body: 'Cada componente é Angular e CSS puros, sem dependência de fornecedor, então o código-fonte pode ser lido, copiado ou modificado como qualquer outro código do seu projeto.',
        },
      ],
      showcase: {
        button: 'Aperte aqui',
        toggle: 'Alterne aqui',
        tick: 'Marque aqui',
        tag: 'Etiqueta',
        badge: 'Selo',
        tooltip: 'Informações adicionais exibidas em uma dica',
        exploreMore: '...explorar mais componentes',
        list: 'Lista',
        grid: 'Grade',
        table: 'Tabela',
        radioThis: 'Este',
        radioThat: 'Aquele',
        option1: 'Opção 1',
        option2: 'Opção 2',
        option3: 'Opção 3',
        toastButton: 'Botão pressionado',
        toastToggleOn: 'Alternância ativada',
        toastToggleOff: 'Alternância desativada',
        toastTickOn: 'Caixa marcada',
        toastTickOff: 'Caixa desmarcada',
        ariaView: 'Visualização de demonstração',
        ariaSlider: 'Controle deslizante de demonstração',
        ariaRating: 'Avaliação de demonstração',
        ariaLayout: 'Layout de demonstração',
        ariaColor: 'Cor de demonstração',
        ariaSelect: 'Seleção de demonstração',
        ariaDate: 'Data de demonstração',
        ariaMultiSelect: 'Seleção múltipla de demonstração',
        msMusic: 'Música',
        msTravel: 'Viagens',
        msFood: 'Comida',
      },
      theme: {
        heading: 'Deixe do seu jeito',
        ledeBefore: 'Os',
        ledeLink: 'tokens de design',
        ledeAfter:
          ' são o que dá a cada projeto Eagami uma personalidade distinta: cores, fontes, espaçamento, cantos, sombras e movimento personalizáveis, tudo aplicado ao site ou aplicativo inteiro. Ajuste alguns abaixo para ver como eles afetam os componentes.',
        brandColor: 'Cor da marca',
        radius: 'Raio dos cantos',
        font: 'Fonte',
        fontDefault: '(padrão)',
        reset: 'Redefinir',
      },
      comparison: {
        heading: 'Comparativo',
        lede: 'As escolhas que moldam o trabalho diário com uma biblioteca de componentes Angular, lado a lado.',
        featureColumn: 'Recurso',
        rows: [
          {
            feature: 'Modelo de estilização',
            eagami: 'Propriedades personalizadas de CSS',
            material: 'Sass e tokens do Material 3',
            primeng: 'Tokens de design e presets de tema',
            spartan: 'Tailwind CSS, copiado para o seu app',
          },
          {
            feature: 'Traduções integradas',
            eagami: '15 idiomas, alternáveis em tempo de execução',
            material: 'Você fornece as suas',
            primeng: 'Você fornece as suas',
            spartan: 'Você fornece as suas',
          },
          {
            feature: 'Exige um framework CSS',
            eagami: 'Não',
            material: 'Não',
            primeng: 'Não',
            spartan: 'Tailwind CSS',
          },
          {
            feature: 'Dependências além do Angular',
            eagami: 'Nenhuma',
            material: 'Angular CDK',
            primeng: 'Angular CDK e pacotes PrimeUIX',
            spartan: 'Angular CDK, Tailwind CSS e pacotes utilitários',
          },
        ],
      },
    },
    setup: {
      metaTitle: 'Configuração | Eagami UI',
      metaDescription:
        'Instale o @eagami/ui, configure a folha de estilo global e as fontes, e recarregue as abas abertas durante um deploy.',
      title: 'Configuração',
      ngAddLabel: 'Instale e configure tudo com um único comando:',
      manualLabel: 'Ou configure manualmente:',
      installLabel: 'Instale o pacote:',
      or: 'ou',
      stylesheetLabel: {
        before: 'Adicione a folha de estilo global em',
        after: ':',
      },
      fontsLabel: {
        before: 'Carregue as fontes em',
        after: ':',
      },
      reloadLabel: {
        before: 'Registre o recarregamento das abas abertas durante um deploy em',
        after: ':',
      },
      firstComponentHeading: 'Seu primeiro componente',
      formsHeading: 'Formulários',
      formsBody:
        'Os componentes de formulário funcionam com formulários de sinais, reativos e orientados a template. Em um formulário de sinais, a marca de obrigatório, o estado desativado, os limites e as mensagens de erro seguem o campo.',
    },
    integrations: {
      heading: 'Além do Angular',
      intro:
        'Os tokens de design do Eagami são independentes de framework. Copie um guia de integração autônomo para um projeto sem Angular ou consuma diretamente a exportação de tokens legível por máquina.',
      reactLink: 'Guia de integração com React',
      flutterLink: 'Guia de integração com Flutter',
      tokensLink: 'Tokens de design em JSON',
    },
    themeBuilder: {
      metaTitle: 'Gerador de temas | Eagami UI',
      metaDescription:
        'Gere uma paleta verificada pelo WCAG para os modos claro e escuro a partir das cores da sua marca e copie a configuração do provedor ou o CSS.',
      title: 'Gerador de temas',
      lede: 'Escolha as cores da sua marca e o Eagami UI deriva uma escala completa de 50–900 no espaço OKLCH, verifica o contraste WCAG nos modos claro e escuro e entrega a configuração <code>provideEagamiUi()</code> pronta para usar.',
      primaryLabel: 'Cor primária',
      secondaryLabel: 'Cor secundária',
      focusLabel: 'Cor de foco',
      focusHint: 'Opcional. Deixe vazio para mostrar o foco na cor primária.',
      contrastPass: 'Atende ao contraste WCAG 2.2 AA nos modos claro e escuro',
      contrastFailIntro:
        'Algumas combinações ficam abaixo do limite de contraste WCAG AA:',
      previewHeading: 'Prévia',
      previewButton: 'Começar',
      previewSwitch: 'Notificações',
      previewTimeline1: 'Conta',
      previewTimeline2: 'Perfil',
      previewTimeline3: 'Concluído',
      previewNavOverview: 'Visão geral',
      previewNavEvents: 'Eventos',
      previewNavMembers: 'Membros',
      previewTitle: 'Que bom ver você de novo',
      previewBody: 'Veja como sua comunidade cresceu esta semana.',
      previewLink: 'Ver todos os relatórios',
      previewChartTitle: 'Novos membros',
      previewSeriesThisWeek: 'Esta semana',
      previewSeriesLastWeek: 'Semana passada',
      previewDateLabel: 'Próximo encontro',
      previewTimelineTitle: 'Primeiros passos',
      exportHeading: 'Exportar',
      exportConfigLabel: 'Configuração Angular',
      exportCssLabel: 'Variáveis CSS',
    },
    tokens: {
      metaTitle: 'Tokens de design | Eagami UI',
      metaDescription:
        'Propriedades personalizadas de CSS para cores, tipografia, espaçamento, elevação, forma e movimento.',
      title: 'Tokens de design',
      lede: 'Tokens de design são as propriedades personalizadas de CSS que governam cada componente da biblioteca: cores, tipografia, espaçamento, elevação, forma e movimento. Referencie esses tokens em seus próprios estilos via <code>var(--token-name)</code> para manter a consistência visual em todo o aplicativo.',
      sections: {
        theming: 'Temas',
        palette: 'Paleta da marca',
        colors: 'Cores',
        typography: 'Tipografia',
        spacing: 'Espaçamento',
        elevation: 'Elevação',
        shape: 'Forma',
        motion: 'Movimento',
      },
      themingRootBefore:
        'Cada token de design do Eagami pode ser sobrescrito, então a biblioteca se adapta a qualquer marca. Sobrescreva qualquer token em <code>:root</code> para retematizar toda a biblioteca:',
      themingScopedBefore:
        'Ou limite as sobrescritas a componentes individuais quando útil:',
      paletteIntro:
        'Passe um único hex da marca para <code>provideEagamiUi()</code> e a biblioteca deriva uma escala completa de dez tons (50 a 900) no espaço <a href="https://www.w3.org/TR/css-color-4/#ok-lab" target="_blank" rel="noopener noreferrer"><span>OKLCH</span></a>, mantendo o matiz e a croma estáveis enquanto varia a luminosidade. Os tons derivados alimentam cada token <code>--color-brand-*</code> tanto no modo claro quanto no escuro:',
      paletteOverrides:
        'Fixe tons específicos ou remapeie qual tom derivado sustenta cada papel semântico:',
      paletteFocus:
        'Os anéis de foco seguem a cor primária. Quando o tom da marca parece um erro ou um aviso, dê ao foco uma cor própria:',
      paletteContrast:
        'Cada combinação de papel da marca (texto sobre superfície, superfície sobre tela) é verificada em relação ao <a href="https://www.w3.org/TR/WCAG22/" target="_blank" rel="noopener noreferrer"><span>WCAG 2.2 Level AA</span></a> na inicialização. Uma combinação que falha lança um erro antes do aplicativo carregar, então um problema de contraste na cor da marca é detectado na inicialização em vez de em produção.',
      paletteBuilderIntro: 'Crie e visualize sua paleta de forma visual no',
      paletteBuilderLink: 'gerador de temas',
      elevationDrop: 'Sombras projetadas',
      elevationRelief: 'Relevo e cavidade',
      elevationReliefBefore:
        '<code>--shadow-bevel</code> combina um realce interno (topo) com uma sombra interna (base) para superfícies que devem parecer elevadas. <code>--shadow-well</code> inverte a iluminação para uma aparência rebaixada. Combine com <code>--shadow-*</code> para uma sombra projetada ambiente: <code>box-shadow: var(--shadow-bevel), var(--shadow-sm);</code>',
      colorsPrimary: 'Primária',
      colorsSecondary: 'Secundária',
      colorsNeutral: 'Neutra',
      colorsSemantic: 'Semântica',
      typographyFamilies: 'Famílias',
      typographySizes: 'Tamanhos',
      typographyWeights: 'Pesos',
      typographyComposites: 'Estilos compostos',
      typographyCompositesBefore:
        'Os tokens compostos agrupam um tamanho, peso, altura de linha (e às vezes família) para um papel específico. <code>--text-section-heading-*</code> é o primeiro composto que fixa uma família de fontes, use-o para o título de subseção <code>&lt;h2&gt;</code> em páginas de documentação e marketing.',
      typographySectionHeadingSample: 'Título de seção com a voz da marca',
      motionSimulate: 'Simular',
      motionDurations: 'Durações',
      motionEasings: 'Suavizações',
      integrationsIntro:
        'Todos os tokens de design acima são independentes de framework. Para projetos sem Angular, basta passar um guia de integração autônomo para o seu agente de IA, ou deixá-lo consumir diretamente a exportação de tokens legível por máquina.',
    },
    icons: {
      metaTitle: 'Ícones | Eagami UI',
      metaDescription: 'Conjunto de ícones incluído no @eagami/ui.',
      title: 'Ícones',
      lede: 'Componentes Angular independentes que herdam sua cor e escalam com <code>font-size</code>, de modo que se renderizam em qualquer tamanho. A maioria deriva dos <a href="https://feathericons.com/" target="_blank" rel="noopener noreferrer"><span>Feather Icons</span></a> de <a href="https://github.com/colebemis" target="_blank" rel="noopener noreferrer"><span>Cole Bemis</span></a> sob a <a href="https://github.com/feathericons/feather/blob/master/LICENSE" target="_blank" rel="noopener noreferrer"><span>Licença MIT</span></a>; os demais são ícones originais da Eagami UI. Os ícones Feather também podem ser desenhados com traços mais finos ou mais grossos. Clique em um ícone para copiar seu seletor.',
      filterLabel: 'Filtrar ícones',
      filterPlaceholder: 'Pesquisar ícones',
      filterClearLabel: 'Limpar pesquisa',
      categoryFeather: 'Feather',
      categoryEagami: 'Eagami UI',
      categoryBrand: 'Marca',
      countAll: count => `${count} ícones`,
      countFiltered: (shown, total) => `${shown} de ${total} ícones`,
      noResults: 'Nenhum ícone corresponde à sua pesquisa',
      brandTitle: 'Ícones de marca',
      brandIntro:
        'Os ícones de marca na lista abaixo representam marcas registradas de terceiros e são fornecidos apenas para uso nominativo, ou seja, identificar a marca que representam em uma interface (um botão "Entrar com o Google", um link "Compartilhar no Facebook", etc.). Eles não são licenciados para uso decorativo geral. Os consumidores são responsáveis por seguir as diretrizes de cada marca:',
      brandLinks: {
        brandAssets: 'Ativos da marca',
        brandCenter: 'Central da marca',
        brandGuidelines: 'Diretrizes da marca',
        brandResources: 'Recursos da marca',
        brandToolkit: 'Kit de ferramentas da marca',
        brandingGuidelines: 'Diretrizes de branding',
        cncfBrandGuidelines: 'Diretrizes da marca CNCF',
        designGuidelines: 'Diretrizes de design',
        logoAndBrandAssets: 'Logo e ativos da marca',
        logoAndUsage: 'Logo e uso',
        logoCenter: 'Central de logos',
        logosAndGraphics: 'Logos e gráficos',
        logosAndUsage: 'Logos e uso',
        logosAndUsagePolicy: 'Política de logos e uso',
        mediaKit: 'Kit de mídia',
        mediaResources: 'Recursos de mídia',
        pressKit: 'Kit de imprensa',
        signInBrandingGuidelines: 'Diretrizes de marca para login',
        trademarkAndBrandGuidelines: 'Diretrizes de marcas registradas e da marca',
        website: 'Site',
      },
    },
    i18n: {
      metaTitle: 'Internacionalização | Eagami UI',
      metaDescription:
        'Texto integrado dos componentes em 15 idiomas, com troca em tempo de execução e sobrescritas por string.',
      title: 'Internacionalização',
      lede: 'Cada string integrada (rótulos ARIA, placeholders, estados vazios, controles do seletor de data) vem em 15 idiomas. Defina um para todo o aplicativo, troque em tempo de execução ou sobrescreva strings individuais.',
      supportedHeading: 'Idiomas suportados',
      quickSetupHeading: 'Configuração rápida',
      quickSetupBefore:
        'Adicione <code>provideEagamiUi()</code> à configuração do seu aplicativo e registre os idiomas que você usa via <code>locales</code>. O inglês está sempre incluído, e apenas os idiomas que você registra são adicionados ao seu bundle.',
      lazyHeading: 'Carregamento sob demanda',
      lazyBefore:
        'Registre <code>localeLoaders</code> em vez de <code>locales</code>: um idioma é baixado na primeira vez em que se torna ativo e fica fora do bundle inicial. Aponte cada loader para um módulo que reexporta um único pacote de idioma e pré-carregue com <code>loadLocale()</code> quando a troca precisar ser instantânea.',
      liveDemoHeading: 'Demonstração ao vivo',
      liveDemoIntro:
        'Escolha um idioma e veja os componentes abaixo adotarem as strings correspondentes e a formatação de data.',
      runtimeSwitchHeading: 'Troca em tempo de execução',
      runtimeSwitchBefore:
        'Injete <code>EagamiI18nService</code> e chame <code>setLocale()</code>. O idioma ativo é um signal, então cada componente é renderizado novamente com as novas strings sem precisar atualizar a página.',
      perStringHeading: 'Sobrescritas por string',
      perStringBefore:
        'Passe um objeto <code>messages</code> junto com o idioma para trocar strings individuais. Tudo o que você omitir recorre aos padrões do idioma.',
      perStringAfter:
        'A maioria dos componentes também expõe entradas de mensagem individuais (por exemplo, <code>placeholder</code> em <code>&lt;ea-dropdown&gt;</code>) para sobrescritas pontuais no local da chamada.',
      frenchSpacingHeading: 'Auxiliar de espaçamento francês',
      frenchSpacingBody:
        'A tipografia francesa exige um espaço estreito não separável antes de <code>? ! : ; »</code> e depois de <code>«</code>. O auxiliar exportado <code>frenchSpacing()</code> converte os espaços normais em suas próprias strings em francês (a biblioteca trata internamente suas mensagens em francês incluídas).',
      demoLocaleLabel: 'Idioma',
      demoDirectionLabel: 'Direção',
    },
    accessibility: {
      metaTitle: 'Acessibilidade | Eagami UI',
      metaDescription:
        'Conformidade WCAG 2.2 AA, suporte completo a teclado e componentes amigáveis a leitores de tela, verificados a cada versão.',
      title: 'Acessibilidade',
      lede: 'Cada componente é construído segundo os principais padrões de acessibilidade da web: semântica correta, suporte completo a teclado, gerenciamento de foco e anúncios em leitores de tela funcionam desde o início.',
      conformanceHeading: 'Conformidade',
      conformanceBody:
        'A biblioteca adere ao <a href="https://www.w3.org/TR/WCAG22/" target="_blank" rel="noopener">WCAG 2.2 Level AA</a>, o padrão que a maioria das organizações precisa cumprir, e segue as práticas oficiais de autoria do W3C para cada tipo de controle, de modais e menus a sliders e seletores de data. Os anúncios em leitores de tela estão disponíveis em todos os idiomas suportados, então a tecnologia assistiva sempre fala o idioma do usuário.',
      builtInHeading: 'Acessibilidade integrada',
      builtInItems: [
        {
          title: 'Semântica',
          body: 'Elementos nativos sempre que possível, papéis, estados e propriedades ARIA explícitos quando não. Estados como expanded, selected, checked, invalid e busy são sempre expostos programaticamente, nunca apenas por meio de estilo.',
        },
        {
          title: 'Suporte a teclado',
          body: 'Padrões de teclado completos do APG: roving tabindex, navegação pelas setas, Home e End, Escape para dispensar e Enter ou Espaço para ativar, com tratamento das setas ciente de RTL.',
        },
        {
          title: 'Gerenciamento de foco',
          body: 'Modais e seletores confinam o foco enquanto abertos e o devolvem ao gatilho ao fechar. Os indicadores de foco estão sempre visíveis e nunca são suprimidos.',
        },
        {
          title: 'Anúncios em leitores de tela',
          body: 'Toasts, alertas, erros de validação e mudanças de estado assíncronas são anunciados por meio de regiões ao vivo com o nível de polidez apropriado.',
        },
        {
          title: 'Movimento reduzido',
          body: 'As animações respeitam a media query prefers-reduced-motion em toda parte.',
        },
        {
          title: 'Contraste',
          body: 'Os temas claro e escuro padrão atendem aos requisitos de contraste das WCAG, e as ferramentas de temas sinalizam combinações que ficam abaixo do AA.',
        },
      ],
      labelsHeading: 'Nomes acessíveis',
      labelsBefore:
        'Componentes que renderizam texto rotulam a si mesmos. Qualquer coisa apenas com ícone ou gráfica expõe uma entrada <code>aria-label</code> (com padrões localizados para controles integrados como botões de limpar, fechar e dispensar), e os campos de formulário vinculam <code>label</code>, dicas e mensagens de erro ao controle via <code>aria-describedby</code> automaticamente.',
      labelsAfter:
        'Forneça um <code>label</code> ou <code>aria-label</code> para controles sem texto visível e o componente cuida do resto: nomes, dicas e mensagens de erro permanecem vinculados automaticamente.',
      testingHeading: 'Verificado a cada versão',
      testingBody:
        'Cada componente é verificado segundo as regras de acessibilidade do setor sempre que muda, e uma versão só é publicada quando todas as verificações passam, então a acessibilidade que você vê aqui se mantém conforme a biblioteca evolui.',
    },
    component: {
      metaTitle: name => `Componente ${name} | Eagami UI`,
      metaDescription: name =>
        `Componente Angular ${name}: demonstração ao vivo, referência de API e temas com variáveis CSS.`,
      names: {
        accordion: 'Acordeão',
        alert: 'Alerta',
        autocomplete: 'Preenchimento automático',
        avatar: 'Avatar',
        'avatar-editor': 'Editor de avatar',
        'avatar-group': 'Grupo de avatares',
        badge: 'Selo',
        'bar-chart': 'Gráfico de barras',
        breadcrumbs: 'Trilha de navegação',
        button: 'Botão',
        calendar: 'Calendário',
        'candlestick-chart': 'Gráfico de velas',
        card: 'Cartão',
        carousel: 'Carrossel',
        checkbox: 'Caixa de seleção',
        'code-input': 'Entrada de código',
        'color-picker': 'Seletor de cor',
        'command-palette': 'Paleta de comandos',
        'copy-button': 'Botão de copiar',
        'data-table': 'Tabela de dados',
        'date-picker': 'Seletor de data',
        'date-time-picker': 'Seletor de data e hora',
        dialog: 'Diálogo',
        divider: 'Divisor',
        drawer: 'Gaveta',
        dropdown: 'Lista suspensa',
        'eagami-wordmark': 'Logotipo Eagami',
        'empty-state': 'Estado vazio',
        'file-uploader': 'Envio de arquivos',
        'form-field': 'Campo de formulário',
        gauge: 'Medidor',
        heatmap: 'Mapa de calor',
        input: 'Campo de entrada',
        lightbox: 'Visualizador de fotos',
        'line-chart': 'Gráfico de linhas',
        menu: 'Menu',
        'multi-select': 'Seleção múltipla',
        'number-input': 'Entrada numérica',
        paginator: 'Paginador',
        'pie-chart': 'Gráfico de pizza',
        popover: 'Popover',
        'progress-bar': 'Barra de progresso',
        radio: 'Botão de opção',
        'range-slider': 'Controle deslizante de intervalo',
        rating: 'Avaliação',
        'scatter-chart': 'Gráfico de dispersão',
        segmented: 'Controle segmentado',
        skeleton: 'Esqueleto',
        slider: 'Controle deslizante',
        'sortable-list': 'Lista ordenável',
        sparkline: 'Minigráfico',
        spinner: 'Indicador de carregamento',
        splitter: 'Divisor de painéis',
        stat: 'Estatística',
        stepper: 'Etapas',
        switch: 'Interruptor',
        'table-of-contents': 'Sumário',
        tabs: 'Abas',
        tag: 'Etiqueta',
        'tag-input': 'Campo de tags',
        textarea: 'Área de texto',
        'time-picker': 'Seletor de hora',
        timeline: 'Linha do tempo',
        toast: 'Notificação toast',
        'toggle-chip': 'Chip alternável',
        tooltip: 'Dica',
        'transfer-list': 'Lista de transferência',
        tree: 'Árvore',
        treemap: 'Mapa de árvore',
        'virtual-list': 'Lista virtual',
        'waterfall-chart': 'Gráfico de cascata',
      },
      demoHeading: 'Demonstração',
      notFoundTitle: 'Componente não encontrado',
      notFoundBody: 'Escolha um componente na barra lateral, ou',
      notFoundLink: 'volte à introdução',
      sectionHeadings: {
        basic: 'básico',
        variants: 'variantes',
        sizes: 'tamanhos',
        states: 'estados',
        disabled: 'desativado',
        dismissible: 'dispensável',
        clearable: 'limpável',
        hintAndError: 'dica e erro',
        withHint: 'com dica',
        withError: 'com erro',
        withLabel: 'com rótulo',
        withIcons: 'com ícones',
        withFooter: 'com rodapé',
        withPaginator: 'com paginador',
        withDisabledItem: 'com item desativado',
        withDisabledTab: 'com aba desativada',
        required: 'obrigatório',
        requiredWithHint: 'obrigatório com dica',
        horizontal: 'horizontal',
        vertical: 'vertical',
        single: 'único',
        multi: 'múltiplo',
        circle: 'círculo',
        square: 'quadrado',
        shapes: 'formas',
        shapesAndFallbacks: 'formas e fallbacks',
        chevronSeparator: 'separador de chevron',
        slashSeparator: 'separador de barra',
        twoLevels: 'dois níveis',
        fourDigitPin: 'PIN de 4 dígitos',
        defaultHeading: 'padrão',
        stripedAndBordered: 'listrado e com bordas',
        compactDensity: 'densidade compacta',
        tinyList: 'lista minúscula',
        stickyHeader: 'cabeçalho fixo',
        emptyState: 'estado vazio',
        formatVariants: 'variantes de formato',
        minMax: 'mín e máx',
        positions: 'posições',
        trigger: 'gatilho',
        alignLeft: 'alinhamento: à esquerda',
        alignCenter: 'alinhamento: ao centro',
        manyPages: 'muitas páginas',
        minimal: 'mínimo',
        indeterminate: 'indeterminado',
        noResize: 'sem redimensionamento',
        resizing: 'redimensionando',
        disabledAndReadonly: 'desativado e somente leitura',
        password: 'senha',
        autocompleteSection: 'autocompletar',
        twoOptions: 'duas opções',
        fullWidth: 'largura total',
        minLengthMaxResults: 'comprimento mín e máx de resultados',
        removable: 'removível',
        minMaxLabels: 'rótulos mín/máx',
        underline: 'sublinhado',
        filled: 'preenchido',
        rect: 'retângulo',
        inlineLayout: 'layout em linha',
        noResults: 'sem resultados',
        titleOnly: 'somente título',
        iconTrigger: 'gatilho de ícone',
        placements: 'posicionamentos',
        canvasSizes: 'tamanhos de canvas',
        cappedChipCount: 'número de chips limitado',
        customIcon: 'ícone personalizado',
        customIconAndColor: 'ícone e cor personalizados',
        halfSteps: 'meios-passos',
        customLabel: 'rótulo personalizado',
        customSize: 'tamanho personalizado',
        linearFlow: 'fluxo linear',
        manyLevels: 'muitos níveis',
        notAnimated: 'sem animação',
        numberOfStars: 'número de estrelas',
        minimumOne: 'mínimo de 1 estrela',
        outputFormats: 'formatos de saída',
        quarterHourSteps: 'passos de quinze minutos',
        readonly: 'somente leitura',
        singleFile: 'arquivo único',
        stepped: 'em etapas',
        sundayStart: 'início no domingo',
        twelveHourFormat: 'formato de 12 horas',
        twoActions: 'duas ações',
        withCompletedSteps: 'com etapas concluídas',
        withConstraints: 'com restrições',
        withInitialValue: 'com valor inicial',
        withMaxlength: 'com comprimento máximo',
        withMaxHeight: 'com altura máxima',
        withMinMaxLabels: 'com rótulos mín/máx',
        withOptionalStep: 'com etapa opcional',
        withSeconds: 'com segundos',
        withSelection: 'com seleção',
        withoutAlpha: 'sem alfa',
        withoutSearch: 'sem pesquisa',
        withoutSelectAll: 'sem selecionar-tudo',
        wrapping: 'quebra de linha',
      },
      common: {
        small: 'Pequeno',
        medium: 'Médio',
        large: 'Grande',
        cancel: 'Cancelar',
        save: 'Salvar',
        close: 'Fechar',
        confirm: 'Confirmar',
        rightClickHere: 'Clique com o botão direito aqui',
        disabled: 'Desativado',
        defaultLabel: 'Padrão',
        successLabel: 'Sucesso',
        warningLabel: 'Aviso',
        errorLabel: 'Erro',
        infoLabel: 'Informação',
        heading: 'Título',
        content: 'Conteúdo',
        icon: 'Ícone',
        time: 'Hora',
        current: 'Atual',
        emphasized: 'Destacado',
        shortcut: 'Atalho',
        group: 'Grupo',
        optionLabel: 'Rótulo da opção',
        segmentText: 'Texto do segmento',
        addItem: 'Adicionar item',
        deleteItem: 'Excluir item',
        addOption: 'Adicionar opção',
        deleteOption: 'Excluir opção',
        addCommand: 'Adicionar comando',
        deleteCommand: 'Excluir comando',
        addSegment: 'Adicionar segmento',
        deleteSegment: 'Excluir segmento',
        description: 'Descrição',
        label: 'Rótulo',
        addRow: 'Adicionar linha',
        deleteRow: 'Excluir linha',
        addColumn: 'Adicionar coluna',
        deleteColumn: 'Excluir coluna',
        addSeries: 'Adicionar série',
        deleteSeries: 'Excluir série',
        columnLabel: 'Rótulo da coluna',
        rowLabel: 'Rótulo da linha',
        link: 'Link',
        completed: 'Concluído',
        count: 'Contagem',
        errorMsg: 'Mensagem de erro',
        sortable: 'Ordenável',
        newItem: 'Novo item',
        addInside: 'Adicionar item dentro',
        series: 'Séries',
        seriesName: 'Nome da série',
        data: 'Dados',
        typedHint: 'Dica do placeholder',
        value: 'Valor',
        variant: 'Variante',
        optional: 'Opcional',
        alignment: 'Alinhamento',
        initials: 'Iniciais',
        altText: 'Texto alternativo',
        imageSource: 'Origem da imagem',
        saveAs: format => `Salvar como ${format}`,
      },
      demos: {
        splitter: {
          foldersLabel: 'Pastas',
          messagesLabel: 'Mensagens',
          readingLabel: 'Leitura',
          foldersText: 'Entrada, rascunhos e enviados',
          messagesText: 'Piquenique no domingo',
          readingText:
            'Vamos nos encontrar no lago ao meio-dia? Eu levo o pão e o queijo.',
          minField: 'Tamanho mínimo (%)',
          collapsibleField: 'Pode fechar',
        },
        tableOfContents: {
          article: 'Um fim de semana na ilha',
          travel: 'Como chegar',
          ferry: 'De balsa',
          bicycle: 'De bicicleta',
          sights: 'O que ver',
          food: 'Onde comer',
          paragraph:
            'A primeira balsa sai às oito e a travessia leva uma hora, com gaivotas por todo o caminho. Leve um casaco, pois venta mais do que parece, e algo para ler.',
          levelField: 'Nível',
        },
        sortableList: {
          plants: 'Regar as plantas',
          dog: 'Passear com o cachorro',
          breakfast: 'Preparar o café da manhã',
          letters: 'Responder cartas',
          chapter: 'Ler um capítulo',
        },
        tree: { onDemand: 'Carrega sob demanda' },
        tagInput: {
          tomatoes: 'Tomates',
          basil: 'Manjericão',
          garlic: 'Alho',
          mozzarella: 'Muçarela',
          oliveOil: 'Azeite de oliva',
          oregano: 'Orégano',
          suggestions: 'Sugestões',
          tooShort: (tag, min) => `${tag} tem menos de ${min} caracteres`,
        },
        lightbox: {
          thumbnailField: 'Origem da miniatura',
          captionField: 'Legenda',
          lighthouseAlt: 'Um farol de pedra sob um céu nublado',
          shedAlt: 'Uma bicicleta verde encostada em um galpão de madeira',
          raspberriesAlt: 'Framboesas em uma borda de madeira',
          villageAlt: 'Casas brancas em uma encosta acima do mar',
          blossomAlt: 'Flores rosas em um galho',
          harvestAlt: 'Um trator puxa fardos de feno por um campo',
          lighthouseCaption: 'Farol',
          shedCaption: 'Galpão do jardim',
          raspberriesCaption: 'Framboesas',
          villageCaption: 'Vila da ilha',
          blossomCaption: 'Flores da primavera',
          harvestCaption: 'Colheita',
        },
        calendar: {
          marksLabel: 'Dias marcados',
          dateLabel: 'Data',
          bookClub: 'Clube do livro',
          market: 'Feira de produtores',
          openMic: 'Noite de microfone aberto',
        },
        carousel: {
          lakeTitle: 'Vista do lago',
          lakeText: 'Água calma e uma trilha longa e plana pela margem.',
          riverTitle: 'Curva do rio',
          riverText: 'Siga a água sob as árvores.',
          ridgeTitle: 'Crista da montanha',
          ridgeText: 'Uma subida íngreme com todo o vale abaixo.',
          waterfallTitle: 'Cachoeira escondida',
          waterfallText: 'Uma subida curta até um poço verde e fresco.',
          coastTitle: 'Costa rochosa',
          coastText: 'Ar do mar e gaivotas o caminho todo.',
        },
        accordion: {
          whatLabel: 'O que é o @eagami/ui?',
          whatBody:
            'Uma biblioteca de componentes Angular leve e acessível, construída sobre propriedades personalizadas de CSS.',
          installLabel: 'Como faço para instalá-lo?',
          installBody:
            'Execute pnpm add @eagami/ui e adicione a folha de estilo global ao seu angular.json.',
          themeLabel: 'Posso personalizar o tema?',
          themeBody:
            'Sim, sobrescreva qualquer propriedade personalizada de CSS em :root ou limite as sobrescritas a componentes individuais.',
          sectionOneLabel: 'Seção Um',
          sectionOneBody:
            'Várias seções podem ficar abertas ao mesmo tempo no modo múltiplo.',
          sectionTwoLabel: 'Seção Dois',
          sectionTwoBody: 'Conteúdo da seção dois.',
          disabledSectionLabel: 'Seção Desativada',
          disabledSectionBody: 'Este conteúdo não está acessível.',
          newSectionHeading: 'Nova seção',
          newSectionContent: 'Novo conteúdo',
          newBadge: 'Novo',
          expanded: 'Expandido',
        },
        alert: {
          defaultText: 'Este é um alerta padrão',
          successText: 'Suas alterações foram salvas',
          warningText: 'Seu período de avaliação expira em 3 dias',
          errorText: 'Algo deu errado, tente novamente',
          infoText: 'Uma nova versão está disponível',
          dismissibleText: 'Este alerta pode ser dispensado',
          tooltipSuppressed:
            'As dicas de ferramenta são suprimidas em dispositivos de toque para evitar o comportamento de hover persistente. Veja esta seção em um dispositivo com mouse para ver as demonstrações em ação.',
          message: 'Esta é uma mensagem de alerta.',
        },
        autocomplete: {
          startTyping: 'Comece a digitar…',
          hintText: 'Comece a digitar para ver correspondências',
          errorText: 'Selecione uma raça de cachorro',
          breedPlaceholder: 'Raça de cachorro…',
          minMaxLabel: 'Mín 2 caracteres, máx 3 resultados',
          minMaxPlaceholder: 'Digite ao menos 2 caracteres…',
          goldenRetriever: 'Golden retriever',
          goldenRetrieverDescription: 'Gentil com crianças',
          germanShepherd: 'Pastor-alemão',
          beagle: 'Beagle',
          beagleDescription: 'Segue todo cheiro',
          poodle: 'Poodle',
          boxer: 'Boxer',
          dachshund: 'Dachshund',
          newBreed: 'Nova raça',
        },
        avatarEditor: {
          result: 'Resultado:',
        },
        badge: {
          successText: 'Ativo',
          warningText: 'Pendente',
          newText: 'Novo',
        },
        button: {
          primary: 'Primário',
          secondary: 'Secundário',
          ghost: 'Fantasma',
          danger: 'Perigo',
          toggleLoading: 'Alternar carregamento',
          fullWidth: 'Largura total',
          clickedToast: 'Botão pressionado!',
        },
        card: {
          elevatedHeader: 'Elevado',
          elevatedBody: 'Cartão com elevação por sombra.',
          outlinedHeader: 'Com contorno',
          outlinedBody: 'Cartão com contorno de borda.',
          filledHeader: 'Preenchido',
          filledBody: 'Cartão com fundo sutil.',
          cardWithFooterBody: 'Este cartão tem cabeçalho, corpo e rodapé com ações.',
        },
        checkbox: {
          acceptTermsAndConditions: 'Aceitar termos e condições',
          disabledChecked: 'Desativado marcado',
          indeterminate: 'Indeterminado',
          iAgreeToTerms: 'Concordo com os termos',
          subscribeToUpdates: 'Inscrever-se para atualizações',
          subscribeHint: 'Um resumo mensal é enviado, sem spam',
          acceptTermsLabel: 'Aceitar termos',
          acceptTermsError: 'Os termos devem ser aceitos para continuar',
        },
        codeInput: {
          verificationCodeLabel: 'Código de verificação',
          verificationCodeHint: 'Verifique seu e-mail para o código de 6 dígitos',
          verificationCodeError: 'Código de verificação inválido',
          pinLabel: 'PIN',
          pinHint: 'Insira seu PIN de 4 dígitos',
        },
        colorPicker: {
          brandLabel: 'Cor da marca',
          hintBrandColor: 'Usada como a cor primária da marca',
          errorRequired: 'Este campo é obrigatório',
          hexLabel: 'Formato HEX',
          rgbLabel: 'Formato RGB',
          hslLabel: 'Formato HSL',
          noAlphaHeading: 'Somente opaco',
          opaqueOnlyLabel: 'Cor sólida',
        },
        dataTable: {
          pinField: 'Fixar',
          footerField: 'Rodapé',
          footerTotal: value => `Total: ${value}`,
          footerAverage: value => `Média: ${value}`,
          tableColumnId: 'ID',
          tableColumnFirstName: 'Nome',
          tableColumnLastName: 'Sobrenome',
          tableColumnAdmin: 'Administrador',
          tableColumnPosts: 'Publicações',
          rowMenuHint: 'Clique com o botão direito em uma linha para ver suas ações.',
          rowMenuLabel: 'Ações da linha',
          rowMenuView: 'Ver detalhes',
          rowMenuDelete: 'Excluir',
          rowMenuToast: (action, name) => `Você escolheu ${action} para ${name}.`,
        },
        datePicker: {
          shortcuts: 'Atalhos',
          shortcut: 'Atalho',
          appointmentLabel: 'Compromisso',
          pickDatePlaceholder: 'Escolha uma data…',
          hintAnyFutureDate: 'Selecione qualquer data futura',
          errorRequired: 'Este campo é obrigatório',
          shortLabel: 'Curto',
          mediumLabel: 'Médio',
          longLabel: 'Longo',
          withinNextWeeksLabel: 'Nas próximas 3 semanas',
          withinNextWeeksHint: '±1 semana / +3 semanas a partir de hoje',
        },
        dialog: {
          openButton: 'Abrir Diálogo',
          title: 'Título do Diálogo',
          body: 'Este é o corpo do diálogo. Ele suporta qualquer conteúdo, incluindo formulários, texto e outros componentes.',
          pressedToast: label => `Você pressionou ${label}.`,
          answeredToast: answer => `confirm() retornou ${answer}.`,
          dismissedToast: 'Você fechou o diálogo sem escolher.',
        },
        divider: {
          orLabel: 'ou',
          sectionLabel: 'Seção',
          leftLabel: 'Esquerda',
          rightLabel: 'Direita',
        },
        drawer: {
          openButton: 'Abrir Gaveta',
          rightButton: 'Direita',
          leftButton: 'Esquerda',
          topButton: 'Topo',
          bottomButton: 'Base',
          rightTitle: 'Gaveta à Direita',
          rightBody: 'Desliza pela borda direita, útil para painéis de detalhes.',
          leftTitle: 'Gaveta à Esquerda',
          leftBody: 'Desliza pela esquerda, útil para menus de navegação.',
          topTitle: 'Gaveta Superior',
          topBody: 'Desce pelo topo, útil para notificações.',
          bottomTitle: 'Gaveta Inferior',
          bottomBody: 'Sobe pela base, comum em dispositivos móveis para folhas de ação.',
        },
        dropdown: {
          fruitLabel: 'Fruta',
          fruitPlaceholder: 'Selecione uma fruta…',
          hintFavourite: 'Escolha sua favorita',
          errorRequired: 'Este campo é obrigatório',
          selectPlaceholder: 'Selecione…',
        },
        emptyState: {
          noItemsTitle: 'Nenhum item ainda',
          noItemsDescription: 'Comece criando seu primeiro item.',
          createItem: 'Criar item',
          noResultsTitle: 'Nenhum resultado encontrado',
          noResultsDescription:
            'Tente ajustar sua pesquisa ou filtro para encontrar o que você procura.',
          clearFilters: 'Limpar filtros',
          nothingHereTitle: 'Nada para ver aqui',
        },
        fileUploader: {
          attachmentsLabel: 'Anexos',
          imagesLabel: 'Enviar imagens',
          imagesHint: 'PNG ou JPEG, até 2 MB cada, máx 4 arquivos',
          resumeLabel: 'Enviar currículo',
          customIconLabel: 'Anexar arquivos',
          withHintHint: 'Até 10 MB por arquivo',
          withErrorText: 'É necessária ao menos uma imagem',
        },
        formField: {
          emailPlaceholder: 'you@example.com',
        },
        input: {
          defaultLabel: 'Padrão',
          enterTextPlaceholder: 'Digite o texto…',
          hintGuidance: 'Orientações úteis vão aqui',
          errorRequired: 'Este campo é obrigatório',
          readonlyLabel: 'Somente leitura',
          readonlyValue: 'Valor somente leitura',
          passwordLabel: 'Senha',
          passwordPlaceholder: 'Digite sua senha…',
          passwordNoToggleLabel: 'Senha (alternância oculta)',
          passwordNoTogglePlaceholder: 'Sem alternância de visibilidade',
          emailLabel: 'E-mail',
          emailPlaceholder: 'voce@exemplo.com',
        },
        menu: {
          share: 'Compartilhar',
          copyLink: 'Copiar link',
          email: 'E-mail',
          submenuField: 'Submenu de',
          openButton: 'Abrir menu',
          edit: 'Editar',
          duplicate: 'Duplicar',
          archive: 'Arquivar',
          delete: 'Excluir',
          file: 'Arquivo',
          moreOptionsLabel: 'Mais opções',
          view: 'Visualizar',
          rename: 'Renomear',
          newItem: 'Novo',
          open: 'Abrir',
          saveUnavailable: 'Salvar (indisponível)',
          saveAs: 'Salvar Como',
          chosenToast: item => `Você escolheu ${item}.`,
          sortBy: 'Ordenar por',
          sortName: 'Nome',
          sortDate: 'Data de modificação',
          sortSize: 'Tamanho',
          showHidden: 'Mostrar arquivos ocultos',
          typeField: 'Tipo',
          checkedField: 'Marcado',
          separatorField: 'Separador depois',
        },
        popover: {
          openLabel: 'Abrir popover',
          basicContent:
            'Uma superfície flutuante ancorada ao seu gatilho. Use-a como bloco de construção para menus, dropdowns e sobreposições personalizadas.',
          placementTopLabel: 'top',
          placementTopStartLabel: 'top-start',
          placementTopEndLabel: 'top-end',
          placementBottomLabel: 'bottom',
          placementBottomStartLabel: 'bottom-start',
          placementBottomEndLabel: 'bottom-end',
          placementLeftLabel: 'left',
          placementRightLabel: 'right',
          placementTopContent: 'Centralizado acima do gatilho',
          placementTopStartContent: 'Acima do gatilho, alinhado à sua borda esquerda',
          placementTopEndContent: 'Acima do gatilho, alinhado à sua borda direita',
          placementBottomContent: 'Centralizado abaixo do gatilho',
          placementBottomStartContent: 'Abaixo do gatilho, alinhado à sua borda esquerda',
          placementBottomEndContent: 'Abaixo do gatilho, alinhado à sua borda direita',
          placementLeftContent: 'Centralizado à esquerda do gatilho',
          placementRightContent: 'Centralizado à direita do gatilho',
        },
        progressBar: {
          processing: 'Processando…',
        },
        radio: {
          appleLabel: 'Maçã',
          bananaLabel: 'Banana',
          cherryLabel: 'Cereja',
          optionALabel: 'Opção A',
          optionBLabel: 'Opção B',
          subscriptionPlanLabel: 'Plano de assinatura',
          freeLabel: 'Gratuito',
          proLabel: 'Pro',
          enterpriseLabel: 'Empresa',
          deliverySpeedLabel: 'Velocidade de entrega',
          deliverySpeedHint: 'Escolha a rapidez que você deseja',
          standardLabel: 'Padrão',
          expressLabel: 'Expressa',
          accountTypeLabel: 'Tipo de conta',
          accountTypeError: 'Escolha um tipo de conta',
          personalLabel: 'Pessoal',
          businessLabel: 'Empresarial',
        },
        rating: {
          experienceLabel: 'Avalie sua experiência',
          halfStepsLabel: 'Avaliação em meios-passos',
          halfStepsHint:
            'Clique na metade esquerda ou direita de uma estrela para definir incrementos de 0,5.',
          readonlyLabel: 'Avaliação média',
          withHintHint: 'Toque em uma estrela para definir a avaliação',
          withErrorText: 'Uma avaliação é obrigatória',
          numberOfStarsLabel: 'Avalie',
          customIconLabel: 'O quanto você ama isso?',
        },
        segmented: {
          viewLabel: 'Visualização',
          themeLabel: 'Tema',
          themeHint: 'Afeta todo o aplicativo',
          layoutLabel: 'Layout',
          layoutError: 'A seleção de layout é obrigatória',
          viewOptionList: 'Lista',
          viewOptionGrid: 'Grade',
          viewOptionKanban: 'Kanban',
          themeOptionLight: 'Claro',
          themeOptionDark: 'Escuro',
        },
        slider: {
          volumeLabel: 'Volume',
          brightnessLabel: 'Brilho',
          withHintLabel: 'Com dica',
          sliderHint: 'Arraste o controle ou use as setas para ajustar',
          withErrorLabel: 'Com erro',
          sliderError: 'Escolha um valor acima de 50',
        },
        switch: {
          enableNotificationsLabel: 'Ativar notificações',
          disabledOnLabel: 'Desativado ligado',
          confirmConsentLabel: 'Confirmar consentimento',
          marketingEmailsLabel: 'E-mails de marketing',
          marketingEmailsHint: 'Cancele a inscrição a qualquer momento',
          twoFactorAuthLabel: 'Autenticação de dois fatores',
          twoFactorAuthError: 'A autenticação de dois fatores deve estar ativada',
        },
        tabs: {
          account: 'Conta',
          accountContent: 'Conteúdo das configurações da conta',
          security: 'Segurança',
          securityContent: 'Conteúdo das configurações de segurança',
          notifications: 'Notificações',
          notificationsContent: 'Preferências de notificação',
          overview: 'Visão geral',
          overviewContent: 'Conteúdo da visão geral',
          analytics: 'Análises',
          analyticsContent: 'Conteúdo de análises',
          reports: 'Relatórios',
          reportsContent: 'Conteúdo de relatórios',
          general: 'Geral',
          generalContent: 'Configurações gerais',
          billing: 'Faturamento',
          billingContent: 'Detalhes de faturamento',
          admin: 'Administração',
          adminContent: 'Painel de administração',
        },
        tag: {
          disabledSuccess: 'Sucesso desativado',
        },
        textarea: {
          messageLabel: 'Mensagem',
          messagePlaceholder: 'Digite sua mensagem…',
          hintMaxCharacters: 'Máximo de 500 caracteres',
          errorRequired: 'Este campo é obrigatório',
          fixedSizeLabel: 'Tamanho fixo',
          fixedSizePlaceholder: 'Não pode ser redimensionado',
          readonlyLabel: 'Somente leitura',
          readonlyValue: 'Conteúdo somente leitura',
        },
        toast: {
          message: variant => {
            const article = variant === 'error' || variant === 'info' ? 'uma' : 'um';
            return `Este é ${article} toast de ${variant}`;
          },
          segmentsLabel: 'Segmentos',
          movedSegment: 'Movido: ',
          roadmapSegment: 'Roteiro do 3º trimestre',
          toSegment: ' para ',
          archivedSegment: 'Projetos arquivados',
          title: 'Projeto atualizado',
          action: 'Desfazer',
          actionPressed: label => `“${label}” pressionado`,
          newSegment: ' novo segmento',
        },
        tooltip: {
          triggerLabel: '(passe o mouse sobre mim)',
          templateTriggerLabel: '(passe o cursor para uma dica com template)',
          templateTipStatus: 'Online agora',
          topLabel: 'Topo',
          topTooltip: 'Dica no topo',
          bottomLabel: 'Base',
          bottomTooltip: 'Dica na base',
          leftLabel: 'Esquerda',
          leftTooltip: 'Dica à esquerda',
          rightLabel: 'Direita',
          rightTooltip: 'Dica à direita',
          templateTip: 'Tooltip com template',
          name: 'Nome',
          role: 'Função',
          company: 'Empresa',
          location: 'Local',
          status: 'Status',
        },
        transferList: {
          sourceLabel: 'Disponíveis',
          targetLabel: 'Selecionados',
          roleAdmin: 'Administrador',
          roleEditor: 'Editor',
          roleViewer: 'Visualizador',
          roleGuest: 'Convidado',
          roleBilling: 'Faturamento',
          roleOwner: 'Proprietário',
        },
        virtualList: {
          row: 'Linha',
          detail: 'Registro gerado nº {n}',
          scrollPosition: (first, total) =>
            `Exibindo linha ${first.toLocaleString('pt-BR')} de ${total.toLocaleString('pt-BR')}`,
        },
        commandPalette: {
          hint: 'Pressione Ctrl + K (ou Cmd + K) para abrir a paleta de comandos em qualquer lugar desta página.',
          openButton: 'Abrir paleta de comandos',
          executedToast: label => `Executado: ${label}`,
          newFile: 'Novo arquivo',
          openFile: 'Abrir arquivo',
          save: 'Salvar',
          find: 'Localizar',
          replace: 'Substituir',
          undo: 'Desfazer',
          toggleTheme: 'Alternar tema',
          toggleThemeDescription: 'Alterna entre o modo claro e o escuro',
          lockWorkspace: 'Bloquear a área de trabalho',
          lockWorkspaceDescription: 'Desativado no momento (recurso em beta)',
          fileGroup: 'Arquivo',
          editGroup: 'Editar',
          newCommand: 'Novo comando',
        },
        avatarEditorActions: {
          avatarUpdatedToast: 'Avatar atualizado',
        },
        stepper: {
          accountLabel: 'Conta',
          accountContent: 'Etapa 1: dados da conta.',
          profileLabel: 'Perfil',
          profileContent: 'Etapa 2: informações do perfil.',
          reviewLabel: 'Revisão',
          reviewContent: 'Etapa 3: revisar e enviar.',
        },
        timeline: {
          orderPlaced: 'Pedido realizado',
          orderPlacedDescription: 'Pagamento confirmado e recibo enviado.',
          packed: 'Embalado',
          packedDescription: 'Itens separados e embalados no depósito.',
          outForDelivery: 'Saiu para entrega',
          outForDeliveryDescription: 'O entregador está a caminho.',
          delivered: 'Entregue',
          deliveredDescription: 'Previsto até o fim do dia.',
          newEvent: 'Novo evento',
          newEventDescription: 'Nova descrição',
        },
        barChart: {
          fiction: 'Ficção',
          nonFiction: 'Não ficção',
          comics: 'Quadrinhos',
          seasons: ['Primavera', 'Verão', 'Outono', 'Inverno'],
          category: 'Categoria',
          referenceLines: 'Linhas de referência',
          goal: 'Meta',
          value: 'Valor',
        },
        candlestickChart: {
          candles: 'Velas',
          period: 'Período',
          open: 'Abertura',
          high: 'Máxima',
          low: 'Mínima',
          close: 'Fechamento',
          volume: 'Volume',
          referenceLines: 'Linhas de referência',
          buyPrice: 'Preço de compra',
          price: 'Preço',
        },
        waterfallChart: {
          steps: 'Etapas',
          step: 'Etapa',
          value: 'Valor',
          total: 'Total',
          referenceLines: 'Linhas de referência',
          opening: 'Início do ano',
          closing: 'Fim do ano',
          signUps: 'Inscrições',
          referrals: 'Indicações',
          unsubscribed: 'Cancelamentos',
          event: 'Evento ao vivo',
          inactive: 'Inativos',
          goal: 'Meta',
        },
        lineChart: {
          visitors: 'Visitantes',
          signUps: 'Cadastros',
          months: ['jan.', 'fev.', 'mar.', 'abr.', 'mai.', 'jun.', 'jul.', 'ago.'],
          points: 'Pontos',
          ticks: 'Marcas do eixo X',
          xPosition: 'Posição X',
          value: 'Valor',
          tooltipTitle: 'Título da dica',
          referenceLines: 'Linhas de referência',
          average: 'Média',
        },
        pieChart: {
          desktop: 'Desktop',
          mobile: 'Celular',
          tablet: 'Tablet',
          other: 'Outros',
          slices: 'Fatias',
          slice: 'Fatia',
          value: 'Valor',
        },
        sparkline: {
          values: 'Valores',
          valuesHint: 'Números separados por vírgulas',
        },
        stat: {
          sparkline: 'Valores do sparkline',
          sparklineHint: 'Números separados por vírgulas',
        },
        gauge: {
          bands: 'Faixas',
          from: 'De',
          to: 'Até',
          low: 'Silencioso',
          medium: 'Conversa',
          high: 'Barulhento',
          unit: 'dB',
        },
        treemap: {
          folders: 'Pastas',
          folder: 'Pasta',
          value: 'Tamanho (GB)',
          change: 'Variação (%)',
          videos: 'Vídeos',
          photos: 'Fotos',
          backups: 'Backups',
          games: 'Jogos',
          apps: 'Aplicativos',
          music: 'Música',
          documents: 'Documentos',
          downloads: 'Downloads',
        },
        scatterChart: {
          dayHikes: 'Trilhas de um dia',
          overnightHikes: 'Trilhas com pernoite',
          trail: 'Trilha',
          distance: 'Distância',
          climb: 'Subida',
          duration: 'Duração',
          climbLines: 'Linhas de referência da subida',
          distanceLines: 'Linhas de referência da distância',
          steep: 'Íngreme',
          dayLimit: 'Limite de um dia',
          lakeLoop: 'Volta no lago',
          forestPath: 'Caminho da floresta',
          ridgeWalk: 'Caminhada na crista',
          summitClimb: 'Subida ao cume',
          coastalPath: 'Caminho costeiro',
          valleyTrail: 'Trilha do vale',
          glacierHut: 'Refúgio da geleira',
        },
      },
      playground: {
        preview: 'Prévia',
        controls: 'Controles',
        reset: 'Redefinir',
        code: 'Código',
        apiReference: 'Referência da API',
        inputs: 'Entradas',
        outputs: 'Saídas',
        methods: 'Métodos',
        colName: 'Nome',
        colType: 'Tipo',
        colDefault: 'Padrão',
        colDescription: 'Descrição',
        errorMessagesDescription:
          'Substitui a mensagem de validação por chave de erro em um controle de formulário vinculado; chaves não definidas usam o padrão localizado, e uma chave definida como null oculta esse erro.',
        showErrorsOnDescription:
          'Define quando o erro de validação aparece: change (padrão) depois que o usuário altera o campo e sai dele, blur assim que ele sai do campo, mesmo sem alterá-lo, touch igual, mas ao vivo durante a edição; quando não definido, segue a opção global forms de provideEagamiUi.',
        ariaLabelDescription:
          'Nome acessível anunciado pela tecnologia assistiva quando o componente não renderiza um rótulo visível.',
        focusDescription: 'Move o foco do teclado para o controle.',
        saveDescription:
          'Baixa o gráfico como ele aparece agora, em imagem png ou svg com legenda, cores e fontes, ou baixa seus dados em csv.',
        toFileDescription: 'Dá o que save baixaria, para enviar ou compartilhar.',
        labelHelpDescription:
          'Ajuda exibida por um botão de informação ao lado do rótulo, como texto simples ou template.',
        triggerErrorLabel: 'Provocar erro',
        requiredBadge: 'obrigatório',
        twoWayBadge: 'bidirecional',
        rangeHint: { between: 'a', min: 'Mín', max: 'Máx' },
        knobLabels: {
          splitter: {
            orientation: 'Orientação',
            disabled: 'Desativado',
          },
          'table-of-contents': {
            size: 'Tamanho',
            heading: 'Título',
            minLevel: 'Nível mais alto',
            maxLevel: 'Nível mais baixo',
            offset: 'Distância do topo',
          },
          'sortable-list': {
            label: 'Rótulo',
            hint: 'Dica',
            size: 'Tamanho',
            disabled: 'Desativado',
            readonly: 'Somente leitura',
            required: 'Obrigatório',
            optional: 'Opcional',
            labelIcon: 'Ícone do rótulo',
          },
          'tag-input': {
            label: 'Rótulo',
            placeholder: 'Espaço reservado',
            size: 'Tamanho',
            disabled: 'Desativado',
            readonly: 'Somente leitura',
            required: 'Obrigatório',
            optional: 'Opcional',
            labelIcon: 'Ícone do rótulo',
            hint: 'Dica',
            maxTags: 'Máximo de tags',
            minTagLength: 'Tag mais curta',
            separators: 'Separadores',
          },
          lightbox: {
            ariaLabel: 'Nome acessível',
            size: 'Tamanho',
            loop: 'Repetir',
          },
          calendar: {
            label: 'Rótulo',
            mode: 'Modo',
            size: 'Tamanho',
            weekStartsOn: 'A semana começa em',
            minDate: 'Primeira data',
            maxDate: 'Última data',
            disabledDates: 'Datas desativadas',
            disabled: 'Desativado',
            readonly: 'Somente leitura',
            required: 'Obrigatório',
            optional: 'Opcional',
            disableMondays: 'Desativar segundas-feiras',
            disableTuesdays: 'Desativar terças-feiras',
            disableWednesdays: 'Desativar quartas-feiras',
            disableThursdays: 'Desativar quintas-feiras',
            disableFridays: 'Desativar sextas-feiras',
            disableSaturdays: 'Desativar sábados',
            disableSundays: 'Desativar domingos',
            labelIcon: 'Ícone do rótulo',
          },
          carousel: {
            ariaLabel: 'Nome acessível',
            size: 'Tamanho',
            interval: 'Tempo por slide',
            loop: 'Repetir',
            autoplay: 'Reprodução automática',
            slidesPerView: 'Slides por vez',
            minSlideWidth: 'Largura mínima do slide',
            peek: 'Prévia do próximo',
            gap: 'Espaçamento',
          },
          'avatar-group': {
            ariaLabel: 'Nome acessível',
            size: 'Tamanho',
            shape: 'Forma',
            max: 'Máximo',
          },
          'virtual-list': {
            variableHeight: 'Altura de linha variável',
            rowCount: 'Número de linhas',
            rowTitle: 'Título da linha',
            rowDetail: 'Detalhe da linha',
            itemHeight: 'Altura da linha',
            overscan: 'Linhas extras',
            viewportHeight: 'Altura da área visível',
          },
          drawer: {
            headerText: 'Cabeçalho',
            bodyText: 'Corpo',
            cancelText: 'Texto do botão Cancelar',
            saveText: 'Texto do botão Salvar',
            mode: 'Modo',
            position: 'Posição',
            size: 'Tamanho',
            closeOnBackdrop: 'Fechar ao clicar no fundo',
            closeOnEscape: 'Fechar com Escape',
            animation: 'Animação',
            showClose: 'Mostrar botão de fechar',
          },
          dialog: {
            openWith: 'Abrir com',
            headerText: 'Cabeçalho',
            bodyText: 'Corpo',
            cancelText: 'Texto do botão Cancelar',
            confirmText: 'Texto do botão Confirmar',
            confirmVariant: 'Estilo do botão de confirmação',
            width: 'Largura',
            modal: 'Modal',
            closeOnBackdrop: 'Fechar ao clicar no fundo',
            closeOnEscape: 'Fechar com Escape',
            showClose: 'Mostrar botão de fechar',
            closeDisabled: 'Desativar botão de fechar',
            manualClose: 'Fechamento manual',
          },
          menu: {
            opensOn: 'Abre com',
            placement: 'Posicionamento',
            size: 'Tamanho',
            ariaLabel: 'Nome acessível',
            disabled: 'Desativado',
            maxHeight: 'Altura máxima',
          },
          popover: {
            opensOn: 'Abre com',
            contentText: 'Conteúdo',
            placement: 'Posicionamento',
            role: 'Função',
            scrollBehavior: 'Comportamento ao rolar',
            offset: 'Espaçamento',
            flip: 'Inverter se não couber',
            clamp: 'Manter visível',
            matchAnchorWidth: 'Igualar à largura da âncora',
            closeOnEscape: 'Fechar com Escape',
            closeOnOutsideClick: 'Fechar ao clicar fora',
          },
          accordion: {
            highlightExpanded: 'Destacar itens abertos',
            size: 'Tamanho',
            multi: 'Vários abertos',
            headingLevel: 'Nível de título',
          },
          'bar-chart': {
            orientation: 'Orientação',
            size: 'Tamanho',
            animation: 'Animação',
            animationDuration: 'Duração da animação',
            height: 'Altura',
            stacked: 'Empilhado',
            showValues: 'Mostrar valores',
            showGrid: 'Mostrar grade',
            showLegend: 'Mostrar legenda',
            showAxisBreak: 'Mostrar quebra do eixo',
            xLabelOrientation: 'Orientação dos rótulos do eixo x',
          },
          'candlestick-chart': {
            size: 'Tamanho',
            animation: 'Animação',
            animationDuration: 'Duração da animação',
            height: 'Altura',
            hollow: 'Velas de alta vazadas',
            showVolume: 'Mostrar volume',
            showGrid: 'Mostrar grade',
            xLabelOrientation: 'Orientação dos rótulos do eixo x',
            visibleXSpan: 'Velas exibidas por vez',
          },
          'waterfall-chart': {
            size: 'Tamanho',
            animation: 'Animação',
            animationDuration: 'Duração da animação',
            height: 'Altura',
            showValues: 'Mostrar valores',
            showConnectors: 'Mostrar conectores',
            showGrid: 'Mostrar grade',
            xLabelOrientation: 'Orientação dos rótulos do eixo x',
          },
          heatmap: {
            scale: 'Escala',
            size: 'Tamanho',
            animation: 'Animação',
            animationDuration: 'Duração da animação',
            height: 'Altura',
            showValues: 'Mostrar valores',
            showLegend: 'Mostrar legenda',
            xLabelOrientation: 'Orientação dos rótulos do eixo x',
            lowColor: 'Cor dos valores baixos',
            highColor: 'Cor dos valores altos',
          },
          treemap: {
            size: 'Tamanho',
            animation: 'Animação',
            animationDuration: 'Duração da animação',
            height: 'Altura',
            showValues: 'Mostrar valores',
            colorByChange: 'Colorir pela variação',
          },
          'scatter-chart': {
            size: 'Tamanho',
            animation: 'Animação',
            animationDuration: 'Duração da animação',
            height: 'Altura',
            maxBubbleRadius: 'Raio da maior bolha',
            showGrid: 'Mostrar grade',
            showLegend: 'Mostrar legenda',
            xTitle: 'Título do eixo X',
            yTitle: 'Título do eixo Y',
            sizeTitle: 'Título do tamanho',
          },
          'line-chart': {
            stacked: 'Empilhado',
            curve: 'Curva',
            size: 'Tamanho',
            animation: 'Animação',
            animationDuration: 'Duração da animação',
            height: 'Altura',
            showArea: 'Mostrar área',
            showPoints: 'Mostrar pontos',
            showGrid: 'Mostrar grade',
            showLegend: 'Mostrar legenda',
            showAxisBreak: 'Mostrar quebra do eixo',
            xLabelOrientation: 'Orientação dos rótulos do eixo x',
            visibleXSpan: 'Intervalo x visível',
          },
          'pie-chart': {
            variant: 'Variante',
            size: 'Tamanho',
            animation: 'Animação',
            animationDuration: 'Duração da animação',
            height: 'Altura',
            showLegend: 'Mostrar legenda',
            showPercentages: 'Mostrar porcentagens',
            showTotal: 'Mostrar total',
            totalLabel: 'Rótulo do total',
          },
          sparkline: {
            variant: 'Variante',
            curve: 'Curva',
            markers: 'Marcadores',
            startAtZero: 'Começar do zero',
            showTooltip: 'Mostrar tooltip',
            animation: 'Animação',
            animationDuration: 'Duração da animação',
            height: 'Altura',
            color: 'Cor',
          },
          stat: {
            label: 'Rótulo',
            value: 'Valor',
            previousValue: 'Valor anterior',
            changeFormat: 'Formato da variação',
            invertTone: 'Inverter tom',
            caption: 'Legenda',
            sparklineVariant: 'Variante do sparkline',
            variant: 'Variante',
            size: 'Tamanho',
          },
          gauge: {
            value: 'Valor',
            min: 'Mínimo',
            max: 'Máximo',
            caption: 'Legenda',
            showLimits: 'Mostrar limites',
            width: 'Largura',
            size: 'Tamanho',
            animation: 'Animação',
            animationDuration: 'Duração da animação',
            color: 'Cor',
          },
          timeline: { orientation: 'Orientação', align: 'Alinhamento', size: 'Tamanho' },
          'toggle-chip': {
            label: 'Rótulo',
            icon: 'Ícone',
            size: 'Tamanho',
            selected: 'Selecionado',
            disabled: 'Desativado',
          },
          tooltip: {
            eaTooltip: 'Conteúdo da Dica',
            tooltipPosition: 'Posição',
            maxWidth: 'Largura máxima',
            showDelay: 'Atraso ao mostrar',
            dismissDelay: 'Atraso ao ocultar',
            flip: 'Inverter se não couber',
            whenClipped: 'Somente se cortado',
          },
          input: {
            label: 'Rótulo',
            labelHelp: 'Ajuda do rótulo',
            labelIcon: 'Ícone do rótulo',
            icon: 'Ícone',
            placeholder: 'Espaço reservado',
            size: 'Tamanho',
            type: 'Tipo',
            disabled: 'Desativado',
            readonly: 'Somente leitura',
            required: 'Obrigatório',
            optional: 'Opcional',
            autofocus: 'Foco automático',
            showPasswordToggle: 'Mostrar alternância de senha',
            clearable: 'Limpável',
            autocomplete: 'Autocompletar',
            typedHints: 'Placeholder digitado',
            keepIcon: 'Manter ícone',
          },
          'number-input': {
            allowNegative: 'Permitir negativos',
            label: 'Rótulo',
            labelIcon: 'Ícone do rótulo',
            placeholder: 'Espaço reservado',
            size: 'Tamanho',
            min: 'Mínimo',
            max: 'Máximo',
            step: 'Passo',
            decimals: 'Casas decimais',
            maxDigits: 'Dígitos máx.',
            disabled: 'Desativado',
            readonly: 'Somente leitura',
            required: 'Obrigatório',
            optional: 'Opcional',
            prefixText: 'Prefixo',
            suffixText: 'Sufixo',
          },
          'form-field': {
            size: 'Tamanho',
            label: 'Rótulo',
            labelIcon: 'Ícone do rótulo',
            hint: 'Dica',
            required: 'Obrigatório',
            optional: 'Opcional',
            inputType: 'Tipo de campo',
            inputPlaceholder: 'Placeholder do campo',
          },
          alert: {
            variant: 'Variante',
            dismissible: 'Dispensável',
            size: 'Tamanho',
            icon: 'Ícone (sobrescrita)',
            live: 'Anúncio',
            text: 'Conteúdo',
          },
          toast: {
            icon: 'Ícone (sobrescrita)',
            title: 'Título',
            action: 'Texto do botão de ação',
            size: 'Tamanho',
            dismissible: 'Dispensável',
            position: 'Posição',
          },
          avatar: {
            size: 'Tamanho',
            shape: 'Forma',
            src: 'Origem da imagem',
            initials: 'Iniciais',
            alt: 'Texto alternativo',
          },
          badge: {
            variant: 'Variante',
            size: 'Tamanho',
            shape: 'Forma',
            uppercase: 'Maiúsculas',
            text: 'Conteúdo',
          },
          button: {
            variant: 'Variante',
            size: 'Tamanho',
            type: 'Tipo',
            disabled: 'Desativado',
            loading: 'Carregando',
            fullWidth: 'Largura total',
            align: 'Alinhamento',
            uppercase: 'Maiúsculas',
            icon: 'Ícone',
            label: 'Rótulo',
          },
          card: {
            variant: 'Variante',
            padding: 'Preenchimento',
            headerAlign: 'Alinhamento do cabeçalho',
            fullWidth: 'Largura total',
            headerDivider: 'Divisor de cabeçalho',
            headerText: 'Cabeçalho',
            bodyText: 'Corpo',
            footerText: 'Rodapé',
          },
          checkbox: {
            label: 'Rótulo',
            count: 'Contagem',
            size: 'Tamanho',
            disabled: 'Desativado',
            readonly: 'Somente leitura',
            required: 'Obrigatório',
            indeterminate: 'Indeterminado',
            truncate: 'Truncar rótulo',
          },
          'code-input': {
            size: 'Tamanho',
            length: 'Comprimento',
            label: 'Rótulo',
            labelIcon: 'Ícone do rótulo',
            placeholder: 'Espaço reservado',
            disabled: 'Desativado',
            readonly: 'Somente leitura',
            required: 'Obrigatório',
            optional: 'Opcional',
            allowAllChars: 'Permitir todos os caracteres',
          },
          'color-picker': {
            label: 'Rótulo',
            labelIcon: 'Ícone do rótulo',
            placeholder: 'Espaço reservado',
            size: 'Tamanho',
            format: 'Formato',
            showAlpha: 'Mostrar alfa',
            clearable: 'Limpável',
            disabled: 'Desativado',
            readonly: 'Somente leitura',
            required: 'Obrigatório',
            optional: 'Opcional',
            compact: 'Compacto',
          },
          'copy-button': {
            value: 'Valor',
            size: 'Tamanho',
            ariaLabel: 'Nome acessível',
          },
          divider: {
            orientation: 'Orientação',
            label: 'Rótulo',
            thick: 'Espesso',
          },
          'eagami-wordmark': {
            variant: 'Variante',
            layout: 'Layout',
            size: 'Tamanho',
            linked: 'Com link',
          },
          'empty-state': {
            size: 'Tamanho',
            icon: 'Ícone',
            headingLevel: 'Nível de título',
            title: 'Título',
            description: 'Descrição',
            bordered: 'Com borda',
          },
          paginator: {
            align: 'Alinhamento',
            size: 'Tamanho',
            showPageSizeSelector: 'Mostrar seletor de tamanho de página',
            showRangeLabel: 'Mostrar rótulo de intervalo',
            disabled: 'Desativado',
            totalItems: 'Total de itens',
            showAllOption: 'Mostrar opção “Todos”',
            pageSizeLabel: 'Rótulo do tamanho da página',
            groupThousands: 'Agrupar milhares',
          },
          'progress-bar': {
            variant: 'Variante',
            size: 'Tamanho',
            value: 'Valor',
            max: 'Máx',
            buffer: 'Buffer',
            showPercentage: 'Mostrar porcentagem',
            indeterminate: 'Indeterminado',
            label: 'Rótulo',
          },
          radio: {
            label: 'Rótulo',
            labelIcon: 'Ícone do rótulo',
            size: 'Tamanho',
            disabled: 'Desativado',
            readonly: 'Somente leitura',
            optional: 'Opcional',
          },
          'range-slider': {
            label: 'Rótulo',
            labelIcon: 'Ícone do rótulo',
            hint: 'Dica',
            errorMsg: 'Mensagem de erro',
            min: 'Mínimo',
            max: 'Máximo',
            step: 'Passo',
            size: 'Tamanho',
            showValue: 'Mostrar valor',
            showMinMaxLabels: 'Mostrar rótulos mín/máx',
            disabled: 'Desativado',
            readonly: 'Somente leitura',
            required: 'Obrigatório',
            optional: 'Opcional',
            groupThousands: 'Agrupar milhares',
          },
          rating: {
            label: 'Rótulo',
            labelIcon: 'Ícone do rótulo',
            size: 'Tamanho',
            min: 'Mínimo',
            max: 'Máximo',
            allowHalf: 'Permitir meios-passos',
            readonly: 'Somente leitura',
            disabled: 'Desativado',
            required: 'Obrigatório',
            optional: 'Opcional',
            clearable: 'Limpável',
            icon: 'Ícone',
          },
          skeleton: {
            variant: 'Variante',
            animated: 'Animado',
            width: 'Largura',
            height: 'Altura',
          },
          slider: {
            size: 'Tamanho',
            min: 'Mín',
            max: 'Máx',
            step: 'Passo',
            showValue: 'Mostrar valor',
            showMinMaxLabels: 'Mostrar rótulos mín/máx',
            disabled: 'Desativado',
            readonly: 'Somente leitura',
            required: 'Obrigatório',
            optional: 'Opcional',
            label: 'Rótulo',
            labelIcon: 'Ícone do rótulo',
            groupThousands: 'Agrupar milhares',
          },
          spinner: {
            size: 'Tamanho',
            label: 'Rótulo',
          },
          switch: {
            label: 'Rótulo',
            size: 'Tamanho',
            variant: 'Variante',
            onIcon: 'Ícone ligado',
            offIcon: 'Ícone desligado',
            disabled: 'Desativado',
            readonly: 'Somente leitura',
            required: 'Obrigatório',
          },
          tag: {
            variant: 'Variante',
            size: 'Tamanho',
            icon: 'Ícone',
            removable: 'Removível',
            disabled: 'Desativado',
            removeLabel: 'Rótulo de remoção',
            uppercase: 'Maiúsculas',
            maxWidth: 'Largura máxima',
            color: 'Cor',
            ink: 'Cor do texto',
            tooltip: 'Dica',
            text: 'Conteúdo',
          },
          textarea: {
            label: 'Rótulo',
            labelIcon: 'Ícone do rótulo',
            placeholder: 'Espaço reservado',
            size: 'Tamanho',
            resize: 'Redimensionar',
            maxLength: 'Comprimento máximo (caracteres)',
            minHeight: 'Altura mínima',
            maxHeight: 'Altura máxima',
            disabled: 'Desativado',
            readonly: 'Somente leitura',
            required: 'Obrigatório',
            optional: 'Opcional',
            typedHints: 'Placeholder digitado',
            showCount: 'Mostrar contagem de caracteres',
          },
          autocomplete: {
            label: 'Rótulo',
            placeholder: 'Espaço reservado',
            size: 'Tamanho',
            minLength: 'Comprimento mínimo (caracteres)',
            maxLength: 'Comprimento máximo (caracteres)',
            maxResults: 'Resultados máx.',
            clearable: 'Limpável',
            loading: 'Carregando',
            disabled: 'Desativado',
            readonly: 'Somente leitura',
            required: 'Obrigatório',
            optional: 'Opcional',
            groupedOptions: 'Opções agrupadas',
            firstGroup: 'Primeiro grupo',
            firstGroupLabel: 'Rótulo do primeiro grupo',
            secondGroup: 'Segundo grupo',
            secondGroupLabel: 'Rótulo do segundo grupo',
            labelIcon: 'Ícone do rótulo',
          },
          'avatar-editor': {
            shape: 'Forma',
            canvasSize: 'Tamanho da tela',
            aspectRatio: 'Proporção',
            displayWidth: 'Largura de exibição',
            minZoom: 'Zoom mínimo',
            maxZoom: 'Zoom máximo',
            letterbox: 'Encaixar a imagem inteira',
            loading: 'Carregando',
          },
          breadcrumbs: {
            separator: 'Separador',
            size: 'Tamanho',
            maxItems: 'Itens máx.',
            overflow: 'Estouro',
            width: 'Largura',
            ariaLabel: 'Nome acessível',
          },
          'command-palette': {
            placeholder: 'Espaço reservado',
            emptyMessage: 'Mensagem sem resultados',
          },
          'data-table': {
            remoteSort: 'Ordenação no servidor',
            loadingTime: 'Tempo de carregamento (ms)',
            resizable: 'Colunas redimensionáveis',
            rowDetails: 'Detalhes das linhas',
            expandOne: 'Um aberto por vez',
            caption: 'Legenda',
            density: 'Densidade',
            size: 'Tamanho',
            striped: 'Linhas listradas',
            bordered: 'Com borda',
            nowrap: 'Sem quebra de texto',
            layout: 'Layout',
            hoverable: 'Destacar ao passar o cursor',
            stickyHeader: 'Cabeçalho fixo',
            navigable: 'Navegação por teclado',
            clickable: 'Linhas clicáveis',
            selectable: 'Linhas selecionáveis',
            loading: 'Carregando',
            loadingRowCount: 'Linhas durante o carregamento',
          },
          'date-picker': {
            label: 'Rótulo',
            placeholder: 'Espaço reservado',
            mode: 'Modo',
            size: 'Tamanho',
            format: 'Formato',
            disabled: 'Desativado',
            readonly: 'Somente leitura',
            required: 'Obrigatório',
            optional: 'Opcional',
            weekStartsOn: 'A semana começa em',
            disableMondays: 'Desativar segundas-feiras',
            disableTuesdays: 'Desativar terças-feiras',
            disableWednesdays: 'Desativar quartas-feiras',
            disableThursdays: 'Desativar quintas-feiras',
            disableFridays: 'Desativar sextas-feiras',
            disableSaturdays: 'Desativar sábados',
            disableSundays: 'Desativar domingos',
            disabledDates: 'Datas desativadas',
            labelIcon: 'Ícone do rótulo',
          },
          'date-time-picker': {
            label: 'Rótulo',
            placeholder: 'Espaço reservado',
            size: 'Tamanho',
            format: 'Formato',
            timeFormat: 'Formato da hora',
            includeSeconds: 'Incluir segundos',
            minuteStep: 'Passo dos minutos',
            secondStep: 'Passo dos segundos',
            defaultTime: 'Horário padrão',
            disabled: 'Desativado',
            readonly: 'Somente leitura',
            required: 'Obrigatório',
            optional: 'Opcional',
            weekStartsOn: 'A semana começa em',
            disableMondays: 'Desativar segundas-feiras',
            disableTuesdays: 'Desativar terças-feiras',
            disableWednesdays: 'Desativar quartas-feiras',
            disableThursdays: 'Desativar quintas-feiras',
            disableFridays: 'Desativar sextas-feiras',
            disableSaturdays: 'Desativar sábados',
            disableSundays: 'Desativar domingos',
            disabledDates: 'Datas desativadas',
            labelIcon: 'Ícone do rótulo',
          },
          dropdown: {
            loading: 'Carregando',
            loadingTime: 'Tempo de carregamento (ms)',
            remoteSearch: 'Busca no servidor',
            label: 'Rótulo',
            placeholder: 'Espaço reservado',
            size: 'Tamanho',
            disabled: 'Desativado',
            readonly: 'Somente leitura',
            required: 'Obrigatório',
            optional: 'Opcional',
            clearable: 'Limpável',
            searchable: 'Com busca',
            groupedOptions: 'Opções agrupadas',
            firstGroup: 'Primeiro grupo',
            firstGroupLabel: 'Rótulo do primeiro grupo',
            secondGroup: 'Segundo grupo',
            secondGroupLabel: 'Rótulo do segundo grupo',
            labelIcon: 'Ícone do rótulo',
          },
          'file-uploader': {
            label: 'Rótulo',
            size: 'Tamanho',
            variant: 'Variante',
            buttonLabel: 'Rótulo do botão',
            accept: 'Arquivos aceitos',
            multiple: 'Vários arquivos',
            showThumbnails: 'Mostrar miniaturas',
            showFileList: 'Mostrar lista de arquivos',
            showConstraints: 'Mostrar restrições',
            disabled: 'Desativado',
            readonly: 'Somente leitura',
            required: 'Obrigatório',
            optional: 'Opcional',
            maxFiles: 'Arquivos máx.',
            maxSize: 'Tamanho máx.',
            labelIcon: 'Ícone do rótulo',
            buttonIcon: 'Ícone do botão',
          },
          'multi-select': {
            loading: 'Carregando',
            loadingTime: 'Tempo de carregamento (ms)',
            remoteSearch: 'Busca no servidor',
            label: 'Rótulo',
            placeholder: 'Espaço reservado',
            size: 'Tamanho',
            searchable: 'Com busca',
            allowCreate: 'Permitir novas opções',
            disabled: 'Desativado',
            readonly: 'Somente leitura',
            required: 'Obrigatório',
            optional: 'Opcional',
            maxVisibleChips: 'Chips visíveis máx.',
            maxChipWidth: 'Largura máx. do chip',
            groupedOptions: 'Opções agrupadas',
            firstGroup: 'Primeiro grupo',
            firstGroupLabel: 'Rótulo do primeiro grupo',
            secondGroup: 'Segundo grupo',
            secondGroupLabel: 'Rótulo do segundo grupo',
            labelIcon: 'Ícone do rótulo',
          },
          segmented: {
            label: 'Rótulo',
            size: 'Tamanho',
            fullWidth: 'Largura total',
            disabled: 'Desativado',
            readonly: 'Somente leitura',
            required: 'Obrigatório',
            optional: 'Opcional',
            labelIcon: 'Ícone do rótulo',
          },
          stepper: {
            linear: 'Linear',
            orientation: 'Orientação',
            size: 'Tamanho',
          },
          tabs: {
            size: 'Tamanho',
            variant: 'Variante',
            orientation: 'Orientação',
          },
          'time-picker': {
            label: 'Rótulo',
            placeholder: 'Espaço reservado',
            size: 'Tamanho',
            format: 'Formato',
            includeSeconds: 'Incluir segundos',
            minuteStep: 'Passo dos minutos',
            disabled: 'Desativado',
            readonly: 'Somente leitura',
            required: 'Obrigatório',
            optional: 'Opcional',
            labelIcon: 'Ícone do rótulo',
          },
          'transfer-list': {
            label: 'Rótulo',
            size: 'Tamanho',
            disabled: 'Desativado',
            readonly: 'Somente leitura',
            optional: 'Opcional',
            sourceLabel: 'Rótulo da origem',
            targetLabel: 'Rótulo do destino',
            headingLevel: 'Nível de título',
          },
          tree: {
            loadingTime: 'Tempo de carregamento (ms)',
            multiple: 'Múltipla',
            selectionStyle: 'Estilo de seleção',
            label: 'Rótulo',
            size: 'Tamanho',
            disabled: 'Desativado',
            readonly: 'Somente leitura',
            optional: 'Opcional',
          },
        },
        knobNotes: {
          calendar: {
            minDate: 'YYYY-MM-DD',
            maxDate: 'YYYY-MM-DD',
            disabledDates: 'YYYY-MM-DD, YYYY-MM-DD..YYYY-MM-DD',
          },
          accordion: { headingLevel: '(apenas semântico)' },
          'date-picker': { disabledDates: 'YYYY-MM-DD, YYYY-MM-DD..YYYY-MM-DD' },
          'date-time-picker': { disabledDates: 'YYYY-MM-DD, YYYY-MM-DD..YYYY-MM-DD' },
          dialog: {
            openWith:
              'template e service abrem o mesmo diálogo; confirm faz uma pergunta de sim ou não.',
          },
          'transfer-list': { headingLevel: '(apenas semântico)' },
          'virtual-list': {
            rowTitle: '{n} é o número da linha',
            rowDetail: '{n} é o número da linha',
          },
        },

        descriptions: {
          splitter: {
            orientation: 'Se os painéis ficam lado a lado ou um acima do outro.',
            disabled: 'Mantém os painéis no tamanho que têm.',
            paneSizes:
              'Porcentagem que cada painel ocupa, com vinculação bidirecional via [(paneSizes)]; dividida igualmente até haver um tamanho para cada um.',
            changed:
              'Disparado com os tamanhos quando o usuário termina de mover uma alça.',
          },
          'splitter-pane': {
            label: 'Nomeia o painel no rótulo de sua alça.',
            minSize: 'Menor tamanho do painel, em porcentagem.',
            maxSize: 'Maior tamanho do painel, em porcentagem.',
            collapsible:
              'Permite fechar o painel por completo, movendo sua alça bem além de minSize ou pressionando Enter nela.',
          },
          'table-of-contents': {
            ariaLabelledby:
              'Ids dos elementos cujo texto nomeia o componente, como um título, usados no lugar de ariaLabel.',
            target: 'Elemento que contém os títulos; por padrão, o main da página.',
            minLevel: 'Nível de título mais alto listado, 2 para h2.',
            maxLevel: 'Nível de título mais baixo listado, 3 para h3.',
            offset:
              'Altura em px do que cobre o topo da visualização, como um cabeçalho fixo, abaixo do qual os títulos param.',
            size: 'Tamanho visual dos links.',
            heading:
              'Título acima dos links, ou o do idioma ativo; uma string vazia não mostra nenhum.',
            activeChange:
              'Disparado com o id do título cuja seção entra em vista, ou null acima do primeiro.',
          },
          'sortable-list': {
            ariaLabelledby:
              'Ids dos elementos cujo texto nomeia o campo, como um rótulo fora do componente, repassados ao atributo nativo aria-labelledby.',
            disabled: 'Desativa o campo.',
            errorMsg:
              'Mensagem de erro exibida abaixo do campo, substituindo a dica e marcando o campo como inválido.',
            hint: 'Texto auxiliar exibido abaixo do campo, oculto enquanto um erro é exibido.',
            id: 'id aplicado ao input nativo e ao for do rótulo, gerado automaticamente quando omitido.',
            labelIcon: 'Componente de ícone opcional exibido antes do texto do rótulo.',
            label: 'Rótulo de texto renderizado acima do campo.',
            required: 'Marca o campo como obrigatório.',
            optional:
              'Adiciona uma nota esmaecida “(opcional)” após o rótulo, a menos que required também esteja definido.',
            size: 'Tamanho visual do campo.',
            items:
              'Os itens a ordenar, cada um com id, label e, opcionalmente, disabled.',
            value:
              'Ids dos itens em ordem, com vinculação bidirecional via [(value)]; os que faltarem vêm depois na ordem de items.',
            changed:
              'Disparado com os ids em sua nova ordem depois que o usuário move um item.',
            readonly: 'Mostra a ordem sem permitir alterá-la.',
          },
          'tag-input': {
            ariaLabelledby:
              'Ids dos elementos cujo texto nomeia o campo, como um rótulo fora do componente, repassados ao atributo nativo aria-labelledby.',
            disabled: 'Desativa o campo.',
            errorMsg:
              'Mensagem de erro exibida abaixo do campo, substituindo a dica e marcando o campo como inválido.',
            hint: 'Texto auxiliar exibido abaixo do campo, oculto enquanto um erro é exibido.',
            id: 'id aplicado ao input nativo e ao for do rótulo, gerado automaticamente quando omitido.',
            labelIcon: 'Componente de ícone opcional exibido antes do texto do rótulo.',
            label: 'Rótulo de texto renderizado acima do campo.',
            readonly: 'Renderiza o campo como somente leitura.',
            required: 'Marca o campo como obrigatório.',
            optional:
              'Adiciona uma nota esmaecida “(opcional)” após o rótulo, a menos que required também esteja definido.',
            size: 'Tamanho visual do campo.',
            placeholder: 'Texto de exemplo exibido enquanto não há tags.',
            suggestions:
              'Tags oferecidas em uma lista abaixo do campo, filtradas pelo que é digitado.',
            separators:
              'Caracteres que encerram uma tag ao serem digitados e dividem o texto colado, junto com as quebras de linha.',
            maxTags: 'Número máximo de tags que o campo aceita.',
            validateTag:
              'Verifica cada tag antes de adicioná-la; a mensagem retornada aparece abaixo do campo.',
            value: 'As tags do campo, com vinculação bidirecional via [(value)].',
            changed:
              'Disparado com a lista completa sempre que o usuário adiciona ou remove uma tag.',
            focused: 'Disparado quando o foco entra no campo.',
            blurred: 'Disparado quando o foco sai do campo.',
          },
          lightbox: {
            ariaLabelledby:
              'Ids dos elementos cujo texto nomeia o componente, como um título, usados no lugar de ariaLabel.',
            size: 'Tamanho visual dos controles e das legendas.',
            loop: 'Leva da última foto à primeira e da primeira à última.',
            photos:
              'As fotos exibidas, cada uma com src, texto alternativo e, opcionalmente, miniatura e legenda.',
            opened:
              'Disparado quando uma foto é aberta, com sua posição contada a partir de 0.',
            closed: 'Disparado quando a foto aberta é fechada.',
            open: 'Abre a foto na posição informada, contada a partir de 0.',
            close: 'Fecha a foto aberta e leva o foco para sua miniatura.',
          },
          calendar: {
            ariaLabelledby:
              'Ids dos elementos cujo texto nomeia o componente, como um título, usados no lugar de ariaLabel.',
            size: 'Tamanho visual do calendário.',
            disabled: 'Deixa indisponíveis todas as datas e a navegação entre meses.',
            mode: 'Escolhe uma única data ou, no modo range, uma data inicial e uma final, em que só as duas pontas precisam ser dias disponíveis.',
            minDate:
              'Data mais antiga que o usuário pode selecionar; datas anteriores a esta são desativadas no calendário.',
            maxDate:
              'Data mais tardia que o usuário pode selecionar; datas posteriores a esta são desativadas no calendário.',
            disabledWeekdays:
              'Dias da semana que não podem ser selecionados, como números de 0 para domingo a 6 para sábado.',
            disabledDates:
              'Datas avulsas e intervalos inclusivos com início e fim que não podem ser selecionados, além dos limites minDate e maxDate.',
            weekStartsOn:
              'Primeiro dia da semana na grade do calendário (0 para domingo, 1 para segunda-feira).',
            locale:
              'Tag de idioma BCP 47 usada para a formatação de data, recorrendo ao idioma global quando omitida.',
            value:
              'Data selecionada atual, vinculável de forma bidirecional via [(value)].',
            range:
              'Datas inicial e final selecionadas no modo range, vinculáveis de forma bidirecional via [(range)].',
            changed: 'Dispara quando o usuário escolhe uma data.',
            rangeChanged:
              'Dispara no modo range quando o usuário escolhe a segunda ponta de um intervalo.',
            label: 'Rótulo de texto renderizado acima do campo.',
            labelIcon: 'Componente de ícone opcional exibido antes do texto do rótulo.',
            hint: 'Texto auxiliar exibido abaixo do campo, oculto enquanto um erro é exibido.',
            errorMsg:
              'Mensagem de erro exibida abaixo do campo, substituindo a dica e marcando o campo como inválido.',
            required: 'Marca o campo como obrigatório.',
            optional:
              'Adiciona uma nota esmaecida “(opcional)” após o rótulo, a menos que required também esteja definido.',
            readonly:
              'Impede a escolha de datas, mas os meses ainda podem ser percorridos.',
            monthChanged:
              'Dispara com o primeiro dia do mês exibido, para o mês inicial e cada um seguinte, para que sua disponibilidade possa ser carregada.',
            id: 'id aplicado ao campo e ao for do rótulo, gerado automaticamente quando omitido.',
          },
          carousel: {
            next: 'Mostra o próximo slide ou fica no último sem loop.',
            previous: 'Mostra o slide anterior ou fica no primeiro sem loop.',
            ariaLabelledby:
              'Ids dos elementos cujo texto nomeia o componente, como um título, usados no lugar de ariaLabel.',
            size: 'Tamanho visual dos controles de anterior, próximo, pausa e pontos.',
            index:
              'Posição do slide exibido, contada a partir de 0, vinculável de forma bidirecional via [(index)].',
            loop: 'Leva do último slide ao primeiro e do primeiro ao último; autoplay sempre dá a volta.',
            autoplay:
              'Avança os slides sozinho, com um botão para pausá-los; para sob o ponteiro ou o foco do teclado e espera pelo botão quando o visitante prefere menos movimento.',
            interval: 'Milissegundos que cada slide permanece no autoplay.',
            slidesPerView:
              'Máximo de slides exibidos ao mesmo tempo; aparecem menos quando ficariam mais estreitos que minSlideWidth.',
            minSlideWidth:
              'Menor largura de um slide, em pixels, antes que apareçam menos ao mesmo tempo.',
            peek: 'Pixels do próximo slide que ficam à vista na borda, até um quarto do carrossel.',
            gap: 'Pixels entre os slides, quando há mais de um à vista.',
          },
          'carousel-slide': {
            label:
              'Nomeia o slide para leitores de tela, antes de sua posição entre os outros.',
          },
          'bar-chart': {
            ariaLabelledby:
              'Ids dos elementos cujo texto nomeia o componente, como um título, usados no lugar de ariaLabel.',
            labels: 'Rótulos de categoria ao longo do eixo de categorias, um por valor.',
            series:
              'As séries a plotar, cada uma com um nome, um valor por rótulo e uma cor opcional.',
            orientation:
              'Direção em que as barras se estendem a partir da linha de base.',
            stacked:
              'Empilha as séries de cada rótulo em uma única barra em vez de agrupá-las lado a lado.',
            showGrid: 'Desenha linhas de grade em cada marcação do eixo de valores.',
            showLegend:
              'Mostra uma legenda abaixo do gráfico quando ele plota mais de uma série.',
            showValues:
              'Exibe o valor de cada barra na sua extremidade, ou o total de cada pilha quando empilhado.',
            height:
              'Altura da área de plotagem em pixels; a largura preenche o contêiner.',
            size: 'Tamanho visual do texto do eixo, da legenda e do tooltip.',
            animation:
              'Animação de entrada, repetida sempre que os dados mudam: crescer a partir da linha de base, cascata de um rótulo após o outro, surgir gradualmente ou nenhuma.',
            animationDuration: 'Duração da animação de entrada em milissegundos.',
            formatValue:
              'Formata os valores no eixo, no tooltip e na tabela de dados; agrupados conforme a localidade ativa por padrão.',
            pointClick:
              'Dispara quando uma barra é clicada, ou escolhida com Enter ou Espaço.',
            activePointChange:
              'Dispara quando a barra destacada muda pelo ponteiro ou teclado, com null quando o destaque é removido.',
            showAxisBreak:
              'Em um gráfico vertical só com valores positivos, começa o eixo de valores perto da barra mais curta em vez do zero e marca o corte com um símbolo de quebra.',
            xLabelOrientation:
              'Como os rótulos de categoria sob um gráfico vertical ficam: na horizontal, a 45 graus, a 90 graus ou no automático, que os gira 45 e depois 90 graus quando ficam apertados.',
            referenceLines:
              'Linhas tracejadas que atravessam a área do gráfico em valores definidos, como uma meta ou uma média, cada uma com rótulo e cor opcionais; o eixo de valores se amplia para incluí-las.',
          },
          'candlestick-chart': {
            ariaLabelledby:
              'Ids dos elementos cujo texto nomeia o componente, como um título, usados no lugar de ariaLabel.',
            data: 'As velas a desenhar, da mais antiga à mais recente, cada uma com um rótulo e seus preços de abertura, máxima, mínima e fechamento; uma vela sem algum preço deixa uma lacuna. Um volume opcional desenha uma barra no painel de volume abaixo das velas.',
            visibleXSpan:
              'Número de velas exibidas de uma vez; dados mais longos abrem nas velas mais recentes e se deslocam pelo trackpad, Shift + roda, arrastando ou pelas setas, ajustando os eixos de preço e de volume às velas visíveis. Uma pinça no trackpad ou Ctrl + roda amplia ou estreita a janela.',
            hollow:
              'Desenha as velas de alta como contornos e as de baixa preenchidas, para que a direção seja lida sem depender da cor.',
            risingColor:
              'Qualquer cor CSS para as velas de alta; a cor de sucesso por padrão.',
            fallingColor:
              'Qualquer cor CSS para as velas de baixa; a cor de erro por padrão.',
            showGrid:
              'Desenha linhas de grade em cada marcação dos eixos de preço e de volume.',
            showVolume:
              'Desenha abaixo das velas um painel de barras de volume, com eixo próprio, sempre que alguma vela tiver volume; o volume continua no tooltip e na tabela de dados de qualquer forma.',
            xLabelOrientation:
              'Como os rótulos de período são dispostos: horizontais, a 45 graus, a 90 graus ou automático, que os gira 45 e depois 90 graus conforme se apertam.',
            referenceLines:
              'Linhas tracejadas atravessando o gráfico em preços definidos, como um preço de compra ou uma média móvel, cada uma com rótulo e cor opcionais; o eixo de preços se amplia para incluí-las.',
            height:
              'Altura da área de plotagem em pixels; a largura preenche o contêiner.',
            size: 'Tamanho visual do texto do eixo e do tooltip.',
            animation:
              'Animação de entrada, repetida sempre que os dados mudam: crescer cada vela a partir do preço de abertura, cascata de uma vela após a outra, surgir gradualmente ou nenhuma.',
            animationDuration: 'Duração da animação de entrada em milissegundos.',
            formatValue:
              'Formata os valores no eixo, no tooltip e na tabela de dados; agrupados conforme a localidade ativa por padrão.',
            formatVolume:
              'Formata os volumes no eixo de volume, no tooltip e na tabela de dados; em uma forma abreviada da localidade ativa, como 1,2 mi, por padrão.',
            candleClick:
              'Dispara quando uma vela é clicada, ou escolhida com Enter ou Espaço.',
            activeCandleChange:
              'Dispara quando a vela destacada muda pelo ponteiro ou teclado, com null quando o destaque é removido.',
            visibleRangeChange:
              'Emitido com o início e o fim do intervalo visível, contados em velas, sempre que um gráfico com janela é deslocado. Também é disparado quando a janela recebe zoom.',
          },
          'waterfall-chart': {
            ariaLabelledby:
              'Ids dos elementos cujo texto nomeia o componente, como um título, usados no lugar de ariaLabel.',
            data: 'As etapas a desenhar, em ordem, cada uma com um rótulo e a alta ou queda que provoca no total acumulado; uma etapa de total se apoia na linha de base com o total acumulado até ali, ou o redefine para o próprio valor, como um saldo inicial. Uma variação sem valor deixa uma lacuna.',
            risingColor: 'Qualquer cor CSS para as altas; a cor de sucesso por padrão.',
            fallingColor: 'Qualquer cor CSS para as quedas; a cor de erro por padrão.',
            totalColor:
              'Qualquer cor CSS para os totais; a primeira cor da paleta de gráficos por padrão.',
            showGrid: 'Desenha linhas de grade em cada marcação do eixo de valores.',
            showValues:
              'Mostra cada variação com sinal e cada total além da ponta da sua barra.',
            showConnectors:
              'Liga cada barra à seguinte na altura do total acumulado entre elas.',
            xLabelOrientation:
              'Como os rótulos de etapa são dispostos: horizontais, a 45 graus, a 90 graus ou automático, que os gira 45 e depois 90 graus conforme se apertam.',
            referenceLines:
              'Linhas tracejadas que atravessam a área do gráfico em valores definidos, como uma meta ou uma média, cada uma com rótulo e cor opcionais; o eixo de valores se amplia para incluí-las.',
            height:
              'Altura da área de plotagem em pixels; a largura preenche o contêiner.',
            size: 'Tamanho visual do texto do eixo e do tooltip.',
            animation:
              'Animação de entrada, repetida sempre que os dados mudam: crescer cada barra a partir do nível em que começa, cascata de uma etapa após a outra, surgir gradualmente ou nenhuma.',
            animationDuration: 'Duração da animação de entrada em milissegundos.',
            formatValue:
              'Formata os valores no eixo, no tooltip e na tabela de dados; agrupados conforme a localidade ativa por padrão.',
            stepClick:
              'Dispara quando uma barra é clicada, ou escolhida com Enter ou Espaço.',
            activeStepChange:
              'Dispara quando a barra destacada muda pelo ponteiro ou teclado, com null quando o destaque é removido.',
          },
          heatmap: {
            ariaLabelledby:
              'Ids dos elementos cujo texto nomeia o componente, como um título, usados no lugar de ariaLabel.',
            rows: 'Rótulos das linhas, de cima para baixo; cada um nomeia um array de valores.',
            columns:
              'Rótulos das colunas, da esquerda para a direita; cada um nomeia um valor em cada linha.',
            values:
              'Um array por linha com um valor por coluna; um valor null ou ausente deixa a célula vazia.',
            scale:
              'Como os valores viram cor: um tom de suave a intenso em uma escala sequencial, ou dois tons partindo de um ponto médio neutro em uma divergente.',
            min: 'Valor no extremo inferior da escala; o menor valor por padrão. Valores menores ficam com a cor do extremo.',
            max: 'Valor no extremo superior da escala; o maior valor por padrão. Valores maiores ficam com a cor do extremo.',
            midpoint:
              'Valor no meio neutro de uma escala divergente; a escala vai para cada lado tão longe quanto o extremo mais distante, para que distâncias iguais tenham a mesma intensidade.',
            color:
              'Qualquer cor CSS para uma escala sequencial; a primeira cor da paleta de gráficos por padrão.',
            lowColor:
              'Qualquer cor CSS para valores abaixo do ponto médio de uma escala divergente; a cor de erro por padrão.',
            highColor:
              'Qualquer cor CSS para valores acima do ponto médio de uma escala divergente; a cor de sucesso por padrão.',
            showValues: 'Mostra cada valor na sua célula, onde couber.',
            showLegend:
              'Mostra a escala de cores, com seus valores extremos, abaixo da grade.',
            xLabelOrientation:
              'Como os rótulos das colunas são dispostos: horizontais, a 45 graus, a 90 graus ou automático, que os gira 45 e depois 90 graus conforme se apertam.',
            height:
              'Altura da área de plotagem em pixels; a largura preenche o contêiner.',
            size: 'Tamanho visual do texto dos rótulos, valores, legenda e tooltip.',
            animation:
              'Animação de entrada, repetida sempre que os dados mudam: fazer surgir todas as células juntas, em cascata a partir do canto superior esquerdo, ou nenhuma.',
            animationDuration: 'Duração da animação de entrada em milissegundos.',
            formatValue:
              'Formata os valores nas células, na legenda, no tooltip e na tabela de dados; agrupados conforme a localidade ativa por padrão.',
            cellClick:
              'Dispara quando uma célula é clicada, ou escolhida com Enter ou Espaço.',
            activeCellChange:
              'Dispara quando a célula destacada muda pelo ponteiro ou teclado, com null quando o destaque é removido.',
          },
          treemap: {
            ariaLabelledby:
              'Ids dos elementos cujo texto nomeia o componente, como um título, usados no lugar de ariaLabel.',
            data: 'Os itens a desenhar, cada um com um rótulo e um valor que dimensiona seu bloco, além de uma variação e uma cor opcionais; um item sem valor positivo não desenha bloco.',
            color:
              'Qualquer cor CSS para todos os blocos; a primeira cor da paleta de gráficos por padrão.',
            colorByChange:
              'Colore cada bloco pela sua variação: altas e quedas ficam com os tons positivo e negativo, mais intensos quanto maior a variação, e um bloco sem variação fica neutro.',
            changeRange:
              'Tamanho da variação em que um bloco atinge a cor plena; a maior variação por padrão.',
            risingColor: 'Qualquer cor CSS para as altas; a cor de sucesso por padrão.',
            fallingColor: 'Qualquer cor CSS para as quedas; a cor de erro por padrão.',
            showValues:
              'Mostra o valor de cada bloco, ou sua variação ao colorir pela variação, abaixo do rótulo onde couber.',
            height:
              'Altura da área de plotagem em pixels; a largura preenche o contêiner.',
            size: 'Tamanho visual do texto dos rótulos, valores e tooltip.',
            animation:
              'Animação de entrada, repetida sempre que os dados mudam: fazer cada bloco crescer a partir do centro, surgir gradualmente ou nenhuma.',
            animationDuration: 'Duração da animação de entrada em milissegundos.',
            formatValue:
              'Formata os valores nos blocos, no tooltip e na tabela de dados; agrupados conforme a localidade ativa por padrão.',
            formatChange:
              'Formata as variações, que recebem sinal de mais quando positivas; formatValue por padrão.',
            tileClick:
              'Dispara quando um bloco é clicado, ou escolhido com Enter ou Espaço.',
            activeTileChange:
              'Dispara quando o bloco destacado muda pelo ponteiro ou teclado, com null quando o destaque é removido.',
          },
          'scatter-chart': {
            ariaLabelledby:
              'Ids dos elementos cujo texto nomeia o componente, como um título, usados no lugar de ariaLabel.',
            series:
              'As séries a desenhar, cada uma com um nome, uma cor opcional e seus pontos: um valor x e um valor y, um rótulo opcional, como uma trilha, e um tamanho opcional que transforma o ponto em bolha. Um ponto sem x ou y finito é omitido.',
            xTitle:
              'Nome do eixo horizontal, como Distância; exibido abaixo dele e lido com cada ponto.',
            yTitle:
              'Nome do eixo vertical, como Subida; exibido ao lado dele e lido com cada ponto.',
            sizeTitle:
              'Nome do tamanho da bolha, como Duração; exibido no tooltip e lido com cada ponto.',
            maxBubbleRadius:
              'Raio em pixels da maior bolha; as demais diminuem conforme a área.',
            showGrid: 'Desenha linhas de grade em cada marcação dos dois eixos.',
            showLegend:
              'Mostra uma legenda abaixo do gráfico quando ele plota mais de uma série.',
            referenceLines:
              'Linhas tracejadas que atravessam a área do gráfico em valores y definidos, como uma subida-alvo, cada uma com rótulo e cor opcionais; o eixo vertical se amplia para incluí-las.',
            xReferenceLines:
              'Linhas tracejadas que sobem pela área do gráfico em valores x definidos, como um limite de distância, cada uma com rótulo e cor opcionais; o eixo horizontal se amplia para incluí-las.',
            height:
              'Altura da área de plotagem em pixels; a largura preenche o contêiner.',
            size: 'Tamanho visual do texto do eixo, da legenda e do tooltip.',
            animation:
              'Animação de entrada, repetida sempre que os dados mudam: fazer cada ponto surgir do centro em uma varredura da esquerda para a direita, surgir gradualmente ou nenhuma.',
            animationDuration: 'Duração da animação de entrada em milissegundos.',
            formatX:
              'Formata os valores x no eixo, no tooltip e na tabela de dados; agrupados conforme a localidade ativa por padrão.',
            formatY:
              'Formata os valores y no eixo, no tooltip e na tabela de dados; agrupados conforme a localidade ativa por padrão.',
            formatSize:
              'Formata os tamanhos das bolhas no tooltip e na tabela de dados; agrupados conforme a localidade ativa por padrão.',
            pointClick:
              'Dispara quando um ponto é clicado, ou escolhido com Enter ou Espaço.',
            activePointChange:
              'Dispara quando o ponto destacado muda pelo ponteiro ou teclado, com null quando o destaque é removido.',
          },
          'line-chart': {
            stacked:
              'Coloca cada série sobre as anteriores como uma área preenchida, de modo que a altura da pilha é o total delas.',
            ariaLabelledby:
              'Ids dos elementos cujo texto nomeia o componente, como um título, usados no lugar de ariaLabel.',
            labels:
              'Nome de cada ponto, um por valor, que dá título à sua dica e à sua linha na tabela de dados; também rotula o eixo x, a menos que xTicks esteja definido.',
            series:
              'As séries a plotar, cada uma com um nome, um valor por rótulo (null deixa uma lacuna) e uma cor opcional.',
            xValues:
              'Posição de cada ponto ao longo do eixo x, uma por valor em ordem crescente, para que os pontos fiquem proporcionalmente espaçados; sem definição, são distribuídos pelo índice.',
            xTicks:
              'Marcas rotuladas ao longo do eixo x no lugar dos rótulos de cada ponto, cada uma no seu valor da escala x; não precisam coincidir com nenhum ponto. O eixo se amplia para incluir as marcações além dos pontos.',
            showAxisBreak:
              'Marca com um símbolo de quebra a base de um eixo y que não chega a zero.',
            xLabelOrientation:
              'Como os rótulos do eixo x ficam: na horizontal, a 45 graus, a 90 graus ou no automático, que os mantém na horizontal enquanto cabem e os gira 45 e depois 90 graus quando ficam apertados.',
            visibleXSpan:
              'Largura do intervalo x exibido de uma vez, nas unidades de xValues (ou de índices); dados mais longos abrem no trecho mais recente e se deslocam pelo trackpad, Shift + roda, arrastando ou pelas setas, ajustando o eixo y aos pontos visíveis. Uma pinça no trackpad ou Ctrl + roda amplia ou estreita a janela.',
            curve: 'Como a linha se curva entre os pontos.',
            showArea: 'Preenche a área abaixo de cada linha com um tom suave da sua cor.',
            showPoints: 'Marca cada valor com um ponto.',
            connectGaps:
              'Continua cada linha através dos valores ausentes em vez de interrompê-la neles, para que séries medidas em pontos diferentes continuem sendo uma única linha cada.',
            showGrid: 'Desenha linhas de grade horizontais em cada marcação do eixo y.',
            showLegend:
              'Mostra uma legenda abaixo do gráfico quando ele plota mais de uma série.',
            yMin: 'Limite inferior do eixo y; derivado dos dados quando não definido.',
            yMax: 'Limite superior do eixo y; derivado dos dados quando não definido.',
            maxYStep:
              'Maior distância entre as marcas do eixo y; uma faixa mais ampla recebe mais marcas em vez de distâncias maiores.',
            height:
              'Altura da área de plotagem em pixels; a largura preenche o contêiner.',
            size: 'Tamanho visual do texto do eixo, da legenda e do tooltip.',
            animation:
              'Animação de entrada, repetida sempre que os dados mudam: desenhar cada linha, revelar da esquerda para a direita, surgir gradualmente, subir a partir da linha de base ou nenhuma.',
            animationDuration: 'Duração da animação de entrada em milissegundos.',
            formatValue:
              'Formata os valores no eixo, no tooltip e na tabela de dados; agrupados conforme a localidade ativa por padrão.',
            pointClick:
              'Dispara quando um ponto é clicado, ou escolhido com Enter ou Espaço.',
            activePointChange:
              'Dispara quando o ponto destacado muda pelo ponteiro ou teclado, com null quando o destaque é removido.',
            visibleRangeChange:
              'Emitido com o início e o fim do intervalo x visível sempre que um gráfico com janela é deslocado. Também é disparado quando a janela recebe zoom.',
            referenceLines:
              'Linhas tracejadas que atravessam a área do gráfico em valores definidos, como uma meta ou uma média, cada uma com rótulo e cor opcionais; o eixo y se amplia para incluí-las, a menos que yMin ou yMax as cortem.',
          },
          'pie-chart': {
            ariaLabelledby:
              'Ids dos elementos cujo texto nomeia o componente, como um título, usados no lugar de ariaLabel.',
            data: 'As fatias a desenhar no sentido horário a partir do meio-dia, cada uma com um rótulo, um valor e uma cor opcional.',
            variant: 'Uma pizza sólida, ou um anel de rosca com o centro vazio.',
            showLegend: 'Mostra uma legenda de todas as fatias abaixo do gráfico.',
            showPercentages:
              'Adiciona a participação de cada fatia no total à sua entrada na legenda.',
            height:
              'Maior diâmetro do gráfico em pixels; ele encolhe para caber em um contêiner mais estreito.',
            size: 'Tamanho visual do texto da legenda e do tooltip.',
            animation:
              'Animação de entrada, repetida sempre que os dados mudam: varrer no sentido horário, crescer a partir do centro, surgir gradualmente ou nenhuma.',
            animationDuration: 'Duração da animação de entrada em milissegundos.',
            formatValue:
              'Formata os valores no tooltip e na tabela de dados; agrupados conforme a localidade ativa por padrão.',
            sliceClick:
              'Dispara quando uma fatia é clicada, ou escolhida com Enter ou Espaço.',
            activeSliceChange:
              'Dispara quando a fatia destacada muda pelo ponteiro ou teclado, com null quando o destaque é removido.',
            showTotal: 'Mostra o total de todas as fatias no centro de uma rosca.',
            totalLabel:
              'Legenda abaixo do total de uma rosca; por padrão, "Total" no idioma ativo.',
          },
          sparkline: {
            ariaLabelledby:
              'Ids dos elementos cujo texto nomeia o componente, como um título, usados no lugar de ariaLabel.',
            data: 'Os valores a desenhar, do mais antigo ao mais recente; null deixa uma lacuna.',
            variant:
              'Desenha os valores como uma linha, uma linha sobre uma área preenchida ou barras.',
            curve:
              'Como uma linha ou área se curva entre os valores: reta, suavizada ou em degraus.',
            markers:
              'Valores destacados: o mais recente, o mais recente com o maior e o menor, todos os valores ou nenhum. Uma linha ou área os marca com um ponto; nas barras, as demais ficam esmaecidas.',
            color: 'Qualquer cor CSS; por padrão, a primeira cor da paleta de gráficos.',
            startAtZero:
              'Faz a escala de uma linha ou área começar do zero, para que a altura mostre o tamanho real de cada valor em vez de um close de como eles variam. As barras sempre começam do zero.',
            showTooltip:
              'Mostra o valor sob o ponteiro em um tooltip, ao passar o cursor ou enquanto um dedo desliza sobre ele.',
            height: 'Altura em pixels; a largura preenche o contêiner.',
            animation:
              'Animação de entrada, reproduzida novamente sempre que os dados mudam: traçar a linha ou crescer as barras, surgir gradualmente ou nenhuma.',
            animationDuration: 'Duração da animação de entrada em milissegundos.',
            formatValue:
              'Formata os valores do tooltip e os lidos para as tecnologias assistivas; agrupados de acordo com o idioma ativo por padrão.',
          },
          stat: {
            label: 'Nome do indicador, exibido acima dele.',
            value: 'O valor do período atual.',
            previousValue:
              'O valor do período anterior; a variação em relação a ele aparece abaixo do valor.',
            changeFormat:
              'Mostra a variação como porcentagem do valor anterior ou como diferença; uma variação a partir de zero sempre mostra a diferença.',
            invertTone:
              'Trata uma alta como ruim e uma queda como boa, como em custos, trocando os tons positivo e negativo.',
            caption: 'Texto após a variação, como "em relação ao mês passado".',
            sparkline:
              'Valores para um sparkline abaixo do indicador, do mais antigo ao mais recente; null deixa uma lacuna.',
            sparklineVariant:
              'Desenha o sparkline como uma linha, uma linha sobre uma área preenchida ou barras.',
            variant:
              'Um bloco com borda, um preenchimento sutil ou nenhuma superfície, para ficar dentro de um card.',
            size: 'Tamanho visual do texto, dos espaçamentos e do sparkline.',
            formatValue:
              'Formata o valor, uma variação absoluta e os valores do sparkline; agrupados conforme o idioma ativo por padrão.',
          },
          gauge: {
            ariaLabelledby:
              'Ids dos elementos cujo texto nomeia o componente, como um título, usados no lugar de ariaLabel.',
            value:
              'O valor a mostrar; um valor fora da escala preenche o arco até a ponta mais próxima.',
            min: 'Início da escala, na ponta esquerda do arco.',
            max: 'Fim da escala, na ponta direita do arco.',
            bands:
              'Trechos da escala desenhados em um anel ao redor do arco, cada um com início, fim e rótulo e cor opcionais; um valor no limite entre duas faixas pertence à posterior.',
            caption:
              'Texto abaixo do valor; por padrão, o rótulo da faixa em que o valor está.',
            color:
              'Qualquer cor CSS para o arco; por padrão, a cor da faixa em que o valor está ou a primeira cor da paleta de gráficos.',
            showLimits: 'Mostra o mínimo e o máximo abaixo das pontas do arco.',
            width:
              'Largura máxima do medidor em pixels; ele encolhe para caber em um contêiner mais estreito.',
            size: 'Tamanho visual da legenda e dos limites.',
            animation:
              'Animação de entrada, repetida sempre que as configurações de animação mudam: preencher o arco até o valor, surgir gradualmente ou nenhuma. Ambas também levam o arco suavemente a cada novo valor.',
            animationDuration:
              'Duração da animação de entrada, e da passagem para um novo valor, em milissegundos.',
            formatValue:
              'Formata o valor, os limites e os valores lidos em voz alta; agrupados conforme o idioma ativo por padrão.',
          },
          timeline: {
            items: 'Os eventos a serem exibidos, em ordem.',
            orientation: 'Direção em que a linha do tempo flui.',
            align:
              'Posicionamento do conteúdo em relação à linha; alternate aplica-se apenas a linhas do tempo verticais.',
            size: 'Tamanho visual da linha do tempo.',
          },
          toast: {
            size: 'Tamanho visual aplicado a cada toast da pilha.',
            position:
              'Canto ou borda da janela de visualização onde a pilha de toasts é fixada.',
            dismissible: 'Mostra um botão de dispensar em cada toast.',
            'ToastService.show':
              'Exibe um toast e retorna seu id. Sua mensagem e seu título aceitam uma string simples ou segmentos com ênfase. Uma ação adiciona um botão que também fecha o toast.',
            'ToastService.success': 'Exibe um toast de sucesso e retorna seu id.',
            'ToastService.error': 'Exibe um toast de erro e retorna seu id.',
            'ToastService.warning': 'Exibe um toast de aviso e retorna seu id.',
            'ToastService.info': 'Exibe um toast informativo e retorna seu id.',
            'ToastService.dismiss':
              'Remove o toast com o id indicado, se ainda estiver visível.',
            'ToastService.clear': 'Remove todos os toasts visíveis no momento.',
            'ToastService.pause':
              'Suspende todas as contagens regressivas de fechamento automático, mantendo o tempo restante de cada toast.',
            'ToastService.resume': 'Retoma as contagens regressivas suspensas por pause.',
          },
          input: {
            ariaLabelledby:
              'Ids dos elementos cujo texto nomeia o campo, como um rótulo fora do componente, repassados ao atributo nativo aria-labelledby.',
            changed: 'Dispara com o novo valor sempre que ele muda.',
            spellcheck:
              'Valor do atributo nativo spellcheck, mantendo o padrão do navegador quando não definido.',
            keepIcon:
              'Mantém o ícone inicial visível enquanto o campo tem valor; com false o ícone aparece apenas junto do placeholder.',
            role: 'Papel ARIA aplicado ao campo nativo, por exemplo combobox para um host de typeahead.',
            ariaExpanded:
              'Estado expandido de um popup controlado, encaminhado como aria-expanded.',
            ariaControls:
              'id do elemento popup que o campo controla, encaminhado como aria-controls.',
            ariaActivedescendant:
              'id da opção ativa no popup controlado, encaminhado como aria-activedescendant.',
            ariaAutocomplete:
              'Dica do comportamento de autocompletar, encaminhada como aria-autocomplete.',
            labelIcon: 'Componente de ícone opcional exibido antes do texto do rótulo.',
            label: 'Rótulo de texto renderizado acima do campo.',
            type: 'Tipo de input nativo (password adiciona uma alternância integrada de mostrar/ocultar).',
            placeholder: 'Placeholder exibido enquanto o campo está vazio.',
            typedPlaceholder:
              'Dicas digitadas no campo vazio um caractere por vez com um cursor piscando, cada uma substituída pela próxima em loop; com movimento reduzido, elas trocam inteiras. Substitui placeholder enquanto definido.',
            size: 'Tamanho visual do campo.',
            hint: 'Texto auxiliar exibido abaixo do campo, oculto enquanto um erro é exibido.',
            errorMsg:
              'Mensagem de erro exibida abaixo do campo, substituindo a dica e marcando o campo como inválido.',
            disabled: 'Desativa o campo.',
            readonly: 'Renderiza o campo como somente leitura.',
            required: 'Marca o campo como obrigatório.',
            optional:
              'Adiciona uma nota esmaecida “(opcional)” após o rótulo, a menos que required também esteja definido.',
            autocomplete: 'Valor para o atributo autocomplete nativo.',
            list: 'id de um <datalist> a associar para sugestões nativas.',
            autofocus: 'Foca o campo uma vez, após a primeira renderização.',
            showPasswordToggle: 'Mostra a alternância de revelação para campos de senha.',
            clearable: 'Mostra um botão de limpar enquanto o campo tem um valor.',
            id: 'id aplicado ao input nativo e ao for do rótulo, gerado automaticamente quando omitido.',
            value:
              'Valor atual do campo, vinculável de forma bidirecional via [(value)].',
            blurred: 'Dispara quando o campo perde o foco.',
            focused: 'Dispara quando o campo recebe o foco.',
            clear: 'Limpa o valor atual e restaura o foco ao campo.',
            focus: 'Move o foco do teclado para o campo nativo subjacente.',
            togglePasswordVisibility:
              'Alterna o estado de revelação da senha para inputs type="password".',
            icon: 'Componente de ícone inicial renderizado antes do texto.',
            maxLength: 'Número máximo de caracteres que o campo aceita.',
            minLength:
              'Número mínimo de caracteres, passado como o atributo minlength nativo.',
          },
          'number-input': {
            allowNegative:
              'Se valores negativos são permitidos; quando false, o valor tem piso 0.',
            ariaLabelledby:
              'Ids dos elementos cujo texto nomeia o campo, como um rótulo fora do componente, repassados ao atributo nativo aria-labelledby.',
            labelIcon: 'Componente de ícone opcional exibido antes do texto do rótulo.',
            label: 'Rótulo de texto renderizado acima do campo.',
            placeholder: 'Placeholder exibido enquanto o campo está vazio.',
            size: 'Tamanho visual do campo.',
            hint: 'Texto auxiliar exibido abaixo do campo, oculto enquanto um erro é exibido.',
            errorMsg:
              'Mensagem de erro exibida abaixo do campo, substituindo a dica e marcando o campo como inválido.',
            disabled: 'Desativa o campo.',
            readonly: 'Renderiza o campo como somente leitura.',
            required: 'Marca o campo como obrigatório.',
            optional:
              'Adiciona uma nota esmaecida “(opcional)” após o rótulo, a menos que required também esteja definido.',
            min: 'Valor mínimo; valores digitados são limitados a ele ao sair do campo.',
            max: 'Valor máximo; valores digitados são limitados a ele ao sair do campo.',
            step: 'Quantidade que cada passo com as teclas de seta soma ou subtrai.',
            decimals:
              'Número fixo de casas decimais, como 2 para 4.50; valores digitados são arredondados para ele ao sair do campo.',
            maxDigits:
              'Limita quantos caracteres o campo aceita e a largura com que ele é exibido; seis caracteres quando não definido.',
            id: 'id aplicado ao input nativo e ao for do rótulo, gerado automaticamente quando omitido.',
            value:
              'Valor atual do campo; null quando vazio, vinculável de forma bidirecional via [(value)].',
            changed: 'Dispara com o novo valor sempre que ele muda.',
            focused: 'Dispara quando o campo recebe o foco.',
            blurred: 'Dispara quando o campo perde o foco.',
            focus: 'Move o foco do teclado para o campo nativo subjacente.',
          },
          accordion: {
            size: 'Tamanho visual do acordeão; cada item o herda.',
            multi: 'Permite que vários itens permaneçam expandidos ao mesmo tempo.',
            headingLevel:
              'Nível de título (1-6) aplicado a cada cabeçalho de item, de modo que o accordion se encaixe no esquema da página.',
            highlightExpanded:
              'Tinge o cabeçalho de um item aberto e deixa o rótulo, o ícone e a seta na cor da marca, para que se destaque dos itens fechados.',
            expandedValues:
              'Valores dos itens expandidos, vinculável de forma bidirecional via [(expandedValues)]; defini-lo abre itens desde o início. Sem multi, apenas o primeiro na ordem do documento permanece aberto.',
          },
          alert: {
            dismissible:
              'Mostra um botão de fechar que permite ao usuário dispensar o alerta.',
            variant:
              'Esquema de cores semântico que governa o ícone e a paleta do alerta.',
            visible:
              'Se o alerta é exibido, vinculável de forma bidirecional via [(visible)].',
            dismissed:
              'Dispara quando o usuário dispensa o alerta pelo seu botão de fechar.',
            dismiss: 'Oculta o alerta e emite o evento dismissed.',
            size: 'Escala o texto, o ícone e o espaçamento em conjunto.',
            icon: 'Sobrescreve o ícone de status padrão da variante por qualquer componente de ícone.',
            live: 'Como as tecnologias assistivas anunciam o alerta: auto interrompe para error e warning e aguarda a vez nos demais, assertive ou polite aplica um dos dois a todas as variantes, e off não anuncia nada, para texto estático da página.',
          },
          avatar: {
            src: 'URL da imagem a exibir; recorre às iniciais e, em seguida, a um ícone genérico de usuário.',
            alt: 'Texto alternativo para a imagem do avatar.',
            initials: 'Iniciais exibidas quando nenhuma origem de imagem é fornecida.',
            size: 'Predefinição de diâmetro do avatar.',
            shape: 'Contorno do avatar: redondo ou quadrado arredondado.',
          },
          badge: {
            variant: 'Esquema de cores semântico do badge.',
            size: 'Tamanho visual do badge.',
            shape:
              'Forma externa do badge (pill abraça o conteúdo, pin é renderizado como um círculo para caracteres únicos).',
            uppercase: 'Exibe o conteúdo inteiramente em maiúsculas.',
          },
          button: {
            variant: 'Estilo visual do botão, que governa sua cor e ênfase.',
            size: 'Tamanho visual do botão.',
            type: 'Atributo type nativo aplicado ao elemento de botão subjacente.',
            disabled: 'Desativa o botão e suprime os eventos de clique.',
            loading:
              'Troca o rótulo por um spinner enquanto preserva a largura renderizada.',
            fullWidth: 'Estica o botão para preencher a largura de seu contêiner.',
            align:
              'Alinha o conteúdo dentro de um botão mais largo que ele, como um de largura total. O início e o fim seguem a direção do texto.',
            uppercase: 'Exibe o rótulo inteiramente em maiúsculas.',
            ariaLabel:
              'Rótulo acessível para o botão quando seu conteúdo não é descritivo o suficiente.',
            ariaCurrent:
              'Valor para o atributo aria-current nativo, marcando o botão como o item atual de um conjunto.',
            clicked:
              'Dispara quando o botão é ativado, suprimido enquanto desativado ou carregando.',
            icon: 'Componente de ícone opcional renderizado à esquerda do rótulo.',
            ariaLabelledby:
              'Ids dos elementos cujo texto nomeia o botão, repassados ao atributo nativo aria-labelledby.',
            ariaDescribedby:
              'Ids dos elementos que descrevem o botão, como uma dica, repassados ao atributo nativo aria-describedby.',
            ariaExpanded:
              'Indica se o conteúdo que o botão mostra e oculta está aberto, repassado ao atributo nativo aria-expanded.',
            ariaControls:
              'Id do elemento que o botão mostra, oculta ou controla de outra forma, repassado ao atributo nativo aria-controls.',
            focus: 'Move o foco do teclado para o botão nativo subjacente.',
          },
          'button-link': {
            variant: 'Estilo visual do link, que governa sua cor e ênfase.',
            size: 'Tamanho visual do link.',
            disabled:
              'Marca o link como indisponível com aria-disabled, remove-o da ordem de tabulação e bloqueia a navegação.',
            fullWidth: 'Estica o link para preencher a largura de seu contêiner.',
            align:
              'Alinha o conteúdo dentro de um link mais largo que ele, como um de largura total. O início e o fim seguem a direção do texto.',
            uppercase: 'Exibe o rótulo inteiramente em maiúsculas.',
            icon: 'Componente de ícone opcional renderizado antes do rótulo.',
          },
          card: {
            variant: 'Estilo visual da superfície do cartão.',
            padding:
              'Predefinição de preenchimento aplicada à área de conteúdo do cartão.',
            headerAlign: 'Alinhamento horizontal do conteúdo do cabeçalho.',
            fullWidth: 'Estica o cartão para preencher a largura disponível.',
            headerDivider: 'Mostra um divisor entre o cabeçalho e o corpo.',
          },
          checkbox: {
            ariaLabelledby:
              'Ids dos elementos cujo texto nomeia o campo, como um rótulo fora do componente, repassados ao atributo nativo aria-labelledby.',
            truncate:
              'Corta com reticências um rótulo longo demais e mostra o texto completo em um tooltip.',
            ariaLabel:
              'Nome acessível para a caixa de seleção quando nenhum rótulo visível é renderizado.',
            checked:
              'Estado marcado atual, vinculável de forma bidirecional via [(checked)].',
            count: 'Valor suplementar exibido esmaecido logo após o rótulo.',
            disabled: 'Desativa a caixa de seleção.',
            readonly:
              'Mantém o controle focável e anunciado enquanto bloqueia alterações, ao contrário de disabled.',
            errorMsg:
              'Mensagem de erro exibida abaixo do campo, substituindo a dica e marcando o campo como inválido.',
            hint: 'Texto auxiliar exibido abaixo do campo, oculto enquanto um erro é exibido.',
            id: 'id aplicado ao input nativo e ao for do rótulo, gerado automaticamente quando omitido.',
            indeterminate:
              'Renderiza a caixa de seleção em um estado visualmente indeterminado.',
            label: 'Rótulo de texto renderizado ao lado da caixa de seleção.',
            required: 'Marca a caixa de seleção como obrigatória.',
            size: 'Tamanho visual da caixa de seleção.',
            changed:
              'Dispara com o novo estado marcado sempre que o usuário alterna a caixa de seleção.',
          },
          'code-input': {
            changed: 'Dispara com o novo valor sempre que ele muda.',
            disabled: 'Desativa todas as células de dígito.',
            errorMsg:
              'Mensagem de erro exibida abaixo do campo, substituindo a dica e marcando o campo como inválido.',
            hint: 'Texto auxiliar exibido abaixo do campo, oculto enquanto um erro é exibido.',
            id: 'id aplicado às células de dígito e ao for do rótulo, gerado automaticamente quando omitido.',
            labelIcon: 'Componente de ícone opcional exibido antes do texto do rótulo.',
            label: 'Rótulo de texto renderizado acima do campo.',
            ariaLabelledby:
              'Ids dos elementos cujo texto nomeia o campo, como um rótulo fora do componente, repassados ao atributo nativo aria-labelledby.',
            length: 'Número de células de dígito que compõem o código.',
            placeholder: 'Texto de placeholder distribuído um caractere por célula.',
            readonly: 'Renderiza o campo como somente leitura.',
            required: 'Marca o campo como obrigatório.',
            optional:
              'Adiciona uma nota esmaecida “(opcional)” após o rótulo, a menos que required também esteja definido.',
            size: 'Tamanho visual de cada célula de dígito.',
            value:
              'Valor de código atual, vinculável de forma bidirecional via [(value)].',
            completed: 'Dispara com o código completo assim que cada dígito é inserido.',
            focus:
              'Move o foco do teclado para o próximo dígito vazio (ou o último quando completo).',
            allowAllChars:
              'Permite qualquer caractere sem espaço em branco; quando desativado, somente dígitos são aceitos.',
          },
          'color-picker': {
            compact:
              'Mostra o gatilho como uma amostra de cor simples, sem o valor nem o botão de limpar.',
            ariaLabelledby:
              'Ids dos elementos cujo texto nomeia o campo, como um rótulo fora do componente, repassados ao atributo nativo aria-labelledby.',
            disabled: 'Desativa o campo.',
            errorMsg:
              'Mensagem de erro exibida abaixo do campo, substituindo a dica e marcando o campo como inválido.',
            format: 'Formato de saída do valor de cor emitido (hex, rgb ou hsl).',
            hint: 'Texto auxiliar exibido abaixo do campo, oculto enquanto um erro é exibido.',
            id: 'id aplicado ao gatilho e ao for do rótulo, gerado automaticamente quando omitido.',
            labelIcon: 'Componente de ícone opcional exibido antes do texto do rótulo.',
            label: 'Rótulo de texto renderizado acima do campo.',
            placeholder:
              'Placeholder exibido no gatilho enquanto nenhuma cor é selecionada.',
            presets:
              'Amostras predefinidas exibidas na parte inferior do popover; passe um array vazio para ocultá-las.',
            readonly:
              'Renderiza o campo como somente leitura, impedindo a abertura do popover.',
            required: 'Marca o campo como obrigatório.',
            optional:
              'Adiciona uma nota esmaecida “(opcional)” após o rótulo, a menos que required também esteja definido.',
            showAlpha: 'Mostra o controle de alfa e inclui o alfa no valor emitido.',
            clearable: 'Se o botão de limpar é exibido quando há um valor definido.',
            size: 'Tamanho visual do gatilho do seletor.',
            value: 'String de cor atual, vinculável de forma bidirecional via [(value)].',
            changed: 'Dispara com a nova string de cor sempre que a seleção muda.',
            cycleInputMode:
              'Alterna a linha de entrada do popover entre string hex e canais RGB.',
            hasEyeDropper: 'Retorna se o navegador suporta a API EyeDropper.',
            onHexInput:
              'Aplica o texto hex digitado à cor atual conforme o usuário edita.',
            onPopoverCloseRequested:
              'Fecha o popover quando o usuário clica fora do seletor.',
          },
          'copy-button': {
            ariaLabel:
              'Nome acessível do botão, recorrendo à tradução do idioma ativo quando não definido.',
            size: 'Tamanho visual do botão.',
            value: 'Texto gravado na área de transferência quando o botão é pressionado.',
          },
          divider: {
            label: 'Rótulo centralizado opcional renderizado dentro da régua do divisor.',
            orientation: 'Orientação em que a régua do divisor corre.',
            thick: 'Renderiza uma régua mais pesada.',
          },
          'eagami-wordmark': {
            variant:
              'Variante de conteúdo: default é o wordmark puro, byline adiciona a linha projetado-por, tagline adiciona o slogan.',
            layout: 'Organiza o wordmark empilhado em várias linhas ou em linha única.',
            size: 'Tamanho da fonte em px do texto da marca, ou inherit para acompanhar o texto ao redor; o restante do wordmark escala a partir dele.',
            linked:
              'Renderiza o wordmark como link para eagami.com; desative para incorporá-lo em um link próprio ou contexto estático.',
          },
          'empty-state': {
            title: 'Texto de título exibido acima da descrição.',
            description: 'Texto de apoio exibido abaixo do título.',
            size: 'Tamanho visual do bloco de estado vazio.',
            headingLevel:
              'Nível de título usado para o título de modo que se encaixe no esquema do documento ao redor.',
            bordered: 'Renderiza um quadro tracejado ao redor do bloco.',
            icon: 'Componente de ícone opcional renderizado na área de mídia acima do título.',
          },
          paginator: {
            groupThousands:
              'Agrupa os milhares com vírgulas no intervalo e nos números de página.',
            size: 'Tamanho visual do paginador e seus controles.',
            align:
              'Alinhamento horizontal dos controles do paginador dentro de seu contêiner.',
            disabled: 'Desativa todos os controles do paginador.',
            page: 'Número de página atual, vinculável de forma bidirecional via [(page)].',
            pageSize:
              'Número de itens exibidos por página, vinculável de forma bidirecional via [(pageSize)].',
            pageSizeOptions:
              'Tamanhos de página selecionáveis oferecidos no seletor de tamanho de página.',
            showPageSizeSelector: 'Mostra o controle de seletor de tamanho de página.',
            showRangeLabel: 'Mostra o rótulo que descreve o intervalo de itens visíveis.',
            totalItems:
              'Número total de itens usado para calcular a contagem de páginas.',
            changed:
              'Dispara quando o usuário altera a página atual ou o tamanho da página.',
            goToPage: 'Navega para a página informada, limitada ao intervalo válido.',
            nextPage: 'Navega para a próxima página, se houver.',
            prevPage: 'Navega para a página anterior, se houver.',
            showAllOption:
              'Oferece após as opções o tamanho de página “Todos”, emitindo PAGE_SIZE_ALL como tamanho de página ao ser escolhido.',
            pageSizeLabel:
              'O que o seletor de tamanho de página conta: o rótulo localizado de “Linhas”, “Itens”, “Resultados”, “Produtos”, “Registros”, “Entradas”, “Publicações”, “Artigos” ou “Meses” por página.',
          },
          'progress-bar': {
            variant: 'Variante de cor da barra.',
            size: 'Espessura visual da barra.',
            value: 'Valor de progresso atual.',
            max: 'Valor em que a barra fica cheia.',
            buffer:
              'Posição em buffer à frente do valor, exibida em um tom mais claro da cor de preenchimento.',
            showPercentage: 'Mostra a porcentagem atual ao lado da barra.',
            indeterminate:
              'Renderiza uma animação em loop para progresso de duração desconhecida.',
            label: 'Rótulo de texto renderizado acima da barra.',
          },
          radio: {
            disabled: 'Desativa esta opção.',
            id: 'id aplicado ao input de rádio nativo e ao for do rótulo, gerado automaticamente quando omitido.',
            label: 'Rótulo de texto renderizado ao lado do rádio.',
            value: 'Valor que esta opção contribui ao seu grupo pai quando selecionada.',
          },
          'range-slider': {
            ariaLabelHigh:
              'Rótulo acessível para o controle alto (final), recorrendo ao rótulo do campo quando omitido.',
            ariaLabelledby:
              'Ids dos elementos cujo texto nomeia o campo, como um rótulo fora do componente, repassados ao atributo nativo aria-labelledby.',
            ariaLabelLow:
              'Rótulo acessível para o controle baixo (inicial), recorrendo ao rótulo do campo quando omitido.',
            disabled: 'Desativa o controle deslizante.',
            readonly:
              'Mantém o controle focável e anunciado enquanto bloqueia alterações, ao contrário de disabled.',
            errorMsg:
              'Mensagem de erro exibida abaixo do controle, substituindo a dica e marcando o campo como inválido.',
            formatValue: 'Formatador aplicado a cada valor antes de ser exibido.',
            hint: 'Texto auxiliar exibido abaixo do controle, oculto enquanto um erro é exibido.',
            id: 'id aplicado ao controle deslizante, gerado automaticamente quando omitido.',
            labelIcon: 'Componente de ícone opcional exibido antes do texto do rótulo.',
            label: 'Rótulo de texto renderizado acima do controle deslizante.',
            max: 'Valor mais alto que qualquer controle pode alcançar.',
            min: 'Valor mais baixo que qualquer controle pode alcançar.',
            required: 'Marca o campo como obrigatório.',
            optional:
              'Adiciona uma nota esmaecida “(opcional)” após o rótulo, a menos que required também esteja definido.',
            showMinMaxLabels:
              'Mostra os limites mínimo e máximo nas extremidades da trilha.',
            showValue:
              'Mostra os valores baixo e alto atuais ao lado do controle deslizante.',
            size: 'Tamanho visual da trilha e dos controles.',
            step: 'Incremento ao qual cada controle se ajusta ao ser movido.',
            value:
              'Tupla de intervalo [low, high] atual, vinculável de forma bidirecional via [(value)].',
            changed:
              'Dispara com a nova tupla [low, high] sempre que qualquer controle se move.',
            commitThumb:
              'Ajusta um controle ao passo mais próximo, limita-o aos limites e o restringe pelo controle oposto.',
            groupThousands:
              'Agrupa os valores exibidos com separadores de milhares, ignorado quando um formatValue personalizado é fornecido.',
            formatDisplay:
              'Formata um valor para exibição, aplicando agrupamento de milhares a menos que uma função formatValue personalizada esteja definida.',
          },
          rating: {
            allowHalf:
              'Permite granularidade de meia estrela, deixando o valor variar em incrementos de 0,5.',
            changed: 'Dispara com o novo valor sempre que ele muda.',
            clearable: 'Clicar no valor atual limpa a avaliação de volta para 0.',
            disabled: 'Desativa a avaliação.',
            errorMsg:
              'Mensagem de erro exibida abaixo da avaliação, substituindo a dica e marcando-a como inválida.',
            halfIcon:
              'Classe de componente independente renderizada para posições intermediárias quando allowHalf é verdadeiro.',
            hint: 'Texto auxiliar exibido abaixo da avaliação, oculto enquanto um erro é exibido.',
            icon: 'Classe de componente independente renderizada para posições vazias e cheias.',
            id: 'id aplicado à avaliação e seu rótulo, gerado automaticamente quando omitido.',
            labelIcon: 'Componente de ícone opcional exibido antes do texto do rótulo.',
            label: 'Rótulo de texto renderizado acima da avaliação.',
            ariaLabelledby:
              'Ids dos elementos cujo texto nomeia o campo, como um rótulo fora do componente, repassados ao atributo nativo aria-labelledby.',
            max: 'Valor de avaliação mais alto e número de estrelas renderizadas.',
            min: 'Valor de avaliação mais baixo que o usuário pode selecionar.',
            readonly:
              'Renderiza a avaliação apenas para exibição, ignorando cliques e entrada do teclado.',
            required: 'Marca a avaliação como obrigatória.',
            optional:
              'Adiciona uma nota esmaecida “(opcional)” após o rótulo, a menos que required também esteja definido.',
            size: 'Tamanho visual da avaliação.',
            value:
              'Valor de avaliação atual, vinculável de forma bidirecional via [(value)].',
            hoverChanged:
              'Dispara com o valor pré-visualizado durante o hover, e null quando o cursor sai.',
            iconForState:
              'Retorna a classe de componente a instanciar para um determinado estado de estrela.',
            stateFor:
              'Resolve o estado de renderização (vazio, meio ou cheio) para uma posição de estrela.',
          },
          skeleton: {
            animated:
              'Reproduz a animação de brilho pulsante, suprimida automaticamente quando o usuário prefere movimento reduzido.',
            height:
              'Altura CSS explícita aplicada ao placeholder, recorrendo ao tamanho intrínseco da forma quando omitida.',
            variant:
              'Predefinição de forma do placeholder: linha de texto, círculo ou retângulo.',
            width:
              'Largura CSS explícita aplicada ao placeholder, recorrendo ao tamanho intrínseco da forma quando omitida.',
          },
          slider: {
            ariaLabel:
              'Rótulo acessível aplicado quando nenhum rótulo visível é renderizado.',
            ariaLabelledby:
              'Ids dos elementos cujo texto nomeia o campo, como um rótulo fora do componente, repassados ao atributo nativo aria-labelledby.',
            disabled: 'Desativa o controle deslizante.',
            readonly:
              'Mantém o controle focável e anunciado enquanto bloqueia alterações, ao contrário de disabled.',
            errorMsg:
              'Mensagem de erro exibida abaixo do controle, substituindo a dica e marcando o campo como inválido.',
            formatValue: 'Formatador que transforma o valor numérico no texto exibido.',
            hint: 'Texto auxiliar exibido abaixo do controle, oculto enquanto um erro é exibido.',
            labelIcon: 'Componente de ícone opcional exibido antes do texto do rótulo.',
            id: 'id aplicado ao controle deslizante e seu rótulo, gerado automaticamente quando omitido.',
            label: 'Rótulo de texto renderizado acima do controle deslizante.',
            max: 'Valor mais alto que o controle deslizante pode alcançar.',
            min: 'Valor mais baixo que o controle deslizante pode alcançar.',
            required: 'Marca o controle deslizante como obrigatório.',
            optional:
              'Adiciona uma nota esmaecida “(opcional)” após o rótulo, a menos que required também esteja definido.',
            showMinMaxLabels: 'Mostra os limites mínimo e máximo abaixo da trilha.',
            snapValues:
              'Valores aos quais o controle se encaixa ao arrastar; cada um é desenhado como uma marca na trilha.',
            showValue: 'Mostra o valor atual ao lado do rótulo.',
            size: 'Tamanho visual da trilha e do controle deslizante.',
            step: 'Incremento ao qual o valor se ajusta conforme o controle se move.',
            value:
              'Valor atual do controle deslizante, vinculável de forma bidirecional via [(value)].',
            changed: 'Dispara com o novo valor ajustado sempre que o controle se move.',
            groupThousands:
              'Agrupa os valores exibidos com separadores de milhares, ignorado quando um formatValue personalizado é fornecido.',
            formatDisplay:
              'Formata um valor para exibição, aplicando agrupamento de milhares a menos que uma função formatValue personalizada esteja definida.',
          },
          spinner: {
            label:
              'Rótulo acessível anunciado à tecnologia assistiva, recorrendo à tradução do idioma ativo quando não definido. Uma string vazia mostra apenas o círculo.',
            size: 'Tamanho visual do spinner.',
          },
          switch: {
            ariaLabel:
              'Rótulo acessível para o interruptor quando nenhum rótulo visível é renderizado.',
            ariaLabelledby:
              'Ids dos elementos cujo texto nomeia o campo, como um rótulo fora do componente, repassados ao atributo nativo aria-labelledby.',
            checked:
              'Estado ligado/desligado atual, vinculável de forma bidirecional via [(checked)].',
            disabled: 'Desativa o interruptor e bloqueia a alternância.',
            readonly:
              'Mantém o controle focável e anunciado enquanto bloqueia alterações, ao contrário de disabled.',
            errorMsg:
              'Mensagem de erro exibida abaixo do interruptor, substituindo a dica e marcando o campo como inválido.',
            hint: 'Texto auxiliar exibido abaixo do interruptor, oculto enquanto um erro é exibido.',
            id: 'id aplicado à caixa de seleção subjacente e ao for do rótulo, gerado automaticamente quando omitido.',
            label: 'Rótulo de texto renderizado ao lado do interruptor.',
            required: 'Marca o interruptor como obrigatório.',
            size: 'Tamanho visual do interruptor.',
            variant:
              'Tom de status da trilha, tingida quando desligado e sólida quando ligado.',
            onIcon:
              'Componente de ícone opcional desenhado no controle enquanto o interruptor está ligado.',
            offIcon:
              'Componente de ícone opcional desenhado no controle enquanto o interruptor está desligado.',
            changed:
              'Dispara com o novo estado marcado sempre que o usuário alterna o interruptor.',
          },
          tag: {
            color:
              'Cor de preenchimento, que pinta a tag no lugar da variante. Sozinha, deve ser um valor hexadecimal, a partir do qual a tag escolhe a tinta mais legível; junto com ink, aceita qualquer cor CSS, como um var(--my-token) que acompanha o tema.',
            ink: 'Cor do texto, qualquer cor CSS, que substitui a tinta que a tag escolheria para color. Fornecê-la permite que color seja um valor que a tag não consegue medir, deixando o contraste entre as duas a cargo de quem a usa.',
            variant: 'Esquema de cores semântico da tag.',
            size: 'Tamanho visual da tag.',
            icon: 'Componente de ícone opcional exibido antes do texto do rótulo.',
            maxWidth:
              'Largura máxima da tag como comprimento CSS; um rótulo maior é truncado. Também configurável como --ea-tag-max-width.',
            tooltip:
              'Onde um rótulo truncado por maxWidth revela seu texto completo: acima ou abaixo da tag, ou none para ocultá-lo.',
            removable: 'Renderiza um botão de remover que emite removed quando ativado.',
            disabled: 'Desativa a tag e seu botão de remover.',
            uppercase: 'Exibe o rótulo inteiramente em maiúsculas.',
            removeLabel:
              'Rótulo acessível para o botão de remover, recorrendo ao idioma ativo.',
            removeTabbable:
              'Se o botão de remover é uma parada de tabulação; defina como false dentro de um widget composto que controla a navegação por teclado.',
            removed:
              'Dispara quando o usuário ativa o botão de remover em uma tag removível.',
          },
          textarea: {
            ariaLabelledby:
              'Ids dos elementos cujo texto nomeia o campo, como um rótulo fora do componente, repassados ao atributo nativo aria-labelledby.',
            changed: 'Dispara com o novo valor sempre que ele muda.',
            disabled: 'Desativa o campo.',
            errorMsg:
              'Mensagem de erro exibida abaixo do campo, substituindo a dica e marcando o campo como inválido.',
            hint: 'Texto auxiliar exibido abaixo do campo, oculto enquanto um erro é exibido.',
            id: 'id aplicado ao textarea nativo e ao for do rótulo, gerado automaticamente quando omitido.',
            labelIcon: 'Componente de ícone opcional exibido antes do texto do rótulo.',
            label: 'Rótulo de texto renderizado acima do campo.',
            maxHeight:
              'Limite para a altura do campo como comprimento CSS; além dele o textarea rola verticalmente em vez de crescer.',
            minHeight:
              'Altura mínima como comprimento CSS; nunca menor que a altura padrão.',
            maxLength: 'Número máximo de caracteres que o campo aceita.',
            showCount:
              'Mostra abaixo do campo o número de caracteres digitados, em relação a maxLength quando definido.',
            placeholder: 'Placeholder exibido enquanto o campo está vazio.',
            typedPlaceholder:
              'Dicas digitadas no campo vazio um caractere por vez com um cursor piscando, cada uma substituída pela próxima em loop; com movimento reduzido, elas trocam inteiras. Substitui placeholder enquanto definido.',
            readonly: 'Renderiza o campo como somente leitura.',
            required: 'Marca o campo como obrigatório.',
            optional:
              'Adiciona uma nota esmaecida “(opcional)” após o rótulo, a menos que required também esteja definido.',
            resize: 'Eixo ao longo do qual o usuário pode redimensionar o campo.',
            size: 'Tamanho visual do campo.',
            value:
              'Valor atual do campo, vinculável de forma bidirecional via [(value)].',
            blurred: 'Dispara quando o campo perde o foco.',
            focused: 'Dispara quando o campo recebe o foco.',
            focus: 'Move o foco do teclado para o textarea nativo subjacente.',
            getSelection:
              'Retorna o intervalo selecionado como posições de caractere inicial e final, mantido após o campo perder o foco.',
            insertText:
              'Substitui a seleção pelo texto informado, posiciona o cursor depois dele e notifica o formulário como ao digitar.',
          },
          'avatar-editor': {
            accept:
              'Tipos MIME aceitos pelo seletor de arquivos, encaminhados ao input nativo.',
            aspectRatio:
              'Largura dividida pela altura do quadro de recorte, então 1 é quadrado e 1,6 é 16:10.',
            canvasSize:
              'Largura em pixels do canvas de recorte; a altura segue aspectRatio.',
            cropState:
              'Estado inicial de deslocamento/zoom a restaurar quando uma imagem de origem é carregada.',
            currentSrc: 'URL da imagem a carregar no editor na inicialização.',
            displayWidth:
              'Largura em pixels em que o recorte exportado será exibido; o editor avisa quando a imagem dentro do quadro é mais estreita e ficaria pixelada.',
            exportQuality:
              'Qualidade JPEG/WebP usada ao exportar a imagem recortada, entre 0 e 1.',
            exportType:
              'Tipo MIME do blob de imagem exportado (por exemplo, image/png ou image/jpeg).',
            letterbox:
              'Permite diminuir o zoom até a imagem caber inteira no quadro, preenchendo o resto do quadro com --ea-avatar-editor-letterbox.',
            loading:
              'Mostra uma sobreposição de esqueleto enquanto um recurso externo está carregando.',
            maxFileSize:
              'Tamanho máximo de arquivo permitido em bytes; arquivos acima deste limite emitem errored.',
            maxZoom: 'Multiplicador máximo de zoom que o usuário pode alcançar.',
            minZoom: 'Multiplicador mínimo de zoom que o usuário pode alcançar.',
            shape: 'Forma da máscara de recorte aplicada ao canvas e à imagem exportada.',
            cropped:
              'Dispara quando o usuário exporta um recorte, fornecendo tanto um Blob quanto uma data URL.',
            cropStateChanged:
              'Dispara sempre que o usuário desloca ou amplia a imagem, útil para persistir o estado da edição.',
            errored:
              'Dispara com uma mensagem legível por humanos quando a validação do arquivo falha.',
            fileSelected:
              'Dispara quando um arquivo é escolhido do disco ou solto no editor.',
            removed: 'Dispara quando a imagem atual é limpa pelo controle de remover.',
            captureOriginal:
              'Marca a imagem atual e o estado de recorte como a referência para revertImage.',
            exportCrop:
              'Renderiza o recorte atual em um canvas fora da tela, emite cropped e resolve com o Blob.',
            openFilePicker: 'Abre o diálogo nativo de seleção de arquivos.',
            removeImage:
              'Limpa a imagem carregada e redefine o deslocamento e o zoom para os padrões.',
            revertImage:
              'Restaura a imagem e o estado de recorte capturados pela chamada captureOriginal mais recente.',
            setZoom:
              'Define o nível de zoom, limitado ao intervalo de minZoom e maxZoom configurado.',
            updateImageDarkness:
              'Amostra a região de recorte visível para determinar se a imagem é mais escura que o cinza médio.',
          },
          'avatar-group': {
            ariaLabelledby:
              'Ids dos elementos cujo texto nomeia o componente, como um título, usados no lugar de ariaLabel.',
            max: 'Máximo de avatares exibidos, pelo menos 1, antes que os demais se agrupem em um avatar "+N"; sem valor, todos são exibidos.',
            shape: 'Contorno aplicado a cada avatar do grupo.',
            size: 'Diâmetro predefinido aplicado a cada avatar do grupo.',
          },
          'context-menu-trigger': {
            target:
              'O ea-menu ou ea-popover a abrir como menu de contexto do elemento hospedeiro; null mantém o menu do navegador.',
            contextMenuPosition:
              'Onde o alvo abre: pointer o abre no ponteiro, ou abaixo do elemento focado pelo teclado; anchor o abre em seu posicionamento em relação ao hospedeiro.',
            contextMenuData:
              'Dados deste host, entregues a um destino ea-menu ao abrir e lidos de volta pelo triggerData() dele, para que um único menu atenda a muitos hosts.',
          },
          'menu-trigger': {
            menu: 'A instância de ea-menu que este gatilho controla.',
          },
          tooltip: {
            tooltipOpen:
              'Mostra ou oculta o balão por programação, para um gatilho que não recebe o ponteiro nem o foco por si; null deixa isso para o ponteiro e o foco.',
            whenClipped:
              'Mostra o balão apenas enquanto o gatilho corta o próprio conteúdo.',
            flip: 'Move o balão para o lado oposto quando não há espaço no lado pedido.',
            maxWidth:
              'Largura máxima como comprimento CSS; o texto quebra nesta largura (piso de 50px). A dica nunca ultrapassa a viewport.',
            showDelay:
              'Atraso em milissegundos antes de a dica aparecer ao passar o cursor ou ao receber foco pelo teclado. Sair do gatilho antes disso cancela a exibição.',
            dismissDelay:
              'Atraso em milissegundos antes de uma dica rolável ser ocultada após o cursor sair, tempo suficiente para alcançá-la. Dicas que cabem são ocultadas imediatamente.',
            eaTooltip:
              'Conteúdo da dica exibida ao passar o cursor e ao foco do teclado. Aceita uma string simples ou um TemplateRef para conteúdo estilizado.',
            tooltipPosition:
              'Posicionamento da dica em relação ao seu elemento hospedeiro.',
          },
          'time-picker': {
            ariaLabelledby:
              'Ids dos elementos cujo texto nomeia o campo, como um rótulo fora do componente, repassados ao atributo nativo aria-labelledby.',
            disabled: 'Desativa o seletor.',
            errorMsg:
              'Mensagem de erro exibida abaixo do campo, substituindo a dica e marcando o campo como inválido.',
            format:
              'Formato de exibição do rótulo do gatilho; o valor interno é sempre de 24 horas.',
            hint: 'Texto auxiliar exibido abaixo do campo, oculto enquanto um erro é exibido.',
            id: 'id aplicado ao gatilho e ao for do rótulo, gerado automaticamente quando omitido.',
            includeSeconds: 'Mostra uma coluna de segundos ao lado de horas e minutos.',
            labelIcon: 'Componente de ícone opcional exibido antes do texto do rótulo.',
            label: 'Rótulo de texto renderizado acima do campo.',
            minuteStep:
              'Incremento ao qual a coluna de minutos se ajusta ao ser variada ou arrastada.',
            placeholder:
              'Placeholder exibido no gatilho enquanto nenhum horário é selecionado.',
            readonly:
              'Renderiza o campo como somente leitura, impedindo a abertura do popover.',
            required: 'Marca o campo como obrigatório.',
            optional:
              'Adiciona uma nota esmaecida “(opcional)” após o rótulo, a menos que required também esteja definido.',
            secondStep:
              'Incremento ao qual a coluna de segundos se ajusta ao ser variada ou arrastada.',
            size: 'Tamanho visual do gatilho do seletor.',
            value:
              'String de horário atual em HH:MM ou HH:MM:SS (24 horas), vinculável de forma bidirecional via [(value)], ou null quando não definida.',
            changed:
              'Dispara com a nova string de horário sempre que o usuário altera o horário selecionado.',
            onPopoverCloseRequested:
              'Fecha o popover quando o usuário clica fora do seletor.',
            step: 'Varia a coluna de unidade dada para cima ou para baixo em um incremento configurado.',
            togglePeriod:
              'Alterna o período AM/PM no modo de 12 horas alternando o deslocamento de 12 horas.',
          },
          autocomplete: {
            ariaLabelledby:
              'Ids dos elementos cujo texto nomeia o campo, como um rótulo fora do componente, repassados ao atributo nativo aria-labelledby.',
            clearable: 'Mostra um botão de limpar enquanto o campo tem um valor.',
            disabled: 'Desativa o campo.',
            emptyMessage:
              'Mensagem exibida na lista quando nenhuma opção corresponde à entrada atual, recorrendo à tradução do idioma ativo quando omitida.',
            errorMsg:
              'Mensagem de erro exibida abaixo do campo, substituindo a dica e marcando o campo como inválido.',
            hint: 'Texto auxiliar exibido abaixo do campo, oculto enquanto um erro é exibido.',
            id: 'id aplicado ao input nativo e ao for do rótulo, gerado automaticamente quando omitido.',
            labelIcon: 'Componente de ícone opcional exibido antes do texto do rótulo.',
            label: 'Rótulo de texto renderizado acima do campo.',
            loading:
              'Mostra uma linha de carregamento no lugar da mensagem de lista vazia enquanto os resultados são buscados, como em uma pesquisa no servidor.',
            maxResults:
              'Número máximo de opções exibidas na lista de sugestões de uma só vez.',
            minLength:
              'Número mínimo de caracteres exigidos antes que a lista de sugestões apareça.',
            maxLength: 'Número máximo de caracteres que o campo aceita.',
            options:
              'Lista completa de opções disponíveis para filtragem e seleção, plana ou dividida em grupos.',
            placeholder: 'Placeholder exibido enquanto o campo está vazio.',
            readonly: 'Renderiza o campo como somente leitura.',
            required: 'Marca o campo como obrigatório.',
            optional:
              'Adiciona uma nota esmaecida “(opcional)” após o rótulo, a menos que required também esteja definido.',
            size: 'Tamanho visual do campo.',
            value:
              'Valor atual do campo, vinculável de forma bidirecional via [(value)].',
            blurred: 'Dispara quando o input perde o foco.',
            changed:
              'Dispara sempre que o texto do input muda, inclusive em edições de texto livre.',
            focused: 'Dispara quando o input recebe o foco.',
            selected: 'Dispara quando o usuário escolhe uma opção da lista de sugestões.',
            close: 'Fecha a lista de sugestões sem alterar o valor atual.',
            focus: 'Move o foco do teclado para o input de texto subjacente.',
            selectOption:
              'Seleciona programaticamente a opção dada, atualizando o valor e fechando a lista.',
          },
          'command-palette': {
            disabledWhen:
              'Predicado opcional que desabilita cada item para o qual retorna true, além do próprio sinalizador disabled de cada item.',
            emptyMessage:
              'Mensagem exibida quando a consulta de pesquisa não corresponde a nenhum item, recorrendo à tradução do idioma ativo quando omitida.',
            items:
              'Lista completa de itens de comando disponíveis para pesquisa e execução.',
            open: 'Se o diálogo da paleta está aberto, vinculável de forma bidirecional via [(open)].',
            placeholder:
              'Placeholder exibido dentro do input de pesquisa enquanto está vazio.',
            execute:
              'Dispara quando o usuário seleciona um comando, emitindo o item escolhido.',
            showActiveHighlight:
              'Retorna se a linha ativa deve renderizar seu fundo destacado para o índice plano dado.',
          },
          tabs: {
            ariaLabelledby:
              'Ids dos elementos cujo texto nomeia o componente, como um título, usados no lugar de ariaLabel.',
            activeTab:
              'Valor da aba atualmente ativa, vinculável de forma bidirecional via [(activeTab)].',
            size: 'Tamanho visual das abas.',
            variant: 'Estilo visual da barra de abas: sublinhado ou preenchido.',
            orientation:
              'Posiciona a barra de abas acima do painel (horizontal) ou em uma coluna ao lado dele (vertical).',
            changed:
              'Dispara com o valor da aba recém-ativada sempre que a aba ativa muda.',
            selectTab: 'Ativa programaticamente a aba com o valor dado.',
          },
          tab: {
            count:
              'Contagem exibida em um selo após o rótulo e lida como parte do nome da aba; os números são agrupados conforme o idioma, e um texto como 99+ é exibido como está.',
            icon: 'Componente de ícone opcional exibido antes do rótulo.',
            disabled: 'Desativa esta aba, impedindo o usuário de selecioná-la.',
            id: 'id aplicado ao botão da aba e ao seu painel, gerado automaticamente quando omitido.',
            label: 'Rótulo de texto exibido no botão da aba.',
            value: 'Valor único que identifica esta aba dentro de seu grupo ea-tabs pai.',
          },
          'date-picker': {
            shortcuts:
              'Datas e intervalos escolhidos em um só passo ao lado do calendário: predefinições como today e last7Days, ou um label com seu próprio value. O modo single omite os intervalos, que param em minDate e maxDate.',
            disabled: 'Desativa o seletor de data.',
            errorMsg:
              'Mensagem de erro exibida abaixo do campo, substituindo a dica e marcando o campo como inválido.',
            format: 'Formato de exibição da data selecionada (curto, médio ou longo).',
            hint: 'Texto auxiliar exibido abaixo do campo, oculto enquanto um erro é exibido.',
            id: 'id aplicado ao campo e ao for do rótulo, gerado automaticamente quando omitido.',
            labelIcon: 'Componente de ícone opcional exibido antes do texto do rótulo.',
            label: 'Rótulo de texto renderizado acima do campo.',
            locale:
              'Tag de idioma BCP 47 usada para a formatação de data, recorrendo ao idioma global quando omitida.',
            maxDate:
              'Data mais tardia que o usuário pode selecionar; datas posteriores a esta são desativadas no calendário.',
            minDate:
              'Data mais antiga que o usuário pode selecionar; datas anteriores a esta são desativadas no calendário.',
            disabledWeekdays:
              'Dias da semana que não podem ser selecionados, como números de 0 para domingo a 6 para sábado.',
            disabledDates:
              'Datas avulsas e intervalos inclusivos com início e fim que não podem ser selecionados, além dos limites minDate e maxDate.',
            placeholder:
              'Placeholder exibido no campo enquanto nenhuma data é selecionada.',
            ariaLabelledby:
              'Ids dos elementos cujo texto nomeia o campo, como um rótulo fora do componente, repassados ao atributo nativo aria-labelledby.',
            readonly:
              'Renderiza o campo como somente leitura, impedindo a abertura do calendário.',
            required: 'Marca o campo como obrigatório.',
            optional:
              'Adiciona uma nota esmaecida “(opcional)” após o rótulo, a menos que required também esteja definido.',
            size: 'Tamanho visual do campo do seletor de data.',
            mode: 'Escolhe uma única data ou, no modo range, uma data inicial e uma final, em que só as duas pontas precisam ser dias disponíveis.',
            range:
              'Datas inicial e final selecionadas no modo range, vinculáveis de forma bidirecional via [(range)].',
            value:
              'Data selecionada atual, vinculável de forma bidirecional via [(value)].',
            weekStartsOn:
              'Primeiro dia da semana na grade do calendário (0 para domingo, 1 para segunda-feira).',
            changed: 'Dispara quando a data selecionada muda, inclusive quando limpa.',
            rangeChanged:
              'Dispara no modo range quando o período selecionado muda, inclusive quando limpo.',
            clear:
              'Limpa a data ou o período selecionado e emite changed ou rangeChanged com null.',
            close: 'Fecha o popover do calendário.',
            focus: 'Move o foco do teclado para o campo de data.',
            onPopoverCloseRequested:
              'Fecha o popover quando o usuário clica fora do seletor de data.',
            open: 'Abre o popover do calendário e move o foco para a célula do dia focado.',
            toggle: 'Alterna o popover do calendário entre aberto e fechado.',
          },
          'date-time-picker': {
            disabled: 'Desativa o seletor.',
            errorMsg:
              'Mensagem de erro exibida abaixo do campo, substituindo a dica e marcando o campo como inválido.',
            format: 'Formato de exibição da data selecionada (short, medium ou long).',
            timeFormat:
              'Relógio em que o horário é exibido e definido: 12h com AM e PM, ou 24h.',
            includeSeconds: 'Mostra uma coluna de segundos ao lado de horas e minutos.',
            minuteStep:
              'Incremento ao qual a coluna de minutos se ajusta ao ser variada ou arrastada.',
            secondStep:
              'Incremento ao qual a coluna de segundos se ajusta ao ser variada ou arrastada.',
            defaultTime:
              'Horário com que um dia começa quando é escolhido antes de definir qualquer horário, em HH:MM no formato de 24 horas.',
            hint: 'Texto auxiliar exibido abaixo do campo, oculto enquanto um erro é exibido.',
            id: 'id aplicado ao campo e ao for do rótulo, gerado automaticamente quando omitido.',
            labelIcon: 'Componente de ícone opcional exibido antes do texto do rótulo.',
            label: 'Rótulo de texto renderizado acima do campo.',
            locale:
              'Tag de idioma BCP 47 usada para a formatação de data, recorrendo ao idioma global quando omitida.',
            maxDate:
              'Data e horário mais tardios que o usuário pode selecionar, com precisão de minuto; os dias posteriores são desativados no calendário.',
            minDate:
              'Data e horário mais antigos que o usuário pode selecionar, com precisão de minuto; os dias anteriores são desativados no calendário.',
            disabledWeekdays:
              'Dias da semana que não podem ser selecionados, como números de 0 para domingo a 6 para sábado.',
            disabledDates:
              'Datas avulsas e intervalos inclusivos com início e fim que não podem ser selecionados, além dos limites minDate e maxDate.',
            placeholder: 'Placeholder exibido no campo enquanto nada é selecionado.',
            ariaLabelledby:
              'Ids dos elementos cujo texto nomeia o campo, como um rótulo fora do componente, repassados ao atributo nativo aria-labelledby.',
            readonly:
              'Renderiza o campo como somente leitura, impedindo a abertura do popover.',
            required: 'Marca o campo como obrigatório.',
            optional:
              'Adiciona uma nota esmaecida “(opcional)” após o rótulo, a menos que required também esteja definido.',
            size: 'Tamanho visual do campo do seletor de data e hora.',
            value:
              'Data e horário selecionados atuais, vinculáveis de forma bidirecional via [(value)].',
            weekStartsOn:
              'Primeiro dia da semana na grade do calendário (0 para domingo, 1 para segunda-feira).',
            changed: 'Dispara quando a data ou o horário muda, inclusive quando limpos.',
            clear: 'Limpa a data e o horário e emite changed com null.',
            close: 'Fecha o popover do calendário.',
            focus: 'Move o foco do teclado para o campo de data e hora.',
            open: 'Abre o popover do calendário e move o foco para a célula do dia focado.',
            toggle: 'Alterna o popover do calendário entre aberto e fechado.',
          },
          menu: {
            size: 'Tamanho visual do menu; cada item o herda.',
            maxHeight:
              'Altura máxima da lista rolável como comprimento CSS; menus mais altos rolam além disso.',
            ariaLabel:
              'Rótulo acessível para a lista do menu, recorrendo ao idioma ativo quando omitido.',
            disabled: 'Desativa o menu, impedindo que ele abra.',
            id: 'id aplicado ao elemento de lista do menu, gerado automaticamente quando omitido.',
            open: 'Se o menu está aberto, vinculável de forma bidirecional via [(open)].',
            placement:
              'Posicionamento da lista do menu em relação ao seu elemento de gatilho.',
            closed: 'Dispara quando o menu fecha.',
            opened: 'Dispara quando o menu abre.',
            close:
              'Fecha o menu e, opcionalmente, restaura o foco ao elemento de gatilho.',
            focusFirstItem:
              'Move o foco do teclado para o primeiro item ativado no menu.',
            onPopoverCloseRequested: 'Fecha o menu quando o usuário clica fora dele.',
            openAsContextMenu:
              'Abre o menu como menu de contexto de um elemento, em um ponto da janela de visualização ou junto ao elemento, e devolve o foco para onde estava ao fechar.',
            openAt:
              'Abre o menu ancorado ao elemento de gatilho dado e foca o primeiro item.',
            toggleAt:
              'Alterna o estado de abertura do menu, ancorando-o ao elemento de gatilho dado.',
          },
          'menu-item': {
            submenu:
              'Outro ea-menu que o item abre ao seu lado ao passar o mouse, clicar ou usar a seta que aponta para ele, em vez de executar um comando.',
            disabled: 'Desativa o item e suprime os eventos de clique.',
            variant: 'Estilo visual do item; use danger para ações destrutivas.',
            clicked:
              'Dispara quando o item é ativado; o menu pai fecha imediatamente em seguida.',
            type: 'O que o item faz: action executa um comando, checkbox liga ou desliga uma opção e radio escolhe uma opção do seu ea-menu-group.',
            checked:
              'Se um item checkbox está ligado, vinculável de forma bidirecional via [(checked)].',
            value: 'O valor que um item radio dá ao seu ea-menu-group quando escolhido.',
          },
          'menu-group': {
            label:
              'Título exibido acima dos itens do grupo, que também nomeia o grupo para leitores de tela.',
            value:
              'Valor do item radio marcado no grupo, vinculável de forma bidirecional via [(value)].',
          },
          'menu-separator': {},
          'multi-select': {
            loading:
              'Mostra uma linha de carregamento no lugar da mensagem de lista vazia enquanto os resultados são buscados, como em uma pesquisa no servidor.',
            remoteSearch:
              'Deixa para o app a comparação com o texto buscado, para opções que vêm de um servidor: elas são listadas como fornecidas, e as escolhidas continuam selecionadas quando uma busca posterior não as inclui.',
            searched:
              'Disparado com o texto buscado enquanto o usuário digita e com uma string vazia quando ele é apagado.',
            created:
              'Emitido com o texto digitado quando a linha de criação é escolhida.',
            allowCreate:
              'Oferece uma linha de criação quando o texto da busca não corresponde a nenhuma opção.',
            disabled: 'Desativa a seleção múltipla.',
            errorMsg:
              'Mensagem de erro exibida abaixo do campo, substituindo a dica e marcando o campo como inválido.',
            hint: 'Texto auxiliar exibido abaixo do campo, oculto enquanto um erro é exibido.',
            id: 'id aplicado ao gatilho e ao for do rótulo, gerado automaticamente quando omitido.',
            labelIcon: 'Componente de ícone opcional exibido antes do texto do rótulo.',
            label: 'Rótulo de texto renderizado acima do campo.',
            ariaLabelledby:
              'Ids dos elementos cujo texto nomeia o campo, como um rótulo fora do componente, repassados ao atributo nativo aria-labelledby.',
            maxVisibleChips:
              'Número máximo de chips exibidos no gatilho antes que os demais colapsem em uma pill de contagem.',
            maxChipWidth:
              'Largura máxima de um chip de valor selecionado como comprimento CSS; um rótulo maior é truncado e revela seu texto completo em um tooltip.',
            popoverMaxHeight:
              'Altura máxima do popover de opções como comprimento CSS antes de a lista rolar.',
            popoverMaxWidth:
              'Largura máxima do popover de opções como comprimento CSS, ou anchor para mantê-lo na largura do campo.',
            options:
              'Lista de opções selecionáveis renderizadas na lista suspensa, plana ou dividida em grupos.',
            placeholder:
              'Placeholder exibido no gatilho enquanto nenhuma opção é selecionada.',
            readonly: 'Renderiza o campo como somente leitura.',
            required: 'Marca o campo como obrigatório.',
            optional:
              'Adiciona uma nota esmaecida “(opcional)” após o rótulo, a menos que required também esteja definido.',
            searchable: 'Mostra o input de pesquisa no topo do popover.',
            searchPlaceholder:
              'Placeholder exibido dentro do input de pesquisa quando o termo de pesquisa está vazio.',
            selectAll:
              'Mostra a linha de selecionar-tudo de três estados no topo da lista de opções.',
            size: 'Tamanho visual do gatilho da seleção múltipla.',
            value:
              'Valores das opções selecionadas, vinculável de forma bidirecional via [(value)].',
            changed: 'Dispara com o novo valor sempre que a seleção muda.',
            clear: 'Limpa toda seleção e impede a propagação do evento.',
            handlePopoverKeydown:
              'Trata a navegação por teclado dentro do popover aberto, roteando as setas, Enter, Espaço e Escape.',
            onPopoverCloseRequested:
              'Chamado pelo popover quando o usuário clica fora ou rola; fecha o painel e marca o campo como tocado.',
            orderedValues:
              'Retorna o conjunto de valores dado reordenado para corresponder ao array de opções de entrada.',
            removeChip: 'Remove a opção dada da seleção atual.',
            toggleOption: 'Alterna a inclusão da opção dada na seleção atual.',
            toggleSelectAll:
              'Seleciona todas as opções filtradas se alguma estiver desmarcada, ou desmarca todas as opções filtradas se todas estiverem selecionadas.',
          },
          dropdown: {
            loading:
              'Mostra uma linha de carregamento no lugar da mensagem de lista vazia enquanto os resultados são buscados, como em uma pesquisa no servidor.',
            remoteSearch:
              'Deixa para o app a comparação com o texto buscado, para opções que vêm de um servidor: elas são listadas como fornecidas, e a escolhida mantém seu rótulo quando uma busca posterior não a inclui.',
            searched:
              'Disparado com o texto buscado enquanto o usuário digita e com uma string vazia quando ele é apagado.',
            disabled: 'Desativa o dropdown.',
            errorMsg:
              'Mensagem de erro exibida abaixo do campo, substituindo a dica e marcando o campo como inválido.',
            hint: 'Texto auxiliar exibido abaixo do campo, oculto enquanto um erro é exibido.',
            id: 'id aplicado ao gatilho e ao for do rótulo, gerado automaticamente quando omitido.',
            labelIcon: 'Componente de ícone opcional exibido antes do texto do rótulo.',
            label: 'Rótulo de texto renderizado acima do campo.',
            ariaLabelledby:
              'Ids dos elementos cujo texto nomeia o campo, como um rótulo fora do componente, repassados ao atributo nativo aria-labelledby.',
            options:
              'Lista de opções selecionáveis renderizadas na lista suspensa, plana ou dividida em grupos.',
            placeholder:
              'Placeholder exibido no gatilho enquanto nenhuma opção é selecionada.',
            readonly: 'Renderiza o campo como somente leitura.',
            required: 'Marca o campo como obrigatório.',
            optional:
              'Adiciona uma nota esmaecida “(opcional)” após o rótulo, a menos que required também esteja definido.',
            clearable:
              'Mostra um botão de limpar no gatilho enquanto há uma opção selecionada.',
            searchable:
              'Adiciona acima das opções um campo de pesquisa que as filtra conforme o usuário digita.',
            size: 'Tamanho visual do gatilho do dropdown.',
            value:
              'Valor selecionado atual, vinculável de forma bidirecional via [(value)].',
            changed:
              'Dispara com o novo valor quando o usuário seleciona uma opção ou limpa a seleção.',
            close: 'Fecha a lista do dropdown sem alterar o valor atual.',
            focus: 'Move o foco do teclado para o gatilho do dropdown.',
            onPopoverCloseRequested:
              'Chamado pelo popover quando o usuário clica fora do dropdown; fecha o painel e marca o campo como tocado.',
            select: 'Seleciona programaticamente a opção dada e fecha a lista.',
            toggle: 'Alterna a lista do dropdown entre aberta e fechada.',
          },
          'file-uploader': {
            ariaLabelledby:
              'Ids dos elementos cujo texto nomeia o componente, como um título, usados no lugar de ariaLabel.',
            accept:
              "Tipos MIME e extensões de arquivo separados por vírgula que a área de soltar aceita, por exemplo 'image/*,.pdf'.",
            ariaLabel:
              'Nome acessível quando nada visível nomeia o controle, para a área de soltar ou um botão só com ícone.',
            buttonIcon:
              'Componente de ícone opcional renderizado antes do texto da variante de botão.',
            buttonLabel:
              'Texto da variante de botão, com "Procurar arquivos" localizado como padrão; uma string vazia com um ícone deixa um botão só com ícone.',
            disabled: 'Desativa o enviador.',
            readonly:
              'Mantém o seletor focável e a lista de arquivos legível enquanto bloqueia adicionar e remover arquivos, ao contrário de disabled.',
            errorMsg:
              'Mensagem de erro exibida abaixo do campo, substituindo a dica e marcando o campo como inválido.',
            hint: 'Texto auxiliar exibido abaixo do campo, oculto enquanto um erro é exibido.',
            id: 'id aplicado à área de soltar e ao for do rótulo, gerado automaticamente quando omitido.',
            labelIcon: 'Componente de ícone opcional exibido antes do texto do rótulo.',
            label: 'Rótulo de texto renderizado acima do campo.',
            maxFiles:
              'Número total máximo de arquivos; arquivos além do limite são rejeitados.',
            maxSize:
              'Tamanho máximo por arquivo em bytes; arquivos maiores são rejeitados.',
            multiple: 'Permite selecionar mais de um arquivo por vez.',
            progress:
              'Mapa de progresso de envio por arquivo (0-100) indexado pela identidade do File; omita para ocultar as barras de progresso.',
            required: 'Marca o campo como obrigatório.',
            optional:
              'Adiciona uma nota esmaecida “(opcional)” após o rótulo, a menos que required também esteja definido.',
            showConstraints:
              'Mostra os tipos de arquivo aceitos e os limites de tamanho e quantidade abaixo do controle; desative onde eles lotariam um posicionamento compacto.',
            showThumbnails:
              'Mostra uma pequena prévia de cada imagem na lista de arquivos, no lugar do ícone.',
            showFileList:
              'Mostra a lista de arquivos selecionados abaixo da área de soltar.',
            size: 'Tamanho visual do enviador.',
            variant:
              'Apresentação do enviador: uma área de arrastar e soltar, ou um botão compacto que abre o seletor de arquivos.',
            value:
              'Lista de arquivos atual, vinculável de forma bidirecional via [(value)].',
            fileRemoved:
              'Dispara quando um arquivo é removido pelo botão de remover de sua linha.',
            dragOverChanged:
              'Disparado quando um arraste entra ou sai da área de soltura, para um wrapper que controla o próprio estilo de arraste.',
            rejected:
              'Dispara quando um ou mais arquivos falham na validação, com o motivo de cada rejeição.',
            trackFile:
              'Retorna uma chave de rastreamento estável para um arquivo, usada internamente pela lista de arquivos.',
          },
          'form-field': {
            size: 'Tamanho visual do campo; o rótulo, o texto do controle, os espaçamentos e as mensagens escalam com ele.',
            errorMsg:
              'Mensagem de erro exibida abaixo do controle, substituindo a dica e marcando o campo como inválido.',
            hint: 'Texto auxiliar exibido abaixo do controle, oculto enquanto um erro é exibido.',
            id: 'id base para a vinculação do rótulo e da mensagem, gerado automaticamente quando omitido.',
            labelIcon: 'Componente de ícone opcional exibido antes do texto do rótulo.',
            label: 'Rótulo de texto renderizado acima do controle.',
            required: 'Marca o campo como obrigatório.',
            optional:
              'Adiciona uma nota esmaecida “(opcional)” após o rótulo, a menos que required também esteja definido.',
          },
          popover: {
            anchor:
              'Elemento hospedeiro ou ElementRef contra o qual o popover se posiciona.',
            ariaBusy:
              'Marca a superfície do popover como ocupada enquanto o conteúdo é atualizado, como uma lista aguardando resultados, encaminhado como aria-busy.',
            ariaLabel:
              'Rótulo acessível para a superfície do popover; forneça um quando o popover não contiver um título visível.',
            ariaLabelledby:
              'Id do elemento que rotula a superfície do popover, encaminhado como aria-labelledby.',
            clamp:
              'Limita o popover dentro da janela de visualização quando ele transbordaria.',
            closeOnEscape: 'Fecha o popover quando Escape é pressionado.',
            closeOnOutsideClick:
              'Fecha o popover quando o usuário clica fora tanto do popover quanto de sua âncora.',
            flip: 'Vira para o lado oposto quando o posicionamento solicitado transborda a janela de visualização.',
            matchAnchorWidth:
              'Define o min-width do popover para corresponder à largura da âncora.',
            maxWidth:
              'Largura máxima da superfície como comprimento CSS, ou anchor para limitá-la à largura do elemento âncora.',
            offset: 'Espaço em px entre a âncora e a superfície do popover.',
            open: 'Se o popover está atualmente aberto.',
            placement: 'Posição preferida do popover em relação à sua âncora.',
            anchorPoint:
              'Ponto da janela de visualização contra o qual posicionar em vez da âncora, como onde um menu de contexto foi solicitado; mantém seu deslocamento em relação à âncora enquanto a página rola.',
            contextMenu:
              'Faz o popover se comportar como um menu de contexto: recebe o foco ao ser exibido e o devolve ao fechar, e um clique na âncora ou um clique com o botão direito em qualquer lugar fora dele o fecha.',
            openRequested:
              'Dispara quando um gatilho como eaContextMenuTrigger pede para abrir o popover, com o ponto onde abri-lo; o pai deve refletir isso em [open] e [anchorPoint].',
            role: 'Papel ARIA aplicado à superfície do popover.',
            scrollBehavior:
              'Como o popover responde a eventos de rolagem e redimensionamento enquanto aberto: reposicionar, fechar ou ignorar.',
            surfaceId:
              'id do DOM para a superfície do popover, usado pelos elementos de gatilho via aria-controls.',
            trapFocus:
              'Mantém Tab e Shift+Tab circulando dentro da superfície enquanto aberto, para popovers no estilo de diálogo.',
            closeRequested:
              'Dispara quando o popover solicita ser fechado; o pai deve refletir isso em [open].',
          },
          'accordion-item': {
            icon: 'Componente de ícone exibido antes do rótulo no botão de cabeçalho do item, dimensionado com o item e oculto das tecnologias assistivas.',
            disabled: 'Desativa este item, impedindo que ele seja alternado.',
            id: 'id aplicado ao botão de cabeçalho e ao painel do item, gerado automaticamente quando omitido.',
            label:
              'Texto simples exibido no botão de cabeçalho. Para conteúdo mais rico, um elemento projetado com slot="label" ocupa o seu lugar, e o texto dele passa a nomear o botão.',
            value: 'Chave única que identifica este item dentro de seu accordion pai.',
          },
          breadcrumbs: {
            size: 'Tamanho visual da trilha de navegação.',
            ariaLabel:
              'Rótulo acessível para a navegação da trilha, recorrendo à tradução do idioma ativo quando omitido.',
            items:
              'Array de entradas da trilha; itens com um href são renderizados como links, outros como botões, e o último é não interativo.',
            separator: 'Estilo visual do separador renderizado entre os itens da trilha.',
            maxItems:
              'Número máximo de itens exibidos ao mesmo tempo na trilha; os primeiros níveis depois do primeiro item vão para um menu, e o primeiro e o último item sempre permanecem visíveis.',
            overflow:
              'O que faz uma trilha mais larga que o contêiner: menu move para um menu quantos dos primeiros níveis depois do primeiro item forem necessários e os traz de volta quando sobra espaço; scroll mantém todos os níveis e rola na horizontal.',
            clicked: 'Dispara quando uma trilha não desativada e não final é ativada.',
          },
          drawer: {
            animation:
              'Animação de deslize conforme a gaveta abre e fecha: none (instantânea), linear (velocidade constante) ou eased (curva de desaceleração suave).',
            ariaLabel:
              'Rótulo acessível para o painel da gaveta quando seu título não é descritivo o suficiente.',
            closeOnBackdrop: 'Fecha a gaveta quando o usuário clica no fundo.',
            closeOnEscape: 'Fecha a gaveta quando o usuário pressiona a tecla Escape.',
            id: 'id aplicado ao elemento de diálogo, gerado automaticamente quando omitido.',
            mode: 'Como a gaveta se relaciona com a página: overlay flutua sobre uma página escurecida e com foco confinado, enquanto push abre de forma não modal e reflui o conteúdo da página para o lado.',
            open: 'Se a gaveta está aberta, vinculável de forma bidirecional via [(open)].',
            position:
              'Borda da janela de visualização a partir da qual a gaveta desliza.',
            pushTarget:
              'Elemento cujo conteúdo é empurrado para o lado no modo push, como um seletor CSS ou referência de elemento; o padrão é o body do documento.',
            showClose: 'Mostra o botão de fechar no cabeçalho da gaveta.',
            size: 'Extensão do painel da gaveta ao longo de seu eixo principal: largura para gavetas laterais, altura para gavetas superiores e inferiores.',
            closed:
              'Dispara quando a gaveta fecha, seja pelo botão de fechar, pelo fundo ou por Escape.',
            opened: 'Dispara assim que a gaveta é exibida.',
          },
          'data-table': {
            remoteSort:
              'Deixa a ordenação para o app, para linhas que vêm de um servidor: as linhas ficam na ordem fornecida, e os cabeçalhos continuam mostrando e informando a ordenação. Busque as linhas em sorted.',
            resizable:
              'Permite redimensionar as colunas por uma alça em cada célula do cabeçalho: arrastando, clicando nela e depois onde a borda deve ficar, ou com as setas.',
            widths:
              'Larguras das colunas em px por key da coluna, com vinculação bidirecional via [(widths)]; vazio até o usuário redimensionar uma coluna pela primeira vez.',
            expanded:
              'Os valores de trackBy das linhas cujo template #rowDetail está visível, vinculável nos dois sentidos via [(expanded)].',
            expandOne:
              'Mantém o detalhe de uma linha aberto por vez; abrir outra fecha a anterior.',
            ariaLabelledby:
              'Ids dos elementos cujo texto nomeia o componente, como um título, usados no lugar de ariaLabel.',
            selectable:
              'Adiciona no início uma coluna de caixas de seleção para selecionar linhas, encabeçada por uma caixa que seleciona ou desmarca todas as linhas exibidas. Requer trackBy, cujos valores identificam a seleção.',
            selection:
              'Os valores de trackBy das linhas selecionadas, vinculável nos dois sentidos via [(selection)]. Linhas que saem de data, como as de outra página, continuam selecionadas.',
            rowLabel:
              'Nomeia uma linha no rótulo da sua caixa de seleção; por padrão, a primeira coluna da linha.',
            loading:
              'Mostra linhas de espaço reservado no lugar dos dados enquanto carregam e marca a tabela como ocupada para tecnologias assistivas.',
            loadingRowCount:
              'Número de linhas de espaço reservado exibidas durante o carregamento.',
            rowContextMenu:
              'Dispara quando o menu de contexto de uma linha de dados é solicitado por clique com o botão direito, toque longo ou Shift+F10, com a linha, seu elemento, um ponto para abrir um menu e o evento.',
            nowrap:
              'Mantém cada célula em uma única linha, de modo que uma janela estreita rola a tabela lateralmente em vez de quebrar o texto.',
            layout:
              'Dimensiona as colunas pelo conteúdo (auto) ou mantém cada uma na sua largura, seja qual for o conteúdo das células (fixed), para que a tabela mantenha o formato durante o carregamento e em telas estreitas.',
            rowHref:
              'Dá a cada linha um destino de link, presente como link real em cada célula para que o navegador o mostre e possa abri-lo, enquanto um clique simples continua emitindo rowActivate. Uma linha para a qual retorna null fica inerte, sem link, destaque ao passar o mouse, foco ou ativação.',
            sizingRows:
              'Linhas com o conteúdo mais largo de cada coluna, diagramadas mas nunca exibidas, para que as larguras das colunas não mudem entre páginas nem enquanto os dados carregam.',
            size: 'Tamanho visual da tabela; os preenchimentos de densidade e os ícones escalam com ele.',
            clickable:
              'Marca as linhas de dados como clicáveis: mostra um cursor de ponteiro e emite rowActivate ao clicar ou pressionar Enter/Espaço.',
            rowActivate:
              'Emite os dados da linha quando uma linha clicável é ativada por clique ou teclado.',
            navigable:
              'Transforma a tabela em uma grade navegável pelo teclado, com foco móvel e movimentação entre células pelas setas.',
            bordered: 'Renderiza uma borda ao redor de cada célula.',
            caption:
              'Legenda visível exibida acima da tabela; também a nomeia para a tecnologia assistiva.',
            columns:
              'Definições de coluna descrevendo a chave, o rótulo e a ordenação ou template opcionais de cada campo.',
            data: 'Array de objetos de linha a exibir na tabela.',
            density:
              'Predefinição de densidade vertical que controla o preenchimento das células de linha e cabeçalho.',
            hoverable: 'Destaca a linha sob o ponteiro ao passar o cursor.',
            noDataText:
              'Texto exibido no estado vazio, recorrendo à tradução do idioma ativo.',
            sort: 'Estado de ordenação atual (chave e direção da coluna), vinculável de forma bidirecional via [(sort)].',
            stickyHeader:
              'Fixa a linha de cabeçalho no topo da tabela quando o conteúdo rola.',
            striped: 'Aplica sombreamento de fundo alternado às linhas ímpares e pares.',
            trackBy:
              'Chave de propriedade de linha usada pela detecção de alterações do Angular para identificar linhas de forma eficiente.',
            sorted:
              'Dispara sempre que a coluna ou direção de ordenação muda por um clique no cabeçalho.',
          },
          'radio-group': {
            ariaLabel:
              'Rótulo acessível para o grupo quando nenhum rótulo visível é renderizado.',
            ariaLabelledby:
              'Ids dos elementos cujo texto nomeia o campo, como um rótulo fora do componente, repassados ao atributo nativo aria-labelledby.',
            disabled: 'Desativa todas as opções de rádio no grupo.',
            readonly:
              'Mantém o controle focável e anunciado enquanto bloqueia alterações, ao contrário de disabled.',
            errorMsg:
              'Mensagem de erro exibida abaixo do grupo, substituindo a dica e marcando o campo como inválido.',
            hint: 'Texto auxiliar exibido abaixo do grupo, oculto enquanto um erro é exibido.',
            id: 'id aplicado ao elemento do grupo e ao for do seu rótulo, gerado automaticamente quando omitido.',
            labelIcon: 'Componente de ícone opcional exibido antes do texto do rótulo.',
            label: 'Rótulo de texto renderizado acima do grupo.',
            name: 'Atributo name compartilhado aplicado a todos os inputs de rádio no grupo, gerado automaticamente quando omitido.',
            orientation: 'Direção de layout das opções de rádio dentro do grupo.',
            required: 'Marca o grupo como obrigatório.',
            optional:
              'Adiciona uma nota esmaecida “(opcional)” após o rótulo, a menos que required também esteja definido.',
            size: 'Tamanho visual aplicado a todas as opções de rádio no grupo.',
            value:
              'Valor selecionado atualmente, vinculável de forma bidirecional via [(value)].',
            changed: 'Dispara com o novo valor quando o usuário seleciona uma opção.',
            select: 'Seleciona programaticamente a opção com o valor dado.',
          },
          segmented: {
            ariaLabel:
              'Rótulo acessível para o controle quando nenhum rótulo visível é renderizado.',
            ariaLabelledby:
              'Ids dos elementos cujo texto nomeia o campo, como um rótulo fora do componente, repassados ao atributo nativo aria-labelledby.',
            disabled: 'Desativa o controle segmentado.',
            readonly:
              'Mantém o controle focável e anunciado enquanto bloqueia alterações, ao contrário de disabled.',
            errorMsg:
              'Mensagem de erro exibida abaixo do campo, substituindo a dica e marcando o campo como inválido.',
            fullWidth: 'Estica o controle para preencher a largura de seu contêiner.',
            hint: 'Texto auxiliar exibido abaixo do campo, oculto enquanto um erro é exibido.',
            id: 'id aplicado ao controle e ao for do rótulo, gerado automaticamente quando omitido.',
            labelIcon: 'Componente de ícone opcional exibido antes do texto do rótulo.',
            label: 'Rótulo de texto renderizado acima do controle.',
            options:
              'Array de opções renderizadas como botões de alternância dentro do controle.',
            required: 'Marca o campo como obrigatório.',
            optional:
              'Adiciona uma nota esmaecida “(opcional)” após o rótulo, a menos que required também esteja definido.',
            size: 'Tamanho visual do controle segmentado.',
            value:
              'Valor da opção selecionada atualmente, vinculável de forma bidirecional via [(value)].',
            changed:
              'Dispara com o novo valor quando o usuário seleciona uma opção diferente.',
            select: 'Seleciona programaticamente a opção dada.',
          },
          tree: {
            loadChildren:
              'Disparado quando um nó com hasChildren, mas ainda sem children, é expandido, para que o app os busque.',
            multiple:
              'Permite selecionar vários nós de uma vez, da forma definida por selectionStyle.',
            selectionStyle:
              'Como se seleciona em uma árvore multiple: checkbox dá a cada nó uma caixa de seleção, e um ramo representa tudo dentro dele; highlight seleciona linhas como um gerenciador de arquivos, com Ctrl, Cmd e Shift.',
            selectedIds:
              'Ids dos nós marcados de uma árvore multiple, com vinculação bidirecional via [(selectedIds)].',
            ariaLabel: 'Rótulo acessível para o widget de árvore.',
            ariaLabelledby:
              'Ids dos elementos cujo texto nomeia o campo, como um rótulo fora do componente, repassados ao atributo nativo aria-labelledby.',
            disabled: 'Desativa todos os nós da árvore.',
            errorMsg:
              'Mensagem de erro exibida abaixo do campo, substituindo a dica e marcando o campo como inválido.',
            expandedIds:
              'Ids dos nós de ramificação atualmente expandidos, vinculável de forma bidirecional via [(expandedIds)].',
            hint: 'Texto auxiliar exibido abaixo do campo, oculto enquanto um erro é exibido.',
            id: 'id aplicado ao controle e ao for do rótulo, gerado automaticamente quando omitido.',
            label: 'Rótulo de texto renderizado acima do controle.',
            labelIcon: 'Componente de ícone opcional exibido antes do texto do rótulo.',
            nodes: 'Array de objetos de dados de nó de árvore que define a hierarquia.',
            optional:
              'Adiciona uma nota esmaecida “(opcional)” após o rótulo, a menos que required também esteja definido.',
            readonly:
              'Mantém o controle focável e anunciado enquanto bloqueia alterações, ao contrário de disabled.',
            required: 'Marca o campo como obrigatório.',
            selectedId:
              'Id do nó atualmente selecionado, vinculável de forma bidirecional via [(selectedId)].',
            size: 'Tamanho visual da árvore, escalando o texto e o espaçamento proporcionalmente.',
            nodeClick: 'Dispara com os dados do nó quando o usuário seleciona um nó.',
          },
          step: {
            completed: 'Marca a etapa como concluída, atualizando seu indicador visual.',
            disabled: 'Impede que a etapa seja ativada.',
            errorMsg:
              'Mensagem que diz o que precisa ser corrigido na etapa, exibida abaixo do rótulo e anunciada; enquanto definida, a etapa mostra um ícone de erro.',
            id: 'id aplicado ao painel da etapa e à sua aba, gerado automaticamente quando omitido.',
            label: 'Rótulo de texto exibido no indicador da etapa.',
            optional:
              'Marca a etapa como opcional, exibida como uma dica abaixo do rótulo da etapa.',
          },
          stepper: {
            activeStep:
              'Índice baseado em zero da etapa atualmente ativa, vinculável de forma bidirecional via [(activeStep)].',
            disabled: 'Desativa todo o stepper e toda a navegação entre etapas.',
            id: 'id aplicado ao elemento hospedeiro do stepper, gerado automaticamente quando omitido.',
            linear:
              'Exige que cada etapa não opcional seja marcada como concluída antes que o usuário possa avançar.',
            orientation:
              'Eixo em que as etapas são dispostas; empilhe-as verticalmente onde uma linha não couber.',
            size: 'Tamanho visual do stepper, escalando os indicadores de etapa e os rótulos em conjunto.',
            changed:
              'Dispara com o novo índice de etapa ativa quando o usuário navega para uma etapa diferente.',
            canNavigateTo:
              'Retorna se a etapa no índice dado é alcançável a partir do estado atual.',
            indexOf:
              'Retorna o índice da etapa dada, ou -1 se ela não estiver registrada.',
            selectStep: 'Ativa a etapa no índice dado se ela for alcançável.',
          },
          'transfer-list': {
            ariaLabelledby:
              'Ids dos elementos cujo texto nomeia o campo, como um rótulo fora do componente, repassados ao atributo nativo aria-labelledby.',
            disabled:
              'Desativa toda a lista de transferência e todos os controles de movimentação.',
            errorMsg:
              'Mensagem de erro exibida abaixo do campo, substituindo a dica e marcando o campo como inválido.',
            headingLevel:
              'Nível de título usado para os títulos dos dois painéis de modo que se encaixem no esquema do documento ao redor.',
            hint: 'Texto auxiliar exibido abaixo do campo, oculto enquanto um erro é exibido.',
            id: 'id aplicado ao controle e ao for do rótulo, gerado automaticamente quando omitido.',
            items:
              'Conjunto completo de itens disponíveis em ambos os painéis, identificados por id.',
            label: 'Rótulo de texto renderizado acima do controle.',
            labelIcon: 'Componente de ícone opcional exibido antes do texto do rótulo.',
            optional:
              'Adiciona uma nota esmaecida “(opcional)” após o rótulo, a menos que required também esteja definido.',
            readonly:
              'Mantém o controle focável e anunciado enquanto bloqueia alterações, ao contrário de disabled.',
            required: 'Marca o campo como obrigatório.',
            selectedIds:
              'Ids dos itens atualmente no lado de destino (direito), vinculável de forma bidirecional via [(selectedIds)].',
            size: 'Tamanho visual da lista de transferência.',
            sourceLabel:
              'Título renderizado acima do painel de origem (esquerdo), recorrendo ao padrão do idioma ativo.',
            targetLabel:
              'Título renderizado acima do painel de destino (direito), recorrendo ao padrão do idioma ativo.',
          },
          'virtual-list': {
            itemHeight:
              'Altura de cada linha em pixels ou, com variableHeight, uma típica para linhas ainda não vistas.',
            variableHeight:
              'Permite que cada linha tenha a altura do seu conteúdo; as linhas são medidas ao aparecer.',
            items:
              'Array completo de itens de dados a renderizar; apenas a fatia visível é montada a cada momento.',
            overscan:
              'Número de linhas extras renderizadas acima e abaixo da janela visível para reduzir bordas em branco durante a rolagem rápida.',
            viewportHeight: 'Altura em pixels da janela de visualização que rola.',
            scrollIndexChange:
              'Dispara com o índice da primeira linha visível no topo da janela de visualização sempre que o usuário rola.',
            scrollToIndex:
              'Rola a janela de visualização para que a linha no índice dado apareça no topo, limitada aos limites da lista.',
          },
          'field-label': {
            forId:
              'id do controle associado; renderiza um <label for> quando definido, caso contrário um <span>.',
            help: 'Ajuda exibida por um botão de informação ao lado do rótulo e anunciada ao ser exibida, como texto simples ou template.',
            icon: 'Componente de ícone opcional exibido antes do texto do rótulo.',
            labelId:
              'id aplicado ao elemento de rótulo renderizado para que os controles possam referenciá-lo via aria-labelledby.',
            required: 'Mostra um indicador de obrigatório no rótulo.',
            optional:
              'Adiciona uma nota esmaecida “(opcional)” após o rótulo, a menos que required também esteja definido.',
            text: 'Texto do rótulo renderizado dentro do elemento de rótulo.',
          },
          'field-messages': {
            error:
              'Mensagem de erro a exibir; quando definida, a dica é ocultada e a mensagem é anunciada como um alerta.',
            hint: 'Texto auxiliar exibido abaixo do campo quando não há erro presente.',
            id: 'id base usado para derivar os ids aria dos elementos de erro e dica.',
          },
          dialog: {
            closeRequested:
              'Emitido com manualClose a cada pedido de fechamento, sem fechar o diálogo.',
            manualClose:
              'Informa cada fechamento por closeRequested e mantém o diálogo aberto até open virar false.',
            modal:
              'Mostra o diálogo como modal com pano de fundo; com false ele flutua de forma não modal e a página atrás continua rolável e interativa.',
            closeDisabled:
              'Desativa o botão de fechar interno, por exemplo enquanto um salvamento está em andamento.',
            ariaLabel:
              'Rótulo acessível para o diálogo quando seu slot de cabeçalho não contém um título visível.',
            closeOnBackdrop:
              'Fecha o diálogo quando o usuário clica na área de fundo fora do painel.',
            closeOnEscape: 'Fecha o diálogo quando o usuário pressiona Escape.',
            id: 'id aplicado ao elemento de diálogo nativo, gerado automaticamente quando omitido.',
            open: 'Se o diálogo é exibido, vinculável de forma bidirecional via [(open)].',
            showClose: 'Mostra o botão de fechar no cabeçalho do diálogo.',
            width: 'Predefinição de largura para o painel do diálogo.',
            closed:
              'Dispara quando o diálogo fecha, independentemente de ter sido fechado pelo usuário ou programaticamente.',
            opened: 'Dispara assim que o diálogo é exibido via showModal().',
            'DialogService.open':
              'Renderiza um componente como diálogo e retorna seu DialogRef, cujo result é resolvido com o valor com que o diálogo fecha, ou com undefined quando ele é dispensado. Aceita valores de entrada e um injector.',
            'DialogService.confirm':
              'Faz uma pergunta de sim ou não em um diálogo pronto e é resolvido com true quando ela é confirmada, ou com false quando é cancelada ou dispensada. Aceita um título, uma mensagem, textos dos botões, uma variante danger e uma largura.',
            'DialogService.closeAll':
              'Fecha todos os diálogos do sinal dialogs, do mais recente ao mais antigo, resolvendo cada result com undefined.',
          },

          'toggle-chip': {
            ariaDescribedby:
              'Id de um elemento que descreve o que o chip ativa, anunciado junto com seu nome.',
            ariaLabel:
              'Rótulo acessível para um chip cujo conteúdo não tem texto visível.',
            changed: 'Dispara com o novo estado sempre que o usuário alterna o chip.',
            disabled: 'Desativa o chip e bloqueia a alternância.',
            icon: 'Componente de ícone opcional exibido antes do texto do rótulo.',
            selected:
              'Se o chip está ativado, vinculável de forma bidirecional via [(selected)].',
            size: 'Tamanho visual do chip.',
          },
        },
        direction: 'Direção',
        knobDefaults: {
          'table-of-contents': {
            heading: 'Nesta página',
          },
          'sortable-list': {
            label: 'Plano do dia',
            hint: 'Coloque o mais importante primeiro.',
          },
          'tag-input': {
            label: 'Ingredientes',
            placeholder: 'Digite um e pressione Enter',
            hint: 'Separe vários com vírgulas.',
          },
          lightbox: {
            ariaLabel: 'Fotos de viagem',
          },
          calendar: {
            label: 'Eventos da comunidade',
          },
          carousel: {
            ariaLabel: 'Caminhadas de fim de semana',
          },
          autocomplete: {
            label: 'Raça do cão',
            placeholder: 'Comece a digitar…',
            firstGroupLabel: 'Usados recentemente',
            secondGroupLabel: 'Todo o restante',
          },
          'avatar-group': {
            ariaLabel: 'Membros da equipe',
          },
          avatar: {
            alt: 'Avatar do usuário',
          },
          button: {
            label: 'Aperte aqui',
          },
          card: {
            headerText: 'Título do Cartão',
            bodyText:
              'Este é o conteúdo do corpo do cartão. Ele pode conter qualquer texto ou elemento.',
            footerText: 'Rodapé',
          },
          checkbox: {
            label: 'Aceitar termos e condições',
          },
          'code-input': {
            label: 'Código de verificação',
          },
          'color-picker': {
            label: 'Cor',
            placeholder: 'Escolha uma cor…',
          },
          'command-palette': {
            placeholder: 'Digite um comando ou pesquise…',
            emptyMessage: 'Nenhum comando correspondente',
          },
          'date-picker': {
            label: 'Data do compromisso',
          },
          'date-time-picker': {
            label: 'Ensaio',
            placeholder: 'Selecione a data e o horário…',
          },
          divider: {
            label: 'OU',
          },
          dropdown: {
            label: 'Fruta',
            placeholder: 'Selecione uma fruta…',
            firstGroupLabel: 'Usados recentemente',
            secondGroupLabel: 'Todo o restante',
          },
          'empty-state': {
            title: 'Nenhum item ainda',
            description: 'Comece criando seu primeiro item.',
          },
          'file-uploader': {
            label: 'Anexos',
          },
          'form-field': {
            label: 'Endereço de e-mail',
            hint: 'Usamos apenas para entrar em contato com você',
          },
          input: {
            label: 'Rótulo',
            placeholder: 'Digite o texto…',
          },
          menu: {
            ariaLabel: 'Menu de ações',
          },
          'multi-select': {
            label: 'Frutas',
            placeholder: 'Selecione…',
            firstGroupLabel: 'Usados recentemente',
            secondGroupLabel: 'Todo o restante',
          },
          'number-input': {
            label: 'Valor',
          },
          'progress-bar': {
            label: 'Enviando arquivos',
          },
          radio: {
            label: 'Fruta',
          },
          'range-slider': {
            label: 'Faixa de preço',
          },
          rating: {
            label: 'Avalie sua experiência',
          },
          segmented: {
            label: 'Visualizar',
          },
          slider: {
            label: 'Volume',
          },
          spinner: {
            label: 'Carregando',
          },
          stat: {
            label: 'Passos hoje',
            caption: 'em relação a ontem',
          },
          switch: {
            label: 'Alterne aqui',
          },
          tag: {
            removeLabel: 'Remover tag',
          },
          textarea: {
            label: 'Mensagem',
            placeholder: 'Digite sua mensagem…',
          },
          'time-picker': {
            label: 'Hora',
            placeholder: 'Selecione a hora…',
          },
          'toggle-chip': { label: 'Modo escuro' },
          tooltip: {
            eaTooltip: 'As dicas adicionam contexto ao passar o cursor ou focar',
          },
          'transfer-list': {
            label: 'Funções',
          },
          tree: {
            label: 'Árvore de arquivos',
          },
        },
      },
      sharedOptions: {
        fruitOptions: [
          { value: 'apple', label: 'Maçã' },
          { value: 'banana', label: 'Banana' },
          { value: 'cherry', label: 'Cereja' },
          { value: 'date', label: 'Tâmara' },
        ],
        appleDescription: 'Crocante e doce',
        bananaDescription: 'Macia e madura',
        viewOptions: [
          { value: 'day', label: 'Dia' },
          { value: 'week', label: 'Semana' },
          { value: 'month', label: 'Mês' },
        ],
        themeOptions: [
          { value: 'light', label: 'Claro' },
          { value: 'dark', label: 'Escuro' },
        ],
        monthOptions: [
          { value: 'jan', label: 'Janeiro' },
          { value: 'feb', label: 'Fevereiro' },
          { value: 'mar', label: 'Março' },
          { value: 'apr', label: 'Abril' },
          { value: 'may', label: 'Maio' },
          { value: 'jun', label: 'Junho' },
          { value: 'jul', label: 'Julho' },
          { value: 'aug', label: 'Agosto' },
          { value: 'sep', label: 'Setembro' },
          { value: 'oct', label: 'Outubro' },
          { value: 'nov', label: 'Novembro' },
          { value: 'dec', label: 'Dezembro' },
        ],
        breadcrumbHome: 'Início',
        breadcrumbProducts: 'Produtos',
        breadcrumbElectronics: 'Eletrônicos',
        breadcrumbComputers: 'Computadores',
        breadcrumbLaptops: 'Notebooks',
        breadcrumbMacBookPro: 'MacBook Pro',
        breadcrumbDashboard: 'Painel',
        breadcrumbSettings: 'Configurações',
        typedPlaceholderHints: [
          'Conte-nos sobre o seu projeto…',
          'Com o que podemos ajudar?',
          'Compartilhe o link de um design que você curte…',
        ],
      },
    },
  },
};
