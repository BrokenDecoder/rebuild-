(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  853660,
  (t) => {
    "use strict";
    let e;
    var n = t.i(271645);
    let r = ["top", "right", "bottom", "left"],
      a = Math.min,
      o = Math.max,
      i = Math.round,
      s = Math.floor,
      l = (t) => ({ x: t, y: t }),
      d = { left: "right", right: "left", bottom: "top", top: "bottom" };
    function u(t, e) {
      return "function" == typeof t ? t(e) : t;
    }
    function c(t) {
      return t.split("-")[0];
    }
    function f(t) {
      return t.split("-")[1];
    }
    function p(t) {
      return "x" === t ? "y" : "x";
    }
    function m(t) {
      return "y" === t ? "height" : "width";
    }
    function h(t) {
      let e = t[0];
      return "t" === e || "b" === e ? "y" : "x";
    }
    function g(t) {
      return t.includes("start") ? t.replace("start", "end") : t.replace("end", "start");
    }
    let y = ["left", "right"],
      v = ["right", "left"],
      b = ["top", "bottom"],
      x = ["bottom", "top"];
    function w(t) {
      let e = c(t);
      return d[e] + t.slice(e.length);
    }
    function E(t) {
      var e, n, r, a;
      return "number" != typeof t
        ? {
            top: null != (e = t.top) ? e : 0,
            right: null != (n = t.right) ? n : 0,
            bottom: null != (r = t.bottom) ? r : 0,
            left: null != (a = t.left) ? a : 0,
          }
        : { top: t, right: t, bottom: t, left: t };
    }
    function T(t) {
      let { x: e, y: n, width: r, height: a } = t;
      return { width: r, height: a, top: n, left: e, right: e + r, bottom: n + a, x: e, y: n };
    }
    function C(t, e, n) {
      let r,
        { reference: a, floating: o } = t,
        i = h(e),
        s = p(h(e)),
        l = m(s),
        d = c(e),
        u = a.x + a.width / 2 - o.width / 2,
        g = a.y + a.height / 2 - o.height / 2,
        y = a[l] / 2 - o[l] / 2;
      switch (d) {
        case "top":
          r = { x: u, y: a.y - o.height };
          break;
        case "bottom":
          r = { x: u, y: a.y + a.height };
          break;
        case "right":
          r = { x: a.x + a.width, y: g };
          break;
        case "left":
          r = { x: a.x - o.width, y: g };
          break;
        default:
          r = { x: a.x, y: a.y };
      }
      let v = f(e);
      return (v && (r[s] += y * ("end" === v ? 1 : -1) * (n && "y" === i ? -1 : 1)), r);
    }
    async function k(t, e) {
      var n;
      void 0 === e && (e = {});
      let { x: r, y: a, platform: o, rects: i, elements: s, strategy: l } = t,
        {
          boundary: d = "clippingAncestors",
          rootBoundary: c = "viewport",
          elementContext: f = "floating",
          altBoundary: p = !1,
          padding: m = 0,
        } = u(e, t),
        h = E(m),
        g = s[p ? ("floating" === f ? "reference" : "floating") : f],
        y = T(
          await o.getClippingRect({
            element:
              null == (n = await (null == o.isElement ? void 0 : o.isElement(g))) || n
                ? g
                : g.contextElement ||
                  (await (null == o.getDocumentElement
                    ? void 0
                    : o.getDocumentElement(s.floating))),
            boundary: d,
            rootBoundary: c,
            strategy: l,
          }),
        ),
        v =
          "floating" === f
            ? { x: r, y: a, width: i.floating.width, height: i.floating.height }
            : i.reference,
        b = await (null == o.getOffsetParent ? void 0 : o.getOffsetParent(s.floating)),
        x = ((await (null == o.isElement ? void 0 : o.isElement(b))) &&
          (await (null == o.getScale ? void 0 : o.getScale(b)))) || { x: 1, y: 1 },
        w = T(
          o.convertOffsetParentRelativeRectToViewportRelativeRect
            ? await o.convertOffsetParentRelativeRectToViewportRelativeRect({
                elements: s,
                rect: v,
                offsetParent: b,
                strategy: l,
              })
            : v,
        );
      return {
        top: (y.top - w.top + h.top) / x.y,
        bottom: (w.bottom - y.bottom + h.bottom) / x.y,
        left: (y.left - w.left + h.left) / x.x,
        right: (w.right - y.right + h.right) / x.x,
      };
    }
    let R = async (t, e, n) => {
      let {
          placement: r = "bottom",
          strategy: a = "absolute",
          middleware: o = [],
          platform: i,
        } = n,
        s = i.detectOverflow ? i : { ...i, detectOverflow: k },
        l = await (null == i.isRTL ? void 0 : i.isRTL(e)),
        d = await i.getElementRects({ reference: t, floating: e, strategy: a }),
        { x: u, y: c } = C(d, r, l),
        f = r,
        p = 0,
        m = {};
      for (let n = 0; n < o.length; n++) {
        let h = o[n];
        if (!h) continue;
        let { name: g, fn: y } = h,
          {
            x: v,
            y: b,
            data: x,
            reset: w,
          } = await y({
            x: u,
            y: c,
            initialPlacement: r,
            placement: f,
            strategy: a,
            middlewareData: m,
            rects: d,
            platform: s,
            elements: { reference: t, floating: e },
          });
        ((u = null != v ? v : u),
          (c = null != b ? b : c),
          (m[g] = { ...m[g], ...x }),
          w &&
            p < 50 &&
            (p++,
            "object" == typeof w &&
              (w.placement && (f = w.placement),
              w.rects &&
                (d =
                  !0 === w.rects
                    ? await i.getElementRects({ reference: t, floating: e, strategy: a })
                    : w.rects),
              ({ x: u, y: c } = C(d, f, l))),
            (n = -1)));
      }
      return { x: u, y: c, placement: f, strategy: a, middlewareData: m };
    };
    function P(t, e) {
      return {
        top: t.top - e.height,
        right: t.right - e.width,
        bottom: t.bottom - e.height,
        left: t.left - e.width,
      };
    }
    function S(t) {
      return r.some((e) => t[e] >= 0);
    }
    let A = new Set(["left", "top"]);
    async function j(t, e) {
      let { placement: n, platform: r, elements: a } = t,
        o = await (null == r.isRTL ? void 0 : r.isRTL(a.floating)),
        i = c(n),
        s = f(n),
        l = "y" === h(n),
        d = A.has(i) ? -1 : 1,
        p = o && l ? -1 : 1,
        m = u(e, t),
        {
          mainAxis: g,
          crossAxis: y,
          alignmentAxis: v,
        } = "number" == typeof m
          ? { mainAxis: m, crossAxis: 0, alignmentAxis: null }
          : {
              mainAxis: m.mainAxis || 0,
              crossAxis: m.crossAxis || 0,
              alignmentAxis: m.alignmentAxis,
            };
      return (
        s && "number" == typeof v && (y = "end" === s ? -1 * v : v),
        l ? { x: y * p, y: g * d } : { x: g * d, y: y * p }
      );
    }
    function L() {
      return "u" > typeof window;
    }
    function M(t) {
      return N(t) ? (t.nodeName || "").toLowerCase() : "#document";
    }
    function O(t) {
      var e;
      return (null == t || null == (e = t.ownerDocument) ? void 0 : e.defaultView) || window;
    }
    function D(t) {
      var e;
      return null == (e = (N(t) ? t.ownerDocument : t.document) || window.document)
        ? void 0
        : e.documentElement;
    }
    function N(t) {
      return !!L() && (t instanceof Node || t instanceof O(t).Node);
    }
    function B(t) {
      return !!L() && (t instanceof Element || t instanceof O(t).Element);
    }
    function z(t) {
      return !!L() && (t instanceof HTMLElement || t instanceof O(t).HTMLElement);
    }
    function H(t) {
      return (
        !(!L() || "u" < typeof ShadowRoot) &&
        (t instanceof ShadowRoot || t instanceof O(t).ShadowRoot)
      );
    }
    function $(t) {
      let { overflow: e, overflowX: n, overflowY: r, display: a } = U(t);
      return (
        /auto|scroll|overlay|hidden|clip/.test(e + r + n) && "inline" !== a && "contents" !== a
      );
    }
    function F(t) {
      try {
        if (t.matches(":popover-open")) return !0;
      } catch (t) {}
      try {
        return t.matches(":modal");
      } catch (t) {
        return !1;
      }
    }
    let I = /transform|translate|scale|rotate|perspective|filter/,
      V = /paint|layout|strict|content/,
      Y = (t) => !!t && "none" !== t;
    function W(t) {
      let e = B(t) ? U(t) : t;
      return (
        Y(e.transform) ||
        Y(e.translate) ||
        Y(e.scale) ||
        Y(e.rotate) ||
        Y(e.perspective) ||
        (!_() && (Y(e.backdropFilter) || Y(e.filter))) ||
        I.test(e.willChange || "") ||
        V.test(e.contain || "")
      );
    }
    function _() {
      return (
        null == e &&
          (e = "u" > typeof CSS && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")),
        e
      );
    }
    function X(t) {
      return /^(html|body|#document)$/.test(M(t));
    }
    function U(t) {
      return O(t).getComputedStyle(t);
    }
    function K(t) {
      return B(t)
        ? { scrollLeft: t.scrollLeft, scrollTop: t.scrollTop }
        : { scrollLeft: t.scrollX, scrollTop: t.scrollY };
    }
    function q(t) {
      if ("html" === M(t)) return t;
      let e = t.assignedSlot || t.parentNode || (H(t) && t.host) || D(t);
      return H(e) ? e.host : e;
    }
    function G(t, e, n) {
      var r;
      (void 0 === e && (e = []), void 0 === n && (n = !0));
      let a = (function t(e) {
          let n = q(e);
          return X(n) ? (e.ownerDocument || e).body : z(n) && $(n) ? n : t(n);
        })(t),
        o = a === (null == (r = t.ownerDocument) ? void 0 : r.body),
        i = O(a);
      if (!o) return e.concat(a, G(a, [], n));
      {
        let t = J(i);
        return e.concat(i, i.visualViewport || [], $(a) ? a : [], t && n ? G(t) : []);
      }
    }
    function J(t) {
      return t.parent && Object.getPrototypeOf(t.parent) ? t.frameElement : null;
    }
    function Q(t) {
      let e = U(t),
        n = parseFloat(e.width) || 0,
        r = parseFloat(e.height) || 0,
        a = z(t),
        o = a ? t.offsetWidth : n,
        s = a ? t.offsetHeight : r,
        l = i(n) !== o || i(r) !== s;
      return (l && ((n = o), (r = s)), { width: n, height: r, $: l });
    }
    function Z(t) {
      return B(t) ? t : t.contextElement;
    }
    function tt(t) {
      let e = Z(t);
      if (!z(e)) return l(1);
      let n = e.getBoundingClientRect(),
        { width: r, height: a, $: o } = Q(e),
        s = (o ? i(n.width) : n.width) / r,
        d = (o ? i(n.height) : n.height) / a;
      return (
        (s && Number.isFinite(s)) || (s = 1),
        (d && Number.isFinite(d)) || (d = 1),
        { x: s, y: d }
      );
    }
    let te = l(0);
    function tn(t) {
      let e = O(t);
      return _() && e.visualViewport
        ? { x: e.visualViewport.offsetLeft, y: e.visualViewport.offsetTop }
        : te;
    }
    function tr(t, e, n, r) {
      var a;
      (void 0 === e && (e = !1), void 0 === n && (n = !1));
      let o = t.getBoundingClientRect(),
        i = Z(t),
        s = l(1);
      e && (r ? B(r) && (s = tt(r)) : (s = tt(t)));
      let d = (void 0 === (a = n) && (a = !1), r && a && r === O(i)) ? tn(i) : l(0),
        u = (o.left + d.x) / s.x,
        c = (o.top + d.y) / s.y,
        f = o.width / s.x,
        p = o.height / s.y;
      if (i && r) {
        let t = O(i),
          e = B(r) ? O(r) : r,
          n = t,
          a = J(n);
        for (; a && e !== n; ) {
          let t = tt(a),
            e = a.getBoundingClientRect(),
            r = U(a),
            o = e.left + (a.clientLeft + parseFloat(r.paddingLeft)) * t.x,
            i = e.top + (a.clientTop + parseFloat(r.paddingTop)) * t.y;
          ((u *= t.x), (c *= t.y), (f *= t.x), (p *= t.y), (u += o), (c += i), (a = J((n = O(a)))));
        }
      }
      return T({ width: f, height: p, x: u, y: c });
    }
    function ta(t, e) {
      let n = K(t).scrollLeft;
      return e ? e.left + n : tr(D(t)).left + n;
    }
    function to(t, e) {
      let n = t.getBoundingClientRect();
      return { x: n.left + e.scrollLeft - ta(t, n), y: n.top + e.scrollTop };
    }
    function ti(t, e, n) {
      var r;
      let a;
      if ("viewport" === e || "layoutViewport" === e)
        a = (function (t, e, n) {
          void 0 === n && (n = "viewport");
          let r = "layoutViewport" === n,
            a = O(t),
            o = D(t),
            i = a.visualViewport,
            s = o.clientWidth,
            l = o.clientHeight,
            d = 0,
            u = 0;
          if (i) {
            let t = !_() || "fixed" === e;
            r
              ? t || ((d = -i.offsetLeft), (u = -i.offsetTop))
              : ((s = i.width), (l = i.height), t && ((d = i.offsetLeft), (u = i.offsetTop)));
          }
          if (0 >= ta(o)) {
            let t = o.ownerDocument,
              e = t.body,
              n = getComputedStyle(e),
              r =
                ("CSS1Compat" === t.compatMode &&
                  parseFloat(n.marginLeft) + parseFloat(n.marginRight)) ||
                0,
              a = Math.abs(o.clientWidth - e.clientWidth - r),
              i = "stable both-edges" === getComputedStyle(o).scrollbarGutter ? a / 2 : a;
            i <= 25 && (s -= i);
          }
          return { width: s, height: l, x: d, y: u };
        })(t, n, e);
      else if ("document" === e) {
        let e, n, i, s, l, d;
        ((e = K((r = D(t)))),
          (n = r.ownerDocument.body),
          (i = o(r.scrollWidth, r.clientWidth, n.scrollWidth, n.clientWidth)),
          (s = o(r.scrollHeight, r.clientHeight, n.scrollHeight, n.clientHeight)),
          (l = -e.scrollLeft + ta(r)),
          (d = -e.scrollTop),
          "rtl" === U(n).direction && (l += o(r.clientWidth, n.clientWidth) - i),
          (a = { width: i, height: s, x: l, y: d }));
      } else if (B(e)) {
        let t, r, o, i, s, l;
        ((r = (t = tr(e, !0, "fixed" === n)).top + e.clientTop),
          (o = t.left + e.clientLeft),
          (i = tt(e)),
          (s = e.clientWidth * i.x),
          (l = e.clientHeight * i.y),
          (a = { width: s, height: l, x: o * i.x, y: r * i.y }));
      } else {
        let n = tn(t);
        a = { x: e.x - n.x, y: e.y - n.y, width: e.width, height: e.height };
      }
      return T(a);
    }
    function ts(t) {
      return "static" === U(t).position;
    }
    function tl(t, e) {
      if (!z(t) || "fixed" === U(t).position) return null;
      if (e) return e(t);
      let n = t.offsetParent;
      return (D(t) === n && (n = n.ownerDocument.body), n);
    }
    function td(t, e) {
      var n;
      let r = O(t);
      if (F(t)) return r;
      if (!z(t)) {
        let e = q(t);
        for (; e && !X(e); ) {
          if (B(e) && !ts(e)) return e;
          e = q(e);
        }
        return r;
      }
      let a = tl(t, e);
      for (; a && ((n = a), /^(table|td|th)$/.test(M(n))) && ts(a); ) a = tl(a, e);
      return a && X(a) && ts(a) && !W(a)
        ? r
        : a ||
            (function (t) {
              let e = q(t);
              for (; z(e) && !X(e); ) {
                if (W(e)) return e;
                if (F(e)) break;
                e = q(e);
              }
              return null;
            })(t) ||
            r;
    }
    let tu = async function (t) {
        let e = this.getOffsetParent || td,
          n = this.getDimensions,
          r = await n(t.floating);
        return {
          reference: (function (t, e, n) {
            let r = z(e),
              a = D(e),
              o = "fixed" === n,
              i = tr(t, !0, o, e),
              s = { scrollLeft: 0, scrollTop: 0 },
              d = l(0);
            if ((r || !o) && (("body" !== M(e) || $(a)) && (s = K(e)), r)) {
              let t = tr(e, !0, o, e);
              ((d.x = t.x + e.clientLeft), (d.y = t.y + e.clientTop));
            }
            !r && a && (d.x = ta(a));
            let u = !a || r || o ? l(0) : to(a, s);
            return {
              x: i.left + s.scrollLeft - d.x - u.x,
              y: i.top + s.scrollTop - d.y - u.y,
              width: i.width,
              height: i.height,
            };
          })(t.reference, await e(t.floating), t.strategy),
          floating: { x: 0, y: 0, width: r.width, height: r.height },
        };
      },
      tc = {
        convertOffsetParentRelativeRectToViewportRelativeRect: function (t) {
          let { elements: e, rect: n, offsetParent: r, strategy: a } = t,
            o = "fixed" === a,
            i = D(r),
            s = !!e && F(e.floating);
          if (r === i || (s && o)) return n;
          let d = { scrollLeft: 0, scrollTop: 0 },
            u = l(1),
            c = l(0),
            f = z(r);
          if ((f || !o) && (("body" !== M(r) || $(i)) && (d = K(r)), f)) {
            let t = tr(r);
            ((u = tt(r)), (c.x = t.x + r.clientLeft), (c.y = t.y + r.clientTop));
          }
          let p = !i || f || o ? l(0) : to(i, d);
          return {
            width: n.width * u.x,
            height: n.height * u.y,
            x: n.x * u.x - d.scrollLeft * u.x + c.x + p.x,
            y: n.y * u.y - d.scrollTop * u.y + c.y + p.y,
          };
        },
        getDocumentElement: D,
        getClippingRect: function (t) {
          let { element: e, boundary: n, rootBoundary: r, strategy: i } = t,
            s = [
              ...("clippingAncestors" === n
                ? F(e)
                  ? []
                  : (function (t, e) {
                      let n = e.get(t);
                      if (n) return n;
                      let r = G(t, [], !1).filter((t) => B(t) && "body" !== M(t)),
                        a = null,
                        o = "fixed" === U(t).position,
                        i = o ? q(t) : t;
                      for (; B(i) && !X(i); ) {
                        let t = U(i),
                          e = W(i),
                          n = a ? a.position : o ? "fixed" : "";
                        (e || ("fixed" !== n && ("absolute" !== n || "static" !== t.position))
                          ? (a = t)
                          : (r = r.filter((t) => t !== i)),
                          (i = q(i)));
                      }
                      return (e.set(t, r), r);
                    })(e, this._c)
                : [].concat(n)),
              r,
            ],
            l = ti(e, s[0], i),
            d = l.top,
            u = l.right,
            c = l.bottom,
            f = l.left;
          for (let t = 1; t < s.length; t++) {
            let n = ti(e, s[t], i);
            ((d = o(n.top, d)), (u = a(n.right, u)), (c = a(n.bottom, c)), (f = o(n.left, f)));
          }
          return { width: u - f, height: c - d, x: f, y: d };
        },
        getOffsetParent: td,
        getElementRects: tu,
        getClientRects: function (t) {
          return t.getClientRects ? Array.from(t.getClientRects()) : [];
        },
        getDimensions: function (t) {
          let { width: e, height: n } = Q(t);
          return { width: e, height: n };
        },
        getScale: tt,
        isElement: B,
        isRTL: function (t) {
          return "rtl" === U(t).direction;
        },
      };
    function tf(t, e) {
      return t.x === e.x && t.y === e.y && t.width === e.width && t.height === e.height;
    }
    let tp = (t) => ({
      name: "arrow",
      options: t,
      async fn(e) {
        let { x: n, y: r, placement: i, rects: s, platform: l, elements: d, middlewareData: c } = e,
          { element: g, padding: y = 0 } = u(t, e) || {};
        if (null == g) return {};
        let v = E(y),
          b = { x: n, y: r },
          x = p(h(i)),
          w = m(x),
          T = await l.getDimensions(g),
          C = "y" === x,
          k = C ? "clientHeight" : "clientWidth",
          R = s.reference[w] + s.reference[x] - b[x] - s.floating[w],
          P = b[x] - s.reference[x],
          S = await (null == l.getOffsetParent ? void 0 : l.getOffsetParent(g)),
          A = S ? S[k] : 0;
        (A && (await (null == l.isElement ? void 0 : l.isElement(S)))) ||
          (A = d.floating[k] || s.floating[w]);
        let j = A / 2 - T[w] / 2 - 1,
          L = a(v[C ? "top" : "left"], j),
          M = a(v[C ? "bottom" : "right"], j),
          O = A - T[w] - M,
          D = A / 2 - T[w] / 2 + (R / 2 - P / 2),
          N = o(L, a(D, O)),
          B =
            !c.arrow &&
            null != f(i) &&
            D !== N &&
            s.reference[w] / 2 - (D < L ? L : M) - T[w] / 2 < 0,
          z = B ? (D < L ? D - L : D - O) : 0;
        return {
          [x]: b[x] + z,
          data: { [x]: N, centerOffset: D - N - z, ...(B && { alignmentOffset: z }) },
          reset: B,
        };
      },
    });
    var tm = t.i(174080),
      th = "u" > typeof document ? n.useLayoutEffect : function () {};
    function tg(t, e) {
      let n, r, a;
      if (t === e) return !0;
      if (typeof t != typeof e) return !1;
      if ("function" == typeof t && t.toString() === e.toString()) return !0;
      if (t && e && "object" == typeof t) {
        if (Array.isArray(t)) {
          if ((n = t.length) !== e.length) return !1;
          for (r = n; 0 != r--; ) if (!tg(t[r], e[r])) return !1;
          return !0;
        }
        if ((n = (a = Object.keys(t)).length) !== Object.keys(e).length) return !1;
        for (r = n; 0 != r--; ) if (!{}.hasOwnProperty.call(e, a[r])) return !1;
        for (r = n; 0 != r--; ) {
          let n = a[r];
          if (("_owner" !== n || !t.$$typeof) && !tg(t[n], e[n])) return !1;
        }
        return !0;
      }
      return t != t && e != e;
    }
    function ty(t) {
      return "u" < typeof window
        ? 1
        : (t.ownerDocument.defaultView || window).devicePixelRatio || 1;
    }
    function tv(t, e) {
      let n = ty(t);
      return Math.round(e * n) / n;
    }
    function tb(t) {
      let e = n.useRef(t);
      return (
        th(() => {
          e.current = t;
        }),
        e
      );
    }
    var tx = t.i(248425),
      tw = t.i(843476),
      tE = Object.defineProperty,
      tT = n.forwardRef(
        tE(
          function (t, e) {
            let { children: n, width: r = 10, height: a = 5, ...o } = t;
            return (0, tw.jsx)(tx.V.svg, {
              ...o,
              ref: e,
              width: r,
              height: a,
              viewBox: "0 0 30 10",
              preserveAspectRatio: "none",
              children: t.asChild ? n : (0, tw.jsx)("polygon", { points: "0,0 30,0 15,10" }),
            });
          },
          "name",
          { value: "Arrow", configurable: !0 },
        ),
      ),
      tC = t.i(820783),
      tk = t.i(30030),
      tR = t.i(30207),
      tP = t.i(934620),
      tS = t.i(635804),
      tA = Object.defineProperty,
      tj = (t, e) => tA(t, "name", { value: e, configurable: !0 }),
      tL = "Popper",
      [tM, tO] = (0, tk.f)(tL),
      [tD, tN] = tM(tL),
      tB = tj((t) => {
        let { __scopePopper: e, children: r } = t,
          [a, o] = n.useState(null),
          [i, s] = n.useState(void 0);
        return (0, tw.jsx)(tD, {
          scope: e,
          anchor: a,
          onAnchorChange: o,
          placementState: i,
          setPlacementState: s,
          children: r,
        });
      }, "Popper"),
      tz = n.forwardRef(
        tj(function (t, e) {
          let { __scopePopper: r, virtualRef: a, ...o } = t,
            i = tN("PopperAnchor", r),
            s = n.useRef(null),
            l = i.onAnchorChange,
            d = n.useCallback(
              (t) => {
                ((s.current = t), t && l(t));
              },
              [l],
            ),
            u = (0, tC.j)(e, d),
            c = n.useRef(null);
          n.useEffect(() => {
            if (!a) return;
            let t = c.current;
            ((c.current = a.current), t !== c.current && l(c.current));
          });
          let f = i.placementState && tX(i.placementState),
            p = f?.[0],
            m = f?.[1];
          return a
            ? null
            : (0, tw.jsx)(tx.V.div, {
                "data-radix-popper-side": p,
                "data-radix-popper-align": m,
                ...o,
                ref: u,
              });
        }, "PopperAnchor"),
      ),
      tH = "PopperContent",
      [t$, tF] = tM(tH),
      tI = n.forwardRef(
        tj(function (t, e) {
          var r, i, l, d, E, T, C, k, L, M, N, B, z;
          let H,
            $,
            F,
            I,
            V,
            Y,
            {
              __scopePopper: W,
              side: _ = "bottom",
              sideOffset: X = 0,
              align: U = "center",
              alignOffset: K = 0,
              arrowPadding: q = 0,
              avoidCollisions: J = !0,
              collisionBoundary: Q = [],
              collisionPadding: tt = 0,
              sticky: te = "partial",
              hideWhenDetached: tn = !1,
              updatePositionStrategy: ta = "optimized",
              onPlaced: to,
              ...ti
            } = t,
            ts = tN(tH, W),
            [tl, td] = n.useState(null),
            tu = (0, tC.j)(e, td),
            [tE, tT] = n.useState(null),
            tk = (0, tS.f)(tE),
            tA = tk?.width ?? 0,
            tL = tk?.height ?? 0,
            tM = "number" == typeof tt ? tt : { top: 0, right: 0, bottom: 0, left: 0, ...tt },
            tO = Array.isArray(Q) ? Q : [Q],
            tD = tO.length > 0,
            tB = { padding: tM, boundary: tO.filter(tW), altBoundary: tD },
            {
              refs: tz,
              floatingStyles: tF,
              placement: tI,
              isPositioned: tV,
              middlewareData: tY,
            } = (function (t) {
              void 0 === t && (t = {});
              let {
                  placement: e = "bottom",
                  strategy: r = "absolute",
                  middleware: a = [],
                  platform: o,
                  elements: { reference: i, floating: s } = {},
                  transform: l = !0,
                  whileElementsMounted: d,
                  open: u,
                } = t,
                [c, f] = n.useState({
                  x: 0,
                  y: 0,
                  strategy: r,
                  placement: e,
                  middlewareData: {},
                  isPositioned: !1,
                }),
                [p, m] = n.useState(a);
              tg(p, a) || m(a);
              let [h, g] = n.useState(null),
                [y, v] = n.useState(null),
                b = n.useCallback((t) => {
                  t !== T.current && ((T.current = t), g(t));
                }, []),
                x = n.useCallback((t) => {
                  t !== C.current && ((C.current = t), v(t));
                }, []),
                w = i || h,
                E = s || y,
                T = n.useRef(null),
                C = n.useRef(null),
                k = n.useRef(c),
                P = null != d,
                S = tb(d),
                A = tb(o),
                j = tb(u),
                L = n.useCallback(() => {
                  var t, n;
                  let a, o, i;
                  if (!T.current || !C.current) return;
                  let s = { placement: e, strategy: r, middleware: p };
                  (A.current && (s.platform = A.current),
                    ((t = T.current),
                    (n = C.current),
                    (a = new Map()),
                    (o = null != s ? s : {}),
                    (i = { ...tc, ...o.platform, _c: a }),
                    R(t, n, { ...o, platform: i })).then((t) => {
                      let e = { ...t, isPositioned: !1 !== j.current };
                      M.current &&
                        !tg(k.current, e) &&
                        ((k.current = e),
                        tm.flushSync(() => {
                          f(e);
                        }));
                    }));
                }, [p, e, r, A, j]);
              th(() => {
                !1 === u &&
                  k.current.isPositioned &&
                  ((k.current.isPositioned = !1), f((t) => ({ ...t, isPositioned: !1 })));
              }, [u]);
              let M = n.useRef(!1);
              (th(
                () => (
                  (M.current = !0),
                  () => {
                    M.current = !1;
                  }
                ),
                [],
              ),
                th(() => {
                  if ((w && (T.current = w), E && (C.current = E), w && E)) {
                    if (S.current) return S.current(w, E, L);
                    L();
                  }
                }, [w, E, L, S, P]));
              let O = n.useMemo(
                  () => ({ reference: T, floating: C, setReference: b, setFloating: x }),
                  [b, x],
                ),
                D = n.useMemo(() => ({ reference: w, floating: E }), [w, E]),
                N = n.useMemo(() => {
                  let t = { position: r, left: 0, top: 0 };
                  if (!D.floating) return t;
                  let e = tv(D.floating, c.x),
                    n = tv(D.floating, c.y);
                  return l
                    ? {
                        ...t,
                        transform: "translate(" + e + "px, " + n + "px)",
                        ...(ty(D.floating) >= 1.5 && { willChange: "transform" }),
                      }
                    : { position: r, left: e, top: n };
                }, [r, l, D.floating, c.x, c.y]);
              return n.useMemo(
                () => ({ ...c, update: L, refs: O, elements: D, floatingStyles: N }),
                [c, L, O, D, N],
              );
            })({
              strategy: "fixed",
              placement: _ + ("center" !== U ? "-" + U : ""),
              whileElementsMounted: tj(
                (...t) =>
                  (function (t, e, n, r) {
                    let i;
                    void 0 === r && (r = {});
                    let {
                        ancestorScroll: l = !0,
                        ancestorResize: d = !0,
                        elementResize: u = "function" == typeof ResizeObserver,
                        layoutShift: c = "function" == typeof IntersectionObserver,
                        animationFrame: f = !1,
                      } = r,
                      p = Z(t),
                      m = l || d ? [...(p ? G(p) : []), ...(e ? G(e) : [])] : [];
                    m.forEach((t) => {
                      (l && t.addEventListener("scroll", n), d && t.addEventListener("resize", n));
                    });
                    let h =
                        p && c
                          ? (function (t, e, n) {
                              let r,
                                i = null,
                                l = D(t);
                              function d() {
                                var t;
                                (clearTimeout(r), null == (t = i) || t.disconnect(), (i = null));
                              }
                              function u(n, c) {
                                (void 0 === n && (n = !1), void 0 === c && (c = 1), d());
                                let f = t.getBoundingClientRect(),
                                  { left: p, top: m, width: h, height: g } = f;
                                if ((n || e(), !h || !g)) return;
                                let y = {
                                    rootMargin:
                                      -s(m) +
                                      "px " +
                                      -s(l.clientWidth - (p + h)) +
                                      "px " +
                                      -s(l.clientHeight - (m + g)) +
                                      "px " +
                                      -s(p) +
                                      "px",
                                    threshold: o(0, a(1, c)) || 1,
                                  },
                                  v = !0;
                                function b(e) {
                                  let n = e[0].intersectionRatio;
                                  if (!tf(f, t.getBoundingClientRect())) return u();
                                  if (n !== c) {
                                    if (!v) return u();
                                    n
                                      ? u(!1, n)
                                      : (r = setTimeout(() => {
                                          u(!1, 1e-7);
                                        }, 1e3));
                                  }
                                  v = !1;
                                }
                                try {
                                  i = new IntersectionObserver(b, { ...y, root: l.ownerDocument });
                                } catch (t) {
                                  i = new IntersectionObserver(b, y);
                                }
                                i.observe(t);
                              }
                              let c = O(t),
                                f = () => u(n);
                              return (
                                c.addEventListener("resize", f),
                                u(!0),
                                () => {
                                  (c.removeEventListener("resize", f), d());
                                }
                              );
                            })(p, n, d)
                          : null,
                      g = -1,
                      y = null;
                    u &&
                      ((y = new ResizeObserver((t) => {
                        let [r] = t;
                        (r &&
                          r.target === p &&
                          y &&
                          e &&
                          (y.unobserve(e),
                          cancelAnimationFrame(g),
                          (g = requestAnimationFrame(() => {
                            var t;
                            null == (t = y) || t.observe(e);
                          }))),
                          n());
                      })),
                      p && !f && y.observe(p),
                      e && y.observe(e));
                    let v = f ? tr(t) : null;
                    return (
                      f &&
                        (function e() {
                          let r = tr(t);
                          (v && !tf(v, r) && n(), (v = r), (i = requestAnimationFrame(e)));
                        })(),
                      n(),
                      () => {
                        var t;
                        (m.forEach((t) => {
                          (l && t.removeEventListener("scroll", n),
                            d && t.removeEventListener("resize", n));
                        }),
                          null == h || h(),
                          null == (t = y) || t.disconnect(),
                          (y = null),
                          f && cancelAnimationFrame(i));
                      }
                    );
                  })(...t, { animationFrame: "always" === ta }),
                "whileElementsMounted",
              ),
              elements: { reference: ts.anchor },
              middleware: [
                {
                  name: (H = {
                    name: "offset",
                    options: (i = r = { mainAxis: X + tL, alignmentAxis: K }),
                    async fn(t) {
                      var e, n;
                      let { x: r, y: a, placement: o, middlewareData: s } = t,
                        l = await j(t, i);
                      return o === (null == (e = s.offset) ? void 0 : e.placement) &&
                        null != (n = s.arrow) &&
                        n.alignmentOffset
                        ? {}
                        : { x: r + l.x, y: a + l.y, data: { ...l, placement: o } };
                    },
                  }).name,
                  fn: H.fn,
                  options: [r, void 0],
                },
                J && {
                  name: ($ = {
                    name: "shift",
                    options:
                      (E = d =
                        {
                          mainAxis: !0,
                          crossAxis: !1,
                          limiter:
                            "partial" === te
                              ? {
                                  fn: ((l = void 0),
                                  {
                                    options: (l = {}),
                                    fn(t) {
                                      var e, n, r, a;
                                      let {
                                          x: o,
                                          y: i,
                                          placement: s,
                                          rects: d,
                                          middlewareData: f,
                                        } = t,
                                        {
                                          offset: m = 0,
                                          mainAxis: g = !0,
                                          crossAxis: y = !0,
                                        } = u(l, t),
                                        v = { x: o, y: i },
                                        b = h(s),
                                        x = p(b),
                                        w = v[x],
                                        E = v[b],
                                        T = u(m, t),
                                        C =
                                          "number" == typeof T
                                            ? { mainAxis: T, crossAxis: 0 }
                                            : {
                                                mainAxis: null != (e = T.mainAxis) ? e : 0,
                                                crossAxis: null != (n = T.crossAxis) ? n : 0,
                                              };
                                      if (g) {
                                        let t = "y" === x ? "height" : "width",
                                          e = d.reference[x] - d.floating[t] + C.mainAxis,
                                          n = d.reference[x] + d.reference[t] - C.mainAxis;
                                        w < e ? (w = e) : w > n && (w = n);
                                      }
                                      if (y) {
                                        let t = "y" === x ? "width" : "height",
                                          e = A.has(c(s)),
                                          n =
                                            d.reference[b] -
                                            d.floating[t] +
                                            ((e && (null == (r = f.offset) ? void 0 : r[b])) || 0) +
                                            (e ? 0 : C.crossAxis),
                                          o =
                                            d.reference[b] +
                                            d.reference[t] +
                                            (e
                                              ? 0
                                              : (null == (a = f.offset) ? void 0 : a[b]) || 0) -
                                            (e ? C.crossAxis : 0);
                                        E < n ? (E = n) : E > o && (E = o);
                                      }
                                      return { [x]: w, [b]: E };
                                    },
                                  }).fn,
                                  options: [void 0, void 0],
                                }
                              : void 0,
                          ...tB,
                        }),
                    async fn(t) {
                      let { x: e, y: n, placement: r, platform: i } = t,
                        {
                          mainAxis: s = !0,
                          crossAxis: l = !1,
                          limiter: d = {
                            fn: (t) => {
                              let { x: e, y: n } = t;
                              return { x: e, y: n };
                            },
                          },
                          ...c
                        } = u(E, t),
                        f = { x: e, y: n },
                        m = await i.detectOverflow(t, c),
                        g = h(r),
                        y = p(g),
                        v = f[y],
                        b = f[g],
                        x = (t, e) =>
                          o(
                            e + m["y" === t ? "top" : "left"],
                            a(e, e - m["y" === t ? "bottom" : "right"]),
                          );
                      (s && (v = x(y, v)), l && (b = x(g, b)));
                      let w = d.fn({ ...t, [y]: v, [g]: b });
                      return {
                        ...w,
                        data: { x: w.x - e, y: w.y - n, enabled: { [y]: s, [g]: l } },
                      };
                    },
                  }).name,
                  fn: $.fn,
                  options: [d, void 0],
                },
                J && {
                  name: (F = {
                    name: "flip",
                    options: (C = T = { ...tB }),
                    async fn(t) {
                      var e, n, r, a, o, i, s, l;
                      let d,
                        E,
                        T,
                        {
                          placement: k,
                          middlewareData: R,
                          rects: P,
                          initialPlacement: S,
                          platform: A,
                          elements: j,
                        } = t,
                        {
                          mainAxis: L = !0,
                          crossAxis: M = !0,
                          fallbackPlacements: O,
                          fallbackStrategy: D = "bestFit",
                          fallbackAxisSideDirection: N = "none",
                          flipAlignment: B = !0,
                          ...z
                        } = u(C, t);
                      if (null != (e = R.arrow) && e.alignmentOffset) return {};
                      let H = c(k),
                        $ = h(S),
                        F = c(S) === S,
                        I = await (null == A.isRTL ? void 0 : A.isRTL(j.floating)),
                        V = O || (F || !B ? [w(S)] : ((d = w(S)), [g(S), d, g(d)])),
                        Y = "none" !== N;
                      !O &&
                        Y &&
                        V.push(
                          ...((E = f(S)),
                          (T = (function (t, e, n) {
                            switch (t) {
                              case "top":
                              case "bottom":
                                if (n) return e ? v : y;
                                return e ? y : v;
                              case "left":
                              case "right":
                                return e ? b : x;
                              default:
                                return [];
                            }
                          })(c(S), "start" === N, I)),
                          E && ((T = T.map((t) => t + "-" + E)), B && (T = T.concat(T.map(g)))),
                          T),
                        );
                      let W = [S, ...V],
                        _ = await A.detectOverflow(t, z),
                        X = [],
                        U = (null == (n = R.flip) ? void 0 : n.overflows) || [];
                      if ((L && X.push(_[H]), M)) {
                        let t,
                          e,
                          n,
                          r,
                          a =
                            ((i = k),
                            (s = P),
                            void 0 === (l = I) && (l = !1),
                            (t = f(i)),
                            (n = m((e = p(h(i))))),
                            (r =
                              "x" === e
                                ? t === (l ? "end" : "start")
                                  ? "right"
                                  : "left"
                                : "start" === t
                                  ? "bottom"
                                  : "top"),
                            s.reference[n] > s.floating[n] && (r = w(r)),
                            [r, w(r)]);
                        X.push(_[a[0]], _[a[1]]);
                      }
                      if (((U = [...U, { placement: k, overflows: X }]), !X.every((t) => t <= 0))) {
                        let t = ((null == (r = R.flip) ? void 0 : r.index) || 0) + 1,
                          e = W[t];
                        if (
                          e &&
                          ("alignment" !== M ||
                            $ === h(e) ||
                            U.every((t) => h(t.placement) !== $ || t.overflows[0] > 0))
                        )
                          return { data: { index: t, overflows: U }, reset: { placement: e } };
                        let n =
                          null ==
                          (a = U.filter((t) => t.overflows[0] <= 0).sort(
                            (t, e) => t.overflows[1] - e.overflows[1],
                          )[0])
                            ? void 0
                            : a.placement;
                        if (!n)
                          switch (D) {
                            case "bestFit": {
                              let t =
                                null ==
                                (o = U.filter((t) => {
                                  if (Y) {
                                    let e = h(t.placement);
                                    return e === $ || "y" === e;
                                  }
                                  return !0;
                                })
                                  .map((t) => [
                                    t.placement,
                                    t.overflows.filter((t) => t > 0).reduce((t, e) => t + e, 0),
                                  ])
                                  .sort((t, e) => t[1] - e[1])[0])
                                  ? void 0
                                  : o[0];
                              t && (n = t);
                              break;
                            }
                            case "initialPlacement":
                              n = S;
                          }
                        if (k !== n) return { reset: { placement: n } };
                      }
                      return {};
                    },
                  }).name,
                  fn: F.fn,
                  options: [T, void 0],
                },
                {
                  name: (I = {
                    name: "size",
                    options:
                      (L = k =
                        {
                          ...tB,
                          apply: tj(
                            ({ elements: t, rects: e, availableWidth: n, availableHeight: r }) => {
                              let { width: a, height: o } = e.reference,
                                i = t.floating.style;
                              (i.setProperty("--radix-popper-available-width", `${n}px`),
                                i.setProperty("--radix-popper-available-height", `${r}px`),
                                i.setProperty("--radix-popper-anchor-width", `${a}px`),
                                i.setProperty("--radix-popper-anchor-height", `${o}px`));
                            },
                            "apply",
                          ),
                        }),
                    async fn(t) {
                      let e,
                        n,
                        { placement: r, rects: i, platform: s, elements: l } = t,
                        { apply: d = () => {}, ...p } = u(L, t),
                        m = await s.detectOverflow(t, p),
                        g = c(r),
                        y = f(r),
                        v = "y" === h(r),
                        { width: b, height: x } = i.floating;
                      "top" === g || "bottom" === g
                        ? ((e = g),
                          (n =
                            y ===
                            ((await (null == s.isRTL ? void 0 : s.isRTL(l.floating)))
                              ? "start"
                              : "end")
                              ? "left"
                              : "right"))
                        : ((n = g), (e = "end" === y ? "top" : "bottom"));
                      let w = x - m.top - m.bottom,
                        E = b - m.left - m.right,
                        T = a(x - m[e], w),
                        C = a(b - m[n], E),
                        k = t.middlewareData.shift,
                        R = !k,
                        P = T,
                        S = C;
                      (null != k && k.enabled.x && (S = E),
                        null != k && k.enabled.y && (P = w),
                        R &&
                          !y &&
                          (v ? (S = b - 2 * o(m.left, m.right)) : (P = x - 2 * o(m.top, m.bottom))),
                        await d({ ...t, availableWidth: S, availableHeight: P }));
                      let A = await s.getDimensions(l.floating);
                      return b !== A.width || x !== A.height ? { reset: { rects: !0 } } : {};
                    },
                  }).name,
                  fn: I.fn,
                  options: [k, void 0],
                },
                tE && {
                  name: (V = {
                    name: "arrow",
                    options: (N = M = { element: tE, padding: q }),
                    fn(t) {
                      let { element: e, padding: n } = "function" == typeof N ? N(t) : N;
                      return e && {}.hasOwnProperty.call(e, "current")
                        ? null != e.current
                          ? tp({ element: e.current, padding: n }).fn(t)
                          : {}
                        : e
                          ? tp({ element: e, padding: n }).fn(t)
                          : {};
                    },
                  }).name,
                  fn: V.fn,
                  options: [M, void 0],
                },
                t_({ arrowWidth: tA, arrowHeight: tL }),
                tn && {
                  name: (Y = {
                    name: "hide",
                    options:
                      (z = B =
                        {
                          strategy: "referenceHidden",
                          ...tB,
                          boundary: tD ? tB.boundary : void 0,
                        }),
                    async fn(t) {
                      let { rects: e, platform: n } = t,
                        { strategy: r = "referenceHidden", ...a } = u(z, t);
                      switch (r) {
                        case "referenceHidden": {
                          let r = P(
                            await n.detectOverflow(t, { ...a, elementContext: "reference" }),
                            e.reference,
                          );
                          return { data: { referenceHiddenOffsets: r, referenceHidden: S(r) } };
                        }
                        case "escaped": {
                          let r = P(
                            await n.detectOverflow(t, { ...a, altBoundary: !0 }),
                            e.floating,
                          );
                          return { data: { escapedOffsets: r, escaped: S(r) } };
                        }
                        default:
                          return {};
                      }
                    },
                  }).name,
                  fn: Y.fn,
                  options: [B, void 0],
                },
              ],
            }),
            tU = ts.setPlacementState;
          (0, tP.f)(
            () => (
              tU(tI),
              () => {
                tU(void 0);
              }
            ),
            [tI, tU],
          );
          let [tK, tq] = tX(tI),
            tG = (0, tR.f)(to);
          (0, tP.f)(() => {
            tV && tG?.();
          }, [tV, tG]);
          let tJ = tY.arrow?.x,
            tQ = tY.arrow?.y,
            tZ = tY.arrow?.centerOffset !== 0,
            [t0, t1] = n.useState();
          return (
            (0, tP.f)(() => {
              tl && t1(window.getComputedStyle(tl).zIndex);
            }, [tl]),
            (0, tw.jsx)("div", {
              ref: tz.setFloating,
              "data-radix-popper-content-wrapper": "",
              style: {
                ...tF,
                transform: tV ? tF.transform : "translate(0, -200%)",
                minWidth: "max-content",
                zIndex: t0,
                "--radix-popper-transform-origin": [
                  tY.transformOrigin?.x,
                  tY.transformOrigin?.y,
                ].join(" "),
                ...(tY.hide?.referenceHidden && { visibility: "hidden", pointerEvents: "none" }),
              },
              dir: t.dir,
              children: (0, tw.jsx)(t$, {
                scope: W,
                placedSide: tK,
                placedAlign: tq,
                onArrowChange: tT,
                arrowX: tJ,
                arrowY: tQ,
                shouldHideArrow: tZ,
                children: (0, tw.jsx)(tx.V.div, {
                  "data-side": tK,
                  "data-align": tq,
                  ...ti,
                  ref: tu,
                  style: { ...ti.style, animation: tV ? ti.style?.animation : "none" },
                }),
              }),
            })
          );
        }, "PopperContent"),
      ),
      tV = { top: "bottom", right: "left", bottom: "top", left: "right" },
      tY = n.forwardRef(
        tj(function (t, e) {
          let { __scopePopper: n, ...r } = t,
            a = tF("PopperArrow", n),
            o = tV[a.placedSide];
          return (0, tw.jsx)("span", {
            ref: a.onArrowChange,
            style: {
              position: "absolute",
              left: a.arrowX,
              top: a.arrowY,
              [o]: 0,
              transformOrigin: { top: "", right: "0 0", bottom: "center 0", left: "100% 0" }[
                a.placedSide
              ],
              transform: {
                top: "translateY(100%)",
                right: "translateY(50%) rotate(90deg) translateX(-50%)",
                bottom: "rotate(180deg)",
                left: "translateY(50%) rotate(-90deg) translateX(50%)",
              }[a.placedSide],
              visibility: a.shouldHideArrow ? "hidden" : void 0,
            },
            children: (0, tw.jsx)(tT, { ...r, ref: e, style: { ...r.style, display: "block" } }),
          });
        }, "PopperArrow"),
      );
    function tW(t) {
      return null !== t;
    }
    tj(tW, "isNotNull");
    var t_ = tj(
      (t) => ({
        name: "transformOrigin",
        options: t,
        fn(e) {
          let { placement: n, rects: r, middlewareData: a } = e,
            o = a.arrow?.centerOffset !== 0,
            i = o ? 0 : t.arrowWidth,
            s = o ? 0 : t.arrowHeight,
            [l, d] = tX(n),
            u = { start: "0%", center: "50%", end: "100%" }[d],
            c = (a.arrow?.x ?? 0) + i / 2,
            f = (a.arrow?.y ?? 0) + s / 2,
            p = "",
            m = "";
          return (
            "bottom" === l
              ? ((p = o ? u : `${c}px`), (m = `${-s}px`))
              : "top" === l
                ? ((p = o ? u : `${c}px`), (m = `${r.floating.height + s}px`))
                : "right" === l
                  ? ((p = `${-s}px`), (m = o ? u : `${f}px`))
                  : "left" === l && ((p = `${r.floating.width + s}px`), (m = o ? u : `${f}px`)),
            { data: { x: p, y: m } }
          );
        },
      }),
      "transformOrigin",
    );
    function tX(t) {
      let [e, n = "center"] = t.split("-");
      return [e, n];
    }
    (tj(tX, "getSideAndAlignFromPlacement"),
      t.s(["g", 0, tz, "j", 0, tY, "c", 0, tI, "F", 0, tB, "y", 0, tO], 853660));
  },
  959411,
  (t) => {
    "use strict";
    var e = t.i(271645),
      n = t.i(248425),
      r = t.i(843476),
      a = Object.defineProperty,
      o = Object.freeze({
        position: "absolute",
        border: 0,
        width: 1,
        height: 1,
        padding: 0,
        margin: -1,
        overflow: "hidden",
        clip: "rect(0, 0, 0, 0)",
        whiteSpace: "nowrap",
        wordWrap: "normal",
      }),
      i = e.forwardRef(
        a(
          function (t, e) {
            return (0, r.jsx)(n.V.span, { ...t, ref: e, style: { ...o, ...t.style } });
          },
          "name",
          { value: "VisuallyHidden", configurable: !0 },
        ),
      );
    t.s(["F", 0, i, "u", 0, o]);
  },
  846696,
  (t) => {
    "use strict";
    var e = t.i(271645),
      n = t.i(174080);
    let r = Array(12).fill(0),
      a = ({ visible: t, className: n }) =>
        e.default.createElement(
          "div",
          { className: ["sonner-loading-wrapper", n].filter(Boolean).join(" "), "data-visible": t },
          e.default.createElement(
            "div",
            { className: "sonner-spinner" },
            r.map((t, n) =>
              e.default.createElement("div", {
                className: "sonner-loading-bar",
                key: `spinner-bar-${n}`,
              }),
            ),
          ),
        ),
      o = e.default.createElement(
        "svg",
        {
          xmlns: "http://www.w3.org/2000/svg",
          viewBox: "0 0 20 20",
          fill: "currentColor",
          height: "20",
          width: "20",
          "aria-hidden": "true",
        },
        e.default.createElement("path", {
          fillRule: "evenodd",
          d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
          clipRule: "evenodd",
        }),
      ),
      i = e.default.createElement(
        "svg",
        {
          xmlns: "http://www.w3.org/2000/svg",
          viewBox: "0 0 24 24",
          fill: "currentColor",
          height: "20",
          width: "20",
          "aria-hidden": "true",
        },
        e.default.createElement("path", {
          fillRule: "evenodd",
          d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
          clipRule: "evenodd",
        }),
      ),
      s = e.default.createElement(
        "svg",
        {
          xmlns: "http://www.w3.org/2000/svg",
          viewBox: "0 0 20 20",
          fill: "currentColor",
          height: "20",
          width: "20",
          "aria-hidden": "true",
        },
        e.default.createElement("path", {
          fillRule: "evenodd",
          d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
          clipRule: "evenodd",
        }),
      ),
      l = e.default.createElement(
        "svg",
        {
          xmlns: "http://www.w3.org/2000/svg",
          viewBox: "0 0 20 20",
          fill: "currentColor",
          height: "20",
          width: "20",
          "aria-hidden": "true",
        },
        e.default.createElement("path", {
          fillRule: "evenodd",
          d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
          clipRule: "evenodd",
        }),
      ),
      d = e.default.createElement(
        "svg",
        {
          xmlns: "http://www.w3.org/2000/svg",
          width: "12",
          height: "12",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "1.5",
          strokeLinecap: "round",
          strokeLinejoin: "round",
          "aria-hidden": "true",
        },
        e.default.createElement("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
        e.default.createElement("line", { x1: "6", y1: "6", x2: "18", y2: "18" }),
      ),
      u = 1,
      c = (t) => {
        var e;
        return "number" == typeof (null == t ? void 0 : t.id) ||
          (null == t || null == (e = t.id) ? void 0 : e.length) > 0
          ? t.id
          : u++;
      },
      f = new (class {
        constructor() {
          ((this.subscribe = (t) => (
            this.subscribers.push(t),
            this.getActiveToasts().forEach((e) => t(e)),
            () => {
              let e = this.subscribers.indexOf(t);
              this.subscribers.splice(e, 1);
            }
          )),
            (this.publish = (t) => {
              this.subscribers.forEach((e) => e(t));
            }),
            (this.addToast = (t) => {
              (this.publish(t), (this.toasts = [...this.toasts, t]), this.trimHistory());
            }),
            (this.trimHistory = () => {
              let t = this.toasts.length - 100;
              t <= 0 ||
                (this.toasts = this.toasts.filter(
                  (e) =>
                    !(t > 0 && this.dismissedToasts.has(e.id)) ||
                    (this.dismissedToasts.delete(e.id), t--, !1),
                ));
            }),
            (this.create = (t) => {
              let { message: e, ...n } = t,
                r = c(t),
                a = this.pendingDismissals.get(r);
              void 0 !== a &&
                (cancelAnimationFrame(a),
                this.pendingDismissals.delete(r),
                this.dismissedToasts.delete(r));
              let o = this.dismissedToasts.has(r),
                i = void 0 === t.dismissible || t.dismissible;
              return (
                o &&
                  (this.dismissedToasts.delete(r),
                  (this.toasts = this.toasts.filter((t) => t.id !== r))),
                (o ? void 0 : this.toasts.find((t) => t.id === r))
                  ? (this.toasts = this.toasts.map((n) =>
                      n.id === r
                        ? (this.publish({ ...n, ...t, id: r, title: e }),
                          { ...n, ...t, id: r, dismissible: i, title: e })
                        : n,
                    ))
                  : this.addToast({ title: e, ...n, dismissible: i, id: r }),
                r
              );
            }),
            (this.dismiss = (t) => {
              if (null == t)
                return (
                  this.getActiveToasts().forEach((t) => {
                    (this.dismissedToasts.add(t.id),
                      this.subscribers.forEach((e) => e({ id: t.id, dismiss: !0 })));
                  }),
                  t
                );
              this.dismissedToasts.add(t);
              let e = this.pendingDismissals.get(t);
              return (
                void 0 !== e && cancelAnimationFrame(e),
                this.pendingDismissals.set(
                  t,
                  requestAnimationFrame(() => {
                    (this.pendingDismissals.delete(t),
                      this.subscribers.forEach((e) => e({ id: t, dismiss: !0 })));
                  }),
                ),
                t
              );
            }),
            (this.message = (t, e) => this.create({ ...e, message: t, type: void 0 })),
            (this.error = (t, e) => this.create({ ...e, message: t, type: "error" })),
            (this.success = (t, e) => this.create({ ...e, type: "success", message: t })),
            (this.info = (t, e) => this.create({ ...e, type: "info", message: t })),
            (this.warning = (t, e) => this.create({ ...e, type: "warning", message: t })),
            (this.loading = (t, e) => this.create({ ...e, type: "loading", message: t })),
            (this.promise = (t, n) => {
              let r, a;
              if (!n) return;
              void 0 !== n.loading &&
                (a = this.create({
                  ...n,
                  promise: t,
                  type: "loading",
                  message: n.loading,
                  description: "function" != typeof n.description ? n.description : void 0,
                }));
              let o = Promise.resolve(t instanceof Function ? t() : t),
                i = void 0 !== a,
                s = o
                  .then(async (t) => {
                    if (((r = ["resolve", t]), e.default.isValidElement(t)))
                      ((i = !1), this.create({ id: a, type: "default", message: t }));
                    else if (p(t) && !t.ok) {
                      i = !1;
                      let r =
                          "function" == typeof n.error
                            ? await n.error(`HTTP error! status: ${t.status}`)
                            : n.error,
                        o =
                          "function" == typeof n.description
                            ? await n.description(`HTTP error! status: ${t.status}`)
                            : n.description,
                        s =
                          "object" != typeof r || e.default.isValidElement(r) ? { message: r } : r;
                      this.create({ id: a, type: "error", description: o, ...s });
                    } else if (t instanceof Error) {
                      i = !1;
                      let r = "function" == typeof n.error ? await n.error(t) : n.error,
                        o =
                          "function" == typeof n.description
                            ? await n.description(t)
                            : n.description,
                        s =
                          "object" != typeof r || e.default.isValidElement(r) ? { message: r } : r;
                      this.create({ id: a, type: "error", description: o, ...s });
                    } else if (void 0 !== n.success) {
                      i = !1;
                      let r = "function" == typeof n.success ? await n.success(t) : n.success,
                        o =
                          "function" == typeof n.description
                            ? await n.description(t)
                            : n.description,
                        s =
                          "object" != typeof r || e.default.isValidElement(r) ? { message: r } : r;
                      this.create({ id: a, type: "success", description: o, ...s });
                    }
                  })
                  .catch(async (t) => {
                    if (((r = ["reject", t]), void 0 !== n.error)) {
                      i = !1;
                      let r = "function" == typeof n.error ? await n.error(t) : n.error,
                        o =
                          "function" == typeof n.description
                            ? await n.description(t)
                            : n.description,
                        s =
                          "object" != typeof r || e.default.isValidElement(r) ? { message: r } : r;
                      this.create({ id: a, type: "error", description: o, ...s });
                    }
                  })
                  .finally(() => {
                    (i && (this.dismiss(a), (a = void 0)), null == n.finally || n.finally.call(n));
                  }),
                l = () =>
                  new Promise((t, e) =>
                    s.then(() => ("reject" === r[0] ? e(r[1]) : t(r[1]))).catch(e),
                  );
              return "string" != typeof a && "number" != typeof a
                ? { unwrap: l }
                : Object.assign(a, { unwrap: l });
            }),
            (this.custom = (t, e) => {
              let n = c(e);
              return (this.create({ ...e, jsx: t(n), id: n, type: void 0 }), n);
            }),
            (this.getActiveToasts = () =>
              this.toasts.filter((t) => !this.dismissedToasts.has(t.id))),
            (this.subscribers = []),
            (this.toasts = []),
            (this.dismissedToasts = new Set()),
            (this.pendingDismissals = new Map()));
        }
      })(),
      p = (t) =>
        t &&
        "object" == typeof t &&
        "ok" in t &&
        "boolean" == typeof t.ok &&
        "status" in t &&
        "number" == typeof t.status,
      m = Object.assign(
        (t, e) => f.message(t, e),
        {
          success: f.success,
          info: f.info,
          warning: f.warning,
          error: f.error,
          custom: f.custom,
          message: f.message,
          promise: f.promise,
          dismiss: f.dismiss,
          loading: f.loading,
        },
        { getHistory: () => f.toasts, getToasts: () => f.getActiveToasts() },
      );
    function h(t) {
      return void 0 !== t.label;
    }
    function g(...t) {
      return t.filter(Boolean).join(" ");
    }
    !(function (t) {
      if (!t || "u" < typeof document) return;
      let e = document.head || document.getElementsByTagName("head")[0],
        n = document.createElement("style");
      ((n.type = "text/css"),
        e.appendChild(n),
        n.styleSheet ? (n.styleSheet.cssText = t) : n.appendChild(document.createTextNode(t)));
    })(
      "[data-sonner-toaster][dir=ltr],html[dir=ltr]{--toast-icon-margin-start:-3px;--toast-icon-margin-end:4px;--toast-svg-margin-start:-1px;--toast-svg-margin-end:0px;--toast-button-margin-start:auto;--toast-button-margin-end:0;--toast-close-button-start:0;--toast-close-button-end:unset;--toast-close-button-transform:translate(-35%, -35%)}[data-sonner-toaster][dir=rtl],html[dir=rtl]{--toast-icon-margin-start:4px;--toast-icon-margin-end:-3px;--toast-svg-margin-start:0px;--toast-svg-margin-end:-1px;--toast-button-margin-start:0;--toast-button-margin-end:auto;--toast-close-button-start:unset;--toast-close-button-end:0;--toast-close-button-transform:translate(35%, -35%)}[data-sonner-toaster]{position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1:hsl(0, 0%, 99%);--gray2:hsl(0, 0%, 97.3%);--gray3:hsl(0, 0%, 95.1%);--gray4:hsl(0, 0%, 93%);--gray5:hsl(0, 0%, 90.9%);--gray6:hsl(0, 0%, 88.7%);--gray7:hsl(0, 0%, 85.8%);--gray8:hsl(0, 0%, 78%);--gray9:hsl(0, 0%, 56.1%);--gray10:hsl(0, 0%, 52.3%);--gray11:hsl(0, 0%, 43.5%);--gray12:hsl(0, 0%, 9%);--border-radius:8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:0;z-index:999999999;transition:transform .4s ease}@media (hover:none) and (pointer:coarse){[data-sonner-toaster][data-lifted=true]{transform:none}}[data-sonner-toaster][data-x-position=right]{right:var(--offset-right)}[data-sonner-toaster][data-x-position=left]{left:var(--offset-left)}[data-sonner-toaster][data-x-position=center]{left:50%;transform:translateX(-50%)}[data-sonner-toaster][data-y-position=top]{top:var(--offset-top)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--offset-bottom)}[data-sonner-toast]{--y:translateY(100%);--lift-amount:calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:0;overflow-wrap:anywhere}[data-sonner-toast][data-styled=true]{padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px rgba(0,0,0,.1);width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}[data-sonner-toast]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-y-position=top]{top:0;--y:translateY(-100%);--lift:1;--lift-amount:calc(1 * var(--gap))}[data-sonner-toast][data-y-position=bottom]{bottom:0;--y:translateY(100%);--lift:-1;--lift-amount:calc(var(--lift) * var(--gap))}[data-sonner-toast][data-styled=true] [data-description]{font-weight:400;line-height:1.4;color:#3f3f3f}[data-rich-colors=true][data-sonner-toast][data-styled=true] [data-description]{color:inherit}[data-sonner-toaster][data-sonner-theme=dark] [data-description]{color:#e8e8e8}[data-sonner-toast][data-styled=true] [data-title]{font-weight:500;line-height:1.5;color:inherit}[data-sonner-toast][data-styled=true] [data-icon]{display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}[data-sonner-toast][data-promise=true] [data-icon]>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}[data-sonner-toast][data-styled=true] [data-icon]>*{flex-shrink:0}[data-sonner-toast][data-styled=true] [data-icon] svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}[data-sonner-toast][data-styled=true] [data-content]{display:flex;flex-direction:column;gap:2px;flex:1;min-width:0}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;font-weight:500;cursor:pointer;outline:0;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}[data-sonner-toast][data-styled=true] [data-button]:focus-visible{box-shadow:0 0 0 2px rgba(0,0,0,.4)}[data-sonner-toast][data-styled=true] [data-button]:first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}[data-sonner-toast][data-styled=true] [data-cancel]{color:var(--normal-text);background:rgba(0,0,0,.08)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-styled=true] [data-cancel]{background:rgba(255,255,255,.3)}[data-sonner-toast][data-styled=true] [data-close-button]{position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--normal-text);background:var(--normal-bg);border:1px solid var(--normal-border);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast][data-styled=true] [data-close-button]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-styled=true] [data-disabled=true]{cursor:not-allowed}[data-sonner-toast][data-styled=true]:hover [data-close-button]:hover{background:var(--gray2);border-color:var(--gray5)}[data-sonner-toast][data-swiping=true]::before{content:'';position:absolute;left:-100%;right:-100%;height:100%;z-index:-1}[data-sonner-toast][data-y-position=top][data-swiping=true]::before{bottom:50%;transform:scaleY(3) translateY(50%)}[data-sonner-toast][data-y-position=bottom][data-swiping=true]::before{top:50%;transform:scaleY(3) translateY(-50%)}[data-sonner-toast][data-swiping=false][data-removed=true]::before{content:'';position:absolute;inset:0;transform:scaleY(2)}[data-sonner-toast][data-expanded=true]::after{content:'';position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}[data-sonner-toast][data-mounted=true]{--y:translateY(0);opacity:1}[data-sonner-toast][data-expanded=false][data-front=false]{--scale:var(--toasts-before) * 0.05 + 1;--y:translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}[data-sonner-toast]>*{transition:opacity .4s}[data-sonner-toast][data-x-position=right]{right:0}[data-sonner-toast][data-x-position=left]{left:0}[data-sonner-toast][data-expanded=false][data-front=false][data-styled=true]>*{opacity:0}[data-sonner-toast][data-visible=false]{opacity:0;pointer-events:none}[data-sonner-toast][data-mounted=true][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}[data-sonner-toast][data-removed=true][data-front=true][data-swipe-out=false]{--y:translateY(calc(var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=false]{--y:translateY(40%);opacity:0;transition:transform .5s,opacity .2s}[data-sonner-toast][data-removed=true][data-front=false]::before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y,0)) translateX(var(--swipe-amount-x,0));transition:none}[data-sonner-toast][data-swiped=true]{-webkit-user-select:none;user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width:600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-sonner-theme=light]{--normal-bg:#fff;--normal-border:var(--gray4);--normal-text:var(--gray12);--success-bg:hsl(143, 85%, 96%);--success-border:hsl(145, 92%, 87%);--success-text:hsl(140, 100%, 27%);--info-bg:hsl(208, 100%, 97%);--info-border:hsl(221, 91%, 93%);--info-text:hsl(210, 92%, 45%);--warning-bg:hsl(49, 100%, 97%);--warning-border:hsl(49, 91%, 84%);--warning-text:hsl(31, 92%, 45%);--error-bg:hsl(359, 100%, 97%);--error-border:hsl(359, 100%, 94%);--error-text:hsl(360, 100%, 45%)}[data-sonner-toaster][data-sonner-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg:#000;--normal-border:hsl(0, 0%, 20%);--normal-text:var(--gray1)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg:#fff;--normal-border:var(--gray3);--normal-text:var(--gray12)}[data-sonner-toaster][data-sonner-theme=dark]{--normal-bg:#000;--normal-bg-hover:hsl(0, 0%, 12%);--normal-border:hsl(0, 0%, 20%);--normal-border-hover:hsl(0, 0%, 25%);--normal-text:var(--gray1);--success-bg:hsl(150, 100%, 6%);--success-border:hsl(147, 100%, 12%);--success-text:hsl(150, 86%, 65%);--info-bg:hsl(215, 100%, 6%);--info-border:hsl(223, 43%, 17%);--info-text:hsl(216, 87%, 65%);--warning-bg:hsl(64, 100%, 6%);--warning-border:hsl(60, 100%, 9%);--warning-text:hsl(46, 87%, 65%);--error-bg:hsl(358, 76%, 10%);--error-border:hsl(357, 89%, 16%);--error-text:hsl(358, 100%, 81%)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size:16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:first-child{animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}100%{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}100%{opacity:.15}}@media (prefers-reduced-motion){.sonner-loading-bar,[data-sonner-toast],[data-sonner-toast]>*{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}",
    );
    let y = (t) => {
      var n, r, u, c, f, p, m, y, v, b, x;
      let {
          invert: w,
          toast: E,
          unstyled: T,
          interacting: C,
          setHeights: k,
          visibleToasts: R,
          heights: P,
          index: S,
          toasts: A,
          expanded: j,
          removeToast: L,
          defaultRichColors: M,
          closeButton: O,
          style: D,
          cancelButtonStyle: N,
          actionButtonStyle: B,
          className: z = "",
          descriptionClassName: H = "",
          duration: $,
          position: F,
          gap: I,
          expandByDefault: V,
          classNames: Y,
          icons: W,
          closeButtonAriaLabel: _ = "Close toast",
        } = t,
        [X, U] = e.default.useState(null),
        [K, q] = e.default.useState(null),
        [G, J] = e.default.useState(!1),
        [Q, Z] = e.default.useState(!1),
        [tt, te] = e.default.useState(!1),
        [tn, tr] = e.default.useState(!1),
        [ta, to] = e.default.useState(!1),
        [ti, ts] = e.default.useState(0),
        [tl, td] = e.default.useState(0),
        tu = e.default.useRef(E.duration || $ || 4e3),
        tc = e.default.useRef(null),
        tf = e.default.useRef(null),
        tp = 0 === S,
        tm = S + 1 <= R,
        th = E.type,
        tg = null != th ? th : "default",
        ty = !1 !== E.dismissible,
        tv = E.className || "",
        tb = E.descriptionClassName || "",
        tx = e.default.useMemo(() => P.findIndex((t) => t.toastId === E.id) || 0, [P, E.id]),
        tw = e.default.useMemo(() => {
          var t;
          return null != (t = E.closeButton) ? t : O;
        }, [E.closeButton, O]),
        tE = e.default.useMemo(() => E.duration || $ || 4e3, [E.duration, $]),
        tT = e.default.useRef(0),
        tC = e.default.useRef(0),
        tk = e.default.useRef(0),
        tR = e.default.useRef(null),
        [tP, tS] = F.split("-"),
        tA = e.default.useMemo(
          () => P.reduce((t, e, n) => (n >= tx ? t : t + e.height), 0),
          [P, tx],
        ),
        tj = (() => {
          let [t, n] = e.default.useState(document.hidden);
          return (
            e.default.useEffect(() => {
              let t = () => {
                n(document.hidden);
              };
              return (
                document.addEventListener("visibilitychange", t),
                () => document.removeEventListener("visibilitychange", t)
              );
            }, []),
            t
          );
        })(),
        tL = e.default.useMemo(() => {
          var e;
          return null != (e = t.swipeDirections)
            ? e
            : (function (t) {
                let [e, n] = t.split("-"),
                  r = [];
                return (e && r.push(e), n && r.push(n), r);
              })(F);
        }, [t.swipeDirections, F]),
        tM = E.invert || w,
        tO = "loading" === th;
      ((tC.current = e.default.useMemo(() => tx * I + tA, [tx, tA])),
        e.default.useEffect(() => {
          tu.current = tE;
        }, [tE]),
        e.default.useEffect(() => {
          J(!0);
        }, []),
        e.default.useEffect(() => {
          let t = tf.current;
          if (t) {
            let e = t.getBoundingClientRect().height;
            return (
              td(e),
              k((t) => [{ toastId: E.id, height: e, position: E.position }, ...t]),
              () => k((t) => t.filter((t) => t.toastId !== E.id))
            );
          }
        }, [k, E.id]),
        e.default.useLayoutEffect(() => {
          if (!G) return;
          let t = tf.current,
            e = t.style.height;
          t.style.height = "auto";
          let n = t.getBoundingClientRect().height;
          ((t.style.height = e),
            td(n),
            k((t) =>
              t.find((t) => t.toastId === E.id)
                ? t.map((t) => (t.toastId === E.id ? { ...t, height: n } : t))
                : [{ toastId: E.id, height: n, position: E.position }, ...t],
            ));
        }, [G, E.title, E.description, k, E.id, E.jsx, E.action, E.cancel]));
      let tD = e.default.useCallback(() => {
        (Z(!0),
          ts(tC.current),
          k((t) => t.filter((t) => t.toastId !== E.id)),
          setTimeout(() => {
            L(E);
          }, 200));
      }, [E, L, k, tC]);
      function tN() {
        var t, n;
        return (null == W ? void 0 : W.loading)
          ? e.default.createElement(
              "div",
              {
                className: g(
                  null == Y ? void 0 : Y.loader,
                  null == E || null == (n = E.classNames) ? void 0 : n.loader,
                  "sonner-loader",
                ),
                "data-visible": "loading" === th,
              },
              W.loading,
            )
          : e.default.createElement(a, {
              className: g(
                null == Y ? void 0 : Y.loader,
                null == E || null == (t = E.classNames) ? void 0 : t.loader,
              ),
              visible: "loading" === th,
            });
      }
      (e.default.useEffect(() => {
        let t;
        if ((!E.promise || "loading" !== th) && 1 / 0 !== E.duration && "loading" !== E.type) {
          if (j || C || tj) {
            if (tk.current < tT.current) {
              let t = new Date().getTime() - tT.current;
              tu.current = tu.current - t;
            }
            tk.current = new Date().getTime();
          } else
            1 / 0 !== tu.current &&
              ((tT.current = new Date().getTime()),
              (t = setTimeout(() => {
                (null == E.onAutoClose || E.onAutoClose.call(E, E), tD());
              }, tu.current)));
          return () => clearTimeout(t);
        }
      }, [j, C, E, th, tj, tD]),
        e.default.useEffect(() => {
          E.delete && (tD(), null == E.onDismiss || E.onDismiss.call(E, E));
        }, [tD, E.delete]));
      let tB =
        E.icon ||
        (null == W ? void 0 : W[th]) ||
        ((t) => {
          switch (t) {
            case "success":
              return o;
            case "info":
              return s;
            case "warning":
              return i;
            case "error":
              return l;
            default:
              return null;
          }
        })(th);
      return e.default.createElement(
        "li",
        {
          tabIndex: 0,
          ref: tf,
          className: g(
            z,
            tv,
            null == Y ? void 0 : Y.toast,
            null == E || null == (n = E.classNames) ? void 0 : n.toast,
            null == Y ? void 0 : Y[tg],
            null == E || null == (r = E.classNames) ? void 0 : r[tg],
          ),
          "data-sonner-toast": "",
          "data-rich-colors": null != (b = E.richColors) ? b : M,
          "data-styled": !(E.jsx || E.unstyled || T),
          "data-mounted": G,
          "data-promise": !!E.promise,
          "data-swiped": ta,
          "data-removed": Q,
          "data-visible": tm,
          "data-y-position": tP,
          "data-x-position": tS,
          "data-index": S,
          "data-front": tp,
          "data-swiping": tt,
          "data-dismissible": ty,
          "data-type": th,
          "data-invert": tM,
          "data-swipe-out": tn,
          "data-swipe-direction": K,
          "data-expanded": !!(j || (V && G)),
          "data-testid": E.testId,
          style: {
            "--index": S,
            "--toasts-before": S,
            "--z-index": A.length - S,
            "--offset": `${Q ? ti : tC.current}px`,
            "--initial-height": V ? "auto" : `${tl}px`,
            ...D,
            ...E.style,
          },
          onDragEnd: () => {
            (te(!1), U(null), (tR.current = null));
          },
          onPointerDown: (t) => {
            2 === t.button ||
              tO ||
              !ty ||
              ((tc.current = new Date()),
              ts(tC.current),
              t.target.setPointerCapture(t.pointerId),
              "BUTTON" !== t.target.tagName &&
                (te(!0), (tR.current = { x: t.clientX, y: t.clientY })));
          },
          onPointerUp: () => {
            var t, e, n, r, a;
            if (tn || !ty) return;
            tR.current = null;
            let o = Number(
                (null == (t = tf.current)
                  ? void 0
                  : t.style.getPropertyValue("--swipe-amount-x").replace("px", "")) || 0,
              ),
              i = Number(
                (null == (e = tf.current)
                  ? void 0
                  : e.style.getPropertyValue("--swipe-amount-y").replace("px", "")) || 0,
              ),
              s = new Date().getTime() - (null == (n = tc.current) ? void 0 : n.getTime()),
              l = "x" === X ? o : i,
              d = Math.abs(l) / s;
            if (
              ("x" === X
                ? tL.includes(o > 0 ? "right" : "left")
                : tL.includes(i > 0 ? "bottom" : "top")) &&
              (Math.abs(l) >= 45 || d > 0.11)
            ) {
              (ts(tC.current),
                null == E.onDismiss || E.onDismiss.call(E, E),
                "x" === X ? q(o > 0 ? "right" : "left") : q(i > 0 ? "down" : "up"),
                tD(),
                tr(!0));
              return;
            }
            (null == (r = tf.current) || r.style.setProperty("--swipe-amount-x", "0px"),
              null == (a = tf.current) || a.style.setProperty("--swipe-amount-y", "0px"),
              to(!1),
              te(!1),
              U(null));
          },
          onPointerMove: (t) => {
            var e, n, r;
            if (
              !tR.current ||
              !ty ||
              (null == (e = window.getSelection()) ? void 0 : e.toString().length) > 0
            )
              return;
            let a = t.clientY - tR.current.y,
              o = t.clientX - tR.current.x;
            !X && (Math.abs(o) > 1 || Math.abs(a) > 1) && U(Math.abs(o) > Math.abs(a) ? "x" : "y");
            let i = { x: 0, y: 0 },
              s = (t) => 1 / (1.5 + Math.abs(t) / 20);
            if ("y" === X) {
              if (tL.includes("top") || tL.includes("bottom"))
                if ((tL.includes("top") && a < 0) || (tL.includes("bottom") && a > 0)) i.y = a;
                else {
                  let t = a * s(a);
                  i.y = Math.abs(t) < Math.abs(a) ? t : a;
                }
            } else if ("x" === X && (tL.includes("left") || tL.includes("right")))
              if ((tL.includes("left") && o < 0) || (tL.includes("right") && o > 0)) i.x = o;
              else {
                let t = o * s(o);
                i.x = Math.abs(t) < Math.abs(o) ? t : o;
              }
            ((Math.abs(i.x) > 0 || Math.abs(i.y) > 0) && to(!0),
              null == (n = tf.current) || n.style.setProperty("--swipe-amount-x", `${i.x}px`),
              null == (r = tf.current) || r.style.setProperty("--swipe-amount-y", `${i.y}px`));
          },
        },
        tw && !E.jsx && "loading" !== th
          ? e.default.createElement(
              "button",
              {
                "aria-label": _,
                "data-disabled": tO,
                "data-close-button": !0,
                onClick:
                  tO || !ty
                    ? () => {}
                    : () => {
                        (tD(), null == E.onDismiss || E.onDismiss.call(E, E));
                      },
                className: g(
                  null == Y ? void 0 : Y.closeButton,
                  null == E || null == (u = E.classNames) ? void 0 : u.closeButton,
                ),
              },
              null != (x = null == W ? void 0 : W.close) ? x : d,
            )
          : null,
        (th || E.icon || E.promise) &&
          null !== E.icon &&
          ((null == W ? void 0 : W[th]) !== null || E.icon)
          ? e.default.createElement(
              "div",
              {
                "data-icon": "",
                className: g(
                  null == Y ? void 0 : Y.icon,
                  null == E || null == (c = E.classNames) ? void 0 : c.icon,
                ),
              },
              "loading" === th ? E.icon || tN() : E.promise ? tN() : null,
              "loading" !== th ? tB : null,
            )
          : null,
        e.default.createElement(
          "div",
          {
            "data-content": "",
            className: g(
              null == Y ? void 0 : Y.content,
              null == E || null == (f = E.classNames) ? void 0 : f.content,
            ),
          },
          e.default.createElement(
            "div",
            {
              "data-title": "",
              className: g(
                null == Y ? void 0 : Y.title,
                null == E || null == (p = E.classNames) ? void 0 : p.title,
              ),
            },
            E.jsx ? E.jsx : "function" == typeof E.title ? E.title() : E.title,
          ),
          E.description
            ? e.default.createElement(
                "div",
                {
                  "data-description": "",
                  className: g(
                    H,
                    tb,
                    null == Y ? void 0 : Y.description,
                    null == E || null == (m = E.classNames) ? void 0 : m.description,
                  ),
                },
                "function" == typeof E.description ? E.description() : E.description,
              )
            : null,
        ),
        e.default.isValidElement(E.cancel)
          ? E.cancel
          : E.cancel && h(E.cancel)
            ? e.default.createElement(
                "button",
                {
                  "data-button": !0,
                  "data-cancel": !0,
                  style: E.cancelButtonStyle || N,
                  onClick: (t) => {
                    !h(E.cancel) ||
                      (ty &&
                        (null == E.cancel.onClick || E.cancel.onClick.call(E.cancel, t), tD()));
                  },
                  className: g(
                    null == Y ? void 0 : Y.cancelButton,
                    null == E || null == (y = E.classNames) ? void 0 : y.cancelButton,
                  ),
                },
                E.cancel.label,
              )
            : null,
        e.default.isValidElement(E.action)
          ? E.action
          : E.action && h(E.action)
            ? e.default.createElement(
                "button",
                {
                  "data-button": !0,
                  "data-action": !0,
                  style: E.actionButtonStyle || B,
                  onClick: (t) => {
                    !h(E.action) ||
                      (null == E.action.onClick || E.action.onClick.call(E.action, t),
                      t.defaultPrevented || tD());
                  },
                  className: g(
                    null == Y ? void 0 : Y.actionButton,
                    null == E || null == (v = E.classNames) ? void 0 : v.actionButton,
                  ),
                },
                E.action.label,
              )
            : null,
      );
    };
    function v() {
      if ("u" < typeof window || "u" < typeof document) return "ltr";
      let t = document.documentElement.getAttribute("dir");
      return "auto" !== t && t ? t : window.getComputedStyle(document.documentElement).direction;
    }
    let b = e.default.forwardRef(function (t, r) {
      let {
          id: a,
          invert: o,
          position: i = "bottom-right",
          hotkey: s = ["altKey", "KeyT"],
          expand: l,
          closeButton: d,
          className: u,
          offset: c,
          mobileOffset: p,
          theme: m = "light",
          richColors: h,
          duration: g,
          style: b,
          visibleToasts: x = 3,
          toastOptions: w,
          dir: E = v(),
          gap: T = 14,
          icons: C,
          customAriaLabel: k,
          containerAriaLabel: R = "Notifications",
        } = t,
        [P, S] = e.default.useState([]),
        A = e.default.useMemo(
          () => (a ? P.filter((t) => t.toasterId === a) : P.filter((t) => !t.toasterId)),
          [P, a],
        ),
        j = e.default.useMemo(
          () => Array.from(new Set([i].concat(A.filter((t) => t.position).map((t) => t.position)))),
          [A, i],
        ),
        [L, M] = e.default.useState([]),
        [O, D] = e.default.useState(!1),
        [N, B] = e.default.useState(!1),
        [z, H] = e.default.useState(
          "system" !== m
            ? m
            : "u" > typeof window &&
                window.matchMedia &&
                window.matchMedia("(prefers-color-scheme: dark)").matches
              ? "dark"
              : "light",
        ),
        $ = e.default.useRef(null),
        F = s.join("+").replace(/Key/g, "").replace(/Digit/g, ""),
        I = e.default.useRef(null),
        V = e.default.useRef(!1),
        Y = e.default.useCallback((t) => {
          S((e) => {
            var n;
            return (
              (null == (n = e.find((e) => e.id === t.id)) ? void 0 : n.delete) || f.dismiss(t.id),
              e.filter(({ id: e }) => e !== t.id)
            );
          });
        }, []);
      return (
        e.default.useEffect(
          () =>
            f.subscribe((t) => {
              t.dismiss
                ? requestAnimationFrame(() => {
                    S((e) => e.map((e) => (e.id === t.id ? { ...e, delete: !0 } : e)));
                  })
                : setTimeout(() => {
                    n.default.flushSync(() => {
                      S((e) => {
                        let n = e.findIndex((e) => e.id === t.id);
                        return -1 !== n
                          ? [...e.slice(0, n), { ...e[n], ...t }, ...e.slice(n + 1)]
                          : [t, ...e];
                      });
                    });
                  });
            }),
          [],
        ),
        e.default.useEffect(() => {
          if ("system" !== m) return void H(m);
          if (
            ("system" === m &&
              (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
                ? H("dark")
                : H("light")),
            "u" < typeof window)
          )
            return;
          let t = window.matchMedia("(prefers-color-scheme: dark)");
          try {
            t.addEventListener("change", ({ matches: t }) => {
              t ? H("dark") : H("light");
            });
          } catch (e) {
            t.addListener(({ matches: t }) => {
              try {
                t ? H("dark") : H("light");
              } catch (t) {
                console.error(t);
              }
            });
          }
        }, [m]),
        e.default.useEffect(() => {
          P.length <= 1 && D(!1);
        }, [P]),
        e.default.useEffect(() => {
          let t = (t) => {
            var e, n;
            (s.length > 0 &&
              s.every((e) => t[e] || t.code === e) &&
              (D(!0), null == (n = $.current) || n.focus()),
              "Escape" === t.code &&
                (document.activeElement === $.current ||
                  (null == (e = $.current) ? void 0 : e.contains(document.activeElement))) &&
                D(!1));
          };
          return (
            document.addEventListener("keydown", t),
            () => document.removeEventListener("keydown", t)
          );
        }, [s]),
        e.default.useEffect(() => {
          if ($.current)
            return () => {
              I.current &&
                (I.current.focus({ preventScroll: !0 }), (I.current = null), (V.current = !1));
            };
        }, [$.current]),
        e.default.createElement(
          "section",
          {
            ref: r,
            "aria-label": null != k ? k : `${R} ${F}`,
            tabIndex: -1,
            "aria-live": "polite",
            "aria-relevant": "additions text",
            "aria-atomic": "false",
            suppressHydrationWarning: !0,
            "data-react-aria-top-layer": !0,
          },
          j.map((n, r) => {
            var a;
            let i,
              [s, f] = n.split("-");
            return A.length
              ? e.default.createElement(
                  "ol",
                  {
                    key: n,
                    dir: "auto" === E ? v() : E,
                    tabIndex: -1,
                    ref: $,
                    className: u,
                    "data-sonner-toaster": !0,
                    "data-sonner-theme": z,
                    "data-y-position": s,
                    "data-x-position": f,
                    style: {
                      "--front-toast-height": `${(null == (a = L[0]) ? void 0 : a.height) || 0}px`,
                      "--width": "356px",
                      "--gap": `${T}px`,
                      ...b,
                      ...((i = {}),
                      [c, p].forEach((t, e) => {
                        let n = 1 === e,
                          r = n ? "--mobile-offset" : "--offset",
                          a = n ? "16px" : "24px";
                        function o(t) {
                          ["top", "right", "bottom", "left"].forEach((e) => {
                            i[`${r}-${e}`] = "number" == typeof t ? `${t}px` : t;
                          });
                        }
                        "number" == typeof t || "string" == typeof t
                          ? o(t)
                          : "object" == typeof t
                            ? ["top", "right", "bottom", "left"].forEach((e) => {
                                void 0 === t[e]
                                  ? (i[`${r}-${e}`] = a)
                                  : (i[`${r}-${e}`] = "number" == typeof t[e] ? `${t[e]}px` : t[e]);
                              })
                            : o(a);
                      }),
                      i),
                    },
                    onBlur: (t) => {
                      V.current &&
                        !t.currentTarget.contains(t.relatedTarget) &&
                        ((V.current = !1),
                        I.current && (I.current.focus({ preventScroll: !0 }), (I.current = null)));
                    },
                    onFocus: (t) => {
                      !(
                        t.target instanceof HTMLElement && "false" === t.target.dataset.dismissible
                      ) &&
                        (V.current || ((V.current = !0), (I.current = t.relatedTarget)));
                    },
                    onMouseEnter: () => D(!0),
                    onMouseMove: () => D(!0),
                    onMouseLeave: () => {
                      N || D(!1);
                    },
                    onDragEnd: () => D(!1),
                    onPointerDown: (t) => {
                      (t.target instanceof HTMLElement &&
                        "false" === t.target.dataset.dismissible) ||
                        B(!0);
                    },
                    onPointerUp: () => B(!1),
                  },
                  A.filter((t) => (!t.position && 0 === r) || t.position === n).map((r, a) => {
                    var i, s;
                    return e.default.createElement(y, {
                      key: r.id,
                      icons: C,
                      index: a,
                      toast: r,
                      defaultRichColors: h,
                      duration: null != (i = null == w ? void 0 : w.duration) ? i : g,
                      className: null == w ? void 0 : w.className,
                      descriptionClassName: null == w ? void 0 : w.descriptionClassName,
                      invert: o,
                      visibleToasts: x,
                      closeButton: null != (s = null == w ? void 0 : w.closeButton) ? s : d,
                      interacting: N,
                      position: n,
                      style: null == w ? void 0 : w.style,
                      unstyled: null == w ? void 0 : w.unstyled,
                      classNames: null == w ? void 0 : w.classNames,
                      cancelButtonStyle: null == w ? void 0 : w.cancelButtonStyle,
                      actionButtonStyle: null == w ? void 0 : w.actionButtonStyle,
                      closeButtonAriaLabel: null == w ? void 0 : w.closeButtonAriaLabel,
                      removeToast: Y,
                      toasts: A.filter((t) => t.position == r.position),
                      heights: L.filter((t) => t.position == r.position),
                      setHeights: M,
                      expandByDefault: l,
                      gap: T,
                      expanded: O,
                      swipeDirections: t.swipeDirections,
                    });
                  }),
                )
              : null;
          }),
        )
      );
    });
    t.s(["K", 0, b, "c", 0, m]);
  },
  746798,
  (t) => {
    "use strict";
    var e = t.i(843476),
      n = t.i(179862),
      r = t.i(271645),
      a = t.i(981140),
      o = t.i(820783),
      i = t.i(30030),
      s = t.i(726330),
      l = t.i(610772),
      d = t.i(853660),
      u = t.i(774606),
      c = t.i(296626),
      f = t.i(248425),
      p = t.i(991918),
      m = t.i(369340),
      h = t.i(934620),
      g = t.i(959411),
      y = Object.defineProperty,
      v = (t, e) => y(t, "name", { value: e, configurable: !0 }),
      [b, x] = (0, i.f)("Tooltip", [d.y]),
      w = (0, d.y)(),
      E = "tooltip.open",
      [T, C] = b("TooltipProvider"),
      k = v((t) => {
        let {
            __scopeTooltip: n,
            delayDuration: a = 700,
            skipDelayDuration: o = 300,
            disableHoverableContent: i = !1,
            children: s,
          } = t,
          l = r.useRef(!0),
          d = r.useRef(!1),
          u = r.useRef(0);
        return (
          r.useEffect(() => {
            let t = u.current;
            return () => window.clearTimeout(t);
          }, []),
          (0, e.jsx)(T, {
            scope: n,
            isOpenDelayedRef: l,
            delayDuration: a,
            onOpen: r.useCallback(() => {
              o <= 0 || (window.clearTimeout(u.current), (l.current = !1));
            }, [o]),
            onClose: r.useCallback(() => {
              o <= 0 ||
                (window.clearTimeout(u.current),
                (u.current = window.setTimeout(() => (l.current = !0), o)));
            }, [o]),
            isPointerInTransitRef: d,
            onPointerInTransitChange: r.useCallback((t) => {
              d.current = t;
            }, []),
            disableHoverableContent: i,
            children: s,
          })
        );
      }, "TooltipProvider"),
      R = "Tooltip",
      [P, S] = b(R),
      A = v((t) => {
        let {
            __scopeTooltip: n,
            children: a,
            open: o,
            defaultOpen: i,
            onOpenChange: s,
            disableHoverableContent: u,
            delayDuration: c,
          } = t,
          f = C(R, t.__scopeTooltip),
          p = w(n),
          [h, g] = r.useState(null),
          [y, b] = r.useState(void 0),
          x = (0, l.f)(),
          T = r.useRef(0),
          k = u ?? f.disableHoverableContent,
          S = c ?? f.delayDuration,
          A = r.useRef(!1),
          [j, L] = (0, m.f)({
            prop: o,
            defaultProp: i ?? !1,
            onChange: v((t) => {
              (t ? (f.onOpen(), document.dispatchEvent(new CustomEvent(E))) : f.onClose(), s?.(t));
            }, "onChange"),
            caller: R,
          }),
          M = r.useMemo(() => (j ? (A.current ? "delayed-open" : "instant-open") : "closed"), [j]),
          O = r.useCallback(() => {
            (window.clearTimeout(T.current), (T.current = 0), (A.current = !1), L(!0));
          }, [L]),
          D = r.useCallback(() => {
            (window.clearTimeout(T.current), (T.current = 0), L(!1));
          }, [L]),
          N = r.useCallback(() => {
            (window.clearTimeout(T.current),
              (T.current = window.setTimeout(() => {
                ((A.current = !0), L(!0), (T.current = 0));
              }, S)));
          }, [S, L]);
        return (
          r.useEffect(
            () => () => {
              T.current && (window.clearTimeout(T.current), (T.current = 0));
            },
            [],
          ),
          (0, e.jsx)(d.F, {
            ...p,
            children: (0, e.jsx)(P, {
              scope: n,
              contentId: y ?? x,
              setContentId: b,
              open: j,
              stateAttribute: M,
              trigger: h,
              onTriggerChange: g,
              onTriggerEnter: r.useCallback(() => {
                f.isOpenDelayedRef.current ? N() : O();
              }, [f.isOpenDelayedRef, N, O]),
              onTriggerLeave: r.useCallback(() => {
                k ? D() : (window.clearTimeout(T.current), (T.current = 0));
              }, [D, k]),
              onOpen: O,
              onClose: D,
              disableHoverableContent: k,
              children: a,
            }),
          })
        );
      }, "Tooltip"),
      j = "TooltipTrigger",
      L = r.forwardRef(
        v(function (t, n) {
          let { __scopeTooltip: i, ...s } = t,
            l = S(j, i),
            u = C(j, i),
            c = w(i),
            p = r.useRef(null),
            m = (0, o.j)(n, p, l.onTriggerChange),
            h = r.useRef(!1),
            g = r.useRef(!1),
            y = r.useCallback(() => (h.current = !1), []);
          return (
            r.useEffect(() => () => document.removeEventListener("pointerup", y), [y]),
            (0, e.jsx)(d.g, {
              asChild: !0,
              ...c,
              children: (0, e.jsx)(f.V.button, {
                "aria-describedby": l.open ? l.contentId : void 0,
                "data-state": l.stateAttribute,
                ...s,
                ref: m,
                onPointerMove: (0, a.f)(t.onPointerMove, (t) => {
                  "touch" !== t.pointerType &&
                    (g.current ||
                      u.isPointerInTransitRef.current ||
                      (l.onTriggerEnter(), (g.current = !0)));
                }),
                onPointerLeave: (0, a.f)(t.onPointerLeave, () => {
                  (l.onTriggerLeave(), (g.current = !1));
                }),
                onPointerDown: (0, a.f)(t.onPointerDown, () => {
                  (l.open && l.onClose(),
                    (h.current = !0),
                    document.addEventListener("pointerup", y, { once: !0 }));
                }),
                onFocus: (0, a.f)(t.onFocus, () => {
                  h.current || l.onOpen();
                }),
                onBlur: (0, a.f)(t.onBlur, l.onClose),
                onClick: (0, a.f)(t.onClick, l.onClose),
              }),
            })
          );
        }, "TooltipTrigger"),
      ),
      M = "TooltipPortal",
      [O, D] = b(M, { forceMount: void 0 }),
      N = v((t) => {
        let { __scopeTooltip: n, forceMount: r, children: a, container: o } = t,
          i = S(M, n);
        return (0, e.jsx)(O, {
          scope: n,
          forceMount: r,
          children: (0, e.jsx)(c.f, {
            present: r || i.open,
            children: (0, e.jsx)(u.f, { asChild: !0, container: o, children: a }),
          }),
        });
      }, "TooltipPortal"),
      B = "TooltipContent",
      z = r.forwardRef(
        v(function (t, n) {
          let r = D(B, t.__scopeTooltip),
            { forceMount: a = r.forceMount, side: o = "top", ...i } = t,
            s = S(B, t.__scopeTooltip);
          return (0, e.jsx)(c.f, {
            present: a || s.open,
            children: s.disableHoverableContent
              ? (0, e.jsx)(F, { side: o, ...i, ref: n })
              : (0, e.jsx)(H, { side: o, ...i, ref: n }),
          });
        }, "TooltipContent"),
      ),
      H = r.forwardRef(
        v(function (t, n) {
          let a = S(B, t.__scopeTooltip),
            i = C(B, t.__scopeTooltip),
            s = r.useRef(null),
            l = (0, o.j)(n, s),
            [d, u] = r.useState(null),
            { trigger: c, onClose: f } = a,
            p = s.current,
            { onPointerInTransitChange: m } = i,
            h = r.useCallback(() => {
              (u(null), m(!1));
            }, [m]),
            g = r.useCallback(
              (t, e) => {
                let n = t.currentTarget,
                  r = { x: t.clientX, y: t.clientY },
                  a = V(r, n.getBoundingClientRect());
                (u(X([...Y(r, a), ...W(e.getBoundingClientRect())])), m(!0));
              },
              [m],
            );
          return (
            r.useEffect(() => () => h(), [h]),
            r.useEffect(() => {
              if (c && p) {
                let t = v((t) => g(t, p), "handleTriggerLeave"),
                  e = v((t) => g(t, c), "handleContentLeave");
                return (
                  c.addEventListener("pointerleave", t),
                  p.addEventListener("pointerleave", e),
                  () => {
                    (c.removeEventListener("pointerleave", t),
                      p.removeEventListener("pointerleave", e));
                  }
                );
              }
            }, [c, p, g, h]),
            r.useEffect(() => {
              if (d) {
                let t = v((t) => {
                  let e = t.target,
                    n = { x: t.clientX, y: t.clientY },
                    r = c?.contains(e) || p?.contains(e),
                    a = !_(n, d);
                  r ? h() : a && (h(), f());
                }, "handleTrackPointerGrace");
                return (
                  document.addEventListener("pointermove", t),
                  () => document.removeEventListener("pointermove", t)
                );
              }
            }, [c, p, d, f, h]),
            (0, e.jsx)(F, { ...t, ref: l })
          );
        }, "TooltipContentHoverable"),
      ),
      $ = (0, p.createSlottable)("TooltipContent"),
      F = r.forwardRef(
        v(function (t, n) {
          let {
              __scopeTooltip: a,
              children: o,
              "aria-label": i,
              id: l,
              onEscapeKeyDown: u,
              onPointerDownOutside: c,
              ...f
            } = t,
            p = S(B, a),
            m = w(a),
            { onClose: y } = p;
          (r.useEffect(
            () => (document.addEventListener(E, y), () => document.removeEventListener(E, y)),
            [y],
          ),
            r.useEffect(() => {
              if (p.trigger) {
                let t = v((t) => {
                  t.target instanceof Node && t.target.contains(p.trigger) && y();
                }, "handleScroll");
                return (
                  window.addEventListener("scroll", t, { capture: !0 }),
                  () => window.removeEventListener("scroll", t, { capture: !0 })
                );
              }
            }, [p.trigger, y]));
          let { setContentId: b } = p;
          return (
            (0, h.f)(
              () => (
                b(l),
                () => {
                  b(void 0);
                }
              ),
              [l, b],
            ),
            (0, e.jsx)(s.V, {
              asChild: !0,
              disableOutsidePointerEvents: !1,
              onEscapeKeyDown: u,
              onPointerDownOutside: c,
              onFocusOutside: (t) => t.preventDefault(),
              onDismiss: y,
              children: (0, e.jsxs)(d.c, {
                "data-state": p.stateAttribute,
                role: i ? void 0 : "tooltip",
                id: i ? void 0 : p.contentId,
                ...m,
                ...f,
                ref: n,
                style: {
                  ...f.style,
                  "--radix-tooltip-content-transform-origin":
                    "var(--radix-popper-transform-origin)",
                  "--radix-tooltip-content-available-width": "var(--radix-popper-available-width)",
                  "--radix-tooltip-content-available-height":
                    "var(--radix-popper-available-height)",
                  "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
                  "--radix-tooltip-trigger-height": "var(--radix-popper-anchor-height)",
                },
                children: [
                  (0, e.jsx)($, { children: o }),
                  i ? (0, e.jsx)(g.F, { id: p.contentId, role: "tooltip", children: i }) : null,
                ],
              }),
            })
          );
        }, "TooltipContentImpl"),
      ),
      I = r.forwardRef(
        v(function (t, n) {
          let { __scopeTooltip: r, ...a } = t,
            o = w(r);
          return (0, e.jsx)(d.j, { ...o, ...a, ref: n });
        }, "TooltipArrow"),
      );
    function V(t, e) {
      let n = Math.abs(e.top - t.y),
        r = Math.abs(e.bottom - t.y),
        a = Math.abs(e.right - t.x),
        o = Math.abs(e.left - t.x);
      switch (Math.min(n, r, a, o)) {
        case o:
          return "left";
        case a:
          return "right";
        case n:
          return "top";
        case r:
          return "bottom";
        default:
          throw Error("unreachable");
      }
    }
    function Y(t, e, n = 5) {
      let r = [];
      switch (e) {
        case "top":
          r.push({ x: t.x - n, y: t.y + n }, { x: t.x + n, y: t.y + n });
          break;
        case "bottom":
          r.push({ x: t.x - n, y: t.y - n }, { x: t.x + n, y: t.y - n });
          break;
        case "left":
          r.push({ x: t.x + n, y: t.y - n }, { x: t.x + n, y: t.y + n });
          break;
        case "right":
          r.push({ x: t.x - n, y: t.y - n }, { x: t.x - n, y: t.y + n });
      }
      return r;
    }
    function W(t) {
      let { top: e, right: n, bottom: r, left: a } = t;
      return [
        { x: a, y: e },
        { x: n, y: e },
        { x: n, y: r },
        { x: a, y: r },
      ];
    }
    function _(t, e) {
      let { x: n, y: r } = t,
        a = !1;
      for (let t = 0, o = e.length - 1; t < e.length; o = t++) {
        let i = e[t],
          s = e[o],
          l = i.x,
          d = i.y,
          u = s.x,
          c = s.y;
        d > r != c > r && n < ((u - l) * (r - d)) / (c - d) + l && (a = !a);
      }
      return a;
    }
    function X(t) {
      let e = t.slice();
      return (
        e.sort((t, e) => (t.x < e.x ? -1 : t.x > e.x ? 1 : t.y < e.y ? -1 : 1 * !!(t.y > e.y))),
        U(e)
      );
    }
    function U(t) {
      if (t.length <= 1) return t.slice();
      let e = [];
      for (let n = 0; n < t.length; n++) {
        let r = t[n];
        for (; e.length >= 2; ) {
          let t = e[e.length - 1],
            n = e[e.length - 2];
          if ((t.x - n.x) * (r.y - n.y) >= (t.y - n.y) * (r.x - n.x)) e.pop();
          else break;
        }
        e.push(r);
      }
      e.pop();
      let n = [];
      for (let e = t.length - 1; e >= 0; e--) {
        let r = t[e];
        for (; n.length >= 2; ) {
          let t = n[n.length - 1],
            e = n[n.length - 2];
          if ((t.x - e.x) * (r.y - e.y) >= (t.y - e.y) * (r.x - e.x)) n.pop();
          else break;
        }
        n.push(r);
      }
      return (n.pop(), 1 === e.length && 1 === n.length && e[0].x === n[0].x && e[0].y === n[0].y)
        ? e
        : e.concat(n);
    }
    (v(V, "getExitSideFromRect"),
      v(Y, "getPaddedExitPoints"),
      v(W, "getPointsFromRect"),
      v(_, "isPointInPolygon"),
      v(X, "getHull"),
      v(U, "getHullPresorted"),
      t.s(
        [
          "Arrow",
          0,
          I,
          "Content",
          0,
          z,
          "Portal",
          0,
          N,
          "Provider",
          0,
          k,
          "Root",
          0,
          A,
          "Trigger",
          0,
          L,
        ],
        186336,
      ));
    var K = t.i(186336),
      K = K,
      q = K,
      G = K,
      J = K,
      Q = K,
      Z = K;
    t.s(
      [
        "Tooltip",
        0,
        function ({ ...t }) {
          return (0, e.jsx)(q.Root, { "data-slot": "tooltip", ...t });
        },
        "TooltipContent",
        0,
        function ({ className: t, sideOffset: r = 0, children: a, ...o }) {
          return (0, e.jsx)(J.Portal, {
            children: (0, e.jsxs)(Q.Content, {
              "data-slot": "tooltip-content",
              sideOffset: r,
              className: (0, n.f)(
                "z-50 inline-flex w-fit max-w-xs origin-(--radix-tooltip-content-transform-origin) items-center gap-1.5 rounded-md bg-foreground px-3 py-1.5 text-xs text-background has-data-[slot=kbd]:pr-1.5 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 **:data-[slot=kbd]:relative **:data-[slot=kbd]:isolate **:data-[slot=kbd]:z-50 **:data-[slot=kbd]:rounded-sm data-[state=delayed-open]:animate-in data-[state=delayed-open]:fade-in-0 data-[state=delayed-open]:zoom-in-95 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
                t,
              ),
              ...o,
              children: [
                a,
                (0, e.jsx)(Z.Arrow, {
                  className:
                    "z-50 size-2.5 translate-y-[calc(-50%_-_2px)] rotate-45 rounded-[2px] bg-foreground fill-foreground",
                }),
              ],
            }),
          });
        },
        "TooltipProvider",
        0,
        function ({ delayDuration: t = 0, ...n }) {
          return (0, e.jsx)(K.Provider, {
            "data-slot": "tooltip-provider",
            delayDuration: t,
            ...n,
          });
        },
        "TooltipTrigger",
        0,
        function ({ ...t }) {
          return (0, e.jsx)(G.Trigger, { "data-slot": "tooltip-trigger", ...t });
        },
      ],
      746798,
    );
  },
]);
