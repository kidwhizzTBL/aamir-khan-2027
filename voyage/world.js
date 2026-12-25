/* The voyage: one sea, eight low-poly dioramas, one camera flight. Three.js r160, all geometry generated here. */
(function () {
  'use strict';
  var T = window.THREE;

  function rng(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function clamp(x, a, b) { return Math.min(b, Math.max(a, x)); }
  function smooth(a, b, x) { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function rgb(h) { return [(h >> 16 & 255) / 255, (h >> 8 & 255) / 255, (h & 255) / 255]; }

  /* Collects primitives into one vertex-coloured mesh, so each island is a couple of draw calls. */
  var _m = new T.Matrix4(), _q = new T.Quaternion(), _e = new T.Euler(), _v = new T.Vector3(), _s = new T.Vector3(1, 1, 1), _c = new T.Color();
  function Kit(seed) { this.p = []; this.c = []; this.r = rng(seed || 7); }
  Kit.prototype.color = function (hex, jit) {
    _c.setHex(hex); var k = 1 + (this.r() - .5) * (jit === undefined ? .1 : jit);
    for (var i = 0; i < 3; i++) this.c.push(_c.r * k, _c.g * k, _c.b * k);
  };
  Kit.prototype.tri = function (a, b, c, hex, jit) { this.p.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]); this.color(hex, jit); };
  Kit.prototype.quad = function (a, b, c, d, hex, jit) { this.tri(a, b, c, hex, jit); this.tri(a, c, d, hex, jit); };
  Kit.prototype.add = function (g, hex, x, y, z, o) {
    o = o || {}; if (g.index) g = g.toNonIndexed();
    _e.set(o.rx || 0, o.ry || 0, o.rz || 0); _q.setFromEuler(_e);
    _m.compose(_v.set(x, y, z), _q, _s); g.applyMatrix4(_m);
    var a = g.attributes.position.array, i;
    for (i = 0; i < a.length; i++) this.p.push(a[i]);
    for (i = 0; i < a.length / 9; i++) this.color(hex, o.jit === undefined ? .05 : o.jit);
    g.dispose(); return this;
  };
  Kit.prototype.box = function (w, h, d, hex, x, y, z, o) { return this.add(new T.BoxGeometry(w, h, d), hex, x, y + h / 2, z, o); };
  Kit.prototype.cyl = function (rt, rb, h, n, hex, x, y, z, o) { return this.add(new T.CylinderGeometry(rt, rb, h, n), hex, x, y + h / 2, z, o); };
  Kit.prototype.mesh = function (mat, shadow) {
    var g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3));
    g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3));
    g.computeVertexNormals();
    var m = new T.Mesh(g, mat); if (shadow !== false) { m.castShadow = true; m.receiveShadow = true; } return m;
  };
  /* An island: shore, cliff and flat top. clip = 1 / -1 cuts it straight along x = 0. */
  Kit.prototype.land = function (rx, rz, h, top, side, o) {
    o = o || {}; var n = o.seg || 24, r = this.r, cx = o.x || 0, cz = o.z || 0, rings = [[1.32, -3], [1.12, .55], [1, h]], P = [], i, j, self = this;
    var jr = []; for (i = 0; i < n; i++) jr.push(1 + (r() - .5) * .18);
    rings.forEach(function (R, ri) {
      var row = []; for (i = 0; i < n; i++) {
        var a = i / n * Math.PI * 2, k = R[0] * jr[i] * (ri < 2 ? 1 + (r() - .5) * .06 : 1), x = Math.cos(a) * rx * k, z = Math.sin(a) * rz * k;
        if (o.clip) x = o.clip > 0 ? Math.max(0, x) : Math.min(0, x);
        row.push([cx + x, R[1] + (ri === 1 ? r() * .25 : 0), cz + z]);
      } P.push(row);
    });
    for (i = 0; i < n; i++) { j = (i + 1) % n;
      self.quad(P[0][i], P[0][j], P[1][j], P[1][i], o.sand || 0xe9cd9c, .08);
      self.quad(P[1][i], P[1][j], P[2][j], P[2][i], side, .22);
      self.tri(P[2][i], P[2][j], [cx + (o.clip ? o.clip * rx * .45 : 0), h, cz], top, .1);
    } return this;
  };
  Kit.prototype.tree = function (x, y, z, s, hex) {
    this.cyl(.09 * s, .13 * s, .7 * s, 5, 0x6b4a35, x, y, z);
    this.add(new T.ConeGeometry(.75 * s, 1.5 * s, 6), hex, x, y + 1.2 * s, z, { ry: x, jit: .2 });
    this.add(new T.ConeGeometry(.55 * s, 1.2 * s, 6), hex, x, y + 1.9 * s, z, { ry: z, jit: .2 }); return this;
  };
  Kit.prototype.palm = function (x, y, z, s) {
    this.cyl(.07 * s, .12 * s, 2.2 * s, 5, 0x8a6446, x, y, z);
    for (var i = 0; i < 6; i++) { var a = i / 6 * 6.283, dx = Math.cos(a), dz = Math.sin(a);
      this.tri([x, y + 2.25 * s, z], [x + dx * .7 * s - dz * .22 * s, y + 2.35 * s, z + dz * .7 * s + dx * .22 * s], [x + dx * 1.25 * s, y + 1.75 * s, z + dz * 1.25 * s], 0x3d8a5a, .2);
      this.tri([x, y + 2.25 * s, z], [x + dx * .7 * s + dz * .22 * s, y + 2.35 * s, z + dz * .7 * s - dx * .22 * s], [x + dx * 1.25 * s, y + 1.75 * s, z + dz * 1.25 * s], 0x357a50, .2);
    } return this;
  };

  /* Time of day, dawn to night. Sky and fog colours are used exactly as written. */
  var MOODS = [
    { top: 0x1c5069, mid: 0x86a99f, hor: 0xffc48f, sea: 0x1f7482, sun: 0xffd3a1, si: 3.1, hs: 0xbfe0e6, hg: 0x4a6a70, hi: 1.25, g: 0xffb070, sd: [.34, .13, -1], ld: [.75, .62, .6], st: 0 },
    { top: 0x226483, mid: 0x7fb4b8, hor: 0xffd6a6, sea: 0x1f7f8c, sun: 0xffdcb0, si: 3.2, hs: 0xcfe9ee, hg: 0x4a6a70, hi: 1.3, g: 0xffc080, sd: [.5, .2, -1], ld: [.8, .7, .5], st: 0 },
    { top: 0x2676a0, mid: 0x7cc0cf, hor: 0xffe6c0, sea: 0x1d8a98, sun: 0xffe7c6, si: 3.2, hs: 0xd8f0f6, hg: 0x5a7468, hi: 1.35, g: 0xffd9a0, sd: [.55, .4, -1], ld: [-.5, .9, .7], st: 0 },
    { top: 0x1f79b4, mid: 0x74c1df, hor: 0xe6f3ea, sea: 0x1a8fae, sun: 0xfff0d8, si: 3.3, hs: 0xdcf2fb, hg: 0x5f7f68, hi: 1.35, g: 0xfff0c8, sd: [.3, .6, -1], ld: [.6, 1, .6], st: 0 },
    { top: 0x1c74a6, mid: 0x6fc4c6, hor: 0xffe0a4, sea: 0x14a0a2, sun: 0xffe6b8, si: 3.3, hs: 0xd6f3ee, hg: 0x5f7f58, hi: 1.3, g: 0xffd58a, sd: [.45, .3, -1], ld: [.7, .85, .6], st: 0 },
    { top: 0x3f5c97, mid: 0xb79a9c, hor: 0xffb768, sea: 0x2f7691, sun: 0xffc27a, si: 3.3, hs: 0xd7d2e6, hg: 0x5f5a5a, hi: 1.15, g: 0xffa04c, sd: [.36, .16, -1], ld: [.85, .5, .65], st: 0 },
    { top: 0x4d3b80, mid: 0xc06d80, hor: 0xff9256, sea: 0x3d5585, sun: 0xffa566, si: 3.1, hs: 0xd9b6dc, hg: 0x54476a, hi: 1.1, g: 0xff7a3c, sd: [.3, .085, -1], ld: [.8, .48, .7], st: .1 },
    { top: 0x2f2566, mid: 0x9a4a86, hor: 0xf8716b, sea: 0x37427a, sun: 0xff9a7c, si: 2.8, hs: 0xc3a2e0, hg: 0x4a3f70, hi: 1.15, g: 0xff5a55, sd: [.4, .04, -1], ld: [.55, .7, .8], st: .35 },
    { top: 0x0e1440, mid: 0x46357f, hor: 0xc2689a, sea: 0x1f2f66, sun: 0xffb391, si: 1.5, hs: 0x9c97e6, hg: 0x3a3568, hi: 1.25, g: 0xff7a80, sd: [.4, -.02, -1], ld: [.6, .6, .8], st: .8 },
    { top: 0x080c2c, mid: 0x1c2362, hor: 0x57468f, sea: 0x141f50, sun: 0x9fb2ff, si: 1.2, hs: 0x7f8be0, hg: 0x2e2f60, hi: 1.15, g: 0x7a62c8, sd: [.4, -.05, -1], ld: [-.5, .8, .7], st: 1 }
  ];
  MOODS.forEach(function (m) { ['top', 'mid', 'hor', 'g'].forEach(function (k) { m[k] = rgb(m[k]); }); ['sea', 'sun', 'hs', 'hg'].forEach(function (k) { m[k] = new T.Color(m[k]); }); });

  var GAP = 150, ORIGIN = [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return new T.Vector3([0, 22, -16, 20, -18, 16, -14, 6][i], 0, -GAP * i); });
  /* One camera position per section: which island, where the camera sits, what it looks at. */
  var VIEWS = [
    { i: 0, c: [-11, 9.5, 65], l: [0, 5.8, 0] },
    { i: 0, c: [-27, 5.8, 33], l: [-3.5, 4.6, 0] },
    { i: 1, c: [-16, 18, 49], l: [0, 3, 0] },
    { i: 2, c: [18, 25, 61], l: [1, 4.5, 0] },
    { i: 3, c: [-6, 37, 61], l: [0, 0, 1] },
    { i: 4, c: [-27, 18, 53], l: [3, 7, 0] },
    { i: 5, c: [13, 18, 70], l: [1, 5, 0] },
    { i: 6, c: [0, 34, 68], l: [-2.5, 3, 0] },
    { i: 7, c: [-25, 15, 84], l: [1, 15.5, 0] },
    { i: 7, c: [25, 33, 58], l: [0, 15, 0] }
  ];

  window.createWorld = function (opt) {
    var reduced = opt.reduced, small = Math.min(innerWidth, innerHeight) < 600;
    var renderer = new T.WebGLRenderer({ canvas: opt.canvas, antialias: true, powerPreference: 'high-performance' });
    var dpr = Math.min(devicePixelRatio || 1, small ? 1.6 : 1.75);
    renderer.setPixelRatio(dpr);
    renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.12;
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
    var scene = new T.Scene(); scene.fog = new T.Fog(0xffffff, 95, 300);
    var camera = new T.PerspectiveCamera(34, 1, .5, 900);
    var hemi = new T.HemisphereLight(0xffffff, 0x888888, 1); scene.add(hemi);
    var sun = new T.DirectionalLight(0xffffff, 3); sun.castShadow = true;
    sun.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
    var sc = sun.shadow.camera; sc.left = sc.bottom = -36; sc.right = sc.top = 36; sc.near = 1; sc.far = 170;
    sun.shadow.bias = -.002; sun.shadow.normalBias = .16; scene.add(sun, sun.target);

    var solid = new T.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: .82, metalness: .04, side: T.DoubleSide, shadowSide: T.BackSide });
    var glow = new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide, toneMapped: false });
    var plain = new T.MeshStandardMaterial({ flatShading: true, roughness: .75, metalness: .05 });

    var gcv = document.createElement('canvas'); gcv.width = gcv.height = 64; var gx = gcv.getContext('2d'), gr = gx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.18, 'rgba(255,255,255,.75)'); gr.addColorStop(.5, 'rgba(255,255,255,.16)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    gx.fillStyle = gr; gx.fillRect(0, 0, 64, 64); var dot = new T.CanvasTexture(gcv);
    function points(list, size, hex, op) {
      var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(list, 3));
      var p = new T.Points(g, new T.PointsMaterial({ map: dot, size: size, color: hex, transparent: true, opacity: op || 1, depthWrite: false, blending: T.AdditiveBlending, fog: false, toneMapped: false }));
      p.frustumCulled = false; return p;
    }
    function halo(hex, s, op) { var h = new T.Sprite(new T.SpriteMaterial({ map: dot, color: hex, transparent: true, opacity: op || .8, depthWrite: false, blending: T.AdditiveBlending, fog: false, toneMapped: false })); h.scale.setScalar(s); return h; }

    /* Sky */
    var skyU = { top: { value: new T.Vector3() }, mid: { value: new T.Vector3() }, hor: { value: new T.Vector3() }, g: { value: new T.Vector3() }, sd: { value: new T.Vector3() } };
    var sky = new T.Mesh(new T.SphereGeometry(600, 32, 24), new T.ShaderMaterial({
      side: T.BackSide, depthWrite: false, depthTest: false, uniforms: skyU,
      vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'varying vec3 d;uniform vec3 top,mid,hor,g,sd;void main(){vec3 n=normalize(d);float h=max(n.y,0.);vec3 c=mix(hor,mid,smoothstep(0.,.17,h));c=mix(c,top,smoothstep(.08,.5,h));float s=max(dot(n,normalize(sd)),0.);float up=smoothstep(-.01,.03,n.y);c=mix(c,g,clamp(pow(s,10.)*.34+pow(s,90.)*.4,0.,.75)*up);c=mix(c,vec3(1.,.95,.84),smoothstep(.99925,.99945,s)*up);c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/200.;gl_FragColor=vec4(c,1.);}'
    }));
    sky.renderOrder = -10; sky.frustumCulled = false; scene.add(sky);
    var R = rng(5), st = [], i, j, k;
    for (i = 0; i < 520; i++) { var a = R() * 6.283, y = .06 + R() * .9, q = Math.sqrt(1 - Math.min(y * y, .98)); st.push(Math.cos(a) * q * 560, y * 560, Math.sin(a) * q * 560); }
    var stars = points(st, 5, 0xdfe6ff, 0); stars.renderOrder = -9; scene.add(stars);

    /* Sea */
    var seaU = { t: { value: 0 } }, seaMat = new T.MeshStandardMaterial({ flatShading: true, roughness: .42, metalness: .12 });
    seaMat.onBeforeCompile = function (s) {
      s.uniforms.uT = seaU.t;
      s.vertexShader = 'uniform float uT;float hh(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*4375.85);}\n' + s.vertexShader.replace('#include <begin_vertex>',
        'vec3 transformed=position;vec2 w=(modelMatrix*vec4(position,1.)).xz;vec2 id=floor(w/4.+.5);float n1=hh(id),n2=hh(id+7.);transformed.x+=(n1-.5)*2.4;transformed.z+=(n2-.5)*2.4;transformed.y+=sin(w.x*.16+uT*.55+n1*2.)*.3+sin(w.y*.21+uT*.42+w.x*.06)*.28+(n2-.5)*.35;');
    };
    var sg = new T.PlaneGeometry(640, 640, 160, 160); sg.rotateX(-Math.PI / 2);
    var sea = new T.Mesh(sg, seaMat); sea.receiveShadow = true; sea.frustumCulled = false; scene.add(sea);

    var isles = ORIGIN.map(function (o) { var g = new T.Group(); g.position.copy(o); scene.add(g); return g; });
    var ticks = [], labels = [];
    function label(view, text, x, y, z, minor) { labels.push({ view: view, text: text, isle: isles[VIEWS[view].i], p: Array.isArray(x) || typeof x === 'object' ? x : new T.Vector3(x, y, z), minor: minor }); }

    /* Clouds */
    var clouds = new T.Group(), cm = new T.MeshStandardMaterial({ color: 0xffffff, flatShading: true, roughness: 1, transparent: true, opacity: .92 });
    var cgeo = new T.IcosahedronGeometry(1, 1), cloudN = 26, cim = new T.InstancedMesh(cgeo, cm, cloudN * 4), ci = 0;
    for (i = 0; i < cloudN; i++) {
      var cx = (R() < .5 ? -1 : 1) * (34 + R() * 80), cy = 27 + R() * 22, cz = 10 - i / cloudN * GAP * 7.6 - 30;
      for (j = 0; j < 4; j++) { var cs = 2 + R() * 3.2; _m.compose(_v.set(cx + (j - 1.5) * 3.6, cy + R() * 1.2, cz + R() * 3), _q.identity(), new T.Vector3(cs * 1.35, cs * .62, cs)); cim.setMatrixAt(ci++, _m); }
    }
    cim.frustumCulled = false; clouds.add(cim); scene.add(clouds);

    /* 1. The frigate, 1992 */
    (function () {
      var g = isles[0], ship = new T.Group(), kit = new Kit(11), lit = new Kit(3), hull = 0x93a9b2, dark = 0x6f8792, pale = 0xb9c9ce;
      var S = [[-13, 1.7, 1.35, 2.1], [-9, 2, 1.7, 2.1], [-2, 2.15, 1.85, 2.15], [4, 2, 1.6, 2.35], [8.5, 1.35, .85, 2.75], [11.5, .62, .28, 3.1], [13.8, .06, .02, 3.45]];
      function ring(s) { var wx = s[0] - (s[0] > 11 ? (s[0] - 11) * .55 : 0); return [[s[0], s[3], s[1]], [wx, .35, s[2]], [wx, -1.4, s[2] * .7], [wx, -1.4, -s[2] * .7], [wx, .35, -s[2]], [s[0], s[3], -s[1]]]; }
      for (var n = 0; n < S.length - 1; n++) { var A = ring(S[n]), B = ring(S[n + 1]);
        kit.quad(A[0], B[0], B[1], A[1], hull, .05); kit.quad(A[1], B[1], B[2], A[2], 0xa8433a, .06); kit.quad(A[3], B[3], B[4], A[4], 0xa8433a, .06); kit.quad(A[4], B[4], B[5], A[5], hull, .05); kit.quad(A[5], B[5], B[0], A[0], dark, .05); }
      var E = ring(S[0]); kit.quad(E[0], E[1], E[4], E[5], hull, .05); kit.quad(E[1], E[2], E[3], E[4], 0xa8433a);
      kit.box(5, 2.1, 3.1, pale, -5.6, 2.1, 0).box(5.2, .18, 3.3, dark, -5.6, 4.2, 0);
      kit.box(8, 1.5, 2.9, pale, 1, 2.15, 0).box(4, 1.35, 2.5, pale, 2.7, 3.6, 0).box(2.2, 1, 2.7, hull, 3.7, 4.95, 0).box(2.5, .15, 3, dark, 3.7, 5.95, 0);
      kit.box(2.5, 2.4, 1.7, hull, -1.2, 3.6, 0).box(2.7, .3, 1.9, 0x3e4c55, -1.2, 6, 0);
      kit.cyl(.32, .62, 3.6, 6, pale, 2, 4.9, 0).add(new T.IcosahedronGeometry(.85, 1), 0xe8eeee, 2, 9, 0).cyl(.05, .09, 2.8, 5, dark, 2, 9.7, 0).box(.1, .1, 2.6, dark, 2, 10.7, 0);
      kit.cyl(.22, .4, 2.4, 6, pale, -3.9, 4.3, 0).add(new T.IcosahedronGeometry(.6, 1), 0xe8eeee, -3.9, 7, 0);
      kit.cyl(.55, .75, .7, 8, pale, 8.4, 2.7, 0).cyl(.07, .09, 2.3, 6, dark, 9.6, 2.35, 0, { rz: -1.42 });
      kit.box(1.8, .25, 1.4, dark, 6.3, 2.55, 0);
      kit.box(1.5, .5, .6, 0xd98a4a, .6, 3.65, 1.65).box(1.5, .5, .6, 0xd98a4a, .6, 3.65, -1.65);
      kit.cyl(1.35, 1.35, .03, 20, 0xe6e2cf, -10.6, 2.12, 0).cyl(1.15, 1.15, .05, 20, dark, -10.6, 2.12, 0);
      kit.add(new T.IcosahedronGeometry(.7, 1), 0x3f6b7d, -10.4, 3, 0).box(2.2, .22, .22, 0x3f6b7d, -11.7, 3, 0).box(.12, .7, .2, 0x3f6b7d, -12.7, 3, 0).box(3.6, .05, .16, 0x2c3b44, -10.4, 3.78, 0, { ry: .6 }).box(3.6, .05, .16, 0x2c3b44, -10.4, 3.78, 0, { ry: 2.17 });
      for (n = 0; n < 5; n++) { lit.box(.05, .34, .36, 0xffd793, 4.82, 5.3, -1.05 + n * .52); lit.box(.3, .34, .05, 0xffd793, 2.95 + n * .4, 5.3, 1.36); }
      for (n = 0; n < 8; n++) lit.box(.2, .2, .05, 0xffcf87, -2.4 + n * .95, 2.9, 1.46);
      ship.add(kit.mesh(solid), lit.mesh(glow, false));
      var radar = new T.Mesh(new T.BoxGeometry(1.7, .4, .12), plain.clone()); radar.material.color.setHex(0xdfe7e8); radar.position.set(2, 8, 0); radar.castShadow = true; ship.add(radar);
      var h1 = halo(0xffb867, 3.2, .55); h1.position.set(4.9, 5.4, .8); ship.add(h1);
      ship.rotation.y = Math.PI + .42; g.add(ship);
      var wake = new Kit(8); for (n = 0; n < 26; n++) { var wx = 13 + n * 1.5, sp = 1.1 + n * .2; [-1, 1].forEach(function (s) { wake.box(1.1, .02, .28 + n * .01, 0xf4fbf8, wx + wake.r(), .5, s * sp + wake.r() * .4, { ry: s * -.13 }); }); }
      var wm = wake.mesh(new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .42 }), false); var wg = new T.Group(); wg.rotation.y = .42; wg.add(wm); g.add(wg);
      /* headland and lighthouse */
      var rk = new Kit(21), ll = new Kit(2); rk.land(9, 6, 2.4, 0x6f8f62, 0x77706a, { seg: 14, sand: 0x8d8278 });
      rk.cyl(.8, 1.15, 6.5, 10, 0xf3ece0, 1, 2.4, 0).cyl(.98, 1.03, 1.2, 10, 0xc6503f, 1, 5, 0).cyl(1.15, 1.15, .2, 10, 0x3e4c55, 1, 8.9, 0).add(new T.ConeGeometry(.95, 1, 10), 0xc6503f, 1, 10.7, 0).box(2.4, 1.3, 1.8, 0xf3ece0, -2.6, 2.4, .5).add(new T.ConeGeometry(1.75, 1, 4), 0xb5543f, -2.6, 4.2, .5, { ry: .785 });
      ll.cyl(.6, .6, 1.1, 8, 0xffe0a0, 1, 9.1, 0); var rock = new T.Group(); rock.add(rk.mesh(solid), ll.mesh(glow, false)); rock.position.set(30, 0, -44);
      var lh = halo(0xffd08a, 9, .8); lh.position.set(1, 9.7, 0); rock.add(lh); g.add(rock);
      /* gulls */
      var gulls = []; for (n = 0; n < 6; n++) { var gg = new T.BufferGeometry(); gg.setAttribute('position', new T.Float32BufferAttribute([0, 0, .16, 0, 0, -.16, 1, .3, 0, 0, 0, .16, 0, 0, -.16, -1, .3, 0], 3)); gg.computeVertexNormals(); var gu = new T.Mesh(gg, new T.MeshBasicMaterial({ color: 0xfffaf2, side: T.DoubleSide })); gu.userData.o = n * 1.1; gulls.push(gu); g.add(gu); }
      ticks[0] = function (t) {
        ship.position.y = Math.sin(t * .7) * .16; ship.rotation.x = Math.sin(t * .55) * .016; ship.rotation.z = Math.sin(t * .48 + 1) * .012; radar.rotation.y = t * .9; lh.material.opacity = .62 + Math.sin(t * .8) * .22;
        gulls.forEach(function (u, n) { var a = t * .16 + u.userData.o; u.position.set(Math.cos(a) * (10 + n * 1.6) + 2, 13 + n * .7 + Math.sin(t * .6 + n) * .6, Math.sin(a) * 8 - 4); u.rotation.y = -a; var p = u.geometry.attributes.position; var f = .3 + Math.sin(t * 3.2 + n) * .28; p.setY(2, f); p.setY(5, f); p.needsUpdate = true; });
      };
      label(1, 'Type 23 frigate command system', -3.6, 7.9, 1.4); label(1, 'Ship network and design baseline', 2.6, 4.2, 1.6, true);
    })();

    /* 2. Disk arrays, 1994 */
    (function () {
      var g = isles[1], kit = new Kit(31), lit = new Kit(4), n, r2, u; kit.land(17, 12, 1.6, 0x7fae6e, 0x9a7f63);
      kit.box(23, .3, 13, 0xe6ddcb, 0, 1.6, 0).box(21.6, .12, 11.6, 0xcdd6d6, 0, 1.9, 0);
      for (n = 0; n < 9; n++) kit.box(.05, .02, 11.6, 0xaab8ba, -9.6 + n * 2.4, 2.02, 0);
      var pos = []; for (n = 0; n < 5; n++) pos.push([-7.6 + n * 3.8, -3.4, 7.4 + (n % 2) * .8]); for (n = 0; n < 4; n++) pos.push([-5.7 + n * 3.8, 1.4, 5]);
      pos.forEach(function (p, pi) { var x = p[0], z = p[1], h = p[2]; kit.box(2.7, h, 2.3, 0x2d4152, x, 2.02, z).box(2.85, .22, 2.45, 0x496275, x, 2.02 + h, z).box(2.4, h - .7, .1, 0x1d2c3a, x, 2.35, z + 1.16);
        var rows = Math.floor((h - 1.1) / .62);
        for (r2 = 0; r2 < rows; r2++) for (u = 0; u < 4; u++) { var dx = x - .84 + u * .56, dy = 2.55 + r2 * .62; kit.box(.46, .46, .14, (pi + r2) % 5 === 0 ? 0xf0a35a : 0xb7c6cc, dx, dy, z + 1.2); if ((u + r2 + pi) % 3) lit.box(.09, .09, .05, (u * r2) % 4 === 1 ? 0xffc46b : 0x7dffc2, dx + .12, dy + .3, z + 1.29); } });
      for (n = 0; n < 9; n++) kit.tree(-14.5 + n * 3.5 + kit.r(), 1.6, (n % 2 ? -8.6 : 8.3) + kit.r(), 1 + kit.r() * .5, 0x3f8f62);
      kit.box(3.2, 1, 1.5, 0xd98a4a, 7.6, 2.02, 4.3).box(1.2, .9, .16, 0x2d4152, 7.6, 3.25, 4.2, { rx: -.15 }); lit.box(1, .68, .04, 0x9fe8ff, 7.6, 3.36, 4.31, { rx: -.15 });
      g.add(kit.mesh(solid), lit.mesh(glow, false));
      var drv = []; for (n = 0; n < 7; n++) { var d = new T.Mesh(new T.BoxGeometry(.46, .46, 1.5), plain.clone()); d.material.color.setHex(0xffb35c); d.castShadow = true; var p = pos[5 + n % 4]; d.userData = { z: p[1] + .5, o: n * .9 }; d.position.set(p[0] - .84 + (n * 2 % 4) * .56, 2.78 + (1 + n % 5) * .62, 0); drv.push(d); g.add(d); }
      ticks[1] = function (t) { drv.forEach(function (d) { d.position.z = d.userData.z + smooth(-.2, .8, Math.sin(t * .6 + d.userData.o)) * 1.35; }); };
      label(2, 'IBM 7135 RAIDiant Array', 0, 11.6, -3.4); label(2, 'Tested with San Jose and Austin', 5.7, 8.2, 2.6, true);
    })();

    function plane(body, tail) { var k = new Kit(9); k.add(new T.CylinderGeometry(.55, .55, 5.4, 9), body, 0, 0, 0, { rz: Math.PI / 2 }).add(new T.ConeGeometry(.55, 1.3, 9), body, 3.35, 0, 0, { rz: -Math.PI / 2 }).add(new T.ConeGeometry(.55, 2, 9), body, -3.7, .12, 0, { rz: Math.PI / 2 });
      [1, -1].forEach(function (s) { k.quad([1.1, -.1, .4 * s], [-.7, -.1, .4 * s], [-2, .15, 4.3 * s], [-1.3, .15, 4.3 * s], 0xdfe8ec, .06); k.quad([-3.2, .2, .2 * s], [-4.1, .2, .2 * s], [-4.7, .35, 1.6 * s], [-4.2, .35, 1.6 * s], 0xdfe8ec, .06); k.add(new T.CylinderGeometry(.26, .22, 1, 7), 0x5c7484, .1, -.4, 1.7 * s, { rz: Math.PI / 2 }); });
      k.quad([-2.9, .4, .04], [-4.2, .4, .04], [-4.9, 2.1, 0], [-4.2, 2.1, 0], tail, .06); return k.mesh(solid); }

    /* 3. Flight, airport and navigation systems, 1999 */
    (function () {
      var g = isles[2], kit = new Kit(41), lit = new Kit(5), n; kit.land(24, 14, 1.4, 0x86b96c, 0x93785c, { seg: 28 });
      kit.box(40, .12, 4.4, 0x55636e, 0, 1.4, 6.4).box(30, .1, 5.2, 0x7c8a92, -2, 1.4, -1.2).box(3, .1, 6, 0x7c8a92, 10, 1.41, 2.8);
      for (n = 0; n < 12; n++) kit.box(1.5, .03, .22, 0xf6f1e2, -17 + n * 3.1, 1.52, 6.4);
      for (n = 0; n < 20; n++) { lit.box(.16, .16, .16, 0xffdf9e, -19 + n * 2, 1.5, 8.8); lit.box(.16, .16, .16, 0xffdf9e, -19 + n * 2, 1.5, 4); }
      kit.box(17, 2.8, 3.6, 0xf2ebdd, -4, 1.4, -7).box(17.6, .35, 4.3, 0x2f7da0, -4, 4.2, -7); for (n = 0; n < 10; n++) lit.box(1.2, 1.3, .06, 0xbfeaf2, -11.4 + n * 1.65, 2.1, -5.17);
      kit.cyl(.75, 1.05, 8.4, 8, 0xf2ebdd, 9, 1.4, -6.6).cyl(1.9, 1.25, 1.1, 8, 0xe07a4c, 9, 9.8, -6.6).cyl(1.75, 1.75, 1.2, 8, 0x2b5f78, 9, 10.9, -6.6).cyl(2.05, 2.05, .25, 8, 0xf2ebdd, 9, 12.1, -6.6).cyl(.05, .05, 2, 4, 0x55636e, 9, 12.3, -6.6); lit.cyl(1.78, 1.78, .5, 8, 0xc9f3ff, 9, 11.25, -6.6);
      [15, 19].forEach(function (x) { kit.add(new T.CylinderGeometry(2, 2, 4.6, 10, 1, false, 0, Math.PI), 0xd8dfdf, x - .4, 1.4, -4.4, { rx: Math.PI / 2, rz: 0, ry: 0 }); });
      for (n = 0; n < 12; n++) kit.tree(-19 + n * 3.3, 1.4, -10.4 - kit.r(), 1 + kit.r() * .5, 0x4a9a5c);
      g.add(kit.mesh(solid), lit.mesh(glow, false));
      [[-10, 0x2c5f9e], [-3.4, 0xd2574a], [3.2, 0x2c5f9e]].forEach(function (c) { var p = plane(0xf6f8f8, c[1]); p.scale.setScalar(.92); p.position.set(c[0], 2.35, -1.3); p.rotation.y = -Math.PI / 2; g.add(p); });
      var fly = plane(0xffffff, 0xe07a4c); g.add(fly); var N = 60, tr = points(new Array(N * 3).fill(0), 1.5, 0xffffff, .5); g.add(tr);
      function path(a, v) { return v.set(Math.cos(a) * 22, 12.5 + Math.sin(a * 2 + .6) * 2.2, Math.sin(a) * 13 - 6); } var v1 = new T.Vector3(), v2 = new T.Vector3();
      ticks[2] = function (t) { var a = t * .2 + .8; path(a, fly.position); path(a + .02, v1); v2.copy(v1).sub(fly.position); fly.rotation.set(0, Math.atan2(-v2.z, v2.x), 0); fly.rotateX(.3); var p = tr.geometry.attributes.position; for (var n = 0; n < N; n++) { path(a - .16 - n * .012, v1); p.setXYZ(n, v1.x, v1.y, v1.z); } p.needsUpdate = true; };
      label(3, 'Airport systems', 9, 14.6, -6.6); label(3, 'Flight and navigation systems', fly.position, 0, 0, true); label(3, 'High availability and disaster recovery', -4, 6, -7, true);
    })();

    /* 4. One bank architecture, six places, 2001 */
    (function () {
      var g = isles[3], kit = new Kit(51), lit = new Kit(6), n, C = [['New York', -17, 1], ['London', -8, -10], ['India', 3, 0], ['Malaysia', 10, 8.5], ['Singapore', 0, 12], ['Hong Kong', 16, -6]], hue = [0xe0795a, 0xf2c36b, 0xe8a04e, 0x5cb8a8, 0xf4efe2, 0x5a8fc7];
      C.forEach(function (c, ci) { var x = c[1], z = c[2]; kit.land(4.1, 3.6, 1.2, ci % 2 ? 0x74b77a : 0x9cc46a, 0xa88762, { x: x, z: z, seg: 14 });
        for (n = 0; n < 6; n++) { var h = 1.3 + kit.r() * 3.2 * (n < 3 ? 1.3 : .7), bx = x - 1.8 + (n % 3) * 1.7, bz = z + (n < 3 ? -1.1 : .8); kit.box(1.15, h, 1.1, n % 2 ? hue[ci] : 0xf6eddb, bx, 1.2, bz, { ry: kit.r() * .3 }).box(1.25, .14, 1.2, 0x4e6472, bx, 1.2 + h, bz); for (var w = 0; w < Math.floor(h / .6); w++) lit.box(.6, .18, .04, 0xffedc0, bx, 1.5 + w * .6, bz + .6); }
        (ci > 2 ? kit.palm(x + 2.7, 1.2, z + 1.2, 1) : kit.tree(x + 2.7, 1.2, z + 1.2, 1, 0x3f8f62)); kit.tree(x - 2.9, 1.2, z + .6, .8, 0x3f8f62);
        label(4, c[0], x, 6.8, z); });
      g.add(kit.mesh(solid), lit.mesh(glow, false));
      var arcs = []; [[0, 1], [1, 2], [2, 5], [2, 4], [4, 3], [1, 5], [3, 5]].forEach(function (p) { var a = C[p[0]], b = C[p[1]], d = Math.hypot(a[1] - b[1], a[2] - b[2]); var cv = new T.QuadraticBezierCurve3(new T.Vector3(a[1], 4.4, a[2]), new T.Vector3((a[1] + b[1]) / 2, 5 + d * .42, (a[2] + b[2]) / 2), new T.Vector3(b[1], 4.4, b[2]));
        g.add(new T.Mesh(new T.TubeGeometry(cv, 30, .07, 5), new T.MeshBasicMaterial({ color: 0xfff3cf, transparent: true, opacity: .85 }))); var h = halo(0xffc05c, 2.3, 1), c = new T.Mesh(new T.IcosahedronGeometry(.26, 1), new T.MeshBasicMaterial({ color: 0xffb14a, toneMapped: false })); g.add(h, c); arcs.push([cv, h, c]); });
      ticks[3] = function (t) { arcs.forEach(function (a, n) { var f = (t * .14 + n * .23) % 2; f = f > 1 ? 2 - f : f; a[0].getPoint(f, a[1].position); a[2].position.copy(a[1].position); }); };
    })();

    /* 5. Four trading floors, 2004 */
    (function () {
      var g = isles[4], kit = new Kit(61), lit = new Kit(7), n, f, r2; kit.land(20, 13, 1.5, 0x8fb06a, 0x8b7260);
      kit.box(21, .3, 13, 0xd9cdb8, 0, 1.5, 0);
      for (f = 0; f < 5; f++) kit.box(17, .4, 9.6, f === 4 ? 0x44566b : 0xefe4d0, 0, 1.8 + f * 3.3, -.6);
      [-8.2, 8.2].forEach(function (x) { [-5, 3.8].forEach(function (z) { kit.box(.5, 13.4, .5, 0x44566b, x, 1.8, z); }); }); kit.box(16.6, 13.2, .2, 0x5a7594, 0, 1.8, -5.2);
      kit.box(5, 1.2, 3, 0x5a7594, -3, 15.4, -1).cyl(.08, .08, 3.4, 5, 0x44566b, 4, 15.4, -1).cyl(1, .3, .5, 8, 0xefe4d0, 6, 15.8, -2, { rz: .5 });
      var scr = [0xffc56e, 0x7fe3e0, 0x8fc4ff, 0xff9d7a];
      for (f = 0; f < 4; f++) for (r2 = 0; r2 < 3; r2++) for (n = 0; n < 9; n++) { var x = -6.8 + n * 1.7, y = 2.2 + f * 3.3, z = -3.6 + r2 * 2.7; kit.box(1.35, .75, .7, r2 % 2 ? 0xa9784f : 0xb98557, x, y, z); kit.box(.3, .55, .3, 0x2f4a63, x, y + .35, z + .85).add(new T.IcosahedronGeometry(.17, 0), 0xd9a27c, x, y + 1.06, z + .85); for (var m = 0; m < 2; m++) { kit.box(.55, .5, .06, 0x24343f, x - .31 + m * .62, y + .8, z - .06); lit.box(.47, .41, .03, scr[(n + r2 * 2 + f + m) % 4], x - .31 + m * .62, y + .845, z - .012); } }
      for (f = 0; f < 4; f++) for (n = 0; n < 14; n++) lit.box(.8, .5, .04, scr[(n * 3 + f) % 4], -7.2 + n * 1.11, 4 + f * 3.3, -5.06);
      for (n = 0; n < 10; n++) kit.tree(-17 + n * 3.8, 1.5, n % 2 ? 9 : -9.6, 1 + kit.r() * .5, 0x5a9455);
      /* the recovery site */
      kit.land(5.5, 4.6, 1.3, 0x8fb06a, 0x8b7260, { x: 27, z: -9, seg: 14 }); kit.box(6, 6.4, 4.4, 0xefe4d0, 27, 1.3, -9).box(6.3, .35, 4.7, 0x44566b, 27, 7.7, -9); for (f = 0; f < 3; f++) for (n = 0; n < 5; n++) lit.box(.75, .9, .05, 0xffd793, 24.9 + n * 1.05, 2.3 + f * 1.9, -6.77);
      g.add(kit.mesh(solid), lit.mesh(glow, false)); var hz = halo(0xffa24d, 24, .26); hz.position.set(0, 8, 5); g.add(hz);
      var cv = new T.QuadraticBezierCurve3(new T.Vector3(6, 16, -2), new T.Vector3(18, 21, -5), new T.Vector3(27, 8.2, -9)); g.add(new T.Mesh(new T.TubeGeometry(cv, 30, .08, 5), new T.MeshBasicMaterial({ color: 0xffe7bd }))); var hs = [0, 1, 2].map(function () { var h = halo(0xffd07a, 2.4, 1); g.add(h); return h; });
      ticks[4] = function (t) { hs.forEach(function (h, n) { cv.getPoint((t * .16 + n / 3) % 1, h.position); }); };
      label(5, 'Four London trading floors', -2, 18.4, 0); label(5, 'Disaster recovery site', 27, 9.8, -9, true);
    })();

    /* 6. Payments and fraud, 2009 */
    (function () {
      var g = isles[5], kit = new Kit(71), lit = new Kit(8), n; 
      [[-19, 0x6a9a6c], [19, 0x6a9a6c]].forEach(function (s) { kit.land(9, 8, 2, s[1], 0x86697a, { x: s[0], seg: 18 }); var x = s[0]; kit.box(9.5, .5, 7, 0xf0dcc6, x, 2, 0).box(8.7, .5, 6.2, 0xf0dcc6, x, 2.5, 0).box(7.4, 4.6, 4.4, 0xe8c7ae, x, 3, -.4); for (n = 0; n < 6; n++) kit.cyl(.3, .36, 4.6, 8, 0xfaead8, x - 3.6 + n * 1.44, 3, 2.3); kit.box(8.7, .7, 6, 0xf0dcc6, x, 7.6, 0);
        kit.tri([x - 4.4, 8.3, 3], [x + 4.4, 8.3, 3], [x, 10.6, 3], 0xf6e2cc); kit.tri([x - 4.4, 8.3, -3], [x + 4.4, 8.3, -3], [x, 10.6, -3], 0xf6e2cc); kit.quad([x - 4.4, 8.3, 3], [x, 10.6, 3], [x, 10.6, -3], [x - 4.4, 8.3, -3], 0x5d4a7c); kit.quad([x + 4.4, 8.3, 3], [x, 10.6, 3], [x, 10.6, -3], [x + 4.4, 8.3, -3], 0x5d4a7c);
        for (n = 0; n < 4; n++) lit.box(.8, 2.4, .05, 0xffd38a, x - 2.9 + n * 1.93, 3.6, 1.84); kit.tree(x - 6.6, 2, 3.4, 1.1, 0x3d7a62); kit.tree(x + 6.4, 2, 3.6, 1.2, 0x3d7a62); });
      function by(x) { return 3.2 + 3.2 * (1 - x * x / 170); }
      for (n = -13; n < 13; n++) { kit.quad([n, by(n), 1.7], [n + 1, by(n + 1), 1.7], [n + 1, by(n + 1), -1.7], [n, by(n), -1.7], 0xd9a58c, .06); [1.7, -1.7].forEach(function (z) { kit.quad([n, by(n), z], [n + 1, by(n + 1), z], [n + 1, by(n + 1) - .8, z], [n, by(n) - .8, z], 0xb67f78, .06); kit.quad([n, by(n) + .5, z], [n + 1, by(n + 1) + .5, z], [n + 1, by(n + 1) + .38, z], [n, by(n) + .38, z], 0xfaead8); }); }
      [-8, 0, 8].forEach(function (x) { kit.box(1.5, by(x) + 1, 3, 0xb67f78, x, -1.4, 0); });
      [-1, 1].forEach(function (s) { kit.box(.7, 6.2, .7, 0x4d3f73, 0, by(0) - .2, s * 2.1); }); kit.box(1, .8, 5.4, 0x4d3f73, 0, by(0) + 5.9, 0); lit.box(.1, 4.9, 3.3, 0xffcf7a, 0, by(0) + .2, 0);
      var gate = lit; g.add(kit.mesh(solid)); var lm = gate.mesh(glow, false); g.add(lm);
      var N = 56, im = new T.InstancedMesh(new T.CylinderGeometry(.4, .4, .16, 10), new T.MeshStandardMaterial({ color: 0xffffff, emissive: 0x8a4a10, roughness: .35, metalness: .35, flatShading: true }), N); im.castShadow = true; for (n = 0; n < N; n++) im.setColorAt(n, new T.Color(n % 14 === 5 ? 0xff4a4a : 0xffc24f)); im.frustumCulled = false; g.add(im);
      var hg = halo(0xffb04a, 11, .5); hg.position.set(0, by(0) + 2.6, 0); g.add(hg);
      ticks[5] = function (t) { for (var n = 0; n < N; n++) { var f = (n / N + t * .035) % 1, x = -14 + f * 28, z = ((n * 7) % 5 - 2) * .5, y = by(clamp(x, -13, 13)) + .75 + Math.sin(t * 1.4 + n) * .1; if (n % 14 === 5 && x > 0) { z += x * .85; y += Math.sin(Math.min(1, x / 9) * 3.1) * 2.6 - x * x * .055; } _e.set(Math.PI / 2, 0, t * .7 + n); _q.setFromEuler(_e); var s = smooth(0, .05, f) * (1 - smooth(.95, 1, f)); _m.compose(_v.set(x, y, z), _q, new T.Vector3(s, s, s)); im.setMatrixAt(n, _m); } im.instanceMatrix.needsUpdate = true; };
      label(6, 'SWIFT payments, around £50M a day', -11, 10.8, 0); label(6, 'Falcon fraud screening', 1.5, 14.4, 0);
    })();

    /* 7. The separation, 2011 to 2015: exactly 300 blocks on the Direct Line side */
    (function () {
      var g = isles[6], A = new T.Group(), B = new T.Group(), ka = new Kit(81), kb = new Kit(82), la = new Kit(9), n; g.add(A, B);
      ka.land(17, 13, 2, 0x5f6fb0, 0x55487c, { clip: -1, seg: 30, sand: 0xc9a7a0 }); kb.land(17, 13, 2, 0xe08a72, 0x8a4a68, { clip: 1, seg: 30, sand: 0xc9a7a0 });
      for (var x = 0; x < 5; x++) for (var z = 0; z < 7; z++) { if (x === 4 && (z === 0 || z === 6)) continue; var h = 2 + ka.r() * 6.2, X = -1.9 - x * 2.7, Z = -8 + z * 2.65; ka.box(1.9, h, 1.8, [0x8c9be0, 0x7484cf, 0xb3bff0][(x + z) % 3], X, 2, Z).box(2, .16, 1.9, 0x3a3f78, X, 2 + h, Z); for (n = 0; n < Math.floor(h / .8); n++) la.box(1.2, .2, .04, 0xffe0b0, X, 2.4 + n * .8, Z + .92); }
      A.add(ka.mesh(solid), la.mesh(glow, false)); B.add(kb.mesh(solid));
      var im = new T.InstancedMesh(new T.BoxGeometry(.5, 1, .5), plain.clone(), 300), rr = rng(33), tops = [], cols = [0xffb36b, 0xff8a66, 0xffd9a0, 0xf4eadb]; im.castShadow = im.receiveShadow = true; n = 0;
      for (var c = 0; c < 15 && n < 300; c++) for (var r2 = 0; r2 < 26 && n < 300; r2++) { var px = 1 + c * .87, pz = -9.6 + r2 * .77; if ((px / 15.6) * (px / 15.6) + (pz / 11.6) * (pz / 11.6) > 1) continue; var hh = .6 + rr() * rr() * 4; _m.compose(_v.set(px, 2 + hh / 2, pz), _q.identity(), new T.Vector3(1, hh, 1)); im.setMatrixAt(n, _m); im.setColorAt(n, new T.Color(cols[Math.floor(rr() * 4)])); tops.push([px, 2 + hh, pz]); n++; }
      im.count = n; im.frustumCulled = false; B.add(im); window.__blocks = n;
      var L = 130, S = 8, pos = new Float32Array(L * S * 6), lg = new T.BufferGeometry(); lg.setAttribute('position', new T.BufferAttribute(pos, 3)); var lm = new T.LineBasicMaterial({ color: 0xffe2b0, transparent: true, opacity: .9, toneMapped: false }), ln = new T.LineSegments(lg, lm); ln.frustumCulled = false; g.add(ln);
      var ends = []; for (n = 0; n < L; n++) { var b = tops[Math.floor(rr() * tops.length)]; ends.push([-1.9 - Math.floor(rr() * 5) * 2.7, 3.5 + rr() * 5, -7 + rr() * 14, b[0], b[1], b[2], 1 + rr() * 2.6]); }
      ticks[6] = function (t, l) { var s = smooth(.36, .66, l), d = 1.2 + s * 7; A.position.x = -d + 1.2; B.position.x = d - 1.2; var q = 0; for (var n = 0; n < L; n++) { var e = ends[n], ax = e[0] + A.position.x, bx = e[3] + B.position.x, cut = clamp((s * 1.5 - n / L), 0, 1), px, py, pz; for (var j = 0; j <= S; j++) { var f = j / S, ff = f < .5 ? Math.min(f, .5 - cut * .5) : Math.max(f, .5 + cut * .5), xx = lerp(ax, bx, ff), yy = lerp(e[1], e[4], ff) + Math.sin(ff * Math.PI) * (e[6] + s), zz = lerp(e[2], e[5], ff); if (j && !(cut > 0 && j === S / 2 + 1)) { pos[q++] = px; pos[q++] = py; pos[q++] = pz; pos[q++] = xx; pos[q++] = yy; pos[q++] = zz; } else if (j) { for (var z0 = 0; z0 < 2; z0++) { pos[q++] = xx; pos[q++] = yy; pos[q++] = zz; } } px = xx; py = yy; pz = zz; } } lg.attributes.position.needsUpdate = true; lm.opacity = .85 - s * .25; };
      var la1 = new T.Vector3(), la2 = new T.Vector3(); label(7, 'RBS', la1); label(7, 'Direct Line Group', la2); var old = ticks[6]; ticks[6] = function (t, l) { old(t, l); la1.set(A.position.x - 7.5, 12, 0); la2.set(B.position.x + 7, 8.4, 0); };
    })();

    /* 8 and 9. Dubai: 80 towers, 220 shop lights, then the agents */
    (function () {
      var g = isles[7], kit = new Kit(91), lit = new Kit(10), n, r = rng(92); kit.land(28, 18, 1.4, 0xb89a86, 0x6a5478, { seg: 34, sand: 0xd8b594 });
      kit.box(44, .08, 1.6, 0x3b3a66, 0, 1.4, 7.6).box(1.6, .08, 26, 0x3b3a66, -8.5, 1.4, 0).box(1.6, .08, 26, 0x3b3a66, 8.5, 1.4, 0);
      var y = 1.4, rad = 2.5; for (n = 0; n < 9; n++) { var h = 5.4 - n * .38; kit.cyl(rad * .92, rad, h, 6, n % 2 ? 0x9aa6d8 : 0xb4bde6, 0, y, -2, { ry: n * .35 }); for (var w = 0; w < h / .7 - 1; w++) lit.cyl(rad * .985, rad * .985, .1, 6, 0xffcf8a, 0, y + .5 + w * .7, -2, { ry: n * .35 }); y += h; rad *= .77; } kit.cyl(.03, .16, 6, 5, 0xd6dcf5, 0, y, -2); var topY = y + 6;
      var made = 1, tw = [], tries = 0; while (made < 80 && tries++ < 4000) { var a = r() * 6.283, q = Math.sqrt(r()), x = Math.cos(a) * q * 24.5, z = Math.sin(a) * q * 15; if (Math.hypot(x, z + 2) < 4.4 || Math.abs(z - 7.6) < 1.9 || Math.abs(Math.abs(x) - 8.5) < 1.9) continue; if (tw.some(function (o) { return Math.abs(o[0] - x) < 2 && Math.abs(o[1] - z) < 2; })) continue;
        var H = 2.4 + Math.pow(r(), 1.6) * 12 * (1 - q * .45) * (z > 8 ? .4 : 1), W = 1.15 + r() * .6; tw.push([x, z, H, W]); kit.box(W, H, W, [0x7f86c4, 0x6a70b2, 0xa49ac8, 0x8f7fb5, 0xc4a5b8][made % 5], x, 1.4, z); if (made % 4 === 0) kit.add(new T.ConeGeometry(W * .7, 1.7, 4), 0xd0b0c4, x, 1.4 + H + .85, z, { ry: .785 }); else kit.box(W * .6, .5, W * .6, 0x565a98, x, 1.4 + H, z);
        for (var wy = .7; wy < H - .4; wy += .62) for (var c = -1; c < 2; c++) { if (r() < .62) lit.box(W * .2, .27, .04, r() < .8 ? 0xffcf8a : 0xa6dcff, x + c * W * .3, 1.4 + wy, z + W / 2 + .02); if (r() < .4) lit.box(.04, .27, W * .2, 0xffc27a, x + W / 2 + .02, 1.4 + wy, z + c * W * .3); if (r() < .3) lit.box(.04, .27, W * .2, 0xffc27a, x - W / 2 - .02, 1.4 + wy, z + c * W * .3); } made++; }
      window.__towers = made;
      for (n = 0; n < 26; n++) kit.palm(-23 + n * 1.85, 1.4, 9.6 + r() * .8, .75 + r() * .3);
      /* the sail, on its own islet */
      kit.land(4, 3.2, 1, 0xd8b594, 0x6a5478, { x: 31, z: 12, seg: 12 }); for (n = 0; n < 10; n++) { var y0 = 1 + n * 1.1, y1 = y0 + 1.1, f0 = Math.sqrt(1 - n / 10) * 3, f1 = Math.sqrt(1 - (n + 1) / 10) * 3; kit.quad([29.4, y0, 13], [29.4 + f0, y0, 12], [29.4 + f1, y1, 12], [29.4, y1, 13], 0xeee6f2, .05); kit.quad([29.4, y0, 11], [29.4 + f0, y0, 12], [29.4 + f1, y1, 12], [29.4, y1, 11], 0xcbbfe0, .05); if (n < 9) lit.quad([29.6, y0 + .4, 13.02], [29.4 + f0 * .8, y0 + .4, 12.3], [29.4 + f0 * .8, y0 + .55, 12.3], [29.6, y0 + .55, 13.02], 0xffd9a0); } kit.cyl(.05, .1, 13.6, 5, 0xeee6f2, 29.3, 1, 12);
      g.add(kit.mesh(solid), lit.mesh(glow, false));
      var sp = []; for (n = 0; n < 220; n++) { if (n < 90) sp.push(-22 + n * .494, 2, 6.55 + (n % 2) * 2.1); else if (n < 150) sp.push((n % 2 ? -8.5 : 8.5) + ((n >> 1) % 2 ? 1.05 : -1.05), 2, -11 + (n - 90) * .29); else { var an = (n - 150) / 70 * 6.283; sp.push(Math.cos(an) * 25.6, 1.8, Math.sin(an) * 16.2); } }
      g.add(points(sp, 1.75, 0xffb04e, .95)); var hb = halo(0xff9a5c, 46, .24); hb.position.set(0, 7, -4); g.add(hb); var tip = halo(0xffd8a8, 3.4, .9); tip.position.set(0, topY, -2); g.add(tip);
      /* agents */
      var ag = new T.Group(); g.add(ag); var jobs = [['HR shared services', 0xffb454, 15, 11, 14, 0], ['Document verification', 0x7fe3e0, 12, 9, 19, 1.7], ['Automotive pricing', 0xff8f70, 17, 12, 10.5, 3.3], ['Logistics', 0xb9a4ff, 13, 14, 23.5, 4.8]], TN = 70;
      jobs.forEach(function (o) { o.p = new T.Vector3(); o.core = new T.Mesh(new T.IcosahedronGeometry(.55, 1), new T.MeshBasicMaterial({ color: o[1], toneMapped: false })); o.h = halo(o[1], 6, .85); o.tr = points(new Array(TN * 3).fill(0), 1.35, o[1], .5); var lg = new T.BufferGeometry(); lg.setAttribute('position', new T.Float32BufferAttribute([0, 0, 0, 0, 0, 0], 3)); o.ln = new T.Line(lg, new T.LineBasicMaterial({ color: o[1], transparent: true, opacity: .55 })); o.ln.frustumCulled = false; ag.add(o.core, o.h, o.tr, o.ln); label(9, o[0], o.p); });
      function orb(o, a, v) { return v.set(Math.cos(a) * o[2], o[4] + Math.sin(a * 2) * 1.6, Math.sin(a) * o[3] - 2); }
      var ring = new T.Group(); for (n = 0; n < 18; n++) { var ra = n / 18 * 6.283, m = new T.Mesh(new T.OctahedronGeometry(.36), new T.MeshBasicMaterial({ color: 0xfff0cf, toneMapped: false })), hh = halo(0xffc98a, 1.9, .7); m.position.set(Math.cos(ra) * 5.2, 0, Math.sin(ra) * 5.2); hh.position.copy(m.position); ring.add(m, hh); } ring.position.set(0, 27.5, -2); ag.add(ring); label(9, '18 AI components, each rated 0 to 5', 0, 30.2, -2, true);
      var v = new T.Vector3();
      ticks[7] = function (t, l, u) { var on = smooth(8.2, 8.8, u); ag.visible = on > .01; ag.scale.setScalar(.6 + .4 * on); ring.rotation.y = t * .1; jobs.forEach(function (o, n) { var a = o[5] + t * .13; orb(o, a, o.p); o.core.position.copy(o.p); o.h.position.copy(o.p); var p = o.tr.geometry.attributes.position; for (var j = 0; j < TN; j++) { orb(o, a - j * .011, v); p.setXYZ(j, v.x, v.y, v.z); } p.needsUpdate = true; var best = null, bd = 1e9; tw.forEach(function (w) { var d = Math.hypot(w[0] - o.p.x, w[1] - o.p.z); if (d < bd) { bd = d; best = w; } }); var q = o.ln.geometry.attributes.position; q.setXYZ(0, o.p.x, o.p.y, o.p.z); q.setXYZ(1, best[0], 1.4 + best[2], best[1]); q.needsUpdate = true; }); };
      label(8, '80 towers for 80+ brands', 0, topY + 1.4, -2); label(8, '220 lights for 220 stores', 13, 3.2, 9, true);
    })();

    /* Camera and mood along the flight */
    var W = 1, H = 1, portrait = false, camP = new T.Vector3(), camL = new T.Vector3(), a1 = new T.Vector3(), a2 = new T.Vector3(), b1 = new T.Vector3(), b2 = new T.Vector3(), col = new T.Color(), mouse = { x: 0, y: 0, sx: 0, sy: 0 };
    function resize() {
      var el = opt.canvas; W = el.clientWidth || innerWidth; H = el.clientHeight || innerHeight; portrait = W / H < .85;
      renderer.setSize(W, H, false); camera.aspect = W / H; camera.fov = portrait ? 44 : W / H < 1.25 ? 40 : 34;
      if (portrait) camera.setViewOffset(W, H, 0, H * .225, W, H); else camera.setViewOffset(W, H, -W * .19, H * .015, W, H);
      camera.updateProjectionMatrix();
    }
    function key(n, p, l) { var v = VIEWS[n], o = ORIGIN[v.i], k = portrait ? clamp(.86 / (W / H) * .8, 1.15, 1.6) : 1; l.set(v.l[0], v.l[1], v.l[2]); p.set(v.c[0], v.c[1], v.c[2]).sub(l).multiplyScalar(k).add(l).add(o); l.add(o); }
    function render(u, local, t, dt) {
      var n = Math.min(VIEWS.length - 2, Math.floor(u)), f = u - n, e = f < .5 ? 4 * f * f * f : 1 - Math.pow(-2 * f + 2, 3) / 2, x;
      key(n, a1, a2); key(n + 1, b1, b2); var far = VIEWS[n].i !== VIEWS[n + 1].i, arc = Math.sin(e * Math.PI);
      camP.lerpVectors(a1, b1, e); camL.lerpVectors(a2, b2, smooth(0, .72, f)); if (far) { camP.y += arc * 13; camL.y += arc * 5; }
      mouse.sx += (mouse.x - mouse.sx) * (1 - Math.exp(-dt * 2)); mouse.sy += (mouse.y - mouse.sy) * (1 - Math.exp(-dt * 2));
      camera.position.copy(camP); camera.position.x += mouse.sx * 2.4 + (reduced ? 0 : Math.sin(t * .13) * .9); camera.position.y += -mouse.sy * 1.3; camera.position.y = Math.max(2.5, camera.position.y); camera.lookAt(camL);
      var A = MOODS[n], B = MOODS[n + 1]; function mixv(k, out) { out.set(lerp(A[k][0], B[k][0], e), lerp(A[k][1], B[k][1], e), lerp(A[k][2], B[k][2], e)); }
      mixv('top', skyU.top.value); mixv('mid', skyU.mid.value); mixv('hor', skyU.hor.value); mixv('g', skyU.g.value); mixv('sd', skyU.sd.value);
      x = skyU.hor.value; scene.fog.color.setRGB(x.x, x.y, x.z, T.SRGBColorSpace); cm.color.setRGB(lerp(1, x.x, .35), lerp(1, x.y, .35), lerp(1, x.z, .35)); cm.opacity = lerp(.92, .35, smooth(7, 9, u));
      seaMat.color.lerpColors(A.sea, B.sea, e); sun.color.lerpColors(A.sun, B.sun, e); sun.intensity = lerp(A.si, B.si, e); hemi.color.lerpColors(A.hs, B.hs, e); hemi.groundColor.lerpColors(A.hg, B.hg, e); hemi.intensity = lerp(A.hi, B.hi, e);
      stars.material.opacity = lerp(A.st, B.st, e); stars.visible = stars.material.opacity > .02; sky.position.copy(camera.position); stars.position.copy(camera.position);
      mixv('ld', a1); a1.normalize().multiplyScalar(85); b1.set(camL.x, 0, camL.z); sun.target.position.copy(b1); sun.position.copy(b1).add(a1);
      sea.position.set(Math.round(camera.position.x / 4) * 4, 0, Math.round((camera.position.z - 150) / 4) * 4); seaU.t.value = t; clouds.position.x = Math.sin(t * .02) * 5;
      isles.forEach(function (g, q) { var dz = Math.abs(ORIGIN[q].z - camL.z); g.visible = dz < 290; if (dz < 150) ticks[q](t, q === 6 ? local(7) : .5, u); });
      renderer.render(scene, camera);
    }
    /* Upload every island once at the start, so nothing stutters mid-flight. */
    function warm() {
      var off = []; scene.traverse(function (o) { if (o.frustumCulled) { o.frustumCulled = false; off.push(o); } if (o.isGroup) o.visible = true; });
      renderer.setRenderTarget(warmT); renderer.render(scene, camera); renderer.setRenderTarget(null); warmT.dispose();
      off.forEach(function (o) { o.frustumCulled = true; });
    }
    var warmT = new T.WebGLRenderTarget(64, 64);
    var v3 = new T.Vector3();
    function project(l) { v3.copy(l.p); l.isle.localToWorld(v3).project(camera); return { x: (v3.x + 1) / 2 * W, y: (1 - v3.y) / 2 * H, on: v3.z < 1 }; }
    resize(); warm();
    return { render: render, resize: resize, labels: labels, project: project, mouse: mouse, info: function () { return renderer.info.render; }, lower: function () { if (dpr > 1) { dpr = Math.max(1, dpr - .35); renderer.setPixelRatio(dpr); resize(); return true; } return false; } };
  };
})();
