/* The connected brain: a 3D graph of linked notes, drawn on a 2D canvas. Data in brain.json. */
(function () {
  'use strict';
  var box = document.getElementById('brainbox'), sec = document.getElementById('brain'); if (!box) return;
  var $ = function (i) { return document.getElementById(i); }, cv = $('net'), x = cv.getContext('2d'), panel = $('note'), find = $('bq'), res = $('bres'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var COL = { area: '#fdf6ec', tech: '#d98a24', work: '#1f9e92', project: '#1f9e92', course: '#7c7cf0', article: '#7c7cf0' }, INK = { area: '#fdf6ec', tech: '#ffc777', work: '#7fe0d5', project: '#7fe0d5', course: '#c3c5ff', article: '#c3c5ff' };
  var KIND = { area: 'Area', tech: 'Technology or skill', work: 'Where I worked', project: 'Project', course: 'Course or certification', article: 'Article' }, RAD = { area: 9, work: 7.5, project: 5, tech: 5.5, course: 3, article: 3 };
  var N = [], E = [], TR = [], by = {}, W = 0, H = 0, D = 1, mode = 'home', cur = -1, path = [], pnote = [], from = -1, hist = [], hide = {}, lit = {}, hov = -1, ready = false, onScreen = false;
  var yaw = .4, pit = .12, gy = .4, gp = .12, zoom = 1, gz = 1, vel = 0, t = 0, drag = null, cx = 0, cy = 0, pulses = [];
  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }
  function shape(c, type, X, Y, r) { c.beginPath(); if (type === 'work' || type === 'project') { c.moveTo(X, Y - r * 1.25); c.lineTo(X + r * 1.25, Y); c.lineTo(X, Y + r * 1.25); c.lineTo(X - r * 1.25, Y); c.closePath(); } else if (type === 'article') c.rect(X - r, Y - r, r * 2, r * 2); else c.arc(X, Y, r, 0, 6.2832); }

  /* ---------- data ---------- */
  function load() {
    if (load.go) return load.go;
    return load.go = fetch('brain.json?v=10').then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (d) {
      N = d.n.map(function (a, i) { by[a[0]] = i; return { id: a[0], type: a[1], name: a[2], sub: a[3], text: a[4], url: a[5], P: a[6], p: a[6].slice(), g: a[6], a: 0, ga: 1, nb: [], sx: 0, sy: 0, s: 1, z: 0 }; });
      E = d.e.map(function (e) { N[e[0]].nb.push({ i: e[1], x: e[2] || '' }); N[e[1]].nb.push({ i: e[0], x: e[2] || '' }); return e; }); TR = d.t;
      for (var i = 0; i < 16; i++) pulses.push({ e: Math.floor(Math.random() * E.length), f: Math.random() });
      ready = true; sec.classList.add('live'); size(); home(true); fromHash();
    }).catch(function (e) { console.warn('The brain could not load', e); });
  }
  function size() { W = cv.clientWidth; H = cv.clientHeight; if (!W) return; D = Math.min(devicePixelRatio || 1, 2); cv.width = W * D; cv.height = H * D; cx = W > 1100 ? (W - 420) / 2 : W / 2; cy = H / 2 + (W > 1100 ? 24 : 8); }
  function shown(n) { return !hide[n.type === 'project' ? 'work' : n.type]; }

  /* ---------- arranging the notes ---------- */
  function arrange() {
    var near = {}, k; N.forEach(function (n) { n.g = n.P; n.ga = 1; });
    if (mode === 'note') {
      var c = N[cur], L = c.nb.map(function (b) { return b.i; }).filter(function (i) { return shown(N[i]); }).sort(function (a, b) { return N[a].type < N[b].type ? -1 : N[a].type > N[b].type ? 1 : a - b; }), R = L.length > 34 ? 235 : L.length > 16 ? 205 : 170;
      N.forEach(function (n) { var m = Math.hypot(n.P[0], n.P[1], n.P[2]) + 1, f = (m + 330) / m; n.g = [n.P[0] * f, n.P[1] * f, n.P[2] * f]; n.ga = .1; }); c.g = [0, 0, 0]; c.ga = 1;
      L.forEach(function (i, j) { var y = 1 - (j + .5) / L.length * 2, r = Math.sqrt(1 - y * y), a = j * 2.39996; N[i].g = [Math.cos(a) * r * R * 1.12, y * R * .86, Math.sin(a) * r * R]; N[i].ga = 1; });
    } else if (mode === 'set') { N.forEach(function (n, i) { n.ga = lit[i] ? 1 : .09; });
    } else if (mode === 'path') {
      N.forEach(function (n) { var m = Math.hypot(n.P[0], n.P[1], n.P[2]) + 1, f = (m + 330) / m; n.g = [n.P[0] * f, n.P[1] * f, n.P[2] * f + 160]; n.ga = .07; });
      var tall = W < 760, q = path.length - 1; path.forEach(function (i, j) { var f = q ? j / q - .5 : 0; N[i].g = tall ? [(j % 2 ? 62 : -62), -f * 400, 0] : [f * 560, (j % 2 ? -62 : 62), 0]; N[i].ga = 1; });
    }
  }
  function face0() { gy = Math.round(yaw / 6.28318) * 6.28318; gp = 0; }

  /* ---------- the panel ---------- */
  function icon(type) { var c = el('i', 'ic ' + (type === 'project' ? 'work' : type)); c.setAttribute('aria-hidden', 'true'); return c; }
  function item(i, note) { var li = el('li'), b = el('button', 'lk'); b.type = 'button'; b.appendChild(icon(N[i].type)); var s = el('span'); s.appendChild(el('b', '', N[i].name)); if (note) s.appendChild(el('span', '', note)); b.appendChild(s); b.onclick = function () { open(i, true); }; b.onmouseenter = function () { hov = i; }; b.onmouseleave = function () { hov = -1; }; li.appendChild(b); return li; }
  function group(title, list) { if (!list.length) return; panel.appendChild(el('h4', '', title + (list.length > 3 ? ' (' + list.length + ')' : ''))); var u = el('ul', 'lks'), cap = 7; list.forEach(function (b, k) { var li = item(b.i, b.x); if (k >= cap && list.length > cap + 2) li.hidden = true; u.appendChild(li); }); panel.appendChild(u); if (list.length > cap + 2) { var m = el('button', 'more', 'Show all ' + list.length); m.type = 'button'; m.onclick = function () { [].forEach.call(u.children, function (l) { l.hidden = false; }); m.remove(); u.children[cap].firstChild.focus({ preventScroll: true }); }; panel.appendChild(m); } }
  function bar() { var d = el('div', 'nbar'); if (hist.length) { var b = el('button', '', 'Back'); b.type = 'button'; b.onclick = back; d.appendChild(b); } if (mode !== 'home') { var h = el('button', '', 'Whole brain'); h.type = 'button'; h.onclick = function () { hist = []; home(); focus(); }; d.appendChild(h); } if (d.children.length) panel.appendChild(d); }
  function head(kind, type, title, sub, text) { var k = el('p', 'kind'); if (type) k.appendChild(icon(type)); k.appendChild(document.createTextNode(kind)); panel.appendChild(k); var h = el('h3', '', title); h.tabIndex = -1; panel.appendChild(h); if (sub) panel.appendChild(el('p', 'nsub', sub)); if (text) panel.appendChild(el('p', 'ntext', text)); }
  function focus() { var h = panel.querySelector('h3'); if (h) h.focus({ preventScroll: true }); panel.scrollTop = 0; if (W <= 1100) { var r = panel.getBoundingClientRect(); if (r.top < 0 || r.top > innerHeight * .7) box.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' }); } }
  function hash(i) { try { history.replaceState(null, '', i ? '#note=' + i : location.pathname + location.search); } catch (e) { } }

  function home(first) {
    mode = 'home'; cur = -1; path = []; from = -1; gz = 1; arrange(); panel.textContent = ''; if (!first) hash('');
    head('The connected brain', '', N.length + ' notes, ' + E.length + ' links', '', 'Pick any point in the web, search for something, or start here. Every note leads to more.');
    var h = el('h4', '', 'Follow a trail'); panel.appendChild(h); var u = el('ul', 'lks'); TR.forEach(function (r, k) { var li = el('li'), b = el('button', 'lk tr'), s = el('span'); b.type = 'button'; s.appendChild(el('b', '', r[0])); s.appendChild(el('span', '', r[1])); b.appendChild(s); b.onclick = function () { trail(k); }; li.appendChild(b); u.appendChild(li); }); panel.appendChild(u);
    panel.appendChild(el('h4', '', 'Open an area')); u = el('ul', 'lks two'); N.forEach(function (n, i) { if (n.type === 'area') u.appendChild(item(i)); }); panel.appendChild(u);
    var s = el('button', 'btn', 'Surprise me'); s.type = 'button'; s.onclick = function () { var L = N.map(function (n, i) { return i; }).filter(function (i) { return N[i].type === 'tech' || N[i].type === 'project'; }); open(L[Math.floor(Math.random() * L.length)], true); }; panel.appendChild(s);
  }
  function snap() { return { l: lit, m: mode, c: cur, p: path, q: pnote, tt: snap.t }; }
  function open(i, keep) {
    if (from > -1 && from !== i) { var a = from; from = -1; return trace(a, i); }
    if (mode === 'note' && cur === i) return; hist.push(snap()); draw1(i); if (keep) focus(); else panel.scrollTop = 0;
  }
  function draw1(i) {
    mode = 'note'; cur = i; path = []; from = -1; gz = W < 760 ? 1.02 : 1.18; arrange(); var n = N[i]; hash(n.id); panel.textContent = ''; bar(); head(KIND[n.type], n.type, n.name, n.sub, n.text);
    var act = el('div', 'nact'); if (n.url) { var here = n.type === 'project', l = el('a', 'btn', here ? 'See it in 3D' : n.type === 'article' ? 'Read the article' : 'See the certificate'); l.href = n.url; if (!here) { l.target = '_blank'; l.rel = 'noopener'; } act.appendChild(l); }
    var F = window.__fleet, sh = F && (n.type === 'work' ? F.ship(n.id) : n.type === 'tech' || n.type === 'area' ? F.has(n.id) : ''); if (sh) { var fb = el('button', 'more', n.type === 'work' ? 'See this ship' : 'Show it on the ships'); fb.type = 'button'; fb.onclick = function () { n.type === 'work' ? F.go(sh) : F.thread(n.id, true); }; act.appendChild(fb); }
    var c = el('button', 'more', 'Connect this to something else'); c.type = 'button'; c.onclick = function () { connect(i); }; act.appendChild(c); panel.appendChild(act);
    var g = function (ty) { return n.nb.filter(function (b) { return N[b.i].type === ty; }); }, w = n.type === 'work' || n.type === 'project';
    group(w ? (n.type === 'work' ? 'What I did there' : 'Built on') : 'Where I used it', w ? g('tech') : g('work')); group(n.type === 'project' ? 'Where' : 'Projects', n.type === 'project' ? g('work') : g('project')); if (!w) group(n.type === 'area' ? 'Technologies and skills' : 'Connected to', g('tech')); group('Courses and certifications', g('course')); group('Articles I’ve written', g('article')); group('Part of', g('area'));
  }
  function back() { var h = hist.pop(); if (!h) return; if (h.m === 'note') draw1(h.c); else if (h.m === 'path') showPath(h.p, h.q, h.tt); else if (h.m === 'set') showSet(h.l, h.tt); else home(); focus(); }

  /* ---------- trails and shortest paths ---------- */
  function link(a, b) { var q = N[a].nb.filter(function (o) { return o.i === b; })[0]; return q ? q.x : ''; }
  function connect(i) {
    from = i; panel.textContent = ''; bar(); head('Connect two ideas', N[i].type, N[i].name + ' and…', '', 'Pick another note in the web, search for one, or try one of these. I’ll find the shortest story between them.');
    var u = el('ul', 'lks'); ['claude', 'hacmp', 'sp2', 'swift', 'agents', 'bae', 'neo4j', 'raid'].filter(function (k) { return by[k] !== i && N[i].nb.every(function (b) { return b.i !== by[k]; }); }).slice(0, 6).forEach(function (k) { u.appendChild(item(by[k])); }); panel.appendChild(u); focus();
  }
  function trace(a, b) {
    var cost = { area: 3.2, course: 4, article: 4, tech: 1, work: 1, project: 1 }, d = N.map(function () { return 1e9; }), pr = [], done = []; d[a] = 0;
    for (;;) { var m = -1; for (var i = 0; i < N.length; i++) if (!done[i] && d[i] < 1e9 && (m < 0 || d[i] < d[m])) m = i; if (m < 0 || m === b) break; done[m] = true; N[m].nb.forEach(function (o) { var c = d[m] + cost[N[o.i].type]; if (c < d[o.i]) { d[o.i] = c; pr[o.i] = m; } }); }
    var L = [b]; while (L[0] !== a && pr[L[0]] !== undefined) L.unshift(pr[L[0]]); hist.push({ m: 'note', c: a, p: [], q: [] }); showPath(L, null, [N[a].name + ' to ' + N[b].name, L.length < 3 ? 'Directly connected.' : 'Connected in ' + (L.length - 1) + ' steps.']); focus();
  }
  function trail(k) { hist.push(snap()); showPath(TR[k][2].map(function (id) { return by[id]; }), null, [TR[k][0], TR[k][1]]); focus(); }
  function showPath(L, q, tt) {
    mode = 'path'; path = L; cur = -1; from = -1; snap.t = tt; gz = 1; face0(); arrange(); hash(''); panel.textContent = ''; bar(); head('Trail', '', tt[0], '', tt[1]);
    var o = el('ol', 'steps'); L.forEach(function (i, j) { var x1 = j ? link(L[j - 1], i) : '', li = item(i, x1 || N[i].text || N[i].sub); o.appendChild(li); }); panel.appendChild(o);
  }

  function showSet(o, tt) { mode = 'set'; lit = o; cur = -1; path = []; from = -1; snap.t = tt; gz = 1; arrange(); hash(''); panel.textContent = ''; bar(); var L = Object.keys(o).map(Number); head('Your topics', '', L.length + ' notes match your need', tt, 'The bright notes are the proof. Open one to see more.'); ['project', 'work', 'tech', 'area'].forEach(function (ty) { group({ project: 'Projects', work: 'Where I worked', tech: 'Technologies and skills', area: 'Areas' }[ty], L.filter(function (i) { return N[i].type === ty; }).map(function (i) { return { i: i, x: ty === 'project' ? N[i].text : '' }; })); }); }
  function light(ids, tt) { load().then(function () { var o = {}; ids.forEach(function (k) { if (by[k] !== undefined) o[by[k]] = 1; }); hist.push(snap()); showSet(o, tt); box.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' }); focus(); }); }

  /* ---------- search, filters, controls ---------- */
  function search() {
    var w = find.value.trim().toLowerCase(); res.textContent = ''; if (!w || !ready) { res.hidden = true; return; }
    var L = []; N.forEach(function (n, i) { var a = n.name.toLowerCase(), s = a.indexOf(w) === 0 ? 0 : a.indexOf(' ' + w) > -1 ? 1 : a.indexOf(w) > -1 ? 2 : (n.text + ' ' + n.sub).toLowerCase().indexOf(w) > -1 ? 4 : n.nb.some(function (b) { return b.x.toLowerCase().indexOf(w) > -1; }) ? 5 : 9; if (s < 9) L.push([s + { area: 0, tech: .1, work: .2, project: .3, course: .6, article: .7 }[n.type], i]); }); L.sort(function (a, b) { return a[0] - b[0]; });
    res.hidden = false; if (!L.length) { res.appendChild(el('li', 'nores', 'Nothing matches that.')); return; }
    L.slice(0, 8).forEach(function (r) { var li = item(r[1]), b = li.firstChild, i = r[1]; b.lastChild.appendChild(el('span', '', KIND[N[i].type])); b.onclick = function () { find.value = ''; search(); open(i, true); }; res.appendChild(li); });
  }
  find.addEventListener('input', search); find.addEventListener('focus', function () { load().then(search); });
  find.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); var b = res.querySelector('button'); if (b) b.click(); } else if (e.key === 'Escape') { find.value = ''; search(); } else if (e.key === 'ArrowDown') { var c = res.querySelector('button'); if (c) { e.preventDefault(); c.focus(); } } });
  res.addEventListener('keydown', function (e) { var L = [].slice.call(res.querySelectorAll('button')), k = L.indexOf(document.activeElement); if (e.key === 'ArrowDown' && L[k + 1]) { e.preventDefault(); L[k + 1].focus(); } else if (e.key === 'ArrowUp') { e.preventDefault(); (L[k - 1] || find).focus(); } });
  document.addEventListener('pointerdown', function (e) { if (!res.hidden && !e.target.closest('.bfind')) res.hidden = true; });
  [].forEach.call(box.querySelectorAll('.bkeys button'), function (b) { b.addEventListener('click', function () { var k = b.dataset.t; hide[k] = !hide[k]; b.setAttribute('aria-pressed', !hide[k]); arrange(); }); });
  $('bin').onclick = function () { gz = clamp(gz * 1.3, .6, 4); }; $('bout').onclick = function () { gz = clamp(gz / 1.3, .6, 4); };
  var fs = $('bfull'); if (!box.requestFullscreen) fs.hidden = true; fs.onclick = function () { document.fullscreenElement ? document.exitFullscreen() : box.requestFullscreen(); }; document.addEventListener('fullscreenchange', function () { fs.textContent = document.fullscreenElement ? 'Exit full screen' : 'Full screen'; });
  cv.addEventListener('wheel', function (e) { if (!e.ctrlKey && !document.fullscreenElement) return; e.preventDefault(); gz = clamp(gz * Math.exp(-e.deltaY * .004), .6, 4); }, { passive: false });
  function fromHash() { var m = /^#note=([\w-]+)$/.exec(location.hash); if (!m) return; load().then(function () { if (by[m[1]] === undefined) return; box.scrollIntoView({ block: 'start', behavior: 'auto' }); from = -1; if (!(mode === 'note' && cur === by[m[1]])) { hist.push(snap()); draw1(by[m[1]]); } }); }
  addEventListener('hashchange', fromHash);

  /* ---------- pointer ---------- */
  function at(e, r0) { var r = cv.getBoundingClientRect(), X = e.clientX - r.left, Y = e.clientY - r.top, b = -1, bd = 1e9; N.forEach(function (n, i) { if (n.a < .3) return; var d = Math.hypot(n.sx - X, n.sy - Y) - RAD[n.type] * n.s; if (n.lb && X > n.lb[0] && X < n.lb[2] && Y > n.lb[1] && Y < n.lb[3]) d = Math.min(d, 1); d += n.z * .004; if (d < r0 && d < bd) { bd = d; b = i; } }); return b; }
  cv.addEventListener('pointerdown', function (e) { if (e.button) return; drag = { x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, m: 0 }; });
  addEventListener('pointermove', function (e) { if (!drag) return; drag.m = Math.max(drag.m, Math.hypot(e.clientX - drag.x, e.clientY - drag.y)); if (drag.m > 5) { vel = (e.clientX - drag.lx) * .006; gy += vel; yaw += vel; gp = clamp(gp + (e.clientY - drag.ly) * .004, -1.2, 1.2); cv.classList.add('grab'); } drag.lx = e.clientX; drag.ly = e.clientY; });
  cv.addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse' || drag) return; hov = at(e, 10); cv.style.cursor = hov > -1 ? 'pointer' : ''; }); cv.addEventListener('pointerleave', function () { hov = -1; });
  addEventListener('pointerup', function (e) { if (!drag) return; var m = drag.m; drag = null; cv.classList.remove('grab'); if (m > 5) { if (!calm) gy += vel * 8; } else { var i = at(e, e.pointerType === 'mouse' ? 10 : 20); if (i > -1) open(i); } }); addEventListener('pointercancel', function () { drag = null; cv.classList.remove('grab'); });
  cv.addEventListener('keydown', function (e) { var k = { ArrowLeft: [-.3, 0], ArrowRight: [.3, 0], ArrowUp: [0, -.2], ArrowDown: [0, .2] }[e.key]; if (k) { e.preventDefault(); gy += k[0]; gp = clamp(gp + k[1], -1.2, 1.2); } else if (e.key === '+' || e.key === '=') gz = clamp(gz * 1.2, .6, 4); else if (e.key === '-') gz = clamp(gz / 1.2, .6, 4); });

  /* ---------- drawing ---------- */
  function line(a, b) { x.moveTo(a.sx, a.sy); x.lineTo(b.sx, b.sy); }
  function draw(dt) {
    if (cv.clientWidth !== W || cv.clientHeight !== H) { size(); arrange(); } if (!W) return; if (!calm) { t += dt; if (!drag && hov < 0 && mode !== 'path') gy += dt * (mode === 'home' ? .05 : .035); }
    var k = calm ? 1 : 1 - Math.exp(-dt * 3.8); yaw += (gy - yaw) * k; pit += (gp - pit) * k; zoom += (gz - zoom) * k; var c1 = Math.cos(yaw), s1 = Math.sin(yaw), c2 = Math.cos(pit), s2 = Math.sin(pit), F = 900, B = Math.min((W > 1100 ? W - 420 : W) / (W < 760 ? 620 : 700), H / 640) * zoom;
    N.forEach(function (n) { for (var j = 0; j < 3; j++) n.p[j] += (n.g[j] - n.p[j]) * k; n.a += ((shown(n) || mode === 'path' ? n.ga : 0) - n.a) * k; var X = n.p[0] * c1 + n.p[2] * s1, Z = -n.p[0] * s1 + n.p[2] * c1, Y = n.p[1] * c2 - Z * s2; Z = n.p[1] * s2 + Z * c2; var s = F / Math.max(120, F + Z); n.s = s * Math.sqrt(B) * 1.05; n.sx = cx + X * s * B; n.sy = cy - Y * s * B; n.z = Z; n.lb = null; });
    x.setTransform(D, 0, 0, D, 0, 0); x.clearRect(0, 0, W, H); x.lineWidth = 1;
    /* links: far and near batches keep this cheap */
    [0, 1].forEach(function (w) { x.beginPath(); E.forEach(function (e) { var a = N[e[0]], b = N[e[1]]; if (Math.min(a.a, b.a) < .3 || (a.z + b.z < 0 ? 1 : 0) !== w) return; line(a, b); }); x.strokeStyle = '#8f98dc'; x.globalAlpha = mode === 'set' ? .4 : mode === 'home' ? (w ? .24 : .11) : mode === 'note' ? .1 : .05; x.stroke(); });
    var hot = hov > -1 ? hov : mode === 'note' ? cur : -1; if (hot > -1) { x.lineWidth = 1.4; N[hot].nb.forEach(function (b) { var n = N[b.i]; if (n.a < .3 && mode !== 'home') return; if (!shown(n)) return; x.beginPath(); line(N[hot], n); x.strokeStyle = COL[n.type]; x.globalAlpha = .6; x.stroke(); }); }
    if (mode === 'path') { x.lineWidth = 3; x.globalAlpha = .9; x.strokeStyle = '#ffb454'; x.beginPath(); path.forEach(function (i, j) { if (j) line(N[path[j - 1]], N[i]); }); x.stroke(); }
    if (!calm) pulses.forEach(function (p, j) { p.f += dt * .32; var a, b; if (mode === 'path') { var q = path.length - 1; if (j || !q) return; var u = (t * .3) % 1 * q, m = Math.min(q - 1, Math.floor(u)); a = N[path[m]]; b = N[path[m + 1]]; p.f = u - m; } else { if (p.f > 1) { p.f = 0; p.e = mode === 'note' && N[cur].nb.length ? -1 - Math.floor(Math.random() * N[cur].nb.length) : Math.floor(Math.random() * E.length); } if (p.e < 0) { if (mode !== 'note') return; var o = N[cur].nb[-1 - p.e]; if (!o) return; a = N[o.i]; b = N[cur]; } else { a = N[E[p.e][0]]; b = N[E[p.e][1]]; } } if (Math.min(a.a, b.a) < .3) return; var X = a.sx + (b.sx - a.sx) * p.f, Y = a.sy + (b.sy - a.sy) * p.f; x.fillStyle = '#ffdca3'; x.globalAlpha = Math.sin(clamp(p.f, 0, 1) * 3.14) * .9; x.beginPath(); x.arc(X, Y, 2.4, 0, 6.3); x.fill(); x.globalAlpha *= .22; x.beginPath(); x.arc(X, Y, 7, 0, 6.3); x.fill(); });
    /* notes, far to near */
    var O = N.map(function (n, i) { return i; }).filter(function (i) { return N[i].a > .02; }).sort(function (a, b) { return N[b].z - N[a].z; }), linked = {}; if (hov > -1) N[hov].nb.forEach(function (b) { linked[b.i] = 1; });
    O.forEach(function (i) { var n = N[i], big = i === hov || i === cur, r = RAD[n.type] * n.s * (big ? 1.7 : mode !== 'home' && n.a > .5 ? 1.25 : 1), fog = clamp(1.05 - (n.z + 300) / 900, .35, 1), al = n.a * (mode === 'home' ? fog : Math.max(.7, fog)); if (hov > -1 && mode === 'home' && i !== hov && !linked[i]) al *= .35; if (n.type === 'area' || big) { x.globalAlpha = al * .2; x.fillStyle = COL[n.type]; shape(x, n.type, n.sx, n.sy, r * 2.1); x.fill(); } x.globalAlpha = al; x.fillStyle = COL[n.type]; shape(x, n.type, n.sx, n.sy, r); x.fill(); });
    /* labels, most important first, never overlapping */
    var pri = { area: 0, work: 1, project: 2, tech: 2, course: 4, article: 4 }, used = [], cap = W < 760 ? 22 : 46;
    var L = O.filter(function (i) { return N[i].a > .5; }).map(function (i) { var n = N[i]; return [i === hov ? -9 : i === cur || path.indexOf(i) > -1 ? -8 : hov > -1 && linked[i] ? pri[n.type] - 5 : mode === 'home' ? pri[n.type] * 2 + (n.z + 300) / 220 - n.nb.length * .05 + (n.type === 'course' || n.type === 'article' ? 9 : 0) : pri[n.type] + (n.z + 200) / 400, i]; }).sort(function (a, b) { return a[0] - b[0]; });
    x.textAlign = 'center'; x.textBaseline = 'middle';
    for (var q = 0, c = 0; q < L.length && c < cap; q++) {
      var i = L[q][1], n = N[i], top = L[q][0] <= -8, fz = i === cur ? 21 : top ? 17 : n.type === 'area' ? 17 : 15; if (L[q][0] > 8) break; if (n.sx < 0 || n.sx > (W > 1100 ? W - 420 : W) || n.sy < 0 || n.sy > H) continue;
      x.font = (n.type === 'area' || top ? 680 : 560) + ' ' + fz + 'px Archivo, sans-serif'; var tx = n.name.length > 34 && i !== hov ? n.name.slice(0, 32).trim() + '…' : n.name, key = fz + tx, w = (n.m && n.mk === key ? n.m : (n.mk = key, n.m = x.measureText(tx).width)) / 2 + 5, U = W > 1100 ? W - 424 : W, X = clamp(n.sx, w + 4, U - w - 4), Y = n.sy + RAD[n.type] * n.s * (i === cur || i === hov ? 1.7 : 1.25) + fz * .8 + 2, up = mode === 'path' && W >= 760 && n.g[1] > 0; if (up) Y = 2 * n.sy - Y; if (mode === 'path' && W >= 760 && path.length > 7 && (path.indexOf(i) >> 1) % 2) Y += up ? -28 : 28; var b = [X - w, Y - fz * .7, X + w, Y + fz * .7];
      if (!top && used.some(function (o) { return b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1]; })) continue; used.push(b); n.lb = b; c++;
      x.globalAlpha = hov > -1 && mode === 'home' && i !== hov && !linked[i] ? .3 : n.a; x.lineWidth = 5; x.lineJoin = 'round'; x.strokeStyle = '#0b1033'; x.strokeText(tx, X, Y); x.fillStyle = INK[n.type]; x.fillText(tx, X, Y);
    }
    x.globalAlpha = 1;
  }
  var last = 0, id = 0; function tick(n) { id = 0; if (!onScreen) return; if (ready) draw(Math.min((n - last) / 1000, .05)); last = n; id = requestAnimationFrame(tick); }
  new IntersectionObserver(function (e) { onScreen = e[e.length - 1].isIntersecting; if (onScreen) { load(); if (!id) { last = performance.now(); id = requestAnimationFrame(tick); } } }).observe(box);
  new IntersectionObserver(function (e, o) { if (e[e.length - 1].isIntersecting) { load(); o.disconnect(); } }, { rootMargin: '1800px' }).observe(box);
  fromHash();
  window.__brain = { light: light, open: function (k) { open(by[k], true); }, trace: function (a, b) { trace(by[a], by[b]); }, trail: trail, home: home, back: back, at: function (k) { var n = N[by[k]]; return [n.sx, n.sy]; }, hov: function (k) { hov = k ? by[k] : -1; }, st: function () { return { mode: mode, cur: cur > -1 ? N[cur].id : '', path: path.map(function (i) { return N[i].id; }), n: N.length }; }, load: load };
})();
