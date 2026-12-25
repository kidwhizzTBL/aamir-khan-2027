/* Two rooms, one screen each: the globe of places, and the tower of courses. Left and right turn them. Up and down always scroll the page. */
(function () {
  'use strict';
  var T = window.THREE, $ = function (i) { return document.getElementById(i); }; if (!T) return;
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches, NIGHT = '#0b1033';
  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function ease(a, b, v) { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }
  function mix(a, b, k) { return a + (b - a) * k; }

  function near(a) { return Math.atan2(Math.sin(a), Math.cos(a)); }
  /* a soft spring: s = { x, v } */
  function spring(s, to, dt, w) { if (!dt) { s.x = to; s.v = 0; return s.x; } var n = Math.ceil(dt / .012), h = dt / n; while (n--) { s.v += (w * w * (to - s.x) - 2 * w * s.v) * h; s.x += s.v * h; } return s.x; }

  /* One scene: shows the text of the step, draws only on screen. build() runs when the reader comes near. */
  function Room(id, cv, build) {
    var sec = $(id), scene = sec.querySelector('.scene'), steps = [].slice.call(sec.querySelectorAll('.step')), rail = [].slice.call(sec.querySelectorAll('.srail button')), n = steps.length;
    var R, api, on = false, raf = 0, last = 0, u = 0, W = 0, H = 0, cur = -1, slow = 0, dpr = Math.min(devicePixelRatio || 1, innerWidth < 700 ? 1.75 : 2), first = true;
    try { R = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch (e) { return null; }
    R.setPixelRatio(dpr); sec.classList.add('live');
    var cam = new T.PerspectiveCamera(34, 1, .05, 200), wide = true;
    function size() { W = scene.clientWidth; H = scene.clientHeight; wide = W > 850 && W / H > .85; R.setSize(W, H, false); cam.aspect = W / H; cam.setViewOffset(W, H, wide ? -W * (id === 'learning' ? .215 : .19) : 0, wide ? 0 : H * .19, W, H); cam.updateProjectionMatrix(); if (api && api.size) api.size(W, H, wide); }
    function frame(now) {
      raf = 0; if (!on) return; var raw = now - last, dt = Math.min(raw / 1000, .05); last = now; if (scene.clientWidth !== W || scene.clientHeight !== H) size();
      var c = u; if (c !== cur) { cur = c; ends(); scene.dataset.step = c; steps.forEach(function (s, i) { s.classList.toggle('on', i === c); }); rail.forEach(function (b, i) { if (i === c) { b.setAttribute('aria-current', 'step'); var l = b.parentNode, p = l.parentNode; p.scrollLeft = l.offsetLeft - p.clientWidth / 2 + l.offsetWidth / 2; } else b.removeAttribute('aria-current'); }); }
      api.draw(u, calm || first ? 0 : dt, now / 1000); first = false; R.render(api.scene, cam);
      if (!calm && raw < 200) { slow = raw > 30 ? slow + 1 : Math.max(0, slow - .5); if (slow > 45 && dpr > 1) { slow = -60; dpr = Math.max(1, dpr * .75); R.setPixelRatio(dpr); R.setSize(W, H, false); } }
      raf = requestAnimationFrame(frame);
    }
    function start() { if (!api) { size(); api = build({ cam: cam, cv: cv, R: R, sec: sec, step: function (i) { u = i; }, W: function () { return W; }, H: function () { return H; }, wide: function () { return wide; }, u: function () { return u; } }); api.size && api.size(W, H, wide); } }
    function go(i) { start(); u = clamp(i, 0, n - 1); if (api.go) api.go(u); }
    var arrows = [-1, 1].map(function (d) { var b = document.createElement('button'); b.type = 'button'; b.className = 'sarrow ' + (d < 0 ? 'l' : 'r'); b.setAttribute('aria-label', d < 0 ? 'Previous' : 'Next'); b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + (d < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7') + '"/></svg>'; b.onclick = function () { start(); if (!(api.nav && api.nav(d))) go(u + d); }; scene.appendChild(b); return b; });
    function ends() { arrows[0].classList.toggle('end', cur <= 0); arrows[1].classList.toggle('end', cur >= n - 1); }
    scene.addEventListener('wheel', function (e) { if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || e.target.closest('.srail')) return; e.preventDefault(); if (api) api.turn(-e.deltaX, true); }, { passive: false });
    rail.forEach(function (b, i) { b.onclick = function () { go(i); }; });
    steps[0].classList.add('on'); if (rail[0]) rail[0].setAttribute('aria-current', 'step');
    sec.addEventListener('focusin', start, { once: true });
    new IntersectionObserver(function (e) { if (e[e.length - 1].isIntersecting) start(); }, { rootMargin: '120% 0px' }).observe(scene);
    new IntersectionObserver(function (e) { on = e[e.length - 1].isIntersecting; if (on) start(); if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } }).observe(scene);
    cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); on = false; sec.classList.remove('live'); });
    return { go: go, u: function () { return u; }, cur: function () { return cur; }, api: function () { start(); return api; }, snap: function () { first = true; } };
  }
  /* sideways drag; up and down still scroll the page */
  function Drag(cv, move, tap) {
    var d = null; cv.addEventListener('pointerdown', function (e) { if (!e.button) d = { x: e.clientX, y: e.clientY, m: 0, l: e.clientX }; });
    addEventListener('pointermove', function (e) { if (!d) return; d.m = Math.max(d.m, Math.abs(e.clientX - d.x) + Math.abs(e.clientY - d.y)); if (d.m > 5) { move(e.clientX - d.l); cv.classList.add('grab'); } d.l = e.clientX; });
    function up(e) { if (!d) return; var m = d.m; d = null; cv.classList.remove('grab'); if (m <= 5 && e.type === 'pointerup' && tap) tap(e); } addEventListener('pointerup', up); addEventListener('pointercancel', up); return function () { return !!d; };
  }
  function glow() { var c = document.createElement('canvas'); c.width = c.height = 64; var x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, '#fff'); g.addColorStop(.25, '#ffffff90'); g.addColorStop(1, '#ffffff00'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c); }

  /* ---------- the globe ---------- */
  var world = $('places') && Room('places', $('globe'), function (S) {
    var D = JSON.parse($('globedata').textContent), sc = new T.Scene(), G = new T.Group(), ids = Object.keys(D.places), box = $('gtags'), tex = glow(), RAD = Math.PI / 180; sc.add(G);
    function pos(lon, lat, r) { var a = lon * RAD, b = lat * RAD; return new T.Vector3(Math.cos(b) * Math.sin(a) * r, Math.sin(b) * r, Math.cos(b) * Math.cos(a) * r); }
    function inside(P, x, y) { var c = false; for (var i = 0, j = P.length - 1; i < P.length; j = i++) { var a = P[i], b = P[j]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; }
    function land(x, y) { return y < -72 || (D.land.some(function (P) { return inside(P, x, y); }) && !D.water.some(function (P) { return inside(P, x, y); })); }
    sc.add(new T.HemisphereLight(0xaab8ff, 0x1a1450, 1.5)); var sun = new T.DirectionalLight(0xffd9b0, 2.6); sun.position.set(-3, 2.6, 4); sc.add(sun);
    G.add(new T.Mesh(new T.IcosahedronGeometry(.985, 14), new T.MeshStandardMaterial({ color: 0x1d3a86, roughness: .75, flatShading: true })));
    /* land: small raised tiles on an even spiral of points */
    var N = innerWidth < 700 ? 17000 : 26000, L = [], i, gold = Math.PI * (3 - Math.sqrt(5)); for (i = 0; i < N; i++) { var y = 1 - (i + .5) / N * 2, lat = Math.asin(y) / RAD, lon = (i * gold / RAD) % 360; if (lon > 180) lon -= 360; if (land(lon, lat)) L.push([lon, lat]); }
    var sz = Math.sqrt(4 * Math.PI / N) * .6, tile = new T.CylinderGeometry(sz * .93, sz, .012, 6), tiles = new T.InstancedMesh(tile, new T.MeshStandardMaterial({ roughness: .8, flatShading: true }), L.length), m4 = new T.Matrix4(), q = new T.Quaternion(), up = new T.Vector3(0, 1, 0), one = new T.Vector3(1, 1, 1), c1 = new T.Color(), cA = new T.Color(0x7f8cf0), cB = new T.Color(0xb48ae0), cC = new T.Color(0xffb454), P3 = [], base = [];
    L.forEach(function (l, k) { var p = pos(l[0], l[1], .992); P3.push(p.clone().normalize()); q.setFromUnitVectors(up, P3[k]); m4.compose(p, q, one); tiles.setMatrixAt(k, m4); var s = (Math.sin(l[0] * .09) + Math.sin(l[1] * .13 + 1)) / 4 + .5; base.push(cA.clone().lerp(cB, s).multiplyScalar(.82 + (k * 7919 % 100) / 280)); tiles.setColorAt(k, base[k]); }); G.add(tiles);
    /* warm tiles round each place */
    var pins = ids.map(function (id) { var d = D.places[id], v = pos(d[1], d[2], 1).normalize(), near = [], g = new T.Group(); P3.forEach(function (p, k) { var a = p.angleTo(v); if (a < .085) near.push([k, 1 - ease(.02, .085, a)]); });
      var stick = new T.Mesh(new T.CylinderGeometry(.0028, .0028, .07, 6), new T.MeshBasicMaterial({ color: 0xffe2b0 })); stick.position.y = .035; var ball = new T.Mesh(new T.IcosahedronGeometry(.0105, 1), new T.MeshBasicMaterial({ color: 0xffd28a })); ball.position.y = .072; var hl = new T.Sprite(new T.SpriteMaterial({ map: tex, color: 0xffb454, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); hl.position.y = .072; g.add(stick, ball, hl); g.quaternion.setFromUnitVectors(up, v); g.position.copy(v); G.add(g);
      var t = document.createElement('div'); t.className = 'gtag'; t.textContent = d[0]; box.appendChild(t); return { id: id, v: v, g: g, hl: hl, near: near, a: 0, tag: t, w: 0 }; });
    /* flights */
    var names = []; D.steps.forEach(function (s) { s.arcs.forEach(function (a) { if (names.indexOf(a) < 0) names.push(a); }); });
    var arcs = names.map(function (n, k) { var p = n.split('-'), a = pins[ids.indexOf(p[0])].v, b = pins[ids.indexOf(p[1])].v, an = a.angleTo(b), pts = []; for (var i = 0; i <= 48; i++) { var f = i / 48, s = Math.sin(an), v = a.clone().multiplyScalar(Math.sin((1 - f) * an) / s).add(b.clone().multiplyScalar(Math.sin(f * an) / s)); pts.push(v.multiplyScalar(1.01 + Math.sin(f * Math.PI) * (.05 + an * .16))); }
      var mt = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { a: { value: 0 }, t: { value: 0 } }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 v;uniform float a,t;void main(){if(v.x>a)discard;float d=fract(v.x-t);float p=pow(1.-min(1.,min(d,1.-d)*7.),3.);gl_FragColor=vec4(mix(vec3(1.,.72,.36),vec3(1.,.97,.86),p),.5+.5*p);}' }), m = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 60, .0032, 5), mt); G.add(m); return { n: n, m: m, u: mt.uniforms, a: 0, o: k * .37 }; });
    /* air and stars */
    sc.add(new T.Mesh(new T.SphereGeometry(1.17, 48, 32), new T.ShaderMaterial({ transparent: true, side: T.BackSide, depthWrite: false, blending: T.AdditiveBlending, vertexShader: 'varying vec3 n,e;void main(){n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);e=normalize(p.xyz);gl_Position=projectionMatrix*p;}', fragmentShader: 'varying vec3 n,e;void main(){float k=max(0.,dot(n,e));gl_FragColor=vec4(.45,.5,1.,1.)*pow(k,2.6)*2.2;}' })));
    var st = [], r = 5; function rnd() { r = r * 16807 % 2147483647; return r / 2147483647; } for (i = 0; i < 700; i++) { var v = new T.Vector3(rnd() - .5, rnd() - .5, rnd() - .5).normalize().multiplyScalar(18 + rnd() * 20); st.push(v.x, v.y, v.z); } var sg = new T.BufferGeometry(); sg.setAttribute('position', new T.Float32BufferAttribute(st, 3)); var stars = new T.Points(sg, new T.PointsMaterial({ color: 0xcdd6ff, size: .09, map: tex, transparent: true, depthWrite: false })); sc.add(stars);
    var vw = D.steps[0].view, lo = { x: vw[0], v: 0 }, la = { x: vw[1], v: 0 }, di = { x: vw[2] + 1.2, v: 0 }, extra = 0, held = Drag(S.cv, function (d) { extra += d * .006; }), tv = new T.Vector3(), lit = '';
    S.cv.addEventListener('keydown', function (e) { var k = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (k) { e.preventDefault(); extra -= k * .25; } });
    return { scene: sc, pins: pins, turn: function (d) { extra += d * .004; }, draw: function (u, dt, now) {
      var A = D.steps[u].view, k = dt ? 1 - Math.exp(-dt * 3) : 1, lon = spring(lo, lo.x + near((A[0] - lo.x) * RAD) / RAD, dt, 3.2), lat = spring(la, A[1], dt, 3.2), dist = spring(di, A[2] + Math.min(.7, Math.abs(lo.v) * .012), dt, 3.2);
      if (!held() && !calm) { if (u % 5 === 0) extra -= dt * .075; else extra = near(extra) * Math.exp(-dt * 2.2); }
      G.rotation.set(lat * RAD, -lon * RAD + extra, 0, 'XYZ'); S.cam.position.set(0, 0, dist * (S.wide() ? 1 : Math.max(1, .67 / S.cam.aspect))); S.cam.lookAt(0, 0, 0); stars.rotation.y = -lon * RAD * .15; G.updateMatrixWorld();
      var step = D.steps[u], dirty = false, W = S.W(), H = S.H(), put = [];
      pins.forEach(function (p, i) { var want = step.on.indexOf(p.id) > -1 ? 1 : 0, o = p.a; p.a = Math.abs(want - p.a) < .004 ? want : p.a + (want - p.a) * k; if (o !== p.a) dirty = true; p.g.scale.setScalar((.35 + .65 * p.a) * Math.min(1.25, dist * .3)); var h = .1 + p.a * (.1 + (calm ? 0 : Math.sin(now * 2 + i) * .02)); p.hl.scale.set(h, h, 1); });
      if (dirty || !lit) { lit = 'y'; pins.forEach(function (p) { p.near.forEach(function (n) { tiles.setColorAt(n[0], base[n[0]]); }); }); var best = {}; pins.forEach(function (p) { p.near.forEach(function (n) { best[n[0]] = Math.max(best[n[0]] || 0, n[1] * p.a); }); }); Object.keys(best).forEach(function (n) { tiles.setColorAt(+n, c1.copy(base[n]).lerp(cC, best[n])); }); tiles.instanceColor.needsUpdate = true; }
      arcs.forEach(function (r) { var w = step.arcs.indexOf(r.n) > -1 ? 1 : 0; r.a += (w - r.a) * (calm ? 1 : 1 - Math.exp(-dt * (w ? 1.7 : 6))); r.u.a.value = r.a > .995 ? 1 : r.a; r.u.t.value = calm ? .5 : (now * .16 + r.o) % 1; r.m.visible = r.a > .01; });
      pins.forEach(function (p) { tv.copy(p.v).multiplyScalar(1.085).applyMatrix4(G.matrixWorld); var front = tv.clone().normalize().dot(S.cam.position.clone().sub(tv).normalize()), o = ease(.04, .22, front) * ease(.5, 1, p.a); tv.project(S.cam); var x = (tv.x + 1) / 2 * W, y = (1 - tv.y) / 2 * H - 16; if (o < .02) { p.tag.style.opacity = 0; return; } if (!p.w) p.w = p.tag.offsetWidth; var g = 0; for (var n = 0; n < put.length && g < 14; n++) { var q = put[n]; if (Math.abs(q[0] - x) < (q[2] + p.w) / 2 + 6 && Math.abs(q[1] - y) < 31) { y = q[1] - 32; n = -1; g++; } } put.push([x, y, p.w]); x = clamp(x, p.w / 2 + 6, W - p.w / 2 - 6); p.tag.style.opacity = o; p.tag.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) translate(-50%,-100%)'; });
    } };
  });

  /* ---------- the tower ---------- */
  var tower = $('learning') && Room('learning', $('tower'), function (S) {
    var HUE = { 'AI and agents': '#ffb454', 'SAP and architecture': '#6fb7ff', 'Cloud': '#8f9bff', 'Data and APIs': '#59cbe8', 'Security and networks': '#ff8d78', 'Design and product': '#f59ac8', 'Leadership and business': '#c79bff', 'Engineering foundations': '#f3d79c' }, names = Object.keys(HUE);
    var rows = [].slice.call(document.querySelectorAll('#creds li,#lib li')), C = rows.map(function (li) { var a = li.querySelector('a'); return { li: li, n: li.querySelector('b').textContent, s: li.querySelector('span').textContent, g: names.indexOf(li.dataset.g), lib: !!li.dataset.l, url: a ? a.href : '', w: 0, e: 1, h: 0 }; });
    C = C.map(function (c, i) { c.i = i; return c; }).sort(function (a, b) { return a.g - b.g || a.lib - b.lib || a.i - b.i; }); var n = C.length, start = names.map(function (x, g) { return C.findIndex(function (c) { return c.g === g; }); }); start.push(n);
    var small = innerWidth < 700, cols = 12, cw = small ? 256 : 340, ch = small ? 164 : 218, nr = Math.ceil(n / cols), tc = document.createElement('canvas'), x = tc.getContext('2d'), CWD = 2.1, CHT = CWD * ch / cw; tc.width = cols * cw; tc.height = nr * ch;
    function paint() {
      x.clearRect(0, 0, tc.width, tc.height); C.forEach(function (c, i) {
        var X = i % cols * cw, Y = Math.floor(i / cols) * ch, k = cw / 340, hue = HUE[names[c.g]]; x.save(); x.beginPath(); x.roundRect ? x.roundRect(X + 2, Y + 2, cw - 4, ch - 4, 16 * k) : x.rect(X + 2, Y + 2, cw - 4, ch - 4); x.clip();
        x.fillStyle = c.lib ? '#232a6b' : '#fdf6ec'; x.fillRect(X, Y, cw, ch); x.fillStyle = hue; x.fillRect(X, Y, cw, (c.lib ? 7 : 14) * k); if (!c.lib) { x.globalAlpha = .28; x.beginPath(); x.arc(X + cw - 34 * k, Y + ch - 30 * k, 52 * k, 0, 7); x.fill(); x.globalAlpha = 1; x.beginPath(); x.arc(X + cw - 38 * k, Y + ch - 36 * k, 15 * k, 0, 7); x.fill(); x.strokeStyle = '#10233a'; x.lineWidth = 3.4 * k; x.beginPath(); x.moveTo(X + cw - 45 * k, Y + ch - 36 * k); x.lineTo(X + cw - 40 * k, Y + ch - 30.5 * k); x.lineTo(X + cw - 31 * k, Y + ch - 42 * k); x.stroke(); }
        x.fillStyle = c.lib ? '#fdf6ec' : '#10233a'; var fs = 25, ws, L; do { x.font = '680 ' + fs * k + 'px Archivo, sans-serif'; L = []; var line = ''; c.n.split(/\s+/).forEach(function (w) { ws = line ? line + ' ' + w : w; if (x.measureText(ws).width > cw - 44 * k && line) { L.push(line); line = w; } else line = ws; }); L.push(line); fs -= 1.5; } while (L.length * fs * 1.2 > 122 && fs > 14);
        fs += 1.5; L.forEach(function (l, j) { x.fillText(l, X + 22 * k, Y + (42 + fs * .55 + j * fs * 1.17) * k); }); x.font = '560 ' + 18 * k + 'px Archivo, sans-serif'; x.fillStyle = c.lib ? '#c5cbe6' : '#46586c'; var s = c.s; while (x.measureText(s).width > cw - (c.lib ? 44 : 90) * k && s.length > 4) s = s.slice(0, -2); if (s !== c.s) s = s.trim() + '…'; x.fillText(s, X + 22 * k, Y + ch - 24 * k); x.restore();
      });
    }
    paint(); var tex = new T.CanvasTexture(tc); tex.generateMipmaps = true; tex.minFilter = T.LinearMipmapLinearFilter; tex.anisotropy = Math.min(8, S.R.capabilities.getMaxAnisotropy()); if (document.fonts) document.fonts.load('680 20px Archivo').then(function () { paint(); tex.needsUpdate = true; });
    var geo = new T.PlaneGeometry(CWD, CHT, 6, 1), cell = new Float32Array(n * 2), fx = new Float32Array(n * 3), hu = new Float32Array(n * 3), col = new T.Color(); C.forEach(function (c, i) { cell[i * 2] = i % cols; cell[i * 2 + 1] = Math.floor(i / cols); var h = parseInt(HUE[names[c.g]].slice(1), 16); hu.set([(h >> 16) / 255, (h >> 8 & 255) / 255, (h & 255) / 255], i * 3); });
    geo.setAttribute('cell', new T.InstancedBufferAttribute(cell, 2)); geo.setAttribute('hue', new T.InstancedBufferAttribute(hu, 3)); var fa = new T.InstancedBufferAttribute(fx, 3); geo.setAttribute('fx', fa);
    var KN = 17, RD = KN * (CWD + .16) / 6.2832, PIT = CHT + .2;
    var mat = new T.ShaderMaterial({ side: T.DoubleSide, uniforms: { map: { value: tex }, g: { value: new T.Vector2(cols, nr) }, bend: { value: RD }, over: { value: 1 } }, vertexShader: 'attribute vec2 cell;attribute vec3 hue,fx;uniform vec2 g;uniform float bend;varying vec2 v;varying vec3 h,f;varying float d;void main(){v=vec2((cell.x+uv.x)/g.x,1.-(cell.y+1.-uv.y)/g.y);h=hue;f=fx;vec3 p=position;p.z-=p.x*p.x/(2.*bend)*(1.-fx.x);vec4 q=modelViewMatrix*instanceMatrix*vec4(p,1.);d=-q.z;gl_Position=projectionMatrix*q;}',
      fragmentShader: 'uniform sampler2D map;uniform float over;varying vec2 v;varying vec3 h,f;varying float d;void main(){vec4 t=texture2D(map,v);if(t.a<.5)discard;vec3 c=t.rgb/max(t.a,.01);vec3 n=vec3(.055,.07,.23);if(!gl_FrontFacing){c=mix(n,h,.2);}c=mix(c,h*(.35+.75*c),over*.62);float far=f.z;c=mix(c,mix(n,h,.10),clamp(far,0.,.93));c+=h*f.y*.16;gl_FragColor=vec4(c,1.);}' });
    var mesh = new T.InstancedMesh(geo, mat, n), sc = new T.Scene(); mesh.frustumCulled = false; sc.add(mesh);
    /* the light inside, and sparks that rise */
    var TOP = n / KN * PIT, gl = glow(), core = new T.Mesh(new T.CylinderGeometry(.9, .9, TOP + 14, 24, 1, true), new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, vertexShader: 'varying vec3 n,e;varying vec2 u2;void main(){u2=uv;n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);e=normalize(-p.xyz);gl_Position=projectionMatrix*p;}', fragmentShader: 'varying vec3 n,e;varying vec2 u2;void main(){float k=pow(abs(dot(n,e)),3.);float s=smoothstep(0.,.12,u2.y)*smoothstep(1.,.8,u2.y);gl_FragColor=vec4(1.,.62,.36,1.)*k*s*.34;}' })); core.position.y = -TOP / 2; sc.add(core);
    var SN = 420, sp = new Float32Array(SN * 3), sd = [], s0 = 3, i; function rnd() { s0 = s0 * 16807 % 2147483647; return s0 / 2147483647; } for (i = 0; i < SN; i++) sd.push([rnd() * 6.283, i % 3 ? .3 + rnd() * 3.6 : RD + 1 + rnd() * 9, rnd(), .2 + rnd() * .5]); var pg = new T.BufferGeometry(); pg.setAttribute('position', new T.BufferAttribute(sp, 3)); var pts = new T.Points(pg, new T.PointsMaterial({ map: gl, color: 0xffd9a0, size: .16, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); pts.frustumCulled = false; sc.add(pts);
    var STEP = 6.28318 / KN, foc = 0, yf = { x: 0, v: 0 }, ov = { x: 1, v: 0 }, all = true, rot = 0, vel = 0, hits = null, sel = null, hov = -1, m4 = new T.Matrix4(), qa = new T.Quaternion(), qb = new T.Quaternion(), ey = new T.Euler(), va = new T.Vector3(), vb = new T.Vector3(), sv = new T.Vector3(), ray = new T.Raycaster(), pt = new T.Vector2(), star = $('star'), q = $('cq'), count = $('ccount');
    function turn(d) { if (all) rot -= d * .0052; else { foc = clamp(foc - d * (small ? .012 : .008), 0, n - 1); S.step(group(foc) + 1); } }
    function group(f) { var g = 0; while (g < names.length - 1 && start[g + 1] <= Math.round(f)) g++; return g; }
    var held = Drag(S.cv, function (d) { turn(d); vel = d; }, function (e) { var k = hit(e); k < 0 || k === sel ? pick(null) : pick(k); });
    function hit(e) { var r = S.cv.getBoundingClientRect(); pt.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(pt, S.cam); mesh.boundingSphere = new T.Sphere(new T.Vector3(0, -TOP / 2, 0), TOP + 30); var h = ray.intersectObject(mesh)[0]; return h ? h.instanceId : -1; }
    S.cv.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse' && !held()) { hov = hit(e); S.cv.style.cursor = hov > -1 ? 'pointer' : ''; } }); S.cv.addEventListener('pointerleave', function () { hov = -1; });
    function pick(k) { sel = k; star.hidden = k === null; S.sec.classList.toggle('picked', k !== null || !!hits); if (k === null) return; all = false; foc = k; vel = 0; S.step(group(k) + 1); var c = C[k], l = star.querySelector('a'); star.querySelector('b').textContent = c.n; star.querySelector('span').textContent = c.s; l.hidden = !c.url; if (c.url) l.href = c.url; }
    $('starx').onclick = function () { pick(null); };
    function search() { var w = q.value.trim().toLowerCase(); sel = null; star.hidden = true; hits = null; count.textContent = ''; if (w) { hits = []; C.forEach(function (c, i) { if ((c.n + ' ' + c.s + ' ' + names[c.g]).toLowerCase().indexOf(w) > -1) hits.push(i); }); count.textContent = hits.length + (hits.length === 1 ? ' card matches' : ' cards match') + ' “' + q.value.trim() + '”'; } S.sec.classList.toggle('picked', !!hits); }
    q.addEventListener('input', search); q.addEventListener('keydown', function (e) { if (e.key === 'Escape') { q.value = ''; search(); } });
    S.cv.addEventListener('keydown', function (e) { var k = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (k) { e.preventDefault(); sel === null ? pick(clamp(Math.round(foc), 0, n - 1)) : nav(k); } else if (e.key === 'Escape') pick(null); });
    /* arrows: the next picked card, or else the next subject */
    function nav(d) { if (sel === null) return !!hits; if (hits) { var j = hits.indexOf(sel); pick(hits[(j + d + hits.length) % hits.length]); } else pick((sel + d + n) % n); return true; }
    function go(i) { if (q.value) q.value = ''; search(); vel = 0; all = i === 0; if (i) foc = Math.min(start[i - 1] + 2, start[i] - 1); }
    function draw(u, dt, now) {
      var wide = S.wide(), k = dt ? 1 - Math.exp(-dt * 5) : 1, h0 = held(), over = clamp(spring(ov, all ? 1 : 0, dt, 4.2), 0, 1), gi = group(foc);
      if (!h0) { if (Math.abs(vel) > .2) { turn(vel * Math.min(1, dt * 60)); vel *= Math.exp(-dt * 3); } if (!hits && sel === null && dt) { if (all) rot -= dt * .12; else if (hov < 0 && foc < n - 1) { foc += dt * .16; S.step(group(foc) + 1); } } }
      /* turn the short way round, so a jump to a far subject is a climb and not many spins */
      if (!all) rot += near(foc * STEP - rot) * (dt ? 1 - Math.exp(-dt * (h0 ? 16 : 5)) : 1); spring(yf, foc, dt, h0 ? 12 : 4.6);
      var D = RD + (wide ? 10.4 : 9.6), y = mix(-yf.x / KN * PIT, -TOP * .5, over); mat.uniforms.over.value = over; D = mix(D, wide ? TOP * 1.95 + 6 : Math.max(TOP * 1.95, TOP * 1.5 / S.cam.aspect * .55) + 6, over);
      S.cam.position.set(0, y + mix(.35, 5, over), D); S.cam.lookAt(0, y, 0); S.cam.updateMatrixWorld(); core.scale.set(mix(1, 1.8, over), 1, mix(1, 1.8, over));
      var fz = Math.tan(17 * Math.PI / 180), list = sel !== null ? [sel] : hits, slot = {}; if (list) { var cap = sel !== null ? 1 : wide ? 24 : 12, L = Math.min(list.length, cap), cc = L === 1 ? 1 : wide ? (L <= 6 ? 2 : L <= 12 ? 3 : 4) : 2, rr = Math.ceil(L / cc); for (var j = 0; j < L; j++) slot[list[j]] = [j % cc - (cc - 1) / 2, (rr - 1) / 2 - Math.floor(j / cc), cc, rr]; }
      for (var i = 0; i < n; i++) {
        var c = C[i], a = i * STEP - rot, yy = -i / KN * PIT, z = slot[i], tw = z ? 1 : 0; c.w = Math.abs(tw - c.w) < .002 ? tw : c.w + (tw - c.w) * (calm ? 1 : 1 - Math.exp(-dt * (3.4 + (i % 5) * .5))); c.h += ((i === hov && !z ? 1 : 0) - c.h) * k; if (z) c.z = z;
        var R2 = RD * (1 + over * .3 * Math.sin(yy * .42 + (calm ? 0 : now * .35))) + c.h * .45; va.set(Math.sin(a) * R2, yy, Math.cos(a) * R2); ey.set(0, a, 0); qa.setFromEuler(ey); var s = 1 + c.h * .07;
        if (c.w > 0) { var o = c.z, d = 7, hh = d * fz * 2, ww = hh * S.cam.aspect, uw = wide ? ww * .5 : ww * .92, uh = hh * (wide ? .8 : .5), sw = Math.min(uw / (o[2] * (CWD + .14)), uh / (o[3] * (CHT + .14)), o[2] === 1 ? (wide ? 1.35 : .85) : 1); vb.set(o[0] * (CWD + .14) * sw, o[1] * (CHT + .14) * sw + (sel !== null ? .35 : wide ? 0 : -.3), -d).applyMatrix4(S.cam.matrixWorld); var f = c.w * c.w * (3 - 2 * c.w); va.lerp(vb, f); va.y += Math.sin(f * Math.PI) * .6; qb.copy(S.cam.quaternion); qa.slerp(qb, f); s = mix(s, sw, f); }
        m4.compose(va, qa, sv.set(s, s, s)); mesh.setMatrixAt(i, m4);
        var act = over > .5 || c.g === gi ? 0 : .5, dz = Math.max(0, .5 - Math.cos(a) * .5), fade = Math.max(act * (1 - over), dz * mix(1.25, .75, over)); if (list) fade = Math.max(fade, .8); fade *= 1 - c.w; fx[i * 3] = c.w; fx[i * 3 + 1] = c.h; fx[i * 3 + 2] += (fade - fx[i * 3 + 2]) * (calm ? 1 : k);
      }
      mesh.instanceMatrix.needsUpdate = true; fa.needsUpdate = true; for (i = 0; i < SN; i++) { var e = sd[i], h = (e[2] + (calm ? 0 : now * e[3] * .012)) % 1; sp[i * 3] = Math.cos(e[0] + h * 5) * e[1]; sp[i * 3 + 1] = -TOP - 4 + h * (TOP + 9); sp[i * 3 + 2] = Math.sin(e[0] + h * 5) * e[1]; } pg.attributes.position.needsUpdate = true;
    }
    if (q.value) search();
    return { scene: sc, draw: draw, pick: pick, go: go, nav: nav, turn: turn, cards: C, state: function () { return { sel: sel, hits: hits && hits.length, rot: rot, foc: foc, over: ov.x }; } };
  });
  window.__rooms = { world: world, tower: tower };
})();
