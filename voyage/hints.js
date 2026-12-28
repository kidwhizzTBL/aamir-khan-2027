/* Guidance for each interactive area. A sign shows the gesture. Press the sign to see a demonstration. After the first use, the sign becomes a small button. */
(function () {
  'use strict';
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches, page = document.body.dataset.hints || (document.getElementById('fleet') ? 'home' : document.getElementById('explore') ? 'atlas' : 'estate'), $ = function (i) { return document.getElementById(i); };
  var HAND = '<path class="hand" d="M15 21V9.500a2.500 2.500 0 0 1 5 0V17l6.200 1.300a3.500 3.500 0 0 1 2.700 4l-.9 5.200a5 5 0 0 1-4.900 4.200h-3.600a5 5 0 0 1-4-2l-4.300-5.900a2.300 2.300 0 0 1 3.500-3z"/>';
  function key(e, k) { e.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true })); }
  function sway(A) { var t0 = performance.now(), a0 = A.drag.az; (function f(n) { var k = Math.min(1, (n - t0) / 2600); A.drag.az = a0 + Math.sin(k * 6.2832) * .75; if (k < 1) requestAnimationFrame(f); })(t0); }
  function many(e, k, n, ms) { if (n) { key(e, k); setTimeout(many, ms, e, k, n - 1, ms); } }
  /* where: the box for the sign. on: the area. g: gesture. t: words. s: second line. demo: the demonstration. at: place on a wide screen and on a phone */
  var L = page === 'home' ? [
    { where: $('map'), on: $('stack'), g: 'drag', t: 'Drag to turn the map', s: 'Or watch one order move through it', at: ['right:var(--pad);bottom:96px', 'right:16px;top:74px'], demo: function () { sway(window.__lead.A); }, ok: function () { return window.__lead; } },
    { where: document.querySelector('#companies .bay'), on: $('fleet'), g: 'drag', t: 'Drag to change ship', s: 'Tap a sail or a chest to open it', at: ['right:var(--pad);top:0', 'left:50%;translate:-50% 0;top:84px'], demo: function () { key($('fleet'), 'ArrowRight'); setTimeout(key, 1500, $('fleet'), 'Enter'); }, ok: function () { return window.__fleet; } },
    { where: document.querySelector('#places .scene'), on: $('globe'), g: 'drag', t: 'Drag to spin the globe', s: 'Use the arrows to travel', at: ['right:var(--pad);bottom:22px', 'left:16px;top:16px'], demo: function () { many($('globe'), 'ArrowRight', 5, 260); }, ok: function () { return window.__rooms; } },
    /* the decisions explain themselves */
    { where: document.querySelector('.crewpic'), on: document.querySelector('.crewbox'), g: 'tap', t: 'Tap a person', s: 'Ask them who makes things move', at: ['left:2px;bottom:6px', 'left:0;bottom:2px'], demo: function () { window.__people.show(0); window.__people.tap(0); setTimeout(window.__people.tap, 2600, 6); }, ok: function () { return window.__people; } },
    { where: document.querySelector('.bridge'), on: document.querySelector('.bridge'), g: 'drag', t: 'Drag the wheel to steer', s: 'Let go quickly, and it spins', at: ['left:50%;translate:-50% 0;bottom:82px', 'left:50%;translate:-50% 0;bottom:76px'], demo: function () { window.__wheel.spin(6); }, ok: function () { return window.__wheel; } },
    { where: $('brainbox'), on: $('net'), g: 'tap', t: 'Tap a point to open it', s: 'Drag to turn the web', at: ['left:var(--pad);bottom:84px', 'left:16px;top:84px'], demo: function () { window.__brain.open('aix'); }, ok: function () { return window.__brain; } },
    { where: document.querySelector('#simulator .readout'), on: $('controls'), g: 'tap', t: 'Change a control', s: 'The rings show the result', at: ['left:16px;top:-24px', 'left:12px;top:-22px'], demo: function () { var b = document.querySelectorAll('#controls button,#controls input'), x = b[b.length - 1]; if (x) { x.click(); setTimeout(function () { x.click(); }, 2600); } }, ok: function () { return document.querySelector('#controls button,#controls input'); } },
    { where: $('stand'), wrap: 1, on: $('stand'), g: 'drag', t: 'Drag through the covers', s: 'Tap the front cover to read it', at: ['right:var(--pad);top:6px', 'left:50%;translate:-50% 0;top:-6px'], demo: function () { many($('stand'), 'ArrowRight', 3, 420); }, ok: function () { return window.__press; } },
    { where: document.querySelector('#learning .scene'), on: $('tower'), g: 'drag', t: 'Drag to turn the tower', s: 'Tap a card to see the course', at: ['right:var(--pad);bottom:76px', 'left:16px;top:74px'], demo: function () { many($('tower'), 'ArrowRight', 3, 900); }, ok: function () { return window.__rooms; } }
  ] : page === 'atlas' ? [
    { where: document.querySelector('#explore .stick'), zone: $('explore'), on: $('voyage') || document.querySelector('.voyage'), g: 'tap', t: 'Tap an item on the map', s: 'Drag to turn it', at: ['right:var(--pad);bottom:158px', 'right:16px;top:124px'], demo: function () { sway(window.__atlas.A); }, ok: function () { return window.__atlas; } }
  ] : [
    { where: document.querySelector('.leg .stick'), zone: document.querySelector('.leg'), on: document.querySelector('.voyage'), g: 'drag', t: 'Drag to turn the estate', s: 'Scroll down to build it', at: ['right:var(--pad);bottom:104px', 'right:16px;top:74px'], demo: function () { many(document.body, 'ArrowLeft', 3, 260); }, ok: function () { return window.__at; } }
  ];
  function build(o) {
    if (!o.where || !o.on || !o.ok()) return; var phone = innerWidth <= 850, b = document.createElement('button'), host = o.where, used = false, from = null; b.type = 'button'; b.className = 'hint'; b.setAttribute('aria-label', o.t + '. ' + o.s + '. Show me.');
    b.innerHTML = '<svg class="' + o.g + '" viewBox="-2 0 44 36" aria-hidden="true">' + (o.g === 'drag' ? '<path d="M1 4L-3 8l4 4M39 4l4 4-4 4"/>' : '<circle class="rip" cx="18" cy="9" r="8"/>') + HAND + '</svg><span></span>'; var sp = b.lastChild; sp.append(o.t); var sm = document.createElement('small'); sm.textContent = o.s; sp.append(sm); b.style.cssText = o.at[phone ? 1 : 0];
    if (o.wrap) { host = document.createElement('div'); host.className = 'hhost'; o.where.parentNode.insertBefore(host, o.where); host.append(o.where); } if (getComputedStyle(host).position === 'static') host.style.position = 'relative'; host.append(b);
    function finish() { if (used) return; used = true; b.classList.add('used'); b.title = o.t; }
    b.addEventListener('pointerdown', function (e) { e.stopPropagation(); }); b.addEventListener('click', function (e) { e.stopPropagation(); o.demo(); setTimeout(finish, 1200); });
    o.on.addEventListener('pointerdown', function (e) { if (!b.contains(e.target)) from = [e.clientX, e.clientY]; }); addEventListener('pointermove', function (e) { if (from && Math.abs(e.clientX - from[0]) > 24) { from = null; finish(); } }, { passive: true }); o.on.addEventListener('click', function (e) { if (e.isTrusted && !b.contains(e.target)) finish(); }); o.on.addEventListener('keydown', function (e) { if (e.isTrusted && /Arrow|Enter/.test(e.key)) finish(); }); addEventListener('pointerup', function () { from = null; });
    new IntersectionObserver(function (e) { b.classList.toggle('on', e[e.length - 1].isIntersecting); }, { threshold: .15 }).observe(o.zone || o.on);
  }
  function start() { L.forEach(function (o) { try { if (o.ok()) build(o); else { var n = 0, w = setInterval(function () { if (o.ok()) { clearInterval(w); build(o); } else if (++n > 40) clearInterval(w); }, 500); } } catch (e) { console.warn('hint', o.t, e); } }); }
  if (document.readyState === 'complete') start(); else addEventListener('load', start);
})();
