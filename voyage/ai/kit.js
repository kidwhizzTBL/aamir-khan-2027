/* Drawing tools for all rooms: a canvas that draws only on screen, and the cast (robot, page, server). No library. */
(function () {
  'use strict';
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches, $ = function (i) { return document.getElementById(i); }, KEY = 'below-deck', ROOMS = window.ROOMS;
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; if (t === 'button') e.type = 'button'; return e; }
  var Log = { get: function () { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } }, add: function (id) { var a = Log.get(); if (a.indexOf(id) < 0) a.push(id); try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) { } return a; }, clear: function () { try { localStorage.removeItem(KEY); } catch (e) { } } };
  var C = { cream: '#fdf6ec', mist: '#c5cbe6', amber: '#ffb454', teal: '#5cf0dc', coral: '#ff7f6b', violet: '#b9a4ff', blue: '#6cc4ff', pink: '#ff94b6', ink: '#0b1033', panel: '#1b2358', line: '#4a54a0', dim: '#2b3470' }, FONT = 'Archivo,system-ui,sans-serif', glows = {};
  function glowOf(col) { if (glows[col]) return glows[col]; var c = document.createElement('canvas'), x = c.getContext('2d'), g; c.width = c.height = 64; g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, col); g.addColorStop(.35, col + '66'); g.addColorStop(1, col + '00'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return glows[col] = c; }
  /* drawing tools that use CSS pixels */
  function Pen(cv) {
    var c = cv.getContext('2d'), S = { c: c, C: C, W: 0, H: 0, t: 0, dt: 0, calm: calm };
    S.size = function () { var d = Math.min(devicePixelRatio || 1, 2), w = cv.clientWidth, h = cv.clientHeight; if (!w) return false; if (w !== S.W || h !== S.H || cv.width !== Math.round(w * d)) { S.W = w; S.H = h; S.ph = w < 560; cv.width = Math.round(w * d); cv.height = Math.round(h * d); S.d = d; if (S.resized) S.resized(); } c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h); c.globalAlpha = 1; c.setLineDash([]); return true; };
    S.a = function (v) { c.globalAlpha = Math.max(0, Math.min(1, v)); return S; };
    S.font = function (s, w) { c.font = (w || 600) + ' ' + s + 'px ' + FONT; }; S.tw = function (t, s, w) { S.font(s, w); return c.measureText(t).width; };
    S.txt = function (t, x, y, s, col, al, w) { S.font(s, w); c.fillStyle = col || C.cream; c.textAlign = al || 'left'; c.textBaseline = 'middle'; c.fillText(t, x, y); };
    S.wrap = function (t, x, y, s, col, mw, al, w, lh) { S.font(s, w); var l = '', L = []; String(t).split(' ').forEach(function (q) { if (c.measureText(l + q).width > mw && l) { L.push(l.trim()); l = ''; } l += q + ' '; }); L.push(l.trim()); lh = lh || s * 1.3; L.forEach(function (q, i) { S.txt(q, x, y + i * lh, s, col, al, w); }); return L.length * lh; };
    S.box = function (x, y, w, h, r, f, st, lw) { c.beginPath(); if (c.roundRect) c.roundRect(x, y, w, h, Math.min(r, Math.abs(w / 2), Math.abs(h / 2))); else c.rect(x, y, w, h); if (f) { c.fillStyle = f; c.fill(); } if (st) { c.strokeStyle = st; c.lineWidth = lw || 1.5; c.stroke(); } };
    S.dot = function (x, y, r, f, st, lw) { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, 7); if (f) { c.fillStyle = f; c.fill(); } if (st) { c.strokeStyle = st; c.lineWidth = lw || 1.5; c.stroke(); } };
    S.glow = function (x, y, r, col, a) { var o = c.globalAlpha; c.globalAlpha = o * (a == null ? .6 : a); c.globalCompositeOperation = 'lighter'; c.drawImage(glowOf(col), x - r, y - r, r * 2, r * 2); c.globalCompositeOperation = 'source-over'; c.globalAlpha = o; };
    S.line = function (x, y, X, Y, col, lw, dash) { c.beginPath(); c.setLineDash(dash || []); c.moveTo(x, y); c.lineTo(X, Y); c.strokeStyle = col; c.lineWidth = lw || 1.5; c.lineCap = 'round'; c.stroke(); c.setLineDash([]); };
    S.arc = function (x, y, X, Y, up, col, lw) { c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x, y - up, X, Y - up, X, Y); c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round'; c.stroke(); };
    S.arcAt = function (x, y, X, Y, up, k) { var m = 1 - k, a = m * m * m, b = 3 * m * m * k, d = 3 * m * k * k, e = k * k * k; return [a * x + b * x + d * X + e * X, a * y + b * (y - up) + d * (Y - up) + e * Y]; };
    S.poly = function (p, f, st, lw) { c.beginPath(); p.forEach(function (q, i) { i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); }); c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (st) { c.strokeStyle = st; c.lineWidth = lw || 1.5; c.stroke(); } };
    /* a small robot, a person, a page, a server: the cast of all rooms */
    S.bot = function (x, y, s, col, talk) { var b = calm ? 0 : Math.sin(S.t * 2 + x) * s * .03; y += b; S.glow(x, y, s * 1.25, col, .35); S.line(x, y - s * .42, x, y - s * .62, C.cream, s * .05); S.dot(x, y - s * .66, s * .07, C.amber); S.box(x - s * .46, y - s * .42, s * .92, s * .76, s * .22, C.cream); S.box(x - s * .35, y - s * .28, s * .7, s * .42, s * .14, C.ink); var bl = !calm && S.t % 4 < .14 ? .015 : .07; S.box(x - s * .22, y - s * (.07 + bl), s * .12, s * bl * 2, s * .06, col); S.box(x + s * .1, y - s * (.07 + bl), s * .12, s * bl * 2, s * .06, col); if (talk) S.box(x - s * .1, y + s * .03, s * .2, s * (.03 + .05 * Math.abs(Math.sin(S.t * 14))), s * .03, col); S.box(x - s * .3, y + s * .38, s * .6, s * .2, s * .1, C.mist); };
    S.man = function (x, y, s, col) { S.dot(x, y - s * .28, s * .2, col); c.beginPath(); c.moveTo(x - s * .38, y + s * .42); c.bezierCurveTo(x - s * .38, y - s * .12, x + s * .38, y - s * .12, x + s * .38, y + s * .42); c.closePath(); c.fillStyle = col; c.fill(); };
    S.page = function (x, y, w, h, hot, n) { S.box(x, y, w, h, 5, hot ? C.cream : '#39448c'); for (var i = 0; i < (n || 4); i++) S.box(x + w * .16, y + h * (.18 + i * .17), w * (i % 3 === 2 ? .42 : .68), Math.max(2, h * .05), 2, hot ? (i === 1 ? C.amber : '#8d97c9') : '#6570b8'); };
    S.disk = function (x, y, w, h, col) { [0, 1, 2].forEach(function (i) { var Y = y + h * .3 * (2 - i); c.beginPath(); c.ellipse(x, Y + h * .22, w / 2, h * .1, 0, 0, Math.PI); c.lineTo(x - w / 2, Y); c.ellipse(x, Y, w / 2, h * .1, 0, Math.PI, 0, true); c.closePath(); c.fillStyle = i % 2 ? '#3b478f' : '#46539f'; c.fill(); c.beginPath(); c.ellipse(x, Y, w / 2, h * .1, 0, 0, 7); c.fillStyle = col; c.fill(); }); };
    return S;
  }
  function clamp(x, a, b) { return Math.min(b, Math.max(a, x)); }
  function loop(cv, f) { var on = false, id = 0, last = 0; function tick(n) { id = 0; if (!on) return; var dt = Math.min((n - last) / 1000, .05); last = n; f(dt); id = requestAnimationFrame(tick); } new IntersectionObserver(function (e) { on = e[e.length - 1].isIntersecting; if (on && !id) { last = performance.now(); id = requestAnimationFrame(tick); } }, { rootMargin: '40px' }).observe(cv); }
  window.Deck = { Pen: Pen, loop: loop, clamp: clamp, Log: Log, el: el, C: C, calm: calm };

})();
