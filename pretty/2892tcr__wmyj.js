(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  636682,
  (e) => {
    "use strict";
    let t, a, i, o, s, r, l, n, h, u, c, d, v, m, f;
    var p = e.i(190072),
      g = e.i(408560),
      w = e.i(660572);
    class x {
      scene = new p.P6();
      camera = new p.Sc(-1, 1, 1, -1, 0, 1);
      mesh = new p.kE(new p.CQ(2, 2));
      constructor() {
        ((this.mesh.frustumCulled = !1), this.scene.add(this.mesh));
      }
      run(e, t, a) {
        ((this.mesh.material = t), e.setRenderTarget(a), e.render(this.scene, this.camera));
      }
    }
    let y = "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",
      b = (e, t) =>
        new p.Zg({
          vertexShader: y,
          fragmentShader: e,
          uniforms: t,
          depthTest: !1,
          depthWrite: !1,
        }),
      M = (e, t, a) => {
        let i = Math.min(1, Math.max(0, (a - e) / (t - e)));
        return i * i * (3 - 2 * i);
      };
    class k {
      o;
      renderer;
      camera;
      screen;
      hdr;
      picture;
      bloom;
      down;
      up;
      finish;
      copy;
      frame;
      raw;
      spans;
      scroll;
      raf;
      last;
      slow;
      eyeA;
      eyeB;
      lookA;
      lookB;
      upA;
      upB;
      before;
      first;
      gone;
      off;
      hold;
      constructor(e) {
        ((this.o = e),
          (this.camera = new p.zm(45, 1, 0.02, 2e4)),
          (this.screen = new x()),
          (this.bloom = []),
          (this.down = b(
            `uniform sampler2D t; uniform vec2 px; uniform float first; varying vec2 vUv;
     vec3 s(vec2 o){ vec3 c = texture2D(t, vUv + o * px).rgb; if (first > 0.5) { c = min(c, vec3(60.0)); float l = max(c.r, max(c.g, c.b)); c *= smoothstep(0.75, 1.6, l); } return c; }
     void main(){ vec3 c = s(vec2(0.0)) * 4.0 + s(vec2(-1.0)) + s(vec2(1.0)) + s(vec2(1.0,-1.0)) + s(vec2(-1.0,1.0)); gl_FragColor = vec4(c / 8.0, 1.0); }`,
            { t: { value: null }, px: { value: new p.wq() }, first: { value: 0 } },
          )),
          (this.up = b(
            `uniform sampler2D t; uniform sampler2D base; uniform vec2 px; varying vec2 vUv;
     void main(){ vec3 c = vec3(0.0);
       c += texture2D(t, vUv + vec2(-2.0,0.0)*px).rgb + texture2D(t, vUv + vec2(2.0,0.0)*px).rgb + texture2D(t, vUv + vec2(0.0,-2.0)*px).rgb + texture2D(t, vUv + vec2(0.0,2.0)*px).rgb;
       c += 2.0 * (texture2D(t, vUv + vec2(-1.0,1.0)*px).rgb + texture2D(t, vUv + vec2(1.0,1.0)*px).rgb + texture2D(t, vUv + vec2(1.0,-1.0)*px).rgb + texture2D(t, vUv + vec2(-1.0,-1.0)*px).rgb);
       gl_FragColor = vec4(texture2D(base, vUv).rgb + c / 12.0 * 0.85, 1.0); }`,
            { t: { value: null }, base: { value: null }, px: { value: new p.wq() } },
          )),
          (this.finish = b(
            `uniform sampler2D t; uniform sampler2D glow; uniform float amount; uniform float time; uniform float exposure; varying vec2 vUv;
     vec3 fit(vec3 v){ vec3 a = v * (v + 0.0245786) - 0.000090537; vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081; return a / b; }
     vec3 aces(vec3 c){ const mat3 i = mat3(0.59719,0.07600,0.02840, 0.35458,0.90834,0.13383, 0.04823,0.01566,0.83777); const mat3 o = mat3(1.60475,-0.10208,-0.00327, -0.53108,1.10813,-0.07276, -0.07367,-0.00605,1.07602); return clamp(o * fit(i * c), 0.0, 1.0); }
     float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
     void main(){ vec3 c = max(texture2D(t, vUv).rgb, 0.0) + texture2D(glow, vUv).rgb * amount; c = aces(c * exposure);
       c = mix(c * 12.92, 1.055 * pow(max(c, vec3(0.0031308)), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
       float n = h(gl_FragCoord.xy + fract(time) * 91.7) - 0.5; gl_FragColor = vec4(c + n * (1.6 / 255.0 + 0.012 * smoothstep(0.0, 0.25, dot(c, vec3(0.33)))), 1.0); }`,
            {
              t: { value: null },
              glow: { value: null },
              amount: { value: 0.16 },
              time: { value: 0 },
              exposure: { value: 1 },
            },
          )),
          (this.copy = b(
            "uniform sampler2D t; varying vec2 vUv; void main(){ gl_FragColor = vec4(texture2D(t, vUv).rgb, 1.0); }",
            { t: { value: null } },
          )),
          (this.raw = { x: 0, y: 0, down: !1 }),
          (this.spans = new Map()),
          (this.scroll = 0),
          (this.raf = 0),
          (this.last = 0),
          (this.slow = 0),
          (this.eyeA = new p.cE()),
          (this.eyeB = new p.cE()),
          (this.lookA = new p.cE()),
          (this.lookB = new p.cE()),
          (this.upA = new p.cE()),
          (this.upB = new p.cE()),
          (this.before = new p.cE()),
          (this.first = !0),
          (this.gone = !1),
          (this.off = []),
          (this.hold = {}),
          (this.tick = (e) => {
            if (this.gone) return;
            this.raf = requestAnimationFrame(this.tick);
            let t = this.frame,
              a = this.last ? (e - this.last) / 1e3 : 1 / 60;
            ((this.last = e),
              (t.dt = Math.min(0.1, a)),
              (t.time = this.hold.time ?? t.time + t.dt),
              this.adapt(a),
              (this.scroll += (scrollY - this.scroll) * (t.calm ? 1 : 1 - Math.exp(-(7 * t.dt)))),
              0.3 > Math.abs(scrollY - this.scroll) && (this.scroll = scrollY));
            let i = 1 - Math.exp(-(6 * t.dt));
            if (
              ((t.pointer.x += (this.raw.x - t.pointer.x) * i),
              (t.pointer.y += (this.raw.y - t.pointer.y) * i),
              (t.pointer.down = this.raw.down),
              this.ride(),
              this.paint(),
              this.o.onReady)
            ) {
              let e = this.o.onReady;
              ((this.o.onReady = void 0), e());
            }
          }),
          (this.spares = []),
          (this.renderer = new g.T({
            canvas: e.canvas,
            antialias: !1,
            alpha: !1,
            powerPreference: "high-performance",
            stencil: !1,
            depth: !1,
          })),
          (this.renderer.autoClear = !1),
          (this.renderer.toneMapping = p.rK),
          (this.renderer.outputColorSpace = p.nj),
          (this.hdr = new p.qL(1, 1, {
            type: p.HN,
            minFilter: p.VV,
            magFilter: p.VV,
            depthBuffer: !0,
            samples: 4,
          })),
          (this.picture = new p.qL(1, 1, {
            type: p.Zi,
            minFilter: p.VV,
            magFilter: p.VV,
            depthBuffer: !1,
          })));
        let t = matchMedia("(prefers-reduced-motion: reduce)");
        this.frame = {
          time: 0,
          dt: 0,
          width: 1,
          height: 1,
          dpr: 1,
          quality: this.hold.quality ?? this.guess(),
          calm: t.matches,
          at: (e) => this.at(e),
          near: (e) => this.near(e),
          pointer: { x: 0, y: 0, down: !1 },
          camera: this.camera,
          speed: 0,
          heading: new p.cE(0, 0, -1),
          renderer: this.renderer,
        };
        let a = (e, t, a, i) => {
          (e.addEventListener(t, a, i), this.off.push(() => e.removeEventListener(t, a, i)));
        };
        (a(t, "change", () => (this.frame.calm = t.matches)),
          a(window, "resize", () => this.resize()),
          a(
            window,
            "pointermove",
            (e) => {
              ((this.raw.x = (e.clientX / innerWidth) * 2 - 1),
                (this.raw.y = 1 - (e.clientY / innerHeight) * 2));
            },
            { passive: !0 },
          ),
          a(window, "pointerdown", () => (this.raw.down = !0), { passive: !0 }),
          a(window, "pointerup", () => (this.raw.down = !1), { passive: !0 }),
          a(window, "pointercancel", () => (this.raw.down = !1), { passive: !0 }),
          a(document, "visibilitychange", () => {
            (cancelAnimationFrame(this.raf),
              document.hidden ||
                this.gone ||
                ((this.last = 0), (this.raf = requestAnimationFrame(this.tick))));
          }));
        let i = new ResizeObserver(() => this.measure());
        (i.observe(e.root), this.off.push(() => i.disconnect()));
      }
      async start() {
        (this.resize(),
          await Promise.all(this.o.layers.map((e) => e.load?.())),
          this.gone || ((this.scroll = scrollY), (this.raf = requestAnimationFrame(this.tick))));
      }
      dispose() {
        ((this.gone = !0),
          cancelAnimationFrame(this.raf),
          this.off.forEach((e) => e()),
          this.o.layers.forEach((e) => e.dispose?.()),
          [this.hdr, this.picture, ...this.bloom].forEach((e) => e.dispose()),
          this.renderer.dispose());
      }
      guess() {
        let e = 700 > Math.min(screen.width, screen.height),
          t = this.renderer.getContext(),
          a = t.getExtension("WEBGL_debug_renderer_info"),
          i = a ? String(t.getParameter(a.UNMASKED_RENDERER_WEBGL)) : "";
        return /swiftshader|llvmpipe|software|basic render/i.test(i)
          ? 0
          : /rtx|radeon rx|radeon pro|apple m\d|apple gpu.*max/i.test(i)
            ? e
              ? 1
              : 2
            : +!e;
      }
      measure() {
        for (let e of w.f) {
          let t = this.o.root.querySelector(`[data-chapter="${e}"]`);
          t &&
            this.spans.set(e, {
              top: t.getBoundingClientRect().top + scrollY,
              height: t.offsetHeight,
            });
        }
      }
      resize() {
        let e = this.frame,
          t = this.o.canvas.clientWidth || innerWidth,
          a = this.o.canvas.clientHeight || innerHeight,
          i = Math.min(
            devicePixelRatio || 1,
            2,
            Math.sqrt([14e5, 26e5, 52e5][e.quality] / (t * a)),
          );
        ((e.width = t),
          (e.height = a),
          (e.dpr = i),
          this.renderer.setPixelRatio(i),
          this.renderer.setSize(t, a, !1));
        let o = Math.max(2, Math.round(t * i)),
          s = Math.max(2, Math.round(a * i));
        ((this.hdr.samples = 4 * (0 !== e.quality)),
          this.hdr.setSize(o, s),
          this.picture.setSize(o, s),
          this.bloom.forEach((e) => e.dispose()),
          (this.bloom = []));
        for (let e = 1, t = o >> 1, a = s >> 1; e <= 6 && t > 4 && a > 4; e++, t >>= 1, a >>= 1)
          this.bloom.push(
            new p.qL(t, a, { type: p.HN, minFilter: p.VV, magFilter: p.VV, depthBuffer: !1 }),
          );
        ((this.camera.aspect = t / a),
          this.measure(),
          this.o.layers.forEach((e) => e.resize?.(t, a, i)));
      }
      at(e) {
        let t = this.spans.get(e);
        return t
          ? Math.min(
              1,
              Math.max(
                0,
                (this.scroll - t.top) /
                  Math.max(1, "ending" === e ? t.height - innerHeight : t.height),
              ),
            )
          : 0;
      }
      near(e) {
        let t = this.spans.get(e),
          a = innerHeight;
        return t
          ? M(t.top - 0.9 * a, t.top - 0.1 * a, this.scroll) *
              (1 - M(t.top + t.height - 0.1 * a, t.top + t.height + 0.9 * a, this.scroll))
          : 0;
      }
      ride() {
        let e = this.frame,
          t = this.camera,
          a = innerHeight,
          i = 0;
        for (let e = 0; e < w.f.length; e++)
          this.scroll >= (this.spans.get(w.f[e])?.top ?? 0) && (i = e);
        let o = w.f[i],
          s = this.o.poses[o](this.at(o), e, this.eyeA, this.lookA) ?? {},
          r = s.fov ?? 45,
          l = s.roll ?? 0;
        this.upA.copy(s.up ?? this.upB.set(Math.sin(l), Math.cos(l), 0));
        let n = this.spans.get(o),
          h = w.f[i + 1];
        if (n && h) {
          let t = M(n.top + n.height - 0.75 * a, n.top + n.height, this.scroll);
          if (t > 0) {
            let a = this.o.poses[h](0, e, this.eyeB, this.lookB) ?? {};
            (this.eyeA.lerp(this.eyeB, t),
              this.lookA.lerp(this.lookB, t),
              (r += ((a.fov ?? 45) - r) * t),
              (l += ((a.roll ?? 0) - l) * t),
              s.up || a.up
                ? this.upA.lerp(
                    a.up ?? this.upB.set(Math.sin(a.roll ?? 0), Math.cos(a.roll ?? 0), 0),
                    t,
                  )
                : this.upA.set(Math.sin(l), Math.cos(l), 0));
          }
        }
        (this.before.copy(t.position),
          t.position.copy(this.eyeA),
          t.up.copy(this.upA),
          t.lookAt(this.lookA),
          (t.fov =
            t.aspect < 1
              ? Math.min(
                  100,
                  (2 * Math.atan(Math.tan((r * Math.PI) / 360) / Math.max(0.62, t.aspect)) * 180) /
                    Math.PI,
                )
              : r),
          t.updateProjectionMatrix(),
          t.updateMatrixWorld(!0));
        let u = this.first ? 0 : t.position.distanceTo(this.before);
        (u > 1e-6 && e.heading.subVectors(t.position, this.before).normalize(),
          (e.speed += ((e.dt > 0 ? u / e.dt : 0) - e.speed) * Math.min(1, 10 * e.dt)),
          (this.first = !1));
      }
      tick;
      paint() {
        let e = this.frame,
          t = this.renderer,
          a = this.o.layers;
        for (let i of (a.forEach((t) => t.update?.(e)),
        t.setRenderTarget(this.hdr),
        t.setClearColor(0, 1),
        t.clear(!0, !0, !1),
        a))
          i.draw && (t.setRenderTarget(this.hdr), t.clearDepth(), i.draw(e, this.hdr));
        let i = this.hdr.texture,
          o = this.hdr.width,
          s = this.hdr.height;
        for (let e of ((this.down.uniforms.first.value = 1), this.bloom))
          ((this.down.uniforms.t.value = i),
            this.down.uniforms.px.value.set(0.5 / o, 0.5 / s).multiplyScalar(2),
            this.screen.run(t, this.down, e),
            (this.down.uniforms.first.value = 0),
            (i = e.texture),
            (o = e.width),
            (s = e.height));
        for (let e = this.bloom.length - 2; e >= 0; e--) {
          let a = (this.spares[e] ??= this.bloom[e].clone());
          ((a.width !== this.bloom[e].width || a.height !== this.bloom[e].height) &&
            a.setSize(this.bloom[e].width, this.bloom[e].height),
            (this.up.uniforms.t.value = i),
            (this.up.uniforms.base.value = this.bloom[e].texture),
            this.up.uniforms.px.value.set(1 / a.width, 1 / a.height),
            this.screen.run(t, this.up, a),
            (i = a.texture));
        }
        let r = this.finish.uniforms;
        for (let o of ((r.t.value = this.hdr.texture),
        (r.glow.value = i),
        (r.time.value = e.calm ? 0 : e.time),
        this.screen.run(t, this.finish, this.picture),
        (this.copy.uniforms.t.value = this.picture.texture),
        this.screen.run(t, this.copy, null),
        a))
          o.drawScreen && (t.setRenderTarget(null), o.drawScreen(e, this.picture.texture));
      }
      spares;
      adapt(e) {
        void 0 === this.hold.quality &&
          !(e > 0.5) &&
          ((this.slow = e > 1 / 36 ? this.slow + e : Math.max(0, this.slow - 2 * e)),
          this.slow > 1.5 &&
            this.frame.quality > 0 &&
            ((this.frame.quality = this.frame.quality - 1), (this.slow = 0), this.resize()));
      }
      go(e, t = 0, a) {
        this.measure();
        let i = this.spans.get(e);
        i &&
          (scrollTo({
            top: i.top + t * ("ending" === e ? i.height - innerHeight : i.height),
            behavior: "instant",
          }),
          (this.scroll = scrollY),
          (this.first = !0),
          (this.frame.speed = 0),
          void 0 !== a && (this.hold.time = a));
      }
      bench(e = 30) {
        let t = this.renderer.getContext(),
          a = new Uint8Array(4),
          i = () => t.readPixels(0, 0, 1, 1, t.RGBA, t.UNSIGNED_BYTE, a);
        (this.paint(), i());
        let o = performance.now();
        for (let t = 0; t < e; t++) ((this.frame.time += 1 / 60), this.paint());
        return (
          i(),
          {
            ms: +((performance.now() - o) / e).toFixed(2),
            quality: this.frame.quality,
            width: this.hdr.width,
            height: this.hdr.height,
            calls: this.renderer.info.render.calls,
          }
        );
      }
    }
    var S = e.i(341598);
    async function z(e, t, a) {
      let i = [],
        o = new Uint32Array(2 * e.count);
      for (let t = 0; t < e.count; t++) {
        let a = e.dir[3 * t],
          i = e.dir[3 * t + 1],
          s = e.dir[3 * t + 2],
          r = 1 / (Math.abs(a) + Math.abs(i) + Math.abs(s));
        ((a *= r),
          (i *= r),
          s < 0 &&
            ([a, i] = [
              (1 - Math.abs(i)) * (a < 0 ? -1 : 1),
              (1 - Math.abs(a)) * (i < 0 ? -1 : 1),
            ]));
        let l = Math.round((0.5 * a + 0.5) * 262143),
          n = Math.round((0.5 * i + 0.5) * 262143),
          h = Math.min(511, Math.max(0, Math.round((e.mag[t] + 2) * 28))),
          u = Math.min(63, Math.max(0, Math.round(((e.ci[t] + 0.4) / 2.4) * 63))),
          c = Math.min(127, Math.round(e.ly[t]));
        ((o[2 * t] = (l | (n << 18)) >>> 0),
          (o[2 * t + 1] = ((n >>> 14) | (h << 4) | (u << 13) | (c << 19) | -0x80000000) >>> 0));
      }
      let s = performance.now();
      for (let r = t, l = 0; r >= 8; r >>= 1, l++) {
        let t = a * 2 ** l,
          n = 3.4 * t,
          h = 1 / (2 * (0.5 * t) ** 2),
          u = Array.from({ length: 6 }, () => new Uint32Array(r * r * 4)),
          c = Array.from({ length: 6 }, () => new Float32Array(r * r * 2).fill(-1e9));
        for (let t = 0; t < e.count; t++) {
          (255 & t) == 0 &&
            performance.now() - s > 6 &&
            (await new Promise((e) => setTimeout(e)), (s = performance.now()));
          let a = e.dir[3 * t],
            i = e.dir[3 * t + 1],
            l = e.dir[3 * t + 2];
          for (let s = 0; s < 6; s++) {
            let d = 0 === s ? a : 1 === s ? -a : 2 === s ? i : 3 === s ? -i : 4 === s ? l : -l;
            if (d < 0.3) continue;
            let v = (0 === s ? -l : 1 === s ? l : 5 === s ? -a : a) / d,
              m = (2 === s ? l : 3 === s ? -l : -i) / d,
              f = 1 + v * v + m * m,
              p = n * f;
            if (Math.abs(v) > 1 + p || Math.abs(m) > 1 + p) continue;
            let g = Math.max(0, Math.floor(((v - p + 1) / 2) * r)),
              w = Math.min(r - 1, Math.floor(((v + p + 1) / 2) * r)),
              x = Math.max(0, Math.floor(((m - p + 1) / 2) * r)),
              y = Math.min(r - 1, Math.floor(((m + p + 1) / 2) * r));
            for (let a = x; a <= y; a++)
              for (let i = g; i <= w; i++) {
                let l = 2 * Math.min((i + 1) / r, Math.max(i / r, (v + 1) / 2)) - 1,
                  d = 2 * Math.min((a + 1) / r, Math.max(a / r, (m + 1) / 2)) - 1,
                  p = 2 - (2 * (l * v + d * m + 1)) / Math.sqrt((l * l + d * d + 1) * f);
                if (p > n * n) continue;
                let g = -0.92 * e.mag[t] - p * h,
                  w = a * r + i,
                  x = c[s],
                  y = u[s];
                g > x[2 * w]
                  ? ((x[2 * w + 1] = x[2 * w]),
                    (x[2 * w] = g),
                    (y[4 * w + 2] = y[4 * w]),
                    (y[4 * w + 3] = y[4 * w + 1]),
                    (y[4 * w] = o[2 * t]),
                    (y[4 * w + 1] = o[2 * t + 1]))
                  : g > x[2 * w + 1] &&
                    ((x[2 * w + 1] = g), (y[4 * w + 2] = o[2 * t]), (y[4 * w + 3] = o[2 * t + 1]));
              }
          }
        }
        i.push(u);
      }
      return A(i, t);
    }
    function A(e, t) {
      let a = (e, t) => e.map((e) => new p.U7(e, t, t, p.Hi, p.MC)),
        i = new p.z0(a(e[0], t));
      return (
        (i.format = p.Hi),
        (i.type = p.MC),
        (i.internalFormat = "RGBA32UI"),
        (i.magFilter = p.r8),
        (i.minFilter = e.length > 1 ? p.o8 : p.r8),
        (i.generateMipmaps = !1),
        (i.mipmaps = e.slice(1).map((e, i) => ({ image: a(e, t >> (i + 1)) }))),
        (i.needsUpdate = !0),
        i
      );
    }
    var T = e.i(713041);
    let q = {
        uSkyHaze: { value: null },
        uSkyStars: { value: A([Array.from({ length: 6 }, () => new Uint32Array(4))], 1) },
        uSkyMaps: { value: new p.$h(0.0015, 2, 0.001, 0) },
        uSkyPixel: { value: 8e-4 },
        uSkySoft: { value: 1 },
        uSkyLight: { value: new p.wq(1, 1) },
        uSkyFlight: { value: new p.cE() },
        uSkyAge: { value: new p.wq(0, 0) },
      },
      F = { zero: 30, step: 0.34 * Math.LN10 },
      E = () =>
        (t ??= (async () => {
          let e =
            0.83 / Math.max(300, innerHeight * Math.min(2, devicePixelRatio || 1)) > 0.001 ||
            700 > Math.min(screen.width, screen.height);
          try {
            let t = await fetch("/voidy/sky/stars.bin");
            if (!t.ok) throw Error(`stars.bin: ${t.status}`);
            let i = (function (e) {
              let [t, a, i] = new Uint16Array(e, 0, 4),
                o = new Uint8Array(e, 8, 6 * t * t),
                s = new Uint32Array(e, 8 + o.length, a),
                r = new Uint16Array(e, 8 + o.length + 4 * a, 2 * i),
                l = {
                  count: a,
                  dir: new Float32Array(3 * a),
                  mag: new Float32Array(a),
                  ci: new Float32Array(a),
                  ly: new Float32Array(a),
                },
                n = 0;
              for (let e = 0; e < o.length; e++) {
                let a = Math.floor(e / (t * t)),
                  i = Math.floor((e % (t * t)) / t),
                  r = e % t;
                for (let h = o[e]; h > 0; h--, n++) {
                  let e = s[n];
                  (!(function (e, t, a, i, o = 0) {
                    let s = 0 === e ? 1 : 1 === e ? -1 : 5 === e ? -t : t,
                      r = 2 === e ? 1 : 3 === e ? -1 : -a,
                      l =
                        0 === e ? -t : 1 === e ? t : 2 === e ? a : 3 === e ? -a : 4 === e ? 1 : -1,
                      n = 1 / Math.sqrt(s * s + r * r + l * l);
                    ((i[o] = s * n), (i[o + 1] = r * n), (i[o + 2] = l * n));
                  })(
                    a,
                    ((r + ((2047 & e) + 0.5) / 2048) / t) * 2 - 1,
                    2 * ((i + (((e >>> 11) & 2047) + 0.5) / 2048) / t) - 1,
                    l.dir,
                    3 * n,
                  ),
                    (l.mag[n] = (((e >>> 22) & 63) + 0.5) * 0.15 - 1.5),
                    (l.ci[n] = ((e >>> 28) + 0.5) * 0.15 - 0.35));
                }
              }
              for (let e = 0; e < r.length; e += 2) l.ly[r[e]] = r[e + 1] / 100;
              return l;
            })(await t.arrayBuffer());
            !(function (e, t) {
              let a = t.elements,
                i = e.dir;
              for (let e = 0; e < i.length; e += 3) {
                let [t, o, s] = [i[e], i[e + 1], i[e + 2]];
                ((i[e] = a[0] * t + a[3] * o + a[6] * s),
                  (i[e + 1] = a[1] * t + a[4] * o + a[7] * s),
                  (i[e + 2] = a[2] * t + a[5] * o + a[8] * s));
              }
            })(i, T.x);
            let [o, s] = e ? [256, 0.002] : [512, 0.001],
              r = await z(i, o, s);
            ((q.uSkyStars.value = r), q.uSkyMaps.value.setZ(s).setW(r.mipmaps.length), (a = i));
          } catch (e) {
            console.warn("The stars didn't load", e);
          }
        })()),
      C = `
vec3 skyColour(float ci){
  return ci < 0.55 ? mix(vec3(0.42, 0.58, 1.0), vec3(1.0, 0.94, 0.88), clamp((ci + 0.35) / 0.9, 0.0, 1.0))
                   : mix(vec3(1.0, 0.94, 0.88), vec3(1.0, 0.47, 0.17), clamp((ci - 0.55) / 1.3, 0.0, 1.0));
}
`,
      R = `
uniform samplerCube uSkyHaze;
uniform highp usamplerCube uSkyStars;
uniform vec4 uSkyMaps;
uniform float uSkyPixel;
uniform float uSkySoft;
uniform vec2 uSkyLight;
uniform vec3 uSkyFlight;
uniform vec2 uSkyAge;
${C}
vec3 skyStar(uvec2 s, vec3 dir, float tight){
  vec2 o = vec2(float(s.x & 262143u), float((s.x >> 18) | ((s.y & 15u) << 14))) * (2.0 / 262143.0) - 1.0;
  vec3 v = vec3(o, 1.0 - abs(o.x) - abs(o.y));
  float t = max(-v.z, 0.0);
  v.xy += vec2(v.x < 0.0 ? t : -t, v.y < 0.0 ? t : -t);
  vec3 d = normalize(v) - dir;
  float near = exp(-dot(d, d) * tight);
  if (near < 1e-6) return vec3(0.0);
  float light = ${F.zero.toFixed(1)} * exp(-${F.step.toFixed(4)} * (float((s.y >> 4) & 511u) / 28.0 - 2.0));
  if (uSkyAge.y > 0.0) {
    /* The further the shell, the thicker, as distances out there are less certain too. */
    float ly = float((s.y >> 19) & 127u), off = (ly - uSkyAge.x) / (0.8 + 0.035 * uSkyAge.x);
    light += ly > 0.0 ? 13.0 * uSkyAge.y * exp(-off * off) : 0.0;
  }
  return skyColour(float((s.y >> 13) & 63u) * (2.4 / 63.0) - 0.4) * (light * near);
}
vec3 sky(vec3 dir, float spread){
  float boost = 1.0, speed = dot(uSkyFlight, uSkyFlight);
  if (speed > 1e-6) {
    /* Aberration: what we see in direction dir really comes from further back. */
    float v = sqrt(speed); vec3 way = uSkyFlight / v;
    float c = dot(dir, way), g = sqrt(1.0 - speed), shift = g / (1.0 - v * c);
    float c2 = (c - v) / (1.0 - v * c);
    vec3 side = dir - way * c; float l = length(side);
    dir = way * c2 + (l > 1e-5 ? side / l : vec3(0.0)) * sqrt(max(0.0, 1.0 - c2 * c2));
    spread *= shift; boost = shift;
  }
  float lod = log2(spread / uSkyMaps.x);
  vec3 light = textureLod(uSkyHaze, dir, max(lod, 0.0)).rgb * (uSkyLight.x * boost);
  float exact = clamp(uSkyMaps.y + 1.0 - lod, 0.0, 1.0);
  if (exact > 0.0) {
    float wide = spread * uSkySoft;
    uvec4 s = textureLod(uSkyStars, dir, clamp(ceil(log2(wide / uSkyMaps.z)), 0.0, uSkyMaps.w));
    if (s.y != 0u) {
      float tight = 1.0 / (0.54 * wide * wide), dim = uSkyPixel / spread;
      vec3 points = skyStar(s.xy, dir, tight);
      if (s.w != 0u) points += skyStar(s.zw, dir, tight);
      light += points * (exact * dim * dim * boost * boost * uSkyLight.y);
    }
  }
  return light;
}
`;
    new p.cE(0, 0, 0);
    let P = new p.cE(620, 60, -980),
      U = new p.cE(-1500, 220, -1700);
    new p.cE(-0.35, 0.42, -0.84).normalize();
    var D = e.i(750547);
    let B = `
#define PI 3.14159265359
uniform vec3 eye, camX, camY, camZ;
uniform float R;      // how far the eye is from the centre
uniform float rootF;  // sqrt(1 - 1/R), given on its own because near the horizon 1 - 1/R rounds to nothing
uniform float pixel;  // how wide one pixel is, in radians
uniform float edge;   // where the shadow starts, as an angle from "straight away from the hole"
varying vec2 vUv;
vec3 look(vec2 at){ vec2 p = at * 2.0 - 1.0; return normalize(camZ + camX * p.x + camY * p.y); }
vec4 bend(vec4 q){ return vec4(q.y, (1.5 * q.x - 1.0) * q.x, q.w, (3.0 * q.x - 1.0) * q.z); }
/** q = u, u', and how both change per radian of view. One Runge-Kutta step of h radians. */
vec4 stride(vec4 q, float h){
  vec4 a = bend(q), b = bend(q + a * (0.5 * h)), c = bend(q + b * (0.5 * h)), d = bend(q + c * h);
  return q + (a + 2.0 * (b + c) + d) * (h / 6.0);
}
vec4 begin(float c, float s){ float u = 1.0 / R; return vec4(u, -u * rootF * c / s, 0.0, u * rootF / (s * s)); }
`,
      L = `
vec3 planck(float T){ return vec3(12.63, 17.46, 30.10) / (exp(vec3(23.51, 26.24, 30.94) / max(T, 0.2)) - 1.0); }
`,
      I = `
${B}
${R}
uniform sampler2D gas;
uniform vec4 gasBox;  // where the gas picture is on screen, 0..1
uniform vec3 shift;   // how much brighter red, green and blue get when light falls down to the eye
uniform vec4 ember;   // the last light: its colour, and how much
uniform float seen;   // how much of the sky is still there
uniform float rim;    // where the sky ends: the edge, but never smaller than a pixel can show
uniform vec2 hush;    // darker behind the words in the lower left: how much, and the picture's shape
uniform float sharp;  // the gas picture is smaller than the screen: enlarge it with a sharper filter
uniform vec2 gasSize, gasPart; // its size in dots, and how much of its texture is in use
vec4 gasAt(vec2 at){
  // Catmull-Rom in five reads.
  vec2 p = at * gasSize, c = floor(p - 0.5) + 0.5, f = p - c, w0 = f * (-0.5 + f * (1.0 - 0.5 * f)), w1 = 1.0 + f * f * (-2.5 + 1.5 * f), w2 = f * (0.5 + f * (2.0 - 1.5 * f)), w3 = f * f * (-0.5 + 0.5 * f), m = w1 + w2, o = w2 / m;
  vec2 a = (c - 1.0) / gasSize, b = (c + o) / gasSize, d = (c + 2.0) / gasSize;
  #define GAS(p) texture2D(gas, min(p, 1.0 - 0.5 / gasSize) * gasPart)
  vec4 t = GAS(b) * m.x * m.y; float w = m.x * m.y;
  t += GAS(vec2(b.x, a.y)) * m.x * w0.y + GAS(vec2(b.x, d.y)) * m.x * w3.y + GAS(vec2(a.x, b.y)) * w0.x * m.y + GAS(vec2(d.x, b.y)) * w3.x * m.y;
  w += m.x * (w0.y + w3.y) + m.y * (w0.x + w3.x);
  return max(t / w, 0.0);
}
void main(){
  vec3 d = look(vUv), up = eye / R, side = d - up * dot(d, up);
  float s = max(length(side), 1e-6), c = dot(d, up), from = atan(s, c), cover = clamp((rim - from) / pixel + 0.5, 0.0, 1.0);
  side /= s;
  vec3 light = vec3(0.0);
  if (cover > 0.0 && seen > 0.0) {
    float end = 0.0, squeeze = 1.0; bool free = false;
    if (R > 100.0 && (c > 0.0 || R * s > 40.0)) {
      // Far from the hole light bends so little that two terms of the series are exact enough.
      float t = s / (1.0 + c); end = from + t / R + (0.9375 * (from - s * c) / (s * s) - 0.5 * t) / (R * R); free = true;
      if (s < 0.02) end = from;
    } else {
      vec4 q = begin(c, s); float phi = 0.0;
      for (int i = 0; i < 72; i++) {
        float h = min(STRIDE, 0.25 / abs(q.y) + 0.02);
        if (q.y < 0.0) h = min(h, 1.1 * atan(q.x, -q.y) + 1e-4);
        vec4 n = stride(q, h); phi += h;
        if (n.x <= 0.0) { float k = -n.x / n.y; end = phi + k; squeeze = abs((n.z + n.w * k) / n.y); free = true; break; }
        if (n.x > 1.0 || phi > 14.0) break;
        q = n;
      }
    }
    if (free) {
      float spread = pixel * max(squeeze, abs(sin(end)) / s);
      light = sky(up * cos(end) + side * sin(end), min(spread, 1.0)) * shift * cover * seen;
    }
  }
  light += ember.rgb * cover * ember.a;
  vec4 g = vec4(0.0, 0.0, 0.0, 1.0);
  if (vUv.x > gasBox.x && vUv.y > gasBox.y && vUv.x < gasBox.z && vUv.y < gasBox.w) g = sharp > 0.5 ? gasAt(vUv) : texture2D(gas, vUv);
  vec2 away = (vUv - vec2(0.12, 0.1)) * vec2(hush.y, 1.0) / vec2(1.3, 0.46);
  gl_FragColor = vec4((light * g.a + g.rgb) * (1.0 - hush.x * exp(-pow(dot(away, away), 1.6))), 1.0);
}`,
      V = `
${B}
${L}
uniform sampler2D web;
uniform float turn;    // time for the gas, in units of light crossing the hole's radius
uniform float smear;   // extra blur along the orbit, for when time runs fast
uniform float glow, heat, thick, lean, crisp, hard, rich, tame, dots, span, cool;
uniform vec4 region;   // the part of the picture this draws, 0..1
const float IN = 3.0, OUT = 13.0, THICK = 0.018, REACH = 2.3;
const float NEAR = 1.0 / 1.25, FAR = 1.0 / (OUT * 1.12);
float hash(float n){ return fract(sin(n * 12.9898) * 43758.5453); }
float orbit(float u){ return sqrt(0.5 * u * u * u); }
/** One octave of the gas at (angle, log radius): two neighbouring rings, each turned by its own speed, faded over without losing contrast. */
vec4 ring(vec2 at, float width, float times, float seed, vec2 ga, vec2 gb){
  float j = at.y / width, i = floor(j), w = smoothstep(0.12, 0.88, j - i), k = times / (2.0 * PI);
  vec2 a = vec2(at.x - orbit(exp(-i * width)) * turn, at.y), b = vec2(at.x - orbit(exp(-(i + 1.0) * width)) * turn, at.y);
  float ha = hash(i + seed), hb = hash(i + 1.0 + seed);
  a = a * k + vec2(ha, hb * 0.37 + ha * 5.1); b = b * k + vec2(hb, hash(i + 2.0 + seed) * 0.37 + hb * 5.1);
  ga *= k; gb *= k;
  vec4 m = vec4(0.5), va = textureGrad(web, a, ga, gb) - m, vb = textureGrad(web, b, ga, gb) - m;
  return m + mix(va, vb, w) / sqrt(w * w + (1.0 - w) * (1.0 - w));
}
vec4 trace(vec3 up, vec3 side, float s, float c, float jitter){
  float b = R * s / rootF, phi = 0.0, through = 1.0, wait = jitter;
  if (R > OUT * 1.15 && (b > OUT * 1.18 || c > 0.0)) return vec4(0.0, 0.0, 0.0, 1.0);
  vec3 across = cross(up, side), light = vec3(0.0);
  vec4 q = begin(c, s);
  // The ray's height over the disk is A sin(phi - p0) / u. "spin" is its angular momentum around the disk's axis.
  float A = max(length(vec2(up.y, side.y)), 1e-4), p0 = atan(-up.y, side.y), spin = -b * across.y;
  float slab = THICK * REACH / A, w = slab >= 1.0 ? 0.5 * PI : asin(slab);
  for (int i = 0; i < STEPS; i++) {
    float u = q.x, v = q.y, k = phi - p0, da = k - floor(k / PI + 0.5) * PI, run = length(vec2(u, v)), h;
    if ((u < FAR && v < 0.0) || (u > NEAR && v > 0.0) || u > 1.01 || through < 0.015) break;
    bool inside = u > FAR && abs(da) < w;
    // Inside the gas: small steps, starting a random part of a step in so they can't show up as stripes. Outside: as far as is safe.
    if (inside) { h = min(2.0 * w / CUTS, (0.05 + 0.016 / u) * u * u / run * COARSE) * wait; wait = 1.0; }
    else {
      h = min(min(0.2, 0.25 / abs(v) + 0.02), (da < -w ? -w - da : PI - w - da) + 1e-3);
      if (u < FAR && v > 0.0) h = min(h, (FAR - u) / v + 2e-3);
      wait = through < 1.0 || phi > PI ? 0.7 : jitter;
    }
    q = stride(q, h); phi += h; u = q.x; v = q.y;
    if (!inside || u < FAR || u > NEAR) continue;
    float r = 1.0 / u; vec3 at = up * cos(phi) + side * sin(phi); float level = length(at.xz), y = at.y / THICK, ang = atan(at.z, at.x), lr = log(r * level);
    // How wide the pixel is on the gas in (angle, log radius): across the ray's plane, and along it.
    vec2 out_ = at.xz / level, ga = crisp * pixel * abs(sin(phi)) / s * vec2(across.z * out_.x - across.x * out_.y, dot(across.xz, out_)), gb = vec2(0.0, min(crisp * pixel * abs(q.z) / u, 0.25));
    // Each step stands for everything it passed, so the picture is blurred by the length of the step too.
    vec3 way = side * cos(phi) - up * sin(phi) - at * (v / u); vec2 flat_ = vec2(way.z * out_.x - way.x * out_.y, dot(way.xz, out_)), gone = h * span * lean * flat_;
    // Crossing the thin slab the ray also drifts sideways over the strands, which would smear them toward the eye. Most of that drift is taken back.
    vec2 drift = -y * THICK * flat_ * sign(way.y) / max(abs(way.y), 1e-3) * (1.0 - lean); drift *= 1.0 / max(1.0, length(drift) / 0.1);
    ang += drift.x; lr += drift.y;
    // All these blurs together are one ellipse. Dropping any of them would let strands thinner than a dot turn into combs.
    float haste = smear * orbit(u); vec3 e = vec3(ga * ga + gb * gb + gone * gone, ga.x * ga.y + gone.x * gone.y); e.x += haste * haste;
    float mid = 0.5 * (e.x + e.y), dif = 0.5 * (e.x - e.y), far = sqrt(dif * dif + e.z * e.z);
    vec2 axis = normalize((dif > 0.0 ? vec2(dif + far, e.z) : vec2(e.z, far - dif)) + vec2(1e-12, 0.0));
    ga = axis * sqrt(mid + far); gb = vec2(-axis.y, axis.x) * sqrt(max(mid - far, 0.0));
    // The gas itself.
    float wob = 0.35 * sin(ang * 2.0 - turn * 0.012 + lr * 3.0) + 0.2 * sin(ang * 5.0 - turn * 0.02 + 1.7);
    vec4 big = ring(vec2(ang, lr + wob * 0.1), 0.3, 2.0, 3.0, ga, gb);
    // The rim and the inner edge come apart strand by strand, instead of ending at a line.
    float ragged = (big.a - 0.5) * 5.0, tall = 0.3 + 0.9 * big.g, bare = max(smoothstep(OUT * 0.5, OUT * 1.1, r + ragged), 1.0 - smoothstep(1.7, 3.7, r + ragged * 0.12));
    float rho = exp(-0.5 * y * y / (tall * tall)) * (1.0 - bare) * (0.25 + 1.5 * big.a);
    if (rho < 0.004) continue;
    vec4 fine = ring(vec2(ang + big.g * 0.12, lr + wob * 0.05 + big.r * 0.05), 0.17, 5.0, 11.0, ga, gb);
    float strands = clamp(0.5 + hard * (big.r * 0.42 + fine.r * 0.36 + fine.b * 0.22 - 0.5), 0.0, 1.0);
    rho *= 3.0 * pow(max(strands - 0.62 * bare, 0.0), 3.0);
    // Temperature of a thin disk (Shakura and Sunyaev), hotter in its strands and cooler toward its skin.
    float x = 3.0 * u, T = heat * pow(min(x, 1.3), 0.95) * pow(max(1.0 - sqrt(min(x, 1.0)), 0.0) + 0.04, 0.25) / 0.46;
    T *= (cool + (1.25 - cool) * strands) * (1.0 - 0.09 * min(abs(y), 2.0));
    // Shift: gas on circles outside radius 3, falling freely inside it.
    float F = 1.0 - u, g = u < 1.0 / 3.0 ? sqrt(1.0 - 1.5 * u) / (1.0 - orbit(u) * spin) : 1.0 / max(0.942809 / F - spin * 1.7320508 * u * u + b * v / F * pow(max(3.0 * u - 1.0, 0.0), 1.5) / 3.0, 0.2);
    float block = 1.0 - exp(-rho * h * run / (u * u) * thick);
    light += planck(T * g / rootF) * (glow * block * through);
    through *= 1.0 - block;
  }
  // Like film: a narrower range of brightness than the real thing, so the hot side keeps its detail, and richer colour.
  float peak = max(max(light.r, light.g), max(light.b, 1e-4));
  return vec4(pow(light / peak, vec3(rich)) * pow(peak, tame), through);
}
void main(){
  // The disk turns so that its bright side, the one coming at us, is on the right. The words live on the left.
  const vec3 flip = vec3(1.0, 1.0, -1.0);
  vec3 d = look(mix(region.xy, region.zw, vUv)) * flip, up = eye / R * flip;
  float jitter = 1.0 - dots * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  float c = dot(d, up); vec3 side = d - up * c; float s = max(length(side), 1e-5), from = atan(s, c); side /= s;
  // The rings around the shadow are thinner than a pixel: there one pixel looks along several rays.
  float near = abs(from - edge) / pixel; int rays = near < 2.0 ? RAYS : near < 6.0 ? SOME : 1;
  vec4 sum = vec4(0.0);
  for (int i = 0; i < RAYS; i++) {
    if (i >= rays) break;
    float a = from + ((float(i) + 0.5) / float(rays) - 0.5) * pixel * 1.4;
    sum += trace(up, side, sin(a), cos(a), jitter);
  }
  gl_FragColor = sum / float(rays);
}`,
      _ = `
varying vec2 vUv;
vec2 rnd(vec2 p){ vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy) * 2.0 - 1.0; }
/** Gradient noise with n cells across the tile, so its edges meet. */
float noise(vec2 p, vec2 n, float seed){
  p *= n; vec2 i = floor(p), f = p - i, w = f * f * f * (f * (f * 6.0 - 15.0) + 10.0), o = vec2(seed * 17.0, seed * 5.0), j = mod(i + 1.0, n); i = mod(i, n);
  return mix(mix(dot(rnd(i + o), f), dot(rnd(vec2(j.x, i.y) + o), f - vec2(1, 0)), w.x), mix(dot(rnd(vec2(i.x, j.y) + o), f - vec2(0, 1)), dot(rnd(j + o), f - 1.0), w.x), w.y);
}
`,
      H = `
${_}
float swirl(vec2 p){ return noise(p, vec2(3.0, 4.0), 1.0) * 0.75 + noise(p, vec2(7.0, 9.0), 2.0) * 0.27 + noise(p, vec2(15.0, 23.0), 3.0) * 0.022; }
void main(){
  const float e = 0.002; vec2 p = vUv;
  vec2 g = vec2(swirl(p + vec2(0, e)) - swirl(p - vec2(0, e)), swirl(p - vec2(e, 0)) - swirl(p + vec2(e, 0))) / (2.0 * e);
  vec2 way = vec2(-0.97, 0.24) + g * 0.17;
  float dye = noise(p, vec2(12.0, 14.0), 4.0) + 0.7 * noise(p, vec2(27.0, 31.0), 5.0) + 0.45 * noise(p, vec2(58.0, 64.0), 15.0);
  float hair = 0.35 * noise(p, vec2(60.0, 70.0), 16.0) + 0.7 * noise(p, vec2(110.0, 140.0), 6.0) + noise(p, vec2(230.0, 280.0), 7.0);
  gl_FragColor = vec4(way * 0.25 + 0.5, dye * 0.5 + 0.5, hair * 0.5 + 0.5);
}`,
      G = `
varying vec2 vUv;
uniform float size, power, shape, flow;
float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float wave(float a){ return sin(a * 7.0 + 1.0) * 0.4 + sin(a * 13.0 - 2.0 + flow * 0.31) * 0.3 + sin(a * 29.0 + 4.0 - flow * 0.23) * 0.2 + sin(a * 53.0 + flow * 0.17) * 0.1; }
void main(){
  vec2 p = (vUv - 0.5) * vec2(shape, 1.0) * 2.0; float d = max(length(p), 1e-5), far = smoothstep(1.0, 6.0, d / size);
  float reach = size * (1.0 + 0.10 * far * wave(atan(p.y, p.x)));
  // A hard, burnt out middle, then the glare: a tight one that belongs to the light and a faint wide one from the lens.
  vec3 x = reach * vec3(1.03, 1.0, 0.955) / d, light = 1.0 - exp(-3.4 * pow(x, vec3(3.6)) - 0.22 * x * x);
  light = mix(light, vec3(1.0), smoothstep(0.9, 1.25, x.b)) * power;
  // The last grey step above black is hidden with a little noise.
  float n = hash(gl_FragCoord.xy) + hash(gl_FragCoord.yx + 71.0) - 1.0;
  gl_FragColor = vec4(light + n / 255.0 * step(light.g, 0.996), max(light.r, max(light.g, light.b)));
}`,
      $ = `
${_}
uniform sampler2D field;
void main(){
  vec2 a = vUv, b = vUv; vec2 sum = vec2(0.0), total = vec2(0.0);
  for (int i = 0; i < 40; i++) {
    float w = 1.0 - float(i) / 41.0; vec4 m = textureLod(field, a, 0.0), n = textureLod(field, b, 0.0);
    vec2 k = vec2(w, max(0.0, 1.0 - float(i) / 17.0)); sum += k * (m.zw + n.zw - 1.0); total += k;
    a += (m.xy - 0.5) * 4.0 * 0.0042; b -= (n.xy - 0.5) * 4.0 * 0.0042;
  }
  sum /= total;
  vec2 p = vUv + 0.05 * vec2(noise(vUv, vec2(5.0), 8.0), noise(vUv, vec2(5.0), 9.0));
  float puff = 0.5 + noise(p, vec2(6.0, 7.0), 10.0) * 0.8 + noise(p, vec2(13.0, 17.0), 11.0) * 0.5 + noise(p, vec2(27.0, 37.0), 12.0) * 0.3;
  float patch_ = 0.5 + noise(p, vec2(3.0), 13.0) * 0.9 + noise(p, vec2(7.0), 14.0) * 0.45;
  // Some of it is smooth and some of it frayed, or it looks combed by a machine.
  float rough = 0.5 + noise(p, vec2(4.0, 6.0), 18.0) * 1.1 + noise(p, vec2(9.0, 15.0), 19.0) * 0.5;
  gl_FragColor = clamp(vec4(0.5 + sum.x * 1.7, puff, 0.5 + sum.y * 2.3 * clamp(0.35 + 1.5 * rough, 0.15, 1.3), patch_), 0.0, 1.0);
}`,
      W = (e, t, a = {}) =>
        new p.Zg({
          vertexShader: y,
          fragmentShader: e,
          uniforms: t,
          defines: a,
          depthTest: !1,
          depthWrite: !1,
        }),
      j = {
        2: { scale: 1, dots: 55e4, STEPS: 128, CUTS: "15.0", RAYS: 7, SOME: 2, COARSE: "1.0" },
        1: { scale: 0.75, dots: 5e5, STEPS: 72, CUTS: "9.0", RAYS: 5, SOME: 2, COARSE: "1.4" },
        0: { scale: 0.5, dots: 12e4, STEPS: 42, CUTS: "5.0", RAYS: 3, SOME: 1, COARSE: "2.6" },
      },
      N = (e, t, a) => e + (t - e) * a;
    class O {
      screen = new x();
      web = new p.qL(1024, 1024, {
        wrapS: p.FP,
        wrapT: p.FP,
        minFilter: p.Q4,
        magFilter: p.VV,
        generateMipmaps: !0,
        depthBuffer: !1,
      });
      gas = new p.qL(1, 1, { type: p.HN, minFilter: p.VV, magFilter: p.VV, depthBuffer: !1 });
      view = {
        eye: { value: new p.cE() },
        camX: { value: new p.cE() },
        camY: { value: new p.cE() },
        camZ: { value: new p.cE() },
        R: { value: 1 },
        rootF: { value: 1 },
        pixel: { value: 0.001 },
        edge: { value: 3 },
      };
      field = W(H, {});
      bake = W($, { field: { value: null } });
      gasMaterial = W(V, {
        ...this.view,
        pixel: { value: 0.001 },
        web: { value: this.web.texture },
        turn: { value: 0 },
        smear: { value: 0 },
        glow: { value: 0 },
        heat: { value: 0 },
        thick: { value: 45 },
        lean: { value: 0.3 },
        crisp: { value: 0.85 },
        hard: { value: 2.2 },
        rich: { value: 2 },
        tame: { value: 0.65 },
        dots: { value: 0.4 },
        span: { value: 0.5 },
        cool: { value: 0.55 },
        region: { value: new p.$h(0, 0, 1, 1) },
      });
      skyMaterial = W(I, {
        ...q,
        ...this.view,
        gas: { value: this.gas.texture },
        gasBox: { value: new p.$h(0, 0, 1, 1) },
        gasSize: { value: new p.wq(1, 1) },
        gasPart: { value: new p.wq(1, 1) },
        shift: { value: new p.cE(1, 1, 1) },
        ember: { value: new p.$h() },
        seen: { value: 1 },
        rim: { value: 3 },
        hush: { value: new p.wq(0, 1) },
        sharp: { value: 0 },
      });
      white = W(G, {
        size: { value: 0 },
        power: { value: 1 },
        shape: { value: 1 },
        flow: { value: 0 },
      });
      black = W("void main(){ gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0); }", {});
      baked = !1;
      warm = !1;
      fine;
      middle = new p.cE();
      glow = 15;
      heat = 5.4;
      near = 0.82;
      used = 0.6;
      dim = 0.55;
      turn = 0;
      forget = (0, S.j)("again", () => {
        S.W.earthSeconds = D.U.here = 0;
      });
      load = E;
      update(e) {
        let t = e.at("fall"),
          a = (0, D.y)((0, D.q)(t));
        ((D.U.t = t),
          t > 0 && t < D.T.point && ((D.U.here += e.dt), (S.W.earthSeconds += e.dt * a)),
          e.calm || (this.turn += 2.2 * e.dt * (Math.min(a, 6) - 1)),
          (S.W.white = (0, D.g)(t, e.at("ending"))),
          (S.W.dark = (0, D.k)(0.56, D.T.out[1], t) * (1 - (0, D.k)(0.05, 0.6, S.W.white))));
      }
      drawScreen(e) {
        let t = S.W.white;
        if (t <= 0) {
          if (this.warm) return;
          ((this.warm = !0),
            (this.white.uniforms.power.value = 0),
            e.renderer.setScissorTest(!0),
            e.renderer.setScissor(0, 0, 1, 1),
            this.screen.run(e.renderer, this.white, null),
            e.renderer.setScissorTest(!1));
          return;
        }
        let a = this.white.uniforms,
          i = Math.max(0, (t - 0.25) / 0.75);
        ((a.size.value = Math.max(
          1.3 / (e.height * e.dpr),
          0.005 * Math.pow(700, i) * (0, D.k)(0, 0.2, t) + 1e3 * (i >= 1),
        )),
          (a.power.value = (0, D.k)(0, 0.08, t)),
          (a.shape.value = e.width / e.height),
          (a.flow.value = e.calm ? 0 : e.time),
          this.screen.run(e.renderer, this.white, null));
      }
      draw(e, t) {
        let a = e.at("fall");
        if (a >= D.T.out[1]) return void this.screen.run(e.renderer, this.black, t);
        let i = e.camera,
          o = this.view,
          s = this.gasMaterial.uniforms,
          r = this.skyMaterial.uniforms;
        if (!this.baked) {
          this.web.texture.anisotropy = 0 === e.quality ? 2 : 4;
          let t = new p.qL(1024, 1024, { wrapS: p.FP, wrapT: p.FP, depthBuffer: !1 });
          (this.screen.run(e.renderer, this.field, t),
            (this.bake.uniforms.field.value = t.texture),
            this.screen.run(e.renderer, this.bake, this.web),
            t.dispose(),
            (this.baked = !0));
        }
        if (this.fine !== e.quality) {
          this.fine = e.quality;
          let { STEPS: t, CUTS: a, RAYS: i, SOME: o, COARSE: s } = j[e.quality];
          ((this.gasMaterial.defines = { STEPS: t, CUTS: a, RAYS: i, SOME: o, COARSE: s }),
            (this.skyMaterial.defines = { STRIDE: 0 === e.quality ? "0.3" : "0.2" }),
            (this.gasMaterial.needsUpdate = this.skyMaterial.needsUpdate = !0));
        }
        let { scale: l, dots: n } = j[e.quality],
          h = Math.max(2, Math.ceil(t.width * l)),
          u = Math.max(2, Math.ceil(t.height * l));
        (this.gas.width !== h || this.gas.height !== u) && this.gas.setSize(h, u);
        let c = Math.max(i.position.length(), 1),
          d = c < 1.3 ? (0, D.q)(a) : Math.log(c - 1),
          v = (0, D.y)(d),
          m = Math.tan((i.fov * Math.PI) / 360);
        (o.eye.value.copy(i.position).setLength(c),
          (o.R.value = c),
          (o.rootF.value = 1 / v),
          o.camX.value.setFromMatrixColumn(i.matrixWorld, 0).multiplyScalar(m * i.aspect),
          o.camY.value.setFromMatrixColumn(i.matrixWorld, 1).multiplyScalar(m),
          o.camZ.value.setFromMatrixColumn(i.matrixWorld, 2).negate(),
          (o.pixel.value = (2 * m) / t.height));
        let f = Math.asin(Math.min(1, (2.598076 * o.rootF.value) / c));
        ((o.edge.value = c > 1.5 ? Math.PI - f : f),
          (r.rim.value = Math.max(o.edge.value, 0.75 * o.pixel.value)));
        let g = 1 - (0, D.k)(D.T.out[0], D.T.out[1], a),
          w = e.calm ? (0, D.k)(0, 0.035, Math.abs(a - (D.T.turn[0] + D.T.turn[1]) / 2)) : 1,
          x = (e) => (Math.exp(e / 5.8) - 1) / (Math.exp(e / 5.8 / v) - 1) / Math.pow(v, this.dim);
        (r.shift.value
          .set(x(23.51), x(26.24), x(30.94))
          .multiplyScalar(w * N(0.42, 1, Math.max((0, D.k)(30, 90, c), (0, D.k)(...D.T.turn, a)))),
          (r.seen.value = 1 - (0, D.k)(800, 4e3, v)));
        let y = 0.002725 * v,
          b = Math.min(1, Math.pow(o.edge.value / (0.75 * o.pixel.value), 2)),
          M = (e, t) => (t / (Math.exp(e / y) - 1)) * this.glow * b,
          k = y > 0.4 ? M(23.51, 12.63) : 0,
          S = y > 0.4 ? M(26.24, 17.46) : 0,
          z = y > 0.4 ? M(30.94, 30.1) : 0,
          A = Math.max(k, S, z, 1e-6);
        (r.ember.value.set(
          (k / A) ** 1.6,
          (S / A) ** 1.6,
          (z / A) ** 1.6,
          Math.min(24, Math.pow(A, 0.65)) * g * w,
        ),
          r.hush.value.set(
            (0.62 * (0, D.k)(0.05, 0.12, a) + 0.33 * (0, D.k)(0.27, 0.32, a)) *
              (1 - (0, D.k)(0.42, 0.5, a)),
            i.aspect,
          ));
        let T = r.gasBox.value,
          q = 15.6;
        if ((T.set(0, 0, 1, 1), c > 1.05 * q)) {
          this.middle.set(0, 0, 0).applyMatrix4(i.matrixWorldInverse);
          let e = -this.middle.z,
            t = Math.asin(q / c),
            a = Math.hypot(this.middle.x, this.middle.z),
            o = Math.hypot(this.middle.y, this.middle.z),
            s = (a, i, o) => {
              let s = Math.atan2(a, e),
                r = Math.asin(Math.min(1, (c * Math.sin(t)) / i));
              return [
                Math.max(0, 0.5 + (0.5 * (s - r < -1.5 ? -1e3 : Math.tan(s - r))) / o),
                Math.min(1, 0.5 + (0.5 * (s + r > 1.5 ? 1e3 : Math.tan(s + r))) / o),
              ];
            };
          if (e < 0 && a > q && o > q) T.set(0, 0, 0, 0);
          else {
            let [e, t] = s(this.middle.x, a, m * i.aspect),
              [r, l] = s(this.middle.y, o, m);
            T.set(e, r, Math.max(e, t), Math.max(r, l));
          }
        }
        ((s.turn.value = e.calm ? 60 : 2.2 * e.time + this.turn),
          (s.glow.value = this.glow * w * r.seen.value),
          (s.heat.value =
            this.heat *
            N(this.near, 1, (0, D.k)(4, 26, c)) *
            Math.pow(v, -N(this.used, 0.93, (0, D.k)(1.5, 5, v)))));
        let F = Math.min(1, Math.sqrt(n / Math.max(1, (T.z - T.x) * (T.w - T.y) * h * u))),
          E = Math.round(h * F),
          C = Math.round(u * F);
        if (((s.pixel.value = (2 * m) / C), T.z > T.x && T.w > T.y)) {
          let t = Math.floor(T.x * E),
            a = Math.floor(T.y * C),
            i = Math.ceil(T.z * E),
            o = Math.ceil(T.w * C);
          T.set(t / E, a / C, i / E, o / C);
          let r = Math.max(0, t - 3),
            l = Math.max(0, a - 3),
            n = Math.min(E, i + 3) - r,
            h = Math.min(C, o + 3) - l;
          (s.region.value.set(r / E, l / C, (r + n) / E, (l + h) / C),
            this.gas.viewport.set(r, l, n, h),
            this.screen.run(e.renderer, this.gasMaterial, this.gas));
        }
        (r.gasSize.value.set(E, C),
          r.gasPart.value.set(E / h, C / u),
          (r.sharp.value = +(E < t.width)),
          this.screen.run(e.renderer, this.skyMaterial, t));
      }
      dispose() {
        (this.forget(),
          [
            this.field,
            this.bake,
            this.white,
            this.black,
            this.gasMaterial,
            this.skyMaterial,
            this.web,
            this.gas,
          ].forEach((e) => e.dispose()));
      }
    }
    let Y = (e, t, a) => e + (t - e) * a,
      Z = new p.cE(),
      X = new p.cE(),
      Q = {
        hole: (e, t, a, i) => {
          let o = Math.min(1, e / 0.8),
            s = +!t.calm,
            r = 0.62 + 0.72 * o + s * t.pointer.x * 0.05,
            l = Y(0.105, 0.5, (0, D.k)(0.08, 1.05, o)) + s * t.pointer.y * 0.025,
            n = 24.1 + 6.4 * (0, D.k)(0, 0.35, o) - 4.5 * (0, D.k)(0.4, 1, o);
          a.set(Math.sin(r) * Math.cos(l), Math.sin(l), Math.cos(r) * Math.cos(l)).multiplyScalar(
            n,
          );
          let h = t.width / t.height > 1.05,
            u = (0, D.k)(0, 0.3, o);
          (Z.set(Math.cos(r), 0, -Math.sin(r)),
            i.set(0, 0, 0),
            h ? i.addScaledVector(Z, -(0.27 * n) * u) : (i.y -= 0.22 * n * u));
        },
        fall: (e, t, a, i) => {
          let o = 1 + Math.exp((0, D.q)(e)),
            s = Y(1.42, 0.62, (0, D.k)(0, 0.3, e)),
            [r, l] = D.T.turn,
            n = Math.PI * (t.calm ? +(e > (r + l) / 2) : (0, D.k)(r, l, e)),
            h = t.calm ? 0 : 1 - (0, D.k)(0.36, 0.46, e);
          return (
            X.set(
              h * t.pointer.x * 0.04,
              Math.cos(s) + h * t.pointer.y * 0.03,
              Math.sin(s),
            ).normalize(),
            Z.set(1, 0, 0),
            a.copy(X).multiplyScalar(o),
            i
              .copy(X)
              .multiplyScalar(-Math.cos(n) * o)
              .addScaledVector(Z, Math.sin(n) * o)
              .add(a),
            { fov: Y(Y(45, 74, (0, D.k)(0.14, 0.38, e)), 24, (0, D.k)(0.41, 0.52, e)) }
          );
        },
      };
    var K = e.i(495010);
    let J = `
uniform vec2 uSize; // the canvas in CSS pixels
uniform vec2 uDot;  // the full stop, from the top left
vec4 place(vec2 p){ vec2 s = vec2(uDot.x + p.x, uDot.y - p.y) / uSize; return vec4(s.x * 2.0 - 1.0, 1.0 - s.y * 2.0, 0.0, 1.0); }
`,
      ee = "0.0431",
      et = {
        transparent: !0,
        depthTest: !1,
        depthWrite: !1,
        blending: p.UM,
        blendSrc: p.Vt,
        blendDst: p.oL,
        premultipliedAlpha: !0,
      },
      ea = () => ({
        x: 0,
        y: 0,
        turn: 0,
        size: 1,
        alongX: 1,
        alongY: 0,
        stretch: 0,
        lift: 0,
        alpha: 1,
      });
    class ei {
      text;
      mesh;
      moves;
      count;
      where;
      turn;
      along;
      constructor(e, t, a) {
        this.text = t;
        let i = (this.count = t.length),
          o = new p.CQ(1, 1, a, a),
          s = new p.Kx(),
          r = new Float32Array(4 * i),
          l = new Float32Array(4 * i),
          n = new Float32Array(i);
        ((s.index = o.index),
          s.setAttribute("position", o.getAttribute("position")),
          t.forEach((t, a) => {
            let i = e.glyphs.get(t);
            (r.set(i.box, 4 * a), l.set(i.uv, 4 * a), (n[a] = a));
          }),
          s.setAttribute("box", new p.VZ(r, 4)),
          s.setAttribute("cell", new p.VZ(l, 4)),
          s.setAttribute("letter", new p.VZ(n, 1)),
          (s.instanceCount = i),
          (this.moves = t.map(ea)),
          (this.where = t.map(() => new p.$h())),
          (this.turn = t.map(() => new p.$h())),
          (this.along = t.map(() => new p.$h())),
          (this.mesh = new p.kE(
            s,
            new p.Zg({
              ...et,
              vertexShader: `
          attribute vec4 box, cell; attribute float letter;
          uniform vec4 uWhere[${i}]; // place from the full stop, em, alpha
          uniform vec4 uTurn[${i}];  // turn, size, stretch, lift
          uniform vec4 uAlong[${i}]; // direction of the stretch, middle of the letter in em
          uniform float uClock, uLean, uShadow, uEm, uRim;
          uniform vec3 uTug;         // pointer from the full stop, and how hard it holds
          uniform vec2 uPull;
          varying vec2 vUv; varying float vAlpha, vSoft;
          ${J}
          ${K.l}
          void main(){
            int i = int(letter + 0.5);
            vec4 w = uWhere[i], t = uTurn[i], a = uAlong[i];
            vec2 k = position.xy + 0.5, em = mix(box.xy, box.zw, k);
            vUv = mix(cell.xy, cell.zw, k);
            // Turn and stretch about the letter's own middle.
            vec2 q = (em - a.zw) * w.z * t.y;
            float c = cos(t.x), s = sin(t.x);
            q = mat2(c, s, -s, c) * q;
            float along = dot(q, a.xy);
            vec2 across = q - a.xy * along;
            q = a.xy * along * (1.0 + t.z) + across / sqrt(1.0 + t.z);
            vec2 p = w.xy + a.zw * w.z + q;
            // A finger or the mouse can hold on to a letter for a moment.
            float near = exp(-dot(p - uTug.xy, p - uTug.xy) / (uEm * uEm * 0.12));
            p += uPull * near * uTug.z;
            p = fall(p, uClock, uLean, uEm, uRim);
            vSoft = uShadow * t.w;
            p += vec2(0.35, -0.75) * vSoft * uEm * 0.12;
            vAlpha = w.w;
            gl_Position = place(p);
          }`,
              fragmentShader: `
          uniform sampler2D uField; uniform float uShadow; varying vec2 vUv; varying float vAlpha, vSoft;
          void main(){
            float d = texture2D(uField, vUv).r;
            float edge = max(length(vec2(dFdx(d), dFdy(d))), 1e-5);
            // Browsers set text a touch bolder than its outline. This much makes the change from one to the other invisible.
            float ink = clamp(0.59 + d / edge, 0.0, 1.0);
            if (uShadow > 0.0) { float blur = 0.012 + 0.10 * vSoft; ink = smoothstep(-blur, blur, d) * 0.2 / (1.0 + 1.6 * vSoft); }
            float a = ink * vAlpha;
            gl_FragColor = vec4(vec3(uShadow > 0.0 ? 0.0 : ${ee}) * a, a);
          }`,
              uniforms: {
                uField: { value: e.texture },
                uSize: { value: new p.wq(1, 1) },
                uDot: { value: new p.wq() },
                uWhere: { value: this.where },
                uTurn: { value: this.turn },
                uAlong: { value: this.along },
                uClock: { value: 0 },
                uLean: { value: 0 },
                uRim: { value: 1 },
                uShadow: { value: 0 },
                uEm: { value: 1 },
                uTug: { value: new p.cE() },
                uPull: { value: new p.wq() },
              },
            }),
          )),
          (this.mesh.frustumCulled = !1),
          t.forEach((t, a) => {
            let i = e.glyphs.get(t).box;
            this.along[a].set(1, 0, (i[0] + i[2]) / 2, (i[1] + i[3]) / 2);
          }),
          o.dispose());
      }
      set(e, t, a, i, o) {
        let s = this.mesh.material.uniforms;
        (s.uSize.value.set(i, o), s.uDot.value.set(t, a), (s.uEm.value = e.em));
        for (let i = 0; i < this.count; i++) {
          let o = this.moves[i];
          (this.where[i].set(e.at[2 * i] + o.x - t, a - e.at[2 * i + 1] + o.y, e.em, o.alpha),
            this.turn[i].set(o.turn, o.size, o.stretch, o.lift),
            (this.along[i].x = o.alongX),
            (this.along[i].y = o.alongY));
        }
      }
      reset() {
        for (let e of this.moves) Object.assign(e, eo);
      }
      middle(e) {
        return this.along[e];
      }
      dispose() {
        (this.mesh.geometry.dispose(), this.mesh.material.dispose());
      }
    }
    let eo = ea();
    class es {
      mesh;
      constructor(e) {
        let t = e.glyphs.get(".");
        ((this.mesh = new p.kE(
          new p.CQ(2, 2),
          new p.Zg({
            ...et,
            vertexShader: `uniform vec2 uAt, uHalf; varying vec2 vP; ${J}
          void main(){ vP = position.xy * (uHalf + 3.0); gl_Position = place(vP + uAt); }`,
            fragmentShader: `
          uniform sampler2D uField; uniform vec4 uBox, uCell; uniform vec2 uMid, uHalf; uniform float uEm, uAwake, uAlpha, uRest; varying vec2 vP;
          void main(){
            vec2 q = vP / uHalf;
            float ring = (1.0 - length(q)) * min(uHalf.x, uHalf.y);
            // Its own glyph, at whatever size the full stop has now.
            vec2 em = uMid + q * uRest, k = clamp((em - uBox.xy) / (uBox.zw - uBox.xy), 0.0, 1.0);
            float d = mix(texture2D(uField, mix(uCell.xy, uCell.zw, k)).r / uRest * min(uHalf.x, uHalf.y), ring, uAwake);
            float a = clamp(0.59 + d / max(length(vec2(dFdx(d), dFdy(d))), 1e-5), 0.0, 1.0) * uAlpha;
            gl_FragColor = vec4(vec3(${ee} * (1.0 - uAwake)) * a, a);
          }`,
            uniforms: {
              uSize: { value: new p.wq(1, 1) },
              uDot: { value: new p.wq() },
              uAt: { value: new p.wq() },
              uHalf: { value: new p.wq(1, 1) },
              uField: { value: e.texture },
              uBox: { value: new p.$h(...t.box) },
              uCell: { value: new p.$h(...t.uv) },
              uMid: { value: new p.wq(e.dot.x, e.dot.y) },
              uRest: { value: e.dot.r },
              uEm: { value: 1 },
              uAwake: { value: 0 },
              uAlpha: { value: 1 },
            },
          }),
        )),
          (this.mesh.frustumCulled = !1));
      }
      set(e, t, a, i, o, s, r, l = 0) {
        let n = this.mesh.material.uniforms;
        (n.uSize.value.set(s, r),
          n.uDot.value.set(e, t),
          n.uHalf.value.set(a * (1 + l), a / (1 + l)),
          (n.uAwake.value = i),
          (n.uAlpha.value = o));
      }
      dispose() {
        (this.mesh.geometry.dispose(), this.mesh.material.dispose());
      }
    }
    function er(e, t, a, i, o, s, r) {
      for (let s = 0; s < i; s++) o[s] = e[t + s * a];
      ((s[0] = 0), (r[0] = -1e20), (r[1] = 1e20));
      for (let e = 1, t = 0; e < i; e++) {
        let a;
        do {
          let i = s[t];
          a = (o[e] - o[i] + e * e - i * i) / (e - i) / 2;
        } while (a <= r[t] && --t > -1);
        ((s[++t] = e), (r[t] = a), (r[t + 1] = 1e20));
      }
      for (let l = 0, n = 0; l < i; l++) {
        for (; r[n + 1] < l; ) n++;
        let i = s[n];
        e[t + l * a] = o[i] + (l - i) * (l - i);
      }
    }
    async function el(e, t) {
      let a = getComputedStyle(t),
        i = `${a.fontWeight} 256px ${a.fontFamily}`;
      await document.fonts.load(i, e);
      let o = document.createElement("canvas");
      o.width = o.height = 512;
      let s = o.getContext("2d", { willReadFrequently: !0 });
      ((s.font = i), (s.textBaseline = "alphabetic"));
      let r = [...new Set(e.replace(/\s/g, ""))].map((e) => {
          let t = s.measureText(e),
            a = Math.floor(-t.actualBoundingBoxLeft) - 40,
            i = Math.ceil(t.actualBoundingBoxAscent) + 40,
            o = Math.ceil(t.actualBoundingBoxRight) + 40 - a,
            r = Math.ceil(t.actualBoundingBoxDescent) + 40 + i;
          return { char: e, m: t, left: a, top: i, w: o, h: r, x: 0, y: 0 };
        }),
        l = 0,
        n = 0,
        h = 0;
      for (let e of r.toSorted((e, t) => t.h - e.h))
        (l + e.w > 1024 && ((l = 0), (n += h), (h = 0)),
          (e.x = l),
          (e.y = n),
          (l += e.w),
          (h = Math.max(h, e.h)));
      let u = n + h,
        c = new Uint16Array(1024 * u).fill(p.km.toHalfFloat(-0.15625)),
        d = new Float64Array(512),
        v = new Float64Array(513),
        m = new Int32Array(512),
        f = new Map();
      for (let e of r) {
        (s.clearRect(0, 0, 512, 512), s.fillText(e.char, -e.left, e.top));
        let t = s.getImageData(0, 0, e.w, e.h).data,
          a = e.w * e.h,
          i = new Float64Array(a),
          o = new Float64Array(a);
        for (let e = 0; e < a; e++) {
          let a = t[4 * e + 3] / 255;
          ((i[e] = a >= 1 ? 0 : a <= 0 ? 1e20 : Math.max(0, 0.5 - a) ** 2),
            (o[e] = a >= 1 ? 1e20 : a <= 0 ? 0 : Math.max(0, a - 0.5) ** 2));
        }
        for (let t of [i, o]) {
          for (let a = 0; a < e.w; a++) er(t, a, e.w, e.h, d, m, v);
          for (let a = 0; a < e.h; a++) er(t, a * e.w, 1, e.w, d, m, v);
        }
        for (let t = 0; t < e.h; t++)
          for (let a = 0; a < e.w; a++) {
            let s = t * e.w + a;
            c[(e.y + t) * 1024 + e.x + a] = p.km.toHalfFloat(
              (Math.sqrt(o[s]) - Math.sqrt(i[s])) / 256,
            );
          }
        f.set(e.char, {
          box: [e.left / 256, (e.top - e.h) / 256, (e.left + e.w) / 256, e.top / 256],
          uv: [e.x / 1024, (e.y + e.h) / u, (e.x + e.w) / 1024, e.y / u],
        });
      }
      let g = new p.U7(c, 1024, u, p.Tr, p.HN);
      ((g.minFilter = g.magFilter = p.VV), (g.needsUpdate = !0));
      let w = s.measureText(".");
      return {
        texture: g,
        glyphs: f,
        dot: {
          x: (w.actualBoundingBoxRight - w.actualBoundingBoxLeft) / 2 / 256,
          y: (w.actualBoundingBoxAscent - w.actualBoundingBoxDescent) / 2 / 256,
          r: (w.actualBoundingBoxRight + w.actualBoundingBoxLeft) / 2 / 256,
        },
        ascent: w.fontBoundingBoxAscent / 256,
      };
    }
    let en = (e) => ({ at: new Float32Array(2 * e), em: 1, dotX: 0, dotY: 0 }),
      eh = "u" < typeof document ? null : document.createRange(),
      eu =
        /[\p{Script=Arabic}\p{Script=Syriac}\p{Script=Mongolian}\p{Script=Devanagari}\p{Script=Bengali}\p{Script=Tamil}\p{Script=Telugu}\p{Script=Khmer}\p{Script=Myanmar}]/u,
      ec = (e, t, a) => {
        let i = Math.min(1, Math.max(0, (a - e) / (t - e)));
        return i * i * (3 - 2 * i);
      };
    class ed {
      scene = new p.P6();
      mesh;
      ink;
      road = new Float32Array(5120);
      table;
      material;
      time = -1;
      lag = 1;
      calm = !1;
      spat = !1;
      returns = !1;
      onGone = null;
      onBack = null;
      constructor() {
        ((this.table = new p.U7(this.road, 640, 2, p.W1, p.h5)),
          (this.material = new p.Zg({
            transparent: !0,
            depthTest: !1,
            depthWrite: !1,
            side: p.Vs,
            blending: p.UM,
            blendSrc: p.Vt,
            blendDst: p.oL,
            premultipliedAlpha: !0,
            vertexShader: `
        // Middle of its letter along the line, distance from that middle, height over the baseline, a number of its own.
        attribute vec4 spot;
        uniform sampler2D uRoad; uniform float uTime, uSpan, uPace, uCalm; uniform vec3 uUp;
        varying vec2 vUv; varying vec4 vGlow; varying vec3 vAt;
        vec4 road(float t, int row){
          float k = clamp(t / uSpan, 0.0, 0.9999) * float(639); int i = int(k);
          return mix(texelFetch(uRoad, ivec2(i, row), 0), texelFetch(uRoad, ivec2(i + 1, row), 0), k - float(i));
        }
        // Light from behind the hole is bent around it: a point there is seen further out than it is. (Thin lens, 2 rs D / (D D).)
        vec3 bent(vec3 p){
          vec3 e = cameraPosition, ahead = -e / length(e), to = p - e; float dl = length(e), ds = dot(to, ahead);
          if (ds <= dl) return p;
          vec3 off = to - ahead * ds; float l = max(length(off), 1e-4), beta = l / ds, ring = 2.0 * (ds - dl) / (dl * ds);
          float seen = 0.5 * (beta + sqrt(beta * beta + 4.0 * ring));
          return p + off * (seen * ds / l - 1.0) * smoothstep(0.0, 1.4, uTime);
        }
        void main(){
          vUv = uv;
          float t = spot.x / uPace + uTime * (1.0 - uCalm) + spot.w * 0.02 * smoothstep(0.5, 3.0, uTime) * (1.0 - uCalm);
          vec4 state = road(t, 1);
          // Each letter is drawn out along the way as much as its speed says, and gets thinner for it.
          float quick = state.x / uPace, drawn = pow(max(quick, 0.2), 0.62), thin = pow(max(quick, 0.6), -0.32) * state.z;
          float own = t + spot.y * drawn / max(state.x, 0.05);
          vec3 p = road(own, 0).xyz;
          float loose = smoothstep(0.6, 3.5, uTime) * (1.0 - uCalm);
          vec3 up = normalize(mix(uUp, vec3(0.0, 1.0, 0.0), smoothstep(0.0, 2.0, uTime)));
          p += up * (spot.z * thin + (sin(spot.w * 40.0 + uTime * 0.9) * 0.09 + spot.y * sin(spot.w * 71.0) * 0.3) * loose * state.z);
          vAt = p;
          vGlow = vec4(road(own, 1).y, spot.x, spot.w, state.w);
          gl_Position = projectionMatrix * viewMatrix * vec4(bent(p), 1.0);
        }`,
            fragmentShader: `
        uniform sampler2D uInk; uniform float uTime, uCalm, uLine, uBright;
        varying vec2 vUv; varying vec4 vGlow; varying vec3 vAt;
        // Colour of something white-hot at a temperature in kelvin, brightest channel 1.
        vec3 heat(float k){ float t = k / 6500.0;
          return vec3(1.0, pow(t, 1.25), pow(t, 2.7)) * smoothstep(300.0, 1200.0, k); }
        void main(){
          vec4 ink = texture2D(uInk, vUv);
          if (ink.a < 0.004) discard;
          // One minus the rest: 1 far away, 0 at the edge. Light loses that much of its energy on the way out.
          float g = vGlow.x, out1 = pow(g, 1.8) * smoothstep(0.2, 0.3, g);
          if (uCalm > 0.5) { float k = clamp((uTime - 0.6 - 3.2 * vGlow.y / uLine) / 2.6, 0.0, 1.0); g = 1.0 - 0.75 * k; out1 = (1.0 - k) * (1.0 - k); }
          vec3 c = ink.rgb * heat(6500.0 * g) * uBright * out1;
          float a = ink.a * smoothstep(0.0, 0.05, out1);
          // The disk covers what is on its far side.
          vec3 to = vAt - cameraPosition; float cross1 = -cameraPosition.y / to.y;
          if (cross1 > 0.0 && cross1 < 1.0) { float r = length((cameraPosition + to * cross1).xz); float hid = 0.9 * smoothstep(2.9, 3.4, r) * (1.0 - smoothstep(10.0, 13.0, r)) * smoothstep(0.4, 1.6, uTime); c *= 1.0 - hid; a *= 1.0 - hid; }
          gl_FragColor = vec4(c, a);
        }`,
            uniforms: {
              uRoad: { value: this.table },
              uInk: { value: null },
              uTime: { value: 0 },
              uSpan: { value: 1 },
              uPace: { value: 1 },
              uLine: { value: 1 },
              uCalm: { value: 0 },
              uBright: { value: 1 },
              uUp: { value: new p.cE(0, 1, 0) },
            },
          })));
      }
      get falling() {
        return this.time >= 0;
      }
      take({ text: e, from: t, returns: a, gone: i, back: o }, s, r, l, n) {
        let h;
        this.clear();
        let u = (function (e, t) {
          let a = t.firstChild,
            i = [];
          if (!a) return i;
          let o = new Intl.Segmenter(void 0, {
              granularity: eu.test(e) ? "word" : "grapheme",
            }).segment(e),
            s = document.createRange(),
            r = -1 / 0;
          for (let { segment: e, index: t } of o) {
            (s.setStart(a, Math.min(t, a.length)), s.setEnd(a, Math.min(t + e.length, a.length)));
            let o = s.getBoundingClientRect();
            if (o.top > r + 0.5 * o.height || !i.length) {
              if (!o.height) continue;
              (i.push({ pieces: [] }), (r = o.top));
            }
            e.trim() &&
              i[i.length - 1].pieces.push({
                text: e,
                left: o.left,
                right: o.right,
                top: o.top,
                bottom: o.bottom,
              });
          }
          return i.filter((e) => e.pieces.length);
        })(e, t);
        if (!u.length) return i();
        let c = getComputedStyle(t),
          d = parseFloat(c.fontSize),
          v = 1 / 0,
          m = -1 / 0,
          f = 1 / 0,
          g = -1 / 0;
        for (let e of u)
          for (let t of e.pieces)
            ((v = Math.min(v, t.left)),
              (m = Math.max(m, t.right)),
              (f = Math.min(f, t.top)),
              (g = Math.max(g, t.bottom)));
        let w = 0.25 * d,
          x = u.flatMap((e) => e.pieces),
          y = Math.max(...x.map((e) => e.bottom - e.top)) + 2 * w,
          b = document.createElement("canvas"),
          M = b.getContext("2d"),
          k = 3,
          S = 0,
          z = 0,
          A = [];
        for (; ; k *= 0.8) {
          A.length = 0;
          let e = 0,
            t = 0;
          for (let a of x) {
            let i = a.right - a.left + 2 * w;
            (e > 0 && (e + i) * k > 2048 && ((e = 0), (t += y)),
              A.push({ x: e, y: t }),
              (e += i),
              (S = Math.max(S, e)));
          }
          if ((z = t + y) * k <= 2048 && S * k <= 4096) break;
          S = 0;
        }
        ((b.width = Math.ceil(S * k)),
          (b.height = Math.ceil(z * k)),
          M.scale(k, k),
          (M.font = `${c.fontWeight} ${c.fontSize} ${c.fontFamily}`),
          (M.letterSpacing = "normal" === c.letterSpacing ? "0px" : c.letterSpacing),
          (M.fillStyle = "#fff"),
          (M.textAlign = "left"));
        let T = Math.round(M.measureText("x").fontBoundingBoxAscent);
        x.forEach((e, t) => M.fillText(e.text, A[t].x + w, A[t].y + w + T));
        let q = (this.ink = new p.Nk(b));
        ((q.generateMipmaps = !0),
          (q.minFilter = p.Q4),
          (q.magFilter = p.VV),
          (q.anisotropy = 8),
          (q.premultiplyAlpha = !0));
        let F = s.position,
          E = new p.cE(),
          C = new p.cE(),
          R = new p.cE();
        (s.matrixWorld.extractBasis(C, R, E), E.negate());
        let P = 1.12 * F.length(),
          U = (2 * P * Math.tan((s.fov * Math.PI) / 360)) / l,
          D = (f + g) / 2,
          B = Math.max((m - v) * U, 0.6);
        this.pave(
          ((h = v),
          F.clone()
            .addScaledVector(E, P)
            .addScaledVector(C, (h - r / 2) * U)
            .addScaledVector(R, (l / 2 - D) * U)),
          C,
          B,
        );
        let L = [],
          I = [],
          V = [],
          _ = 0.2 * d;
        x.forEach((e, t) => {
          let a = (e.left + e.right) / 2,
            i = (43758.5 * Math.sin((t + 1) * 91.7)) % 1,
            o = e.left - _,
            s = e.right + _,
            r = e.top - _,
            l = e.bottom + _;
          for (let n = 0; n <= 2; n++)
            for (let h = 0; h <= 10; h++) {
              let u = L.length / 4,
                c = o + ((s - o) * h) / 10,
                d = r + ((l - r) * n) / 2;
              (L.push((a - v) * U, (c - a) * U, (D - d) * U, i),
                I.push(
                  ((A[t].x + w + c - e.left) * k) / b.width,
                  1 - ((A[t].y + w + d - e.top) * k) / b.height,
                ),
                h < 10 && n < 2 && V.push(u, u + 1, u + 11, u + 1, u + 12, u + 11));
            }
        });
        let H = new p.ld();
        (H.setAttribute("position", new p.f5(new Float32Array((L.length / 4) * 3), 3)),
          H.setAttribute("spot", new p.f5(new Float32Array(L), 4)),
          H.setAttribute("uv", new p.f5(new Float32Array(I), 2)),
          H.setIndex(V),
          (this.mesh = new p.kE(H, this.material)),
          (this.mesh.frustumCulled = !1),
          this.scene.add(this.mesh));
        let G = this.material.uniforms;
        ((G.uInk.value = q),
          G.uUp.value.copy(R),
          (G.uLine.value = B),
          (G.uCalm.value = +!!n),
          (this.time = 0),
          (this.calm = n),
          (this.returns = a),
          (this.spat = !1),
          (this.onGone = i),
          (this.onBack = o));
      }
      pave(e, t, a) {
        let i = e.clone().addScaledVector(t, a),
          o = Math.max(2.2, Math.hypot(i.x, i.z)),
          s = [],
          r = new p.cE(),
          l = new p.cE(),
          n = (e, a) => {
            r.copy(i);
            let n = 0,
              h = 0;
            for (let i = 0; i < 4e3; i++) {
              let i = Math.hypot(r.x, r.z);
              if ((a && s.push(r.x, r.z, i), i < 1.045)) break;
              let u = e * ec(0, 0.5 * o, h);
              (l.set(-r.z - u * r.x, 0, r.x - u * r.z).normalize(),
                l.lerp(t, 1 - ec(-0.1 * o, 0.75 * o, h)).setY(0),
                l.normalize(),
                (n += ((-r.z * l.x + r.x * l.z) / (i * i)) * 0.04),
                r.addScaledVector(l, 0.04),
                (h += 0.04));
            }
            return n;
          },
          h = Math.atan2(i.x, i.z);
        for (; h < 3.3; ) h += 2 * Math.PI;
        let u = 0.04,
          c = 2.5;
        for (let e = 0; e < 18; e++) {
          let e = (u + c) / 2;
          n(e, !1) > h - 0.12 ? (u = e) : (c = e);
        }
        n(u, !0);
        let d = s.length / 3,
          v = (d - 1) * 0.04,
          m = [0],
          f = (e) => {
            let t = Math.max(1.045, s[3 * e + 2]);
            return Math.pow(o / t, 0.55) * Math.pow(1 - 1 / t, 0.55) * 1.05;
          };
        for (let e = 1; e < d; e++) m.push(m[e - 1] + 0.04 / f(e - 1));
        let g = (a + m[d - 1]) / 7.4;
        this.lag = a / g;
        let w = this.lag + m[d - 1] / g + 6,
          x = w / 639;
        for (let a = 0, o = 0; a < 640; a++) {
          let l = a * x,
            n = (l - this.lag) * g,
            h = 99,
            u = g;
          if (n <= 0) r.copy(e).addScaledVector(t, g * l);
          else {
            for (; o < d - 2 && m[o + 1] < n; ) o++;
            let e = Math.min(1, (n - m[o]) / (m[o + 1] - m[o])),
              t = Math.max(0, n - m[d - 1]) / g,
              a = 3 * o,
              l = (o + e) * 0.04,
              c = s[a + 2] + (s[a + 5] - s[a + 2]) * e,
              p = -0.09 * (1 - Math.exp(-(0.7 * t))),
              w = s[a] + (s[a + 3] - s[a]) * e,
              x = s[a + 1] + (s[a + 4] - s[a + 1]) * e;
            (r.set(w * Math.cos(p) + x * Math.sin(p), 0, x * Math.cos(p) - w * Math.sin(p)),
              (r.y = i.y + (0.3 + 0.26 * (c - 1) - i.y) * ec(-0.15 * v, 0.8 * v, l)),
              (h = Math.hypot(r.x, r.z) - 0.02 * (1 - Math.exp(-t))),
              (u = g * Math.max(f(o), 0.22)));
          }
          r.toArray(this.road, 4 * a);
          let c = (640 + a) * 4;
          ((this.road[c] = u),
            (this.road[c + 1] = Math.sqrt(Math.max(0, 1 - 1 / Math.max(h, 1)))),
            (this.road[c + 2] = 0.72 + 0.28 * ec(1, 4, h)),
            (this.road[c + 3] = n));
        }
        ((this.table.needsUpdate = !0),
          (this.material.uniforms.uPace.value = g),
          (this.material.uniforms.uSpan.value = w));
      }
      update(e, t) {
        if (this.time < 0) return;
        ((this.time += e), void 0 !== t && (this.time = t));
        let a = this.time,
          i = this.calm ? 6.6 : 8.4,
          o = this.calm ? a : a < 1.6 ? (a * a) / 3.2 : a - 0.8;
        if (this.returns && a > i + 0.7) {
          this.spat || ((this.spat = !0), this.onGone?.());
          let e = Math.min(1, (a - i - 0.7) / 1.5);
          if (
            ((o =
              (i - 2.1) * Math.pow(1 - e, 2.2) -
              (this.calm ? 0 : 0.09 * Math.sin(e * Math.PI * 5) * ec(0.55, 0.8, e) * (1 - e) * 4)),
            e >= 1)
          ) {
            (this.onBack?.(), this.clear());
            return;
          }
        } else if (!this.returns && a > i) {
          (this.onGone?.(), this.clear());
          return;
        }
        let s = this.material.uniforms;
        ((s.uTime.value = Math.max(o, -0.2)), (s.uBright.value = 1.25 + 0.45 * ec(0.2, 2.5, a)));
      }
      warm(e, t, a) {
        this.pave(new p.cE(-7, 3, -2), new p.cE(1, 0, 0), 5);
        let i = new p.ld();
        (i.setAttribute("position", new p.f5(new Float32Array(9), 3)),
          i.setAttribute("spot", new p.f5(new Float32Array(12), 4)),
          i.setAttribute("uv", new p.f5(new Float32Array(6), 2)),
          i.setIndex([0, 1, 2]));
        let o = new p.kE(i, this.material);
        ((o.frustumCulled = !1),
          this.scene.add(o),
          e.setRenderTarget(a),
          e.render(this.scene, t),
          this.scene.remove(o),
          i.dispose());
      }
      draw(e, t, a) {
        !(this.time < 0) && this.mesh && (e.setRenderTarget(a), e.render(this.scene, t));
      }
      clear() {
        (this.mesh &&
          (this.scene.remove(this.mesh), this.mesh.geometry.dispose(), (this.mesh = void 0)),
          this.ink?.dispose(),
          (this.ink = void 0),
          (this.material.uniforms.uInk.value = null),
          (this.time = -1),
          (this.onGone = this.onBack = null));
      }
      dispose() {
        (this.clear(), this.table.dispose(), this.material.dispose());
      }
    }
    let ev = [0.12, 0.72, 1.62, 2.18, 2.74, 3.3, 3.9, 4.4, 5.12, 5.62],
      em = [0.05, 0, 0.09, 0.03, 0, 0.08, 0.04, 0.02, 0.06, 0.1],
      ef = [1, 1.15, 0.86, 1.05, 1.2, 0.98, 1.1, 1.04, 0.95, 0.88],
      ep = (e) => Math.min(1, Math.max(0, e)),
      eg = (e, t, a) => {
        let i = ep((a - e) / (t - e));
        return i * i * (3 - 2 * i);
      };
    class ew {
      mesh;
      tips = new Float32Array(11);
      constructor(e, t, a) {
        let i = [],
          o = [];
        for (let a = 0; a < 10; a++)
          for (let s = 0; s <= t; s++)
            for (let r = 0; r <= e; r++) {
              if (s < t && r < e) {
                let t = i.length / 3,
                  a = t + e + 1;
                o.push(t, a, t + 1, t + 1, a, a + 1);
              }
              i.push(a, r / e, s / t);
            }
        let s = new p.ld();
        (s.setAttribute("position", new p.f5(new Float32Array(i), 3)),
          s.setIndex(o),
          (this.mesh = new p.kE(
            s,
            new p.Zg({
              ...et,
              defines: a ? { FINE: 1 } : {},
              vertexShader: `
          uniform float uTips[11], uAngles[11];
          uniform float uReach, uRim, uBend, uRound, uSlide, uGive, uPull, uDent, uTime;
          varying vec2 vRest; varying vec3 vNormalP; varying vec4 vTear; varying vec3 vDeep; varying float vSunk;
          ${J}
          float line(int i, float r){
            float k = r / uReach, s = float(i == 10 ? 0 : i);
            return uAngles[i] + smoothstep(0.0, 0.05, k) * (0.10 * sin(k * 6.1 + s * 2.4) + 0.05 * sin(k * 15.7 + s * 4.1) + 0.016 * sin(k * 47.0 + s * 1.7));
          }
          float slid(float r, float h){ return uSlide * exp(-max(r - h, 0.0) / uGive); }
          // Where a point of the flat page is now. x and y as seen, z away from the viewer.
          vec3 sheet(int i, float a, float r0, out float past){
            float left = line(i, r0), right = line(i + 1, r0), mid = 0.5 * (left + right), phi = mix(left, right, a);
            float seed = fract(sin(float(i) * 12.9898) * 43758.5453);
            // The flap folds along the straight line between the ends of its two rips.
            float hinge = mix(uTips[i], uTips[i + 1], a) * (1.0 - 0.24 * a * (1.0 - a) * (right - left));
            float bend = uBend * (0.86 + 0.28 * seed), lead = uRound * bend * 0.5, s = hinge + lead - r0;
            past = s / uReach;
            float r = r0 - slid(r0, hinge), z = 0.0;
            if (s > 0.0) {
              float turn = min(s / uRound, bend), rest = max(s - uRound * bend, 0.0);
              r = hinge + lead - slid(hinge + lead, hinge) - uRound * sin(turn) - rest * cos(bend);
              z = uRound * (1.0 - cos(turn)) + rest * sin(bend);
              float loose = s * s / (s + uRound);
              z += loose * (a - 0.5) * (seed - 0.5) * 0.6 * bend;
              z += loose * 0.06 * bend * sin(uTime * 9.0 + seed * 40.0 + s / uReach * 9.0);
            }
            // Paper can't shrink: pulled into a smaller circle it has to fold.
            float extra = max(r0 / max(r, 1.0) - 1.0, 0.0), edge = s / (s > 0.0 ? 0.2 * uReach : 0.5 * uReach);
            float fold = r * 0.16 * sqrt(extra) * exp(-edge * edge);
            z += fold * (cos(6.28318 * a) + 0.45 * cos(12.56637 * a + 1.0) - 0.24);
            z += uDent * log(1.0 + pow(0.13 * uReach / max(r0, 1.0), 2.0));
            // The flap keeps its own width, so the gaps open by themselves.
            phi = mid + (phi - mid) * min(1.0, r0 / max(r, 1.0));
            // Deep down everything leans to the hole.
            float deep = z / uReach;
            r /= 1.0 + uPull * deep * deep;
            return vec3(r * cos(phi), r * sin(phi), z);
          }
          void main(){
            int i = int(position.x + 0.5);
            float r0 = uRim + (uReach * 1.03 - uRim) * pow(position.z, 1.7), past, no, l = line(i, r0), w = line(i + 1, r0);
            // Neighbours overlap by a pixel, or the page shows hairlines where it isn't torn yet.
            float a = position.y + (position.y <= 0.0 ? -1.0 : position.y >= 1.0 ? 1.0 : 0.0) * 1.2 / max((w - l) * r0, 1.0);
            vec3 p = sheet(i, a, r0, past);
            float dr = max(2.0, uReach * 0.002), da = a > 0.5 ? -0.03 : 0.03;
            vec3 u = sheet(i, a, r0 + dr, no) - p, v = (sheet(i, a + da, r0, no) - p) * sign(da);
            vNormalP = cross(vec3(u.xy, -u.z), vec3(v.xy, -v.z));
            float phi = mix(l, w, a);
            vRest = r0 * vec2(cos(phi), sin(phi));
            // Distance to the rips on both sides, and how far each of them has run past here.
            vTear = vec4(a * (w - l) * r0, (1.0 - a) * (w - l) * r0, uTips[i] - r0, uTips[i + 1] - r0);
            float eye = 1.15 * uReach / (1.15 * uReach + p.z);
            vDeep = vec3(max(past, 0.0), p.z / uReach, float(i));
            vSunk = 1.0 - 1.0 / (1.0 + uPull * vDeep.y * vDeep.y);
            gl_Position = place(p.xy * eye);
          }`,
              fragmentShader: `
          uniform sampler2D uSoft; uniform vec2 uSize, uDot, uGrid; uniform float uReach, uRim, uCrease, uGlow, uLeave;
          varying vec2 vRest; varying vec3 vNormalP; varying vec4 vTear; varying vec3 vDeep; varying float vSunk;
          float h1(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
          float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
            return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + vec2(1, 1)), f.x), f.y); }
          vec2 h2(vec2 p){ vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
          // Crumpled paper is flat facets with sharp creases between them: every cell of an uneven net leans its own way.
          vec2 facet(vec2 p, float wrap){
            vec2 i = floor(p), f = p - i, one = vec2(0.0), two = vec2(0.0); float a = 9.0, b = 9.0;
            for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
              vec2 g = vec2(x, y), id = i + g; id.y = mod(id.y, wrap);
              vec2 d = g + 0.12 + 0.76 * h2(id) - f; float l = dot(d, d);
              if (l < a) { b = a; two = one; a = l; one = id; } else if (l < b) { b = l; two = id; }
            }
            // Right on a crease the two sides meet halfway, so it has a soft fold and not a cut.
            float k = 0.5 + 0.5 * smoothstep(0.0, 0.13, sqrt(b) - sqrt(a));
            return mix(h2(two + 7.7), h2(one + 7.7), k) - 0.5;
          }
          void main(){
            // The page's own edges.
            vec2 q = vec2(uDot.x + vRest.x, uDot.y - vRest.y), out2 = max(-q, q - uSize) - 0.012 * uReach;
            float off = max(out2.x, out2.y), a = clamp(0.5 - off / max(fwidth(off), 1e-4), 0.0, 1.0);
            // The torn sides: the surface ends in a ragged line, and a thinner lip of fibres sticks out from under it.
            float side = vTear.x < vTear.y ? vTear.x : vTear.y, run = vTear.x < vTear.y ? vTear.z : vTear.w;
            float open = smoothstep(0.0, 0.03 * uReach, run), seed = vDeep.z * 17.0 + (vTear.x < vTear.y ? 0.0 : 8.0);
            float along = length(vRest);
            float ragged = 6.0 * noise(vec2(along * 0.035, seed)) + 3.0 * noise(vec2(along * 0.12, seed + 3.0)) + 0.7 * noise(vec2(along * 0.4, seed + 5.0));
            float lip = side - (ragged + 5.0) * open + 4.0 * (1.0 - open), w = max(length(vec2(dFdx(side), dFdy(side))), 0.15);
            float wide = 2.0 + 6.0 * noise(vec2(along * 0.06, seed + 11.0)), hair = noise(vec2(along * 0.3, seed + 2.0));
            float solid = mix(1.0, clamp(0.5 + lip / w, 0.0, 1.0), step(1e-4, open));
            float fuzz = mix(1.0, clamp(1.0 + (lip + 0.5 * w) / max(wide * (0.7 + 0.5 * hair), w), 0.0, 1.0), step(1e-4, open));
            a *= max(solid, fuzz * (0.6 + 0.3 * hair));
            if (a <= 0.002) discard;
            vec3 n = normalize(vNormalP);
            float worn = uCrease * exp(-max(-max(vTear.z, vTear.w), 0.0) / (0.16 * uReach));
            vec2 dir = vRest / max(along, 1.0), turned = vec2(-dir.y, dir.x);
            vec2 bend = facet(vec2(3.2 * log(max(along, 1.0) / uReach) + 40.0, (atan(vRest.y, vRest.x) + 3.14159) * 3.8197), 24.0) * vec2(0.34, 0.9);
            vec2 slope = dir * bend.x + turned * bend.y;
            #ifdef FINE
              slope += facet(vRest / (0.062 * uReach) + 40.0, 1024.0) * 0.36;
            #endif
            n = normalize(n + vec3(-slope, 0.0) * worn * solid);
            float bent = smoothstep(0.0, 0.12, vDeep.x + 0.05 * worn);
            // Light from the top left, a bit in front. Flat paper is exactly white. Bent, it gets room to be brighter than its surroundings.
            const vec3 light = vec3(-0.42, 0.58, 0.698);
            float lit = dot(n, light) / 0.698, shade = mix(0.26, 1.0, smoothstep(-0.35, 1.0, lit));
            shade = min(shade * mix(1.0, 0.8 + 0.24 * clamp(lit - 0.6, 0.0, 1.0), bent), 1.0);
            shade *= 1.0 / (1.0 + 2.2 * max(vDeep.y, 0.0));
            shade *= 1.0 - 0.16 * open * solid * exp(-max(lip, 0.0) / 2.5);
            vec3 c = vec3(shade) * mix(vec3(0.95, 0.975, 1.0), vec3(1.0), shade);
            // The hole's light: it shines through the paper, and on the flaps that hang in it.
            vec2 uv = vec2(0.0);
            if (uGlow > 0.0) {
              uv = gl_FragCoord.xy / uGrid;
              vec2 hole = vec2(uDot.x, uSize.y - uDot.y) / uSize;
              vec3 near = texture2D(uSoft, mix(uv, hole, 0.3)).rgb * vec3(1.0, 0.76, 0.5);
              float shine = 0.10 * bent + 0.35 * (1.0 - solid) + 1.05 * bent * (1.0 - n.z);
              c = 1.0 - (1.0 - c) * (1.0 - clamp(near * shine * uGlow, 0.0, 0.9));
            }
            // What goes in, goes dark.
            float gone = smoothstep(0.62, 0.98, vSunk);
            c *= mix(vec3(1.0), vec3(0.35, 0.10, 0.03), smoothstep(0.0, 0.6, gone)) * (1.0 - smoothstep(0.5, 1.0, gone));
            a *= (1.0 - smoothstep(0.75, 1.0, gone)) * uLeave;
            // A grain far below what you can see, so the faintest shade doesn't show steps. Untouched paper stays exactly white.
            c += (h1(gl_FragCoord.xy) - 0.5) / 255.0 * step(shade, 0.9995);
            gl_FragColor = vec4(clamp(c, 0.0, 1.0) * a, a);
          }`,
              uniforms: {
                uSize: { value: new p.wq(1, 1) },
                uDot: { value: new p.wq() },
                uGrid: { value: new p.wq(1, 1) },
                uSoft: { value: null },
                uTips: { value: this.tips },
                uAngles: { value: new Float32Array([...ev, ev[0] + 2 * Math.PI]) },
                uReach: { value: 1 },
                uRim: { value: 0 },
                uBend: { value: 0 },
                uRound: { value: 1 },
                uSlide: { value: 0 },
                uGive: { value: 1 },
                uPull: { value: 0 },
                uDent: { value: 0 },
                uCrease: { value: 0 },
                uGlow: { value: 0 },
                uLeave: { value: 1 },
                uTime: { value: 0 },
              },
            }),
          )),
          (this.mesh.frustumCulled = !1));
      }
      set(e, t, a, i, o, s, r) {
        let l = this.mesh.material.uniforms,
          n = Math.hypot(Math.max(i, s - i), Math.max(o, r - o));
        (l.uSize.value.set(s, r), l.uDot.value.set(i, o), (l.uReach.value = n), (l.uRim.value = a));
        for (let e = 0; e < 10; e++) {
          let i = ep((t - 0.13 - em[e]) / 0.8) * ef[e],
            o = i + 0.022 * Math.sin(34 * i + 2 * e) * (1 - ep(i));
          this.tips[e] = a + 1.75 * n * Math.pow(Math.max(0, o), 2.1);
        }
        ((this.tips[10] = this.tips[0]),
          (l.uBend.value =
            0.25 * eg(0.08, 0.2, t) + 1.15 * eg(0.13, 0.42, t) + 0.12 * eg(0.5, 1, t)),
          (l.uRound.value = n * (0.05 + 0.16 * eg(0.1, 0.7, t))),
          (l.uSlide.value = n * (0.012 * eg(0, 0.16, t) + 0.5 * Math.pow(eg(0.12, 1.05, t), 1.4))),
          (l.uGive.value = n * (0.1 + 0.25 * eg(0.1, 0.4, t) + 3 * eg(0.34, 0.85, t))),
          (l.uPull.value = 1.2 + 5 * eg(0.3, 0.9, t) + 34 * Math.pow(eg(0.6, 1.02, t), 1.6)),
          (l.uDent.value = n * (0.01 * e + 0.055 * eg(0, 0.17, t))),
          (l.uCrease.value = 0.9 * eg(0.02, 0.2, t)),
          (l.uGlow.value = eg(0.08, 0.25, t)),
          (l.uLeave.value = 1 - eg(0.97, 1, t)));
      }
      dispose() {
        (this.mesh.geometry.dispose(), this.mesh.material.dispose());
      }
    }
    let ex = { x: 0, y: 0 },
      ey = new p.cE(),
      eb = new p.cE(),
      eM = new p.cE(),
      ek = new p.cE(0, 1, 0),
      eS = (e) => {
        let t = Math.min(1, Math.max(0, e));
        return t * t * (3 - 2 * t);
      };
    function ez(e, t, a, i, o, s) {
      let r = e.width / e.height,
        l =
          (r < 1
            ? Math.min(
                Math.tan((50 * Math.PI) / 180),
                Math.tan((s * Math.PI) / 360) / Math.max(0.62, r),
              )
            : 0) || Math.tan((s * Math.PI) / 360),
        n = i * l * r,
        h = o * l,
        u = t.length() / Math.sqrt(1 + n * n + h * h);
      a.set(0, 0, 0);
      for (let e = 0; e < 8; e++)
        (eM.subVectors(t, a).normalize(),
          ey.crossVectors(ek, eM).normalize(),
          eb.crossVectors(eM, ey),
          a
            .set(0, 0, 0)
            .addScaledVector(ey, -n * u)
            .addScaledVector(eb, -h * u));
    }
    let eA = {
      opening: (e, t, a, i) => {
        let o = 40 - 11 * eS(S.W.swallowed) + 1.4 * e;
        a.set(0.5590383175218192, 0.10530440198864231, 0.8224275910158828).multiplyScalar(o);
        let s = eS(1.4 * e),
          r = ((ex.x || 0.7 * t.width) / t.width) * 2 - 1,
          l = 1 - ((ex.y || 0.5 * t.height) / t.height) * 2;
        ez(t, a, i, r * (1 - s), l * (1 - s), 45);
      },
      letgo: (e, t, a, i) => {
        let o = t.width / t.height > 1.05,
          s = +!t.calm,
          r = 19 - 2.8 * eS(e),
          l = 0.2 - 0.05 * eS(e) + s * t.pointer.y * 0.012,
          n = s * t.pointer.x * 0.02,
          h = eS((e - 0.7) / 0.3);
        (a.set(Math.sin(n) * Math.cos(l), Math.sin(l), Math.cos(n) * Math.cos(l)).multiplyScalar(r),
          ez(t, a, i, 0.3 * !!o * (1 - h), (o ? -0.24 : -0.34) * (1 - h), 45));
      },
      ending: (e, t, a, i) => {
        (a.set(0, 0, 3), i.set(0, 0, 0));
      },
    };
    var eT = e.i(531804);
    let eq = "Hey, I’m void.",
      eF = [...eq.replace(/[\s.]/g, "")],
      eE = (e) => Math.min(1, Math.max(0, e)),
      eC = (e, t, a) => {
        let i = eE((a - e) / (t - e));
        return i * i * (3 - 2 * i);
      },
      eR = (e, t = 1.2) => 1 + (t + 1) * Math.pow(eE(e) - 1, 3) + t * Math.pow(eE(e) - 1, 2),
      eP = new Float32Array(eF.length),
      eU = {};
    class eD {
      scene = new p.P6();
      camera = new p.Sc(-1, 1, 1, -1, 0, 1);
      set;
      letters;
      dot;
      paper;
      offering = new ed();
      white = new p.kE(
        new p.CQ(2, 2),
        new p.Zg({
          ...et,
          vertexShader: y,
          fragmentShader: `uniform float a, r; uniform vec2 at, size; varying vec2 vUv;
        void main(){ float d = distance(vec2(vUv.x, 1.0 - vUv.y) * size, at) - r, k = r > 0.0 ? clamp(d + 0.5, 0.0, 1.0) * a : a;
          gl_FragColor = vec4(vec3(r > 0.0 ? 1.0 - 0.22 * exp(-max(d, 0.0) / 14.0) : 1.0) * k, k); }`,
          uniforms: {
            a: { value: 1 },
            r: { value: 0 },
            at: { value: new p.wq() },
            size: { value: new p.wq(1, 1) },
          },
        }),
      );
      start = en(eF.length + 1);
      finish = en(eF.length + 1);
      now = en(eF.length + 1);
      stale = !0;
      warm = !1;
      ready = !1;
      clock = 0;
      waited = 0;
      awake = !1;
      arrived = !1;
      back = 0;
      leaving = -1;
      lean = 0;
      idle = 0;
      page = 0;
      grip = { x: 0, y: 0, vx: 0, vy: 0, far: 0, awake: !1 };
      grid = new p.wq();
      soft = [0, 1].map(() => new p.qL(96, 54, { depthBuffer: !1 }));
      blur = new x();
      blurring = new p.Zg({
        vertexShader: y,
        fragmentShader: `uniform sampler2D t; uniform vec2 d; varying vec2 vUv;
      void main(){ vec4 c = vec4(0.0); float w = 0.0; for (int y = -4; y <= 4; y++) for (int x = -4; x <= 4; x++) { vec2 o = vec2(x, y); float k = exp(-dot(o, o) / 9.0); c += texture2D(t, vUv + o * d) * k; w += k; } gl_FragColor = c / w; }`,
        uniforms: { t: { value: null }, d: { value: new p.wq() } },
        depthTest: !1,
        depthWrite: !1,
      });
      off = [];
      async load() {
        let e = eT.S.opening.line;
        if (!e) return;
        this.set = await el(eq, e);
        let t = (e) => {
          (e instanceof KeyboardEvent &&
            ("Tab" === e.key || "Shift" === e.key || e.ctrlKey || e.metaKey || e.altKey)) ||
            (this.awake = !0);
        };
        for (let e of ["wheel", "touchmove", "pointerdown", "keydown"])
          (window.addEventListener(e, t, { passive: !0 }),
            this.off.push(() => window.removeEventListener(e, t)));
        this.off.push((0, S.j)("again", () => this.again()));
      }
      build(e, t) {
        ((this.letters = new ei(e, eF, [24, 32, 40][t])),
          (this.dot = new es(e)),
          (this.paper = new ew([10, 20, 26][t], [70, 140, 200][t], t > 0)),
          (this.white.frustumCulled = !1),
          this.scene.add(this.white, this.paper.mesh, this.letters.mesh, this.dot.mesh),
          this.scene.children.forEach((e, t) => (e.renderOrder = t)));
      }
      resize() {
        this.stale = !0;
      }
      dispose() {
        (this.off.forEach((e) => e()),
          (0, eT.K)(eT.S.opening.line, !1),
          (0, eT.K)(eT.S.ending.line, !1),
          this.offering.dispose(),
          this.letters?.dispose(),
          this.dot?.dispose(),
          this.paper?.dispose(),
          this.set?.texture.dispose(),
          this.soft.forEach((e) => e.dispose()),
          this.blurring.dispose(),
          this.white.geometry.dispose(),
          this.white.material.dispose());
      }
      measure() {
        let { set: e } = this,
          t = eT.S.opening.line,
          a = eT.S.ending.line;
        if (e && t && a)
          for (let [i, o] of ((this.stale = !1),
          [
            [t, this.start],
            [a, this.finish],
          ])) {
            let t = i.getBoundingClientRect();
            !(function (e, t, a) {
              let i = parseFloat(getComputedStyle(e).fontSize),
                o = Math.round(t.ascent * i);
              a.em = i;
              let s = 0,
                r = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
              for (let e = r.nextNode(); e; e = r.nextNode())
                for (let r = 0; r < e.data.length; r++) {
                  let l = e.data[r];
                  if (!t.glyphs.has(l) || 2 * s >= a.at.length) continue;
                  (eh.setStart(e, r), eh.setEnd(e, r + 1));
                  let n = eh.getBoundingClientRect(),
                    h = n.top + o;
                  ((a.at[2 * s] = n.left),
                    (a.at[2 * s + 1] = h),
                    "." === l && ((a.dotX = n.left + t.dot.x * i), (a.dotY = h - t.dot.y * i)),
                    s++);
                }
            })(i, e, o);
            for (let e = 0; e < o.at.length; e += 2) ((o.at[e] -= t.left), (o.at[e + 1] -= t.top));
            ((o.dotX -= t.left), (o.dotY -= t.top));
          }
      }
      stand(e, t, a = 1) {
        let i = e.getBoundingClientRect(),
          { now: o } = this,
          s = (e, t) => e + (t - e) * a;
        for (let e = 0; e < o.at.length; e += 2)
          ((o.at[e] = s(o.at[e], t.at[e] + i.left)),
            (o.at[e + 1] = s(o.at[e + 1], t.at[e + 1] + i.top)));
        ((o.em = s(o.em, t.em)),
          (o.dotX = s(o.dotX, t.dotX + i.left)),
          (o.dotY = s(o.dotY, t.dotY + i.top)));
      }
      again() {
        this.leaving >= 0 || (document.activeElement?.blur?.(), (this.leaving = 0));
      }
      update(e) {
        let { section: t } = eT.S.opening;
        if (!this.set || !t) return;
        (this.letters || this.build(this.set, e.quality), this.stale && this.measure());
        let a = -t.getBoundingClientRect().top / innerHeight;
        if (
          (!this.arrived && ((this.arrived = !0), a > 0.3 && (this.clock = K.h.end)),
          this.clock < K.h.end &&
            ((this.waited += e.dt), this.awake || a > 0.002 || this.waited > 3.5))
        ) {
          let t = eE(a / 0.7) * K.h.end,
            i = a > 1 ? 9 : Math.min(3.4, 2.5 * Math.max(0, t - this.clock)),
            o = this.clock;
          ((this.clock = Math.min(K.h.end, this.clock + e.dt * (1 + i))),
            o < K.h.end && this.clock >= K.h.end && (0, S.V)("swallowed", void 0));
        }
        (void 0 !== eU.opening && (this.clock = eU.opening),
          (S.W.swallowed = eE((this.clock - K.h.give) / (K.h.end - K.h.give))),
          (t.dataset.gone = String(this.clock >= K.h.end)),
          this.comeBack(e),
          this.letGo(e));
        let i = t.firstElementChild.getBoundingClientRect(),
          o = eT.S.opening.line.getBoundingClientRect();
        ((ex.x = this.start.dotX + o.left), (ex.y = this.start.dotY + o.top - i.top));
      }
      drawScreen(e, t) {
        let { letters: a, dot: i, paper: o, white: s } = this;
        if (!a || !i || !o) return;
        (e.renderer.getDrawingBufferSize(this.grid),
          !e.calm && this.clock > K.h.give && this.clock < K.h.end && this.soften(e, t),
          (o.mesh.material.uniforms.uSoft.value = this.soft[1].texture),
          o.mesh.material.uniforms.uGrid.value.copy(this.grid));
        let r = [s, o.mesh, a.mesh, i.mesh];
        if (
          (this.warm ||
            ((this.warm = !0),
            this.soften(e, t),
            r.forEach((e) => (e.visible = !0)),
            e.renderer.render(this.scene, this.camera)),
          r.forEach((e) => (e.visible = !1)),
          this.clock < K.h.end
            ? this.drawOpening(e)
            : ((0, eT.K)(eT.S.opening.line, !0), this.drawEnding(e)),
          !r.some((e) => e.visible))
        )
          return;
        let l = a.mesh.material.uniforms;
        (a.moves.some((e) => e.lift > 0) &&
          a.mesh.visible &&
          ((l.uShadow.value = 1),
          (i.mesh.visible = !1),
          e.renderer.render(this.scene, this.camera),
          (l.uShadow.value = 0),
          (s.visible = !1),
          (i.mesh.visible = !0)),
          e.renderer.render(this.scene, this.camera));
      }
      letGo(e) {
        let { offer: t } = eT.S.letgo;
        if (t) {
          eT.S.letgo.offer = null;
          let { gone: a } = t;
          ((t.gone = () => {
            if (t.returns) return (0, S.V)("secret", void 0);
            ((S.W.letGo = !0), a());
          }),
            this.offering.take(t, e.camera, e.width, e.height, e.calm),
            (0, S.V)("letgo", t.text));
        }
        this.offering.update(e.dt, eU.letgo);
      }
      draw(e, t) {
        (this.ready || ((this.ready = !0), this.offering.warm(e.renderer, e.camera, t)),
          this.offering.draw(e.renderer, e.camera, t));
      }
      comeBack(e) {
        let { section: t, contact: a, line: i, dot: o } = eT.S.ending;
        if (!t || !a || !i || !o) return;
        let s = e.near("ending") > 0 || this.leaving >= 0,
          r = e.at("ending"),
          l = a.getBoundingClientRect().top < innerHeight,
          n = s ? (this.leaving >= 0 || l ? 1 : eC(0.2, 0.26, r)) : 0;
        if (
          ((this.page = l || this.leaving >= 0 ? Math.min(1, this.page + 6 * e.dt) : n),
          this.page < 0.5)
        )
          this.back = 0;
        else if (this.back < 3.7) {
          let t = 3.7 * eE((r - 0.26) / 0.4);
          this.back = Math.min(3.7, this.back + e.dt * (1 + 3 * Math.max(0, t - this.back)));
        }
        (void 0 !== eU.ending && (this.back = eU.ending),
          (S.W.returned = this.page * eE(this.back / 3.7)),
          (t.dataset.back = String(this.back >= 3.7)),
          (this.idle = this.back >= 3.7 ? this.idle + e.dt : 0));
        let h = o.matches(":hover, :focus-visible"),
          u = e.calm ? 0 : 0.55 * Math.pow(Math.max(0, Math.sin(0.9 * this.idle - 0.6)), 24),
          c = this.leaving >= 0 ? 0 : h ? (e.calm ? 0.5 : 1.7) : u;
        ((this.lean += (c - this.lean) * (1 - Math.exp(-(9 * e.dt)))),
          this.lean < 0.004 && c < 0.004 && (this.lean = 0),
          this.leaving >= 0 &&
            ((this.leaving += e.dt / (e.calm ? 0.35 : 0.9)),
            (t.dataset.leaving = "true"),
            this.leaving >= 1 &&
              ((this.leaving = -1),
              delete t.dataset.leaving,
              (this.clock = this.back = this.page = this.lean = 0),
              (this.waited = 3),
              (this.awake = !1),
              scrollTo({ top: 0, behavior: "instant" }))));
      }
      drawEnding(e) {
        let t = this.letters,
          a = this.dot,
          { line: i } = eT.S.ending,
          { now: o } = this,
          s = eT.S.opening.line;
        if ((this.page <= 0 && (0, eT.K)(i, !0), this.page <= 0 || !i || !s)) return;
        ((this.white.material.uniforms.a.value = this.page),
          (this.white.material.uniforms.r.value = 0),
          (this.white.visible = !0),
          this.stand(i, this.finish));
        let r = this.leaving >= 0 ? eC(0, 1, this.leaving) : 0;
        if (r > 0) {
          let e = s.getBoundingClientRect(),
            t = s.parentElement.getBoundingClientRect(),
            { start: a } = this,
            i = e.top - t.top;
          for (let t = 0; t < o.at.length; t += 2)
            ((o.at[t] += (a.at[t] + e.left - o.at[t]) * r),
              (o.at[t + 1] += (a.at[t + 1] + i - o.at[t + 1]) * r));
          ((o.dotX += (a.dotX + e.left - o.dotX) * r),
            (o.dotY += (a.dotY + i - o.dotY) * r),
            (o.em += (a.em - o.em) * r));
        }
        let l = this.back,
          n = this.set.dot.r * o.em,
          h = l < 3.7;
        this.tug(e);
        let u = this.lean > 0 || (this.back >= 3.7 && this.tugged());
        if (((0, eT.K)(i, h || u || r > 0), !h && !u && 0 === r)) return;
        t.reset();
        let c = e.width / 2,
          d = Math.min(innerHeight, e.height) / 2,
          v = 0;
        if (h)
          for (let a = 0; a < t.count; a++) {
            let i = eE((l - 0.5 - 0.16 * a) / 1.25),
              s = t.moves[a],
              r = t.middle(a);
            if ((i <= 0 && v++, e.calm)) {
              s.alpha = eC(0, 0.5, eE((l - 0.2 - 0.12 * a) / 0.9));
              continue;
            }
            s.alpha = +(i > 0);
            let n = eR(i, 0.55),
              h = o.at[2 * a] + r.z * o.em - c,
              u = d - (o.at[2 * a + 1] - r.w * o.em),
              m = a % 2 ? 1 : -1,
              f = (0.9 + 0.5 * Math.sin(2.3 * a)) * o.em * m,
              p = Math.sin(Math.PI * Math.min(1, 1.02 * i)) * (1 - 0.55 * i),
              g = Math.hypot(h, u) || 1;
            ((s.x = h * (n - 1) + (-u / g) * f * p * 0.8 + (h / g) * f * 0.15 * p),
              (s.y = u * (n - 1) + (h / g) * f * p + 0.35 * o.em * p));
            let w = h * n + (-u / g) * f * p,
              x = u * n + (h / g) * f * p,
              y = Math.hypot(w, x) || 1;
            ((s.alongX = w / y),
              (s.alongY = x / y),
              (s.stretch = 3.2 * Math.pow(1 - eC(0, 0.5, i), 1.5)),
              (s.turn =
                m *
                (2.2 + 1.7 * Math.abs(Math.sin(5.1 * a))) *
                Math.pow(1 - i, 2.4) *
                Math.cos(2.2 * i)),
              (s.size = eC(0, 0.3, i) * (1 + 0.3 * Math.sin(Math.PI * Math.pow(i, 0.7)))),
              (s.lift = Math.sin(Math.PI * Math.pow(i, 0.62)) * (1 - eC(0.8, 1, i))));
          }
        t.set(o, o.dotX, o.dotY, e.width, e.height);
        let m = t.mesh.material.uniforms;
        ((m.uClock.value = 0),
          (m.uRim.value = n),
          (m.uLean.value = this.lean),
          (t.mesh.visible = !0));
        let f = eC(0, 1, (l - 2.55) / 0.95),
          p = eR(l / 0.5, 2.2) * (l > 0),
          g = e.calm ? n : (n + (0.3 * o.em - n) * Math.pow(v / t.count, 0.7)) * p,
          w = (l - 3.5) / 0.2,
          x = w > 0 && w < 1 && !e.calm ? 0.22 * Math.sin(Math.PI * w) : 0;
        (a.set(
          e.calm ? o.dotX : c + (o.dotX - c) * f,
          e.calm ? o.dotY : d + (o.dotY - d) * f - Math.sin(Math.PI * f) * o.em * 0.55,
          h ? g : n * (1 + 0.16 * Math.min(1.7, this.lean)),
          h ? 1 - eC(3.3, 3.7, l) : Math.min(1, 2 * this.lean),
          e.calm ? eC(1.4, 2.2, l) : 1,
          e.width,
          e.height,
          x,
        ),
          (a.mesh.visible = !0),
          (a.mesh.renderOrder = 3));
      }
      tug(e) {
        let t = this.grip,
          a = ((e.pointer.x + 1) / 2) * e.width,
          i = ((1 - e.pointer.y) / 2) * Math.min(innerHeight, e.height),
          { em: o, dotX: s, dotY: r } = this.now;
        (!t.awake || Math.hypot(a - t.x, i - t.y) > 4 * o) &&
          Object.assign(t, { x: a, y: i, vx: 0, vy: 0, awake: !0 });
        let l = Math.max(1, Math.ceil(e.dt / 0.012)),
          n = e.dt / l;
        for (let e = 0; e < l; e++)
          ((t.vx += ((a - t.x) * 160 - 13 * t.vx) * n),
            (t.vy += ((i - t.y) * 160 - 13 * t.vy) * n),
            (t.x += t.vx * n),
            (t.y += t.vy * n));
        let h = a - t.x,
          u = t.y - i,
          c = Math.hypot(h, u),
          d = 0.16 * o,
          v = e.calm || c < 0.01 ? 0 : (d * Math.tanh(c / d)) / c;
        t.far = Math.hypot((h *= v), (u *= v));
        let m = this.letters.mesh.material.uniforms;
        (m.uTug.value.set(t.x + 0.5 * h - s, r - t.y + 0.5 * u, 1), m.uPull.value.set(h, u));
      }
      tugged() {
        let { now: e, grip: t } = this;
        if (t.far < 0.35) return !1;
        let a = e.dotY - 0.3 * e.em;
        return t.x > e.at[0] - 0.6 * e.em && t.x < e.dotX + 0.6 * e.em && Math.abs(t.y - a) < e.em;
      }
      soften(e, t) {
        let a = this.blurring.uniforms,
          i = e.width / e.height;
        ((a.t.value = t),
          a.d.value.set(0.004, 0.004 * i),
          this.blur.run(e.renderer, this.blurring, this.soft[0]),
          (a.t.value = this.soft[0].texture),
          a.d.value.set(0.012, 0.012 * i),
          this.blur.run(e.renderer, this.blurring, this.soft[1]),
          e.renderer.setRenderTarget(null));
      }
      drawOpening(e) {
        let t = this.letters,
          a = this.dot,
          i = this.paper,
          o = eT.S.opening.line,
          { now: s } = this,
          r = this.clock;
        this.stand(o, this.start);
        let l = eE((r - K.h.give) / (K.h.end - K.h.give)),
          n = this.set.dot.r * s.em,
          h = 0;
        for (let a = 0; a < t.count; a++) {
          let i = (0, K.G)(
            (eP[a] =
              Math.hypot(s.at[2 * a] + t.middle(a).z * s.em - s.dotX, s.at[2 * a + 1] - s.dotY) /
              s.em),
          );
          h += e.calm ? eC(-0.5, 0.4, r - i) : eR((r - i + 0.08) / 0.34, 2.4) * (r > i - 0.08);
        }
        let u =
          n +
          (Math.max(0.34 * s.em, 0.06 * Math.min(e.width, e.height)) - n) *
            Math.pow(h / t.count, 0.6) +
          0.1 * n * eC(0.1, 0.9, r);
        (t.reset(),
          e.calm && t.moves.forEach((e, t) => (e.alpha = 1 - eC(-0.7, 0, r - (0, K.G)(eP[t])))),
          t.set(s, s.dotX, s.dotY, e.width, e.height));
        let c = t.mesh.material.uniforms;
        if (
          ((c.uClock.value = e.calm ? 0 : r),
          (c.uRim.value = u),
          (c.uLean.value = e.calm ? 0 : eC(0, 1.1, r) * (1 + 0.15 * Math.sin(21 * r))),
          (t.mesh.visible = r < K.h.give),
          r > 0 && t.mesh.visible ? this.tug(e) : (this.grip.awake = !1),
          a.set(s.dotX, s.dotY, u, eC(0.05, 0.8, r), 1 - eC(0.14, 0.3, l), e.width, e.height),
          (a.mesh.visible = l < 0.3),
          (a.mesh.renderOrder = l > 0 ? 0.5 : 3),
          (this.white.material.uniforms.a.value = 1),
          (this.white.visible = e.calm || r < K.h.first),
          (i.mesh.visible = !this.white.visible),
          e.calm && l > 0)
        ) {
          let t = this.white.material.uniforms,
            a = Math.hypot(Math.max(s.dotX, e.width - s.dotX), Math.max(s.dotY, e.height - s.dotY));
          ((t.r.value = u + (a + 40 - u) * eC(0.1, 1, l)),
            t.at.value.set(s.dotX, s.dotY),
            t.size.value.set(e.width, e.height));
        } else this.white.material.uniforms.r.value = 0;
        (i.mesh.visible &&
          (i.set(eC(K.h.first, K.h.give, r), l, 0.98 * u, s.dotX, s.dotY, e.width, e.height),
          (i.mesh.material.uniforms.uTime.value = r)),
          (0, eT.K)(o, r > 0));
      }
    }
    var eB = e.i(249964);
    let eL = `
uniform float face;
vec3 faceDir(vec2 p){
  return normalize(face < 0.5 ? vec3(1.0, -p.y, -p.x) : face < 1.5 ? vec3(-1.0, -p.y, p.x) : face < 2.5 ? vec3(p.x, 1.0, p.y)
    : face < 3.5 ? vec3(p.x, -1.0, -p.y) : face < 4.5 ? vec3(p.x, -p.y, 1.0) : vec3(-p.x, -p.y, -1.0));
}`,
      eI = `
varying vec2 vUv;
uniform mat3 turn;
uniform float size;
/* Always 0, but the compiler can't know that. Otherwise it writes out every turn of every loop, which took it ten seconds. */
uniform int zero;
${eL}
const mat3 GALAXY = mat3(-0.0548756, 0.4941094, -0.8676661, -0.8734371, -0.4448296, -0.1980764, -0.4838350, 0.7469822, 0.4559838);
float hash(vec3 p){ p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
/* The same for four corners of a cube at once. */
vec4 corners(vec3 i){
  vec4 x = fract((i.x + vec4(0.0, 1.0, 0.0, 1.0)) * 0.1031), y = fract((i.y + vec4(0.0, 0.0, 1.0, 1.0)) * 0.1030);
  float z = fract(i.z * 0.0973);
  vec4 d = x * (y + 33.33) + y * (x + 33.33) + z * (z + 33.33);
  return fract((x + y + d * 2.0) * (z + d));
}
float noise(vec3 p){
  vec3 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  vec4 c = mix(corners(i), corners(i + vec3(0.0, 0.0, 1.0)), f.z);
  vec2 m = mix(c.xy, c.zw, f.y);
  return mix(m.x, m.y, f.x);
}
const mat3 TILT = mat3(0.7702, 0.5472, -0.3277, -0.2919, 0.7687, 0.5691, 0.5633, -0.3427, 0.7518);
const mat3 SPIN = mat3(0.00, 0.80, 0.60, -0.80, 0.36, -0.48, -0.60, -0.48, 0.64);
/* Turned from the start, or the noise's own grid would line up with the galaxy. */
float fbm(vec3 p, int n, float keep){ p = TILT * p; float a = 0.5, s = 0.0, t = 0.0; for (int i = 0; i < n + zero; i++) { s += a * noise(p); t += a; a *= keep; p = SPIN * p * 2.03 + 7.1; } return s / t; }
/* A mound at galactic longitude and latitude (degrees), with its half widths. */
float spot(vec2 at, float l, float b, float w, float h){ vec2 d = vec2(mod(at.x - l + 540.0, 360.0) - 180.0, at.y - b); d.x *= cos(radians(b)); d /= vec2(w, h); return exp(-dot(d, d)); }
float bump(float x, float c, float w){ float d = (mod(x - c + 540.0, 360.0) - 180.0) / w; return exp(-d * d); }
void main(){
  vec3 g = GALAXY * (faceDir(vUv * 2.0 - 1.0) * turn);
  vec2 at = vec2(degrees(atan(g.y, g.x)), degrees(asin(clamp(g.z, -1.0, 1.0))));
  float l = at.x, b = at.y, off = abs(l);
  /* Everything is bent a little by slow noise, so nothing follows a ruler. */
  vec3 warp;
  for (int j = 0; j < 3 + zero; j++) warp[j] = fbm(g * 5.0 + vec3(0.0, 11.0, 23.0)[j], 4, 0.5) - 0.5;
  vec3 q = g + warp * 0.10;
  float bb = b + 0.4 + warp.x * 5.0;
  /* All other noise, in one loop for the compiler's sake: patches of light, sway of the dust, its wisps and threads, gas, small galaxies. */
  vec3 from[6] = vec3[6](q * vec3(9.0, 9.0, 15.0) + 3.0, g * 3.2 + 61.0, q * vec3(12.0, 12.0, 16.0) + warp.zxy * 0.8, q * vec3(17.0, 17.0, 21.0) + warp.yzx * 0.9 + 40.0, q * 60.0, g * 42.0);
  int octaves[6] = int[6](6, 3, 9, 8, 6, 6);
  float keep[6] = float[6](0.55, 0.5, 0.62, 0.60, 0.55, 0.6), noises[6];
  for (int j = 0; j < 6 + zero; j++) noises[j] = fbm(from[j], octaves[j], keep[j]);

  /* Starlight. The disc is thinner towards the centre, and patchy. */
  float thick = mix(4.6, 8.0, smoothstep(10.0, 150.0, off));
  float along = 0.20 + 0.62 * exp(-pow(off / 62.0, 2.0)) + 0.20 * bump(l, 75.0, 13.0) + 0.22 * bump(l, 28.0, 8.0) + 0.26 * bump(l, -74.0, 16.0) + 0.14 * bump(l, -32.0, 12.0) + 0.05 * bump(l, 125.0, 18.0);
  float patchy = noises[0];
  /* Clumpy in the plane, smooth away from it. */
  float clump = mix(0.55, 1.5, smoothstep(0.28, 0.72, patchy));
  float light = along * (0.62 * exp(-pow(abs(bb) / thick, 1.35)) * clump + 0.38 * exp(-abs(bb) / (thick * 2.3)) * mix(clump, 1.0, 0.72));
  vec2 c = vec2(l / 15.0, (b + 1.2) / 8.0);
  float bulge = exp(-pow(dot(c, c), 0.62) * 1.25);
  float clouds = 0.75 * spot(at, 3.5, -4.2, 5.5, 2.6) + 0.55 * spot(at, 13.0, -1.6, 2.2, 1.3) + 0.45 * spot(at, 27.0, -2.4, 4.2, 2.4) + 0.32 * spot(at, 72.0, 2.6, 8.0, 2.8) + 0.30 * spot(at, -70.0, -1.2, 8.0, 2.4) + 0.24 * spot(at, -27.0, -2.6, 7.0, 2.2);
  light += clouds * mix(0.4, 1.25, patchy);

  /* Dust, in front of most of it. The Great Rift leaves the plane at Cygnus, climbs over Aquila and ends above the centre. */
  float bd = bb + (noises[1] - 0.5) * 7.0;
  float ridge = 0.6 + 5.6 * exp(-pow((l - 14.0) / 26.0, 2.0)) + 1.6 * exp(-pow((l - 48.0) / 17.0, 2.0));
  float rift = smoothstep(96.0, 74.0, l) * smoothstep(-48.0, -14.0, l);
  float lane = 1.35 * exp(-pow((bd + 0.2) / 1.7, 2.0)) * mix(0.45, 1.0, smoothstep(150.0, 40.0, off));
  lane += rift * 2.3 * exp(-pow((bd - ridge) / mix(3.3, 1.9, smoothstep(20.0, 80.0, l)), 2.0));
  lane += rift * 0.75 * exp(-pow((bd - ridge * 0.45) / 3.6, 2.0));
  /* The dark river that runs from the bulge up to Antares, and other famous dark clouds. */
  vec2 river = vec2(l + 5.0, b - 11.0); river = vec2(river.x * 0.76 + river.y * 0.65, -river.x * 0.65 + river.y * 0.76);
  lane += 1.1 * exp(-pow(river.x / 9.0, 2.0) - pow(river.y / 1.7, 2.0));
  lane += 0.5 * spot(at, 170.0, -14.0, 9.0, 4.0) + 0.45 * spot(at, 110.0, 12.0, 12.0, 6.0) + 0.6 * spot(at, 94.0, -2.0, 7.0, 3.0);
  float wisp = noises[2];
  float thread = 1.0 - abs(noises[3] * 2.0 - 1.0);
  /* Mostly thin veils, with dense knots and threads in them. */
  float knots = smoothstep(0.40, 0.66, wisp), threads = smoothstep(0.78, 0.99, thread) * smoothstep(0.32, 0.55, wisp);
  float dust = lane * (0.14 + 0.35 * wisp + 1.25 * knots * knots + 0.65 * threads);
  /* The Coalsack is one clear hole with a soft torn edge. */
  dust += 2.4 * smoothstep(0.35, 0.75, spot(at, -57.2, -0.6, 3.6, 2.9) + (wisp - 0.5) * 0.7);
  vec3 through = exp(-dust * vec3(0.92, 1.22, 1.62));
  /* A little starlight is on our side of the dust. */
  float before = 0.09;

  vec3 young = vec3(0.80, 0.88, 1.0), old = vec3(1.0, 0.76, 0.50);
  float warm = clamp(0.32 + 0.75 * bulge + 0.25 * exp(-pow(off / 50.0, 2.0)) - 0.35 * bump(l, 75.0, 14.0) - 0.3 * bump(l, -74.0, 18.0), 0.0, 1.0);
  vec3 tint = mix(young, old, warm);
  vec3 sum = tint * light * mix(through, vec3(1.0), before);
  sum += old * bulge * 1.5 * mix(0.7, 1.2, patchy) * mix(through, vec3(1.0), before * 0.6);

  /* Glowing hydrogen, only where it really is and barely there. */
  float curl = smoothstep(0.35, 0.8, noises[4]);
  vec3 rose = vec3(1.0, 0.30, 0.34);
  sum += rose * curl * (0.9 * spot(at, -72.4, -0.7, 1.1, 0.9) + 0.5 * spot(at, 6.1, -1.3, 0.55, 0.4) + 0.4 * spot(at, 84.5, -0.6, 1.4, 1.3) + 0.35 * spot(at, 17.0, 0.8, 0.5, 0.5) + 0.4 * spot(at, -151.0, -19.4, 0.55, 0.5) + 0.22 * spot(at, -153.5, -16.4, 0.7, 0.5));

  /* Two small galaxies beside ours, and one far behind it. */
  float cloudy = noises[5];
  vec2 lmc = vec2(mod(l + 79.5 + 540.0, 360.0) - 180.0, b + 32.9); lmc.x *= 0.84;
  sum += vec3(0.82, 0.88, 1.0) * (0.24 * exp(-dot(lmc, lmc) / 5.0) + 0.34 * exp(-pow((lmc.x * 0.8 + lmc.y * 0.6) / 1.9, 2.0) - pow((lmc.y * 0.8 - lmc.x * 0.6) / 0.6, 2.0))) * mix(0.35, 1.7, smoothstep(0.25, 0.75, cloudy));
  sum += vec3(0.80, 0.88, 1.0) * 0.24 * spot(at, -57.2, -44.3, 1.7, 1.1) * mix(0.3, 1.7, cloudy);
  vec2 m31 = vec2((l - 121.2) * 0.93, b + 21.6); m31 = vec2(m31.x * 0.94 + m31.y * 0.34, m31.y * 0.94 - m31.x * 0.34);
  sum += vec3(1.0, 0.88, 0.74) * (0.10 * exp(-length(m31 / vec2(0.75, 0.2))) + 0.35 * exp(-dot(m31, m31) / 0.02));

  /* The grain of a million stars that almost show. On the small map it would be blobs, so there is less of it. */
  vec3 cell = floor(faceDir(vUv * 2.0 - 1.0) * size * 1.1);
  float dots = 0.62 + 1.3 * pow(hash(cell + 5.0), 3.0);
  float dense = clamp(dot(sum, vec3(0.5)), 0.0, 1.0);
  sum *= mix(1.0, dots, (size < 1000.0 ? 0.17 : 0.34) * smoothstep(0.02, 0.3, dense));
  gl_FragColor = vec4(max(sum, 0.0) * 0.38, 1.0);
}`,
      eV = `
attribute vec2 star;
uniform float face;
uniform float size;
uniform float pixel;
varying vec3 vLight;
${C}
void main(){
  vec3 d = position;
  float w = face < 0.5 ? d.x : face < 1.5 ? -d.x : face < 2.5 ? d.y : face < 3.5 ? -d.y : face < 4.5 ? d.z : -d.z;
  vec2 p = vec2(face < 0.5 ? -d.z : face < 1.5 ? d.z : face < 4.5 ? d.x : -d.x, face < 1.5 || face > 3.5 ? -d.y : face < 2.5 ? d.z : -d.z) / w;
  /* The same light as an exact star, spread over the texels it covers: a texel is this wide here. */
  float texel = 2.0 / size / pow(1.0 + dot(p, p), 0.75);
  vLight = skyColour(star.y) * ${F.zero.toFixed(1)} * exp(-${F.step.toFixed(4)} * star.x) * pow(pixel / texel, 2.0) * (0.5408 / 0.72);
  /* The view is a little wider than the face, so stars just past an edge still shine over it. Without that, edges show as lines. */
  gl_Position = w > 0.3 ? vec4(p * size / (size + 6.0), 0.0, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
  gl_PointSize = 5.0;
}`;
    class e_ {
      size;
      from;
      target;
      camera;
      sky;
      dotted;
      paint;
      dots;
      plane;
      points;
      steps;
      compiled;
      gone;
      constructor(e, t, a, i, o, s) {
        ((this.size = t),
          (this.from = a),
          (this.camera = new p.Sc(-1, 1, 1, -1, 0, 1)),
          (this.sky = new p.P6()),
          (this.dotted = new p.P6()),
          (this.plane = new p.CQ(2, 2)),
          (this.points = new p.ld()),
          (this.steps = []),
          (this.compiled = !1),
          (this.gone = !1));
        let r = (this.target = new g.P(t, {
          type: p._K,
          format: p.rs,
          minFilter: p.Q4,
          magFilter: p.VV,
          generateMipmaps: !1,
          depthBuffer: !1,
        }));
        ((this.paint = new p.Zg({
          vertexShader: y,
          fragmentShader: eI,
          uniforms: {
            face: { value: 0 },
            size: { value: t },
            turn: { value: T.x },
            zero: { value: 0 },
          },
          depthTest: !1,
          depthWrite: !1,
          blending: p.A1,
        })),
          (this.dots = new p.Zg({
            vertexShader: eV,
            fragmentShader:
              "varying vec3 vLight; void main(){ vec2 d = (gl_PointCoord - 0.5) * 5.0; gl_FragColor = vec4(vLight * exp(-dot(d, d) / 0.72), 1.0); }",
            uniforms: { face: { value: 0 }, size: { value: 1 }, pixel: { value: i } },
            depthTest: !1,
            depthWrite: !1,
            blending: p.tq,
          })));
        let l = new p.kE(this.plane, this.paint);
        if (((l.frustumCulled = !1), this.sky.add(l), s)) {
          let e = new Float32Array(2 * s.count);
          for (let t = 0; t < s.count; t++) ((e[2 * t] = s.mag[t]), (e[2 * t + 1] = s.ci[t]));
          (this.points.setAttribute("position", new p.f5(s.dir, 3)),
            this.points.setAttribute("star", new p.f5(e, 2)));
          let t = new p.sy(this.points, this.dots);
          ((t.frustumCulled = !1), this.dotted.add(t));
        }
        let n = o ? 4 : 1,
          h = t / n;
        for (let e = 0; e < 6 * n; e++)
          this.steps.push((a) => {
            let i = Math.floor(e / n);
            ((this.paint.uniforms.face.value = i),
              (r.scissorTest = !0),
              r.scissor.set(0, (e % n) * h, t, h),
              (r.texture.generateMipmaps = e === 6 * n - 1),
              a.setRenderTarget(r, i),
              a.render(this.sky, this.camera),
              (r.texture.generateMipmaps = !1),
              (r.scissorTest = !1));
          });
        if (s)
          for (let e = a + 1, i = t >> e; i >= 1; e++, i >>= 1)
            this.steps.push((t) => {
              ((this.dots.uniforms.size.value = i), r.viewport.set(-3, -3, i + 6, i + 6));
              for (let a = 0; a < 6; a++)
                ((this.dots.uniforms.face.value = a),
                  t.setRenderTarget(r, a, e),
                  t.render(this.dotted, this.camera));
            });
        let u = e.getRenderTarget();
        e.setRenderTarget(r);
        let c = [e.compileAsync(this.sky, this.camera), e.compileAsync(this.dotted, this.camera)];
        (e.setRenderTarget(u), Promise.all(c).then(() => (this.compiled = !0)));
      }
      step(e) {
        if (!this.compiled || this.gone) return null;
        let t = this.steps.shift();
        if (!t) return this.target.texture;
        let a = e.getRenderTarget();
        return (t(e), e.setRenderTarget(a), this.steps.length)
          ? null
          : (this.tidy(), this.target.texture);
      }
      tidy() {
        [this.paint, this.dots, this.plane, this.points].forEach((e) => e.dispose());
      }
      dispose() {
        ((this.gone = !0), this.tidy(), this.target.dispose());
      }
    }
    let eH = `
uniform vec2 half_;
vec3 onSky(vec3 d){ vec4 c = projectionMatrix * vec4(mat3(viewMatrix) * d, 0.0); return vec3(c.xy / max(abs(c.w), 1e-4) * half_, c.w); }
`,
      eG = eB.r.length;
    class e$ {
      material = new p.Zg({
        transparent: !0,
        blending: p.tq,
        depthTest: !1,
        depthWrite: !1,
        uniforms: {
          half_: { value: new p.wq(1, 1) },
          dpr: { value: 1 },
          span: { value: Array.from({ length: eG }, () => new p.$h()) },
          loose: { value: new p.wq() },
        },
        vertexShader: `
      ${eH}
      attribute vec3 other; attribute vec3 at;
      uniform vec4 span[${eG}]; uniform vec2 loose; uniform float dpr;
      varying vec2 vPen; varying float vLong; varying float vInk; varying float vSeed;
      void main(){
        int i = int(at.z + 0.5); vec4 s = span[i];
        vec3 a = onSky(position), b = i == ${eG - 1} ? vec3(loose, 1.0) : onSky(other);
        vec2 way = b.xy - a.xy; float full = length(way); way /= max(full, 1e-3);
        float gap = 13.0 * dpr, tail = i == ${eG - 1} ? 6.0 * dpr : gap, len = max(full - gap - tail, 0.0);
        vec2 from = a.xy + way * (gap + len * s.x), to = a.xy + way * (gap + len * s.y);
        float side = (at.y - 0.5) * 2.0 * 4.0 * dpr;
        vec2 p = mix(from, to, at.x) + vec2(-way.y, way.x) * side;
        vPen = vec2(mix(s.x, s.y, at.x) * len / dpr, side / dpr); vLong = len / dpr; vInk = s.z; vSeed = at.z * 17.3;
        gl_Position = a.z > 0.0 && b.z > 0.0 && s.z > 0.0 && s.y > s.x && len > 1.0 ? vec4(p / half_, 0.0, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
      }`,
        fragmentShader: `
      varying vec2 vPen; varying float vLong; varying float vInk; varying float vSeed; uniform float dpr;
      float h(float n){ return fract(sin(n * 12.9898) * 43758.5453); }
      float n(float x){ float i = floor(x), f = fract(x); return mix(h(i), h(i + 1.0), f * f * (3.0 - 2.0 * f)); }
      void main(){
        float x = vPen.x;
        float sway = (n(x / 46.0 + vSeed) - 0.5) * 1.5 + (n(x / 13.0 + vSeed * 3.0) - 0.5) * 0.4;
        float press = 0.62 + 0.55 * n(x / 27.0 + vSeed * 7.0) ;
        float ends = smoothstep(0.0, 16.0, x) * smoothstep(0.0, 16.0, vLong - x);
        float wide = 0.62 * press * mix(0.35, 1.0, ends);
        float ink = 1.0 - smoothstep(wide - 0.5 / dpr, wide + 0.6 / dpr, abs(vPen.y - sway));
        gl_FragColor = vec4(vec3(1.0, 0.93, 0.82) * (ink * mix(0.5, 1.0, ends) * (0.75 + 0.25 * press) * vInk), 1.0);
      }`,
      });
      mesh;
      constructor() {
        let e = new p.ld(),
          t = new Float32Array(12 * eG),
          a = new Float32Array(12 * eG),
          i = new Float32Array(12 * eG),
          o = [];
        for (let e = 0; e < eG; e++) {
          let [s, r] = [eB.r[Math.min(e, eG - 1)].dir, eB.r[Math.min(e + 1, eG - 1)].dir];
          for (let o = 0; o < 4; o++)
            (s.toArray(t, (4 * e + o) * 3),
              r.toArray(a, (4 * e + o) * 3),
              i.set([1 & o, o >> 1, e], (4 * e + o) * 3));
          o.push(4 * e, 4 * e + 1, 4 * e + 2, 4 * e + 2, 4 * e + 1, 4 * e + 3);
        }
        (e.setAttribute("position", new p.f5(t, 3)),
          e.setAttribute("other", new p.f5(a, 3)),
          e.setAttribute("at", new p.f5(i, 3)),
          e.setIndex(o),
          (this.mesh = new p.kE(e, this.material)),
          (this.mesh.frustumCulled = !1));
      }
      hang(e) {
        let t = this.mesh.geometry.getAttribute("position");
        for (let a = 0; a < 4; a++) t.setXYZ((eG - 1) * 4 + a, e.x, e.y, e.z);
        t.needsUpdate = !0;
      }
    }
    let eW = eB.r.length + 1;
    class ej {
      light = new Float32Array(eW);
      geometry = new p.ld();
      material = new p.Zg({
        transparent: !0,
        blending: p.tq,
        depthTest: !1,
        depthWrite: !1,
        uniforms: {
          half_: { value: new p.wq(1, 1) },
          dpr: { value: 1 },
          light: { value: this.light },
        },
        vertexShader: `
      ${eH}
      ${C}
      attribute vec4 at; uniform float light[${eW}]; uniform float dpr;
      varying vec2 vFrom; varying float vLight; varying vec3 vTint;
      void main(){
        int i = int(at.z + 0.5); float l = light[i]; vec3 c = onSky(position);
        float reach = min(300.0, 10.0 + 46.0 * sqrt(l)) * dpr; vec2 o = (at.xy - 0.5) * 2.0 * reach;
        vFrom = o / dpr; vLight = l; vTint = skyColour(at.w);
        gl_Position = c.z > 0.0 && l > 0.001 ? vec4((c.xy + o) / half_, 0.0, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
      }`,
        fragmentShader: `
      varying vec2 vFrom; varying float vLight; varying vec3 vTint; uniform float dpr;
      void main(){
        float r2 = dot(vFrom, vFrom), reach = min(300.0, 10.0 + 46.0 * sqrt(vLight));
        float core = exp(-r2 / 1.7) * 26.0;
        float glare = 0.42 / pow(1.0 + r2 / 14.0, 1.15) * smoothstep(1.0, 0.25, sqrt(r2) / reach);
        gl_FragColor = vec4((mix(vTint, vec3(1.0), 0.25) * core + vTint * vTint * glare) * vLight, 1.0);
      }`,
      });
      mesh;
      constructor() {
        (this.geometry.setAttribute("position", new p.f5(new Float32Array(12 * eW), 3)),
          this.geometry.setAttribute("at", new p.f5(new Float32Array(16 * eW), 4)));
        let e = [];
        for (let t = 0; t < eW; t++)
          e.push(4 * t, 4 * t + 1, 4 * t + 2, 4 * t + 2, 4 * t + 1, 4 * t + 3);
        (this.geometry.setIndex(e),
          (this.mesh = new p.kE(this.geometry, this.material)),
          (this.mesh.frustumCulled = !1));
      }
      put(e, t, a) {
        let i = this.geometry.getAttribute("position"),
          o = this.geometry.getAttribute("at");
        for (let s = 0; s < 4; s++)
          (i.setXYZ(4 * e + s, t.x, t.y, t.z), o.setXYZW(4 * e + s, 1 & s, s >> 1, e, a));
        i.needsUpdate = o.needsUpdate = !0;
      }
    }
    class eN {
      lines = new e$();
      shine = new ej();
      scene = new p.P6();
      constructor() {
        (this.scene.add(this.lines.mesh, this.shine.mesh),
          eB.r.forEach((e, t) => this.shine.put(t, e.dir, e.ci)),
          this.shine.put(eB.r.length, eB.r[0].dir, 0));
      }
      size(e, t, a) {
        for (let i of [this.lines.material, this.shine.material])
          (i.uniforms.half_.value.set((e * a) / 2, (t * a) / 2), (i.uniforms.dpr.value = a));
      }
      get parts() {
        return this.scene;
      }
      dispose() {
        for (let e of [this.lines.mesh, this.shine.mesh]) e.geometry.dispose();
        (this.lines.material.dispose(), this.shine.material.dispose());
      }
    }
    class eO {
      scene = new p.P6();
      geometry = new p.Kx();
      view = new p.hm();
      ready = !1;
      count;
      m = new p.nd();
      amount = 0;
      material = new p.Zg({
        blending: p.tq,
        transparent: !0,
        depthTest: !1,
        depthWrite: !1,
        uniforms: {
          now: { value: new p.hm() },
          before: { value: new p.hm() },
          lens: { value: new p.wq() },
          half_: { value: new p.wq() },
          flight: { value: new p.cE() },
          wasFlight: { value: new p.cE() },
          light: { value: 0 },
          soft: { value: 1 },
        },
        vertexShader: `
      ${C}
      attribute vec3 star; attribute vec2 look;
      uniform mat3 now, before; uniform vec2 lens, half_; uniform vec3 flight, wasFlight; uniform float light, soft;
      varying vec2 vAt; varying float vLong; varying vec3 vLight;
      /* Where a star appears while we fly: the other way round from sky(). */
      vec3 seen(vec3 d, vec3 fly){
        float v = length(fly); if (v < 1e-3) return d;
        vec3 way = fly / v; float c = dot(d, way), c2 = (c + v) / (1.0 + v * c); vec3 side = d - way * c;
        return way * c2 + normalize(side + 1e-6) * sqrt(max(0.0, 1.0 - c2 * c2));
      }
      vec2 pixel(vec3 d){ return d.xy / -d.z * lens * half_; }
      void main(){
        vec3 a = now * seen(star, flight), b = before * seen(star, wasFlight);
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        if (a.z > -0.05 || b.z > -0.05) return;
        vec2 p = pixel(a), move = (p - pixel(b)) * 0.75;
        float far = length(move); vec2 way = far > 1e-3 ? move / far : vec2(1.0, 0.0);
        /* A picture that came late shouldn't smear across the whole sky. */
        far = min(far, 90.0 * soft);
        vec2 room = vec2(far * 0.5 + 3.0 * soft, 3.0 * soft), o = position.xy * room;
        vAt = o; vLong = far;
        vLight = skyColour(look.y) * (${F.zero.toFixed(1)} * exp(-${F.step.toFixed(4)} * look.x) * light);
        gl_Position = vec4((p - way * far * 0.5 + way * o.x + vec2(-way.y, way.x) * o.y) / half_, 0.0, 1.0);
      }`,
        fragmentShader: `
      varying vec2 vAt; varying float vLong; varying vec3 vLight; uniform float soft;
      float erf(float x){ float q = x * x; return sign(x) * sqrt(1.0 - exp(-q * (1.27324 + 0.147 * q) / (1.0 + 0.147 * q))); }
      void main(){
        float s = 0.7348 * soft; vec2 at = vAt / s; float l = max(vLong, 0.2) / s;
        float along = 0.886227 / l * (erf(at.x + l * 0.5) - erf(at.x - l * 0.5));
        gl_FragColor = vec4(vLight * (along * exp(-at.y * at.y)), 1.0);
      }`,
      });
      constructor(e) {
        let t = Array.from(e.mag.keys()).sort((t, a) => e.mag[t] - e.mag[a]),
          a = new Float32Array(3 * e.count),
          i = new Float32Array(2 * e.count);
        (t.forEach((t, o) => {
          for (let i = 0; i < 3; i++) a[3 * o + i] = e.dir[3 * t + i];
          ((i[2 * o] = e.mag[t]), (i[2 * o + 1] = e.ci[t]));
        }),
          (this.count = e.count),
          this.geometry.setAttribute(
            "position",
            new p.f5(new Float32Array([-1, -1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0]), 3),
          ),
          this.geometry.setIndex([0, 1, 2, 2, 1, 3]),
          this.geometry.setAttribute("star", new p.VZ(a, 3)),
          this.geometry.setAttribute("look", new p.VZ(i, 2)));
        let o = new p.kE(this.geometry, this.material);
        ((o.frustumCulled = !1), this.scene.add(o));
      }
      update(e, t, a, i) {
        let o = this.material.uniforms,
          s = o.now.value,
          r = o.before.value;
        (r.copy(this.view),
          o.wasFlight.value.copy(o.flight.value),
          s.setFromMatrix4(this.m.copy(e.camera.matrixWorldInverse)),
          this.view.copy(s),
          o.flight.value.copy(t));
        let [l, n] = [s.elements, r.elements],
          h =
            Math.hypot(l[2] - n[2], l[5] - n[5], l[8] - n[8]) +
            0.5 * Math.hypot(l[1] - n[1], l[4] - n[4], l[7] - n[7]),
          u = this.ready && !e.calm ? h / i : 0;
        this.ready = a > 0;
        let c = Math.min(1, Math.max(0, (u - 1) / 2.5)) * a;
        return ((this.amount = h > 0.5 ? 0 : c), 1 - this.amount);
      }
      draw(e, t) {
        if (this.amount <= 0.001) return;
        let a = this.material.uniforms,
          i = e.camera.projectionMatrix.elements;
        (a.lens.value.set(i[0], i[5]),
          a.half_.value.set((e.width * e.dpr) / 2, (e.height * e.dpr) / 2),
          (a.light.value = this.amount * t),
          (a.soft.value = 1 + 0.35 * Math.max(0, e.dpr - 1)),
          (this.geometry.instanceCount = Math.min(this.count, [5e3, 16e3, 6e4][e.quality])),
          e.renderer.render(this.scene, e.camera));
      }
      warm(e) {
        e.renderer.compile(this.scene, e.camera);
      }
      dispose() {
        (this.geometry.dispose(), this.material.dispose());
      }
    }
    let eY = new p.cE(-1200, 2e3, 3600),
      eZ = eY.length(),
      eX = (e, t, a) => {
        let i = Math.min(1, Math.max(0, (a - e) / (t - e)));
        return i * i * (3 - 2 * i);
      },
      eQ = new p.cE(0, 0, -1);
    function eK(e, t) {
      let a = e.clone().negate().normalize(),
        i = new p.cE().crossVectors(t, a).normalize();
      return new p.as().setFromRotationMatrix(
        new p.nd().makeBasis(i, new p.cE().crossVectors(a, i), a),
      );
    }
    let eJ = eB.r[0].dir
        .clone()
        .add(eB.r[eB.r.length - 1].dir)
        .normalize(),
      e0 = eK(
        eJ.clone().multiplyScalar(1.02).add(eB.r[eB.f].dir).normalize(),
        eJ.clone().sub(eB.r[eB.f].dir),
      ),
      e1 = eK(eY.clone().negate(), new p.cE(0, 1, 0)),
      e2 = new p.cE();
    function e3(e, t, a, i) {
      let o = i.width / i.height,
        s = Math.tan((a * Math.PI) / 360) / (o < 1 ? Math.max(0.62, o) : 1);
      return e2.set(e * s * o, t * s, -1).normalize();
    }
    let e5 = (e) => {
        let t = e.width / e.height;
        return t < 0.8
          ? { vee: [0, 0.46], star: [0.05, 0.5], vfov: 45 }
          : t < 1.25
            ? { vee: [0.2, 0.3], star: [0.3, 0.4], vfov: 56 }
            : { vee: [0.27, 0.05], star: [0.36, 0.22], vfov: 45 };
      },
      e4 = new p.as(),
      e6 = new p.as(),
      e7 = new p.cE(),
      e8 = { fov: 45, up: e7 },
      e9 = (e, t, a, i, o) => o.setFromUnitVectors(e3(t, a, i, e), eQ).premultiply(e0);
    function te(e, t, a, i, o) {
      return (
        t.copy(eY),
        a.copy(eQ).applyQuaternion(e).multiplyScalar(i).add(t),
        e7.set(0, 1, 0).applyQuaternion(e),
        (e8.fov = o),
        e8
      );
    }
    function tt(e, t, a) {
      return e.calm
        ? t
        : (e6.set(e.pointer.y * a, -e.pointer.x * a, 0, 1).normalize(), t.multiply(e6));
    }
    let ta = {
        first: new p.as(),
        second: new p.as(),
        zoom: 0,
        zoomFirst: 0,
        awake: !1,
        star: null,
      },
      ti = { dark: 0 },
      to = {
        stars: (e, t, a, i) => {
          let o = e5(t),
            s = t.calm ? 1 : eX(0, 0.36, e),
            r = o.vfov + 9 * (1 - s);
          return (
            e9(t, o.vee[0] - 0.16 * (1 - s), o.vee[1] - 0.24 * (1 - s), r, e4),
            te(tt(t, e4, 0.006), a, i, 100, r)
          );
        },
        yours: (e, t, a, i) => {
          let o = e5(t),
            s = e9(t, o.vee[0], o.vee[1], o.vfov, e4),
            r = eB.g.star,
            l = o.vfov - 9;
          if (r) {
            let e = e3(o.star[0], o.star[1], l, t).applyQuaternion(s);
            s.premultiply(e6.setFromUnitVectors(e, r.dir));
          }
          if (ta.awake && (0 !== t.near("yours") || 0 !== t.near("stars")))
            if (t.calm)
              r !== ta.star
                ? ((ti.dark = Math.min(1, ti.dark + 1.6 * t.dt)),
                  ti.dark >= 1 &&
                    (ta.second.copy(ta.first.copy(s)),
                    (ta.zoom = ta.zoomFirst = +!!r),
                    (ta.star = r)))
                : ((ti.dark = Math.max(0, ti.dark - 1.2 * t.dt)), ta.second.copy(ta.first.copy(s)));
            else {
              ((ti.dark = 0), (ta.star = r));
              let e = 1 - Math.exp(-t.dt / 1.2);
              (ta.first.slerp(s, e),
                ta.second.slerp(ta.first, e),
                (ta.zoomFirst += (!!r - ta.zoomFirst) * e * 0.6),
                (ta.zoom += (ta.zoomFirst - ta.zoom) * e * 0.6));
            }
          else
            (ta.first.copy(s),
              ta.second.copy(s),
              (ta.zoom = ta.zoomFirst = +!!r),
              (ta.star = r),
              (ta.awake = !0));
          let n = r && r === ta.star ? eX(0.1, 0.01, ta.second.angleTo(s)) * (1 - ti.dark) : 0;
          ((eB.g.arrived = n), n > 0.5 && eB.g.onArrive?.());
          let h = eX(0.78, 1, e);
          return (
            e4.copy(ta.second),
            tt(t, e4, 0.006),
            e4.slerp(e1, h),
            te(e4, a, i, 100 + (eZ - 100) * h, o.vfov + (l - o.vfov) * ta.zoom * (1 - h))
          );
        },
      },
      ts = eB.r.length - 1;
    class tr {
      haze;
      come = 0;
      warm = !1;
      marks = new eN();
      streaks;
      flight = new p.cE();
      wanted = new p.cE();
      p = new p.cE();
      arrived = 0;
      wait = 0;
      lift = 0;
      hung = -1;
      loose = 0;
      bright = 1;
      shown = null;
      star = null;
      load = E;
      update(e) {
        this.paint(e);
        let t = (2 * Math.tan((e.camera.fov * Math.PI) / 360)) / (e.height * e.dpr);
        ((q.uSkyPixel.value = t), (q.uSkySoft.value = 1 + 0.35 * Math.max(0, e.dpr - 1)));
        let a = e.calm ? 0 : 0.5 * (1 - Math.exp(-Math.max(0, e.speed - 60) / 1500));
        (this.wanted.copy(e.heading).multiplyScalar(a),
          this.flight.lerp(this.wanted, 1 - Math.exp(-(6 * e.dt))),
          1e-5 > this.flight.lengthSq()
            ? q.uSkyFlight.value.set(0, 0, 0)
            : q.uSkyFlight.value.copy(this.flight));
        let i = e.near("stars"),
          o = e.near("yours");
        this.show(i > 0.5 && e.at("stars") > 0.27 && 0.97 > e.at("stars"));
        let s = this.streaks?.update(e, q.uSkyFlight.value, Math.min(1, i + o), t) ?? 1;
        if (0 === i && 0 === o) {
          (q.uSkyLight.value.set(this.come, 1), q.uSkyAge.value.set(0, 0));
          return;
        }
        (this.vee(e), this.yours(e, o));
        let r = q.uSkyLight.value;
        ((this.bright = r.y), r.set(r.x * this.come, r.y * s));
      }
      vee(e) {
        let t = e.at("stars"),
          { shine: a } = this.marks,
          i = 1 - Math.exp(-(5 * e.dt)),
          o = 1 - Math.min(1, 9 * e.at("yours"));
        this.shown && t > 0.27 + 0.02 && eB.D.hand < 0 && eB.D.find(0, !0);
        let s = 1;
        for (let r = 0; r <= ts; r++) {
          t > 0.41 + 0.026 * r && eB.D.find(r, !1);
          let l = eB.D.at[r];
          this.p.copy(eB.r[r].dir).transformDirection(e.camera.matrixWorldInverse);
          let n = this.p.z < 0;
          (this.p.applyMatrix4(e.camera.projectionMatrix),
            (l.x = n ? ((this.p.x + 1) / 2) * e.width : -999),
            (l.y = n ? ((1 - this.p.y) / 2) * e.height : -999));
          let h = eB.D.names[r];
          (h &&
            this.shown &&
            (h.style.setProperty("--x", l.x.toFixed(1) + "px"),
            h.style.setProperty("--y", l.y.toFixed(1) + "px")),
            this.shown &&
              eB.D.pointer.here &&
              30 > Math.hypot(l.x - eB.D.pointer.x, l.y - eB.D.pointer.y) &&
              eB.D.find(r, !0));
          let u = eB.D.found[r] * (eB.D.over === r ? 1.7 : 1);
          ((eB.D.shine[r] += (u - eB.D.shine[r]) * i),
            (a.light[r] =
              (0.05 + 0.2 * eB.D.shine[r]) * o * Math.min(1, Math.max(0, (t - 0.27 + 0.08) * 12))),
            (s *= eB.D.found[r]));
        }
        let r = this.marks.lines.material.uniforms.span.value;
        for (let t = 0; t < ts; t++) {
          let a = eB.D.found[t] * eB.D.found[t + 1];
          eB.D.line[t] = e.calm ? a : Math.min(a, eB.D.line[t] + 1.7 * e.dt);
          let i = eB.D.line[t],
            s = 1 - (1 - i) ** 3,
            l = 0.34 * o * (e.calm ? Math.min(1, eB.D.shine[t]) : 1);
          r[t].set(eB.D.back[t] ? 1 - s : 0, eB.D.back[t] ? 1 : s, i > 0 ? l : 0, 0);
        }
        let l = eB.D.hand,
          n = 0;
        if (l >= 0 && !s && this.shown && eB.D.pointer.here && !e.calm) {
          let t = Math.hypot(eB.D.pointer.x - eB.D.at[l].x, eB.D.pointer.y - eB.D.at[l].y);
          ((n = Math.min(1, Math.max(0, (0.5 * e.height - t) / 120)) * Math.min(1, t / 40)),
            this.hung !== l &&
              (this.marks.lines.hang(eB.r[l].dir), (this.hung = l), (this.loose = 0)));
        }
        ((this.loose += (n - this.loose) * i),
          this.marks.lines.material.uniforms.loose.value.set(
            (eB.D.pointer.x - e.width / 2) * e.dpr,
            (e.height / 2 - eB.D.pointer.y) * e.dpr,
          ),
          r[ts].set(0, 1, this.loose > 0.01 ? 0.2 * this.loose * o : 0, 0));
      }
      yours(e, t) {
        let { shine: a } = this.marks,
          i = eB.g.star;
        i &&
          i !== this.star &&
          ((this.star = i), (this.arrived = 0), (this.wait = 0), a.put(eB.r.length, i.dir, i.ci));
        let o = 1 - Math.max(0, e.at("yours") - 0.78) / 0.22;
        this.wait = i && eB.g.arrived > 0.5 ? this.wait + e.dt : 0;
        let s = this.wait > 1.4 || (e.calm && this.wait > 0) ? t * o : 0;
        ((this.arrived +=
          (s - this.arrived) * (1 - Math.exp(-e.dt * (s > this.arrived ? 0.9 : 3)))),
          this.arrived > 0.3 && eB.g.onLight?.(),
          (this.lift += (eB.g.lift * t - this.lift) * (1 - Math.exp(-(7 * e.dt)))),
          (a.light[eB.r.length] = 0.06 * eB.g.arrived * o * t + 2.1 * this.arrived));
        let r = 0.55 * this.arrived,
          l = 1 - (e.calm ? ti.dark : 0),
          n = 0.45 * this.lift;
        (q.uSkyLight.value.set(
          (1 - r - n * (1 - this.arrived)) * l,
          (1 - r - n * (1 - this.arrived)) * l,
        ),
          q.uSkyAge.value.set(eB.g.passing, this.lift));
      }
      show(e) {
        let t = e ? "1" : "";
        t !== this.shown && eB.D.stage && ((this.shown = t), (eB.D.stage.dataset.show = t));
      }
      draw(e, t) {
        (this.warm ||
          ((this.warm = !0),
          a && (this.streaks = new eO(a)),
          e.renderer.setRenderTarget(t),
          e.renderer.compile(this.marks.parts, e.camera),
          this.streaks?.warm(e)),
          (0 !== e.near("stars") || 0 !== e.near("yours")) &&
            (e.renderer.setRenderTarget(t),
            this.streaks?.draw(e, this.bright),
            e.renderer.render(this.marks.parts, e.camera)));
      }
      resize(e, t, a) {
        this.marks.size(e, t, a);
      }
      paint(e) {
        if (1 !== this.come) {
          if (!this.haze) {
            let t = 0 === e.quality ? 512 : 1024,
              i = 512 === t ? 1 : 2,
              o = (2 * Math.tan((e.camera.fov * Math.PI) / 360)) / (e.height * e.dpr);
            ((this.haze = new e_(e.renderer, t, i, o, e.quality < 2, a)),
              q.uSkyMaps.value.setX(Math.PI / 2 / t).setY(i));
          }
          q.uSkyHaze.value
            ? (this.come = Math.min(1, this.come + 2.5 * e.dt))
            : (q.uSkyHaze.value = this.haze.step(e.renderer));
        }
      }
      dispose() {
        (this.haze?.dispose(),
          this.marks.dispose(),
          this.streaks?.dispose(),
          (q.uSkyHaze.value = null));
      }
    }
    let tl = new p.Sc(-1, 1, 1, -1, 0, 1);
    class tn {
      mesh = new p.kE(new p.CQ(2, 2));
      constructor() {
        this.mesh.frustumCulled = !1;
      }
      run(e, t, a, i = 0) {
        ((this.mesh.material = t), e.setRenderTarget(a, i), e.render(this.mesh, tl));
      }
      dispose() {
        this.mesh.geometry.dispose();
      }
    }
    class th {
      jobs = [];
      quad = new tn();
      spare = new p.qL(4, 4, { depthBuffer: !1 });
      add(e, t) {
        this.jobs.push({ run: e, ready: t });
      }
      slowly(e) {
        let t;
        this.add(() => !(t ??= e()).next().done);
      }
      build(e, t, a = tl, i) {
        let o = !1,
          s = e.getRenderTarget(),
          r = () => void (o = !0);
        return (
          e.setRenderTarget(this.spare),
          e.compileAsync(t, a, i).then(r, r),
          e.setRenderTarget(s),
          () => o
        );
      }
      buildQuad(e, t) {
        return ((this.quad.mesh.material = t), this.build(e, this.quad.mesh));
      }
      paint(e, t, a, { cut: i = 1, faces: o = 1, mips: s = !1 } = {}) {
        let r = this.buildQuad(e, a);
        for (let e = 0; e < o; e++)
          for (let l = 0; l < i * i; l++)
            this.add((r) => {
              let n = Math.ceil(t.width / i),
                h = Math.ceil(t.height / i),
                u = l === i * i - 1 && e === o - 1;
              ((t.scissorTest = !0),
                t.scissor.set((l % i) * n, Math.floor(l / i) * h, n, h),
                a.uniforms.uFace && (a.uniforms.uFace.value = e),
                (t.texture.generateMipmaps = s && u),
                this.quad.run(r, a, t, e),
                u && ((t.scissorTest = !1), a.dispose()));
            }, r);
      }
      get done() {
        return 0 === this.jobs.length;
      }
      step(e, t = 1) {
        let a = e.getRenderTarget();
        for (
          let a = performance.now();
          t-- > 0 && this.jobs.length && performance.now() - a < 8;

        ) {
          let t = this.jobs[0];
          if (!(t.ready?.() ?? !0)) break;
          t.run(e) || this.jobs.shift();
        }
        e.setRenderTarget(a);
      }
      dispose() {
        ((this.jobs = []), this.quad.dispose(), this.spare.dispose());
      }
    }
    var tu = e.i(563801);
    let tc = `
float hash11(float p){ p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
float hash12(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float hash13(vec3 p){ p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
vec3 hash33(vec3 p){ p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
// Gradient noise with its slope: x = value about -1..1, yzw = gradient.
vec4 noised(vec3 x){
  vec3 i = floor(x), w = fract(x), u = w*w*w*(w*(w*6.0-15.0)+10.0), du = 30.0*w*w*(w*(w-2.0)+1.0);
  #define G(o) (hash33(i + o) * 2.0 - 1.0)
  vec3 ga = G(vec3(0,0,0)), gb = G(vec3(1,0,0)), gc = G(vec3(0,1,0)), gd = G(vec3(1,1,0)), ge = G(vec3(0,0,1)), gf = G(vec3(1,0,1)), gg = G(vec3(0,1,1)), gh = G(vec3(1,1,1));
  #undef G
  float va = dot(ga, w), vb = dot(gb, w-vec3(1,0,0)), vc = dot(gc, w-vec3(0,1,0)), vd = dot(gd, w-vec3(1,1,0)), ve = dot(ge, w-vec3(0,0,1)), vf = dot(gf, w-vec3(1,0,1)), vg = dot(gg, w-vec3(0,1,1)), vh = dot(gh, w-vec3(1,1,1));
  float v = va + u.x*(vb-va) + u.y*(vc-va) + u.z*(ve-va) + u.x*u.y*(va-vb-vc+vd) + u.y*u.z*(va-vc-ve+vg) + u.z*u.x*(va-vb-ve+vf) + (-va+vb+vc-vd+ve-vf-vg+vh)*u.x*u.y*u.z;
  vec3 d = ga + u.x*(gb-ga) + u.y*(gc-ga) + u.z*(ge-ga) + u.x*u.y*(ga-gb-gc+gd) + u.y*u.z*(ga-gc-ge+gg) + u.z*u.x*(ga-gb-ge+gf) + (-ga+gb+gc-gd+ge-gf-gg+gh)*u.x*u.y*u.z
    + du * (vec3(vb,vc,ve) - va + u.yzx*vec3(va-vb-vc+vd, va-vc-ve+vg, va-vb-ve+vf) + u.zxy*vec3(va-vb-ve+vf, va-vb-vc+vd, va-vc-ve+vg) + u.yzx*u.zxy*(-va+vb+vc-vd+ve-vf-vg+vh));
  return vec4(v, d);
}
float fbm(vec3 p, int n){ float a = 0.5, s = 0.0; for (int i = 0; i < n; i++) { s += a * noised(p).x; p = p * 2.03 + 17.1; a *= 0.5; } return s; }
`,
      td = P.clone().negate().normalize(),
      tv =
        ((i = new p.cE(td.x, 0, td.z).normalize()),
        (o = new p.cE(0, 1, 0).cross(i)),
        new p.cE(0, 1, 0)
          .applyAxisAngle(o, (25 * Math.PI) / 180)
          .applyAxisAngle(i, (-7 * Math.PI) / 180)
          .normalize()),
      tm = td.clone().addScaledVector(tv, -td.dot(tv)).normalize(),
      tf = new p.as();
    {
      let e = new p.as().setFromUnitVectors(new p.cE(0, 1, 0), tv),
        t = new p.cE(1, 0, 0).applyQuaternion(e),
        a = Math.atan2(t.clone().cross(tm).dot(tv), t.dot(tm));
      tf.setFromAxisAngle(tv, a).multiply(e);
    }
    let tp = td.clone().applyQuaternion(tf.clone().invert()),
      tg = (e, t, a, i) => i.set(e, t, a).multiplyScalar(46).applyQuaternion(tf).add(P),
      tw = {
        transparent: !0,
        depthWrite: !1,
        blending: p.UM,
        blendSrc: p.Vt,
        blendDst: p.oL,
        blendSrcAlpha: p.Vt,
        blendDstAlpha: p.oL,
      },
      tx = `
uniform int uFace; varying vec2 vUv;
vec3 cubeDir(){ vec2 s = vUv * 2.0 - 1.0; vec3 d;
  if (uFace == 0) d = vec3(1.0, -s.y, -s.x); else if (uFace == 1) d = vec3(-1.0, -s.y, s.x);
  else if (uFace == 2) d = vec3(s.x, 1.0, s.y); else if (uFace == 3) d = vec3(s.x, -1.0, -s.y);
  else if (uFace == 4) d = vec3(s.x, -s.y, 1.0); else d = vec3(-s.x, -s.y, -1.0);
  return normalize(d); }
`,
      ty = `
const vec3 GREAT = vec3(0.10, 0.315, 0.944);
`,
      tb = `
${tx}${tc}${ty}
float jet(float y){ return 0.55 * sin(y * 17.0 + 0.6) + 0.35 * sin(y * 31.0 + 2.1) + 0.2 * sin(y * 53.0 + 4.0); }
vec3 whirl(vec3 p, vec3 c, float size, float spin, float squash){
  vec3 d = p - c; d.y *= squash; float r2 = dot(d, d) / (size * size); return cross(p, d) * spin * exp(-r2) / size; }
void main(){
  vec3 p = cubeDir(); float y = p.y, calm = smoothstep(0.98, 0.7, abs(y));
  // Turbulence is strongest where two jets rub against each other.
  float rub = 0.30 + 0.95 * pow(abs(cos(y * 17.0 + 0.6)), 3.0) + 0.5 * smoothstep(0.6, 0.85, abs(y)); vec3 g = vec3(0.0); float a = 1.0, f = 6.5;
  for (int i = 0; i < 6; i++) { g += a * noised(p * vec3(1.0, 1.5, 1.0) * f + float(i) * 11.3).yzw; f *= 1.87; a *= 0.70; }
  vec3 v = cross(p, g) * 0.021 * rub;
  float great = exp(-dot((p - GREAT) * vec3(1.0, 1.7, 1.0), (p - GREAT) * vec3(1.0, 1.7, 1.0)) / 0.042);
  v *= 1.0 - 0.85 * great;
  v += cross(vec3(0.0, 1.0, 0.0), p) * jet(y) * 0.13 * calm * (1.0 - great);
  v += whirl(p, GREAT, 0.19, 0.115, 1.7);
  for (int i = 0; i < 9; i++) { float k = float(i), w = 0.7 * k + 0.25 * sin(k * 5.1) + 2.1, yy = 0.60 + 0.012 * sin(k * 3.0);
    v += whirl(p, vec3(cos(w) * sqrt(1.0 - yy * yy), yy, sin(w) * sqrt(1.0 - yy * yy)), 0.042, 0.035, 1.3); }
  for (int i = 0; i < 26; i++) { vec3 h = hash33(vec3(float(i) * 7.1, 3.0, 9.0)); float yy = h.y * 1.5 - 0.75, w = h.x * 6.2832;
    v += whirl(p, vec3(cos(w) * sqrt(1.0 - yy * yy), yy, sin(w) * sqrt(1.0 - yy * yy)), 0.018 + 0.03 * h.z, (h.z > 0.5 ? 0.03 : -0.03), 1.4); }
  gl_FragColor = vec4(v, 1.0);
}`,
      tM = `
const vec3 ROUND = vec3(1.0, ${(1 / 0.945).toFixed(6)}, 1.0);
vec2 ball(vec3 o, vec3 d, float pixel){ o *= ROUND; d *= ROUND; float l = length(d); d /= l; float b = dot(o, d), h = sqrt(max(dot(o, o) - b * b, 0.0));
  return vec2(b > 0.0 ? 0.0 : clamp((1.0 - h) / max(pixel * -b, 1e-7) + 0.5, 0.0, 1.0), (-b - sqrt(max(1.0 - h * h, 0.0))) / l); }
`,
      tk = `
uniform sampler2D uRing;
vec4 ringAt(float r){ float u = (r - 1.340) / ${(2.36 - 1.34).toFixed(3)}; return u < 0.0 || u > 1.0 ? vec4(0.0) : texture2D(uRing, vec2(u, 0.5)); }
`,
      tS = "const vec3 LIGHT = vec3(1.0, 0.93, 0.84);",
      tz =
        "varying vec3 vAt; void main(){ vAt = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      tA = `
uniform vec3 uEye, uSun; uniform float uPixel, uTime, uShow, uCalm; uniform samplerCube uClouds, uWind; uniform mat3 uSpin; varying vec3 vAt;
${tc}${tM}${tk}${tS}
void main(){
  vec3 d = normalize(vAt - uEye); vec2 hit = ball(uEye, d, uPixel);
  // How close the ray comes to the planet, for the thin air around it.
  float along = max(-dot(uEye, d), 0.0); vec3 near = (uEye + d * along) * ROUND; float h = length(near) - 1.0; vec3 up = near / (h + 1.0);
  vec3 col = vec3(0.0);
  if (hit.x > 0.0) {
    vec3 p = uEye + d * hit.y, n = normalize(p * ROUND * ROUND), s = normalize(p * ROUND), q = uSpin * s;
    float mu = max(dot(n, -d), 0.0), sun = dot(n, uSun);
    // The clouds keep moving along the wind. Two copies take turns, so nothing ever stretches too far.
    vec3 w = textureLod(uWind, q, 0.0).xyz; float k = uTime * 0.016, a = fract(k), b = fract(k + 0.5), m = abs(a * 2.0 - 1.0);
    vec3 qa = q - w * (a - 0.5) * 0.55, qb = q - w * (b - 0.5) * 0.55; vec4 c = mix(textureCube(uClouds, qa), textureCube(uClouds, qb), m);
    vec3 side = uSpin * normalize(uSun - n * sun + 1e-4); float far = max(0.004, uPixel * hit.y * 1.5);
    float slope = (mix(textureCube(uClouds, qa + side * far).a, textureCube(uClouds, qb + side * far).a, m) - c.a) / far;
    c.rgb *= c.rgb;
    float relief = sun - clamp(slope * 0.0042, -0.12, 0.12) * smoothstep(0.7, 0.05, sun);
    float lit = 0.5 * (relief + sqrt(relief * relief + 0.0016)) * smoothstep(-0.09, 0.05, sun);
    // Low sun travels through more air, which takes the blue out of it.
    vec3 low = exp(-vec3(0.012, 0.045, 0.10) / (max(sun, 0.0) + 0.045)) * 1.05;
    float shade = 1.0;
    if (uSun.y * p.y < 0.0) { float l = -p.y / uSun.y; vec3 at = p + uSun * l; float r = length(at.xz), blur = 0.006 + l * 0.012;
      vec4 g = 0.4 * ringAt(r) + 0.3 * ringAt(r - blur) + 0.3 * ringAt(r + blur); shade = exp(-g.r * 3.0 / max(abs(uSun.y), 0.1) * 0.62); }
    float edge = pow(mu, 0.32);
    col = c.rgb * LIGHT * low * lit * edge * 2.2 * mix(0.06, 1.0, shade);
    // Haze over the cloud tops: thick where we look along it.
    float haze = 1.0 - exp(-0.055 / max(mu, 0.025)); col = mix(col, vec3(0.95, 0.80, 0.64) * LIGHT * low * (max(sun, 0.0) + 0.02 * smoothstep(-0.2, 0.1, sun)) * 1.25 * mix(0.2, 1.0, shade), haze * 0.75);
    // The ring lights the night a little, on the side it can be seen from.
    float night = smoothstep(0.15, -0.25, sun); col += c.rgb * vec3(1.0, 0.86, 0.70) * night * 0.085 * (0.25 + 0.75 * smoothstep(-0.1, 0.55, n.y * sign(uSun.y))) * (0.35 + 0.65 * smoothstep(-0.9, 0.3, n.x));
    // Lightning deep in the clouds of the night side, one slow glow at a time.
    if (uCalm < 0.5) for (int i = 0; i < 2; i++) { float slot = uTime / (3.7 + 2.3 * float(i)) + float(i) * 0.4, id = floor(slot), f = fract(slot) * 5.0;
      vec3 z = normalize(hash33(vec3(id, float(i) * 9.0, 4.0)) - 0.5); float pulse = smoothstep(0.0, 0.12, f) * exp(-f * 3.2) * (0.65 + 0.35 * cos(f * 14.0));
      float spot = exp(-dot(s - z, s - z) / 0.0022) + 0.25 * exp(-dot(s - z, s - z) / 0.012); col += vec3(0.95, 0.90, 1.0) * c.a * spot * pulse * night * 0.55; }
    col *= hit.x;
  }
  // Air past the edge, gone within about a hundredth of the radius.
  float air = exp(-max(h, 0.0) / 0.0048), rim = dot(up, uSun); vec3 warm = exp(-vec3(0.02, 0.085, 0.2) / (max(rim, 0.0) + 0.10));
  float ahead = max(0.5 + 0.5 * dot(d, uSun), 0.0); vec3 halo = LIGHT * vec3(0.95, 0.80, 0.66) * warm * smoothstep(-0.16, 0.25, rim) * air * (0.5 + 2.6 * pow(ahead, 8.0)) * (along > 0.0 ? 1.0 : 0.0);
  float out_ = 1.0 - hit.x; col += halo * out_ * 0.62; float alpha = max(hit.x, air * 0.8 * out_);
  gl_FragColor = vec4(col, alpha) * uShow;
}`,
      tT = `
float shadowOf(vec3 p){ vec3 o = p * ROUND, d = uSun * ROUND; float l = length(d); d /= l; float b = dot(o, d); if (b > 0.0) return 1.0; float h = sqrt(max(dot(o, o) - b * b, 0.0)); return smoothstep(1.0 - 0.012 * -b, 1.0 + 0.012 * -b, h); }
vec3 ringTone(vec4 g){ return mix(vec3(0.80, 0.70, 0.58), vec3(0.62, 0.35, 0.21), g.g) * (0.55 + 0.75 * g.r); }
vec4 ringLight(vec4 g, float tau, vec3 v, float crowd){
  float mu = max(abs(v.y), 0.012), m0 = abs(uSun.y), side = step(0.0, v.y * uSun.y), c = clamp(dot(v, uSun), -1.0, 1.0);
  float back = m0 / (m0 + mu) * (1.0 - exp(-tau * (1.0 / mu + 1.0 / m0)));
  float thru = m0 / max(abs(m0 - mu), 0.004) * abs(exp(-tau / m0) - exp(-tau / mu));
  float rock = 0.10 + 0.90 * pow(0.5 + 0.5 * c, 1.25) + 0.5 * exp(-(1.0 - c) * 22.0), g2 = 0.78, dust = (1.0 - g2 * g2) / pow(1.0 + g2 * g2 + 2.0 * g2 * c, 1.5);
  float lit = mix(thru * 0.75, back, side) * rock * 1.55 + (1.0 - exp(-tau * g.b * 0.5 / mu)) * dust * 0.12;
  return vec4(ringTone(g) * LIGHT * lit, 1.0 - exp(-tau / mu)); }
`,
      tq = `
uniform vec3 uEye, uSun; uniform float uPixel, uTime, uShow, uOrder, uNearBy; uniform mat4 uArt; varying vec3 vAt;
${tc}${tM}${tk}${tS}${tT}
void main(){
  vec3 p = vAt; float r = length(p.xz), wide = fwidth(r); vec3 to = p - uEye; float dist = length(to); vec3 v = -to / dist;
  // The mesh is a little larger than the ring, so that its edges can be soft: a pixel there is only partly covered.
  float ends = clamp((2.340 - r) / wide + 0.5, 0.0, 1.0) * clamp((r - 1.340) / wide + 0.5, 0.0, 1.0);
  vec4 g = textureLod(uRing, vec2((r - 1.340) / ${(2.36 - 1.34).toFixed(3)}, 0.5), log2(max(wide * 4015.0, 1.0)) - 0.35);
  float tau = g.r * 3.0; if (tau < 0.002) discard;
  // Clumps that trail along the orbit, as in real rings, fading out before they get smaller than a pixel.
  float a = atan(p.z, p.x); vec2 clump = vec2(r * 260.0, (a + 0.00035 * uTime / (r * sqrt(r))) * 190.0 + r * 420.0);
  float foot = max(fwidth(clump.x), uPixel * dist / max(abs(v.y), 0.05) * 90.0), seen = smoothstep(1.2, 0.25, foot);
  if (seen > 0.0) tau *= 1.0 + seen * 0.85 * noised(vec3(clump, 1.0)).x;
  vec4 c = ringLight(g, tau, v, 0.0);
  c.rgb *= mix(vec3(0.012, 0.006, 0.004), vec3(1.0), shadowOf(p));
  // Close by, separate rocks take over from the smooth layer.
  float close = 1.0 - smoothstep(0.25, 0.95, dist); c.rgb *= 1.0 - 0.80 * close * uNearBy;
  vec4 art = uArt * vec4(p, 1.0); vec2 at = art.xy / art.w * 0.5 + 0.5; if (art.w > 0.0) { vec2 e = (at - vec2(0.5, 0.46)) * vec2(1.45, 1.6); c.rgb *= 1.0 - 0.9 * uOrder * smoothstep(1.35, 0.62, length(e)); }
  vec2 hid = ball(uEye, -v, uPixel); if (hid.y < dist) c *= 1.0 - hid.x;
  gl_FragColor = c * ends * uShow;
}`;
    class tF {
      group = new p.C9();
      u;
      ringTexture = (function () {
        let e = new Uint8Array(16384),
          t = 7,
          a = () => ((t = (16807 * t) % 0x7fffffff) - 1) / 0x7ffffffe,
          i = [9, 23, 61, 140, 330, 800, 1900].map((e) => ({
            m: e,
            v: Array.from({ length: e + 2 }, a),
          })),
          o = (e, t) => {
            let { m: a, v: o } = i[e],
              s = t * a,
              r = Math.floor(s),
              l = s - r;
            return o[r] + (o[r + 1] - o[r]) * (l * l * (3 - 2 * l)) - 0.5;
          },
          s = (e, t, a) => {
            let i = Math.min(1, Math.max(0, (a - e) / (t - e)));
            return i * i * (3 - 2 * i);
          },
          r = (e, t, a, i = 0.0012) => 1 - s(t - a - i, t - a, e) * (1 - s(t + a, t + a + i, e));
        for (let t = 0; t < 4096; t++) {
          let a = t / 4095,
            i =
              0.1 * s(0, 0.05, a) +
              0.45 * s(0.2, 0.25, a) +
              0.3 * s(0.36, 0.48, a) -
              0.42 * s(0.62, 0.66, a);
          ((i *=
            Math.max(
              0.05,
              1 +
                1.25 *
                  (0.5 * o(1, a) +
                    0.6 * o(2, a) +
                    0.62 * o(3, a) +
                    0.6 * o(4, a) +
                    0.6 * o(5, a) +
                    0.5 * o(6, a)),
            ) *
            (0.985 * r(a, 0.635, 0.021, 0.003) + 0.015) *
            (r(a, 0.875, 0.0045) *
              r(a, 0.955, 0.0016) *
              r(a, 0.2, 0.006) *
              r(a, 0.445, 0.0022) *
              r(a, 0.093, 0.004)) *
            (1 - s(0.975, 0.992, a))),
            (i += 0.07 * Math.exp(-(((a - 0.9965) / 0.0014) ** 2))));
          let l =
              0.34 + 0.55 * o(0, a) + 0.3 * o(2, a) + 0.12 * o(4, a) + 0.3 * (1 - s(0.15, 0.3, a)),
            n =
              0.18 +
              0.5 * (1 - s(0.14, 0.26, a)) +
              0.35 * s(0.6, 0.63, a) * (1 - s(0.65, 0.68, a)) +
              0.6 * s(0.985, 0.995, a) +
              0.2 * o(3, a);
          e.set(
            [i, l, n, 1].map((e) => Math.round(255 * Math.min(1, Math.max(0, e)))),
            4 * t,
          );
        }
        let l = new p.U7(e, 4096, 1, p.W1, p.Zi);
        return (
          (l.minFilter = p.Q4),
          (l.magFilter = p.VV),
          (l.generateMipmaps = !0),
          (l.needsUpdate = !0),
          l
        );
      })();
      wind;
      clouds;
      turn = new p.hm();
      back = tf.clone().invert();
      constructor() {
        (this.group.position.copy(P),
          this.group.quaternion.copy(tf),
          this.group.scale.setScalar(46),
          (this.u = {
            uEye: { value: new p.cE(3, 0, 0) },
            uSun: { value: tp },
            uPixel: { value: 0.001 },
            uTime: { value: 0 },
            uShow: { value: 1 },
            uCalm: { value: 0 },
            uRing: { value: this.ringTexture },
            uClouds: { value: null },
            uWind: { value: null },
            uSpin: { value: this.turn },
            uOrder: { value: 0 },
            uNearBy: { value: 0 },
            uArt: { value: new p.nd() },
          }));
        let e = new p.kE(
            new p.Gu(1.07, 64, 40),
            new p.Zg({ vertexShader: tz, fragmentShader: tA, uniforms: this.u, ...tw }),
          ),
          t = new p.kE(
            new p.qZ(1.24, 2.36 + 0.24, 256, 1).rotateX(-Math.PI / 2),
            new p.Zg({ vertexShader: tz, fragmentShader: tq, uniforms: this.u, side: p.Vs, ...tw }),
          );
        ((e.renderOrder = 1), (t.renderOrder = 2), this.group.add(e, t));
      }
      bake(e, t, a) {
        let i = [448, 896, 1280][a],
          o = [36, 64, 90][a],
          s = (e, t, a) =>
            new g.P(e, {
              type: t,
              depthBuffer: !1,
              magFilter: p.VV,
              minFilter: a ? p.Q4 : p.VV,
              generateMipmaps: a,
              anisotropy: a ? 4 : 1,
            }),
          r = (this.wind = s(a ? 512 : 256, p.HN, !1)),
          l = (this.clouds = s(i, p.Zi, !0)),
          n = (e, t) =>
            new p.Zg({
              vertexShader: y,
              fragmentShader: e,
              uniforms: { uFace: { value: 0 }, ...t },
              depthTest: !1,
              depthWrite: !1,
            });
        (t.paint(e, r, n(tb, {}), { faces: 6 }),
          t.paint(
            e,
            l,
            n(
              `
${tx}${tc}${ty}
uniform samplerCube uWind;
// Always 0. Windows unrolls every loop it knows the length of, and then needs seconds to build this. So it doesn't get to know.
uniform int uNone;
vec3 hue(float t){
  const vec3 a = vec3(0.150, 0.040, 0.016), b = vec3(0.420, 0.092, 0.030), c = vec3(0.640, 0.215, 0.082), d = vec3(0.780, 0.430, 0.225), e = vec3(0.880, 0.690, 0.470), f = vec3(0.930, 0.845, 0.700);
  t = clamp(t, 0.0, 1.0) * 5.0;
  return t < 1.0 ? mix(a, b, t) : t < 2.0 ? mix(b, c, t - 1.0) : t < 3.0 ? mix(c, d, t - 2.0) : t < 4.0 ? mix(d, e, t - 3.0) : mix(e, f, t - 4.0); }
float line(float x, float s){ float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(hash11(i + s), hash11(i + 1.0 + s), f); }
void main(){
  vec3 p = cubeDir(), q = p;
  for (int i = 0; i < ${o} + uNone; i++) q = normalize(q - textureLod(uWind, q, 0.0).xyz * ${(3.4 / o).toFixed(5)});
  // The great storm turns as one, slower toward its edge. The wind above only leads the clouds around it.
  vec3 s = (p - GREAT) * vec3(1.0, 1.75, 1.0); float r = length(s) / 0.185 + fbm(p * 14.0, uNone + 4) * 0.16, inside = smoothstep(1.55, 1.12, r), spin = 5.2 * exp(-r * r * 0.9), ca = cos(spin), sa = sin(spin);
  vec3 ex = normalize(cross(vec3(0.0, 1.0, 0.0), GREAT)), ey = cross(GREAT, ex); vec2 sp = vec2(dot(s, ex), dot(s, ey)); sp = mat2(ca, -sa, sa, ca) * sp * vec2(0.55, 1.0);
  q = normalize(mix(q, GREAT + ex * sp.x + ey * sp.y, inside));
  float wob = fbm(q * vec3(2.2, 5.0, 2.2) + 4.0, uNone + 3), y = q.y + wob * 0.035;
  // Wide zones and belts, then narrower ones, then hair-thin streaks.
  float band = 0.56 + 0.30 * sin(y * 17.0 + 2.2) * (0.6 + 0.6 * line(y * 5.0, 3.0)) + 0.34 * (line(y * 15.0, 40.0) - 0.5) + 0.22 * (line(y * 44.0, 7.0) - 0.5) + 0.12 * (line(y * 130.0, 90.0) - 0.5);
  float curl = fbm(q * vec3(5.0, 13.0, 5.0), uNone + 6), fine = fbm(q * vec3(16.0, 60.0, 16.0) + 9.0, uNone + 5);
  float t = band + curl * 0.24 + fine * 0.24;
  t = mix(t, 0.42 + curl * 0.35 + fine * 0.25, smoothstep(0.62, 0.95, abs(p.y)) * 0.75);
  vec3 c = hue(t);
  // A little cool grey in the clear holes and toward the poles keeps the terracotta from looking painted.
  float cool = smoothstep(0.05, 0.32, fbm(q * vec3(3.0, 9.0, 3.0) + 31.0, uNone + 4)) * 0.35 + smoothstep(0.55, 0.98, abs(p.y)) * 0.45;
  c = mix(c, vec3(dot(c, vec3(0.35, 0.45, 0.2))) * vec3(0.93, 0.98, 1.02), cool * 0.62);
  // The great storm: a dark red eye with a pale collar.
  float rings = sin(r * 21.0 + curl * 7.0) * 0.5 + 0.5, eye = smoothstep(1.02, 0.86, r + fine * 0.10);
  // The collar is cloud that gets dragged along: streaks, thin in places, torn open on the side the wind leaves.
  float drag = fbm(vec3(sp * 34.0, r * 7.0), uNone + 5), torn = fbm(q * vec3(9.0, 26.0, 9.0) + 17.0, uNone + 4), collar = smoothstep(1.56, 1.08, r + torn * 0.45) * smoothstep(0.9, 1.04, r) * clamp(0.62 + drag * 1.1 + torn * 0.9 + 0.35 * dot(normalize(s + 1e-5), -ex), 0.0, 1.0);
  c = mix(c, hue(0.76 + curl * 0.35 + drag * 0.75), collar * 0.88); c = mix(c, mix(vec3(0.33, 0.052, 0.018), vec3(0.66, 0.20, 0.075), clamp(0.15 + r * 0.45 + curl * 0.9 + fine * 0.8 + (rings - 0.5) * 0.28, 0.0, 1.0)), eye * 0.94);
  for (int i = 0; i < 9; i++) { float k = float(i), w = 0.7 * k + 0.25 * sin(k * 5.1) + 2.1, yy = 0.60 + 0.012 * sin(k * 3.0);
    vec3 d = (p - vec3(cos(w) * sqrt(1.0 - yy * yy), yy, sin(w) * sqrt(1.0 - yy * yy))) * vec3(1.0, 1.35, 1.0); float o = length(d) / (0.030 + 0.012 * hash11(k)) + fbm(p * 26.0, uNone + 3) * 0.35; c = mix(c, vec3(0.90, 0.80, 0.66) * (0.82 + 0.18 * cos(o * 9.0)), smoothstep(1.05, 0.6, o) * 0.74); t = mix(t, 0.95, smoothstep(1.0, 0.6, o) * 0.6); }
  float high = clamp(0.5 + (t - 0.5) * 0.55 + curl * 0.35 + fine * 0.5, 0.0, 1.0);
  gl_FragColor = vec4(sqrt(c), high);
}`,
              { uWind: { value: r.texture }, uNone: { value: 0 } },
            ),
            { faces: 6, cut: 2 === a ? 3 : 2, mips: !0 },
          ),
          (this.u.uWind.value = r.texture),
          (this.u.uClouds.value = l.texture));
      }
      look(e, t) {
        (this.u.uEye.value.copy(e).sub(P).applyQuaternion(this.back).divideScalar(46),
          (this.u.uPixel.value = t));
      }
      update(e, t, a) {
        let i = this.u;
        (this.look(e.camera.position, t),
          (i.uTime.value = e.calm ? 40 : e.time),
          (i.uCalm.value = +!!e.calm),
          (i.uShow.value = a));
        let o = (e.calm ? 0 : 0.0035 * e.time) - 0.62,
          s = Math.cos(o),
          r = Math.sin(o);
        this.turn.set(s, 0, r, 0, 1, 0, -r, 0, s);
      }
      dispose() {
        (this.ringTexture.dispose(),
          this.wind?.dispose(),
          this.clouds?.dispose(),
          this.group.traverse((e) => {
            e instanceof p.kE && (e.geometry.dispose(), e.material.dispose());
          }));
      }
    }
    let tE = (e, t, a) => {
      if (e[t].rest || 0 === t || t === e.length - 1) return 0;
      let i = e[t - 1],
        o = e[t],
        s = e[t + 1],
        r = (o.v[a] - i.v[a]) / (o.t - i.t),
        l = (s.v[a] - o.v[a]) / (s.t - o.t);
      return r * l <= 0 ? 0 : (2 * r * l) / (r + l);
    };
    function tC(e, t, a) {
      let i = 0;
      for (; i < e.length - 2 && t > e[i + 1].t; ) i++;
      let o = e[i],
        s = e[i + 1],
        r = s.t - o.t,
        l = Math.min(1, Math.max(0, (t - o.t) / r)),
        n = l * l,
        h = n * l;
      for (let t = 0; t < o.v.length; t++)
        a[t] =
          (2 * h - 3 * n + 1) * o.v[t] +
          (h - 2 * n + l) * r * tE(e, i, t) +
          (3 * n - 2 * h) * s.v[t] +
          (h - n) * r * tE(e, i + 1, t);
      return a;
    }
    let tR = (e, t, a) => {
        let i = Math.min(1, Math.max(0, (a - e) / (t - e)));
        return i * i * (3 - 2 * i);
      },
      tP = Math.PI / 180,
      tU = { az: 92, r: 2.52, h: 0.2, eye: new p.cE(), look: new p.cE(), fov: 19.5 };
    tU.eye.set(Math.cos(tU.az * tP) * tU.r, tU.h, Math.sin(tU.az * tP) * tU.r);
    {
      let e = 20.5 * tP;
      tU.look
        .set(-Math.cos(tU.az * tP) * Math.cos(e), -Math.sin(e), -Math.sin(tU.az * tP) * Math.cos(e))
        .add(tU.eye);
    }
    let tD = [147, 2.86, 0.3, 14, 3, 36, 9],
      tB = [
        { t: 0, v: [66, 3.55, 0.17, -14.5, -2.5, 36, -13] },
        { t: 0.17, v: [77, 3.15, 0.42, -14.5, -5, 36, -11] },
        { t: 0.33, v: [91, 2.56, 0.21, -1, -9, 46, 2] },
        { t: 0.4, v: [93.5, 2.49, 0.185, 1, -8.5, 46, 3] },
        { t: 0.49, v: [106, 2.2, 0.034, 6, 1.5, 44, 5] },
        { t: 0.63, rest: !0, v: tD },
        { t: 1, rest: !0, v: tD },
      ],
      tL = [
        { t: 0, v: [66, 4.4, 0.2, -3, -15, 36, -13] },
        { t: 0.17, v: [77, 3.9, 0.52, -3, -19, 36, -11] },
        { t: 0.33, v: [91, 2.56, 0.21, 0, -9, 47, 2] },
        { t: 0.4, v: [93.5, 2.49, 0.185, 0, -8.5, 47, 3] },
        { t: 0.49, v: [106, 2.2, 0.034, 4, 1.5, 42, 5] },
        { t: 0.63, rest: !0, v: tD },
        { t: 1, rest: !0, v: tD },
      ],
      tI = [],
      tV = new p.cE(),
      t_ = new p.cE(),
      tH = new p.cE(),
      tG = (e, t, a) => tH.copy(tv).applyAxisAngle(tV.subVectors(t, e).normalize(), -a * tP);
    function t$(e, t, a, i, o) {
      let [s, r, l, n, h] = e,
        u = Math.cos(s * tP),
        c = Math.sin(s * tP),
        d = n * tP + t,
        v = h * tP + a;
      (tg(u * r, l, c * r, i),
        t_
          .set(-u * Math.cos(d) + c * Math.sin(d), 0, -c * Math.cos(d) - u * Math.sin(d))
          .multiplyScalar(Math.cos(v)),
        (t_.y = Math.sin(v)),
        t_.multiplyScalar(r),
        tg(u * r + t_.x, l + t_.y, c * r + t_.z, o));
    }
    let tW =
        ((s = new p.cE()),
        t$(tD, 0, 0, s, (r = new p.cE())),
        (l = tG(s, r, tD[6]).clone()),
        (u = (h = (n = r.sub(s).normalize()).clone().cross(l).normalize()).clone().cross(n)),
        (c = n.clone().negate()),
        (d = new p.as()
          .setFromRotationMatrix(new p.nd().makeBasis(h, u, c))
          .multiply(new p.as().setFromAxisAngle(new p.cE(0, 1, 0), 0.085))
          .multiply(new p.as().setFromAxisAngle(new p.cE(0, 0, 1), -0.022))),
        { at: s.clone().addScaledVector(n, 3), ahead: n, right: h, up: u, toward: c, turn: d }),
      tj = new p.cE(),
      tN = new p.cE(),
      tO = [
        { t: 0, v: [112, 20, 9, -13, 0, 42, 4] },
        { t: 0.45, v: [92, 11, 6, -12.5, -0.5, 42, 1] },
        { t: 1, v: [78, 2, 4, -12, -1, 42, -2] },
      ],
      tY = [
        { t: 0, v: [118, 20, 9, 0, -13, 42, 4] },
        { t: 0.45, v: [100, 11, 6, 0, -13, 42, 1] },
        { t: 1, v: [88, 2, 4, 0, -13, 42, -2] },
      ],
      tZ =
        ((v = new p.cE(Math.sin(81 * tP), 0.1, Math.cos(81 * tP)).normalize()),
        (m = new p.cE(v.z, 0, -v.x).normalize()),
        (f = v.clone().cross(m)),
        v
          .multiplyScalar(Math.cos(66 * tP))
          .addScaledVector(f, Math.sin(66 * tP) * Math.cos(20 * tP))
          .addScaledVector(m, Math.sin(66 * tP) * Math.sin(20 * tP))
          .normalize()),
      tX = new p.cE(),
      tQ = {
        nous: (e, t, a, i) => {
          let o = tC(t.width / t.height < 0.85 ? tL : tB, e, tI),
            s = t.calm ? 0 : 1 - 0.7 * tR(0.5, 0.62, e);
          t$(o, 0.009 * t.pointer.x * s, 0.006 * t.pointer.y * s, a, i);
          let r = tR(0.49, 0.63, e);
          if (r > 0) {
            var l;
            let e, o, s;
            ((l = a.distanceTo(i)),
              (o = Math.tan(18 * tP) / ((e = t.width / t.height) < 1 ? Math.max(0.62, e) : 1)),
              (s = 0.96 / Math.min((e < 1 ? 0.92 : 0.64) * o * e, 0.56 * o * (16 / 9))),
              tj
                .copy(tW.at)
                .addScaledVector(tW.ahead, -s)
                .addScaledVector(tW.up, -((e < 0.85 ? 0.42 : 0.25) * o * s)),
              tN.copy(tj).addScaledVector(tW.ahead, l),
              a.lerp(tj, r),
              i.lerp(tN, r));
          }
          return { fov: o[5], up: tG(a, i, o[6]) };
        },
        motion: (e, t, a, i) => {
          let [o, s, r, l, n, h, u] = tC(t.width / t.height < 0.85 ? tY : tO, e, tI),
            c = Math.cos(r * tP),
            d = +!t.calm;
          return (
            tV.set(Math.sin((70 + s) * tP) * c, Math.sin(r * tP), Math.cos((70 + s) * tP) * c),
            a.copy(U).addScaledVector(tV, o),
            t_.set(tV.z, 0, -tV.x).normalize(),
            tH.crossVectors(tV, t_).normalize(),
            i
              .copy(U)
              .addScaledVector(t_, o * Math.tan(l * tP + 0.008 * t.pointer.x * d))
              .addScaledVector(tH, o * Math.tan(n * tP + 0.006 * t.pointer.y * d)),
            {
              fov: h,
              up: tX
                .copy(tH)
                .addScaledVector(t_, Math.sin(u * tP))
                .normalize(),
            }
          );
        },
      };
    var tK = e.i(912365);
    let tJ = `
uniform float uSlice; varying vec2 vUv; ${tc}
float cell(vec3 p, float n){ vec3 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  #define H(x, y, z) hash13(mod(i + vec3(x, y, z), n) + n * 1.7)
  float v = mix(mix(mix(H(0,0,0), H(1,0,0), f.x), mix(H(0,1,0), H(1,1,0), f.x), f.y), mix(mix(H(0,0,1), H(1,0,1), f.x), mix(H(0,1,1), H(1,1,1), f.x), f.y), f.z);
  #undef H
  return v; }
void main(){ vec3 p = vec3(vUv, uSlice); vec3 bend = vec3(cell(p * 4.0 + 1.3, 4.0), cell(p * 4.0 + 2.1, 4.0), cell(p * 4.0 + 3.7, 4.0)) - 0.5; vec3 q = p + bend * 0.12;
  float soft = 0.0, thread = 0.0, fine = 0.0, a = 0.55, n = 5.0;
  for (int i = 0; i < 5; i++) { soft += a * cell(q * n + float(i) * 0.37, n); a *= 0.5; n *= 2.0; }
  a = 0.6; n = 4.0; for (int i = 0; i < 4; i++) { float v = 1.0 - abs(cell(q * n + 0.61 * float(i), n) * 2.0 - 1.0); thread += a * v * v * v; a *= 0.55; n *= 2.0; }
  a = 0.6; n = 14.0; for (int i = 0; i < 3; i++) { fine += a * cell(p * n, n); a *= 0.5; n *= 2.0; }
  gl_FragColor = vec4(soft / 1.066, thread / 1.21, fine / 1.05, 1.0); }`,
      t0 = `
uniform sampler2D uFog; uniform vec2 uPx; uniform vec4 uRead; uniform float uShow; varying vec2 vUv;
void main(){ vec4 c = vec4(0.0); for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) c += texture2D(uFog, vUv + uPx * vec2(float(x), float(y))); 
  // Thinner fog where small text is, so that a beam behind it never makes it hard to read.
  vec2 e = max(abs(vUv - uRead.xy) - uRead.zw, 0.0) / vec2(0.10, 0.09); c.rgb *= 1.0 - 0.62 * exp(-dot(e, e));
  gl_FragColor = c / 9.0 * uShow; }`,
      t1 = `
attribute vec4 aLoop; uniform float uTall; varying vec2 vAt; varying vec4 vLoop; varying float vFade, vEdge;
void main(){
  // A dipole: distance from the star is L times the sine of the angle, squared.
  float L = aLoop.x, first = asin(sqrt(0.62 / L)), a = mix(first, 3.14159265 - first, position.x), s = sin(a), r = L * s * s, da = 0.01, s2 = sin(a + da), r2 = L * s2 * s2;
  vec3 out_ = vec3(cos(aLoop.y), 0.0, sin(aLoop.y)); vec3 p = out_ * (r * s) + vec3(0.0, r * cos(a), 0.0), q = out_ * (r2 * s2) + vec3(0.0, r2 * cos(a + da), 0.0);
  vec4 v = modelViewMatrix * vec4(p, 1.0), v2 = modelViewMatrix * vec4(q, 1.0); vec2 along = normalize(v2.xy / -v2.z - v.xy / -v.z + 1e-7);
  float wide = max(aLoop.z * (0.35 + 0.65 * s), -v.z * uTall * 1.3); v.xy += vec2(-along.y, along.x) * position.y * wide; vEdge = aLoop.z * (0.35 + 0.65 * s) / wide;
  vAt = vec2(position.x, position.y); vLoop = aLoop; vFade = 1.0 / (1.0 + r * r * 0.035); gl_Position = projectionMatrix * v; }`,
      t2 = `
uniform float uTime, uShow, uStar; varying vec2 vAt; varying vec4 vLoop; varying float vFade, vEdge; ${tc}
void main(){ float x = vAt.x, y = vAt.y, soft = exp(-y * y * 4.5) - 0.011, run = uTime * (0.10 + 0.10 * vLoop.w);
  // Clumps stream from one pole to the other and thin out at the top of the loop.
  float n = noised(vec3(x * vLoop.x * 1.1 - run * 4.0, vLoop.y * 9.0, vLoop.w * 40.0 + uTime * 0.05)).x, m = noised(vec3(x * vLoop.x * 3.7 - run * 9.0, vLoop.y * 23.0, y * 1.2)).x;
  float plasma = smoothstep(-0.25, 0.65, n + m * 0.35) * (0.35 + 0.65 * vLoop.w); vec3 c = mix(vec3(1.0, 0.62, 0.42), vec3(0.72, 0.86, 1.0), clamp(vFade * 1.25, 0.0, 1.0));
  gl_FragColor = vec4(c * max(soft, 0.0) * plasma * vFade * vEdge * (0.75 + 0.25 * uStar) * 0.5 * uShow, 0.0); }`,
      t3 = `
uniform float uSize, uStar, uShow, uPixel, uHit; varying vec2 vAt;
void main(){ float r = length(vAt) * uSize * 0.5, disk = clamp((0.62 - r) / uPixel + 0.5, 0.0, 1.0), rim = sqrt(max(1.0 - r * r / 0.3844, 0.0));
  float on = mix(0.16, 1.0, uStar); vec3 c = vec3(0.74, 0.87, 1.0) * disk * (0.55 + 0.45 * rim) * mix(3.2, 26.0, uStar);
  float far = max(r - 0.45, 0.05); c += vec3(0.66, 0.80, 1.0) * (0.30 / (0.35 + far * far) * exp(-far * 0.55) + 0.05 * exp(-far * 0.30)) * on * (1.0 + uHit * 0.6) * smoothstep(1.0, 0.55, length(vAt));
  gl_FragColor = vec4(c * uShow, disk * uShow); }`;
    class t5 {
      quality;
      scene;
      magnet;
      u;
      gas;
      fog;
      quad;
      walk;
      spread;
      wide;
      middles;
      wrote;
      x;
      z;
      constructor(e) {
        let t;
        ((this.quality = e),
          (this.scene = new p.P6()),
          (this.magnet = new p.C9()),
          (this.fog = new p.qL(2, 2, {
            type: p.HN,
            format: p.W1,
            minFilter: p.VV,
            magFilter: p.VV,
            depthBuffer: !1,
          })),
          (this.quad = new tn()),
          (this.wide = 0),
          (this.middles = []),
          (this.wrote = []));
        let a = e ? 96 : 64;
        this.gas = new p.KR(a, a, a, {
          type: p.Zi,
          format: p.W1,
          minFilter: p.VV,
          magFilter: p.VV,
          depthBuffer: !1,
        });
        let i = this.gas.texture;
        ((i.wrapS = i.wrapT = i.wrapR = p.FP),
          (this.x = new p.cE(0, 0, 1).cross(tZ).normalize()),
          (this.z = this.x.clone().cross(tZ).normalize()),
          (this.u = {
            uGas: { value: i },
            uEye: { value: new p.cE() },
            uSpin: { value: tZ },
            uSpinX: { value: this.x },
            uSpinZ: { value: this.z },
            uRay: { value: new p.nd() },
            uTurn: { value: 0 },
            uTime: { value: 0 },
            uJitter: { value: 0 },
            uCalm: { value: 0 },
            uStar: { value: 1 },
            uShow: { value: 1 },
            uSize: { value: 34 },
            uPixel: { value: 0.05 },
            uTall: { value: 0.001 },
            uHit: { value: 0 },
            uFog: { value: this.fog.texture },
            uPx: { value: new p.wq() },
            uRead: { value: new p.$h(-9, -9, 0, 0) },
          }));
        let o = { depthTest: !1, depthWrite: !1 };
        ((this.walk = new p.Zg({
          vertexShader: y,
          fragmentShader:
            ((t = [14, 22, 34][e]),
            `
precision highp sampler3D;
uniform sampler3D uGas; uniform vec3 uEye, uSpin, uSpinX, uSpinZ; uniform mat4 uRay; uniform float uTurn, uTime, uJitter, uCalm, uStar; varying vec2 vUv;
const float WIDTH = 0.066, LAG = 0.0082, REACH = 165.0;
// Noise has faint straight edges along its own axes. Turned to odd angles, and each size another way, nobody can see them line up.
const mat3 ONE_WAY = mat3(0.36, 0.48, -0.80, -0.80, 0.60, 0.0, 0.48, 0.64, 0.60), OTHER_WAY = mat3(0.6667, -0.6667, 0.3333, 0.3333, 0.6667, 0.6667, -0.6667, -0.3333, 0.6667);
// Where a point is around the star: its angle from the axis, and how long ago (in turns of the beam) it was lit.
vec2 spot(vec3 p){ float r = max(length(p), 1e-3); vec3 n = p / r; return vec2(acos(clamp(dot(n, uSpin), -1.0, 1.0)), uTurn - r * LAG - atan(dot(n, uSpinZ), dot(n, uSpinX))); }
// A beam is thinner than a step, so stepping over it gives a hatched pattern. Instead each step gets its exact average: a bell curve has one.
vec3 bell(vec3 x){ return sign(x) * sqrt(1.0 - exp(-x * x * 1.2732)); }
vec3 crossed(vec2 from, vec2 go, vec3 wide){ float l = max(length(go), 1e-3), at = dot(from, go) / l, off = max(dot(from, from) - at * at, 0.0); return exp(-off / (wide * wide)) * wide * 0.8862 / l * (bell((at + l) / wide) - bell(at / wide)); }
void main(){
  vec4 w = uRay * vec4(vUv * 2.0 - 1.0, 1.0, 1.0); vec3 d = normalize(w.xyz / w.w);
  // Samples crowd around the point where the ray passes closest to the star, where the light is.
  float mid = -dot(uEye, d); vec3 low = uEye + d * mid; float h = max(length(low), 0.35), half_ = sqrt(max(REACH * REACH - h * h, 0.0));
  // Rays that miss the gas, and rays that leave with all of it behind the camera. Walking those would go backwards and take light away.
  if (half_ <= 0.0 || mid + half_ <= 0.6) { gl_FragColor = vec4(0.0); return; }
  float a = atan((max(mid - half_, 0.6) - mid) / h), b = atan((half_) / h); float noise = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))) + uJitter);
  vec3 col = vec3(0.0); float open = 1.0, x1 = h * tan(a); vec2 s1 = spot(low + d * x1);
  for (int i = 0; i <= ${t}; i++) {
    float x0 = x1; vec2 s0 = s1; x1 = h * tan(mix(a, b, min((float(i) + noise) / ${t.toFixed(1)}, 1.0))); s1 = spot(low + d * x1);
    float dx = x1 - x0; vec2 turn = s1 - s0; turn.y = mod(turn.y + 3.14159265, 6.2831853) - 3.14159265; vec3 p = low + d * (x0 + x1) * 0.5; float r = max(length(p), 1e-3); vec3 n = p / r;
    // The gas drifts outward, slowly. Close to the star it has been blown away.
    vec3 g = textureLod(uGas, ONE_WAY * p * 0.0078 + vec3(0.13, 0.4 - uTime * 0.0011, 0.2), 0.0).rgb, k = textureLod(uGas, OTHER_WAY * (p * 0.031 - n * uTime * 0.0035) + 0.37, 0.0).rgb;
    float cloud = smoothstep(0.36, 0.74, g.r + (k.r - 0.5) * 0.35), thread = pow(clamp(g.g * 0.62 + k.g * 0.5, 0.0, 1.0), 3.2), room = smoothstep(5.0, 34.0, r);
    float gas = 0.20 + (cloud * 0.85 + thread * 2.6) * room * (0.55 + 0.9 * k.b);
    float up = dot(n, uSpin), light = 0.0, warm = 0.0, wide = WIDTH + 0.35 / (r + 1.0), wake = wide * 1.483, fell = (turn.x < 0.0 ? -1.0 : 1.0) * max(abs(turn.x), 1e-3);
    for (int s = 0; s < 2; s++) {
      float side = s == 0 ? 1.0 : -1.0, colat = s == 0 ? s0.x : 3.14159265 - s0.x, behind = mod(s0.y + (s == 0 ? 3.14159265 : 0.0), 6.2831853) - 3.14159265;
      // The nearer way round, seen from the middle of the step.
      float half_way = behind + turn.y * 0.5; behind -= half_way > 3.14159265 ? 6.2831853 : half_way < -3.14159265 ? -6.2831853 : 0.0;
      float dy = colat - 0.900; light += dot(crossed(vec2(dy, behind * 0.7833), vec2(turn.x * side, turn.y * 0.7833), wide * vec3(1.0, 0.3273, 3.0)), vec3(0.82, 0.35, 0.10));
      // Gas the beam has just crossed stays warm for a moment.
      vec3 ends = bell(vec3(dy + fell * side, dy, 0.0) / wake);
      float since = mod(half_way, 6.2831853); warm += (ends.x - ends.y) * wake * 0.8862 / (fell * side) * exp(-since * 1.15) * smoothstep(0.0, 0.16, since);
    }
    if (uCalm > 0.5) warm = 0.0;
    float fall = 1.0 / (1.0 + r * 0.055 + r * r * 0.00075), toward = 0.62 + 0.9 * pow(max(0.5 + 0.5 * dot(n, -d), 0.0), 3.0);
    // The wind of the star itself, thrown out in a flat ring that ripples once per beam.
    float flat_ = up * r / (0.10 * r + 1.1), wave = 0.5 + 0.5 * cos(r * 0.52 - uTurn * 2.0); float ring = exp(-flat_ * flat_) * smoothstep(3.0, 9.0, r) * exp(-r * 0.052) * (0.25 + 0.75 * wave * wave * wave) * (0.4 + 1.1 * k.g + 0.5 * k.r);
    vec3 glow = vec3(0.70, 0.84, 1.0) * light * gas * fall * toward * 0.95 + vec3(1.0, 0.40, 0.17) * warm * thread * room * fall * 0.62 + vec3(0.86, 0.72, 0.64) * ring * 0.030;
    // A little light from the star alone, so threads near it are never quite black.
    glow += vec3(0.62, 0.70, 0.86) * (0.35 + 0.65 * uStar) * thread * room * 0.60 / (1.0 + r * r * 0.004) * 0.10 + vec3(0.9, 0.55, 0.4) * thread * room * cloud * 0.0035;
    float thick = (cloud * 0.0036 + thread * 0.004) * room * dx; col += open * glow * dx * 0.42; open *= exp(-thick);
  }
  gl_FragColor = vec4(max(col, 0.0), clamp(1.0 - open, 0.0, 1.0));
}`),
          uniforms: this.u,
          ...o,
        })),
          (this.spread = new p.Zg({
            vertexShader: y,
            fragmentShader: t0,
            uniforms: this.u,
            ...tw,
            ...o,
          })));
        let s = new p.CQ(1, 2, e ? 72 : 40, 1).translate(0.5, 0, 0),
          r = new p.Kx(),
          l = [70, 150, 220][e],
          n = new Float32Array(4 * l);
        ((r.index = s.index), r.setAttribute("position", s.attributes.position));
        let h = 17,
          u = () => ((h = (48271 * h) % 0x7fffffff) - 1) / 0x7ffffffe,
          c = Array.from({ length: 13 }, () => [u() * Math.PI * 2, 3.5 + 15 * u() ** 1.6]);
        for (let e = 0; e < l; e++) {
          let [t, a] = c[e % c.length];
          n.set(
            [a * (0.78 + 0.44 * u()), t + (u() - 0.5) * 0.62, 0.16 + 0.95 * u() ** 2, u()],
            4 * e,
          );
        }
        (r.setAttribute("aLoop", new p.VZ(n, 4)), (r.instanceCount = l));
        let d = new p.kE(
            r,
            new p.Zg({
              vertexShader: t1,
              fragmentShader: t2,
              uniforms: this.u,
              side: p.Vs,
              ...tw,
              ...o,
            }),
          ),
          v = new p.kE(
            new p.CQ(1, 1),
            new p.Zg({
              vertexShader:
                "uniform float uSize; varying vec2 vAt; void main(){ vAt = position.xy * 2.0; vec4 v = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0); v.xy += position.xy * uSize; gl_Position = projectionMatrix * v; }",
              fragmentShader: t3,
              uniforms: this.u,
              ...tw,
              ...o,
            }),
          );
        ((d.frustumCulled = v.frustumCulled = !1),
          (d.renderOrder = 1),
          (v.renderOrder = 2),
          this.magnet.position.copy(U),
          this.magnet.add(d),
          v.position.copy(U),
          this.scene.add(this.magnet, v));
      }
      bake(e, t, a, i) {
        let o = new p.Zg({
            vertexShader: y,
            fragmentShader: tJ,
            uniforms: { uSlice: { value: 0 } },
            depthTest: !1,
            depthWrite: !1,
          }),
          s = this.gas.depth,
          r = t.buildQuad(e, o),
          l = [t.buildQuad(e, this.walk), t.buildQuad(e, this.spread), t.build(e, this.scene)];
        for (let e = 0; e < s; e += 8)
          t.add((t) => {
            for (let a = e; a < Math.min(s, e + 8); a++)
              ((o.uniforms.uSlice.value = (a + 0.5) / s), this.quad.run(t, o, this.gas, a));
            e + 8 >= s && o.dispose();
          }, r);
        (t.add(
          (e) => this.quad.run(e, this.walk, this.fog),
          () => l.every((e) => e()),
        ),
          t.add((e) => this.quad.run(e, this.spread, a)),
          t.add((e) => {
            let t = new p.zm(40, 1, 0.1, 1e3);
            (t.position.copy(U).addScaledVector(tZ, 60),
              t.lookAt(U),
              t.updateMatrixWorld(),
              e.setRenderTarget(a),
              e.render(this.scene, t),
              i());
          }));
      }
      axis(e, t, a) {
        let i = 0.7833269096274834 * t;
        return a
          .copy(tZ)
          .multiplyScalar(0.6216099682706644 * t)
          .addScaledVector(this.x, Math.cos(e) * i)
          .addScaledVector(this.z, Math.sin(e) * i);
      }
      update(e) {
        let t = this.u,
          a = (0, tK.K)(e.time, e.calm);
        ((tK.j.time = e.time),
          (tK.j.light = tK.j.hit = 0),
          (tK.j.x = -1),
          t7.subVectors(e.camera.position, U));
        let i = t7.length();
        for (let t of (t7.divideScalar(i), [1, -1])) {
          (this.axis(a - 45 * 0.0082, t, t4),
            (tK.j.hit = Math.max(tK.j.hit, tR(0.9, 0.985, t4.dot(t7)))),
            t6.copy(U).addScaledVector(t4, 45).project(e.camera));
          let i = 0.5 * t6.x + 0.5,
            o =
              tR(-0.9, -0.2, t6.x) * tR(0.35, -0.1, t6.x) +
              tR(-2.4, -1, t6.x) * tR(-0.2, -0.9, t6.x);
          t6.z < 1 && o > tK.j.light && ((tK.j.light = o), (tK.j.x = i));
        }
        (this.light(e),
          this.read(e),
          (t.uTurn.value = a),
          (t.uTime.value = e.calm ? 30 : e.time),
          (t.uCalm.value = +!!e.calm),
          (t.uJitter.value = e.calm ? 0 : (61.8 * e.time) % 1),
          (t.uHit.value = e.calm ? 0 : tK.j.hit),
          (t.uStar.value = e.calm ? 0.45 + 0.4 * (0, tK.V)(e.time, 0.26) : (0, tK.V)(e.time, 0.07)),
          t.uEye.value.subVectors(e.camera.position, U),
          this.axis(a, 1, t4),
          this.magnet.quaternion.setFromUnitVectors(t8, t4));
      }
      light(e) {
        let { letters: t } = tK.j;
        (this.wide !== e.width || this.middles.length !== t.length) &&
          ((this.wide = e.width),
          (this.middles = t.map((t) => {
            let a = t.getBoundingClientRect();
            return (a.left + a.right) / 2 / e.width;
          })),
          (this.wrote = t.map(() => -1)));
        for (let a = 0; a < t.length; a++) {
          let i = Math.round(
            166 +
              89 *
                (e.calm || tK.j.light <= 0
                  ? 0
                  : tR(0.34, 0.02, Math.abs(tK.j.x - this.middles[a]))),
          );
          (i !== this.wrote[a] && (t[a].style.color = `rgb(${i} ${i} ${i})`), (this.wrote[a] = i));
        }
      }
      read(e) {
        let t = this.u.uRead.value;
        for (let a of (t.set(-9, -9, 0, 0), tK.j.small)) {
          let i = a.getBoundingClientRect();
          if (
            !(i.bottom < 0) &&
            !(i.top > e.height) &&
            i.width &&
            (t.set(
              (i.left + i.right) / 2 / e.width,
              1 - (i.top + i.bottom) / 2 / e.height,
              i.width / 2 / e.width,
              i.height / 2 / e.height,
            ),
            i.top > 0 && i.bottom < e.height)
          )
            break;
        }
      }
      draw(e, t, a) {
        let i = this.u,
          o = e.renderer,
          s = [0.24, 0.38, 0.47][this.quality],
          r = Math.max(2, Math.round(t.width * s)),
          l = Math.max(2, Math.round(t.height * s)),
          n = (2 * Math.tan((e.camera.fov * Math.PI) / 360)) / t.height;
        ((this.fog.width !== r || this.fog.height !== l) && this.fog.setSize(r, l),
          i.uPx.value.set(1 / r, 1 / l),
          (i.uShow.value = a),
          (i.uTall.value = n),
          (i.uPixel.value = n * i.uEye.value.length()),
          t9.extractRotation(e.camera.matrixWorld),
          i.uRay.value.multiplyMatrices(t9, e.camera.projectionMatrixInverse),
          this.quad.run(o, this.walk, this.fog),
          this.quad.run(o, this.spread, t),
          o.setRenderTarget(t),
          o.render(this.scene, e.camera));
      }
      dispose() {
        ([this.gas, this.fog, this.walk, this.spread].forEach((e) => e.dispose()),
          this.scene.traverse((e) => {
            e instanceof p.kE && (e.geometry.dispose(), e.material.dispose());
          }));
      }
    }
    let t4 = new p.cE(),
      t6 = new p.cE(),
      t7 = new p.cE(),
      t8 = new p.cE(0, 1, 0),
      t9 = new p.nd(),
      ae = `
