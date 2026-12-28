/* How I work with people: five habits, one small picture of a team that rearranges for each. */
(function () {
  'use strict';
  var sec = document.getElementById('people'), svg = document.getElementById('crew'); if (!sec || !svg) return;
  var NS = 'http://www.w3.org/2000/svg', calm = matchMedia('(prefers-reduced-motion: reduce)').matches, li = [].slice.call(sec.querySelectorAll('.habits li')), COL = ['#fff1d8', '#ff94b6', '#ff94b6', '#ff94b6', '#8fa4ff', '#6cc4ff', '#5cdcc9', '#b9a4ff', '#8fa4ff', '#ffb454'];
  function el(t, a, p) { var e = document.createElementNS(NS, t); for (var k in a) e.setAttribute(k, a[k]); (p || svg).appendChild(e); return e; }
  var tree = [[310, 90], [130, 235], [310, 235], [490, 235], [70, 400], [190, 400], [310, 400], [430, 400], [550, 400]], TL = [[0, 1], [0, 2], [0, 3], [1, 4], [1, 5], [2, 6], [3, 7], [3, 8]];
  function ring(n, r, ry) { var o = []; for (var i = 0; i < n; i++) { var a = i / n * 6.2832 - 1.5708; o.push([310 + Math.cos(a) * r, 268 + Math.sin(a) * ry]); } return o; }
  var all = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], R10 = ring(10, 222, 178), outer = [[70, 90], [70, 235], [190, 70], [430, 70], [70, 400], [190, 450], [310, 60], [430, 450], [550, 160]];
  /* p: places (the last one is me). l: links. on: people in the light. box: the system that somebody built */
  var S = [
    { p: tree.concat([[372, 478]]), base: TL, l: [[6, 0], [6, 1], [6, 3], [6, 5], [6, 7], [9, 6]], on: [6, 9] },
    { p: [[540, 130], [430, 160], [540, 240], [320, 205], [430, 270], [210, 250], [320, 315], [100, 295], [210, 360], [430, 380]], l: [[7, 5], [5, 3], [3, 1], [1, 0], [8, 6], [6, 4], [4, 2], [9, 4], [9, 6]], on: all },
    { p: outer.slice(0, 8).concat([[190, 268], [430, 268]]), l: [[8, 9]], on: [8, 9], box: 1 },
    { p: outer.concat([[262, 268]]).map(function (q, i) { return i === 8 ? [362, 268] : q; }), l: [[8, 9]], on: [8, 9] },
    { p: R10, l: all.map(function (i) { return [i, (i + 1) % 10]; }).concat([[0, 4], [2, 6], [4, 8], [6, 9], [8, 2]]), on: all }
  ];
  var gb = el('g', { stroke: '#5a64ad', 'stroke-width': 2 }), gl = el('g', { stroke: '#ffb454', 'stroke-width': 3, 'stroke-linecap': 'round' }), base = TL.map(function () { return el('line', { opacity: 0 }, gb); }), links = []; for (var i = 0; i < 15; i++) links.push(el('line', { opacity: 0 }, gl));
  var box = el('g', { opacity: 0 }); el('rect', { x: 268, y: 226, width: 84, height: 84, rx: 12, fill: '#1c2560', stroke: '#6cc4ff', 'stroke-width': 3 }, box); [246, 264, 282].forEach(function (y) { el('path', { d: 'M284 ' + y + 'h38', stroke: '#6cc4ff', 'stroke-width': 5, 'stroke-linecap': 'round' }, box); el('circle', { cx: 336, cy: y, r: 3.5, fill: '#5cf0dc' }, box); });
  var P = S[0].p.map(function (q, i) { var g = el('g', {}), h = el('circle', { r: 46, fill: COL[i], opacity: 0 }, g); el('path', { d: 'M-23 32c0-20 9-29 23-29s23 9 23 29z', fill: COL[i] }, g); el('circle', { cy: -14, r: 13, fill: COL[i] }, g); return { x: q[0], y: q[1], o: 1, h: 0, g: g, halo: h }; });
  var cur = -1, id = 0, last = 0, bx = 0, L = links.map(function () { return 0; }), B = 0;
  function draw(k) {
    var s = S[cur], move = 0; P.forEach(function (p, i) { var on = s.on.indexOf(i) > -1, o = on ? 1 : .34, h = on && s.on.length < 10 ? .2 : 0; move += Math.abs(s.p[i][0] - p.x) + Math.abs(s.p[i][1] - p.y) + Math.abs(o - p.o) * 9; p.x += (s.p[i][0] - p.x) * k; p.y += (s.p[i][1] - p.y) * k; p.o += (o - p.o) * k; p.h += (h - p.h) * k; p.g.setAttribute('transform', 'translate(' + p.x.toFixed(1) + ' ' + p.y.toFixed(1) + ')'); p.g.setAttribute('opacity', p.o.toFixed(2)); p.halo.setAttribute('opacity', p.h.toFixed(2)); });
    function put(e, l) { var a = P[l[0]], b = P[l[1]]; e.setAttribute('x1', a.x); e.setAttribute('y1', a.y); e.setAttribute('x2', b.x); e.setAttribute('y2', b.y); }
    B += ((s.base ? .8 : 0) - B) * k; base.forEach(function (e, i) { put(e, TL[i]); e.setAttribute('opacity', B.toFixed(2)); }); links.forEach(function (e, i) { var l = s.l[i]; L[i] += ((l ? .8 : 0) - L[i]) * k; if (l) put(e, l); e.setAttribute('opacity', L[i].toFixed(2)); }); bx += ((s.box ? 1 : 0) - bx) * k; box.setAttribute('opacity', bx.toFixed(2)); return move;
  }
  function tick(n) { var dt = Math.min((n - last) / 1000, .05); last = n; id = draw(1 - Math.exp(-dt * 5)) > .6 ? requestAnimationFrame(tick) : 0; if (!id) draw(1); }
  function show(i) { if (i === cur) return; cur = i; li.forEach(function (x, n) { var b = x.querySelector('button'); b.setAttribute('aria-expanded', n === i); x.querySelector('div').hidden = n !== i; }); if (calm || !show.go) draw(1); else if (!id) { last = performance.now(); id = requestAnimationFrame(tick); } show.go = 1; }
  li.forEach(function (x, i) { var h = x.querySelector('h3'), b = document.createElement('button'), d = x.querySelector('div'); b.type = 'button'; b.textContent = h.textContent; d.id = 'habit' + i; b.setAttribute('aria-controls', d.id); h.textContent = ''; h.appendChild(b); b.onclick = function () { show(i); }; });
  sec.classList.add('live'); show(0);
})();
