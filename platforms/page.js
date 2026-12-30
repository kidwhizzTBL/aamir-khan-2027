/* The page: panel of the stage, the borders, the overlap, the agent check and the role chooser. */
(function () {
  'use strict';
  var D = window.PLAT, IC = window.ICON, $ = function (i) { return document.getElementById(i); }; document.documentElement.classList.add('js');
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; if (t === 'button') e.type = 'button'; return e; }
  function ic(n, c) { var s = el('span', 'icw' + (c ? ' ' + c : '')); s.innerHTML = IC.svg(n); return s; }

  /* ================= each platform in short ================= */
  var st = { p: 0 }, panel = $('fpanel2'), tabs = [].slice.call(document.querySelectorAll('#ptabs button')), KEY = ['ms', 'aws', 'gg', 'sap', 'dbx'];
  function row(icon, k, x) { var d = el('div', 'irow'); d.append(ic(icon)); var t = el('div'); t.append(el('b', 0, k), el('p', 0, x)); d.append(t); return d; }
  function plat(i) {
    st.p = i; var p = D.P[i], k = KEY[i]; panel.style.setProperty('--k', p.c); tabs.forEach(function (b, j) { b.setAttribute('aria-pressed', i === j); }); panel.textContent = ''; var a = el('div'), v = el('div'), u = el('ol', 'vals'), q = el('p', 'act');
    a.append(el('h3', 0, p.n + ' is ' + p.like + '.'), el('p', 'saying', p.say), row('spark', 'Strong at', p.best), row('eye', 'Be careful', p.watch), row('question', 'Ask the supplier', p.q), row('target', 'What I do first', p.first)); v.append(el('h3', 0, 'What I change for you'));
    p.v.forEach(function (x) { var li = el('li'), d = el('div'); li.append(ic('shield')); d.append(el('s', 0, x[0]), el('b', 0, x[1]), el('p', 0, 'We measure: ' + x[2].charAt(0).toLowerCase() + x[2].slice(1))); li.append(d); u.append(li); }); v.append(u);
    if (window.__pm) { var b1 = el('button', 'btn', 'Open the ' + p.n + ' map'), b2 = el('button', 'txt', 'Follow a request'); b1.onclick = function () { window.__pm.start(k); }; b2.onclick = function () { window.__pm.start(k, 'request'); }; q.append(b1, b2); v.append(q); } panel.append(a, v);
  }
  tabs.forEach(function (b, i) { b.onclick = function () { plat(i); }; }); plat(0);

  /* ================= seven borders ================= */
  var bi = 0, fixed = false, bl = $('bline'), bs = [].slice.call(bl.querySelectorAll('button'));
  function border(i) { bi = i; var b = D.borders[i]; bl.classList.toggle('ok', fixed); bl.style.setProperty('--at', i / 6); bs.forEach(function (x, j) { x.setAttribute('aria-pressed', j === i); x.className = j < i ? 'past' : ''; x.querySelector('.lk').innerHTML = IC.svg(fixed || j === 0 ? 'lock' : 'leak'); });
    var o = $('bout'); o.textContent = ''; o.className = fixed ? 'bout ok' : 'bout'; var n = el('div', 'btally'); n.append(el('b', 0, i + 1), el('span', 0, i ? 'sets of rules to manage' : 'set of rules to manage')); var a = el('div'); a.append(el('h3', 0, b[0]), el('p', 0, b[2])); var c = el('div', 'bfix'); c.append(ic(fixed ? 'lock' : 'leak')); var d = el('div'); d.append(el('b', 0, fixed ? 'What I put here' : 'What gets lost'), el('p', 0, fixed ? b[4] : b[3])); c.append(d); o.append(n, a, c); }
  bs.forEach(function (b, i) { b.onclick = function () { border(i); }; }); [].forEach.call($('bsw').children, function (b, i) { b.onclick = function () { fixed = !!i; [].forEach.call($('bsw').children, function (x, j) { x.setAttribute('aria-pressed', i === j); }); border(bi); }; }); $('bnext').onclick = function () { border((bi + 1) % 7); }; border(0);

  /* ================= overlap ================= */
  var own = [1, 0, 1, 1, 0, 0], open = 0, oc = $('own'), jt = $('jobs2'); D.sup.forEach(function (s, i) { var b = el('button'); var p = D.P.filter(function (q) { return q.n === s; })[0]; b.append(ic(p ? p.e : 'chat'), el('span', 0, s)); b.style.setProperty('--k', p ? p.c : '#fff1d8'); b.onclick = function () { own[i] = +!own[i]; overlap(); }; oc.append(b); });
  D.jobs.forEach(function (j, i) { var li = el('li'), b = el('button'); b.append(ic(j[1]), el('b', 0, j[0]), el('span', 'tl'), el('i', 'n')); b.onclick = function () { open = open === i ? -1 : i; overlap(); }; li.append(b, el('p', 0, j[3])); jt.append(li); });
  function overlap() { [].forEach.call(oc.children, function (b, i) { b.setAttribute('aria-pressed', !!own[i]); }); var tot = 0, dup = 0, extra = 0; D.jobs.forEach(function (j, i) { var li = jt.children[i], t = li.querySelector('.tl'), n = 0; t.textContent = ''; D.sup.forEach(function (s, k) { if (own[k] && j[2][k]) { n++; var x = el('span', 0, j[2][k]), p = D.P.filter(function (q) { return q.n === s; })[0]; x.style.setProperty('--k', p ? p.c : '#fff1d8'); t.append(x); } }); tot += n; if (n > 1) { dup++; extra += n - 1; } li.querySelector('.n').textContent = n; li.className = (n > 1 ? 'dup' : '') + (open === i ? ' open' : ''); li.firstChild.setAttribute('aria-expanded', open === i); });
    var q = own.reduce(function (a, b) { return a + b; }, 0); $('ot').textContent = tot; $('od').textContent = dup; $('ox2').textContent = q === 0 ? 'Select what your company has.' : extra ? 'For ' + dup + ' of 8 jobs, you have more than one answer. ' + (extra === 1 ? 'The extra answer needs' : 'The ' + extra + ' extra answers need') + ' a reason, an owner and an end date.' : 'You have no overlap. Keep it like that: ask for a reason before you buy the next one.'; } overlap();

  /* ================= agent check ================= */
  var ck = D.check, pa = $('pas'), tr = $('tri'), le = $('lev'); function boxes(L, h, on) { L.forEach(function (x, i) { var l = el('label'), c = el('input'), t = el('span'); c.type = 'checkbox'; c.checked = on.indexOf(i) > -1; c.onchange = agent; t.append(el('b', 0, x[0]), el('span', 0, x[1])); l.append(c, ic(x[2]), t); h.append(l); }); } boxes(ck.pas, pa, [0, 1]); boxes(ck.tri, tr, [0]);
  ck.lev.forEach(function (x, i) { var l = el('label'), c = el('input'); c.type = 'radio'; c.name = 'lev'; c.checked = !i; c.onchange = agent; l.append(c, el('span', 0, x[0])); le.append(l); });
  function agent() {
    var q = [].map.call(pa.querySelectorAll('input'), function (x) { return x.checked; }), n = q.filter(Boolean).length, t = [].filter.call(tr.querySelectorAll('input'), function (x) { return x.checked; }).length, v = [].findIndex.call(le.querySelectorAll('input'), function (x) { return x.checked; }), g = $('gatev'), h, x, s, miss = ck.pas.filter(function (a, i) { return !q[i]; });
    if (t === 3) { s = 'stop'; h = 'Stop. Divide it.'; x = 'It reads text from strangers, reads restricted data and can send data out. One hidden instruction in a message is sufficient to cause a leak. Remove one of the three, or use two agents with a check between them.'; } else if (miss.length) { s = 'wait'; h = 'Not yet'; x = 'Find ' + (miss.length === 1 ? 'this answer' : 'these ' + miss.length + ' answers') + ' before the release: ' + miss.map(function (m) { return m[0].toLowerCase(); }).join(', ') + '.'; } else if (v === 4) { s = 'wait'; h = 'Wait'; x = 'You know this agent well. But agents that direct other agents are difficult to examine and to stop. I do not recommend this in the first year.'; } else { s = 'go'; h = 'Ready for review'; x = ck.lev[v][1] + ' Start with a small group. Give it more freedom one level at a time.'; }
    g.dataset.s = s; $('gh').textContent = h; $('gx').textContent = x; $('gn').textContent = n + ' of 9 answers'; g.style.setProperty('--n', n / 9); $('gi').innerHTML = IC.svg(s === 'go' ? 'gate' : s === 'stop' ? 'stop' : 'clock');
  } agent();

  /* ================= roles ================= */
  var rb = $('rolepick'); D.roles.forEach(function (r, i) { var b = el('button'); b.append(ic(r[1]), el('span', 0, r[0])); b.onclick = function () { role(i); }; rb.append(b); });
  function role(i) { var r = D.roles[i], o = $('roleout'); [].forEach.call(rb.children, function (b, j) { b.setAttribute('aria-pressed', i === j); }); o.textContent = ''; [['question', 'You ask', r[2], 'q'], ['hand', 'I do', r[3] + '.', ''], ['box', 'You get', r[4] + '.', ''], ['gauge', 'We measure', r[5] + '.', 'm']].forEach(function (x) { var li = el('li', x[3]); li.append(ic(x[0], 'big'), el('span', 0, x[1]), el('p', 0, x[2])); o.append(li); }); $('rolewa').href = 'https://wa.me/447956831696?text=' + encodeURIComponent('Hello Aamir, I saw your platforms page. ' + r[0] + '. My question: ' + r[2]); } role(0);

  var py = scrollY, top = document.querySelector('.top'); addEventListener('scroll', function () { var y = scrollY; if (Math.abs(y - py) > 6) { top.classList.toggle('away', y > py && y > 300); py = y; } }, { passive: true });
  window.__plat = { open: plat, border: border };
})();