vec3 lit(vec3 n, vec3 albedo, float shade, float fill){ float s = max(dot(n, vSun), 0.0), day = 0.5 + 0.5 * dot(vPlanet, -vSun);
  return albedo * (LIGHT * (s * 2.3 * shade + fill) + vec3(0.95, 0.42, 0.20) * max(dot(n, vPlanet) * 0.6 + 0.4, 0.0) * day * 0.16); }
`,
      at = `
uniform vec3 uEye, uSun; uniform float uPixel, uTime, uShow, uOrder, uTall; varying vec4 vTone; varying vec3 vSun, vPlanet; varying float vBlur, vSeed;
${tc}${tM}${tk}
float shadowAt(vec3 p){ vec3 o = p * ROUND, d = uSun * ROUND; float l = length(d); d /= l; float b = dot(o, d); if (b > 0.0) return 1.0; float h = sqrt(max(dot(o, o) - b * b, 0.0)); return smoothstep(1.0 - 0.012 * -b, 1.0 + 0.012 * -b, h); }
void put(vec3 p, float size, float show){
  vec4 at = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * at; float dist = length(p - uEye), px = size * 2.0 / (uPixel * dist);
  // Never smaller than about a pixel and a half: it gets fainter instead, so nothing sparkles.
  float real = max(px, 1.6); gl_PointSize = real + 1.0; vBlur = 1.0 / real; show *= min(1.0, px * px / 2.56);
  vec2 hid = ball(uEye, (p - uEye) / dist, uPixel); if (hid.y < dist && hid.x > 0.5) show = 0.0;
  vSun = normalize((modelViewMatrix * vec4(uSun, 0.0)).xyz); vPlanet = normalize((modelViewMatrix * vec4(-p, 0.0)).xyz); vTone.a = show;
  if (show < 0.004) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }
