/* Al Tayer Group: ten hexagonal pieces that rise from the sea and lock into one estate. Three.js r160, all geometry made here.
   One canvas. Each piece is two merged meshes and one or two instanced sets. It draws only on screen. Up and down scrolls, left and right turns. */
(function () {
  'use strict';
  var T = window.THREE, D = document, $ = function (i) { return D.getElementById(i); }, all = function (q, r) { return [].slice.call((r || D).querySelectorAll(q)); };
  var root = D.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)').matches, PI2 = Math.PI * 2;
  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function smooth(a, b, x) { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); }
  function mix(a, b, t) { return a + (b - a) * t; }
  function rng(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  /* ------------------------------------------------ the roadmap (works without 3D) */
  (function () {
    var road = $('road'), its = all('.it', road), svg = $('wires'), card = $('rcard'), hat = '', cur = null, by = {};
    if (!road) return; $('roadmap').classList.add('live'); its.forEach(function (b) { by[b.id.slice(2)] = b; b._to = (b.dataset.to || '').split(' ').filter(Boolean); });
    var from = function (b) { var k = b.id.slice(2); return its.filter(function (x) { return x._to.indexOf(k) >= 0; }); };
    function wires() {
      svg.innerHTML = ''; if (!cur || getComputedStyle(svg).display === 'none') return;
      var o = road.getBoundingClientRect(), s = ''; svg.setAttribute('viewBox', '0 0 ' + o.width + ' ' + o.height);
      function line(a, b, c) { var p = a.getBoundingClientRect(), q = b.getBoundingClientRect(), x1 = p.right - o.left, y1 = p.top + p.height / 2 - o.top, x2 = q.left - o.left, y2 = q.top + q.height / 2 - o.top, k; if (x2 < x1) { x1 = p.left + p.width / 2 - o.left; x2 = q.left + q.width / 2 - o.left; y1 = (y2 > y1 ? p.bottom : p.top) - o.top; y2 = (y2 > y1 ? q.top : q.bottom) - o.top; k = (y2 - y1) / 2; s += '<path class="' + c + '" pathLength="1" d="M' + x1 + ' ' + y1 + 'C' + x1 + ' ' + (y1 + k) + ' ' + x2 + ' ' + (y2 - k) + ' ' + x2 + ' ' + y2 + '"/>'; return; } k = Math.max(18, (x2 - x1) * .5); s += '<path class="' + c + '" pathLength="1" d="M' + x1 + ' ' + y1 + 'C' + (x1 + k) + ' ' + y1 + ' ' + (x2 - k) + ' ' + y2 + ' ' + x2 + ' ' + y2 + '"/>'; }
      cur._to.forEach(function (k) { line(cur, by[k], 'out'); }); from(cur).forEach(function (b) { line(b, cur, 'in'); }); svg.innerHTML = s;
    }
    function pick(b) {
      cur = b; var to = b._to.map(function (k) { return by[k]; }), fr = from(b), nm = function (a) { return a.map(function (x) { return x.textContent; }).join(', '); };
      its.forEach(function (x) { x.setAttribute('aria-pressed', x === b); x.classList.toggle('near', to.indexOf(x) >= 0 || fr.indexOf(x) >= 0); }); road.classList.add('open');
      card.hidden = false; $('rper').textContent = b.closest('.cell').querySelector('h4').textContent; $('rt').textContent = b.textContent; $('rx').textContent = b.parentNode.querySelector('p').textContent;
      $('rl').innerHTML = ''; [['It built on: ', fr], ['It led to: ', to]].forEach(function (r) { if (r[1].length) { var s = D.createElement('span'), t = D.createElement('b'); t.textContent = r[0]; s.appendChild(t); s.appendChild(D.createTextNode(nm(r[1]))); $('rl').appendChild(s); } });
      $('rgo').href = '#' + all('.leg')[+b.dataset.p + 1].id; wires();
    }
    its.forEach(function (b) { b.addEventListener('click', function () { pick(b); }); });
    all('#key button').forEach(function (k) { k.addEventListener('click', function () { hat = k.dataset.h; all('#key button').forEach(function (x) { x.setAttribute('aria-pressed', x === k); }); its.forEach(function (b) { b.classList.toggle('off', !!hat && !b.classList.contains('h' + hat)); }); }); });
    addEventListener('resize', wires); pick(by.net);
  })();

  var canvas = $('world'); if (!T) { root.classList.add('no3d'); return; }

  /* ------------------------------------------------ geometry kit: many shapes, one mesh */
  var _m = new T.Matrix4(), _q = new T.Quaternion(), _e = new T.Euler(), _v = new T.Vector3(), _s = new T.Vector3(), _1 = new T.Vector3(1, 1, 1), _c = new T.Color(), Y = new T.Vector3(0, 1, 0);
  function Kit(seed) { this.p = []; this.c = []; this.r = rng(seed); }
  Kit.prototype = {
    color: function (hex, j) { _c.setHex(hex); var k = 1 + (this.r() - .5) * j; this.c.push(_c.r * k, _c.g * k, _c.b * k, _c.r * k, _c.g * k, _c.b * k, _c.r * k, _c.g * k, _c.b * k); },
    add: function (g, hex, x, y, z, o) { o = o || {}; if (g.index) g = g.toNonIndexed(); _q.setFromEuler(_e.set(o.rx || 0, o.ry || 0, o.rz || 0)); g.applyMatrix4(_m.compose(_v.set(x, y, z), _q, _1)); var a = g.attributes.position.array, i; for (i = 0; i < a.length; i++) this.p.push(a[i]); for (i = 0; i < a.length / 9; i++) this.color(hex, o.jit === undefined ? .06 : o.jit); g.dispose(); return this; },
    box: function (w, h, d, hex, x, y, z, o) { return this.add(new T.BoxGeometry(w, h, d), hex, x, y + h / 2, z, o); },
    cyl: function (a, b, h, n, hex, x, y, z, o) { return this.add(new T.CylinderGeometry(a, b, h, n), hex, x, y + h / 2, z, o); },
    palm: function (x, z, s) { this.cyl(.07 * s, .12 * s, 2 * s, 5, 0x8a6446, x, 0, z); for (var i = 0; i < 6; i++) { var a = i / 6 * PI2; this.add(new T.BoxGeometry(1.2 * s, .06 * s, .3 * s), 0x3d8a6a, x + Math.cos(a) * .5 * s, 2 * s, z + Math.sin(a) * .5 * s, { ry: -a, rz: -.32, jit: .2 }); } return this; },
    windows: function (w, h, d, x, y, z, hex) { for (var a = .5; a < h - .3; a += .62) for (var b = -w / 2 + .35; b < w / 2 - .2; b += .55) if (this.r() < .72) this.box(.3, .3, .05, hex || 0xffcf8a, x + b, y + a, z + d / 2 + .02); return this; },
    tube: function (pts, r, hex) { return this.add(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(function (p) { return new T.Vector3(p[0], p[1], p[2]); }), false, 'catmullrom', .12), pts.length * 8, r, 5), hex, 0, 0, 0, { jit: 0 }); },
    mesh: function (mat, cast) { var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3)); g.computeVertexNormals(); var m = new T.Mesh(g, mat); m.castShadow = m.receiveShadow = !!cast; this.p = this.c = null; return m; }
  };
  /* A path with even speed */
  function Path(pts) { var L = [0], i, d; for (i = 1; i < pts.length; i++) { d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1], pts[i][2] - pts[i - 1][2]); L.push(L[i - 1] + d); } this.len = L[i - 1]; this.at = function (f, v) { var s = clamp(f, 0, 1) * L[L.length - 1], n = 1; while (n < L.length - 1 && L[n] < s) n++; var k = (s - L[n - 1]) / (L[n] - L[n - 1] || 1), a = pts[n - 1], b = pts[n]; return v.set(mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)); }; }

  var small = Math.min(innerWidth, innerHeight) < 600, R, dpr = Math.min(devicePixelRatio || 1, small ? 1.6 : 1.75);
  try { R = new T.WebGLRenderer({ canvas: canvas, antialias: true, powerPreference: 'high-performance' }); } catch (e) { root.classList.add('no3d'); return; }
  R.setPixelRatio(dpr); R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.1; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.shadowMap.autoUpdate = false;
  $('voyage').classList.add('live');
  var scene = new T.Scene(), cam = new T.PerspectiveCamera(34, 1, 1, 900); scene.fog = new T.Fog(0, 90, 330);
  var hemi = new T.HemisphereLight(0xffffff, 0x888888, 1), sun = new T.DirectionalLight(0xffffff, 3); sun.castShadow = true; sun.shadow.mapSize.setScalar(small ? 1024 : 2048); sun.shadow.bias = -.002; sun.shadow.normalBias = .12;
  (function (c) { c.left = c.bottom = -42; c.right = c.top = 42; c.near = 1; c.far = 190; })(sun.shadow.camera); scene.add(hemi, sun, sun.target);
  var dot = (function () { var c = D.createElement('canvas'), g = c.getContext('2d'), r; c.width = c.height = 64; r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, '#fff'); r.addColorStop(.2, 'rgba(255,255,255,.7)'); r.addColorStop(.5, 'rgba(255,255,255,.15)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c); })();
  function halo(hex, s, o) { var h = new T.Sprite(new T.SpriteMaterial({ map: dot, color: hex, transparent: true, opacity: o, depthWrite: false, blending: T.AdditiveBlending, fog: false, toneMapped: false })); h.scale.setScalar(s); return h; }
  function basic(hex, o) { return new T.MeshBasicMaterial({ color: hex, transparent: o !== undefined, opacity: o === undefined ? 1 : o, toneMapped: false, depthWrite: o === undefined }); }

  /* Sky and sea */
  var MOOD = [
    [0x1a1650, 0x7a4a94, 0xff9a7a, 0x3a3f86, 0xffb48c, 2.7, 0xc6b2ec, 1.25, .4], [0x1b3f7c, 0x8b9cc8, 0xffc48f, 0x2a5fa0, 0xffd3a1, 3.1, 0xc5dcf0, 1.25, 0], [0x2463a8, 0x82b0e2, 0xffe2c0, 0x2a72b8, 0xffe7c6, 3.2, 0xd8ecfa, 1.3, 0], [0x2560b0, 0x86b4e6, 0xf0ead8, 0x2c6cc0, 0xfff0d8, 3.2, 0xdceefb, 1.3, 0],
    [0x2c58a4, 0x93a8d8, 0xffd29a, 0x3464b4, 0xffdcaa, 3.2, 0xd6def4, 1.25, 0], [0x3f4f97, 0xb08aa4, 0xffb070, 0x39579c, 0xffc07c, 3.1, 0xd7cce8, 1.2, 0], [0x33307e, 0xa05c92, 0xff8a62, 0x37437f, 0xffa878, 2.9, 0xcbb0e6, 1.2, .2], [0x231f66, 0x7a4590, 0xf4796f, 0x2c3672, 0xffa488, 2.5, 0xb8a2e6, 1.25, .5],
    [0x0e1144, 0x43358a, 0xc4689e, 0x1f2b62, 0xffb59a, 1.8, 0xa49ee8, 1.35, .9], [0x0a0f38, 0x2c2f7c, 0x7f58b0, 0x1a2558, 0xb9b8ff, 1.7, 0x9298ea, 1.35, 1], [0x11164a, 0x4a3c8e, 0xdc7f94, 0x222f6a, 0xffc0a0, 1.9, 0xa8a2ea, 1.35, .7], [0x1a1a58, 0x6c4a98, 0xffa47c, 0x32397c, 0xffbe94, 2.5, 0xc2b2ee, 1.3, .4]
  ].map(function (m) { return m.map(function (v, i) { return i === 5 || i > 6 ? v : new T.Color(v); }); });
  var DUSK = new T.Color(.42, .24, .5), DUSK2 = new T.Color(.2, .15, .42), DUSKL = new T.Color().setRGB(.42, .24, .5, 'srgb'); DUSK.setRGB(.42, .24, .5, ''); DUSK2.setRGB(.2, .15, .42, ''); function raw(h) { return new T.Color().copy(h).convertLinearToSRGB(); } MOOD.forEach(function (m) { m.sky = [raw(m[0]), raw(m[1]), raw(m[2])]; });
  var su = { a: { value: new T.Color() }, b: { value: new T.Color() }, c: { value: new T.Color() }, k: { value: 0 } };
  var sky = new T.Mesh(new T.SphereGeometry(600, 24, 16), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, depthTest: false, uniforms: su, vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'varying vec3 d;uniform vec3 a,b,c;uniform float k;float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}void main(){vec3 n=normalize(d);float y=max(n.y,0.);vec3 o=mix(c,b,smoothstep(0.,.17,y));o=mix(o,a,smoothstep(.07,.5,y));vec3 g=n*90.,i=floor(g);float s=h(i);o+=k*step(.985,s)*smoothstep(.42,.05,length(fract(g)-.5))*smoothstep(.04,.3,y);o+=(h(gl_FragCoord.xyz)-.5)/200.;gl_FragColor=vec4(o,1.);}' }));
  sky.renderOrder = -10; sky.frustumCulled = false; scene.add(sky);
  var uT = { value: 0 }, seaM = new T.MeshStandardMaterial({ flatShading: true, roughness: .4, metalness: .15 });
  seaM.onBeforeCompile = function (s) { s.uniforms.uT = uT; s.vertexShader = 'uniform float uT;float hh(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*4375.85);}\n' + s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed=position;vec2 w=(modelMatrix*vec4(position,1.)).xz;vec2 id=floor(w/6.+.5);float n1=hh(id),n2=hh(id+7.);transformed.x+=(n1-.5)*3.4;transformed.z+=(n2-.5)*3.4;transformed.y+=sin(w.x*.13+uT*.5+n1*2.)*.4+sin(w.y*.17+uT*.4+w.x*.05)*.36;'); };
  var sg = new T.PlaneGeometry(720, 720, 120, 120); sg.rotateX(-Math.PI / 2); var sea = new T.Mesh(sg, seaM); sea.position.y = -5; sea.receiveShadow = true; sea.frustumCulled = false; scene.add(sea);

  /* ------------------------------------------------ the ten pieces */
  var HX = [[0, 0], [1, 0], [0, 1], [-1, 1], [-1, 0], [0, -1], [1, -1], [2, -1], [2, 0], [1, 1]], S = 21.2;
  var HOME = HX.map(function (h) { return new T.Vector3(S * (h[0] + h[1] / 2), 0, S * .866 * h[1]); });
  var FLOOR = [[0, -1], [4, 0], [0, 0], [0, 1], [2, -.5], [1, -.5], [1, .5], [3, .5], [3, -.5], [2, .5]], FN = ['Network and data centres', 'Decisions and security', 'Business systems', 'Data and AI', 'Customers and shops'];
  var P = [], labels = [], mode = new Array(12).fill(0), modeT = new Array(12).fill(0), TOP = [0x9fb0dc, 0xe8c9a6, 0xa9bfe6, 0xb7b4e4, 0xd8b7cc, 0x9aa4dc, 0xe2bfae, 0xa79fe0, 0x93a6e2, 0xd9b4c0];
  function label(i, t, x, y, z, minor) { var l = { i: i, text: t, p: x.isVector3 ? x : new T.Vector3(x, y, z), minor: minor }; labels.push(l); return l; }
  /* moving parts: one draw call for each set */
  function Flow(g, geo, mat, n) { var m = new T.InstancedMesh(geo, mat, n); m.frustumCulled = false; m.instanceMatrix.setUsage(T.DynamicDrawUsage); g.add(m); for (var i = 0; i < n; i++) m.setMatrixAt(i, _m.makeScale(0, 0, 0)); this.m = m; }
  Flow.prototype = { set: function (i, v, s, ry, sy) { this.m.setMatrixAt(i, _m.compose(v, _q.setFromAxisAngle(Y, ry || 0), _s.set(s, sy === undefined ? s : sy, s))); }, tint: function (i, hex) { this.m.setColorAt(i, _c.setHex(hex)); return this; }, end: function () { this.m.instanceMatrix.needsUpdate = true; } };
  var ball = function (r) { return new T.IcosahedronGeometry(r, 1); }, cube = function (a, b, c) { return new T.BoxGeometry(a, b || a, c || a); }, v = new T.Vector3(), v2 = new T.Vector3();

  function piece(i, build) {
    var g = new T.Group(), kit = new Kit(40 + i), lit = new Kit(90 + i), o = { g: g, k: 0, d: 1, sm: new T.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: .8, metalness: .04 }), gm: new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false }) };
    kit.cyl(12, 11.4, 1.5, 6, 0x5b5f9e, 0, -1.6, 0).cyl(11.4, 7, 4, 6, 0x433f7c, 0, -5.6, 0, { jit: .2 }).cyl(11.55, 11.55, .12, 6, TOP[i], 0, -.1, 0, { jit: .03 });
    var rim = new T.RingGeometry(11.62, 11.92, 6); rim.rotateZ(Math.PI / 6); rim.rotateX(-Math.PI / 2); o.rim = basic(0xffc98a, .3); g.add(new T.Mesh(rim, o.rim));
    o.tick = build(g, kit, lit, o) || function () { };
    g.add(kit.mesh(o.sm, true), lit.mesh(o.gm)); g.position.copy(HOME[i]); scene.add(g); P.push(o); o.mats = []; g.traverse(function (x) { if (x.material && x.material !== o.rim) o.mats.push([x.material, x.material.color.clone()]); });
  }
  var AMB = 0xffb454, CYA = 0x9fd0ff, PER = 0x8fa4ff, ROS = 0xff7fa8, CRM = 0xfff0d2;

  /* 1. Base: a data hall, twelve pillars, two speeds */
  piece(0, function (g, k, l) {
    k.box(11, .3, 8, 0xdfe4f6, 0, 0, 0); for (var n = 0; n < 7; n++) l.box(.05, .02, 8, 0x7fa0e8, -4.8 + n * 1.6, .31, 0); for (n = 0; n < 5; n++) l.box(11, .02, .05, 0x7fa0e8, 0, .31, -3.2 + n * 1.6);
    for (var r = 0; r < 3; r++) for (n = 0; n < 6; n++) { var x = -4 + n * 1.6, z = -2.4 + r * 2.4, h = 2.5 - r * .3; k.box(1.25, h, 1.1, 0x2b3868, x, .3, z).box(1.35, .12, 1.2, 0x5b6cb0, x, .3 + h, z); for (var y = 0; y < 5 - r; y++) for (var c = 0; c < 3; c++) l.box(.18, .1, .04, (n + y + c) % 4 ? 0x8fd0ff : AMB, x - .36 + c * .36, .62 + y * .42, z + .57); }
    for (n = 0; n < 12; n++) { var a = n / 12 * PI2 + .26, X = Math.cos(a) * 9.1, Z = Math.sin(a) * 8.4; k.cyl(.34, .42, 2.6, 8, 0xf2ecff, X, 0, Z).cyl(.55, .55, .22, 8, 0xc9c4ee, X, 2.6, Z); l.add(ball(.3), AMB, X, 3.2, Z); }
    label(0, 'Twelve priorities', 9.1, 3.6, 2.2); label(0, 'Core systems', -1, 3.4, -2.4, true);
    var core = new Flow(g, ball(.2), basic(PER), 24), fast = new Flow(g, cube(.62, .2, .2), basic(AMB), 24);
    return function (t, m) { for (var n = 0; n < 24; n++) { var a = n / 24 * PI2 + t * .12, b = n / 24 * PI2 - t * .55, on1 = m === 2 ? .25 : 1, on2 = m === 1 ? .25 : 1; v.set(clamp(Math.cos(a) * 8, -5.9, 5.9), .5, clamp(Math.sin(a) * 6, -4.4, 4.4)); core.set(n, v, on1 * (m === 1 ? 1.5 : 1)); v.set(Math.cos(b) * 7.7, 1.1 + Math.sin(b * 3) * .25, Math.sin(b) * 6.9); fast.set(n, v, on2 * (m === 2 ? 1.5 : 1), -b + Math.PI / 2); } core.end(); fast.end(); };
  });

  /* 2. Omnichannel: phone, shops, warehouse, contact centre, home */
  piece(1, function (g, k, l) {
    [[-6.4, 0xff9c7e], [-3.4, 0xf4c26b], [-.4, 0x9c8ff0]].forEach(function (s) { k.box(2.7, 2.5, 2.6, 0xfbf1e4, s[0], 0, -5).box(2.9, .2, 2.9, 0x6b62a8, s[0], 2.5, -5).box(2.8, .14, 1, s[1], s[0], 1.9, -3.4, { rx: .3 }); l.box(1.9, 1.3, .05, 0xffdf9e, s[0], .35, -3.68); });
    k.box(2.6, 5, .36, 0x1f2550, 0, 0, 4.6, { ry: 0 }); l.box(2.25, 4.3, .05, 0x7f9dff, 0, .4, 4.8); [[-.55, 3.4, 0xffb454], [.55, 3.4, 0xff8fb0], [-.55, 2.2, 0xfff0d2], [.55, 2.2, 0xb9f]].forEach(function (b) { l.box(.85, .9, .06, b[2] === 0xb9f ? 0xb9a4ff : b[2], b[0], b[1] - .1, 4.84); }); l.box(1.95, .4, .06, AMB, 0, .85, 4.84);
    k.box(5, 2.4, 3.6, 0xb3b8e8, 6.2, 0, -3.2).box(5.2, .25, 3.8, 0x5f63a8, 6.2, 2.4, -3.2); for (var n = 0; n < 3; n++) l.box(1, 1.2, .05, 0xffcf8a, 4.7 + n * 1.5, .1, -1.38);
    k.cyl(1.9, 2.1, 1.5, 8, 0xf2d5e2, 7, 0, 3.2).cyl(2.2, 2.2, .2, 8, 0x7a5590, 7, 1.5, 3.2).add(new T.TorusGeometry(1, .16, 6, 16, Math.PI), 0x3a3570, 7, 2.2, 3.2).box(.35, .7, .4, 0x3a3570, 6, 1.7, 3.2).box(.35, .7, .4, 0x3a3570, 8, 1.7, 3.2); for (n = 0; n < 5; n++) l.box(.4, .6, .05, 0xffdf9e, 5.9 + n * .55, .5, 5.15 - Math.abs(n - 2) * .14);
    k.box(2.2, 1.7, 2, 0xfff3e0, -7, 0, 3).add(new T.ConeGeometry(1.9, 1.3, 4), 0xc05f6f, -7, 2.35, 3, { ry: Math.PI / 4 }); l.box(.5, .9, .05, 0xffcf8a, -7, .1, 4.03);
    k.cyl(.7, 1, .9, 6, 0x5b5f9e, 0, 0, 0); k.palm(-9, -1, 1.1).palm(3.4, 6, 1).palm(-4, 6.8, 1.1);
    var hub = new T.Mesh(new T.OctahedronGeometry(1), basic(AMB)), hh = halo(AMB, 6, .5); hub.position.set(0, 2.1, 0); hh.position.copy(hub.position); g.add(hub, hh);
    var A = { p: [0, 3, 4.9], h: [0, 2.1, 0], s: [-3.4, 1.2, -3], w: [6.2, 1.2, -1.2], c: [7, 2, 3.2], o: [-7, 1, 4.2] }, J = [[A.p, A.h, A.w, [2, 1, -1.8], A.s], [A.s, A.h, A.w, [2, .8, 2.6], [-3, .6, 4.6], A.o], [A.p, A.h, A.c, A.h, A.o]].map(function (a) { return new Path(a); });
    [[A.p, A.h], [A.h, A.w], [A.h, A.s], [A.h, A.c], [A.h, A.o]].forEach(function (q) { l.tube(q, .05, 0x9fb4ff); });
    label(1, 'E-commerce', 0, 5.4, 4.6); label(1, 'Shops', -3.4, 3, -5); label(1, 'Warehouse', 6.2, 3, -3.2, true); label(1, 'Contact centre', 7, 3.6, 3.2, true);
    var f = new Flow(g, cube(.5), new T.MeshBasicMaterial({ toneMapped: false }), 14); for (n = 0; n < 14; n++) f.tint(n, [AMB, CRM, ROS][n % 3]);
    return function (t, m) { hub.rotation.y = t; for (var n = 0; n < 14; n++) { var q = (n / 14 + t * 2.6 / J[m].len) % 1; J[m].at(q, v); v.y += Math.sin(q * 40) * .06; f.set(n, v, Math.min(1, q * 12, (1 - q) * 12), t + n); } f.end(); };
  });

  /* 3. Network: 200 sites, two carriers */
  piece(2, function (g, k, l) {
    var r = rng(8), si = [], a, q, n; while (si.length < 200) { a = r() * PI2; q = Math.sqrt(r()); var x = Math.cos(a) * q * 10, z = Math.sin(a) * q * 9.4; if (Math.abs(x) + Math.abs(z) * .5 > 10.2 || Math.hypot(x, z) < 2.3 || Math.hypot(x + 7, z + 3) < 1.4 || Math.hypot(x - 7, z + 3) < 1.4) continue; si.push([x, .3 + r() * .8, z]); }
    k.box(2.4, 3.6, 2.4, 0xfbf1e4, 0, 0, 0).box(2.6, .2, 2.6, 0x5b62ac, 0, 3.6, 0); l.windows(2.4, 3.6, 2.4, 0, 0, 0);
    [[-7, 0x66c], [7, 0]].forEach(function (c, i) { var X = c[0]; for (n = 0; n < 3; n++) { a = n / 3 * PI2; k.add(cube(.14, 6.4, .14), 0xf2ecff, X + Math.cos(a) * .55, 3.2, -3 + Math.sin(a) * .55, { rz: Math.cos(a) * .12, rx: -Math.sin(a) * .12 }); } for (n = 1; n < 6; n++) k.box(1.3 - n * .15, .1, 1.3 - n * .15, 0xc9c4ee, X, n * 1.05, -3); l.add(ball(.4), i ? AMB : ROS, X, 6.8, -3); });
    var box = new Flow(g, cube(.42, 1, .42), new T.MeshBasicMaterial({ toneMapped: false }), 200); si.forEach(function (s, i) { box.set(i, v.set(s[0], s[1] / 2, s[2]), 1, 0, s[1]); box.tint(i, [CRM, 0xffd59a, 0xcfd6ff][i % 3]); }); box.end();
    var M = [-7, 7].map(function (X, c) { var p = []; si.forEach(function (s) { for (var j = 0; j < 3; j++) [j, j + 1].forEach(function (u) { var f = u / 3; p.push(mix(s[0], X, f), mix(s[1], 6.6, f) + Math.sin(f * Math.PI) * .7, mix(s[2], -3, f)); }); }); var b = new T.BufferGeometry(); b.setAttribute('position', new T.Float32BufferAttribute(p, 3)); var m = new T.LineBasicMaterial({ color: c ? AMB : ROS, transparent: true, opacity: .3, toneMapped: false, depthWrite: false }); g.add(new T.LineSegments(b, m)); var tm = basic(0xffffff, 1); tm.vertexColors = true; g.add(new Kit(1).tube([[X, 6.6, -3], [X * .5, 7.2, -1.6], [0, 3.8, 0]], .07, c ? AMB : ROS).mesh(tm)); m.tm = tm; return m; });
    var hs = [ROS, AMB].map(function (c, i) { var h = halo(c, 5, .8); h.position.set(i ? 7 : -7, 6.8, -3); g.add(h); return h; });
    label(2, 'du', -7, 7.4, -3); label(2, 'Etisalat', 7, 7.4, -3); label(2, 'Head office', 0, 4.1, 0, true);
    var f = new Flow(g, ball(.17), new T.MeshBasicMaterial({ toneMapped: false }), 90), s = [1, 1]; for (n = 0; n < 90; n++) f.tint(n, CRM);
    return function (t, m, dt) { [0, 1].forEach(function (c) { s[c] += ((m === c + 1 ? 0 : 1) - s[c]) * (dt ? 1 - Math.exp(-dt * 5) : 1); M[c].opacity = .03 + s[c] * (m ? .5 : .27); M[c].tm.opacity = .1 + s[c] * .9; hs[c].material.opacity = .05 + s[c] * .75; });
      for (var n = 0; n < 90; n++) { var c = m === 1 ? 1 : m === 2 ? 0 : n % 2, X = c ? 7 : -7, o = si[(n * 37) % 200], q = (n * .137 + t * .3) % 1, e; if (q < .6) { e = q / .6; v.set(mix(o[0], X, e), mix(o[1], 6.6, e) + Math.sin(e * Math.PI) * .7, mix(o[2], -3, e)); } else { e = (q - .6) / .4; v.set(X * (1 - e), 6.6 + Math.sin(e * Math.PI) * 1 - e * 2.8, -3 * (1 - e)); } f.set(n, v, Math.min(1, q * 9, (1 - q) * 9)); } f.end(); };
  });

  /* 4. Two data centres that work at the same time */
  piece(3, function (g, k, l, o) {
    var led = [new Kit(5), new Kit(6)], n; [-6, 6].forEach(function (X, i) { k.box(5.6, .4, 6.4, 0xdfe4f6, X, 0, -1.4); for (var r = 0; r < 2; r++) for (n = 0; n < 4; n++) { var x = X - 1.95 + n * 1.3, z = -3.4 + r * 3; k.box(1.05, 3.6 - r * .7, 1.3, 0x2b3868, x, .4, z).box(1.15, .14, 1.4, 0x6f7cc4, x, 4 - r * .7, z); for (var y = 0; y < 6 - r; y++) led[i].box(.7, .12, .05, (y + n) % 3 ? 0x8fd0ff : AMB, x, .8 + y * .48, z + .68); } k.box(.2, 5, 6.4, 0xb9b6ea, X + (i ? 2.8 : -2.8), 0, -1.4); });
    k.cyl(2.2, 2.5, .5, 8, 0xf2d5e2, 0, 0, 6); for (n = 0; n < 9; n++) { var a = n / 9 * PI2, x = Math.cos(a) * 1.5, z = 6 + Math.sin(a) * 1.4; k.cyl(.18, .24, .7, 6, [0xff9c7e, 0x9c8ff0, 0xf4c26b][n % 3], x, .5, z).add(ball(.19), 0xe0b090, x, 1.4, z); }
    var arc = []; for (n = 0; n <= 12; n++) { var f = n / 12; arc.push([-6 + f * 12, 4.4 + Math.sin(f * Math.PI) * 2.6, -2]); } l.tube(arc, .07, CYA);
    var lm = led.map(function (q) { var m = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false }); g.add(q.mesh(m)); return m; }), hs = [-6, 6].map(function (X) { var h = halo(CYA, 11, .3); h.position.set(X, 2.6, 0); g.add(h); return h; });
    var up = [new Path([[0, 1.6, 5], [-2.5, 2.2, 3], [-6, 1.6, 2.4]]), new Path([[0, 1.6, 5], [2.5, 2.2, 3], [6, 1.6, 2.4]])], sync = new Path(arc);
    label(3, 'Site A', -6, 5, -1.4); label(3, 'Site B', 6, 5, -1.4); label(3, 'The business', 0, 2, 6, true);
    var u = new Flow(g, ball(.24), basic(AMB), 36), c = new Flow(g, cube(.34), basic(CYA), 16), s = [1, 1];
    return function (t, m, dt) { [0, 1].forEach(function (i) { s[i] += ((m === i + 1 ? 0 : 1) - s[i]) * (dt ? 1 - Math.exp(-dt * 5) : 1); lm[i].color.setScalar((.06 + s[i] * .94) * o.d); hs[i].material.opacity = s[i] * (m ? .5 : .3); });
      for (var n = 0; n < 36; n++) { var q = (n / 36 * 3 + t * .32) % 1, i = m === 1 ? 1 : m === 2 ? 0 : n % 2; up[i].at(q, v); v.x += Math.sin(n * 9) * .4; v.z += Math.cos(n * 7) * .4; u.set(n, v, Math.min(1, q * 8, (1 - q) * 8)); } u.end();
      for (n = 0; n < 16; n++) { q = (n / 16 + t * .1) % 1; sync.at(n % 2 ? q : 1 - q, v); c.set(n, v, m ? 0 : 1, t + n); } c.end(); };
  });

  /* 5. Six groups for the applications */
  piece(4, function (g, k, l) {
    var N = ['Retire', 'Retain', 'Rehost', 'Replatform', 'Re-architect', 'Replace'], C = [0x8f86b8, 0xfff0d2, 0x9fd0ff, 0x8fa4ff, 0xffb454, 0xff8fa8], B = [], n;
    N.forEach(function (t, i) { var a = (i + .5) / 6 * PI2 + Math.PI, x = Math.cos(a) * 7, z = Math.sin(a) * 6.5; B.push([x, z]); k.cyl(2.35, 2.6, .5, 6, 0xe9e2f8, x, 0, z).cyl(2.1, 2.1, .1, 6, 0x4a4a92, x, .5, z); label(4, t, x, 2.6, z, i % 2 === 1); });
    k.cyl(1.6, 2, .8, 6, 0x5b5f9e, 0, 0, 0); l.cyl(1.2, 1.2, .1, 6, AMB, 0, .82, 0);
    var f = new Flow(g, cube(.72), new T.MeshStandardMaterial({ roughness: .6, flatShading: true, emissive: 0x2a1f48 }), 84); f.m.castShadow = false; for (n = 0; n < 84; n++) f.tint(n, C[n % 6]);
    var hh = halo(AMB, 7, .7); g.add(hh); var h = [0, 0, 0, 0, 0, 0];
    return function (t, m, dt) { hh.position.set(B[m][0], 1.6, B[m][1]); for (var i = 0; i < 6; i++) h[i] += ((i === m ? 1 : 0) - h[i]) * (dt ? 1 - Math.exp(-dt * 5) : 1);
      for (var n = 0; n < 84; n++) { var b = n % 6, j = n / 6 | 0, e = calm ? 1 : smooth(0, 1, (t - modeT[5] < 0 ? 0 : (this.on || 0)) * 1.6 - n / 84 * .6), lay = j / 7 | 0, a = j % 7 / 6 * PI2, w = j % 7 === 6 ? 0 : .92, X = B[b][0] + Math.cos(a) * w, Z = B[b][1] + Math.sin(a) * w; v2.set(Math.cos(n * 2.4) * 2.6 * Math.sqrt(n / 84), 1.6 + n % 9 * .75, Math.sin(n * 2.4) * 2.6 * Math.sqrt(n / 84)); v.set(X, .98 + lay * .78 + h[b] * (.5 + Math.sin(t * 2 + j) * .12 + lay * .3), Z); v2.lerp(v, e); v2.y += Math.sin(e * Math.PI) * 3; f.set(n, v2, b === 0 && m === 0 ? 1 - h[0] * .45 : 1, e * 3 + h[b] * t * .3); } f.end(); };
  });

  /* 6. Protect: layers of defence */
  piece(5, function (g, k, l) {
    k.cyl(1.9, 2.3, .7, 6, 0xf2ecff, 0, 0, 0).box(2, 2, 2, 0x2b3868, 0, .7, 0); l.box(1.3, 1.3, .05, AMB, 0, 1.05, 1.02).box(.05, 1.3, 1.3, AMB, 1.02, 1.05, 0).box(.05, 1.3, 1.3, AMB, -1.02, 1.05, 0);
    var RR = [9.2, 7.4, 5.6, 3.8], C = [PER, 0xb39bff, ROS, AMB], W = RR.map(function (r, i) { var q = new T.CylinderGeometry(r, r, 2.6 - i * .1, 6, 1, true); q.translate(0, 1.4, 0); var m = new T.MeshBasicMaterial({ color: C[i], transparent: true, opacity: .2, side: T.DoubleSide, depthWrite: false, toneMapped: false }), o = new T.Mesh(q, m); g.add(o); k.cyl(r + .12, r + .12, .1, 6, 0x6d6bb0, 0, .02 + i * .03, 0); return o; });
    ['Identity', 'Network', 'Applications', 'Data'].forEach(function (t, i) { var a = [-.52, .52, 2.62, -2.62][i]; label(5, t, Math.sin(a) * RR[i] * .95, 3, Math.cos(a) * RR[i] * .95, i > 1); });
    var hh = halo(AMB, 7, .6); hh.position.y = 1.8; g.add(hh);
    var N = 70, f = new Flow(g, new T.TetrahedronGeometry(.34), new T.MeshBasicMaterial({ toneMapped: false }), N), s = [1, 1, 1, 1]; for (var n = 0; n < N; n++) f.tint(n, 0xff6a5e);
    function edge(a, r) { var q = ((a + Math.PI / 6) % (PI2 / 6) + PI2 / 6) % (PI2 / 6) - Math.PI / 6; return r * .866 / Math.cos(q); }
    return function (t, m, dt) { var L = [4, 2, 1][m]; for (var i = 0; i < 4; i++) { s[i] += ((i < L ? 1 : 0) - s[i]) * (dt ? 1 - Math.exp(-dt * 4) : 1); W[i].scale.set(1, Math.max(.02, s[i]), 1); W[i].material.opacity = s[i] * (.2 + .05 * Math.sin(t * 1.5 + i)); }
      for (var n = 0; n < N; n++) { var a = n * 2.399, q = (n * .271 + t * .16) % 1, stop = n % 10, at = stop < 4 ? 0 : stop < 7 ? 1 : stop < 9 ? 2 : 3, end = at < L ? edge(a + Math.PI / 6, RR[at]) : 1.7, r = mix(13, 0, q), sz = 1; if (r < end) { sz = clamp(1 - (end - r) * .9, 0, 1); r = end + (at < L ? (end - r) * .5 : 0); } v.set(Math.sin(a) * r, 1.5 + Math.sin(n) * .5, Math.cos(a) * r); f.set(n, v, sz * smooth(13, 11.5, r), t * 3 + n); } f.end(); };
  });

  /* 7. Decide: gates, a board and a wall of records */
  piece(6, function (g, k, l) {
    var X = [-7.4, -3.2, 1], n; k.box(19, .16, 2.4, 0x5b5f9e, -.2, 0, 2.4); l.box(19, .03, .08, 0x9fb4ff, -.2, .17, 3.5).box(19, .03, .08, 0x9fb4ff, -.2, .17, 1.3);
    X.forEach(function (x, i) { k.box(.5, 3.6, .5, 0xf2ecff, x, 0, 1).box(.5, 3.6, .5, 0xf2ecff, x, 0, 3.8).box(.7, .6, 3.6, 0xc9c4ee, x, 3.6, 2.4); l.box(.05, .3, 2.6, [PER, ROS, AMB][i], x - .38, 3.75, 2.4).box(.05, .3, 2.6, [PER, ROS, AMB][i], x + .38, 3.75, 2.4); });
    k.cyl(2.7, 2.7, .3, 10, 0xb98a7a, -2.6, 1, -4.2).cyl(.4, .7, 1, 6, 0x5b5f9e, -2.6, 0, -4.2); for (n = 0; n < 8; n++) { var a = n / 8 * PI2, x = -2.6 + Math.cos(a) * 3.5, z = -4.2 + Math.sin(a) * 3.3; k.box(.8, 1, .8, [0x9c8ff0, 0xf4c26b, 0xff9c7e, 0x8fa4ff][n % 4], x, 0, z).cyl(.26, .36, .9, 6, 0x3a3570, x, 1, z).add(ball(.27), 0xe0b090, x, 2.2, z); }
    k.box(5.6, 5.4, .5, 0xe9e2f8, 6.4, 0, -4.6); for (n = 0; n < 60; n++) l.box(.38, .3, .06, n % 7 === 3 ? ROS : n % 3 ? 0xffdf9e : AMB, 4.05 + n % 10 * .52, .5 + (n / 10 | 0) * .78, -4.3);
    label(6, 'Ready check', X[0], 4.4, 2.4, true); label(6, 'Demand review', X[1], 4.4, 2.4, true); label(6, 'Review board', X[2], 4.4, 2.4); label(6, 'About 60 records', 6.4, 5.7, -4.6);
    var ok = new Path([[-9.6, 1, 2.4], [-7.4, 1, 2.4], [1, 1, 2.4], [5, 1, 2.4], [6.4, 2.6, -4]]), no = new Path([[-9.6, 1, 2.4], [-8.2, 1, 2.4], [-8.6, 1.4, 5.4], [-5.4, .6, 7.2]]), f = new Flow(g, cube(.9, .1, 1.15), new T.MeshBasicMaterial({ toneMapped: false }), 9); for (n = 0; n < 9; n++) f.tint(n, n % 2 ? CRM : 0xffd08a);
    var bar = new T.Mesh(cube(.2, .3, 2.6), basic(ROS)); bar.position.set(X[0], 1, 2.4); g.add(bar); var s = 0;
    return function (t, m, dt) { s += (m - s) * (dt ? 1 - Math.exp(-dt * 6) : 1); bar.position.y = mix(3.4, 1, s); bar.scale.setScalar(Math.max(.01, s)); var p = m ? no : ok; for (var n = 0; n < 9; n++) { var q = (n / 9 + t * (m ? .13 : .075)) % 1; p.at(q, v); v.y += Math.sin(t * 2 + n) * .08; f.set(n, v, Math.min(1, q * 9, (1 - q) * 7), q > .8 && !m ? (q - .8) * 6 : Math.PI / 2); } f.end(); };
  });

  /* 8. AI factory: ideas go in, agents come out */
  piece(7, function (g, k, l) {
    var n; k.box(9.6, 3.4, 4.6, 0xc9c4ee, -3, 0, -5.4); for (n = 0; n < 4; n++) k.add(new T.CylinderGeometry(1.4, 1.4, 4.6, 3), 0x7a72c8, -6.6 + n * 2.4, 3.8, -5.4, { rx: Math.PI / 2 }); l.windows(9.4, 3.2, 4.6, -3, 0, -5.4, 0xffc46b); k.cyl(.5, .7, 6.4, 8, 0xf2ecff, 3.4, 0, -6); l.cyl(.53, .53, .3, 8, ROS, 3.4, 5.6, -6);
    k.box(18.4, .6, 1.8, 0x3a3570, -.2, 0, 1.4); for (n = 0; n < 23; n++) k.box(.34, .08, 1.5, 0x6f7cc4, -9 + n * .8, .6, 1.4);
    [-6, -2, 2].forEach(function (x, i) { k.box(1.7, 3, .6, 0xf2ecff, x, 0, -.2).box(1.7, 3, .6, 0xf2ecff, x, 0, 3).box(2, .9, 3.8, 0x9c8ff0, x, 3, 1.4); l.box(1.5, .3, .05, [CYA, ROS, AMB][i], x, 3.3, 3.32); });
    label(7, 'Use cases', -9, 1.6, 1.4, true); label(7, 'Safety rules', -2, 4.2, 1.4, true);
    var C = [AMB, CYA, ROS, 0xb9a4ff], A = ['HR', 'Documents', 'Car prices', 'Logistics'].map(function (t, i) { var q = new T.Group(), b = new T.Mesh(ball(.8), basic(C[i])), e = new T.Mesh(new T.TorusGeometry(1.25, .07, 5, 24), basic(CRM)), h = halo(C[i], 6, .7); e.rotation.x = 1.3; q.add(b, e, h); g.add(q); label(7, t, q.position, 0, 0); return { g: q, h: h, s: 1, e: e }; });
    var f = new Flow(g, cube(.8), new T.MeshBasicMaterial({ toneMapped: false }), 10); for (n = 0; n < 10; n++) f.tint(n, 0xcfd6ff);
    return function (t, m, dt) { A.forEach(function (a, i) { a.s += ((i === m ? 1.55 : .85) - a.s) * (dt ? 1 - Math.exp(-dt * 5) : 1); var w = i / 4 * PI2 + t * .16; a.g.position.set(Math.cos(w) * 7.2, 7.4 + Math.sin(t * .8 + i * 2) * .5 + (a.s - .85) * 1.1, Math.sin(w) * 3.4); a.g.scale.setScalar(a.s); a.e.rotation.z = t; a.h.material.opacity = .3 + (a.s - .85) * .7; });
      for (var n = 0; n < 10; n++) { var q = (n / 10 + t * .055) % 1, x = mix(-9, 9, q), y = 1.05; if (q > .72) y += Math.pow((q - .72) / .28, 2) * 6; v.set(x, y, 1.4); f.set(n, v, Math.min(1, q * 9) * (1 - smooth(.86, 1, q)), q > .72 ? t * 2 : 0); if (dt) f.tint(n, x < -6 ? 0x9aa2d8 : x < -2 ? CYA : x < 2 ? ROS : AMB); } f.end(); if (f.m.instanceColor) f.m.instanceColor.needsUpdate = true; };
  });

  /* 9. Data: raw, checked, trusted */
  piece(8, function (g, k, l) {
    var n, a; k.cyl(3.9, 3.6, .8, 20, 0xe9e2f8, -5.6, 0, 2.4); l.cyl(3.4, 3.4, .1, 20, 0x3f6fd8, -5.6, .78, 2.4); k.cyl(2.9, 3.2, 2.1, 6, 0xc9c4ee, 1, 0, 3.8); l.cyl(2.5, 2.5, .1, 6, 0x7a72e0, 1, 2.1, 3.8); k.cyl(2.6, 3.2, 3.6, 6, 0xf2ecff, 6, 0, -1.6); l.cyl(2.2, 2.2, .1, 6, 0xffb454, 6, 3.6, -1.6);
    [[-8, -4.6, 3], [-5, -5.8, 4.2], [-1.8, -6.4, 3.4]].forEach(function (s) { k.box(1.8, s[2], 1.8, 0x8f93d8, s[0], 0, s[1]).box(2, .2, 2, 0x4a4a92, s[0], s[2], s[1]); l.windows(1.8, s[2], 1.8, s[0], 0, s[1]); l.tube([[s[0], 1, s[1] + 1], [s[0] * .5 - 2.8, 2.2, s[1] * .4], [-5.6, 1, 2.4]], .06, 0x9fb4ff); });
    label(8, 'Raw data', -5.6, 1.8, 2.4); label(8, 'Checked data', 1, 3.2, 3.8, true); label(8, 'Trusted data', 6, 9, -1.6);
    var cr = new T.Group(), pt = []; for (n = 0; n < 16; n++) { a = n * 2.399; var y = 1 - n / 15 * 2, q = Math.sqrt(1 - y * y) * 2; pt.push([Math.cos(a) * q, y * 2, Math.sin(a) * q]); } var ln = []; pt.forEach(function (p, i) { pt.forEach(function (r, j) { if (j > i && Math.hypot(p[0] - r[0], p[1] - r[1], p[2] - r[2]) < 1.9) ln.push(p[0], p[1], p[2], r[0], r[1], r[2]); }); });
    var lg = new T.BufferGeometry(); lg.setAttribute('position', new T.Float32BufferAttribute(ln, 3)); cr.add(new T.LineSegments(lg, new T.LineBasicMaterial({ color: CRM, transparent: true, opacity: .7 }))); var nk = new Kit(3); pt.forEach(function (p, i) { nk.add(ball(.2), [AMB, ROS, CYA][i % 3], p[0], p[1], p[2]); }); cr.add(nk.mesh(basic(0xffffff)), halo(AMB, 8, .35)); cr.children[1].material.vertexColors = true; cr.position.set(6, 6.2, -1.6); g.add(cr);
    var W = [[new Path([[-8, 3.4, -4.6], [-7, 3.6, -1], [-5.6, 1, 2.4]]), new Path([[-5, 4.6, -5.8], [-5.4, 4.4, -1], [-5.6, 1, 2.4]]), new Path([[-1.8, 3.8, -6.4], [-3.6, 4, -1], [-5.6, 1, 2.4]])], [new Path([[-5.6, 1, 2.4], [-2.4, 3.6, 3.8], [1, 2.3, 3.8]])], [new Path([[1, 2.3, 3.8], [4, 5, 2], [6, 4, -1.6], [6, 6.2, -1.6]])]], H = [[-5.6, 1.4, 2.4], [1, 2.6, 3.8], [6, 6, -1.6]], hh = halo(CRM, 9, .5); g.add(hh);
    var f = new Flow(g, cube(.34), new T.MeshBasicMaterial({ toneMapped: false }), 90); for (n = 0; n < 90; n++) f.tint(n, [PER, ROS, AMB][n % 3]);
    return function (t, m) { cr.rotation.y = t * .3; hh.position.set(H[m][0], H[m][1], H[m][2]); for (var n = 0; n < 90; n++) { var s = n % 3, w = W[s], q = ((n / 90) * 3 + t * .16) % 1; w[(n / 3 | 0) % w.length].at(q, v); var mess = s === 0 ? .7 : s === 1 ? .25 : .06; v.x += Math.sin(n * 5) * mess; v.y += Math.sin(n * 3 + t) * mess * .5; v.z += Math.cos(n * 7) * mess; f.set(n, v, Math.min(1, q * 8, (1 - q) * 8) * (s === m ? 1.45 : .6), s === 0 ? t * 2 + n : 0); } f.end(); };
  });

  /* 10. E-invoicing: four systems, one secure path */
  piece(9, function (g, k, l) {
    var Z = [-5.4, -1.8, 1.8, 5.4], n; Z.forEach(function (z, i) { k.box(2.4, 2.2 + i % 2 * .6, 2.2, [0x9c8ff0, 0xff9c7e, 0xf4c26b, 0x8fa4ff][i], -7, 0, z).box(2.6, .18, 2.4, 0x4a4a92, -7, 2.2 + i % 2 * .6, z); l.box(.05, .9, 1.4, 0xffdf9e, -5.78, .6, z).tube([[-5.8, 1.2, z], [-3.6, 1.4, z * .6], [-1.4, 2, 0]], .05, 0x9fb4ff); label(9, ['ERP', 'Car dealer', 'Car rental', 'Travel'][i], -7, 3.2, z, i > 0); });
    k.cyl(2.3, 2.7, .8, 6, 0xf2ecff, 0, 0, 0); for (n = 0; n < 6; n++) { var a = n / 6 * PI2; k.box(.24, 3.6, .24, 0xf2ecff, Math.sin(a) * 2, .8, Math.cos(a) * 2); } k.cyl(2.3, 2.3, .3, 6, 0x9c8ff0, 0, 4.4, 0);
    k.box(4.6, .5, 5, 0xf0dcf0, 7.2, 0, 0).box(4, .4, 4.4, 0xf0dcf0, 7.2, .5, 0).box(3, 2.6, 3.4, 0xd9c6e8, 7.5, .9, 0).box(4.2, .5, 4.6, 0xf0dcf0, 7.2, 3.5, 0); for (n = 0; n < 4; n++) k.cyl(.2, .24, 2.6, 8, 0xfff8ff, 5.5, .9, -1.6 + n * 1.07); l.box(.05, 1.8, .8, 0xffcf8a, 5.98, 1, 0); for (n = 0; n < 3; n++) l.box(.6, 1.4, .05, 0xffcf8a, 6.6 + n * .95, 1.4, 1.73); for (n = 0; n < 4; n++) k.cyl(.17, .2, 2.6, 8, 0xfff8ff, 6.1 + n * .95, .9, 2.1); l.tube([[1.4, 2, 0], [3.4, 2.6, 0], [5.5, 2, 0]], .07, AMB);
    label(9, 'Secure middleware', 0, 5.1, 0); label(9, 'E-invoicing network', 7.2, 4.4, 0);
    var core = new T.Mesh(cube(1.5), basic(AMB)), hh = halo(AMB, 7, .6); core.position.y = hh.position.y = 2.5; g.add(core, hh);
    var Q = Z.map(function (z) { return new Path([[-5.8, 1.2, z], [-3.6, 1.4, z * .6], [-1.4, 2, 0], [0, 2.5, 0], [1.4, 2, 0], [3.4, 2.6, 0], [6, 2, 0]]); }), f = new Flow(g, cube(.62, .06, .82), new T.MeshBasicMaterial({ toneMapped: false }), 28); for (n = 0; n < 28; n++) f.tint(n, CRM);
    return function (t, m) { core.rotation.y = t * .5; core.rotation.x = t * .3; for (var n = 0; n < 28; n++) { var big = n < 14, i = big ? m : n % 4, q = (n / 14 + t * .11) % 1; Q[i].at(q, v); v.y += .3; f.set(n, v, Math.min(1, q * 9, (1 - q) * 9) * (big ? 1.25 : .5), Math.PI / 2); if (dt0) f.tint(n, q > .52 ? AMB : CRM); } f.end(); if (f.m.instanceColor) f.m.instanceColor.needsUpdate = true; };
  });
  var dt0 = true;

  /* The cable that joins the pieces */
  var way = HOME.map(function (h) { return [h.x, .5, h.z]; }), links = [];
  for (var i = 0; i < 10; i++) for (var j = i + 1; j < 10; j++) if (HOME[i].distanceTo(HOME[j]) < S * 1.1) links.push([i, j]);
  var lk = new Flow(scene, cube(1, .3, .7), basic(AMB), links.length), run = new Flow(scene, ball(.42), new T.MeshBasicMaterial({ toneMapped: false }), 40); for (i = 0; i < 40; i++) run.tint(i, [AMB, CRM, ROS][i % 3]);
  HOME.forEach(function (h, i) { labels.push({ i: 10, piece: i, text: all('.rail a span')[i].textContent, p: new T.Vector3(0, 7.5, 0) }); });

  /* ------------------------------------------------ camera, page and controls */
  var legs = all('.leg'), cards = legs.map(function (l) { return l.querySelector('.card'); }), rail = all('.rail a'), boat = D.querySelector('.boat'), voyage = $('voyage');
  var tags = labels.map(function (l) { var d = D.createElement('div'), s = D.createElement('span'); d.className = 'tag' + (l.minor ? ' minor' : ''); s.textContent = l.text; d.appendChild(s); $('tags').appendChild(d); return d; });
  var MID = new T.Vector3(); HOME.forEach(function (h) { MID.addScaledVector(h, .1); });
  var edge = 0, YAW = [.1, -.32, .3, 0, .22, -.25, .2, .3, -.24, .32, .16, 0], W, H, port, geo, mid, dots, u = 0, clock = 0, last = 0, yaw = 0, yawT = 0, stack = 0, stackT = 0, year = 10, hat = '', dirty = true, shown = false, slow = 0, cur = -1, pu = -9, jump = false, frames = 0;
  function measure() { var y = scrollY; W = canvas.clientWidth; H = canvas.clientHeight; port = W / H < .85; geo = legs.map(function (l) { var r = l.getBoundingClientRect(); return { t: r.top + y, h: r.height }; }); edge = port ? 0 : cards[1].getBoundingClientRect().right + 8; mid = geo.map(function (g) { return g.t + g.h / 2; }); var b = D.querySelector('.rail ol').getBoundingClientRect().left; dots = rail.map(function (a) { var r = a.getBoundingClientRect(); return r.left + r.width / 2 - b + D.querySelector('.rail ol').offsetLeft; });
    R.setSize(W, H, false); cam.aspect = W / H; cam.fov = port ? 42 : W / H < 1.3 ? 40 : 34; if (port) cam.setViewOffset(W, H, 0, H * .275, W, H); else cam.setViewOffset(W, H, -W * .19, H * .03, W, H); cam.updateProjectionMatrix(); dirty = true; pu = -9; }
  function where() { var s = scrollY + innerHeight / 2, n = mid.length; if (s <= mid[0]) return 0; if (s >= mid[n - 1]) return n - 1; for (var i = 0; i < n - 1; i++) if (s < mid[i + 1]) return i + clamp(((s - mid[i]) / (mid[i + 1] - mid[i]) - .2) / .6, 0, 1); }
  /* camera for each step: 0 and 11 see the whole estate */
  function view(n, p, l) {
    var z = port ? clamp(.62 / (W / H) * 1.02, 1, 1.7) : clamp(1.55 / (W / H), 1, 1.35), a = YAW[n] + yaw, d, h;
    if (n === 0 || n === 11) { l.copy(MID); d = 104 * z; h = 62 * z; l.y = 0; if (n === 11) { l.lerp(_v.set(0, 30, 0), stack); d = mix(d, (port ? 205 : 158) * z, stack); h = mix(h, 26 * z + 30, stack); } p.set(l.x + Math.sin(a) * d, h, l.z + Math.cos(a) * d); return; }
    l.copy(HOME[n - 1]); l.y = 2.4; d = 36.5 * z; h = 24 * z; p.set(l.x + Math.sin(a) * d, h, l.z + Math.cos(a) * d);
  }
  var ca = new T.Vector3(), cb = new T.Vector3(), la = new T.Vector3(), lb = new T.Vector3(), look = new T.Vector3();
  function render(dt) {
    var n = Math.min(10, Math.floor(u)), f = u - n, e = f * f * f * (f * (f * 6 - 15) + 10), moving = false, i, p;
    view(n, ca, la); view(n + 1, cb, lb); cam.position.lerpVectors(ca, cb, e); look.lerpVectors(la, lb, smooth(0, .85, f)); cam.position.y += Math.sin(e * Math.PI) * (n && n < 10 ? 7 : 0); cam.lookAt(look);
    var A = MOOD[n], B = MOOD[n + 1]; ['a', 'b', 'c'].forEach(function (k, i) { su[k].value.lerpColors(A.sky[i], B.sky[i], e); }); su.k.value = mix(A[8], B[8], e); if (stack && u > 10) { su.c.value.lerp(DUSK, stack * .8); su.b.value.lerp(DUSK2, stack * .7); } scene.fog.color.lerpColors(A[2], B[2], e); if (stack && u > 10) scene.fog.color.lerp(DUSKL, stack * .85); var far = n === 0 ? 1 - e : n === 10 ? e : 0; scene.fog.near = mix(80, 150, far); scene.fog.far = mix(300, 460, far); seaM.color.lerpColors(A[3], B[3], e); sun.color.lerpColors(A[4], B[4], e); sun.intensity = mix(A[5], B[5], e); hemi.color.lerpColors(A[6], B[6], e); hemi.groundColor.copy(hemi.color).multiplyScalar(mix(.4, 1.1, stack)); hemi.intensity = mix(A[7], B[7], e);
    sky.position.copy(cam.position); sea.position.x = Math.round(cam.position.x / 6) * 6; sea.position.z = Math.round((cam.position.z - 120) / 6) * 6; uT.value = clock; sun.target.position.copy(look).setY(0); sun.position.copy(sun.target.position).add(_v.set(46, 62, 44)); var sc = sun.shadow.camera, sr = mix(30, 62, far); if (Math.abs(sc.right - sr) > .5) { sc.left = sc.bottom = -sr; sc.right = sc.top = sr; sc.updateProjectionMatrix(); }
    for (i = 0; i < 10; i++) { p = P[i]; var want, h = p.h || (p.h = new T.Vector3()); 
      if (u < 1) want = i === 0 ? 1 : 1 - smooth((9 - i) * .05, (9 - i) * .05 + .3, u); else want = u > 10.5 ? (i < year ? 1 : 0) : smooth(i + .25, i + .85, u);
      if (u > 10.5 && dt && !calm) { p.k += (want - p.k) * (1 - Math.exp(-dt * 5)); if (Math.abs(want - p.k) < .002) p.k = want; else moving = true; } else { if (p.k !== want) moving = true; p.k = want; }
      p.g.visible = p.k > .01; if (!p.g.visible) continue;
      var F = FLOOR[i], s2 = clamp(stack * 1.5 - F[0] * .1, 0, 1); s2 = s2 * s2 * (3 - 2 * s2); h.copy(HOME[i]); if (s2) h.lerp(_v.set(F[1] * 22, F[0] * 13.5, 0), s2);
      var over = Math.sin(p.k * Math.PI) * 1.2; p.g.position.set(h.x, h.y - (1 - p.k) * 22 + over, h.z); p.g.rotation.y = (1 - p.k) * .9;
      var lit = u > 10.5 && hat && HAT[i].indexOf(hat) < 0 ? .16 : 1; p.d = p.d + (lit - p.d) * (dt && !calm ? 1 - Math.exp(-dt * 6) : 1); if (p.d !== p.dl) { p.dl = p.d; p.mats.forEach(function (q) { q[0].color.copy(q[1]).multiplyScalar(p.d); }); } p.rim.opacity = .2 + smooth(.8, 1, p.k) * .55 * p.d;
      var close = 1 - smooth(.6, 1.3, Math.abs(u - i - 1)); if (close > 0) p.on = clamp((p.on || 0) + dt * .55, 0, 1); else p.on = 0; if (far > .02) p.on = 1;
      if ((close > 0 || far > .02) && !(calm && !dirty)) p.tick(calm ? 3 + i : clock, i === 4 && far > .5 ? 1 : mode[i], calm ? 0 : dt);
    }
    links.forEach(function (q, i) { var a = P[q[0]], b = P[q[1]], k = Math.min(a.k, b.k) > .98 ? 1 : 0; v.addVectors(HOME[q[0]], HOME[q[1]]).multiplyScalar(.5); lk.set(i, v, k * (1 - smooth(0, .15, stack)), Math.atan2(HOME[q[0]].z - HOME[q[1]].z, HOME[q[1]].x - HOME[q[0]].x)); }); lk.end();
    var top = 0; while (top < 9 && P[top + 1].k > .98) top++; for (i = 0; i < 40; i++) { var q = ((i / 40 + clock * .02) % 1) * 9, a = Math.floor(q), z = q - a, s1 = q < top ? 1 : 0; if (s1 && P[a].h) { v.lerpVectors(P[a].h, P[a + 1].h, z); v.y += .7 + Math.sin(z * Math.PI) * (2 + stack * 4); } run.set(i, v, s1 * (.55 + far * .9)); } run.end();
    if (Math.abs(u - pu) > .001 || moving || dirty || Math.abs(stack - stackT) > .001 || frames < 4) R.shadowMap.needsUpdate = true; pu = u; frames++;
    R.render(scene, cam);
  }
  var HAT = all('.leg').slice(1, 11).map(function (l) { return all('.hats span', l).map(function (s) { return s.className.slice(1); }).join(''); });
  function tag() {
    var put = [], show = u < 10.4 ? u < .5 ? -2 : Math.round(u) - 1 : 10, o = show === 10 ? smooth(10.7, 11, u) : 1 - smooth(.08, .26, Math.abs(u - show - 1));
    labels.forEach(function (l, i) { var d = tags[i], g = P[l.piece === undefined ? l.i : l.piece]; if (l.i !== show || o < .02 || (l.piece !== undefined && g.k < .9)) { if (d._o) { d.style.opacity = d._o = 0; } return; }
      v.copy(l.p); g.g.localToWorld(v).project(cam); var w = (d._w || (d._w = d.firstChild.offsetWidth)) / 2 + 6, x = (v.x + 1) / 2 * W, b = (1 - v.y) / 2 * H, want = l.piece === undefined ? 20 : 12, c = 0; if (x < w - 30 || x > W + w - 30) { d.style.opacity = d._o = 0; return; } if (!port && b - 40 > 90 && x - w < edge) { if (l.piece === undefined || x < edge - 60) { d.style.opacity = d._o = 0; return; } x = edge + w; } x = clamp(x, w, W - w);
      for (var n = 0; n < put.length && c < 12; n++) { var q = put[n], y = b - want; if (Math.abs(q[0] - x) < q[2] + w && Math.abs(q[1] - y) < 40) { want = b - q[1] + 40; n = -1; c++; } } put.push([x, b - want, w]); l.s = l.s === undefined || calm ? want : l.s + (want - l.s) * .14;
      d.style.opacity = d._o = o * (hat && l.piece !== undefined && HAT[l.piece].indexOf(hat) < 0 ? .35 : 1); d.style.transform = 'translate(' + x.toFixed(1) + 'px,' + b.toFixed(1) + 'px)'; d.style.setProperty('--s', l.s.toFixed(1) + 'px'); });
  }
  function frame(now) {
    requestAnimationFrame(frame); var raw = now - last, dt = Math.min(raw / 1000, .05); last = now; if (D.hidden || scrollY > voyage.offsetTop + voyage.offsetHeight) return;
    var to = where(); if (calm) { to = Math.round(to); if (to === u && !dirty && stack === stackT && yaw === yawT) return; u = to; stack = stackT; yaw = yawT; dirty = true; } else { u = jump ? to : u + (to - u) * (1 - Math.exp(-dt * 3.6)); jump = false; if (Math.abs(to - u) < .0005) u = to; clock += dt; stack += (stackT - stack) * (1 - Math.exp(-dt * 3)); if (Math.abs(stackT - stack) < .0005) stack = stackT; yaw += (yawT - yaw) * (1 - Math.exp(-dt * 7)); }
    render(dt); dirty = false; tag(); if (!shown) { shown = true; canvas.classList.add('on'); }
    cards.forEach(function (c, i) { var o = calm ? 1 : 1 - smooth(.18, .5, Math.abs(to - i)); if (c._o !== o) { c.style.opacity = c._o = o; } });
    var k = clamp(u - 1, 0, dots.length - 1), a = Math.floor(k), b = Math.min(a + 1, dots.length - 1); boat.style.transform = 'translateX(' + mix(dots[a], dots[b], k - a).toFixed(1) + 'px)'; boat.style.opacity = 1;
    var n = Math.round(to) - 1; if (n !== cur) { cur = n; yawT = 0; rail.forEach(function (e, i) { i === cur ? e.setAttribute('aria-current', 'step') : e.removeAttribute('aria-current'); }); var r = rail[Math.max(0, cur)], ol = r.closest('ol'); if (ol.scrollWidth > ol.clientWidth) { ol.scrollTo({ left: r.parentNode.offsetLeft - ol.clientWidth / 2 + 30, behavior: calm ? 'auto' : 'smooth' }); } }
    if (!calm && raw < 200 && clock > 2) { slow = raw > 28 ? slow + 1 : Math.max(0, slow - .5); if (slow > 40 && dpr > 1) { slow = -60; dpr = Math.max(1, dpr - .35); R.setPixelRatio(dpr); measure(); } }
  }
  function go(i) { scrollTo({ top: mid[i] - innerHeight / 2, behavior: calm ? 'auto' : 'smooth' }); }
  all('a[href^="#"]').forEach(function (a) { a.addEventListener('click', function (e) { var n = legs.findIndex(function (l) { return '#' + l.id === a.getAttribute('href'); }); if (n < 0) return; e.preventDefault(); history.replaceState(null, '', a.hash); if (Math.abs(where() - n) > 3) { jump = true; scrollTo({ top: mid[n] - innerHeight / 2, behavior: 'instant' }); } else go(n); }); });
  legs.slice(1, 11).forEach(function (l, i) { all('.try button', l).forEach(function (b, m) { b.addEventListener('click', function () { mode[i] = m; dirty = true; all('.try button', l).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); l.querySelector('.out').textContent = b.dataset.t; }); }); });
  /* the last scene */
  var YR = ['2016', '2017', '2018', '2020', '2022', '2024', '2025', '2025', '2026', '2026'], yr = $('yr'), nm = rail.map(function (a) { return a.textContent; });
  function say(s) { $('jout').textContent = s; dirty = true; }
  yr.addEventListener('input', function () { year = +yr.value; $('yo').textContent = YR[year - 1]; yr.setAttribute('aria-valuetext', YR[year - 1]); say(year === 10 ? 'All ten pieces are in place.' : year + (year === 1 ? ' piece is' : ' pieces are') + ' in place. The newest is ' + nm[year - 1] + '.'); });
  function seg(id, f) { var b = all('#' + id + ' button'); b.forEach(function (x, i) { x.addEventListener('click', function () { b.forEach(function (y) { y.setAttribute('aria-pressed', y === x); }); f(i, x); }); }); }
  seg('shape', function (i) { stackT = i; say(i ? 'From the bottom up: ' + FN.map(function (x) { return x === 'Data and AI' ? 'data and AI' : x.toLowerCase(); }).join(', ') + '.' : 'The map shows how the pieces touch.'); });
  seg('hat', function (i, b) { hat = b.dataset.h; say(hat ? b.textContent + ': ' + nm.filter(function (_, n) { return n < 10 && HAT[n].indexOf(hat) >= 0; }).join(', ') + '.' : 'All my work is on.'); });
  /* left and right turns the scene; up and down always scrolls the page */
  var hold = null; voyage.addEventListener('pointerdown', function (e) { if (e.target.closest('.card,.rail') || e.button) return; hold = { x: e.clientX, y: yawT, id: e.pointerId }; });
  addEventListener('pointermove', function (e) { if (hold && e.pointerId === hold.id) { yawT = hold.y - (e.clientX - hold.x) * .0055; dirty = true; } }, { passive: true }); ['pointerup', 'pointercancel'].forEach(function (n) { addEventListener(n, function () { hold = null; }); });
  addEventListener('keydown', function (e) { if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && !e.target.closest('input,button,a') && scrollY < voyage.offsetHeight - 80) { yawT += e.key === 'ArrowLeft' ? .3 : -.3; dirty = true; } });
  var head = D.querySelector('.top'), ly = scrollY; addEventListener('scroll', function () { var y = scrollY; if (Math.abs(y - ly) > 6) { head.classList.toggle('away', y > ly && y > innerHeight); ly = y; } }, { passive: true });
  var w0 = innerWidth, h0 = innerHeight; addEventListener('resize', function () { if (innerWidth === w0 && Math.abs(innerHeight - h0) < 120 && matchMedia('(hover:none)').matches) return; w0 = innerWidth; h0 = innerHeight; boat.style.opacity = 0; measure(); });
  addEventListener('load', measure); if (D.fonts) D.fonts.ready.then(function () { tags.forEach(function (t) { t._w = 0; }); measure(); });
  canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); root.classList.add('no3d'); });
  measure(); u = where(); P.forEach(function (p) { p.k = 1; });
  /* upload every piece once, so that nothing stops in the middle of a move */
  scene.traverse(function (o) { if (o.isMesh) { o._f = o.frustumCulled; o.frustumCulled = false; } }); R.compile(scene, cam); scene.traverse(function (o) { if (o.isMesh) o.frustumCulled = o._f; });
  window.__at = { u: function () { return u; }, snap: function () { jump = true; }, info: R.info, set: function (n) { scrollTo({ top: mid[n] - innerHeight / 2, behavior: 'instant' }); jump = true; }, yaw: function () { return yawT; }, P: P, dpr: function () { return dpr; } };
  requestAnimationFrame(function (n) { last = n; frame(n); });
})();
