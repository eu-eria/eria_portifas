/* =============================================================================
   CONTENT.JS — TODO O TEXTO, PROJETOS E LINKS DO PORTFÓLIO
   -----------------------------------------------------------------------------
   COMO EDITAR
   1. Cada texto existe em português (pt) e inglês (en). Edite os dois.
   2. Trechos entre {{ ✎ ... }} marcam onde você pode acrescentar algo.
      Com SHOW_EDIT_HINTS = true eles aparecem destacados em azul no site.
      Substitua pelo seu texto (apague as chaves junto).
      Com SHOW_EDIT_HINTS = false, os marcadores que sobrarem somem do site.
   3. Dentro dos textos pode usar <em>destaque</em> (sai em azul, fino),
      <strong>negrito</strong> e <br>.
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
    { label: 'LinkedIn',  url: '#' },
    { label: 'GitHub',    url: 'https://github.com/eriadesign' }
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
   Para acrescentar um projeto, copie um bloco { ... } inteiro e troque os textos.
   ----------------------------------------------------------------------------- */
window.PROJECTS = [
  {
    slug: 'private-day-2027', featured: true, year: '2026', category: 'web',
    image: 'assets/img/projetos/private-day-2027-capa.jpg',
    gallery: [
      'assets/img/projetos/private-day-2027-festa.jpg',
      'assets/img/projetos/private-day-2027-noite.jpg',
      'assets/img/projetos/private-day-2027-ingresso.jpg',
      'assets/img/projetos/private-day-2027-isopor.jpg',
      'assets/img/projetos/private-day-2027-topo.jpg'
    ],
    link: 'https://privateday.auvp.com.br/',
    palette: ['#281a16', '#758c39', '#88bddd', '#fee7d8', '#ffa737', '#fc5447'],
    pt: {
      name: 'Private Day 2027', tagline: 'Um ingresso, dois mundos',
      client: 'AUVP', role: 'Design e código da landing page',
      deliverables: ['Landing page', 'Sistema de adesivos Brasilidades', 'Interações (sol e isopor)'],
      summary: 'Landing da edição 2027 do Private Day, o maior encontro anual da comunidade AUVP, em Goiânia: palestras de dia e uma festa com o tema Brasilidades à noite.',
      challenge: 'Vender, num ingresso só, duas experiências quase opostas: dois dias de conteúdo sobre mercado financeiro e uma festa temática com a cara do Brasil.',
      solution: 'A página foi dividida em dois mundos. As palestras ficam no preto e branco, com Anek Latin e linhas finas. A festa ganha a paleta Brasilidades (mato, mar, areia, canário, caju e cacau), títulos de cartaz e elementos regionais em forma de adesivo. No topo, o sol abre a versão colorida da página; mais abaixo, um isopor que abre ao clique mostra o que está incluso. Feita em HTML, CSS e JS puros, com Tailwind, e publicada a partir de um build só.',
      results: ['{{✎ Um resultado: ingressos vendidos, lote esgotado, conversão…}}'],
      testimonial: ''
    },
    en: {
      name: 'Private Day 2027', tagline: 'One ticket, two worlds',
      client: 'AUVP', role: 'Landing page design and code',
      deliverables: ['Landing page', 'Brasilidades sticker system', 'Interactions (sun and cooler)'],
      summary: 'Landing page for the 2027 Private Day, the AUVP community\'s biggest yearly gathering, in Goiânia: talks by day and a Brazilian-themed party by night.',
      challenge: 'Sell two almost opposite experiences with a single ticket: two days of talks about the financial market and a party themed around Brazilian culture.',
      solution: 'The page is split into two worlds. The talks live in black and white, with Anek Latin and thin rules. The party gets the Brasilidades palette, poster-style titles and regional elements as stickers. At the top, the sun opens the colour version of the page; further down, a cooler that opens on click shows what is included. Built in plain HTML, CSS and JS, with Tailwind, and deployed from a single build.',
      results: ['{{✎ One result: tickets sold, sold-out batch, conversion…}}'],
      testimonial: ''
    }
  },
  {
    slug: 'private-day-2026', featured: true, year: '2026', category: 'web',
    image: 'assets/img/projetos/private-day-2026-capa.jpg',
    gallery: [
      'assets/img/projetos/private-day-2026-festa.jpg',
      'assets/img/projetos/private-day-2026-ingressos.jpg',
      'assets/img/projetos/private-day-2026-topo.jpg',
      'assets/img/projetos/private-day-2026-palco.jpg'
    ],
    link: 'https://eriadesign.github.io/privateday/2026/',
    palette: ['#1a1a1a', '#FFF7EB', '#DB7944', '#932621', '#0B2A47'],
    pt: {
      name: 'Private Day 2026', tagline: 'Festa com o tema Disco Fever',
      client: 'AUVP', role: 'Design e código da landing page',
      deliverables: ['Landing page', 'Ingressos em forma de canhoto', 'Seção da festa Disco Fever'],
      summary: 'Landing da edição 2026 do Private Day: dois dias de palestras e uma noite de festa em Goiânia, nos dias 7 e 8 de novembro.',
      challenge: 'A página vive dentro de um bloco HTML do WordPress, sem acesso ao cabeçalho do site, e ainda assim precisava ter identidade própria e carregar rápido.',
      solution: 'O código fica isolado num único bloco, com estilos próprios e as imagens servidas direto do GitHub. No visual, a festa assume o tema Disco Fever: fonte DiscoDiva nos títulos, papel creme, laranja queimado, globo espelhado, fita cassete e um grão de filme por cima de tudo. Os ingressos viraram canhotos picotados, um para o evento todo e outro só para a festa.',
      results: ['Ingressos esgotados: evento todo e só festa'],
      testimonial: ''
    },
    en: {
      name: 'Private Day 2026', tagline: 'A Disco Fever party',
      client: 'AUVP', role: 'Landing page design and code',
      deliverables: ['Landing page', 'Ticket-stub cards', 'Disco Fever party section'],
      summary: 'Landing page for the 2026 Private Day: two days of talks and a night of party in Goiânia, on 7 and 8 November.',
      challenge: 'The page lives inside a WordPress HTML block, with no access to the site\'s head, and still had to have its own identity and load fast.',
      solution: 'The code is isolated in a single block, with its own styles and images served straight from GitHub. Visually, the party takes on a Disco Fever theme: DiscoDiva for titles, cream paper, burnt orange, a mirror ball, a cassette tape and film grain over everything. The tickets became perforated stubs, one for the full event and one for the party only.',
      results: ['Sold out: full event and party-only tickets'],
      testimonial: ''
    }
  },
  {
    // ✎ A The Buena terá dois projetos; este é o primeiro (rótulo + LED)
    slug: 'the-buena', featured: true, year: '2026', category: 'pack',
    image: 'assets/img/projetos/the-buena-led.jpg',        // capa parada (aparece enquanto o vídeo carrega)
    video: 'assets/img/projetos/the-buena-led.mp4',        // capa em vídeo, em loop e sem som
    gallery: [
      'assets/img/projetos/the-buena-arte.jpg',
      'assets/img/projetos/the-buena-rotulo.jpg'
    ],
    link: '',
    palette: ['#0d0d0d', '#f6e7cc', '#f2a516', '#e0541b', '#23656f', '#5b8a3b'],
    pt: {
      name: 'The Buena', tagline: 'Rótulo da edição especial com a AUVP',
      client: 'The Buena Hard Seltzer · AUVP', role: '{{✎ seu papel: ilustração, rótulo, animação…}}',
      deliverables: ['Rótulo da lata de 355 ml', 'Animação em loop para LED 360 (1520 × 560)'],
      summary: 'Edição especial do hard seltzer The Buena feita com a AUVP: o rótulo da lata e a versão animada que roda em volta de um painel de LED 360.',
      challenge: 'Fazer caber na mesma lata quatro marcas, todas as informações obrigatórias de uma bebida e uma imagem forte o bastante para ser lida de longe, girando num painel.',
      solution: 'A frente da lata virou um cartaz dos anos 70: um arco com a marca no topo, um casal dançando com um globo espelhado no lugar da cabeça, uma explosão amarela e a pista quadriculada. Na lateral, o sabor ganhou tom de piada, "Tangerina & limão & paz & ódio.", e as informações legais ficaram em colunas verticais. No LED, o rótulo se repete e desliza sem fim, como a lata girando.',
      results: ['{{✎ Um resultado ou o contexto: onde a lata e o LED apareceram}}'],
      testimonial: ''
    },
    en: {
      name: 'The Buena', tagline: 'Special-edition label with AUVP',
      client: 'The Buena Hard Seltzer · AUVP', role: '{{✎ your role: illustration, label, animation…}}',
      deliverables: ['355 ml can label', 'Looping animation for a 360 LED (1520 × 560)'],
      summary: 'A special edition of The Buena hard seltzer made with AUVP: the can label and the animated version that runs around a 360 LED panel.',
      challenge: 'Fit four brands, all the mandatory drink information and an image strong enough to read from afar, spinning on a panel, onto a single can.',
      solution: 'The front of the can became a 1970s poster: an arch with the logo on top, a dancing couple with a mirror ball for a head, a yellow burst and a checkered dance floor. On the side, the flavour got a joke, "Tangerine & lime & peace & hate.", and the legal copy runs in vertical columns. On the LED, the label repeats and slides endlessly, like the can turning.',
      results: ['{{✎ A result or the context: where the can and the LED appeared}}'],
      testimonial: ''
    }
  },
  {
    // ✎ Espaço reservado: troque por um projeto de verdade (ou pela segunda The Buena)
    slug: 'em-breve', placeholder: true, featured: false, year: '', category: '',
    image: '', gallery: [], link: '', palette: [],
    pt: { name: 'Em breve', tagline: 'Projeto novo chegando' },
    en: { name: 'Coming soon', tagline: 'New project on the way' }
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
      back: 'voltar', top: 'sobe!', send: 'enviar', tear: 'rasgar', next: 'próximo', paint: 'pintar', poke: 'cutucar',
      flip: 'virar'
    },

    hero: {
      l1: 'Designer de produto',
      l2: '&amp; artista <em>visual</em>'
    },

    intro: {
      text: 'Oi, eu sou a Éria [[bola]] designer multidisciplinar e artista visual. Passo os dias entre interfaces, landing pages e sistemas visuais [[quadrado]], e fora do expediente continuo desenhando por conta própria. Gosto de produto digital com <em>textura</em> e de arte com um pouco de <em>sistema</em> [[rabisco]]'
    },

    home: {
      selKicker: 'Trabalhos selecionados',
      viewAll: 'Ver todos os trabalhos',
      labKicker: 'Fora do briefing',
      labTitle: 'Brinque com os <em>experimentos</em>',
      labText: 'Quando ninguém está pedindo nada, eu invento: tipografia, cor, física e código. Estão todos rodando agora, é só escolher um.',
      labCta: 'Abrir o laboratório'
    },

    work: {
      title: 'Trabalhos',
      desc: 'Landing pages, produto digital e sistemas visuais. {{✎ Tem projetos sob NDA? Diga que podem ser apresentados mediante pedido.}}',
      comp: 'Composição', index: 'Índice', open: 'ver projeto',
      cats: { product: 'Produto digital', brand: 'Sistema visual', web: 'Landing page', pack: 'Rótulo & motion' },
      soon: 'em breve'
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
      },
      card: {
        title: 'Carta',
        desc: 'Uma dama de copas que inclina e brilha com o cursor. Clique para virar.',
        flip: 'Virar ↻'
      }
    },

    about: {
      kicker: 'Sobre',
      lead: 'Sou a Éria, designer multidisciplinar e artista visual.',
      p1: 'Desenho de landing pages de evento, como as do Private Day, a rótulos e peças em movimento, como o da The Buena. Fora do expediente, sigo criando {{✎ conte o que você faz: pintura, colagem, ilustração…}}. Uma coisa sempre acaba alimentando a outra.',
      p2: 'Também sou cinéfila: vejo filme demais e anoto tudo no Letterboxd. O ingresso aqui embaixo mostra o último que eu vi.',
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
      title: 'Vamos conversar.',
      rights: '© 2026 Éria Alencar',
      top: 'Voltar ao topo',
      topRing: 'voltar ao topo ✦ voltar ao topo ✦ '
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
      back: 'back', top: 'up!', send: 'send', tear: 'tear', next: 'next', paint: 'paint', poke: 'poke',
      flip: 'flip'
    },

    hero: {
      l1: 'Product designer',
      l2: '&amp; visual <em>artist</em>'
    },

    intro: {
      text: 'Hi, I\'m Éria [[bola]] a multidisciplinary designer and visual artist. My days go between interfaces, landing pages and visual systems [[quadrado]], and off the clock I keep making things of my own. I like digital products with <em>texture</em> and art with a little bit of <em>system</em> [[rabisco]]'
    },

    home: {
      selKicker: 'Selected work',
      viewAll: 'See all work',
      labKicker: 'Off the brief',
      labTitle: 'Play with the <em>experiments</em>',
      labText: 'When nobody is asking for anything, I make things up: type, colour, physics and code. They are all running right now, just pick one.',
      labCta: 'Open the lab'
    },

    work: {
      title: 'Work',
      desc: 'Landing pages, digital product and visual systems. {{✎ Projects under NDA? Say they can be shown on request.}}',
      comp: 'Composition', index: 'Index', open: 'view project',
      cats: { product: 'Digital product', brand: 'Visual system', web: 'Landing page', pack: 'Label & motion' },
      soon: 'coming soon'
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
      },
      card: {
        title: 'Playing card',
        desc: 'A queen of hearts that tilts and shines with the cursor. Click to flip it.',
        flip: 'Flip ↻'
      }
    },

    about: {
      kicker: 'About',
      lead: 'I\'m Éria, a multidisciplinary designer and visual artist.',
      p1: 'I design everything from event landing pages, like Private Day, to labels and motion pieces, like The Buena. Off the clock I keep making things {{✎ tell what you make: painting, collage, illustration…}}. One always ends up feeding the other.',
      p2: 'I\'m also a cinephile: I watch far too many films and log them all on Letterboxd. The ticket below shows the last one I saw.',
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
      title: 'Let\'s talk.',
      rights: '© 2026 Éria Alencar',
      top: 'Back to top',
      topRing: 'back to top ✦ back to top ✦ '
    }
  }
};