`,
      aa = `
uniform float uShow, uOrder; varying vec4 vTone; varying vec3 vSun, vPlanet; varying float vBlur, vSeed; ${tS}${ae}
void main(){ vec2 q = (gl_PointCoord * 2.0 - 1.0) * vec2(1.0, -1.0) * (1.0 + vBlur);
  // Lumps instead of perfect balls, each its own.
  float w = atan(q.y, q.x), s = vSeed * 40.0, lump = LUMP * (sin(w * 2.0 + s) * 0.55 + sin(w * 3.0 + s * 1.7) * 0.4 + sin(w * 5.0 + s * 2.9) * 0.22);
  float r = length(q) / (1.0 - 0.75 * LUMP + 0.5 * lump), a = clamp((1.0 - r) / (2.0 * vBlur) + 0.5, 0.0, 1.0);
  vec3 n = normalize(vec3(q / max(length(q), 1e-4) * min(r, 1.0), sqrt(max(1.0 - r * r, 0.0))) + LUMP * vec3(sin(q.x * 5.0 + s) + 0.6 * sin(q.y * 11.0 + s * 3.0), sin(q.y * 6.0 + s * 2.0) + 0.6 * sin(q.x * 12.0 + s), 0.0) * 0.55); gl_FragColor = vec4(lit(n, vTone.rgb, 1.0, FILL) * a, a) * vTone.a * uShow; }`,
      ai = `
