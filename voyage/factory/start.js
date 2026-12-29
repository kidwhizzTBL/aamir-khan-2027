/* Where to start: the visitor's own first plan. And how the centre changes with time. */
(function () {
  'use strict';
  var F = window.FACTORY, $ = function (i) { return document.getElementById(i); }, sl = $('mat'), stage = 1, got = F.ready.map(function () { return 0; }), WORD = ['Not yet', 'In part', 'Ready'];
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function show() { var s = F.stages[stage]; $('mt').textContent = s[0]; $('mx').textContent = s[1]; sl.value = stage; sl.style.setProperty('--p', stage / 4 * 100 + '%'); sl.setAttribute('aria-valuetext', s[0]); [].forEach.call($('ml').children, function (b, i) { b.firstChild.setAttribute('aria-pressed', i === stage); }); plan(); }
  F.stages.forEach(function (s, i) { var li = el('li'), b = el('button', 0, s[0]); b.type = 'button'; b.onclick = function () { stage = i; show(); }; li.append(b); $('ml').append(li); }); sl.oninput = function () { stage = +sl.value; show(); };
  var seg = [].slice.call(document.querySelectorAll('#hex path')), rl = $('rl');
  F.ready.forEach(function (r, i) { var li = el('li'), w = el('div'), g = el('div', 'tri'); w.append(el('b', 0, r[0]), el('span', 0, r[1])); g.setAttribute('role', 'group'); g.setAttribute('aria-label', r[0]); WORD.forEach(function (t, j) { var b = el('button', 0, t); b.type = 'button'; b.onclick = function () { got[i] = j; plan(); }; g.append(b); }); li.append(w, g); rl.append(li); });
  function plan() {
    var pc = Math.round(got.reduce(function (a, b) { return a + b; }, 0) / 12 * 100); $('hp').textContent = pc + '%'; got.forEach(function (v, i) { seg[i].dataset.v = v; [].forEach.call(rl.children[i].lastChild.children, function (b, j) { b.setAttribute('aria-pressed', j === v); }); });
    var need = F.ready.map(function (r, i) { return [i, r[2], got[i]]; }).filter(function (x) { return x[2] < 2; }).sort(function (a, b) { return a[2] - b[2] || a[1] - b[1]; }), stops = [0]; need.forEach(function (x) { if (stops.indexOf(x[1]) < 0) stops.push(x[1]); }); if (!need.length) stops.push(F.stages[stage][2] || 3); stops = stops.slice(0, 4).sort(function (a, b) { return a - b; });
    var o = $('po'); o.textContent = ''; stops.forEach(function (s) { var x = F.stops[s], li = el('li'), a = el('a', 0, x.title); a.href = '#' + x.id; li.style.setProperty('--k', x.k); li.append(a, el('span', 0, 'You keep: ' + x.keep[0].charAt(0).toLowerCase() + x.keep[0].slice(1))); o.append(li); });
    $('pw').textContent = pc === 100 ? 'You are ready to build. We listen for a week, and then we go to the line.' : pc >= 50 ? 'You have a good base. We close the gaps first, and we build at the same time.' : 'We start with the base. It is quick, and it makes the rest safe.';
    var txt = 'Hello Aamir, I used your AI factory page. Our stage: ' + F.stages[stage][0] + '. We are ' + pc + '% ready. ' + (need.length ? 'Our gaps: ' + need.map(function (x) { return F.ready[x[0]][0].toLowerCase().replace(/\bai\b/g, 'AI'); }).join('; ') + '. ' : '') + 'Can we talk?'; $('wa').href = 'https://wa.me/447956831696?text=' + encodeURIComponent(txt); $('em').href = 'mailto:aamir@aamir.uk.com?subject=' + encodeURIComponent('Our AI factory') + '&body=' + encodeURIComponent(txt);
  }
  show();
  /* the centre: from one lab to a network */
  var ORG = [['One lab', 'A small team tests ideas. It is creative and quick, but each result stays in the lab. Most companies start here.'], ['A centre and its crews', 'The centre gives standards, designs and protection. The crews sit in the business. This is what we build in the first 90 days.'], ['A network', 'Each area builds for itself on the shared platform. The areas share agents with each other. The centre is small, and I am outside.']];
  var ob = $('ob'), sv = $('org'); ORG.forEach(function (o, i) { var b = el('button', 0, o[0]); b.type = 'button'; b.onclick = function () { org(i); }; ob.append(b); }); function org(i) { sv.dataset.s = i; $('ox').textContent = ORG[i][1]; [].forEach.call(ob.children, function (b, j) { b.setAttribute('aria-pressed', j === i); }); } org(1);
  window.__start = { set: function (s, g) { stage = s; g.forEach(function (v, i) { got[i] = v; }); show(); }, org: org };
})();
