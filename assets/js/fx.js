/* ==========================================================================
   Smart House — wow-ефекти (12.2026). Підключається після main.js.
   Усе вимикається при «зменшенні руху» в системі (prefers-reduced-motion).
   - Курсор (лише миша/тачпад, ≥1024px): точка + кільце з інерцією, збільшується на посиланнях,
     підписи «Відкрити / Збільшити / Гортати / Дивитись» над картками, фото й слайдерами.
   - «Магнітні» кнопки й стрілки (лише миша).
   - Заголовки секцій зʼявляються по словах (маска), фото — «шторкою» знизу з наближенням.
   - Паралакс фото, перший екран «відпливає» при прокрутці (≥1024px).
   - Темні блоки («Переваги», «Бажаєте консультацію?») розкриваються з картки на всю ширину (≥1024px).
   - Лічильники в картці цифр, підсвітка тексту по словах під час прокрутки.
   - Нахил карток за курсором з відблиском (лише миша).
   - Смужка прогресу прокрутки вгорі.
   ========================================================================== */
(function () {
  'use strict';
  var doc = document;
  var root = doc.documentElement;
  if (!window.matchMedia || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var mqFine = window.matchMedia('(hover: hover) and (pointer: fine)');
  var mqDesk = window.matchMedia('(min-width: 1024px)');
  var isMap = !!doc.querySelector('.gp, .gp-obj'); // генплан: свої курсори (перетягування карти) — кастомний курсор не вмикаємо
  function $(s, c) { return (c || doc).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  var vh = window.innerHeight;
  window.addEventListener('resize', function () { vh = window.innerHeight; });
  // затримка першого показу, поки йде заставка (див. html.intro у style.css)
  var introDelay = root.classList.contains('intro') ? 900 : 0;
  if (introDelay) setTimeout(function () { root.classList.remove('intro'); }, 2800); // після того як доїдуть усі анімації першого екрана

  /* ---------- Рушій прокрутки: оновлюємо лише видимі елементи, раз на кадр ---------- */
  var items = [];
  var ticking = false;
  var vis = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { e.target.__fxOn = e.isIntersecting; });
    request();
  }, { rootMargin: '30% 0px 30% 0px' }) : null;
  function track(el, fn) {
    el.__fxOn = !vis;
    items.push({ el: el, fn: fn });
    if (vis) vis.observe(el);
  }
  function frame() {
    ticking = false;
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      if (it.el.__fxOn) it.fn(it.el.getBoundingClientRect(), it.el);
    }
    progress();
  }
  function request() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);

  /* ---------- Смужка прогресу прокрутки ---------- */
  var bar = doc.createElement('div');
  bar.className = 'fx-progress';
  bar.setAttribute('aria-hidden', 'true');
  doc.body.appendChild(bar);
  function progress() {
    var max = root.scrollHeight - vh;
    bar.style.transform = 'scaleX(' + (max > 0 ? clamp(window.pageYOffset / max, 0, 1) : 0).toFixed(4) + ')';
  }

  /* ---------- Поява при вході в екран (одноразово) ---------- */
  var onceIO = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      onceIO.unobserve(e.target);
      if (e.target.__fxShow) e.target.__fxShow();
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 }) : null;
  // watch — за яким елементом стежити (для фото зі «шторкою» — за батьком: обрізаний clip-path елемент IntersectionObserver не бачить)
  function whenSeen(el, show, watch) {
    watch = watch || el;
    var r = watch.getBoundingClientRect();
    if (!onceIO || (r.top < vh && r.bottom > 0)) { setTimeout(show, introDelay + 120); return; } // уже на екрані
    watch.__fxShow = show;
    onceIO.observe(watch);
  }

  // Елементи, видимі одразу при відкритті сторінки, без заставки не анімуємо: інакше вони спершу показуються,
  // а потім зникають і зʼявляються знову (fx.js виконується вже після першого показу сторінки)
  function inFirstScreen(el) {
    if (introDelay) return false;
    var r = el.getBoundingClientRect();
    return r.top < vh && r.bottom > 0 && r.width > 0;
  }

  /* ---------- Розбивка тексту на слова (переноси й &nbsp; зберігаються) ---------- */
  function splitWords(el, cls) {
    var n = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (ch) {
        if (ch.nodeType === 3) {
          if (!ch.textContent.trim()) return;
          var frag = doc.createDocumentFragment();
          ch.textContent.split(/([ \t\n\r]+)/).forEach(function (p) {
            if (!p) return;
            if (/^[ \t\n\r]+$/.test(p)) { frag.appendChild(doc.createTextNode(' ')); return; }
            var w = doc.createElement('span');
            w.className = cls;
            if (cls === 'fx-w') {
              var inner = doc.createElement('span');
              inner.className = 'fx-w__i';
              inner.textContent = p;
              inner.style.setProperty('--wi', n);
              w.appendChild(inner);
            } else {
              w.textContent = p;
            }
            n++;
            frag.appendChild(w);
          });
          ch.parentNode.replaceChild(frag, ch);
        } else if (ch.nodeType === 1 && !/^(BR|SVG|IMG|svg)$/.test(ch.tagName)) {
          walk(ch);
        }
      });
    })(el);
    return n;
  }

  /* ---------- Заголовки: слова виїжджають з-під маски ---------- */
  $$('.title, .about__title').forEach(function (el) {
    if (el.closest('dialog, .hero, .gp-card, [aria-live]') || el.hasAttribute('aria-live') || el.__fxSplit || inFirstScreen(el)) return;
    el.__fxSplit = true;
    var n = splitWords(el, 'fx-w');
    el.classList.add('fx-split');
    whenSeen(el, function () {
      el.classList.add('is-shown');
      setTimeout(function () { el.classList.add('is-done'); }, n * 45 + 1300);
    });
  });

  /* ---------- Фото: «шторка» знизу + легке наближення ---------- */
  $$('.build__photo, .object__media:not(.object__media--slider), .object__media--slider .slider__viewport, .about__media .slider__viewport, .view__slider .slider__viewport, .on-plan__img, .promo__media, .article__cover').forEach(function (el) {
    if (el.getBoundingClientRect().top < vh) return; // перший екран не ховаємо
    el.classList.remove('rv');
    var rvParent = el.closest('.rv');
    if (rvParent && rvParent !== el && /about__media/.test(rvParent.className)) rvParent.classList.remove('rv');
    el.classList.add('fx-curtain');
    whenSeen(el, function () {
      el.classList.add('is-shown');
      setTimeout(function () { el.classList.add('is-done'); }, 1700);
    }, el.parentElement);
  });

  /* ---------- Лічильники в картці цифр ---------- */
  function countUp(b) {
    var txt = b.textContent;
    if (/[A-Za-zА-Яа-яІіЇїЄєҐґ]/.test(txt) || inFirstScreen(b)) return; // «Smart-45» тощо — без анімації
    var m = txt.match(/\d[\d  ]*/);
    if (!m) return;
    var trail = m[0].match(/[  ]*$/)[0];
    var core = m[0].slice(0, m[0].length - trail.length);
    var target = parseInt(core.replace(/\D/g, ''), 10);
    if (!target || target < 2) return;
    var sep = core.indexOf(' ') > -1 ? ' ' : (core.indexOf(' ') > -1 ? ' ' : '');
    var pre = txt.slice(0, m.index);
    var post = trail + txt.slice(m.index + m[0].length);
    function fmt(v) { var s = String(v); return sep ? s.replace(/\B(?=(\d{3})+(?!\d))/g, sep) : s; }
    var inline = getComputedStyle(b).display === 'inline';
    if (inline) {
      b.style.display = 'inline-block';
      b.style.minWidth = Math.ceil(b.getBoundingClientRect().width) + 'px';
    }
    // число «біжить» лише для очей: зчитувач екрана й пошуковик одразу бачать справжнє значення, а не 0
    var real = doc.createElement('span'), view = doc.createElement('span');
    real.className = 'visually-hidden'; real.textContent = txt;
    view.setAttribute('aria-hidden', 'true'); view.textContent = pre + fmt(0) + post;
    b.textContent = ''; b.appendChild(real); b.appendChild(view);
    whenSeen(b, function () {
      var t0 = null, dur = target > 999 ? 1800 : 1300;
      function step(t) {
        if (t0 === null) t0 = t;
        var k = clamp((t - t0) / dur, 0, 1);
        var e = 1 - Math.pow(1 - k, 4);
        view.textContent = pre + fmt(Math.round(target * e)) + post;
        if (k < 1) requestAnimationFrame(step);
        else { b.textContent = txt; b.style.display = ''; b.style.minWidth = ''; }
      }
      setTimeout(function () { requestAnimationFrame(step); }, 250);
    });
  }
  $$('.stats__value b').forEach(countUp);

  /* ---------- Підсвітка тексту по словах під час прокрутки ---------- */
  $$('.about__accent, .formats__text, .section-head__text').forEach(function (el) {
    if (inFirstScreen(el)) return;
    var n = splitWords(el, 'fx-hl');
    if (n < 3) return;
    var words = $$('.fx-hl', el);
    el.classList.add('fx-highlight');
    var last = -1;
    track(el, function (r) {
      // 0 — низ абзацу входить в екран, 1 — абзац піднявся до верхньої третини
      var p = clamp((vh * 0.95 - r.top) / (vh * 0.45 + r.height * 0.5), 0, 1);
      if (window.pageYOffset >= root.scrollHeight - vh - 4) p = 1;
      var lit = p * (n + 2);
      var key = Math.round(lit * 20);
      if (key === last) return;
      last = key;
      for (var i = 0; i < n; i++) words[i].style.opacity = (0.22 + 0.78 * clamp(lit - i, 0, 1)).toFixed(2);
    });
  });

  /* ---------- Паралакс, перший екран, розкриття темних блоків (лише ≥1024px) ---------- */
  var heavy = [];
  function addHeavy(el, fn, reset) { heavy.push({ el: el, reset: reset }); track(el, function (r, e) { if (mqDesk.matches) fn(r, e); }); }
  // фото всередині рамки з overflow:hidden — збільшені на 12 % і зсуваються до ±5 % висоти
  // (.advantages__bg не чіпаємо: фото не на всю висоту блока, низ перекритий градієнтом — зсув показав би край)
  $$('.build__photo img, .object__media img, .cta__bg, .about__media .slider__slide img').forEach(function (img) {
    img.classList.add('fx-par');
    var box = img.parentElement;
    addHeavy(img, function () {
      var r = box.getBoundingClientRect();
      var p = clamp((r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2), -1, 1);
      img.style.setProperty('--py', (-p * r.height * 0.05).toFixed(1) + 'px');
    }, function () { img.style.removeProperty('--py'); });
  });
  // перший екран: контент «відпливає» вгору й тьмяніє, фото повільно наближається
  var hero = $('.hero');
  if (hero) {
    var heroContent = $('.hero__content', hero);
    var heroSlides = $('.hero__slides', hero);
    addHeavy(hero, function (r) {
      var y = clamp(-r.top, 0, r.height);
      var k = y / r.height;
      if (heroContent) { heroContent.style.translate = '0 ' + (y * 0.22).toFixed(1) + 'px'; heroContent.style.opacity = clamp(1 - Math.max(0, k - 0.3) * 1.8, 0, 1).toFixed(3); }
      if (heroSlides) heroSlides.style.scale = (1 + k * 0.08).toFixed(4);
    }, function () {
      if (heroContent) { heroContent.style.translate = ''; heroContent.style.opacity = ''; }
      if (heroSlides) heroSlides.style.scale = '';
    });
  }
  // темні блоки на всю ширину: входять «карткою» із заокругленими кутами й розкриваються до країв
  $$('.advantages, .cta').forEach(function (el) {
    addHeavy(el, function (r) {
      var p = clamp((vh - r.top) / Math.min(vh * 0.7, r.height), 0, 1);
      if (window.pageYOffset >= root.scrollHeight - vh - 4) p = 1;
      if (p >= 1) { el.style.clipPath = ''; return; }
      var e = 1 - Math.pow(1 - p, 2);
      var inset = (1 - e) * Math.min(72, window.innerWidth * 0.05);
      el.style.clipPath = 'inset(0 ' + inset.toFixed(1) + 'px round ' + ((1 - e) * 40).toFixed(1) + 'px)';
    }, function () { el.style.clipPath = ''; });
  });
  // постер відео: трохи менший, «доїжджає» до повного розміру
  $$('.video__poster').forEach(function (el) {
    addHeavy(el, function (r) {
      var p = clamp((vh - r.top) / (vh * 0.9), 0, 1);
      el.style.scale = (0.9 + 0.1 * (1 - Math.pow(1 - p, 2))).toFixed(4);
    }, function () { el.style.scale = ''; });
  });
  mqDesk.addEventListener('change', function () {
    if (!mqDesk.matches) heavy.forEach(function (h) { h.reset(); });
    request();
  });
  request();

  /* ---------- Далі — лише для миші/тачпада ---------- */
  if (!mqFine.matches) return;

  /* «Магнітні» кнопки і стрілки: тягнуться за курсором, пружно повертаються */
  var mags = [];
  $$('.btn:not(.btn--block), .slider__arrow, .carousel__arrow, .to-top, .header__phone').forEach(function (el) {
    if (el.closest('dialog')) return;
    var m = { el: el, x: 0, y: 0, tx: 0, ty: 0 };
    mags.push(m);
    el.addEventListener('pointermove', function (e) {
      if (!mqDesk.matches || e.pointerType !== 'mouse') return;
      var r = el.getBoundingClientRect();
      m.tx = (e.clientX - r.left - r.width / 2) * 0.22;
      m.ty = (e.clientY - r.top - r.height / 2) * 0.32;
      spring();
    });
    el.addEventListener('pointerleave', function () { m.tx = 0; m.ty = 0; spring(); });
  });
  var springOn = false;
  function spring() {
    if (springOn) return;
    springOn = true;
    requestAnimationFrame(function loop() {
      var moving = false;
      mags.forEach(function (m) {
        m.x += (m.tx - m.x) * 0.18;
        m.y += (m.ty - m.y) * 0.18;
        if (Math.abs(m.tx - m.x) > 0.05 || Math.abs(m.ty - m.y) > 0.05) moving = true;
        else { m.x = m.tx; m.y = m.ty; }
        m.el.style.translate = (m.x || m.y) ? m.x.toFixed(2) + 'px ' + m.y.toFixed(2) + 'px' : '';
      });
      if (moving) requestAnimationFrame(loop); else springOn = false;
    });
  }

  /* Нахил карток за курсором + відблиск */
  $$('.adv-card, .choose-card, .format-card, .news-card, .biz-card, .house-card, .person').forEach(function (card) {
    var glare = doc.createElement('span');
    glare.className = 'fx-glare';
    glare.setAttribute('aria-hidden', 'true');
    card.appendChild(glare);
    card.classList.add('fx-tilt');
    var lift = /adv-card|choose-card|news-card/.test(card.className) ? -4 : /format-card/.test(card.className) ? -3 : 0;
    card.addEventListener('pointermove', function (e) {
      if (!mqDesk.matches || e.pointerType !== 'mouse' || card.classList.contains('rv')) return; // поки картка ще «виїжджає» — не нахиляємо
      var r = card.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      var k = clamp(360 / r.width, 0.35, 1); // широкі картки нахиляються менше
      card.style.transform = 'perspective(1000px) rotateX(' + ((0.5 - y) * 6 * k).toFixed(2) + 'deg) rotateY(' + ((x - 0.5) * 8 * k).toFixed(2) + 'deg) translateY(' + lift + 'px)';
      card.style.setProperty('--gx', (x * 100).toFixed(1) + '%');
      card.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
      card.classList.add('is-tilt');
    });
    card.addEventListener('pointerleave', function () {
      card.style.transform = '';
      card.classList.remove('is-tilt');
    });
  });

  /* Курсор */
  if (isMap) return;
  var cur = doc.createElement('div');
  cur.className = 'fx-cursor is-hidden';
  cur.setAttribute('aria-hidden', 'true');
  cur.innerHTML = '<div class="fx-cursor__ring"><span class="fx-cursor__label"></span></div><div class="fx-cursor__dot"></div>';
  doc.body.appendChild(cur);
  var ring = $('.fx-cursor__ring', cur), dot = $('.fx-cursor__dot', cur), label = $('.fx-cursor__label', cur);
  // підписи над елементами (найближчий до курсора виграє)
  [
    ['[data-lightbox], .plan-card__link', 'Збільшити'],
    ['.slider__link', 'Відкрити'],
    ['.video__poster', 'Дивитись'],
    ['.object__media, .news-card, .promo__media, .house-card__link', 'Відкрити'],
    ['.carousel__track, .slider__viewport', 'Гортати']
  ].forEach(function (p) { $$(p[0]).forEach(function (el) { if (!el.hasAttribute('data-cursor')) el.setAttribute('data-cursor', p[1]); }); });

  var mx = -100, my = -100, rx = -100, ry = -100, running = false, enabled = false;
  var moved = false;
  function setEnabled(on) {
    enabled = on;
    root.classList.toggle('fx-cursor-on', on && moved); // системний курсор ховаємо лише коли кастомний уже на місці
    if (!on) cur.classList.add('is-hidden');
  }
  function dialogsOpen() { return !!doc.querySelector('dialog[open]'); }
  setEnabled(mqDesk.matches && !dialogsOpen());
  mqDesk.addEventListener('change', function () { setEnabled(mqDesk.matches && !dialogsOpen()); });
  // у модалках (верхній шар, курсор під ними не видно) — звичайний курсор
  if ('MutationObserver' in window) {
    var mo = new MutationObserver(function () { setEnabled(mqDesk.matches && !dialogsOpen()); });
    $$('dialog').forEach(function (d) { mo.observe(d, { attributes: true, attributeFilter: ['open'] }); });
  }
  function loop() {
    rx += (mx - rx) * 0.2;
    ry += (my - ry) * 0.2;
    // позиція — через translate (не transform): scale при наведенні/кліку тоді масштабує коло навколо його центру, а не зсуває його
    dot.style.translate = mx + 'px ' + my + 'px';
    ring.style.translate = rx.toFixed(1) + 'px ' + ry.toFixed(1) + 'px';
    if (Math.abs(mx - rx) > 0.1 || Math.abs(my - ry) > 0.1) requestAnimationFrame(loop);
    else running = false;
  }
  doc.addEventListener('pointermove', function (e) {
    if (!enabled || e.pointerType !== 'mouse') return;
    mx = e.clientX; my = e.clientY;
    if (!moved) { moved = true; root.classList.add('fx-cursor-on'); }
    if (cur.classList.contains('is-hidden')) { rx = mx; ry = my; cur.classList.remove('is-hidden'); }
    if (!running) { running = true; requestAnimationFrame(loop); }
  }, { passive: true });
  doc.addEventListener('pointerover', function (e) {
    if (!enabled) return;
    var t = e.target;
    var text = t.closest && t.closest('input, textarea, select, [contenteditable], iframe, .map, .map-box');
    var lab = t.closest && t.closest('[data-cursor]');
    if (lab && lab.closest('.carousel.is-static')) lab = null; // усі картки вміщаються — гортати нічого
    var hov = t.closest && t.closest('a, button, [role="button"], label, summary, .slot, .method, .filter, .tabs__btn');
    // кнопки всередині блока з підписом (стрілки й точки слайдера в картці будинку) — звичайне наведення, без тексту
    if (lab && hov && hov !== lab && lab.contains(hov) && hov.matches('button, [role="button"]') && !hov.hasAttribute('data-cursor')) lab = null;
    cur.classList.toggle('is-text', !!text);
    if (lab && !text) {
      label.textContent = lab.getAttribute('data-cursor');
      cur.classList.add('is-label');
      cur.classList.remove('is-hover');
    } else {
      cur.classList.remove('is-label');
      cur.classList.toggle('is-hover', !!hov && !text);
    }
  });
  doc.addEventListener('pointerdown', function () { cur.classList.add('is-down'); });
  doc.addEventListener('pointerup', function () { cur.classList.remove('is-down'); });
  // курсор пішов за межі вікна або в iframe (карта) — ховаємо
  doc.addEventListener('pointerout', function (e) { if (!e.relatedTarget) cur.classList.add('is-hidden'); });
  window.addEventListener('blur', function () { cur.classList.add('is-hidden'); });
})();
