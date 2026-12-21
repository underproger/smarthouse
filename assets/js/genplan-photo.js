/* Генплан на візуалізації (genplan-photo.html) — варіант для порівняння з 3D-моделлю.
   Підкладка — рендер комплексу, поверх нього SVG-контури обʼєктів і мітки. Масштаб і переміщення: перетягування,
   Ctrl/⌘ + колесо (або щипок на тачпаді), два пальці на телефоні, подвійний клік, кнопки +/−, клавіші ←↑→↓ + − 0.
   Клік по контуру чи мітці — картка обʼєкта; пункт списку — переліт до обʼєкта. genplan-photo.html#b45 одразу відкриває обʼєкт.
   Розмітка (фільтр, список, картка) — та сама, що на 3D-генплані. */
(function () {
  var root = document.querySelector('[data-gpp]');
  if (!root) return;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var vp = $('[data-gp-viewport]', root);
  var canvas = $('[data-gp-canvas]', root);
  var photo = $('.gp__photo', root);
  var card = $('[data-gp-card]', root);
  var cardBody = $('[data-gp-card-body]', root);
  var hint = $('[data-gp-hint]', root);
  var zones = $$('.gp-zone', root);
  var pins = $$('.gp-pin', root);
  var items = $$('[data-gp-obj]');
  var filterBtns = $$('[data-gp-filter]');
  var zoomIn = $('[data-gp-zoom="in"]', root), zoomOut = $('[data-gp-zoom="out"]', root);
  var W = +canvas.getAttribute('data-w'), H = +canvas.getAttribute('data-h');
  var isPhone = window.matchMedia('(max-width: 767px)');
  var isCompact = window.matchMedia('(max-width: 1023px)');
  var s = 1, tx = 0, ty = 0, minS = 0.1, MAX = isPhone.matches ? 2.6 : 4;
  var activeId = null, filter = 'all', hintTimer, tween = null;
  canvas.style.width = W + 'px';
  canvas.style.height = H + 'px';
  var pinPos = pins.map(function (p) { return [+p.getAttribute('data-x'), +p.getAttribute('data-y')]; });
  pins.forEach(function (p) { var r = p.getAttribute('data-rot'); if (r) p.style.setProperty('--rot', r + 'rad'); }); // стрілка напрямку на мітках «Поруч із комплексом»
  // детальніші версії фото (2×, 3×, 4×) — підвантажуються лише при наближенні з урахуванням щільності екрана; на телефоні не більше 2× (обмеження памʼяті)
  var tiers = (photo.getAttribute('data-hires') || '').split(',').map(function (t) {
    var p = t.trim().split(/\s+/); return { url: p[0], f: +p[1] };
  }).filter(function (t) { return t.url && t.f && (t.f <= 2 || !isPhone.matches); });
  var curF = 1, loadingF = 0;
  function upgrade() {
    var need = s * (window.devicePixelRatio || 1);
    if (need <= curF * 1.05 || loadingF) return;
    var t = null;
    for (var i = 0; i < tiers.length; i++) { if (tiers[i].f > curF) { t = tiers[i]; if (t.f >= need) break; } }
    if (!t) return;
    loadingF = t.f;
    var img = new Image();
    img.src = t.url;
    (img.decode ? img.decode() : Promise.resolve()).then(function () {
      photo.src = t.url; curF = t.f; loadingF = 0; upgrade();
    }, function () { tiers = tiers.filter(function (x) { return x !== t; }); loadingF = 0; });
  }

  function vw() { return vp.clientWidth; }
  function vh() { return vp.clientHeight; }
  function cardSpace() { return !card.hidden && !isPhone.matches ? card.offsetWidth + 32 : 0; }
  // фото завжди заповнює вікно карти (без порожніх смуг)
  function coverScale() { return Math.max(vw() / W, vh() / H); }
  function clampView(v) {
    v.s = Math.max(minS, Math.min(MAX, v.s));
    var cw = W * v.s, ch = H * v.s, a = vw() - cardSpace();
    // відкрита картка звужує видиму область — фото можна зсунути з-під неї
    v.tx = cw <= a ? (a - cw) / 2 : Math.min(0, Math.max(a - cw, v.tx));
    v.ty = ch <= vh() ? (vh() - ch) / 2 : Math.min(0, Math.max(vh() - ch, v.ty));
    return v;
  }
  // Під час руху — окремий шар (translate3d + will-change), плавно; через 200 мс після зупинки — звичайний 2D-transform без will-change:
  // браузер перемальовує фото в поточному масштабі з найдетальнішої версії, без розмиття від розтягнутого шару.
  var moving = false, idleTimer;
  function settle() { moving = false; canvas.classList.remove('is-moving'); paint(); }
  function touch() {
    if (!moving) { moving = true; canvas.classList.add('is-moving'); }
    clearTimeout(idleTimer);
    idleTimer = setTimeout(settle, 200);
  }
  // мітки «Поруч із комплексом»: якщо підпис налазить на іншу мітку чи кнопки карти — лишаємо лише значок (підпис — при наведенні)
  var EXT_PRIO = ['sea', 'm33', 'portovyk', 'sea-descent', 'ext-centre', 'ext-school', 'ext-hospital', 'ext-kinder', 'ext-pharmacy', 'ext-np', 'ext-bank', 'ext-ukrposhta', 'ext-magic'];
  var SHIFTS = [[0, 0], [0, -26], [0.18, 0], [-0.18, 0], [0, -50], [0.36, 0], [-0.36, 0], [0.2, -30], [-0.2, -30]];
  function declutter(list, vpEl) {
    var vr = vpEl.getBoundingClientRect(), obst = [], ext = [];
    $$('.gp__controls, .gp__legend, .gp-switch', root).forEach(function (c) {
      var r = c.getBoundingClientRect(); if (r.width) obst.push([r.left - vr.left, r.top - vr.top, r.right - vr.left, r.bottom - vr.top]);
    });
    list.forEach(function (p) {
      if (p.el.classList.contains('gp-pin--ext')) { ext.push(p); return; }
      if (getComputedStyle(p.el).visibility !== 'visible') return;
      var w = p.el.offsetWidth, h = p.el.offsetHeight; obst.push([p.x - w / 2, p.y - h / 2, p.x + w / 2, p.y + h / 2]);
    });
    ext.sort(function (a, b) { return EXT_PRIO.indexOf(a.el.getAttribute('data-gp-open')) - EXT_PRIO.indexOf(b.el.getAttribute('data-gp-open')); });
    ext.forEach(function (p) {
      var el = p.el;
      if (!el.classList.contains('is-collapsed')) { el._w = el.offsetWidth; el._h = el.offsetHeight; }
      var w = el._w || 120, h = el._h || 36, dx = 0, dy = 0, hit = true;
      for (var k = 0; k < SHIFTS.length && hit; k++) { // спершу пробуємо трохи зсунути підпис убік, і лише потім згортаємо до значка
        dx = SHIFTS[k][0] * w; dy = SHIFTS[k][1];
        var r = [p.x + dx - w / 2 - 3, p.y + dy - h / 2 - 3, p.x + dx + w / 2 + 3, p.y + dy + h / 2 + 3];
        hit = r[0] < 0 || r[1] < 0 || r[2] > vr.width || r[3] > vr.height || obst.some(function (q) { return r[0] < q[2] && r[2] > q[0] && r[1] < q[3] && r[3] > q[1]; });
      }
      if (hit) dx = dy = 0;
      if (el.classList.contains('is-collapsed') !== hit) el.classList.toggle('is-collapsed', hit);
      if (dx || dy) el.style.transform = 'translate3d(' + (p.x + dx).toFixed(1) + 'px,' + (p.y + dy).toFixed(1) + 'px,0) translate(-50%,-50%)';
      var cw = hit ? 52 : w, ch = hit ? 36 : h; obst.push([p.x + dx - cw / 2, p.y + dy - ch / 2, p.x + dx + cw / 2, p.y + dy + ch / 2]);
    });
  }
  function paint() {
    canvas.style.transform = moving
      ? 'translate3d(' + tx.toFixed(2) + 'px,' + ty.toFixed(2) + 'px,0) scale(' + s.toFixed(4) + ')'
      : 'translate(' + tx.toFixed(2) + 'px,' + ty.toFixed(2) + 'px) scale(' + s.toFixed(4) + ')';
    var vis = [];
    for (var i = 0; i < pins.length; i++) {
      var x = tx + pinPos[i][0] * s, y = ty + pinPos[i][1] * s;
      pins[i].style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) translate(-50%,-50%)';
      if (!pins[i].classList.contains('is-dim')) vis.push({ el: pins[i], x: x, y: y });
    }
    // мітки інфраструктури — на великих екранах завжди, на телефоні після наближення або у фільтрі
    root.classList.toggle('is-detail', !isPhone.matches || s > minS * 1.35 || filter === 'infra');
    declutter(vis, vp);
    zoomIn.disabled = s >= MAX - 1e-3;
    zoomOut.disabled = s <= minS + 1e-3;
    upgrade();
  }
  function set(v, animate) {
    v = clampView(v);
    if (tween) { cancelAnimationFrame(tween.raf); tween = null; }
    touch();
    if (!animate || reduceMotion) { s = v.s; tx = v.tx; ty = v.ty; paint(); return; }
    var from = { s: s, tx: tx, ty: ty }, t0 = performance.now(), D = 650;
    tween = {};
    (function step(now) {
      var k = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - k, 3);
      s = from.s + (v.s - from.s) * e; tx = from.tx + (v.tx - from.tx) * e; ty = from.ty + (v.ty - from.ty) * e;
      paint();
      touch();
      if (k < 1) tween.raf = requestAnimationFrame(step); else tween = null;
    })(t0);
  }
  function zoomAt(ns, cx, cy, animate) {
    ns = Math.max(minS, Math.min(MAX, ns));
    set({ s: ns, tx: cx - (cx - tx) * ns / s, ty: cy - (cy - ty) * ns / s }, animate);
  }
  function overview(animate) { minS = coverScale(); set({ s: minS, tx: (vw() - W * minS) / 2, ty: (vh() - H * minS) / 2 }, animate); }
  function startView() {
    minS = coverScale();
    // телефон: фото ширше за екран — стартуємо з будинків Eco і котеджів
    if (isCompact.matches) set({ s: minS, tx: vw() / 2 - 400 * minS, ty: (vh() - H * minS) / 2 }, false);
    else overview(false);
  }
  function showHint() {
    hint.classList.add('is-visible');
    clearTimeout(hintTimer);
    hintTimer = setTimeout(function () { hint.classList.remove('is-visible'); }, 2200);
  }
  function local(e) { var r = vp.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }

  // ---- кнопки ----
  zoomIn.addEventListener('click', function () { zoomAt(s * 1.5, (vw() - cardSpace()) / 2, vh() / 2, true); });
  zoomOut.addEventListener('click', function () { zoomAt(s / 1.5, (vw() - cardSpace()) / 2, vh() / 2, true); });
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
  vp.addEventListener('pointerdown', function (e) {
    if (e.button !== 0) return;
    ptrs[e.pointerId] = local(e);
    moved = 0;
    if (pts().length === 2) {
      var a = pts()[0], b = pts()[1];
      pinch = { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, s: s };
    }
    last = local(e);
    if (tween) { cancelAnimationFrame(tween.raf); tween = null; }
  });
  vp.addEventListener('pointermove', function (e) {
    if (!ptrs[e.pointerId]) return;
    var p = local(e);
    ptrs[e.pointerId] = p;
    var list = pts();
    if (list.length === 2 && pinch) {
      var a = list[0], b = list[1];
      zoomAt(pinch.s * Math.hypot(a.x - b.x, a.y - b.y) / pinch.d, (a.x + b.x) / 2, (a.y + b.y) / 2, false);
      moved += 10;
      return;
    }
    if (list.length !== 1 || !last) return;
    var dx = p.x - last.x, dy = p.y - last.y;
    if (e.pointerType === 'touch') dy = 0; // одним пальцем — лише вбік, вертикальний свайп гортає сторінку
    moved += Math.abs(dx) + Math.abs(dy);
    if (moved > 4) {
      if (!vp.classList.contains('is-grabbing')) { vp.classList.add('is-grabbing'); try { vp.setPointerCapture(e.pointerId); } catch (err) { /* noop */ } }
      set({ s: s, tx: tx + dx, ty: ty + dy }, false);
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
  vp.addEventListener('click', function (e) { if (moved > 6) { e.stopPropagation(); e.preventDefault(); } }, true); // після перетягування — не клік
  // Ctrl/⌘ + колесо масштабує карту, де б не був курсор (фото, мітка, кнопки); без Ctrl — гортає сторінку
  root.addEventListener('wheel', function (e) {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      var p = local(e);
      zoomAt(s * Math.exp(-e.deltaY * 0.0022), p.x, p.y, false);
    } else if (vp.contains(e.target)) showHint();
  }, { passive: false });
  vp.addEventListener('dblclick', function (e) { if (e.target.closest('.gp-pin')) return; var p = local(e); zoomAt(s * 1.8, p.x, p.y, true); });
  vp.addEventListener('touchstart', function (e) { if (e.touches.length === 1 && s <= minS * 1.05) showHint(); }, { passive: true });
  vp.addEventListener('keydown', function (e) {
    var step = 80;
    if (e.target.closest('.gp-pin')) return;
    if (e.key === 'ArrowLeft') set({ s: s, tx: tx + step, ty: ty }, true);
    else if (e.key === 'ArrowRight') set({ s: s, tx: tx - step, ty: ty }, true);
    else if (e.key === 'ArrowUp') set({ s: s, tx: tx, ty: ty + step }, true);
    else if (e.key === 'ArrowDown') set({ s: s, tx: tx, ty: ty - step }, true);
    else if (e.key === '+' || e.key === '=') zoomAt(s * 1.4, vw() / 2, vh() / 2, true);
    else if (e.key === '-' || e.key === '_') zoomAt(s / 1.4, vw() / 2, vh() / 2, true);
    else if (e.key === '0') overview(true);
    else return;
    e.preventDefault();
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
  function flyTo(id, zoom) {
    var b = bbox(id);
    if (!b) return;
    var free = vw() - cardSpace(), ns = s;
    if (zoom) ns = Math.max(s, Math.min(MAX, 1.6, free * 0.45 / (b.x1 - b.x0), vh() * 0.5 / (b.y1 - b.y0)));
    var cx = (b.x0 + b.x1) / 2, cy = (b.y0 + b.y1) / 2;
    set({ s: ns, tx: free / 2 - cx * ns, ty: vh() / 2 - cy * ns }, true);
  }
  function ensureVisible(id) { // обʼєкт не має ховатися під карткою
    var b = bbox(id);
    if (!b) return;
    var x = tx + (b.x0 + b.x1) / 2 * s, y = ty + (b.y0 + b.y1) / 2 * s;
    if (x < 40 || x > vw() - cardSpace() - 40 || y < 40 || y > vh() - 40) flyTo(id, false);
  }
  function mark(id, cls, on) {
    zones.concat(pins).forEach(function (el) {
      if ((el.getAttribute('data-gp-id') || el.getAttribute('data-gp-open')) === id) el.classList.toggle(cls, on);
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
    if (!activeId) return null;
    mark(activeId, 'is-active', false);
    var id = activeId;
    activeId = null;
    card.hidden = true;
    set({ s: s, tx: tx, ty: ty }, true); // повертаємо фото з-під картки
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
      if (top < 0 || top > window.innerHeight * 0.5) root.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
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
      filter = b.getAttribute('data-gp-filter');
      filterBtns.forEach(function (x) { var on = x === b; x.classList.toggle('is-active', on); x.setAttribute('aria-pressed', String(on)); });
      function ok(el) { return filter === 'all' || (el.getAttribute('data-status') || '').split(' ').indexOf(filter) > -1; }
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
      paint();
    });
  });

  function ready() {
    startView();
    root.classList.add('is-ready');
    var hash = decodeURIComponent(location.hash.slice(1));
    if (hash && items.some(function (it) { return it.getAttribute('data-gp-obj') === hash; })) {
      setTimeout(function () { openCard(hash, { fly: true }); }, 250);
    }
  }
  if (photo.complete && photo.naturalWidth) ready(); else { photo.addEventListener('load', ready); photo.addEventListener('error', ready); }
  // розмір карти може змінитися не лише від вікна (шрифти, смуга прокрутки, повноекранний режим) — стежимо за самою картою
  var rw = vw(), rh = vh();
  function onResize() {
    if (vw() === rw && vh() === rh) return;
    rw = vw(); rh = vh();
    var wasFit = s <= minS + 1e-3;
    minS = coverScale();
    if (wasFit) overview(false); else set({ s: s, tx: tx, ty: ty }, false);
  }
  if (window.ResizeObserver) new ResizeObserver(onResize).observe(vp); else window.addEventListener('resize', onResize);
})();
