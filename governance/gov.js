/* The governance guide: the words and the controls first. They also work with no 3D. */
(function () {
  'use strict';
  var $ = function (i) { return document.getElementById(i); }, G = window.GOV = { on: {} }; function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; if (t === 'button') e.type = 'button'; return e; } function say(n) { if (G.on[n]) G.on[n].apply(0, [].slice.call(arguments, 1)); }

  /* start: a captain for Margin */
  G.cap = false; $('give').onclick = function () { G.give(); }; G.give = function () { if (G.cap) return; G.cap = true; $('give').hidden = true; $('gave').hidden = false; $('drift').textContent = 'Now all three have a captain, and they sail together.'; $('gave').focus({ preventScroll: true }); say('cap'); };

  /* 1: name, start score, five levels, first move, who, measure, icon */
  var A = G.A = [
    ['Purpose', 2, ['Nobody can say why we govern data.', 'We have a policy document.', 'We have goals, but no business result.', 'Each goal has a business result.', 'Leaders use the results to choose the next step.'], 'Find one decision that bad data made worse. Make that your first goal.', 'The executive who pays for the mistake', 'Decisions that were late or reversed because of bad data', 'compass'],
    ['Owners', 1, ['Nobody owns the data.', 'IT owns it, because IT has the server.', 'There is a list of owners, but they do not know.', 'Each important data set has one business owner.', 'Owners make decisions, and people follow them.'], 'Name one person for each of your ten most important data sets. Do not name a committee.', 'The head of each business area', 'Important data sets with one named owner, in percent', 'captain'],
    ['Meaning', 1, ['Each team has its own numbers.', 'Some terms are in a spreadsheet.', 'The main terms are agreed, but not in the systems.', 'Reports use the agreed terms.', 'Each change has a version, and users get a notice.'], 'Write one definition for the five terms that people argue about most.', 'The data owner, with finance', 'Reports that use the agreed definition, in percent', 'book'],
    ['Quality', 2, ['Customers find our errors.', 'We correct an error when someone complains.', 'We check some data by hand.', 'Automatic checks stop bad data.', 'We correct the cause at the source.'], 'Put one automatic check where the data enters, not where the report ends.', 'A data engineer, with the data owner', 'Errors that a check found before a user did, in percent', 'shield'],
    ['Access', 3, ['People cannot find the data.', 'They ask a colleague for a file.', 'There is a catalogue, but few people open it.', 'People find data and ask for access in one place.', 'People and AI agents get only the data that they need.'], 'Put the definition and the owner inside the report, where people already work.', 'The data steward', 'Time from a request to approved access', 'key']].map(function (a) { return { name: a[0], v: a[1], say: a[2], move: a[3], who: a[4], meas: a[5], icon: a[6] }; });
  A.forEach(function (a, i) { var d = el('div', 'q'), l = el('label', 0, a.name), o = el('output'), r = el('input'), p = el('p'); r.type = 'range'; r.min = 0; r.max = 4; r.step = 1; r.value = a.v; r.id = 'r' + i; l.htmlFor = 'r' + i; a.r = r; a.o = o; a.p = p; a.d = d; r.oninput = function () { a.v = +r.value; score(i); }; r.onfocus = d.onpointerenter = function () { say('hold', i); }; d.onpointerleave = r.onblur = function () { say('hold', -1); }; d.append(l, o, r, p); $('qs').append(d); });
  G.set = function (i, v) { A[i].v = v; A[i].r.value = v; score(i); };
  function score(i) {
    var gap = 0; A.forEach(function (a) { gap += 4 - a.v; a.o.textContent = a.v + ' of 4'; a.p.textContent = a.say[a.v]; a.r.style.setProperty('--p', a.v * 25 + '%'); a.r.setAttribute('aria-valuetext', a.v + ' of 4. ' + a.say[a.v]); }); G.gap = gap;
    var s = A.slice().sort(function (a, b) { return a.v - b.v; }), low = G.low = s.filter(function (a) { return a.v < 4; }).slice(0, 3), P = $('plan'), n = s[0].name.toLowerCase(); $('state').textContent = !gap ? 'No leaks. Check again when the business changes.' : gap > 13 ? 'The ship is low in the water. Stop the new projects and repair ' + n + ' first.' : gap > 6 ? 'You can sail, but not far. Repair ' + n + ' first.' : 'A good ship. The next repair is ' + n + '.'; P.textContent = ''; $('noplan').hidden = !!low.length;
    low.forEach(function (a, j) { var li = el('li'), dl = el('dl'), im = el('div', 'pi'); im.dataset.icon = a.icon; dl.append(el('dt', 0, 'Who leads'), el('dd', 0, a.who), el('dt', 0, 'What to measure'), el('dd', 0, a.meas)); li.append(im, el('p', 'd', ['Days 1 to 30', 'Days 31 to 60', 'Days 61 to 90'][j]), el('h3', 0, a.name), el('p', 0, a.move), dl); P.append(li); }); say('score', i); say('icons');
  }

  /* 2: words, numbers that use them, readers of the numbers */
  var N = G.N = [[['Customer', 0, 'person'], ['Order', 0, 'parcel'], ['Product', 0, 'bag'], ['Store', 0, 'shop']],
    [['Active customers', [0]], ['Repeat sales', [0, 1]], ['Average order', [1]], ['Margin', [1, 2]], ['Weeks of stock', [2, 3]], ['Sales per store', [1, 3]]],
    [['Board report', [0, 1, 3, 5], 'board', 0], ['Email campaign', [0, 1], 'mail', 0], ['Buying plan', [3, 4], 'plan', 0], ['Service agent', [0, 2], 'robot', 1], ['Price agent', [3, 4], 'tag', 1]]];
  G.word = -1; G.told = false; N[0].forEach(function (n, i) { var b = el('button', 0, n[0]); n.b = b; b.onclick = function () { G.pick(i); }; $('words').append(b); });
  N[2].forEach(function (n) { var li = el('li'); n.s = el('span'); li.append(el('b', 0, n[0]), n.s); n.li = li; $('readers').append(li); });
  G.pick = function (i) { G.word = i; flow(); say('pick', i); };
  G.reach = function (i) { var num = N[1].map(function (n) { return i > -1 && n[1].indexOf(i) > -1; }), rd = N[2].map(function (n) { return n[1].some(function (j) { return num[j]; }); }); return [num, rd]; };
  function flow() {
    var i = G.word, r = G.reach(i), m = r[0].filter(Boolean).length, u = r[1].filter(Boolean).length, ag = 0; N[0].forEach(function (n, j) { n.b.setAttribute('aria-pressed', i === j); });
    N[2].forEach(function (n, j) { var on = r[1][j]; if (on) ag += n[3]; n.li.className = !on ? '' : G.told ? 'good' : 'bad'; n.s.textContent = !on ? 'No change' : G.told ? (n[3] ? 'Uses the new version' : 'Knows what changed') : n[3] ? 'Uses it, says nothing' : 'Asks why it moved'; });
    var a = ag === 1 ? 'One is an AI agent' : ag + ' are AI agents'; $('tell').textContent = i < 0 ? 'Select a word, and change its definition.' : 'You changed one word, “' + N[0][i][0].toLowerCase() + '”. That moved ' + m + ' numbers and reached ' + u + ' of 5 readers. ' + (G.told ? 'Each one knows which version it uses.' : a + ', and nobody will hear a question from ' + (ag === 1 ? 'it.' : 'them.'));
  }
  $('notice').onchange = function () { G.told = this.checked; flow(); say('told'); };

  /* 3: the race between the rule and the shortcut */
  var R = G.R = [['A new number', 'Send a form to the data council. It meets once a month.', 'An analyst builds the number in a spreadsheet today. Three teams copy it.', 'Publish it today, marked as a draft. The owner approves it or removes it in five days.'],
    ['Access', 'Two managers must approve each request.', 'A colleague exports the file and sends it by email.', 'Give normal access by role. Ask a person only when the data is sensitive.'],
    ['The catalogue', 'Each team must describe each table.', 'People paste the table name into the description.', 'Describe the 50 tables that people use most. Leave the others until someone asks.'],
    ['Errors', 'Report each data error to the service desk.', 'An engineer corrects the table and tells nobody.', 'Correct the error at the source, and write one line about the cause.']];
  G.rule = 0; G.gates = 4; G.race = 'ready'; R.forEach(function (c, i) { var b = el('button', 0, c[0]); b.onclick = function () { G.rule = i; G.gates = 4; G.race = 'ready'; paint(); say('race'); }; $('rules').append(b); });
  $('less').onclick = function () { gate(-1); }; $('more').onclick = function () { gate(1); }; $('go').onclick = function () { G.race = 'run'; paint(); if (G.on.race) say('race'); else G.finish(); };
  function gate(d) { G.gates = Math.min(4, Math.max(0, G.gates + d)); G.race = 'ready'; paint(); say('race'); } G.gate = gate; G.wins = function () { return G.gates < 2; };
  G.finish = function () { G.race = 'end'; paint(); };
  function paint() {
    var c = R[G.rule], w = G.wins(), e = G.race; [].forEach.call($('rules').children, function (b, i) { b.setAttribute('aria-pressed', i === G.rule); }); $('gn').textContent = G.gates; $('less').disabled = !G.gates; $('more').disabled = G.gates > 3; $('rh').textContent = w ? 'A better rule' : 'The rule'; $('rp').textContent = w ? c[3] : c[1]; $('rb').className = w ? 'rb good' : 'rb'; $('cp').textContent = c[2]; $('go').disabled = e === 'run'; $('go').textContent = e === 'run' ? 'The race is on' : e === 'end' ? 'Race again' : 'Start the race';
    $('won').textContent = e === 'end' ? (w ? 'The better rule wins. People have no reason to go around it.' : 'The shortcut wins, and it leaves copies in the water that nobody owns. Remove some gates.') : e === 'run' ? '' : w ? 'The rule is light now. Race it again.' : 'Each gate is one approval. The rule must stop at each one.'; $('won').dataset.w = e === 'end' ? (w ? 'y' : 'n') : '';
  }

  /* 4: habits */
  G.habit = 0; var hb = [].slice.call(document.querySelectorAll('#hab li')); hb.forEach(function (li, i) { li.querySelector('button').onclick = function () { G.look(i); }; }); G.look = function (i) { G.habit = i; hb.forEach(function (l, j) { l.classList.toggle('now', i === j); l.querySelector('button').setAttribute('aria-expanded', i === j); }); say('habit'); };
  score(-1); flow(); paint(); G.look(0);
})();
