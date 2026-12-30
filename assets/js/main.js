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
      lerp: 0.075, // менше — плавніше «доїжджання» після колеса
      wheelMultiplier: 0.95,
      allowNestedScroll: true,
      prevent: function (node) { return !!(node.closest && node.closest('dialog, .drawer, [data-lenis-prevent]')); }
    });
    window.shLenis = lenis; // для assets/js/fx.js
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
    // разом із прокруткою переносимо фокус клавіатури («Перейти до змісту» та інші якорі)
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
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
    $$('main, .footer').forEach(function (el) { el.inert = open; }); // Tab не йде під відкрите меню
  }
  if (burger) burger.addEventListener('click', function () { setDrawer(burger.getAttribute('aria-expanded') !== 'true'); });
  if (drawer) drawer.addEventListener('click', function (e) { if (e.target.closest('a')) setDrawer(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || !burger || burger.getAttribute('aria-expanded') !== 'true') return;
    setDrawer(false);
    burger.focus({ preventScroll: true }); // інакше фокус клавіатури губиться разом зі схованим меню
  });
  window.matchMedia('(min-width: 1180px)').addEventListener('change', function (mq) { if (mq.matches) setDrawer(false); });

  /* ---------- Свайп (спільний для слайдерів) ----------
     onMove(dx) — під час перетягування, onEnd(dx) — після. Вертикальна прокрутка сторінки не блокується. */
  function swipe(el, onMove, onEnd) {
    var x0 = null, y0 = 0, dx = 0, locked = null, id = null, dragged = false;
    el.addEventListener('pointerdown', function (e) {
      // мишею з кнопок і полів не тягнемо; пальцем з кнопки — можна (на телефоні вони на всю ширину), як і з посилань: клік після свайпу гаситься нижче
      if (e.button !== 0 || e.target.closest(e.pointerType === 'touch' ? 'input' : 'button, input')) return;
      x0 = e.clientX; y0 = e.clientY; dx = 0; locked = null; id = e.pointerId; dragged = false;
    });
    el.addEventListener('click', function (e) {
      if (dragged && e.detail) { e.preventDefault(); e.stopPropagation(); } // detail 0 — це Enter чи пробіл з клавіатури
      dragged = false;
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
      var cancelled = !!e && e.type === 'pointercancel'; // жест перервала система — кадр повертається на місце
      if (locked) { dragged = !cancelled && Math.abs(dx) > 10; if (onEnd) onEnd(cancelled ? 0 : dx); }
      x0 = null; locked = null;
    }
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    // палець браузер сам «захоплює» за картинкою; коли захоплення переходить до слайдера, картинка надсилає lostpointercapture — це не кінець свайпу
    el.addEventListener('lostpointercapture', function (e) { if (e.target === el) end(e); });
    el.addEventListener('dragstart', function (e) { e.preventDefault(); });
  }

  /* ---------- Hero: зміна фону з автопрокруткою ---------- */
  (function () {
    var hero = $('[data-hero]');
    if (!hero) return;
    var slides = $$('[data-hero-slide]', hero);
    var dots = $$('.dots__btn', $('[data-hero-dots]', hero));
    var current = 0, timer = null, DELAY = 6500, manual = false, hover = false, focus = false, wait = -1, waitBack = false, auto = false; // wait — фото, на завантаження якого чекаємо
    slides.forEach(function (s, i) { // фото, яке не завантажилось, з показу пропускаємо
      var m = $('img', s); if (!m) return;
      if (m.complete && !m.naturalWidth && m.loading !== 'lazy') m.__bad = true;
      m.addEventListener('error', function () {
        m.__bad = true;
        if (wait !== i) return; // саме на нього чекали — показуємо наступне в тому ж напрямку
        var a = auto; go(step(waitBack ? -1 : 1), waitBack); auto = a && wait >= 0;
      }); m.addEventListener('load', function () { m.__bad = false; });
    });
    function broken(i) { var m = $('img', slides[i]); return !!m && m.__bad; }

    // зміна слайда — «шторкою»: новий відкривається справа наліво (назад — зліва направо), попередній лишається під ним до кінця
    function go(i, back) {
      wait = -1; auto = false;
      if (i === current) return;
      var img = $('img', slides[i]);
      if (img && img.loading === 'lazy') img.loading = 'eager';
      if (img && !(img.complete && img.naturalWidth)) { // фото ще в дорозі: лишаємо попереднє і перемикаємо, щойно завантажиться
        if (broken(i)) return;
        wait = i; waitBack = !!back;
        img.addEventListener('load', function () { if (wait === i) go(i, back); }, { once: true });
        return;
      }
      var prev = slides[current], next = slides[i];
      if (back && !reduceMotion) {
        next.style.transition = 'none';
        next.style.clipPath = 'inset(0 100% 0 0)';
        void next.offsetWidth;
        next.style.transition = '';
        next.style.clipPath = '';
      }
      prev.classList.remove('is-active');
      prev.classList.add('is-leaving');
      clearTimeout(prev.__leave);
      prev.__leave = setTimeout(function () { prev.classList.remove('is-leaving'); }, 1400);
      next.classList.remove('is-leaving');
      next.classList.add('is-active');
      dots[current].classList.remove('is-active');
      dots[current].removeAttribute('aria-current');
      dots[i].classList.add('is-active');
      dots[i].setAttribute('aria-current', 'true');
      current = i;
      hush();
    }
    function hush() { slides.forEach(function (s, k) { s.setAttribute('aria-hidden', String(k !== current)); }); } // зчитувач екрана чує лише фото, яке видно
    // наступне (d = 1) чи попереднє (d = -1) фото; ті, що не завантажились, пропускаємо
    function step(d) { // якщо одне фото вже чекаємо — рахуємо від нього
      for (var k = 1, from = wait >= 0 ? wait : current; k < slides.length; k++) { var i = (from + d * k + slides.length) % slides.length; if (!broken(i)) return i; }
      return current;
    }
    // автопрокрутка: пауза, поки на перший екран перейшли клавіатурою чи навели мишу на смужки; вибрали фото самі — більше не перемикаємо
    function next() { go(step(1)); auto = wait >= 0; }
    function play() { stop(); if (!reduceMotion && !manual && !hover && !focus) timer = setInterval(next, DELAY); }
    function stop() { clearInterval(timer); timer = null; if (auto) { wait = -1; auto = false; } } // пауза скасовує й перемикання, що чекало на завантаження фото
    function pick(i, back) {
      manual = true; stop();
      if (broken(i)) { var m = $('img', slides[i]); m.__bad = false; m.src = m.src; } // вибрали смужкою фото, яке не завантажилось, — пробуємо ще раз
      go(i, back);
    }
    hero.addEventListener('focusin', function (e) { if (e.target.matches(':focus-visible')) { focus = true; stop(); } });
    hero.addEventListener('focusout', function () { if (focus) { focus = false; play(); } });

    dots.forEach(function (dot, i) { dot.addEventListener('click', function () { pick(i, i < current); }); });
    if (dots[0]) {
      dots[0].parentNode.addEventListener('mouseenter', function () { hover = true; stop(); });
      dots[0].parentNode.addEventListener('mouseleave', function () { hover = false; play(); });
    }
    dots[0].setAttribute('aria-current', 'true');
    hush();
    // стрілки (мобільний перший екран)
    var prevBtn = $('[data-hero-prev]', hero), nextBtn = $('[data-hero-next]', hero);
    if (prevBtn) prevBtn.addEventListener('click', function () { pick(step(-1), true); });
    if (nextBtn) nextBtn.addEventListener('click', function () { pick(step(1)); });
    swipe(hero, null, function (dx) { if (Math.abs(dx) > 50) pick(step(dx < 0 ? 1 : -1), dx > 0); });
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
    var per = root.hasAttribute('data-slider-pair') ? 2 : 1; // вертикальні фото: два кадри поруч, крок — один кадр
    var count = slides.length - per + 1, current = 0, dots = [];

    // після закриття збільшеного фото показуємо той самий кадр, на якому зупинилися (викликає лайтбокс)
    root.__show = function (href, from) {
      if (from.getAttribute('href') === href) return from; // те саме фото, з якого відкривали
      var best = -1;
      slides.forEach(function (s, k) { if ($('a[href="' + href + '"]', s) && (best < 0 || Math.abs(k - current) < Math.abs(best - current))) best = k; });
      if (best < 0) return null;
      if (best < current || best >= current + per) go(Math.min(best, count - 1));
      return $('a[href="' + href + '"]', slides[best]);
    };
    if (count < 2) { root.classList.add('is-single'); return; }

    slides.forEach(function (s, i) {
      s.setAttribute('role', 'group');
      s.setAttribute('aria-roledescription', 'slide');
      s.setAttribute('aria-label', (i + 1) + ' з ' + slides.length);
      if (i >= count) return;
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'dots__btn' + (i === 0 ? ' is-active' : '');
      b.setAttribute('aria-label', 'Фото ' + (i + 1));
      b.addEventListener('click', function () { go(i); });
      dotsWrap.appendChild(b);
      dots.push(b);
    });

    function render(offset) {
      var gap = 4 * current; // зазор між кадрами (style.css): без нього на краю на піксель визирав сусідній кадр
      track.style.transform = 'translate3d(calc(' + (-current * 100 / per) + '% + ' + ((offset || 0) - gap) + 'px), 0, 0)';
    }
    function mark(d, k) { d.classList.toggle('is-active', k === current); if (k === current) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); }
    function go(i) {
      var focused = track.contains(document.activeElement);
      current = (i + count) % count;
      dots.forEach(mark);
      slides.forEach(function (s, k) {
        var shown = k >= current && k < current + per;
        s.setAttribute('aria-hidden', String(!shown));
        s.inert = !shown; // приховані слайди не потрапляють у фокус
      });
      var link = focused && (!track.contains(document.activeElement) || document.activeElement.closest('[inert]')) && $('a, button', slides[current]);
      if (link) link.focus({ preventScroll: true }); // гортали стрілками клавіатури — фокус переходить на нове фото, а не губиться
      warm();
      render(0);
    }
    // сусідні кадри вантажимо наперед, але лише коли слайдер уже близько до екрана: інакше сторінка одразу тягнула б фото всіх блоків і прихованих вкладок
    var near = false;
    function warm() {
      if (near) slides.forEach(function (s, k) { var img = $('img', s); if (img && k >= current - 1 && k <= current + per) img.loading = 'eager'; });
    }
    if ('IntersectionObserver' in window) {
      var seen = new IntersectionObserver(function (list) {
        if (list.some(function (x) { return x.isIntersecting; })) { near = true; seen.disconnect(); warm(); }
      }, { rootMargin: '900px 0px' });
      seen.observe(root);
    } else near = true;
    $('[data-slider-prev]', root).addEventListener('click', function () { go(current - 1); });
    $('[data-slider-next]', root).addEventListener('click', function () { go(current + 1); });
    root.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(current - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); go(current + 1); }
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

  /* ---------- «Про комплекс» на головній: кнопки під фото перемикають чотири каруселі ---------- */
  (function () {
    var list = $('[data-about-tabs]');
    if (!list) return;
    var tabs = $$('[role="tab"]', list);
    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        if (!panel) return;
        if (on && panel.hidden) { panel.hidden = false; panel.classList.add('is-shown'); $$('img', panel).slice(0, 2).forEach(function (img) { img.loading = 'eager'; }); }
        else if (!on) { panel.hidden = true; panel.classList.remove('is-shown'); }
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { select(tab); });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
        if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (next) { e.preventDefault(); select(next, true); }
      });
    });
  })();

  /* ---------- Карусель карток (команда тощо) ----------
     Нативна прокрутка зі scroll-snap: на тачах свайп з рідною інерцією, мишею — перетягування.
     Стрілки й точки ховаються, якщо всі картки вміщаються. Точок = кроків прокрутки. */
  function initCarousel(root) {
    var track = $('[data-carousel-track]', root);
    var prev = $('[data-carousel-prev]', root);
    var next = $('[data-carousel-next]', root);
    var dotsWrap = $('[data-carousel-dots]', root);
    var thumb = $('[data-carousel-progress]', root); // смуга прогресу замість точок
    var loop = root.hasAttribute('data-carousel-loop'); // стрілка «вперед» на останній картці повертає до першої
    var cards = Array.prototype.slice.call(track.children);
    var dots = [], step = 1, pages = 1, ticking = false;

    function measure() {
      var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      step = cards.length ? cards[0].offsetWidth + gap : 1;
      var maxScroll = track.scrollWidth - track.clientWidth;
      pages = maxScroll > 2 ? Math.round(maxScroll / step) + 1 : 1;
      root.classList.toggle('is-static', pages < 2);
      if (pages > 1 && !$('a[href], button', track)) track.tabIndex = 0; else track.removeAttribute('tabindex'); // без посилань усередині — гортається стрілками клавіатури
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
      dots.forEach(function (d, k) { d.classList.toggle('is-active', k === c); if (k === c) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
      if (thumb) {
        var max = track.scrollWidth - track.clientWidth;
        var pos = max > 0 ? track.scrollLeft / max : 0;
        thumb.style.transform = 'translateX(' + (pos * (pages - 1) * 100) + '%)';
      }
      if (prev) prev.disabled = track.scrollLeft < 4;
      if (next) next.disabled = !loop && track.scrollLeft > track.scrollWidth - track.clientWidth - 4;
    }
    track.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(sync); } }, { passive: true });
    if (prev) prev.addEventListener('click', function () { go(current() - 1); });
    if (next) next.addEventListener('click', function () { var c = current(); go(loop && c >= pages - 1 ? 0 : c + 1); });

    // Перетягування мишею
    var startX = 0, startScroll = 0, dragging = false, moved = false;
    track.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button !== 0 || root.classList.contains('is-static')) return;
      dragging = true; moved = false; startX = e.clientX; startScroll = track.scrollLeft;
      track.classList.add('is-grab');
    });
    window.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      if (e.pointerType === 'mouse' && !e.buttons) { drop(); return; } // кнопку відпустили поза вікном браузера
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 4) { moved = true; track.classList.add('is-grabbing'); }
      track.scrollLeft = startScroll - dx;
    });
    function drop() {
      if (!dragging) return;
      dragging = false;
      track.classList.remove('is-grabbing');
      var target = Math.round(track.scrollLeft / step);
      track.classList.remove('is-grab');
      go(target);
      setTimeout(function () { moved = false; }, 0); // клік після перетягування приходить одразу; наступний — уже справжній
    }
    ['pointerup', 'pointercancel', 'blur'].forEach(function (t) { window.addEventListener(t, drop); });
    track.addEventListener('click', function (e) { if (moved && e.detail) { e.preventDefault(); e.stopPropagation(); } }, true);
    track.addEventListener('dragstart', function (e) { e.preventDefault(); });
    // клавіатура: картка з фокусом, яка сховалась за краєм, гортається в кадр (сам браузер через scroll-snap її не показує)
    track.addEventListener('focusin', function (e) {
      if (!e.target.matches(':focus-visible')) return;
      var i = cards.findIndex(function (c) { return c.contains(e.target); });
      if (i < 0) return;
      var c = cards[i].getBoundingClientRect(), t = track.getBoundingClientRect();
      if (c.left < t.left - 4) go(i); else if (c.right > t.right + 4) go(i - Math.max(1, Math.round(t.width / step)) + 1);
    });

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
          panel.hidden = false; // поява — CSS-переходи (style.css, «Плавна зміна вкладок»)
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
    /* Картка закріплюється, вкладки змінюються прокруткою сторінки (десктоп і телефон, якщо картка вміщується у вікно;
       на телефоні — компактний вигляд і стиснуте фото). Крок — ~третина висоти вікна. Клік по вкладці прокручує до її «кроку». */
    var pin = $('[data-formats-pin]');
    var section = root.closest('.formats');
    var wide = window.matchMedia('(min-width: 1024px)');
    var pinned = false, step = 0, raf = 0;
    function stickyTop() { return parseFloat(getComputedStyle(root).top) || 0; }
    var lastW = 0, lastH = 0;
    function layoutPin() {
      if (!pin) return;
      lastW = window.innerWidth; lastH = window.innerHeight;
      pin.style.height = '';
      root.style.top = '';
      root.style.removeProperty('--fmt-h');
      section.classList.remove('is-pinned');
      document.documentElement.classList.remove('is-formats-pinned'); // інакше після повороту телефона кнопка «Нагору» лишалась схованою
      var header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 80;
      var compact = !wide.matches; // телефон / планшет
      var gap = compact ? 12 : 20;
      if (compact) {
        // компактний вигляд закріпленої картки (кнопки в ряд, менші відступи) + фото стискається,
        // щоб уся картка вміщалась між шапкою і низом екрана; якщо фото вийшло б надто низьким — без закріплення
        section.classList.add('is-pinned');
        var vps = $$('.format .slider__viewport', root);
        if (vps.length) {
          var imgH = Math.min.apply(null, vps.map(function (v) { return v.offsetHeight; })); // у найвищій вкладці фото не розтягнуте — від неї й рахуємо
          var fit = Math.floor(window.innerHeight - header - gap * 2 - (root.offsetHeight - imgH));
          if (fit < imgH) root.style.setProperty('--fmt-h', Math.max(fit, 0) + 'px');
          if (fit < 150) { section.classList.remove('is-pinned'); root.style.removeProperty('--fmt-h'); pinned = false; return; }
        }
      }
      pinned = root.offsetHeight + header + gap * 2 <= window.innerHeight;
      if (!pinned) { section.classList.remove('is-pinned'); root.style.removeProperty('--fmt-h'); document.documentElement.classList.remove('is-formats-pinned'); return; }
      section.classList.add('is-pinned');
      // картка закріплюється по центру вільної висоти під шапкою — без порожнечі лише знизу
      var free = window.innerHeight - header - root.offsetHeight;
      root.style.top = Math.round(header + Math.max(gap, free / 2)) + 'px';
      step = Math.round(window.innerHeight * (compact ? 0.32 : 0.36)); // сім форматів: коротший крок, щоб блок не затримував сторінку
      // висота «доріжки» = картка + крок на кожну наступну вкладку; після останньої вкладки блок одразу відпускається
      pin.style.height = Math.round(root.offsetHeight + step * (tabs.length - 1)) + 'px';
      onScroll();
    }
    var lockTimer = 0; // поки йде програмна прокрутка після кліку по вкладці — вкладку не перемикаємо (без «миготіння»)
    function onScroll() {
      raf = 0;
      if (!pinned || lockTimer) return;
      var offset = stickyTop() - pin.getBoundingClientRect().top; // > 0 — картка вже закріплена
      // на телефоні, поки картка закріплена, ховаємо кнопку «нагору» — вона перекривала кнопку «Отримати консультацію»
      document.documentElement.classList.toggle('is-formats-pinned', !wide.matches && offset > -40 && offset < pin.offsetHeight - root.offsetHeight + 40);
      var idx = Math.max(0, Math.min(tabs.length - 1, Math.round(offset / step)));
      if (!tabs[idx].classList.contains('is-active')) select(tabs[idx]);
    }
    function go(tab, focus) {
      if (!pinned) { select(tab, focus); return; }
      var idx = tabs.indexOf(tab);
      var target = window.pageYOffset + pin.getBoundingClientRect().top - stickyTop() + idx * step;
      select(tab, focus);
      clearTimeout(lockTimer);
      lockTimer = setTimeout(function () { lockTimer = 0; onScroll(); }, reduceMotion ? 50 : 1100);
      if (lenis) lenis.scrollTo(target, { duration: 0.9 });
      else window.scrollTo({ top: target, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { go(tab); });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
        if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === 'Home') next = tabs[0];
        if (e.key === 'End') next = tabs[tabs.length - 1];
        if (next) { e.preventDefault(); go(next, true); }
      });
    });
    // клавіатура: браузер прокручує сторінку до кнопки у фокусі, а прокрутка перемикає вкладки, і фокус губився — повертаємо картку на крок активної вкладки
    root.addEventListener('focusin', function (e) {
      var tab = $('.is-active', list);
      if (pinned && tab && e.target.matches(':focus-visible')) go(tab);
    });
    moveBar();
    window.addEventListener('resize', function () {
      moveBar();
      // на телефоні панель браузера при прокрутці змінює висоту вікна — через це не перебудовуємо (інакше сторінка «стрибає»)
      if (!wide.matches && window.innerWidth === lastW && Math.abs(window.innerHeight - lastH) < 160) return;
      layoutPin();
    });
    window.addEventListener('scroll', function () { if (pinned && !raf) raf = requestAnimationFrame(onScroll); }, { passive: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { moveBar(); layoutPin(); });
    window.addEventListener('load', layoutPin);
    layoutPin();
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
      // блок «Розташування обʼєктів» нижче підсвічує ту саму категорію
      var onMap = f && $('[data-map-filter="' + f + '"]');
      if (onMap && !onMap.classList.contains('is-active')) onMap.click();
    }
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var f = b.getAttribute('data-filter');
        apply(current === f ? null : f);
      });
    });
    // шеврони в картці цифр (телефон): вмикають фільтр і прокручують до списку
    $$('[data-filter-go]').forEach(function (b) {
      b.addEventListener('click', function () {
        apply(b.getAttribute('data-filter-go'));
        var target = document.getElementById('objects');
        if (!target) return;
        if (lenis) lenis.scrollTo(target, { duration: 1.1 });
        else target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
      });
    });
  })();

  /* ---------- Фільтр і пагінація публікацій («Новини та акції») ----------
     Кнопки [data-news-filter] фільтрують .news [data-cat]; "all" — показати всі.
     Картки сітки діляться на сторінки по NEWS_PER_PAGE; пагінація [data-news-pager] перебудовується під фільтр,
     банер-акція — лише на першій сторінці. Номер сторінки — у ?page=N (можна поділитися посиланням).
     TODO: на CMS — посилання на категорії (?cat=…) і серверна пагінація. */
  (function () {
    var btns = $$('[data-news-filter]');
    var grid = $('.news__grid');
    if (!btns.length || !grid) return;
    var NEWS_PER_PAGE = 6;
    var cards = $$('.news-card', grid);
    var promo = $('.news .promo');
    var empty = $('[data-news-empty]');
    var pager = $('[data-news-pager]');
    var filter = 'all', page = 1;
    var region = document.createElement('div'); // область навколо списку: сюди переходить фокус після зміни сторінки, а сам список лишається списком
    region.className = 'news__list'; region.tabIndex = -1; region.setAttribute('role', 'region');
    grid.parentNode.insertBefore(region, grid); region.appendChild(grid);
    // що показати, каже запис в історії браузера (категорія і сторінка), а якщо його немає — ?page=N в адресі
    function restore(state) {
      var v = state && state.news;
      if (v) filter = v[0];
      page = v ? v[1] : Math.max(1, parseInt(new URLSearchParams(location.search).get('page'), 10) || 1);
      mark();
    }
    function mark() { btns.forEach(function (x) { var on = x.getAttribute('data-news-filter') === filter; x.classList.toggle('is-active', on); x.setAttribute('aria-pressed', String(on)); }); }
    var ARROW = function (dir) { return '<svg width="18" height="9" aria-hidden="true"><use href="#i-arrow-' + dir + '"/></svg>'; };

    function render(scroll, push) {
      var list = cards.filter(function (c) { return filter === 'all' || c.getAttribute('data-cat') === filter; });
      var pages = Math.max(1, Math.ceil(list.length / NEWS_PER_PAGE));
      page = Math.min(page, pages);
      cards.forEach(function (c) { c.hidden = true; });
      list.slice((page - 1) * NEWS_PER_PAGE, page * NEWS_PER_PAGE).forEach(function (c) { c.hidden = false; c.classList.remove('rv'); });
      var promoOn = !!promo && page === 1 && (filter === 'all' || promo.getAttribute('data-cat') === filter);
      if (promo) { promo.hidden = !promoOn; if (promoOn) promo.classList.remove('rv'); }
      if (empty) empty.hidden = list.length > 0 || promoOn;
      if (pager) {
        pager.hidden = pages < 2;
        var html = page > 1
          ? '<button class="pagination__item pagination__arrow" type="button" data-page="' + (page - 1) + '" aria-label="Попередня сторінка">' + ARROW('left') + '</button>'
          : '<span class="pagination__item pagination__arrow is-disabled" aria-hidden="true">' + ARROW('left') + '</span>';
        for (var i = 1; i <= pages; i++) {
          html += i === page
            ? '<span class="pagination__item is-current" aria-current="page">' + i + '</span>'
            : '<button class="pagination__item" type="button" data-page="' + i + '" aria-label="Сторінка ' + i + '">' + i + '</button>';
        }
        html += page < pages
          ? '<button class="pagination__item pagination__arrow" type="button" data-page="' + (page + 1) + '" aria-label="Наступна сторінка">' + ARROW('right') + '</button>'
          : '<span class="pagination__item pagination__arrow is-disabled" aria-hidden="true">' + ARROW('right') + '</span>';
        pager.innerHTML = html;
      }
      try {
        var url = new URL(location.href);
        if (page > 1) url.searchParams.set('page', page); else url.searchParams.delete('page');
        history[push ? 'pushState' : 'replaceState']({ news: [filter, page] }, '', url.pathname + url.search + url.hash);
      } catch (err) { /* file:// або старий браузер */ }
      region.setAttribute('aria-label', 'Новини, сторінка ' + page + ' з ' + pages);
      if (scroll) {
        region.focus({ preventScroll: true }); // номери сторінок щойно перемалювали — фокус переходить на початок нового списку
        var top = (promoOn ? promo : grid).getBoundingClientRect().top + window.pageYOffset - (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 80) - 24;
        if (lenis) lenis.scrollTo(top, { duration: 0.8 }); else window.scrollTo({ top: top, behavior: reduceMotion ? 'auto' : 'smooth' });
      }
    }
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        filter = b.getAttribute('data-news-filter');
        page = 1;
        mark();
        render(false);
      });
    });
    if (pager) pager.addEventListener('click', function (e) {
      var b = e.target.closest('[data-page]');
      if (!b) return;
      page = +b.getAttribute('data-page');
      render(true, true);
    });
    window.addEventListener('popstate', function (e) { restore(e.state); render(false); }); // «Назад» у браузері повертає попередню сторінку й категорію
    restore(history.state);
    render(false);
  })();

  /* ---------- Таблиця порівняння («Про комплекс»): підказка «гортайте», лише якщо таблиця ширша за екран ---------- */
  $$('.compare__wrap').forEach(function (w) {
    function check() { w.classList.toggle('is-scrollable', w.scrollWidth > w.clientWidth + 2); }
    check();
    window.addEventListener('resize', check);
  });

  /* 3D-генплан (genplan.html) — окремий модуль assets/js/genplan3d.js (three.js) */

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
      '<p class="lightbox__error" role="alert" hidden>Фото не завантажилося. <button type="button">Спробувати ще раз</button></p>' +
      '<p class="lightbox__count" aria-live="polite"></p>';
    document.body.appendChild(dlg);
    var img = $('.lightbox__img', dlg);
    var counter = $('.lightbox__count', dlg);
    var items = [], index = 0;
    var box = $('.lightbox__box', dlg);
    var fail = $('.lightbox__error', dlg), opener = null;
    function loaded() { img.classList.remove('is-loading'); fail.hidden = true; }
    img.addEventListener('load', loaded);
    img.addEventListener('error', function () { if (dlg.open && img.getAttribute('src')) fail.hidden = false; });
    $('button', fail).addEventListener('click', function () { fail.hidden = true; img.removeAttribute('src'); show(index); });

    function show(i) {
      index = (i + items.length) % items.length;
      var href = items[index].href;
      fail.hidden = true;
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
      opener = a;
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
    dlg.addEventListener('close', function () {
      lockScroll(false); img.removeAttribute('src'); fail.hidden = true;
      // слайдер на сторінці показує той самий кадр, на якому закрили перегляд, і фокус — на ньому
      var root = opener && opener.closest('[data-slider]'), a = root && root.__show && items[index] && root.__show(items[index].href, opener);
      if (a && a !== opener) a.focus({ preventScroll: true });
    });
    links.forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (typeof dlg.showModal !== 'function') return;
        e.preventDefault();
        open(a);
      });
    });
  })();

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

  /* ---------- «Замовити дзвінок» (#callback) і «Залишити заявку» (#request) — дві окремі форми ----------
     [data-callback-open]           → «Замовити дзвінок»: імʼя, телефон, зручний час; відповідь залежить від робочого часу.
     [data-callback-open="request"] → «Залишити заявку»: обʼєкт/формат підставляється з data-topic кнопки
                                      або data-format найближчої картки; спосіб звʼязку, коментар, номер заявки. */
  var callback = $('[data-callback]');
  var request = $('[data-request]');

  // Робочий час відділу продажу — Пн–Пт 10:00–17:00 (за Києвом, незалежно від часового поясу відвідувача)
  var OFFICE_FROM = 10, OFFICE_TO = 17;
  var DAY_TO = ['у неділю', 'у понеділок', 'у вівторок', 'у середу', 'у четвер', 'у пʼятницю', 'у суботу'];
  function kyivNow() {
    var zones = ['Europe/Kyiv', 'Europe/Kiev'];
    for (var i = 0; i < zones.length; i++) {
      try {
        var o = {};
        new Intl.DateTimeFormat('en-GB', { timeZone: zones[i], weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
          .formatToParts(new Date()).forEach(function (p) { o[p.type] = p.value; });
        return { day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(o.weekday), h: (+o.hour % 24) + (+o.minute) / 60 };
      } catch (err) { /* старий браузер без цієї зони — пробуємо наступну */ }
    }
    var d = new Date();
    return { day: d.getDay(), h: d.getHours() + d.getMinutes() / 60 };
  }
  function isWorkday(day) { return day >= 1 && day <= 5; }
  function officeOpen(t) { return isWorkday(t.day) && t.h >= OFFICE_FROM && t.h < OFFICE_TO; }
  // День, коли встигаємо в проміжок до hourTo (мінімум 30 хв до кінця): «сьогодні», «завтра» або «у понеділок»
  function dayFor(t, hourTo) {
    if (isWorkday(t.day) && t.h < hourTo - 0.5) return 'сьогодні';
    for (var i = 1; i <= 7; i++) {
      var d = (t.day + i) % 7;
      if (isWorkday(d)) return i === 1 ? 'завтра' : DAY_TO[d];
    }
    return '';
  }
  function callbackWhen(slot) {
    var t = kyivNow();
    function range(from, to) {
      var day = dayFor(t, to);
      // проміжок уже почався — «сьогодні до 13:00», інакше «завтра з 10:00 до 13:00»
      return day === 'сьогодні' && t.h >= from ? 'сьогодні до ' + to + ':00' : day + ' з ' + from + ':00 до ' + to + ':00';
    }
    if (slot === '10-13') return range(10, 13);
    if (slot === '13-17') return range(13, 17);
    return officeOpen(t) ? 'протягом 15 хвилин' : dayFor(t, OFFICE_TO) + ' з 10:00';
  }
  function esc(str) { return String(str).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sourceLabel(btn, label) {
    var page = /(^|\/)(index\.html)?$/.test(location.pathname) ? 'Головна' : document.title.split('—')[0].trim();
    return page + ' — ' + (label || btn.getAttribute('aria-label') || '');
  }

  function openCallback(btn) {
    var form = $('form', callback);
    resetForm(form);
    $('[data-lead-source]', form).value = sourceLabel(btn, 'Замовити дзвінок');
    var status = $('[data-office-status]', callback);
    var t = kyivNow();
    var open = officeOpen(t);
    status.classList.toggle('is-open', open);
    status.classList.toggle('is-closed', !open);
    status.textContent = open
      ? 'Відділ продажу зараз працює — передзвонимо за 15 хвилин'
      : 'Зараз неробочий час — передзвонимо ' + dayFor(t, OFFICE_TO) + ' з 10:00';
    openModal(callback);
  }

  var interest = request && $('[data-request-interest]', request);
  function setInterest(topic) {
    $$('option[data-dynamic]', interest).forEach(function (o) { o.parentNode.removeChild(o); });
    interest.selectedIndex = 0;
    if (!topic) return;
    var match = null;
    $$('option', interest).forEach(function (o) { if (o.value && o.value.toLowerCase() === topic.toLowerCase()) match = o; });
    if (!match) {
      // тема з картки, якої немає в списку («Будинок 31», «Penthouse», «Формат здачі: White Box») — додаємо першим варіантом
      match = document.createElement('option');
      match.textContent = topic;
      match.setAttribute('data-dynamic', '');
      interest.insertBefore(match, interest.options[1]);
    }
    match.selected = true;
  }
  function openRequest(btn, label) {
    var form = $('form', request);
    resetForm(form);
    var formatEl = btn.closest('[data-format]');
    var topic = btn.getAttribute('data-topic') || (formatEl ? formatEl.getAttribute('data-format') : '');
    var title = label || 'Залишити заявку';
    $('[data-request-title]', request).textContent = title;
    var sub = $('[data-request-sub]', request);
    sub.innerHTML = topic
      ? '<b>' + esc(topic) + '</b> — менеджер надішле актуальні ціни, планування та умови купівлі.'
      : 'Розкажіть, що шукаєте, — менеджер надішле добірку з цінами та плануваннями.';
    setInterest(topic);
    $('[data-lead-source]', form).value = sourceLabel(btn, title);
    openModal(request);
  }
  // делегування: працює і для кнопок, доданих пізніше (картка обʼєкта на генплані)
  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('[data-callback-open]');
    if (!btn) return;
    var label = btn.textContent.replace(/\s+/g, ' ').trim();
    if (btn.getAttribute('data-callback-open') === 'request' && request) openRequest(btn, label);
    else if (callback) openCallback(btn);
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
  // Маска телефону: +38 (0XX) XXX-XX-XX. Номер іншої країни (починається з «+» і не з +380) лишається як є: «+40721234567», «+385911234567»
  function formatPhone(value, keep) { // keep — номер уже набрано і в ньому щось стирають: нуль на початку — це цифра номера, а не зайвий код
    var plus = value.lastIndexOf('+');
    if (plus > 0) value = value.slice(plus); // у полі вже стоїть «+38 (0», а вставили повний номер — беремо вставлений
    var d = value.replace(/\D/g, '');
    if (value.charAt(0) === '+' && !/^\+38 ?\(/.test(value) && d.indexOf('380') !== 0) { // не наша маска «+38 (0…» і не +380 — номер іншої країни, хоч би з дужками
      if ('380'.indexOf(d) === 0) return { text: '+' + d, digits: '', ok: false }; // «+», «+3», «+38» — ще не видно, яка це країна
      return { text: '+' + d.slice(0, 18), digits: d, ok: d.length > 7 && d.length < 16, extra: d.length > 15 };
    }
    if (d.indexOf('380') === 0) d = d.slice(3);
    else if (d.indexOf('38') === 0) d = d.slice(2);
    if (/^00[1-9]/.test(d) && d.length > 10) return formatPhone('+' + d.slice(2)); // міжнародний формат через 00
    var full = /^(?:380|80|0)(\d{9,})$/.exec(d); // вставили номер разом із кодом: 380…, 80…, 0…
    if (keep) { /* цифри лишаються як є */ } else if (full) d = full[1]; else if (d.charAt(0) === '0') d = d.slice(1);
    var out = '+38 (0';
    out += d.slice(0, 2);
    if (d.length >= 2) out += ') ';
    if (d.length > 2) out += d.slice(2, 5);
    if (d.length > 5) out += '-' + d.slice(5, 7);
    if (d.length > 7) out += '-' + d.slice(7, 14); // зайві цифри вставленого номера лишаємо на видноті: обрізати мовчки не можна, менеджер подзвонить не туди
    return { text: out, digits: d, ok: d.length === 9 && d.charAt(0) !== '0', extra: d.length > 9 };
  }
  var EXTRA_DIGIT = 'У номері зайва цифра. Перевірте його';
  $$('[data-phone]').forEach(function (input) {
    input.addEventListener('focus', function () { if (!input.value) input.value = '+38 (0'; });
    input.addEventListener('blur', function () { if (formatPhone(input.value).digits.length === 0) input.value = ''; });
    var was = '', extra = false, keys = ''; // keys — цифри, набрані підряд у кінці поля (разом із нулями, які маска не показує); was — що було в полі перед цим натисканням, extra — у вставленому номері забагато цифр
    input.addEventListener('beforeinput', function () { was = input.value; });
    input.addEventListener('input', function (e) {
      var raw = input.value, pos = input.selectionStart, end = pos === null || pos >= raw.length, type = e.inputType || '';
      if (/^\+?38 ?\(?$/.test(raw) && /^delete/.test(type)) { input.value = ''; return; } // стерли код України — можна набрати інший
      // після «+38 (0» набирають номер разом із кодом (380 63…, 80 63…): номерів (038) 0… і (080) 6… не буває, тож це код — прибираємо його
      if (end && /^insert/.test(type) && /^\+38 \(0(38\) 0|80\) )$/.test(was) && /[1-9]$/.test(raw)) raw = '+38 (0' + raw.slice(-1);
      keys = end && /^insert(Text|CompositionText)$/.test(type) && /\d$/.test(raw) ? (was.length > 6 && !keys ? '-' : keys) + raw.slice(-1) : '';
      var r = formatPhone(raw, /^\+38 \(0/.test(was) && (/^delete/.test(type) || /^\+38 \(00/.test(was)));
      if (r.extra && /^00[1-9]/.test(keys)) r = formatPhone('+' + keys.slice(2)); // набирали міжнародний номер через 00 (0048 512…): стало видно, щойно цифр більше, ніж в українському
      if (r.extra && /^insert(Text|CompositionText)$/.test(type)) { // номер уже повний: ще одна цифра зсунула б решту, тому її не приймаємо
        var w = formatPhone(was);
        if (w.ok || w.extra) { input.value = was; pos = Math.max(0, (pos || 0) - (raw.length - was.length)); input.setSelectionRange(pos, pos); return; }
      }
      input.value = r.text;
      pos = pos === null ? 0 : pos;
      if (end) pos = r.text.length;
      else { // виправляють цифру посередині — курсор лишається біля неї
        for (var n = raw.slice(0, pos).replace(/\D/g, '').length, k = 0; k < r.text.length && n > 0; k++) if (/\d/.test(r.text.charAt(k))) n--;
        pos = r.text.indexOf('+38 (0') === 0 ? Math.max(k, 6) : k;
      }
      input.setSelectionRange(pos, pos);
      if (r.extra) { clearInvalid(input); markInvalid(input, EXTRA_DIGIT); }
      else if (r.ok || extra) clearInvalid(input);
      extra = r.extra;
    });
    input.addEventListener('keydown', function (e) {
      var at = input.selectionStart;
      if (at !== input.selectionEnd) return;
      // Backspace одразу за ")" або "-" стирає цифру, а не роздільник
      if (e.key === 'Backspace' && at === input.value.length && /[)\-\s]$/.test(input.value)) {
        e.preventDefault();
        var r = formatPhone(input.value);
        input.value = formatPhone(r.digits.slice(0, -1)).text;
      }
      // Delete перед роздільником — теж стирає наступну цифру
      if (e.key === 'Delete') { while (/[()\-\s]/.test(input.value.charAt(at))) at++; input.setSelectionRange(at, at); }
    });
  });

  var ERROR_TEXT = { name: 'Вкажіть ім’я', phone: 'Вкажіть номер повністю', interest: 'Оберіть варіант зі списку' };
  function markInvalid(el, text) {
    el.classList.add('is-invalid'); el.setAttribute('aria-invalid', 'true');
    var box = el.closest('label');
    if (box && !$('.field__error', box)) { var t = document.createElement('span'); t.className = 'field__error'; t.textContent = text || ERROR_TEXT[el.name] || ''; box.appendChild(t); }
  }
  function clearInvalid(el) {
    el.classList.remove('is-invalid'); el.removeAttribute('aria-invalid');
    var t = el.closest('label') && $('.field__error', el.closest('label'));
    if (t) t.parentNode.removeChild(t);
  }
  function validate(form) {
    var ok = true;
    var name = form.elements.name;
    var phone = form.elements.phone;
    var topic = form.elements.interest;
    if (name && name.value.trim().length < 2) { markInvalid(name); ok = false; }
    var num = phone && formatPhone(phone.value);
    if (num && !num.ok) { markInvalid(phone, num.extra && EXTRA_DIGIT); ok = false; }
    if (topic && !topic.value) { markInvalid(topic); ok = false; }
    var firstBad = $('.is-invalid', form);
    if (firstBad) firstBad.focus();
    return ok;
  }
  function resetForm(form) {
    if (!form) return;
    form.reset();
    form.__send = null; // відповідь на попередню заявку вже не стосується цієї форми
    form.classList.remove('is-sending');
    $$('.is-invalid', form).forEach(clearInvalid);
    form.classList.remove('is-done');
    var ok = $('.lead-form__success', form);
    if (ok) ok.hidden = true;
    var err = $('.lead-form__error', form);
    if (err) err.hidden = true;
  }

  /* Відправка. Кожна заявка — подія document «smarthouse:lead» { type: 'callback' | 'request' | 'consultation', data: {…} }
     (для GTM/аналітики/CRM-віджета) + POST JSON на LEAD_ENDPOINT, якщо його задано.
     TODO: вказати адресу обробника (CRM / пошта / Telegram-бот). */
  var LEAD_ENDPOINT = '';
  function collect(form) {
    var o = {};
    $$('input, select, textarea', form).forEach(function (el) {
      if (!el.name || ((el.type === 'radio' || el.type === 'checkbox') && !el.checked)) return;
      o[el.name] = el.value.trim();
    });
    o.page = location.href;
    o.sent_at = new Date().toISOString();
    return o;
  }
  function sendLead(type, data) {
    function accepted() { // подія йде в аналітику, лише коли заявку прийнято: помилка сервера не має рахуватися як конверсія
      try { document.dispatchEvent(new CustomEvent('smarthouse:lead', { detail: { type: type, data: data } })); } catch (err) { /* IE */ }
      if (window.dataLayer) window.dataLayer.push({ event: 'lead_' + type, lead_source: data.source || '' });
    }
    if (!LEAD_ENDPOINT) return new Promise(function (resolve) { setTimeout(resolve, 500); }).then(accepted); // обробник ще не підключено — лише показуємо, як це виглядатиме
    if (!window.fetch) return Promise.reject(new Error('fetch'));
    var stop = window.AbortController && new AbortController();
    var timer = setTimeout(function () { if (stop) stop.abort(); }, 20000); // мережа зависла — показуємо повідомлення, а не нескінченне очікування
    return fetch(LEAD_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type: type, data: data }), signal: stop ? stop.signal : undefined })
      .then(function (r) { clearTimeout(timer); if (!r.ok) throw new Error('HTTP ' + r.status); accepted(); }, function (e) { clearTimeout(timer); throw e; });
  }
  var METHOD_TEXT = { phone: 'телефоном', viber: 'у Viber', telegram: 'у Telegram', whatsapp: 'у WhatsApp' };
  function leadNumber() {
    var d = new Date();
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };
    return 'SH-' + pad(d.getDate()) + pad(d.getMonth() + 1) + '-' + (100 + Math.floor(Math.random() * 900));
  }
  // Текст екрана «Дякуємо» — свій для кожного типу форми
  function fillSuccess(type, form, data) {
    var title = $('[data-success-title]', form);
    var text = $('[data-success-text]', form);
    var firstName = esc((data.name || '').split(/\s+/)[0]);
    if (type === 'callback') {
      title.textContent = 'Дякуємо, ' + (data.name || '').split(/\s+/)[0] + '!';
      text.innerHTML = 'Менеджер зателефонує на <b>' + esc(data.phone) + '</b> ' + esc(callbackWhen(data.time)) + '.';
    } else if (type === 'request') {
      var t = kyivNow();
      var when = officeOpen(t) ? 'сьогодні протягом робочого дня' : dayFor(t, OFFICE_TO) + ' з 10:00';
      title.textContent = 'Заявку прийнято';
      $('[data-success-number]', form).textContent = 'Заявка № ' + data.number;
      text.innerHTML = firstName + ', підготуємо добірку «<b>' + esc(data.interest) + '</b>» і звʼяжемося з вами '
        + esc(METHOD_TEXT[data.contact_method] || 'телефоном') + ' ' + esc(when) + '.';
    } else {
      // «Бажаєте консультацію?» — строк відповіді теж залежить від графіка відділу продажу
      var note = $('.lead-form__success > p:last-child', form);
      var now = kyivNow();
      if (note) note.textContent = officeOpen(now)
        ? 'Заявку отримано. Спеціаліст Smart House звʼяжеться з вами протягом 15 хвилин.'
        : 'Заявку отримано. Зараз неробочий час — спеціаліст Smart House звʼяжеться з вами ' + dayFor(now, OFFICE_TO) + ' з 10:00.';
    }
  }
  $$('[data-lead-form]').forEach(function (form) {
    var type = form.getAttribute('data-lead-form') || 'consultation';
    form.addEventListener('input', function (e) {
      if (e.target.name === 'name' && e.target.value.trim().length >= 2) clearInvalid(e.target);
    });
    form.addEventListener('change', function (e) {
      if (e.target.name === 'interest' && e.target.value) clearInvalid(e.target);
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.classList.contains('is-sending')) return;
      $$('.is-invalid', form).forEach(clearInvalid);
      if (!validate(form)) return;
      var data = collect(form);
      data.form = type;
      if (type === 'request') data.number = leadNumber();
      form.classList.add('is-sending');
      var err = $('.lead-form__error', form), send = form.__send = {};
      if (err) err.hidden = true;
      sendLead(type, data).then(function () {
        if (form.__send !== send) return; // вікно закрили й відкрили нову заявку
        form.classList.remove('is-sending');
        fillSuccess(type, form, data);
        $('.lead-form__success', form).hidden = false;
        form.classList.add('is-done');
        var dlg = form.closest('dialog');
        if (dlg) dlg.scrollTop = 0;
        form.reset();
      }, function () {
        if (form.__send !== send) return;
        form.classList.remove('is-sending');
        if (!err) {
          err = document.createElement('p');
          err.className = 'lead-form__error';
          err.setAttribute('role', 'alert');
          err.innerHTML = 'Не вдалося надіслати заявку. Спробуйте ще раз або зателефонуйте: <a href="tel:+380631013333">+38&nbsp;063&nbsp;101&nbsp;33&nbsp;33</a>';
          $('.lead-form__submit', form).insertAdjacentElement('afterend', err);
        }
        err.hidden = false;
      });
    });
  });
  if (window.shForms) window.shForms.ready();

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
