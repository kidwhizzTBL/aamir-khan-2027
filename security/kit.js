/* Shared pieces for small worlds: copies of icons, ribbons of light, packets, a tower and its light. */
(function () {
  'use strict';
  var S = window.GS, P = window.GP; if (!S || !P) return; var T = S.T, V = S.V, PI = S.PI, GO = S.GO, CR = S.CR, AM = S.AM, CO = S.CO;
  /* each icon is made one time. A copy has its own light */
  var made = {}; function icon(n, s) { var o = (made[n] || (made[n] = S.icon(n))).clone(); if (s) o.scale.setScalar(s); P.fade(o); o.k = 1; return o; }
  function lite(o, k, dt, X, q) { o.k = X.damp(o.k, k, q || 5, dt); o.lite(o.k); }

  /* a ribbon of light that always faces the camera. Its two ends can move */
  var RG = (function () { var k = [], ix = [], n = 40; for (var i = 0; i <= n; i++) { k.push(i / n, -1, i / n, 1); if (i < n) { var a = i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } } var g = new T.BufferGeometry(); g.setAttribute('k', new T.Float32BufferAttribute(k, 2)); g.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(k.length / 2 * 3), 3)); g.setIndex(ix); return g; })();
  function ribbon(c1, c2, w) {
    var u = { a: { value: V(0, 0, 0) }, b: { value: V(0, 0, 0) }, c0: { value: V(0, 0, 0) }, c1: { value: V(0, 0, 0) }, w: { value: w || .5 }, ca: { value: S.C(c1) }, cb: { value: S.C(c2) }, o: { value: 0 }, t: S.U.t, h: { value: Math.random() }, s: { value: .3 }, g: { value: 1.01 } };
    var m = new T.Mesh(RG, new T.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, vertexShader: 'uniform vec3 a,b,c0,c1;uniform float w;attribute vec2 k;varying vec2 v;vec3 bz(float t){float s=1.-t;return s*s*s*a+3.*s*s*t*c0+3.*s*t*t*c1+t*t*t*b;}void main(){v=k;vec4 p=modelViewMatrix*vec4(bz(k.x),1.),q=modelViewMatrix*vec4(bz(k.x+.012),1.);vec2 d=normalize(q.xy-p.xy+1e-5);p.xy+=vec2(-d.y,d.x)*k.y*w;gl_Position=projectionMatrix*p;}', fragmentShader: 'uniform vec3 ca,cb;uniform float o,t,h,s,g;varying vec2 v;void main(){float e=abs(v.y),core=smoothstep(.22,.0,e),halo=pow(1.-e,3.);if(v.x>g)discard;float f=fract(v.x*1.5-t*s+h),p=pow(f,16.);vec3 c=mix(ca,cb,v.x);float al=core*.75+halo*.2+p*(core*1.8+halo*1.1);gl_FragColor=vec4(c*(.9+p*1.4)*al*o,1.);\n#include <colorspace_fragment>\n}' }));
    m.frustumCulled = false; m.renderOrder = 6; m.u = u; m.join = function (a, b, l) { u.a.value.copy(a); u.b.value.copy(b); u.c0.value.copy(a).lerp(b, .28).y += l; u.c1.value.copy(b).lerp(a, .28).y += l; }; m.set = function (o) { u.o.value = o; m.visible = o > .01; }; m.at = function (t, out) { var s = 1 - t; return out.set(0, 0, 0).addScaledVector(u.a.value, s * s * s).addScaledVector(u.c0.value, 3 * s * s * t).addScaledVector(u.c1.value, 3 * s * t * t).addScaledVector(u.b.value, t * t * t); }; return m;
  }
  function packet(c) { var g = S.make(function (k) { k.add('gem', new T.OctahedronGeometry(.42), c || AM, 0, 0, 0, 0, 1.6); }), h = S.halo(c || AM, 5); g.add(h); g.h = h; return g; }
  function plus(X, i, v) { return v.clone().add(X.scn[i].g.position); }

  function tower() { return S.make(function (k) { k.cyl('paint', 2.2, 3, 1.2, 0x283765, 0, 1.2, 0).cyl('gold', 2.5, 2.5, .16, GO, 0, 1.86, 0).lathe('paint', [[2.05, 1.9], [1.9, 3], [1.62, 5.4], [1.4, 7.6], [1.25, 9.9], [0, 9.9]], CR); [3.4, 6.2].forEach(function (y) { k.cyl('paint', 1.9 - y * .072 + .02, 1.98 - y * .055 + .02, 1.1, CO, 0, y, 0); }); k.cyl('gold', 2.05, 2.05, .2, GO, 0, 10, 0).cyl('glass', 1.28, 1.28, 2.1, 0xb9e3f6, 0, 11.1, 0).cyl('gold', 1.7, 1.7, .17, GO, 0, 12.22, 0).cyl('paint', .08, 1.85, 1.65, 0x294274, 0, 13.12, 0).ball('gold', .19, GO, 0, 14.05, 0); for (var j = 0; j < 6; j++) { var a = j * PI / 3; k.cyl('gold', .055, .055, 2.1, GO, Math.cos(a) * 1.3, 11.1, Math.sin(a) * 1.3); } for (j = 0; j < 14; j++) { a = j * PI / 7; k.cyl('gold', .03, .03, .7, GO, Math.cos(a) * 1.95, 10.4, Math.sin(a) * 1.95); } k.tor('gold', 1.95, .04, GO, 0, 10.75, 0, [PI / 2, 0, 0]).box('lit', .7, 1.1, .1, 0xffc873, 0, 2.6, 2.02, 0, 1.4); }); }
  function light(g, y, x, z) { var a = P.cone(34, 3.2, 0xffd9a0, 0), b = P.cone(34, 3.2, 0xffd9a0, 0), h = S.halo(AM, 14), r = new T.Group(); b.rotation.y = PI; r.add(a, b); r.position.set(x || 0, y, z || 0); h.position.copy(r.position); g.add(r, h); return function (k, t) { a.k.value = b.k.value = k * .5; r.rotation.y = t * .55; r.visible = k > .02; h.material.opacity = k * (.5 + Math.sin(t * 2) * .05); }; }

  P.kit = { icon: icon, lite: lite, ribbon: ribbon, packet: packet, plus: plus, tower: tower, light: light };
})();
