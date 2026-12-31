/* The words and the controls. They work with no 3D. The worlds listen: G.on.name = function. */
(function () {
  'use strict';
  var S = window.SEC, F = S.frame, $ = function (i) { return document.getElementById(i); }, calm = matchMedia('(prefers-reduced-motion: reduce)').matches, C = {}, ICON = { grc: 'scales', tprm: 'truck', human: 'person', ai: 'robot', iam: 'badge', iga: 'joiner', pam: 'key', keys: 'padlock', asset: 'patch', epp: 'laptop', email: 'mail', cps: 'plc', firewall: 'firewall', sse: 'tunnel', ndr: 'radar', waap: 'webshield', appsec: 'code', cloud: 'cloud', data: 'folder', backup: 'vault', exposure: 'glass', siem: 'screens', intel: 'scope', ir: 'siren' };
  S.caps.forEach(function (c) { C[c.id] = c; });
  var G = window.GUIDE = { on: {}, C: C, ICON: ICON, calm: calm, lit: false, plane: -1, cap: null, flow: 0, fs: 0, threat: 0, step: 0, run: null, vis: 0, vs: 0, plat: 0, cad: 'day', CAD: ['hour', 'day', 'week', 'month', 'quarter', 'year'], wave: 0, def: {}, planes: F.architecture.planes, flows: F.architecture.flows, threats: F.strategy.threats, waves: F.roadmap.waves, cal: F.run.calendar };
  function say(n) { if (G.on[n]) G.on[n].apply(G, [].slice.call(arguments, 1)); }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; if (t === 'button') e.type = 'button'; return e; }
  function put(p) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) p.append(arguments[i]); return p; }
  function pic(n, c) { var i = el('i', 'pic ' + (c || '')); i.style.backgroundImage = 'url(ic/' + n + '.webp)'; i.setAttribute('aria-hidden', 'true'); return i; }
  function chips(id, list, fn) { var b = list.map(function (t, i) { var q = el('button', 0, t); q.onclick = function () { fn(i); }; $(id).append(q); return q; }); return function (i) { b.forEach(function (q, j) { q.setAttribute('aria-pressed', i === j); }); var on = b[i], p = $(id); if (on && innerWidth < 900) p.scrollLeft = on.offsetLeft - 24; }; }
  function lib(id, text) { var a = el('a', 'txt s', text); a.href = '#lib/' + id; a.dataset.lib = id; return a; }
  function inside(id, text) { var a = el('a', 'txt s', text); a.href = 'map/#map=' + id; return a; }
  G.open = function (v, id) { if (window.LIB) window.LIB.open(v, id); };
  function seen(id) { var r = $(id).getBoundingClientRect(), m = innerHeight * .5; return r.top < m && r.bottom > m; }

  /* start */
  G.light = function () { if (G.lit) return; G.lit = true; var b = $('light'); b.hidden = true; $('lit').textContent = 'The ring is on. The attackers still come, but they stop at the ring.'; say('light'); }; $('light').onclick = G.light;

  /* the six functions */
  var LV = [2, 2, 2, 1, 1, 1], M = F.strategy.maturity; G.F = M.map(function (m, i) { return { fn: m.fn, v: LV[i] }; });
  G.F.forEach(function (a, i) { var d = el('div', 'q'), l = el('label', 0, a.fn), o = el('output'), r = el('input'), p = el('p'); r.type = 'range'; r.min = 0; r.max = 4; r.step = 1; r.id = 'fn' + i; l.htmlFor = r.id; a.r = r; a.o = o; a.p = p; r.oninput = function () { G.set(i, +r.value); }; put(d, l, o, r, p); $('sliders').append(d); });
  G.weak = function () { var w = 0; G.F.forEach(function (a, i) { if (a.v < G.F[w].v) w = i; }); return w; };
  function score() { G.F.forEach(function (a, i) { a.r.value = a.v; a.r.style.setProperty('--p', a.v * 25 + '%'); a.o.textContent = a.v + ' of 4'; a.p.textContent = M[i].levels[a.v]; a.r.setAttribute('aria-valuetext', M[i].levels[a.v]); }); var w = G.weak(), c = $('first'); c.replaceChildren(el('h3', 0, G.F[w].v > 3 ? 'All six are strong. Now attack yourself.' : 'Start with: ' + G.F[w].fn), el('p', 0, G.F[w].v > 3 ? 'Pay an outside team to test you, and repair what they find.' : M[w].fix)); }
  G.set = function (i, v) { G.F[i].v = v; score(); say('score', i); }; score();

  /* the open map: all, one layer, one technology */
  function tile(id, small) { var b = el('button', 'tile'); put(b, pic(ICON[id]), el('span', 0, C[id].short)); b.setAttribute('aria-pressed', G.cap === id); b.onclick = function () { G.pickCap(G.cap === id ? null : id); }; return b; }
  var pmap = chips('planes', ['All 24'].concat(G.planes.map(function (p) { return p.name; })), function (i) { G.pickPlane(i - 1); });
  function drawMap() {
    pmap(G.plane + 1); var c = $('plane'), g = el('div', 'tiles'), p = G.planes[G.plane], ids = p ? p.caps : S.caps.map(function (x) { return x.id; }); c.replaceChildren(); c.classList.toggle('all', !p);
    if (p) put(c, el('p', 'k', p.job)); ids.forEach(function (id) { g.append(tile(id)); }); var x = G.cap && C[G.cap]; if (!x || p) c.append(g);
    if (x) { var d = el('div', 'one'), h = el('div', 'hd'); put(h, p ? null : pic(ICON[x.id], 'big'), el('h3', 0, x.name)); put(d, h, el('p', 0, x.plain), put(el('p', 'st'), el('b', 0, /^It finds/.test(x.stops) ? 'Helps to find: ' : 'Helps to stop: '), x.stops.replace(/^It (stops|finds) /, ''))); var pr = el('p', 'pr'); put(pr, el('b', 0, 'Products: '), x.vendors.map(function (v) { return v.name.replace(/ \(.*/, ''); }).join(', ')); put(d, pr, put(el('p', 'act2'), inside(x.id, 'Look inside'), lib('cap/' + x.id, 'Read all'), p ? null : back())); c.append(d); }
  }
  function back() { var b = el('button', 'txt s lk', 'All 24'); b.onclick = function () { G.pickCap(null); }; return b; }
  G.pickPlane = function (i) { G.plane = i; G.cap = null; drawMap(); say('map'); };
  G.pickCap = function (id) { G.cap = id; if (id && G.plane > -1 && G.planes[G.plane].caps.indexOf(id) < 0) G.plane = -1; drawMap(); say('map', id); }; drawMap();

  /* a player for a list of steps */
  function player(o) {
    var t = 0, on = !calm, wait = 0, box = $(o.id), ol = el('ol', 'route'), bar = el('div', 'play'), bk = el('button', 0, 'Back'), pp = el('button', 'pp'), nx = el('button', 0, 'Next'), end = el('p', 'end'); end.setAttribute('role', 'status'); put(bar, bk, pp, nx); put(box, ol, bar, end); var li = [];
    function lab() { pp.textContent = on ? 'Pause' : 'Play'; } lab();
    function go(i, hand) { var L = o.steps(); i = Math.max(0, Math.min(L.length - 1, i)); if (hand) { on = false; lab(); } o.set(i); li.forEach(function (e, j) { e.classList.toggle('now', j === i); e.classList.toggle('done', j < i); if (j === i) e.setAttribute('aria-current', 'step'); else e.removeAttribute('aria-current'); }); bk.disabled = !i; nx.disabled = i === L.length - 1; end.textContent = i === L.length - 1 ? o.end() : ''; end.className = 'end ' + (o.kind ? o.kind() : ''); if (li[i] && innerWidth < 900 && hand) li[i].scrollIntoView({ block: 'nearest' }); t = 0; }
    bk.onclick = function () { go(o.at() - 1, true); }; nx.onclick = function () { go(o.at() + 1, true); }; pp.onclick = function () { on = !on; lab(); if (on && o.at() === o.steps().length - 1) go(0); };
    var was = 0; setInterval(function () { var now = performance.now(), d = Math.min(1, (now - was) / 1000); was = now; if (!on || document.hidden || !seen(o.stop)) return; t += d; var last = o.at() === o.steps().length - 1; if (t > (last ? 5 : 2.6)) go(last ? 0 : o.at() + 1); }, 200);
    return { build: function () { li = o.steps().map(function (s, i) { var e = el('li'), b = el('button'); put(b, pic(o.icon(s)), put(el('span'), el('b', 0, o.name(s)), el('em', 0, s.does))); b.onclick = function () { go(i, true); }; e.append(b); return e; }); ol.replaceChildren.apply(ol, li); go(0); }, go: go };
  }
  /* security flows */
  var pf = chips('flows1', ['Open an application', 'Change a server', 'Call an API', 'Release code', 'Answer an alert', 'Return after ransomware'], function (i) { G.pickFlow(i); });
  var FL = player({ id: 'flow', stop: 'flows', steps: function () { return G.flows[G.flow].steps; }, at: function () { return G.fs; }, set: function (i) { G.fs = i; say('flow'); }, icon: function (s) { return ICON[s.cap]; }, name: function (s) { return s.at; }, end: function () { return ['The file is open, and the network stayed closed.', 'The server changed, and the proof is safe.', 'The customer has an answer, and nothing more.', 'The code is live, and each part has a source.', 'The attack stopped at one laptop.', 'The service is back, and the attacker is not.'][G.flow]; } });
  G.pickFlow = function (i) { G.flow = i; G.fs = 0; pf(i); FL.build(); say('flow', true); }; G.goFlow = function (i) { FL.go(i, true); }; G.pickFlow(0);

  /* break the route: switches and a test */
  G.waves[0].caps.forEach(function (id) { G.def[id] = true; });
  var pt = chips('threats', G.threats.map(function (t) { return t.name; }), function (i) { G.pickThreat(i); }), tm = 0;
  G.on3 = function (s) { return s.caps.filter(function (c) { return G.def[c]; }).length; };
  function path() { return G.threats[G.threat].path; } G.path = path;
  function drawAt() {
    pt(G.threat); $('how').textContent = G.threats[G.threat].how; var p = path(), s = p[G.step], c = $('stage'); var d = $('gates'); d.replaceChildren(); p.forEach(function (x, i) { var b = el('button', 0, i + 1), n = G.on3(x); b.setAttribute('aria-label', 'Gate ' + (i + 1) + ': ' + x.stage + '. ' + n + ' of 3 defences on'); b.setAttribute('aria-pressed', i === G.step); b.dataset.n = n; b.onclick = function () { G.goGate(i); }; d.append(b); });
    c.replaceChildren(el('h3', 0, 'Gate ' + (G.step + 1) + ': ' + s.stage), el('p', 0, s.what)); var g = el('div', 'sws'); s.caps.forEach(function (id) { var l = el('label', 'sw2'), i = el('input'); i.type = 'checkbox'; i.checked = !!G.def[id]; i.onchange = function () { G.toggle(id); }; put(l, pic(ICON[id]), el('span', 0, C[id].short), i); g.append(l); }); c.append(g);
  }
  G.toggle = function (id) { G.def[id] = !G.def[id]; clearRun(); var f = document.activeElement, k = f && f.type === 'checkbox' && [].indexOf.call(document.querySelectorAll('#stage input'), f); drawAt(); if (k > -1 && k !== false && k !== null) { var q = document.querySelectorAll('#stage input')[k]; if (q) q.focus({ preventScroll: true }); } say('def', id); };
  function clearRun() { clearTimeout(tm); if (G.run) { G.run = null; say('attack'); } $('result').textContent = ''; $('result').className = 'end'; $('send').disabled = false; }
  G.goGate = function (i) { clearRun(); G.step = i; drawAt(); say('attack'); };
  G.pickThreat = function (i) { clearRun(); G.threat = i; G.step = 0; drawAt(); say('attack', true); };
  function verdict(i) { var p = path(), r = $('result'); $('send').disabled = false; if (i < p.length) { G.run = { at: i, end: 'stop' }; r.className = 'end good'; r.textContent = (i ? 'Stopped at gate ' + (i + 1) + '. ' : 'Stopped at the first gate. ') + (i > 2 ? 'This is late, and some damage is done. Make an earlier gate stronger.' : i ? 'Good. An earlier stop costs less.' : 'This is the cheapest place to stop it.'); } else { G.run = { at: p.length - 1, end: 'lost' }; r.className = 'end bad'; var w = p.findIndex(function (s) { return G.on3(s) < 2; }); r.textContent = 'The attack got to the end. Turn on more defences at gate ' + (w + 1) + ', and send it again.'; } say('attack'); }
  G.send = function () { clearRun(); $('send').disabled = true; var i = 0, p = path(); function next() { G.step = i; if (!calm) { G.run = { at: i, end: null }; } drawAt(); say('attack'); var stop = G.on3(p[i]) > 1; if (calm) { if (stop) return verdict(i); i++; return i < p.length ? next() : verdict(i); } tm = setTimeout(function () { if (stop) return verdict(i); i++; if (i < p.length) next(); else verdict(i); }, 1900); } next(); };
  $('send').onclick = G.send; $('alloff').onclick = function () { S.caps.forEach(function (c) { G.def[c.id] = false; }); clearRun(); drawAt(); say('def'); }; $('allon').onclick = function () { S.caps.forEach(function (c) { G.def[c.id] = true; }); clearRun(); drawAt(); say('def'); }; drawAt();

  /* one server */
  G.srv = S.srv; var SV = {}; S.srv.forEach(function (x) { SV[x.id] = x; }); var pv = chips('visit', S.vis.map(function (v) { return v.name; }), function (i) { G.pickVis(i); });
  var VI = player({ id: 'server1', stop: 'server', steps: function () { return S.vis[G.vis].steps; }, at: function () { return G.vs; }, set: function (i) { G.vs = i; say('vis'); }, icon: function (s) { return SV[s.at].icon; }, name: function (s) { return SV[s.at].name; }, end: function () { return S.vis[G.vis].says; }, kind: function () { return 'good'; } });
  G.VIS = S.vis; G.pickVis = function (i) { G.vis = i; G.vs = 0; pv(i); VI.build(); say('vis', true); }; G.goVis = function (i) { VI.go(i, true); }; G.pickVis(0);

  /* products */
  G.cover = function (p, id) { var x = F.platforms[p]; return x.partial && x.partial[id] ? 'partial' : x.covers[id] ? 'full' : 'gap'; };
  var pp = chips('plats', ['Microsoft', 'Palo Alto Networks', 'CrowdStrike and partners', 'One for each job'], function (i) { G.pickPlat(i); });
  G.pickPlat = function (i) { G.plat = i; pp(i); var x = F.platforms[i], c = $('plat'), n = { full: [], partial: [], gap: [] }; S.caps.forEach(function (k) { n[G.cover(i, k.id)].push(k.id); }); c.replaceChildren(el('h3', 0, x.name), el('p', 0, x.idea)); var b = el('div', 'cov'); [['full', 'Full'], ['partial', 'Part'], ['gap', 'Gap']].forEach(function (a) { var s = el('span', a[0]); s.style.flexGrow = Math.max(n[a[0]].length, .01); s.textContent = n[a[0]].length ? n[a[0]].length + ' ' + a[1].toLowerCase() : ''; b.append(s); }); c.append(b); ['gap', 'partial'].forEach(function (k) { if (!n[k].length) return; var g = el('div', 'mini'); put(g, el('b', 0, k === 'gap' ? 'Gaps' : 'Only a part')); n[k].forEach(function (id) { var q = el('button'); q.append(pic(ICON[id])); q.title = C[id].short; q.setAttribute('aria-label', C[id].short); q.onclick = function () { G.open('cap', id); }; g.append(q); }); c.append(g); }); c.append(el('p', 'k', x.choose)); say('plat'); }; G.pickPlat(0);

  /* the watch */
  var CN = ['Hour', 'Day', 'Week', 'Month', 'Quarter', 'Year'], pc = chips('cads', CN, function (i) { G.pickCad(G.CAD[i]); });
  G.pickCad = function (k) { G.cad = k; var i = G.CAD.indexOf(k); pc(i); var u = el('ul', 'tasks'); G.cal[k].forEach(function (t) { var l = el('li'); put(l, pic(ICON[t.caps[0]]), put(el('span'), el('b', 0, t.task), el('em', 0, 'Owner: ' + t.owner))); u.append(l); }); $('cad').replaceChildren(u); say('cad'); }; G.pickCad('day');

  /* the waves */
  var pw = chips('waves', G.waves.map(function (w) { return 'Months ' + w.months; }), function (i) { G.pickWave(i); });
  G.pickWave = function (i) { G.wave = i; pw(i); var w = G.waves[i], c = $('wave'), g = el('div', 'tiles w'), u = el('ul', 'ex'); w.caps.forEach(function (id) { var b = el('button', 'tile'); put(b, pic(ICON[id]), el('span', 0, C[id].short)); b.onclick = function () { G.open('cap', id); }; g.append(b); }); w.exit.forEach(function (t) { u.append(el('li', 0, t)); }); c.replaceChildren(el('h3', 0, w.name), el('p', 0, w.goal), g, el('p', 'k2', 'Go on only when this is true'), u); say('wave'); }; G.pickWave(0);

  /* Monday */
  F.roadmap.first30.slice(0, 3).forEach(function (a) { var l = el('li'); put(l, el('b', 0, 'Days ' + a.day), el('span', 0, a.do), el('em', 0, 'Proof: ' + a.proof)); $('monday').append(l); });

  /* dots */
  var stops = [].slice.call(document.querySelectorAll('[data-stop]')), dots = stops.map(function (s) { var a = el('a'); a.href = '#' + s.id; put(a, el('span', 0, s.dataset.stop)); a.setAttribute('aria-label', s.dataset.stop); $('dots').append(a); return a; }), q = false;
  function here() { q = false; var y = innerHeight * .5, k = 0; stops.forEach(function (s, i) { if (s.getBoundingClientRect().top <= y) k = i; }); dots.forEach(function (a, i) { if (i === k) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); }); } addEventListener('scroll', function () { if (!q) { q = true; requestAnimationFrame(here); } }, { passive: true }); here();
})();
