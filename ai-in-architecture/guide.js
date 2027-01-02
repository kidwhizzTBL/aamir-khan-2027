/* The words and the controls. They work with no 3D. The worlds listen: G.on.name = function. */
(function () {
  'use strict';
  var A = window.AIEA, $ = function (i) { return document.getElementById(i); }, calm = matchMedia('(prefers-reduced-motion: reduce)').matches, ARCH = ' bill blocks brick coins deal gears globe grid helm idea lake law mind needs plug road sailor steps table target till ', OW = ['ai', 'both', 'me'], OI = { ai: 'robot', both: 'crew', me: 'captain' };
  var G = window.GUIDE = { on: {}, A: A, OW: OW, calm: calm, signed: false, role: 2, book: 0, story: 0, step: 0, q: 0, ans: [], stop: {}, n: 3, big: false, floor: -1, own: '' };
  function say(n) { if (G.on[n]) G.on[n].apply(G, [].slice.call(arguments, 1)); }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; if (t === 'button') e.type = 'button'; return e; }
  function put(p) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) p.append(arguments[i]); return p; }
  function pic(n, c) { var i = el('i', 'pic ' + (c || '')); i.style.backgroundImage = 'url(../' + (ARCH.indexOf(' ' + n + ' ') > -1 ? 'architecture' : 'security') + '/ic/' + n + '.webp)'; i.setAttribute('aria-hidden', 'true'); return i; }
  function chips(id, list, fn) { var b = list.map(function (t, i) { var q = el('button', 0, t); q.onclick = function () { fn(i); }; $(id).append(q); return q; }); return function (i) { b.forEach(function (q, j) { q.setAttribute('aria-pressed', i === j); }); var p = $(id); if (b[i] && innerWidth < 900) p.scrollLeft = b[i].offsetLeft - 24; }; }
  function tiles(id, list, fn) { var b = list.map(function (x, i) { var q = put(el('button', 'tile'), pic(x[0]), el('span', 0, x[1])); q.onclick = function () { fn(i); }; $(id).append(q); return q; }); return function (i) { b.forEach(function (q, j) { q.setAttribute('aria-pressed', i === j); }); }; }
  function seen(id) { var r = $(id).getBoundingClientRect(), m = innerHeight * .5; return r.top < m && r.bottom > m; }

  /* sign */
  G.sign = function () { G.signed = true; $('sign').textContent = 'Sign the next one'; $('lit').textContent = 'Now it is a ship. AI made the drawing. Your name made it real.'; say('sign'); }; $('sign').onclick = G.sign;

  /* who are you */
  var pr = tiles('roles', A.roles.map(function (r) { return [r.ic, r.n]; }), function (i) { G.pickRole(i); });
  G.pickRole = function (i) { G.role = i; pr(i); var r = A.roles[i], u = el('ul', 'give'); r.ai.forEach(function (x) { u.append(put(el('li'), pic(x[0]), el('span', 0, x[1]))); }); $('role').replaceChildren(el('p', 'mond', r.m), put(el('p', 'ow ai'), pic('robot'), el('b', 0, 'Give this to AI')), u, put(el('p', 'ow me'), pic('captain'), put(el('span'), el('b', 0, 'Keep this. '), r.you)), el('p', 'end', r.f)); say('role'); }; G.pickRole(2);

  /* the books */
  var pb = tiles('books1', A.books.map(function (b) { return [b.ic, b.t]; }), function (i) { G.pickBook(i); });
  function cols(b) { var c = el('div', 'own3'); OW.forEach(function (o) { var d = el('div', 'o-' + o), u = el('ul'); d.append(put(el('h4'), pic(OI[o]), el('span', 0, A.owners[o].t))); b[o].forEach(function (t) { u.append(el('li', 0, t)); }); d.append(u); c.append(d); }); return c; }
  G.pickBook = function (i) { G.book = (i + 11) % 11; pb(G.book); var b = A.books[G.book]; $('book').replaceChildren(put(el('div', 'hd'), pic(b.ic, 'big'), put(el('div'), el('h3', 0, b.t), el('p', 'bl', b.line))), cols(b)); say('book'); }; G.pickBook(0);

  /* stories */
  var ps = chips('stories', A.stories.map(function (s) { return s.c; }), function (i) { G.pickStory(i); }), li = [], on = !calm, tm = 0, ol = el('ol', 'route'), bar = el('div', 'play'), bk = el('button', 0, 'Back'), pp = el('button', 'pp'), nx = el('button', 0, 'Next'), end = el('p', 'end'); end.setAttribute('role', 'status'); put(bar, bk, pp, nx, end); put($('story'), ol, bar);
  function lab() { pp.textContent = on ? 'Pause' : 'Play'; } lab();
  G.goStep = function (i, hand) { var S = A.stories[G.story], L = S.steps; i = Math.max(0, Math.min(L.length - 1, i)); if (hand) { on = false; lab(); } G.step = i; tm = 0; li.forEach(function (e, j) { e.className = (j === i ? 'now' : j < i ? 'done' : ''); if (j === i) e.setAttribute('aria-current', 'step'); else e.removeAttribute('aria-current'); }); bk.disabled = !i; nx.disabled = i === L.length - 1; end.textContent = i === L.length - 1 ? S.end : ''; say('step'); };
  G.pickStory = function (i) { G.story = i; ps(i); $('storyt').textContent = A.stories[i].t; li = A.stories[i].steps.map(function (s, k) { var e = el('li'), b = el('button'); put(b, pic(OI[s.o]), put(el('span'), el('b', 0, s.t), el('em', 0, s.d)), el('small', 'ph p-' + s.o, { ai: 'AI', both: 'Both', me: 'People' }[s.o])); b.onclick = function () { G.goStep(k, true); }; e.append(b); return e; }); ol.replaceChildren.apply(ol, li); G.goStep(0); };
  bk.onclick = function () { G.goStep(G.step - 1, true); }; nx.onclick = function () { G.goStep(G.step + 1, true); }; pp.onclick = function () { on = !on; lab(); if (on && G.step === 5) G.goStep(0); }; G.pickStory(0);
  var was = performance.now(); setInterval(function () { var n = performance.now(), d = Math.min(1, (n - was) / 1000); was = n; if (!on || document.hidden || !seen('follow')) return; tm += d; if (tm > (G.step === 5 ? 6 : 3.6)) { if (G.step === 5) G.pickStory((G.story + 1) % 3); else G.goStep(G.step + 1); } }, 200);

  /* the sorting game */
  function game() {
    var Q = A.sort, i = G.q, c = $('sortc'), a = G.ans[i], dots = el('p', 'gd'); Q.forEach(function (q, j) { var d = el('i', G.ans[j] ? G.ans[j] === q.o ? 'y' : 'n' : j === i ? 'c' : ''); dots.append(d); }); dots.setAttribute('aria-hidden', 'true');
    if (i >= Q.length) { var same = 0, more = 0, less = 0; Q.forEach(function (q, j) { var d = OW.indexOf(G.ans[j]) - OW.indexOf(q.o); if (!d) same++; else if (d < 0) more++; else less++; }); var b = el('button', 'btn sm', 'Play again'); b.onclick = function () { G.q = 0; G.ans = []; game(); say('sort'); }; c.replaceChildren(dots, el('h3', 0, 'We agree on ' + same + ' of 9.'), el('p', 0, more > less ? 'You trust AI more than I do. Put a check in front of the tasks where an error hurts people or costs money.' : less > more ? 'You are more careful than I am. Look for one small task with a clear rule, and give it to AI this week.' : 'You and I hold the pencil in the same way. Now try it with the real tasks of your team.'), put(el('p', 'act t'), b)); return; }
    var q = Q[i], r = el('div', 'pickr'); OW.forEach(function (o) { var b = put(el('button', 'o-' + o), pic(OI[o]), el('span', 0, { ai: 'AI does it', both: 'AI drafts, I check', me: 'A person decides' }[o])); b.disabled = !!a; if (a) b.classList.add(o === q.o ? 'mine' : o === a ? 'yours' : 'off'); b.onclick = function () { G.answer(o); }; r.append(b); });
    c.replaceChildren(dots, put(el('div', 'hd'), pic(q.ic, 'big'), el('h3', 0, q.t)), r);
    if (a) { var n = el('button', 'btn sm', i === Q.length - 1 ? 'See the result' : 'Next task'); n.onclick = function () { G.q++; game(); say('sort'); var f = c.querySelector('.pickr button,.btn'); if (f) f.focus({ preventScroll: true }); }; c.append(put(el('p', 'why'), el('b', 0, a === q.o ? 'We agree. ' : 'I choose differently. '), q.w), n); n.focus({ preventScroll: true }); }
  }
  G.answer = function (o) { if (G.ans[G.q] || G.q > 8) return; G.ans[G.q] = o; game(); say('sort', true); }; game();

  /* when AI stops */
  A.stops.forEach(function (s, i) { var l = el('label', 'sw2'), b = el('input'); b.type = 'checkbox'; b.onchange = function () { G.stop[s.id] = b.checked; halt(); say('halt'); }; l.append(pic(['joiner', 'siren', 'glass'][i]), put(el('span'), el('b', 0, s.t), el('em', 0, s.d)), b); $('stops').append(l); s.box = b; });
  G.flip = function (id) { var s = A.stops.filter(function (x) { return x.id === id; })[0]; s.box.checked = !s.box.checked; s.box.onchange(); };
  function halt() { var h = A.stops.some(function (s) { return G.stop[s.id]; }); G.halted = h; $('halt').className = 'end ' + (h ? 'bad' : ''); $('halt').textContent = h ? 'AI stops. The work goes to a person, with all the facts.' : A.stopText.none; } halt();

  /* trust */
  G.level = function () { var l = G.n >= 15 ? 2 : G.n >= 5 ? 1 : 0; return G.big ? Math.min(1, l) : l; };
  function trust() { var l = G.level(), r = $('clean'); r.value = G.n; r.style.setProperty('--p', G.n * 5 + '%'); $('cleano').textContent = G.n; var T = [['captain', 'You do it. AI only watches.', 'AI gives an answer too, but nobody uses it. You compare the two.'], ['crew', 'AI drafts. You check each one.', G.big && G.n >= 15 ? 'It stays here. An error would cost too much, so a person always signs.' : 'You correct it, and you write down why. The rule becomes clearer.'], ['robot', 'AI does it. You check samples.', 'The checks stayed clean. Look at one in ten, and keep the stop button near.']][l]; $('level').replaceChildren(pic(T[0], 'big'), put(el('div'), el('h3', 0, T[1]), el('p', 0, T[2]))); }
  $('clean').oninput = function () { G.n = +this.value; trust(); say('trust'); }; $('oops').onclick = function () { G.n = 0; trust(); say('trust', true); }; $('big').onchange = function () { G.big = this.checked; trust(); say('trust'); }; trust();

  /* the tower */
  var pw = chips('owners', ['All 99', 'AI does it', 'AI drafts, I check', 'People decide'], function (i) { G.pickOwn(i ? OW[i - 1] : ''); });
  function tower() { pw(G.own ? OW.indexOf(G.own) + 1 : 0); var c = $('win'); if (G.floor < 0) { var u = el('ul', 'flo'); A.books.forEach(function (b, i) { var q = put(el('button'), pic(b.ic), el('span', 0, b.t)); q.onclick = function () { G.pickFloor(i); }; u.append(put(el('li'), q)); }); c.replaceChildren(el('p', 'k', G.own ? '33 windows. ' + A.owners[G.own].d : '33 tasks for AI, 33 that we do together and 33 for people. Select a floor.'), u); return; } var b = A.books[G.floor], back = el('button', 'txt s lk', 'All floors'); back.onclick = function () { G.pickFloor(-1); }; c.replaceChildren(put(el('div', 'hd'), pic(b.ic, 'big'), put(el('div'), el('h3', 0, 'Floor ' + (G.floor + 1) + ': ' + b.t), el('p', 0, b.s))), cols(b), back); if (G.own) c.querySelectorAll('.own3>div').forEach(function (d) { d.classList.toggle('dimc', d.className !== 'o-' + G.own); }); }
  G.pickOwn = function (o) { G.own = o; tower(); say('tower'); }; G.pickFloor = function (i) { G.floor = i; tower(); say('tower'); }; tower();

  A.rules.forEach(function (a) { $('rules').append(put(el('li'), el('span', 0, a[0]), el('em', 0, a[1]))); });

  /* dots */
  var stops = [].slice.call(document.querySelectorAll('[data-stop]')), dots = stops.map(function (s) { var a = el('a'); a.href = '#' + s.id; put(a, el('span', 0, s.dataset.stop)); a.setAttribute('aria-label', s.dataset.stop); $('dots').append(a); return a; }), q = false;
  function here() { q = false; var y = innerHeight * .5, k = 0; stops.forEach(function (s, i) { if (s.getBoundingClientRect().top <= y) k = i; }); dots.forEach(function (a, i) { if (i === k) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); }); } addEventListener('scroll', function () { if (!q) { q = true; requestAnimationFrame(here); } }, { passive: true }); here();
})();
