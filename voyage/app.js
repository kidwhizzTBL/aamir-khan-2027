(function () {
  'use strict';
  var $ = function (i) { return document.getElementById(i); }, root = document.documentElement;
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var voyage = $('voyage'), canvas = $('world'), legs = [].slice.call(document.querySelectorAll('.leg')), cards = legs.map(function (l) { return l.querySelector('.card'); });
  var links = [].slice.call(document.querySelectorAll('.rail a')), boat = document.querySelector('.boat'), top = document.querySelector('.top');
  function clamp(x, a, b) { return Math.min(b, Math.max(a, x)); }
  function smooth(a, b, x) { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); }

  /* ---- the voyage ---- */
  var world = null;
  try { if (window.THREE && window.createWorld) world = window.createWorld({ canvas: canvas, reduced: calm }); } catch (err) { console.warn('3D view unavailable', err); }
  if (!world) root.classList.add('no3d');
  else {
    var geo = [], centres = [], dots = [], vh = innerHeight, u = 0, clock = 0, last = 0, shown = false, dirty = true, slow = 0, cur = -1, jump = false;
    var tags = world.labels.map(function (l) { var d = document.createElement('div'), s = document.createElement('span'); d.className = 'tag' + (l.minor ? ' minor' : ''); s.textContent = l.text; d.appendChild(s); $('tags').appendChild(d); return d; });
    var measure = function () {
      vh = innerHeight; var y0 = scrollY;
      geo = legs.map(function (l) { var r = l.getBoundingClientRect(); return { t: r.top + y0, h: r.height }; });
      centres = geo.map(function (g) { return g.t + g.h / 2; });
      var base = document.querySelector('.rail').getBoundingClientRect().left;
      dots = links.map(function (a) { var r = a.getBoundingClientRect(); return r.left + r.width / 2 - base; });
      world.resize(); dirty = true;
    };
    /* Section position as a number: 3 means section 3 is centred, 3.5 is mid-flight. Holds still around each centre. */
    var where = function () {
      var s = scrollY + vh / 2, n = centres.length; if (s <= centres[0]) return 0; if (s >= centres[n - 1]) return n - 1;
      for (var i = 0; i < n - 1; i++) if (s < centres[i + 1]) { var f = (s - centres[i]) / (centres[i + 1] - centres[i]); return i + clamp((f - .2) / .6, 0, 1); }
    };
    var local = function (i) { return calm ? .8 : clamp((scrollY + vh / 2 - geo[i].t) / geo[i].h, 0, 1); };
    var frame = function (now) {
      requestAnimationFrame(frame);
      var dt = Math.min((now - last) / 1000, .06), raw = now - last; last = now;
      if (document.hidden || scrollY > voyage.offsetTop + voyage.offsetHeight) return;
      var target = where();
      if (calm) { target = Math.round(target); if (target === u && !dirty) return; u = target; }
      else { u += (target - u) * (1 - Math.exp(-dt * 3.4)); if (Math.abs(target - u) < .0005) u = target; clock += dt;  if (jump) { u = target; jump = false; } }
      dirty = false;
      world.render(u, local, calm ? 6 : clock, dt || .016);
      if (!shown) { shown = true; canvas.classList.add('on'); }
      cards.forEach(function (c, i) { c.style.opacity = calm ? 1 : 1 - smooth(.18, .5, Math.abs(target - i)); });
      var placed = [];
      world.labels.forEach(function (l, i) {
        var o = 1 - smooth(.06, .2, Math.abs(u - l.view)), d = tags[i];
        if (o < .01) { if (d.style.opacity !== '0') d.style.opacity = 0; return; }
        var p = world.project(l), w = d.firstChild.offsetWidth / 2 + 6, y; if (!w || w < 8) return;
        var x = clamp(p.x, w, innerWidth - w), base = Math.max(p.y, 118), want = 20, guard = 0;
        for (var n = 0; n < placed.length && guard < 12; n++) { var q = placed[n]; y = base - want; if (Math.abs(q.x - x) < q.w + w && Math.abs(q.y - y) < 42) { want = base - q.y + 42; n = -1; guard++; } }
        placed.push({ x: x, y: base - want, w: w }); l.s = l.s === undefined || calm ? want : l.s + (want - l.s) * (1 - Math.exp(-dt * 6));
        d.style.opacity = p.on ? o : 0; d.style.transform = 'translate(' + x.toFixed(1) + 'px,' + base.toFixed(1) + 'px)'; d.style.setProperty('--s', l.s.toFixed(1) + 'px');
      });
      var k = clamp(u - 1, 0, dots.length - 1), a = Math.floor(k), b = Math.min(a + 1, dots.length - 1);
      boat.style.transform = 'translateX(' + (dots[a] + (dots[b] - dots[a]) * (k - a)).toFixed(1) + 'px)'; boat.style.opacity = 1;
      var now2 = Math.round(target) - 1; if (now2 !== cur) { cur = now2; links.forEach(function (e, i) { i === cur ? e.setAttribute('aria-current', 'step') : e.removeAttribute('aria-current'); }); }
      if (!calm && raw < 200 && clock > 2) { slow = raw > 30 ? slow + 1 : Math.max(0, slow - .5); if (slow > 45) { slow = -60; world.lower(); } }
    };
    var go = function (i) { scrollTo({ top: centres[i] - vh / 2, behavior: calm ? 'auto' : 'smooth' }); };
    document.querySelectorAll('.rail a, a[href="#defence"], a[href="#start"]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); go(+(a.dataset.go || (a.hash === '#start' ? 0 : 1))); history.replaceState(null, '', a.hash); }); });
    if (matchMedia('(hover:hover)').matches && !calm) addEventListener('pointermove', function (e) { world.mouse.x = e.clientX / innerWidth * 2 - 1; world.mouse.y = e.clientY / innerHeight * 2 - 1; }, { passive: true });
    var w0 = innerWidth, h0 = innerHeight;
    addEventListener('resize', function () { if (innerWidth === w0 && Math.abs(innerHeight - h0) < 120 && matchMedia('(hover:none)').matches) return; w0 = innerWidth; h0 = innerHeight; boat.style.transform = 'none'; boat.style.opacity = 0; measure(); });
    addEventListener('load', measure); if (document.fonts) document.fonts.ready.then(measure);
    canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); root.classList.add('no3d'); });
    measure(); u = where(); window.__voyage = { world: world, go: go, u: function () { return u; }, snap: function () { jump = true; } };
    requestAnimationFrame(function (n) { last = n; frame(n); });
  }

  /* ---- header hides on the way down, returns on the way up ---- */
  var ly = scrollY, vend = function () { return voyage.offsetTop + voyage.offsetHeight - 80; };
  addEventListener('scroll', function () { var y = scrollY; if (Math.abs(y - ly) > 6) { top.classList.toggle('away', y > vend() || (y > ly && y > innerHeight)); ly = y; } }, { passive: true });

  /* ---- agent simulator: same rules as the original site ---- */
  var opts = [['Job description', 28, -8, 10], ['Governed dictionary', 30, -14, 16], ['Agent ID and audit log', 12, -30, 8], ['Human approval gate', 10, -26, 4], ['Kill switch', 6, -22, 6], ['Outcome scoring', 18, -6, 28], ['No controls, just vibes', 8, 55, -35]];
  var on = [1, 1, 1, 0, 0, 0, 0], box = $('controls');
  opts.forEach(function (o, i) { var b = document.createElement('button'); b.type = 'button'; b.textContent = o[0]; if (i === 6) b.className = 'bad'; b.onclick = function () { on[i] = on[i] ? 0 : 1; sim(); }; box.appendChild(b); });
  function sim() {
    var v = 18, r = 55, c = 25, cl = function (n) { return clamp(n, 4, 100); };
    on.forEach(function (x, i) { box.children[i].setAttribute('aria-pressed', !!x); if (x) { v += opts[i][1]; r += opts[i][2]; c += opts[i][3]; } });
    [['value', '.v', v], ['risk', '.k', r], ['cost', '.c', c]].forEach(function (m) { $(m[0]).textContent = cl(m[2]); $('gauge').querySelector(m[1]).style.setProperty('--n', cl(m[2]) * .97); });
    $('verdict').textContent = r > 70 ? 'This agent is a liability with a login.' : v > 75 && r < 35 ? 'Employable. Managed, budgeted, identified, measured.' : v > 50 ? 'Promising, but the board will ask who owns it.' : 'A demo. Nice in a workshop, dangerous in production.';
  }
  sim();

  /* ---- articles ---- */
  var list = $('arts'), items = [].slice.call(list.children), all = $('all'), q = $('q'), open = false;
  function filter() {
    var s = q.value.trim().toLowerCase(), hits = 0; list.classList.toggle('all', open || !!s);
    items.forEach(function (li) { var m = !s || li.textContent.toLowerCase().indexOf(s) > -1; li.hidden = !m; if (m) hits++; });
    $('none').hidden = hits > 0; all.hidden = open || !!s;
  }
  q.addEventListener('input', filter); all.onclick = function () { open = true; filter(); var n = items[10].querySelector('a'); n.focus({ preventScroll: true }); };
})();
