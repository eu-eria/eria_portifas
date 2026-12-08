/* =============================================================================
   MAIN.JS — comportamento do portfólio
   Os textos ficam em content.js; aqui só muda se quiser alterar funcionamento.
   0 Utilitários · 1 Idioma · 2 Rotas, cabeçalho e menu · 3 Cursor
   5 Forma vetorial do hero · 6 Início · 7 Trabalhos
   8 Página de projeto · 9 Experimentos · 10 Sobre + Letterboxd
   11 Contato · 12 Rodapé · 13 Inicialização
   ============================================================================= */
(function () {
  'use strict';

  const SITE = window.SITE || {};
  const STRINGS = window.STRINGS || {};
  const PROJECTS = window.PROJECTS || [];

  /* 0. UTILITÁRIOS ---------------------------------------------------------- */
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const pad = n => String(n).padStart(2, '0');
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const strip = s => String(s == null ? '' : s).replace(/<[^>]*>/g, '').trim();
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  const session = {
    get(k) { try { return JSON.parse(sessionStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  // Pasta onde os arquivos do site foram encontrados ('assets/' ou raiz).
  // Caminhos de imagem escritos como 'assets/img/...' funcionam nos dois casos.
  const BASE = typeof window.SITE_BASE === 'string' ? window.SITE_BASE : 'assets/';
  const asset = p => (!p || /^(https?:|data:|blob:|\/)/.test(p)) ? p : (BASE === 'assets/' ? p : p.replace(/^(\.\/)?assets\//, BASE));
  const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };

  // Um único requestAnimationFrame para o site inteiro; dorme quando nada se mexe.
  const tasks = new Set();
  let rafId = 0;
  function frame(now) {
    rafId = 0;
    const t = now / 1000;
    let again = false;
    tasks.forEach(fn => { if (fn(t) === true) again = true; });
    if (again && !document.hidden) rafId = requestAnimationFrame(frame);
  }
  const wake = () => { if (!rafId && !document.hidden) rafId = requestAnimationFrame(frame); };
  document.addEventListener('visibilitychange', () => { if (!document.hidden) wake(); });

  // Só anima o que está na tela
  const inView = new WeakMap();
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => inView.set(en.target, en.isIntersecting));
    wake();
  }, { rootMargin: '60px' });
  const watch = n => { if (n) { inView.set(n, false); io.observe(n); } };
  const unwatch = n => { if (n) io.unobserve(n); };
  const visible = n => !!n && inView.get(n) === true;

  function copyText(str) {
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(str).catch(() => legacyCopy(str));
    else legacyCopy(str);
  }
  function legacyCopy(str) {
    const a = document.createElement('textarea');
    a.value = str; a.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(a); a.select();
    try { document.execCommand('copy'); } catch (e) {}
    a.remove();
  }
  // Ajusta um canvas ao tamanho do seu contêiner (com limite de resolução)
  function fitCanvas(cv, box, maxDpr = 1.75) {
    const r = box.getBoundingClientRect();
    const d = Math.min(window.devicePixelRatio || 1, maxDpr);
    const w = Math.max(1, Math.round(r.width * d)), h = Math.max(1, Math.round(r.height * d));
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    return { w: r.width, h: r.height, d };
  }

  /* 1. IDIOMA (PT / EN) ----------------------------------------------------- */
  const LANGS = ['pt', 'en'];
  const state = {
    lang: (() => {
      const saved = store.get('ea_lang');
      if (LANGS.includes(saved)) return saved;
      if (SITE.autoDetectLang) return (navigator.language || '').toLowerCase().startsWith('pt') ? 'pt' : 'en';
      return SITE.defaultLang || 'pt';
    })()
  };
  const raw = (path, lang) => path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), STRINGS[lang]);
  const hints = s => String(s).replace(/\{\{\s*([\s\S]+?)\s*\}\}/g, (_, x) => (SITE.SHOW_EDIT_HINTS ? `<mark class="hint">${x.replace(/^✎\s*/, '')}</mark>` : ''));
  const vars = (s, v) => (v ? String(s).replace(/\{(\w+)\}/g, (m, k) => (k in v ? v[k] : m)) : s);
  const fmt = s => (s == null ? '' : hints(s));
  function tr(path, v) {
    let s = raw(path, state.lang);
    if (s == null) s = raw(path, 'pt');
    return s == null ? '' : hints(vars(s, v));
  }
  const plain = (path, v) => strip(tr(path, v));
  const arr = path => { const a = raw(path, state.lang); return Array.isArray(a) ? a : (raw(path, 'pt') || []); };
  const loc = p => Object.assign({}, p, p[state.lang] || p.pt || {});

  function applyStatic() {
    $$('[data-i18n]').forEach(n => { n.innerHTML = tr(n.dataset.i18n); });
    $$('[data-i18n-ph]').forEach(n => n.setAttribute('placeholder', plain(n.dataset.i18nPh)));
    $$('[data-i18n-aria]').forEach(n => n.setAttribute('aria-label', plain(n.dataset.i18nAria)));
    $$('[data-email]').forEach(n => { n.textContent = SITE.email || ''; });
    $$('[data-count="works"]').forEach(n => { n.textContent = `(${pad(PROJECTS.length)})`; });
    $$('[data-count="feat"]').forEach(n => { n.textContent = `(${pad(PROJECTS.filter(p => p.featured).length)})`; });
    $$('[data-count="exps"]').forEach(n => { n.textContent = `(${pad(EXPS.length)})`; });
  }

  function setLang(lang) {
    if (!LANGS.includes(lang)) return;
    state.lang = lang;
    store.set('ea_lang', lang);
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    $$('[data-lang]').forEach(b => {
      const on = b.dataset.lang === lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on);
    });
    applyStatic();
    renderAll();
    if (current) {
      if (current.key === 'case') renderCase(current.slug);
      if (current.key === 'exp') openExp(current.slug);
      updateTitle();
    }
    afterRender();
  }
  $$('[data-lang]').forEach(b => b.addEventListener('click', () => { if (b.dataset.lang !== state.lang) setLang(b.dataset.lang); }));

  /* 2. ROTAS, CABEÇALHO E MENU ----------------------------------------------
     #/inicio · #/trabalhos · #/trabalhos/:slug · #/experimentos
     #/experimentos/:slug · #/sobre · #/contato
     (rotas com # funcionam no GitHub Pages sem configuração extra)          */
  const VIEWS = {
    inicio: 'view-inicio', trabalhos: 'view-trabalhos', case: 'view-case',
    experimentos: 'view-experimentos', exp: 'view-exp', sobre: 'view-sobre', contato: 'view-contato'
  };
  const app = $('#app');
  let current = null, transitioning = false, pending = null;
  const scrollMemory = {};

  function parseHash(h) {
    const clean = (h || '').replace(/^#\/?/, '').replace(/\/$/, '').trim();
    if (!clean || clean === 'inicio') return { key: 'inicio', slug: null };
    const [a, b] = clean.split('/');
    const base = a === 'laboratorio' ? 'experimentos' : a;
    if (base === 'trabalhos' && b) return { key: 'case', slug: b };
    if (base === 'experimentos' && b) return { key: 'exp', slug: b };
    if (VIEWS[base] && base !== 'case' && base !== 'exp') return { key: base, slug: null };
    return { key: 'inicio', slug: null };
  }
  const hashFor = p => (p.key === 'case' ? `#/trabalhos/${p.slug}` : p.key === 'exp' ? `#/experimentos/${p.slug}` : `#/${p.key}`);
  const sigFor = p => `${p.key}:${p.slug || ''}`;
  const navKeyFor = k => (k === 'case' ? 'trabalhos' : k === 'exp' ? 'experimentos' : k);

  function updateTitle() {
    if (!current) return;
    let label = plain('nav.' + navKeyFor(current.key));
    if (current.key === 'case') { const pr = PROJECTS.find(x => x.slug === current.slug); if (pr) label = strip(loc(pr).name); }
    if (current.key === 'exp') { const x = EXPS.find(e => e.slug === current.slug); if (x) label = plain(`lab.${x.key}.title`); }
    document.title = current.key === 'inicio' ? plain('meta.title') : `${label} — ${SITE.name || ''}`;
  }
  function updateNav(key) {
    const nk = navKeyFor(key);
    $$('[data-nav]').forEach(a => {
      const on = a.dataset.nav === nk;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }

  function commit(p, push) {
    const first = !current;
    if (current) scrollMemory[current.sig] = window.scrollY;
    if (p.key === 'case' && !renderCase(p.slug)) p = { key: 'trabalhos', slug: null };
    if (current && current.key === 'exp') closeExp();
    if (p.key === 'exp' && !openExp(p.slug)) p = { key: 'experimentos', slug: null };

    const sig = sigFor(p), hash = hashFor(p);
    if (location.hash !== hash) {
      if (push) history.pushState(null, '', hash); else history.replaceState(null, '', hash);
    }
    $$('.view').forEach(sec => sec.classList.toggle('is-active', sec.id === VIEWS[p.key]));
    hidePeek();
    current = { key: p.key, slug: p.slug, sig };
    updateNav(p.key);
    updateTitle();
    if (p.key === 'experimentos') mountField();
    const keep = ['inicio', 'trabalhos', 'experimentos'].includes(p.key);
    window.scrollTo(0, keep ? (scrollMemory[sig] || 0) : 0);
    showHeader();

    if (!first) {
      const h = $(`#${VIEWS[p.key]} h1`);
      if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
    }
    document.body.classList.toggle('ft-compact', ['experimentos', 'exp', 'sobre'].includes(p.key));
    requestAnimationFrame(() => { afterRender(); if (p.key === 'inicio') Pen.size(); wake(); });
  }

  function go(hash, opts = {}) {
    const push = opts.push !== false;
    const p = parseHash(hash);
    closeMenu();
    if (current && current.sig === sigFor(p)) {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      return;
    }
    if (transitioning) { pending = { hash, push }; return; }
    if (!current || opts.instant || reduceMotion) { commit(p, push); return; }
    transitioning = true;
    app.classList.add('is-leaving');
    setTimeout(() => {
      commit(p, push);
      app.classList.remove('is-leaving');
      transitioning = false;
      if (pending) { const nx = pending; pending = null; go(nx.hash, { push: nx.push }); }
    }, 230);
  }

  document.addEventListener('click', e => {
    if (e.target.closest('[data-placeholder-link]')) { e.preventDefault(); return; }
    const a = e.target.closest('a[href^="#/"]');
    if (!a) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
    e.preventDefault();
    go(a.getAttribute('href'));
  });
  window.addEventListener('hashchange', () => go(location.hash || '#/inicio', { push: false }));

  // Cabeçalho some ao rolar para baixo e volta ao rolar para cima
  const hd = $('#hd');
  let lastY = 0;
  function showHeader() { hd.classList.remove('is-hidden'); lastY = window.scrollY; }
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (document.body.classList.contains('menu-open')) return;
    if (y > 160 && y > lastY + 6) hd.classList.add('is-hidden');
    else if (y < lastY - 6 || y < 160) hd.classList.remove('is-hidden');
    lastY = y;
  }, { passive: true });

  // Menu do celular
  const menu = $('#menu'), menuBtn = $('#menu-btn');
  function closeMenu() {
    if (menu.hidden) return;
    menu.hidden = true;
    document.body.classList.remove('menu-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.innerHTML = tr('nav.menu');
  }
  menuBtn.addEventListener('click', () => {
    if (!menu.hidden) { closeMenu(); return; }
    menu.hidden = false;
    document.body.classList.add('menu-open');
    menuBtn.setAttribute('aria-expanded', 'true');
    menuBtn.innerHTML = tr('nav.close');
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  /* 3. CURSOR — seta de ferramenta de design (CSS) + etiqueta com a ação ---
     A seta em si é desenhada no style.css (seção 2). Aqui só a etiqueta que
     acompanha o cursor, como o crachá de nome de quem edita junto no Figma. */
  const Cursor = (() => {
    const tag = $('#cursor-tag');
    let override = null, hoverLabel = '', overEl = null, shown = '';
    const api = { set() {}, reset() {} };
    if (!finePointer) return api;
    document.documentElement.classList.add('has-cursor');
    const tagText = el('span');
    tag.appendChild(tagText);
    function paint() {
      const lbl = (override != null ? override : hoverLabel) || '';
      if (lbl === shown) return;
      shown = lbl;
      if (lbl) tagText.textContent = lbl;
      tag.classList.toggle('has-label', !!lbl);
    }
    api.set = lbl => { override = lbl; paint(); };
    api.reset = () => { overEl = null; hoverLabel = ''; paint(); };

    window.addEventListener('pointermove', e => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      tag.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    }, { passive: true });

    const HOVERABLE = '[data-cursor], a, button, [role="button"], label, input[type="range"], select';
    document.addEventListener('pointerover', e => {
      const h = e.target.closest(HOVERABLE);
      if (h === overEl) return;
      overEl = h;
      const key = h && h.dataset.cursor;
      hoverLabel = key ? (key.charAt(0) === '@' ? plain(key.slice(1)) : key) : '';
      paint();
    });
    document.addEventListener('mouseout', e => { if (!e.relatedTarget) tag.classList.add('is-off'); });
    document.addEventListener('mouseover', () => tag.classList.remove('is-off'));
    return api;
  })();

  /* 5. HERO — forma vetorial editável, como a ferramenta Caneta -------------
     Pontos (quadrados) e alças (bolinhas) dá para arrastar. A forma respira
     devagar sozinha. Duplo clique volta ao desenho original.                */
  const Pen = (() => {
    const hero = $('#hero'), cv = $('#pen'), ctx = cv.getContext('2d');
    const ACC = '#9fd0f5', INK = '#efece6', BG = '#121212';
    const N = 5;
    let W = 0, H = 0, D = 1, R = 150, cx = 0, cy = 0, lastW = 0;
    let pts = [], base = [], cur = [], path = null;
    let drag = null, hover = null, edited = false, resetting = false, calm = 1, calmTo = 1, lastLabel;
    const touchy = !finePointer;

    function build() {
      const k = (4 / 3) * Math.tan(Math.PI / (2 * N));
      pts = [];
      for (let i = 0; i < N; i++) {
        const a = -Math.PI / 2 + (i / N) * Math.PI * 2 + (i % 2 ? 0.14 : -0.06);
        const rr = R * (i % 2 ? 0.84 : 1.08);
        const L = rr * k * (i === 3 ? 1.45 : 1.05);
        pts.push({
          hx: cx + Math.cos(a) * rr, hy: cy + Math.sin(a) * rr,
          ox: -Math.sin(a) * L, oy: Math.cos(a) * L,
          ph: i * 1.7, sp: 0.45 + (i % 3) * 0.16
        });
      }
      base = pts.map(p => Object.assign({}, p));
      edited = false;
    }
    function size() {
      if (!hero.offsetParent) return;
      const f = fitCanvas(cv, hero, 2);
      W = f.w; H = f.h; D = f.d;
      if (!pts.length || Math.abs(W - lastW) > 40) {
        R = clamp(Math.min(W, H) * 0.2, 70, 210);
        cx = W < 760 ? W * 0.6 : W * 0.71;
        cy = W < 760 ? H * 0.3 : H * 0.4;
        build();
        lastW = W;
      }
      draw(performance.now() / 1000);
      wake();
    }

    // Posições do quadro atual (base + respiração)
    function live(t) {
      return pts.map((p, i) => {
        const m = (reduceMotion || (drag && drag.i === i)) ? 0 : calm;
        const x = p.hx + Math.sin(t * p.sp + p.ph) * R * 0.07 * m;
        const y = p.hy + Math.cos(t * p.sp * 0.8 + p.ph) * R * 0.07 * m;
        const r = Math.sin(t * p.sp * 0.6 + p.ph) * 0.2 * m, c = Math.cos(r), s = Math.sin(r);
        const ox = p.ox * c - p.oy * s, oy = p.ox * s + p.oy * c;
        return { x, y, ox: x + ox, oy: y + oy, ix: x - ox, iy: y - oy };
      });
    }
    const bez = (a, b, c, d, t) => { const u = 1 - t; return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d; };
    function roundRect(x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
    }

    function draw(t) {
      if (!W) return;
      cur = live(t);
      ctx.setTransform(D, 0, 0, D, 0, 0);
      ctx.clearRect(0, 0, W, H);

      // Caminho
      path = new Path2D();
      path.moveTo(cur[0].x, cur[0].y);
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (let i = 0; i < N; i++) {
        const a = cur[i], b = cur[(i + 1) % N];
        path.bezierCurveTo(a.ox, a.oy, b.ix, b.iy, b.x, b.y);
        for (let k = 0; k <= 16; k++) {
          const u = k / 16, X = bez(a.x, a.ox, b.ix, b.x, u), Y = bez(a.y, a.oy, b.iy, b.y, u);
          if (X < x0) x0 = X; if (X > x1) x1 = X; if (Y < y0) y0 = Y; if (Y > y1) y1 = Y;
        }
      }
      path.closePath();
      ctx.fillStyle = 'rgba(159, 208, 245, 0.09)';
      ctx.fill(path);
      ctx.lineWidth = 1.5; ctx.strokeStyle = ACC; ctx.stroke(path);

      // Caixa de seleção, nome da camada e medidas
      const bx = Math.round(x0) + 0.5, by = Math.round(y0) + 0.5, bw = Math.round(x1 - x0), bh = Math.round(y1 - y0);
      ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(159, 208, 245, 0.5)';
      ctx.strokeRect(bx, by, bw, bh);
      [[bx, by], [bx + bw, by], [bx, by + bh], [bx + bw, by + bh]].forEach(([X, Y]) => {
        ctx.fillStyle = BG; ctx.fillRect(X - 3, Y - 3, 6, 6);
        ctx.strokeStyle = ACC; ctx.strokeRect(X - 3, Y - 3, 6, 6);
      });
      ctx.font = '500 11px "Geist Mono", ui-monospace, monospace';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(159, 208, 245, 0.8)'; ctx.textAlign = 'left';
      ctx.fillText(plain('hero.layer'), bx, by - 12);
      const label = `${bw} × ${bh}`, tw = ctx.measureText(label).width;
      roundRect(bx + bw / 2 - tw / 2 - 6, by + bh + 8, tw + 12, 18, 3);
      ctx.fillStyle = ACC; ctx.fill();
      ctx.fillStyle = '#0c1a24'; ctx.textAlign = 'center';
      ctx.fillText(label, bx + bw / 2, by + bh + 17.5);

      // Alças
      const active = i => (hover && hover.i === i) || (drag && drag.i === i);
      cur.forEach((p, i) => {
        ctx.globalAlpha = active(i) ? 1 : 0.4;
        ctx.lineWidth = 1; ctx.strokeStyle = ACC;
        ctx.beginPath(); ctx.moveTo(p.ix, p.iy); ctx.lineTo(p.x, p.y); ctx.lineTo(p.ox, p.oy); ctx.stroke();
        [[p.ix, p.iy, 'in'], [p.ox, p.oy, 'out']].forEach(([X, Y, k]) => {
          const on = (hover && hover.i === i && hover.kind === k) || (drag && drag.i === i && drag.kind === k);
          ctx.beginPath(); ctx.arc(X, Y, on ? 4.5 : 3.5, 0, Math.PI * 2);
          ctx.fillStyle = on ? ACC : BG; ctx.fill(); ctx.stroke();
        });
      });
      ctx.globalAlpha = 1;

      // Pontos
      cur.forEach((p, i) => {
        const on = active(i) && (hover ? hover.kind === 'p' : drag && drag.kind === 'p');
        const sz = on ? 10 : 8;
        ctx.fillStyle = on ? ACC : INK;
        ctx.fillRect(p.x - sz / 2, p.y - sz / 2, sz, sz);
        ctx.lineWidth = 1.5; ctx.strokeStyle = ACC;
        ctx.strokeRect(p.x - sz / 2, p.y - sz / 2, sz, sz);
      });
    }

    // Interação
    const local = e => { const b = hero.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
    function pick(x, y) {
      const r = touchy ? 24 : 12;
      let best = null, bd = r;
      cur.forEach((p, i) => {
        [['p', p.x, p.y, -4], ['out', p.ox, p.oy, 0], ['in', p.ix, p.iy, 0]].forEach(([kind, X, Y, bias]) => {
          const d = Math.hypot(x - X, y - Y) + bias;
          if (d < bd) { bd = d; best = { i, kind, X, Y }; }
        });
      });
      return best;
    }
    function inside(x, y) {
      if (!path) return false;
      ctx.setTransform(D, 0, 0, D, 0, 0);
      return ctx.isPointInPath(path, x * D, y * D);
    }
    function labelFor(x, y) {
      if (drag) return plain(drag.kind === 'p' ? 'cursor.point' : 'cursor.handle');
      if (hover) return plain(hover.kind === 'p' ? 'cursor.point' : 'cursor.handle');
      if (edited && inside(x, y)) return plain('cursor.undo');
      return null;
    }
    function setLabel(l) { if (l !== lastLabel) { lastLabel = l; Cursor.set(l); } }

    hero.addEventListener('pointermove', e => {
      const [x, y] = local(e);
      calmTo = 0.25;
      if (drag) {
        const p = pts[drag.i], nx = x - drag.gx, ny = y - drag.gy;
        if (drag.kind === 'p') { p.hx = clamp(nx, 8, W - 8); p.hy = clamp(ny, 8, H - 8); }
        else {
          const sg = drag.kind === 'out' ? 1 : -1;
          p.ox = sg * (nx - p.hx); p.oy = sg * (ny - p.hy);
        }
        edited = true; resetting = false;
      } else {
        const h = pick(x, y);
        hover = h ? { i: h.i, kind: h.kind } : null;
        hero.classList.toggle('is-grab', !!h);
      }
      setLabel(labelFor(x, y));
      if (reduceMotion) draw(0);
      wake();
    });
    hero.addEventListener('pointerleave', () => { if (drag) return; hover = null; calmTo = 1; hero.classList.remove('is-grab'); setLabel(null); wake(); });
    hero.addEventListener('pointerdown', e => {
      const [x, y] = local(e);
      const h = pick(x, y);
      if (!h) return;
      drag = { i: h.i, kind: h.kind, gx: x - h.X, gy: y - h.Y };
      hover = null;
      hero.classList.add('is-dragging');
      try { hero.setPointerCapture(e.pointerId); } catch (err) {}
      e.preventDefault();
      setLabel(labelFor(x, y));
      wake();
    });
    const release = e => {
      if (!drag) return;
      drag = null;
      hero.classList.remove('is-dragging');
      const [x, y] = local(e);
      if (e.pointerType !== 'mouse') { hover = null; calmTo = 1; setLabel(null); }
      else { const h = pick(x, y); hover = h ? { i: h.i, kind: h.kind } : null; setLabel(labelFor(x, y)); }
      if (reduceMotion) draw(0);
      wake();
    };
    hero.addEventListener('pointerup', release);
    hero.addEventListener('pointercancel', release);
    hero.addEventListener('dblclick', e => {
      if (!edited) return;
      const [x, y] = local(e);
      if (!inside(x, y) && !pick(x, y)) return;
      resetting = true; edited = false;
      setLabel(null);
      if (reduceMotion) { pts = base.map(p => Object.assign({}, p)); resetting = false; draw(0); }
      wake();
    });
    // No celular: impede a rolagem só quando o dedo começa num ponto ou alça
    hero.addEventListener('touchstart', e => {
      const t = e.touches[0]; if (!t) return;
      const [x, y] = local(t);
      if (pick(x, y)) e.preventDefault();
    }, { passive: false });

    watch(hero);
    tasks.add(t => {
      if (!current || current.key !== 'inicio' || !W) return false;
      if (reduceMotion) return false;
      if (!visible(hero) && !drag) return false;
      calm += (calmTo - calm) * 0.05;
      if (resetting) {
        let done = true;
        pts.forEach((p, i) => {
          const b = base[i];
          ['hx', 'hy', 'ox', 'oy'].forEach(k => { p[k] += (b[k] - p[k]) * 0.14; if (Math.abs(b[k] - p[k]) > 0.3) done = false; });
        });
        if (done) { pts = base.map(p => Object.assign({}, p)); resetting = false; }
      }
      draw(t);
      return true;
    });
    window.addEventListener('resize', () => { clearTimeout(size._t); size._t = setTimeout(size, 120); });
    return { size, draw };
  })();

  /* 6. INÍCIO --------------------------------------------------------------- */
  const SHAPES = {
    bola: '<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="8.5" style="fill:var(--accent)"/></svg>',
    quadrado: '<svg viewBox="0 0 20 20"><rect x="3.5" y="3.5" width="13" height="13" rx="1.5" transform="rotate(14 10 10)" style="fill:#f4b39b"/></svg>',
    rabisco: '<svg viewBox="0 0 30 20"><path d="M2 13 Q6 3 11 10 T20 10 T28 5" style="fill:none;stroke:var(--accent);stroke-width:2.8;stroke-linecap:round"/></svg>',
    estrela: '<svg viewBox="0 0 20 20"><path d="M10 0 L12 7 L19 5 L13.5 10 L19 15 L12 13 L10 20 L8 13 L1 15 L6.5 10 L1 5 L8 7 Z" style="fill:#cbb8f7"/></svg>'
  };
  const SHAPE_COLORS = ['#9fd0f5', '#f4b39b', '#cbb8f7', '#bfe3a5', '#f6d36b'];
  const shapes = html => html.replace(/\[\[(\w+)\]\]/g, (m, k) => (SHAPES[k] ? `<span class="shape shape--${k}" aria-hidden="true">${SHAPES[k]}</span>` : ''));

  // Separa o texto em palavras para acender uma por uma conforme a rolagem
  function wordify(root) {
    const walk = node => {
      Array.from(node.childNodes).forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            frag.appendChild(el('span', 'w', esc(part)));
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) {
          if (n.matches('mark, .shape')) n.classList.add('w');
          else walk(n);
        }
      });
    };
    walk(root);
    root._words = $$('.w', root);
    root._on = -1;
  }
  const introEl = $('#intro-text');
  function renderIntro() {
    introEl.innerHTML = shapes(tr('intro.text'));
    wordify(introEl);
    $('#lab-line').innerHTML = shapes(tr('home.labLine'));
    $$('.shape--bola').forEach(s => s.addEventListener('pointerenter', () => {
      const c = s.querySelector('circle');
      c.style.fill = SHAPE_COLORS[(SHAPE_COLORS.indexOf(c.style.fill) + 1 + Math.floor(Math.random() * 4)) % SHAPE_COLORS.length];
    }));
    updateIntro();
  }
  function updateIntro() {
    if (!current || current.key !== 'inicio' || !introEl._words) return;
    const words = introEl._words;
    const b = introEl.getBoundingClientRect(), vh = window.innerHeight;
    const prog = reduceMotion ? 1 : clamp((vh * 0.82 - b.top) / (b.height + vh * 0.12), 0, 1);
    const on = Math.round(prog * words.length);
    if (on === introEl._on) return;
    introEl._on = on;
    words.forEach((w, i) => w.classList.toggle('on', i < on));
  }

  /* Capas provisórias (usadas enquanto o projeto não tem "image") ----------- */
  const SVG = (inner, bg) => `<svg viewBox="0 0 640 440" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="640" height="440" fill="${bg}"/>${inner}</svg>`;
  const D_ = 'font-family="Bricolage, sans-serif"', M_ = 'font-family="Geist Mono, monospace"';
  const A_ = 'font-family="Bricolage, sans-serif"';
  const COVERS = {
    // Esquema do template da thumb: marca na vertical, título em 2 linhas de largura igual, linha e tarja amarelas
    'thumb-live-segunda': SVG(`<defs><linearGradient id="tb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a2a2a"/><stop offset="1" stop-color="#0d0d0d"/></linearGradient></defs>
      <rect x="40" y="60" width="560" height="315" fill="url(#tb)"/>
      <circle cx="500" cy="150" r="120" fill="#EFBE4F" opacity=".08"/>
      <text transform="translate(108 300) rotate(-90)" fill="#fff" ${A_} font-weight="800" font-size="44" letter-spacing="2">AUVP</text>
      <text x="138" y="196" fill="#fff" ${A_} font-weight="700" font-size="34" textLength="300" lengthAdjust="spacingAndGlyphs">TÍTULO DA LIVE</text>
      <text x="138" y="238" fill="#fff" ${A_} font-weight="700" font-size="34" textLength="300" lengthAdjust="spacingAndGlyphs">EM DUAS LINHAS</text>
      <rect x="138" y="252" width="300" height="3" fill="#EFBE4F"/>
      <rect x="138" y="266" width="188" height="20" fill="#EFBE4F"/>
      <text x="146" y="280" fill="#0d0d0d" ${M_} font-size="10" font-weight="600">ATUALIZAÇÃO DE MERCADO</text>
      <text x="138" y="306" fill="#fff" opacity=".7" ${M_} font-size="10">SEGUNDA-FEIRA // 19 HORAS</text>
      <g stroke="#9fd0f5" stroke-width="1" fill="none" opacity=".9"><path d="M138 152 v-10 M438 152 v-10 M138 147 H438"/><path d="M60 125 h72 M60 125 v8 M60 305 h72 M60 305 v-8" stroke-dasharray="3 3"/></g>
      <rect x="258" y="138" width="60" height="16" rx="3" fill="#9fd0f5"/><text x="288" y="150" text-anchor="middle" fill="#0c1a24" ${M_} font-size="9">300 = 300</text>
      <text x="40" y="44" fill="#8d8a83" ${M_} font-size="11">1920 × 1080 · ANEK LATIN</text>
      <text x="600" y="404" text-anchor="end" fill="#8d8a83" ${M_} font-size="11">FUNDO TROCA TODA SEMANA</text>`, '#161616')
  };
  function defaultCover(p) {
    const [a = '#1a1a1a', b = '#9fd0f5', c = '#f2efe9'] = p.palette || [];
    return SVG(`<circle cx="470" cy="200" r="140" fill="${b}"/><rect x="60" y="270" width="260" height="96" rx="14" fill="${c}"/><text x="60" y="96" fill="${c}" ${D_} font-weight="800" font-size="38">${esc(strip(loc(p).name))}</text>`, a);
  }
  function coverInner(p, src) {
    const L = loc(p);
    if (src) return `<img src="${esc(asset(src))}" alt="${esc(strip(L.name))}" loading="lazy" decoding="async">`;
    if (p.image) return `<img src="${esc(asset(p.image))}" alt="${esc(strip(L.name))} — ${esc(strip(L.tagline))}" loading="lazy" decoding="async">`;
    return COVERS[p.slug] || defaultCover(p);
  }
  // Imagem com parallax. kind: 'a' (capa) | 'b' (detalhe) | 'hero'
  function artBox(p, cls, speed, kind) {
    const gal = (p.gallery || []).filter(Boolean);
    const isDetail = kind === 'b' && !gal[0];
    const inner = kind === 'b' ? coverInner(p, gal[0]) : coverInner(p);
    const seed = p.slug.length;
    const style = isDetail ? ` style="--ox:${20 + (seed * 13) % 60}%;--oy:${25 + (seed * 7) % 50}%"` : '';
    return `<div class="art ${isDetail ? 'art--detail ' : ''}${cls || ''}" data-speed="${speed}"${style}><div class="art__p"><div class="art__z">${inner}</div></div></div>`;
  }

  // Parallax suave das imagens
  let parQueued = false;
  function updateParallax() {
    parQueued = false;
    if (reduceMotion) return;
    const vh = window.innerHeight;
    $$('.view.is-active .art[data-speed]').forEach(a => {
      const r = a.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      const off = ((r.top + r.height / 2) - vh / 2) * -parseFloat(a.dataset.speed);
      a.firstElementChild.style.transform = `translate3d(0, ${off.toFixed(1)}px, 0)`;
    });
  }
  window.addEventListener('scroll', () => {
    if (!parQueued) { parQueued = true; requestAnimationFrame(() => { updateParallax(); updateIntro(); }); }
  }, { passive: true });

  /* 7. TRABALHOS ------------------------------------------------------------ */
  function projHTML(rawP, i, total) {
    const p = loc(rawP);
    return `
      <a class="proj proj--${i % 3}" href="#/trabalhos/${p.slug}" data-cursor="@cursor.view" data-reveal>
        ${artBox(rawP, 'proj__a', 0.06, 'a')}
        ${artBox(rawP, 'proj__b', 0.16, 'b')}
        <div class="proj__text">
          <h3 class="proj__title">${p.name}</h3>
          <div class="proj__meta mono"><span>${pad(i + 1)} / ${pad(total)}</span><b>${p.tagline}</b><span>${tr('work.cats.' + p.category)}</span><span>${p.year}</span></div>
        </div>
      </a>`;
  }
  function renderFeatured() {
    const feats = PROJECTS.filter(p => p.featured);
    $('#featured').innerHTML = feats.map((p, i) => projHTML(p, i, feats.length)).join('');
  }

  const worksEl = $('#works'), peek = $('#peek'), peekArt = $('#peek-art');
  let workMode = 'comp', peekIdx = -1;
  function hidePeek() { peek.classList.remove('is-shown'); }
  function renderWorks() {
    peekIdx = -1;
    if (workMode === 'comp') {
      worksEl.className = 'comp';
      worksEl.innerHTML = PROJECTS.map((p, i) => projHTML(p, i, PROJECTS.length)).join('');
    } else {
      worksEl.className = 'idx';
      worksEl.innerHTML = PROJECTS.map((rawP, i) => {
        const p = loc(rawP);
        return `
        <a class="idx-row" href="#/trabalhos/${p.slug}" data-peek="${i}" data-cursor="@cursor.view">
          <span class="idx-row__n mono">${pad(i + 1)}</span>
          <span class="idx-row__t">${p.name}</span>
          <span class="idx-row__m mono">${tr('work.cats.' + p.category)} · ${p.year}</span>
          <span class="idx-row__art art"><span class="art__z">${coverInner(rawP)}</span></span>
        </a>`;
      }).join('');
    }
    hidePeek();
  }
  const modeComp = $('#mode-comp'), modeIndex = $('#mode-index');
  function setMode(m) {
    workMode = m;
    modeComp.classList.toggle('is-on', m === 'comp'); modeComp.setAttribute('aria-pressed', m === 'comp');
    modeIndex.classList.toggle('is-on', m === 'index'); modeIndex.setAttribute('aria-pressed', m === 'index');
    renderWorks(); afterRender();
  }
  modeComp.addEventListener('click', () => setMode('comp'));
  modeIndex.addEventListener('click', () => setMode('index'));

  // Prévia que segue o cursor no modo Índice (inclina conforme a velocidade)
  if (finePointer) {
    let qx = 0, qy = 0, lx = 0, rot = 0, queued = false;
    const place = () => {
      queued = false;
      const w = peek.offsetWidth || 300;
      peek.style.setProperty('--px', `${qx + 90 + w > window.innerWidth - 20 ? qx - w - 90 : qx + 90}px`);
      peek.style.setProperty('--py', `${qy - w * 0.38}px`);
      peek.style.setProperty('--pr', `${rot.toFixed(1)}deg`);
    };
    worksEl.addEventListener('pointerover', e => {
      const row = e.target.closest('[data-peek]');
      if (!row) return;
      const i = +row.dataset.peek;
      if (i !== peekIdx) { peekArt.innerHTML = coverInner(PROJECTS[i]); peekIdx = i; }
      if (!peek.classList.contains('is-shown')) { qx = e.clientX; qy = e.clientY; place(); }
      peek.classList.add('is-shown');
    });
    worksEl.addEventListener('pointermove', e => {
      if (workMode !== 'index') return;
      rot = clamp((e.clientX - lx) * 0.6, -10, 10); lx = e.clientX;
      qx = e.clientX; qy = e.clientY;
      if (!queued) { queued = true; requestAnimationFrame(place); }
    });
    worksEl.addEventListener('pointerout', e => {
      const to = e.relatedTarget;
      if (!to || !to.closest || !to.closest('[data-peek]')) hidePeek();
    });
  }

  /* 8. PÁGINA DE PROJETO ---------------------------------------------------- */
  const caseEl = $('#case');
  function renderCase(slug) {
    const idx = PROJECTS.findIndex(p => p.slug === slug);
    if (idx === -1) return false;
    const rawP = PROJECTS[idx], p = loc(rawP), next = loc(PROJECTS[(idx + 1) % PROJECTS.length]);
    const gallery = (rawP.gallery || []).filter(Boolean);
    const quote = fmt(p.testimonial || '');
    const sec = (label, body) => `<section class="case-sec" data-reveal><h2>${label}</h2><div>${body}</div></section>`;

    caseEl.innerHTML = `
      <div class="case-top mono">
        <a href="#/trabalhos" data-cursor="@cursor.back">${tr('case.back')}</a>
        <span>${tr('case.counter', { n: pad(idx + 1), total: pad(PROJECTS.length) })}</span>
      </div>
      <h1 class="case-title">${p.name}</h1>
      <p class="case-tagline">${p.tagline}</p>
      <dl class="case-meta">
        <div><dt>${tr('case.client')}</dt><dd>${p.client}</dd></div>
        <div><dt>${tr('case.role')}</dt><dd>${p.role}</dd></div>
        <div><dt>${tr('case.year')}</dt><dd>${p.year} · ${tr('work.cats.' + p.category)}</dd></div>
        <div><dt>${tr('case.deliverables')}</dt><dd>${(p.deliverables || []).join('<br>')}</dd></div>
      </dl>
      ${artBox(rawP, 'case-hero', 0.05, 'hero')}
      ${sec(tr('case.challenge'), `<p class="case-text">${fmt(p.summary)} ${fmt(p.challenge)}</p>`)}
      ${sec(tr('case.solution'), `<p class="case-text">${fmt(p.solution)}</p>${rawP.link
        ? `<a class="case-live mono" href="${esc(rawP.link)}" target="_blank" rel="noopener noreferrer" data-cursor="@cursor.open">${tr('case.live')}</a>`
        : `<p class="case-live">${tr('case.liveHint')}</p>`}`)}
      ${sec(tr('case.results'), `<div class="results">${(p.results || []).map((r, i) => `<p class="result"><span>${pad(i + 1)}</span>${fmt(r)}</p>`).join('')}</div>`)}
      ${sec(`${tr('case.palette')}<span class="copied" aria-live="polite">${tr('case.copied')}</span>`,
        `<div class="swatches">${(rawP.palette || []).map(hex => `<button type="button" class="swatch" data-copy-hex="${hex}" data-cursor="@cursor.copy"><i style="background:${hex}"></i>${hex}</button>`).join('')}</div>`)}
      ${quote ? sec(tr('case.quote'), `<blockquote class="quote">${quote}</blockquote>`) : ''}
      ${gallery.length
        ? sec(tr('case.process'), `<div class="gallery">${gallery.map(src => `<img src="${esc(asset(src))}" alt="${esc(strip(p.name))}" loading="lazy" decoding="async">`).join('')}</div>`)
        : sec(tr('case.process'), `<p class="case-text">${tr('case.processHint')}</p>`)}
      <a class="case-next" href="#/trabalhos/${next.slug}" data-cursor="@cursor.next">
        <span class="kicker">${tr('case.next')} →</span>
        <span class="case-next__t">${next.name}</span>
      </a>`;
    return true;
  }
  caseEl.addEventListener('click', e => {
    const b = e.target.closest('[data-copy-hex]');
    if (!b) return;
    copyText(b.dataset.copyHex);
    const fb = $('.copied', caseEl);
    if (fb) { fb.classList.add('is-on'); clearTimeout(fb._t); fb._t = setTimeout(() => fb.classList.remove('is-on'), 1600); }
  });

  /* 9. EXPERIMENTOS ---------------------------------------------------------
     Cada experimento é uma função make(stage, { mini, controls }) que devolve
     { tick(t), resize(), destroy() }. "mini" = prévia viva na visão geral.   */
  function onResize(box, fn) {
    if (!('ResizeObserver' in window)) { window.addEventListener('resize', fn); return () => window.removeEventListener('resize', fn); }
    const ro = new ResizeObserver(() => fn());
    ro.observe(box);
    return () => ro.disconnect();
  }
  const range = (label, min, max, val) => {
    const l = el('label', null, `<span>${label}</span>`);
    const i = el('input'); i.type = 'range'; i.min = min; i.max = max; i.value = val;
    l.appendChild(i);
    return [l, i];
  };
  const tbtn = label => el('button', 'tbtn', label);

  // EXP 01 — Tipografia elástica (onda + peso variável perto do cursor)
  function makeKin(stage, o) {
    const box = el('div', 'xp-kin'), out = el('div', 'xp-kin__out');
    box.appendChild(out); stage.appendChild(box);
    let spans = [], sp = 1.2, amp = 0.16, wt = 0.6, size = 60, mx = -9999, my = -9999;
    let text = plain('lab.kin.word');
    function build() {
      out.replaceChildren(...Array.from(text).map(ch => { const s = el('span'); s.textContent = ch === ' ' ? ' ' : ch; return s; }));
      spans = Array.from(out.children);
      resize();
    }
    function resize() {
      const w = stage.clientWidth, h = stage.clientHeight;
      size = Math.max(14, Math.min(h * 0.46, (w * 0.86) / Math.max(3, text.length * 0.66)));
      out.style.setProperty('--kin-size', size + 'px');
    }
    stage.addEventListener('pointermove', e => { const b = stage.getBoundingClientRect(); mx = e.clientX - b.left; my = e.clientY - b.top; });
    stage.addEventListener('pointerleave', () => { mx = my = -9999; });
    if (o.controls) {
      const inp = el('input', 'tinput'); inp.maxLength = 14; inp.value = text; inp.placeholder = plain('lab.kin.placeholder');
      inp.addEventListener('input', () => { text = (inp.value.trim() || plain('lab.kin.word')).toUpperCase(); build(); });
      const [l1, r1] = range(plain('lab.kin.speed'), 2, 40, 12);
      const [l2, r2] = range(plain('lab.kin.amp'), 0, 40, 16);
      const [l3, r3] = range(plain('lab.kin.weight'), 0, 100, 60);
      r1.addEventListener('input', () => { sp = r1.value / 10; });
      r2.addEventListener('input', () => { amp = r2.value / 100; });
      r3.addEventListener('input', () => { wt = r3.value / 100; });
      o.controls.append(inp, l1, l2, l3);
    }
    build();
    const off = onResize(stage, resize);
    return {
      tick(t) {
        const sb = mx > -999 ? stage.getBoundingClientRect() : null;
        for (let i = 0; i < spans.length; i++) {
          const s = spans[i];
          const y = Math.sin(t * 1.4 * sp + i * 0.55) * amp * size;
          const sk = Math.cos(t * 1.4 * sp + i * 0.45) * 12 * amp * 4;
          let w = 300 + 420 * wt * (0.5 + 0.5 * Math.sin(t * sp + i * 0.8));
          if (sb) {
            const r = s.getBoundingClientRect();
            const d = Math.hypot(mx - (r.left - sb.left + r.width / 2), my - (r.top - sb.top + r.height / 2));
            w += Math.max(0, 1 - d / (size * 1.6)) * 500;
          }
          s.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) skewX(${sk.toFixed(1)}deg)`;
          s.style.fontWeight = Math.round(clamp(w, 200, 800));
        }
        return true;
      },
      resize, destroy() { off(); box.remove(); }
    };
  }

  // EXP 02 — Malha harmônica
  const HARM = [
    { cols: ['#9fd0f5', '#4f84ad', '#efece6'], freq: 0.016 },
    { cols: ['#efece6', '#6f6f6f', '#9fd0f5'], freq: 0.024 },
    { cols: ['#9fd0f5', '#efece6', '#2f5677'], freq: 0.011 },
    { cols: ['#f6d36b', '#f4b39b', '#cbb8f7'], freq: 0.019 }
  ];
  function makeHarm(stage, o) {
    const cv = el('canvas', 'xp-canvas'), ctx = cv.getContext('2d');
    stage.appendChild(cv);
    let idx = o.mini ? 0 : 3, my = 0.5, f = fitCanvas(cv, stage), nameEl = null;
    const next = () => { idx = (idx + 1) % HARM.length; if (nameEl) nameEl.textContent = arr('lab.harm.palettes')[idx] || ''; };
    stage.addEventListener('pointermove', e => { const b = stage.getBoundingClientRect(); my = (e.clientY - b.top) / Math.max(1, b.height); });
    if (o.controls) {
      stage.addEventListener('click', next);
      const b = tbtn(plain('lab.harm.newSeed')); b.addEventListener('click', next);
      nameEl = el('span', null, arr('lab.harm.palettes')[idx] || '');
      o.controls.append(b, nameEl);
      stage.dataset.cursor = '@cursor.play';
    }
    const off = onResize(stage, () => { f = fitCanvas(cv, stage); });
    return {
      tick(t) {
        const { w, h, d } = f, pal = HARM[idx];
        ctx.setTransform(d, 0, 0, d, 0, 0);
        ctx.fillStyle = '#0a0a0a'; ctx.fillRect(0, 0, w, h);
        const k = w / 640;
        for (let l = 0; l < 15; l++) {
          ctx.beginPath();
          ctx.strokeStyle = pal.cols[l % pal.cols.length];
          ctx.lineWidth = (l % 3 === 0 ? 2 : 1) * Math.max(0.6, k);
          ctx.globalAlpha = 0.3 + (l / 15) * 0.7;
          for (let x = 0; x <= w; x += 8) {
            const wave = Math.sin((x / k) * pal.freq + t * 2 + l * 0.35) * (16 + my * 34) * k;
            const y = h * 0.2 + (l / 15) * (h * 0.6) + wave;
            if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
        return true;
      },
      resize() { f = fitCanvas(cv, stage); }, destroy() { off(); cv.remove(); }
    };
  }

  // EXP 03 — Física elástica
  function makeSpring(stage, o) {
    const cv = el('canvas', 'xp-canvas'), ctx = cv.getContext('2d');
    stage.appendChild(cv);
    let f = fitCanvas(cv, stage), nx = -1, ny = -1, vx = 14, vy = -9, drag = false, k = 9, fr = 88, nextThrow = 1.5;
    const throwIt = () => { vx = (Math.random() > 0.5 ? 1 : -1) * (18 + Math.random() * 14) * (f.w / 600); vy = (Math.random() - 0.5) * 30 * (f.w / 600); };
    if (o.controls) {
      stage.dataset.cursor = '@cursor.drag';
      const pos = e => { const b = stage.getBoundingClientRect(); nx = e.clientX - b.left; ny = e.clientY - b.top; };
      stage.addEventListener('pointerdown', e => { drag = true; try { stage.setPointerCapture(e.pointerId); } catch (err) {} pos(e); vx = vy = 0; });
      stage.addEventListener('pointermove', e => { if (drag) pos(e); });
      const up = () => { drag = false; };
      stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
      const [l1, r1] = range(plain('lab.spring.tension'), 2, 25, 9);
      const [l2, r2] = range(plain('lab.spring.friction'), 75, 96, 88);
      r1.addEventListener('input', () => { k = +r1.value; });
      r2.addEventListener('input', () => { fr = +r2.value; });
      const b = tbtn(plain('lab.spring.throw')); b.addEventListener('click', throwIt);
      o.controls.append(l1, l2, b);
    }
    const off = onResize(stage, () => { f = fitCanvas(cv, stage); });
    return {
      tick(t) {
        const { w, h, d } = f, ax = w / 2, ay = h / 2, s = Math.min(w, h) / 400;
        if (nx < 0) { nx = w * 0.7; ny = h * 0.5; }
        if (o.mini && t > nextThrow) { throwIt(); nextThrow = t + 2.6; }
        if (!drag) {
          vx = (vx + (ax - nx) * k * 0.008) * fr * 0.01;
          vy = (vy + (ay - ny) * k * 0.008) * fr * 0.01;
          nx += vx; ny += vy;
        }
        ctx.setTransform(d, 0, 0, d, 0, 0);
        ctx.fillStyle = '#0a0a0a'; ctx.fillRect(0, 0, w, h);
        ctx.beginPath(); ctx.strokeStyle = 'rgba(159, 208, 245, 0.75)'; ctx.lineWidth = 2.5 * Math.max(0.6, s);
        const steps = 16;
        for (let i = 0; i <= steps; i++) {
          const p = i / steps, perp = (i === 0 || i === steps) ? 0 : (i % 2 ? -10 : 10) * s;
          ctx.lineTo(ax + (nx - ax) * p + perp, ay + (ny - ay) * p - perp);
        }
        ctx.stroke();
        ctx.fillStyle = '#efece6'; ctx.beginPath(); ctx.arc(ax, ay, 6 * s, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#9fd0f5'; ctx.beginPath(); ctx.arc(nx, ny, 28 * s, 0, Math.PI * 2); ctx.fill();
        if (!o.mini) {
          ctx.fillStyle = '#0c1a24'; ctx.font = `600 ${Math.round(11 * s)}px "Geist Mono", monospace`; ctx.textAlign = 'center';
          ctx.fillText(plain('lab.spring.pull'), nx, ny + 4 * s);
        }
        return true;
      },
      resize() { f = fitCanvas(cv, stage); }, destroy() { off(); cv.remove(); }
    };
  }

  // EXP 04 — Pôster 3D
  const POSTERS = [
    { bg: '#9fd0f5', c1: '#121212', c2: '#efece6' },
    { bg: '#121212', c1: '#efece6', c2: '#9fd0f5' },
    { bg: '#efece6', c1: '#2f5677', c2: '#121212' }
  ];
  function makePoster(stage, o) {
    const wrap = el('div', 'xp-poster'), card = el('div', 'xp-poster__card'), art = el('div'), glare = el('div', 'xp-poster__glare');
    art.style.cssText = 'width:100%;height:100%';
    card.append(art, glare); wrap.appendChild(card); stage.appendChild(wrap);
    let pi = 0, tx = 0.5, ty = 0.5, hover = false, nameEl = null;
    const draw = () => {
      const v = POSTERS[pi];
      art.innerHTML = `<svg viewBox="0 0 270 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="270" height="360" fill="${v.bg}"/><path d="M35 290 A 100 100 0 0 1 235 290 Z" fill="${v.c1}"/><circle cx="135" cy="140" r="40" fill="${v.c2}"/><rect x="22" y="300" width="226" height="2" fill="${v.c1}"/><text x="22" y="38" fill="${v.c1}" font-family="Geist Mono, monospace" font-size="10">BR // MODERNISMO</text><text x="22" y="336" fill="${v.c1}" font-family="Bricolage, sans-serif" font-weight="800" font-size="22">FORMA PURA</text></svg>`;
      if (nameEl) nameEl.textContent = arr('lab.poster.names')[pi] || '';
    };
    const next = () => { pi = (pi + 1) % POSTERS.length; draw(); };
    if (o.controls) {
      stage.dataset.cursor = '@cursor.play';
      stage.addEventListener('pointermove', e => { const b = card.getBoundingClientRect(); tx = (e.clientX - b.left) / b.width; ty = (e.clientY - b.top) / b.height; hover = true; });
      stage.addEventListener('pointerleave', () => { hover = false; });
      stage.addEventListener('click', next);
      const b = tbtn(plain('lab.poster.change')); b.addEventListener('click', e => { e.stopPropagation(); next(); });
      nameEl = el('span');
      o.controls.append(b, nameEl);
    }
    draw();
    return {
      tick(t) {
        let x = tx, y = ty;
        if (o.mini || !hover) { x = 0.5 + Math.sin(t * 0.9) * 0.35; y = 0.5 + Math.cos(t * 0.7) * 0.3; }
        x = clamp(x, 0, 1); y = clamp(y, 0, 1);
        card.style.transform = `rotateX(${((0.5 - y) * 28).toFixed(1)}deg) rotateY(${((x - 0.5) * 28).toFixed(1)}deg)`;
        glare.style.background = `radial-gradient(circle at ${(x * 100).toFixed(0)}% ${(y * 100).toFixed(0)}%, rgba(255,255,255,.55), transparent 62%)`;
        return true;
      },
      resize() {}, destroy() { wrap.remove(); }
    };
  }

  // EXP 05 — Pincel generativo (cerdas que tremem)
  const INKS = ['#9fd0f5', '#f4b39b', '#cbb8f7', '#efece6', '#f6d36b'];
  function makeBrush(stage, o) {
    const cv = el('canvas', 'xp-canvas'), ctx = cv.getContext('2d');
    stage.appendChild(cv);
    let f = fitCanvas(cv, stage, 2), ink = 0, down = false, x = 0, y = 0, demo = o.mini ? Infinity : 1.6, t0 = null;
    const B = Array.from({ length: 18 }, () => ({ ox: (Math.random() - 0.5), oy: (Math.random() - 0.5), w: 0.4 + Math.random() * 2.2, j: Math.random() * 10, px: null, py: null, a: 0.25 + Math.random() * 0.5 }));
    const clear = () => { ctx.setTransform(f.d, 0, 0, f.d, 0, 0); ctx.fillStyle = '#0a0a0a'; ctx.fillRect(0, 0, f.w, f.h); B.forEach(b => { b.px = null; }); };
    clear();
    function paint(t, nx, ny) {
      const s = Math.min(f.w, f.h) / 500, R = 26 * s;
      ctx.setTransform(f.d, 0, 0, f.d, 0, 0);
      ctx.lineCap = 'round';
      B.forEach((b, i) => {
        const jx = Math.sin(t * 7 + b.j) * 2.2 * s, jy = Math.cos(t * 6 + b.j * 1.3) * 2.2 * s;
        const bx = nx + b.ox * R + jx, by = ny + b.oy * R + jy;
        if (b.px != null) {
          ctx.strokeStyle = INKS[(ink + (i % 5 === 0 ? 1 : 0)) % INKS.length];
          ctx.globalAlpha = b.a; ctx.lineWidth = b.w * Math.max(0.7, s);
          ctx.beginPath(); ctx.moveTo(b.px, b.py); ctx.lineTo(bx, by); ctx.stroke();
        }
        b.px = bx; b.py = by;
      });
      ctx.globalAlpha = 1;
    }
    if (o.controls) {
      stage.dataset.cursor = '@cursor.paint';
      const pos = e => { const b = stage.getBoundingClientRect(); x = e.clientX - b.left; y = e.clientY - b.top; };
      stage.addEventListener('pointerdown', e => { down = true; demo = 0; pos(e); B.forEach(b => { b.px = null; }); try { stage.setPointerCapture(e.pointerId); } catch (err) {} });
      stage.addEventListener('pointermove', e => { if (down) pos(e); });
      const up = () => { down = false; ink = (ink + 1) % INKS.length; };
      stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
      const sw = el('span', null, `<span>${plain('lab.brush.color')}</span>`);
      sw.style.cssText = 'display:flex;gap:8px;align-items:center';
      INKS.forEach((c, i) => {
        const d = el('button'); d.type = 'button'; d.setAttribute('aria-label', c);
        d.style.cssText = `width:18px;height:18px;border-radius:50%;background:${c}`;
        d.addEventListener('click', () => { ink = i; });
        sw.appendChild(d);
      });
      const bc = tbtn(plain('lab.brush.clear')); bc.addEventListener('click', clear);
      const bs = tbtn(plain('lab.brush.save'));
      bs.addEventListener('click', () => {
        const a = document.createElement('a');
        a.download = 'pincel-eria.png'; a.href = cv.toDataURL('image/png'); a.click();
      });
      o.controls.append(sw, bc, bs);
    }
    const off = onResize(stage, () => { f = fitCanvas(cv, stage, 2); clear(); });
    return {
      tick(t) {
        if (t0 == null) t0 = t;
        const el2 = t - t0;
        if (o.mini || el2 < demo) {
          // traço automático em figura de Lissajous
          if (o.mini) { ctx.setTransform(f.d, 0, 0, f.d, 0, 0); ctx.fillStyle = 'rgba(10,10,10,0.01)'; ctx.fillRect(0, 0, f.w, f.h); }
          const ax = f.w / 2 + Math.sin(t * 0.9) * f.w * 0.32, ay = f.h / 2 + Math.sin(t * 1.3 + 1) * f.h * 0.3;
          if (o.mini && Math.floor(t / 4) !== Math.floor((t - 0.02) / 4)) ink = (ink + 1) % INKS.length;
          paint(t, ax, ay);
        } else if (down) paint(t, x, y);
        return true;
      },
      resize() { f = fitCanvas(cv, stage, 2); }, destroy() { off(); cv.remove(); }
    };
  }

  const EXPS = [
    { slug: 'tipografia-elastica', key: 'kin', ar: '16 / 10', make: makeKin, pos: { x: 1, y: 1, w: 46, r: -2.5, z: 18 } },
    { slug: 'malha-harmonica', key: 'harm', ar: '4 / 3', make: makeHarm, pos: { x: 58, y: 6, w: 36, r: 2.5, z: 32 } },
    { slug: 'fisica-elastica', key: 'spring', ar: '1 / 1', make: makeSpring, pos: { x: 7, y: 49, w: 25, r: 3, z: 26 } },
    { slug: 'poster-3d', key: 'poster', ar: '3 / 4', make: makePoster, pos: { x: 41, y: 45, w: 22, r: -4, z: 40 } },
    { slug: 'pincel-generativo', key: 'brush', ar: '4 / 3', make: makeBrush, pos: { x: 69, y: 56, w: 29, r: 2, z: 22 } }
  ];

  // Visão geral: todas as prévias rodando ao mesmo tempo, espalhadas
  const field = $('#lab-field');
  let fieldMounted = false;
  const minis = [];
  function renderField() {
    minis.forEach(m => { m.inst.destroy(); unwatch(m.frame); });
    minis.length = 0;
    field.innerHTML = EXPS.map((x, i) => `
      <a class="lab-item" href="#/experimentos/${x.slug}" data-cursor="@cursor.enter" data-i="${i}"
         style="--x:${x.pos.x}%;--y:${x.pos.y}%;--w:${x.pos.w}%;--r:${x.pos.r}deg;--ar:${x.ar}">
        <span class="lab-item__n" aria-hidden="true">${pad(i + 1)}</span>
        <div class="lab-item__frame"></div>
        <div class="lab-item__cap"><span class="mono">EXP ${pad(i + 1)}</span><b>${tr(`lab.${x.key}.title`)}</b></div>
        <p class="lab-item__d">${tr(`lab.${x.key}.desc`)}</p>
      </a>`).join('');
    fieldMounted = false;
    if (current && current.key === 'experimentos') mountField();
  }
  function mountField() {
    if (fieldMounted) return;
    fieldMounted = true;
    requestAnimationFrame(() => {
      $$('.lab-item', field).forEach((item, i) => {
        const frame = $('.lab-item__frame', item);
        const inst = EXPS[i].make(frame, { mini: true });
        watch(frame);
        minis.push({ inst, frame, item });
      });
      wake();
    });
  }
  tasks.add(t => {
    if (!current || current.key !== 'experimentos' || reduceMotion) return false;
    minis.forEach(m => { if (visible(m.frame)) m.inst.tick(t); });
    return minis.length > 0;
  });
  // Parallax com o mouse + destaque do item sob o cursor
  if (finePointer) {
    let q = false, fx = 0, fy = 0;
    field.addEventListener('pointermove', e => {
      const b = field.getBoundingClientRect();
      fx = (e.clientX - b.left) / b.width - 0.5; fy = (e.clientY - b.top) / b.height - 0.5;
      if (q) return; q = true;
      requestAnimationFrame(() => {
        q = false;
        if (window.innerWidth <= 1000) return;
        $$('.lab-item', field).forEach((it, i) => {
          const z = EXPS[i].pos.z;
          it.style.setProperty('--mx', `${(-fx * z).toFixed(1)}px`);
          it.style.setProperty('--my', `${(-fy * z).toFixed(1)}px`);
        });
      });
    });
    field.addEventListener('pointerover', e => {
      const it = e.target.closest('.lab-item');
      $$('.lab-item', field).forEach(x => x.classList.toggle('is-hot', x === it));
      field.classList.toggle('is-hovering', !!it);
    });
    field.addEventListener('pointerleave', () => {
      field.classList.remove('is-hovering');
      $$('.lab-item', field).forEach(x => { x.classList.remove('is-hot'); x.style.setProperty('--mx', '0px'); x.style.setProperty('--my', '0px'); });
    });
  }

  // Tela de um experimento
  const expEl = $('#exp');
  let expInst = null, expStage = null;
  function closeExp() {
    if (expInst) { expInst.destroy(); expInst = null; }
    if (expStage) { unwatch(expStage); expStage = null; }
  }
  function openExp(slug) {
    const i = EXPS.findIndex(x => x.slug === slug);
    if (i === -1) return false;
    closeExp();
    const x = EXPS[i], prev = EXPS[(i - 1 + EXPS.length) % EXPS.length], next = EXPS[(i + 1) % EXPS.length];
    expEl.innerHTML = `
      <div class="exp-top mono">
        <a href="#/experimentos" data-cursor="@cursor.back">${tr('lab.back')}</a>
        <span>${tr('lab.counter', { n: pad(i + 1), total: pad(EXPS.length) })}</span>
      </div>
      <h1 class="exp-title">${tr(`lab.${x.key}.title`)}</h1>
      <p class="exp-desc">${tr(`lab.${x.key}.desc`)}</p>
      <div class="exp-stage" id="exp-stage"></div>
      <div class="exp-controls" id="exp-controls"></div>
      <nav class="exp-nav">
        <a href="#/experimentos/${prev.slug}" data-cursor="@cursor.back"><span class="mono muted">← ${tr('lab.prev')}</span><b>${tr(`lab.${prev.key}.title`)}</b></a>
        <a href="#/experimentos/${next.slug}" data-cursor="@cursor.next"><span class="mono muted">${tr('lab.next')} →</span><b>${tr(`lab.${next.key}.title`)}</b></a>
      </nav>`;
    expStage = $('#exp-stage');
    requestAnimationFrame(() => {
      if (!expStage) return;
      expInst = x.make(expStage, { mini: false, controls: $('#exp-controls') });
      watch(expStage);
      wake();
    });
    return true;
  }
  tasks.add(t => {
    if (!expInst || !current || current.key !== 'exp') return false;
    if (reduceMotion) { expInst.tick(0); return false; }
    if (visible(expStage)) expInst.tick(t);
    return true;
  });

  /* 10. SOBRE + LETTERBOXD -------------------------------------------------- */
  function renderAbout() {
    const box = $('#about-photo');
    box.innerHTML = SITE.aboutPhoto
      ? `<img src="${esc(asset(SITE.aboutPhoto))}" alt="${esc(SITE.name || '')}" loading="lazy" decoding="async">`
      : `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="400" height="500" fill="#1d1d1d"/>
          <circle cx="300" cy="120" r="70" fill="#f4b39b"/>
          <path d="M60 500 C60 330 140 270 200 270 C260 270 340 330 340 500 Z" fill="#9fd0f5"/>
          <circle cx="200" cy="200" r="78" fill="#efece6"/>
          <ellipse cx="174" cy="196" rx="7" ry="10" fill="#121212"/><ellipse cx="226" cy="196" rx="7" ry="10" fill="#121212"/>
          <path d="M180 232 Q200 248 220 232" stroke="#121212" stroke-width="5" fill="none" stroke-linecap="round"/>
          <path d="M40 80 Q80 40 120 80 T200 80" stroke="#cbb8f7" stroke-width="6" fill="none" stroke-linecap="round"/>
          <rect x="300" y="380" width="56" height="56" fill="#f6d36b" transform="rotate(14 328 408)"/>
        </svg>`;
    paintTicket(lbData);
  }

  // Ingresso de cinema com a última review do Letterboxd
  const ticket = $('#ticket');
  let lbData = null;
  const starSVG = fill => `<svg viewBox="0 0 24 24"><defs><clipPath id="h${fill * 10}"><rect width="${fill * 24}" height="24"/></clipPath></defs><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.9l1.6-7L2 9.2l7.1-.6z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.9l1.6-7L2 9.2l7.1-.6z" fill="currentColor" clip-path="url(#h${fill * 10})"/></svg>`;
  const hashNum = s => Array.from(String(s)).reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 9973, 7);

  function lbPosterArt(film) {
    const n = hashNum(film);
    const cols = ['#d9481e', '#9fd0f5', '#f6d36b', '#cbb8f7', '#bfe3a5'];
    const c1 = cols[n % cols.length], c2 = cols[(n + 2) % cols.length];
    const words = String(film).toUpperCase().split(/\s+/).slice(0, 3);
    return `<svg viewBox="0 0 200 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="200" height="300" fill="#1d1a16"/>
      <circle cx="${60 + (n % 80)}" cy="${90 + (n % 50)}" r="70" fill="${c1}"/>
      <rect x="0" y="210" width="200" height="90" fill="${c2}" opacity=".9"/>
      ${words.map((w, i) => `<text x="14" y="${238 + i * 22}" font-family="Bricolage, sans-serif" font-weight="800" font-size="20" fill="#1d1a16">${esc(w)}</text>`).join('')}
    </svg>`;
  }
  function paintTicket(d) {
    if (!d) return;
    const rating = clamp(Number(d.rating) || 0, 0, 5);
    const stars = [0, 1, 2, 3, 4].map(i => starSVG(clamp(rating - i, 0, 1) >= 0.75 ? 1 : clamp(rating - i, 0, 1) >= 0.25 ? 0.5 : 0)).join('');
    $('#lb-film').innerHTML = `${esc(d.film)}${d.year ? `<small>${esc(d.year)}${d.director ? ' · ' + esc(d.director) : ''}</small>` : ''}`;
    $('#lb-stars').innerHTML = (rating ? stars : '') + (d.liked ? `<span class="liked" title="${plain('about.lbLiked')}">♥</span>` : '');
    $('#lb-review').innerHTML = d.loading ? `<span class="lb__loading">${tr('about.lbLoading')}</span>` : (d.fromFeed ? esc(d.review) : fmt(d.review));
    let when = '';
    if (d.watched) {
      const dt = new Date(String(d.watched).length <= 10 ? d.watched + 'T12:00:00' : d.watched);
      if (!isNaN(dt)) when = `${plain('about.lbWatched')} ${dt.toLocaleDateString(state.lang === 'pt' ? 'pt-BR' : 'en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}`;
    }
    $('#lb-date').textContent = when;
    $('#lb-session').textContent = `${plain('about.lbSession')} Nº ${String(1000 + hashNum(d.film)).slice(-4)}`;
    const link = $('#lb-link');
    link.href = d.url || 'https://letterboxd.com/';
    $('#lb-poster').innerHTML = d.poster
      ? `<img src="${esc(asset(d.poster))}" alt="${esc(d.film)}" loading="lazy" decoding="async" referrerpolicy="no-referrer">`
      : lbPosterArt(d.film);
    $('#lb-stamp').innerHTML = `${plain('about.lbStamp')}<b>${rating ? (Math.round(rating * 2) / 2).toString().replace('.', state.lang === 'pt' ? ',' : '.') : '♥'}</b>${rating ? '/5' : ''}`;
  }

  // Lê o RSS do Letterboxd (XML) e pega a última review
  function parseLetterboxdXML(text) {
    const doc = new DOMParser().parseFromString(text, 'text/xml');
    const items = Array.from(doc.getElementsByTagName('item'));
    const g = (it, tag) => { const n = it.getElementsByTagName(tag)[0]; return n ? n.textContent.trim() : ''; };
    const parsed = items.map(it => {
      const film = g(it, 'letterboxd:filmTitle');
      if (!film) return null;
      const html = g(it, 'description');
      const tmp = document.createElement('div'); tmp.innerHTML = html;
      const img = tmp.querySelector('img');
      const paras = $$('p', tmp).map(p => p.textContent.trim()).filter(t => t && !/^Watched on /i.test(t) && !/^Assistido/i.test(t));
      return {
        film, year: g(it, 'letterboxd:filmYear'), rating: parseFloat(g(it, 'letterboxd:memberRating')) || 0,
        liked: /yes/i.test(g(it, 'letterboxd:memberLike')), watched: g(it, 'letterboxd:watchedDate') || g(it, 'pubDate'),
        review: paras.join(' '), poster: img ? img.getAttribute('src') : '', url: g(it, 'link'), fromFeed: true
      };
    }).filter(Boolean);
    return parsed.find(x => x.review) || parsed[0] || null;
  }
  // Alternativa: serviço que já devolve o RSS em JSON
  function parseRss2json(json) {
    const items = (json && json.items) || [];
    const parsed = items.map(it => {
      const m = String(it.title || '').match(/^(.*?),\s*(\d{4})(?:\s*-\s*([★½]+))?/);
      if (!m) return null;
      const stars = m[3] || '';
      const tmp = document.createElement('div'); tmp.innerHTML = it.description || '';
      const img = tmp.querySelector('img');
      const paras = $$('p', tmp).map(p => p.textContent.trim()).filter(t => t && !/^Watched on /i.test(t));
      return {
        film: m[1], year: m[2], rating: (stars.match(/★/g) || []).length + (stars.includes('½') ? 0.5 : 0),
        liked: false, watched: it.pubDate, review: paras.join(' '), poster: img ? img.getAttribute('src') : (it.thumbnail || ''),
        url: it.link, fromFeed: true
      };
    }).filter(Boolean);
    return parsed.find(x => x.review) || parsed[0] || null;
  }
  async function loadLetterboxd() {
    const cfg = SITE.letterboxd || {};
    const fb = Object.assign({ film: '—', rating: 0 }, cfg.fallback || {});
    const user = String(cfg.user || '').trim().replace(/^@/, '');
    if (!user) { lbData = fb; paintTicket(lbData); return; }
    const cached = session.get('ea_lb_' + user);
    if (cached && Date.now() - cached.at < 3600e3) { lbData = cached.d; paintTicket(lbData); return; }
    lbData = Object.assign({}, fb, { loading: true }); paintTicket(lbData);
    const feed = `https://letterboxd.com/${encodeURIComponent(user)}/rss/`;
    const tries = [
      async () => parseLetterboxdXML(await (await fetch('https://api.allorigins.win/raw?url=' + encodeURIComponent(feed))).text()),
      async () => parseRss2json(await (await fetch('https://api.rss2json.com/v1/api.json?rss_url=' + encodeURIComponent(feed))).json())
    ];
    for (const attempt of tries) {
      try {
        const d = await attempt();
        if (d && d.film) { lbData = d; session.set('ea_lb_' + user, { at: Date.now(), d }); paintTicket(lbData); return; }
      } catch (e) { /* tenta a próxima */ }
    }
    lbData = fb; paintTicket(lbData);
  }

  // Inclina com o mouse; o canhoto rasga ao clicar
  const lbScene = $('.lb__scene');
  if (finePointer && !reduceMotion) {
    lbScene.addEventListener('pointermove', e => {
      const b = ticket.getBoundingClientRect();
      const x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5;
      ticket.style.setProperty('--ry', `${(x * 14).toFixed(1)}deg`);
      ticket.style.setProperty('--rx', `${(-y * 12).toFixed(1)}deg`);
    });
    lbScene.addEventListener('pointerleave', () => { ticket.style.setProperty('--ry', '0deg'); ticket.style.setProperty('--rx', '0deg'); });
  }
  $('#lb-stub').addEventListener('click', () => {
    if (ticket.classList.contains('is-torn')) return;
    ticket.classList.add('is-torn');
    clearTimeout(ticket._t);
    ticket._t = setTimeout(() => ticket.classList.remove('is-torn'), 3200);
  });

  /* 11. CONTATO ------------------------------------------------------------- */
  $$('[data-copy-email]').forEach(btn => btn.addEventListener('click', () => {
    copyText(SITE.email || '');
    const st = $('[data-copy-status]', btn);
    if (!st) return;
    st.textContent = plain('contact.copied');
    clearTimeout(btn._t);
    btn._t = setTimeout(() => { st.innerHTML = tr('contact.copy'); }, 2200);
  }));
  $$('.chip[data-scope]').forEach(c => c.addEventListener('click', () => {
    const on = !c.classList.contains('is-on');
    c.classList.toggle('is-on', on); c.setAttribute('aria-pressed', on);
  }));
  $('#brief').addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#f-name').value.trim(), email = $('#f-email').value.trim(), msg = $('#f-msg').value.trim();
    const L = k => plain('contact.mailLabels.' + k);
    const scopes = $$('.chip[data-scope].is-on').map(b => plain('contact.scopes.' + b.dataset.scope));
    const body = `${L('name')}: ${name}\n${L('email')}: ${email}\n${L('scope')}: ${scopes.join(', ') || L('general')}\n\n${msg}`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(plain('contact.mailSubject', { name }))}&body=${encodeURIComponent(body)}`;
    $('#brief-ok-title').textContent = plain('contact.okTitle', { name });
    $('#brief-ok-meta').textContent = plain('contact.okMeta', { email: SITE.email });
    $('#brief-ok').hidden = false;
  });

  /* 12. RODAPÉ -------------------------------------------------------------- */
  function renderSocials() {
    const list = SITE.socials || [];
    const attrs = s => (s.url && s.url !== '#') ? `href="${esc(s.url)}" target="_blank" rel="noopener noreferrer"` : 'href="#" data-placeholder-link';
    $$('[data-socials]').forEach(n => { n.innerHTML = list.map(s => `<a ${attrs(s)} data-cursor="@cursor.open">${esc(s.label)} ↗</a>`).join(''); });
  }
  // Selo de voltar ao topo: gira um pouco mais rápido conforme a rolagem
  const toTop = $('#to-top');
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));
  if (!reduceMotion) {
    const ring = $('svg', toTop);
    let rot = 0, lastSY = window.scrollY;
    tasks.add(() => {
      const b = toTop.getBoundingClientRect();
      if (b.top > window.innerHeight || b.bottom < 0) return false;
      const dy = window.scrollY - lastSY; lastSY = window.scrollY;
      rot += 0.12 + dy * 0.25;
      ring.style.transform = `rotate(${rot.toFixed(2)}deg)`;
      return true;
    });
    window.addEventListener('scroll', wake, { passive: true });
  }

  /* 13. INICIALIZAÇÃO ------------------------------------------------------- */
  // Aparece ao entrar na tela
  const revealIO = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); revealIO.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  function afterRender() {
    $$('[data-reveal]:not(.is-in)').forEach(n => revealIO.observe(n));
    updateParallax();
    updateIntro();
    Cursor.reset();
  }
  function renderAll() {
    renderIntro();
    renderFeatured();
    renderWorks();
    renderField();
    renderAbout();
    renderSocials();
  }

  setLang(state.lang);
  go(location.hash || '#/inicio', { instant: true, push: false });
  loadLetterboxd();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { Pen.size(); afterRender(); });
  window.addEventListener('resize', () => { clearTimeout(window._rz); window._rz = setTimeout(updateParallax, 150); });
})();
