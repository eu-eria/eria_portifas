/* =============================================================================
   CONTENT.JS — TODO O TEXTO, PROJETOS E LINKS DO PORTFÓLIO
   -----------------------------------------------------------------------------
   COMO EDITAR
   1. Cada texto existe em português (pt) e inglês (en). Edite os dois.
   2. Trechos entre {{ ✎ ... }} marcam onde você pode acrescentar algo.
      Com SHOW_EDIT_HINTS = true eles aparecem destacados em azul no site.
      Substitua pelo seu texto (apague as chaves junto).
      Com SHOW_EDIT_HINTS = false, os marcadores que sobrarem somem do site.
   3. Dentro dos textos pode usar <em>itálico</em>, <strong>negrito</strong> e <br>.
   4. Imagens: coloque em assets/img/ e escreva o caminho no campo "image"
      (ex.: 'assets/img/projetos/nexo-capa.jpg'). Campo vazio = arte provisória.
   ============================================================================= */

window.SITE = {
  SHOW_EDIT_HINTS: true,          // ✎ mude para false antes de publicar a versão final
  defaultLang: 'pt',
  autoDetectLang: true,           // visitante com navegador em inglês abre em EN
  name: 'Éria Alencar',
  email: 'seu@email.com',         // ✎ seu e-mail real
  timezone: 'America/Sao_Paulo',
  cityShort: 'SP',
  cvUrl: '',                      // ✎ ex.: 'assets/cv-eria-alencar.pdf'

  // ✎ Fotos das polaroids da aba Sobre (vazio = ilustração provisória)
  aboutPhotos: ['', '', '', ''],  // ex.: 'assets/img/sobre/foto-01.jpg'

  // ✎ Redes: troque '#' pelos links reais. Com '#', o link fica só de enfeite.
  socials: [
    { label: 'Instagram', handle: '@seu-usuario',    url: '#' },
    { label: 'Behance',   handle: '/seu-usuario',    url: '#' },
    { label: 'LinkedIn',  handle: '/in/seu-usuario', url: '#' },
    { label: 'Dribbble',  handle: '/seu-usuario',    url: '#' },
    { label: 'GitHub',    handle: '/eu-eria',       url: 'https://github.com/eu-eria' },
    { label: 'Read.cv',   handle: '/seu-usuario',    url: '#' }
  ]
};

/* -----------------------------------------------------------------------------
   PROJETOS — os 3 com featured: true aparecem em destaque no Início.
   category: 'product' (Produto Digital) | 'brand' (Identidade) | 'web' (Web & Motion)
   ----------------------------------------------------------------------------- */
const Q_PT = '{{✎ Depoimento curto do cliente: "frase", Nome — cargo.}}';
const Q_EN = '{{✎ Short client quote: "sentence", Name — role.}}';

