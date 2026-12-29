/* One night sea for two scenes: light, water, stars, camera, drag and tap. Three.js r160, all geometry made in code. */
(function () {
  'use strict';
  var T = window.THREE, MK = window.MapKit; if (!T || !MK) return;
  var PI = Math.PI, V = function (x, y, z) { return new T.Vector3(x, y, z); }, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function clamp(x, a, b) { return Math.min(b, Math.max(a, x)); } function mix(a, b, t) { return a + (b - a) * t; } function hash(n) { var s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); } function sm(x) { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); }
  function back(x) { x = clamp(x, 0, 1); var c = 1.5; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); }
  var mat = null; function M() { return mat || (mat = new T.MeshLambertMaterial({ vertexColors: true })); }
  function geo(fn) { var k = new MK.Kit(); fn(k); return k.geo(); } function mesh(fn) { return new T.Mesh(geo(fn), M()); }
  function model(n, s, x, y, z, r) { var m = mesh(MK.MODEL[n]); m.scale.setScalar(s); m.userData.s = s; m.position.set(x, y, z); m.rotation.y = r || 0; return m; }
  function island(r, rim) { return mesh(function (k) { k.cyl(r, r * .97, .7, 44, 0x7a62b8, 0, .9).cyl(r * .97, r * .74, 3.4, 11, 0x4a3a86, 0, -2.5).tor(r * .985, .1, rim, 0, 1.62, 0, 1.6, [PI / 2, 0, 0]); for (var i = 0; i < 11; i++) { var a = i * 2.4 + r + rim % 7, q = r * (.86 + hash(i + r) * .08); if (Math.sin(a) > .55) continue; k.add(new T.ConeGeometry(.6, 1.9, 6), [0x3aa89c, 0x57c9b4, 0x8b6fd0][i % 3], Math.cos(a) * q, 2.5, Math.sin(a) * q); } }); }
  function person(hex) { return mesh(function (k) { k.cyl(.34, .62, 1.5, 12, hex, 0, 0).ball(.42, 0xffdcc0, 0, 1.95, 0, 1.05).cyl(.72, .72, .08, 16, hex, 0, 0, 0, 1.5); }); }
  function ship() { return mesh(function (k) {
    var s = new T.Shape(); s.moveTo(-4.6, 1.5); s.lineTo(-4.1, -.9); s.quadraticCurveTo(0, -1.7, 3.6, -.8); s.quadraticCurveTo(5, .3, 5.9, 1.9); s.quadraticCurveTo(1, .9, -4.6, 1.5);
    k.add(new T.ExtrudeGeometry(s, { depth: 2.2, bevelEnabled: true, bevelSize: .28, bevelThickness: .5, bevelSegments: 2, curveSegments: 10 }), 0xa8573f, 0, 0, -1.1).box(9.4, .16, 3.3, 0xffb454, .2, 1, 0, 1.3).box(2.1, 1.1, 2.4, 0xfdf0dc, -3.2, 1.2).box(1.7, .4, .1, 0xffb454, -3.2, 1.6, 1.22, 2.2);
    k.cyl(.12, .16, 8.4, 8, 0x5b3a30, -.6, 1).cyl(.1, .13, 7, 8, 0x5b3a30, 2.6, 1).cyl(.07, .07, 3.2, 6, 0x5b3a30, 5.6, 1.2, 0, 1, [0, 0, -1.05]);
    /* sails along the ship, so that they show from the side */
    function sail(x, y, w, h, c, z) { var q = new T.Shape(); q.moveTo(0, 0); q.quadraticCurveTo(-w * .55, h * .1, -w, 0); q.quadraticCurveTo(-w * .62, h * .62, 0, h); k.add(new T.ExtrudeGeometry(q, { depth: .1, bevelEnabled: false, curveSegments: 12 }), c, x, y, z || -.05, 1.12); }
    function jib(x, y, w, h, c) { var q = new T.Shape(); q.moveTo(0, 0); q.quadraticCurveTo(w * .5, h * .06, w, -.5); q.quadraticCurveTo(w * .32, h * .42, 0, h); k.add(new T.ExtrudeGeometry(q, { depth: .1, bevelEnabled: false, curveSegments: 12 }), c, x, y, -.05, 1.12); }
    sail(-.8, 2.7, 3.7, 6, 0xfdf0dc); sail(2.4, 2.3, 2.7, 5, 0xffe6bf); jib(2.9, 2.5, 3.6, 5, 0xfdf0dc);
    k.box(1.3, .55, .06, 0xff7f6b, -1.2, 9.1, 0, 1.3).ball(.24, 0xffb454, -4.7, 2.7, 0, 3, 1);
  }); }

  function View(cv, opt) {
    var R; try { R = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch (e) { return null; }
    var small = Math.min(innerWidth, innerHeight) < 620, dpr = Math.min(devicePixelRatio || 1, small ? 1.6 : 1.75), scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, 1, 2600), W = 1, H = 1, phone = false, eff = 1;
    R.setPixelRatio(dpr); R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.12; R.setClearColor(0, 0); scene.fog = new T.Fog(0x252568, 90, 260);
    scene.add(new T.HemisphereLight(0xcfd6ff, 0x3a2a78, 1.8)); var sun = new T.DirectionalLight(0xffdcb0, 2.7); sun.position.set(-30, 50, 36); var rim = new T.DirectionalLight(0x8f7bff, 1.8); rim.position.set(40, 14, -40); scene.add(sun, rim);
    var gn = small ? 110 : 170, sea = new T.Mesh(new T.PlaneGeometry(1500, 1500, gn, gn).rotateX(-PI / 2), new T.ShaderMaterial({ transparent: true, uniforms: { t: { value: 0 }, c: { value: new T.Vector2() }, rad: { value: 220 } }, vertexShader: 'uniform float t;varying vec3 w;varying float h;void main(){vec3 p=(modelMatrix*vec4(position,1.)).xyz;h=sin(p.x*.13+t*.9)*.35+sin(p.z*.17-t*.7+p.x*.05)*.4+sin((p.x+p.z)*.31+t*1.4)*.14;p.y+=h*.8;w=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',
      fragmentShader: 'uniform float t,rad;uniform vec2 c;varying vec3 w;varying float h;float q(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(q(i),q(i+vec2(1.,0.)),f.x),mix(q(i+vec2(0.,1.)),q(i+vec2(1.,1.)),f.x),f.y);}void main(){float ds=distance(cameraPosition,w),r=distance(w.xz,c),far=smoothstep(rad*.12,rad*.6,ds-rad*.2),nr=1.-smoothstep(160.,460.,ds);vec2 p=w.xz*vec2(.34,1.05);float k=n(p+vec2(t*.5,t*.6))*.6+n(p*2.3-vec2(t*.6,-t*.5))*.4;vec3 o=mix(vec3(.05,.09,.33),vec3(.17,.20,.55),h*.5+.5);o=mix(o,vec3(.25,.21,.54),far);float path=exp(-pow((w.x-c.x+16.)*.05+(w.z-c.y)*.012,2.));o+=vec3(1.,.66,.36)*smoothstep(.62,.8,k)*path*.55*nr;o+=vec3(.4,.48,1.)*smoothstep(.66,.86,k)*.32*nr;gl_FragColor=vec4(o,smoothstep(rad,rad*.5,r));}' })); scene.add(sea);
    var n = small ? 300 : 620, p = new Float32Array(n * 3), i; for (i = 0; i < n; i++) { var a = hash(i) * 6.28, y = Math.pow(hash(i + .6), 1.5); p[i * 3] = Math.cos(a); p[i * 3 + 1] = .03 + y * .75; p[i * 3 + 2] = Math.sin(a); } var sg = new T.BufferGeometry(); sg.setAttribute('position', new T.BufferAttribute(p, 3)); var stars = new T.Points(sg, new T.PointsMaterial({ color: 0xfdf0dc, size: small ? 1.4 : 1.7, sizeAttenuation: false, transparent: true, opacity: .75, fog: false, depthWrite: false })); stars.frustumCulled = false; scene.add(stars);
    var BN = 320, bv = [], bl = [], bi = 0, bg = new T.BufferGeometry(); bg.setAttribute('position', new T.BufferAttribute(new Float32Array(BN * 3), 3)); bg.setAttribute('color', new T.BufferAttribute(new Float32Array(BN * 3), 3)); for (i = 0; i < BN; i++) { bv.push(V(0, 0, 0)); bl.push(0); bg.attributes.position.array[i * 3 + 1] = -99; } var bp = new T.Points(bg, new T.PointsMaterial({ size: .8, vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false })); bp.frustumCulled = false; scene.add(bp);
    var S = { x: 0, y: 5, z: 0, az: .2, el: .3, d: 70 }, C = { x: 0, y: 5, z: 0, az: .8, el: .6, d: 130 }, on = false, id = 0, last = 0, dirty = 6, slow = 0, drag = null, moved = 0, tmp = V(0, 0, 0);
    var A = { T: T, R: R, scene: scene, cam: cam, S: S, C: C, clock: 0, tick: null, after: null, targets: null, turn: 0, tw: 0, pow: 1.9, hover: null };
    A.wake = function (k) { dirty = Math.max(dirty, k || 6); };
    A.burst = function (v, n, hexes) { if (calm) return; var P = bg.attributes.position.array, K = bg.attributes.color.array, c = new T.Color(); for (var i = 0; i < n; i++) { var j = bi++ % BN, a = Math.random() * 6.28, u = Math.random() * 2 - 1, q = Math.sqrt(1 - u * u), s = (n > 30 ? 13 : 7) * (.4 + Math.random() * .6); P[j * 3] = v.x; P[j * 3 + 1] = v.y; P[j * 3 + 2] = v.z; bv[j].set(Math.cos(a) * q * s, u * s + 4, Math.sin(a) * q * s); bl[j] = 1; c.setHex(hexes[i % hexes.length]); K[j * 3] = c.r; K[j * 3 + 1] = c.g; K[j * 3 + 2] = c.b; } bg.attributes.color.needsUpdate = true; };
    A.scr = function (v) { tmp.copy(v).project(cam); return { x: (tmp.x + 1) / 2 * W, y: (1 - tmp.y) / 2 * H, z: tmp.z }; };
    A.size = function () { return { W: W, H: H, phone: phone }; };
    function resize() { var w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return; W = w; H = h; phone = innerWidth <= 850 || innerWidth / innerHeight < .85; R.setSize(W, H, false); cam.aspect = W / H; var off = phone ? 0 : opt.off, up = phone ? opt.lift || 0 : 0; if (off || up) cam.setViewOffset(W, H, -W * off, H * up, W, H); else cam.clearViewOffset(); cam.updateProjectionMatrix(); eff = W * (1 - 2 * off) / (H * (1 - 2 * up)); dirty = 6; }
    A.eff = function () { return eff; };
    function draw(dt) {
      var f = calm ? 1 : 1 - Math.exp(-dt * A.pow), k; for (k in S) C[k] += (S[k] - C[k]) * f; A.tw += (A.turn - A.tw) * (calm ? 1 : 1 - Math.exp(-dt * 6)); if (A.tick) A.tick(dt, A.clock);
      var d = C.d * clamp(1.06 / eff, .92, 2.3), az = C.az + A.tw + (calm ? 0 : Math.sin(A.clock * .17) * .04), e = C.el; cam.position.set(C.x + Math.sin(az) * Math.cos(e) * d, C.y + Math.sin(e) * d, C.z + Math.cos(az) * Math.cos(e) * d); cam.lookAt(C.x, C.y, C.z); cam.updateMatrixWorld();
      scene.fog.near = d * 1.25; scene.fog.far = d * 3.4; sea.position.set(C.x, 0, C.z); sea.material.uniforms.c.value.set(C.x, C.z); sea.material.uniforms.rad.value = clamp(d * 3, 210, 740); sea.material.uniforms.t.value = A.clock; stars.position.copy(cam.position); stars.scale.setScalar(900); stars.rotation.y = A.clock * .003;
      var P = bg.attributes.position.array, K = bg.attributes.color.array, live = false; for (var i = 0; i < BN; i++) if (bl[i] > 0) { live = true; bl[i] -= dt * .75; bv[i].y -= dt * 9; P[i * 3] += bv[i].x * dt; P[i * 3 + 1] += bv[i].y * dt; P[i * 3 + 2] += bv[i].z * dt; var q = Math.exp(-dt * 1.3); K[i * 3] *= q; K[i * 3 + 1] *= q; K[i * 3 + 2] *= q; if (bl[i] <= 0) P[i * 3 + 1] = -99; } if (live) { bg.attributes.position.needsUpdate = true; bg.attributes.color.needsUpdate = true; }
      R.render(scene, cam); if (A.after) A.after(W, H);
    }
    A.draw = draw;
    function frame(now) { id = 0; if (!on) return; id = requestAnimationFrame(frame); var raw = now - last, dt = Math.min(raw / 1000, .05); last = now; if (document.hidden || calm && dirty-- <= 0) return; if (!calm) A.clock += dt; draw(dt); if (!calm && raw > 34 && raw < 200) { if (++slow > 60 && dpr > 1) { slow = 0; dpr = Math.max(1, dpr - .3); R.setPixelRatio(dpr); resize(); } } else slow = Math.max(0, slow - .5); }
    /* drag to turn, tap to choose */
    function near(e) { if (!A.targets) return null; var b = cv.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top, best = null, bd = 1e9; A.targets().forEach(function (t) { var q = A.scr(t.at), d = Math.hypot(q.x - x, q.y - y); if (d < (t.r || 40) && d < bd && q.z < 1) { bd = d; best = t; } }); return best; }
    var area = opt.area || cv; area.addEventListener('pointerdown', function (e) { if (e.target.closest('.card,button,a,input,select')) return; drag = { x: e.clientX, t: A.turn }; moved = 0; });
    addEventListener('pointermove', function (e) { if (drag) { moved = Math.max(moved, Math.abs(e.clientX - drag.x)); A.turn = clamp(drag.t - (e.clientX - drag.x) * .005, -1.1, 1.1); dirty = 8; } else if (on && e.pointerType === 'mouse' && e.target === cv) { var t = near(e); if (t !== A.hover) { A.hover = t; dirty = 6; } cv.style.cursor = t ? 'pointer' : ''; } }, { passive: true });
    addEventListener('pointerup', function (e) { if (drag && moved < 7 && e.target.closest && !e.target.closest('.card')) { var t = near(e); if (t && t.go) t.go(); } drag = null; }); addEventListener('pointercancel', function () { drag = null; });
    cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); });
    new ResizeObserver(resize).observe(cv); resize();
    new IntersectionObserver(function (e) { on = e[e.length - 1].isIntersecting; if (on && !id) { last = performance.now(); dirty = 6; id = requestAnimationFrame(frame); } }, { rootMargin: '20% 0px' }).observe(opt.watch || cv);
    return A;
  }
  window.FK = { View: View, V: V, PI: PI, calm: calm, clamp: clamp, mix: mix, hash: hash, sm: sm, back: back, geo: geo, mesh: mesh, model: model, island: island, person: person, ship: ship, mat: M, ribbon: function (a, b, w) { return MK.ribbon(a, b, w); }, Kit: MK.Kit,
    el: function (t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; if (t === 'button') e.type = 'button'; return e; } };
})();
