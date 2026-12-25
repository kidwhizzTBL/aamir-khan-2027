/* Particle pictures for the 60 second brief and the three decisions. One small engine, no library. */
(function () {
  'use strict';
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches, N = 300, C = ['#ffb454', '#fdf6ec', '#5fd0c5', '#9da2ff'];
  function rnd(s) { return function () { s = s * 16807 % 2147483647; return s / 2147483647; }; }
  function ball(i, n, r, x, y, z) { var v = 1 - (i + .5) / n * 2, q = Math.sqrt(1 - v * v), a = i * 2.39996; return [x + Math.cos(a) * q * r, (y || 0) + v * r, (z || 0) + Math.sin(a) * q * r]; }
  function put(p, c, s) { p.push(c, s || 2.6); return p; }
  var S = {
    sphere: function (i) { return put(ball(i, N, 150, 0), i % 5 ? 1 : 0); },
    split: function (i) { return i < 170 ? put(ball(i, 170, 105, -150), 0) : put(ball(i - 170, 130, 90, 165), 2); },
    grid: function (i) { return put([(i % 20 - 9.5) * 21, (Math.floor(i / 20) % 5 - 2) * 42, (Math.floor(i / 100) - 1) * 80], Math.floor(i / 100) % 3 === 1 ? 0 : 2, 3); },
    core: function (i) { if (i < 90) return put(ball(i, 90, 48, 0), 0, 3.4); var k = i % 3, a = i * .0898, r = 165; return put(k === 0 ? [Math.cos(a) * r, Math.sin(a) * r * .35, Math.sin(a) * r] : k === 1 ? [Math.cos(a) * r * .5, Math.sin(a) * r, Math.cos(a) * r * .86] : [-Math.cos(a) * r * .5, Math.sin(a) * r, Math.cos(a) * r * .86], 3, 2.2); },
    broken: function (i, r) { return i < 125 ? put(ball(i, 125, 82, -190), 0) : i < 250 ? put(ball(i - 125, 125, 82, 190), 2) : put([(i % 2 ? 1 : -1) * (104 - (i - 250) * 1.1), (r() - .5) * 14 - (i - 250) * .7, (r() - .5) * 14], 1, 2.2); },
    bridge: function (i) { return i < 115 ? put(ball(i, 115, 82, -190), 0) : i < 230 ? put(ball(i - 115, 115, 82, 190), 2) : put([(i - 264.5) * 3.2, Math.cos((i - 264.5) / 35 * 1.57) * 34, i % 2 ? 10 : -10], 1, 3); },
    hub: function (i) { return i < 105 ? put(ball(i, 105, 70, -190), 0) : i < 210 ? put(ball(i - 105, 105, 70, 190), 2) : put(ball(i - 210, 90, 38, 0), 1, 3); },
    many: function (i) { var g = i % 50, a = g / 50 * 6.2832, q = i % 6; return put([Math.cos(a) * 205 + Math.cos(q * 1.05) * 8, Math.sin(a * 3) * 26 + Math.sin(q * 1.05) * 8, Math.sin(a) * 205], g % 3 === 0 ? 0 : g % 3 === 1 ? 2 : 1, 2.8); },
    scatter: function (i, r) { return put([(r() - .5) * 560, (r() - .5) * 340, (r() - .5) * 360], i % 4, 2.6); },
    eighteen: function (i) { var g = i % 18, q = Math.floor(i / 18), p = ball(q, 17, 21, (g % 6 - 2.5) * 74, (1 - Math.floor(g / 6)) * 88); return put(p, g < 12 ? 0 : 2, 2.8); },
    agents: function (i) { if (i < 80) return put(ball(i, 80, 44, 0), 0, 3); var g = i % 20, v = ball(g, 20, 170, 0), q = Math.floor((i - 80) / 20); return put(q < 6 ? [v[0] + Math.cos(q) * 9, v[1] + Math.sin(q) * 9, v[2]] : [v[0] * (q - 4) / 7.4, v[1] * (q - 4) / 7.4, v[2] * (q - 4) / 7.4], q < 6 ? 2 : 3, q < 6 ? 3 : 1.8); },
    brands: function (i) { if (i < 80) { var a = i / 80 * 25.13, y = (i / 80 - .5) * 230; return put([Math.cos(a) * 165, y, Math.sin(a) * 165], i % 4, 6.5); } return put([Math.cos(i) * 165, ((i - 80) / 220 - .5) * 240, Math.sin(i) * 165], 1, 1.3); },
    ship: function (i, r) { if (i < 120) return put([(r() - .5) * 520, -88 + Math.sin(i) * 8, (r() - .5) * 260], 3, 2); if (i < 210) { var t = r(), h = r(); return put([(t - .5) * (230 + h * 70), -78 + h * 44, (r() - .5) * 34], 1, 2.8); } var k = r(), q = r(); return put([-30 + q * 120 * (1 - k), -24 + k * 170, (r() - .5) * 6], 0, 2.8); },
    face: function (i) { var a = i / N * 6.2832; return put([Math.cos(a) * (196 + i % 3 * 12), Math.sin(a) * (196 + i % 3 * 12), (i % 7 - 3) * 6], i % 3 ? 0 : 1, 2.4); },
    spiral: function (i) { var a = i * .16, r = 14 + i * .62; return put([Math.cos(a) * r, Math.sin(i * .5) * 7, Math.sin(a) * r], i % 6 ? 0 : 1, 2.8); }
  };
  function Cloud(cv) {
    var x = cv.getContext('2d'), P = [], T = [], W = 0, H = 0, D = 1, on = false, id = 0, last = 0, t = 0, shape = '', drag = null, turn = 0, flat = false, r0 = rnd(7), i;
    for (i = 0; i < N; i++) P.push([(r0() - .5) * 600, (r0() - .5) * 400, (r0() - .5) * 400, i % 4, 2.4]);
    function show(k) { if (k === shape) return; shape = k; flat = k === 'face'; var r = rnd(11); T = P.map(function (p, i) { return S[k](i, r); }); if (calm) { P = T.map(function (q) { return q.slice(); }); draw(0); } }
    function draw(dt) {
      if (cv.clientWidth !== W || cv.clientHeight !== H) { W = cv.clientWidth; H = cv.clientHeight; D = Math.min(devicePixelRatio || 1, 2); cv.width = W * D; cv.height = H * D; } if (!W || !T.length) return;
      if (!calm) t += dt; var k = 1 - Math.exp(-dt * 3), a = (flat ? 0 : calm ? .35 : Math.sin(t * .28) * .55) + turn, c = Math.cos(a), s = Math.sin(a), B = Math.min(W / 610, H / 440), L = [];
      P.forEach(function (p, i) { var q = T[i], e = Math.min(1, k * (.6 + (i % 10) / 9)); if (!calm) { p[0] += (q[0] - p[0]) * e; p[1] += (q[1] - p[1]) * e; p[2] += (q[2] - p[2]) * e; p[4] += (q[4] - p[4]) * e; } p[3] = q[3]; var X = p[0] * c + p[2] * s, Z = -p[0] * s + p[2] * c, Y = p[1] * .96 - Z * (flat ? 0 : .26), f = 800 / (800 + Z); L.push([W / 2 + X * f * B, H / 2 - (Y + (calm ? 0 : Math.sin(t * 1.1 + i) * 1.6)) * f * B, p[4] * f * Math.max(.72, B), Z, C[p[3]]]); });
      L.sort(function (a, b) { return b[3] - a[3]; }); x.setTransform(D, 0, 0, D, 0, 0); x.clearRect(0, 0, W, H);
      L.forEach(function (p) { x.globalAlpha = Math.max(.3, Math.min(1, .82 - p[3] / 480)); x.fillStyle = p[4]; x.beginPath(); x.arc(p[0], p[1], Math.max(.8, p[2]), 0, 6.3); x.fill(); }); x.globalAlpha = 1;
    }
    function tick(n) { id = 0; if (!on) return; draw(Math.min((n - last) / 1000, .05)); last = n; id = requestAnimationFrame(tick); }
    new IntersectionObserver(function (e) { on = e[e.length - 1].isIntersecting; if (on && !id) { last = performance.now(); id = requestAnimationFrame(tick); } }).observe(cv);
    cv.addEventListener('pointerdown', function (e) { drag = e.clientX; }); addEventListener('pointermove', function (e) { if (drag === null) return; turn += (e.clientX - drag) * .008; drag = e.clientX; }); ['pointerup', 'pointercancel'].forEach(function (k) { addEventListener(k, function () { drag = null; }); });
    return { show: show };
  }
  function $(i) { return document.getElementById(i); }
  function el(t, c, s) { var e = document.createElement(t); if (c) e.className = c; if (s !== undefined) e.textContent = s; return e; }
  var DATA = JSON.parse($('storydata').textContent);

  /* ---------- the 60 second brief ---------- */
  (function () {
    var sec = $('brief'), film = $('film'), cloud = Cloud($('bcv')), B = DATA.brief, at = 0, gone = 0, play = false, last = 0, seen = true, dots = $('bdots'), img = $('bface'), btn = $('bplay'), total = B.reduce(function (a, b) { return a + b[3]; }, 0);
    B.forEach(function (b, i) { var d = el('button'); d.type = 'button'; d.style.flexGrow = b[3]; d.setAttribute('aria-label', 'Part ' + (i + 1) + ' of ' + B.length + ': ' + b[0]); d.appendChild(el('i')); d.onclick = function () { go(i); }; dots.appendChild(d); });
    function go(i) { at = i; gone = 0; var b = B[i]; $('bbig').textContent = b[0]; $('bsmall').textContent = b[1]; film.classList.remove('in'); void film.offsetWidth; film.classList.add('in'); film.classList.toggle('face', b[2] === 'face'); cloud.show(b[2]); $('bgo').hidden = i !== B.length - 1; bar(); }
    function bar() { [].forEach.call(dots.children, function (d, i) { d.firstChild.style.transform = 'scaleX(' + (i < at ? 1 : i > at ? 0 : Math.min(1, gone / B[at][3])) + ')'; i === at ? d.setAttribute('aria-current', 'step') : d.removeAttribute('aria-current'); }); }
    function run(n) { if (!play) return; var dt = Math.min((n - last) / 1000, .25); last = n; if (seen) { gone += dt; if (gone >= B[at][3]) { if (at < B.length - 1) go(at + 1); else { gone = B[at][3]; set(false); } } bar(); } requestAnimationFrame(run); }
    function set(p) { play = p; var end = at === B.length - 1 && gone >= B[at][3]; btn.textContent = p ? 'Pause' : end ? 'Play again' : at || gone ? 'Continue' : 'Play, ' + total + ' seconds'; if (p) { if (end) go(0); last = performance.now(); requestAnimationFrame(run); } }
    btn.onclick = function () { set(!play); }; $('bnext').onclick = function () { if (at < B.length - 1) go(at + 1); }; $('bprev').onclick = function () { go(Math.max(0, at - 1)); };
    new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; }, { threshold: .15 }).observe(film);
    document.querySelectorAll('a[href="#brief"]').forEach(function (a) { a.addEventListener('click', function () { go(0); set(true); }); });
    sec.classList.add('live'); go(0); set(false); window.__brief = { go: go, at: function () { return at; }, playing: function () { return play; } };
  })();

  /* ---------- three decisions ---------- */
  (function () {
    var sec = $('cases'), box = $('casebox'), cloud = Cloud($('ccv')), K = DATA.cases, k = 0, step = 0, made = [], panel = $('cstep'), tabs = [].slice.call(document.querySelectorAll('.ctabs button'));
    function show(focus) {
      var c = K[k], Q = c[5], q = Math.floor(step / 2), asked = step % 2 === 0; panel.textContent = ''; tabs.forEach(function (t, i) { t.setAttribute('aria-pressed', i === k); }); $('ccap').textContent = step === 0 || step >= Q.length * 2 ? c[10] : '';
      var head, b; if (step >= Q.length * 2) {
        cloud.show(c[9]); panel.appendChild(el('p', 'kind', 'The result')); head = el('h3', '', c[6]); panel.appendChild(head); var dl = el('dl', 'facts'); c[7].forEach(function (n) { var d = el('div'); d.appendChild(el('dt', '', n[1])); d.appendChild(el('dd', '', n[0])); dl.appendChild(d); }); panel.appendChild(dl);
        var same = made.filter(function (m, i) { return m === Q[i][2]; }).length; panel.appendChild(el('p', 'same', same === Q.length ? 'You and I made the same decisions.' : same ? 'You and I agreed on ' + same + ' of ' + Q.length + ' decisions.' : 'We made different decisions. Tell me why. I would like to know.'));
        var act = el('p', 'act'); if (k < K.length - 1) { b = el('button', 'btn', 'Next story'); b.type = 'button'; b.onclick = function () { open(k + 1, true); }; act.appendChild(b); } var a = el('a', 'txt', 'See the full detail in the brain'); a.href = '#note=' + c[8]; act.appendChild(a); b = el('button', 'more', 'Start this story again'); b.type = 'button'; b.onclick = function () { open(k, true); }; act.appendChild(b); panel.appendChild(act);
      } else {
        cloud.show(step === 0 ? c[4] : Q[Math.floor((step - 1) / 2)][4]); if (step === 0) { panel.appendChild(el('p', 'org2', c[2])); panel.appendChild(el('p', 'sit', c[3])); }
        panel.appendChild(el('p', 'kind', 'Decision ' + (q + 1) + ' of ' + Q.length)); head = el('h3', '', Q[q][0]); panel.appendChild(head); var ul = el('ul', 'opts');
        Q[q][1].forEach(function (o, i) { var li = el('li'), t = el('button', '', o); t.type = 'button'; if (!asked) { t.disabled = true; if (i === Q[q][2]) { t.className = 'did'; t.appendChild(el('span', '', made[q] === i ? 'Your decision, and mine' : 'My decision')); } else if (i === made[q]) { t.className = 'you'; t.appendChild(el('span', '', 'Your decision')); } } else t.onclick = function () { made[q] = i; step++; show(true); }; li.appendChild(t); ul.appendChild(li); }); panel.appendChild(ul);
        if (!asked) { panel.appendChild(el('p', 'ans', Q[q][3])); b = el('button', 'btn', q + 1 < Q.length ? 'Next decision' : 'See the result'); b.type = 'button'; b.onclick = function () { step++; show(true); }; panel.appendChild(b); }
      }
      head.tabIndex = -1; if (focus) { var f = !asked && step < Q.length * 2 ? b : head; f.focus({ preventScroll: true }); if (innerWidth <= 900) { var r = panel.getBoundingClientRect(); if (r.top < 0 || r.top > innerHeight * .6) box.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' }); } }
    }
    function open(i, f) { k = i; step = 0; made = []; show(f); }
    tabs.forEach(function (t, i) { t.onclick = function () { open(i); }; }); sec.classList.add('live'); open(0); window.__cases = { st: function () { return [k, step, made.join()]; } };
  })();

  /* ---------- quotes ---------- */
  (function () {
    var L = [].slice.call(document.querySelectorAll('#words blockquote')), T = [].slice.call(document.querySelectorAll('.qt button')), theme = '', at = 0, set = L;
    function show() { L.forEach(function (b) { b.hidden = b !== set[at]; }); $('qn').textContent = (at + 1) + ' of ' + set.length; }
    function pick(t) { theme = t; set = L.filter(function (b) { return !t || (' ' + b.dataset.t + ' ').indexOf(' ' + t + ' ') > -1; }); at = 0; T.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.t === t); }); show(); }
    T.forEach(function (b) { b.onclick = function () { pick(b.dataset.t); }; }); $('qnext').onclick = function () { at = (at + 1) % set.length; show(); }; $('qprev').onclick = function () { at = (at + set.length - 1) % set.length; show(); }; $('words').classList.add('live'); pick('');
  })();

  /* ---------- write to me ---------- */
  (function () {
    var f = $('talk'), msg = $('tmsg'), own = false, need = '';
    function val(n) { var c = f.querySelector('input[name=' + n + ']:checked'); return c ? c.value : ''; }
    function fill() { if (own) return; msg.value = 'Hello Aamir,\n\nI want to speak to you about ' + val('why') + '.\n' + (need ? need + '\n' : '') + '\nBest time: ' + val('when') + '.\nBest method: ' + val('how') + '.\n\nRegards,\n'; link(); }
    function link() { $('tsend').href = 'mailto:aamir@aamir.uk.com?subject=' + encodeURIComponent('Message from your website') + '&body=' + encodeURIComponent(msg.value); }
    f.addEventListener('change', function (e) { if (e.target !== msg) fill(); }); msg.addEventListener('input', function () { own = true; link(); }); f.addEventListener('submit', function (e) { e.preventDefault(); });
    $('tcopy').onclick = function () { copy(msg.value, $('tcopy'), 'Copy the message'); }; fill(); f.hidden = false;
    window.__talk = function (t) { need = t; own = false; fill(); };
  })();
  function copy(t, b, label) { var ok = function (s) { b.textContent = s; setTimeout(function () { b.textContent = label; }, 2200); }; navigator.clipboard ? navigator.clipboard.writeText(t).then(function () { ok('Copied'); }, function () { ok('Copy failed. Select the text.'); }) : ok('Copy failed. Select the text.'); }
  window.__copy = copy;
})();
