/* "Architecture that earns its keep": a live stack. Changes move through it, and each type of work lights its own parts. */
(function () {
  'use strict';
  var box = document.getElementById('earnbox'), cv = document.getElementById('earnmap'), A = window.ARC, D = window.SMAP; if (!box || !cv || !A || !D) return;
  var $ = function (i) { return document.getElementById(i); }, calm = matchMedia('(prefers-reduced-motion: reduce)').matches, C = {}, M = null, fl = 0, st = 0, job = -1, on = !calm, t = 0, vis = false, last = 0, dirty = 5, slow = 0, drag = null, lab = [], lay = [], hov = null;
  var OLD = 'cloud server devices badge webapp phone robot person price log compass crew scales scroll sailor'.split(' '); A.layers.forEach(function (l, i) { l.forEach(function (o) { C[o[0]] = { name: o[1], icon: o[2], l: i }; }); });
  function el(a, c, x) { var e = document.createElement(a); if (c) e.className = c; if (x != null) e.textContent = x; if (a === 'button') e.type = 'button'; return e; }
  function pic(n) { var i = el('i', 'epic'); i.style.backgroundImage = 'url(../' + (OLD.indexOf(n) > -1 && n !== 'sailor' ? 'security' : 'architecture') + '/ic/' + n + '.webp)'; i.setAttribute('aria-hidden', 'true'); return i; }
  box.closest('section').classList.add('on');
  var chips = A.flows.map(function (f, i) { var b = el('button', 0, f.c); b.onclick = function () { flow(i); on = !calm; pp(); }; $('earnf').append(b); return b; }), jobs = [].slice.call(document.querySelectorAll('#earnjobs details'));
  function pp() { $('earnp').textContent = on ? 'Pause' : 'Play'; $('earnp').setAttribute('aria-pressed', on); }
  $('earnp').onclick = function () { if (job > -1) flow(fl); on = !on; pp(); };
  function paintStack() {
    if (!M) return; var tr = {}, p = {}, f = {}, S = M.S; dirty = 40;
    if (job > -1) { A.jobs[job][1].forEach(function (id) { tr[id] = 1; }); S.trace = tr; S.pairs = null; S.flip = null; return; }
    var s = D.flows[fl].s; s.forEach(function (x, j) { if (j > st) return; [x[0], x[1]].forEach(function (id) { tr[id] = tr[id] || .75; }); if (x[0] !== x[1]) { p[x[0] + x[1]] = 1; M.links.forEach(function (l) { if (l.a.id === x[1] && l.b.id === x[0]) f[l.a.id + l.b.id] = 1; }); } }); tr[s[st][1]] = 1; S.trace = tr; S.pairs = p; S.flip = f;
  }
  function step(i) { var F = A.flows[fl], x = F.s[i]; st = i; t = 0; [].forEach.call($('earns').children, function (b, j) { b.className = j === i ? 'now' : j < i ? 'done' : ''; if (j === i) { b.setAttribute('aria-current', 'step'); var P = $('earns'); P.scrollLeft = b.offsetLeft - P.offsetLeft - P.clientWidth / 2 + 22; } else b.removeAttribute('aria-current'); }); $('earnt').replaceChildren(el('b', 0, C[x[0]].name), document.createTextNode(' ' + x[1])); paintStack(); }
  function flow(i) { job = -1; fl = i; chips.forEach(function (b, j) { b.setAttribute('aria-pressed', j === i); }); box.classList.remove('jobs'); $('earns').replaceChildren.apply($('earns'), A.flows[i].s.map(function (x, j) { var b = el('button'); b.append(pic(C[x[0]].icon)); b.setAttribute('aria-label', C[x[0]].name); b.title = C[x[0]].name; b.onclick = function () { on = false; pp(); step(j); }; return b; })); step(0); }
  function work(i) { job = i; on = false; pp(); chips.forEach(function (b) { b.setAttribute('aria-pressed', false); }); box.classList.add('jobs'); $('earnt').replaceChildren(el('b', 0, jobs[i].querySelector('summary').textContent.trim()), document.createTextNode(' touches ' + A.jobs[i][1].length + ' parts: ' + A.jobs[i][1].map(function (x) { return C[x].name; }).join(', ') + '.')); paintStack(); }
  jobs.forEach(function (d, i) { d.addEventListener('toggle', function () { if (d.open) { jobs.forEach(function (q) { if (q !== d) q.open = false; }); work(i); } else if (job === i) { on = !calm; pp(); flow(fl); } }); });
  jobs.forEach(function (d) { d.open = false; }); flow(0); pp();

  function build() {
    if (M || !window.GS || !window.MapKit) return; try { var MO = window.MapKit.MODEL; D.layers.forEach(function (l) { l.forEach(function (o) { o[3] = 'x' + o[3]; MO[o[3]] = window.GS.flat(o[3].slice(1)); }); }); M = window.createAtlas(cv, { data: D, css: D.css, names: D.names, offset: 0, size: 1.75 }); } catch (e) { M = null; } if (!M) { box.classList.add('flat'); return; }
    box.classList.add('live3'); Object.assign(M.S, { grow: 8, gap: 6.1, breathe: calm ? 0 : .5, spin: calm ? 0 : .1 }); M.C.gap = .6; fit(); M.names.forEach(function (n, i) { var d = el('div', 'elay', n); d.style.color = M.css[i]; $('earntags').append(d); lay.push(d); }); for (var i = 0; i < 9; i++) { var d = el('div', 'elab'); $('earntags').append(d); lab.push(d); } if (document.fonts) document.fonts.load('650 20px Archivo').then(function () { M.retext(); dirty = 5; }); M.resize(); paintStack(); requestAnimationFrame(function (n) { last = n; frame(n); });
  }
  function fit() { var a = cv.clientWidth / Math.max(1, cv.clientHeight); Object.assign(M.S, { az: a < 1 ? -.36 : -.44, el: .17, dist: a < 1 ? 112 / Math.max(.6, a) : 93, y: a < 1 ? 27 : 22, x: a < 1 ? 5 : 3 }); }
  function names() {
    var w = cv.clientWidth, L = []; M.nodes.forEach(function (n) { if (M.S.trace && M.S.trace[n.id] && (job > -1 || M.S.trace[n.id] === 1 || st && n.id === A.flows[fl].s[st - 1][0])) L.push(n); }); lay.forEach(function (d, i) { var p = M.edgeOf(i); d.style.transform = 'translate(' + Math.min(p.x + 6, w - d.offsetWidth - 4).toFixed(1) + 'px,' + (p.y - 10).toFixed(1) + 'px)'; });
    var put = []; lab.forEach(function (d, i) { var n = L[i]; if (!n || w < 520 && job < 0 && M.S.trace[n.id] !== 1) { d.style.opacity = 0; return; } if (d.textContent !== n.name) d.textContent = n.name; d.className = 'elab' + (M.S.trace[n.id] === 1 ? ' now' : ''); var q = M.project(n, 5.4), m = d.offsetWidth / 2 + 4; q.x = Math.max(m, Math.min(w - m, q.x)); put.forEach(function (r) { if (Math.abs(r[0] - q.x) < 110 && Math.abs(r[1] - q.y) < 24) q.y = r[1] - 25; }); put.push([q.x, q.y]); d.style.opacity = 1; d.style.transform = 'translate(' + q.x.toFixed(1) + 'px,' + q.y.toFixed(1) + 'px) translate(-50%,-100%)'; });
  }
  function frame(now) { requestAnimationFrame(frame); var raw = now - last, dt = Math.min(raw / 1000, .06); last = now; if (document.hidden || !vis) return; if (calm) { if (dirty-- <= 0) return; M.render(.016, true); } else M.render(dt); names(); if (!calm && raw < 220) { slow = raw > 31 ? slow + 1 : Math.max(0, slow - .5); if (slow > 45) { slow = -80; M.lower(); } } }
  setInterval(function () { if (!on || !vis || document.hidden || job > -1) return; t += .25; var n = A.flows[fl].s.length; if (t >= (st === n - 1 ? 4.5 : 2.5)) { if (st === n - 1) flow((fl + 1) % A.flows.length); else step(st + 1); } }, 250);
  new IntersectionObserver(function (e) { vis = e[0].isIntersecting; if (vis) { build(); dirty = 5; } }, { rootMargin: '300px' }).observe(box);
  cv.addEventListener('pointerdown', function (e) { if (M) drag = { x: e.clientX, y: e.clientY, a: M.drag.az, e: M.drag.el, m: 0 }; });
  addEventListener('pointermove', function (e) { if (!drag) return; var dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.m = Math.max(drag.m, Math.abs(dx) + Math.abs(dy)); M.drag.az = Math.max(-1, Math.min(1.2, drag.a - dx * .006)); if (e.pointerType === 'mouse') M.drag.el = Math.max(-.2, Math.min(.5, drag.e + dy * .004)); dirty = 4; }, { passive: true });
  addEventListener('pointerup', function (e) { var d = drag; drag = null; if (!d || d.m > 7 || e.target !== cv) return; var id = M.pick(e); if (id) location.href = '../architecture/map/#map=' + id; }); addEventListener('pointercancel', function () { drag = null; });
  cv.addEventListener('pointermove', function (e) { if (!M || drag || e.pointerType !== 'mouse') return; cv.style.cursor = M.pick(e) ? 'pointer' : 'grab'; }, { passive: true });
  addEventListener('resize', function () { if (M) { fit(); M.resize(); dirty = 5; } }); cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); box.classList.add('flat'); });
  window.__earn = { flow: flow, step: step, work: function (i) { jobs[i].open = true; }, sway: function () { if (!M) return; var a = M.drag.az, s = performance.now(); (function go() { var u = (performance.now() - s) / 2400; M.drag.az = a + Math.sin(Math.min(1, u) * 6.28) * .5; dirty = 4; if (u < 1) requestAnimationFrame(go); })(); }, map: function () { return M; } };
})();
