/* The living map at the top of the home page: grows once, then tells short stories by itself. */
(function () {
  'use strict';
  var cv = document.getElementById('stack'), box = document.getElementById('map'), cap = document.getElementById('lcap'), root = document.documentElement; if (!cv) return;
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches, A = null; try { A = window.createAtlas && window.createAtlas(cv, { lift: .27 }); } catch (e) { } if (!A) { root.classList.add('no3dmap'); return; }
  Object.assign(A.S, { grow: 8, gap: 5.5, az: -.5, el: .33, dist: innerWidth / innerHeight < .85 ? 112 : 126, y: 18.6, breathe: calm ? 0 : .7, spin: calm ? 0 : .16 }); A.C.gap = .6;
  var ST = [['A customer buys. The order moves through six layers.', [['CH-01', 'APP-01'], ['APP-01', 'INT-01'], ['INT-01', 'APP-02'], ['APP-02', 'CAP-04'], ['APP-01', 'INT-02'], ['INT-02', 'APP-04'], ['APP-04', 'DATA-03'], ['DATA-03', 'STR-01']]], ['A colleague asks AI. The answer has a source.', [['CH-05', 'APP-05'], ['APP-05', 'SEC-02'], ['APP-05', 'DATA-06'], ['DATA-06', 'STR-03'], ['APP-05', 'INT-04'], ['INT-04', 'APP-02']]], ['A project starts. You see what it changes.', [['PAT-04', 'APP-02'], ['APP-02', 'INT-01'], ['APP-02', 'INT-04'], ['APP-02', 'DATA-02'], ['APP-02', 'CAP-04'], ['CH-04', 'APP-02']]]];
  var t = 0, k = -1, last = 0, down = null, slow = 0, dirty = 4;
  function story(i) { var on = {}, p = {}, f = {}; if (i < 0) { A.S.trace = A.S.pairs = A.S.flip = null; cap.classList.remove('on'); return; } ST[i][1].forEach(function (x) { on[x[0]] = on[x[1]] = 1; p[x[0] + x[1]] = 1; A.links.forEach(function (l) { if (l.a.id === x[1] && l.b.id === x[0]) f[l.a.id + l.b.id] = 1; }); }); A.S.trace = on; A.S.pairs = p; A.S.flip = f; cap.textContent = ST[i][0]; cap.classList.add('on'); }
  function frame(now) {
    requestAnimationFrame(frame); var raw = now - last, dt = Math.min(raw / 1000, .06); last = now; if (document.hidden || scrollY > box.offsetHeight) return;
    if (calm) { if (dirty-- > 0) A.render(.016, true); return; }
    t += dt; var c = t - 7, n = c < 0 ? -1 : c % 11 < 7 ? Math.floor(c / 11) % ST.length : -1; if (n !== k) { k = n; story(k); } A.render(dt);
    if (raw < 220 && t > 5) { slow = raw > 31 ? slow + 1 : Math.max(0, slow - .5); if (slow > 45) { slow = -80; A.lower(); } }
  }
  cv.addEventListener('pointerdown', function (e) { down = { x: e.clientX, y: e.clientY, a: A.drag.az, e: A.drag.el }; });
  addEventListener('pointermove', function (e) { if (!down) return; A.drag.az = Math.min(1.2, Math.max(-1.2, down.a - (e.clientX - down.x) * .006)); if (e.pointerType === 'mouse') A.drag.el = Math.min(.6, Math.max(-.22, down.e + (e.clientY - down.y) * .004)); dirty = 2; }, { passive: true });
  ['pointerup', 'pointercancel'].forEach(function (x) { addEventListener(x, function () { down = null; }); });
  var w = innerWidth, h = innerHeight; addEventListener('resize', function () { if (innerWidth === w && Math.abs(innerHeight - h) < 120 && matchMedia('(hover:none)').matches) return; w = innerWidth; h = innerHeight; A.resize(); dirty = 3; });
  if (document.fonts) document.fonts.load('650 20px Archivo').then(function () { A.retext(); dirty = 3; });
  cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); root.classList.add('no3dmap'); });
  window.__lead = { A: A, story: story }; requestAnimationFrame(function (n) { last = n; frame(n); });
})();
