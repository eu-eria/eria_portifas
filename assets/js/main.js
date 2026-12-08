/* =============================================================================
   MAIN.JS — comportamento do portfólio
   Os textos ficam em content.js; aqui só muda se quiser alterar funcionamento.
   0 Utilitários · 1 Idioma · 2 Rotas, cabeçalho e menu · 3 Cursor
   4 Letras flexíveis · 5 Bolha do hero · 6 Início · 7 Trabalhos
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
    $$('[data-flex]').forEach(flexify);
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
    requestAnimationFrame(() => { afterRender(); if (p.key === 'inicio') Blob.size(); wake(); });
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

  /* 3. CURSOR — ponto + rastro de tinta que some + etiqueta ----------------- */
  const Cursor = (() => {
    const dot = $('#cursor'), tag = $('#cursor-tag'), trail = $('#trail');
    let override = null, hoverLabel = '', overEl = null;
    const api = { set: lbl => { if (!finePointer) return; override = lbl; paintLabel(); } };
    if (!finePointer) return api;
    document.documentElement.classList.add('has-cursor');
    const tagText = el('span');
    tag.appendChild(tagText);
    const ctx = trail.getContext('2d');
    let W = 0, H = 0, D = 1;
    const pts = [];
    const LIFE = 0.55;
    let mx = -100, my = -100;

    function sizeTrail() {
      D = Math.min(window.devicePixelRatio || 1, 1.5);
      W = window.innerWidth; H = window.innerHeight;
      trail.width = W * D; trail.height = H * D;
    }
    sizeTrail();
    window.addEventListener('resize', sizeTrail);

    function paintLabel() {
      const lbl = override != null ? override : hoverLabel;
      tagText.textContent = lbl || '';
      tag.classList.toggle('has-label', !!lbl);
      dot.classList.toggle('is-hover', !!overEl || override != null);
    }

    window.addEventListener('pointermove', e => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      mx = e.clientX; my = e.clientY;
      const tf = `translate3d(${mx}px, ${my}px, 0)`;
      dot.style.transform = tf; tag.style.transform = tf;
      if (!reduceMotion) {
        const last = pts[pts.length - 1];
        if (!last || Math.hypot(last.x - mx, last.y - my) > 3) pts.push({ x: mx, y: my, t: performance.now() / 1000 });
        if (pts.length > 80) pts.shift();
        wake();
      }
    }, { passive: true });

    const HOVERABLE = '[data-cursor], a, button, [role="button"], label, input[type="range"], select';
    document.addEventListener('pointerover', e => {
      const t = e.target;
      dot.classList.toggle('is-text', !!t.closest('input:not([type="range"]):not([type="color"]), textarea'));
      const h = t.closest(HOVERABLE);
      if (h === overEl) return;
      overEl = h;
      const key = h && h.dataset.cursor;
      hoverLabel = key ? (key.charAt(0) === '@' ? plain(key.slice(1)) : key) : '';
      paintLabel();
    });
    document.addEventListener('mouseout', e => { if (!e.relatedTarget) { dot.classList.add('is-off'); mx = -100; } });
    document.addEventListener('mouseover', () => dot.classList.remove('is-off'));
    window.addEventListener('pointerdown', () => dot.classList.add('is-down'));
    window.addEventListener('pointerup', () => dot.classList.remove('is-down'));
    // Ao trocar de tela, o elemento sob o cursor muda sem evento: limpa a etiqueta
    api.reset = () => { overEl = null; hoverLabel = ''; paintLabel(); };

    tasks.add(t => {
      const now = performance.now() / 1000;
      while (pts.length && now - pts[0].t > LIFE) pts.shift();
      ctx.setTransform(D, 0, 0, D, 0, 0);
      ctx.clearRect(0, 0, W, H);
      if (pts.length < 2) return pts.length > 0;
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      const hue = 205 + Math.sin(t * 0.35) * 45;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1], b = pts[i];
        const life = 1 - (now - b.t) / LIFE;
        if (life <= 0) continue;
        ctx.strokeStyle = `hsla(${hue + i * 1.5}, 85%, 80%, ${life * 0.85})`;
        ctx.lineWidth = 1 + 9 * life * life;
        ctx.beginPath();
        if (i > 1) {
          const p0 = pts[i - 2];
          ctx.moveTo((p0.x + a.x) / 2, (p0.y + a.y) / 2);
          ctx.quadraticCurveTo(a.x, a.y, (a.x + b.x) / 2, (a.y + b.y) / 2);
        } else { ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); }
        ctx.stroke();
      }
      return true;
    });
    return api;
  })();

  /* 4. LETRAS FLEXÍVEIS — o peso da fonte muda perto do cursor -------------- */
  function flexify(root) {
    if (!root) return;
    const walk = node => {
      Array.from(node.childNodes).forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          Array.from(n.textContent).forEach(ch => {
            if (ch === ' ' || ch === '\n') { frag.appendChild(document.createTextNode(ch)); return; }
            const s = el('span', 'ch'); s.textContent = ch; frag.appendChild(s);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && !n.classList.contains('ch') && !n.matches('mark, sup, svg')) walk(n);
      });
    };
    walk(root);
    root._chars = $$('.ch', root).map(s => { s.style.fontWeight = ''; return { s, base: parseFloat(getComputedStyle(s).fontWeight) || 500, w: null }; });
  }
  const Flex = (() => {
    if (!finePointer || reduceMotion) return { kick() {} };
    let mx = -9999, my = -9999, queued = false;
    function run() {
      queued = false;
      const roots = $$('.view.is-active [data-flex], .ft [data-flex]').filter(r => r._chars);
      const vh = window.innerHeight;
      roots.forEach(root => {
        const rb = root.getBoundingClientRect();
        if (rb.bottom < -50 || rb.top > vh + 50) return;
        const fs = parseFloat(getComputedStyle(root).fontSize) || 40;
        const R = clamp(fs * 1.8, 140, 420);
        const near = mx > rb.left - R && mx < rb.right + R && my > rb.top - R && my < rb.bottom + R;
        const down = root.dataset.flex === 'down';
        const rects = near ? root._chars.map(c => c.s.getBoundingClientRect()) : null;
        root._chars.forEach((c, i) => {
          let target = c.base;
          if (near) {
            const r = rects[i];
            const d = Math.hypot(mx - (r.left + r.width / 2), my - (r.top + r.height / 2));
            const k = Math.max(0, 1 - d / R);
            const e = k * k * (3 - 2 * k);
            target = down ? c.base - (c.base - 250) * e : c.base + (800 - c.base) * e;
          }
          target = Math.round(target / 10) * 10;
          if (c.w !== target) { c.w = target; c.s.style.fontWeight = target === c.base ? '' : target; }
        });
      });
    }
    window.addEventListener('pointermove', e => {
      mx = e.clientX; my = e.clientY;
      if (!queued) { queued = true; requestAnimationFrame(run); }
    }, { passive: true });
    window.addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(run); } }, { passive: true });
    return { kick: () => { if (!queued) { queued = true; requestAnimationFrame(run); } } };
  })();

  /* 5. BOLHA DO HERO — corpo macio que dá para arrastar e arremessar -------- */
  const Blob = (() => {
    const hero = $('#hero'), cv = $('#blob'), ctx = cv.getContext('2d');
    const N = 30;
    const r = new Float32Array(N), rv = new Float32Array(N);
    const COS = new Float32Array(N), SIN = new Float32Array(N);
    for (let i = 0; i < N; i++) { COS[i] = Math.cos((i / N) * Math.PI * 2); SIN[i] = Math.sin((i / N) * Math.PI * 2); }
    let W = 0, H = 0, D = 1, R = 120, cx = 0, cy = 0, vx = 0, vy = 0, pvx = 0, pvy = 0;
    let homeX = 0, homeY = 0, ready = false, drag = false, ox = 0, oy = 0;
    let px = -9999, py = -9999, downT = 0, downX = 0, downY = 0, wob = 0, nextBlink = 2, surprised = 0;

    function size() {
      if (!hero.offsetParent) return;
      const f = fitCanvas(cv, hero, 2);
      W = f.w; H = f.h; D = f.d;
      R = clamp(Math.min(W, H) * 0.17, 64, 190);
      homeX = W < 760 ? W * 0.62 : W * 0.74;
      homeY = W < 760 ? H * 0.32 : H * 0.36;
      if (!ready) { cx = homeX; cy = homeY - 40; vx = -5; vy = 2.5; ready = true; }
      cx = clamp(cx, R, W - R); cy = clamp(cy, R, H - R);
      for (let i = 0; i < N; i++) r[i] = R;
      if (reduceMotion) draw(0);
      wake();
    }
    const local = e => { const b = hero.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
    const hit = (x, y) => Math.hypot(x - cx, y - cy) < R * 1.08;

    hero.addEventListener('pointermove', e => {
      [px, py] = local(e);
      if (!drag) Cursor.set(hit(px, py) ? plain('cursor.drag') : null);
      wake();
    });
    hero.addEventListener('pointerleave', () => { if (!drag) { px = py = -9999; Cursor.set(null); } });
    hero.addEventListener('pointerdown', e => {
      const [x, y] = local(e);
      if (!hit(x, y)) return;
      drag = true; px = x; py = y; ox = x - cx; oy = y - cy;
      downT = performance.now(); downX = x; downY = y;
      try { hero.setPointerCapture(e.pointerId); } catch (err) {}
      Cursor.set(plain('cursor.drag'));
      e.preventDefault();
      wake();
    });
    const release = e => {
      if (!drag) return;
      drag = false;
      const [x, y] = local(e);
      if (performance.now() - downT < 260 && Math.hypot(x - downX, y - downY) < 8) poke();
      if (e.pointerType !== 'mouse') { px = py = -9999; }
      Cursor.set(hit(x, y) ? plain('cursor.drag') : null);
    };
    hero.addEventListener('pointerup', release);
    hero.addEventListener('pointercancel', release);
    // No celular: impede a rolagem só quando o dedo começa em cima da bolha
    hero.addEventListener('touchstart', e => {
      const t = e.touches[0]; if (!t) return;
      const [x, y] = local(t);
      if (hit(x, y)) e.preventDefault();
    }, { passive: false });

    function poke() {
      for (let i = 0; i < N; i++) rv[i] += (Math.random() - 0.3) * R * 0.18;
      vx += (Math.random() - 0.5) * 14; vy -= 6 + Math.random() * 6;
      wob = 1; surprised = 1;
    }

    watch(hero);
    function step(t) {
      if (drag) {
        const tx = px - ox, ty = py - oy;
        vx = (tx - cx) * 0.45; vy = (ty - cy) * 0.45;
        cx += vx; cy += vy;
      } else {
        vx += (homeX - cx) * 0.00045 + Math.sin(t * 0.7) * 0.025;
        vy += (homeY - cy) * 0.00045 + Math.cos(t * 0.9) * 0.025;
        vx *= 0.988; vy *= 0.988;
        cx += vx; cy += vy;
      }
      const m = R * 0.6;
      if (cx < m) { cx = m; vx = Math.abs(vx) * 0.7; }
      if (cx > W - m) { cx = W - m; vx = -Math.abs(vx) * 0.7; }
      if (cy < m) { cy = m; vy = Math.abs(vy) * 0.7; }
      if (cy > H - m) { cy = H - m; vy = -Math.abs(vy) * 0.7; }

      const ax = vx - pvx, ay = vy - pvy;
      pvx = vx; pvy = vy;
      const hasP = px > -999 && !drag;
      const dpx = px - cx, dpy = py - cy, dp = Math.hypot(dpx, dpy) || 1;
      for (let i = 0; i < N; i++) {
        const c = COS[i], s = SIN[i];
        rv[i] -= (ax * c + ay * s) * 1.15;
        rv[i] += (R - r[i]) * 0.07;
        rv[i] += (r[(i + 1) % N] + r[(i - 1 + N) % N] - 2 * r[i]) * 0.12;
        rv[i] += Math.sin(t * 2.1 + i * 0.85) * 0.09 * (1 + wob * 4);
        if (hasP && dp < R * 1.7) {
          const facing = (dpx * c + dpy * s) / dp;
          if (facing > 0.55) rv[i] -= (1 - dp / (R * 1.7)) * (facing - 0.55) * 4.2;
        }
        rv[i] *= 0.86;
        r[i] += rv[i];
        const x = cx + c * r[i], y = cy + s * r[i];
        if (x > W - 1 && c > 0.01) r[i] = (W - 1 - cx) / c;
        if (x < 1 && c < -0.01) r[i] = (1 - cx) / c;
        if (y > H - 1 && s > 0.01) r[i] = (H - 1 - cy) / s;
        if (y < 1 && s < -0.01) r[i] = (1 - cy) / s;
        r[i] = Math.max(r[i], R * 0.35);
      }
      wob *= 0.95; surprised *= 0.97;
    }

    function draw(t) {
      ctx.setTransform(D, 0, 0, D, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const P = i => [cx + COS[i] * r[i], cy + SIN[i] * r[i]];
      ctx.beginPath();
      let a = P(N - 1), b = P(0);
      ctx.moveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
      for (let i = 0; i < N; i++) {
        const p = P(i), q = P((i + 1) % N);
        ctx.quadraticCurveTo(p[0], p[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2);
      }
      ctx.closePath();
      ctx.fillStyle = '#efece6';
      ctx.fill();

      // Olhos que seguem o cursor (e piscam)
      let lx = Math.sin(t * 0.5) * 0.5, ly = Math.cos(t * 0.4) * 0.3;
      if (px > -999) { const dx = px - cx, dy = py - cy, d = Math.hypot(dx, dy) || 1; const k = Math.min(1, d / 260); lx = (dx / d) * k; ly = (dy / d) * k; }
      if (t > nextBlink) nextBlink = t + 2.5 + Math.random() * 3;
      const bl = nextBlink - t < 0.13 ? 0.12 : 1;
      const er = R * 0.075 * (1 + surprised * 0.5), eh = R * 0.115 * bl * (1 + surprised * 0.4);
      ctx.fillStyle = '#000';
      [-1, 1].forEach(sd => {
        const ex = cx + sd * R * 0.25 + lx * R * 0.09, ey = cy - R * 0.1 + ly * R * 0.08;
        ctx.beginPath(); ctx.ellipse(ex, ey, er, eh, 0, 0, Math.PI * 2); ctx.fill();
        if (bl === 1) {
          ctx.fillStyle = '#efece6';
          ctx.beginPath(); ctx.arc(ex - er * 0.25 + lx * er * 0.3, ey - eh * 0.35 + ly * eh * 0.2, er * 0.32, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#000';
        }
      });
      // Boca: sorriso, ou "o" quando cutucada
      const mxp = cx + lx * R * 0.08, myp = cy + R * 0.14 + ly * R * 0.05;
      ctx.beginPath();
      if (surprised > 0.25) ctx.ellipse(mxp, myp + R * 0.02, R * 0.05, R * 0.07 * surprised, 0, 0, Math.PI * 2);
      else ctx.arc(mxp, myp - R * 0.04, R * 0.09, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.lineWidth = Math.max(2, R * 0.03); ctx.lineCap = 'round'; ctx.strokeStyle = '#000';
      if (surprised > 0.25) ctx.fill(); else ctx.stroke();
    }

    tasks.add(t => {
      if (!current || current.key !== 'inicio' || !W) return false;
      if (!visible(hero) && !drag) return false;
      if (reduceMotion) return false;
      step(t); draw(t);
      return true;
    });
    window.addEventListener('resize', () => { clearTimeout(size._t); size._t = setTimeout(size, 120); });
    return { size };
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
  const COVERS = {
    'nexo-finance': SVG(`<rect x="190" y="40" width="260" height="360" rx="30" fill="#FAF8F3"/><rect x="214" y="74" width="212" height="104" rx="18" fill="#D94E34"/><text x="232" y="104" fill="#FAF8F3" ${M_} font-size="11">SALDO DISPONÍVEL</text><text x="232" y="150" fill="#FAF8F3" ${D_} font-weight="800" font-size="32">R$ 28.450</text><rect x="214" y="194" width="100" height="80" rx="14" fill="#EBE6DB"/><rect x="326" y="194" width="100" height="80" rx="14" fill="#4A5D4E"/><path d="M220 340 Q270 292 320 322 T420 296" stroke="#161514" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="530" cy="110" r="58" fill="#D49B35"/><circle cx="96" cy="330" r="34" fill="#4A5D4E"/>`, '#161514'),
    'editora-bruma': SVG(`<rect x="110" y="70" width="190" height="300" rx="4" fill="#FAF8F3"/><rect x="110" y="240" width="190" height="70" fill="#D94E34"/><text x="130" y="140" fill="#161514" ${D_} font-weight="300" font-stretch="75%" font-size="46">Cadernos</text><text x="130" y="186" fill="#161514" ${D_} font-weight="300" font-stretch="75%" font-size="46">do Vento</text><rect x="330" y="70" width="190" height="300" rx="4" fill="#161514"/><circle cx="425" cy="190" r="60" fill="#D49B35"/><text x="352" y="330" fill="#FAF8F3" ${M_} font-size="12">VOL. 12 • POESIA</text>`, '#E6E0D3'),
    'festival-pulso': SVG(`<g stroke="#D49B35" stroke-width="3" fill="none"><circle cx="320" cy="220" r="160"/><ellipse cx="320" cy="220" rx="160" ry="62" transform="rotate(25 320 220)"/><ellipse cx="320" cy="220" rx="160" ry="62" transform="rotate(-25 320 220)"/></g><circle cx="320" cy="220" r="46" fill="#D94E34"/><text x="40" y="62" fill="#F5F2EB" ${D_} font-weight="800" font-size="30">PULSO.25</text><text x="40" y="404" fill="#D49B35" ${M_} font-size="12">AUDIO-REACTIVE STAGE &amp; WEB</text>`, '#111110'),
    'kora-sound': SVG(`<rect x="70" y="60" width="500" height="320" rx="24" fill="#FAF8F3"/><circle cx="175" cy="180" r="48" fill="#161514"/><line x1="175" y1="180" x2="175" y2="138" stroke="#D94E34" stroke-width="5" stroke-linecap="round"/><circle cx="320" cy="180" r="48" fill="#161514"/><line x1="320" y1="180" x2="352" y2="154" stroke="#D49B35" stroke-width="5" stroke-linecap="round"/><circle cx="465" cy="180" r="48" fill="#D94E34"/><line x1="465" y1="180" x2="435" y2="154" stroke="#FAF8F3" stroke-width="5" stroke-linecap="round"/><rect x="129" y="270" width="382" height="56" rx="10" fill="#161514"/><path d="M145 298 Q200 266 255 298 T365 298 T495 298" stroke="#D49B35" stroke-width="3" fill="none"/>`, '#DDD7C8'),
    'vertice-arquitetura': SVG(`<g stroke="#161514" stroke-width="1" opacity="0.18"><line x1="160" y1="0" x2="160" y2="440"/><line x1="320" y1="0" x2="320" y2="440"/><line x1="480" y1="0" x2="480" y2="440"/><line x1="0" y1="220" x2="640" y2="220"/></g><rect x="160" y="100" width="320" height="240" fill="#4A5D4E"/><rect x="230" y="150" width="180" height="190" fill="#FAF8F3"/><text x="320" y="255" text-anchor="middle" fill="#161514" ${D_} font-weight="800" font-size="32">VÉRTICE</text>`, '#F5F2EB'),
    'semente-botanica': SVG(`<rect x="245" y="105" width="150" height="250" rx="26" fill="#9E5827"/><rect x="285" y="62" width="70" height="46" rx="8" fill="#161514"/><rect x="260" y="160" width="120" height="150" rx="8" fill="#FAF8F3"/><circle cx="320" cy="210" r="26" fill="#4A5D4E"/><text x="320" y="282" text-anchor="middle" fill="#161514" ${D_} font-weight="300" font-stretch="75%" font-size="30">Semente</text><circle cx="120" cy="120" r="40" fill="#D49B35"/><circle cx="520" cy="340" r="54" fill="#F5F2EB" opacity="0.9"/>`, '#4A5D4E')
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
      <h1 class="case-title" data-flex>${p.name}</h1>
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
        <span class="case-next__t" data-flex>${next.name}</span>
      </a>`;
    flexifyIn(caseEl);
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
      <h1 class="exp-title" data-flex>${tr(`lab.${x.key}.title`)}</h1>
      <p class="exp-desc">${tr(`lab.${x.key}.desc`)}</p>
      <div class="exp-stage" id="exp-stage"></div>
      <div class="exp-controls" id="exp-controls"></div>
      <nav class="exp-nav">
        <a href="#/experimentos/${prev.slug}" data-cursor="@cursor.back"><span class="mono muted">← ${tr('lab.prev')}</span><b>${tr(`lab.${prev.key}.title`)}</b></a>
        <a href="#/experimentos/${next.slug}" data-cursor="@cursor.next"><span class="mono muted">${tr('lab.next')} →</span><b>${tr(`lab.${next.key}.title`)}</b></a>
      </nav>`;
    flexifyIn(expEl);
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
  // Bolhinha: olhos seguem o cursor; clique = pula e sobe a página
  const buddy = $('#to-top');
  if (finePointer) {
    window.addEventListener('pointermove', e => {
      const b = buddy.getBoundingClientRect();
      if (b.top > window.innerHeight + 200 || b.bottom < -200) return;
      const dx = e.clientX - (b.left + b.width / 2), dy = e.clientY - (b.top + b.height / 2), d = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, d / 200) * 2.2;
      $$('.buddy__eye i', buddy).forEach(i => { i.style.setProperty('--ex', `${(dx / d * k).toFixed(2)}px`); i.style.setProperty('--ey', `${(dy / d * k).toFixed(2)}px`); });
    }, { passive: true });
  }
  buddy.addEventListener('click', () => {
    buddy.classList.remove('is-jumping'); void buddy.offsetWidth; buddy.classList.add('is-jumping');
    setTimeout(() => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }), reduceMotion ? 0 : 320);
  });
  buddy.addEventListener('animationend', e => { if (e.animationName === 'jump') buddy.classList.remove('is-jumping'); });

  /* 13. INICIALIZAÇÃO ------------------------------------------------------- */
  // Aparece ao entrar na tela
  const revealIO = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); revealIO.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  function flexifyIn(root) { $$('[data-flex]', root).forEach(flexify); }
  function afterRender() {
    $$('[data-reveal]:not(.is-in)').forEach(n => revealIO.observe(n));
    updateParallax();
    updateIntro();
    Cursor.reset && Cursor.reset();
    Flex.kick();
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
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { $$('[data-flex]').forEach(flexify); Blob.size(); afterRender(); });
  window.addEventListener('resize', () => { clearTimeout(window._rz); window._rz = setTimeout(() => { $$('[data-flex]').forEach(r => { if (r._chars) r._chars.forEach(c => { c.base = parseFloat(getComputedStyle(c.s).fontWeight) || c.base; }); }); updateParallax(); }, 150); });
})();
