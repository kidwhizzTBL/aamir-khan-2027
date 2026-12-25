/* Every course and certification as a star. A small planetarium drawn on a 2D canvas; the list below it is the source of the data. */
(function () {
  'use strict';
  var sec = document.getElementById('learning'), canvas = document.getElementById('sky'); if (!sec || !canvas) return;
  var x = canvas.getContext('2d'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches, $ = function (i) { return document.getElementById(i); };
  var rows = [].slice.call(sec.querySelectorAll('#creds li')), chips = [].slice.call(sec.querySelectorAll('.chips button')), q = $('cq'), more = $('cmore'), count = $('ccount'), card = $('star'), names = chips.slice(1).map(function (b) { return b.dataset.g; });
  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  var s = 9; function rnd() { s = (s * 16807) % 2147483647; return s / 2147483647; }
  /* place each group around the sky, stars spread inside it, joined by their shortest links */
  var G = names.map(function (n, i) { return { n: n, lon: i / names.length * Math.PI * 2, lat: i % 2 ? -.17 : .2, st: [], ln: [] }; }), stars = [];
  rows.forEach(function (li, i) { var g = G[names.indexOf(li.dataset.g)], best = null, bd = -1; for (var k = 0; k < 14; k++) { var a = rnd() * 6.283, r = Math.sqrt(rnd()), c = [g.lon + Math.cos(a) * r * .325, g.lat + Math.sin(a) * r * .27], m = 9; g.st.forEach(function (o) { m = Math.min(m, Math.hypot(o.lon - c[0], (o.lat - c[1]) * 1.2)); }); if (m > bd) { bd = m; best = c; } } var o = { lon: best[0], lat: best[1], li: li, g: g, p: rnd() * 6.283, r: 2.1 + rnd() * 1.9, on: 1, e: 1, sx: 0, sy: 0, vis: false }; g.st.push(o); stars.push(o); });
  G.forEach(function (g) { var inn = [g.st[0]], out = g.st.slice(1); while (out.length) { var b = [9]; inn.forEach(function (a) { out.forEach(function (c, j) { var d = Math.hypot(a.lon - c.lon, a.lat - c.lat); if (d < b[0]) b = [d, a, c, j]; }); }); g.ln.push([b[1], b[2]]); inn.push(b[2]); out.splice(b[3], 1); } });
  var dust = []; for (var i = 0; i < 520; i++) dust.push([rnd() * 6.283, (rnd() - .5) * 2.4, rnd() * 1.1 + .3, rnd() * .6 + .2]);

  var yaw = 0, pit = .07, zoom = 1, gy = 0, gp = .07, gz = 1, W = 0, H = 0, D = 1, t = 0, group = '', open = false, sel = null, hov = null, drag = null, vel = 0, idle = true;
  function size() { W = canvas.clientWidth; H = canvas.clientHeight; D = Math.min(devicePixelRatio || 1, 2); canvas.width = W * D; canvas.height = H * D; }
  function base() { return W < 700 ? W * .82 : Math.min(W * .56, H * 1.02); }
  function proj(lon, lat) { var l = lon - yaw, c = Math.cos(lat), X = c * Math.sin(l), Z = c * Math.cos(l), Y = Math.sin(lat), cp = Math.cos(pit), sp = Math.sin(pit), y = Y * cp - Z * sp, z = Z * cp + Y * sp; if (z < .12) return null; var k = 2 / (1 + z) * base() * zoom * .92; return [W / 2 + X * k, H / 2 - y * k, z]; }
  function near(a) { a = (a + Math.PI) % 6.28318; if (a < 0) a += 6.28318; return a - Math.PI; }
  function face(lon, lat, z) { idle = false; vel = 0; gy = yaw + near(lon - yaw); gp = lat + .045; gz = z; }

  function filter(scroll) {
    var w = q.value.trim().toLowerCase(), n = 0, first = null, cap = 12; sec.classList.toggle('all', open || !!w || !!group);
    stars.forEach(function (o) { var m = (!group || o.li.dataset.g === group) && (!w || (o.li.textContent + ' ' + o.li.dataset.g).toLowerCase().indexOf(w) > -1); o.on = m ? 1 : 0; o.li.hidden = !m; if (m) { n++; if (!first) first = o; } o.li.classList.toggle('late', m && n > cap); });
    count.textContent = n === rows.length ? 'All ' + n + ' courses and certifications' : n + (n === 1 ? ' match' : ' matches'); more.hidden = sec.classList.contains('all') || n <= cap; $('cnone').hidden = n > 0;
    if (w && first) face(first.g.lon, first.g.lat, 1.25); if (sel && !sel.on) pick(null);
  }
  function choose(g) { group = g; chips.forEach(function (b) { b.setAttribute('aria-pressed', (b.dataset.g || '') === g); }); if (g) { var o = G[names.indexOf(g)]; face(o.lon, o.lat, W < 700 ? 1.4 : 1.22); } else { gz = 1; gp = .07; } pick(null); filter(); }
  chips.forEach(function (b) { b.addEventListener('click', function () { choose(b.dataset.g || ''); }); });
  q.addEventListener('input', function () { filter(); }); more.addEventListener('click', function () { open = true; filter(); });
  function pick(o) { sel = o; card.hidden = !o; if (!o) return; var a = o.li.querySelector('a'); card.querySelector('b').textContent = o.li.querySelector('b').textContent; card.querySelector('span').textContent = o.li.querySelector('span').textContent; var l = card.querySelector('a'); l.hidden = !a; if (a) l.href = a.href; }
  function hit(e) { var r = canvas.getBoundingClientRect(), X = e.clientX - r.left, Y = e.clientY - r.top, b = null, bd = e.pointerType === 'mouse' ? 18 : 28; stars.forEach(function (o) { if (!o.vis || !o.on) return; var d = Math.hypot(o.sx - X, o.sy - Y); if (d < bd) { bd = d; b = o; } }); return b; }
  function tag(e) { var r = canvas.getBoundingClientRect(), X = e.clientX - r.left, Y = e.clientY - r.top; return G.filter(function (g) { return g.box && X > g.box[0] && X < g.box[2] && Y > g.box[1] && Y < g.box[3]; })[0]; }
  canvas.addEventListener('pointerdown', function (e) { if (e.button) return; drag = { x: e.clientX, y: e.clientY, m: 0, lx: e.clientX }; });
  addEventListener('pointermove', function (e) { if (!drag) return; drag.m = Math.max(drag.m, Math.abs(e.clientX - drag.x)); if (drag.m > 5) { var d = -(e.clientX - drag.lx) / (base() * zoom); gy += d; yaw += d; vel = d; idle = false; canvas.classList.add('grab'); } drag.lx = e.clientX; });
  canvas.addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse' || drag) return; hov = hit(e); canvas.style.cursor = hov || tag(e) ? 'pointer' : ''; });
  canvas.addEventListener('pointerleave', function () { hov = null; });
  function drop(e) { if (!drag) return; var m = drag.m; drag = null; canvas.classList.remove('grab'); if (m > 5) { if (!calm) gy += vel * 9; } else if (e.type === 'pointerup') { var o = hit(e), g; if (o) pick(o); else if ((g = tag(e))) choose(g.n); else pick(null); } }
  addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
  canvas.addEventListener('keydown', function (e) { var n = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!n) return; e.preventDefault(); choose(names[(names.indexOf(group) + n + names.length + (group ? 0 : n < 0 ? 1 : 0)) % names.length]); });

  function draw(dt) {
    if (canvas.clientWidth !== W || canvas.clientHeight !== H) size(); if (!calm) t += dt; if (idle && !calm && !hov) gy += dt * .022;
    var k = calm ? 1 : 1 - Math.exp(-dt * 3.6); yaw += (gy - yaw) * k; pit += (gp - pit) * k; zoom += (gz - zoom) * k; x.setTransform(D, 0, 0, D, 0, 0); x.clearRect(0, 0, W, H);
    dust.forEach(function (d) { var p = proj(d[0], d[1]); if (!p) return; x.globalAlpha = d[3]; x.fillStyle = '#c5cbe6'; x.beginPath(); x.arc(p[0], p[1], d[2], 0, 6.283); x.fill(); });
    stars.forEach(function (o) { o.e += (o.on - o.e) * k; var p = proj(o.lon, o.lat); o.vis = !!p && p[0] > -20 && p[0] < W + 20; if (p) { o.sx = p[0]; o.sy = p[1]; } });
    G.forEach(function (g) {
      var hot = group === g.n || (hov && hov.g === g); x.lineWidth = hot ? 1.5 : 1; x.strokeStyle = hot ? '#ffb454' : '#8a93cf';
      g.ln.forEach(function (l) { if (!l[0].vis || !l[1].vis || Math.abs(l[0].sx - l[1].sx) > W * .6) return; x.globalAlpha = Math.min(l[0].e, l[1].e) * (hot ? .75 : .38) + .05; x.beginPath(); x.moveTo(l[0].sx, l[0].sy); x.lineTo(l[1].sx, l[1].sy); x.stroke(); });
      g.box = null; var p = proj(g.lon, g.lat + .36); if (p && p[0] > -60 && p[0] < W + 60) { var fs = W < 700 ? 16 : 18; x.font = '660 ' + fs + 'px Archivo, sans-serif'; x.textAlign = 'center'; var tx = g.n + '  ' + g.st.length, w = x.measureText(tx).width / 2 + 12, py = Math.max(p[1], H * .1 + 16); x.globalAlpha = group && !hot ? .45 : 1; x.fillStyle = hot ? '#ffb454' : '#fdf6ec'; x.fillText(tx, p[0], py); g.box = [p[0] - w, py - 24, p[0] + w, py + 14]; }
    });
    stars.forEach(function (o) { if (!o.vis) return; var big = o === hov || o === sel, tw = .8 + Math.sin(t * 1.3 + o.p) * .2, r = o.r * (big ? 2.1 : 1) * (.55 + o.e * .45) * Math.sqrt(zoom); x.globalAlpha = (.16 + .84 * o.e); x.fillStyle = big ? '#ffb454' : '#fff2d8'; x.beginPath(); x.arc(o.sx, o.sy, r, 0, 6.283); x.fill(); if (o.e > .3) { x.globalAlpha = .16 * tw * o.e * (big ? 2 : 1); x.beginPath(); x.arc(o.sx, o.sy, r * 3.4, 0, 6.283); x.fill(); } });
    if (hov && hov.vis) { var n = hov.li.querySelector('b').textContent; if (n.length > 58) n = n.slice(0, 56) + '…'; x.globalAlpha = 1; x.font = '600 16px Archivo, sans-serif'; x.textAlign = 'left'; var tw2 = x.measureText(n).width, bx = clamp(hov.sx - tw2 / 2 - 14, 8, W - tw2 - 36), by = hov.sy - 58 < 6 ? hov.sy + 22 : hov.sy - 58; x.fillStyle = '#fdf6ec'; x.beginPath(); if (x.roundRect) x.roundRect(bx, by, tw2 + 28, 38, 8); else x.rect(bx, by, tw2 + 28, 38); x.fill(); x.fillStyle = '#10233a'; x.fillText(n, bx + 14, by + 25); }
    x.globalAlpha = 1;
  }
  sec.classList.add('live'); size(); filter();
  var on = false, last = 0, id = 0; function tick(n) { id = 0; if (!on) return; draw(Math.min((n - last) / 1000, .05)); last = n; id = requestAnimationFrame(tick); }
  new IntersectionObserver(function (e) { on = e[e.length - 1].isIntersecting; if (on && !id) { last = performance.now(); id = requestAnimationFrame(tick); } }).observe(canvas);
  window.__sky = { choose: choose, stars: stars, pick: pick, snap: function () { yaw = gy; pit = gp; zoom = gz; } };
})();
