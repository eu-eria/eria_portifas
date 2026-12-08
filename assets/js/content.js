/* =============================================================================
   CONTENT.JS — TODO O TEXTO, PROJETOS E LINKS DO PORTFÓLIO
   -----------------------------------------------------------------------------
   COMO EDITAR
   1. Cada texto existe em português (pt) e inglês (en). Edite os dois.
   2. Trechos entre {{ ✎ ... }} marcam onde você pode acrescentar algo.
      Com SHOW_EDIT_HINTS = true eles aparecem destacados em azul no site.
      Substitua pelo seu texto (apague as chaves junto).
      Com SHOW_EDIT_HINTS = false, os marcadores que sobrarem somem do site.
   3. Dentro dos textos pode usar <em>destaque</em> (vira a fonte serifada), <strong>negrito</strong> e <br>.
   4. No texto de apresentação (intro.text) dá para usar formas pequenas no meio
      das palavras: [[bola]], [[quadrado]], [[rabisco]] e [[estrela]].
   5. Imagens: coloque em assets/img/ e escreva o caminho no campo "image"
      (ex.: 'assets/img/projetos/nexo-capa.jpg'). Campo vazio = arte provisória.
   ============================================================================= */

window.SITE = {
  SHOW_EDIT_HINTS: true,          // ✎ mude para false antes de publicar a versão final
  defaultLang: 'pt',
  autoDetectLang: true,           // visitante com navegador em inglês abre em EN
  name: 'Éria Alencar',
  email: 'seu@email.com',         // ✎ seu e-mail real

  // ✎ Sua foto da aba Sobre (vazio = ilustração provisória)
  aboutPhoto: '',                 // ex.: 'assets/img/sobre/eria.jpg'

  // ✎ Redes: troque '#' pelos links reais. Com '#', o link fica só de enfeite.
  socials: [
    { label: 'Instagram', url: '#' },
    { label: 'Behance',   url: '#' },
    { label: 'LinkedIn',  url: '#' }
  ],

  /* LETTERBOXD — o ingresso da aba Sobre
     Coloque seu usuário (o que aparece em letterboxd.com/SEU-USUARIO) e o site
     busca sozinho a sua última review cada vez que alguém abre a página.
     Se o usuário ficar vazio, ou se a busca falhar, aparece o filme de "fallback". */
  letterboxd: {
    user: '',                     // ✎ ex.: 'eria'
    fallback: {
      film: 'Perfect Days',
      year: '2023',
      rating: 4.5,                // de 0.5 a 5
      liked: true,
      watched: '2026-11-30',      // AAAA-MM-DD
      review: '{{✎ Coloque seu usuário do Letterboxd em SITE.letterboxd.user e a sua última review aparece aqui sozinha.}}',
      poster: '',                 // opcional: link de uma imagem de pôster
      url: 'https://letterboxd.com/'
    }
  }
};

