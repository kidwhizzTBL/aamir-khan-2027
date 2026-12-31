/* The words and the controls. They work with no 3D. The worlds listen: G.on.name = function. */
(function () {
  'use strict';
  var A = window.ARC, $ = function (i) { return document.getElementById(i); }, calm = matchMedia('(prefers-reduced-motion: reduce)').matches, C = {}, all = [], OLD = 'anchor badge book brick captain chip cloud code compass crew cubes devices disk drum firewall folder gate glass joiner key lamp laptop lens log mail old one os padlock parcel patch person phone plan price promise radar robot scales screens scroll server shield siren sw truck webapp'.split(' ');
  A.layers.forEach(function (l, i) { l.forEach(function (o) { C[o[0]] = { id: o[0], name: o[1], icon: o[2], what: o[3], owner: o[4], ask: o[5], parts: o[6], stops: o[7], how: o[8], l: i, needs: [], feeds: [] }; all.push(o[0]); }); });
  A.links.forEach(function (l) { C[l[0]].needs.push(l[1]); C[l[1]].feeds.push(l[0]); });
  var G = window.GUIDE = { on: {}, A: A, C: C, all: all, calm: calm, lit: false, turn: 0, ts: 0, plane: -1, item: null, flow: 0, fs: 0, stone: 0, idea: 0, has: [], gate: null, n: 4, share: [true, true, false, false, false], step: 0, jump: false, val: {} };
  function say(n) { if (G.on[n]) G.on[n].apply(G, [].slice.call(arguments, 1)); }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; if (t === 'button') e.type = 'button'; return e; }
  function put(p) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) p.append(arguments[i]); return p; }
  function pic(n, c) { var i = el('i', 'pic ' + (c || '')); i.style.backgroundImage = 'url(' + (OLD.indexOf(n) > -1 ? '../security/ic/' : 'ic/') + n + '.webp)'; i.setAttribute('aria-hidden', 'true'); return i; }
  function chips(id, list, fn) { var b = list.map(function (t, i) { var q = el('button', 0, t); q.onclick = function () { fn(i); }; $(id).append(q); return q; }); return function (i) { b.forEach(function (q, j) { q.setAttribute('aria-pressed', i === j); }); var on = b[i], p = $(id); if (on && innerWidth < 900) p.scrollLeft = on.offsetLeft - 24; }; }
  function seen(id) { var r = $(id).getBoundingClientRect(), m = innerHeight * .5; return r.top < m && r.bottom > m; }
  function name(i) { return A.phases.filter(function (p) { return p.id === i; })[0]; }

  /* start */
  G.light = function () { if (G.lit) return; G.lit = true; $('light').hidden = true; $('lit').textContent = 'The wheel turns. Ideas go in grey, and they come out as value.'; say('light'); }; $('light').onclick = G.light;

  /* a player for a list of steps */
  function player(o) {
    var t = 0, on = !calm, box = $(o.id), ol = el('ol', 'route'), bar = el('div', 'play'), bk = el('button', 0, 'Back'), pp = el('button', 'pp'), nx = el('button', 0, 'Next'), end = el('p', 'end'); end.setAttribute('role', 'status'); put(bar, bk, pp, nx, end); put(box, ol, bar); var li = [];
    function lab() { pp.textContent = on ? 'Pause' : 'Play'; } lab();
    function go(i, hand) { var L = o.steps(); i = Math.max(0, Math.min(L.length - 1, i)); if (hand) { on = false; lab(); } o.set(i); li.forEach(function (e, j) { e.classList.toggle('now', j === i); e.classList.toggle('done', j < i); if (j === i) e.setAttribute('aria-current', 'step'); else e.removeAttribute('aria-current'); }); bk.disabled = !i; nx.disabled = i === L.length - 1; end.textContent = i === L.length - 1 ? o.end() : ''; if (li[i] && innerWidth < 900 && hand) li[i].scrollIntoView({ block: 'nearest' }); t = 0; }
    bk.onclick = function () { go(o.at() - 1, true); }; nx.onclick = function () { go(o.at() + 1, true); }; pp.onclick = function () { on = !on; lab(); if (on && o.at() === o.steps().length - 1) go(0); };
    var was = performance.now(); setInterval(function () { var now = performance.now(), d = Math.min(1, (now - was) / 1000); was = now; if (!on || document.hidden || !seen(o.stop)) return; t += d; var last = o.at() === o.steps().length - 1; if (t > (last ? 5 : 2.6)) go(last ? 0 : o.at() + 1); }, 200);
    return { build: function () { li = o.steps().map(function (s, i) { var e = el('li'), b = el('button'), x = o.row(s); put(b, pic(x.icon), put(el('span'), el('b', 0, x.name), el('em', 0, x.text)), x.tag ? el('small', 'ph', x.tag) : null); b.onclick = function () { go(i, true); }; e.append(b); return e; }); ol.replaceChildren.apply(ol, li); ol.classList.toggle('long', li.length > 6); go(0); }, go: go };
  }
  /* the wheel */
  var pt = chips('turns', A.turns.map(function (t) { return t.n; }), function (i) { G.pickTurn(i); });
  var TU = player({ id: 'turn', stop: 'wheel', steps: function () { return A.turns[G.turn].p; }, at: function () { return G.ts; }, set: function (i) { G.ts = i; say('turn'); }, row: function (p) { var x = name(p); return { icon: x.icon, name: x.w, text: x.q, tag: p === 'P' ? 'Prelim.' : p === 'R' ? 'Needs' : 'Phase ' + p }; }, end: function () { return A.turns[G.turn].time; } });
  G.pickTurn = function (i) { G.turn = i; G.ts = 0; pt(i); $('turnx').textContent = A.turns[i].x; TU.build(); say('turn', true); }; G.goPhase = function (p) { var k = A.turns[G.turn].p.indexOf(p); if (k < 0) { G.pickTurn(p === 'R' ? 2 : 0); k = A.turns[G.turn].p.indexOf(p); } TU.go(k, true); }; G.pickTurn(0);

  /* the stack */
  var pmap = chips('planes', ['All'].concat(A.names.slice().reverse()), function (i) { G.pickPlane(i ? 8 - i : -1); });
  function mini(id) { var b = el('button'); b.append(pic(C[id].icon)); b.title = C[id].name; b.setAttribute('aria-label', C[id].name); b.onclick = function () { G.pickItem(id); }; return b; }
  function drawMap() {
    pmap(G.plane < 0 ? 0 : 8 - G.plane); var c = $('plane'), x = G.item && C[G.item]; c.replaceChildren();
    if (G.plane < 0 && !x) { for (var i = 7; i >= 0; i--) (function (i) { var r = el('div', 'lrow'), h = el('button', 'ln'); r.style.setProperty('--c', A.css[i]); put(h, el('b', 0, A.names[i]), el('em', 0, A.phase[i])); h.onclick = function () { G.pickPlane(i); }; put(r, h); A.layers[i].forEach(function (o) { r.append(mini(o[0])); }); c.append(r); })(i); return; }
    if (G.plane > -1) { var g = el('div', 'tiles'); g.style.gridTemplateColumns = 'repeat(' + A.layers[G.plane].length + ',1fr)'; put(c, put(el('p', 'k'), el('b', 0, A.phase[G.plane] + '. '), A.say[G.plane])); A.layers[G.plane].forEach(function (o) { var b = el('button', 'tile'); put(b, pic(o[2]), el('span', 0, o[1])); b.setAttribute('aria-pressed', G.item === o[0]); b.onclick = function () { G.pickItem(G.item === o[0] ? null : o[0]); }; g.append(b); }); c.append(g); }
    if (x) { var d = el('div', 'one'), h = el('div', 'hd'); put(h, G.plane > -1 ? null : pic(x.icon, 'big'), el('h3', 0, x.name)); put(d, h, el('p', 0, x.what), put(el('p', 'st'), el('b', 0, 'Ask: '), x.ask), put(el('p', 'st'), el('b', 0, 'It stops: '), x.stops + '.')); [['It needs', x.needs], ['Needs it', x.feeds]].forEach(function (a) { if (!a[1].length) return; var m = el('div', 'mini'); m.append(el('b', 0, a[0])); a[1].forEach(function (id) { m.append(mini(id)); }); d.append(m); }); var l = el('a', 'txt s', 'Look inside'); l.href = 'map/#map=' + x.id; var b = el('button', 'txt s lk', 'All layers'); b.onclick = function () { G.pickPlane(-1); }; put(d, put(el('p', 'act2'), l, b)); c.append(d); }
  }
  G.pickPlane = function (i) { G.plane = i; G.item = null; drawMap(); say('map'); };
  G.pickItem = function (id) { G.item = id; if (id && G.plane > -1 && C[id].l !== G.plane) G.plane = C[id].l; drawMap(); say('map', id); }; drawMap();

  /* workflows */
  var pf = chips('flows1', A.flows.map(function (f) { return f.c; }), function (i) { G.pickFlow(i); });
  var FL = player({ id: 'flow', stop: 'flows', steps: function () { return A.flows[G.flow].s; }, at: function () { return G.fs; }, set: function (i) { G.fs = i; say('flow'); }, row: function (s) { return { icon: C[s[0]].icon, name: C[s[0]].name, text: s[1], tag: A.names[C[s[0]].l] }; }, end: function () { return A.flows[G.flow].end; } });
  G.pickFlow = function (i) { G.flow = i; G.fs = 0; pf(i); FL.build(); say('flow', true); }; G.goFlow = function (i) { FL.go(i, true); }; G.pickFlow(0);

  /* one part stops. The rings come from the links */
  var ps = chips('stones', A.stones.map(function (s) { return C[s[0]].name; }), function (i) { G.pickStone(i); });
  G.rings = function (id) { var d = {}, q = [id], out = [[], [], []]; d[id] = 0; while (q.length) { var x = q.shift(); C[x].feeds.forEach(function (y) { if (y in d || C[y].l > 5) return; d[y] = d[x] + 1; q.push(y); out[Math.min(2, d[y] - 1)].push(y); }); } return out; };
  G.pickStone = function (i) { G.stone = i; ps(i); var s = A.stones[i], r = G.rings(s[0]), c = $('rip'), n = r[0].length + r[1].length + r[2].length; c.replaceChildren(put(el('div', 'hd'), pic(C[s[0]].icon, 'big'), put(el('div'), el('h3', 0, s[1]), el('p', 0, n + ' other parts feel it.')))); [['Today', 'r0'], ['This week', 'r1'], ['This month', 'r2']].forEach(function (a, k) { if (!r[k].length) return; var g = el('div', 'rg ' + a[1]); g.append(el('b', 0, a[0])); var u = el('ul'); r[k].forEach(function (id) { u.append(put(el('li'), pic(C[id].icon), el('span', 0, C[id].name))); }); g.append(u); c.append(g); }); c.append(put(el('p', 'fixp'), el('b', 0, 'Prepare now: '), s[2])); say('stone'); }; G.pickStone(2);

  /* the review board */
  var pi = chips('ideas', A.ideas.map(function (x) { return x.n; }), function (i) { G.pickIdea(i); }), KI = [];
  A.checks.forEach(function (k, i) { var l = el('label', 'sw2'), b = el('input'); b.type = 'checkbox'; b.onchange = function () { G.flip(i); }; var s = put(el('span'), el('b', 0, k[0]), el('em')); put(l, pic(k[1]), s, b); $('checks').append(l); KI.push([b, s.lastChild]); });
  function drawIdea() { var x = A.ideas[G.idea]; pi(G.idea); $('ideat').textContent = x.t; KI.forEach(function (k, i) { k[0].checked = !!G.has[i]; k[1].textContent = G.has[i] ? A.checks[i][2] : x.fix[i] ? 'To do: ' + x.fix[i] + '.' : A.checks[i][2]; k[1].classList.toggle('no', !G.has[i]); }); }
  function shut() { G.gate = null; $('verdict').textContent = ''; $('verdict').className = 'end'; }
  G.pickIdea = function (i) { G.idea = i; G.has = A.ideas[i].has.slice(); shut(); drawIdea(); say('idea', true); };
  G.flip = function (i) { G.has[i] = G.has[i] ? 0 : 1; shut(); drawIdea(); say('idea'); };
  G.decide = function () { var n = G.has.filter(Boolean).length, hard = !G.has[1] ? 1 : !G.has[4] ? 4 : !G.has[3] ? 3 : -1, v = $('verdict'), miss = G.has.map(function (h, i) { return h ? null : A.checks[i][0].toLowerCase(); }).filter(Boolean); if (n === 6) { G.gate = 'go'; v.className = 'end good'; v.textContent = 'Go. The team starts today, and the reason is in the record.'; } else if (n >= 4 && hard < 0) { G.gate = 'if'; v.className = 'end warn'; v.textContent = 'Go, with a condition. In 30 days, answer the question about the ' + miss.join(' and the ') + '.'; } else { G.gate = 'no'; v.className = 'end bad'; var f = hard > -1 ? hard : G.has.indexOf(0); v.textContent = 'Come back next week. Start with ' + A.checks[f][0].toLowerCase() + (A.ideas[G.idea].fix[f] ? ': ' + A.ideas[G.idea].fix[f].toLowerCase() : '') + '.'; } say('gate'); };
  $('decide').onclick = G.decide; $('help').onclick = function () { G.has = [1, 1, 1, 1, 1, 1]; shut(); drawIdea(); say('idea'); }; G.pickIdea(0);

  /* reuse */
  var SI = A.parts.map(function (p, i) { var l = el('label', 'sw2'), b = el('input'); b.type = 'checkbox'; b.checked = G.share[i]; b.onchange = function () { G.setShare(i); }; put(l, pic(p[1]), el('span', 0, p[0]), b); $('share').append(l); return b; });
  G.days = function (n, s) { return s.reduce(function (a, x) { return a + (x ? 30 + 4 * n : 20 * n); }, 0); };
  function drawReuse() { var n = G.n, a = 100 * n, b = G.days(n, G.share), k = G.share.filter(Boolean).length, c = $('reuse1'), m = 600; $('projn').value = n; $('projn').style.setProperty('--p', (n - 1) * 20 + '%'); $('projo').textContent = n; c.replaceChildren(); [['Each project builds its own', a, 'bad'], ['With ' + k + ' shared part' + (k === 1 ? '' : 's'), b, 'good']].forEach(function (r) { var q = el('div', 'bar2 ' + r[2]), i = el('i'); i.style.width = Math.max(4, r[1] / m * 100) + '%'; put(q, el('span', 0, r[0]), i, el('b', 0, r[1] + ' days')); c.append(q); }); var d = a - b; c.append(el('p', 'end ' + (d < 0 ? 'bad' : ''), !k ? 'Select a part to share.' : d < 0 ? 'Do not share it yet. For one project, a shared part costs more.' : d === 0 ? 'It costs the same.' : 'You save ' + d + ' days, and you repair ' + k + ' part' + (k === 1 ? '' : 's') + ' in one place.')); }
  G.setN = function (n) { G.n = Math.max(1, Math.min(6, n)); drawReuse(); say('reuse'); }; $('projn').oninput = function () { G.setN(+this.value); };
  G.setShare = function (i) { G.share[i] = !G.share[i]; SI[i].checked = G.share[i]; drawReuse(); say('reuse', i); }; drawReuse();

  /* the roadmap */
  var pr = chips('isles', A.steps.map(function (s) { return s.n; }), function (i) { G.pickStep(i); });
  G.pickStep = function (i) { G.step = i; if (G.jump && (i === 1 || i === 2)) { G.jump = false; $('jump').checked = false; } drawStep(); say('step'); };
  function drawStep() { pr(G.step); var s = A.steps[G.step], c = $('isle'), u = el('ul', 'ex'); if (G.jump) { c.replaceChildren(el('h3', 0, 'One jump of 18 months'), el('p', 0, 'You pay for a year and a half, and nothing comes back until the end. If the money stops in month 12, you own an old company and half of a new one.'), el('p', 'end bad', 'No firm ground between today and the target.')); return; } s.on.forEach(function (t) { u.append(el('li', 0, t)); }); var d = el('dl', 'dl2'); [['Switched off', s.off], ['Systems', s.run], ['Days saved each month', s.back]].forEach(function (a) { put(d, el('dt', 0, a[0]), el('dd', 0, a[1])); }); c.replaceChildren(el('p', 'k', s.m ? 'Month ' + s.m : 'The start'), el('h3', 0, s.t), u, d); }
  $('jump').onchange = function () { G.jump = this.checked; if (G.jump) G.step = 3; drawStep(); say('step'); }; G.pickStep(0);

  /* the scale */
  var VA = [['arch', 'Architects', 1, 12, 3, ''], ['proj', 'Projects each year', 2, 40, 16, ''], ['dup', 'Double systems', 0, 30, 8, ''], ['re', 'Work done again', 0, 40, 15, '%']];
  G.sum = function () { var v = G.val, c = v.arch * 220, a = Math.round(v.proj * 400 * v.re / 100 * .5), b = Math.round(v.dup * 22.5), r = v.proj * 16; return { cost: c, back: a + b + r, a: a, b: b, r: r, k: (a + b + r) / c }; };
  VA.forEach(function (x) { G.val[x[0]] = x[4]; var d = el('div', 'q'), l = el('label', 0, x[1]), o = el('output'), r = el('input'); r.type = 'range'; r.min = x[2]; r.max = x[3]; r.step = 1; r.value = x[4]; r.id = 'v-' + x[0]; l.htmlFor = r.id; function sh() { o.textContent = G.val[x[0]] + x[5]; r.style.setProperty('--p', (G.val[x[0]] - x[2]) / (x[3] - x[2]) * 100 + '%'); } r.oninput = function () { G.val[x[0]] = +r.value; sh(); drawScale(); say('value'); }; sh(); put(d, l, o, r); $('vals').append(d); });
  function drawScale() { var s = G.sum(), c = $('scale1'), d = el('dl', 'dl2'); [['Less repeated work', s.a], ['Fewer double systems', s.b], ['Shared parts', s.r], ['Cost of the team', -s.cost]].forEach(function (a) { put(d, el('dt', 0, a[0]), el('dd', 0, (a[1] < 0 ? '' : '+') + a[1].toLocaleString('en-GB').replace('-', '\u2212') + ' days')); }); c.replaceChildren(el('h3', s.k < 1 ? 'badt' : 'goodt', s.k < 1 ? 'Not yet. One day of work gives only ' + s.k.toFixed(1) + ' back.' : 'Yes. One day of work gives ' + s.k.toFixed(1) + ' back.'), d, el('p', 'k', s.k < 1 ? 'Do not make the team larger. Give it the projects with the most repeated work first.' : s.k > 3 ? 'This is a strong case. Measure it, and show the leaders the real number.' : 'Good, but not safe. Measure it again in six months.')); } drawScale();

  A.monday.forEach(function (a) { $('monday').append(put(el('li'), el('span', 0, a[0]), el('em', 0, a[1]))); });

  /* dots */
  var stops = [].slice.call(document.querySelectorAll('[data-stop]')), dots = stops.map(function (s) { var a = el('a'); a.href = '#' + s.id; put(a, el('span', 0, s.dataset.stop)); a.setAttribute('aria-label', s.dataset.stop); $('dots').append(a); return a; }), q = false;
  function here() { q = false; var y = innerHeight * .5, k = 0; stops.forEach(function (s, i) { if (s.getBoundingClientRect().top <= y) k = i; }); dots.forEach(function (a, i) { if (i === k) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); }); } addEventListener('scroll', function () { if (!q) { q = true; requestAnimationFrame(here); } }, { passive: true }); here();
})();
