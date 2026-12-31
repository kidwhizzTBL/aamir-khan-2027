/* The security map, full screen: the engine and the controls of the living map, with security flows and attacks. */
(function () {
  'use strict';
  var M = window.__atlas, DEEP = window.SMAP.deep, MAP = window.SMAP, root = document.documentElement, voyage = document.getElementById('voyage');
  if (!M || !DEEP) return;
  var A = M.A, S = A.S, C = A.C, calm = M.calm, cv = document.getElementById('stack'), on = false, small = false, pushed = false, back = null, sel = null, lay = -1, tool = 'turn', wide = { stack: 62, stairs: 45, flat: 0 }, touch = matchMedia('(hover:none)').matches;
  function clamp(x, a, b) { return Math.min(b, Math.max(a, x)); }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; if (t === 'button') e.type = 'button'; return e; }
  function add(p) { for (var i = 1; i < arguments.length; i++) p.append(arguments[i]); return p; }
  var SAY = MAP.say;
  var IC = { eye: '<path d="M2 12s3.600-6.500 10-6.500S22 12 22 12s-3.600 6.500-10 6.500S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', off: '<path d="M4 4l16 16M9.500 5.800A10 10 0 0 1 12 5.500c6.400 0 10 6.500 10 6.500a17 17 0 0 1-3 3.700M6 7.600A17 17 0 0 0 2 12s3.600 6.500 10 6.500a10 10 0 0 0 4-.8"/>', x: '<path d="M5 5l14 14M19 5L5 19"/>', fit: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>', turn: '<path d="M4 12a8 4 0 1 0 8-4M12 8l3-3M12 8l3 3"/>', move: '<path d="M12 3v18M3 12h18M12 3l-2.500 2.500M12 3l2.500 2.500M12 21l-2.500-2.500M12 21l2.500-2.500M3 12l2.500-2.500M3 12l2.500 2.500M21 12l-2.500-2.500M21 12l-2.500 2.500"/>', layers: '<path d="M12 3l9 5-9 5-9-5zM3 12.500l9 5 9-5M3 17l9 5 9-5"/>', set: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>' };
  function ic(n) { var s = el('span', 'fic'); s.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + IC[n] + '</svg>'; return s; }
  function btn(c, text, fn, icon, label) { var b = el('button', c); if (icon) b.append(ic(icon)); if (text) b.append(el('span', 0, text)); if (label) { b.setAttribute('aria-label', label); b.title = label; } b.onclick = fn; return b; }

  /* ---- the frame around the map ---- */
  var fx = el('div', 'fx'); fx.hidden = true; fx.setAttribute('role', 'dialog'); fx.setAttribute('aria-modal', 'true'); fx.setAttribute('aria-label', 'The security map');
  var bar = el('div', 'fbar'), crumb = el('nav', 'crumb'), find = el('select', 'sel'), quit = btn('fq', 'Back to the guide', shut); crumb.setAttribute('aria-label', 'Where you are'); find.setAttribute('aria-label', 'Find an item'); find.innerHTML = document.getElementById('find').innerHTML; find.onchange = function () { if (this.value) item(this.value, true); }; var modes = el('div', 'seg modes'), mb = {}; modes.setAttribute('role', 'group'); modes.setAttribute('aria-label', 'What to see'); [['map', 'Map'], ['flow', 'Flows'], ['attack', 'Attacks']].forEach(function (m) { mb[m[0]] = btn('', m[1], function () { m[0] === 'map' ? whole() : story(m[0], 0); }); modes.append(mb[m[0]]); }); add(bar, crumb, modes, find, quit);
  var side = el('div', 'fside'), rows = [], sh = el('div', 'fsh'); add(sh, el('h2', 0, 'Layers'), btn('txt2', 'Show all', function () { S.hide = {}; eyes(); if (!S.inside) refit(); }));
  var ul = el('ul'); for (var q = 7; q >= 0; q--) (function (i) { var li = el('li'), b = btn('lb', A.names[i], function () { layer(i); }), e = btn('eye', '', function () { S.hide[i] ? delete S.hide[i] : S.hide[i] = 1; if (S.hide[i] && lay === i) whole(); eyes(); M.poke(); }, 'eye'); li.style.setProperty('--k', A.css[i]); b.append(el('i', 0, A.layers[i].list.length)); add(li, b, e); ul.append(li); rows[i] = { li: li, b: b, e: e }; })(q); add(side, sh, ul);
  var info = el('aside', 'finfo'); info.setAttribute('aria-live', 'polite');
  var dock = el('div', 'fdock'), shapes = el('div', 'seg'), sb = {}; shapes.setAttribute('role', 'group'); shapes.setAttribute('aria-label', 'Shape of the map'); [['stairs', 'Stairs'], ['stack', 'Stack'], ['flat', 'Flat']].forEach(function (s) { sb[s[0]] = btn('', s[1], function () { shape(s[0]); }); shapes.append(sb[s[0]]); });
  function range(id, text, lo, hi, v, fn) { var w = el('label', 'rg'), r = el('input'); r.type = 'range'; r.min = lo; r.max = hi; r.value = v; r.id = id; r.oninput = function () { fn(+r.value); M.poke(); }; add(w, el('span', 0, text), r); w.r = r; return w; }
  var rOpen = range('rOpen', 'Open', 0, 100, 45, function (v) { wide[S.shape] = v; gap(); follow(); }), rWide = range('rWide', 'Widen', 0, 100, 0, function (v) { S.spread = 1 + v / 100 * 1.4; follow(); }), rGlass = range('rGlass', 'See through', 0, 100, 25, function (v) { S.glass = .95 - v / 100 * .85; });
  var sl = el('div', 'fsl'), lk = btn('tog', 'Links', function () { S.links = !S.links; lk.setAttribute('aria-pressed', S.links); M.poke(); }); lk.setAttribute('aria-pressed', 'true'); add(sl, rOpen, rWide, rGlass, lk);
  var mv = el('div', 'seg tool'), tb = {}; mv.setAttribute('role', 'group'); mv.setAttribute('aria-label', 'What a drag does'); ['turn', 'move'].forEach(function (t) { tb[t] = btn('', t === 'turn' ? 'Turn' : 'Move', function () { settool(t); }, t); mv.append(tb[t]); });
  var zm = el('div', 'fz'), pct = el('output', 0, '100%'); add(zm, btn('q', '−', function () { zoom(1.35); }, 0, 'Zoom out'), pct, btn('q', '+', function () { zoom(1 / 1.35); }, 0, 'Zoom in'), btn('q', '', function () { refit(); }, 'fit', 'Fit to the screen'));
  var bl = btn('pb', 'Layers', function () { fx.classList.toggle('lays'); fx.classList.remove('sets'); }, 'layers'), bs = btn('pb', 'Adjust', function () { fx.classList.toggle('sets'); fx.classList.remove('lays'); }, 'set');
  add(dock, bl, shapes, mv, sl, bs); add(fx, bar, side, info, zm, dock); document.body.append(fx);
  var chips = el('div', 'chips'); chips.setAttribute('aria-hidden', 'true'); document.getElementById('tags').append(chips); A.nodes.forEach(function (o) { var d = DEEP[o.id], c = el('div', 'chip'); c.style.setProperty('--k', A.css[o.layer]); add(c, el('p', 0, o.fact)); d[1].slice(0, 3).forEach(function (a) { var r = el('p', 'r'); add(r, el('i', 0, a[0]), ' ' + a[1]); c.append(r); }); chips.append(c); o.chip = c; o.ch = 0; });
  var pt = [0, 1, 2, 3, 4].map(function () { var d = el('div', 'part'); chips.append(d); return d; });
  function settool(t) { tool = t; for (var k in tb) tb[k].setAttribute('aria-pressed', k === t); fx.dataset.tool = t; voyage.style.cursor = t === 'move' ? 'move' : ''; }

  /* ---- camera ---- */
  function gap() { var v = wide[S.shape] / 100; S.gap = S.shape === 'stack' ? 3 + v * 19 : S.shape === 'stairs' ? v * 14 : v * 10; }
  function free() { var z = A.size(), L = small ? 0 : side.offsetWidth + 24, R = small || !info.offsetWidth ? 0 : info.offsetWidth + 24, T = 74, B = small ? (info.childNodes.length && !info.hidden ? info.offsetHeight + 74 : 84) : 96; S.ox = (R - L) / 2 / z.w; S.oy = (B - T) / 2 / z.h; return [(z.w - L - R) / z.w * (small ? .96 : .93), (z.h - T - B) / z.h * .95]; }
  function look(v) { S.quick = false; ['x', 'y', 'z', 'dist', 'az', 'el'].forEach(function (k) { S[k] = v[k]; }); base = v.dist; M.poke(); }
  var base = 100; function shown() { return [0, 1, 2, 3, 4, 5, 6, 7].filter(function (i) { return !S.hide[i]; }); }
  function ang() { return S.shape === 'flat' ? [0, small ? 1.3 : 1.12] : S.shape === 'stairs' ? [small ? 0 : -.12, small ? .72 : .6] : [-.5, .36]; }
  function refit() { var f, a = ang(); info.hidden = !info.childNodes.length; S.lean = small ? 0 : 9; f = free(); S.tagmax = small ? A.size().w - 60 : A.size().w - (info.hidden ? 0 : info.offsetWidth) - 100;
    if (S.inside) { var o = A.by[S.inside], h = A.home(o), y = h[1] + A.RISE, P = [[-11.5, 0, -1], [11.5, 0, -1], [-6, 0, 10], [6, 0, 10], [0, 8.5, -2.6]].map(function (p) { return [h[0] + p[0], y + p[1], h[2] + p[2]]; }); return look(A.fit(P, 0, small ? .62 : .5, f[0], f[1])); }
    if (ST) { var sv = S.trace; S.trace = {}; ST.s.forEach(function (x) { S.trace[x[0]] = S.trace[x[1]] = 1; (x[4] || []).forEach(function (c) { S.trace[c] = 1; }); }); var e2 = ends(); S.trace = sv; return look(A.fit(e2, a[0], a[1], f[0] * .92, f[1] * .92)); }
    if (S.trace && touchy) { return look(A.fit(ends(), a[0], a[1], f[0] * .92, f[1] * .92)); }
    if (sel) { var n = A.home(A.by[sel]), w = (small ? 6.5 : 11.5) * S.spread; return look(A.fit([[n[0] - w, n[1], n[2] - 3], [n[0] + w, n[1], n[2] - 3], [n[0] - w, n[1], n[2] + 6 * S.spread], [n[0] + w, n[1] + 5, n[2] + 6 * S.spread]], 0, .82, f[0], f[1])); }
    if (lay > -1) return look(A.fit(A.box([lay]), 0, small ? 1.1 : .92, f[0], f[1]));
    var l = shown(); look(A.fit(A.box(l.length ? l : [0]), a[0], a[1], f[0], f[1]));
  }
  var ft = 0; function follow() { clearTimeout(ft); ft = setTimeout(refit, 60); }
  function zoom(k, e) { S.quick = !!e; var d = clamp(S.dist * k, 11, 460), r = d / S.dist; if (e) { var p = A.ground(e); S.x += (p.x - S.x) * (1 - r); S.y += (p.y - S.y) * (1 - r); S.z += (p.z - S.z) * (1 - r); } S.dist = d; M.poke(); }
  function pan(dx, dy) { var u = 2 * Math.tan(.2618) * S.dist / A.size().h, a = A.axes(S.az, S.el); S.x += (-a.r[0] * dx + a.u[0] * dy) * u; S.y += (-a.r[1] * dx + a.u[1] * dy) * u; S.z += (-a.r[2] * dx + a.u[2] * dy) * u; M.poke(); }
  function spin(dx, dy) { S.az -= dx * .0062; S.el = clamp(S.el + dy * .005, .07, 1.52); M.poke(); }

  /* ---- levels: the map, one layer, one component, the inside ---- */
  var touchy = false; function ends() { var l = []; Object.keys(S.trace || {}).forEach(function (id) { var h = A.home(A.by[id]); [-4, 4].forEach(function (x) { l.push([h[0] + x, h[1], h[2] + 4], [h[0] + x, h[1] + 5, h[2] - 3]); }); }); return l; }
  function eyes() { rows.forEach(function (r, i) { var h = !!S.hide[i]; r.li.classList.toggle('no', h); r.li.classList.toggle('now', i === lay); r.e.replaceChildren(ic(h ? 'off' : 'eye')); r.e.setAttribute('aria-label', (h ? 'Show ' : 'Hide ') + A.names[i]); r.e.title = (h ? 'Show ' : 'Hide ') + 'this layer'; if (i === lay) r.b.setAttribute('aria-current', 'true'); else r.b.removeAttribute('aria-current'); }); }
  function reset() { stopStory(); M.clear(); A.inside(null); touchy = false; sel = null; M.hover(null); pt.forEach(function (d) { d.style.opacity = 0; }); }
  function where() {
    crumb.replaceChildren(); var o = sel && A.by[sel], l = [['Whole map', whole]]; if (lay > -1) l.push([A.names[lay], function () { layer(lay); }]); if (o) l.push([o.name, function () { item(sel); }]); if (S.inside) l.push(['Inside', null]); if (ST) l.push([(ST.kind === 'flow' ? MAP.flows : MAP.attacks)[ST.i].n, null]); for (var k in mb) mb[k].setAttribute('aria-pressed', k === (ST ? ST.kind : 'map'));
    l.forEach(function (x, i) { var last = i === l.length - 1, b = el(last ? 'b' : 'button', 0, x[0]); if (!last) b.onclick = x[1]; crumb.append(b); }); eyes(); find.value = sel || ''; fx.classList.remove('lays', 'sets'); info.scrollTop = 0; crumb.scrollLeft = 1e4; if (on) history.replaceState(history.state, '', sel ? '#map=' + sel : ST ? '#map=' + ST.kind + '-' + ST.i : lay > -1 ? '#map=' + (lay + 1) : location.pathname);
  }
  function whole() { reset(); lay = -1; S.focus = -1; S.out = -1; info.replaceChildren(); if (!small) info.append(help()); where(); refit(); }
  function help() {
    var d = el('div'), t = el('dl', 'how'); d.append(el('h2', 0, 'The security map'));  d.append(el('p', 'w', '24 technologies protect 8 things. Select a layer to pull it out. Select a technology to read it, and then look inside.'));
    (touch ? [['One finger', 'Turn, or move'], ['Two fingers', 'Zoom and move'], ['Tap', 'Select'], ['Tap twice', 'Go inside']] : [['Scroll', 'Zoom to the pointer'], ['Drag', 'Turn'], ['Right drag', 'Move'], ['Click', 'Select'], ['Double click', 'Go inside'], ['Esc', 'Go up one level']]).forEach(function (x) { var r = el('div'); add(r, el('dt', 0, x[0]), el('dd', 0, x[1])); t.append(r); }); var a = el('div', 'fa'); add(a, btn('go', 'Follow a flow', function () { story('flow', 0); }), btn('', 'See an attack', function () { story('attack', 0); })); d.append(a, t); return d;
  }
  function layer(i) {
    reset(); lay = i; delete S.hide[i]; S.focus = i; S.out = S.shape === 'stack' ? i : -1; info.replaceChildren(); var d = el('div'), n = {}, L = A.layers[i].list; d.style.setProperty('--k', A.css[i]);
    d.append(el('p', 'ly', 'Layer ' + (i + 1) + ' of 8'), el('h2', 0, A.names[i]), el('p', 'w', SAY[i]));
    var act = el('div', 'fa'), only = btn('', 'Show only this layer', function () { var alone = shown().length === 1; S.hide = {}; if (!alone) for (var k = 0; k < 8; k++) if (k !== i) S.hide[k] = 1; only.firstChild.textContent = alone ? 'Show only this layer' : 'Show all layers'; eyes(); M.poke(); }); if (shown().length === 1) only.firstChild.textContent = 'Show all layers'; act.append(only); d.append(act);
    d.append(el('h3', 0, L.length + (i ? ' technologies' : ' things that you protect'))); var u = el('ul', 'its'); L.forEach(function (o) { var li = el('li'), b = el('button'); add(b, el('b', 0, o.name), el('span', 0, o.fact)); b.onclick = function () { item(o.id); }; b.onmouseenter = function () { M.hover(o.id); }; b.onmouseleave = function () { M.hover(null); }; li.append(b); u.append(li); }); d.append(u);
    A.links.forEach(function (l) { if (l.hid) return; var x = l.a.layer === i ? l.b.layer : l.b.layer === i ? l.a.layer : -1; if (x > -1) n[x] = (n[x] || 0) + 1; }); var ks = Object.keys(n).sort(function (a, b) { return n[b] - n[a]; }), mx = n[ks[0]]; d.append(el('h3', 0, 'Links to the layers')); var t = el('ul', 'lks'); ks.forEach(function (k) { var li = el('li'), b = el('button'), g = el('i'); g.style.width = n[k] / mx * 100 + '%'; li.style.setProperty('--k', A.css[k]); add(b, el('span', 0, +k === i ? 'In this layer' : A.names[k]), el('em', 0, n[k]), g); b.onclick = function () { layer(+k); }; li.append(b); t.append(li); }); d.append(t);
    info.append(d); where(); refit();
  }
  function rel(o) {
    var u = el('ul', 'rl'); A.links.forEach(function (l) { if (l.hid || l.a !== o && l.b !== o) return; var out = l.a === o, x = out ? l.b : l.a, li = el('li'), b = el('button'); b.style.setProperty('--k', A.css[x.layer]); if (out) add(b, l.words + ' ', el('b', 0, x.name)); else add(b, el('b', 0, x.name), ' ' + l.words + ' this'); b.onclick = function () { item(x.id); }; li.append(b); u.append(li); }); return u;
  }
  function facts(o) { var t = el('dl', 'fd'); DEEP[o.id][1].forEach(function (a) { var r = el('div'); add(r, el('dt', 0, a[0]), el('dd', 0, a[1])); t.append(r); }); return t; }
  function mark(id) { M.clear(); S.sel = id; S.trace = A.near(id); S.pairs = {}; A.links.forEach(function (l) { if (!l.hid && (l.a.id === id || l.b.id === id)) S.pairs[l.a.id + l.b.id] = 1; }); }
  function item(id) {
    var o = A.by[id]; reset(); sel = id; lay = o.layer; delete S.hide[lay]; S.focus = lay; S.out = S.shape === 'stack' ? lay : -1; mark(id); info.replaceChildren(); var d = el('div'); d.style.setProperty('--k', A.css[lay]);
    d.append(el('p', 'ly', A.names[lay]), el('h2', 0, o.name), el('p', 'w', DEEP[id][0])); var act = el('div', 'fa'), tt = btn('', 'Show what it touches', function () { touchy = !touchy; S.out = touchy || S.shape !== 'stack' ? -1 : lay; tt.setAttribute('aria-pressed', touchy); Object.keys(S.trace).forEach(function (k) { delete S.hide[A.by[k].layer]; }); eyes(); refit(); }); add(act, btn('go', 'Look inside', function () { open(id); }), tt); tt.setAttribute('aria-pressed', 'false'); if (DEEP[id][4]) d.append(el('p', 'w2', DEEP[id][4])); d.append(act, facts(o)); if (DEEP[id][3]) { var ra = el('a', 'rall', 'Read setup, tasks and products'); ra.href = '../#lib/cap/' + id; d.append(ra); }
    var r = rel(o); d.append(el('h3', 0, r.childNodes.length + ' links')); d.append(r); info.append(d); where(); refit();
  }
  function open(id) {
    var o = A.by[id], D = DEEP[id], L = A.layers[o.layer].list, k = L.indexOf(o); reset(); sel = id; lay = o.layer; delete S.hide[lay]; S.focus = lay; S.out = S.shape === 'stack' ? lay : -1; A.inside(id, D[2]); info.replaceChildren(); var d = el('div'), u = el('ol', 'pts'); d.style.setProperty('--k', A.css[lay]);
    d.append(el('p', 'ly', 'Inside'), el('h2', 0, o.name), el('p', 'w', D[0]), el('h3', 0, o.layer ? 'How it works' : 'How we protect it')); D[2].forEach(function (p, i) { var li = el('li'), b = el('button'); add(b, el('b', 0, p[0]), el('span', 0, p[1] + '.')); b.onclick = function () { part(i); }; li.append(b); u.append(li); pt[i].replaceChildren(el('b', 0, i + 1 + '. ' + p[0]), el('span', 0, p[1])); pt[i].style.setProperty('--k', A.css[lay]); }); d.append(u); d.append(facts(o));
    var nx = el('div', 'fa'); add(nx, btn('', L[(k + L.length - 1) % L.length].name, function () { open(L[(k + L.length - 1) % L.length].id); }, 0, 'Previous: ' + L[(k + L.length - 1) % L.length].name), btn('', L[(k + 1) % L.length].name, function () { open(L[(k + 1) % L.length].id); }, 0, 'Next: ' + L[(k + 1) % L.length].name)); nx.classList.add('nx'); d.append(nx); info.append(d); where(); refit(); auto = calm ? -99 : 0; ptn = -1;
  }
  var auto = -99, ptn = -1; function part(i, soft) { var I = A.IN(); if (!I) return; if (!soft) auto = -99; ptn = i; I.hot = i; [].forEach.call(info.querySelectorAll('.pts li'), function (l, k) { l.classList.toggle('now', k === i); }); pt.forEach(function (d, k) { d.classList.toggle('now', k === i); }); M.poke(); }
  /* ---- flows and attacks: one step after the other ---- */
  var ST = null, labs = [0, 1, 2, 3].map(function () { var d = el('div', 'slab'); chips.append(d); return d; }); function stopStory() { ST = null; S.flip = null; fx.classList.remove('bad'); }
  function story(kind, i) {
    reset(); lay = -1; S.focus = -1; S.out = -1; S.hide = {}; var L = kind === 'flow' ? MAP.flows : MAP.attacks, d = el('div'), pk = el('div', 'pickl'), o = el('ol', 'pts st'), F = L[i]; ST = { kind: kind, i: i, k: 0, t: 0, on: !calm, s: F.s }; fx.classList.toggle('bad', kind === 'attack'); info.replaceChildren(); d.style.setProperty('--k', kind === 'flow' ? '#5cdcc9' : '#ff8f86');
    d.append(el('h2', 0, kind === 'flow' ? 'Security flows' : 'Attacks')); L.forEach(function (x, j) { var b = btn('', x.n, function () { story(kind, j); }); b.setAttribute('aria-pressed', j === i); pk.append(b); }); d.append(pk); if (F.h) d.append(el('p', 'w', F.h));
    F.s.forEach(function (x, j) { var li = el('li'), b = el('button'); add(b, el('b', 0, x[2]), el('span', 0, x[3])); if (x[4]) { var q = el('span', 'dfs'); x[4].forEach(function (c) { q.append(el('em', 0, A.by[c].name)); }); b.append(q); } b.onclick = function () { ST.on = false; lab(); step(j); }; li.append(b); o.append(li); }); d.append(o);
    var pl = el('div', 'fa'), pp = btn('go', 'Pause', function () { ST.on = !ST.on; if (ST.on && ST.k === ST.s.length - 1) step(0); lab(); }); function lab() { pp.firstChild.textContent = ST.on ? 'Pause' : 'Play'; } add(pl, btn('', 'Back', function () { ST.on = false; lab(); step(Math.max(0, ST.k - 1)); }), pp, btn('', 'Next', function () { ST.on = false; lab(); step(Math.min(ST.s.length - 1, ST.k + 1)); })); d.append(pl); if (F.h) d.append(el('p', 'w2', 'The names under each step are the defences that can stop it.')); info.append(d); lab(); where(); step(0); refit();
  }
  function step(k) { ST.k = k; ST.t = 0; var t = {}, p = {}, f = {}; ST.s.forEach(function (x, j) { if (j > k) return; [x[0], x[1]].forEach(function (id) { t[id] = t[id] || .75; }); if (x[0] !== x[1]) { p[x[0] + x[1]] = 1; A.links.forEach(function (l) { if (l.a.id === x[1] && l.b.id === x[0]) f[l.a.id + l.b.id] = 1; }); } }); var c = ST.s[k]; t[c[1]] = 1; if (c[4]) c[4].forEach(function (id) { t[id] = 1; p[c[1] + id] = 1; }); S.sel = null; S.trace = t; S.pairs = p; S.flip = f; [].forEach.call(info.querySelectorAll('.pts li'), function (l, j) { l.classList.toggle('now', j === k); l.classList.toggle('done', j < k); }); var n = info.querySelector('.pts .now'); if (n && info.scrollHeight > info.clientHeight) info.scrollTo({ top: Math.max(0, n.offsetTop - info.clientHeight * .45), behavior: calm ? 'auto' : 'smooth' }); M.poke(); }
  function up() { if (fx.classList.contains('lays') || fx.classList.contains('sets')) fx.classList.remove('lays', 'sets'); else if (S.inside) item(sel); else if (ST) whole(); else if (sel) layer(lay); else if (lay > -1) whole(); else shut(); }
  function shape(s) { S.shape = s; fx.dataset.shape = s; root.classList.toggle('flatmap', s === 'flat'); for (var k in sb) sb[k].setAttribute('aria-pressed', k === s); rOpen.r.value = wide[s]; rOpen.classList.toggle('dead', s === 'flat'); rOpen.r.disabled = s === 'flat'; S.out = s === 'stack' && lay > -1 && !touchy ? lay : -1; gap(); refit(); }

  /* ---- each frame: details that appear when you are near ---- */
  M.tick = function (dt) {
    var z = A.size(), near = S.inside ? 0 : 1, used = [], f = 1 - Math.exp(-dt * 9), cx = z.w * (.5 - S.ox), cy = z.h * (.5 - S.oy), list = [], L = small ? 0 : side.offsetWidth + 14, R = small || info.hidden ? z.w : z.w - info.offsetWidth - 14; pct.textContent = Math.round(base / C.dist * 100) + '%';
    labs.forEach(function (d, i) { var o = ST && A.nodes.filter(function (n) { return S.trace && S.trace[n.id] === 1; })[i]; d.style.opacity = o ? 1 : 0; if (!o) return; if (d.textContent !== o.name) d.textContent = o.name; d.style.setProperty('--k', ST.kind === 'attack' && !o.layer ? '#ff8f86' : '#8fe6da'); var q = A.project(o, 5.6); q.x = clamp(q.x, 80, z.w - 80); labs.slice(0, i).forEach(function (p) { if (+p.style.opacity && Math.abs(p.qx - q.x) < 150 && Math.abs(p.qy - q.y) < 25) q.y = p.qy - 27; }); d.qx = q.x; d.qy = q.y; d.style.transform = 'translate(' + clamp(q.x, 60, z.w - 60).toFixed(1) + 'px,' + q.y.toFixed(1) + 'px) translate(-50%,-100%)'; });
    if (ST && ST.on && !document.hidden) { ST.t += dt; if (ST.t > (ST.k === ST.s.length - 1 ? 5 : 2.7)) step((ST.k + 1) % ST.s.length); }
    if (auto > -90 && A.IN()) { auto += dt; if (auto > 1.6) { auto -= 2.4; part((ptn + 1) % 5, true); } }
    if (near) A.nodes.forEach(function (o) { var l = A.layers[o.layer]; if (o.id === sel || l.show < .7 || l.v < .9 || (S.focus > -1 && !touchy && o.layer !== S.focus) || (S.trace && !S.trace[o.id])) return; var p = A.under(o); if (!p.on || p.u * S.spread < (small ? 19 : 23)) return; p.o = o; p.d = Math.hypot(p.x - cx, p.y - cy) - (o.id === sel ? 9e3 : 0); list.push(p); });
    list.sort(function (a, b) { return a.d - b.d; }); A.nodes.forEach(function (o) { o.want = 0; });
    list.forEach(function (p) { var w = clamp(p.u * 5.9 * S.spread, 118, 230), h = 92, x = p.x - w / 2, y = p.y; if (x < L || x + w > R || y < 70 || y + 84 > z.h - 74) return; if (used.some(function (u) { return x < u[0] + u[2] - 4 && x + w > u[0] + 4 && y < u[1] + u[3] && y + h > u[1]; })) return; used.push([x, y, w, h]); p.o.want = 1; p.o.chip.style.width = w.toFixed(0) + 'px'; p.o.chip.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)'; });
    A.nodes.forEach(function (o) { if (!o.want && o.ch < .01) return; o.ch += (o.want - o.ch) * (calm ? 1 : f); o.chip.style.opacity = o.ch < .02 ? 0 : o.ch.toFixed(2); });
    if (S.inside) pt.forEach(function (d, i) { var p = A.partAt(i); d.style.opacity = clamp((p.k - .75) * 5, 0, 1); d.style.transform = 'translate(' + p.x.toFixed(1) + 'px,' + p.y.toFixed(1) + 'px) translate(-50%,0)'; });
  };

  /* ---- hands ---- */
  var P = {}, np = 0, pd = null, lt = 0, lid = null; function ui(e) { return e.target.closest && e.target.closest('.fx'); }
  function two() { var k = Object.keys(P).map(function (i) { return P[i]; }), a = k[0], b = k[1]; return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.hypot(a.x - b.x, a.y - b.y) || 1 }; }
  voyage.addEventListener('pointerdown', function (e) { if (!on || ui(e)) return; P[e.pointerId] = { x: e.clientX, y: e.clientY }; np = Object.keys(P).length; S.quick = true; pd = np === 1 ? { x: e.clientX, y: e.clientY, m: 0, mv: tool === 'move' || e.button === 2 || e.button === 1 || e.shiftKey } : null; if (np === 2) P.q = null; try { voyage.setPointerCapture(e.pointerId); } catch (x) { } if (e.button === 1) e.preventDefault(); });
  var pin = null; voyage.addEventListener('pointermove', function (e) { var p = P[e.pointerId]; if (!on || !p) return; var dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; delete P.q; if (Object.keys(P).length === 2) { var t = two(); if (pin) { pan(t.x - pin.x, t.y - pin.y); zoom(pin.d / t.d, { clientX: t.x, clientY: t.y }); } pin = t; return; } if (!pd) return; pd.m = Math.max(pd.m, Math.hypot(e.clientX - pd.x, e.clientY - pd.y)); if (pd.m > 5) pd.mv ? pan(dx, dy) : spin(dx, dy); });
  function end(e) { if (!P[e.pointerId]) return; delete P[e.pointerId]; delete P.q; pin = null; if (on && e.type === 'pointerup' && pd && pd.m < 7 && e.button !== 2 && !Object.keys(P).length) tap(e); if (!Object.keys(P).length) pd = null; }
  voyage.addEventListener('pointerup', end); voyage.addEventListener('pointercancel', end); voyage.addEventListener('contextmenu', function (e) { if (on) e.preventDefault(); });
  function tap(e) {
    fx.classList.remove('lays', 'sets'); var now = performance.now(), dbl = now - lt < 420; lt = now; if (S.inside) { var i = A.pickPart(e); if (i > -1) part(i); return; }
    if (dbl && lid) { lt = 0; return open(lid); } var id = A.pick(e); lid = id; if (id) return item(id); var l = A.pickLayer(e); if (l < 0) return; if (dbl) return zoom(.55, e); if (l !== lay || sel) layer(l);
  }
  voyage.addEventListener('wheel', function (e) { if (!on) return; e.preventDefault(); var d = e.deltaY * (e.deltaMode ? 24 : 1); zoom(Math.exp(clamp(d * (e.ctrlKey ? .011 : .0016), -.4, .4)), e); }, { passive: false });
  fx.addEventListener('wheel', function (e) { if (e.ctrlKey) e.preventDefault(); }, { passive: false });
  document.addEventListener('keydown', function (e) {
    if (!on) return; if (e.key === 'Tab') { var f = [].filter.call(fx.querySelectorAll('button,select,input'), function (x) { return x.offsetWidth && !x.disabled; }), a = f.indexOf(document.activeElement); if (e.shiftKey ? a <= 0 : a === f.length - 1 || a < 0) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } return; }
    if (e.key === 'Escape') { e.preventDefault(); return up(); } if (/INPUT|SELECT/.test(e.target.tagName) || e.metaKey || e.ctrlKey || e.altKey) return; var k = { ArrowLeft: [60, 0], ArrowRight: [-60, 0], ArrowUp: [0, 60], ArrowDown: [0, -60] }[e.key];
    if (k) { if (info.contains(e.target) && k[1]) return; e.preventDefault(); S.quick = false; e.shiftKey ? spin(-k[0] * .7, -k[1] * .7) : pan(k[0], k[1]); } else if (e.key === '+' || e.key === '=') zoom(1 / 1.35); else if (e.key === '-') zoom(1.35); else if (e.key === '0') refit(); else if (/^[1-8]$/.test(e.key)) layer(+e.key - 1);
  });

  /* ---- open and close ---- */
  function shut() { location.href = '../#layers'; }
  function start(to) {
    on = true; small = innerWidth < 851 || innerWidth / innerHeight < .85; fx.hidden = false; root.classList.add('mapon'); A.drag.az = A.drag.el = 0; A.drag.z = 1; Object.assign(S, { free: true, grow: 8, step: 3, breathe: 0, spin: 0, focus: -1, shape: 'stack', spread: 1, glass: .74, hide: {}, out: -1, links: true, quick: false }); settool('turn'); shape('stack'); if (!to) whole();
    setTimeout(function () { if (!to) shape('stairs'); else { shape('stairs'); if (/^[1-8]$/.test(to)) layer(+to - 1); else if (/^(flow|attack)-\d$/.test(to)) story(to.split('-')[0], Math.min(5, +to.split('-')[1])); else item(to); } }, calm ? 0 : 900);
  }
  addEventListener('resize', function () { small = innerWidth < 851 || innerWidth / innerHeight < .85; setTimeout(refit, 60); });
  var h = /^#map=([a-z]+(?:-\d)?|[1-8])$/.exec(location.hash), to = h && h[1]; start(to && (/^\d$|-\d$/.test(to) || A.by[to]) ? to : '');
  window.__full = { story: story, step: step, item: item, layer: layer, open: open, shape: shape, zoom: zoom, whole: whole, up: up, part: part, S: S, C: C, state: function () { return { on: on, sel: sel, lay: lay, small: small, st: ST }; } };
})();
