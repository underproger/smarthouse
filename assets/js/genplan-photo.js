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
  var activeId = null, filter = 'all', hintTimer, tween = null, isReady = false;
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
    if (!isReady) return; // спершу основне фото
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

  var cov = 0; // скільки карти знизу закриває шторка картки (телефон)
  function vw() { return vp.clientWidth; }
  function vh() { return vp.clientHeight; }
  function cardSpace() { return !card.hidden && !isPhone.matches ? card.offsetWidth + 32 : 0; }
  // звичайний масштаб: фото заповнює вікно карти
  function coverScale() { return Math.max(vw() / W, vh() / H); }
  // телефон і планшет на весь екран: у такий кадр влазить лише половина комплексу — дозволяємо зменшити так, щоб було видно всі будинки, від №31 до №45 (смуги вгорі й унизу закриває розмита підкладка)
  var ALL = { x0: 450, x1: 1660 }, base = 0.1;
  function minScale() { base = coverScale(); return Math.min(base, vw() / (ALL.x1 - ALL.x0)); }
  function clampView(v) {
    v.s = Math.max(minS, Math.min(MAX, v.s));
    var cw = W * v.s, ch = H * v.s, a = vw() - cardSpace();
    // відкрита картка звужує видиму область — фото можна зсунути з-під неї
    v.tx = cw <= a ? (a - cw) / 2 : Math.min(0, Math.max(a - cw, v.tx));
    var b = vh() - cov;
    v.ty = ch <= b ? (b - ch) / 2 : Math.min(0, Math.max(b - ch, v.ty));
    return v;
  }
  // Під час руху — окремий шар (translate3d + will-change), плавно; через 200 мс після зупинки — звичайний 2D-transform без will-change:
  // браузер перемальовує фото в поточному масштабі з найдетальнішої версії, без розмиття від розтягнутого шару.
  var moving = false, idleTimer;
  var whole = false, sifted = false, keep = null; // sifted — вигляд підібрав фільтр; whole — на карті зараз увесь план; keep — вигляд до повороту телефона: повернули назад — він той самий
  function settle() { moving = false; canvas.classList.remove('is-moving'); paint(); }
  function touch() {
    if (!moving) { moving = true; canvas.classList.add('is-moving'); }
    clearTimeout(idleTimer);
    idleTimer = setTimeout(settle, 200);
  }
  // мітки «Поруч із комплексом»: якщо підпис налазить на іншу мітку чи кнопки карти — лишаємо лише значок (підпис — при наведенні)
  var EXT_PRIO = ['sea', 'm33', 'portovyk', 'sea-descent', 'ext-centre', 'ext-school', 'ext-hospital', 'ext-kinder', 'ext-pharmacy', 'ext-np', 'ext-bank', 'ext-ukrposhta', 'ext-magic'];
  var SHIFTS = [[0, 0], [0, -26], [0.18, 0], [-0.18, 0], [0, -50], [0.36, 0], [-0.36, 0], [0.2, -30], [-0.2, -30]];
  var SMALL = [[0, 0], [0, 20], [0, -20], [30, 0], [-30, 0], [0, 38], [0, -38], [56, 0], [-56, 0], [40, 30], [-40, 30], [40, -30], [-40, -30], [0, 60], [0, -60], [70, 24], [-70, 24], [84, 0], [-84, 0], [84, 40], [-84, 40], [84, -40], [-84, -40], [0, 80], [0, -80], [60, 60], [-60, 60], [60, -60], [-60, -60], [112, 0], [-112, 0], [112, 40], [-112, 40], [112, -40], [-112, -40], [0, 104], [0, -104]];
  (function () { // якщо поруч усе зайнято (планшет), шукаємо далі — від ближчих місць до дальших
    var far = [], gx, gy; for (gx = -72; gx <= 72; gx += 9) for (gy = -72; gy <= 72; gy += 9) far.push([gx, gy]); for (gx = -168; gx <= 168; gx += 21) for (gy = -120; gy <= 120; gy += 20) far.push([gx, gy]);
    SMALL = SMALL.concat(far.sort(function (a, b) { return Math.hypot(a[0], a[1]) - Math.hypot(b[0], b[1]); }));
  })();
  // чи видно мітку — за станом карти, а не за CSS: під час появи значків (фільтр) обчислений стиль ще «hidden»
  function shown(el) { var c = el.classList, r = root.classList; return !c.contains('gp-pin--infra') || c.contains('is-active') || r.contains('is-detail') || r.contains('is-infra'); }
  // розміри міток і кнопок памʼятаємо чверть секунди: вимірювання сорока елементів у кожному кадрі змушувало браузер щоразу перераховувати розкладку
  function box(el) {
    var t = performance.now(), c = el.className;
    if (el._c !== c || !(t - el._t < 250)) { el._bw = el.offsetWidth; el._bh = el.offsetHeight; el._c = c; el._t = t; }
    return el;
  }
  var uiT = 0, uiR = [];
  function uiBoxes(vr) {
    if (performance.now() - uiT > 250) {
      uiR = []; uiT = performance.now();
      $$('.gp__controls, .gp__legend, .gp-switch', root).forEach(function (c) { var r = c.getBoundingClientRect(); if (r.width) uiR.push([r.left - vr.left, r.top - vr.top, r.right - vr.left, r.bottom - vr.top]); });
    }
    return uiR;
  }
  // мітку довелося відсунути від свого місця (поруч інші мітки чи кнопки карти) — тонка лінія з крапкою показує, чия вона. Лінії — окремий шар під мітками
  var leadSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), leadD = ['', ''], leadPaths = [0, 0, 0].map(function () { return leadSvg.appendChild(document.createElementNS(leadSvg.namespaceURI, 'path')); });
  leadSvg.setAttribute('class', 'gp__leads'); leadSvg.setAttribute('aria-hidden', 'true');
  (function (l) { l.insertBefore(leadSvg, l.firstChild); })($('.gp__pins', root));
  function lead(p) {
    var dx = p.x0 - p.x, dy = p.y0 - p.y, d = Math.hypot(dx, dy) || 1;
    var from = Math.min(p.w / 2 / (Math.abs(dx) / d + 1e-6), p.h / 2 / (Math.abs(dy) / d + 1e-6)), on = !p.gone && d - from > 5 && !p.alts && !p.el.classList.contains('gp-pin--far');
    p.el._lead = on ? d : 0;
    if (!on) return;
    leadD[0] += 'M' + p.x.toFixed(1) + ' ' + p.y.toFixed(1) + 'L' + p.x0.toFixed(1) + ' ' + p.y0.toFixed(1);
    leadD[1] += 'M' + (p.x0 - 3.5).toFixed(1) + ' ' + p.y0.toFixed(1) + 'a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0';
  }
  function drawLeads() {
    [leadD[0], leadD[0], leadD[1]].forEach(function (d, i) { if (leadPaths[i]._d !== d) { leadPaths[i]._d = d; leadPaths[i].setAttribute('d', d || 'M0 0'); } });
    leadD = ['', ''];
  }
  var glideRaf = 0; function glideOn() { if (!glideRaf) glideRaf = requestAnimationFrame(function () { glideRaf = 0; paint(); }); }
  // мітка пливе до нового місця, а не стрибає на нього; щойно з'явилася — одразу на місці
  function glide(el, dx, dy) {
    var c = el._at; if (!c || reduceMotion) return el._at = [dx, dy];
    var k = 0.25, ex = dx - c[0], ey = dy - c[1];
    if (Math.hypot(ex, ey) < 0.7) { c[0] = dx; c[1] = dy; } else { c[0] += ex * k; c[1] += ey * k; glideOn(); }
    return c;
  }
  var NEAR = []; for (var ox = -42; ox <= 42; ox += 6) for (var oy = -42; oy <= 42; oy += 6) NEAR.push([ox, oy, Math.hypot(ox, oy)]);
  NEAR.sort(function (a, b) { return a[2] - b[2]; });
  // значок закладу чи зони стоїть на своєму місці або на найближчому вільному поруч (лінію до місця малює lead). Вільного немає — зʼявиться після наближення: далеко від свого місця він показував би чуже
  function near(p, put, obst, ui, vr) {
    var el = p.el, best = null, old = el._o, k; box(el); p.w = el._bw; p.h = el._bh; p.x0 = p.x; p.y0 = p.y;
    function free(o) {
      var x = p.x0 + o[0], y = p.y0 + o[1], hw = p.w / 2 + 2, hh = p.h / 2 + 2;
      if (x < hw || x > vr.width - hw || y < hh || y > vr.height - hh) return false;
      for (var i = 0; i < ui; i++) { var q = obst[i]; if (x - hw < q[2] && x + hw > q[0] && y - hh < q[3] && y + hh > q[1]) return false; }
      return !put.some(function (q) { return Math.pow(Math.abs(q.x - x) * 2 / (q.w + p.w + 2), 2.6) + Math.pow(Math.abs(q.y - y) * 2 / (q.h + p.h + 2), 2.6) < 1; });
    }
    if (p.x >= 0 && p.x <= vr.width && p.y >= 0 && p.y <= vr.height) for (k = 0; k < NEAR.length && NEAR[k][2] <= p.h * 1.2; k++) if (free(NEAR[k])) { best = NEAR[k]; break; }
    if (best && old && old !== best && old[2] < best[2] + 9 && free(old)) best = old; // під час повороту значок не стрибає між рівноцінними місцями
    var now = performance.now(); // місце то є, то немає (карту крутять): схований значок повертаємо, лише коли воно вільне хоча б чверть секунди
    if (!best) el._hid = now; else if (el._hid && now - el._hid < 250) { best = null; glideOn(); }
    el._o = best; p.gone = !best;
    if (el.classList.contains('is-off') !== p.gone) el.classList.toggle('is-off', p.gone);
    if (p.gone) { el._at = null; return; }
    var c = glide(el, best[0], best[1]);
    p.x = p.x0 + c[0]; p.y = p.y0 + c[1];
    if (c[0] || c[1]) el.style.transform = 'translate3d(' + p.x.toFixed(1) + 'px,' + p.y.toFixed(1) + 'px,0) translate(-50%,-50%)';
    lead(p);
    p.x = p.x0 + best[0]; p.y = p.y0 + best[1]; put.push(p); // сусідів розставляємо від остаточного місця
  }
  function declutter(list, vpEl) {
    var vr = vpEl.getBoundingClientRect(), obst = uiBoxes(vr).slice(), ext = [];
    var ui = obst.length;
    // номери, що налізли один на одного (31 і 37 здалеку), розсуваємо; значки закладів і зон (fs) стають потім — на вільні місця поруч зі своїми
    var hs = [], fs = [];
    list.forEach(function (p) { var c = p.el.classList; if (!c.contains('gp-pin--ext') && !c.contains('is-active') && shown(p.el)) (c.contains('gp-pin--infra') ? fs : hs).push(p); });
    hs.forEach(function (p) { box(p.el); p.h = p.el._bh; p.w = p.el._bw; p.x0 = p.x; p.y0 = p.y; });
    // мітка під кнопками, перемикачем чи легендою: трохи зсуваємо, щоб було видно; якщо сам будинок під кнопками — ховаємо
    function clear(p, lim) {
      for (var k = 0, ok = true; k < ui; k++) {
        var q = obst[k], hw = p.w / 2 + 3, hh = p.h / 2 + 3;
        if (p.x + hw <= q[0] || p.x - hw >= q[2] || p.y + hh <= q[1] || p.y - hh >= q[3]) continue;
        var c = [[q[0] - hw, p.y], [q[2] + hw, p.y], [p.x, q[1] - hh], [p.x, q[3] + hh]].filter(function (m) {
          return Math.hypot(m[0] - p.x0, m[1] - p.y0) <= lim && m[0] >= hw && m[0] <= vr.width - hw && m[1] >= hh && m[1] <= vr.height - hh;
        }).sort(function (a, b) { return Math.hypot(a[0] - p.x, a[1] - p.y) - Math.hypot(b[0] - p.x, b[1] - p.y); })[0];
        if (c) { p.x = c[0]; p.y = c[1]; p.mv = 1; } else ok = false;
      }
      return ok;
    }
    var act = list.filter(function (p) { return p.el.classList.contains('is-active') && !p.el.classList.contains('gp-pin--ext'); })[0], aw = 0, ah = 0;
    if (act) {
      act.el.classList.remove('is-off');
      act.el._c = 0; box(act.el); aw = act.el._bw / 2; ah = act.el._bh / 2; // підпис саме розгортається — міряємо щоразу
      act.w = aw * 2; act.h = ah * 2; act.x0 = act.x; act.y0 = act.y;
      var free = vr.width - (card.hidden || isPhone.matches ? 0 : card.offsetWidth + 16); // без частини під карткою
      if (act.x > 0 && act.x < free) { // №45 біля краю карти: підпис зсуваємо, щоб він був видний увесь
        act.x = Math.max(aw + 4, Math.min(free - aw - 4, act.x)); clear(act, 130);
        if (act.x !== act.x0 || act.y !== act.y0) act.el.style.transform = 'translate3d(' + act.x.toFixed(1) + 'px,' + act.y.toFixed(1) + 'px,0) translate(-50%,-50%)';
      }
    }
    for (var it = 0, more = true; it < 40 && more; it++) { more = false; hs.forEach(function (a, i) {
      for (var j = i + 1; j < hs.length; j++) { // d — відстань у частках розміру самих міток (показник 2,6 — овал із заокругленими кутами): менше 1 — налазять
        var b = hs[j], gx = b.x - a.x, gy = b.y - a.y, d = Math.pow(Math.pow(Math.abs(gx) * 2 / (a.w + b.w), 2.6) + Math.pow(Math.abs(gy) * 2 / (a.h + b.h), 2.6), 1 / 2.6) || 0.1, need = 1.03 - d; if (need <= 0.02) continue;
        gx *= need / d / 2; gy *= need / d / 2; a.x -= gx; a.y -= gy; b.x += gx; b.y += gy; a.mv = b.mv = 1; more = true;
      }
    });
      if (act) hs.forEach(function (p) { // підпис вибраного обʼєкта широкий — сусідні значки відсуваємо вгору або вниз, щоб він їх не закривав
        var dy = p.y - act.y, lim = ah + p.h / 2 + 2;
        if (Math.abs(p.x - act.x) < aw + p.w / 2 - 1 && Math.abs(dy) < lim - 1) { p.y = act.y + (dy < 0 ? -1 : 1) * lim; p.mv = 1; more = true; }
      });
      hs.forEach(function (p) { var x = p.x, y = p.y; p.gone = !clear(p, 28); if (Math.abs(p.x - x) + Math.abs(p.y - y) > 0.5) more = true; });
    }
    hs.forEach(function (p) { if (p.el.classList.contains('is-off') !== p.gone) p.el.classList.toggle('is-off', p.gone); });
    hs.forEach(function (p) { if (p.mv) p.el.style.transform = 'translate3d(' + p.x.toFixed(1) + 'px,' + p.y.toFixed(1) + 'px,0) translate(-50%,-50%)'; });
    hs.forEach(lead); if (act) lead(act);
    var put = hs.filter(function (p) { return !p.gone; }).concat(act || []);
    fs.forEach(function (p) { near(p, put, obst, ui, vr); });
    list.forEach(function (p) {
      if (p.el.classList.contains('gp-pin--ext')) { ext.push(p); return; }
      if (!shown(p.el) || p.gone) return;
      box(p.el); var w = p.el._bw, h = p.el._bh; obst.push([p.x - w / 2, p.y - h / 2, p.x + w / 2, p.y + h / 2]);
    });
    var act2 = function (p) { return p.el.classList.contains('is-active') ? 0 : 1; };
    ext.sort(function (a, b) { return act2(a) - act2(b) || EXT_PRIO.indexOf(a.el.getAttribute('data-gp-open')) - EXT_PRIO.indexOf(b.el.getAttribute('data-gp-open')); });
    ext.forEach(function (p) {
      var el = p.el;
      if (!act2(p)) { // вибране місце: підпис завжди видно цілим — у межах карти й не під кнопками
        el.classList.remove('is-off', 'is-collapsed');
        box(el); var aw2 = el._bw / 2 + 6, ah2 = el._bh / 2 + 6, ax = Math.max(aw2, Math.min(vr.width - aw2, p.x)), ay = Math.max(ah2, Math.min(vr.height - ah2, p.y));
        obst.slice(0, ui).forEach(function (q) { if (ax - aw2 < q[2] && ax + aw2 > q[0] && ay - ah2 < q[3] && ay + ah2 > q[1]) { if (q[2] < vr.width / 2 && q[2] - q[0] < 80) ax = q[2] + aw2; else ay = q[1] < vr.height / 2 ? q[3] + ah2 : q[1] - ah2; } });
        el.style.transform = 'translate3d(' + ax.toFixed(1) + 'px,' + ay.toFixed(1) + 'px,0) translate(-50%,-50%)';
        p.x0 = p.x; p.y0 = p.y; p.gone = false; p.w = aw2 * 2 - 12; p.h = ah2 * 2 - 12; p.x = ax; p.y = ay; lead(p); p.x = p.x0; p.y = p.y0;
        obst.push([ax - aw2, ay - ah2, ax + aw2, ay + ah2]); return;
      }
      if (!p.alts && !el.classList.contains('gp-pin--far') && (p.x < 0 || p.x > vr.width || p.y < 0 || p.y > vr.height)) { el.classList.add('is-off'); el._at = null; return; } // саме місце за межами кадру
      if (!el.classList.contains('is-collapsed')) { box(el); el._w = el._bw; el._h = el._bh; }
      var w = el._w || 120, h = el._h || 36, dx = 0, dy = 0, hit = true;
      for (var k = 0; k < SHIFTS.length && hit; k++) { // спершу пробуємо трохи зсунути підпис убік, і лише потім згортаємо до значка
        dx = SHIFTS[k][0] * w; dy = SHIFTS[k][1];
        var r = [p.x + dx - w / 2 - 3, p.y + dy - h / 2 - 3, p.x + dx + w / 2 + 3, p.y + dy + h / 2 + 3];
        hit = r[0] < 0 || r[1] < 0 || r[2] > vr.width || r[3] > vr.height || obst.some(function (q) { return r[0] < q[2] && r[2] > q[0] && r[1] < q[3] && r[3] > q[1]; });
      }
      var gone = false, ch2 = el.querySelector('.gp-pin__dir') ? 33 : 20; // півширини згорнутого значка: зі стрілкою він ширший
      if (hit && p.alts) { // «Море»: якщо звичне місце не вміщується, шукаємо інше — але тільки над водою
        var fit = function (c, a, b) { return !(c[0] - a < 0 || c[1] - b < 0 || c[0] + a > vr.width || c[1] + b > vr.height || obst.some(function (o) { return c[0] - a < o[2] && c[0] + a > o[0] && c[1] - b < o[3] && c[1] + b > o[1]; })); };
        var alts = p.alts().sort(function (a, b) { return Math.hypot(a[0] - p.x, a[1] - p.y) - Math.hypot(b[0] - p.x, b[1] - p.y); });
        var c = alts.filter(function (q) { return fit(q, w / 2 + 3, h / 2 + 3); })[0]; hit = !c; c = c || alts.filter(function (q) { return fit(q, 22, 20); })[0];
        if (c) { dx = c[0] - p.x; dy = c[1] - p.y; } else gone = true;
      } else if (hit) { // лише значок: шукаємо вільне місце поруч. Немає вільного — ховаємо: чуже місце чи номер будинку значок не закриває, обʼєкт є у списку
        dx = dy = 0;
        var sm = function (sx, sy, n) { var q = [p.x + sx - ch2, p.y + sy - 18, p.x + sx + ch2, p.y + sy + 18]; return q[0] < 0 || q[1] < 0 || q[2] > vr.width || q[3] > vr.height || obst.slice(0, n).some(function (o) { return q[0] < o[2] && q[2] > o[0] && q[1] < o[3] && q[3] > o[1]; }); };
        var lim = el.classList.contains('gp-pin--far') ? 210 : 72, fr = SMALL.filter(function (t) { return Math.hypot(t[0], t[1]) <= lim && !sm(t[0], t[1], obst.length); })[0]; // «far» — стрілка напрямку до міста, решта — місця на самій карті
        if (fr) { dx = fr[0]; dy = fr[1]; } else gone = true;
      }
      el.classList.toggle('is-off', gone); if (gone) { el._at = null; return; }
      if (el.classList.contains('is-collapsed') !== hit) el.classList.toggle('is-collapsed', hit);
      var c2 = p.alts ? [dx, dy] : glide(el, dx, dy); // «Море» шукає місце на всій воді, а не поруч із точкою
      if (c2[0] || c2[1]) el.style.transform = 'translate3d(' + (p.x + c2[0]).toFixed(1) + 'px,' + (p.y + c2[1]).toFixed(1) + 'px,0) translate(-50%,-50%)';
      p.x0 = p.x; p.y0 = p.y; p.gone = false; p.w = hit ? 34 : w; p.h = hit ? 30 : h; p.x += c2[0]; p.y += c2[1]; lead(p); p.x = p.x0; p.y = p.y0;
      var cw = hit ? ch2 * 2 - 2 : w, ch = hit ? 34 : h; obst.push([p.x + dx - cw / 2, p.y + dy - ch / 2, p.x + dx + cw / 2, p.y + dy + ch / 2]);
    });
    drawLeads();
    return obst;
  }
  // місця для мітки «Море» — лише над водою (координати візуалізації 1672×941)
  var SEA = []; for (var sx = 60; sx <= 300; sx += 12) for (var sy = 20; sy <= 260; sy += 10) if (sx / 318 + sy / 280 < 0.94) SEA.push([sx, sy]);
  function seaSpots() { return SEA.map(function (q) { return [tx + q[0] * s, ty + q[1] * s]; }); }
  function paint() {
    canvas.style.transform = moving
      ? 'translate3d(' + tx.toFixed(2) + 'px,' + ty.toFixed(2) + 'px,0) scale(' + s.toFixed(4) + ')'
      : 'translate(' + tx.toFixed(2) + 'px,' + ty.toFixed(2) + 'px) scale(' + s.toFixed(4) + ')';
    if (!moving) canvas.style.setProperty('--s', s.toFixed(3)); // товщина контурів — після зупинки, щоб не перемальовувати карту щокадру
    var vis = [], far = s < base * 0.9 && filter !== 'infra';
    root.classList.toggle('is-far', far);
    root.classList.toggle('is-small', isPhone.matches && s < base * 0.9); // увесь комплекс на екрані телефона: і значки менші
    for (var i = 0; i < pins.length; i++) {
      var x = tx + pinPos[i][0] * s, y = ty + pinPos[i][1] * s;
      pins[i].style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) translate(-50%,-50%)';
      var c = pins[i].classList;
      if (!c.contains('is-dim') && (!far || !c.contains('gp-pin--far') || c.contains('is-active'))) vis.push({ el: pins[i], x: x, y: y, alts: pins[i].getAttribute('data-gp-open') === 'sea' ? seaSpots : null });
    }
    // мітки інфраструктури — після наближення або у фільтрі (як на 3D-моделі): на загальному вигляді вони закривали б номери будинків
    root.classList.toggle('is-detail', s > base * 1.35 || filter === 'infra');
    declutter(vis, vp);
    zoomIn.disabled = s >= MAX - 1e-3;
    zoomOut.disabled = s <= minS + 1e-3;
    upgrade();
  }
  function set(v, animate) {
    whole = sifted = false; keep = null;
    v = clampView(v);
    if (tween) { cancelAnimationFrame(tween.raf); tween = null; }
    touch();
    if (!animate || reduceMotion) { s = v.s; tx = v.tx; ty = v.ty; paint(); return; }
    var from = { s: s, tx: tx, ty: ty }, t0 = performance.now(), D = 650;
    tween = { to: v };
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
  // кнопки й клавіші: швидкі натискання складаються — рахуємо від кінцевого положення поточної анімації, а не від проміжного
  function goal() { return tween && tween.to || { s: s, tx: tx, ty: ty }; }
  function zoomBy(k) {
    var g = goal(), cx = (vw() - cardSpace()) / 2, cy = (vh() - cov) / 2, ns = Math.max(minS, Math.min(MAX, g.s * k));
    var b = activeId && k > 1 && bbox(activeId), ax = b ? g.tx + (b.x0 + b.x1) / 2 * g.s : -1, ay = b ? g.ty + (b.y0 + b.y1) / 2 * g.s : -1;
    if (ax > 0 && ax < cx * 2 && ay > 0 && ay < cy * 2) { cx = ax; cy = ay; } // вибраний обʼєкт лишається на місці, а не виїжджає під картку
    set({ s: ns, tx: cx - (cx - g.tx) * ns / g.s, ty: cy - (cy - g.ty) * ns / g.s }, true);
  }
  function panBy(dx, dy) { var g = goal(); set({ s: g.s, tx: g.tx + dx, ty: g.ty + dy }, true); }
  function overview(animate) { minS = minScale(); set({ s: minS, tx: (vw() - cardSpace()) / 2 - (ALL.x0 + ALL.x1) / 2 * minS, ty: (vh() - H * minS) / 2 }, animate); whole = true; }
  function startView() {
    minS = minScale();
    // телефон: фото ширше за екран — стартуємо з будинків Eco й котеджів так, щоб ліворуч лишалося море (п. 4.3, 7.1)
    if (isCompact.matches) set({ s: base, tx: vw() / 2 - 440 * base, ty: (vh() - H * base) / 2 }, false);
    else overview(false);
  }
  function showHint() {
    hint.classList.add('is-visible');
    clearTimeout(hintTimer);
    hintTimer = setTimeout(function () { hint.classList.remove('is-visible'); }, 2200);
  }
  function local(e) { var r = vp.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }

  // ---- кнопки ----
  zoomIn.addEventListener('click', function () { zoomBy(1.5); });
  zoomOut.addEventListener('click', function () { zoomBy(1 / 1.5); });
  function showAll() { closeCard({ fit: true }); overview(true); } // «Показати весь генплан»: картка закриває частину карти, тому прибираємо і її
  $('[data-gp-zoom="fit"]', root).addEventListener('click', showAll);
  var noteTimer;
  function say(text) { // коротке повідомлення на місці підказки
    $('.gp__hint-note', hint).textContent = text; hint.classList.add('is-note', 'is-visible'); clearTimeout(noteTimer);
    noteTimer = setTimeout(function () { hint.classList.remove('is-visible'); setTimeout(function () { hint.classList.remove('is-note'); }, 300); }, 3500);
  }
  var fsBtn = $('[data-gp-fullscreen]', root);
  if (fsBtn && document.fullscreenEnabled && root.requestFullscreen) {
    fsBtn.hidden = false;
    fsBtn.addEventListener('click', function () {
      if (document.fullscreenElement) document.exitFullscreen(); else { var q = root.requestFullscreen(); if (q && q.catch) q.catch(function () { say('Браузер не дозволив відкрити карту на весь екран'); }); }
    });
    document.addEventListener('fullscreenchange', function () {
      fsBtn.setAttribute('aria-label', document.fullscreenElement ? 'Вийти з повноекранного режиму' : 'На весь екран');
      setTimeout(function () { overview(false); }, 60);
    });
  }

  // ---- перетягування і щипок ----
  var ptrs = {}, last = null, moved = 0, pinch = null;
  function pts() { return Object.keys(ptrs).map(function (k) { return ptrs[k]; }); }
  function grip() { // два пальці: запамʼятовуємо відстань і центр між ними. Склад пальців змінився — рахуємо заново, інакше карта стрибає
    var l = pts(), a = l[0], b = l[1];
    pinch = l.length === 2 ? { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, s: s, tx: tx, ty: ty, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 } : null;
  }
  vp.addEventListener('pointerdown', function (e) {
    if (e.button !== 0) return;
    ptrs[e.pointerId] = local(e);
    moved = 0;
    if (tween) { cancelAnimationFrame(tween.raf); tween = null; }
    grip();
    last = local(e);
  });
  vp.addEventListener('pointermove', function (e) {
    if (!ptrs[e.pointerId]) return;
    var p = local(e);
    ptrs[e.pointerId] = p;
    var list = pts();
    if (list.length === 2 && pinch) {
      // точка фото, що була між пальцями, лишається між ними: щипок масштабує, а рух двох пальців веде карту в будь-який бік
      var a = list[0], b = list[1], ns = Math.max(minS, Math.min(MAX, pinch.s * Math.hypot(a.x - b.x, a.y - b.y) / pinch.d)), q = ns / pinch.s;
      set({ s: ns, tx: (a.x + b.x) / 2 - (pinch.x - pinch.tx) * q, ty: (a.y + b.y) / 2 - (pinch.y - pinch.ty) * q }, false);
      moved += 10;
      return;
    }
    if (list.length !== 1 || !last) return;
    var dx = p.x - last.x, dy = p.y - last.y;
    if (e.pointerType === 'touch' && !document.fullscreenElement) dy = 0; // одним пальцем — лише вбік, вертикальний свайп гортає сторінку
    moved += Math.abs(dx) + Math.abs(dy);
    if (moved > 4) {
      if (!vp.classList.contains('is-grabbing')) { vp.classList.add('is-grabbing'); try { vp.setPointerCapture(e.pointerId); } catch (err) { /* noop */ } }
      set({ s: s, tx: tx + dx, ty: ty + dy }, false);
    }
    last = p;
  });
  function up(e) {
    if (!ptrs[e.pointerId]) return; // pointerup і lostpointercapture приходять парою
    delete ptrs[e.pointerId];
    grip();
    last = pts()[0] || null;
    if (!pts().length) vp.classList.remove('is-grabbing');
  }
  vp.addEventListener('touchmove', function (e) { if (e.touches.length > 1 && e.cancelable) e.preventDefault(); }, { passive: false }); // два пальці — жест карти, сторінка стоїть
  vp.addEventListener('pointerup', up);
  vp.addEventListener('pointercancel', up);
  vp.addEventListener('lostpointercapture', function (e) { if (e.target === vp) up(e); }); // захоплення, що перейшло від картинки до карти, — не кінець жесту
  vp.addEventListener('click', function (e) { if (moved > 6 && e.detail) { e.stopPropagation(); e.preventDefault(); } }, true); // після перетягування — не клік (detail 0 — це Enter чи пробіл з клавіатури)
  // Ctrl/⌘ + колесо масштабує карту, де б не був курсор (фото, мітка, кнопки); без Ctrl — гортає сторінку
  vp.addEventListener('transitionend', function (e) { if (e.propertyName === 'max-width') paint(); }); // підпис вибраної мітки розгорнувся — розставляємо сусідні вже за його справжньою шириною
  vp.addEventListener('scroll', function () { vp.scrollLeft = vp.scrollTop = 0; }); // старі браузери без overflow: clip прокручують вікно карти до мітки у фокусі
  // клавіатура: мітка у фокусі біля краю чи за краєм кадру — підсуваємо карту, щоб її було видно
  vp.addEventListener('focusin', function (e) {
    var p = e.target.closest('.gp-pin'); if (!p || !p.matches(':focus-visible')) return;
    var i = pins.indexOf(p), g = goal(), x = g.tx + pinPos[i][0] * g.s, y = g.ty + pinPos[i][1] * g.s, half = Math.min(vw() / 2 - 40, Math.max(p.offsetWidth / 2 + 16, 116)), r = vw() - cardSpace() - half, b = vh() - cov - 40;
    panBy(x < half + 40 ? half + 40 - x : x > r ? r - x : 0, y < 60 ? 60 - y : y > b ? b - y : 0);
  });
  root.addEventListener('wheel', function (e) {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      var p = local(e);
      zoomAt(s * Math.exp(-e.deltaY * 0.0022), p.x, p.y, false);
    } else if (vp.contains(e.target)) showHint();
  }, { passive: false });
  vp.addEventListener('dblclick', function (e) { if (e.target.closest('.gp-pin')) return; var p = local(e); zoomAt(s * 1.8, p.x, p.y, true); });
  var hints = 0; // на телефоні підказка зʼявляється лише кілька перших разів і не від дотику до міток
  vp.addEventListener('touchstart', function (e) { if (e.touches.length === 1 && s <= base * 1.05 && !e.target.closest('.gp-pin') && hints++ < 3) showHint(); }, { passive: true });
  vp.addEventListener('keydown', function (e) {
    var step = 80;
    if (e.target.closest('.gp-pin')) return;
    if (e.key === 'ArrowLeft') panBy(step, 0);
    else if (e.key === 'ArrowRight') panBy(-step, 0);
    else if (e.key === 'ArrowUp') panBy(0, step);
    else if (e.key === 'ArrowDown') panBy(0, -step);
    else if (e.key === '+' || e.key === '=') zoomBy(1.4);
    else if (e.key === '-' || e.key === '_') zoomBy(1 / 1.4);
    else if (e.key === '0') showAll();
    else return;
    e.preventDefault();
  });

  // адреса з якорем обʼєкта (genplan…#b45); кривий якір не має ламати карту
  function readHash() { try { return decodeURIComponent(location.hash.slice(1)); } catch (e) { return ''; } }

  // ---- обʼєкти ----
  var byMouse = false, byKey = false, opener = null; // хто відкрив картку (мітка чи пункт списку) — туди повертаємо фокус після закриття
  function bbox(id) {
    var b = null;
    zones.forEach(function (z) {
      if (z.getAttribute('data-gp-id') !== id) return;
      var r = z.getBBox();
      b = b ? { x0: Math.min(b.x0, r.x), y0: Math.min(b.y0, r.y), x1: Math.max(b.x1, r.x + r.width), y1: Math.max(b.y1, r.y + r.height) }
            : { x0: r.x, y0: r.y, x1: r.x + r.width, y1: r.y + r.height };
    });
    if (!b) pins.forEach(function (p, i) { // обʼєкт без контуру (салон краси, поштомат, школа…) — летимо до його мітки
      if (p.getAttribute('data-gp-open') === id) b = { x0: pinPos[i][0] - 60, y0: pinPos[i][1] - 60, x1: pinPos[i][0] + 60, y1: pinPos[i][1] + 60 };
    });
    return b;
  }
  function flyTo(id, zoom) {
    var b = bbox(id);
    if (!b) return;
    var free = vw() - cardSpace(), seen = vh() - cov, ns = s;
    if (zoom) ns = Math.max(s, Math.min(MAX, 1.6, free * 0.45 / (b.x1 - b.x0), seen * 0.5 / (b.y1 - b.y0)));
    var cx = (b.x0 + b.x1) / 2, cy = (b.y0 + b.y1) / 2;
    // біля правого краю фото: зсуваємо рівно настільки, щоб обʼєкт не ховався під карткою, — без порожнього поля за межами фото
    var x = free / 2 - cx * ns, cover = vw() - W * ns;
    if (x < cover) x = Math.max(x, Math.min(cover, free - 24 - Math.max(b.x1 * ns, cx * ns + halfPin(id))));
    set({ s: ns, tx: x, ty: seen / 2 - cy * ns }, true);
  }
  // фільтр: усе знайдене — в кадрі (на телефоні інакше можна побачити порожню карту)
  function fitTo(ids, quick) {
    var B = null, visible = 0;
    ids.forEach(function (id) {
      var b = bbox(id); if (!b) return;
      B = B ? { x0: Math.min(B.x0, b.x0), y0: Math.min(B.y0, b.y0), x1: Math.max(B.x1, b.x1), y1: Math.max(B.y1, b.y1) } : b;
      var x = tx + (b.x0 + b.x1) / 2 * s, y = ty + (b.y0 + b.y1) / 2 * s;
      if (x > 20 && x < vw() - cardSpace() - 20 && y > 20 && y < vh() - 20) visible++;
    });
    sifted = true;
    if (!B || visible === ids.length) return;
    var fit = Math.min((vw() - cardSpace()) * 0.86 / (B.x1 - B.x0), vh() * 0.6 / (B.y1 - B.y0));
    if (fit < minS && minS < base && B.x0 >= ALL.x0 - 10 && B.x1 <= ALL.x1 + 10) { overview(!quick); sifted = true; return; } // телефон: будинки в різних кінцях комплексу — показуємо його весь
    if (fit < minS && visible) return; // усі разом не вміщуються, а частину вже видно
    var ns = Math.max(minS, Math.min(MAX, 1.6, fit)), one = fit < minS ? bbox(ids[0]) : B;
    set({ s: ns, tx: (vw() - cardSpace()) / 2 - (one.x0 + one.x1) / 2 * ns, ty: vh() / 2 - (one.y0 + one.y1) / 2 * ns }, !quick);
    sifted = true;
  }
  function headH() { var hd = document.querySelector('.header'); return (hd ? hd.offsetHeight : 60) + 8; }
  function scrollPage(y) { if (Math.abs(y) > 1) window.scrollBy({ top: y, behavior: reduceMotion ? 'auto' : 'smooth' }); }
  // телефон: картка — шторка знизу. Сторінка підʼїжджає так, щоб над шторкою лишалася карта з вибраним обʼєктом;
  // повертає, скільки пікселів карти знизу шторка закриє. Компʼютер, планшет, телефон боком: картка праворуч на карті,
  // її верх із хрестиком не має лишатися під шапкою сайту чи за краєм екрана
  function dock() {
    if (document.fullscreenElement) return 0;
    var head = headH();
    if (!isPhone.matches) { var c = card.getBoundingClientRect().top; scrollPage(c < head ? c - head : Math.max(0, c + 72 - window.innerHeight)); return 0; }
    var r = vp.getBoundingClientRect(), sheet = window.innerHeight - 10 - card.offsetHeight, top = r.top;
    if (Math.min(r.bottom, sheet) - Math.max(top, head) < Math.min(r.height, sheet - head) - 4) {
      scrollPage(top - head);
      top = head;
    }
    return Math.max(0, Math.min(r.height - 90, top + r.height - sheet));
  }
  // половина ширини мітки з розгорнутим підписом: вибрана мітка має бути видна вся
  function halfPin(id) { var p = pins.filter(function (q) { return q.getAttribute('data-gp-open') === id; })[0], n = p && p.querySelector('.gp-pin__name'); return Math.max(40, n ? (44 + n.scrollWidth) / 2 + 8 : 0); }
  function ensureVisible(id) { // обʼєкт не має ховатися під карткою
    var b = bbox(id);
    if (!b) return;
    var x = tx + (b.x0 + b.x1) / 2 * s, y = ty + (b.y0 + b.y1) / 2 * s;
    var half = halfPin(id);
    if (x < half || x > vw() - cardSpace() - Math.max(half, cardSpace() ? 90 : 40) || y < 40 || y > vh() - cov - 40) flyTo(id, false);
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
    drop();
    if (item.classList.contains('is-dim')) setFilter('all'); // вибрали в списку обʼєкт, який приховав фільтр: показуємо всі, інакше картка відкрита, а на карті його не видно
    var from = document.activeElement;
    if (from && from.closest && from.closest('.gp-pin, .gp-obj__btn')) opener = from;
    byMouse = !!(opts && opts.mouse); byKey = !!(opts && opts.key);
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
    cov = dock();
    if (opts && opts.fly) flyTo(id, !pins.some(function (p) { return p.getAttribute('data-gp-open') === id && p.classList.contains('gp-pin--far'); })); else ensureVisible(id); // до міток-напрямків — без наближення
    setTimeout(paint, 340); // підпис мітки розгортається 0,3 с — після цього ще раз розставляємо сусідні
    if (opts && opts.focus) $('[data-gp-close]', card).focus({ preventScroll: true });
    if (history.replaceState) history.replaceState(null, '', '#' + id);
    linkViews();
  }
  // обʼєкт з адреси (genplan-photo.html#b45): картку відкриває таймер; якщо людина встигла вибрати щось сама — вже не відкриває
  var start = readHash(), first = 0;
  function known(h) { return !!h && items.some(function (it) { return it.getAttribute('data-gp-obj') === h; }); }
  function drop() { clearTimeout(first); start = ''; }
  // перемикач «3D-модель / Візуалізація» зберігає вибраний обʼєкт — і в новій вкладці, і з повідомлення, що фото не завантажилося
  function linkViews() { var id = activeId || known(start) && start; $$('.gp-switch__btn, .gp__state a', root).forEach(function (a) { a.hash = id ? '#' + id : ''; }); }
  function closeCard(e) {
    if (!activeId) return null;
    mark(activeId, 'is-active', false);
    var id = activeId;
    activeId = null;
    var inside = card.contains(document.activeElement) || document.activeElement === document.body;
    var fit = e && e.fit; // закрили кнопкою «Показати весь генплан»: людина лишається біля карти
    var back = fit ? $('[data-gp-zoom="fit"]', root) : opener || (isPhone.matches || byKey) && $('.gp-obj[data-gp-obj="' + id + '"] .gp-obj__btn'); // зчитувач екрана натискає кнопку без фокуса на ній — opener порожній
    opener = null;
    cov = 0;
    card.hidden = true;
    if (e && e.key === 'Escape' && byMouse && back === document.activeElement) back.blur(); // відкрили мишею, закрили Esc — підпис мітки не лишається розгорнутим поверх сусідніх
    else if (inside && back) back.focus({ preventScroll: fit || !byKey });
    linkViews();
    set({ s: s, tx: tx, ty: ty }, true); // повертаємо фото з-під картки
    setTimeout(paint, 340);
    if (history.replaceState) history.replaceState(null, '', location.pathname + location.search);
    return id;
  }
  $('[data-gp-close]', card).addEventListener('click', closeCard);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && activeId && !document.querySelector('dialog[open]')) closeCard(e); });
  root.addEventListener('click', function (e) {
    var z = e.target.closest('.gp-zone, .gp-pin');
    if (z) { openCard(z.getAttribute('data-gp-id') || z.getAttribute('data-gp-open'), { mouse: e.detail > 0 }); return; }
    if (e.target.closest('.gp__viewport') && activeId && !isPhone.matches) closeCard(); // клік по порожньому місцю
  });
  items.forEach(function (it) {
    var id = it.getAttribute('data-gp-obj');
    $('.gp-obj__btn', it).addEventListener('click', function (e) {
      var key = e.detail === 0; // Enter чи пробіл: сторінка гортається до карти, тож і фокус має піти в картку
      openCard(id, { fly: true, focus: isPhone.matches || key, key: key });
      var r = root.getBoundingClientRect(), head = headH(), free = window.innerHeight - head; // карта — посередині екрана, а якщо вища за нього, то від верху, де хрестик картки
      if (!isPhone.matches && !document.fullscreenElement && (r.top < head || r.top > window.innerHeight * 0.5)) scrollPage(r.top - head - Math.max(0, (free - r.height) / 2));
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
  function setFilter(f) {
      filter = f; drop(); linkViews();
      filterBtns.forEach(function (x) { var on = x.getAttribute('data-gp-filter') === f; x.classList.toggle('is-active', on); x.setAttribute('aria-pressed', String(on)); });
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
      if (!activeId) fitFilter();
  }
  function lost() { // фільтр увімкнено, а жодного знайденого обʼєкта не видно
    if (filter === 'all') return false;
    return !items.some(function (it) {
      var b = !it.classList.contains('is-dim') && bbox(it.getAttribute('data-gp-obj')); if (!b) return false;
      var x = tx + (b.x0 + b.x1) / 2 * s, y = ty + (b.y0 + b.y1) / 2 * s; return x > 0 && x < vw() && y > 0 && y < vh();
    });
  }
  function fitFilter(quick) {
    if (filter === 'all') return;
    if (filter === 'infra') { if (lost()) { overview(!quick); sifted = true; } return; } // наблизили край, де значків немає: показуємо весь комплекс, а не порожнє місце
    fitTo(items.filter(function (it) { return !it.classList.contains('is-dim'); }).map(function (it) { return it.getAttribute('data-gp-obj'); }), quick);
  }
  filterBtns.forEach(function (b) { b.addEventListener('click', function () { setFilter(b.getAttribute('data-gp-filter')); }); });

  linkViews();
  if (known(start)) first = setTimeout(function () { openCard(start, { fly: true }); }, 250);
  // якір змінили на відкритій сторінці (посилання, адресний рядок)
  window.addEventListener('hashchange', function () { var h = readHash(); if (known(h)) openCard(h, { fly: true }); else if (!h) { drop(); linkViews(); closeCard(); } });

  // список, картки й фільтр працюють одразу; карта підхоплює вибране, щойно завантажиться фото. До того мітки не потрапляють у фокус клавіатури
  var tries = 0, again = 0, src0 = photo.getAttribute('src'), layer = $('.gp__pins', root);
  function ready() {
    if (isReady || !photo.naturalWidth) return; // детальніші версії фото теж дають подію load — вигляд скидати не можна
    isReady = true;
    clearTimeout(again);
    root.classList.remove('is-fail');
    startView();
    root.classList.add('is-ready');
    layer.inert = false;
    if (activeId) flyTo(activeId, true); else fitFilter();
  }
  function reload() { if (isReady) return; root.classList.remove('is-fail'); photo.src = src0 + (src0.indexOf('?') > -1 ? '&' : '?') + 'r=' + (++tries); }
  function fail() { if (isReady) return; if (tries < 2) again = setTimeout(reload, 1500); else root.classList.add('is-fail'); }
  window.gpLive = true; // кнопка «Спробувати ще раз» тепер працює без перезавантаження сторінки
  $$('[data-gp-retry]', root).forEach(function (r) { r.onclick = null; r.addEventListener('click', reload); });
  photo.addEventListener('load', ready); photo.addEventListener('error', fail);
  if (photo.complete) { if (photo.naturalWidth) ready(); else fail(); }
  // розмір карти може змінитися не лише від вікна (шрифти, смуга прокрутки, повноекранний режим) — стежимо за самою картою
  var rw = vw(), rh = vh(), turnTimer;
  function onResize() {
    if (vw() === rw && vh() === rh) return;
    var wasBase = Math.abs(s - base) < 1e-3, k = keep || { sifted: sifted, whole: whole || s <= minS + 1e-3 && !wasBase, base: wasBase, s: s, cx: (rw / 2 - tx) / s, cy: (rh / 2 - ty) / s };
    rw = vw(); rh = vh();
    minS = minScale();
    var ns = k.base ? base : k.s;
    if (k.whole) overview(false); else set({ s: ns, tx: rw / 2 - k.cx * ns, ty: rh / 2 - k.cy * ns }, false);
    if (!activeId && (k.sifted || lost())) fitFilter(true); // фільтр «Будуються» і поворот телефона: знайдені будинки лишаються в кадрі
    keep = k;
    clearTimeout(turnTimer);
    turnTimer = setTimeout(function () { if (activeId) { cov = dock(); ensureVisible(activeId); } }, 250); // повернули телефон з відкритою карткою — вибраний обʼєкт лишається на видному місці
  }
  if (window.ResizeObserver) new ResizeObserver(onResize).observe(vp); else window.addEventListener('resize', onResize);
})();
