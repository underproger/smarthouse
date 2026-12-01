/* Smart House — головна сторінка. Без залежностей. */
(function () {
  'use strict';

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Рік у футері ---------- */
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- Шапка: фон після прокрутки ---------- */
  var header = $('[data-header]');
  function onScroll() { if (header) header.classList.toggle('is-scrolled', window.scrollY > 20); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Блокування прокрутки ---------- */
  var locks = 0;
  function lockScroll(on) {
    locks = Math.max(0, locks + (on ? 1 : -1));
    document.body.classList.toggle('is-locked', locks > 0);
    if (lenis) { if (locks > 0) lenis.stop(); else lenis.start(); }
  }

  /* ---------- Плавна прокрутка (Lenis, assets/js/vendor) ----------
     Лише колесо/тачпад на десктопі; тач — нативний. Вимикається при prefers-reduced-motion.
     Вкладені прокручувані блоки (меню, модалки, таблиці) гортаються як зазвичай. */
  var lenis = null;
  if (window.Lenis && !reduceMotion) {
    lenis = new window.Lenis({
      autoRaf: true,
      lerp: 0.1,
      allowNestedScroll: true,
      prevent: function (node) { return !!(node.closest && node.closest('dialog, .drawer, [data-lenis-prevent]')); }
    });
  }
  // Якорі на цій же сторінці — плавно; відступ під шапку бере зі scroll-padding-top / scroll-margin-top (як і нативна прокрутка)
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="#"]');
    if (!a || e.defaultPrevented || a.hasAttribute('data-lightbox')) return;
    var url = new URL(a.href, location.href);
    if (url.pathname !== location.pathname || url.search !== location.search || url.hash.length < 2) return;
    var target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
    if (!target) return;
    e.preventDefault();
    if (history.pushState) history.pushState(null, '', url.hash);
    if (lenis) lenis.scrollTo(target, { duration: 1.2 });
    else target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  /* ---------- Кнопка «Нагору» ---------- */
  (function () {
    var btn = $('[data-to-top]');
    if (!btn) return;
    var ring = $('[data-to-top-progress]', btn);
    var ticking = false;
    function update() {
      ticking = false;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var y = window.scrollY;
      btn.classList.toggle('is-visible', y > window.innerHeight * 0.8);
      if (ring) ring.style.strokeDashoffset = String(100 - (max > 0 ? Math.min(1, y / max) * 100 : 0));
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('resize', update);
    update();
    btn.addEventListener('click', function () {
      if (lenis) lenis.scrollTo(0, { duration: 1.4 });
      else window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      var logo = $('.logo');
      if (logo) logo.focus({ preventScroll: true }); // фокус клавіатури — теж нагору
    });
  })();

  /* ---------- Бургер / мобільне меню ---------- */
  var burger = $('[data-burger]');
  var drawer = $('[data-drawer]');
  var drawerTimer;
  function setDrawer(open) {
    if (!drawer || !burger) return;
    if (open === (burger.getAttribute('aria-expanded') === 'true')) return;
    clearTimeout(drawerTimer);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Закрити меню' : 'Відкрити меню');
    header.classList.toggle('is-menu', open);
    if (open) {
      drawer.hidden = false;
      requestAnimationFrame(function () { requestAnimationFrame(function () { drawer.classList.add('is-open'); }); });
      header.classList.add('is-scrolled');
    } else {
      drawer.classList.remove('is-open');
      drawerTimer = setTimeout(function () { drawer.hidden = true; }, 300);
      onScroll();
    }
    lockScroll(open);
  }
  if (burger) burger.addEventListener('click', function () { setDrawer(burger.getAttribute('aria-expanded') !== 'true'); });
  if (drawer) drawer.addEventListener('click', function (e) { if (e.target.closest('a')) setDrawer(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setDrawer(false); });
  window.matchMedia('(min-width: 1180px)').addEventListener('change', function (mq) { if (mq.matches) setDrawer(false); });

  /* ---------- Свайп (спільний для слайдерів) ----------
     onMove(dx) — під час перетягування, onEnd(dx) — після. Вертикальна прокрутка сторінки не блокується. */
  function swipe(el, onMove, onEnd) {
    var x0 = null, y0 = 0, dx = 0, locked = null, id = null, dragged = false;
    el.addEventListener('pointerdown', function (e) {
      // з кнопок і полів не тягнемо; з посилань (напр. план → лайтбокс) — можна, клік після свайпу гаситься нижче
      if (e.button !== 0 || e.target.closest('button, input')) return;
      x0 = e.clientX; y0 = e.clientY; dx = 0; locked = null; id = e.pointerId; dragged = false;
    });
    el.addEventListener('click', function (e) {
      if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false; }
    }, true);
    el.addEventListener('pointermove', function (e) {
      if (x0 === null || e.pointerId !== id) return;
      var mx = e.clientX - x0, my = e.clientY - y0;
      if (locked === null && (Math.abs(mx) > 6 || Math.abs(my) > 6)) {
        locked = Math.abs(mx) > Math.abs(my);
        if (locked) { try { el.setPointerCapture(id); } catch (err) { /* noop */ } }
      }
      if (locked) { dx = mx; if (onMove) onMove(dx); }
    });
    function end(e) {
      if (x0 === null || (e && e.pointerId !== id)) return;
      if (locked) { dragged = Math.abs(dx) > 6; if (onEnd) onEnd(dx); }
      x0 = null; locked = null;
    }
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    el.addEventListener('lostpointercapture', end);
    el.addEventListener('dragstart', function (e) { e.preventDefault(); });
  }

  /* ---------- Hero: зміна фону з автопрокруткою ---------- */
  (function () {
    var hero = $('[data-hero]');
    if (!hero) return;
    var slides = $$('[data-hero-slide]', hero);
    var dots = $$('.dots__btn', $('[data-hero-dots]', hero));
    var current = 0, timer = null, DELAY = 6500;

    function go(i) {
      i = (i + slides.length) % slides.length;
      if (i === current) return;
      var img = $('img', slides[i]);
      if (img && img.loading === 'lazy') img.loading = 'eager';
      slides[current].classList.remove('is-active');
      slides[i].classList.add('is-active');
      dots[current].classList.remove('is-active');
      dots[current].removeAttribute('aria-current');
      dots[i].classList.add('is-active');
      dots[i].setAttribute('aria-current', 'true');
      current = i;
    }
    function play() { stop(); if (!reduceMotion) timer = setInterval(function () { go(current + 1); }, DELAY); }
    function stop() { clearInterval(timer); timer = null; }

    dots.forEach(function (dot, i) { dot.addEventListener('click', function () { go(i); play(); }); });
    dots[0].setAttribute('aria-current', 'true');
    swipe(hero, null, function (dx) { if (Math.abs(dx) > 50) { go(current + (dx < 0 ? 1 : -1)); play(); } });
    document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else play(); });
    // Решта слайдів підвантажується після завантаження сторінки
    window.addEventListener('load', function () {
      slides.forEach(function (s) { var img = $('img', s); if (img) img.loading = 'eager'; });
    });
    play();
  })();

  /* ---------- Слайдери фото (про комплекс, формати) ---------- */
  function initSlider(root) {
    var track = $('[data-slider-track]', root);
    var viewport = $('.slider__viewport', root);
    var slides = $$('.slider__slide', track);
    var dotsWrap = $('[data-slider-dots]', root);
    var count = slides.length, current = 0, dots = [];

    if (count < 2) { root.classList.add('is-single'); return; }

    slides.forEach(function (s, i) {
      s.setAttribute('role', 'group');
      s.setAttribute('aria-roledescription', 'slide');
      s.setAttribute('aria-label', (i + 1) + ' з ' + count);
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'dots__btn' + (i === 0 ? ' is-active' : '');
      b.setAttribute('aria-label', 'Фото ' + (i + 1));
      b.addEventListener('click', function () { go(i); });
      dotsWrap.appendChild(b);
      dots.push(b);
    });

    function render(offset) {
      track.style.transform = 'translate3d(calc(' + (-current * 100) + '% + ' + (offset || 0) + 'px), 0, 0)';
    }
    function go(i) {
      current = (i + count) % count;
      dots.forEach(function (d, k) { d.classList.toggle('is-active', k === current); });
      slides.forEach(function (s, k) {
        s.setAttribute('aria-hidden', String(k !== current));
        s.inert = k !== current; // приховані слайди не потрапляють у фокус
        var img = $('img', s);
        if (img && Math.abs(k - current) <= 1) img.loading = 'eager';
      });
      render(0);
    }
    $('[data-slider-prev]', root).addEventListener('click', function () { go(current - 1); });
    $('[data-slider-next]', root).addEventListener('click', function () { go(current + 1); });
    root.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { go(current - 1); }
      if (e.key === 'ArrowRight') { go(current + 1); }
    });
    swipe(viewport, function (dx) {
      root.classList.add('is-dragging');
      // на крайніх слайдах — опір
      render(dx * 0.9);
    }, function (dx) {
      root.classList.remove('is-dragging');
      if (Math.abs(dx) > viewport.offsetWidth * 0.15) go(current + (dx < 0 ? 1 : -1));
      else render(0);
    });
    go(0);
  }
  $$('[data-slider]').forEach(initSlider);

  /* ---------- Карусель карток (команда тощо) ----------
     Нативна прокрутка зі scroll-snap: на тачах свайп з рідною інерцією, мишею — перетягування.
     Стрілки й точки ховаються, якщо всі картки вміщаються. Точок = кроків прокрутки. */
  function initCarousel(root) {
    var track = $('[data-carousel-track]', root);
    var prev = $('[data-carousel-prev]', root);
    var next = $('[data-carousel-next]', root);
    var dotsWrap = $('[data-carousel-dots]', root);
    var thumb = $('[data-carousel-progress]', root); // смуга прогресу замість точок
    var cards = Array.prototype.slice.call(track.children);
    var dots = [], step = 1, pages = 1, ticking = false;

    function measure() {
      var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      step = cards.length ? cards[0].offsetWidth + gap : 1;
      var maxScroll = track.scrollWidth - track.clientWidth;
      pages = maxScroll > 2 ? Math.round(maxScroll / step) + 1 : 1;
      root.classList.toggle('is-static', pages < 2);
      if (thumb) thumb.style.width = (100 / Math.max(1, pages)) + '%';
      if (dotsWrap && dots.length !== pages) {
        dotsWrap.innerHTML = '';
        dots = [];
        for (var i = 0; i < pages && pages > 1; i++) {
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'dots__btn';
          b.setAttribute('aria-label', 'Крок ' + (i + 1));
          b.addEventListener('click', go.bind(null, i));
          dotsWrap.appendChild(b);
          dots.push(b);
        }
      }
      sync();
    }
    function current() { return Math.min(pages - 1, Math.round(track.scrollLeft / step)); }
    function go(i) {
      i = Math.max(0, Math.min(pages - 1, i));
      track.scrollTo({ left: i * step, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
    function sync() {
      ticking = false;
      var c = current();
      dots.forEach(function (d, k) { d.classList.toggle('is-active', k === c); });
      if (thumb) {
        var max = track.scrollWidth - track.clientWidth;
        var pos = max > 0 ? track.scrollLeft / max : 0;
        thumb.style.transform = 'translateX(' + (pos * (pages - 1) * 100) + '%)';
      }
      if (prev) prev.disabled = track.scrollLeft < 4;
      if (next) next.disabled = track.scrollLeft > track.scrollWidth - track.clientWidth - 4;
    }
    track.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(sync); } }, { passive: true });
    if (prev) prev.addEventListener('click', function () { go(current() - 1); });
    if (next) next.addEventListener('click', function () { go(current() + 1); });

    // Перетягування мишею
    var startX = 0, startScroll = 0, dragging = false, moved = false;
    track.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button !== 0 || root.classList.contains('is-static')) return;
      dragging = true; moved = false; startX = e.clientX; startScroll = track.scrollLeft;
      track.classList.add('is-grab');
    });
    window.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 4) { moved = true; track.classList.add('is-grabbing'); }
      track.scrollLeft = startScroll - dx;
    });
    window.addEventListener('pointerup', function () {
      if (!dragging) return;
      dragging = false;
      track.classList.remove('is-grabbing');
      var target = Math.round(track.scrollLeft / step);
      track.classList.remove('is-grab');
      go(target);
    });
    track.addEventListener('click', function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    track.addEventListener('dragstart', function (e) { e.preventDefault(); });

    measure();
    window.addEventListener('resize', measure);
    window.addEventListener('load', measure);
  }
  $$('[data-carousel]').forEach(initCarousel);

  /* ---------- Вкладки «Оберіть свій формат життя» ---------- */
  (function () {
    var root = $('[data-tabs]');
    if (!root) return;
    var list = $('[data-tabs-list]', root);
    var tabs = $$('[role="tab"]', list);
    var bar = $('[data-tabs-bar]', list);

    function moveBar() {
      var active = $('.is-active', list);
      if (!active || !bar) return;
      bar.style.width = active.offsetWidth + 'px';
      bar.style.transform = 'translateX(' + active.offsetLeft + 'px)';
    }
    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (!panel) return;
        if (on && panel.hidden) {
          panel.hidden = false;
          panel.classList.remove('is-entering');
          void panel.offsetWidth;
          panel.classList.add('is-entering');
          $$('img', panel).slice(0, 2).forEach(function (img) { img.loading = 'eager'; });
        } else if (!on) {
          panel.hidden = true;
        }
      });
      if (focus) tab.focus();
      moveBar();
      // на мобільних — докручуємо стрічку вкладок до активної
      if (list.scrollWidth > list.clientWidth) {
        list.scrollTo({ left: tab.offsetLeft - 20, behavior: reduceMotion ? 'auto' : 'smooth' });
      }
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { select(tab); });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
        if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === 'Home') next = tabs[0];
        if (e.key === 'End') next = tabs[tabs.length - 1];
        if (next) { e.preventDefault(); select(next, true); }
      });
    });
    moveBar();
    window.addEventListener('resize', moveBar);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveBar);
  })();

  /* ---------- Фільтр будинків за статусом («Будинки») ----------
     Кнопки [data-filter] фільтрують .object[data-status] (статусів може бути кілька через пробіл).
     Повторний клік по активній кнопці — показати всі. Заголовок секції береться з data-title="акцент|решта". */
  (function () {
    var btns = $$('[data-filter]');
    if (!btns.length) return;
    var objects = $$('.object[data-status]');
    var title = $('[data-filter-title]');
    var empty = $('[data-filter-empty]');
    var defaultTitle = title ? title.innerHTML : '';
    var current = null;
    function apply(f) {
      current = f;
      btns.forEach(function (b) {
        var on = b.getAttribute('data-filter') === f;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      var shown = 0;
      objects.forEach(function (o) {
        var ok = !f || o.getAttribute('data-status').split(' ').indexOf(f) > -1;
        o.hidden = !ok;
        if (ok) { shown++; o.classList.remove('rv'); }
      });
      if (title) {
        var btn = f && btns.filter(function (b) { return b.getAttribute('data-filter') === f; })[0];
        var parts = btn ? (btn.getAttribute('data-title') || '').split('|') : null;
        title.innerHTML = parts && parts[0] ? '<span class="title__accent">' + parts[0] + '</span> ' + (parts[1] || '') : defaultTitle;
      }
      if (empty) empty.hidden = shown > 0;
    }
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var f = b.getAttribute('data-filter');
        apply(current === f ? null : f);
      });
    });
  })();

  /* ---------- Фільтр публікацій («Новини та акції») ----------
     Кнопки [data-news-filter] фільтрують .news [data-cat]; "all" — показати всі.
     TODO: на CMS фільтр краще робити посиланнями на категорії (?cat=…) з серверною пагінацією. */
  (function () {
    var btns = $$('[data-news-filter]');
    if (!btns.length) return;
    var items = $$('.news [data-cat]');
    var empty = $('[data-news-empty]');
    var pager = $('.pagination');
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var f = b.getAttribute('data-news-filter');
        btns.forEach(function (x) {
          var on = x === b;
          x.classList.toggle('is-active', on);
          x.setAttribute('aria-pressed', String(on));
        });
        var shown = 0;
        items.forEach(function (it) {
          var ok = f === 'all' || it.getAttribute('data-cat') === f;
          it.hidden = !ok;
          if (ok) { shown++; it.classList.remove('rv'); }
        });
        if (empty) empty.hidden = shown > 0;
        if (pager) pager.hidden = f !== 'all';
      });
    });
  })();

  /* ---------- Генплан: інтерактивна карта (genplan.html) ----------
     Масштаб і переміщення: перетягування, Ctrl/⌘ + колесо (або щипок на тачпаді), два пальці на телефоні,
     подвійний клік, кнопки +/−, клавіші ←↑→↓ + − 0. Клік по зоні чи мітці — картка обʼєкта;
     пункт списку під картою — переліт до обʼєкта. Адреса genplan.html#b43 одразу відкриває обʼєкт. */
  (function () {
    var root = $('[data-gp]');
    if (!root) return;
    var vp = $('[data-gp-viewport]', root);
    var canvas = $('[data-gp-canvas]', root);
    var plan = $('.gp__plan', root);
    var card = $('[data-gp-card]', root);
    var cardBody = $('[data-gp-card-body]', root);
    var hint = $('[data-gp-hint]', root);
    var zones = $$('.gp-zone', root);
    var pins = $$('.gp-pin', root);
    var items = $$('[data-gp-obj]');
    var filterBtns = $$('[data-gp-filter]');
    var W = +canvas.getAttribute('data-w'), H = +canvas.getAttribute('data-h');
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    pins.forEach(function (p) { // мітки — у координатах плану (у % від розміру)
      p.style.left = (p.getAttribute('data-x') / W * 100) + '%';
      p.style.top = (p.getAttribute('data-y') / H * 100) + '%';
    });
    var s = 1, tx = 0, ty = 0, minS = 0.1, MAX = 2.6, DETAIL = 0.9;
    var activeId = null, hires = false, hintTimer;
    var isPhone = window.matchMedia('(max-width: 767px)');

    function vw() { return vp.clientWidth; }
    function vh() { return vp.clientHeight; }
    function fitScale() { return Math.min(vw() / W, vh() / H); }
    function clamp() {
      // відкрита картка (праворуч) звужує видиму область — план можна зсунути з-під неї
      var cw = W * s, ch = H * s, a = vw() - cardSpace();
      tx = cw <= a ? (a - cw) / 2 : Math.min(0, Math.max(a - cw, tx));
      ty = ch <= vh() ? (vh() - ch) / 2 : Math.min(0, Math.max(vh() - ch, ty));
    }
    function render(animate) {
      s = Math.max(minS, Math.min(MAX, s));
      clamp();
      root.classList.toggle('is-animating', !!animate && !reduceMotion);
      canvas.style.transform = 'translate3d(' + tx + 'px,' + ty + 'px,0) scale(' + s + ')';
      canvas.style.setProperty('--inv', (1 / s).toFixed(4));
      root.classList.toggle('is-detail', s >= DETAIL);
      zoomIn.disabled = s >= MAX - 1e-3;
      zoomOut.disabled = s <= minS + 1e-3;
      if (!hires && s * (window.devicePixelRatio || 1) > 1.1) {
        hires = true; // детальний план підвантажуємо лише при наближенні
        var big = new Image();
        big.onload = function () { plan.src = big.src; };
        big.src = plan.getAttribute('data-hires');
      }
    }
    function zoomAt(ns, cx, cy, animate) {
      ns = Math.max(minS, Math.min(MAX, ns));
      tx = cx - (cx - tx) * ns / s;
      ty = cy - (cy - ty) * ns / s;
      s = ns;
      render(animate);
    }
    function overview(animate) { minS = fitScale(); s = minS; render(animate); }
    function startView() {
      minS = fitScale();
      if (window.matchMedia('(max-width: 1023px)').matches) { // планшет/телефон: наближено, стартуємо з лівої частини (Eco, таунхауси, котеджі)
        s = Math.min(MAX, vh() * 0.9 / 760);
        tx = vw() / 2 - 600 * s;
        ty = vh() / 2 - 580 * s;
      } else { s = minS; }
      render(false);
    }
    function showHint() {
      hint.classList.add('is-visible');
      clearTimeout(hintTimer);
      hintTimer = setTimeout(function () { hint.classList.remove('is-visible'); }, 2200);
    }

    // ---- кнопки ----
    var zoomIn = $('[data-gp-zoom="in"]', root), zoomOut = $('[data-gp-zoom="out"]', root);
    zoomIn.addEventListener('click', function () { zoomAt(s * 1.6, vw() / 2, vh() / 2, true); });
    zoomOut.addEventListener('click', function () { zoomAt(s / 1.6, vw() / 2, vh() / 2, true); });
    $('[data-gp-zoom="fit"]', root).addEventListener('click', function () { overview(true); });
    var fsBtn = $('[data-gp-fullscreen]', root);
    if (fsBtn && document.fullscreenEnabled && root.requestFullscreen) {
      fsBtn.hidden = false;
      fsBtn.addEventListener('click', function () {
        if (document.fullscreenElement) document.exitFullscreen(); else root.requestFullscreen();
      });
      document.addEventListener('fullscreenchange', function () {
        fsBtn.setAttribute('aria-label', document.fullscreenElement ? 'Вийти з повноекранного режиму' : 'На весь екран');
        setTimeout(function () { overview(false); }, 60);
      });
    }

    // ---- перетягування і щипок ----
    var ptrs = {}, last = null, moved = 0, pinch = null;
    function pts() { return Object.keys(ptrs).map(function (k) { return ptrs[k]; }); }
    function local(e) { var r = vp.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
    vp.addEventListener('pointerdown', function (e) {
      if (e.button !== 0) return;
      ptrs[e.pointerId] = local(e);
      moved = 0;
      if (pts().length === 2) {
        var a = pts()[0], b = pts()[1];
        pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), s: s };
      }
      last = local(e);
      root.classList.remove('is-animating');
    });
    vp.addEventListener('pointermove', function (e) {
      if (!ptrs[e.pointerId]) return;
      var p = local(e);
      ptrs[e.pointerId] = p;
      var list = pts();
      if (list.length === 2 && pinch) {
        var a = list[0], b = list[1];
        var d = Math.hypot(a.x - b.x, a.y - b.y);
        zoomAt(pinch.s * d / pinch.d, (a.x + b.x) / 2, (a.y + b.y) / 2, false);
        moved += 10;
        return;
      }
      if (list.length !== 1 || !last) return;
      var dx = p.x - last.x, dy = p.y - last.y;
      // на тачі одним пальцем рухаємо лише вбік — вертикальний свайп гортає сторінку
      if (e.pointerType === 'touch') dy = 0;
      moved += Math.abs(dx) + Math.abs(dy);
      if (moved > 4) {
        if (!vp.classList.contains('is-grabbing')) { vp.classList.add('is-grabbing'); try { vp.setPointerCapture(e.pointerId); } catch (err) { /* noop */ } }
        tx += dx; ty += dy;
        render(false);
      }
      last = p;
    });
    function up(e) {
      delete ptrs[e.pointerId];
      if (pts().length < 2) pinch = null;
      last = pts()[0] || null;
      if (!pts().length) vp.classList.remove('is-grabbing');
    }
    vp.addEventListener('pointerup', up);
    vp.addEventListener('pointercancel', up);
    vp.addEventListener('lostpointercapture', up);
    // клік після перетягування не відкриває картку
    vp.addEventListener('click', function (e) { if (moved > 6) { e.stopPropagation(); e.preventDefault(); } }, true);
    vp.addEventListener('wheel', function (e) {
      if (!(e.ctrlKey || e.metaKey)) { showHint(); return; } // без Ctrl колесо гортає сторінку
      e.preventDefault();
      var p = local(e);
      zoomAt(s * Math.exp(-e.deltaY * 0.0022), p.x, p.y, false);
    }, { passive: false });
    vp.addEventListener('dblclick', function (e) { var p = local(e); zoomAt(s * 1.8, p.x, p.y, true); });
    vp.addEventListener('touchstart', function (e) { if (e.touches.length === 1 && s <= minS * 1.05) showHint(); }, { passive: true });
    vp.addEventListener('keydown', function (e) {
      var step = 80, handled = true;
      if (e.key === 'ArrowLeft') tx += step;
      else if (e.key === 'ArrowRight') tx -= step;
      else if (e.key === 'ArrowUp') ty += step;
      else if (e.key === 'ArrowDown') ty -= step;
      else if (e.key === '+' || e.key === '=') return zoomAt(s * 1.4, vw() / 2, vh() / 2, true);
      else if (e.key === '-' || e.key === '_') return zoomAt(s / 1.4, vw() / 2, vh() / 2, true);
      else if (e.key === '0') return overview(true);
      else handled = false;
      if (handled) { e.preventDefault(); render(true); }
    });

    // ---- обʼєкти ----
    function bbox(id) {
      var b = null;
      zones.forEach(function (z) {
        if (z.getAttribute('data-gp-id') !== id) return;
        var r = z.getBBox();
        b = b ? { x0: Math.min(b.x0, r.x), y0: Math.min(b.y0, r.y), x1: Math.max(b.x1, r.x + r.width), y1: Math.max(b.y1, r.y + r.height) }
              : { x0: r.x, y0: r.y, x1: r.x + r.width, y1: r.y + r.height };
      });
      return b;
    }
    function cardSpace() { return !card.hidden && !isPhone.matches ? card.offsetWidth + 32 : 0; }
    function flyTo(id, zoom) {
      var b = bbox(id);
      if (!b) return;
      var free = vw() - cardSpace();
      if (zoom) {
        var bw = b.x1 - b.x0, bh = b.y1 - b.y0;
        s = Math.max(s, Math.min(MAX, 1.5, free * 0.5 / bw, vh() * 0.55 / bh));
      }
      var cx = (b.x0 + b.x1) / 2, cy = (b.y0 + b.y1) / 2;
      tx = free / 2 - cx * s;
      ty = vh() / 2 - cy * s;
      render(true);
    }
    function ensureVisible(id) { // обʼєкт не має ховатися під карткою
      var b = bbox(id);
      if (!b) return;
      var x = tx + (b.x0 + b.x1) / 2 * s, y = ty + (b.y0 + b.y1) / 2 * s;
      if (x < 40 || x > vw() - cardSpace() - 40 || y < 40 || y > vh() - 40) flyTo(id, false);
    }
    function mark(id, cls, on) {
      zones.concat(pins).forEach(function (el) {
        var eid = el.getAttribute('data-gp-id') || el.getAttribute('data-gp-open');
        if (eid === id) el.classList.toggle(cls, on);
      });
      items.forEach(function (it) { if (it.getAttribute('data-gp-obj') === id) it.classList.toggle(cls, on); });
    }
    function openCard(id, opts) {
      var item = items.filter(function (it) { return it.getAttribute('data-gp-obj') === id; })[0];
      if (!item) return;
      if (activeId) mark(activeId, 'is-active', false);
      activeId = id;
      mark(id, 'is-active', true);
      var info = $('[data-gp-info]', item).cloneNode(true);
      info.hidden = false;
      info.removeAttribute('data-gp-info');
      cardBody.innerHTML = '';
      cardBody.appendChild(info);
      card.hidden = false;
      card.scrollTop = 0;
      if (opts && opts.fly) flyTo(id, true); else ensureVisible(id);
      if (opts && opts.focus) $('[data-gp-close]', card).focus({ preventScroll: true });
      if (history.replaceState) history.replaceState(null, '', '#' + id);
    }
    function closeCard() {
      if (!activeId) return;
      mark(activeId, 'is-active', false);
      var id = activeId;
      activeId = null;
      card.hidden = true;
      render(true);
      if (history.replaceState) history.replaceState(null, '', location.pathname + location.search);
      return id;
    }
    $('[data-gp-close]', card).addEventListener('click', function () {
      var id = closeCard();
      var btn = id && $('.gp-obj[data-gp-obj="' + id + '"] .gp-obj__btn');
      if (btn && isPhone.matches) btn.focus({ preventScroll: true });
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && activeId && !document.querySelector('dialog[open]')) closeCard(); });

    root.addEventListener('click', function (e) {
      var z = e.target.closest('.gp-zone, .gp-pin');
      if (z) { openCard(z.getAttribute('data-gp-id') || z.getAttribute('data-gp-open')); return; }
      if (e.target.closest('.gp__viewport') && activeId && !isPhone.matches) closeCard(); // клік по порожньому місцю
    });
    items.forEach(function (it) {
      var id = it.getAttribute('data-gp-obj');
      $('.gp-obj__btn', it).addEventListener('click', function () {
        openCard(id, { fly: true, focus: isPhone.matches });
        var top = root.getBoundingClientRect().top;
        if (top < 0 || top > window.innerHeight * 0.5) { // карта поза екраном — прокручуємо до неї
          if (lenis) lenis.scrollTo(root, { offset: -24, duration: 1 }); else root.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
        }
      });
      it.addEventListener('mouseenter', function () { mark(id, 'is-hover', true); });
      it.addEventListener('mouseleave', function () { mark(id, 'is-hover', false); });
    });
    zones.concat(pins).forEach(function (el) {
      var id = el.getAttribute('data-gp-id') || el.getAttribute('data-gp-open');
      el.addEventListener('mouseenter', function () { mark(id, 'is-hover', true); });
      el.addEventListener('mouseleave', function () { mark(id, 'is-hover', false); });
    });

    // ---- фільтр за статусом ----
    filterBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        var f = b.getAttribute('data-gp-filter');
        filterBtns.forEach(function (x) { var on = x === b; x.classList.toggle('is-active', on); x.setAttribute('aria-pressed', String(on)); });
        root.setAttribute('data-gp-filtered', f);
        function ok(el) { return f === 'all' || (el.getAttribute('data-status') || '').split(' ').indexOf(f) > -1; }
        items.forEach(function (it) {
          var match = ok(it), id = it.getAttribute('data-gp-obj');
          it.classList.toggle('is-dim', !match);
          zones.forEach(function (z) { if (z.getAttribute('data-gp-id') === id) z.classList.toggle('is-dim', !match); });
          pins.forEach(function (p) { if (p.getAttribute('data-gp-open') === id) p.classList.toggle('is-dim', !match); });
        });
        if (activeId) {
          var cur = items.filter(function (it) { return it.getAttribute('data-gp-obj') === activeId; })[0];
          if (cur && cur.classList.contains('is-dim')) closeCard();
        }
        if (f === 'infra' && s < DETAIL) { // інфраструктура дрібна — наближаємо до двору Pool & Terrace
          s = Math.min(MAX, Math.max(DETAIL * 1.15, vw() * 0.75 / 420));
          tx = vw() / 2 - 2565 * s; ty = vh() / 2 - 320 * s;
          render(true);
        } else if (f !== 'infra' && f !== 'all' && s > minS * 1.3 && !isPhone.matches) {
          overview(true);
        }
      });
    });

    startView();
    window.addEventListener('resize', function () { var wasFit = s <= minS + 1e-3; minS = fitScale(); if (wasFit) s = minS; render(false); });
    var hash = decodeURIComponent(location.hash.slice(1));
    if (hash && items.some(function (it) { return it.getAttribute('data-gp-obj') === hash; })) {
      setTimeout(function () { openCard(hash, { fly: true }); }, 300);
    }
  })();

  /* ---------- Генплан: підсвітка груп будинків ---------- */
  (function () {
    var btns = $$('[data-map-filter]');
    if (!btns.length) return;
    var layers = $$('[data-map-layer]');
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var f = b.getAttribute('data-map-filter');
        btns.forEach(function (x) {
          var on = x === b;
          x.classList.toggle('is-active', on);
          x.setAttribute('aria-pressed', String(on));
        });
        layers.forEach(function (l) { l.classList.toggle('is-active', l.getAttribute('data-map-layer') === f); });
      });
    });
  })();

  /* ---------- Лайтбокс: плани та фото ----------
     Посилання [data-lightbox] веде на велике зображення (без JS воно просто відкривається).
     Однакове значення data-lightbox="gallery-1" обʼєднує фото в галерею: стрілки, ←/→, свайп, лічильник.
     Дублі (однаковий href) у галереї не повторюються. */
  (function () {
    var links = $$('[data-lightbox]');
    if (!links.length) return;
    var dlg = document.createElement('dialog');
    dlg.className = 'modal lightbox';
    dlg.setAttribute('aria-label', 'Перегляд зображення');
    dlg.innerHTML = '<div class="lightbox__box"><img class="lightbox__img" alt=""></div>' +
      '<button class="modal__close" type="button" aria-label="Закрити" data-modal-close></button>' +
      '<button class="lightbox__arrow lightbox__arrow--prev" type="button" aria-label="Попереднє фото"><svg width="26" height="13" aria-hidden="true"><use href="#i-arrow-left"/></svg></button>' +
      '<button class="lightbox__arrow lightbox__arrow--next" type="button" aria-label="Наступне фото"><svg width="26" height="13" aria-hidden="true"><use href="#i-arrow-right"/></svg></button>' +
      '<p class="lightbox__count" aria-live="polite"></p>';
    document.body.appendChild(dlg);
    var img = $('.lightbox__img', dlg);
    var counter = $('.lightbox__count', dlg);
    var items = [], index = 0;
    var box = $('.lightbox__box', dlg);
    function loaded() { img.classList.remove('is-loading'); }
    img.addEventListener('load', loaded);
    img.addEventListener('error', loaded);

    function show(i) {
      index = (i + items.length) % items.length;
      var href = items[index].href;
      if (img.getAttribute('src') !== href) {
        img.classList.add('is-loading'); // нове фото проявляється після завантаження, без стрибків
        img.src = href;
        if (img.complete && img.naturalWidth) loaded();
      }
      img.alt = items[index].alt;
      counter.textContent = items.length > 1 ? (index + 1) + ' / ' + items.length : '';
      if (items.length > 1) { // підвантажуємо сусідні
        [index + 1, index - 1].forEach(function (k) { new Image().src = items[(k + items.length) % items.length].href; });
      }
    }
    function open(a) {
      var g = a.getAttribute('data-lightbox');
      var group = g ? links.filter(function (l) { return l.getAttribute('data-lightbox') === g; }) : [a];
      var seen = {};
      items = [];
      group.forEach(function (l) {
        var h = l.getAttribute('href');
        if (seen[h]) return;
        seen[h] = true;
        var t = $('img', l);
        items.push({ href: h, alt: t ? t.alt : '' });
      });
      var start = 0;
      items.forEach(function (it, k) { if (it.href === a.getAttribute('href')) start = k; });
      dlg.classList.toggle('is-gallery', items.length > 1);
      show(start);
      dlg.showModal();
      lockScroll(true);
    }

    $('.lightbox__arrow--prev', dlg).addEventListener('click', function () { show(index - 1); });
    $('.lightbox__arrow--next', dlg).addEventListener('click', function () { show(index + 1); });
    $('[data-modal-close]', dlg).addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target === box || e.target === img) dlg.close(); });
    dlg.addEventListener('keydown', function (e) {
      if (items.length < 2) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(index - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); show(index + 1); }
    });
    swipe(img, null, function (dx) {
      if (items.length > 1 && Math.abs(dx) > 40) show(index + (dx < 0 ? 1 : -1));
    });
    dlg.addEventListener('close', function () { lockScroll(false); img.removeAttribute('src'); });
    links.forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (typeof dlg.showModal !== 'function') return;
        e.preventDefault();
        open(a);
      });
    });
  })();

  /* ---------- Карта в «Контактах»: Google-карта вантажиться лише після кліку ---------- */
  $$('[data-map-src]').forEach(function (box) {
    box.addEventListener('click', function () {
      if (box.classList.contains('is-loaded')) return;
      var f = document.createElement('iframe');
      f.src = box.getAttribute('data-map-src');
      f.title = 'Карта: відділ продажу Smart House';
      f.allowFullscreen = true;
      f.referrerPolicy = 'no-referrer-when-downgrade';
      box.appendChild(f);
      box.classList.add('is-loaded');
    });
  });

  /* ---------- Модальні вікна ---------- */
  function openModal(dialog) {
    if (!dialog || dialog.open) return;
    setDrawer(false);
    if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
    lockScroll(true);
  }
  function closeModal(dialog) {
    if (!dialog || !dialog.open) return;
    if (typeof dialog.close === 'function') dialog.close(); else { dialog.removeAttribute('open'); dialog.dispatchEvent(new Event('close')); }
  }
  $$('dialog.modal').forEach(function (dialog) {
    dialog.addEventListener('close', function () { lockScroll(false); });
    // клік по затемненню
    dialog.addEventListener('click', function (e) { if (e.target === dialog) closeModal(dialog); });
    $$('[data-modal-close]', dialog).forEach(function (btn) { btn.addEventListener('click', function () { closeModal(dialog); }); });
  });

  /* «Замовити дзвінок» / «Залишити заявку» */
  var callback = $('[data-callback]');
  // делегування: працює і для кнопок, доданих пізніше (картка обʼєкта на генплані)
  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('[data-callback-open]');
    if (!btn) return;
    (function () {
      if (!callback) return;
      var isRequest = btn.getAttribute('data-callback-open') === 'request';
      var formatEl = btn.closest('[data-format]');
      var format = formatEl ? formatEl.getAttribute('data-format') : '';
      // заголовок і кнопка модалки = текст кнопки, що її відкрила («Залишити заявку», «Обговорити свій проєкт»…)
      var label = isRequest ? (btn.textContent.trim() || 'Залишити заявку') : 'Замовити дзвінок';
      $('[data-callback-title]', callback).textContent = label;
      $('[data-callback-sub]', callback).textContent = isRequest && format
        ? format + '. Залиште контакти — менеджер розповість про наявні варіанти та умови.'
        : 'Залиште номер — перетелефонуємо протягом 15 хвилин.';
      $('[data-callback-btn]', callback).textContent = label;
      $('[data-callback-source]', callback).value = label;
      $('[data-callback-format]', callback).value = format;
      resetForm($('form', callback));
      openModal(callback);
    })();
  });

  /* Відео: YouTube / Vimeo / файл .mp4 у data-video */
  var videoModal = $('[data-video-modal]');
  var videoFrame = $('[data-video-frame]');
  function videoEmbed(url) {
    var m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([\w-]{11})/);
    if (m) return '<iframe src="https://www.youtube-nocookie.com/embed/' + m[1] + '?autoplay=1&rel=0" title="Відео про комплекс Smart House" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
    m = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (m) return '<iframe src="https://player.vimeo.com/video/' + m[1] + '?autoplay=1" title="Відео про комплекс Smart House" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>';
    return '<video src="' + url.replace(/"/g, '&quot;') + '" controls autoplay playsinline></video>';
  }
  $$('[data-video]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var url = (btn.getAttribute('data-video') || '').trim();
      if (!url || !videoModal) return; // TODO: вказати посилання на відео в data-video
      videoFrame.innerHTML = videoEmbed(url);
      openModal(videoModal);
    });
  });
  if (videoModal) videoModal.addEventListener('close', function () { videoFrame.innerHTML = ''; });

  /* ---------- Форми заявок ---------- */
  // Маска телефону: +38 (0XX) XXX-XX-XX
  function formatPhone(value) {
    var d = value.replace(/\D/g, '');
    if (d.indexOf('380') === 0) d = d.slice(3);
    else if (d.indexOf('38') === 0) d = d.slice(2);
    if (d.charAt(0) === '0') d = d.slice(1);
    d = d.slice(0, 9);
    var out = '+38 (0';
    out += d.slice(0, 2);
    if (d.length >= 2) out += ') ';
    if (d.length > 2) out += d.slice(2, 5);
    if (d.length > 5) out += '-' + d.slice(5, 7);
    if (d.length > 7) out += '-' + d.slice(7, 9);
    return { text: out, digits: d };
  }
  $$('[data-phone]').forEach(function (input) {
    input.addEventListener('focus', function () { if (!input.value) input.value = '+38 (0'; });
    input.addEventListener('blur', function () { if (formatPhone(input.value).digits.length === 0) input.value = ''; });
    input.addEventListener('input', function () {
      var r = formatPhone(input.value);
      input.value = r.text;
      input.setSelectionRange(input.value.length, input.value.length);
      if (r.digits.length === 9) input.classList.remove('is-invalid');
    });
    input.addEventListener('keydown', function (e) {
      // Backspace одразу за ")" або "-" стирає цифру, а не роздільник
      if (e.key === 'Backspace' && input.selectionStart === input.value.length && /[)\-\s]$/.test(input.value)) {
        e.preventDefault();
        var r = formatPhone(input.value);
        input.value = formatPhone(r.digits.slice(0, -1)).text;
      }
    });
  });

  function validate(form) {
    var ok = true;
    var name = form.elements.name;
    var phone = form.elements.phone;
    if (name && name.value.trim().length < 2) { name.classList.add('is-invalid'); ok = false; }
    if (phone && formatPhone(phone.value).digits.length !== 9) { phone.classList.add('is-invalid'); ok = false; }
    var firstBad = $('.is-invalid', form);
    if (firstBad) firstBad.focus();
    return ok;
  }
  function resetForm(form) {
    if (!form) return;
    form.reset();
    form.classList.remove('is-sending');
    $$('.is-invalid', form).forEach(function (el) { el.classList.remove('is-invalid'); });
    var ok = $('.lead-form__success', form);
    if (ok) ok.hidden = true;
  }
  $$('[data-lead-form]').forEach(function (form) {
    form.addEventListener('input', function (e) {
      if (e.target.name === 'name' && e.target.value.trim().length >= 2) e.target.classList.remove('is-invalid');
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      $$('.is-invalid', form).forEach(function (el) { el.classList.remove('is-invalid'); });
      if (!validate(form)) return;
      form.classList.add('is-sending');
      var data = new FormData(form);
      // TODO: відправка на сервер (CRM / пошта / Telegram-бот), наприклад:
      // fetch('/api/lead', { method: 'POST', body: data }).then(...)
      void data;
      setTimeout(function () {
        form.classList.remove('is-sending');
        $('.lead-form__success', form).hidden = false;
        form.reset();
      }, 500);
    });
  });

  /* ---------- Поява блоків при прокрутці ---------- */
  if (!reduceMotion && 'IntersectionObserver' in window) {
    var groups = [
      ['.feature', 0.08], ['.about__content', 0], ['.about__media', 0.1], ['.video__poster', 0],
      ['.advantages__head', 0], ['.adv-card', 0.08], ['.formats__head', 0], ['.formats__card', 0.1],
      ['.build__content', 0], ['.build__photo', 0.1], ['.pills--6', 0], ['.team__photo', 0], ['.person', 0.08],
      ['.docs__title', 0], ['.doc', 0.06],
      ['.biz .build__content', 0], ['.biz .build__photo', 0.1], ['.biz-card', 0.08], ['.terms__card', 0],
      ['.layout__grid', 0], ['.delivery__wrap', 0], ['.question', 0.06],
      ['.view__slider', 0], ['.rest__content', 0], ['.specs', 0.1], ['.format-card', 0.08], ['.stage', 0.03], ['.on-plan__img', 0.1], ['.house-card', 0.08],
      ['.location .section-head', 0], ['.map', 0], ['.choose__title', 0], ['.choose-card', 0.08],
      ['.objects-intro .section-head', 0], ['.object__media', 0], ['.object__body', 0.1], ['.compare__title', 0], ['.compare__wrap', 0.1],
      ['.promo', 0], ['.news-card', 0.08],
      ['.cta__content', 0], ['.cta .lead-form', 0.1], ['.footer__top > *', 0.06]
    ];
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-in');
        io.unobserve(en.target);
        setTimeout(function () { en.target.classList.remove('rv', 'is-in'); en.target.style.removeProperty('--rv-delay'); }, 1600);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    var vh = window.innerHeight;
    groups.forEach(function (g) {
      $$(g[0]).forEach(function (el, i) {
        if (el.getBoundingClientRect().top < vh) return; // перший екран не ховаємо
        el.classList.add('rv');
        if (g[1]) el.style.setProperty('--rv-delay', (i * g[1]).toFixed(2) + 's');
        io.observe(el);
      });
    });
  }
})();
