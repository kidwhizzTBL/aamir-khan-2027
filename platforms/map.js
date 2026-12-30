/* The living map of the platforms: six maps on one engine. Layers open, widen and lie flat. Each item opens, and links go from platform to platform. */
(function () {
  'use strict';
  var P = window.PMAP, $ = function (i) { return document.getElementById(i); }, root = document.documentElement, cv = $('stack'), sea = $('sea3'), openers = [].slice.call(document.querySelectorAll('[data-pm]')), calm = matchMedia('(prefers-reduced-motion: reduce)').matches, touch = matchMedia('(hover:none)').matches;
  function fail() { root.classList.add('no3d'); openers.forEach(function (b) { b.hidden = true; }); }
  if (!P || !window.createAtlas || !window.THREE) return fail();
  var A = null, S, C, N, cur = 'all', on = false, small = false, pushed = false, back = null, sel = null, lay = -1, req = -1, tool = 'turn', wide = { stack: 62, stairs: 45, flat: 0 }, vis = true, dirty = 3, hov = null, at = 0, ht = 0;
  function clamp(x, a, b) { return Math.min(b, Math.max(a, x)); }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; if (t === 'button') e.type = 'button'; return e; }
  function add(p) { for (var i = 1; i < arguments.length; i++) p.append(arguments[i]); return p; }
  function low(s) { return /^[A-Z][A-Z]/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1); }
  function poke() { dirty = 4; }
  var KN = { std: 'Open standards' }, KC = { std: '#b9a4ff' }; P.order.forEach(function (k) { KN[k] = P.maps[k].n; KC[k] = P.maps[k].c; });
  function gid(id) { return cur === 'all' ? id : cur + '.' + id; } function plat(g) { return g.split('.')[0]; } function own(g) { return g.split('.')[1]; } function info1(id) { return P.items[gid(id)]; }
  var IC = { eye: '<path d="M2 12s3.600-6.500 10-6.500S22 12 22 12s-3.600 6.500-10 6.500S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', off: '<path d="M4 4l16 16M9.500 5.800A10 10 0 0 1 12 5.500c6.400 0 10 6.500 10 6.500a17 17 0 0 1-3 3.700M6 7.600A17 17 0 0 0 2 12s3.600 6.500 10 6.500a10 10 0 0 0 4-.8"/>', x: '<path d="M5 5l14 14M19 5L5 19"/>', fit: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>', turn: '<path d="M4 12a8 4 0 1 0 8-4M12 8l3-3M12 8l3 3"/>', move: '<path d="M12 3v18M3 12h18M12 3l-2.500 2.500M12 3l2.500 2.500M12 21l-2.500-2.500M12 21l2.500-2.500M3 12l2.500-2.500M3 12l2.500 2.500M21 12l-2.500-2.500M21 12l-2.500 2.500"/>', layers: '<path d="M12 3l9 5-9 5-9-5zM3 12.500l9 5 9-5M3 17l9 5 9-5"/>', set: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>', play: '<path d="M7 4l13 8-13 8z"/>', stop: '<path d="M8 5v14M16 5v14"/>' };
  function ic(n) { var s = el('span', 'm-ic'); s.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + IC[n] + '</svg>'; return s; }
  function btn(c, text, fn, icon, label) { var b = el('button', c); if (icon) b.append(ic(icon)); if (text) b.append(el('span', 0, text)); if (label) { b.setAttribute('aria-label', label); b.title = label; } b.onclick = fn; return b; }

  /* ---- build one map, and keep the same camera ---- */
  var tagbox = $('mtags'), tags = [], tip = el('div', 'm-tip'), chips = el('div'), pt = [0, 1, 2, 3].map(function () { return el('div', 'm-part'); }), pins = [1, 2, 3, 4, 5, 6, 7].map(function (n) { return el('div', 'm-pin', n); });
  function make(k) {
    var m = P.maps[k], old = A, c = old && Object.assign({}, old.C), R = old && old.renderer; if (old) old.dispose();
    var a = null; try { a = window.createAtlas(cv, { data: m, css: m.css, names: m.names, renderer: R || undefined, offset: .2, lift: .035 }); } catch (e) { console.warn('3D view unavailable', e); } if (!a) return false;
    A = a; S = A.S; C = A.C; N = m.layers.length; cur = k; sel = null; lay = -1; req = -1; hov = null; if (c) ['az', 'el', 'dist', 'x', 'y', 'z', 'gap', 'spread', 'glass', 'ox', 'oy'].forEach(function (q) { C[q] = c[q]; }); C.grow = calm ? N : old ? .6 : 0;
    tagbox.replaceChildren(); tags = m.names.map(function (t, i) { var d = el('div', 'm-ltag', t); d.style.color = m.css[i]; tagbox.append(d); return d; }); chips.replaceChildren(); A.nodes.forEach(function (o) { var q = info1(o.id), h = el('div', 'm-chip'); h.style.setProperty('--k', A.css[o.layer]); add(h, el('p', 0, q.f), add(el('p', 'm-r'), el('i', 0, /^To /.test(q.b) ? 'Use it ' : 'For '), low(q.b))); chips.append(h); o.chip = h; o.ch = 0; }); add(tagbox, chips); pt.forEach(function (d) { d.style.opacity = 0; tagbox.append(d); }); pins.forEach(function (d) { d.style.opacity = 0; tagbox.append(d); }); tagbox.append(tip);
    root.style.setProperty('--pk', m.c); poke(); return true;
  }
  if (!make('all')) return fail(); sea.classList.add('live');

  /* ---- the opening view: the stack turns, and one request runs through it ---- */
  var ptab = [].slice.call(document.querySelectorAll('#mswitch button')), say = $('msay');
  function calmview() { var pt9 = innerWidth / innerHeight < .85 || innerWidth < 851; Object.assign(S, { free: false, grow: N, gap: N === 7 ? 6.1 : 7.2, step: 3, az: -.5, el: .33, dist: pt9 ? 132 : 122, y: N === 7 ? 17.4 : 17, x: 0, z: 0, focus: -1, breathe: .4, spin: .13, shape: 'stack', spread: 1, glass: .93, hide: {}, out: -1, links: true, quick: false }); }
  function trace(f, n) { var t = {}, p = {}, fl = {}; for (var i = 0; i <= n; i++) { t[f[i][0]] = 1; if (i) { var a = f[i - 1][0], b = f[i][0]; p[a + b] = 1; A.links.forEach(function (l) { if (l.a.id === b && l.b.id === a) fl[a === b ? '' : l.a.id + l.b.id] = 1; }); } } S.trace = t; S.pairs = p; S.flip = fl; S.sel = f[n][0]; }
  function clear() { S.trace = S.pairs = S.flip = S.sel = null; }
  function herostep(n) { at = n; var m = P.maps[cur], f = m.flow; if (n < 0) { clear(); say.replaceChildren(el('b', 0, m.ask), el('span', 0, 'One request, seven steps. Watch it move through the map.')); return; } trace(f, n); say.replaceChildren(el('b', 0, (n + 1) + '. ' + f[n][1]), el('span', 0, f[n][4] + '. ' + f[n][2])); }
  function herotabs() { ptab.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.k === cur); }); $('mopen').querySelector('span').textContent = cur === 'all' ? 'Open the map' : 'Open the ' + P.maps[cur].n + ' map'; }
  function heroset(k) { if (k !== cur) make(k); calmview(); herotabs(); ht = 0; herostep(calm ? 6 : -1); poke(); }
  ptab.forEach(function (b) { b.onclick = function () { heroset(b.dataset.k); }; });

  /* ---- the frame around the open map ---- */
  var fx = el('div', 'm-fx'); fx.hidden = true; fx.setAttribute('role', 'dialog'); fx.setAttribute('aria-modal', 'true'); fx.setAttribute('aria-label', 'The map of the AI platforms');
  var bar = el('div', 'm-bar'), crumb = el('nav', 'm-crumb'), find = el('select', 'm-sel'), quit = btn('m-q', 'Close', shut, 'x'), sw = el('div', 'm-seg m-sw'), swb = {}; crumb.setAttribute('aria-label', 'Where you are'); find.setAttribute('aria-label', 'Find an item on all maps'); sw.setAttribute('role', 'group'); sw.setAttribute('aria-label', 'Platform');
  P.order.forEach(function (k) { swb[k] = btn('', P.maps[k].n, function () { swap(k); }); swb[k].style.setProperty('--k', P.maps[k].c); sw.append(swb[k]); });
  find.append(new Option('Find an item', '')); P.order.slice(1).concat('std').forEach(function (k) { var g = el('optgroup'); g.label = KN[k]; Object.keys(P.items).forEach(function (i) { if (plat(i) === k) g.append(new Option(P.items[i].n, i)); }); find.append(g); }); find.onchange = function () { if (this.value) jump(this.value); }; add(bar, sw, find, quit);
  var side = el('div', 'm-side'), rows = [], ul = el('ul'), sh = el('div', 'm-sh'); add(sh, el('h2', 0, 'Layers'), btn('m-t2', 'Show all', function () { S.hide = {}; eyes(); if (!S.inside) refit(); })); add(side, sh, ul);
  function layers() { ul.replaceChildren(); rows = []; for (var q = N - 1; q >= 0; q--) (function (i) { var li = el('li'), b = btn('m-lb', A.names[i], function () { layer(i); }), e = btn('m-eye', '', function () { S.hide[i] ? delete S.hide[i] : S.hide[i] = 1; if (S.hide[i] && lay === i) whole(); eyes(); poke(); }, 'eye'); li.style.setProperty('--k', A.css[i]); b.append(el('i', 0, A.layers[i].list.length)); add(li, b, e); ul.append(li); rows[i] = { li: li, b: b, e: e }; })(q); }
  var info = el('aside', 'm-info'); info.setAttribute('aria-live', 'polite');
  var dock = el('div', 'm-dock'), shapes = el('div', 'm-seg'), sb = {}; shapes.setAttribute('role', 'group'); shapes.setAttribute('aria-label', 'Shape of the map'); [['stairs', 'Stairs'], ['stack', 'Stack'], ['flat', 'Flat']].forEach(function (s) { sb[s[0]] = btn('', s[1], function () { shape(s[0]); }); shapes.append(sb[s[0]]); });
  function range(text, v, fn) { var w = el('label', 'm-rg'), r = el('input'); r.type = 'range'; r.min = 0; r.max = 100; r.value = v; r.oninput = function () { fn(+r.value); poke(); }; add(w, el('span', 0, text), r); w.r = r; return w; }
  var rOpen = range('Open', 45, function (v) { wide[S.shape] = v; gap(); follow(); }), rWide = range('Widen', 0, function (v) { S.spread = 1 + v / 100 * 1.4; follow(); }), rGlass = range('See through', 25, function (v) { S.glass = .95 - v / 100 * .85; });
  var sl = el('div', 'm-sl'), lk = btn('m-tog', 'Links', function () { S.links = !S.links; lk.setAttribute('aria-pressed', S.links); poke(); }); lk.setAttribute('aria-pressed', 'true'); add(sl, rOpen, rWide, rGlass, lk);
  var mv = el('div', 'm-seg m-tool'), tb = {}; mv.setAttribute('role', 'group'); mv.setAttribute('aria-label', 'What a drag does'); ['turn', 'move'].forEach(function (t) { tb[t] = btn('', t === 'turn' ? 'Turn' : 'Move', function () { settool(t); }, t); mv.append(tb[t]); });
  var zm = el('div', 'm-z'), pct = el('output', 0, '100%'); add(zm, btn('m-zb', '−', function () { zoom(1.35); }, 0, 'Zoom out'), pct, btn('m-zb', '+', function () { zoom(1 / 1.35); }, 0, 'Zoom in'), btn('m-zb', '', function () { refit(); }, 'fit', 'Fit to the screen'));
  var rq = btn('m-req', 'Follow a request', function () { req > -1 ? whole() : request(0, true); }, 'play'), bl = btn('m-pb', 'Layers', function () { fx.classList.toggle('m-lays'); fx.classList.remove('m-sets'); }, 'layers'), bs = btn('m-pb', 'Adjust', function () { fx.classList.toggle('m-sets'); fx.classList.remove('m-lays'); }, 'set');
  add(dock, bl, rq, shapes, mv, sl, bs); add(fx, bar, crumb, side, info, zm, dock); document.body.append(fx);
  function settool(t) { tool = t; for (var k in tb) tb[k].setAttribute('aria-pressed', k === t); sea.style.cursor = t === 'move' ? 'move' : ''; }

  /* ---- camera ---- */
  function gap() { var v = wide[S.shape] / 100; S.gap = S.shape === 'stack' ? 3 + v * 19 : S.shape === 'stairs' ? v * 14 : v * 10; }
  function free() { var z = A.size(), L = small ? 0 : side.offsetWidth + 24, R = small || !info.offsetWidth ? 0 : info.offsetWidth + 24, T = small ? 104 : 112, B = small ? (info.childNodes.length && !info.hidden ? info.offsetHeight + 66 : 76) : 92; S.ox = (R - L) / 2 / z.w; S.oy = (B - T) / 2 / z.h; return [(z.w - L - R) / z.w * (small ? .96 : .93), (z.h - T - B) / z.h * .95]; }
  var base = 100, touchy = false; function look(v) { S.quick = false; ['x', 'y', 'z', 'dist', 'az', 'el'].forEach(function (k) { S[k] = v[k]; }); base = v.dist; poke(); }
  function shown() { var o = []; for (var i = 0; i < N; i++) if (!S.hide[i]) o.push(i); return o; }
  function ang() { return S.shape === 'flat' ? [0, small ? 1.3 : 1.12] : S.shape === 'stairs' ? [small ? 0 : -.12, small ? .72 : .6] : [-.5, .36]; }
  function refit() {
    if (!on) return; var f, a = ang(); info.hidden = !info.childNodes.length; S.lean = small ? 0 : 7.5; f = free(); S.tagmax = small ? A.size().w - 60 : A.size().w - (info.hidden ? 0 : info.offsetWidth) - 100;
    if (S.inside) { var o = A.by[S.inside], h = A.home(o), y = h[1] + A.RISE; return look(A.fit([[-11.5, 0, -1], [11.5, 0, -1], [-6, 0, 10], [6, 0, 10], [0, 8.5, -2.6]].map(function (p) { return [h[0] + p[0], y + p[1], h[2] + p[2]]; }), 0, small ? .62 : .5, f[0], f[1])); }
    if (req > -1 || (S.trace && touchy)) { var l = []; (req > -1 ? P.maps[cur].flow.map(function (x) { return x[0]; }) : Object.keys(S.trace)).forEach(function (id) { var h = A.home(A.by[id]); [-4, 4].forEach(function (x) { l.push([h[0] + x, h[1], h[2] + 4], [h[0] + x, h[1] + 6, h[2] - 3]); }); }); return look(A.fit(l, a[0], a[1], f[0] * .92, f[1] * .92)); }
    if (sel) { var n = A.home(A.by[sel]), w = (small ? 6.5 : 11.5) * S.spread; return look(A.fit([[n[0] - w, n[1], n[2] - 3], [n[0] + w, n[1], n[2] - 3], [n[0] - w, n[1], n[2] + 6 * S.spread], [n[0] + w, n[1] + 5, n[2] + 6 * S.spread]], 0, .82, f[0], f[1])); }
    if (lay > -1) return look(A.fit(A.box([lay]), 0, small ? 1.1 : .92, f[0], f[1])); var s = shown(); look(A.fit(A.box(s.length ? s : [0]), a[0], a[1], f[0], f[1]));
  }
  var ft = 0; function follow() { clearTimeout(ft); ft = setTimeout(refit, 60); }
  function zoom(k, e) { S.quick = !!e; var d = clamp(S.dist * k, 11, 460), r = d / S.dist; if (e) { var p = A.ground(e); S.x += (p.x - S.x) * (1 - r); S.y += (p.y - S.y) * (1 - r); S.z += (p.z - S.z) * (1 - r); } S.dist = d; poke(); }
  function pan(dx, dy) { var u = 2 * Math.tan(.2618) * S.dist / A.size().h, a = A.axes(S.az, S.el); S.x += (-a.r[0] * dx + a.u[0] * dy) * u; S.y += (-a.r[1] * dx + a.u[1] * dy) * u; S.z += (-a.r[2] * dx + a.u[2] * dy) * u; poke(); }
  function spin(dx, dy) { S.az -= dx * .0062; S.el = clamp(S.el + dy * .005, .07, 1.52); poke(); }

  /* ---- levels: the map, one layer, one item, the inside, one request ---- */
  var auto = -99, ptn = -1, play = -99;
  function eyes() { rows.forEach(function (r, i) { var h = !!S.hide[i]; r.li.classList.toggle('m-no', h); r.li.classList.toggle('m-now', i === lay); r.e.replaceChildren(ic(h ? 'off' : 'eye')); r.e.setAttribute('aria-label', (h ? 'Show ' : 'Hide ') + A.names[i]); r.e.title = (h ? 'Show' : 'Hide') + ' this layer'; if (i === lay) r.b.setAttribute('aria-current', 'true'); else r.b.removeAttribute('aria-current'); }); }
  function reset() { clear(); A.inside(null); touchy = false; sel = null; req = -1; play = auto = -99; hover(null); pt.forEach(function (d) { d.style.opacity = 0; }); pins.forEach(function (d) { d.style.opacity = 0; }); rq.setAttribute('aria-pressed', 'false'); rq.lastChild.textContent = 'Follow a request'; }
  function where() {
    crumb.replaceChildren(); var o = sel && A.by[sel], l = [[cur === 'all' ? 'All five platforms' : P.maps[cur].n, whole]]; if (req > -1) l.push(['One request', null]); if (lay > -1) l.push([A.names[lay], function () { layer(lay); }]); if (o) l.push([o.name, function () { item(sel); }]); if (S.inside) l.push(['Inside', null]);
    l.forEach(function (x, i) { var last = i === l.length - 1, b = el(last ? 'b' : 'button', 0, x[0]); if (!last) b.onclick = x[1]; crumb.append(b); }); eyes(); find.value = sel ? gid(sel) : ''; fx.classList.remove('m-lays', 'm-sets'); info.scrollTop = 0; crumb.scrollLeft = 1e4; P.order.forEach(function (k) { swb[k].setAttribute('aria-pressed', k === cur); });
    if (on) history.replaceState(history.state, '', '#map=' + (sel ? gid(sel) : cur) + (req > -1 ? '~request' : ''));
  }
  function panel(k) { var d = el('div'); d.style.setProperty('--k', k); info.replaceChildren(d); return d; }
  function rowdl(L) { var t = el('dl', 'm-fd'); L.forEach(function (a) { add(t, add(el('div'), el('dt', 0, a[0]), el('dd', 0, a[1]))); }); return t; }
  function list(L) { var u = el('ul', 'm-rl'); L.forEach(function (x) { var li = el('li'), b = el('button'); b.style.setProperty('--k', x.k); x.parts.forEach(function (p) { b.append(p); }); if (x.note) b.append(el('small', 0, x.note)); b.onclick = x.go; if (x.over) { b.onmouseenter = function () { hover(x.over); }; b.onmouseleave = function () { hover(null); }; } li.append(b); u.append(li); }); return u; }
  function whole() {
    reset(); lay = -1; S.focus = -1; S.out = -1; var m = P.maps[cur], d = panel(m.c), a = el('div', 'm-fa');
    if (cur === 'all') { add(d, el('h2', 0, 'Five platforms, connected'), el('p', 'm-w', 'Each plate is one platform. The plate at the bottom holds the open standards. Each light is a real connection. Select a plate or a model to read it.')); }
    else add(d, el('h2', 0, m.n + ' is ' + m.like), el('p', 'm-w', m.hi));
    a.append(btn('m-go', 'Follow a request', function () { request(0, true); }, 'play')); d.append(a);
    if (cur === 'all') { add(d, el('h3', 0, 'Open one platform')); d.append(list(P.order.slice(1).map(function (k) { return { k: KC[k], parts: [el('b', 0, KN[k])], note: P.maps[k].best, go: function () { swap(k); } }; }))); var L = P.x.filter(function (x) { return x[3]; }).length; add(d, el('p', 'm-foot', L + ' of these connections are new or in preview. The map marks them, and I ask the supplier for the status before we use them.')); }
    else { d.append(rowdl([['Strong at', m.best], ['Be careful', m.watch], ['Ask the supplier', m.q], ['I start with', m.first]])); add(d, el('h3', 0, 'What I change for you')); var v = el('ul', 'm-val'); m.v.forEach(function (x) { v.append(add(el('li'), el('s', 0, x[0]), el('b', 0, x[1]), el('span', 0, 'We measure: ' + low(x[2])))); }); d.append(v); }
    var h = el('dl', 'm-fd m-how'); add(d, el('h3', 0, 'How to move')); (touch ? [['One finger', 'Turn'], ['Two fingers', 'Zoom and move'], ['Tap', 'Select'], ['Tap twice', 'Go inside']] : [['Scroll', 'Zoom to the pointer'], ['Drag', 'Turn'], ['Right drag', 'Move'], ['Click', 'Select'], ['Double click', 'Go inside'], ['Esc', 'Go up one level']]).forEach(function (x) { add(h, add(el('div'), el('dt', 0, x[0]), el('dd', 0, x[1]))); }); d.append(h); if (small) d.classList.add('m-brief'); where(); refit();
  }
  function layer(i) {
    reset(); lay = i; delete S.hide[i]; S.focus = i; S.out = S.shape === 'stack' ? i : -1; var m = P.maps[cur], L = A.layers[i].list, d = panel(A.css[i]), n = {}, a = el('div', 'm-fa'), pk = m.keys && m.keys[i];
    add(d, el('p', 'm-ly', cur === 'all' ? (pk === 'std' ? 'Between all platforms' : 'Platform') : m.n + ', layer ' + (i + 1) + ' of ' + N), el('h2', 0, A.names[i]), el('p', 'm-w', m.say[i])); if (pk && pk !== 'std') a.append(btn('m-go', 'Open the full ' + KN[pk] + ' map', function () { swap(pk); }));
    var only = btn('', shown().length === 1 ? 'Show all layers' : 'Show only this layer', function () { var alone = shown().length === 1; S.hide = {}; if (!alone) for (var k = 0; k < N; k++) if (k !== i) S.hide[k] = 1; only.firstChild.textContent = alone ? 'Show only this layer' : 'Show all layers'; eyes(); poke(); }); a.append(only); d.append(a);
    add(d, el('h3', 0, L.length + ' items')); d.append(list(L.map(function (o) { return { k: A.css[i], parts: [el('b', 0, o.name)], note: o.fact, go: function () { item(o.id); }, over: o.id }; })));
    A.links.forEach(function (l) { if (l.hid) return; var x = l.a.layer === i ? l.b.layer : l.b.layer === i ? l.a.layer : -1; if (x > -1) n[x] = (n[x] || 0) + 1; }); var ks = Object.keys(n).sort(function (a, b) { return n[b] - n[a]; }), mx = n[ks[0]]; add(d, el('h3', 0, cur === 'all' ? 'Connections to' : 'Links to the layers')); var t = el('ul', 'm-lks'); ks.forEach(function (k) { var li = el('li'), b = el('button'), g = el('i'); g.style.width = n[k] / mx * 100 + '%'; li.style.setProperty('--k', A.css[k]); add(b, el('span', 0, +k === i ? 'In this layer' : A.names[k]), el('em', 0, n[k]), g); b.onclick = function () { layer(+k); }; li.append(b); t.append(li); }); d.append(t); where(); refit();
  }
  function cross(g) { return P.x.filter(function (x) { return x[0] === g || x[1] === g; }).map(function (x) { var out = x[0] === g, o = out ? x[1] : x[0], q = P.items[o], b = el('b', 0, q.n), t = el('em', 'm-pl', KN[plat(o)]); t.style.setProperty('--k', KC[plat(o)]); var r = { k: KC[plat(o)], parts: out ? [x[2] + ' ', b, ' ', t] : [b, ' ', t, ' ' + x[2] + ' this'], note: x[4], go: function () { jump(o); } }; if (x[3]) r.parts.push(el('em', 'm-new', 'New: check the status')); return r; }); }
  function same(g) { var out = [], s = {}; P.same.forEach(function (x) { if (x[1].indexOf(g) < 0) return; x[1].forEach(function (i) { if (i !== g && !s[i]) { s[i] = 1; out.push(i); } }); }); return out.sort(function (a, b) { return P.order.indexOf(plat(a)) - P.order.indexOf(plat(b)); }); }
  function more(d, g) {
    var L = cur === 'all' ? [] : A.links.filter(function (l) { return !l.hid && (l.a.id === own(g) || l.b.id === own(g)); }); if (L.length) { add(d, el('h3', 0, 'How it connects in ' + KN[plat(g)])); d.append(list(L.map(function (l) { var out = l.a.id === own(g), x = out ? l.b : l.a; return { k: A.css[x.layer], parts: out ? [l.words + ' ', el('b', 0, x.name)] : [el('b', 0, x.name), ' ' + l.words + ' this'], go: function () { item(x.id); }, over: x.id }; }))); }
    var X = cross(g); if (X.length) { add(d, el('h3', 0, 'How it connects to the other platforms')); d.append(list(X)); } var E = same(g); if (E.length) { add(d, el('h3', 0, 'The same job on the other platforms')); var u = el('div', 'm-same'); E.forEach(function (i) { var b = el('button'); b.style.setProperty('--k', KC[plat(i)]); add(b, el('span', 0, KN[plat(i)]), el('b', 0, P.items[i].n)); b.onclick = function () { jump(i); }; u.append(b); }); d.append(u); }
  }
  function mark(id) { clear(); S.sel = id; S.trace = A.near(id); S.pairs = {}; A.links.forEach(function (l) { if (!l.hid && (l.a.id === id || l.b.id === id)) S.pairs[l.a.id + l.b.id] = 1; }); }
  function item(id) {
    var o = A.by[id], g = gid(id), q = P.items[g]; reset(); sel = id; lay = o.layer; delete S.hide[lay]; S.focus = lay; S.out = S.shape === 'stack' ? lay : -1; mark(id); var d = panel(A.css[lay]), a = el('div', 'm-fa');
    add(d, el('p', 'm-ly', (cur === 'all' ? '' : KN[plat(g)] + ', ') + A.names[lay]), el('h2', 0, q.n), el('p', 'm-w m-big', q.f + '.')); var tt = btn('', 'Show what it touches', function () { touchy = !touchy; S.out = touchy || S.shape !== 'stack' ? -1 : lay; tt.setAttribute('aria-pressed', touchy); Object.keys(S.trace).forEach(function (k) { delete S.hide[A.by[k].layer]; }); eyes(); refit(); }); tt.setAttribute('aria-pressed', 'false'); add(a, btn('m-go', 'Look inside', function () { open(id); }), tt); d.append(a);
    add(d, el('h3', 0, 'How it does it'), el('p', 'm-w', q.h), rowdl([[/^To /.test(q.b) ? 'Use it' : 'Use it for', q.b], ['I check', q.c]])); if (cur === 'all' && plat(g) !== 'std') add(d, add(el('div', 'm-fa'), btn('', 'Find it on the ' + KN[plat(g)] + ' map', function () { swap(plat(g), own(g)); }))); more(d, g); where(); refit();
  }
  function open(id) {
    var o = A.by[id], g = gid(id), q = P.items[g], L = A.layers[o.layer].list, k = L.indexOf(o), pv = L[(k + L.length - 1) % L.length], nx = L[(k + 1) % L.length]; reset(); sel = id; lay = o.layer; delete S.hide[lay]; S.focus = lay; S.out = S.shape === 'stack' ? lay : -1; A.inside(id, q.p); var d = panel(A.css[lay]), u = el('ol', 'm-pts');
    add(d, el('p', 'm-ly', 'Inside'), el('h2', 0, q.n), el('p', 'm-w', q.h), el('h3', 0, 'How it works, in four parts')); q.p.forEach(function (p, i) { var li = el('li'), b = el('button'); add(b, el('b', 0, p[0]), el('span', 0, p[1] + (/[?.]$/.test(p[1]) ? '' : '.'))); b.onclick = function () { part(i); }; li.append(b); u.append(li); pt[i].replaceChildren(el('b', 0, i + 1 + '. ' + p[0]), el('span', 0, p[1])); pt[i].style.setProperty('--k', A.css[lay]); }); d.append(u, rowdl([[/^To /.test(q.b) ? 'Use it' : 'Use it for', q.b], ['I check', q.c]]));
    d.append(add(el('div', 'm-fa m-nx'), btn('', pv.name, function () { open(pv.id); }, 0, 'Previous: ' + pv.name), btn('', nx.name, function () { open(nx.id); }, 0, 'Next: ' + nx.name))); more(d, g); where(); refit(); auto = calm ? -99 : 0; ptn = -1;
  }
  function part(i, soft) { var I = A.IN(); if (!I) return; if (!soft) auto = -99; ptn = i; I.hot = i; [].forEach.call(info.querySelectorAll('.m-pts li'), function (l, k) { l.classList.toggle('m-now', k === i); }); pt.forEach(function (d, k) { d.classList.toggle('m-now', k === i); }); poke(); }
  function request(i, first) {
    var m = P.maps[cur], f = m.flow, was = play; if (first) { reset(); lay = -1; S.focus = -1; S.out = -1; S.hide = {}; was = calm ? -99 : 0; } req = i; play = was > -90 ? 0 : -99; rq.setAttribute('aria-pressed', 'true'); rq.lastChild.textContent = 'Back to the map'; trace(f, i); var d = panel(m.c), u = el('ol', 'm-pts m-steps');
    add(d, el('p', 'm-ly', m.n + ', one request'), el('h2', 0, m.ask)); f.forEach(function (s, k) { var li = el('li', k === i ? 'm-now' : k < i ? 'm-past' : ''), b = el('button'); add(b, el('b', 0, s[1]), el('span', 0, s[4])); b.onclick = function () { play = -99; request(k); }; li.append(b); if (k === i) add(li, add(el('div', 'm-do'), el('p', 0, s[2]), add(el('p', 'm-me'), el('b', 0, 'What I do here'), ' ' + s[3]))); u.append(li); }); d.append(u);
    var a = el('div', 'm-fa'); a.append(btn('m-go', i < 6 ? 'Next step' : 'Start again', function () { play = -99; request((i + 1) % 7); })); if (!calm) a.append(btn('', play > -90 ? 'Pause' : 'Play', function () { if (play > -90) { play = -99; request(req); } else { play = 0; request(req > 5 ? 0 : req); } }, play > -90 ? 'stop' : 'play')); a.append(btn('', 'Read ' + P.items[gid(f[i][0])].n, function () { item(f[i][0]); })); d.append(a);
    var y = info.scrollTop; where(); if (first) refit(); else { info.scrollTop = y; var nw = u.children[i]; if (nw.offsetTop < y || nw.offsetTop + nw.offsetHeight > y + info.clientHeight) info.scrollTop = nw.offsetTop - 60; }
    if (small) refit(); poke();
  }
  function up() { if (fx.classList.contains('m-lays') || fx.classList.contains('m-sets')) fx.classList.remove('m-lays', 'm-sets'); else if (S.inside) item(sel); else if (sel) layer(lay); else if (lay > -1 || req > -1) whole(); else if (cur !== 'all') swap('all'); else shut(); }
  function shape(s) { S.shape = s; root.classList.toggle('m-flat', s === 'flat'); for (var k in sb) sb[k].setAttribute('aria-pressed', k === s); rOpen.r.value = wide[s]; rOpen.classList.toggle('m-dead', s === 'flat'); rOpen.r.disabled = s === 'flat'; S.out = s === 'stack' && lay > -1 && !touchy ? lay : -1; gap(); refit(); }
  function swap(k, to) { if (k !== cur) { var s = { shape: S.shape, spread: S.spread, glass: S.glass, links: S.links }; reset(); if (!make(k)) return; Object.assign(S, s, { free: true, grow: N, step: 3 }); gap(); layers(); } to && A.by[to] ? item(to) : whole(); }
  /* go to an item: stay on this map if the item is here, or change the map */
  function jump(g) { if (cur === 'all' && A.by[g]) return item(g); plat(g) === 'std' ? swap('all', g) : swap(plat(g), own(g)); }

  /* ---- names in the scene ---- */
  function hover(id) { if (id === hov) return; hov = id; cv.style.cursor = id ? 'pointer' : ''; if (id) tip.replaceChildren(el('b', 0, A.by[id].name), el('span', 0, A.by[id].fact)); poke(); }
  function paint(dt) {
    var W = A.size().w, H = A.size().h, sm = W < 851; tags.forEach(function (d, i) { var p = A.edgeOf(i, sm), o = !S.inside && A.layers[i].show > .8 && p.v > .9 && !(sm && !S.free && p.y > H * .47) && !(S.free && p.x > S.tagmax) && !(S.free && p.y < 60) ? 1 : 0; d.style.opacity = o; d.style.transform = 'translate(' + (sm ? Math.max(4, p.x) : Math.min(p.x, W - 118)).toFixed(1) + 'px,' + (p.y + 5).toFixed(1) + 'px)' + (sm ? '' : ' translate(10px,-62%)'); });
    var o = hov && A.by[hov]; if (o) { var q = A.project(o); tip.style.transform = 'translate(' + clamp(q.x, 130, W - 130).toFixed(1) + 'px,' + Math.max(q.y, 120).toFixed(1) + 'px) translate(-50%,-100%)'; } tip.style.opacity = o ? 1 : 0;
    if (!S.free) return; var near = S.inside || req > -1 ? 0 : 1, used = [], f = 1 - Math.exp(-dt * 9), cx = W * (.5 - S.ox), cy = H * (.5 - S.oy), L = [], l0 = small ? 0 : side.offsetWidth + 14, r0 = small || info.hidden ? W : W - info.offsetWidth - 14; pct.textContent = Math.round(base / C.dist * 100) + '%';
    if (auto > -90 && A.IN()) { auto += dt; if (auto > 1.6) { auto -= 2.4; part((ptn + 1) % 4, true); } } if (play > -90 && req > -1) { play += dt; if (play > 4.6) { if (req < 6) request(req + 1); else { play = -99; request(6); } } }
    if (req > -1) { var fl = P.maps[cur].flow, sn = {}; for (var i = req; i >= 0; i--) { var id = fl[i][0], pin = pins[i]; if (sn[id]) { pin.style.opacity = 0; continue; } sn[id] = 1; var pp = A.project(A.by[id], 4.6); pin.style.opacity = 1; pin.classList.toggle('m-now', i === req); pin.style.transform = 'translate(' + pp.x.toFixed(1) + 'px,' + pp.y.toFixed(1) + 'px) translate(-50%,-70%)'; } for (i = req + 1; i < 7; i++) pins[i].style.opacity = 0; }
    if (near) A.nodes.forEach(function (o) { var l = A.layers[o.layer]; if (o.id === sel || l.show < .7 || l.v < .9 || (S.focus > -1 && !touchy && o.layer !== S.focus) || (S.trace && !S.trace[o.id])) return; var p = A.under(o); if (!p.on || p.u * S.spread < (small ? 19 : 23)) return; p.o = o; p.d = Math.hypot(p.x - cx, p.y - cy); L.push(p); });
    L.sort(function (a, b) { return a.d - b.d; }); A.nodes.forEach(function (o) { o.want = 0; });
    L.forEach(function (p) { var w = clamp(p.u * 5.9 * S.spread, 118, 230), h = 92, x = p.x - w / 2, y = p.y; if (x < l0 || x + w > r0 || y < 100 || y + 84 > H - 74) return; if (used.some(function (u) { return x < u[0] + u[2] - 4 && x + w > u[0] + 4 && y < u[1] + u[3] && y + h > u[1]; })) return; used.push([x, y, w, h]); p.o.want = 1; p.o.chip.style.width = w.toFixed(0) + 'px'; p.o.chip.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)'; });
    A.nodes.forEach(function (o) { if (!o.want && o.ch < .01) return; o.ch += (o.want - o.ch) * (calm ? 1 : f); o.chip.style.opacity = o.ch < .02 ? 0 : o.ch.toFixed(2); });
    if (S.inside) pt.forEach(function (d, i) { var p = A.partAt(i); if (!p) return; d.style.opacity = clamp((p.k - .75) * 5, 0, 1); d.style.transform = 'translate(' + p.x.toFixed(1) + 'px,' + p.y.toFixed(1) + 'px) translate(-50%,0)'; });
  }

  /* ---- hands ---- */
  var Q = {}, pd = null, lt = 0, lid = null, pin2 = null; function two() { var k = Object.keys(Q), a = Q[k[0]], b = Q[k[1]]; return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.hypot(a.x - b.x, a.y - b.y) || 1 }; } function count() { return Object.keys(Q).length; }
  cv.addEventListener('pointerdown', function (e) { Q[e.pointerId] = { x: e.clientX, y: e.clientY }; if (on) S.quick = true; pd = count() === 1 ? { x: e.clientX, y: e.clientY, m: 0, a: A.drag.az, e: A.drag.el, mv: tool === 'move' || e.button === 2 || e.button === 1 || e.shiftKey } : null; pin2 = null; if (on || e.pointerType === 'mouse') try { cv.setPointerCapture(e.pointerId); } catch (x) { } if (on && e.button === 1) e.preventDefault(); });
  cv.addEventListener('pointermove', function (e) {
    var p = Q[e.pointerId]; if (!p) { if (e.pointerType === 'mouse') hover(S.inside ? null : A.pick(e)); return; } var dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
    if (on && count() === 2) { var t = two(); if (pin2) { pan(t.x - pin2.x, t.y - pin2.y); zoom(pin2.d / t.d, { clientX: t.x, clientY: t.y }); } pin2 = t; return; } if (!pd) return; pd.m = Math.max(pd.m, Math.hypot(e.clientX - pd.x, e.clientY - pd.y));
    if (on) { if (pd.m > 5) pd.mv ? pan(dx, dy) : spin(dx, dy); } else { A.drag.az = clamp(pd.a - (e.clientX - pd.x) * .006, -1.25, 1.25); if (e.pointerType === 'mouse') A.drag.el = clamp(pd.e + (e.clientY - pd.y) * .004, -.25, .6); poke(); } }, { passive: true });
  function end(e) { if (!Q[e.pointerId]) return; delete Q[e.pointerId]; pin2 = null; if (e.type === 'pointerup' && pd && pd.m < 7 && e.button !== 2 && !count()) tap(e); if (!count()) pd = null; } cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end); cv.addEventListener('contextmenu', function (e) { if (on) e.preventDefault(); }); cv.addEventListener('pointerleave', function () { hover(null); });
  function tap(e) {
    if (!on) { var h = A.pick(e), y = h ? -1 : A.pickLayer(e); if (h || y > -1) start(cur, h || String(y + 1)); return; }
    fx.classList.remove('m-lays', 'm-sets'); var now = performance.now(), dbl = now - lt < 420; lt = now; if (S.inside) { var i = A.pickPart(e); if (i > -1) part(i); return; } if (dbl && lid) { lt = 0; return open(lid); } var id = A.pick(e); lid = id; if (id) return item(id); var l = A.pickLayer(e); if (l < 0) return; if (dbl) return zoom(.55, e); if (l !== lay || sel) layer(l);
  }
  cv.addEventListener('wheel', function (e) { if (!on) return; e.preventDefault(); var d = e.deltaY * (e.deltaMode ? 24 : 1); zoom(Math.exp(clamp(d * (e.ctrlKey ? .011 : .0016), -.4, .4)), e); }, { passive: false }); fx.addEventListener('wheel', function (e) { if (e.ctrlKey) e.preventDefault(); }, { passive: false });
  document.addEventListener('keydown', function (e) {
    if (!on) return; if (e.key === 'Tab') { var f = [].filter.call(fx.querySelectorAll('button,select,input'), function (x) { return x.offsetWidth && !x.disabled; }), a = f.indexOf(document.activeElement); if (e.shiftKey ? a <= 0 : a === f.length - 1 || a < 0) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } return; }
    if (e.key === 'Escape') { e.preventDefault(); return up(); } if (/INPUT|SELECT/.test(e.target.tagName) || e.metaKey || e.ctrlKey || e.altKey) return; var k = { ArrowLeft: [60, 0], ArrowRight: [-60, 0], ArrowUp: [0, 60], ArrowDown: [0, -60] }[e.key];
    if (k) { if (info.contains(e.target) && k[1]) return; e.preventDefault(); S.quick = false; e.shiftKey ? spin(-k[0] * .7, -k[1] * .7) : pan(k[0], k[1]); } else if (e.key === '+' || e.key === '=') zoom(1 / 1.35); else if (e.key === '-') zoom(1.35); else if (e.key === '0') refit(); else if (/^[1-7]$/.test(e.key) && +e.key <= N) layer(+e.key - 1);
  });

  /* ---- open and close ---- */
  var hush = [].slice.call(document.querySelectorAll('.top,.skip,.htext,main>section:not(#hero)')); function sizes() { small = innerWidth < 851 || innerWidth / innerHeight < .85; }
  function start(k, to, direct) {
    if (on) return; back = document.activeElement; if (k !== cur && !make(k)) return; on = true; sizes(); fx.hidden = false; root.classList.add('pmon'); hush.forEach(function (x) { x.inert = true; }); A.resize(); A.drag.az = A.drag.el = 0; A.drag.z = 1; clear(); wide = { stack: 62, stairs: small ? 14 : 45, flat: 0 };
    Object.assign(S, { free: true, grow: N, step: 3, breathe: 0, spin: 0, focus: -1, shape: 'stack', spread: 1, glass: .74, hide: {}, out: -1, links: true, quick: false }); rWide.r.value = 0; rGlass.r.value = 25; lk.setAttribute('aria-pressed', 'true'); settool('turn'); layers(); pushed = !direct; if (pushed) history.pushState({ pm: 1 }, '', '#map=' + k);
    var go = function () { if (!on) return; shape('stairs'); if (to === 'request') request(0, true); else if (/^[1-7]$/.test(to || '')) layer(+to - 1); else if (to && A.by[to]) item(to); }; shape('stack'); whole(); calm || direct ? go() : setTimeout(go, 650); quit.focus({ preventScroll: true });
  }
  function shut() { if (on && pushed && history.state && history.state.pm) history.back(); else { history.replaceState(null, '', location.pathname); stop(); } }
  function stop() { if (!on) return; reset(); on = false; fx.hidden = true; root.classList.remove('pmon', 'm-flat'); hush.forEach(function (x) { x.inert = false; }); Q = {}; sea.style.cursor = ''; A.nodes.forEach(function (o) { o.ch = 0; o.chip.style.opacity = 0; }); C.az = Math.atan2(Math.sin(C.az), Math.cos(C.az)); lay = -1; heroset(cur); C.ox = null; C.oy = 0; A.resize(); if (back && back.focus) back.focus({ preventScroll: true }); }
  addEventListener('popstate', function () { if (on && !(history.state && history.state.pm)) stop(); });
  function fromhash(direct) { var h = /^#map=([a-z]+)(?:\.([a-z0-9]+))?(~request)?$/.exec(location.hash); if (!h) return false; var k = h[1]; if (h[2]) { if (!P.items[k + '.' + h[2]]) return false; k === 'std' ? start('all', 'std.' + h[2], direct) : start(k, h[2], direct); return true; } if (!P.maps[k]) return false; start(k, h[3] ? 'request' : '', direct); return true; }
  openers.forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); var v = b.dataset.pm.split('~'), k = v[0] || cur; start(k, v[1]); }); });

  /* ---- frames ---- */
  var last = 0, slow = 0; new IntersectionObserver(function (e) { vis = e[e.length - 1].isIntersecting; poke(); }).observe($('hero'));
  function frame(now) {
    requestAnimationFrame(frame); var raw = now - last, dt = Math.min(raw / 1000, .06); last = now; if (document.hidden || (!on && !vis)) return;
    if (!on && !calm) { ht += dt; if (ht > (at < 0 ? 3.4 : at === 6 ? 5 : 2.9) && !pd) { ht = 0; herostep(at === 6 ? -1 : at + 1); } }
    if (calm) { if (dirty-- <= 0) return; A.render(.016, true); } else A.render(dt); paint(dt);
    if (!calm && raw < 220 && now > 4000) { slow = raw > 31 ? slow + 1 : Math.max(0, slow - .5); if (slow > 45) { slow = -80; A.lower(); } }
  }
  var w0 = innerWidth, h0 = innerHeight; addEventListener('resize', function () { if (!on && innerWidth === w0 && Math.abs(innerHeight - h0) < 120 && touch) return; w0 = innerWidth; h0 = innerHeight; sizes(); A.resize(); if (on) setTimeout(refit, 60); poke(); });
  if (document.fonts) { document.fonts.load('650 20px Archivo').then(function () { A.retext(); poke(); }); document.fonts.ready.then(function () { A.resize(); if (on) refit(); poke(); }); }
  cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); if (on) stop(); fail(); });
  sizes(); calmview(); herotabs(); herostep(calm ? 6 : -1); A.resize(); fromhash(true); requestAnimationFrame(function (t) { last = t; frame(t); });
  window.__pm = { start: start, stop: stop, swap: swap, jump: jump, item: item, open: open, layer: layer, request: request, whole: whole, shape: shape, heroset: heroset, herostep: herostep, A: function () { return A; }, st: function () { return { on: on, cur: cur, sel: sel, lay: lay, req: req, small: small }; }, pause: function () { play = auto = -99; ht = -1e9; } };
})();