attribute vec4 aHome; ${at}
void main(){
  vec3 h = hash33(position * 913.0); float r1 = length(position.xz), a1 = atan(position.z, position.x);
  float own = smoothstep(0.0, 1.0, clamp(uOrder * 1.7 - 0.7 * h.x, 0.0, 1.0)); own = own * own * (3.0 - 2.0 * own);
  float r = mix(aHome.x, r1, own), a = mix(a1 + aHome.y + uTime * 0.0006 * (h.y - 0.5) * 6.0, a1, own); vec4 g = ringAt(aHome.x);
  vec3 p = vec3(cos(a) * r, mix((h.z - 0.5) * 0.006, 0.0, own), sin(a) * r);
  vTone.rgb = mix(mix(vec3(0.90, 0.78, 0.62), vec3(0.74, 0.36, 0.19), g.g), vec3(1.0, 0.83, 0.62), own) * (0.05 + 0.95 * shadowAt(p));
  vSeed = h.z; put(p, mix(0.0018 * (0.5 + h.z), aHome.z * (0.9 + 0.2 * h.z), own), max(own, step(h.y, g.r * 1.7) * (1.0 - smoothstep(0.55, 1.05, length(p - uEye)))));
}`,
      ao = `
attribute vec4 aSpot; attribute vec4 aSpin; attribute float aSize; varying vec3 vNormalV, vOwn; ${at}
vec3 spin(vec3 v, vec3 k, float a){ return v * cos(a) + cross(k, v) * sin(a) + k * dot(k, v) * (1.0 - cos(a)); }
void main(){
  // Rocks fill a box that moves with the camera: one that leaves on one side comes back in on the other, too far away to notice.
  const vec3 box = vec3(0.34, 0.05, 0.34); float run = uTime * 0.0016; vec3 dir = normalize(cross(vec3(0.0, 1.0, 0.0), uEye));
  vec3 at = aSpot.xyz * box + dir * run * (0.6 + aSpot.w * 0.8), o = vec3(uEye.x, 0.0, uEye.z); at.xz = mod(at.xz - o.xz + box.xz * 0.5, box.xz) - box.xz * 0.5 + o.xz;
  at.y = (aSpot.y - 0.5) * 0.022 * (0.4 + aSpot.w); vec4 g = ringAt(length(at.xz)); float dist = length(at - uEye);
  float size = aSize * step(aSpot.w * 0.5, g.r * 1.6 + 0.02) * smoothstep(0.168, 0.12, length(at.xz - o.xz)) * smoothstep(0.004, 0.012, dist);
  vec3 k = normalize(aSpin.xyz - 0.5); float a = aSpin.w * 6.28 + uTime * (aSpin.w - 0.5) * 0.35; vec3 stretch = 0.75 + 0.5 * aSpin.zxy;
  vec3 p = at + spin(position * stretch, k, a) * size; vOwn = position * 3.0 + aSpot.xyz * 40.0; vNormalV = normalize(normalMatrix * spin(normal / stretch, k, a));
  vSun = normalize((modelViewMatrix * vec4(uSun, 0.0)).xyz); vPlanet = normalize((modelViewMatrix * vec4(-at, 0.0)).xyz); vBlur = 0.0; vSeed = 0.0;
  vTone = vec4(mix(vec3(0.92, 0.80, 0.65), vec3(0.70, 0.33, 0.17), clamp(g.g * 0.8 + aSpin.x * 0.5 - 0.2, 0.0, 1.0)) * (0.02 + 0.98 * shadowAt(at)), 1.0);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`,
      as = `
uniform float uShow; varying vec4 vTone; varying vec3 vSun, vPlanet, vNormalV, vOwn; ${tc}${tS}${ae}
void main(){ vec4 a = noised(vOwn * 2.2), b = noised(vOwn * 6.5); vec3 n = normalize(vNormalV - (a.yzw * 0.22 + b.yzw * 0.07)); float pit = 0.8 + 0.35 * a.x + 0.25 * b.x;
  gl_FragColor = vec4(lit(n, vTone.rgb * pit, 1.0, 0.004) * uShow, uShow); }`;
    class ar {
      group;
      parts;
      near;
      own;
      temple;
      built;
      constructor(e, t, a) {
        ((this.group = e), (this.parts = []), (this.built = 0), (this.own = t));
        let i = [84, 130, 200][a],
          o = [130, 300, 560][a],
          s = new Float32Array(i * o).map((e, t) => t),
          r = new p.ld();
        (r.setAttribute("position", new p.f5(new Float32Array(i * o * 3), 3)),
          r.setAttribute("aId", new p.f5(s, 1)),
          this.points(
            r,
            `
attribute float aId; uniform mat4 uArt; ${at}
void main(){
  float j = floor(aId / ${o.toFixed(1)}), i = aId - j * ${o.toFixed(1)}; vec3 h0 = hash33(vec3(j, 3.0, 8.0));
  float cell = ${((2.36 - 1.34) / i).toFixed(6)}, r0 = 1.340 + (j + 0.5) * cell, turn = cell / 1.85;
  // Closer orbits run faster, so neighbouring rows slide past each other.
  float drift = uTime * 0.0022 * (pow(1.9 / r0, 1.5) - 0.85) / turn + h0.x, mid = floor(atan(uEye.z, uEye.x) / turn - drift);
  float k = mid + i - ${(o / 2).toFixed(1)}; vec3 h = hash33(vec3(mod(k, floor(6.2831853 / turn)), j, 1.0)), h2 = hash33(vec3(mod(k, floor(6.2831853 / turn)), j, 7.0));
  float r = r0 + (h.x - 0.5) * cell * 1.6, a = (k + drift + (h.y - 0.5) * 1.6) * turn; vec4 g = ringAt(r);
  vec3 p = vec3(cos(a) * r, (h.z - 0.5) * 0.006, sin(a) * r); float dist = length(p - uEye);
  float size = cell * (0.075 + 0.10 * h2.x + 0.34 * pow(h2.x, 14.0)), show = step(h2.y, g.r * 1.7) * (1.0 - smoothstep(0.55, 1.05, dist)) * smoothstep(0.010, 0.03, dist);
  vec4 art = uArt * vec4(p, 1.0); vec2 at = art.xy / art.w * 0.5 + 0.5; vec2 e = (at - vec2(0.5, 0.46)) * vec2(1.45, 1.6);
  // They make room for the print, thinning out toward it.
  show *= 1.0 - smoothstep(0.0, 0.25, uOrder * smoothstep(1.35, 0.62, length(e)) * step(0.0, art.w) - h2.z * 0.7);
  vTone.rgb = mix(vec3(0.90, 0.78, 0.62), vec3(0.74, 0.36, 0.19), clamp(g.g + h2.z * 0.5 - 0.25, 0.0, 1.0)) * (0.55 + 0.6 * h2.x) * (0.03 + 0.97 * shadowAt(p));
  vSeed = h2.z; put(p, size, show);
}`,
            0.012,
            0.42,
            3,
          ));
        let l = new p.Pg(1, a ? 5 : 3),
          n = l.attributes.position,
          h = new p.cE();
        for (let e = 0; e < n.count; e++) {
          h.fromBufferAttribute(n, e);
          let t =
            1 +
            0.2 * Math.sin(2.7 * h.x + 1) * Math.cos(3.1 * h.y) +
            0.11 * Math.sin(5.3 * h.z + 4.1 * h.x) +
            0.05 * Math.sin(11 * h.y + 9 * h.z) -
            0.24 * Math.max(0, 0.6 * h.x + 0.7 * h.y + 0.3 * h.z - 0.62) -
            0.3 * Math.max(0, -(0.3 * h.x) + 0.2 * h.y - 0.9 * h.z - 0.7);
          (h.multiplyScalar(t), n.setXYZ(e, h.x, h.y, h.z));
        }
        l.computeVertexNormals();
        let u = new p.Kx(),
          c = [70, 190, 300][a],
          d = new Float32Array(4 * c),
          v = new Float32Array(4 * c),
          m = new Float32Array(c);
        ((u.index = l.index),
          u.setAttribute("position", l.attributes.position),
          u.setAttribute("normal", l.attributes.normal));
        let f = 91,
          g = () => ((f = (48271 * f) % 0x7fffffff) - 1) / 0x7ffffffe;
        for (let e = 0; e < c; e++) {
          for (let t = 0; t < 4; t++) ((d[4 * e + t] = g()), (v[4 * e + t] = g()));
          m[e] = 3e-4 + 0.0034 * g() ** 7 + 6e-4 * g();
        }
        (u.setAttribute("aSpot", new p.VZ(d, 4)),
          u.setAttribute("aSpin", new p.VZ(v, 4)),
          u.setAttribute("aSize", new p.VZ(m, 1)),
          (u.instanceCount = c),
          (this.near = new p.kE(
            u,
            new p.Zg({ vertexShader: ao, fragmentShader: as, uniforms: t }),
          )),
          (this.near.frustumCulled = !1),
          (this.near.renderOrder = 0),
          this.parts.push(this.near),
          e.add(this.near));
      }
      points(e, t, a, i, o) {
        let s = new p.sy(
          e,
          new p.Zg({
            vertexShader: t,
            fragmentShader: aa.replace("FILL", a.toFixed(4)).replaceAll("LUMP", i.toFixed(3)),
            uniforms: this.own,
            ...tw,
          }),
        );
        return (
          (s.frustumCulled = !1),
          (s.renderOrder = o),
          this.parts.push(s),
          this.group.add(s),
          s
        );
      }
      async load(e) {
        let t = new Image();
        ((t.src = "/voidy/worlds/temple.webp"), await t.decode());
        let a = e ? 150 : 104,
          i = Math.round(a / 1.6),
          o = document.createElement("canvas");
        ((o.width = a), (o.height = i));
        let s = o.getContext("2d", { willReadFrequently: !0 });
        ((s.imageSmoothingQuality = "high"), s.drawImage(t, 0, 0, a, i));
        let r = s.getImageData(0, 0, a, i).data,
          l = new p.zm(tU.fov, 1.6, 0.01, 10);
        (l.position.copy(tU.eye),
          l.lookAt(tU.look),
          l.updateMatrixWorld(),
          this.own.uArt.value.multiplyMatrices(l.projectionMatrix, l.matrixWorldInverse));
        let n = [],
          h = [],
          u = new p.cE();
        for (let e = 0; e < i; e++)
          for (let t = 0; t < a; t++) {
            let o = r[(e * a + t) * 4] / 255;
            if (o < 0.07) continue;
            u.set(((t + (e % 2 ? 0.75 : 0.25)) / a) * 2 - 1, 1 - ((e + 0.5) / i) * 2, 0.5)
              .unproject(l)
              .sub(l.position);
            let s = -l.position.y / u.y;
            if (s < 0) continue;
            let c = l.position.x + u.x * s,
              d = l.position.z + u.z * s,
              v = u.length() * s,
              m = (2 * Math.tan((tU.fov * Math.PI) / 360) * v) / i;
            n.push(c, 0, d);
            let f = Math.hypot(c, d) + (Math.random() - 0.5) * 0.3;
            h.push(
              Math.min(2.31, Math.max(1.36, f)),
              (Math.random() - 0.5) * 0.24,
              0.6 * m * Math.sqrt(o),
              o,
            );
          }
        let c = new p.ld();
        return (
          c.setAttribute("position", new p.f5(new Float32Array(n), 3)),
          c.setAttribute("aHome", new p.f5(new Float32Array(h), 4)),
          (this.temple = this.points(c, ai, 0.42, 0.08, 4)),
          this.temple.removeFromParent(),
          this.temple
        );
      }
      update(e, t, a) {
        (this.temple?.parent && (this.built = Math.min(1, this.built + 1 / 60)),
          (this.own.uOrder.value = e * this.built),
          (this.near.visible = t < 0.12 && a < 2.6),
          this.temple && (this.temple.visible = a < 3.2));
      }
      dispose() {
        for (let e of this.parts) (e.geometry.dispose(), e.material.dispose());
      }
    }
    var al = p;
    let an = new al.cE();
    function ah(e, t, a, i, o, s) {
      let r = (2 * Math.PI * o) / 4,
        l = Math.max(s - 2 * o, 0),
        n = Math.PI / 4;
      (an.copy(t), (an[i] = 0), an.normalize());
      let h = (0.5 * r) / (r + l),
        u = 1 - an.angleTo(e) / n;
      return 1 === Math.sign(an[a]) ? u * h : l / (r + l) + h + h * (1 - u);
    }
    class au extends al.kG {
      constructor(e = 1, t = 1, a = 1, i = 2, o = 0.1) {
        let s = 2 * i + 1;
        if (
          ((o = Math.min(e / 2, t / 2, a / 2, o)),
          super(1, 1, 1, s, s, s),
          (this.type = "RoundedBoxGeometry"),
          (this.parameters = { width: e, height: t, depth: a, segments: i, radius: o }),
          1 === s)
        )
          return;
        let r = this.toNonIndexed();
        ((this.index = null),
          (this.attributes.position = r.attributes.position),
          (this.attributes.normal = r.attributes.normal),
          (this.attributes.uv = r.attributes.uv));
        let l = new al.cE(),
          n = new al.cE(),
          h = new al.cE(e, t, a).divideScalar(2).subScalar(o),
          u = this.attributes.position.array,
          c = this.attributes.normal.array,
          d = this.attributes.uv.array,
          v = u.length / 6,
          m = new al.cE(),
          f = 0.5 / s;
        for (let i = 0, s = 0; i < u.length; i += 3, s += 2)
          switch (
            (l.fromArray(u, i),
            n.copy(l),
            (n.x -= Math.sign(n.x) * f),
            (n.y -= Math.sign(n.y) * f),
            (n.z -= Math.sign(n.z) * f),
            n.normalize(),
            (u[i + 0] = h.x * Math.sign(l.x) + n.x * o),
            (u[i + 1] = h.y * Math.sign(l.y) + n.y * o),
            (u[i + 2] = h.z * Math.sign(l.z) + n.z * o),
            (c[i + 0] = n.x),
            (c[i + 1] = n.y),
            (c[i + 2] = n.z),
            Math.floor(i / v))
          ) {
            case 0:
              (m.set(1, 0, 0),
                (d[s + 0] = ah(m, n, "z", "y", o, a)),
                (d[s + 1] = 1 - ah(m, n, "y", "z", o, t)));
              break;
            case 1:
              (m.set(-1, 0, 0),
                (d[s + 0] = 1 - ah(m, n, "z", "y", o, a)),
                (d[s + 1] = 1 - ah(m, n, "y", "z", o, t)));
              break;
            case 2:
              (m.set(0, 1, 0),
                (d[s + 0] = 1 - ah(m, n, "x", "z", o, e)),
                (d[s + 1] = ah(m, n, "z", "x", o, a)));
              break;
            case 3:
              (m.set(0, -1, 0),
                (d[s + 0] = 1 - ah(m, n, "x", "z", o, e)),
                (d[s + 1] = 1 - ah(m, n, "z", "x", o, a)));
              break;
            case 4:
              (m.set(0, 0, 1),
                (d[s + 0] = 1 - ah(m, n, "x", "y", o, e)),
                (d[s + 1] = 1 - ah(m, n, "y", "x", o, t)));
              break;
            case 5:
              (m.set(0, 0, -1),
                (d[s + 0] = ah(m, n, "x", "y", o, e)),
                (d[s + 1] = 1 - ah(m, n, "y", "x", o, t)));
          }
      }
      static fromJSON(e) {
        return new au(e.width, e.height, e.depth, e.segments, e.radius);
      }
    }
    function ac(e) {
      let t,
        a,
        i,
        o = -1,
        s = 0;
      for (let r = 0; r < e.length; ++r) {
        let l = e[r];
        if ((void 0 === t && (t = l.array.constructor), t !== l.array.constructor))
          return (
            console.error(
              "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.",
            ),
            null
          );
        if ((void 0 === a && (a = l.itemSize), a !== l.itemSize))
          return (
            console.error(
              "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.",
            ),
            null
          );
        if ((void 0 === i && (i = l.normalized), i !== l.normalized))
          return (
            console.error(
              "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.",
            ),
            null
          );
        if ((-1 === o && (o = l.gpuType), o !== l.gpuType))
          return (
            console.error(
              "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.",
            ),
            null
          );
        s += l.count * a;
      }
      let r = new t(s),
        l = new p.f5(r, a, i),
        n = 0;
      for (let t = 0; t < e.length; ++t) {
        let i = e[t];
        if (i.isInterleavedBufferAttribute) {
          let e = n / a;
          for (let t = 0, o = i.count; t < o; t++)
            for (let o = 0; o < a; o++) {
              let a = i.getComponent(t, o);
              l.setComponent(t + e, o, a);
            }
        } else r.set(i.array, n);
        n += i.count * a;
      }
      return (void 0 !== o && (l.gpuType = o), l);
    }
    let ad = 9.6 / 3,
      av = `
varying vec2 vUv; ${tc}
float crumple(vec2 p, float n, float seed){ p *= n; vec2 i = floor(p), f = fract(p); float h = 9.0, h2 = 9.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 o = vec2(float(x), float(y)); vec3 r = hash33(vec3(mod(i + o, n), seed)); vec2 d = f - o - r.xy; vec3 g = hash33(vec3(mod(i + o, n), seed + 5.0));
    float v = dot(d, d) * 0.55 + dot(d, g.xy - 0.5) * 1.5 + r.z * 0.35; if (v < h) { h2 = h; h = v; } else h2 = min(h2, v); }
  return h; }
