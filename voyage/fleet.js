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
    var IDS = panels.map(function (p) { return p.id.slice(3); }), pop = document.getElementById('pop'), flipB = document.getElementById('flip');
    var boxM = flat(0x7a4a2c), bandM = flat(0xffb454, { emissive: 0x5a3208 }), glowM = new T.MeshBasicMaterial({ color: 0xffe2a0, transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide });
    var lidG = new T.CylinderGeometry(.4, .4, 1.1, 10, 1, false, 0, Math.PI); lidG.rotateZ(Math.PI / 2); lidG.translate(0, 0, .4); var beamG = new T.CylinderGeometry(.8, .42, 1.7, 14, 1, true); beamG.translate(0, .85, 0);
    var bcv = document.createElement('canvas'); bcv.width = 4; bcv.height = 64; var bx = bcv.getContext('2d'), bg = bx.createLinearGradient(0, 0, 0, 64); bg.addColorStop(0, '#000'); bg.addColorStop(.55, '#4a3a18'); bg.addColorStop(1, '#ffd98a'); bx.fillStyle = bg; bx.fillRect(0, 0, 4, 64); glowM.map = new T.CanvasTexture(bcv);
    function chest(n) { /* a box, a lid on a hinge, and light that comes out when it opens */
      var q = new T.Group(), b = new T.Mesh(new T.BoxGeometry(1.1, .62, .8), boxM), l = new T.Group(), k = new T.Mesh(new T.BoxGeometry(.2, .3, .1), bandM), g = new T.Mesh(beamG, glowM.clone());
      b.position.y = .31; l.add(new T.Mesh(lidG, boxM)); [-.36, .36].forEach(function (x) { var v = new T.Mesh(new T.BoxGeometry(.1, .66, .84), bandM); v.position.set(x, .31, 0); q.add(v); }); l.position.set(0, .62, -.4); k.position.set(0, .56, .44); g.position.y = .6; g.visible = false;
      var hit = new T.Mesh(new T.BoxGeometry(1.25, 1.5, 1.2), new T.MeshBasicMaterial({ visible: false })); hit.position.y = .6; hit.userData.c = n; q.add(b, l, k, g, hit); return { g: q, lid: l, beam: g, hit: hit, open: 0, want: 0 };
    }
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
      var nb = panels[i].querySelectorAll('.chests button').length, ch = []; for (var c = 0; c < nb; c++) { var q = chest(c); q.g.position.set((c - (nb - 1) / 2) * 1.42 + .1, .92, 1.02); turn.add(q.g); ch.push(q); }
      var F = [[b.dataset.big, b.dataset.small]]; [].forEach.call(panels[i].querySelectorAll('.facts > div'), function (d) { var v = d.querySelector('dd').textContent, w = d.querySelector('dt').textContent, num = function (x) { return x.replace(/\D/g, ''); }; if (num(v) !== num(b.dataset.big)) F.push([v, w]); });
      return { o: o, turn: turn, pen: pen, jib: jib, foam: foam, fm: fm, bm: bm, ch: ch, F: F, k: 0, face: 0, spin: 0, want: 0, lift: 0, d: 0, on: 1 };
    });
    /* BackSide mirrors the picture, so flip it once in the shader's UVs. */
    ships.forEach(function (s) { s.turn.children.forEach(function (m) { if (m.material === s.bm) { m.geometry = sail.clone(); var u = m.geometry.attributes.uv, p = m.geometry.attributes.position; for (var i = 0; i < u.count; i++) { u.setX(i, 1 - u.getX(i)); p.setZ(i, -p.getZ(i)); } m.geometry.computeVertexNormals(); m.position.z = -.2; } }); });

    /* sun, clouds and gulls */
    var sun = new T.Mesh(new T.CircleGeometry(9, 48), new T.MeshBasicMaterial({ color: 0xffedc9 })); sun.position.set(0, 14, -118); scene.add(sun);
    var hc = document.createElement('canvas'); hc.width = hc.height = 128; var hx = hc.getContext('2d'), gr = hx.createRadialGradient(64, 64, 6, 64, 64, 64); gr.addColorStop(0, 'rgba(255,214,150,.75)'); gr.addColorStop(1, 'rgba(255,170,110,0)'); hx.fillStyle = gr; hx.fillRect(0, 0, 128, 128);
    var halo = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(hc), transparent: true, depthWrite: false })); halo.scale.set(66, 66, 1); halo.position.set(0, 14, -119); scene.add(halo);
    var cm = flat(0xffc9a4, { emissive: 0x7a3f3a }), clouds = [[-46, 25, 1.5], [-24, 33, 1], [31, 29, 1.6], [56, 20, 1.1], [-70, 17, 1.2]].map(function (c) { var q = new T.Group(); for (var n = 0; n < 5; n++) { var m = new T.Mesh(new T.IcosahedronGeometry(2 + (n * 7 % 3) * .8, 0), cm); m.position.set((n - 2) * 2.7, (n % 2) * .8, 0); m.scale.y = .55; q.add(m); } q.position.set(c[0], c[1], -108); q.scale.setScalar(c[2]); scene.add(q); return q; });
    var wing = new T.BufferGeometry(); wing.setAttribute('position', new T.Float32BufferAttribute([0, 0, -.18, 0, 0, .18, 1.3, .25, 0], 3)); wing.computeVertexNormals(); var wm = new T.MeshBasicMaterial({ color: 0xfff6e8, side: T.DoubleSide });
    var gulls = [0, 1, 2, 3, 4].map(function (n) { var q = new T.Group(), l = new T.Mesh(wing, wm), r = new T.Mesh(wing, wm); l.scale.x = -1; q.add(l, r); q.userData = { l: l, r: r, n: n }; scene.add(q); return q; });

    /* harbour lights: a string of bulbs from mast to mast, along the selected skill */
    var BN = 16, bulbs = new T.InstancedMesh(new T.SphereGeometry(.17, 8, 6), new T.MeshBasicMaterial({ color: 0xffffff }), BN * (N - 1)), bo = new T.Object3D(), bc = new T.Color(), route = null; bulbs.frustumCulled = false; bulbs.visible = false; scene.add(bulbs);
    var penOn = flat(0x5cf0dc, { emissive: 0x1d8f86, side: T.DoubleSide });

    var cur = 0, goal = 0, active = 0, t = 0, over = -1, mx = 0, my = 0, sx = 0, sy = 0, drag = null, held = false, overC = -1;
    function wrap(d) { d = ((d % N) + N) % N; return d > N / 2 ? d - N : d; }
    function show(i) { active = i; tabs.forEach(function (b, n) { b.setAttribute('aria-pressed', n === i); panels[n].hidden = n !== i; }); var b = tabs[i], p = b.parentNode.parentNode; if (p.scrollWidth > p.clientWidth) p.scrollTo({ left: b.offsetLeft - p.clientWidth / 2 + b.offsetWidth / 2, behavior: calm ? 'auto' : 'smooth' }); ships.forEach(function (s, n) { if (n !== i) { s.want = Math.round(s.want / 6.283185307) * 6.283185307; s.k = 0; s.ch.forEach(function (c) { c.want = 0; }); } }); pop.hidden = true; label(); mark(); }
    function pick(i) { goal = Math.round(cur) + wrap(i - Math.round(cur)); if (i !== active) { show(i); ships[i].lift = 1; } }
    function step(n) { stop(); pick(((active + n) % N + N) % N); }
    tabs.forEach(function (b, i) { b.addEventListener('click', function () { stop(); pick(i); }); });
    document.getElementById('prev').addEventListener('click', function () { step(-1); }); document.getElementById('next').addEventListener('click', function () { step(1); });
    var ray = new T.Raycaster(), pt = new T.Vector2();
    function chestAt(e) { var r = canvas.getBoundingClientRect(); pt.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(pt, cam); var h = ray.intersectObjects(ships[active].ch.map(function (c) { return c.hit; }))[0]; return h ? h.object.userData.c : -1; }
    function at(e) { var r = canvas.getBoundingClientRect(); pt.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(pt, cam); var h = ray.intersectObjects(hits)[0]; return h ? h.object.userData.i : -1; }
    canvas.addEventListener('pointerdown', function (e) { if (e.button) return; stop(); drag = { x: e.clientX, c: cur, m: 0 }; });
    addEventListener('pointermove', function (e) { if (drag) { var dx = e.clientX - drag.x; drag.m = Math.max(drag.m, Math.abs(dx)); if (drag.m > 6) { held = true; goal = drag.c - dx / (tall ? 150 : 230); canvas.classList.add('grab'); } } });
    canvas.addEventListener('pointermove', function (e) { var r = canvas.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width * 2 - 1; my = (e.clientY - r.top) / r.height * 2 - 1; if (e.pointerType === 'mouse' && !drag) { overC = chestAt(e); over = overC > -1 ? -1 : at(e); canvas.style.cursor = over > -1 || overC > -1 ? 'pointer' : ''; } });
    canvas.addEventListener('pointerleave', function () { mx = my = 0; over = -1; });
    function drop(e) { if (!drag) return; var m = drag.m; drag = null; canvas.classList.remove('grab'); if (held) { held = false; goal = Math.round(goal); var i = ((goal % N) + N) % N; if (i !== active) { show(i); ships[i].lift = 1; } } else if (e.type === 'pointerup' && m <= 6) { var cc = chestAt(e), h = cc < 0 ? at(e) : -1; if (cc > -1) story(cc, true); else if (h === active) flip(); else if (h > -1) pick(h); } }
    addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
    /* each turn shows the next number on the back of the sail, then the logo again */
    function label() { var s = ships[active]; flipB.textContent = !s.k ? 'Turn the ship around' : s.k < s.F.length ? 'Turn again for the next number' : 'Turn back to the logo'; }
    function flip() { var s = ships[active], was = s.k; s.k = (s.k + 1) % (s.F.length + 1); s.want += !s.k || !was ? Math.PI : Math.PI * 2; s.lift = .5; label(); }
    function face(s) { if (s.k && s.face !== s.k - 1 && (calm || Math.cos(s.spin) > .1)) { s.face = s.k - 1; var f = s.F[s.face], o = s.bm.map; s.bm.map = s.bm.emissiveMap = back(f[0], f[1]); s.bm.needsUpdate = true; if (o) o.dispose(); } }

    /* the chests and their stories */
    function story(n, loud) {
      var P = panels[active], S = P.querySelectorAll('.stories section'); [].forEach.call(P.querySelectorAll('.chests button'), function (b, j) { b.setAttribute('aria-expanded', j === n); }); [].forEach.call(S, function (x, j) { x.hidden = j !== n; });
      ships[active].ch.forEach(function (c, j) { c.want = j === n ? 1 : 0; }); pop.hidden = !loud; if (!loud) return;
      pop.querySelector('b').textContent = S[n].querySelector('h4').textContent; pop.querySelector('span').textContent = S[n].querySelectorAll('dd')[2].textContent; pop.style.animation = 'none'; void pop.offsetWidth; pop.style.animation = '';
    }
    panels.forEach(function (P) { [].forEach.call(P.querySelectorAll('.chests button'), function (b, n) { b.addEventListener('click', function () { story(n); }); }); [].forEach.call(P.querySelectorAll('.stories section'), function (x, n) { x.hidden = n > 0; }); });
    pop.querySelector('button').addEventListener('click', function () { pop.hidden = true; var h = panels[active].querySelector('.cargo'); h.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' }); var b = h.querySelector('[aria-expanded=true]'); if (b) b.focus({ preventScroll: true }); });

    /* one skill, from ship to ship */
    var box = document.getElementById('thread'), SK = [].slice.call(box.querySelectorAll('.skills button')), sail = 0;
    function stop() { if (sail) { clearInterval(sail); sail = 0; [].forEach.call(box.querySelectorAll('.sailit'), function (b) { b.textContent = 'Sail this route'; }); } }
    function mark() { var b = document.querySelector('#thread .route:not([hidden])'); if (!b) return; [].forEach.call(b.querySelectorAll('li button'), function (b) { if (b.dataset.s !== IDS[active]) { b.removeAttribute('aria-current'); return; } b.setAttribute('aria-current', 'true'); var o = b.closest('ol'), l = b.parentNode; if (o.scrollWidth > o.clientWidth) o.scrollTo({ left: l.offsetLeft - o.offsetLeft - o.clientWidth / 2 + l.offsetWidth / 2, behavior: calm ? 'auto' : 'smooth' }); }); }
    function thread(id, keep) {
      stop(); if (!keep && SK.some(function (b) { return b.dataset.k === id && b.getAttribute('aria-pressed') === 'true'; })) id = '';
      SK.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.k === id); }); [].forEach.call(box.querySelectorAll('.route'), function (r) { r.hidden = r.id !== 'r-' + id; });
      var r = id && document.getElementById('r-' + id); route = r ? [].map.call(r.querySelectorAll('li button'), function (b) { return IDS.indexOf(b.dataset.s); }).sort(function (a, b) { return a - b; }) : null;
      ships.forEach(function (s, i) { s.on = !route || route.indexOf(i) > -1 ? 1 : 0; s.pen.material = route && s.on ? penOn : gold; tabs[i].classList.toggle('has', !!route && s.on === 1); }); bulbs.visible = !!route;
      if (route && route.indexOf(active) < 0) pick(route.slice().sort(function (a, b) { return Math.abs(wrap(a - active)) - Math.abs(wrap(b - active)); })[0]); mark();
    }
    SK.forEach(function (b) { b.addEventListener('click', function () { thread(b.dataset.k); }); });
    box.addEventListener('click', function (e) {
      var b = e.target.closest('li button'); if (b) { stop(); pick(IDS.indexOf(b.dataset.s)); return; } var g = e.target.closest('.sailit'); if (!g) return; if (sail) { stop(); return; }
      var L = [].map.call(g.closest('.route').querySelectorAll('li button'), function (q) { return IDS.indexOf(q.dataset.s); }), n = 0; canvas.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' }); pick(L[0]); g.textContent = 'Stop'; sail = setInterval(function () { n++; if (n >= L.length) { stop(); return; } pick(L[n]); }, 3000);
    });
    flipB.addEventListener('click', flip);
    canvas.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') step(-1); else if (e.key === 'ArrowRight') step(1); else if (e.key === 'Enter' || e.key === ' ') { flip(); } else if ((e.key === 'c' || e.key === 'C') && !e.metaKey && !e.ctrlKey) { var o = -1; ships[active].ch.forEach(function (c, j) { if (c.want) o = j; }); story((o + 1) % ships[active].ch.length, true); } else return; e.preventDefault(); });

    function size() { W = canvas.clientWidth; H = canvas.clientHeight; if (!W) return; tall = W / H < 1.1; R.setSize(W, H, false); cam.aspect = W / H; cam.fov = tall ? 40 : 34; cam.updateProjectionMatrix(); }
    addEventListener('resize', size); size(); sec.classList.add('live'); size(); show(0);
    run(canvas, function (dt) {
      if (canvas.clientWidth !== W || canvas.clientHeight !== H) size();
      if (!calm) t += dt; U.t.value = t; var k = calm ? 1 : 1 - Math.exp(-dt * 4.2); cur += (goal - cur) * k; sx += ((calm ? 0 : mx) - sx) * k * .6; sy += ((calm ? 0 : my) - sy) * k * .6;
      ships.forEach(function (s, i) {
        var d = wrap(i - cur), a = Math.abs(d), far = Math.pow(a, .9), x = Math.sign(d) * far * (tall ? 7.4 : 9.6), z = -far * 7.5 + (1 - Math.min(1, a)) * 2, y = wave(x, z, t);
        s.lift *= Math.exp(-dt * 2.2); s.spin += (s.want - s.spin) * k; s.o.visible = a < 5.4; s.o.scale.setScalar(clamp((5.4 - a) * 1.6, .001, 1));
        s.o.position.set(x, y - .1 + s.lift * Math.sin(t * 5) * .3, z); s.o.rotation.set(Math.sin(t * .8 + i) * .02, clamp(-d * .16, -.5, .5) - (a < 1 ? sx * .22 : 0), Math.sin(t * .95 + i * 1.7) * .028 + s.lift * .05); s.turn.rotation.y = s.spin; var js = Math.cos(s.spin); s.jib.visible = js > .02; s.jib.scale.setScalar(Math.max(.01, js)); 
        var h = over === i && a > .5 ? 1.05 : 1; s.turn.scale.setScalar(s.turn.scale.x + (h - s.turn.scale.x) * k); s.pen.rotation.y = Math.sin(t * 2.3 + i) * .35; s.foam.material.opacity = .24 + Math.sin(t * 1.6 + i) * .08; face(s);
        s.fm.emissiveIntensity += ((s.on ? .42 : .07) - s.fm.emissiveIntensity) * k; s.fm.color.setScalar(s.fm.color.r + ((s.on ? 1 : .34) - s.fm.color.r) * k);
        s.ch.forEach(function (c, n) { c.open += (c.want - c.open) * k; c.lid.rotation.x = -c.open * 1.15; c.beam.visible = c.open > .03; c.beam.material.opacity = c.open * (.6 + Math.sin(t * 3) * .06); var y0 = .92 + (calm ? 0 : i === active && overC === n && !drag ? .16 : i === active && !c.want ? Math.max(0, Math.sin(t * 1.7 - n * .55)) * .06 : 0); c.g.position.y += (y0 - c.g.position.y) * k; });
      });
      if (route) { for (var q = 0, m = 0; q < N - 1; q++) { var ra = route[q], rb = route[q + 1], ok = rb !== undefined && Math.abs(wrap(rb - cur) - wrap(ra - cur) - (rb - ra)) < .01, A = ok && ships[ra].o.position, B = ok && ships[rb].o.position;
        for (var j = 0; j < BN; j++, m++) { var f = j / (BN - 1), w = calm ? 0 : Math.max(0, Math.cos((f + q - t * .5) * 6.2832)); if (ok) bo.position.set(A.x + (B.x - A.x) * f, A.y + (B.y - A.y) * f + 9.15 - Math.sin(f * 3.1416) * 1.5, A.z + (B.z - A.z) * f + .2); bo.scale.setScalar(ok ? 1 + w * .5 : .0001); bo.updateMatrix(); bulbs.setMatrixAt(m, bo.matrix); bulbs.setColorAt(m, bc.setRGB(.2 + w * .8, .8 + w * .1, .7 - w * .2)); } } bulbs.instanceMatrix.needsUpdate = true; bulbs.instanceColor.needsUpdate = true; }
      clouds.forEach(function (c, n) { c.position.x += dt * (calm ? 0 : .25 + n * .05); if (c.position.x > 90) c.position.x = -90; });
      gulls.forEach(function (q) { var n = q.userData.n, a = t * .16 + n * 1.3, f = Math.sin(t * 5 + n) * .45; q.position.set(Math.cos(a) * 17, 11.6 + Math.sin(a * 2 + n) * 1.2, -16 + Math.sin(a) * 9); q.rotation.y = -a; q.userData.l.rotation.z = -f; q.userData.r.rotation.z = f; });
      cam.position.set(sx * 1.6, (tall ? 6.4 : 5.6) - sy * .7, tall ? 27 : 23.5); cam.lookAt(0, tall ? 5.6 : 5.3, 0); R.render(scene, cam);
    });
    var MAP = { jpm1: 'jpmc', jpm2: 'jpmc', ltsb: 'lbg', ltsb0: 'lbg' };
    window.__fleet = { story: story, ship: function (id) { id = MAP[id] || id; return IDS.indexOf(id) > -1 ? id : ''; }, has: function (id) { return !!document.getElementById('r-' + id); }, go: function (id) { pick(IDS.indexOf(id)); sec.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); }, thread: function (id, jump) { thread(id, true); if (jump) sec.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); },  pick: pick, flip: flip, active: function () { return active; }, set: function (i) { cur = goal = i; show(i); }, info: function () { return R.info.render; } };
  }

  /* ================= the wheel: turn it, and the ship steers to a port. Ten ports, ten types of work ================= */
  function wheel() {
    var sec = document.getElementById('build'), canvas = document.getElementById('wheel'); if (!sec || !canvas) return;
    var items = [].slice.call(sec.querySelectorAll('details')), N = items.length, A = Math.PI * 2 / N, SHORT = ['Governance', 'Review Board', 'AI strategy', 'AI trust', 'Data', 'Portfolio', 'Resilience', 'Tooling', 'Leadership', 'Delivery'], HUE = ['#ffb454', '#ff94b6', '#5cdcc9', '#b9a4ff', '#6cc4ff', '#ffa57c', '#ff7f6b', '#8fa4ff', '#fff1d8', '#5cf0dc'];
    var R = make(canvas), W = 0, H = 0; R.autoClear = false;
    /* the sea that you see from the deck */
    var world = new T.Scene(), eye = new T.PerspectiveCamera(44, 1, .1, 240); world.add(new T.HemisphereLight(0xffe9d2, 0x4a5a8a, 2.2)); var key = new T.DirectionalLight(0xffd9ad, 2); world.add(key, key.target);
    var U = { t: { value: 0 }, hor: { value: new T.Color(0xf0936f) }, sun: { value: new T.Vector3(0, .13, -1).normalize() } }, wave = 'float wv(vec2 p,float t){return sin(p.x*.32+t*.9)*.26+sin(p.y*.42-t*.7+p.x*.13)*.24+sin((p.x+p.y)*.85+t*1.3)*.08;}';
    var sg = new T.PlaneGeometry(200, 200, 100, 100); sg.rotateX(-Math.PI / 2);
    world.add(new T.Mesh(sg, new T.ShaderMaterial({ uniforms: U, vertexShader: 'uniform float t;varying vec3 w;' + wave + 'void main(){vec3 p=position;p.y+=wv(p.xz,t);w=p;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}', fragmentShader: 'uniform vec3 hor;uniform vec3 sun;varying vec3 w;void main(){vec3 n=normalize(cross(dFdx(w),dFdy(w)));if(n.y<0.)n=-n;vec3 v=normalize(cameraPosition-w);float d=length(cameraPosition-w);vec3 c=mix(vec3(.02,.16,.27),vec3(.05,.42,.47),clamp(n.x*1.7+n.z*1.3+.42,0.,1.));float s=pow(max(dot(reflect(-v,n),sun),0.),26.);c+=vec3(1.,.62,.34)*s*.85;c=mix(c,hor,.08+.9*smoothstep(24.,92.,d));gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}' })));
    function shine(rgb, a) { var c = document.createElement('canvas'), x; c.width = c.height = 128; x = c.getContext('2d'); var g = x.createRadialGradient(64, 64, 2, 64, 64, 64); g.addColorStop(0, 'rgba(' + rgb + ',' + a + ')'); g.addColorStop(1, 'rgba(' + rgb + ',0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new T.CanvasTexture(c); }
    var sky = new T.Group(); world.add(sky); var sun = new T.Mesh(new T.CircleGeometry(7, 40), new T.MeshBasicMaterial({ color: 0xffedc9 })), halo = new T.Sprite(new T.SpriteMaterial({ map: shine('255,204,140', .8), transparent: true, depthWrite: false })); sun.position.set(0, 10, -110); halo.position.set(0, 10, -111); halo.scale.set(56, 56, 1); sky.add(halo, sun);
    var cm = flat(0xffc9a4, { emissive: 0x7a3f3a }); for (var c = 0; c < 12; c++) { var cg = new T.Group(), ca = c / 12 * 6.2832 + .3; for (var n = 0; n < 4; n++) { var cb = new T.Mesh(new T.IcosahedronGeometry(2 + (n * 7 % 3) * .7, 0), cm); cb.position.set((n - 1.5) * 2.7, (n % 2) * .8, 0); cb.scale.y = .5; cg.add(cb); } cg.position.set(Math.sin(ca) * 100, 21 + c * 5 % 9, -Math.cos(ca) * 100); cg.rotation.y = -ca; world.add(cg); }
    function sign(i) { var c = document.createElement('canvas'), x = c.getContext('2d'), f = 58; c.width = 512; c.height = 176; x.font = '700 ' + f + 'px Archivo,system-ui,sans-serif'; while (x.measureText(SHORT[i]).width > 440) x.font = '700 ' + (f -= 2) + 'px Archivo,system-ui,sans-serif'; x.fillStyle = '#0c1538'; x.beginPath(); x.roundRect ? x.roundRect(6, 6, 500, 132, 26) : x.rect(6, 6, 500, 132); x.fill(); x.lineWidth = 6; x.strokeStyle = HUE[i]; x.stroke(); x.beginPath(); x.moveTo(236, 138); x.lineTo(276, 138); x.lineTo(256, 170); x.fillStyle = HUE[i]; x.fill(); x.fillStyle = '#fdf6ec'; x.textAlign = 'center'; x.fillText(SHORT[i], 256, 92); var t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; }
    var spot = shine('255,226,160', .95), D = 30, ports = items.map(function (_, i) {
      var g = new T.Group(), a = i * A, col = new T.Color(HUE[i]).getHex(), sand = flat(0xe9cd9c), rock = flat(0x86697a), green = flat(0x74b77a), wall = flat(0xfdf0dc); function add(G, m, x, y, z, ry) { var q = new T.Mesh(G, m); q.position.set(x, y, z); q.rotation.y = ry || 0; g.add(q); return q; }
      add(new T.CylinderGeometry(4.6, 5.8, 1, 11), sand, 0, .1, 0, i); add(new T.CylinderGeometry(3.7, 4.5, 1, 10), rock, 0, .9, 0, i * 2); add(new T.CylinderGeometry(3.6, 3.7, .3, 10), green, 0, 1.5, 0, i * 2);
      add(new T.CylinderGeometry(.42, .62, 3.6, 10), wall, 1.7, 3.4, .4); add(new T.CylinderGeometry(.5, .5, .5, 10), flat(col), 1.7, 3.7, .4); add(new T.CylinderGeometry(.34, .34, .6, 8), flat(0xffe2a0, { emissive: 0xffc060 }), 1.7, 5.5, .4); add(new T.ConeGeometry(.55, .6, 10), flat(0x9c4f3a), 1.7, 6.1, .4);
      for (var k = 0; k < 2 + i % 3; k++) { var hh = 1 + (i * 3 + k * 5) % 4 * .35; add(new T.BoxGeometry(1.1, hh, 1.1), k % 2 ? flat(0xc9b8d8) : wall, -2.2 + k * 1.15, 1.6 + hh / 2, .3 - k * .5, k * .3); add(new T.ConeGeometry(.92, .6, 4), flat(col), -2.2 + k * 1.15, 1.9 + hh, .3 - k * .5, k * .3 + .785); }
      var l = new T.Sprite(new T.SpriteMaterial({ map: spot, transparent: true, depthWrite: false, opacity: .3 })); l.position.set(1.7, 5.5, .5); g.add(l);
      var s = new T.Sprite(new T.SpriteMaterial({ map: sign(i), transparent: true, depthWrite: false })); s.position.y = 9; g.add(s); g.position.set(Math.sin(a) * D, 0, -Math.cos(a) * D); g.rotation.y = -a; world.add(g); return { s: s, l: l, k: .7 };
    });
    if (document.fonts && document.fonts.load) document.fonts.load('700 58px Archivo').then(function () { ports.forEach(function (p, i) { p.s.material.map = sign(i); }); });

    /* the wheel in front of you */
    var scene = new T.Scene(), CY = -1.2, HALF = 4.75, cam = new T.PerspectiveCamera(30, 1, .1, 60); lights(scene); cam.position.set(0, 0, HALF / Math.tan(Math.PI / 12));
    var rig = new T.Group(), wh = new T.Group(); rig.position.y = CY; rig.add(wh); scene.add(rig);
    var wood = flat(0xa9633f, { roughness: .6 }), dark = flat(0x7d4433, { roughness: .6 }), brass = flat(0xffc062, { metalness: .55, roughness: .35, emissive: 0x4a2a06 });
    [[2.05, .27, wood], [1.78, .07, brass], [2.33, .07, brass]].forEach(function (r) { wh.add(new T.Mesh(new T.TorusGeometry(r[0], r[1], 8, 60), r[2])); });
    var hub = new T.Mesh(new T.CylinderGeometry(.62, .7, .55, 20), dark); hub.rotation.x = Math.PI / 2; wh.add(hub); var cap = new T.Mesh(new T.CylinderGeometry(.36, .44, .8, 20), brass); cap.rotation.x = Math.PI / 2; wh.add(cap);
    var post = new T.Mesh(new T.CylinderGeometry(.42, .75, 4.4, 8), dark); post.position.set(0, -2.3, -.9); rig.add(post); [[-4.05, .2], [-3.3, .09]].forEach(function (y) { var rail = new T.Mesh(new T.CylinderGeometry(y[1], y[1], 30, 8), wood); rail.rotation.z = Math.PI / 2; rail.position.set(0, y[0] + .5, -1.6); scene.add(rail); });
    var prof = [[.1, 0], [.15, .12], [.1, .22], [.17, .42], [.2, .62], [.15, .85], [.08, .96], [0, 1]].map(function (p) { return new T.Vector2(p[0], p[1]); }), hits = [];
    var grips = items.map(function (_, i) { var a = new T.Group(), sp = new T.Mesh(new T.CylinderGeometry(.085, .12, 1.4, 8), wood), m = flat(0xa9633f, { roughness: .5 }), h = new T.Mesh(new T.LatheGeometry(prof, 12), m), k = new T.Mesh(new T.CylinderGeometry(.16, .16, .1, 12), brass), hit = new T.Mesh(new T.CylinderGeometry(.42, .34, 1.7, 8), new T.MeshBasicMaterial({ visible: false })); sp.position.y = 1.2; h.position.y = 2.36; k.position.y = 2.05; k.scale.set(1, 6, 1); hit.position.y = 2.6; hit.userData.i = i; a.add(sp, h, k, hit); a.rotation.z = i * A; hits.push(hit); wh.add(a); return m; });

    /* controls below: two buttons, and a brass plate with the name of the port */
    var bridge = document.createElement('div'); bridge.className = 'bridge'; canvas.parentNode.insertBefore(bridge, canvas); bridge.appendChild(canvas);
    var bar = document.createElement('div'); bar.className = 'steer'; bar.innerHTML = '<button type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3"/></svg><span>Turn left</span></button><p class="plate" aria-live="polite"><b></b><span></span></p><button type="button"><span>Turn right</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 14l5-5-5-5M20 9H10a6 6 0 0 0 0 12h3"/></svg></button>'; bridge.appendChild(bar);
    var bs = bar.querySelectorAll('button'), nm = bar.querySelector('b'), ct = bar.querySelector('.plate span'); bs[0].onclick = function () { to(act - 1); }; bs[1].onclick = function () { to(act + 1); };

    /* ang > 0 is a turn to the right (clockwise). vel is in radians each second */
    var ang = 0, vel = 0, goal = 0, free = false, act = -1, shown = 0, t = 0, mx = 0, sx = 0, drag = null, kick = 0, on = new T.Color(0xffb454), off = new T.Color(0xa9633f), began = false;
    function wrap(a) { a = (a + Math.PI) % (Math.PI * 2); if (a < 0) a += Math.PI * 2; return a - Math.PI; } function mod(i) { return ((i % N) + N) % N; }
    function name(i) { if (i === act) return; if (act > -1 && !calm) { kick = 1; if (drag && navigator.vibrate) try { navigator.vibrate(8); } catch (e) { } } act = i; nm.textContent = SHORT[i]; ct.textContent = 'Port ' + (i + 1) + ' of ' + N; }
    function open(i) { shown = i; items.forEach(function (d, n) { d.open = n === i; }); }
    function to(i) { i = mod(i); free = false; goal = ang + wrap(i * A - ang); if (Math.abs(goal - ang) < .01) goal = i * A + Math.round((ang - i * A) / 6.28318) * 6.28318; name(i); open(i); }
    items.forEach(function (d, i) { d.addEventListener('toggle', function () { if (d.open && shown !== i) to(i); }); });
    var ray = new T.Raycaster(), p = new T.Vector2(); function mid() { var r = canvas.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height * (.5 - CY / (2 * HALF)), r]; }
    function pol(e) { var m = mid(); return Math.atan2(-(e.clientY - m[1]), e.clientX - m[0]); }
    canvas.addEventListener('pointerdown', function (e) { if (e.button) return; drag = { a: pol(e), m: 0, x: e.clientX, y: e.clientY, l: e.clientX, t: e.timeStamp, v: 0 }; free = false; goal = ang; if (e.pointerType === 'mouse') canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', function (e) {
      var m = mid(); mx = (e.clientX - m[0]) / m[2].width * 2; if (!drag) return; var a = pol(e), d = e.pointerType === 'touch' ? (e.clientX - drag.l) / (m[2].height * .27) : -wrap(a - drag.a), ms = Math.max(1, e.timeStamp - drag.t); drag.a = a; drag.l = e.clientX; drag.t = e.timeStamp; drag.m = Math.max(drag.m, Math.hypot(e.clientX - drag.x, e.clientY - drag.y));
      if (drag.m > 5) { ang += d; goal = ang; drag.v = drag.v * .6 + d / ms * 1000 * .4; canvas.classList.add('grab'); name(mod(Math.round(ang / A))); }
    });
    function drop(e) {
      if (!drag) return; var q = drag; drag = null; canvas.classList.remove('grab'); if (q.m > 5) { vel = e.timeStamp - q.t > 90 || calm ? 0 : clamp(q.v, -14, 14); if (Math.abs(vel) > 1.2) free = true; else to(Math.round(ang / A)); return; }
      if (e.type !== 'pointerup') return; var m = mid(), r = m[2]; p.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(p, cam); var h = ray.intersectObjects(hits)[0]; to(h ? h.object.userData.i : act + (p.x < -.12 ? -1 : 1));
    }
    canvas.addEventListener('pointerup', drop); canvas.addEventListener('pointercancel', drop); canvas.addEventListener('pointerleave', function () { mx = 0; });
    canvas.addEventListener('keydown', function (e) { var n = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!n) return; e.preventDefault(); to(act + n); });
    function size() { W = canvas.clientWidth; H = canvas.clientHeight; if (!W) return; R.setSize(W, H, false); cam.aspect = eye.aspect = W / H; cam.updateProjectionMatrix(); eye.setViewOffset(W, H, 0, H * .17, W, H); eye.updateProjectionMatrix(); }
    sec.classList.add('live'); size(); name(0); open(0);
    if (!calm) new IntersectionObserver(function (e, o) { if (!e[0].isIntersecting) return; o.disconnect(); if (!began && !drag) { began = true; ang = goal - A * 3; vel = 2; } }, { threshold: .55 }).observe(canvas);
    run(canvas, function (dt) {
      if (canvas.clientWidth !== W || canvas.clientHeight !== H) size(); if (!W) return; t += dt; var k = calm ? 1 : 1 - Math.exp(-dt * 6);
      if (calm) ang = goal; else if (drag) vel = drag.v; else if (free) { ang += vel * dt; vel *= Math.exp(-dt * 1.5); name(mod(Math.round(ang / A))); if (Math.abs(vel) < 1.1) to(Math.round(ang / A)); } else for (var s = 0; s < 4; s++) { vel += ((goal - ang) * 34 - vel * 6.4) * dt / 4; ang += vel * dt / 4; }
      kick *= Math.exp(-dt * 9); sx += ((calm ? 0 : clamp(mx, -1, 1)) - sx) * k * .4; var bob = calm ? 0 : 1, lean = clamp(vel * .02, -.1, .1);
      U.t.value = t; eye.position.set(0, 3.7 + Math.sin(t * .8) * .12 * bob, 0); eye.rotation.set(0, 0, 0); eye.rotation.order = 'YXZ'; eye.rotation.set(Math.sin(t * .6) * .008 * bob, -ang, Math.sin(t * .5) * .012 * bob + lean); key.position.set(-Math.sin(ang) * 6 + Math.cos(ang) * 5, 9, Math.cos(ang) * 6 + Math.sin(ang) * 5);
      sky.rotation.y = -ang * 1 + Math.sin(ang * .5) * .35; U.sun.value.set(-Math.sin(sky.rotation.y), .13, -Math.cos(sky.rotation.y)).normalize();
      ports.forEach(function (q, i) { var w = i === act ? 1 : .62; q.k += (w - q.k) * k; q.s.scale.set(11.5 * q.k, 3.95 * q.k, 1); q.s.material.opacity = .25 + (q.k - .62) / .38 * .75; var l = i === act ? 3.4 + Math.sin(t * 3) * .7 * bob : 1.4; q.l.scale.set(l, l, 1); q.l.material.opacity = i === act ? .95 : .35; });
      wh.rotation.z = -ang + (calm || drag ? 0 : Math.sin(t * .7) * .02) - kick * .02 * Math.sign(vel); rig.rotation.set(-.16, .16 + sx * .22, lean * .4); grips.forEach(function (m, i) { m.color.lerp(i === act ? on : off, k); m.emissive.setHex(i === act ? 0x8a4606 : 0x000000); });
      R.clear(); R.render(world, eye); R.clearDepth(); R.render(scene, cam);
    });
    window.__wheel = { open: to, act: function () { return act; }, spin: function (v) { began = true; if (calm) return to(act + 1); vel = v || 7; free = true; }, state: function () { return [ang, vel, goal, free]; } };
  }
  if (T) [fleet, wheel].forEach(function (f) { try { f(); } catch (e) { console.warn('3D view unavailable', e); } });
})();
