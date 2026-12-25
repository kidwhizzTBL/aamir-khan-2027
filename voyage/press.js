/* The newsstand: each article is a magazine cover. Left and right move along the row. Up and down always scroll the page. */
(function () {
  'use strict';
  var $ = function (i) { return document.getElementById(i); }, sec = $('writing'), stage = $('stand'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches; if (!sec || !stage) return;
  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  /* ground, ink, three colours */
  var PAL = [['#5b4be0', '#fff3df', '#ffb454', '#97a2ff', '#2a1f7a'], ['#ffb454', '#1b1650', '#ff7d5c', '#5b4be0', '#fff3df'], ['#1f2a80', '#fdf0dc', '#ffb454', '#7f8cf0', '#f59ac8'], ['#ff8d6b', '#1b1650', '#ffd9a0', '#5b3fb8', '#fdf0dc'], ['#a9b4ff', '#17195a', '#fdf0dc', '#4b3fc4', '#ff8d6b'], ['#fdf0dc', '#1a1f5c', '#ff8a5c', '#6a5cff', '#ffb454'], ['#f3a6cf', '#2a1650', '#6a4be0', '#fdf0dc', '#ffb454']];
  /* one kind of picture for each topic; the seed changes it for each article */
  function C(x, y, r, f, o) { return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r.toFixed(1) + '" ' + (o || '') + ' fill="' + f + '"/>'; }
  function P(d, f) { return '<path d="' + d + '" fill="' + f + '"/>'; }
  var ART = {
    'Agents and workflow': function (p, r) {
      var x = 90 + r() * 120, y = 150 + r() * 40, s = '', rs = [52, 88, 126, 168], i, j; rs.forEach(function (R, k) { s += C(x, y, R, 'none', 'stroke="' + p[1] + '" stroke-opacity="' + (.75 - k * .13) + '" stroke-width="2"'); });
      s += C(x, y, 32, p[2]); for (i = 0; i < 4; i++) { var n = 1 + i % 3 + (r() > .5 ? 1 : 0), a = r() * 6.28; for (j = 0; j < n; j++) { var b = a + j / n * 6.28 + r() * .5, X = x + Math.cos(b) * rs[i], Y = y + Math.sin(b) * rs[i]; if (!i) s += '<path d="M' + x + ' ' + y + 'L' + X + ' ' + Y + '" stroke="' + p[2] + '" stroke-width="5"/>'; s += C(X, Y, 8 + r() * 13, p[2 + (i + j) % 3]); } } return s;
    },
    'AI that pays': function (p, r) {
      var n = 6 + Math.floor(r() * 3), w = 300 / n, s = C(62 + r() * 40, 116 + r() * 14, 34 + r() * 16, p[2]), i; for (i = 0; i < n; i++) { var h = 34 + (i + .6) / n * 175; s += '<rect x="' + (i * w) + '" y="' + (260 - h) + '" width="' + (w + 1) + '" height="' + h + '" fill="' + p[3] + '"/>' + P('M' + i * w + ' ' + (260 - h) + 'h' + w + 'v' + h + 'z', p[4]); } return s;
    },
    'SAP and ERP': function (p, r) {
      var s = '', a = 38, h = 22, i, j, k, H = []; for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) H.push([i, j, 1 + Math.floor(r() * 3.4)]);
      H.forEach(function (c) { for (k = 0; k < c[2]; k++) { var x = 150 + (c[0] - c[1]) * a, y = 118 + (c[0] + c[1]) * h - k * 34; s += P('M' + x + ' ' + (y - h) + 'l' + a + ' ' + h + 'l-' + a + ' ' + h + 'l-' + a + ' -' + h + 'z', k === c[2] - 1 ? p[2] : p[3]) + P('M' + (x - a) + ' ' + y + 'l' + a + ' ' + h + 'v34l-' + a + ' -' + h + 'z', p[3]) + P('M' + (x + a) + ' ' + y + 'l-' + a + ' ' + h + 'v34l' + a + ' -' + h + 'z', p[4]); } }); return s;
    },
    'Retail and customers': function (p, r) {
      var n = 3 + Math.floor(r() * 2), w = 300 / n, s = '', i, k; for (i = 0; i < n; i++) { var top = 60 + r() * 80, c = [2, 3, 4].sort(function () { return r() - .5; }); for (k = 0; k < 3; k++) { var R = w / 2 - 3 - k * w * .13, cx = i * w + w / 2, y = top + R + k * w * .13; s += P('M' + (cx - R) + ' 260V' + y + 'a' + R + ' ' + R + ' 0 0 1 ' + 2 * R + ' 0V260z', p[c[k]]); } } return s;
    },
    'Suppliers and markets': function (p, r) {
      var n = 7, w = 300 / n, s = '', i, a = r() * 6; for (i = 0; i < n; i++) { var h = 55 + (Math.sin(i * .9 + a) + 1) * 62 + r() * 30, y = 260 - h, R = w / 2 - 3, x = i * w + 3; s += P('M' + x + ' 270V' + (y + R) + 'a' + R + ' ' + R + ' 0 0 1 ' + 2 * R + ' 0V270z', p[2 + (i + Math.floor(a)) % 3]) + C(x + R, y - 14, R * .62, p[2 + (i + 1 + Math.floor(a)) % 3]); } return s;
    },
    'Build notes': function (p, r) {
      var s = '', q = 50, i, j; for (j = 0; j < 6; j++) for (i = 0; i < 6; i++) { if (r() < .14 + (j ? 0 : .4)) continue; var x = i * q, y = 10 + j * q - 40, t = Math.floor(r() * 4), f = p[2 + Math.floor(r() * 3)]; s += r() < .2 ? C(x + q / 2, y + q / 2, q * .32, f) : P(['M' + x + ' ' + y + 'h' + q + 'a' + q + ' ' + q + ' 0 0 1 -' + q + ' ' + q + 'z', 'M' + (x + q) + ' ' + y + 'v' + q + 'a' + q + ' ' + q + ' 0 0 1 -' + q + ' -' + q + 'z', 'M' + (x + q) + ' ' + (y + q) + 'h-' + q + 'a' + q + ' ' + q + ' 0 0 1 ' + q + ' -' + q + 'z', 'M' + x + ' ' + (y + q) + 'v-' + q + 'a' + q + ' ' + q + ' 0 0 1 ' + q + ' ' + q + 'z'][t], f); } return s;
    },
    'People and stories': function (p, r) {
      var x = 95 + r() * 90, s = C(x, 118, 42 + r() * 12, p[2]) + C(x + 76, 138, 24 + r() * 9, p[4]), k; for (k = 0; k < 3; k++) { var y = 150 + k * 36, a = 16 + r() * 26, o = r() > .5 ? 1 : -1; s += P('M0 ' + (y + a * o) + 'C90 ' + (y - a * o) + ' 190 ' + (y + a * 1.5 * o) + ' 300 ' + (y - a * o) + 'V270H0z', [p[3], p[4], p[1]][k]); } return s;
    }
  };
  function seed(s) { var h = 2166136261, i; for (i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return function () { h = Math.imul(h ^ h >>> 15, 2246822507) + 0x6D2B79F5 | 0; return ((h ^ h >>> 13) >>> 0) / 4294967296; }; }

  var last = {}, prev = -1, items = [].slice.call($('arts').children).map(function (li) {
    var a = li.querySelector('a'), t = a.textContent, g = li.dataset.g, r = seed(t), c = Math.floor(r() * 7); while (c === prev || c === last[g]) c = (c + 1) % 7; prev = last[g] = c;
    return { li: li, t: t, g: g, url: a.href, c: c, r: r, el: null, x: null, o: 0, slot: 0 };
  });
  var view = items.slice(), pos = 0, tgt = 0, vel = 0, topic = '', q = $('q'), chips = [].slice.call(document.querySelectorAll('#topics button')), on = false, raf = 0, then = 0, W = 0, cw = 0, now = -1, dealt = false, read = $('mread'), drag = null, moved = 0;
  sec.classList.add('live'); $('alltitles').open = false;

  function make(m) {
    var p = PAL[m.c], d = document.createElement('div'), n = m.t.length, f = n < 22 ? 13.2 : n < 40 ? 11 : n < 62 ? 9.3 : n < 85 ? 8 : 7; d.className = 'mag'; d.style.cssText = '--g:' + p[0] + ';--i:' + p[1] + ';--f:' + f;
    d.innerHTML = '<div class="page"><b></b><span>Read it on LinkedIn</span></div><div class="leaf"><small></small><strong></strong><svg viewBox="0 0 300 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' + ART[m.g](p, m.r) + '</svg></div>';
    d.querySelector('b').textContent = m.g; d.querySelector('small').textContent = m.g; d.querySelector('strong').textContent = m.t; stage.appendChild(d); m.el = d; d.__m = m;
  }
  function size() { W = stage.clientWidth; var h = stage.clientHeight; cw = Math.min(h * .82 * .75, W * .66); stage.style.setProperty('--cw', cw + 'px'); }
  /* a long row has no ends: after the last cover comes the first */
  function loop() { return view.length > 8; }
  function lim(v) { return loop() ? v : clamp(v, 0, Math.max(0, view.length - 1)); }
  function at(v) { var n = view.length, i = Math.round(v); return !n ? 0 : loop() ? (i % n + n) % n : clamp(i, 0, n - 1); }
  function tell(i) {
    now = i; var m = view[i]; $('mcount').textContent = m ? (i + 1) + ' of ' + view.length : ''; $('mtitle').textContent = m ? m.t : ''; read.hidden = !m; if (m) read.href = m.url;
    $('mprev').disabled = !loop() && i <= 0; $('mnext').disabled = !loop() && i >= view.length - 1; items.forEach(function (x) { if (x.el) x.el.classList.toggle('mid', x === m); });
  }
  function frame(t) {
    raf = 0; if (!on) return; var dt = Math.min((t - then) / 1000, .05); then = t; if (stage.clientWidth !== W) size();
    if (!drag && vel) { tgt = lim(tgt + vel * dt); vel *= Math.exp(-dt * 4); if (Math.abs(vel) < .5) { vel = 0; tgt = Math.round(tgt); } }
    var k = calm ? 1 : 1 - Math.exp(-dt * (drag ? 18 : 6.5)); pos += (tgt - pos) * k; var c = at(tgt), busy = !!drag || !!vel || Math.abs(tgt - pos) > .001; if (c !== now) tell(c);
    var n = view.length, lp = loop(), vis = W < 700 ? 2.6 : 5.6; if (lp) vis = Math.min(vis, n / 2 - 1.2);
    items.forEach(function (m) {
      var inn = m.slot >= 0, want = inn ? m.slot - pos : 0; if (inn && lp) { want -= Math.round(want / n) * n; if (m.x !== null && Math.abs(want - m.x) > n / 2) m.x += want > m.x ? n : -n; } var show = inn && Math.abs(want) < vis + 1; if (!show && m.o < .01) { if (m.el) m.el.style.display = 'none'; m.x = null; m.o = 0; return; }
      if (!m.el) { make(m); if (m.slot === now) m.el.classList.add('mid'); } if (m.x === null) m.x = dealt || calm ? want + (want > 0 ? .8 : -.8) * (calm ? 0 : 1) : want + 5;
      if (inn) m.x = Math.abs(want - m.x) < .002 ? want : m.x + (want - m.x) * (calm ? 1 : 1 - Math.exp(-dt * (drag ? 22 : 8)));
      var ow = show ? clamp(vis + .6 - Math.abs(m.x), 0, 1) : 0; m.o = Math.abs(ow - m.o) < .01 ? ow : m.o + (ow - m.o) * (calm ? 1 : 1 - Math.exp(-dt * 9)); if (m.x !== want && inn || m.o !== ow) busy = true;
      var o = m.x, a = clamp(o, -1, 1), b = Math.abs(o), f = Math.abs(a), X = a * cw * .9 + (o - a) * cw * .56, s = m.el.style; s.display = ''; s.opacity = m.o; s.zIndex = 100 - Math.round(b * 10);
      s.transform = 'translate(-50%,-50%) translate3d(' + X.toFixed(1) + 'px,' + (inn ? 0 : 30 * (1 - m.o)).toFixed(1) + 'px,' + (-f * cw * .42 - (b - f) * cw * .1).toFixed(1) + 'px) rotateY(' + (-a * 40).toFixed(2) + 'deg)'; s.setProperty('--d', (f * .22 + (b - f) * .1).toFixed(3));
    });
    dealt = true; if (busy) go(); }
  function go() { if (on && !raf) raf = requestAnimationFrame(frame); }
  function wake() { if (!raf) then = performance.now(); go(); }
  function to(i) { vel = 0; tgt = lim(i); wake(); }
  function near(s) { var d = s - Math.round(tgt), n = view.length; if (loop()) d -= Math.round(d / n) * n; to(Math.round(tgt) + d); }
  function filter() {
    var s = q.value.trim().toLowerCase(), n = 0; view = items.filter(function (m) { return (!topic || m.g === topic) && (!s || (m.t + ' ' + m.g).toLowerCase().indexOf(s) > -1); });
    items.forEach(function (m) { m.slot = -1; m.li.hidden = true; }); view.forEach(function (m, i) { m.slot = i; m.li.hidden = false; }); vel = 0; pos = tgt = loop() ? 0 : Math.max(0, Math.floor((view.length - 1) / 2)); $('none').hidden = view.length > 0; tell(tgt); wake();
  }
  view.forEach(function (m, i) { m.slot = i; }); q.addEventListener('input', filter);
  chips.forEach(function (b) { b.onclick = function () { topic = b.dataset.g; chips.forEach(function (c) { c.setAttribute('aria-pressed', c === b); }); filter(); }; });
  $('mprev').onclick = function () { to(Math.round(tgt) - 1); }; $('mnext').onclick = function () { to(Math.round(tgt) + 1); };
  stage.addEventListener('keydown', function (e) { var k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (k) { e.preventDefault(); to(Math.round(tgt) + k); } else if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); near(e.key === 'Home' ? 0 : view.length - 1); } else if (e.key === 'Enter' && view[now]) read.click(); });
  stage.addEventListener('pointerdown', function (e) { if (e.button) return; drag = { x: e.clientX, l: e.clientX, t: e.timeStamp, v: 0 }; moved = 0; vel = 0; });
  addEventListener('pointermove', function (e) { if (!drag) return; var d = e.clientX - drag.l, dt = Math.max(1, e.timeStamp - drag.t); drag.l = e.clientX; drag.t = e.timeStamp; moved = Math.max(moved, Math.abs(e.clientX - drag.x)); if (moved > 5) { stage.classList.add('grab'); tgt = lim(tgt - d / (cw * .72)); drag.v = drag.v * .6 - d / (cw * .72) / dt * 1000 * .4; wake(); } });
  function up(e) {
    if (!drag) return; var v = drag.v, idle = e.timeStamp - drag.t > 90; drag = null; stage.classList.remove('grab'); if (moved > 5) { vel = idle ? 0 : clamp(v, -16, 16); if (Math.abs(vel) < .5) { vel = 0; tgt = Math.round(tgt); } wake(); return; }
    if (e.type !== 'pointerup') return; var el = e.target.closest && e.target.closest('.mag'); if (el && stage.contains(el)) { if (el.__m.slot === now) read.click(); else if (el.__m.slot >= 0) near(el.__m.slot); }
  }
  addEventListener('pointerup', up); addEventListener('pointercancel', up);
  var wt = 0; stage.addEventListener('wheel', function (e) { if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); vel = 0; tgt = lim(tgt + e.deltaX / (cw * .9)); clearTimeout(wt); wt = setTimeout(function () { tgt = Math.round(tgt); wake(); }, 130); wake(); }, { passive: false });
  addEventListener('resize', function () { size(); wake(); }); size(); if (q.value) filter(); else tell(0);
  new IntersectionObserver(function (e) { on = e[e.length - 1].isIntersecting; if (on) wake(); }, { threshold: .12 }).observe(stage);
  window.__press = { state: function () { return { now: now, n: view.length, title: view[now] && view[now].t, built: items.filter(function (m) { return m.el; }).length }; }, to: to };
})();