float height(vec2 u){ vec2 w = vec2(sin(u.y * 6.2832 * 2.0) + 0.5 * sin(u.x * 6.2832 * 3.0 + 1.0), cos(u.x * 6.2832 * 2.0) + 0.5 * sin(u.y * 6.2832 * 5.0)) * 0.012; u += w;
  return crumple(u, 5.0, 1.0) * 0.30 + crumple(u + 0.31, 11.0, 2.0) * 0.17 + crumple(u + 0.7, 24.0, 3.0) * 0.085 + crumple(u, 53.0, 4.0) * 0.035; }
void main(){ float e = 1.0 / 1024.0, h = height(vUv); vec2 g = vec2(height(vUv + vec2(e, 0.0)) - h, height(vUv + vec2(0.0, e)) - h) / e; gl_FragColor = vec4(clamp(g * 0.085 + 0.5, 0.0, 1.0), clamp(h + 0.5, 0.0, 1.0), 1.0); }`,
      am = `
uniform sampler2D uFilm; uniform float uGlow; varying vec3 vHere; varying vec3 vHereN;
vec3 filmAt(vec2 uv, float lod){ vec3 c = textureLod(uFilm, clamp(uv, 0.02, 0.98), lod).rgb; return c * c * (0.3 + 0.7 * c); }
// Light the screen throws on things in front of it: a few points on the screen, each as bright as the film there.
vec3 filmOn(vec3 p, vec3 n){ vec3 s = vec3(0.0); for (int y = 0; y < 2; y++) for (int x = 0; x < 4; x++) { vec2 uv = vec2((float(x) + 0.5) / 4.0, (float(y) + 0.5) / 2.0); vec3 l = vec3((uv - 0.5) * vec2(9.6, 5.4), 0.0) - p; float d2 = dot(l, l) + 0.4, d = sqrt(d2); s += filmAt(uv, 7.0) * max(dot(n, l) / d, 0.0) * max(-l.z / d, 0.0) / d2; } return s * uGlow * ${(25.92 / 3.14159).toFixed(4)}; }
// The screen itself, mirrored in shiny things.
vec3 filmMirror(vec3 p, vec3 r, float rough){ if (r.z > -0.02 || p.z < 0.0) return vec3(0.0); float t = p.z / -r.z; vec2 uv = (p.xy + r.xy * t) / vec2(9.6, 5.4) + 0.5; float soft = 0.02 + rough * 0.25; vec2 e = smoothstep(vec2(-soft), vec2(soft), uv) * smoothstep(vec2(1.0 + soft), vec2(1.0 - soft), uv); return filmAt(uv, clamp(log2(1.0 + rough * t * 90.0), 0.0, 7.0)) * e.x * e.y * uGlow * 1.7; }
`,
      af = `
