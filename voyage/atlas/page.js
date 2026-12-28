/* The living map: scroll story, journeys, change over time, questions. */
(function () {
  'use strict';
  var $ = function (i) { return document.getElementById(i); }, root = document.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var voyage = $('voyage'), cv = $('stack'), legs = [].slice.call(document.querySelectorAll('.leg')), cards = legs.map(function (l) { return l.querySelector('.card'); }), rail = [].slice.call(document.querySelectorAll('.rail a')), boat = document.querySelector('.boat');
  function clamp(x, a, b) { return Math.min(b, Math.max(a, x)); }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function press(list, i) { list.forEach(function (b, j) { b.setAttribute('aria-pressed', i === j); }); }
  var A = null; try { A = window.createAtlas && window.createAtlas(cv, {}); } catch (e) { console.warn('3D view unavailable', e); }
  if (!A) { root.classList.add('no3d'); return; } voyage.classList.add('live');
  var S = A.S, n = legs.length, at = 0, geo = [], vh = innerHeight, small = innerWidth < 851;

  /* journeys: from, to, words */
  var J = [
    ['A customer buys', [['CH-01', 'APP-01', 'A shopper selects Buy in the mobile app.'], ['APP-01', 'INT-02', 'The online shop asks for the payment.'], ['INT-02', 'APP-04', 'The payments ledger takes the money.'], ['APP-04', 'DATA-03', 'It writes a payment record, with no card number in it.'], ['APP-01', 'INT-01', 'At the same time, the order goes to the ERP.'], ['INT-01', 'APP-02', 'The ERP gets the order in less than 250 ms.'], ['APP-02', 'CAP-04', 'Now the business can fill the shelves again.']]],
    ['Stock comes back', [['SITE-03', 'APP-07', 'A colleague in the warehouse counts a pallet.'], ['APP-07', 'DATA-04', 'The warehouse system creates the new stock position.'], ['DATA-04', 'APP-01', 'The online shop uses the same number.'], ['APP-01', 'CH-02', 'The shopper sees: 4 in stock. It is true.']]],
    ['A colleague asks AI', [['CH-05', 'APP-05', 'A colleague asks: which orders are late?'], ['APP-05', 'SEC-02', 'The guardrails check the question.'], ['APP-05', 'DATA-06', 'The agent finds the meaning in company knowledge.'], ['DATA-06', 'STR-03', 'It uses the AI memory. It does not guess.'], ['APP-05', 'INT-04', 'It asks for the live orders.'], ['INT-04', 'APP-02', 'The ERP answers. The agent shows its source.']]],
    ['A disk stops', [['APP-04', 'TECH-01', 'The payments ledger runs in three zones.'], ['APP-04', 'DATA-03', 'Each payment goes into a record.'], ['DATA-03', 'STR-01', 'The live database loses less than 5 seconds.'], ['STR-01', 'STR-04', 'A copy waits in a vault that nobody can change.']]]];
  function trace(pairs) { var t = {}, k = {}, f = {}; pairs.forEach(function (p) { t[p[0]] = t[p[1]] = 1; k[p[0] + p[1]] = 1; A.links.forEach(function (l) { if (l.a.id === p[1] && l.b.id === p[0]) f[l.a.id + l.b.id] = 1; }); }); S.trace = t; S.pairs = k; S.flip = f; }
  function clear() { S.trace = S.pairs = S.flip = S.sel = null; }
  var ji = 0, js = 0, jt = 0, jb = J.map(function (j, i) { var b = el('button', 0, j[0]); b.type = 'button'; b.onclick = function () { journey(i); }; $('jbtn').append(b); return b; });
  function journey(i) { ji = i; js = calm ? J[i][1].length : 1; jt = 0; press(jb, i); var o = $('jsteps'); o.textContent = ''; J[i][1].forEach(function (s) { o.append(el('li', 0, s[2])); }); step(); }
  function step() { [].forEach.call($('jsteps').children, function (li, i) { li.className = i < js - 1 ? 'done' : i === js - 1 ? 'now' : ''; }); if (at === IDX.flow) trace(J[ji][1].slice(0, js)); }

  /* change over time */
  var ST = [
    ['Today', 'Each team keeps its own list. The grey items exist, but they are on no map. Nobody can see the links.', ['Find an owner for each critical system', 'Agree the names that all teams use', 'Put the critical systems on the map first']],
    ['Transition 1: connect', 'The critical systems are on the map. Orders move as events. Each project now updates the map as part of its work.', ['One sign-in for all applications', 'Orders reach the ERP in less than 250 ms', 'Each decision gets a record']],
    ['Transition 2: share', 'Business, data and technology teams use one view. Suppliers and partners connect through one front door.', ['Personal data has an owner and a control', 'The shop works in two regions', 'Loyalty uses the same customer record']],
    ['Future', 'All the layers line up. AI agents work with facts and limits. The next change starts from this map, not from an empty page.', ['Each agent answer has a source', 'The old ERP parts are gone', 'The board sees each milestone in one report']]];
  var cs = 0, ct = 0, touched = false, cb = ['Today', 'Transition 1', 'Transition 2', 'Future'].map(function (t, i) { var b = el('button', 0, t); b.type = 'button'; b.onclick = function () { touched = true; change(i); }; $('cbtn').append(b); return b; });
  function bar(id, v, m) { $(id).firstElementChild.style.width = v / m * 100 + '%'; $(id + 'n').textContent = v + ' of ' + m; }
  function change(i) {
    cs = i; ct = 0; press(cb, i); $('ct').textContent = ST[i][0]; $('cx').textContent = ST[i][1]; var u = $('cm'); u.textContent = ''; ST[i][2].forEach(function (t) { u.append(el('li', 0, t)); });
    bar('b1', A.nodes.filter(function (o) { return o.step <= i; }).length, A.nodes.length); bar('b2', A.links.filter(function (l) { return l.step <= i; }).length, A.links.length); bar('b3', A.layers[7].list.filter(function (o) { return o.step <= i; }).length, 4); if (at === IDX.change) S.step = i;
  }

  /* questions and free exploring */
  var Q = [
    ['What stops if payments stop?', ['APP-04', 'CAP-03', 'INT-02', 'APP-01', 'DATA-03', 'SITE-04', 'CH-01', 'CH-02'], 'APP-04', 'The two online channels cannot take money, and the finance office sees it first. The payment records are safe.'],
    ['Where is personal data?', ['DATA-01', 'DATA-05', 'APP-06', 'APP-01', 'APP-03', 'APP-05', 'SEC-04'], 'DATA-01', 'In two data sets and four applications. The customer record has a privacy control. The people data has none on the map, so that is the next action.'],
    ['What does the ERP project change?', ['PAT-04', 'APP-02', 'INT-01', 'INT-04', 'DATA-02', 'DATA-03', 'CAP-04', 'CH-04'], 'APP-02', 'Two connections, two data sets, one channel and one business capability. Now you know who to invite to the first meeting.'],
    ['Who controls our AI?', ['PAT-03', 'APP-05', 'SEC-02', 'DATA-06', 'CH-05', 'CAP-06', 'STR-03', 'TECH-02', 'NET-04', 'SITE-01', 'SITE-07'], 'APP-05', 'The head office owns it. The guardrails control it. It runs in one private cloud, and it uses one approved source of knowledge.']];
  var qb = Q.map(function (q, i) { var b = el('button', 0, q[0]); b.type = 'button'; b.onclick = function () { ask(i); }; $('qbtn').append(b); return b; });
  function show(o, text) {
    $('it').textContent = o ? o.name : 'Select an item'; $('il').textContent = o ? A.names[o.layer] : ''; $('il').style.color = o ? A.css[o.layer] : ''; $('if').textContent = text || (o ? o.fact + '.' : 'Select a model in the stack, or a question above. The map shows all that it touches.');
    var u = $('ir'); u.textContent = ''; if (o) A.links.forEach(function (l) { if (l.a !== o && l.b !== o) return; var x = l.a === o ? l.b : l.a, li = el('li'), b = el('button', 0, x.name); b.type = 'button'; b.style.setProperty('--k', A.css[x.layer]); b.setAttribute('aria-label', l.a.name + ' ' + l.words + ' ' + l.b.name); b.onclick = function () { select(x.id); }; li.append(b); u.append(li); });
  }
  function ask(i) { clear(); press(qb, i); var t = {}; Q[i][1].forEach(function (x) { t[x] = 1; }); S.trace = t; S.sel = Q[i][2]; show(A.by[Q[i][2]], Q[i][3]); }
  function select(id) { press(qb, -1); clear(); if (!id) { show(null); $('find').value = ''; return; } S.sel = id; S.trace = A.near(id); S.pairs = {}; A.links.forEach(function (l) { if (l.a.id === id || l.b.id === id) S.pairs[l.a.id + l.b.id] = 1; }); $('find').value = id; show(A.by[id]); }
  A.layers.forEach(function (l, i) { var g = el('optgroup'); g.label = A.names[7 - i]; A.layers[7 - i].list.forEach(function (o) { var p = el('option', 0, o.name); p.value = o.id; g.append(p); }); $('find').append(g); });
  $('find').onchange = function () { select(this.value); }; $('open').oninput = function () { S.gap = gapv(); }; function gapv() { return 2.6 + $('open').value / 100 * 6.6; }
  $('zin').onclick = function () { A.drag.z = clamp(A.drag.z * .8, .4, 1.4); }; $('zout').onclick = function () { A.drag.z = clamp(A.drag.z * 1.25, .4, 1.4); }; $('zall').onclick = function () { A.drag.z = 1; A.drag.az = A.drag.el = 0; select(null); };

  /* camera for each part of the story */
  var IDX = { flow: 9, change: 10, explore: 11 };
  function view(i) {
    var o = { grow: 8, gap: 5.6, step: 3, az: -.52, el: .34, dist: 124, y: 19, focus: -1, breathe: 0, spin: 0 };
    if (i === 0) { o.gap = 5.7; o.breathe = .5; o.spin = .12; }
    else if (i < 9) { o.grow = i; o.focus = i - 1; o.gap = 7; o.y = (i - 1) * 7 - 1.5; o.dist = 70; o.az = i % 2 ? -.36 : .26; o.el = .76; }
    else if (i === IDX.flow) { o.gap = 6.2; o.dist = 128; o.y = 20.5; o.az = -.38; o.el = .27; }
    else if (i === IDX.change) { o.step = cs; o.gap = 6; o.dist = 130; o.y = 20; o.az = .42; o.el = .32; }
    else { o.gap = gapv(); o.dist = 128; o.y = o.gap * 3.5 - .8; o.az = -.45; o.el = .3; }
    Object.assign(S, o);
  }
  function enter(i) {
    var was = at; at = i; if (was !== i) { A.drag.az = A.drag.el = 0; A.drag.z = 1; } clear(); view(i); press(qb, -1);
    if (i === IDX.flow) journey(ji); if (i === IDX.change) { if (!touched) cs = 0; change(cs); } if (i === IDX.explore) select(null);
    rail.forEach(function (a, k) { k === i - 1 ? a.setAttribute('aria-current', 'step') : a.removeAttribute('aria-current'); }); voyage.classList.toggle('free', i === IDX.explore);
  }
  function measure() { vh = innerHeight; small = innerWidth < 851; var y = scrollY; geo = legs.map(function (l) { var r = l.getBoundingClientRect(); return r.top + y + r.height / 2; }); A.resize(); dirty = 3; }
  function where() { var s = scrollY + vh / 2, b = 0; geo.forEach(function (c, i) { if (Math.abs(c - s) < Math.abs(geo[b] - s)) b = i; }); return b; }
  function go(i) { scrollTo({ top: geo[i] - vh / 2, behavior: calm ? 'auto' : 'smooth' }); }
  document.querySelectorAll('a[href^="#"]').forEach(function (a) { var i = legs.findIndex(function (l) { return '#' + l.id === a.hash; }); if (i > -1) a.addEventListener('click', function (e) { e.preventDefault(); go(i); history.replaceState(null, '', a.hash); }); });

  /* names of the layers, and the item under the pointer */
  var tags = A.names.map(function (t, i) { var d = el('div', 'ltag', t); d.style.color = A.css[i]; $('tags').append(d); return d; }), tip = el('div', 'tip'); $('tags').append(tip); var hov = null;
  function paint() {
    var whole = S.free ? !S.inside : at === 0 || at >= IDX.flow, last = -99, bottom = innerHeight; tags.forEach(function (d, i) { var p = A.edgeOf(i, small), o = whole && A.layers[i].show > .8 && p.v > .9 && !(small && p.y > bottom * .56 && !S.free) && !(S.free && p.x > S.tagmax) ? 1 : 0; d.style.opacity = o; d.style.transform = 'translate(' + (small ? Math.max(4, p.x) : Math.min(p.x, innerWidth - 118)).toFixed(1) + 'px,' + (p.y + 5).toFixed(1) + 'px)' + (small ? '' : ' translate(10px,-62%)'); });
    var o = hov && A.by[hov]; if (o) { var q = A.project(o); tip.style.transform = 'translate(' + clamp(q.x, 110, innerWidth - 110).toFixed(1) + 'px,' + Math.max(q.y, 120).toFixed(1) + 'px) translate(-50%,-100%)'; } tip.style.opacity = o ? 1 : 0;
  }
  function hover(id) { if (id === hov) return; hov = id; cv.style.cursor = voyage.style.cursor = id ? 'pointer' : ''; if (id) { tip.textContent = ''; tip.append(el('b', 0, A.by[id].name), el('span', 0, A.by[id].fact)); } dirty = 2; }
  var down = null; function onUi(e) { return e.target.closest('.card,.rail,.top,.fx,.openmap'); }
  voyage.addEventListener('pointerdown', function (e) { if (S.free || onUi(e)) return; down = { x: e.clientX, y: e.clientY, a: A.drag.az, e: A.drag.el, m: 0 }; });
  addEventListener('pointermove', function (e) { if (down) { var dx = e.clientX - down.x, dy = e.clientY - down.y; down.m = Math.max(down.m, Math.abs(dx) + Math.abs(dy)); A.drag.az = clamp(down.a - dx * .006, -1.25, 1.25); if (e.pointerType === 'mouse') A.drag.el = clamp(down.e + dy * .004, -.25, .6); dirty = 2; } else if (e.pointerType === 'mouse' && scrollY < voyage.offsetHeight) hover(onUi(e) || S.inside ? null : A.pick(e)); }, { passive: true });
  addEventListener('pointerup', function (e) { if (down && down.m < 7) { var id = A.pick(e); hover(id); if (at === IDX.explore) select(id); } down = null; }); addEventListener('pointercancel', function () { down = null; });

  var last = 0, dirty = 3, slow = 0, y0 = -1;
  function frame(now) {
    requestAnimationFrame(frame); var raw = now - last, dt = Math.min(raw / 1000, .06); last = now; if (document.hidden || scrollY > voyage.offsetTop + voyage.offsetHeight) return;
    if (S.free) y0 = -1; else if (scrollY !== y0) { y0 = scrollY; var i = where(); if (i !== at) enter(i); dirty = 2; var s = scrollY + vh / 2; cards.forEach(function (c, k) { var d = Math.abs(geo[k] - s) / (legs[k].offsetHeight || 1), o = calm ? 1 : 1 - clamp((d - .26) / .24, 0, 1); c.style.opacity = o; c.style.visibility = o < .02 ? 'hidden' : ''; }); var f = clamp((s - geo[1]) / (geo[n - 1] - geo[1]) * (n - 2), 0, n - 2), q = Math.floor(f), r1 = rail[q].getBoundingClientRect(), r2 = rail[Math.min(q + 1, n - 2)].getBoundingClientRect(), b0 = boat.parentNode.getBoundingClientRect().left + parseFloat(getComputedStyle(boat.parentNode).paddingLeft) * 0; boat.style.transform = 'translateX(' + (r1.left + r1.width / 2 + (r2.left + r2.width / 2 - r1.left - r1.width / 2) * (f - q) - b0).toFixed(1) + 'px)'; }
    if (!calm && !S.free) { if (at === IDX.flow) { jt += dt; if (jt > (js >= J[ji][1].length ? 4.2 : 2)) { jt = 0; if (js < J[ji][1].length) js++; else js = 1; step(); } } if (at === IDX.change && !touched && cs < 3) { ct += dt; if (ct > 4.2) change(cs + 1); } }
    if (calm) { if (dirty-- <= 0) return; A.render(.016, true); } else A.render(dt); paint(); if (S.free && API.tick) API.tick(dt);
    if (!calm && raw < 220 && now > 4000) { slow = raw > 31 ? slow + 1 : Math.max(0, slow - .5); if (slow > 45) { slow = -80; A.lower(); } }
  }
  document.addEventListener('click', function () { dirty = 3; });
  var w0 = innerWidth, h0 = innerHeight; addEventListener('resize', function () { if (innerWidth === w0 && Math.abs(innerHeight - h0) < 120 && matchMedia('(hover:none)').matches) return; w0 = innerWidth; h0 = innerHeight; y0 = -1; measure(); });
  addEventListener('load', function () { y0 = -1; measure(); }); if (document.fonts) { document.fonts.load('650 20px Archivo').then(function () { A.retext(); dirty = 3; }); document.fonts.ready.then(function () { y0 = -1; measure(); }); }
  cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); root.classList.add('no3d'); });
  var ly = 0, top = document.querySelector('.top'); addEventListener('scroll', function () { var y = scrollY; if (Math.abs(y - ly) > 6) { top.classList.toggle('away', y > ly && y > innerHeight * .8); ly = y; } }, { passive: true });
  journey(0); change(0); show(null); measure(); enter(where()); var API = window.__atlas = { at: function () { return at; }, poke: function () { dirty = 3; }, back: function () { y0 = -1; enter(where()); dirty = 4; }, hover: hover, calm: calm, trace: trace, clear: clear,  A: A, go: go, enter: enter, select: select, ask: ask, change: function (i) { touched = true; change(i); }, J: J, Q: Q, still: function () { calm = true; } }; requestAnimationFrame(function (t) { last = t; frame(t); });
})();
