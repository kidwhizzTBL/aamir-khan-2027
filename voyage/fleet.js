/* Two interactive 3D pieces: a fleet with a company logo on every sail, and a ship's wheel of workstreams. Three.js r160. */
(function () {
  'use strict';
  var T = window.THREE, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function clamp(x, a, b) { return Math.min(b, Math.max(a, x)); }
  function make(canvas) {
    var r = new T.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    r.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); r.outputColorSpace = T.SRGBColorSpace; return r;
  }
  /* Draws only while the canvas is on screen. */
  function run(canvas, draw) {
    var on = false, last = 0, id = 0;
    function tick(n) { id = 0; if (!on) return; var dt = Math.min((n - last) / 1000, .05); last = n; draw(dt); id = requestAnimationFrame(tick); }
    new IntersectionObserver(function (e) { on = e[e.length - 1].isIntersecting; if (on && !id) { last = performance.now(); id = requestAnimationFrame(tick); } }, { rootMargin: '80px' }).observe(canvas);
  }
  function flat(hex, o) { return new T.MeshStandardMaterial(Object.assign({ color: hex, flatShading: true, roughness: .8 }, o || {})); }
  function lights(s) { s.add(new T.HemisphereLight(0xffe9d2, 0x35557a, 2.1)); var d = new T.DirectionalLight(0xffd9ad, 2.3); d.position.set(7, 12, 16); s.add(d); }

  /* ================= the fleet ================= */
  function fleet() {
    var sec = document.getElementById('companies'), canvas = document.getElementById('fleet'); if (!sec || !canvas) return;
    var tabs = [].slice.call(sec.querySelectorAll('.names button')), panels = [].slice.call(sec.querySelectorAll('.co')), N = tabs.length;
    var R = make(canvas), scene = new T.Scene(), cam = new T.PerspectiveCamera(34, 1, .1, 260), W = 1, H = 1, tall = false; lights(scene);
    var HOR = new T.Color(0xf0936f), WAVE = 'float wv(vec2 p,float t){return sin(p.x*.32+t*.9)*.26+sin(p.y*.42-t*.7+p.x*.13)*.24+sin((p.x+p.y)*.85+t*1.3)*.08;}';
    function wave(x, z, t) { return Math.sin(x * .32 + t * .9) * .26 + Math.sin(z * .42 - t * .7 + x * .13) * .24; }

    var U = { t: { value: 0 }, hor: { value: HOR } };
    var g = new T.PlaneGeometry(190, 130, 95, 65); g.rotateX(-Math.PI / 2); g.translate(0, 0, -38);
    var sea = new T.Mesh(g, new T.ShaderMaterial({ uniforms: U, vertexShader: 'uniform float t;varying vec3 w;' + WAVE + 'void main(){vec3 p=position;p.y+=wv(p.xz,t);w=p;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
      fragmentShader: 'uniform vec3 hor;varying vec3 w;void main(){vec3 n=normalize(cross(dFdx(w),dFdy(w)));if(n.y<0.)n=-n;vec3 v=normalize(cameraPosition-w);float d=length(cameraPosition-w);' +
        'vec3 c=mix(vec3(.02,.16,.27),vec3(.05,.42,.47),clamp(n.x*1.7+n.z*1.3+.42,0.,1.));vec3 r=reflect(-v,n);float s=pow(max(dot(r,normalize(vec3(.0,.13,-1.))),0.),26.);c+=vec3(1.,.62,.34)*s*.85;c=mix(c,hor,.10+.90*smoothstep(26.,96.,d));gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}' }));
    scene.add(sea);

    function hullGeo() { /* sections along x: [x, half beam at deck, deck height, keel depth] */
      var s = [[-3.5, .85, 1.25, .1], [-2.6, 1.15, 1.0, -.35], [-.6, 1.3, .8, -.5], [1.4, 1.1, .85, -.45], [2.9, .5, 1.15, -.2], [3.9, .02, 1.5, .5]], p = [], c = [], a = new T.Color(0x9c4f3a), b = new T.Color(0x7a3a34), k = new T.Color(0xf6dfbd), dk = new T.Color(0xc98f5e);
      function tri(A, B, C, col) { [A, B, C].forEach(function (v) { p.push(v[0], v[1], v[2]); c.push(col.r, col.g, col.b); }); } function quad(A, B, C, D, col) { tri(A, B, C, col); tri(A, C, D, col); }
      for (var i = 0; i < s.length - 1; i++) { var m = s[i], n = s[i + 1]; [1, -1].forEach(function (z) {
        var A = [m[0], m[2], m[1] * z], B = [n[0], n[2], n[1] * z], A1 = [m[0], m[2] - .22, m[1] * z * 1.02], B1 = [n[0], n[2] - .22, n[1] * z * 1.02], A2 = [m[0], m[3] + .25, m[1] * z * .66], B2 = [n[0], n[3] + .25, n[1] * z * .66], A3 = [m[0], m[3] - .3, 0], B3 = [n[0], n[3] - .3, 0];
        quad(A, A1, B1, B, k); quad(A1, A2, B2, B1, a); quad(A2, A3, B3, B2, b); }); quad([m[0], m[2] - .14, m[1]], [n[0], n[2] - .14, n[1]], [n[0], n[2] - .14, -n[1]], [m[0], m[2] - .14, -m[1]], dk); }
      var q = s[0]; quad([q[0], q[2], q[1]], [q[0], q[2], -q[1]], [q[0], q[3] + .25, -q[1] * .66], [q[0], q[3] + .25, q[1] * .66], b);
      var G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(p, 3)); G.setAttribute('color', new T.Float32BufferAttribute(c, 3)); G.computeVertexNormals(); return G;
    }
    var SW = 7.6, SH = 4.7, hull = hullGeo(), hullM = new T.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: .85, side: T.DoubleSide }), wood = flat(0x6b4334), gold = flat(0xffb454, { emissive: 0x6a3a08, side: T.DoubleSide }), cream = flat(0xfff3df, { side: T.DoubleSide, emissive: 0x4a3a30 });
    function sailGeo() { var G = new T.PlaneGeometry(SW, SH, 14, 10), p = G.attributes.position; for (var i = 0; i < p.count; i++) { var x = p.getX(i) / (SW / 2), y = p.getY(i) / (SH / 2); p.setZ(i, (1 - x * x) * (1 - y * y * .75) * .85); p.setX(i, p.getX(i) * (1 - .05 * (y + 1) / 2)); p.setY(i, p.getY(i) + (y < 0 ? (1 - x * x) * .22 * -y : 0)); } G.computeVertexNormals(); return G; }
    var sail = sailGeo();
    function tex(draw) { var c = document.createElement('canvas'); c.width = 1024; c.height = Math.round(1024 * SH / SW); draw(c.getContext('2d'), c.width, c.height); var t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = R.capabilities.getMaxAnisotropy(); return t; }
    function seams(x, w, h, col) { x.strokeStyle = col; x.lineWidth = 3; x.setLineDash([14, 12]); x.strokeRect(20, 20, w - 40, h - 40); x.setLineDash([]); }
    function front(img) { return tex(function (x, w, h) { x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); seams(x, w, h, '#e6d8c4'); var k = Math.min(w * .8 / img.naturalWidth, h * .66 / img.naturalHeight), a = img.naturalWidth * k, b = img.naturalHeight * k; x.imageSmoothingQuality = 'high'; x.drawImage(img, (w - a) / 2, (h - b) / 2, a, b); }); }
    function back(big, small) { return tex(function (x, w, h) { x.fillStyle = '#ffb454'; x.fillRect(0, 0, w, h); seams(x, w, h, '#c9782f'); x.fillStyle = '#1b1440'; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; var f = 270; do { f -= 8; x.font = '760 ' + f + 'px Archivo, sans-serif'; } while (x.measureText(big).width > w * .8); x.fillText(big, w / 2, h * .57); f = 72; do { f -= 2; x.font = '620 ' + f + 'px Archivo, sans-serif'; } while (x.measureText(small).width > w * .84); x.fillText(small, w / 2, h * .79); }); }
    var hits = [], ships = tabs.map(function (b, i) {
      var o = new T.Group(), turn = new T.Group(); o.add(turn);
      var h = new T.Mesh(hull, hullM); h.scale.set(1.25, 1.15, 1.25); turn.add(h);
      var mast = new T.Mesh(new T.CylinderGeometry(.09, .15, 8.6, 7), wood); mast.position.y = 4.9; turn.add(mast);
      [7.95, 3.05].forEach(function (y, n) { var yd = new T.Mesh(new T.CylinderGeometry(.075, .075, n ? SW * .98 : SW * .95, 6), wood); yd.rotation.z = Math.PI / 2; yd.position.set(0, y, .1); turn.add(yd); });
      var fm = new T.MeshStandardMaterial({ color: 0xffffff, roughness: 1, emissive: 0xffffff, emissiveIntensity: .42, side: T.FrontSide }), bm = new T.MeshStandardMaterial({ color: 0xffffff, roughness: 1, emissive: 0xffffff, emissiveIntensity: .35, side: T.BackSide });
      var a = new T.Mesh(sail, fm), z = new T.Mesh(sail, bm); a.position.set(0, 5.5, .12); z.position.copy(a.position); turn.add(a, z);
      var jib = new T.BufferGeometry(); jib.setAttribute('position', new T.Float32BufferAttribute([4.9, 1.8, 0, .2, 2.2, .1, .1, 8.6, 0], 3)); jib.computeVertexNormals(); jib = new T.Mesh(jib, cream); jib.position.z = -.35; turn.add(jib);
      var pg = new T.PlaneGeometry(1.7, .55, 6, 1), pp = pg.attributes.position; for (var n = 0; n < pp.count; n++) { var f = (pp.getX(n) + .85) / 1.7; pp.setY(n, pp.getY(n) * (1 - f * .9)); } pg.translate(.85, 0, 0); var pen = new T.Mesh(pg, gold); pen.position.set(0, 9, 0); turn.add(pen);
      var foam = new T.Mesh(new T.RingGeometry(.86, 1, 28), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .32, depthWrite: false })); foam.rotation.x = -Math.PI / 2; foam.scale.set(5.4, 2.1, 1); foam.position.y = .12; o.add(foam);
      var hit = new T.Mesh(new T.BoxGeometry(8.4, 9.4, 2.6), new T.MeshBasicMaterial({ visible: false })); hit.position.y = 4.6; hit.userData.i = i; o.add(hit); hits.push(hit); scene.add(o);
      var img = new Image(); img.onload = function () { fm.map = fm.emissiveMap = front(img); fm.needsUpdate = true; }; img.src = b.dataset.logo;
      function mk() { bm.map = bm.emissiveMap = back(b.dataset.big, b.dataset.small); bm.needsUpdate = true; } (document.fonts && document.fonts.load ? document.fonts.load('760 100px Archivo').then(mk, mk) : mk());
      return { o: o, turn: turn, pen: pen, jib: jib, foam: foam, spin: 0, want: 0, lift: 0, d: 0 };
    });
    /* BackSide mirrors the picture, so flip it once in the shader's UVs. */
    ships.forEach(function (s) { s.turn.children.forEach(function (m) { if (m.material && m.material.side === T.BackSide) { m.geometry = sail.clone(); var u = m.geometry.attributes.uv, p = m.geometry.attributes.position; for (var i = 0; i < u.count; i++) { u.setX(i, 1 - u.getX(i)); p.setZ(i, -p.getZ(i)); } m.geometry.computeVertexNormals(); m.position.z = -.2; } }); });

    /* sun, clouds and gulls */
    var sun = new T.Mesh(new T.CircleGeometry(9, 48), new T.MeshBasicMaterial({ color: 0xffedc9 })); sun.position.set(0, 14, -118); scene.add(sun);
    var hc = document.createElement('canvas'); hc.width = hc.height = 128; var hx = hc.getContext('2d'), gr = hx.createRadialGradient(64, 64, 6, 64, 64, 64); gr.addColorStop(0, 'rgba(255,214,150,.75)'); gr.addColorStop(1, 'rgba(255,170,110,0)'); hx.fillStyle = gr; hx.fillRect(0, 0, 128, 128);
    var halo = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(hc), transparent: true, depthWrite: false })); halo.scale.set(66, 66, 1); halo.position.set(0, 14, -119); scene.add(halo);
    var cm = flat(0xffc9a4, { emissive: 0x7a3f3a }), clouds = [[-46, 25, 1.5], [-24, 33, 1], [31, 29, 1.6], [56, 20, 1.1], [-70, 17, 1.2]].map(function (c) { var q = new T.Group(); for (var n = 0; n < 5; n++) { var m = new T.Mesh(new T.IcosahedronGeometry(2 + (n * 7 % 3) * .8, 0), cm); m.position.set((n - 2) * 2.7, (n % 2) * .8, 0); m.scale.y = .55; q.add(m); } q.position.set(c[0], c[1], -108); q.scale.setScalar(c[2]); scene.add(q); return q; });
    var wing = new T.BufferGeometry(); wing.setAttribute('position', new T.Float32BufferAttribute([0, 0, -.18, 0, 0, .18, 1.3, .25, 0], 3)); wing.computeVertexNormals(); var wm = new T.MeshBasicMaterial({ color: 0xfff6e8, side: T.DoubleSide });
    var gulls = [0, 1, 2, 3, 4].map(function (n) { var q = new T.Group(), l = new T.Mesh(wing, wm), r = new T.Mesh(wing, wm); l.scale.x = -1; q.add(l, r); q.userData = { l: l, r: r, n: n }; scene.add(q); return q; });

    var cur = 0, goal = 0, active = 0, t = 0, over = -1, mx = 0, my = 0, sx = 0, sy = 0, drag = null, held = false;
    function wrap(d) { d = ((d % N) + N) % N; return d > N / 2 ? d - N : d; }
    function show(i) { active = i; tabs.forEach(function (b, n) { b.setAttribute('aria-pressed', n === i); panels[n].hidden = n !== i; }); var b = tabs[i], p = b.parentNode.parentNode; if (p.scrollWidth > p.clientWidth) p.scrollTo({ left: b.offsetLeft - p.clientWidth / 2 + b.offsetWidth / 2, behavior: calm ? 'auto' : 'smooth' }); ships.forEach(function (s, n) { if (n !== i) s.want = 0; }); }
    function pick(i) { goal = Math.round(cur) + wrap(i - Math.round(cur)); if (i !== active) { show(i); ships[i].lift = 1; } }
    function step(n) { pick(((active + n) % N + N) % N); }
    tabs.forEach(function (b, i) { b.addEventListener('click', function () { pick(i); }); });
    document.getElementById('prev').addEventListener('click', function () { step(-1); }); document.getElementById('next').addEventListener('click', function () { step(1); });
    var ray = new T.Raycaster(), pt = new T.Vector2();
    function at(e) { var r = canvas.getBoundingClientRect(); pt.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(pt, cam); var h = ray.intersectObjects(hits)[0]; return h ? h.object.userData.i : -1; }
    canvas.addEventListener('pointerdown', function (e) { if (e.button) return; drag = { x: e.clientX, c: cur, m: 0 }; });
    addEventListener('pointermove', function (e) { if (drag) { var dx = e.clientX - drag.x; drag.m = Math.max(drag.m, Math.abs(dx)); if (drag.m > 6) { held = true; goal = drag.c - dx / (tall ? 150 : 230); canvas.classList.add('grab'); } } });
    canvas.addEventListener('pointermove', function (e) { var r = canvas.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width * 2 - 1; my = (e.clientY - r.top) / r.height * 2 - 1; if (e.pointerType === 'mouse' && !drag) { over = at(e); canvas.style.cursor = over > -1 ? 'pointer' : ''; } });
    canvas.addEventListener('pointerleave', function () { mx = my = 0; over = -1; });
    function drop(e) { if (!drag) return; var m = drag.m; drag = null; canvas.classList.remove('grab'); if (held) { held = false; goal = Math.round(goal); var i = ((goal % N) + N) % N; if (i !== active) { show(i); ships[i].lift = 1; } } else if (e.type === 'pointerup' && m <= 6) { var h = at(e); if (h === active) flip(); else if (h > -1) pick(h); } }
    addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
    function flip() { var s = ships[active]; s.want = s.want ? 0 : Math.PI; }
    document.getElementById('flip').addEventListener('click', flip);
    canvas.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') step(-1); else if (e.key === 'ArrowRight') step(1); else if (e.key === 'Enter' || e.key === ' ') { flip(); } else return; e.preventDefault(); });

    function size() { W = canvas.clientWidth; H = canvas.clientHeight; if (!W) return; tall = W / H < 1.1; R.setSize(W, H, false); cam.aspect = W / H; cam.fov = tall ? 40 : 34; cam.updateProjectionMatrix(); }
    addEventListener('resize', size); size(); sec.classList.add('live'); size(); show(0);
    run(canvas, function (dt) {
      if (canvas.clientWidth !== W || canvas.clientHeight !== H) size();
      if (!calm) t += dt; U.t.value = t; var k = calm ? 1 : 1 - Math.exp(-dt * 4.2); cur += (goal - cur) * k; sx += ((calm ? 0 : mx) - sx) * k * .6; sy += ((calm ? 0 : my) - sy) * k * .6;
      ships.forEach(function (s, i) {
        var d = wrap(i - cur), a = Math.abs(d), far = Math.pow(a, .9), x = Math.sign(d) * far * (tall ? 7.4 : 9.6), z = -far * 7.5 + (1 - Math.min(1, a)) * 2, y = wave(x, z, t);
        s.lift *= Math.exp(-dt * 2.2); s.spin += (s.want - s.spin) * k; s.o.visible = a < 5.4; s.o.scale.setScalar(clamp((5.4 - a) * 1.6, .001, 1));
        s.o.position.set(x, y - .1 + s.lift * Math.sin(t * 5) * .3, z); s.o.rotation.set(Math.sin(t * .8 + i) * .02, clamp(-d * .16, -.5, .5) - (a < 1 ? sx * .22 : 0), Math.sin(t * .95 + i * 1.7) * .028 + s.lift * .05); s.turn.rotation.y = s.spin; var js = Math.cos(s.spin); s.jib.visible = js > .02; s.jib.scale.setScalar(Math.max(.01, js)); 
        var h = over === i && a > .5 ? 1.05 : 1; s.turn.scale.setScalar(s.turn.scale.x + (h - s.turn.scale.x) * k); s.pen.rotation.y = Math.sin(t * 2.3 + i) * .35; s.foam.material.opacity = .24 + Math.sin(t * 1.6 + i) * .08;
      });
      clouds.forEach(function (c, n) { c.position.x += dt * (calm ? 0 : .25 + n * .05); if (c.position.x > 90) c.position.x = -90; });
      gulls.forEach(function (q) { var n = q.userData.n, a = t * .16 + n * 1.3, f = Math.sin(t * 5 + n) * .45; q.position.set(Math.cos(a) * 17, 11.6 + Math.sin(a * 2 + n) * 1.2, -16 + Math.sin(a) * 9); q.rotation.y = -a; q.userData.l.rotation.z = -f; q.userData.r.rotation.z = f; });
      cam.position.set(sx * 1.6, (tall ? 6.4 : 5.6) - sy * .7, tall ? 27 : 23.5); cam.lookAt(0, tall ? 5.6 : 5.3, 0); R.render(scene, cam);
    });
    window.__fleet = { pick: pick, flip: flip, active: function () { return active; }, set: function (i) { cur = goal = i; show(i); }, info: function () { return R.info.render; } };
  }

  /* ================= the wheel ================= */
  function wheel() {
    var sec = document.getElementById('build'), canvas = document.getElementById('wheel'); if (!sec || !canvas) return;
    var items = [].slice.call(sec.querySelectorAll('details')), N = items.length, A = Math.PI * 2 / N;
    var R = make(canvas), scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, .1, 60), W = 0, H = 0; lights(scene); cam.position.set(0, 0, 13.4);
    var rig = new T.Group(), wh = new T.Group(); rig.add(wh); scene.add(rig);
    var wood = flat(0xa9633f, { roughness: .6 }), dark = flat(0x7d4433, { roughness: .6 }), brass = flat(0xffc062, { metalness: .55, roughness: .35, emissive: 0x4a2a06 });
    [[2.05, .27, wood], [1.78, .07, brass], [2.33, .07, brass]].forEach(function (r) { wh.add(new T.Mesh(new T.TorusGeometry(r[0], r[1], 8, 60), r[2])); });
    var hub = new T.Mesh(new T.CylinderGeometry(.62, .7, .55, 20), dark); hub.rotation.x = Math.PI / 2; wh.add(hub); var cap = new T.Mesh(new T.CylinderGeometry(.36, .44, .8, 20), brass); cap.rotation.x = Math.PI / 2; wh.add(cap);
    var prof = [[.1, 0], [.15, .12], [.1, .22], [.17, .42], [.2, .62], [.15, .85], [.08, .96], [0, 1]].map(function (p) { return new T.Vector2(p[0], p[1]); }), hits = [];
    var grips = items.map(function (_, i) { var a = new T.Group(), sp = new T.Mesh(new T.CylinderGeometry(.085, .12, 1.4, 8), wood), m = flat(0xa9633f, { roughness: .5 }), h = new T.Mesh(new T.LatheGeometry(prof, 12), m), k = new T.Mesh(new T.CylinderGeometry(.16, .16, .1, 12), brass), hit = new T.Mesh(new T.CylinderGeometry(.42, .34, 1.7, 8), new T.MeshBasicMaterial({ visible: false })); sp.position.y = 1.2; h.position.y = 2.36; k.position.y = 2.05; k.scale.set(1, 6, 1); hit.position.y = 2.6; hit.userData.i = i; a.add(sp, h, k, hit); a.rotation.z = Math.PI / 2 - (i * A); a.rotation.z -= Math.PI / 2; hits.push(hit); wh.add(a); return m; });
    var mark = new T.Mesh(new T.ConeGeometry(.17, .42, 4), brass); mark.position.set(0, 3.86, 0); mark.rotation.z = Math.PI; rig.add(mark);
    var ang = 0, goal = 0, act = 0, t = 0, mx = 0, my = 0, sx = 0, sy = 0, drag = null, quiet = false, on = new T.Color(0xffb454), off = new T.Color(0xa9633f);
    function wrap(a) { a = (a + Math.PI) % (Math.PI * 2); if (a < 0) a += Math.PI * 2; return a - Math.PI; }
    function open(i) { act = i; if (!items[i].open) items[i].open = true; items.forEach(function (d, n) { if (n !== i && d.open) d.open = false; }); }
    items.forEach(function (d, i) { d.addEventListener('toggle', function () { if (d.open && act !== i) { goal = ang + wrap(i * A - ang); open(i); } }); });
    var ray = new T.Raycaster(), p = new T.Vector2();
    function pol(e) { var r = canvas.getBoundingClientRect(); return Math.atan2(-(e.clientY - r.top - r.height / 2), e.clientX - r.left - r.width / 2); }
    canvas.addEventListener('pointerdown', function (e) { if (e.button) return; drag = { a: pol(e), m: 0, x: e.clientX, y: e.clientY }; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', function (e) { var r = canvas.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width * 2 - 1; my = (e.clientY - r.top) / r.height * 2 - 1; if (!drag) return; var a = pol(e), d = wrap(a - drag.a); drag.a = a; drag.m = Math.max(drag.m, Math.hypot(e.clientX - drag.x, e.clientY - drag.y)); if (drag.m > 5) { goal += d; var i = ((Math.round(goal / A) % N) + N) % N; if (i !== act) open(i); canvas.classList.add('grab'); } });
    function drop(e) { if (!drag) return; var m = drag.m; drag = null; canvas.classList.remove('grab'); if (m > 5) goal = Math.round(goal / A) * A; else if (e.type === 'pointerup') { var r = canvas.getBoundingClientRect(); p.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(p, cam); var h = ray.intersectObjects(hits)[0]; var i = h ? h.object.userData.i : (act + 1) % N; goal = ang + wrap(i * A - ang); open(i); } }
    canvas.addEventListener('pointerup', drop); canvas.addEventListener('pointercancel', drop); canvas.addEventListener('pointerleave', function () { mx = my = 0; });
    canvas.addEventListener('keydown', function (e) { var n = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!n) return; e.preventDefault(); var i = (act + n + N) % N; goal = ang + wrap(i * A - ang); open(i); });
    function size() { W = canvas.clientWidth; H = canvas.clientHeight; if (!W) return; R.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); }
    sec.classList.add('live'); size(); open(0);
    run(canvas, function (dt) {
      if (canvas.clientWidth !== W || canvas.clientHeight !== H) size(); t += dt; var k = calm ? 1 : 1 - Math.exp(-dt * 6); ang += (goal - ang) * k; sx += ((calm ? 0 : mx) - sx) * k * .4; sy += ((calm ? 0 : my) - sy) * k * .4;
      wh.rotation.z = ang + (calm || drag ? 0 : Math.sin(t * .7) * .018); rig.rotation.set(-.2 + sy * .22, .26 + sx * .3, 0); grips.forEach(function (m, i) { m.color.lerp(i === act ? on : off, k); m.emissive.setHex(i === act ? 0x7a3d06 : 0x000000); }); R.render(scene, cam);
    });
    window.__wheel = { open: function (i) { goal = ang + wrap(i * A - ang); open(i); }, act: function () { return act; } };
  }
  if (T) [fleet, wheel].forEach(function (f) { try { f(); } catch (e) { console.warn('3D view unavailable', e); } });
})();