uniform samplerCube uAround;
vec3 aroundIn(vec3 n, vec3 v, vec3 diffuse, vec3 spec, float rough){
  float see = clamp(dot(n, v), 0.0, 1.0), wide = max(rough * rough, 0.002); vec3 far = textureLod(uAround, reflect(-v, n), clamp(log2(wide * 312.0), 0.0, 7.0)).rgb, all = 0.5 * (textureLod(uAround, n, 6.6).rgb + textureLod(uAround, n, 8.0).rgb);
  vec4 r = rough * vec4(-1.0, -0.0275, -0.572, 0.022) + vec4(1.0, 0.0425, 1.04, -0.04); float a = min(r.x * r.x, exp2(-9.28 * see)) * r.x + r.y; vec2 ab = vec2(-1.04, 1.04) * a + r.zw;
  return 1.35 * (diffuse * all + (spec * ab.x + ab.y) * far); }
`;
    function ap(e, t, a = {}, i = "") {
      let o = new p.aV(e);
      return (
        (o.customProgramCacheKey = () => "sat" + i),
        (o.onBeforeCompile = (e) => {
          (Object.assign(e.uniforms, t),
            (e.vertexShader = e.vertexShader
              .replace(
                "#include <common>",
                "#include <common>\nvarying vec3 vHere; varying vec3 vHereN;",
              )
              .replace(
                "#include <begin_vertex>",
                `#include <begin_vertex>
        #ifdef USE_INSTANCING
          vHere = (instanceMatrix * vec4(position, 1.0)).xyz; vHereN = mat3(instanceMatrix) * normal;
        #else
          vHere = position; vHereN = normal;
        #endif
        ${a.head?.includes("vCell") ? "vCell = aCell; vPanel = position.xy;" : ""}`,
              )),
            a.head?.includes("vCell") &&
              (e.vertexShader = e.vertexShader.replace(
                "#include <common>",
                "#include <common>\nattribute vec3 aCell; varying vec3 vCell; varying vec2 vPanel;",
              )),
            (e.fragmentShader = e.fragmentShader
              .replace(
                "#include <common>",
                `#include <common>
