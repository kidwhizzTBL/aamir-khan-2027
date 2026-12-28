/* One room: controls in HTML, the scene, and one decision. */
(function () {
  'use strict';
  var D = window.Deck, Pen = D.Pen, loop = D.loop, clamp = D.clamp, Log = D.Log, el = D.el, calm = D.calm, ROOMS = window.ROOMS, $ = function (i) { return document.getElementById(i); };

  var id = document.body.dataset.room, cv = $('scene'); if (!id || !cv) return;
  var S = Pen(cv), ctl = $('controls'), say = $('say'), nums = $('nums'), hits = [], NUM = {};
  S.clamp = clamp; S.ease = function (a, b, r) { return calm ? b : a + (b - a) * (1 - Math.exp(-S.dt * (r || 6))); };
  S.say = function (t, good) { if (say.textContent !== t) say.textContent = t; say.className = good === true ? 'good' : good === false ? 'bad' : ''; };
  S.num = function (k, v, col) { if (!NUM[k]) { var d = el('div'), a = el('dt', '', k), b = el('dd'); d.append(a, b); nums.append(d); NUM[k] = b; } if (NUM[k].textContent !== String(v)) NUM[k].textContent = v; if (col !== undefined) NUM[k].style.color = col || ''; };
  S.btn = function (t, f, main) { var b = el('button', main ? 'go' : 'opt', t); b.onclick = f; ctl.append(b); return b; };
  S.seg = function (label, o, f, at) { var g = el('div', 'seg'); g.setAttribute('role', 'group'); g.setAttribute('aria-label', label); g.append(el('span', 'slab', label)); var r = el('div', 'srow'), B = o.map(function (t, i) { var b = el('button', '', t); b.onclick = function () { set(i); f(i); }; r.append(b); return b; }); function set(i) { B.forEach(function (b, n) { b.setAttribute('aria-pressed', n === i); }); } set(at || 0); g.append(r); ctl.append(g); return { set: function (i) { set(i); f(i); } }; };
  S.range = function (label, a, b, v, st, f, fmt) { var l = el('label', 'rng'), h = el('span', 'slab', label), o = el('output'), r = el('input'); r.type = 'range'; r.min = a; r.max = b; r.step = st; r.value = v; function go() { var x = +r.value; o.textContent = fmt ? fmt(x) : x; r.style.setProperty('--p', (x - a) / (b - a) * 100 + '%'); f(x); } r.oninput = go; h.append(o); l.append(h, r); ctl.append(l); go(); return { set: function (x) { r.value = x; go(); } }; };
  S.tog = function (label, v, f) { var b = el('button', 'tog'); b.setAttribute('role', 'switch'); b.append(el('span', '', label), el('i')); function set(x) { v = x; b.setAttribute('aria-checked', v); f(v); } b.onclick = function () { set(!v); }; ctl.append(b); set(v); return { set: set }; };
  S.box2 = function () { var d = el('div', 'extra'); ctl.append(d); return d; };
  S.hit = function (x, y, w, h, f) { hits.push([x, y, w, h, f]); };
  function at(e) { var r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; } S.mx = S.my = -999;
  function over(p) { for (var i = hits.length; i--;) { var h = hits[i]; if (p[0] >= h[0] && p[0] <= h[0] + h[2] && p[1] >= h[1] && p[1] <= h[1] + h[3]) return h; } }
  var down = null; cv.addEventListener('pointerdown', function (e) { var p = at(e); down = { p: p, l: p, m: 0 }; if (S.grab) S.grab(p[0], p[1]); if (e.pointerType === 'mouse') cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', function (e) { var p = at(e); if (e.pointerType === 'mouse') { S.mx = p[0]; S.my = p[1]; } if (down) { down.m += Math.abs(p[0] - down.l[0]) + Math.abs(p[1] - down.l[1]); if (S.drag) S.drag(p[0] - down.l[0], p[1] - down.l[1], p[0], p[1]); down.l = p; } cv.style.cursor = over(p) ? 'pointer' : S.drag ? (down ? 'grabbing' : 'grab') : ''; });
  cv.addEventListener('pointerup', function (e) { if (!down) return; var p = at(e), m = down.m; down = null; if (S.drop) S.drop(); if (m < 9) { var h = over(p); if (h) h[4](); else if (S.tap) S.tap(p[0], p[1]); } }); cv.addEventListener('pointercancel', function () { down = null; if (S.drop) S.drop(); }); cv.addEventListener('pointerleave', function () { S.mx = S.my = -999; });
  S.W = cv.clientWidth; S.H = cv.clientHeight; S.ph = S.W < 560;
  var draw = window.SCENES[id](S), born = 0; S.size(); if (S.resized) S.resized();
  loop(cv, function (dt) { if (!S.size()) return; S.dt = dt; S.t += dt; born = Math.min(1, born + dt * 1.6); hits.length = 0; draw(); });
  window.__room = { S: S, hits: hits };

  /* the decision, and the light of this room */
  var dec = $('decide'), R = ROOMS.find(function (r) { return r.id === id; }), out = $('dout'), lamp = $('lamp');
  R.opts.forEach(function (o) { var b = el('button', 'dopt', o[0]); b.onclick = function () { [].forEach.call($('dopts').children, function (c) { c.setAttribute('aria-pressed', c === b); c.classList.toggle('right', c === b && !!o[1]); }); out.textContent = (o[1] ? 'Yes. ' : 'Not yet. ') + o[2]; out.className = o[1] ? 'good' : 'bad'; if (o[1]) { Log.add(id); lit(true); } }; $('dopts').append(b); });
  function lit(now) { var a = Log.get(), on = a.indexOf(id) > -1; dec.classList.toggle('lit', on); if (now) { dec.classList.remove('flash'); void dec.offsetWidth; dec.classList.add('flash'); } lamp.textContent = on ? (a.length >= 20 ? 'All 20 lights are on. Go to the deck to see the ship sail.' : 'The light in this room is on. ' + a.length + ' of 20.') : 'Make the correct decision to switch on the light in this room.'; document.querySelectorAll('.map a').forEach(function (m) { m.classList.toggle('on', a.indexOf(m.dataset.id) > -1); }); }
  lit(false);
})();
