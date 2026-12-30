/* The living map: eight glass layers, 57 small models and 63 links with moving data. Three.js r160, all geometry generated here. */
(function () {
  'use strict';
  var T = window.THREE; if (!T) return;
  var HEX0 = [0x6c86ff, 0x46b4ff, 0x4fd6c2, 0xb39bff, 0xff7fa8, 0xff9a6b, 0xffb454, 0xfff1d8], CSS0 = ['#8fa4ff', '#6cc4ff', '#5cdcc9', '#b9a4ff', '#ff94b6', '#ffa57c', '#ffb454', '#fff1d8'];
  var NAMES0 = ['Network and security', 'Cloud and storage', 'Data', 'Connections', 'Applications', 'Channels', 'Business', 'Change projects'];
  var PW = 42, PD = 17.5, SC = 1.34;
  function clamp(x, a, b) { return Math.min(b, Math.max(a, x)); }
  function sm(a, b, x) { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function hash(n) { var s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); }

  /* ---- a small kit: many shapes, one mesh ---- */
  var _c = new T.Color(), _m = new T.Matrix4(), _q = new T.Quaternion(), _e = new T.Euler(), _p = new T.Vector3(), _s = new T.Vector3(1, 1, 1);
  function Kit() { this.p = []; this.c = []; this.n = []; }
  Kit.prototype.add = function (g, hex, x, y, z, glow, r) {
    if (g.index) g = g.toNonIndexed(); r = r || [0, 0, 0]; _q.setFromEuler(_e.set(r[0], r[1], r[2])); g.applyMatrix4(_m.compose(_p.set(x, y, z), _q, _s)); g.computeVertexNormals();
    var a = g.attributes.position.array, n = g.attributes.normal.array, i, k = glow || 1; _c.setHex(hex);
    for (i = 0; i < a.length; i++) { this.p.push(a[i]); this.n.push(n[i]); } for (i = 0; i < a.length / 3; i++) this.c.push(_c.r * k, _c.g * k, _c.b * k); g.dispose(); return this;
  };
  Kit.prototype.box = function (w, h, d, hex, x, y, z, glow, r) { return this.add(new T.BoxGeometry(w, h, d), hex, x || 0, (y || 0) + h / 2, z || 0, glow, r); };
  Kit.prototype.cyl = function (a, b, h, n, hex, x, y, z, glow, r) { return this.add(new T.CylinderGeometry(a, b, h, n), hex, x || 0, (y || 0) + h / 2, z || 0, glow, r); };
  Kit.prototype.ball = function (r, hex, x, y, z, glow, d) { return this.add(new T.IcosahedronGeometry(r, d === undefined ? 2 : d), hex, x || 0, y, z || 0, glow); };
  Kit.prototype.tor = function (r, t, hex, x, y, z, glow, rot) { return this.add(new T.TorusGeometry(r, t, 8, 28), hex, x || 0, y, z || 0, glow, rot); };
  Kit.prototype.geo = function () { var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(this.n, 3)); g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3)); return g; };
  var CR = 0xfdf0dc, SH = 0xc9b8d8, DK = 0x2c2a6b, DD = 0x1b1d52, AM = 0xffb454, CO = 0xff7f6b, TE = 0x4fd6c2, BL = 0x6c86ff, PI = Math.PI;
  function windows(k, w, h, d, rows, cols, y0, hex, sd) { for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) { var on = hash(r * 7 + c * 13 + sd) > .3; k.box(w / cols * .55, h / rows * .5, .04, on ? hex : 0x4a4590, (c - (cols - 1) / 2) * w / cols, y0 + r * h / rows + h / rows * .22, d / 2 + .02, on ? 1.9 : 1); } }
  var MODEL = {
    globe: function (k) { k.cyl(.9, 1.1, .3, 20, DK).ball(1, 0x3b5fd6, 0, 1.55, 0, 1.1, 1).tor(1.35, .05, TE, 0, 1.55, 0, 2.2, [PI / 2.4, .3, 0]).tor(1.35, .05, AM, 0, 1.55, 0, 2, [PI / 1.7, -.4, 0]); },
    mast: function (k) { k.cyl(1, 1.1, .3, 6, DK).cyl(.1, .3, 3, 6, CR, 0, .3).ball(.2, CO, 0, 3.5, 0, 2.6, 1); [.7, 1.4, 2.1].forEach(function (y, i) { k.box(1.5 - i * .35, .09, .09, SH, 0, .6 + y); }); k.tor(.55, .05, TE, 0, 3, 0, 2, [PI / 2, 0, 0]).tor(.95, .04, TE, 0, 3, 0, 1.6, [PI / 2, 0, 0]); },
    bridge: function (k) { k.box(3.2, .16, .8, CR, 0, 1).box(.26, 2.5, .9, DK, -1).box(.26, 2.5, .9, DK, 1); for (var i = -4; i < 5; i++) k.box(.05, .8 - Math.cos(i / 4 * PI) * .35, .05, SH, i * .37, 1.1); k.box(3.2, .08, .16, TE, 0, 1.17, 0, 2.2); },
    cells: function (k) { [[0, 0], [.95, .55], [-.95, .55], [.95, -.55], [-.95, -.55], [0, 1.1], [0, -1.1]].forEach(function (p, i) { var h = .5 + hash(i) * .9; k.cyl(.5, .5, h, 6, i ? DK : 0x4a4bb8, p[0], 0, p[1]).cyl(.36, .36, .07, 6, i % 2 ? TE : BL, p[0], h, p[1], 2); }); },
    key: function (k) { k.cyl(1, 1.1, .3, 20, DK).tor(.55, .16, AM, 0, 2.5, 0, 1.3).box(.26, 1.6, .22, AM, 0, .45, 0, 1.2).box(.5, .2, .2, AM, .3, .6, 0, 1.2).box(.4, .2, .2, AM, .25, 1, 0, 1.2); },
    shield: function (k) { k.cyl(1, 1.1, .3, 20, DK); var s = new T.Shape(); s.moveTo(-.95, 1); s.lineTo(0, 1.25); s.lineTo(.95, 1); s.quadraticCurveTo(.95, -.5, 0, -1.2); s.quadraticCurveTo(-.95, -.5, -.95, 1); k.add(new T.ExtrudeGeometry(s, { depth: .24, bevelEnabled: false, curveSegments: 8 }), 0xb39bff, 0, 1.75, -.12, 1.1); k.ball(.32, CR, 0, 1.85, .16, 2.4, 1); },
    vault: function (k) { k.box(2.2, 2, 1.7, 0x3b3f94).box(1.9, 1.7, .1, SH, 0, .15, .86).tor(.5, .09, AM, 0, 1, .98, 1.7).box(.9, .1, .1, AM, 0, .95, 1, 1.6).box(.1, .9, .1, AM, 0, .55, 1, 1.6); },
    lock: function (k) { k.cyl(1, 1.1, .3, 20, DK).box(1.5, 1.2, .7, CR, 0, .4).tor(.48, .12, SH, 0, 1.65, 0, 1).cyl(.16, .16, .1, 12, CO, 0, 1, .36, 1.8, [PI / 2, 0, 0]); },
    rack: function (k) { [-.85, 0, .85].forEach(function (x, i) { k.box(.72, 2.3, 1.2, DD, x); for (var r = 0; r < 6; r++) k.box(.52, .1, .04, hash(r + i * 9) > .35 ? TE : AM, x, .25 + r * .34, .61, 2.2); }); k.box(2.7, .12, 1.4, 0x4a4bb8, 0, 2.3); },
    gpu: function (k) { [-.6, .6].forEach(function (x, i) { k.box(1.05, 2.6 - i * .5, 1.3, DD, x); for (var r = 0; r < 5 - i; r++) k.box(.8, .24, .04, r % 2 ? 0xff7fa8 : 0xb39bff, x, .22 + r * .47, .66, 2.2); }); k.cyl(.35, .35, .1, 16, AM, -.6, 2.6, 0, 2); },
    stream: function (k) { for (var i = 0; i < 3; i++) { k.cyl(.26, .26, 3, 12, [TE, BL, 0xb39bff][i], 0, .35 + i * .62 - 1.5 + .3, (i - 1) * .5, 1.25, [0, 0, PI / 2]); } k.box(.25, 2.3, 1.8, DK, -1.35).box(.25, 2.3, 1.8, DK, 1.35); },
    edge: function (k) { k.box(1.9, .8, 1.3, 0x3b3f94).box(1.5, .1, .05, TE, 0, .35, .67, 2.2).cyl(.05, .05, 1.2, 6, CR, -.7, .8).cyl(.05, .05, 1.2, 6, CR, .7, .8).ball(.13, CO, -.7, 2.05, 0, 2.4, 1).ball(.13, CO, .7, 2.05, 0, 2.4, 1); },
    drum: function (k) { for (var i = 0; i < 3; i++) k.cyl(1.05, 1.05, .58, 28, i % 2 ? 0x4a4bb8 : 0x3b3f94, 0, i * .74).cyl(1.07, 1.07, .08, 28, 0x46b4ff, 0, i * .74 + .56, 0, 2); },
    lake: function (k) { k.cyl(1.6, 1.4, .5, 26, 0xe6c9a0).cyl(1.38, 1.38, .08, 26, 0x2f8fe0, 0, .48, 0, 1.5).tor(.6, .04, CR, .2, .6, .1, 1.6, [PI / 2, 0, 0]).tor(1, .04, CR, .1, .6, .1, 1.3, [PI / 2, 0, 0]).cyl(.08, .08, 1.5, 8, TE, .2, .5, .1, 2); },
    crystal: function (k) { k.cyl(1, 1.15, .3, 6, DK); [[0, 0, 1.15], [.6, .3, .6], [-.55, .35, .7], [.1, -.6, .55]].forEach(function (p, i) { k.add(new T.OctahedronGeometry(p[2] * .72).scale(.72, 1.5, .72), [0xb39bff, 0xff7fa8, TE, AM][i], p[0], .3 + p[2], p[1], 1.5); }); },
    disc: function (k) { k.cyl(1.25, 1.35, .26, 30, DK); for (var i = 0; i < 4; i++) k.cyl(1.05 - i * .1, 1.05 - i * .1, .24, 30, [TE, 0x3aa89c, TE, CR][i], 0, .4 + i * .42, 0, i === 3 ? 1.6 : 1.15); },
    ring: function (k) { k.cyl(1.1, 1.25, .28, 24, DK).tor(1, .17, 0xb39bff, 0, 1.6, 0, 1.25).tor(.66, .05, CR, 0, 1.6, 0, 2.2).ball(.26, AM, 0, 1.6, 0, 2.6, 1).box(1, .22, .3, SH, -1.35, 1.49).box(1, .22, .3, SH, 1.35, 1.49); },
    app: function (k) { k.box(2.2, 1.9, 1.7, 0xf6c9d2).box(2.3, .34, 1.8, 0xff7fa8, 0, 1.9, 0, 1.15); [-.8, -.5, -.2].forEach(function (x) { k.ball(.09, CR, x, 2.07, .93, 1.8, 1); }); windows(k, 1.9, 1.5, 1.7, 3, 4, .2, AM, 3); },
    core: function (k) { k.box(2.5, .4, 2.1, DK).box(2.1, 1.5, 1.7, 0xf6c9d2, 0, .4).box(1.5, .9, 1.2, CR, 0, 1.9); windows(k, 1.8, 1.2, 1.7, 3, 5, .55, AM, 5); k.box(1.5, .1, 1.24, 0xff7fa8, 0, 2.72, 0, 2); },
    agent: function (k) { k.cyl(1.1, 1.25, .35, 24, DK).ball(.78, 0xff7fa8, 0, 1.7, 0, 1.4).tor(1.25, .06, AM, 0, 1.7, 0, 2.2, [PI / 2.3, 0, .2]).ball(.2, CR, 1.2, 1.85, .3, 2.6, 1).ball(.17, TE, -1.1, 1.5, .5, 2.6, 1).ball(.15, 0xb39bff, .1, 1.9, -1.2, 2.6, 1); },
    phone: function (k) { k.cyl(1, 1.1, .2, 20, DK).box(1.25, 2.5, .2, DD, 0, .2, 0, 1, [-.18, 0, 0]).box(1.08, 2.2, .04, 0xffc9a0, 0, .36, .12, 1.3, [-.18, 0, 0]); [[-.27, 1.75], [.27, 1.75], [-.27, 1.2], [.27, 1.2]].forEach(function (p, i) { k.box(.4, .4, .06, [CO, TE, BL, AM][i], p[0], p[1], .32 - p[1] * .16, 1.5, [-.18, 0, 0]); }); },
    laptop: function (k) { k.box(2.6, .16, 1.7, SH, 0, 0, .3).box(2.6, 1.7, .12, DD, 0, .14, -.55, 1, [-.16, 0, 0]).box(2.35, 1.45, .04, 0xffc9a0, 0, .26, -.47, 1.35, [-.16, 0, 0]).box(.9, .5, .06, CO, -.5, .9, -.5, 1.5, [-.16, 0, 0]).box(.7, .5, .06, TE, .55, .9, -.5, 1.4, [-.16, 0, 0]); },
    till: function (k) { k.box(2, .8, 1.4, 0x5b3f8c).box(1.5, 1, .14, DD, 0, .9, -.1, 1, [-.35, 0, 0]).box(1.3, .8, .04, TE, 0, 1, .02, 1.5, [-.35, 0, 0]).box(.6, .1, .7, CR, .9, .8, .3).box(.4, .6, .02, CR, -.6, .8, .55, 1.2, [-.3, 0, 0]); },
    gate: function (k) { k.box(.5, 2.4, .7, CR, -1.1).box(.5, 2.4, .7, CR, 1.1).box(3, .45, .8, 0xff9a6b, 0, 2.4, 0, 1.15).box(1.6, 2.2, .06, 0xffc9a0, 0, .05, 0, .9).box(1.5, .1, .1, TE, 0, 1.1, .1, 2.2); },
    chat: function (k) { k.cyl(1, 1.1, .25, 20, DK).add(new T.IcosahedronGeometry(1, 2).scale(1.25, .9, .7), CR, 0, 1.75, 0, 1.1).add(new T.ConeGeometry(.3, .7, 4), CR, -.6, .85, 0, 1.1, [PI, 0, -.4]); [-.5, 0, .5].forEach(function (x, i) { k.ball(.15, [CO, AM, TE][i], x, 1.75, .68, 2, 1); }); },
    cap: function (k) { k.cyl(1.35, 1.5, .4, 6, 0x6a4d8f).cyl(1.05, 1.05, .5, 6, 0xffcf8f, 0, .4, 0, 1.1).cyl(.62, .62, .5, 6, AM, 0, .9, 0, 1.35).add(new T.OctahedronGeometry(.42), CR, 0, 2.1, 0, 2); },
    hq: function (k) { k.box(2.4, .4, 2, 0x6a4d8f).box(1.3, 3.6, 1.2, CR, -.3, .4).box(.9, 2.3, 1.1, SH, .8, .4); for (var i = 0; i < 7; i++) k.box(1.1, .16, .04, AM, -.3, .7 + i * .46, .62, 1.9); k.cyl(.04, .04, .9, 6, CR, -.3, 4); },
    shop: function (k) { k.box(2.7, 1.8, 1.7, CR).box(2.9, .28, 2, CO, 0, 1.75, 0, 1.15).box(1, 1, .05, AM, -.7, .3, .87, 1.9).box(1, 1, .05, AM, .7, .3, .87, 1.9).box(1.6, .4, .1, AM, 0, 2.1, .8, 1.7); },
    barn: function (k) { k.box(3, 1.3, 2, SH).add(new T.CylinderGeometry(1.02, 1.02, 3, 16, 1, false, 0, PI), 0xe98f6b, 0, 1.3, 0, 1, [0, 0, PI / 2]); [-.95, 0, .95].forEach(function (x) { k.box(.66, .9, .05, 0x5b3f8c, x, .05, 1.02).box(.66, .07, .07, TE, x, 1, 1.02, 2); }); },
    office: function (k) { k.box(2, 2.6, 1.5, 0xe3b7c9); windows(k, 1.8, 2.3, 1.5, 5, 4, .15, AM, 8); k.box(2.15, .16, 1.65, CR, 0, 2.6); },
    plant: function (k) { k.box(2.8, 1.2, 1.8, SH); [-.9, 0, .9].forEach(function (x) { k.add(new T.CylinderGeometry(.55, .55, 1.8, 3), 0xe98f6b, x, 1.4, 0, 1, [PI / 2, 0, 0]); }); k.cyl(.18, .24, 2.4, 10, CR, 1.1, .8, -.6).box(1.1, .3, .5, TE, -.6, .05, 1.25, 1.4).box(.6, .25, .46, CR, -.6, .35, 1.25); },
    dome: function (k) { k.cyl(1.3, 1.4, .5, 24, 0x6a4d8f).add(new T.SphereGeometry(1.15, 20, 10, 0, PI * 2, 0, PI / 2), 0x9fb6ff, 0, .5, 0, 1.1).cyl(.05, .05, 1, 6, CR, 0, 1.6).ball(.14, TE, 0, 2.65, 0, 2.6, 1); },
    crane: function (k) { k.box(2.6, .3, 1.9, 0x6a4d8f).box(1.2, .9, 1.2, CR, .4, .3).box(1.2, .07, 1.22, AM, .4, 1.2, 0, 1.8).box(.8, .6, .8, AM, .4, 1.9, 0, 1.3).box(.2, 3.4, .2, AM, -.9, .3).box(2.3, .16, .16, AM, .05, 3.6).cyl(.02, .02, 1.1, 4, CR, .4, 2.5); }
  };

  /* ---- links: a ribbon that always faces the camera, with pulses of data ---- */
  var RV = 'uniform vec3 a,b,c0,c1;uniform float w;attribute vec2 k;varying vec2 v;vec3 bz(float t){float s=1.-t;return s*s*s*a+3.*s*s*t*c0+3.*s*t*t*c1+t*t*t*b;}void main(){v=k;vec4 p=viewMatrix*vec4(bz(k.x),1.),q=viewMatrix*vec4(bz(k.x+.012),1.);vec2 d=normalize(q.xy-p.xy+1e-5);p.xy+=vec2(-d.y,d.x)*k.y*w;gl_Position=projectionMatrix*p;}';
  var RF = 'uniform vec3 ca,cb;uniform float o,t,h,s,g;varying vec2 v;void main(){float e=abs(v.y),core=smoothstep(.2,.0,e),halo=pow(1.-e,3.);if(v.x>g)discard;float f=fract(v.x*1.5-t*s+h),p=pow(f,16.),head=smoothstep(.985,1.,f);vec3 c=mix(ca,cb,v.x);float al=core*.75+halo*.2+p*(core*1.8+halo*1.1);gl_FragColor=vec4(c*(.9+p*1.4)+head*.0,al*o);}';

  /* the same kit for other scenes: models, and ribbons that carry light */
  window.MapKit = { Kit: Kit, MODEL: MODEL, ribbon: function (c1, c2, w) {
    if (!this.g) { var k = [], ix = [], i, a; for (i = 0; i <= 40; i++) { k.push(i / 40, -1, i / 40, 1); if (i < 40) { a = i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } } this.g = new T.BufferGeometry(); this.g.setAttribute('k', new T.Float32BufferAttribute(k, 2)); this.g.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(k.length / 2 * 3), 3)); this.g.setIndex(ix); }
    var u = { a: { value: new T.Vector3() }, b: { value: new T.Vector3() }, c0: { value: new T.Vector3() }, c1: { value: new T.Vector3() }, w: { value: w || .5 }, ca: { value: new T.Color(c1) }, cb: { value: new T.Color(c2) }, o: { value: 0 }, t: { value: 0 }, h: { value: Math.random() }, s: { value: .3 }, g: { value: 1.01 } }, m = new T.Mesh(this.g, new T.ShaderMaterial({ uniforms: u, vertexShader: RV, fragmentShader: RF, transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending })); m.frustumCulled = false; m.renderOrder = 5; m.u = u;
    m.join = function (a, b, lift) { u.a.value.copy(a); u.b.value.copy(b); u.c0.value.copy(a).lerp(b, .28).y += lift; u.c1.value.copy(b).lerp(a, .28).y += lift; }; return m;
  } };

  window.createAtlas = function (canvas, opt) {
    opt = opt || {}; var D = opt.data || window.ATLAS; if (!D) return null; var CSS = opt.css || CSS0, NAMES = opt.names || NAMES0, HEX = opt.css ? opt.css.map(function (c) { return parseInt(c.slice(1), 16); }) : HEX0, LN = D.layers.length, MID = (LN - 1) / 2, ROW = (Math.ceil(LN / 2) - 1) / 2, small = Math.min(innerWidth, innerHeight) < 620, dpr = Math.min(devicePixelRatio || 1, small ? 1.6 : 1.75), R;
    try { R = opt.renderer || new T.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch (e) { return null; }
    R.setPixelRatio(dpr); R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.12; R.setClearColor(0, 0);
    var scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, 1, 900), W = 1, H = 1, portrait = false;
    scene.add(new T.HemisphereLight(0xcfd6ff, 0x3a2a78, 1.7)); var sun = new T.DirectionalLight(0xffdcb0, 2.6); sun.position.set(-30, 60, 40); scene.add(sun); var rim = new T.DirectionalLight(0x8f7bff, 1.6); rim.position.set(40, 10, -40); scene.add(rim);

    /* glow sprite */
    var gt = (function () { var c = document.createElement('canvas'), x; c.width = c.height = 128; x = c.getContext('2d'); var g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(.25, 'rgba(255,255,255,.32)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new T.CanvasTexture(c); })();
    var stars = (function () { var n = small ? 260 : 620, p = new Float32Array(n * 3), c = new Float32Array(n * 3); for (var i = 0; i < n; i++) { var a = hash(i) * 6.28, r = 40 + hash(i + .3) * 130; p[i * 3] = Math.cos(a) * r; p[i * 3 + 1] = -50 + hash(i + .6) * 170; p[i * 3 + 2] = Math.sin(a) * r - 40; _c.setHex([0xffb454, 0x8fa4ff, 0xff94b6, 0xffffff][i % 4]); c.set([_c.r, _c.g, _c.b], i * 3); } var g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('color', new T.BufferAttribute(c, 3)); var m = new T.Points(g, new T.PointsMaterial({ size: 1.5, map: gt, vertexColors: true, transparent: true, opacity: .75, depthWrite: false, blending: T.AdditiveBlending })); scene.add(m); return m; })();
    /* rings on the sea below: the ground that the layers grow from */
    var ring = new T.Mesh(new T.CircleGeometry(64, 72), new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { t: { value: 0 } }, vertexShader: 'varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform float t;varying vec2 v;void main(){float r=length(v),f=fract(r*.085-t*.12),l=pow(f,14.)+.25*pow(fract(r*.34),24.);float a=l*smoothstep(64.,10.,r)*smoothstep(4.,20.,r);gl_FragColor=vec4(mix(vec3(.42,.52,1.),vec3(1.,.55,.6),r/64.),a*.55);}' }));
    ring.rotation.x = -PI / 2; scene.add(ring);

    function plateTex(i, nodes) {
      var s = small ? 1500 : 2400, c = document.createElement('canvas'), x = c.getContext('2d'), k = s / PW; c.width = s; c.height = Math.round(PD * k); function X(u) { return (u + PW / 2) * k; } function Z(u) { return (u + PD / 2) * k; }
      x.strokeStyle = CSS[i]; x.globalAlpha = .13; x.lineWidth = 2; for (var u = -19; u < 20; u += 1) { x.beginPath(); x.moveTo(X(u), 0); x.lineTo(X(u), c.height); x.stroke(); } for (u = -7; u < 8; u++) { x.beginPath(); x.moveTo(0, Z(u)); x.lineTo(s, Z(u)); x.stroke(); }
      nodes.forEach(function (n) { var g = x.createRadialGradient(X(n.x), Z(n.z), 0, X(n.x), Z(n.z), 2.7 * k); g.addColorStop(0, CSS[i]); g.addColorStop(1, 'rgba(0,0,0,0)'); x.globalAlpha = .42; x.fillStyle = g; x.fillRect(X(n.x - 3), Z(n.z - 3), 6 * k, 6 * k); });
      x.globalAlpha = 1; x.textAlign = 'center'; x.fillStyle = '#fdf6ec'; var f = Math.round(.84 * k); x.font = '650 ' + f + 'px Archivo,system-ui,sans-serif';
      nodes.forEach(function (n) { var q = n.name, w = x.measureText(q).width; if (w > 5.4 * k) { var a = q.split(' '), m = Math.ceil(a.length / 2); x.fillText(a.slice(0, m).join(' '), X(n.x), Z(n.z + 2.9)); x.fillText(a.slice(m).join(' '), X(n.x), Z(n.z + 3.75)); } else x.fillText(q, X(n.x), Z(n.z + 3.05)); });
      var t = new T.CanvasTexture(c); t.anisotropy = R.capabilities.getMaxAnisotropy(); t.colorSpace = T.SRGBColorSpace; return t;
    }
    function rr(w, d, r) { var s = new T.Shape(), x = -w / 2, y = -d / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + d - r); s.quadraticCurveTo(x + w, y + d, x + w - r, y + d); s.lineTo(x + r, y + d); s.quadraticCurveTo(x, y + d, x, y + d - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; }
    var slab = new T.ExtrudeGeometry(rr(PW, PD, 1.6), { depth: .34, bevelEnabled: false, curveSegments: 8 }).rotateX(-PI / 2).translate(0, -.34, 0), lip = new T.ExtrudeGeometry(rr(PW + .16, PD + .16, 1.68), { depth: .12, bevelEnabled: false, curveSegments: 8 }).rotateX(-PI / 2).translate(0, -.28, 0), rimG = (function () { var o = rr(PW + .3, PD + .3, 1.75); o.holes.push(rr(PW - .02, PD - .02, 1.6)); return new T.ExtrudeGeometry(o, { depth: .16, bevelEnabled: false, curveSegments: 8 }).rotateX(-PI / 2).translate(0, -.26, 0); })();

    var nodes = [], by = {}, layers = D.layers.map(function (l, i) {
      var g = new T.Group(), body = new T.Group(), n = l.length, two = n > 5, back = two ? Math.ceil(n / 2 - .01) : n, list; if (i === 6 && !opt.data) back = 6;
      list = l.map(function (d, j) { var r = two && j >= back ? 1 : 0, m = r ? n - back : back, q = r ? j - back : j, sp = Math.min(two ? 6.6 : 8, 39.5 / m); return by[d[0]] = { id: d[0], name: d[1], fact: d[2], model: d[3], step: d[4], layer: i, x: (q - (m - 1) / 2) * sp, z: two ? (r ? 3.2 : -5.5) : -.9, k: 0, lit: 1, on: 1 }; });
      var mat = new T.MeshBasicMaterial({ color: new T.Color(0x15174f).lerp(new T.Color(HEX[i]), .1), transparent: true, opacity: .93, toneMapped: false }), edge = new T.MeshBasicMaterial({ color: HEX[i], transparent: true, toneMapped: false }), top = new T.MeshBasicMaterial({ map: plateTex(i, list), transparent: true, depthWrite: false, toneMapped: false });
      var a = new T.Mesh(slab, mat), b = new T.Mesh(lip, edge), c = new T.Mesh(new T.PlaneGeometry(PW, PD).rotateX(-PI / 2).translate(0, .015, 0), top); var fr = new T.Mesh(rimG, new T.MeshBasicMaterial({ color: HEX[i], transparent: true, toneMapped: false })); fr.visible = false; body.add(a, b, c, fr); c.renderOrder = 1;
      list.forEach(function (o) { var kit = new Kit(); MODEL[o.model](kit); o.mat = new T.MeshLambertMaterial({ vertexColors: true, transparent: false }); o.mesh = new T.Mesh(kit.geo(), o.mat); o.mesh.position.set(o.x, 0, o.z); o.mesh.userData.id = o.id; o.glow = new T.Sprite(new T.SpriteMaterial({ map: gt, color: HEX[i], transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: 0 })); o.glow.position.set(o.x, 1.5, o.z); o.glow.scale.setScalar(8); body.add(o.mesh, o.glow); o.w = new T.Vector3(); nodes.push(o); });
      g.add(body); scene.add(g); return { g: g, body: body, mats: [mat, edge, top], slab: a, frame: fr, show: 1, list: list, v: 0, dim: 1, tw: (hash(i * 3.1) - .5) * .85, ox: (hash(i * 5.3) - .5) * 15, oz: (hash(i * 9.7) - .5) * 9 };
    });

    var SEG = small ? 34 : 52, rg = (function () { var k = [], ix = []; for (var i = 0; i <= SEG; i++) { k.push(i / SEG, -1, i / SEG, 1); if (i < SEG) { var a = i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } } var g = new T.BufferGeometry(); g.setAttribute('k', new T.Float32BufferAttribute(k, 2)); g.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(k.length / 2 * 3), 3)); g.setIndex(ix); return g; })();
    var links = D.links.map(function (l, i) {
      var a = by[l[0]], b = by[l[1]], u = { a: { value: new T.Vector3() }, b: { value: new T.Vector3() }, c0: { value: new T.Vector3() }, c1: { value: new T.Vector3() }, w: { value: .5 }, ca: { value: new T.Color(CSS[a.layer]) }, cb: { value: new T.Color(CSS[b.layer]) }, o: { value: 0 }, t: { value: 0 }, h: { value: hash(i + .5) }, s: { value: .16 + hash(i) * .1 }, g: { value: 1 } };
      var m = new T.Mesh(rg, new T.ShaderMaterial({ uniforms: u, vertexShader: RV, fragmentShader: RF, transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending })); m.frustumCulled = false; m.renderOrder = 3; scene.add(m); return { a: a, b: b, words: l[2], step: l[3], u: u, m: m, o: 0, want: 0, hid: !!l[4], tag: l[5] };
    });

    /* what the page asks for, and what the scene shows now */
    var S = { grow: LN, gap: 5, step: 3, az: -.5, el: .36, dist: 150, y: .5, x: 0, focus: -1, sel: null, trace: null, breathe: 0, spin: 0, free: false, shape: 'stack', spread: 1, glass: .93, hide: {}, out: -1, inside: null, links: true, z: 0, ox: null, oy: 0, lean: 15, tagmax: 1e4 }, C = { grow: 0, gap: 1.2, step: 3, az: -.95, el: .5, dist: 190, y: 4, x: 0, z: 0, spread: 1, glass: .93, ox: null, oy: 0 }, FR = { st: 0, fl: 0 }, IN = null, drag = { az: 0, el: 0, z: 1, a: 0, e: 0, zz: 1 }, clock = 0, first = true;
    function resize() { W = canvas.clientWidth || innerWidth; H = canvas.clientHeight || innerHeight; portrait = W / H < .85; R.setSize(W, H, false); cam.aspect = W / H; var off = opt.offset === undefined ? .19 : opt.offset; if (S.free) cam.setViewOffset(W, H, W * (C.ox || 0), H * C.oy, W, H); else if (portrait) cam.setViewOffset(W, H, 0, H * (opt.lift || .2), W, H); else cam.setViewOffset(W, H, -W * off, 0, W, H); cam.updateProjectionMatrix(); }
    var P = new T.Vector3(), Q = new T.Vector3(), look = new T.Vector3();
    /* where a layer stands: one above the other, on stairs, or side by side on one floor */
    function spot(i, gap, sp, st, fl, out) { var k = 1 - st - fl; return [fl * (i % 2 ? .5 : -.5) * PW * sp * 1.07 + st * (i - MID) * S.lean * sp, i * gap * k + st * (i * gap * .72), st * (MID - i) * PD * sp * (S.lean ? .8 : 1.02) + fl * (ROW - (i >> 1)) * PD * sp * (1 + 5.2 / PD / sp) + k * out * PD * sp * 1.04]; }
    /* the parts of one component, on a round stage above its layer */
    var PSP = [[-8.4, -1.2], [-3.7, 5.6], [3.7, 5.6], [8.4, -1.2]], RISE = 13;
    function inside(id, parts) {
      if (IN) { IN.dead = true; IN.old = 1; old.push(IN); IN = null; } S.inside = id || null; if (!id) return null;
      var o = by[id], g = new T.Group(), kit = new Kit(), hex = HEX[o.layer], disc = new T.Mesh(new T.CylinderGeometry(12.6, 12.6, .34, 64).translate(0, -.17, 0), new T.MeshBasicMaterial({ color: new T.Color(0x15174f).lerp(new T.Color(hex), .13), transparent: true, opacity: .9, toneMapped: false })), rm = new T.Mesh(new T.TorusGeometry(12.65, .1, 8, 90).rotateX(PI / 2), new T.MeshBasicMaterial({ color: hex, toneMapped: false })), beam = new T.Mesh(new T.CylinderGeometry(11.5, 1.6, RISE, 48, 1, true).translate(0, -RISE / 2 - .3, 0), new T.MeshBasicMaterial({ color: hex, transparent: true, opacity: .1, side: T.DoubleSide, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false }));
      beam.renderOrder = 2; MODEL[o.model](kit); var hero = new T.Mesh(kit.geo(), new T.MeshLambertMaterial({ vertexColors: true })); hero.position.set(0, 0, -2.6); hero.scale.setScalar(2.5); g.add(disc, rm, beam, hero); var rings = [], small2 = parts.map(function (p, i) { var k = new Kit(); k.cyl(2.05, 2.2, .3, 28, 0x34379a).tor(2.08, .06, hex, 0, .3, 0, 2, [PI / 2, 0, 0]); MODEL[p[2]](k); var m = new T.Mesh(k.geo(), new T.MeshLambertMaterial({ vertexColors: true })); m.position.set(PSP[i][0], 0, PSP[i][1]); m.userData.part = i; g.add(m); return m; });
      for (var i = 0; i < 3; i++) { var a = PSP[i], b = PSP[i + 1], u = { a: { value: new T.Vector3(a[0], 1.4, a[1]) }, b: { value: new T.Vector3(b[0], 1.4, b[1]) }, c0: { value: new T.Vector3(lerp(a[0], b[0], .25), 5.2, lerp(a[1], b[1], .25) + 1) }, c1: { value: new T.Vector3(lerp(a[0], b[0], .75), 5.2, lerp(a[1], b[1], .75) + 1) }, w: { value: .7 }, ca: { value: new T.Color(0xffb454) }, cb: { value: new T.Color(CSS[o.layer]) }, o: { value: 0 }, t: { value: 0 }, h: { value: -i * .3 }, s: { value: .42 }, g: { value: 1.01 } }, q = new T.Mesh(rg, new T.ShaderMaterial({ uniforms: u, vertexShader: RV, fragmentShader: RF, transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending })); q.frustumCulled = false; q.renderOrder = 7; scene.add(q); rings.push({ q: q, u: u, p: ['a', 'b', 'c0', 'c1'].map(function (n) { return u[n].value.clone(); }) }); }
      scene.add(g); IN = { id: id, o: o, g: g, hero: hero, parts: small2, rings: rings, k: 0, hot: -1 }; return IN;
    }
    var old = [];
    function stage(I, f, still) {
      I.k += ((I.dead ? 0 : 1) - I.k) * (still ? 1 : f * (I.dead ? 1.4 : .75)); var k = I.k, o = I.o; I.g.position.set(o.w.x, o.w.y - .5 + RISE * k, o.w.z); I.g.scale.setScalar(Math.max(.001, k)); I.hero.rotation.y = Math.sin(clock * .4) * .35;
      I.parts.forEach(function (m, i) { var q = clamp(k * 1.6 - .2 - i * .1, 0, 1); m.scale.setScalar(Math.max(.001, .92 * q * (I.hot === i ? 1.22 : 1))); m.rotation.y = I.hot === i ? Math.sin(clock * 1.6) * .3 : 0; });
      I.rings.forEach(function (r) { ['a', 'b', 'c0', 'c1'].forEach(function (n, i) { r.u[n].value.copy(r.p[i]).multiplyScalar(k).add(I.g.position); }); r.u.o.value = sm(.7, 1, k) * 1.5; r.u.t.value = clock; });
    }
    function drop(I) { scene.remove(I.g); I.g.traverse(function (m) { if (m.geometry) m.geometry.dispose(); if (m.material) m.material.dispose(); }); I.rings.forEach(function (r) { scene.remove(r.q); r.q.material.dispose(); }); }
    function render(dt, still) {
      dt = Math.min(dt, .06); clock += still ? 0 : dt; var e = still ? 1 : 1 - Math.exp(-dt * 2.6), f = still ? 1 : 1 - Math.exp(-dt * 5), i;
      C.grow = still ? S.grow : C.grow + clamp(S.grow - C.grow, -dt * 9, dt * (first ? 4.2 : 2)); if (C.grow > LN - .02) first = false;
      var ee = still ? 1 : S.free ? 1 - Math.exp(-dt * (S.quick ? 14 : 4.2)) : e; ['gap', 'az', 'el', 'dist', 'y', 'x', 'z'].forEach(function (k) { C[k] += (S[k] - C[k]) * ee; }); ['spread', 'glass'].forEach(function (k) { C[k] += (S[k] - C[k]) * f; }); FR.st += ((S.shape === 'stairs' ? 1 : 0) - FR.st) * (still ? 1 : f * .7); FR.fl += ((S.shape === 'flat' ? 1 : 0) - FR.fl) * (still ? 1 : f * .7);
      if (S.free) { if (C.ox === null) C.ox = -(opt.offset === undefined ? .19 : opt.offset); C.ox += (S.ox - C.ox) * f; C.oy += (S.oy - C.oy) * f; cam.setViewOffset(W, H, W * C.ox, H * C.oy, W, H); } C.step += still ? S.step - C.step : clamp(S.step - C.step, -dt * 1.1, dt * 1.1);
      drag.a += (drag.az - drag.a) * f; drag.e += (drag.el - drag.e) * f; drag.zz += (drag.z - drag.zz) * f;
      var gap = C.gap + (S.breathe ? Math.sin(clock * .5) * S.breathe : 0), tr = S.trace, away = 1 - sm(.2, 2.6, C.step), spr = C.spread, ins = S.inside && by[S.inside];
      layers.forEach(function (l, i) {
        var v = clamp(C.grow - i, 0, 1), s = v * v * (3 - 2 * v), at; l.pull = (l.pull || 0) + ((S.out === i ? 1 : 0) - (l.pull || 0)) * (still ? 1 : f * .8); l.show += ((S.hide[i] || (ins && ins.layer !== i) ? 0 : 1) - l.show) * (still ? 1 : f * 1.3); at = spot(i, gap, spr, FR.st, FR.fl, l.pull); var y = at[1] - (1 - s) * gap, sh = l.show, gs = lerp(.3, 1, s) * spr; l.v = v; l.g.visible = v > .01 && sh > .015; l.g.position.set(at[0] + l.ox * away, y + (S.free ? 0 : Math.sin(clock * .7 + i * .8) * .12), at[2] + l.oz * away); l.g.rotation.y = l.tw * away; l.g.scale.set(gs, 1, gs);
        var want = tr ? 1 : S.focus < 0 || S.focus === i ? 1 : .42; l.dim += (want - l.dim) * f; var quiet = ins ? .3 : 1; l.mats[0].opacity = C.glass * s * sh * lerp(.55, 1, l.dim); var ed = s * sh * lerp(.2, 1, l.dim); l.mats[1].opacity = ed * (S.free ? sm(.08, .72, C.glass) : 1); l.frame.visible = S.free; l.frame.material.opacity = ed; l.mats[2].opacity = s * sh * quiet * (tr ? (S.free ? .5 : .34) : lerp(.25, 1, l.dim));
        l.list.forEach(function (o, j) {
          var q = clamp(v * 1.9 - .55 - j * .035, 0, 1), k = 1 - Math.pow(1 - q, 3), b = k * (1 + Math.sin(q * PI) * .28), here = C.step >= o.step - .5, lit = tr ? (tr[o.id] || 0) : here ? 1 : .0; o.on += ((here ? 1 : 0) - o.on) * f; o.lit += (lit - o.lit) * f; o.k = k;
          o.mesh.scale.setScalar(Math.max(.001, SC * b * sh * (1 + (tr && tr[o.id] === 1 ? .14 : 0)))); if (spr !== 1) { o.mesh.scale.x /= spr; o.mesh.scale.z /= spr; } var z = lerp(.2, 1, o.lit), d = z * lerp(.55, 1, l.dim) * (ins ? .35 : 1); o.mat.color.setRGB(d, d, d * lerp(1.35, 1, o.lit)); o.glow.material.opacity = k * sh * ((tr ? (tr[o.id] === 1 ? .62 : 0) : .1 * o.on * l.dim) + (S.sel === o.id ? .3 : 0)); o.glow.visible = o.glow.material.opacity > .01;
          if (o.model === 'crystal' || o.model === 'agent' || o.model === 'globe') o.mesh.rotation.y = clock * .35 + j;
          o.w.set(o.x, .5, o.z); o.w.x *= l.g.scale.x; o.w.z *= l.g.scale.z; o.w.applyAxisAngle(l.g.up, l.g.rotation.y).add(l.g.position);
        });
      });
      links.forEach(function (l) {
        var u = l.u, a = l.a, b = l.b, vis = Math.min(sm(.75, 1, layers[a.layer].v), sm(.75, 1, layers[b.layer].v)) * layers[a.layer].show * layers[b.layer].show * (ins ? 0 : 1) * (C.step >= l.step - .35 ? 1 : 0), on = tr ? (tr[a.id] && tr[b.id] && (!S.pairs || S.pairs[a.id + b.id] || S.pairs[b.id + a.id]) ? 1.7 : S.links && !l.hid ? .05 : 0) : !S.links || l.hid ? 0 : S.focus < 0 ? (S.free ? (S.shape === 'flat' ? .26 : .45) : .62) : a.layer === S.focus || b.layer === S.focus ? 1 : .14;
        l.o += (vis * on - l.o) * f; l.m.visible = l.o > .01; if (!l.m.visible) return; var hot = tr && on > 1; u.o.value = l.o; u.t.value = clock * (hot ? 1.9 : 1); u.w.value = (hot ? 1.05 : .62) * (S.free ? clamp(C.dist / 120, .22, 1.2) : 1); l.m.material.depthTest = !hot; l.m.renderOrder = hot ? 6 : 3; u.g.value = 1.01;
        var up = b.w.y - a.w.y, same = Math.abs(a.layer - b.layer) === 0; u.a.value.copy(a.w); u.b.value.copy(b.w); if (S.free && Math.abs(up) < 5) { var ar = Math.min(13, 3 + P.copy(a.w).distanceTo(b.w) * .16); u.c0.value.copy(a.w).lerp(b.w, .22).y += ar; u.c1.value.copy(b.w).lerp(a.w, .22).y += ar; } else if (same) { u.c0.value.copy(a.w).y += 5; u.c1.value.copy(b.w).y += 5; } else { var bow = Math.abs(a.layer - b.layer) > 1 ? 1.16 : 1; u.c0.value.set(a.w.x * bow, a.w.y + up * .42, a.w.z * bow); u.c1.value.set(b.w.x * bow, b.w.y - up * .42, b.w.z * bow); }
        if (S.flip && S.flip[a.id + b.id]) { P.copy(u.a.value); u.a.value.copy(u.b.value); u.b.value.copy(P); P.copy(u.c0.value); u.c0.value.copy(u.c1.value); u.c1.value.copy(P); }
      });
      if (IN) stage(IN, f, still); old = old.filter(function (I) { stage(I, f, still); if (I.k < .02) { drop(I); return false; } return true; });
      ring.material.uniforms.t.value = clock; ring.position.y = -3.4; ring.visible = !S.free || S.shape === 'stack'; stars.rotation.y = clock * .008;
      var az = C.az + drag.a + (S.spin ? Math.sin(clock * .11) * S.spin : 0), el = clamp(C.el + drag.e, .06, S.free ? 1.54 : 1.25), k = S.free ? 1 : portrait ? clamp(.92 / (W / H), 1.2, 2.1) * .8 : Math.max(1, Math.pow(1.6 / (W / H), 1.25)), d = C.dist * k * drag.zz;
      look.set(C.x, C.y, C.z); cam.position.set(look.x + Math.sin(az) * Math.cos(el) * d, look.y + Math.sin(el) * d, look.z + Math.cos(az) * Math.cos(el) * d); cam.lookAt(look); R.render(scene, cam);
    }
    var ray = new T.Raycaster(), m2 = new T.Vector2();
    function toView(e) { var b = canvas.getBoundingClientRect(); var x = (e.clientX - b.left) / W * 2 - 1, y = 1 - (e.clientY - b.top) / H * 2; return m2.set(x, y); }
    function pickLayer(e) { ray.setFromCamera(toView(e), cam); var h = ray.intersectObjects(layers.filter(function (l) { return l.show > .5 && l.v > .5; }).map(function (l) { return l.slab; }), false)[0]; return h ? layers.findIndex(function (l) { return l.slab === h.object; }) : -1; }
    function pickPart(e) { if (!IN) return -1; ray.setFromCamera(toView(e), cam); var h = ray.intersectObjects(IN.parts, false)[0]; return h ? h.object.userData.part : -1; }
    function partAt(i) { if (!IN) return null; P.copy(PSP[i] ? { x: PSP[i][0], y: -.2, z: PSP[i][1] + 2.4 } : { x: 0, y: 9, z: -2.6 }).multiplyScalar(IN.k).add(IN.g.position).project(cam); return { x: (P.x + 1) / 2 * W, y: (1 - P.y) / 2 * H, k: IN.k }; }
    /* size of one unit on the screen at an item, and a point under its name */
    function under(o) { var sp = C.spread; P.set(o.w.x, o.w.y - .4, o.w.z + 4.15 * sp); var d = Q.copy(P).sub(cam.position).length(); P.project(cam); return { x: (P.x + 1) / 2 * W, y: (1 - P.y) / 2 * H, u: H / (2 * Math.tan(.2618) * d), on: P.z < 1 }; }
    /* the world point under the pointer, on the plane through the point that the camera looks at */
    function ground(e) { ray.setFromCamera(toView(e), cam); var hit = ray.intersectObjects(nodes.filter(function (o) { return layers[o.layer].show > .5; }).map(function (o) { return o.mesh; }).concat(layers.filter(function (l) { return l.show > .5; }).map(function (l) { return l.slab; })), false)[0]; if (hit) return hit.point.clone(); P.copy(cam.position).sub(look).normalize(); var t = -ray.ray.origin.clone().sub(look).dot(P) / ray.ray.direction.dot(P); return ray.ray.at(t, new T.Vector3()); }
    function axes(az, el) { return { r: [Math.cos(az), 0, -Math.sin(az)], u: [-Math.sin(az) * Math.sin(el), Math.cos(el), -Math.cos(az) * Math.sin(el)], f: [Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)] }; }
    /* the corners of the layers, as they will stand */
    function box(list) { var out = []; list.forEach(function (i) { var c = spot(i, S.gap, S.spread, S.shape === 'stairs' ? 1 : 0, S.shape === 'flat' ? 1 : 0, S.out === i ? 1 : 0); [-1, 1].forEach(function (x) { [-1, 1].forEach(function (z) { [0, 4].forEach(function (y) { out.push([c[0] + x * PW / 2 * S.spread, c[1] + y, c[2] + z * PD / 2 * S.spread]); }); }); }); }); return out; }
    /* the camera that shows all the points in the free part of the screen (fw and fh: parts of the width and height that are free) */
    function fit(pts, az, el, fw, fh) {
      var A = axes(az, el), dot = function (a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }, th = Math.tan(.2618) * fh, tw = Math.tan(.2618) * W / H * fw, q = pts.map(function (p) { return [dot(p, A.r), dot(p, A.u), dot(p, A.f)]; }), cr = 0, cu = 0, cf = q.reduce(function (s, p) { return s + p[2]; }, 0) / q.length, d = 60, n;
      for (n = 0; n < 24; n++) { var R0 = 9, R1 = -9, U0 = 9, U1 = -9; q.forEach(function (p) { var z = Math.max(4, d - (p[2] - cf)), x = (p[0] - cr) / z, y = (p[1] - cu) / z; R0 = Math.min(R0, x); R1 = Math.max(R1, x); U0 = Math.min(U0, y); U1 = Math.max(U1, y); }); cr += (R0 + R1) / 2 * d * .8; cu += (U0 + U1) / 2 * d * .8; d *= lerp(1, Math.max((R1 - R0) / 2 / tw, (U1 - U0) / 2 / th), .7); }
      return { x: A.r[0] * cr + A.u[0] * cu + A.f[0] * cf, y: A.r[1] * cr + A.u[1] * cu + A.f[1] * cf, z: A.r[2] * cr + A.u[2] * cu + A.f[2] * cf, dist: d, az: az, el: el };
    }
    function home(o) { var l = o.layer, c = spot(l, S.gap, S.spread, S.shape === 'stairs' ? 1 : 0, S.shape === 'flat' ? 1 : 0, S.out === l ? 1 : 0); return [c[0] + o.x * S.spread, c[1], c[2] + o.z * S.spread]; }
    function pick(e) { ray.setFromCamera(toView(e), cam); var h = ray.intersectObjects(nodes.filter(function (o) { return layers[o.layer].v > .5 && layers[o.layer].show > .5; }).map(function (o) { return o.mesh; }), false)[0]; return h ? h.object.userData.id : null; }
    function project(o, up) { P.copy(o.w); P.y += up || 4.2; P.project(cam); return { x: (P.x + 1) / 2 * W, y: (1 - P.y) / 2 * H, on: P.z < 1 }; }
    function corner(l, x, z) { return P.set(PW / 2 * x * l.g.scale.x, 0, PD / 2 * z * l.g.scale.z).applyAxisAngle(l.g.up, l.g.rotation.y).add(l.g.position).project(cam); }
    function edgeOf(i, left) { var l = layers[i], a, x, y; if (S.free && S.shape === 'flat') { a = corner(l, -1, 1); return { x: (a.x + 1) / 2 * W - 6, y: (1 - a.y) / 2 * H + (W < 851 ? 0 : 10), v: l.v }; } a = corner(l, left ? -1 : 1, 1); x = a.x; y = a.y; if (!left) { a = corner(l, 1, -1); if (a.x > x) { x = a.x; y = a.y; } } return { x: (x + 1) / 2 * W, y: (1 - y) / 2 * H, v: l.v }; }
    function near(id, deep) { var out = {}; out[id] = 1; links.forEach(function (l) { if (l.hid) return; if (l.a.id === id) out[l.b.id] = 1; if (l.b.id === id) out[l.a.id] = 1; }); return out; }
    resize();
    function dispose() { if (IN) drop(IN); old.forEach(drop); scene.traverse(function (m) { if (m.geometry) m.geometry.dispose(); if (m.material) { if (m.material.map) m.material.map.dispose(); m.material.dispose(); } }); }
    return { renderer: R, dispose: dispose, inside: inside, pickLayer: pickLayer, pickPart: pickPart, partAt: partAt, under: under, ground: ground, axes: axes, box: box, fit: fit, home: home, IN: function () { return IN; }, RISE: RISE, size: function () { return { w: W, h: H }; }, S: S, C: C, drag: drag, render: render, resize: resize, pick: pick, project: project, edgeOf: edgeOf, near: near, nodes: nodes, by: by, links: links, layers: layers, names: NAMES, css: CSS, lower: function () { if (dpr > 1) { dpr = Math.max(1, dpr - .35); R.setPixelRatio(dpr); resize(); } }, retext: function () { layers.forEach(function (l, i) { l.mats[2].map.dispose(); l.mats[2].map = plateTex(i, l.list); }); } };
  };
})();