window.PROJECTS = [
  {
    slug: 'nexo-finance', featured: true, year: '2026', category: 'product',
    image: '',   // ✎ capa
    gallery: [], // ✎ imagens do processo: ['assets/img/projetos/nexo-01.jpg', ...]
    link: '',    // ✎ link do projeto no ar (opcional)
    palette: ['#161514', '#D94E34', '#FAF8F3', '#4A5D4E'],
    pt: {
      name: 'Nexo Finance', tagline: 'Banco digital para criadores',
      client: 'Nexo Tecnologia S.A.', role: 'Lead Product Designer & Motion UI',
      deliverables: ['App iOS & Android', 'Design system (180 componentes)', 'Protótipos interativos'],
      summary: 'Redesenho completo da experiência bancária mobile: gestão de receitas autorais, divisão automática de impostos e gráficos táteis.',
      challenge: 'Profissionais independentes achavam os aplicativos financeiros tradicionais intimidadores e cheios de jargão contábil, o que causava abandono no fluxo de planejamento mensal.',
      solution: 'Trocamos tabelas densas por cartões modulares de fluxo de caixa, com feedback elástico imediato e uma paleta calorosa que reduz a ansiedade financeira. {{✎ Conte uma decisão de design específica e por que ela funcionou.}}',
      results: ['+42% de retenção no 3º mês de uso', 'Nota 4,9 na App Store com 18 mil avaliações', 'Tempo de emissão de cobrança 60% menor'],
      testimonial: Q_PT
    },
    en: {
      name: 'Nexo Finance', tagline: 'A digital bank for creators',
      client: 'Nexo Tecnologia S.A.', role: 'Lead Product Designer & Motion UI',
      deliverables: ['iOS & Android app', 'Design system (180 components)', 'Interactive prototypes'],
      summary: 'A full redesign of the mobile banking experience: creator income management, automatic tax splitting and tactile charts.',
      challenge: 'Independent professionals found traditional finance apps intimidating and full of accounting jargon, which led to drop-off in the monthly planning flow.',
      solution: 'We replaced dense tables with modular cash-flow cards, instant elastic feedback and a warm palette that eases financial anxiety. {{✎ Describe one specific design decision and why it worked.}}',
      results: ['+42% retention by month 3', '4.9 App Store rating from 18k reviews', 'Invoice creation time cut by 60%'],
      testimonial: Q_EN
    }
  },
  {
    slug: 'editora-bruma', featured: true, year: '2025', category: 'brand',
    image: '', gallery: [], link: '',
    palette: ['#F5F2EB', '#D94E34', '#161514', '#D49B35'],
    pt: {
      name: 'Editora Bruma', tagline: 'Acervo literário & loja',
      client: 'Bruma Publicações Independentes', role: 'Direção de arte, identidade & e-commerce',
      deliverables: ['Identidade tipográfica', 'Sistema de capas', 'Loja digital'],
      summary: 'Sistema gráfico colecionável para coleções de poesia latino-americana e uma livraria virtual inspirada em fichas de biblioteca.',
      challenge: 'Criar uma assinatura visual forte para que os livros fossem reconhecidos de longe nas livrarias, mantendo o custo de impressão baixo, em duas cores.',
      solution: 'Desenvolvemos um grid suíço flexível com cintas numeradas em papel colorido e um e-commerce onde o leitor folheia as primeiras páginas com som e textura.',
      results: ['1ª tiragem esgotada em 3 semanas', '+115% em assinaturas do clube do livro', 'Finalista no Prêmio Jabuti — capa'],
      testimonial: Q_PT
    },
    en: {
      name: 'Editora Bruma', tagline: 'Literary archive & bookstore',
      client: 'Bruma Independent Publishing', role: 'Art direction, identity & e-commerce',
      deliverables: ['Typographic identity', 'Cover system', 'Online store'],
      summary: 'A collectible graphic system for Latin American poetry series, plus an online bookstore inspired by library index cards.',
      challenge: 'Build a visual signature strong enough for the books to be recognised from across a bookstore, while keeping two-colour printing costs low.',
      solution: 'We developed a flexible Swiss grid with numbered coloured paper bands, and an e-commerce site where readers leaf through the first pages with sound and texture.',
      results: ['First print run sold out in 3 weeks', '+115% book club subscriptions', 'Jabuti Award finalist — cover design'],
      testimonial: Q_EN
    }
  },
  {
    slug: 'festival-pulso', featured: true, year: '2025', category: 'web',
    image: '', gallery: [], link: '',
    palette: ['#111110', '#D49B35', '#D94E34', '#F5F2EB'],
    pt: {
      name: 'Festival Pulso', tagline: 'Identidade cinética & web',
      client: 'Centro Cultural Pulso SP', role: 'Diretor de motion & web criativo',
      deliverables: ['Site interativo', 'Motion para telões de LED', 'Gerador de credenciais'],
      summary: 'Identidade viva que reage às frequências sonoras dos artistas convidados, com uma programação digital interativa.',
      challenge: 'Unir música instrumental, arte generativa e debates urbanos sob um único guarda-chuva visual dinâmico, que a equipe interna conseguisse operar sozinha.',
      solution: 'Construímos uma ferramenta web interna em que os produtores exportavam vídeos e pôsteres alimentados por áudio em segundos.',
      results: ['48 mil visitantes únicos na semana do evento', 'Site of the Day — Awwwards', '+300 peças geradas automaticamente'],
      testimonial: Q_PT
    },
    en: {
      name: 'Festival Pulso', tagline: 'Kinetic identity & web',
      client: 'Pulso Cultural Center, São Paulo', role: 'Motion director & creative web',
      deliverables: ['Interactive website', 'LED screen motion', 'Badge generator'],
      summary: 'A living identity that reacts to the sound frequencies of each guest artist, paired with an interactive digital programme.',
      challenge: 'Bring instrumental music, generative art and urban talks under one dynamic visual umbrella that the in-house team could run on their own.',
      solution: 'We built an internal web tool where producers exported audio-driven videos and posters in seconds.',
      results: ['48k unique visitors during festival week', 'Awwwards Site of the Day', '300+ assets generated automatically'],
      testimonial: Q_EN
    }
  },
  {
    slug: 'kora-sound', featured: false, year: '2024', category: 'product',
    image: '', gallery: [], link: '',
    palette: ['#EBE6DB', '#161514', '#D94E34', '#4A5D4E'],
    pt: {
      name: 'Kora Sound', tagline: 'Sintetizador modular virtual',
      client: 'Kora Audio Berlim / SP', role: 'UI tátil & micro-interações',
      deliverables: ['Interface de plugin VST', 'Knobs vetoriais', 'Landing page'],
      summary: 'Interface inspirada nos equipamentos analógicos Braun dos anos 60 para um sintetizador de modelagem física.',
      challenge: 'Músicos reclamavam de plugins poluídos, com menus escondidos ou esqueumorfismo exagerado e ilegível.',
      solution: 'Desenhamos controles vetoriais planos com iluminação sutil de estado, cabos modulares magnéticos e visualização clara de envelope.',
      results: ['12 mil licenças vendidas no lançamento', 'Elogiado pela revista Sound On Sound', 'Zero tickets de suporte sobre usabilidade'],
      testimonial: Q_PT
    },
    en: {
      name: 'Kora Sound', tagline: 'Virtual modular synthesizer',
      client: 'Kora Audio Berlin / SP', role: 'Tactile UI & micro-interactions',
      deliverables: ['VST plugin interface', 'Vector knobs', 'Landing page'],
      summary: 'An interface inspired by 1960s Braun hardware for a physical-modelling synthesizer.',
      challenge: 'Musicians complained about cluttered plugins with hidden menus or overdone, unreadable skeuomorphism.',
      solution: 'We designed flat vector controls with subtle state lighting, magnetic patch cables and a clear envelope view.',
      results: ['12k licences sold at launch', 'Praised by Sound On Sound magazine', 'Zero usability support tickets'],
      testimonial: Q_EN
    }
  },
  {
    slug: 'vertice-arquitetura', featured: false, year: '2024', category: 'web',
    image: '', gallery: [], link: '',
    palette: ['#FAF8F3', '#161514', '#4A5D4E', '#A8A298'],
    pt: {
      name: 'Vértice', tagline: 'Estúdio de arquitetura contemporânea',
      client: 'Vértice Arquitetos Associados', role: 'Direção digital, web design & transições',
      deliverables: ['Site portfólio', 'Monografia impressa', 'Sinalização'],
      summary: 'Monografia digital minimalista com navegação espacial em planta baixa e transições silenciosas.',
      challenge: 'Deixar as fotografias de grande formato brilharem sem abrir mão das plantas técnicas e dos croquis.',
      solution: 'Um alternador instantâneo entre "Modo Luz" (fotografia) e "Modo Traço" (desenho técnico), com zoom suave.',
      results: ['+240% no tempo médio de sessão', '3 novos projetos institucionais captados pelo site'],
      testimonial: Q_PT
    },
    en: {
      name: 'Vértice', tagline: 'Contemporary architecture studio',
      client: 'Vértice Arquitetos Associados', role: 'Digital direction, web design & transitions',
      deliverables: ['Portfolio website', 'Printed monograph', 'Signage'],
      summary: 'A minimal digital monograph with floor-plan spatial navigation and quiet transitions.',
      challenge: 'Let large-format photography shine without giving up technical drawings and sketches.',
      solution: 'An instant toggle between "Light Mode" (photography) and "Line Mode" (technical drawing), with smooth zoom.',
      results: ['+240% average session time', '3 new institutional projects won through the site'],
      testimonial: Q_EN
    }
  },
  {
    slug: 'semente-botanica', featured: false, year: '2023', category: 'brand',
    image: '', gallery: [], link: '',
    palette: ['#4A5D4E', '#F5F2EB', '#D49B35', '#161514'],
    pt: {
      name: 'Semente Botânica', tagline: 'Apotecário natural',
      client: 'Semente Biocosméticos da Amazônia', role: 'Branding, embalagens & ilustração',
      deliverables: ['Identidade visual', '14 embalagens refil', 'Direção fotográfica'],
      summary: 'Marca sensorial que celebra bioativos brasileiros, com frascos de vidro âmbar reutilizáveis e rótulos tipográficos.',
      challenge: 'Posicionar uma marca sustentável brasileira no mercado premium internacional sem recorrer a estereótipos folclóricos.',
      solution: 'Criamos um herbário geométrico moderno com papéis texturizados de bagaço de cana e tipografia serifada clássica.',
      results: ['42 pontos de venda em Lisboa e SP', 'Brasil Design Award — embalagem'],
      testimonial: Q_PT
    },
    en: {
      name: 'Semente Botânica', tagline: 'Natural apothecary',
      client: 'Semente Amazon Biocosmetics', role: 'Branding, packaging & illustration',
      deliverables: ['Visual identity', '14 refill packs', 'Photo direction'],
      summary: 'A sensory brand celebrating Brazilian bioactives, with reusable amber glass bottles and typographic labels.',
      challenge: 'Position a sustainable Brazilian brand in the international premium market without falling back on folkloric clichés.',
      solution: 'We created a modern geometric herbarium with textured sugarcane-bagasse papers and classic serif typography.',
      results: ['42 points of sale in Lisbon and São Paulo', 'Brasil Design Award — packaging'],
      testimonial: Q_EN
    }
  }
];