/* -----------------------------------------------------------------------------
   PROJETOS — os que têm featured: true aparecem no Início.
   category: 'product' (Produto Digital) | 'brand' (Identidade) | 'web' (Web & Motion)
   "gallery": a primeira imagem aparece como detalhe ao lado da capa.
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
      client: 'Centro Cultural Pulso SP', role: 'Direção de motion & web criativo',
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
    meta: { title: 'Éria Alencar — designer multidisciplinar & artista visual' },
    nav: {
      label: 'Navegação principal', inicio: 'Início', trabalhos: 'Trabalhos', experimentos: 'Experimentos',
      sobre: 'Sobre', contato: 'Contato', menu: 'Menu', close: 'Fechar', lang: 'Idioma', case: 'Projeto', exp: 'Experimento'
    },
    cursor: {
      view: 'ver projeto', open: 'abrir ↗', copy: 'copiar', drag: 'arrastar', play: 'brincar', enter: 'abrir',
      back: 'voltar', top: 'sobe!', send: 'enviar', tear: 'rasgar', next: 'próximo', paint: 'pintar', shape: 'mudar forma'
    },

    hero: {
      title: 'Design que dá vontade de <em>tocar.</em>',
      sub: 'Designer multidisciplinar e artista visual. Produto digital, identidade, direção de arte e uns experimentos no meio.',
      hint: 'passe o cursor · clique para mudar a forma'
    },

    intro: {
      kicker: 'Oi, prazer',
      text: 'Oi, eu sou a Éria [[bola]] designer multidisciplinar e artista visual. Na prática, isso quer dizer que passo os dias entre interfaces, cores [[quadrado]], papéis e telas, e não consigo deixar uma coisa muito longe da outra. Gosto de produto digital com <em>textura</em> e de arte com um pouquinho de <em>sistema</em> [[rabisco]] {{✎ troque por uma frase sua, do seu jeito}}'
    },

    home: {
      selKicker: 'Trabalhos selecionados',
      viewAll: 'Ver todos os trabalhos',
      labLine: 'E quando ninguém está pedindo nada, eu invento <a href="#/experimentos" data-cursor="@cursor.enter">experimentos</a> [[estrela]]'
    },

    work: {
      title: 'Trabalhos',
      desc: 'Produto digital, identidade e direção de arte. {{✎ Tem projetos sob NDA? Diga que podem ser apresentados mediante pedido.}}',
      comp: 'Composição', index: 'Índice', open: 'ver projeto',
      cats: { product: 'Produto digital', brand: 'Identidade', web: 'Web & motion' }
    },

    case: {
      back: '← Trabalhos', counter: '{n} / {total}',
      client: 'Cliente', role: 'Papel', year: 'Ano', deliverables: 'Entregas',
      challenge: 'O desafio', solution: 'O caminho', results: 'O que mudou',
      quote: 'Depoimento', process: 'Processo',
      processHint: '{{✎ Mostre o processo: coloque imagens em assets/img/projetos/ e liste os caminhos no campo "gallery" deste projeto.}}',
      palette: 'Paleta · clique para copiar', copied: 'copiado!',
      live: 'Ver projeto no ar ↗', liveHint: '{{✎ Se o projeto estiver no ar, coloque o link no campo "link".}}',
      next: 'Próximo projeto'
    },

    lab: {
      title: 'Experimentos',
      desc: 'Coisas que faço sem briefing: tipografia, cor, física e código. Estão todos rodando agora. Clique em um para abrir.',
      back: '← Todos os experimentos', counter: 'EXP {n} / {total}', next: 'Próximo experimento', prev: 'Anterior',
      kin: {
        title: 'Tipografia elástica',
        desc: 'Cada letra respira numa onda própria, e o peso da fonte muda conforme o cursor chega perto.',
        placeholder: 'Digite uma palavra…', speed: 'Velocidade', amp: 'Amplitude', weight: 'Peso', word: 'PINCEL'
      },
      harm: {
        title: 'Malha harmônica',
        desc: 'Quinze linhas que oscilam juntas. Mova o cursor para mudar a amplitude, clique para outra paleta.',
        newSeed: 'Outra paleta ✦', palettes: ['Azul & névoa', 'Grafite & gelo', 'Contraste noturno', 'Pôr do sol']
      },
      spring: {
        title: 'Física elástica',
        desc: 'Uma mola presa no centro. Puxe a bola, solte e veja a lei de Hooke trabalhando.',
        tension: 'Tensão', friction: 'Atrito', throw: 'Arremessar ↺', pull: 'PUXE'
      },
      poster: {
        title: 'Pôster 3D',
        desc: 'Um pôster modernista que inclina e brilha com o cursor. Clique para trocar a paleta.',
        change: 'Trocar paleta ↻', names: ['Série Concreta #01', 'Série Concreta #02', 'Série Concreta #03']
      },
      brush: {
        title: 'Pincel generativo',
        desc: 'Um pincel de cerdas que tremem sozinhas. Arraste para pintar; cada traço sai um pouco diferente.',
        clear: 'Limpar tela', save: 'Salvar imagem ↓', color: 'Cor'
      }
    },

    about: {
      kicker: 'Sobre',
      lead: 'Sou a Éria, designer multidisciplinar e artista visual.',
      p1: 'Trabalho com produto digital, identidade e direção de arte. Fora do expediente, sigo criando {{✎ conte o que você faz: pintura, colagem, ilustração…}}. Uma coisa sempre acaba alimentando a outra.',
      p2: '{{✎ Uma ou duas frases sobre como você pensa, trabalha ou o que te move.}}',
      photoHint: '{{✎ Coloque sua foto em SITE.aboutPhoto}}',
      lbKicker: 'Último filme que eu vi',
      lbAdmit: 'Admite uma pessoa',
      lbSeat: 'Fila E · Poltrona 7',
      lbSession: 'Sessão',
      lbWatched: 'Visto em',
      lbRead: 'Ler no Letterboxd ↗',
      lbTear: 'rasgue aqui',
      lbThanks: 'Bom filme! ✦',
      lbLoading: 'procurando o último filme…',
      lbLiked: 'curti',
      lbStamp: 'VISTO'
    },

    contact: {
      kicker: 'Contato',
      title: 'Vamos fazer algo <em>junto?</em>',
      desc: 'Escreva pelo formulário ou copie meu e-mail.',
      copy: 'copiar', copied: 'copiado ✦',
      q1: 'O que vamos criar?',
      scopes: { site: 'Site', brand: 'Identidade', product: 'Produto digital', art: 'Arte & ilustração' },
      name: 'Seu nome', namePh: 'Como posso te chamar?',
      email: 'Seu e-mail', emailPh: 'voce@email.com',
      msg: 'Conte a ideia', msgPh: 'Estou pensando em…',
      submit: 'Enviar →',
      okTitle: 'Pronto, {name}! Seu app de e-mail abriu com a mensagem preenchida. É só enviar. ✦',
      okMeta: 'Se nada abriu, escreva direto para {email}',
      mailSubject: 'Conversa — {name}',
      mailLabels: { name: 'Nome', email: 'E-mail', scope: 'Escopo', general: 'Geral' }
    },

    footer: {
      kicker: 'Tem uma ideia?',
      title: 'Vamos <em>conversar?</em>',
      rights: '© 2026 Éria Alencar',
      top: 'Voltar ao topo'
    }
  },

  en: {
    meta: { title: 'Éria Alencar — multidisciplinary designer & visual artist' },
    nav: {
      label: 'Main navigation', inicio: 'Home', trabalhos: 'Work', experimentos: 'Experiments',
      sobre: 'About', contato: 'Contact', menu: 'Menu', close: 'Close', lang: 'Language', case: 'Project', exp: 'Experiment'
    },
    cursor: {
      view: 'view project', open: 'open ↗', copy: 'copy', drag: 'drag', play: 'play', enter: 'open',
      back: 'back', top: 'up!', send: 'send', tear: 'tear', next: 'next', paint: 'paint', shape: 'change shape'
    },

    hero: {
      title: 'Design you want to <em>touch.</em>',
      sub: 'Multidisciplinary designer and visual artist. Digital product, identity, art direction and a few experiments in between.',
      hint: 'hover · click to change the shape'
    },

    intro: {
      kicker: 'Hi, nice to meet you',
      text: 'Hi, I\'m Éria [[bola]] a multidisciplinary designer and visual artist. In practice, that means my days go between interfaces, colours [[quadrado]], paper and screens, and I can\'t keep one too far from the other. I like digital products with <em>texture</em> and art with a little bit of <em>system</em> [[rabisco]] {{✎ swap for a sentence of your own}}'
    },

    home: {
      selKicker: 'Selected work',
      viewAll: 'See all work',
      labLine: 'And when nobody is asking for anything, I make up <a href="#/experimentos" data-cursor="@cursor.enter">experiments</a> [[estrela]]'
    },

    work: {
      title: 'Work',
      desc: 'Digital product, identity and art direction. {{✎ Projects under NDA? Say they can be shown on request.}}',
      comp: 'Composition', index: 'Index', open: 'view project',
      cats: { product: 'Digital product', brand: 'Identity', web: 'Web & motion' }
    },

    case: {
      back: '← Work', counter: '{n} / {total}',
      client: 'Client', role: 'Role', year: 'Year', deliverables: 'Deliverables',
      challenge: 'The challenge', solution: 'The approach', results: 'What changed',
      quote: 'Testimonial', process: 'Process',
      processHint: '{{✎ Show the process: put images in assets/img/projetos/ and list the paths in this project\'s "gallery" field.}}',
      palette: 'Palette · click to copy', copied: 'copied!',
      live: 'See it live ↗', liveHint: '{{✎ If the project is live, add its URL to the "link" field.}}',
      next: 'Next project'
    },

    lab: {
      title: 'Experiments',
      desc: 'Things I make without a brief: type, colour, physics and code. They are all running right now. Click one to open it.',
      back: '← All experiments', counter: 'EXP {n} / {total}', next: 'Next experiment', prev: 'Previous',
      kin: {
        title: 'Elastic type',
        desc: 'Each letter breathes on its own wave, and the font weight changes as the cursor gets close.',
        placeholder: 'Type a word…', speed: 'Speed', amp: 'Amplitude', weight: 'Weight', word: 'BRUSH'
      },
      harm: {
        title: 'Harmonic mesh',
        desc: 'Fifteen lines oscillating together. Move the cursor to change the amplitude, click for another palette.',
        newSeed: 'Another palette ✦', palettes: ['Blue & mist', 'Graphite & ice', 'Night contrast', 'Sunset']
      },
      spring: {
        title: 'Elastic physics',
        desc: 'A spring pinned to the centre. Pull the ball, let go and watch Hooke\'s law at work.',
        tension: 'Tension', friction: 'Friction', throw: 'Throw ↺', pull: 'PULL'
      },
      poster: {
        title: '3D poster',
        desc: 'A modernist poster that tilts and shines with the cursor. Click to change the palette.',
        change: 'Change palette ↻', names: ['Concrete Series #01', 'Concrete Series #02', 'Concrete Series #03']
      },
      brush: {
        title: 'Generative brush',
        desc: 'A brush whose bristles tremble on their own. Drag to paint; every stroke comes out a little different.',
        clear: 'Clear canvas', save: 'Save image ↓', color: 'Colour'
      }
    },

    about: {
      kicker: 'About',
      lead: 'I\'m Éria, a multidisciplinary designer and visual artist.',
      p1: 'I work on digital products, identity and art direction. Off the clock I keep making things {{✎ tell what you make: painting, collage, illustration…}}. One always ends up feeding the other.',
      p2: '{{✎ One or two sentences about how you think, work or what drives you.}}',
      photoHint: '{{✎ Add your photo in SITE.aboutPhoto}}',
      lbKicker: 'Last film I watched',
      lbAdmit: 'Admit one',
      lbSeat: 'Row E · Seat 7',
      lbSession: 'Screening',
      lbWatched: 'Watched on',
      lbRead: 'Read on Letterboxd ↗',
      lbTear: 'tear here',
      lbThanks: 'Enjoy the film! ✦',
      lbLoading: 'looking for the last film…',
      lbLiked: 'liked',
      lbStamp: 'SEEN'
    },

    contact: {
      kicker: 'Contact',
      title: 'Shall we make something <em>together?</em>',
      desc: 'Write through the form or copy my email.',
      copy: 'copy', copied: 'copied ✦',
      q1: 'What are we making?',
      scopes: { site: 'Website', brand: 'Identity', product: 'Digital product', art: 'Art & illustration' },
      name: 'Your name', namePh: 'What should I call you?',
      email: 'Your email', emailPh: 'you@email.com',
      msg: 'Tell me the idea', msgPh: 'I\'m thinking about…',
      submit: 'Send →',
      okTitle: 'Done, {name}! Your email app opened with the message filled in. Just hit send. ✦',
      okMeta: 'If nothing opened, write directly to {email}',
      mailSubject: 'Hello — {name}',
      mailLabels: { name: 'Name', email: 'Email', scope: 'Scope', general: 'General' }
    },

    footer: {
      kicker: 'Got an idea?',
      title: 'Let\'s <em>talk?</em>',
      rights: '© 2026 Éria Alencar',
      top: 'Back to top'
    }
  }
};