${tc}${am}${af}uniform mat3 uToWorld; ${a.head ?? ""}`,
              )
              .replace(
                "#include <color_fragment>",
                `#include <color_fragment>
${a.color ?? ""}`,
              )
              .replace(
                "#include <roughnessmap_fragment>",
                `#include <roughnessmap_fragment>
${a.rough ?? ""}`,
              )
              .replace(
                "#include <normal_fragment_maps>",
                `#include <normal_fragment_maps>
${a.normal ?? ""}`,
              )
              .replace(
                "#include <opaque_fragment>",
                `{ vec3 nw = inverseTransformDirection(normal, viewMatrix), vw = inverseTransformDirection(normalize(vViewPosition), viewMatrix);
          vec3 spec = mix(vec3(0.04), diffuseColor.rgb, metalnessFactor); outgoingLight += aroundIn(nw, vw, diffuseColor.rgb * (1.0 - metalnessFactor), spec, roughnessFactor); nw = nw * uToWorld; vw = vw * uToWorld; float f = pow(1.0 - max(dot(nw, vw), 0.0), 5.0); spec += (1.0 - spec) * f * (1.0 - roughnessFactor);
          outgoingLight += filmOn(vHere, nw) * diffuseColor.rgb * mix(1.0, 0.45, metalnessFactor) + filmMirror(vHere, reflect(-vw, nw), roughnessFactor) * spec; }
        ${a.emit ?? ""}
        #include <opaque_fragment>`,
              )));
        }),
        o
      );
    }
    class ag {
      parts = [];
      add(e, t = 0, a = 0, i = 0, o = 0, s = 0, r = 0) {
        let l = new p.nd().compose(
            new p.cE(t, a, i),
            new p.as().setFromEuler(new p.FS(o, s, r)),
            new p.cE(1, 1, 1),
          ),
          n = e.index ? e.toNonIndexed() : e;
        for (let e of (n.applyMatrix4(l), Object.keys(n.attributes)))
          "position" !== e && "normal" !== e && n.deleteAttribute(e);
        return (this.parts.push(n), this);
      }
      bar(e, t, a, i = 14) {
        let o = t.clone().sub(e),
          s = o.length(),
          r = new p.o1(a, a, s, i),
          l = new p.as().setFromUnitVectors(new p.cE(0, 1, 0), o.normalize());
        return (
          r.applyQuaternion(l),
          this.add(r, (e.x + t.x) / 2, (e.y + t.y) / 2, (e.z + t.z) / 2)
        );
      }
      tube(e, t, a = 48) {
        return this.add(new p.Dn(new p.$7(e), a, t, 8));
      }
      done() {
        return (function (e, t = !1) {
          let a = null !== e[0].index,
            i = new Set(Object.keys(e[0].attributes)),
            o = new Set(Object.keys(e[0].morphAttributes)),
            s = {},
            r = {},
            l = e[0].morphTargetsRelative,
            n = new p.ld();
          n.morphTargetsRelative = l;
          let h = 0;
          for (let u = 0; u < e.length; ++u) {
            let c = e[u],
              d = 0,
              v = 0;
            if (a !== (null !== c.index))
              return (
                console.error(
                  "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
                    u +
                    ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.",
                ),
                null
              );
            for (let e in c.attributes) {
              if (!i.has(e))
                return (
                  console.error(
                    "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
                      u +
                      '. All geometries must have compatible attributes; make sure "' +
                      e +
                      '" attribute exists among all geometries, or in none of them.',
                  ),
                  null
                );
              (void 0 === s[e] && (s[e] = []), s[e].push(c.attributes[e]), d++);
            }
            if (d !== i.size)
              return (
                console.error(
                  "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
                    u +
                    ". Make sure all geometries have the same number of attributes.",
                ),
                null
              );
            if (l !== c.morphTargetsRelative)
              return (
                console.error(
                  "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
                    u +
                    ". .morphTargetsRelative must be consistent throughout all geometries.",
                ),
                null
              );
            for (let t in c.morphAttributes) {
              if (!o.has(t))
                return (
                  console.error(
                    "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
                      u +
                      ".  .morphAttributes must be consistent throughout all geometries.",
                  ),
                  null
                );
              if (c.morphAttributes[t].length !== e[0].morphAttributes[t].length)
                return (
                  console.error(
                    "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
                      u +
                      '. All geometries must have the same number of morph targets for the "' +
                      t +
                      '" morph attribute.',
                  ),
                  null
                );
              (void 0 === r[t] && (r[t] = []), r[t].push(c.morphAttributes[t]), v++);
            }
            if (v !== o.size)
              return (
                console.error(
                  "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
                    u +
                    ". Make sure all geometries have the same number of morph attributes.",
                ),
                null
              );
            if (t) {
              let e;
              if (a) e = c.index.count;
              else {
                if (void 0 === c.attributes.position)
                  return (
                    console.error(
                      "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
                        u +
                        ". The geometry must have either an index or a position attribute",
                    ),
                    null
                  );
                e = c.attributes.position.count;
              }
              (n.addGroup(h, e, u), (h += e));
            }
          }
          if (a) {
            let t = 0,
              a = [];
            for (let i = 0; i < e.length; ++i) {
              let o = e[i].index;
              for (let e = 0; e < o.count; ++e) a.push(o.getX(e) + t);
              t += e[i].attributes.position.count;
            }
            n.setIndex(a);
          }
          for (let e in s) {
            let t = ac(s[e]);
            if (!t)
              return (
                console.error(
                  "THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " +
                    e +
                    " attribute.",
                ),
                null
              );
            n.setAttribute(e, t);
          }
          for (let e in r) {
            let t = r[e][0].length;
            if (0 !== t) {
              ((n.morphAttributes = n.morphAttributes || {}), (n.morphAttributes[e] = []));
              for (let a = 0; a < t; ++a) {
                let t = [];
                for (let i = 0; i < r[e].length; ++i) t.push(r[e][i][a]);
                let i = ac(t);
                if (!i)
                  return (
                    console.error(
                      "THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " +
                        e +
                        " morphAttribute.",
                    ),
                    null
                  );
                n.morphAttributes[e].push(i);
              }
            }
          }
          return n;
        })(this.parts);
      }
    }
    let aw = (e, t, a) => new p.cE(e, t, a);
    function* ax(e, t, a, i, o = 0, s = 34) {
      let r = Math.round(s * Math.max(0.4, e / 2.6)),
        l = Math.round(s * Math.max(0.4, t / 2.6)),
        n = Math.round(s * Math.max(0.4, a / 2.6)),
        h = new p.kG(e, t, a, r, l, n),
        u = h.attributes.position,
        c = new Int32Array((r + 1) * (l + 1) * (n + 1)).fill(-1),
        d = new Uint32Array(u.count),
        v = [];
      for (let i = 0; i < u.count; i++) {
        let o =
          Math.round((u.getX(i) / e + 0.5) * r) +
          (r + 1) *
            (Math.round((u.getY(i) / t + 0.5) * l) +
              (l + 1) * Math.round((u.getZ(i) / a + 0.5) * n));
        (c[o] < 0 && ((c[o] = v.length / 3), v.push(u.getX(i), u.getY(i), u.getZ(i))),
          (d[i] = c[o]));
      }
      let m = new p.ld();
      (m.setAttribute("position", new p.f5(new Float32Array(v), 3)),
        m.setIndex(Array.from(h.index.array, (e) => d[e])),
        yield);
      let f = m.attributes.position,
        g = new p.cE(),
        w = new p.cE(),
        x = new p.cE(e / 2, t / 2, a / 2),
        y = 0.055 * Math.min(e, t, a),
        b = x.clone().subScalar(y),
        M = b.clone().negate();
      for (let e = 0; e < f.count; e++) {
        if ((e % 2e3 == 1999 && (yield), g.fromBufferAttribute(f, e), o)) {
          let e = g.y - t / 2 + (g.z - a / 2) + o;
          e > 0 && ((g.y -= e / 2), (g.z -= e / 2));
        }
        w.copy(g).clamp(M, b);
        let s = g.sub(w);
        (s.lengthSq() > 1e-8 && s.normalize().multiplyScalar(y), g.add(w));
        let r = 1 - (g.x / x.x) ** 2,
          l = 1 - (g.y / x.y) ** 2,
          n = 1 - (g.z / x.z) ** 2,
          h = i * (0.35 + 0.65 * Math.sin(5.1 * g.x + 3.3 * g.y) * Math.cos(4.7 * g.y - 3.9 * g.z));
        ((g.x += Math.sign(g.x) * Math.max(0, l * n) * h * (Math.abs(g.x) > 0.96 * x.x)),
          (g.y += Math.sign(g.y) * Math.max(0, r * n) * h * (Math.abs(g.y) > 0.96 * x.y)),
          (g.z += Math.sign(g.z) * Math.max(0, r * l) * h * (Math.abs(g.z) > 0.96 * x.z)));
        let u = 0.32 * i;
        ((g.x += u * Math.sin(19 * g.y + 13 * g.z + Math.sin(7 * g.x))),
          (g.y += u * Math.sin(17 * g.x + 21 * g.z + 2)),
          (g.z += u * Math.sin(23 * g.x + 15 * g.y + 4)),
          f.setXYZ(e, g.x, g.y, g.z));
      }
      return (yield, m.computeVertexNormals(), yield, m);
    }
    let ay = (e, t, a, i, o = 28) =>
        new p.rj(
          [
            new p.wq(e - i, 0),
            new p.wq(t - i, a),
            new p.wq(t, a),
            new p.wq(e, 0),
            new p.wq(e - i, 0),
          ],
          o,
        ),
      ab = [0, 0.3],
      aM = [0.24, 0.6],
      ak = [0.5, 0.9],
      aS = (e, t, a, i) => {
        let o = Math.min(1, Math.max(0, (e - t) / (a - t))),
          s = tR(0, 1, o);
        return i || o < 0.9 ? s : s + 0.006 * Math.sin((o - 0.9) * 10 * Math.PI) * (1 - o) * 10;
      };
    class az {
      quality;
      scene;
      body;
      u;
      screen;
      frames;
      backs;
      lit;
      yoke;
      stack;
      rows;
      panels;
      open;
      filmTarget;
      foil;
      video;
      poster;
      lastTime;
      hasPoster;
      quad;
      blit;
      sun;
      fill;
      around;
      materials;
      constructor(e) {
        ((this.quality = e),
          (this.scene = new p.P6()),
          (this.body = new p.C9()),
          (this.lit = new p.VZ(new Float32Array(27), 3)),
          (this.yoke = new p.C9()),
          (this.stack = new p.t()),
          (this.rows = []),
          (this.panels = []),
          (this.open = -1),
          (this.filmTarget = new p.qL(1280, 720, {
            type: p.Zi,
            minFilter: p.Q4,
            magFilter: p.VV,
            generateMipmaps: !0,
            depthBuffer: !1,
            anisotropy: 4,
          })),
          (this.foil = new p.qL(1024, 1024, {
            type: p.Zi,
            wrapS: p.FP,
            wrapT: p.FP,
            minFilter: p.Q4,
            magFilter: p.VV,
            generateMipmaps: !0,
            depthBuffer: !1,
            anisotropy: 4,
          })),
          (this.lastTime = -1),
          (this.hasPoster = !1),
          (this.quad = new tn()),
          (this.blit = new p.Zg({
            vertexShader: y,
            fragmentShader:
              "uniform sampler2D t; varying vec2 vUv; void main(){ gl_FragColor = vec4(texture2D(t, vUv).rgb, 1.0); }",
            uniforms: { t: { value: null } },
            depthTest: !1,
            depthWrite: !1,
          })),
          (this.sun = new p.ya("#fff0dc", 9)),
          (this.fill = new p.ya("#e9eef5", 0.55)),
          (this.around = new g.P(256, { type: p.HN, minFilter: p.Q4, depthBuffer: !0 })),
          (this.materials = []),
          (this.cards = new p.C9()),
          (this.u = {
            uFilm: { value: this.filmTarget.texture },
            uFoil: { value: this.foil.texture },
            uGlow: { value: 0 },
            uToWorld: { value: null },
            uAround: { value: this.around.texture },
          }),
          (this.poster = new p.H5().load("/voidy/nous-promo.jpg", () => (this.hasPoster = !0))),
          (this.poster.generateMipmaps = !1),
          (this.poster.minFilter = p.VV),
          this.scene.add(this.body),
          this.body.scale.setScalar(0.2),
          (this.sun.castShadow = e > 0),
          this.sun.shadow.mapSize.setScalar(2 === e ? 2048 : 1024));
        let t = this.sun.shadow.camera;
        ((t.left = t.bottom = -1.5),
          (t.right = t.top = 1.5),
          (t.near = 0.5),
          (t.far = 8),
          (this.sun.shadow.bias = -6e-4),
          (this.sun.shadow.normalBias = 0.004),
          (this.sun.shadow.radius = 2),
          this.fill.position
            .copy(tW.toward)
            .addScaledVector(tW.right, -1.3)
            .addScaledVector(tW.up, 1.1),
          this.scene.add(this.sun, this.sun.target, this.fill));
      }
      mesh(e, t, a = this.body) {
        let i = new p.kE(e, t);
        return ((i.castShadow = i.receiveShadow = !0), a.add(i), this.materials.push(t), i);
      }
      *build() {
        let e = this.u,
          t = (e, t) => ({
            head: "uniform sampler2D uFoil;",
            normal: `{ vec3 a = abs(vHereN); vec2 q = a.x > a.y && a.x > a.z ? vHere.zy : a.y > a.z ? vHere.xz : vHere.xy; vec3 tx = a.x > a.y && a.x > a.z ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0), ty = a.y > a.x && a.y > a.z ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0);
          vec4 t = texture2D(uFoil, q * ${e.toFixed(3)} + ${t.length.toFixed(1)} * 0.37); vec2 g = (t.rg - 0.5) * 1.15; vec3 nn = normalize(uToWorld * normalize(normalize(vHereN) - tx * g.x - ty * g.y)); normal = normalize((viewMatrix * vec4(nn, 0.0)).xyz); }`,
            rough:
              "roughnessFactor = clamp(roughnessFactor + noised(vHere * 2.3).x * 0.10, 0.12, 1.0);",
            color: "diffuseColor.rgb *= 0.86 + 0.24 * noised(vHere * 1.7 + 3.0).x + 0.05;",
          }),
          a = ap(
            { color: new p.Es(0.93, 0.53, 0.17), metalness: 1, roughness: 0.27 },
            e,
            t(0.62, "gold"),
            "gold",
          ),
          i = ap(
            { color: new p.Es(0.78, 0.77, 0.75), metalness: 1, roughness: 0.22 },
            e,
            t(0.8, "silver"),
            "silver",
          ),
          o = ap(
            { color: new p.Es(0.7, 0.69, 0.67), metalness: 1, roughness: 0.38 },
            e,
            {
              rough:
                "{ float s = noised(vHere * vec3(3.0, 60.0, 3.0)).x * 0.5 + noised(vHere * vec3(70.0, 4.0, 9.0)).x * 0.5, d = noised(vHere * 6.0).x; roughnessFactor = clamp(roughnessFactor + s * 0.16 + d * 0.12, 0.08, 1.0); }",
              color: "diffuseColor.rgb *= 0.92 + 0.16 * noised(vHere * 9.0).x;",
            },
            "metal",
          ),
          s = ap(
            { color: new p.Es(0.018, 0.018, 0.02), metalness: 0.1, roughness: 0.5 },
            e,
            {},
            "black",
          ),
          r = ap(
            { color: new p.Es(0.6, 0.59, 0.57), metalness: 0, roughness: 0.62 },
            e,
            { color: "diffuseColor.rgb *= 0.94 + 0.10 * noised(vHere * 5.0).x;" },
            "white",
          ),
          l = ap(
            { color: new p.Es(0.8, 0.82, 0.85), metalness: 1, roughness: 0.07 },
            e,
            {
              head: "",
              color:
                "vec2 tile = vHere.zy * 11.0; vec2 tf = abs(fract(tile) - 0.5), tw = fwidth(tile); float gapT = max(smoothstep(0.5 - 0.02 - tw.x, 0.5 - 0.02, tf.x), smoothstep(0.5 - 0.02 - tw.y, 0.5 - 0.02, tf.y)); diffuseColor.rgb *= mix(1.0, 0.25, gapT);",
              normal:
                "{ vec3 j = hash33(vec3(floor(vHere.zy * 11.0), 2.0)) - 0.5; normal = normalize(normal + j * 0.022); }",
            },
            "mirror",
          ),
          n = new ag(),
          h = new ag(),
          u = new ag(),
          c = new ag(),
          d = new ag(),
          v = new ag();
        (yield,
          n.add(yield* ax(2.5, 2.25, 2, 0.03, 0.62, this.quality ? 46 : 26), 0, -4.625, 0.42),
          yield,
          n.add(yield* ax(0.62, 0.5, 0.3, 0.012, 0, 26), -0.72, -5.245, 1.54),
          n.add(yield* ax(0.42, 0.34, 0.26, 0.01, 0, 24), 0.86, -5.365, 1.52),
          h.add(yield* ax(0.5, 0.42, 0.36, 0.012, 0, 24), 0.78, -3.36, -0.18),
          h.add(yield* ax(0.36, 0.26, 0.5, 0.01, 0, 24), -0.86, -3.4, -0.1),
          yield);
        let m = (e, t, a, i, o, s = 0) => n.add(new au(e, t, 0.008, 2, 0.003), a, i, o, s);
        for (let e of [-1, 1]) {
          m(0.05, 1.47, 1.15 * e, -4.965, 1.442);
          for (let t = 0; t < 5; t++)
            u.add(
              new p.o1(0.022, 0.022, 0.014, 16),
              1.01 * e,
              -5.55 + 0.3 * t,
              1.42 + 0.035,
              Math.PI / 2,
            );
        }
        for (let e = 0; e < 7; e++)
          u.add(
            new p.o1(0.018, 0.018, 0.014, 14),
            -0.96 + 0.32 * e,
            -3.83,
            1.42 - 0.3,
            Math.PI / 4,
          );
        for (let e of (yield, [-1, 1]))
          for (let t of (v.add(new p.kG(0.03, 1.55, 1.42), 1.3 * e, -4.685, 0.36), [-1, 1]))
            (u.add(new au(0.05, 0.045, 1.5, 2, 0.01), 1.3 * e, -4.685 + 0.79 * t, 0.36),
              u.add(new au(0.05, 1.62, 0.045, 2, 0.01), 1.3 * e, -4.685, 0.36 + 0.73 * t));
        (yield, c.add(ay(0.33, 0.33, 0.4, 0.02, 48), 0.14, -4.985, 1.42 - 0.06, Math.PI / 2));
        for (let e = 0; e < 4; e++)
          c.add(new p.fa(0.3, 0.012, 8, 40), 0.14, -4.985, 1.44 + 0.07 * e);
        (u.add(new p.fa(0.345, 0.022, 14, 56), 0.14, -4.985, 1.755),
          u.add(ay(0.4, 0.4, 0.05, 0.075, 48), 0.14, -4.985, 1.44, Math.PI / 2));
        for (let e = 0; e < 16; e++) {
          let t = (e / 16) * Math.PI * 2;
          u.add(
            new p.o1(0.012, 0.012, 0.02, 6),
            0.14 + 0.372 * Math.cos(t),
            -4.985 + 0.372 * Math.sin(t),
            1.42 + 0.075,
            Math.PI / 2,
          );
        }
        (yield,
          v.add(
            new p.Gu(0.9, 32, 12, 0, 2 * Math.PI, 0, 0.33),
            0.14,
            -4.985,
            1.42 - 0.86,
            Math.PI / 2,
          ),
          u.add(new p.o1(0.36, 0.36, 0.022, 48), 0.64, -4.985, 2.04, 0, 0, Math.PI / 2 - 0.35),
          u.bar(aw(0.5, -4.985, 1.75), aw(0.58, -4.985, 1.42 + 0.42), 0.022),
          yield);
        let f = (e, t, a, i, o, s) => {
          let r;
          ((r = new p.nd().compose(aw(a, i, o), new p.as().setFromEuler(s), aw(1, 1, 1))),
            ((r, l) => {
              d.add(
                (function (e, t, a = 56) {
                  let i = [];
                  for (let a = 0; a <= 26; a++) i.push(new p.wq((e * a) / 26, t * (a / 26) ** 2));
                  i.push(
                    new p.wq(e + 0.012, t + 0.006),
                    new p.wq(e + 0.014, t - 0.012),
                    new p.wq(e + 0.002, t - 0.026),
                  );
                  for (let a = 25; a >= 0; a--)
                    i.push(new p.wq((e * a) / 26, t * (a / 26) ** 2 - 0.024));
                  return new p.rj(i, a);
                })(e, t),
                a,
                i,
                o,
                s.x,
                s.y,
                s.z,
              );
              let n = 0.4 * t + (e * e) / (4 * t) - 0.05;
              for (let a = 0; a < 3; a++) {
                let i = (a / 3) * Math.PI * 2 + 0.5;
                c.bar(
                  l(aw(Math.cos(i) * e * 0.78, 0.6 * t, Math.sin(i) * e * 0.78)),
                  l(aw(0.05 * Math.cos(i), n, 0.05 * Math.sin(i))),
                  0.011,
                  8,
                );
              }
              for (let a = 0; a < 10; a++) {
                let i = (a / 10) * Math.PI * 2,
                  o = [0.12, 0.35, 0.6, 0.8, 0.95].map((a) =>
                    l(aw(Math.cos(i) * e * a, t * a * a - 0.036, Math.sin(i) * e * a)),
                  );
                c.tube(o, 0.013, 16);
              }
              (u.add(new p.o1(0.075, 0.05, 0.12, 24), ...l(aw(0, n, 0)).toArray(), s.x, s.y, s.z),
                u.add(
                  new p.o1(0.11, 0.13, 0.1, 28),
                  ...l(aw(0, -0.07, 0)).toArray(),
                  s.x,
                  s.y,
                  s.z,
                ));
            })(d, (e) => e.applyMatrix4(r)));
        };
        for (let e of (f(0.78, 0.25, -2.35, -4.265, 0.97, new p.FS(0.75, 0, 0.42)),
        yield,
        u.bar(aw(-1.27, -4.725, 1.14), aw(-1.85, -4.785, 1.08), 0.04),
        u.bar(aw(-1.85, -4.785, 1.08), aw(-2.3, -4.385, 0.42 + 0.5), 0.036),
        u.add(new p.Gu(0.075, 24, 16), -1.85, -4.785, 1.08),
        u.add(new p.o1(0.09, 0.09, 0.05, 24), -1.3, -4.725, 1.14, 0, 0, Math.PI / 2),
        yield,
        f(0.4, 0.13, 1.82, -4.205, 1.02, new p.FS(0.95, 0, -0.5)),
        u.bar(aw(1.25, -4.425, 0.42 + 0.5), aw(1.78, -4.295, 0.97), 0.028),
        yield,
        [0, 1]))
          (c.add(
            ay(0.075, 0.13, 0.34, 0.01),
            0.62 + 0.32 * e,
            -3.62,
            0.7,
            0.35,
            0,
            -0.32 - 0.2 * e,
          ),
            u.add(
              new au(0.2, 0.12, 0.2, 3, 0.02),
              0.62 + 0.32 * e,
              -3.62,
              0.42 + 0.26,
              0.35,
              0,
              -0.32 - 0.2 * e,
            ));
        let g = [];
        for (let e = 0; e <= 90; e++)
          g.push(
            aw(
              -0.62 + 0.06 * Math.cos(0.42 * e),
              -4.605 + 0.06 * Math.sin(0.42 * e),
              1.48 + 0.0058 * e,
            ),
          );
        for (let e of (u.tube(g, 0.0075, 260),
        u.add(new p.o1(0.12, 0.12, 0.02, 36), -0.62, -4.605, 1.47, Math.PI / 2),
        d.add(new p.o1(0.014, 0.014, 0.52, 10), -0.62, -4.605, 1.73, Math.PI / 2),
        u.bar(aw(1.15, -5.605, 1.42 - 0.1), aw(1.62, -6.245, 1.42 + 0.42), 0.009, 8),
        u.add(new p.Gu(0.026, 14, 10), 1.62, -6.245, 1.42 + 0.42),
        yield,
        [-1, 1]))
          for (let t of [-1, 1])
            (u.add(new au(0.15, 0.12, 0.15, 3, 0.02), 1.15 * e, -5.8, 0.42 + 0.88 * t),
              c.add(
                ay(0.02, 0.062, 0.13, 0.006, 20),
                1.3 * e,
                -5.81,
                0.42 + 0.88 * t,
                0,
                0,
                (-e * Math.PI) / 2,
              ),
              c.add(ay(0.02, 0.062, 0.13, 0.006, 20), 1.15 * e, -5.84, 0.42 + 0.88 * t, Math.PI));
        (yield,
          u.add(ay(0.72, 0.72, 0.13, 0.03, 72), 0, -5.9, 0.42),
          u.add(new p.fa(0.72, 0.022, 10, 80), 0, -5.9, 0.42, Math.PI / 2));
        let w = [];
        for (let e = 0; e <= 16; e++)
          w.push(new p.wq(0.05 + 0.2 * Math.sqrt(e / 16), -((e / 16) * 0.42)));
        for (let e = 16; e >= 0; e--)
          w.push(new p.wq(0.042 + 0.2 * Math.sqrt(e / 16), -((e / 16) * 0.42)));
        (u.add(new p.rj(w, 40), 0, -5.85, 0.42), yield);
        let x = (...e) =>
          c.tube(
            e.map((e) => aw(e[0], e[1], e[2])),
            0.013,
            60,
          );
        (x(
          [-0.4, -5.245, 1.52],
          [-0.28, -5.325, 1.51],
          [-0.22, -5.485, 1.47],
          [0.2, -5.575, 1.47],
          [0.62, -5.465, 1.5],
        ),
          x(
            [-0.4, -5.285, 1.51],
            [-0.3, -5.385, 1.5],
            [-0.2, -5.535, 1.47],
            [0.22, -5.625, 1.47],
            [0.66, -5.525, 1.5],
          ),
          x([-0.6, -4.985, 1.52], [-0.56, -4.865, 1.48], [-0.6, -4.745, 1.47]),
          yield,
          u.add(new p.o1(0.17, 0.2, 0.2, 40), 0, -3.45, 0),
          c.add(new p.o1(0.13, 0.13, 0.16, 36), 0, -3.3, 0),
          yield,
          this.mesh(n.done(), a),
          yield,
          this.mesh(h.done(), i),
          this.mesh(u.done(), o),
          yield,
          this.mesh(c.done(), s),
          yield,
          this.mesh(d.done(), r),
          this.mesh(v.done(), l),
          yield);
        let y = new ag(),
          b = new ag();
        for (let e of [-1, 1])
          (y.bar(aw(0.06 * e, 0, 0), aw(1.12 * e, 0.43, 0), 0.032),
            b.add(new p.o1(0.045, 0.045, 0.14, 20), 1.12 * e, 0.45, 0, 0, 0, Math.PI / 2),
            b.add(new p.Gu(0.05, 20, 14), 0.07 * e, 0.02, 0));
        (y.bar(aw(-1.2, 0.43, 0), aw(1.2, 0.43, 0), 0.032),
          y.bar(aw(-0.55, 0.25, 0), aw(0.55, 0.25, 0), 0.02),
          b.add(new p.o1(0.06, 0.06, 0.34, 28), 0, 0, 0, 0, 0, Math.PI / 2),
          y.tube(
            [
              aw(0.03, 0.05, 0.04),
              aw(0.2, 0.15, 0.05),
              aw(0.5, 0.275, 0.045),
              aw(0.75, 0.39, 0.05),
              aw(0.8, 0.5, 0.02),
            ],
            0.012,
          ),
          yield,
          this.yoke.position.set(0, -3.2, 0),
          this.body.add(this.yoke),
          this.mesh(y.done(), s, this.yoke),
          this.mesh(b.done(), o, this.yoke),
          yield);
        let M = new ag();
        for (let e of (M.add(new au(ad - 0.022, 1.778, 0.034, 2, 0.008), 0, 0, -0.019), [-1, 1]))
          for (let t of (M.add(new au(ad - 0.022, 0.03, 0.05, 2, 0.008), 0, 0.876 * e, -0.02),
          M.add(new au(0.03, 1.778, 0.05, 2, 0.008), e * (ad / 2 - 0.011 - 0.013), 0, -0.02),
          [-1, 1]))
            (M.add(new p.o1(0.02, 0.02, 0.17, 14), (ad / 2) * e, 1.8 * t * 0.3, -0.03),
              M.add(
                new p.o1(0.02, 0.02, 0.17, 14),
                t * ad * 0.32,
                0.9 * e,
                -0.03,
                0,
                0,
                Math.PI / 2,
              ));
        for (let e of (yield, [-0.95, 0, 0.95]))
          M.add(new au(0.05, 1.8 - 0.12, 0.03, 2, 0.008), e, 0, -0.05);
        for (let e of [-0.5, 0.02, 0.5])
          M.add(new au(ad - 0.2, 0.018, 0.014, 1, 0.004), 0.02, e, -0.045);
        yield;
        let k = ap(
            { color: new p.Es(0.055, 0.055, 0.06), metalness: 0.55, roughness: 0.42 },
            e,
            {},
            "frame",
          ),
          S = ap(
            { color: new p.Es(0.008, 0.011, 0.024), metalness: 0, roughness: 0.16 },
            e,
            {
              head: "varying vec3 vCell; varying vec2 vPanel; float pxCell, fcGap, fcBus; vec2 cellId;",
              color: `{
            vec2 inner = vec2(${(ad - 0.075).toFixed(4)}, 1.7250), n = vec2(12.0, 7.0), s = inner / n, c = (vPanel + inner * 0.5) / s; cellId = floor(c) + vCell.xy * n; vec2 f = (fract(c) - 0.5) * s, px = fwidth(vPanel) * 0.75 + 1e-5; pxCell = max(px.x, px.y);
            vec2 e = s * 0.5 - 0.0062 - abs(f); float cut = (e.x + e.y - 0.021) * 0.7071, d = min(min(e.x, e.y), cut), area = clamp(d / pxCell + 0.5, 0.0, 1.0); vec2 off = step(inner * 0.5, abs(vPanel)); if (off.x + off.y > 0.0) area = 0.0;
            float b = abs(abs(f.y) - s.y * 0.27); b = min(b, abs(f.y)); fcBus = clamp((0.0022 - b) / pxCell + 0.5, 0.0, 1.0) * smoothstep(0.006, 0.0025, pxCell); fcGap = 1.0 - area;
            vec3 r = hash33(vec3(cellId, 3.0)); diffuseColor.rgb *= 0.75 + 0.6 * r.x; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.045, 0.043, 0.040), fcGap); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.34), fcBus * area); }`,
              rough: "roughnessFactor = mix(roughnessFactor, 0.55, fcGap);",
              normal:
                "{ vec3 j = hash33(vec3(cellId, 8.0)) - 0.5; normal = normalize(normal + j * 0.012); }",
              emit: `{ vec2 uv = (vCell.xy * vec2(${ad}, 1.8) + vPanel + vec2(${ad / 2}, ${0.9})) / vec2(9.6, 5.4); vec3 want = texture2D(uFilm, uv).rgb; want = mix(want / 12.92, pow((want + 0.055) / 1.055, vec3(2.4)), step(0.04045, want)) * 0.73;
            // The picture gets a film curve at the very end, so undo that here first: the promo keeps its own colours.
            want = vec3(dot(want, vec3(0.6430, 0.3112, 0.0458)), dot(want, vec3(0.0593, 0.9314, 0.0093)), dot(want, vec3(0.0060, 0.0639, 0.9301)));
            vec3 qa = 1.0 - 0.983729 * want, qb = 0.0245786 - 0.4329510 * want, qc = -0.000090537 - 0.238081 * want; vec3 v = (-qb + sqrt(max(qb * qb - 4.0 * qa * qc, 0.0))) / (2.0 * qa);
            v = vec3(dot(v, vec3(1.7647, -0.6757, -0.0890)), dot(v, vec3(-0.1470, 1.1602, -0.0132)), dot(v, vec3(-0.0363, -0.1624, 1.1987)));
            float each = 0.965 + 0.07 * hash12(cellId + 4.0); outgoingLight = outgoingLight * mix(1.0, 0.5, vCell.z) + max(v, 0.0) * each * vCell.z * (1.0 - fcGap * 0.48) * (1.0 - fcBus * 0.2); }`,
            },
            "cells",
          );
        yield;
        let z = ap(
            { color: new p.Es(0.52, 0.25, 0.055), metalness: 0.75, roughness: 0.36 },
            e,
            {
              head: "uniform sampler2D uFoil; varying vec3 vCell; varying vec2 vPanel;",
              color:
                "{ vec2 q = abs(fract(vPanel * vec2(1.05, 1.67) + 0.5) - 0.5), w = fwidth(vPanel); float seam = max(smoothstep(0.012 + w.x, 0.012, q.x), smoothstep(0.018 + w.y, 0.018, q.y)); diffuseColor.rgb *= (0.8 + 0.35 * noised(vec3(vPanel * 3.0, vCell.x)).x) * mix(1.0, 0.45, seam); }",
              normal:
                "{ vec2 k = texture2D(uFoil, vPanel * 0.42 + vCell.xy * 0.31).rg - 0.5; normal = normalize(normal + (viewMatrix * vec4(uToWorld * vec3(k * 0.32, 0.0), 0.0)).xyz); }",
            },
            "amber",
          ),
          A = new p.CQ(ad - 0.1, 1.7).rotateY(Math.PI).translate(0, 0, -0.0375);
        A.setAttribute("aCell", this.lit);
        let T = new p.CQ(ad - 0.022, 1.778);
        for (let e of (T.setAttribute("aCell", this.lit),
        this.lit.setUsage(p.DT),
        (this.screen = new p.YJ(T, S, 9)),
        (this.frames = new p.YJ(M.done(), k, 9)),
        (this.backs = new p.YJ(A, z, 9)),
        this.materials.push(S, k, z),
        [this.screen, this.frames, this.backs]))
          (e.instanceMatrix.setUsage(p.DT),
            (e.frustumCulled = !1),
            (e.receiveShadow = !0),
            this.body.add(e));
        ((this.frames.castShadow = !0),
          this.stack.position.set(0, 0.5, 0),
          this.yoke.add(this.stack));
        let q = this.stack;
        for (let e = 0; e < 3; e++) {
          let t = new p.t(),
            a = new p.t();
          (t.position.set(0, 0.9 * !!e, 0),
            a.position.set(0, 0.9, 0),
            q.add(t),
            t.add(a),
            this.rows.push(t));
          let i = new p.t(),
            o = new p.t(),
            s = new p.t(),
            r = new p.t();
          ((i.position.x = -ad / 2),
            (o.position.x = -ad / 2),
            (s.position.x = ad / 2),
            (r.position.x = ad / 2),
            i.add(o),
            s.add(r),
            a.add(i, s),
            this.panels.push(o, a, r),
            (q = a));
        }
        for (let e = 0; e < 9; e++) this.lit.setXYZ(e, e % 3, Math.floor(e / 3), 0);
      }
      prepare(e, t, a, i) {
        ((e.shadowMap.enabled = this.quality > 0),
          (e.shadowMap.type = p.i8),
          this.card(
            tW.toward.clone().addScaledVector(tW.right, -1.1).addScaledVector(tW.up, 0.9),
            26,
            [1.9, 1.8, 1.7],
          ),
          this.card(
            tW.toward.clone().addScaledVector(tW.right, 1.6).addScaledVector(tW.up, -0.2),
            18,
            [1.1, 0.62, 0.36],
          ));
        let o = t.build(e, this.cards),
          s = new p.Zg({ vertexShader: y, fragmentShader: av, depthTest: !1, depthWrite: !1 });
        t.paint(e, this.foil, s, { cut: 2, mips: !0 });
        let r = new p.pg(1, 5e3, this.around);
        (r.position.copy(tW.at),
          (r.coordinateSystem = e.coordinateSystem),
          r.updateCoordinateSystem(),
          r.updateMatrixWorld());
        for (let e = 0; e < 6; e++)
          t.add((t) => {
            if (
              (a.add(this.cards),
              (this.around.texture.generateMipmaps = 5 === e),
              t.setRenderTarget(this.around, e),
              t.setClearColor(0, 1),
              t.clear(),
              t.render(a, r.children[e]),
              a.remove(this.cards),
              !(e < 5))
            )
              for (let e of this.cards.children) (e.geometry.dispose(), e.material.dispose());
          }, o);
        t.slowly(() => this.build());
        let l = [],
          n = [];
        (t.slowly(
          function* () {
            for (let a of (this.scene.traverse((e) => void (e instanceof p.kE && n.push(e))), n))
              (l.push(t.build(e, a, void 0, this.scene)), yield);
          }.bind(this),
        ),
          t.add(
            () => {},
            () => l.every((e) => e()),
          ),
          t.slowly(
            function* () {
              let t = new p.qL(16, 16, { type: p.HN }),
                a = new p.zm(40, 1, 0.02, 2e4);
              for (let i of (a.position.copy(tW.at).addScaledVector(tW.toward, 3),
              a.lookAt(tW.at),
              a.updateMatrixWorld(),
              this.place(0.5, 1, !0, 0),
              this.unfold(0.5, !0),
              n)) {
                for (let e of n) e.visible = e === i;
                (this.paint(e, a, t), yield);
              }
              for (let e of n) e.visible = !0;
              (this.show(e), (this.open = -1), t.dispose(), i());
            }.bind(this),
          ));
      }
      cards;
      card(e, t, a) {
        let i = new p.kE(
          new p.Gu(t, 24, 16),
          new p.Zg({
            fragmentShader: "uniform vec3 light; void main(){ gl_FragColor = vec4(light, 1.0); }",
            uniforms: { light: { value: new p.cE(...a) } },
          }),
        );
        (i.position.copy(tW.at).addScaledVector(e.normalize(), 60), this.cards.add(i));
      }
      update(e, t, a) {
        this.place(t, a, e.calm, e.time);
      }
      place(e, t, a, i) {
        let o = +!a,
          s = 1 - e;
        (this.body.position
          .copy(tW.at)
          .addScaledVector(tW.right, s * s * 5.4 + 0.8 * s)
          .addScaledVector(tW.up, 1.5 * s + o * Math.sin(0.31 * i) * 0.006)
          .addScaledVector(tW.toward, -(7 * s)),
          this.body.quaternion
            .copy(tW.turn)
            .multiply(
              aA.setFromEuler(
                aT.set(
                  0.5 * s + o * Math.sin(0.23 * i) * 0.006,
                  -(1.5 * s) + o * Math.sin(0.17 * i + 1) * 0.009,
                  -0.5 * s + o * Math.sin(0.13 * i) * 0.004,
                ),
              ),
            ),
          this.body.updateMatrixWorld(),
          (this.u.uToWorld.value ??= new p.hm()).setFromMatrix4(
            aq.makeRotationFromQuaternion(this.body.quaternion),
          ),
          this.sun.position.copy(td).multiplyScalar(4).add(this.body.position),
          this.sun.target.position.copy(this.body.position),
          this.sun.target.updateMatrixWorld(),
          t !== this.open && ((this.open = t), this.unfold(t, a)));
        let r = 0;
        for (let e = 0; e < 9; e++) r += this.lit.getZ(e);
        this.u.uGlow.value = r / 9;
      }
      unfold(e, t) {
        this.yoke.rotation.x = (1 - aS(e, ...ab, t)) * 2.9;
        let [a, i] = aM,
          o = (i - a) / 2.4;
        for (let i = 0; i < 3; i++) {
          let s =
            0 === i
              ? aS(e, a - 0.05, a + o, t)
              : aS(e, a + (i - 1) * o * 1.1 + 0.03, a + (i - 1) * o * 1.1 + 1.3 * o, t);
          ((this.rows[i].rotation.x = (1 - s) * (0 === i ? 0 : i % 2 ? -Math.PI : Math.PI) * 0.985),
            (this.rows[i].position.z = (1 - s) * (i ? (i % 2 ? -0.02 : 0.02) : 0)));
          let [r, l] = ak,
            n = (l - r) * 0.62,
            h = aS(e, r + 0.055 * i, r + 0.055 * i + n, t),
            u = aS(e, r + 0.05 + 0.055 * i, r + 0.05 + 0.055 * i + n, t),
            c = this.panels[3 * i].parent,
            d = this.panels[3 * i + 2].parent;
          ((c.rotation.y = (1 - h) * Math.PI * 0.985),
            (d.rotation.y = -((1 - u) * Math.PI * 0.975)),
            (c.position.z = -(0.06 * (1 - h))),
            (d.position.z = -(0.13 * (1 - u))),
            [
              tR(r + 0.055 * i + 0.9 * n, r + 0.055 * i + 1.25 * n, e),
              tR(a + i * o + 0.1, a + i * o + 0.22, e),
              tR(r + 0.05 + 0.055 * i + 0.9 * n, r + 0.05 + 0.055 * i + 1.25 * n, e),
            ].forEach((t, a) => this.lit.setZ(3 * i + a, e >= 1 ? 1 : t)));
        }
        ((this.lit.needsUpdate = !0), this.yoke.updateMatrixWorld(!0));
        let s = aq.copy(this.body.matrixWorld).invert();
        for (let e of (this.panels.forEach((e, t) => {
          let a = aF.multiplyMatrices(s, e.matrixWorld);
          (this.screen.setMatrixAt(t, a),
            this.frames.setMatrixAt(t, a),
            this.backs.setMatrixAt(t, a));
        }),
        [this.screen, this.frames, this.backs]))
          e.instanceMatrix.needsUpdate = !0;
      }
      show(e) {
        let t = tu.w.video;
        if (t && t.readyState >= 2 && t.currentTime > 0) {
          if (((this.video ??= new p.TS(t)), t.currentTime === this.lastTime)) return;
          ((this.lastTime = t.currentTime), (this.blit.uniforms.t.value = this.video));
        } else {
          if (!this.hasPoster || -2 === this.lastTime) return;
          ((this.lastTime = -2), (this.blit.uniforms.t.value = this.poster));
        }
        this.quad.run(e, this.blit, this.filmTarget);
      }
      draw(e, t) {
        (this.show(e.renderer), this.paint(e.renderer, e.camera, t));
      }
      paint(e, t, a) {
        (e.setRenderTarget(a), e.clearDepth(), e.render(this.scene, t));
      }
      dispose() {
        (this.scene.traverse((e) => {
          e instanceof p.kE && e.geometry.dispose();
        }),
          this.materials.forEach((e) => e.dispose()),
          [this.filmTarget, this.foil, this.around, this.poster, this.video, this.blit].forEach(
            (e) => e?.dispose(),
          ),
          this.sun.dispose());
      }
    }
    let aA = new p.as(),
      aT = new p.FS(),
      aq = new p.nd(),
      aF = new p.nd();
    var aE = e.i(563675);
    class aC {
      scene = new p.P6();
      planet = new tF();
      rocks;
      satellite;
      pulsar;
      baker = new th();
      beginning;
      begun = !1;
      tiny = new p.qL(16, 16, { type: p.HN });
      open = -1;
      ready = { nous: !1, satellite: !1, star: !1 };
      up = 0;
      *begin(e, t) {
        let a = this.baker;
        (yield,
          this.scene.add(this.planet.group),
          (this.rocks = new ar(this.planet.group, this.planet.u, t)),
          yield);
        let i = a.build(e, this.scene);
        (yield, this.planet.bake(e, a, t), yield);
        let o = new p.zm(40, 1, 0.02, 2e4),
          { tiny: s } = this;
        a.add(() => {
          (o.position.copy(tW.at),
            o.lookAt(P),
            o.updateMatrixWorld(),
            this.planet.look(tW.at, 0.003));
        }, i);
        let r = (e) => (t) => {
          let a = this.planet.group.children;
          for (let t of a) t.visible = t === e;
          for (let e of (t.setRenderTarget(s), t.render(this.scene, o), a)) e.visible = !0;
        };
        for (let e of [...this.planet.group.children]) a.add(r(e));
        (a.add(() => void (this.ready.nous = !0)),
          (this.satellite = new az(t)),
          this.satellite.prepare(e, a, this.scene, () => (this.ready.satellite = !0)),
          yield,
          (this.pulsar = new t5(t)),
          this.pulsar.bake(e, a, s, () => (this.ready.star = !0)),
          this.rocks
            .load(t)
            .then((t) =>
              a.add(
                (e) => {
                  (this.planet.group.add(t), r(t)(e));
                },
                a.build(e, t),
              ),
            )
            .catch(() => {}));
      }
      update(e) {
        (0, aE.w)(e);
        let t = e.near("nous"),
          a = Math.min(1, Math.max(0, (e.at("nous") - 0.585) / 0.105));
        (!t || this.open < 0
          ? (this.open = a)
          : (this.open += Math.max(-(0.5 * e.dt), Math.min(0.3 * e.dt, a - this.open))),
          (0, tu.M)(t * tR(0.55, 0.62, e.at("nous")), t > 0 || e.at("hole") > 0.5, e.dt));
      }
      draw(e, t) {
        let a,
          i = e.near("nous"),
          o = e.near("motion");
        if (
          (this.begun ||
            ((this.beginning ??= this.begin(e.renderer, e.quality)),
            (this.begun = !!this.beginning.next().done)),
          this.baker.done || this.baker.step(e.renderer, i || o ? 4 : 1),
          !i && !o)
        ) {
          this.up = 1;
          return;
        }
        if ((i && !this.ready.nous) || (o && !this.ready.star)) {
          this.up = 0;
          return;
        }
        if (
          ((this.up = Math.min(1, this.up + e.dt / 0.8)),
          o &&
            this.pulsar &&
            (this.pulsar.update(e), this.pulsar.draw(e, t, tR(0, 0.15, o) * this.up)),
          !i)
        )
          return;
        let s = (2 * Math.tan((e.camera.fov * Math.PI) / 360)) / t.height;
        this.planet.update(e, s, tR(0, 0.08, i) * this.up);
        let r = this.planet.u.uEye.value,
          l = Math.abs(r.y);
        ((this.planet.u.uNearBy.value = tR(0.5, 0.15, l)),
          this.rocks?.update(
            tR(0.2, 0.32, (a = e.at("nous"))) * (1 - tR(0.4, 0.47, a)),
            l,
            r.length(),
          ),
          e.renderer.setRenderTarget(t),
          e.renderer.render(this.scene, e.camera));
        let n = tR(0.5, 0.645, e.at("nous"));
        n > 0 &&
          this.satellite &&
          this.ready.satellite &&
          (this.satellite.update(e, n, this.open), this.satellite.draw(e, t));
      }
      dispose() {
        (this.baker.dispose(),
          this.tiny.dispose(),
          this.planet.dispose(),
          this.rocks?.dispose(),
          this.satellite?.dispose(),
          this.pulsar?.dispose());
      }
    }
    e.s(
      [
        "start",
        0,
        function (e, t, a, i) {
          let o;
          try {
            (o = new k({
              canvas: e,
              root: t,
              layers: [new O(), new aC(), new tr(), new eD()],
              poses: { ...Q, ...tQ, ...to, ...eA },
              onReady: a,
            }))
              .start()
              .catch(i);
          } catch (e) {
            i(e);
          }
          return () => o?.dispose();
        },
      ],
      636682,
    );
  },
]);