/* -----------------------------------------------------------------------------
   TEXTOS DA INTERFACE (PT e EN)
   ----------------------------------------------------------------------------- */
window.STRINGS = {
  pt: {
    meta: { title: 'Éria Alencar — Designer Multidisciplinar', curtain: 'Navegando', curtainCase: 'Estudo de caso' },
    nav: { label: 'Navegação principal', inicio: 'Início', trabalhos: 'Trabalhos', laboratorio: 'Laboratório', labShort: 'Lab', sobre: 'Sobre', contato: 'Contato', case: 'Estudo de caso' },
    header: { status: 'Agenda aberta — Q1/Q2 2027', langLabel: 'Idioma' },
    cursor: { view: 'Ver case', open: 'Abrir ↗', copy: 'Copiar', drag: 'Arrastar', play: 'Brincar', next: 'Próxima', send: 'Enviar ✦', top: 'Topo', spin: 'Girar ✦', filter: 'Filtrar', pull: 'Puxar', tilt: 'Inclinar', seed: 'Nova semente', expand: 'Expandir', back: 'Voltar' },

    hero: {
      l1: 'Projetando sistemas',
      l2: 'com <em>calor humano</em>',
      l3: '&amp; interfaces em <em>movimento.</em>',
      tags: 'Visual · Produto · Motion',
      lead: 'Olá! Sou <strong>Éria Alencar</strong>, designer multidisciplinar baseada em São Paulo. Há 7 anos trabalho entre direção de arte editorial, produtos digitais e código criativo, para marcas que valorizam acabamento artesanal. {{✎ Uma frase sobre o tipo de projeto ou cliente que você mais quer atrair agora.}}',
      cta: 'Ver trabalhos', cta2: 'Iniciar um projeto', spinLabel: 'Animar o fundo'
    },

    home: {
      featKicker: 'Trabalhos em destaque',
      featTitle: 'Projetos <em>selecionados</em>',
      featDesc: 'Três projetos recentes que unem estratégia de produto, identidade visual e direção de motion.',
      viewCase: 'Ver estudo de caso',
      viewAll: 'Ver todos os trabalhos',
      servKicker: 'Especialidades',
      servTitle: 'Como ajudo times e fundadores a <em>destacar</em> suas ideias.',
      servDesc: 'Passe o cursor ou clique em cada frente para ver os entregáveis. {{✎ Oferece algo que não está aqui (consultoria, workshops, mentoria)? Acrescente em "disciplines".}}',
      portalsLabel: 'Continue explorando',
      portalLabTag: '03 — Projetos pessoais', portalLabMeta: '4 experimentos ↗',
      portalLabTitle: 'Laboratório &amp; <em>estudos à parte</em>',
      portalLabDesc: 'Experimentos de código criativo, física de interface, tipografia cinética e pôsteres 3D — sem briefing comercial.',
      portalAboutTag: '04 — Bastidores & bio', portalAboutMeta: 'Mesa interativa ↗',
      portalAboutTitle: 'Sobre mim &amp; <em>colecionáveis</em>',
      portalAboutDesc: 'Trajetória, princípios de ofício, o que estou ouvindo agora e uma mesa de referências para bagunçar.'
    },

    disciplines: [
      { title: 'Direção de Arte & Conceito', desc: 'Construção de universos visuais coesos e memoráveis, guiando fotografia, ilustração, 3D e tom editorial desde o primeiro rascunho.', tags: ['Key visuals', 'Campanhas de lançamento', 'Guias de estilo'] },
      { title: 'Design Digital & Produto (UI/UX)', desc: 'Interfaces web e mobile com clareza arquitetônica, micro-interações táteis e sistemas escaláveis em Figma.', tags: ['Design systems', 'Sites criativos', 'Apps SaaS & fintech'] },
      { title: 'Identidade Visual & Branding', desc: 'Sistemas tipográficos proprietários, símbolos marcantes, paletas táteis e embalagens que contam histórias reais.', tags: ['Rebranding', 'Tipografia custom', 'Embalagens & impresso'] },
      { title: 'Motion Design & Código Criativo', desc: 'Comportamento cinético de marca, transições coreografadas, protótipos em HTML5 Canvas e animações vetoriais interativas.', tags: ['Motion branding', 'Rive / Lottie', 'Experimentos web'] }
    ],

    work: {
      kicker: '02 — Arquivo de projetos',
      title: 'Trabalhos <em>selecionados</em>',
      desc: 'Produto digital, sistemas de identidade e direção de movimento entregues entre 2023 e 2026. {{✎ Tem projetos sob NDA? Diga que podem ser apresentados mediante pedido.}}',
      all: 'Todos', grid: 'Grade', list: 'Lista', open: 'Abrir',
      cats: { product: 'Produto Digital', brand: 'Identidade & Branding', web: 'Web & Motion' }
    },

    case: {
      back: '← Voltar para trabalhos', counter: 'Case {n} de {total}',
      client: 'Cliente', role: 'Meu papel', year: 'Ano', deliverables: 'Entregáveis',
      challenge: '01 / O desafio', solution: '02 / Direção & solução', results: '03 / Impacto & resultados',
      quote: 'Depoimento', process: '04 / Processo',
      processHint: '{{✎ Mostre o processo: coloque imagens em assets/img/projetos/ e liste os caminhos no campo "gallery" deste projeto.}}',
      palette: 'Paleta do projeto — clique para copiar o HEX', copied: 'HEX copiado!',
      live: 'Ver projeto no ar', liveHint: '{{✎ Se o projeto estiver no ar, coloque o link no campo "link".}}',
      next: 'Próximo projeto'
    },

    lab: {
      kicker: '03 — Pesquisa autoral & side projects',
      title: 'Laboratório &amp; <em>estudos à parte</em>',
      desc: 'Onde exploro código criativo, física de interface e tipografia cinética — livre de briefing comercial.',
      filters: { all: 'Todos', interactive: 'Interativos', type: 'Tipografia', generative: 'Generativo' },
      e1: 'Tipografia cinética', e1hint: 'Digite abaixo para testar', e1foot: 'Interpolação senoidal em tempo real',
      placeholder: 'Digite uma palavra…', speed: 'Velocidade', amp: 'Amplitude', skew: 'Distorção',
      e2: 'Malha harmônica', e2hint: 'Mova o cursor · clique para trocar', seed: 'Semente', newSeed: 'Nova semente ✦',
      palettes: ['Azul & névoa', 'Grafite & gelo', 'Contraste noturno'],
      e3: 'Física elástica — puxe e solte', e3tag: 'Lei de Hooke', tension: 'Tensão (k)', friction: 'Atrito', throw: 'Arremessar ↺', pull: 'PUXE',
      e4: 'Pôster modernista 3D', e4btn: 'Trocar paleta ↻', e4tag: 'Tilt + brilho',
      posters: ['Série Concreta #01 — Brasília', 'Série Concreta #02 — Burle Marx', 'Série Concreta #03 — Niemeyer']
    },

    about: {
      kicker: '04 — Sobre mim',
      title: 'Gosto de coisas digitais que parecem feitas <em>à mão, com calma.</em>',
      p1: 'Oi! Eu sou a Éria. Comecei fazendo fanzines e capas de discos independentes, até descobrir que a tela do navegador podia ter a mesma textura, o mesmo ritmo tipográfico e a mesma surpresa tátil do papel.',
      p2: 'Nos últimos <strong>7 anos</strong> colaborei com fintechs, editoras culturais e estúdios de design, construindo sistemas que equilibram clareza funcional (produto) e emoção cinética (motion). Fora do Figma, fotografo em filme 35mm, coleciono discos instrumentais dos anos 70 e levo café a sério.',
      p3: '{{✎ Conte como você trabalha com clientes: em que fase entra no projeto, como é seu processo e o que te diferencia.}}',
      chips: ['📍 São Paulo, BR', '🎓 Design — FAU USP', '☕ Movido a café da Mantiqueira'],
      polaroids: ['Mesa de manhã & V60', 'Rascunhos a nanquim', 'Caminhada fotográfica em SP', 'Garimpo de vinis & tipos'],
      polaroidHint: 'Clique ↻', polaroidAria: 'Mostrar próxima foto',
      photoHint: '{{✎ Troque as ilustrações por fotos suas em SITE.aboutPhotos}}',

      deskKicker: 'Interativo · inventário afetivo',
      deskTitle: 'Mesa de referências &amp; colecionáveis',
      deskHint: 'Arraste ou clique nos 7 objetos',
      deskTip: '<strong>Dica:</strong> clique ou arraste um objeto para ler a história por trás dele.',
      organize: 'Organizar mesa ↺',
      organized: '<strong>Mesa organizada!</strong> Os 7 objetos voltaram ao lugar.',
      stickers: [
        { label: 'Olympus 35mm', story: '📷 <strong>Olympus Trip 35:</strong> herdada do meu avô. Me ensinou a pensar no enquadramento antes de apertar o botão.' },
        { label: 'Café filtrado', story: '☕ <strong>Hario V60:</strong> ritual sagrado das 9h. Proporção 1:15, torra média-clara.' },
        { label: 'Clube da Esquina', story: '🎵 <strong>Clube da Esquina (LP, 1972):</strong> minha maior referência de como unir sofisticação técnica e alma brasileira.' },
        { label: 'Sketchbook #14', story: '📓 <strong>Caderno A5 pontilhado:</strong> todo projeto nasce aqui, em nanquim 0.3, antes de abrir o Figma.' },
        { label: 'Teclado 65%', story: '⌨️ <strong>Teclado 65% tátil:</strong> switches lubrificados para código e atalhos de After Effects sem cansar.' },
        { label: 'Tipografia suíça', story: '📕 <strong>Sistemas de Grelha (Müller-Brockmann):</strong> o livro de cabeceira para saber exatamente quando quebrar o grid.' },
        { label: 'Jiboia viva', story: '🌿 <strong>Jiboia do estúdio:</strong> sobrevive ao ar-condicionado e já deu a volta na estante.' }
      ],

      nowKicker: 'Status pessoal',
      nowTitle: 'Agora / atualmente',
      now: [
        { label: 'Ouvindo no repeat', title: 'Marcos Valle — Previsão do Tempo', meta: 'Groove & synth analógico' },
        { label: 'Lendo agora', title: 'The Creative Act: A Way of Being', meta: 'Rick Rubin' },
        { label: 'Estudando à noite', title: 'Shaders GLSL & state machines no Rive', meta: 'Interação em tempo real' },
        { label: 'Coordenadas', title: 'Pinheiros, São Paulo — Brasil', meta: '23°33\'S 46°41\'W · GMT-3' }
      ],

      princKicker: 'Filosofia de trabalho',
      princTitle: 'Quatro princípios que guiam meu ofício',
      principles: [
        { tag: '01 / Clareza com alma', title: 'Usabilidade não precisa ser estéril.', desc: 'Produtos funcionais ganham vida quando carregam calor tipográfico, ritmo e pequenos momentos de encantamento.' },
        { tag: '02 / Movimento intencional', title: 'Animar para orientar, nunca distrair.', desc: 'O motion explica de onde um elemento veio e para onde vai, criando continuidade espacial natural.' },
        { tag: '03 / Protótipo é verdade', title: 'Sentir na mão vale mais que slides.', desc: 'Testar transições direto no navegador revela soluções que telas estáticas jamais mostrariam.' },
        { tag: '04 / Obsessão pelo detalhe', title: 'Os últimos 10% definem os 100%.', desc: 'Espaçamento óptico, curvas de aceleração e microtextos bem escritos separam o bom do inesquecível.' }
      ],

      expTitle: 'Trajetória profissional',
      experience: [
        { role: 'Designer independente & diretora criativa', org: 'Éria Alencar Studio · clientes no Brasil e no exterior', period: '2024 — Hoje', desc: '{{✎ 1–2 linhas: tipo de cliente que atende, serviços principais e um resultado de destaque.}}' },
        { role: 'Lead Product & Brand Designer', org: 'Nexo Tecnologia Financeira', period: '2022 — 2024', desc: '{{✎ O que você liderou (time, produto, design system) e um número de impacto.}}' },
        { role: 'Senior Visual & Motion Designer', org: 'Estúdio Alvorada (branding & cultura)', period: '2020 — 2022', desc: '{{✎ Principais clientes ou projetos desse período.}}' },
        { role: 'UI / Visual Designer', org: 'Coletivo Trama Digital', period: '2019 — 2020', desc: '' }
      ],
      eduTitle: 'Formação & cursos',
      education: [
        { title: 'Bacharelado em Design', meta: 'FAU — Universidade de São Paulo', year: '2015–19' },
        { title: 'Tipografia Experimental', meta: 'Escola Britânica · curso livre intensivo', year: '' },
        { title: 'Creative Coding & Shaders', meta: 'SuperHi + Motion Design School', year: '' }
      ],
      awardsTitle: 'Reconhecimentos',
      awards: [
        { title: 'Brasil Design Award', meta: 'Prata em craft digital', year: '2025' },
        { title: 'Awwwards SOTD', meta: 'Menção honrosa & dev', year: '2024' },
        { title: 'Latin American Design', meta: 'Finalista — identidade', year: '2023' }
      ],
      cv: 'Baixar currículo (PDF) ↓',
      cvHint: '{{✎ Coloque o PDF do seu currículo em assets/ e o caminho em SITE.cvUrl}}'
    },

    contact: {
      kicker: '05 — Agenda aberta para novos projetos',
      title: 'Vamos construir algo <em>memorável?</em>',
      desc: 'Prefere e-mail direto? Clique no botão para copiar meu endereço.',
      copy: 'Copiar ⧉', copied: 'Copiado! ✦',
      response: 'Tempo médio de resposta: até 24h úteis.',
      socials: 'Redes & repositórios',
      formTitle: 'Construtor rápido de conversa', formTime: '2 minutos',
      q1: '1. O que vamos criar juntos? (múltipla escolha)',
      scopes: { site: 'Site criativo', brand: 'Identidade visual', product: 'App / produto digital', motion: 'Motion design' },
      q2: '2. Qual a expectativa de prazo?',
      timelines: { fast: '2–4 semanas', ideal: '1–2 meses (ideal)', flex: 'Flexível / parceria' },
      name: 'Seu nome *', namePh: 'Ex.: Marina Costa',
      email: 'Seu e-mail *', emailPh: 'marina@empresa.com',
      msg: 'Conte sobre o contexto e os objetivos *', msgPh: 'Estamos lançando um novo produto e buscamos…',
      submit: 'Enviar proposta de conversa →',
      okTitle: 'Pronto, {name}! Abrimos seu app de e-mail com a mensagem preenchida — é só enviar. ✦',
      okMeta: 'Se nada abriu, copie o e-mail ao lado: {email}',
      mailSubject: 'Novo projeto — {name}',
      mailLabels: { name: 'Nome', email: 'E-mail', scope: 'Escopo', timeline: 'Prazo', general: 'Geral' }
    },

    footer: {
      kicker: 'Tem um projeto em mente?',
      title: 'Vamos <em>conversar.</em>',
      nav: 'Navegação', social: 'Redes', contact: 'Contato', local: 'Horário local',
      based: 'São Paulo, Brasil',
      availability: 'Disponível para projetos freelance e parcerias. {{✎ ajuste sua disponibilidade}}',
      rights: '© 2026 Éria Alencar. Todos os direitos reservados.',
      colophon: 'Syne, Instrument Serif, Plus Jakarta Sans &amp; JetBrains Mono.',
      top: 'Voltar ao topo ↑'
    }
  },

  en: {
    meta: { title: 'Éria Alencar — Multidisciplinary Designer', curtain: 'Loading', curtainCase: 'Case study' },
    nav: { label: 'Main navigation', inicio: 'Home', trabalhos: 'Work', laboratorio: 'Lab', labShort: 'Lab', sobre: 'About', contato: 'Contact', case: 'Case study' },
    header: { status: 'Booking Q1/Q2 2027', langLabel: 'Language' },
    cursor: { view: 'View case', open: 'Open ↗', copy: 'Copy', drag: 'Drag', play: 'Play', next: 'Next', send: 'Send ✦', top: 'Top', spin: 'Spin ✦', filter: 'Filter', pull: 'Pull', tilt: 'Tilt', seed: 'New seed', expand: 'Expand', back: 'Back' },

    hero: {
      l1: 'Designing systems',
      l2: 'with <em>human warmth</em>',
      l3: '&amp; interfaces in <em>motion.</em>',
      tags: 'Visual · Product · Motion',
      lead: 'Hi! I\'m <strong>Éria Alencar</strong>, a multidisciplinary designer based in São Paulo. For 7 years I\'ve worked across editorial art direction, digital products and creative code, for brands that care about a handcrafted finish. {{✎ One sentence about the kind of project or client you most want to attract right now.}}',
      cta: 'See work', cta2: 'Start a project', spinLabel: 'Animate the background'
    },

    home: {
      featKicker: 'Featured work',
      featTitle: 'Selected <em>projects</em>',
      featDesc: 'Three recent projects bringing together product strategy, visual identity and motion direction.',
      viewCase: 'View case study',
      viewAll: 'See all work',
      servKicker: 'Services',
      servTitle: 'How I help teams and founders make their ideas <em>stand out.</em>',
      servDesc: 'Hover or click each area to see the deliverables. {{✎ Offer something not listed (consulting, workshops, mentoring)? Add it to "disciplines".}}',
      portalsLabel: 'Keep exploring',
      portalLabTag: '03 — Personal projects', portalLabMeta: '4 experiments ↗',
      portalLabTitle: 'Lab &amp; <em>side studies</em>',
      portalLabDesc: 'Creative code, interface physics, kinetic type and 3D posters — no client brief.',
      portalAboutTag: '04 — Behind the scenes', portalAboutMeta: 'Interactive desk ↗',
      portalAboutTitle: 'About me &amp; <em>collectibles</em>',
      portalAboutDesc: 'Background, craft principles, what I\'m listening to and a reference desk you can mess up.'
    },

    disciplines: [
      { title: 'Art Direction & Concept', desc: 'Building cohesive, memorable visual worlds — guiding photography, illustration, 3D and editorial tone from the very first sketch.', tags: ['Key visuals', 'Launch campaigns', 'Style guides'] },
      { title: 'Digital Product Design (UI/UX)', desc: 'Web and mobile interfaces with architectural clarity, tactile micro-interactions and scalable Figma systems.', tags: ['Design systems', 'Creative websites', 'SaaS & fintech apps'] },
      { title: 'Visual Identity & Branding', desc: 'Proprietary type systems, striking symbols, tactile palettes and packaging that tells real stories.', tags: ['Rebranding', 'Custom type', 'Packaging & print'] },
      { title: 'Motion Design & Creative Code', desc: 'Kinetic brand behaviour, choreographed transitions, HTML5 Canvas prototypes and interactive vector animation.', tags: ['Motion branding', 'Rive / Lottie', 'Web experiments'] }
    ],

    work: {
      kicker: '02 — Project archive',
      title: 'Selected <em>work</em>',
      desc: 'Digital product, identity systems and motion direction delivered between 2023 and 2026. {{✎ Have NDA projects? Mention they can be shown on request.}}',
      all: 'All', grid: 'Grid', list: 'List', open: 'Open',
      cats: { product: 'Digital Product', brand: 'Identity & Branding', web: 'Web & Motion' }
    },

    case: {
      back: '← Back to work', counter: 'Case {n} of {total}',
      client: 'Client', role: 'My role', year: 'Year', deliverables: 'Deliverables',
      challenge: '01 / The challenge', solution: '02 / Direction & solution', results: '03 / Impact & results',
      quote: 'Testimonial', process: '04 / Process',
      processHint: '{{✎ Show the process: add images to assets/img/projetos/ and list their paths in this project\'s "gallery" field.}}',
      palette: 'Project palette — click to copy HEX', copied: 'HEX copied!',
      live: 'Visit live project', liveHint: '{{✎ If the project is live, add its URL to the "link" field.}}',
      next: 'Next project'
    },

    lab: {
      kicker: '03 — Personal research & side projects',
      title: 'Lab &amp; <em>side studies</em>',
      desc: 'Where I explore creative code, interface physics and kinetic typography — free from client briefs.',
      filters: { all: 'All', interactive: 'Interactive', type: 'Typography', generative: 'Generative' },
      e1: 'Kinetic typography', e1hint: 'Type below to try it', e1foot: 'Real-time sine interpolation',
      placeholder: 'Type a word…', speed: 'Speed', amp: 'Amplitude', skew: 'Skew',
      e2: 'Harmonic mesh', e2hint: 'Move the cursor · click to switch', seed: 'Seed', newSeed: 'New seed ✦',
      palettes: ['Blue & mist', 'Graphite & ice', 'Night contrast'],
      e3: 'Spring physics — pull & release', e3tag: 'Hooke\'s law', tension: 'Tension (k)', friction: 'Friction', throw: 'Throw ↺', pull: 'PULL',
      e4: 'Modernist 3D poster', e4btn: 'Switch palette ↻', e4tag: 'Tilt + glare',
      posters: ['Concrete Series #01 — Brasília', 'Concrete Series #02 — Burle Marx', 'Concrete Series #03 — Niemeyer']
    },

    about: {
      kicker: '04 — About me',
      title: 'I like digital things that feel <em>handmade, unhurried.</em>',
      p1: 'Hi! I\'m Éria. I started out making fanzines and independent record covers, until I realised the browser could carry the same texture, typographic rhythm and tactile surprise as paper.',
      p2: 'Over the last <strong>7 years</strong> I\'ve worked with fintechs, cultural publishers and design studios, building systems that balance functional clarity (product) with kinetic emotion (motion). Away from Figma I shoot 35mm film, collect 70s instrumental records and take coffee seriously.',
      p3: '{{✎ Describe how you work with clients: at what stage you join, what your process looks like and what sets you apart.}}',
      chips: ['📍 São Paulo, Brazil', '🎓 Design — FAU USP', '☕ Powered by Mantiqueira coffee'],
      polaroids: ['Morning desk & V60', 'Ink sketches', 'Photo walk in São Paulo', 'Digging for records & type'],
      polaroidHint: 'Click ↻', polaroidAria: 'Show next photo',
      photoHint: '{{✎ Replace the illustrations with your own photos in SITE.aboutPhotos}}',

      deskKicker: 'Interactive · sentimental inventory',
      deskTitle: 'Reference desk &amp; collectibles',
      deskHint: 'Drag or click the 7 objects',
      deskTip: '<strong>Tip:</strong> click or drag an object to read the story behind it.',
      organize: 'Tidy up ↺',
      organized: '<strong>Desk tidied!</strong> All 7 objects are back in place.',
      stickers: [
        { label: 'Olympus 35mm', story: '📷 <strong>Olympus Trip 35:</strong> inherited from my grandfather. It taught me to think about framing before pressing the shutter.' },
        { label: 'Pour-over', story: '☕ <strong>Hario V60:</strong> the sacred 9am ritual. 1:15 ratio, medium-light roast.' },
        { label: 'Clube da Esquina', story: '🎵 <strong>Clube da Esquina (LP, 1972):</strong> my biggest reference for combining technical sophistication with Brazilian soul.' },
        { label: 'Sketchbook #14', story: '📓 <strong>Dotted A5 notebook:</strong> every project starts here in 0.3 ink before Figma ever opens.' },
        { label: '65% keyboard', story: '⌨️ <strong>Tactile 65% keyboard:</strong> lubed switches for code and After Effects shortcuts all day long.' },
        { label: 'Swiss type', story: '📕 <strong>Grid Systems (Müller-Brockmann):</strong> my bedside book for knowing exactly when to break the grid.' },
        { label: 'Living pothos', story: '🌿 <strong>Studio pothos:</strong> survives the air conditioning and has already wrapped around the bookshelf.' }
      ],

      nowKicker: 'Personal status',
      nowTitle: 'Now / currently',
      now: [
        { label: 'On repeat', title: 'Marcos Valle — Previsão do Tempo', meta: 'Groove & analogue synths' },
        { label: 'Reading', title: 'The Creative Act: A Way of Being', meta: 'Rick Rubin' },
        { label: 'Studying at night', title: 'GLSL shaders & Rive state machines', meta: 'Real-time interaction' },
        { label: 'Coordinates', title: 'Pinheiros, São Paulo — Brazil', meta: '23°33\'S 46°41\'W · GMT-3' }
      ],

      princKicker: 'Working philosophy',
      princTitle: 'Four principles that guide my craft',
      principles: [
        { tag: '01 / Clarity with soul', title: 'Usability doesn\'t have to be sterile.', desc: 'Functional products come alive when they carry typographic warmth, rhythm and small moments of delight.' },
        { tag: '02 / Intentional motion', title: 'Animate to guide, never to distract.', desc: 'Motion explains where an element came from and where it\'s going, creating natural spatial continuity.' },
        { tag: '03 / Prototypes tell the truth', title: 'Feeling it beats any slide deck.', desc: 'Testing transitions in the browser reveals solutions static screens would never show.' },
        { tag: '04 / Obsessed with detail', title: 'The last 10% defines the 100%.', desc: 'Optical spacing, easing curves and well-written microcopy separate good from unforgettable.' }
      ],

      expTitle: 'Experience',
      experience: [
        { role: 'Independent Designer & Creative Director', org: 'Éria Alencar Studio · clients in Brazil and abroad', period: '2024 — Now', desc: '{{✎ 1–2 lines: who you work with, main services and one standout result.}}' },
        { role: 'Lead Product & Brand Designer', org: 'Nexo Tecnologia Financeira', period: '2022 — 2024', desc: '{{✎ What you led (team, product, design system) and one impact metric.}}' },
        { role: 'Senior Visual & Motion Designer', org: 'Estúdio Alvorada (branding & culture)', period: '2020 — 2022', desc: '{{✎ Key clients or projects from this period.}}' },
        { role: 'UI / Visual Designer', org: 'Coletivo Trama Digital', period: '2019 — 2020', desc: '' }
      ],
      eduTitle: 'Education & courses',
      education: [
        { title: 'BA in Design', meta: 'FAU — University of São Paulo', year: '2015–19' },
        { title: 'Experimental Typography', meta: 'Escola Britânica · intensive course', year: '' },
        { title: 'Creative Coding & Shaders', meta: 'SuperHi + Motion Design School', year: '' }
      ],
      awardsTitle: 'Recognition',
      awards: [
        { title: 'Brasil Design Award', meta: 'Silver, digital craft', year: '2025' },
        { title: 'Awwwards SOTD', meta: 'Honorable mention & dev', year: '2024' },
        { title: 'Latin American Design', meta: 'Finalist — identity', year: '2023' }
      ],
      cv: 'Download CV (PDF) ↓',
      cvHint: '{{✎ Put your CV PDF in assets/ and its path in SITE.cvUrl}}'
    },

    contact: {
      kicker: '05 — Open for new projects',
      title: 'Shall we build something <em>memorable?</em>',
      desc: 'Prefer a direct email? Click the button to copy my address.',
      copy: 'Copy ⧉', copied: 'Copied! ✦',
      response: 'Average reply time: within 1 business day.',
      socials: 'Social & repositories',
      formTitle: 'Quick project brief', formTime: '2 minutes',
      q1: '1. What are we making together? (pick any)',
      scopes: { site: 'Creative website', brand: 'Visual identity', product: 'App / digital product', motion: 'Motion design' },
      q2: '2. What timeline do you have in mind?',
      timelines: { fast: '2–4 weeks', ideal: '1–2 months (ideal)', flex: 'Flexible / ongoing' },
      name: 'Your name *', namePh: 'e.g. Marina Costa',
      email: 'Your email *', emailPh: 'marina@company.com',
      msg: 'Tell me about the context and goals *', msgPh: 'We\'re launching a new product and looking for…',
      submit: 'Send project brief →',
      okTitle: 'Done, {name}! Your email app opened with the message filled in — just hit send. ✦',
      okMeta: 'If nothing opened, copy the email on the left: {email}',
      mailSubject: 'New project — {name}',
      mailLabels: { name: 'Name', email: 'Email', scope: 'Scope', timeline: 'Timeline', general: 'General' }
    },

    footer: {
      kicker: 'Have a project in mind?',
      title: 'Let\'s <em>talk.</em>',
      nav: 'Navigation', social: 'Social', contact: 'Contact', local: 'Local time',
      based: 'São Paulo, Brazil',
      availability: 'Available for freelance projects and partnerships. {{✎ adjust your availability}}',
      rights: '© 2026 Éria Alencar. All rights reserved.',
      colophon: 'Syne, Instrument Serif, Plus Jakarta Sans &amp; JetBrains Mono.',
      top: 'Back to top ↑'
    }
  }
};
