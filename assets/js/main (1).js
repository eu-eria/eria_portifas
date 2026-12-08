/* =============================================================================
   MAIN.JS — comportamento do portfólio
   Os textos ficam em content.js; aqui só muda se quiser alterar funcionamento.
   0 Utilitários · 1 Idioma · 2 Roteador · 3 Cursor · 4 Início · 5 Trabalhos
   6 Estudo de caso · 7 Laboratório · 8 Sobre · 9 Contato · 10 Rodapé
   11 Canvas do hero · 12 Inicialização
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
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const strip = s => String(s == null ? '' : s).replace(/<[^>]*>/g, '').trim();
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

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

  // Pausa animações de elementos fora da tela
  const inView = new WeakMap();
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => inView.set(en.target, en.isIntersecting));
    wake();
  }, { rootMargin: '80px' });
  const watch = el => { if (el) { inView.set(el, false); io.observe(el); } };
  const visible = el => !!el && inView.get(el) === true;

  function copyText(str) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(str).catch(() => legacyCopy(str));
    } else legacyCopy(str);
  }
  function legacyCopy(str) {
    const a = document.createElement('textarea');
    a.value = str; a.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(a); a.select();
    try { document.execCommand('copy'); } catch (e) {}
    a.remove();
  }

  /* 1. IDIOMA (PT / EN) ----------------------------------------------------- */
  const LANGS = ['pt', 'en'];
  const state = {
    lang: (() => {
      const saved = store.get('lv_lang');
      if (LANGS.includes(saved)) return saved;
      if (SITE.autoDetectLang) return (navigator.language || '').toLowerCase().startsWith('pt') ? 'pt' : 'en';
      return SITE.defaultLang || 'pt';
    })()
  };

  const raw = (path, lang) => path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), STRINGS[lang]);
  const hints = s => String(s).replace(/\{\{\s*([\s\S]+?)\s*\}\}/g, (_, x) => (SITE.SHOW_EDIT_HINTS ? `<mark class="hint">${x}</mark>` : ''));
  const vars = (s, v) => (v ? String(s).replace(/\{(\w+)\}/g, (m, k) => (k in v ? v[k] : m)) : s);
  const fmt = s => (s == null ? '' : hints(s));
  function tr(path, v) {
    let s = raw(path, state.lang);
    if (s == null) s = raw(path, 'pt');
    return s == null ? '' : hints(vars(s, v));
  }
  const plain = (path, v) => strip(tr(path, v));
  const arr = path => {
    const a = raw(path, state.lang);
    return Array.isArray(a) ? a : (raw(path, 'pt') || []);
  };
  const loc = p => Object.assign({}, p, p[state.lang] || p.pt || {});

  function applyStatic() {
    $$('[data-i18n]').forEach(el => { el.innerHTML = tr(el.dataset.i18n); });
    $$('[data-i18n-ph]').forEach(el => el.setAttribute('placeholder', plain(el.dataset.i18nPh)));
    $$('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', plain(el.dataset.i18nAria)));
    $$('[data-email]').forEach(el => { el.textContent = SITE.email || ''; });
    $$('[data-count="works"]').forEach(el => { el.textContent = `(${pad(PROJECTS.length)})`; });
    $$('[data-count="works-n"]').forEach(el => { el.textContent = PROJECTS.length; });
    $$('[data-city]').forEach(el => { el.textContent = SITE.cityShort || ''; });
  }

  function setLang(lang) {
    if (!LANGS.includes(lang)) return;
    state.lang = lang;
    store.set('lv_lang', lang);
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    const sw = $('.lang');
    if (sw) sw.dataset.active = lang;
    $$('[data-lang]').forEach(b => {
      const on = b.dataset.lang === lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on);
    });
    applyStatic();
    renderAll();
    if (current) {
      if (current.key === 'case') renderCase(current.slug);
      updateNav(current.key);
      updateTitle();
      requestAnimationFrame(updateStack);
    }
  }
  $$('[data-lang]').forEach(b => b.addEventListener('click', () => { if (b.dataset.lang !== state.lang) setLang(b.dataset.lang); }));

  /* 2. ROTEADOR DE ABAS ------------------------------------------------------
     #/inicio · #/trabalhos · #/trabalhos/:slug · #/laboratorio · #/sobre · #/contato
     (rotas com # funcionam no GitHub Pages sem configuração extra)          */
  const ROUTES = {
    inicio: { num: '01', view: 'view-inicio' },
    trabalhos: { num: '02', view: 'view-trabalhos' },
    case: { num: '02', view: 'view-case' },
    laboratorio: { num: '03', view: 'view-laboratorio' },
    sobre: { num: '04', view: 'view-sobre' },
    contato: { num: '05', view: 'view-contato' }
  };
  const curtain = $('#curtain'), curtainIndex = $('#curtain-index'), curtainTitle = $('#curtain-title');
  const tabs = $('#desktop-tabs'), tabsIndicator = $('#tabs-indicator');
  let current = null, transitioning = false, pending = null;
  const scrollMemory = {};

  function parseHash(h) {
    const clean = (h || '').replace(/^#\/?/, '').replace(/\/$/, '').trim();
    if (!clean || clean === 'inicio') return { key: 'inicio', slug: null };
    if (clean.indexOf('trabalhos/') === 0) return { key: 'case', slug: clean.split('/')[1] || '' };
    if (ROUTES[clean] && clean !== 'case') return { key: clean, slug: null };
    return { key: 'inicio', slug: null };
  }
  const hashFor = p => (p.key === 'case' ? `#/trabalhos/${p.slug}` : `#/${p.key}`);
  const sigFor = p => `${p.key}:${p.slug || ''}`;

  function routeLabel(p) {
    if (p.key === 'case') {
      const pr = PROJECTS.find(x => x.slug === p.slug);
      return pr ? strip(loc(pr).name) : plain('nav.case');
    }
    return plain('nav.' + p.key);
  }
  function updateTitle() {
    if (!current) return;
    document.title = current.key === 'inicio' ? plain('meta.title') : `${routeLabel(current)} — ${SITE.name || ''}`;
  }

  function placeIndicator(navKey) {
    if (!tabs || !tabsIndicator || tabs.offsetParent === null) return;
    const btn = tabs.querySelector(`[data-nav-target="${navKey}"]`);
    if (!btn) return;
    tabsIndicator.style.width = btn.offsetWidth + 'px';
    tabsIndicator.style.transform = `translateX(${btn.offsetLeft}px)`;
  }
  function updateNav(key) {
    const navKey = key === 'case' ? 'trabalhos' : key;
    $$('[data-nav-target]').forEach(btn => {
      const on = btn.dataset.navTarget === navKey;
      btn.classList.toggle('is-active', on);
      if (on) btn.setAttribute('aria-current', 'page'); else btn.removeAttribute('aria-current');
    });
    placeIndicator(navKey);
  }

  function commit(p, push) {
    const first = !current;
    if (current) scrollMemory[current.sig] = window.scrollY;
    if (p.key === 'case' && !renderCase(p.slug)) p = { key: 'trabalhos', slug: null };

    const sig = sigFor(p), hash = hashFor(p);
    if (location.hash !== hash) {
      if (push) history.pushState(null, '', hash); else history.replaceState(null, '', hash);
    }
    const meta = ROUTES[p.key];
    $$('.route-view').forEach(sec => sec.classList.toggle('is-active', sec.id === meta.view));
    hidePreview();
    current = { key: p.key, slug: p.slug, sig };
    updateNav(p.key);
    updateTitle();
    window.scrollTo(0, p.key === 'case' ? 0 : (scrollMemory[sig] || 0));

    if (!first) {
      const h = $(`#${meta.view} h1`);
      if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
    }
    requestAnimationFrame(() => { sizeCanvasesFor(p.key); updateStack(); wake(); });
  }

  function go(hash, opts = {}) {
    const push = opts.push !== false;
    const p = parseHash(hash);
    if (current && current.sig === sigFor(p)) {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      return;
    }
    if (transitioning) { pending = { hash, push }; return; }
    if (!current || opts.instant || reduceMotion) { commit(p, push); return; }

    transitioning = true;
    curtainIndex.textContent = p.key === 'case'
      ? `02 — ${plain('meta.curtainCase')}`
      : `${ROUTES[p.key].num} — ${plain('meta.curtain')}`;
    curtainTitle.textContent = routeLabel(p);
    curtain.classList.remove('is-out');
    curtain.classList.add('is-in');

    setTimeout(() => {
      commit(p, push);
      curtain.classList.replace('is-in', 'is-out');
      setTimeout(() => {
        curtain.classList.remove('is-out');
        transitioning = false;
        if (pending) { const next = pending; pending = null; go(next.hash, { push: next.push }); }
      }, 360);
    }, 240);
  }

  document.addEventListener('click', e => {
    if (e.target.closest('[data-placeholder-link]')) { e.preventDefault(); return; }
    const t = e.target.closest('[data-nav-target], [data-goto], [data-case-link], a[href^="#/"]');
    if (!t) return;
    if (t.tagName === 'A' && (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1)) return;
    e.preventDefault();
    if (t.dataset.navTarget) go('#/' + t.dataset.navTarget);
    else if (t.dataset.goto) go('#/' + t.dataset.goto);
    else if (t.dataset.caseLink) go('#/trabalhos/' + t.dataset.caseLink);
    else go(t.getAttribute('href'));
  });
  window.addEventListener('hashchange', () => go(location.hash || '#/inicio', { push: false }));

  if (tabs && 'ResizeObserver' in window) new ResizeObserver(() => current && updateNav(current.key)).observe(tabs);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => current && updateNav(current.key));

  /* 3. CURSOR — posição aplicada direto no movimento do mouse (sem atraso) -- */
  const cursor = $('#cursor'), cursorLabel = $('#cursor-label');
  if (finePointer && cursor) {
    document.documentElement.classList.add('has-cursor');
    const HOVERABLE = '[data-cursor], a, button, [role="button"], label, input[type="range"], .sticker, canvas';
    let lastEl = null;

    window.addEventListener('pointermove', e => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      if (!cursor.classList.contains('is-visible')) cursor.classList.add('is-visible');
    }, { passive: true });

    document.addEventListener('pointerover', e => {
      const el = e.target.closest(HOVERABLE);
      cursor.classList.toggle('is-text', !!e.target.closest('input:not([type="range"]), textarea'));
      if (el === lastEl) return;
      lastEl = el;
      const key = el && el.dataset.cursor;
      const label = key ? (key.charAt(0) === '@' ? plain(key.slice(1)) : key) : '';
      cursorLabel.textContent = label;
      cursor.classList.toggle('is-hover', !!el);
      cursor.classList.toggle('has-label', !!label);
    });
    document.addEventListener('mouseout', e => { if (!e.relatedTarget) cursor.classList.remove('is-visible'); });
    window.addEventListener('pointerdown', () => cursor.classList.add('is-down'));
    window.addEventListener('pointerup', () => cursor.classList.remove('is-down'));

    // Botões magnéticos
    if (!reduceMotion) {
      let magEl = null, magRect = null;
      document.addEventListener('pointermove', e => {
        const m = e.target.closest('.magnetic');
        if (m !== magEl) {
          if (magEl) magEl.style.transform = '';
          magEl = m;
          magRect = m ? m.getBoundingClientRect() : null;
        }
        if (m && magRect) {
          const dx = (e.clientX - (magRect.left + magRect.width / 2)) * 0.18;
          const dy = (e.clientY - (magRect.top + magRect.height / 2)) * 0.18;
          m.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        }
      }, { passive: true });
      window.addEventListener('scroll', () => { if (magEl) { magEl.style.transform = ''; magEl = null; } }, { passive: true });
    }
  }

  /* Capas provisórias (usadas enquanto o projeto não tem "image") ----------- */
  const SVG = (inner, bg) => `<svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="640" height="400" fill="${bg}"/>${inner}</svg>`;
  const COVERS = {
    'nexo-finance': SVG(`<rect x="190" y="38" width="260" height="324" rx="28" fill="#FAF8F3"/><rect x="214" y="72" width="212" height="96" rx="16" fill="#D94E34"/><text x="232" y="102" fill="#FAF8F3" font-family="JetBrains Mono" font-size="11">SALDO DISPONÍVEL</text><text x="232" y="142" fill="#FAF8F3" font-family="Syne" font-weight="800" font-size="28">R$ 28.450</text><rect x="214" y="184" width="100" height="74" rx="14" fill="#EBE6DB"/><rect x="326" y="184" width="100" height="74" rx="14" fill="#4A5D4E"/><path d="M220 318 Q270 272 320 302 T420 276" stroke="#161514" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="520" cy="110" r="54" fill="#D49B35" opacity="0.9"/><text x="36" y="366" fill="#FAF8F3" font-family="JetBrains Mono" font-size="12">NEXO // PRODUCT &amp; MOTION SYSTEM</text>`, '#161514'),
    'editora-bruma': SVG(`<rect x="110" y="60" width="190" height="280" rx="6" fill="#FAF8F3" stroke="#161514" stroke-width="2"/><rect x="110" y="220" width="190" height="65" fill="#D94E34"/><text x="132" y="130" fill="#161514" font-family="Instrument Serif" font-style="italic" font-size="44">Cadernos</text><text x="132" y="168" fill="#161514" font-family="Instrument Serif" font-style="italic" font-size="44">do Vento</text><rect x="330" y="60" width="190" height="280" rx="6" fill="#161514"/><circle cx="425" cy="175" r="56" fill="#D49B35"/><text x="355" y="295" fill="#FAF8F3" font-family="JetBrains Mono" font-size="12">VOL. 12 • POESIA</text>`, '#E6E0D3'),
    'festival-pulso': SVG(`<g stroke="#D49B35" stroke-width="3" fill="none"><circle cx="320" cy="200" r="150"/><ellipse cx="320" cy="200" rx="150" ry="60" transform="rotate(25 320 200)"/><ellipse cx="320" cy="200" rx="150" ry="60" transform="rotate(-25 320 200)"/></g><circle cx="320" cy="200" r="42" fill="#D94E34"/><text x="40" y="56" fill="#F5F2EB" font-family="Syne" font-weight="800" font-size="26">PULSO.25</text><text x="40" y="362" fill="#D49B35" font-family="JetBrains Mono" font-size="12">AUDIO-REACTIVE STAGE &amp; WEB</text>`, '#111110'),
    'kora-sound': SVG(`<rect x="70" y="55" width="500" height="290" rx="22" fill="#FAF8F3" stroke="#161514" stroke-width="3"/><circle cx="175" cy="165" r="46" fill="#161514"/><line x1="175" y1="165" x2="175" y2="124" stroke="#D94E34" stroke-width="5" stroke-linecap="round"/><circle cx="320" cy="165" r="46" fill="#161514"/><line x1="320" y1="165" x2="352" y2="140" stroke="#D49B35" stroke-width="5" stroke-linecap="round"/><circle cx="465" cy="165" r="46" fill="#D94E34"/><line x1="465" y1="165" x2="435" y2="140" stroke="#FAF8F3" stroke-width="5" stroke-linecap="round"/><rect x="129" y="250" width="382" height="52" rx="10" fill="#161514"/><path d="M145 276 Q200 245 255 276 T365 276 T495 276" stroke="#D49B35" stroke-width="3" fill="none"/>`, '#DDD7C8'),
    'vertice-arquitetura': SVG(`<g stroke="#161514" stroke-width="1" opacity="0.2"><line x1="160" y1="0" x2="160" y2="400"/><line x1="320" y1="0" x2="320" y2="400"/><line x1="480" y1="0" x2="480" y2="400"/><line x1="0" y1="200" x2="640" y2="200"/></g><rect x="160" y="90" width="320" height="220" fill="#4A5D4E"/><rect x="230" y="140" width="180" height="170" fill="#FAF8F3"/><text x="320" y="235" text-anchor="middle" fill="#161514" font-family="Syne" font-weight="800" font-size="30">VÉRTICE</text>`, '#F5F2EB'),
    'semente-botanica': SVG(`<rect x="245" y="95" width="150" height="235" rx="24" fill="#9E5827"/><rect x="285" y="55" width="70" height="42" rx="8" fill="#161514"/><rect x="260" y="145" width="120" height="140" rx="8" fill="#FAF8F3"/><circle cx="320" cy="195" r="24" fill="#4A5D4E"/><text x="320" y="255" text-anchor="middle" fill="#161514" font-family="Instrument Serif" font-style="italic" font-size="28">Semente</text>`, '#4A5D4E')
  };
  function defaultCover(p) {
    const [a = '#1a1a1a', b = '#9fd0f5', c = '#f2efe9'] = p.palette || [];
    return SVG(`<circle cx="470" cy="190" r="130" fill="${b}"/><rect x="60" y="250" width="260" height="90" rx="14" fill="${c}"/><text x="60" y="90" fill="${c}" font-family="Syne" font-weight="800" font-size="36">${esc(strip(loc(p).name))}</text>`, a);
  }
  function cover(p) {
    const L = loc(p);
    if (p.image) return `<img src="${esc(p.image)}" alt="${esc(strip(L.name))} — ${esc(strip(L.tagline))}" loading="lazy" decoding="async">`;
    return COVERS[p.slug] || defaultCover(p);
  }

  /* 4. INÍCIO --------------------------------------------------------------- */
  const stackEl = $('#featured-stack');
  const stickyMQ = window.matchMedia('(min-width: 1024px) and (min-height: 700px)');

  function renderFeatured() {
    const feats = PROJECTS.filter(p => p.featured);
    stackEl.innerHTML = feats.map((rawP, i) => {
      const p = loc(rawP);
      return `
      <a class="stack-card" href="#/trabalhos/${p.slug}" data-case-link="${p.slug}" data-cursor="@cursor.view" style="--i:${i}">
        <article class="stack-card__inner">
          <div class="stack-card__top"><span>${pad(i + 1)} / ${pad(feats.length)}</span><span>${p.client}</span><span>${p.year}</span></div>
          <div class="stack-card__body">
            <div class="stack-card__text">
              <div>
                <span class="chip">${tr('work.cats.' + p.category)}</span>
                <h3 class="stack-card__title display">${p.name}</h3>
                <p class="stack-card__tagline">${p.tagline}</p>
              </div>
              <p class="stack-card__summary">${fmt(p.summary)}</p>
              <ul class="tag-list">${(p.deliverables || []).map(d => `<li>${d}</li>`).join('')}</ul>
              <span class="stack-card__cta">${tr('home.viewCase')} <span class="arrow">→</span></span>
            </div>
            <div class="stack-card__media media">${cover(rawP)}</div>
          </div>
        </article>
      </a>`;
    }).join('');
  }

  function renderMarquee() {
    const row = PROJECTS.map(p => `<span>${strip(loc(p).name)}</span><span class="marquee__star">✦</span>`).join('');
    $('#marquee').innerHTML = `<div class="marquee__group">${row}</div><div class="marquee__group">${row}</div>`;
  }

  // Encolhe e escurece o cartão de baixo enquanto o próximo passa por cima
  let stackQueued = false;
  function updateStack() {
    stackQueued = false;
    if (!current || current.key !== 'inicio') return;
    const cards = stackEl.children;
    const on = stickyMQ.matches && !reduceMotion;
    for (let i = 0; i < cards.length; i++) {
      let p = 0;
      const next = cards[i + 1];
      if (on && next) {
        const a = cards[i].getBoundingClientRect(), b = next.getBoundingClientRect();
        p = Math.min(1, Math.max(0, 1 - (b.top - a.top) / Math.max(1, a.height)));
      }
      cards[i].style.setProperty('--p', p.toFixed(3));
    }
  }
  window.addEventListener('scroll', () => {
    if (!stackQueued && current && current.key === 'inicio') { stackQueued = true; requestAnimationFrame(updateStack); }
  }, { passive: true });

  // Acordeão de especialidades
  const discBox = $('#disciplines');
  let discOpen = 1;
  function renderDisciplines() {
    discBox.innerHTML = arr('disciplines').map((d, i) => `
      <div class="disc${i === discOpen ? ' is-open' : ''}">
        <button type="button" class="disc__head" data-disc="${i}" aria-expanded="${i === discOpen}" data-cursor="@cursor.expand">
          <span class="disc__num mono">${pad(i + 1)}</span>
          <span class="disc__title display">${d.title}</span>
          <span class="disc__icon" aria-hidden="true">+</span>
        </button>
        <div class="disc__body"><div class="disc__clip"><div class="disc__content">
          <p>${fmt(d.desc)}</p>
          <ul class="tag-list">${(d.tags || []).map(t => `<li>${t}</li>`).join('')}</ul>
        </div></div></div>
      </div>`).join('');
  }
  function openDisc(i) {
    discOpen = i;
    $$('.disc', discBox).forEach((el, j) => {
      el.classList.toggle('is-open', j === i);
      el.querySelector('.disc__head').setAttribute('aria-expanded', j === i);
    });
  }
  discBox.addEventListener('click', e => { const h = e.target.closest('[data-disc]'); if (h) openDisc(+h.dataset.disc); });
  if (finePointer) discBox.addEventListener('mouseover', e => {
    const h = e.target.closest('[data-disc]');
    if (h && +h.dataset.disc !== discOpen) openDisc(+h.dataset.disc);
  });

  /* 5. TRABALHOS ------------------------------------------------------------ */
  const worksEl = $('#works'), preview = $('#work-preview'), previewArt = $('#work-preview-art');
  const CATS = ['product', 'brand', 'web'];
  let workCat = 'all', workMode = 'grid', previewIdx = -1;

  function hidePreview() { if (preview) preview.classList.remove('is-shown'); }

  function renderWorkFilters() {
    $('#work-filters').innerHTML = ['all'].concat(CATS).map(c => `
      <button type="button" class="seg-btn${c === workCat ? ' is-on' : ''}" aria-pressed="${c === workCat}" data-work-filter="${c}" data-cursor="@cursor.filter">
        ${c === 'all' ? `${tr('work.all')} (${PROJECTS.length})` : tr('work.cats.' + c)}
      </button>`).join('');
  }
  $('#work-filters').addEventListener('click', e => {
    const b = e.target.closest('[data-work-filter]');
    if (!b) return;
    workCat = b.dataset.workFilter;
    renderWorkFilters();
    renderWorks();
  });

  function renderWorks() {
    const items = PROJECTS.filter(p => workCat === 'all' || p.category === workCat);
    previewIdx = -1;
    if (workMode === 'grid') {
      worksEl.className = 'works works--grid';
      worksEl.innerHTML = items.map((rawP, i) => {
        const p = loc(rawP);
        const wide = i === 0 && items.length % 2 === 1;
        return `
        <a href="#/trabalhos/${p.slug}" data-case-link="${p.slug}" data-cursor="@cursor.view" class="work-card${wide ? ' work-card--wide' : ''}">
          <div class="work-card__media media">${cover(rawP)}<span class="media__badge">${p.year} · ${tr('work.cats.' + p.category)}</span></div>
          <div class="work-card__body">
            <p class="work-card__client">${p.client}</p>
            <div class="work-card__row">
              <h2 class="work-card__title display">${p.name} <em>— ${p.tagline}</em></h2>
              <span class="work-card__open">${tr('work.open')} ↗</span>
            </div>
            <p class="work-card__summary">${fmt(p.summary)}</p>
          </div>
        </a>`;
      }).join('');
    } else {
      worksEl.className = 'works works--list';
      worksEl.innerHTML = items.map((rawP, i) => {
        const p = loc(rawP);
        return `
        <a href="#/trabalhos/${p.slug}" data-case-link="${p.slug}" data-preview-idx="${PROJECTS.indexOf(rawP)}" data-cursor="@cursor.view" class="work-row">
          <div class="work-row__main">
            <span class="work-row__num">${pad(i + 1)}</span>
            <div>
              <h2 class="work-row__title display">${p.name}</h2>
              <p class="work-row__sub">${p.client} — ${p.role}</p>
            </div>
          </div>
          <div class="work-row__meta">
            <span class="chip">${tr('work.cats.' + p.category)}</span>
            <span>${p.year}</span>
            <span class="work-row__arrow">→</span>
          </div>
        </a>`;
      }).join('');
    }
    hidePreview();
  }

  // Prévia flutuante no modo lista
  if (finePointer) {
    let queued = false, px = 0, py = 0;
    const setPos = (x, y) => {
      px = Math.min(x + 200, window.innerWidth - 180);
      py = y - 20;
    };
    worksEl.addEventListener('pointerover', e => {
      if (workMode !== 'list') return;
      const row = e.target.closest('.work-row');
      if (!row) return;
      const idx = +row.dataset.previewIdx;
      if (idx !== previewIdx) { previewArt.innerHTML = cover(PROJECTS[idx]); previewIdx = idx; }
      if (!preview.classList.contains('is-shown')) {
        setPos(e.clientX, e.clientY);
        preview.style.setProperty('--px', px + 'px');
        preview.style.setProperty('--py', py + 'px');
      }
      preview.classList.add('is-shown');
    });
    worksEl.addEventListener('pointermove', e => {
      if (workMode !== 'list') return;
      setPos(e.clientX, e.clientY);
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        preview.style.setProperty('--px', px + 'px');
        preview.style.setProperty('--py', py + 'px');
      });
    });
    worksEl.addEventListener('pointerout', e => {
      const to = e.relatedTarget;
      if (!to || !to.closest || !to.closest('.work-row')) hidePreview();
    });
  }

  const modeGrid = $('#mode-grid'), modeList = $('#mode-list');
  function setMode(mode) {
    workMode = mode;
    modeGrid.classList.toggle('is-on', mode === 'grid');
    modeList.classList.toggle('is-on', mode === 'list');
    modeGrid.setAttribute('aria-pressed', mode === 'grid');
    modeList.setAttribute('aria-pressed', mode === 'list');
    renderWorks();
  }
  modeGrid.addEventListener('click', () => setMode('grid'));
  modeList.addEventListener('click', () => setMode('list'));

  /* 6. ESTUDO DE CASO ------------------------------------------------------- */
  const caseEl = $('#case');
  function renderCase(slug) {
    const idx = PROJECTS.findIndex(p => p.slug === slug);
    if (idx === -1) return false;
    const rawP = PROJECTS[idx], p = loc(rawP), next = loc(PROJECTS[(idx + 1) % PROJECTS.length]);
    const gallery = (rawP.gallery || []).filter(Boolean);
    const quote = fmt(p.testimonial || '');
    const procHint = tr('case.processHint');
    const liveHint = tr('case.liveHint');

    caseEl.innerHTML = `
      <div class="case-top">
        <a href="#/trabalhos" class="btn btn--ghost btn--sm" data-cursor="@cursor.back">${tr('case.back')}</a>
        <span class="mono small muted">${tr('case.counter', { n: pad(idx + 1), total: pad(PROJECTS.length) })}</span>
      </div>

      <header class="case-head">
        <div class="case-tags">
          <span class="chip chip--accent">${p.year}</span>
          <span class="chip">${tr('work.cats.' + p.category)}</span>
          <span class="chip">${p.client}</span>
        </div>
        <h1 class="case-title display">${p.name}</h1>
        <p class="case-tagline">${p.tagline}</p>
        <p class="case-summary">${fmt(p.summary)}</p>
        ${rawP.link
          ? `<a class="btn btn--accent btn--sm case-live" href="${esc(rawP.link)}" target="_blank" rel="noopener noreferrer" data-cursor="@cursor.open">${tr('case.live')} ↗</a>`
          : (liveHint ? `<p class="case-live">${liveHint}</p>` : '')}
      </header>

      <div class="case-hero media">${cover(rawP)}</div>

      <div class="case-grid">
        <aside class="case-aside">
          <dl>
            <div><dt>${tr('case.client')}</dt><dd>${p.client}</dd></div>
            <div><dt>${tr('case.role')}</dt><dd>${p.role}</dd></div>
            <div><dt>${tr('case.year')}</dt><dd>${p.year}</dd></div>
            <div><dt>${tr('case.deliverables')}</dt><dd><ul class="tag-list">${(p.deliverables || []).map(d => `<li>${d}</li>`).join('')}</ul></dd></div>
          </dl>
        </aside>

        <div class="case-main">
          <section><h2 class="case-label">${tr('case.challenge')}</h2><p class="case-text">${fmt(p.challenge)}</p></section>
          <section><h2 class="case-label">${tr('case.solution')}</h2><p class="case-text">${fmt(p.solution)}</p></section>

          <section class="palette">
            <div class="palette__head"><span>${tr('case.palette')}</span><span class="palette__copied" aria-live="polite">${tr('case.copied')}</span></div>
            <div class="palette__grid">
              ${(rawP.palette || []).map(hex => `<button type="button" class="swatch" data-copy-hex="${hex}" data-cursor="@cursor.copy" style="background:${hex}"><span>${hex}</span></button>`).join('')}
            </div>
          </section>

          <section><h2 class="case-label">${tr('case.results')}</h2>
            <div class="results">${(p.results || []).map(r => `<div class="result">${fmt(r)}</div>`).join('')}</div>
          </section>

          ${quote ? `<section><h2 class="case-label">${tr('case.quote')}</h2><blockquote class="quote">${quote}</blockquote></section>` : ''}

          ${gallery.length
            ? `<section><h2 class="case-label">${tr('case.process')}</h2><div class="gallery">${gallery.map(src => `<img src="${esc(src)}" alt="${esc(strip(p.name))}" loading="lazy" decoding="async">`).join('')}</div></section>`
            : (procHint ? `<section><h2 class="case-label">${tr('case.process')}</h2><p class="case-text">${procHint}</p></section>` : '')}
        </div>
      </div>

      <a class="case-next" href="#/trabalhos/${next.slug}" data-case-link="${next.slug}" data-cursor="@cursor.next">
        <div><span class="kicker">${tr('case.next')}</span><p class="case-next__title display">${next.name}</p></div>
        <span class="case-next__arrow" aria-hidden="true">→</span>
      </a>`;
    return true;
  }
  caseEl.addEventListener('click', e => {
    const b = e.target.closest('[data-copy-hex]');
    if (!b) return;
    copyText(b.dataset.copyHex);
    const fb = $('.palette__copied', caseEl);
    if (fb) { fb.classList.add('is-visible'); clearTimeout(fb._t); fb._t = setTimeout(() => fb.classList.remove('is-visible'), 1800); }
  });

  /* 7. LABORATÓRIO (só anima com a aba aberta e o experimento na tela) ------ */
  const labActive = () => current && current.key === 'laboratorio';

  $$('#lab-filters [data-lab-filter]').forEach(btn => btn.addEventListener('click', () => {
    const cat = btn.dataset.labFilter;
    $$('#lab-filters [data-lab-filter]').forEach(b => {
      const on = b === btn;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on);
    });
    $$('.lab-card').forEach(card => { card.hidden = !(cat === 'all' || card.dataset.labCat === cat); });
    requestAnimationFrame(() => { sizeCanvasesFor('laboratorio'); wake(); });
  }));

  // EXP 01 — tipografia cinética
  const kinStage = $('#kin-stage'), kinInput = $('#kin-input'), kinOut = $('#kin-output');
  const kinSpeed = $('#kin-speed'), kinAmp = $('#kin-amp'), kinSkew = $('#kin-skew');
  let kinSpans = [], kin = { sp: 0, amp: 0, sk: 0 };
  function readKin() {
    kin = { sp: +kinSpeed.value / 35, amp: (+kinAmp.value / 100) * 28, sk: (+kinSkew.value / 100) * 22 };
  }
  function buildKin() {
    const text = (kinInput.value.trim() || 'MOVIMENTO').toUpperCase();
    const frag = document.createDocumentFragment();
    kinSpans = Array.from(text).map(ch => {
      const s = document.createElement('span');
      s.textContent = ch === ' ' ? '\u00A0' : ch;
      frag.appendChild(s);
      return s;
    });
    kinOut.replaceChildren(frag);
    wake();
  }
  readKin(); buildKin();
  kinInput.addEventListener('input', buildKin);
  [kinSpeed, kinAmp, kinSkew].forEach(el => el.addEventListener('input', () => { readKin(); wake(); }));
  watch(kinStage);
  tasks.add(t => {
    if (!labActive() || !visible(kinStage) || reduceMotion) return false;
    for (let i = 0; i < kinSpans.length; i++) {
      const y = Math.sin(t * 1.32 * kin.sp + i * 0.55) * kin.amp;
      const sk = Math.cos(t * 1.32 * kin.sp + i * 0.45) * kin.sk;
      kinSpans[i].style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) skewX(${sk.toFixed(1)}deg)`;
    }
    return true;
  });

  // EXP 02 — malha harmônica
  const harmCanvas = $('#harm-canvas'), harmCtx = harmCanvas.getContext('2d');
  const HARM = [
    { cols: ['#9fd0f5', '#4f84ad', '#f2efe9'], freq: 0.016 },
    { cols: ['#f2efe9', '#6f6f6f', '#9fd0f5'], freq: 0.024 },
    { cols: ['#9fd0f5', '#f2efe9', '#2f5677'], freq: 0.011 }
  ];
  let harmIdx = 0, harmMouseY = 0.5, harmSeed = 104;
  function harmLabels() {
    $('#harm-name').textContent = strip(arr('lab.palettes')[harmIdx] || '');
    $('#harm-seed').textContent = `${plain('lab.seed')} #${harmSeed}`;
  }
  function cycleHarm() {
    harmIdx = (harmIdx + 1) % HARM.length;
    harmSeed = Math.floor(100 + Math.random() * 899);
    harmLabels();
    wake();
  }
  harmCanvas.addEventListener('pointermove', e => {
    const r = harmCanvas.getBoundingClientRect();
    harmMouseY = (e.clientY - r.top) / Math.max(1, r.height);
  }, { passive: true });
  harmCanvas.addEventListener('click', cycleHarm);
  $('#harm-btn').addEventListener('click', cycleHarm);
  watch(harmCanvas);
  function drawHarm(t) {
    const w = harmCanvas.width, h = harmCanvas.height, s = harmCanvas._scale || 1;
    if (!w) return;
    const pal = HARM[harmIdx], cw = w / s, ch = h / s;
    harmCtx.setTransform(s, 0, 0, s, 0, 0);
    harmCtx.fillStyle = '#121212';
    harmCtx.fillRect(0, 0, cw, ch);
    for (let l = 0; l < 15; l++) {
      harmCtx.beginPath();
      harmCtx.strokeStyle = pal.cols[l % pal.cols.length];
      harmCtx.lineWidth = l % 3 === 0 ? 2 : 1;
      harmCtx.globalAlpha = 0.3 + (l / 15) * 0.7;
      for (let x = 0; x <= cw; x += 10) {
        const wave = Math.sin(x * pal.freq + t * 2 + l * 0.35) * (16 + harmMouseY * 26);
        const y = ch * 0.2 + (l / 15) * (ch * 0.6) + wave;
        if (x === 0) harmCtx.moveTo(x, y); else harmCtx.lineTo(x, y);
      }
      harmCtx.stroke();
    }
    harmCtx.globalAlpha = 1;
  }
  tasks.add(t => {
    if (!labActive() || !visible(harmCanvas)) return false;
    drawHarm(reduceMotion ? 0 : t);
    return !reduceMotion;
  });

  // EXP 03 — física elástica
  const sprCanvas = $('#spring-canvas'), sprCtx = sprCanvas.getContext('2d');
  const sprK = $('#spring-k'), sprF = $('#spring-f');
  let nodeX = -1, nodeY = -1, velX = 12, velY = -8, dragNode = false, labPull = 'PUXE';
  sprCanvas.addEventListener('pointerdown', e => {
    dragNode = true;
    sprCanvas.setPointerCapture(e.pointerId);
    const r = sprCanvas.getBoundingClientRect();
    nodeX = e.clientX - r.left; nodeY = e.clientY - r.top;
    velX = velY = 0;
    wake();
  });
  sprCanvas.addEventListener('pointermove', e => {
    if (!dragNode) return;
    const r = sprCanvas.getBoundingClientRect();
    nodeX = e.clientX - r.left; nodeY = e.clientY - r.top;
  });
  const releaseNode = () => { dragNode = false; wake(); };
  sprCanvas.addEventListener('pointerup', releaseNode);
  sprCanvas.addEventListener('pointercancel', releaseNode);
  $('#spring-throw').addEventListener('click', () => {
    velX = (Math.random() > 0.5 ? 1 : -1) * 26;
    velY = (Math.random() - 0.5) * 28;
    wake();
  });
  [sprK, sprF].forEach(el => el.addEventListener('input', wake));
  watch(sprCanvas);
  tasks.add(() => {
    if (!labActive() || !visible(sprCanvas) || !sprCanvas.width) return false;
    const s = sprCanvas._scale || 1, w = sprCanvas.width / s, h = sprCanvas.height / s;
    const ax = w * 0.5, ay = h * 0.5;
    if (nodeX < 0) { nodeX = w * 0.65; nodeY = h * 0.5; }
    if (!dragNode) {
      const k = +sprK.value * 0.008, fr = +sprF.value * 0.01;
      velX = (velX + (ax - nodeX) * k) * fr;
      velY = (velY + (ay - nodeY) * k) * fr;
      nodeX += velX; nodeY += velY;
    }
    sprCtx.setTransform(s, 0, 0, s, 0, 0);
    sprCtx.fillStyle = '#121212';
    sprCtx.fillRect(0, 0, w, h);
    sprCtx.beginPath();
    sprCtx.strokeStyle = 'rgba(159, 208, 245, 0.75)';
    sprCtx.lineWidth = 2.5;
    const steps = 14;
    for (let i = 0; i <= steps; i++) {
      const p = i / steps;
      const perp = (i === 0 || i === steps) ? 0 : (i % 2 === 0 ? 9 : -9);
      sprCtx.lineTo(ax + (nodeX - ax) * p + perp, ay + (nodeY - ay) * p - perp);
    }
    sprCtx.stroke();
    sprCtx.fillStyle = '#f2efe9';
    sprCtx.beginPath(); sprCtx.arc(ax, ay, 6, 0, Math.PI * 2); sprCtx.fill();
    sprCtx.fillStyle = '#9fd0f5';
    sprCtx.beginPath(); sprCtx.arc(nodeX, nodeY, 24, 0, Math.PI * 2); sprCtx.fill();
    sprCtx.fillStyle = '#0e1a24';
    sprCtx.font = '600 10px "JetBrains Mono", monospace';
    sprCtx.textAlign = 'center';
    sprCtx.fillText(labPull, nodeX, nodeY + 3);
    return dragNode || Math.abs(velX) + Math.abs(velY) > 0.02 || Math.abs(nodeX - ax) + Math.abs(nodeY - ay) > 0.5;
  });

  // EXP 04 — pôster 3D
  const poster = $('#poster'), posterArt = $('#poster-art'), posterGlare = $('#poster-glare');
  const POSTERS = [
    { bg: '#9fd0f5', c1: '#1a1a1a', c2: '#f2efe9' },
    { bg: '#1a1a1a', c1: '#f2efe9', c2: '#9fd0f5' },
    { bg: '#f2efe9', c1: '#2f5677', c2: '#1a1a1a' }
  ];
  let pIdx = 0;
  function drawPoster() {
    const v = POSTERS[pIdx];
    $('#poster-name').textContent = strip(arr('lab.posters')[pIdx] || '');
    posterArt.innerHTML = `
      <svg viewBox="0 0 270 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="270" height="240" fill="${v.bg}"/>
        <path d="M35 190 A 95 95 0 0 1 235 190 Z" fill="${v.c1}"/>
        <circle cx="135" cy="90" r="36" fill="${v.c2}"/>
        <text x="22" y="34" fill="${v.c1}" font-family="JetBrains Mono" font-size="10">BR // MODERNISMO</text>
        <text x="22" y="222" fill="${v.c2}" font-family="Syne" font-weight="800" font-size="18">FORMA PURA</text>
      </svg>`;
  }
  let tiltQueued = false, tiltX = 0.5, tiltY = 0.5;
  poster.addEventListener('pointermove', e => {
    if (reduceMotion) return;
    const r = poster.getBoundingClientRect();
    tiltX = (e.clientX - r.left) / r.width;
    tiltY = (e.clientY - r.top) / r.height;
    if (tiltQueued) return;
    tiltQueued = true;
    requestAnimationFrame(() => {
      tiltQueued = false;
      poster.style.transform = `rotateX(${((0.5 - tiltY) * 26).toFixed(1)}deg) rotateY(${((tiltX - 0.5) * 26).toFixed(1)}deg) scale(1.03)`;
      posterGlare.style.opacity = '1';
      posterGlare.style.background = `radial-gradient(circle at ${(tiltX * 100).toFixed(0)}% ${(tiltY * 100).toFixed(0)}%, rgba(255,255,255,.45), transparent 65%)`;
    });
  });
  poster.addEventListener('pointerleave', () => { poster.style.transform = ''; posterGlare.style.opacity = '0'; });
  const nextPoster = () => { pIdx = (pIdx + 1) % POSTERS.length; drawPoster(); };
  poster.addEventListener('click', nextPoster);
  poster.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); nextPoster(); } });
  $('#poster-btn').addEventListener('click', nextPoster);

  function renderLabTexts() {
    harmLabels();
    drawPoster();
    labPull = plain('lab.pull');
    wake();
  }

  /* 8. SOBRE ---------------------------------------------------------------- */
  const POLAROID_ART = [
    `<svg viewBox="0 0 300 280" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="300" height="280" fill="#2a2a2a"/><rect x="40" y="60" width="150" height="105" rx="8" fill="#111"/><rect x="50" y="70" width="130" height="80" fill="#9fd0f5"/><circle cx="230" cy="145" r="28" fill="#f2efe9"/><circle cx="230" cy="145" r="18" fill="#3b2a20"/><rect x="30" y="190" width="240" height="12" rx="6" fill="#3d3d3d"/></svg>`,
    `<svg viewBox="0 0 300 280" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="300" height="280" fill="#9fd0f5"/><rect x="45" y="35" width="210" height="210" rx="8" fill="#f2efe9"/><path d="M75 95 H215 M75 135 H185 M75 175 Q140 140 215 195" stroke="#1a1a1a" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`,
    `<svg viewBox="0 0 300 280" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="300" height="280" fill="#2f5677"/><circle cx="220" cy="70" r="36" fill="#f2efe9"/><rect x="35" y="110" width="85" height="170" fill="#1a1a1a"/><rect x="135" y="80" width="115" height="200" fill="#d9d4ca"/></svg>`,
    `<svg viewBox="0 0 300 280" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="300" height="280" fill="#1a1a1a"/><circle cx="150" cy="140" r="88" fill="#9fd0f5"/><circle cx="150" cy="140" r="32" fill="#f2efe9"/><circle cx="150" cy="140" r="8" fill="#1a1a1a"/></svg>`
  ];
  let polIdx = 0;
  function renderPolaroid() {
    const caps = arr('about.polaroids');
    const n = Math.max(caps.length, 1);
    polIdx %= n;
    const img = (SITE.aboutPhotos || [])[polIdx];
    $('#polaroid-art').innerHTML = img
      ? `<img src="${esc(img)}" alt="${esc(strip(caps[polIdx] || ''))}" loading="lazy" decoding="async">`
      : POLAROID_ART[polIdx % POLAROID_ART.length];
    $('#polaroid-cap').textContent = `${pad(polIdx + 1)}/${pad(n)} · ${strip(caps[polIdx] || '')}`;
  }
  const polStack = $('#polaroid-stack');
  const nextPolaroid = () => { polIdx += 1; renderPolaroid(); };
  polStack.addEventListener('click', nextPolaroid);
  polStack.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); nextPolaroid(); } });

  // Mesa de objetos arrastáveis
  const desk = $('#desk'), deskNote = $('#desk-note'), stickers = $$('.sticker', desk);
  let zTop = 20;
  function showStory(i) {
    const s = arr('about.stickers')[i];
    if (s) deskNote.innerHTML = fmt(s.story);
  }
  function renderStickers() {
    const list = arr('about.stickers');
    stickers.forEach(st => {
      const i = +st.dataset.sticker, item = list[i] || {};
      const lab = $('[data-sticker-label]', st);
      if (lab) lab.textContent = strip(item.label || '');
      st.setAttribute('aria-label', strip(item.label || ''));
    });
  }
  stickers.forEach(st => {
    const i = +st.dataset.sticker;
    const rot = parseFloat(st.dataset.r || '0');
    let dragging = false, sx = 0, sy = 0, baseL = 0, baseT = 0, dx = 0, dy = 0, bw = 0, bh = 0, queued = false;
    st.tabIndex = 0;
    st.setAttribute('role', 'button');
    if (finePointer) st.addEventListener('mouseenter', () => showStory(i));
    st.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showStory(i); } });
    st.addEventListener('pointerdown', e => {
      dragging = true;
      st.style.zIndex = ++zTop;
      st.style.transition = 'none';
      st.classList.add('is-dragging');
      st.setPointerCapture(e.pointerId);
      showStory(i);
      baseL = st.offsetLeft; baseT = st.offsetTop;
      bw = desk.clientWidth; bh = desk.clientHeight;
      sx = e.clientX; sy = e.clientY; dx = dy = 0;
      st.style.transform = `scale(1.07) rotate(${rot}deg)`;
    });
    st.addEventListener('pointermove', e => {
      if (!dragging) return;
      const nx = Math.max(6, Math.min(bw - st.offsetWidth - 6, baseL + (e.clientX - sx)));
      const ny = Math.max(6, Math.min(bh - st.offsetHeight - 60, baseT + (e.clientY - sy)));
      dx = nx - baseL; dy = ny - baseT;
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        if (dragging) st.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(1.07) rotate(${rot}deg)`;
      });
    });
    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      st.classList.remove('is-dragging');
      st.style.left = `${((baseL + dx) / bw) * 100}%`;
      st.style.top = `${((baseT + dy) / bh) * 100}%`;
      st.style.transform = `rotate(${rot}deg)`;
    };
    st.addEventListener('pointerup', endDrag);
    st.addEventListener('pointercancel', endDrag);
  });
  $('#desk-reset').addEventListener('click', () => {
    stickers.forEach(st => {
      st.style.transition = reduceMotion ? 'none' : 'left .45s cubic-bezier(.34,1.56,.64,1), top .45s cubic-bezier(.34,1.56,.64,1), transform .45s cubic-bezier(.34,1.56,.64,1)';
      st.style.left = `${st.dataset.x}%`;
      st.style.top = `${st.dataset.y}%`;
      st.style.transform = `rotate(${st.dataset.r}deg)`;
      setTimeout(() => { st.style.transition = ''; }, 480);
    });
    deskNote.innerHTML = tr('about.organized');
  });

  function renderAboutLists() {
    $('#about-chips').innerHTML = arr('about.chips').map(c => `<span>${fmt(c)}</span>`).join('');

    $('#now-grid').innerHTML = arr('about.now').map((n, i) => `
      <div class="info-card">
        <div class="info-card__label"><span>${n.label}</span>${i === 0 ? '<span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>' : ''}</div>
        <div><p class="info-card__title">${fmt(n.title)}</p><p class="info-card__meta">${fmt(n.meta)}</p></div>
      </div>`).join('');

    $('#principles-grid').innerHTML = arr('about.principles').map(p => `
      <div class="principle">
        <span class="principle__num">${p.tag}</span>
        <h3>${fmt(p.title)}</h3>
        <p>${fmt(p.desc)}</p>
      </div>`).join('');

    $('#exp-list').innerHTML = arr('about.experience').map(e => `
      <li>
        <div>
          <p class="timeline__role">${e.role}</p>
          <p class="timeline__org">${fmt(e.org)}</p>
          ${fmt(e.desc) ? `<p class="timeline__desc">${fmt(e.desc)}</p>` : ''}
        </div>
        <span class="timeline__date">${e.period}</span>
      </li>`).join('');

    const mini = list => list.map(x => `
      <div class="mini-card">
        <div><strong>${x.title}</strong><span>${fmt(x.meta)}</span></div>
        ${x.year ? `<span class="mono">${x.year}</span>` : ''}
      </div>`).join('');
    $('#edu-list').innerHTML = mini(arr('about.education'));
    $('#awards-list').innerHTML = mini(arr('about.awards'));

    $('#cv-link').innerHTML = SITE.cvUrl
      ? `<a class="btn btn--ghost btn--sm" href="${esc(SITE.cvUrl)}" target="_blank" rel="noopener noreferrer" data-cursor="@cursor.open">${tr('about.cv')}</a>`
      : tr('about.cvHint');
  }

  /* 9. CONTATO -------------------------------------------------------------- */
  $$('[data-copy-email]').forEach(btn => btn.addEventListener('click', () => {
    copyText(SITE.email || '');
    const st = $('[data-copy-status]', btn);
    if (!st) return;
    st.textContent = plain('contact.copied');
    clearTimeout(btn._t);
    btn._t = setTimeout(() => { st.innerHTML = tr('contact.copy'); }, 2400);
  }));

  $$('.pill-opt[data-scope]').forEach(pill => pill.addEventListener('click', () => {
    const on = !pill.classList.contains('is-on');
    pill.classList.toggle('is-on', on);
    pill.setAttribute('aria-pressed', on);
  }));
  $$('.pill-opt[data-timeline]').forEach(pill => pill.addEventListener('click', () => {
    $$('.pill-opt[data-timeline]').forEach(p => {
      const on = p === pill;
      p.classList.toggle('is-on', on);
      p.setAttribute('aria-pressed', on);
    });
  }));

  $('#brief').addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#f-name').value.trim(), email = $('#f-email').value.trim(), msg = $('#f-msg').value.trim();
    const L = k => plain('contact.mailLabels.' + k);
    const scopes = $$('.pill-opt[data-scope].is-on').map(b => plain('contact.scopes.' + b.dataset.scope));
    const tl = $('.pill-opt[data-timeline].is-on');
    const timeline = tl ? plain('contact.timelines.' + tl.dataset.timeline) : '';
    const body = `${L('name')}: ${name}\n${L('email')}: ${email}\n${L('scope')}: ${scopes.join(', ') || L('general')}\n${L('timeline')}: ${timeline}\n\n${msg}`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(plain('contact.mailSubject', { name }))}&body=${encodeURIComponent(body)}`;
    $('#brief-ok-title').textContent = plain('contact.okTitle', { name });
    $('#brief-ok-meta').textContent = plain('contact.okMeta', { email: SITE.email });
    $('#brief-ok').hidden = false;
  });

  /* 10. RODAPÉ -------------------------------------------------------------- */
  function renderSocials() {
    const list = SITE.socials || [];
    const attrs = s => (s.url && s.url !== '#')
      ? `href="${esc(s.url)}" target="_blank" rel="noopener noreferrer"`
      : 'href="#" data-placeholder-link';
    $$('[data-socials="pills"]').forEach(el => {
      el.innerHTML = list.map(s => `<a ${attrs(s)} data-cursor="@cursor.open">${esc(s.label)} ↗</a>`).join('');
    });
    $$('[data-socials="list"]').forEach(el => {
      el.innerHTML = list.map(s => `<li><a ${attrs(s)} data-cursor="@cursor.open">${esc(s.label)} <small>${esc(s.handle || '')}</small></a></li>`).join('');
    });
  }

  const clockEls = $$('[data-clock]');
  let clockFmt = null;
  try {
    clockFmt = new Intl.DateTimeFormat('pt-BR', { timeZone: SITE.timezone || 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
  } catch (e) {}
  function tickClock() {
    if (document.hidden) return;
    const s = clockFmt ? clockFmt.format(new Date()) : new Date().toTimeString().slice(0, 8);
    clockEls.forEach(el => { el.textContent = el.dataset.clock === 'short' ? s.slice(0, 5) : s; });
  }

  $('#to-top').addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

  /* 11. CANVAS DO HERO (baixa resolução; só anima com o Início na tela) ----- */
  const heroCanvas = $('#hero-canvas'), heroCtx = heroCanvas.getContext('2d');
  let heroBoost = 0, gIdx = 0;
  const GLYPHS = ['✦', '✺', '❖', '✹'];
  $('#hero-spin').addEventListener('click', () => {
    heroBoost = 1.2;
    gIdx = (gIdx + 1) % GLYPHS.length;
    const g = $('#hero-glyph');
    g.textContent = GLYPHS[gIdx];
    g.style.transform = `rotate(${gIdx * 90}deg)`;
    wake();
  });
  watch(heroCanvas);
  function drawHero(t) {
    const w = heroCanvas.width, h = heroCanvas.height;
    if (!w) return;
    heroCtx.clearRect(0, 0, w, h);
    heroBoost *= 0.96;
    const orbs = [
      { x: 0.28 + Math.sin(t * 0.7) * 0.12, y: 0.38 + Math.cos(t * 0.5) * 0.1, c: 'rgba(159, 208, 245, 0.16)' },
      { x: 0.72 + Math.cos(t * 0.6) * 0.12, y: 0.45 + Math.sin(t * 0.8) * 0.1, c: 'rgba(63, 109, 146, 0.24)' },
      { x: 0.50 + Math.sin(t * 0.9) * 0.15, y: 0.70 + Math.cos(t * 0.7) * 0.1, c: 'rgba(242, 239, 233, 0.06)' }
    ];
    const rad = Math.max(w, h) * (0.36 + heroBoost * 0.12);
    orbs.forEach(o => {
      const g = heroCtx.createRadialGradient(o.x * w, o.y * h, 0, o.x * w, o.y * h, rad);
      g.addColorStop(0, o.c);
      g.addColorStop(1, 'rgba(26, 26, 26, 0)');
      heroCtx.fillStyle = g;
      heroCtx.fillRect(0, 0, w, h);
    });
  }
  tasks.add(t => {
    if (!current || current.key !== 'inicio' || !visible(heroCanvas)) return false;
    drawHero(reduceMotion ? 0 : t * 1.32);
    return !reduceMotion;
  });

  function sizeCanvas(c, scale) {
    if (!c || !c.parentElement) return;
    const r = c.parentElement.getBoundingClientRect();
    if (!r.width) return;
    const W = Math.max(1, Math.floor(r.width * scale)), H = Math.max(1, Math.floor(r.height * scale));
    if (c.width !== W || c.height !== H) { c.width = W; c.height = H; }
    c._scale = scale;
  }
  function sizeCanvasesFor(key) {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    if (key === 'inicio') { sizeCanvas(heroCanvas, 0.35); if (reduceMotion) drawHero(0); }
    if (key === 'laboratorio') { sizeCanvas(harmCanvas, dpr); sizeCanvas(sprCanvas, dpr); }
  }
  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (current) { sizeCanvasesFor(current.key); updateNav(current.key); updateStack(); }
      wake();
    }, 120);
  });

  /* 12. INICIALIZAÇÃO ------------------------------------------------------- */
  function renderAll() {
    renderFeatured();
    renderMarquee();
    renderDisciplines();
    renderWorkFilters();
    renderWorks();
    renderLabTexts();
    renderPolaroid();
    renderStickers();
    renderAboutLists();
    renderSocials();
  }

  setLang(state.lang);
  go(location.hash || '#/inicio', { instant: true, push: false });
  tickClock();
  setInterval(tickClock, 1000);
})();
};
