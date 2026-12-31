/* 36 lanterns around one lighthouse. Each lantern is a person. */
(function () {
  'use strict';
  var D = window.VOX, $ = function (i) { return document.getElementById(i); }, calm = matchMedia('(prefers-reduced-motion: reduce)').matches, th = '', at = 32, on = !calm, t = 0, W = null, KEYS = D.o, B = [];
  function pool() { return D.v.map(function (v, i) { return i; }).filter(function (i) { return !th || D.v[i].t === th; }); }
  function show(i) { at = i; t = 0; var v = D.v[i]; $('vq').textContent = '“' + v.q + '”'; $('vw').textContent = v.w + ', ' + v.y; if (W) W(i); }
  function theme(k) { th = k; B.forEach(function (b) { b.setAttribute('aria-pressed', b.k === k); }); show(pool()[0]); }
  [''].concat(KEYS).forEach(function (k) { var b = document.createElement('button'); b.type = 'button'; b.k = k; b.textContent = k ? D.t[k] : 'All 36'; b.onclick = function () { theme(k); }; $('themes').append(b); B.push(b); });
  function step() { var p = pool(), k = p.indexOf(at); show(p[(k + 1) % p.length]); } function lab() { $('vplay').textContent = on ? 'Pause' : 'Play'; } lab();
  $('vnext').onclick = function () { on = false; lab(); step(); }; $('vplay').onclick = function () { on = !on; lab(); }; B[0].setAttribute('aria-pressed', true); show(at);
  setInterval(function () { if (!on || document.hidden || scrollY > innerHeight * .8) return; t += .25; if (t > 5) step(); }, 250);

  var S = window.GS, P = window.GP; if (!S || !P || !P.kit || !window.Voyage) { document.documentElement.classList.add('no3d'); return; } var T = S.T, V = S.V, PI = S.PI, K = P.kit, COL = { deliver: S.AM, people: S.CO, skill: S.TE, clear: S.PU };
  function lantern(c) { return P.fade(S.make(function (k) { k.lathe('paint', [[0, -.9], [.8, -.8], [.95, 0], [.75, .22], [0, .26]], 0x343c94).tor('gold', .9, .07, S.GO, 0, .05, 0, [PI / 2, 0, 0]).cyl('gold', .52, .58, .16, S.GO, 0, .36, 0).cyl('glass', .42, .42, 1, 0xfff0d0, 0, .95, 0).ball('lit', .28, c, 0, .92, 0, 2.2).cyl('gold', .5, .5, .1, S.GO, 0, 1.5, 0).add('paint', new T.ConeGeometry(.56, .55, 20), c, 0, 1.82, 0).tor('gold', .16, .04, S.GO, 0, 2.2, 0); for (var i = 0; i < 4; i++) { var a = i * PI / 2 + .78; k.cyl('gold', .03, .03, 1.1, S.GO, Math.cos(a) * .44, .95, Math.sin(a) * .44); } })); }
  function Sea(X) {
    var g = new T.Group(), isl = P.island(4.6, 6), tw = K.tower(), L = [], tg = [], n = {}, now = X.tag('', 'act'), rib = K.ribbon(S.AM, S.CR, 1), pk = K.packet(S.AM); tw.position.y = 1; g.add(isl, tw, rib, pk); var beam = K.light(g, 12.1);
    KEYS.forEach(function (k, s) { var c = 0, all = D.v.filter(function (v) { return v.t === k; }).length, a0 = s * PI / 2 + PI / 4; D.v.forEach(function (v, i) { if (v.t !== k) return; var row = c % 3, m = Math.ceil(all / 3), col = Math.floor(c / 3), r = 9.2 + row * 4.5, a = a0 + ((col + (row % 2) * .5) / m - .5 + .12) * 1.32, o = lantern(COL[k]), h = S.halo(COL[k], 5); h.position.y = 1; o.add(h); o.h = h; o.position.set(Math.sin(a) * r, 0, Math.cos(a) * r * .86); o.k = 1; o.s = 1; o.y = 0; o.i = i; o.t = k; o.userData.act = function () { on = false; lab(); if (th && D.v[i].t !== th) theme(''); show(i); }; X.ray(0, o); g.add(o); L[i] = o; c++; }); var e = X.tag(D.t[k], 'act2'); e.act = function () { theme(k); }; tg.push([e, function () { return V(Math.sin(a0) * 22.5, 3.4, Math.cos(a0) * 19); }, function () { return !X.phone(); }]); });
    tg.push([now, function () { return L[at].position.clone().add(V(0, 4.6, 0)); }]); W = function (i) { now.textContent = D.v[i].w; run = 0; X.wake(200); X.pop(L[i].position.clone().add(V(0, 2.4, 0)), 16, 6, [COL[D.v[i].t], S.CR]); }; var run = 0; now.textContent = D.v[at].w;
    return { g: g, tags: tg, tick: function (dt, tt) {
      var b = X.calm ? 0 : tt, q = L[at]; beam(.75, b); run += dt * 1.1; L.forEach(function (o, i) { var me = i === at, lit = !th || o.t === th; o.s = X.damp(o.s, me ? 1.75 : lit ? 1.12 : .85, 5, dt); o.scale.setScalar(o.s); o.y = X.damp(o.y, me ? 1.6 : 0, 4, dt); o.position.y = .1 + o.y + Math.sin(b * 1.2 + i * 1.7) * .13; o.rotation.z = Math.sin(b * 1.1 + i) * .05; K.lite(o, lit ? 1 : .22, dt, X); o.h.material.opacity = me ? .95 : lit ? .42 + Math.sin(b * 2 + i) * .1 : .05; }); rib.join(V(0, 12.2, 0), q.position.clone().add(V(0, 2.4, 0)), 2.4); rib.u.g.value = Math.min(1.01, run); rib.set(1.2); rib.at(Math.min(1, run), pk.position); pk.visible = run < 1; pk.rotation.y = b * 3;
      X.light(0, q.position.x, q.position.z, 3, 1, COL[q.t]); KEYS.forEach(function (k, s) { var a = s * PI / 2 + PI / 4; X.light(s + 1, Math.sin(a) * 13, Math.cos(a) * 11, 5, !th || th === k ? .55 : .08, COL[k]); }); X.shade(0, 0, 0, 7, .5);
    } };
  }
  window.Voyage({ days: { night: [0x070b2e, 0x2a2478, 0xb0609c, 0xffc890, .2, .1, 1, 1] }, stops: [{ i: 0, y: 3.2, z: 1, az: -.06, el: .5, w: 48, h: 36, day: 'night', p: .42, pw: 46 }], scenes: [Sea] });
})();
