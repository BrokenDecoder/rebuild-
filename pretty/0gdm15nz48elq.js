(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  726330,
  30207,
  774606,
  (e) => {
    "use strict";
    var t,
      n = e.i(271645),
      r = e.i(981140),
      a = e.i(248425),
      s = e.i(820783);
    function i(e) {
      let t = n.useRef(e);
      return (
        n.useEffect(() => {
          t.current = e;
        }),
        n.useMemo(
          () =>
            (...e) =>
              t.current?.(...e),
          [],
        )
      );
    }
    ((0, Object.defineProperty)(i, "name", { value: "useCallbackRef", configurable: !0 }),
      e.s(["f", 0, i], 30207));
    var o = e.i(843476),
      u = Object.defineProperty,
      l = (e, t) => u(e, "name", { value: t, configurable: !0 }),
      c = "dismissableLayer.update",
      d = n.createContext({
        layers: new Set(),
        layersWithOutsidePointerEventsDisabled: new Set(),
        branches: new Set(),
        dismissableSurfaces: new Set(),
      }),
      f = n.forwardRef(
        l(function (e, u) {
          let {
              disableOutsidePointerEvents: f = !1,
              deferPointerDownOutside: m = !1,
              onEscapeKeyDown: h,
              onPointerDownOutside: y,
              onFocusOutside: g,
              onInteractOutside: E,
              onDismiss: w,
              ...S
            } = e,
            k = n.useContext(d),
            [O, C] = n.useState(null),
            T = O?.ownerDocument ?? globalThis?.document,
            [, P] = n.useState({}),
            N = (0, s.j)(u, C),
            L = Array.from(k.layers),
            [D] = [...k.layersWithOutsidePointerEventsDisabled].slice(-1),
            A = D ? L.indexOf(D) : -1,
            R = O ? L.indexOf(O) : -1,
            I = k.layersWithOutsidePointerEventsDisabled.size > 0,
            x = R >= A,
            M = n.useRef(!1),
            j = p(
              (e) => {
                (y?.(e), E?.(e), e.defaultPrevented || w?.());
              },
              {
                ownerDocument: T,
                deferPointerDownOutside: m,
                isDeferredPointerDownOutsideRef: M,
                dismissableSurfaces: k.dismissableSurfaces,
                shouldHandlePointerDownOutside: n.useCallback(
                  (e) => {
                    if (!(e instanceof Node)) return !1;
                    let t = [...k.branches].some((t) => t.contains(e));
                    return x && !t;
                  },
                  [k.branches, x],
                ),
              },
            ),
            U = v((e) => {
              if (m && M.current) return;
              let t = e.target;
              ![...k.branches].some((e) => e.contains(t)) &&
                (g?.(e), E?.(e), e.defaultPrevented || w?.());
            }, T),
            W = !!O && R === L.length - 1,
            z = i((e) => {
              "Escape" === e.key && (h?.(e), !e.defaultPrevented && w && (e.preventDefault(), w()));
            });
          return (
            n.useEffect(() => {
              if (W)
                return (
                  T.addEventListener("keydown", z, { capture: !0 }),
                  () => T.removeEventListener("keydown", z, { capture: !0 })
                );
            }, [T, W, z]),
            n.useEffect(() => {
              if (O)
                return (
                  f &&
                    (0 === k.layersWithOutsidePointerEventsDisabled.size &&
                      ((t = T.body.style.pointerEvents), (T.body.style.pointerEvents = "none")),
                    k.layersWithOutsidePointerEventsDisabled.add(O)),
                  k.layers.add(O),
                  b(),
                  () => {
                    f &&
                      (k.layersWithOutsidePointerEventsDisabled.delete(O),
                      0 === k.layersWithOutsidePointerEventsDisabled.size &&
                        (T.body.style.pointerEvents = t));
                  }
                );
            }, [O, T, f, k]),
            n.useEffect(
              () => () => {
                O && (k.layers.delete(O), k.layersWithOutsidePointerEventsDisabled.delete(O), b());
              },
              [O, k],
            ),
            n.useEffect(() => {
              let e = l(() => P({}), "handleUpdate");
              return (document.addEventListener(c, e), () => document.removeEventListener(c, e));
            }, []),
            (0, o.jsx)(a.V.div, {
              ...S,
              ref: N,
              style: { pointerEvents: I ? (x ? "auto" : "none") : void 0, ...e.style },
              onFocusCapture: (0, r.f)(e.onFocusCapture, U.onFocusCapture),
              onBlurCapture: (0, r.f)(e.onBlurCapture, U.onBlurCapture),
              onPointerDownCapture: (0, r.f)(e.onPointerDownCapture, j.onPointerDownCapture),
            })
          );
        }, "DismissableLayer"),
      );
    function m() {
      let e = n.useContext(d),
        [t, r] = n.useState(null);
      return (
        n.useEffect(() => {
          if (t)
            return (
              e.dismissableSurfaces.add(t),
              () => {
                e.dismissableSurfaces.delete(t);
              }
            );
        }, [t, e.dismissableSurfaces]),
        r
      );
    }
    l(m, "useDismissableLayerSurface");
    var h = l(() => !0, "IS_TRUE");
    function p(e, t) {
      let {
          ownerDocument: r = globalThis?.document,
          deferPointerDownOutside: a = !1,
          isDeferredPointerDownOutsideRef: s,
          dismissableSurfaces: o,
          shouldHandlePointerDownOutside: u = h,
        } = t,
        c = i(e),
        d = n.useRef(!1),
        f = n.useRef(!1),
        m = n.useRef(new Map()),
        p = n.useRef(() => {});
      return (
        n.useEffect(() => {
          function e() {
            ((f.current = !1), (s.current = !1), m.current.clear());
          }
          function t() {
            return Array.from(m.current.values()).some(Boolean);
          }
          function n(e) {
            if (!f.current) return;
            let t = e.target;
            ((t instanceof Node && [...o].some((e) => e.contains(t))) || m.current.set(e.type, !0),
              "click" === e.type &&
                window.setTimeout(() => {
                  f.current && p.current();
                }, 0));
          }
          function i(e) {
            f.current && m.current.set(e.type, !1);
          }
          (l(e, "resetOutsideInteraction"),
            l(t, "isOutsideInteractionIntercepted"),
            l(n, "handleInteractionCapture"),
            l(i, "handleInteractionBubble"));
          let h = l((n) => {
              if (n.target && !d.current) {
                let i = function () {
                  r.removeEventListener("click", p.current);
                  let n = t();
                  (e(), n || y("dismissableLayer.pointerDownOutside", c, o, { discrete: !0 }));
                };
                if ((l(i, "handleAndDispatchPointerDownOutsideEvent"), !u(n.target))) {
                  (r.removeEventListener("click", p.current), e(), (d.current = !1));
                  return;
                }
                let o = { originalEvent: n };
                ((f.current = !0),
                  (s.current = a && 0 === n.button),
                  m.current.clear(),
                  a && 0 === n.button
                    ? (r.removeEventListener("click", p.current),
                      (p.current = i),
                      r.addEventListener("click", p.current, { once: !0 }))
                    : i());
              } else (r.removeEventListener("click", p.current), e());
              d.current = !1;
            }, "handlePointerDown"),
            v = ["pointerup", "mousedown", "mouseup", "touchstart", "touchend", "click"];
          for (let e of v) (r.addEventListener(e, n, !0), r.addEventListener(e, i));
          let b = window.setTimeout(() => {
            r.addEventListener("pointerdown", h);
          }, 0);
          return () => {
            for (let e of (window.clearTimeout(b),
            r.removeEventListener("pointerdown", h),
            r.removeEventListener("click", p.current),
            v))
              (r.removeEventListener(e, n, !0), r.removeEventListener(e, i));
          };
        }, [r, c, a, s, o, u]),
        { onPointerDownCapture: l(() => (d.current = !0), "onPointerDownCapture") }
      );
    }
    function v(e, t = globalThis?.document) {
      let r = i(e),
        a = n.useRef(!1);
      return (
        n.useEffect(() => {
          let e = l((e) => {
            e.target &&
              !a.current &&
              y("dismissableLayer.focusOutside", r, { originalEvent: e }, { discrete: !1 });
          }, "handleFocus");
          return (t.addEventListener("focusin", e), () => t.removeEventListener("focusin", e));
        }, [t, r]),
        {
          onFocusCapture: l(() => (a.current = !0), "onFocusCapture"),
          onBlurCapture: l(() => (a.current = !1), "onBlurCapture"),
        }
      );
    }
    function b() {
      let e = new CustomEvent(c);
      document.dispatchEvent(e);
    }
    function y(e, t, n, { discrete: r }) {
      let s = n.originalEvent.target,
        i = new CustomEvent(e, { bubbles: !1, cancelable: !0, detail: n });
      (t && s.addEventListener(e, t, { once: !0 }), r ? (0, a.u)(s, i) : s.dispatchEvent(i));
    }
    (l(p, "usePointerDownOutside"),
      l(v, "useFocusOutside"),
      l(b, "dispatchUpdate"),
      l(y, "handleAndDispatchCustomEvent"),
      e.s(["V", 0, f, "y", 0, m], 726330));
    var g = e.i(174080),
      E = e.i(934620),
      w = Object.defineProperty,
      S = n.forwardRef(
        w(
          function (e, t) {
            let { container: r, ...s } = e,
              [i, u] = n.useState(!1);
            (0, E.f)(() => u(!0), []);
            let l = r || (i && globalThis?.document?.body);
            return l ? g.createPortal((0, o.jsx)(a.V.div, { ...s, ref: t }), l) : null;
          },
          "name",
          { value: "Portal", configurable: !0 },
        ),
      );
    e.s(["f", 0, S], 774606);
  },
  610772,
  (e) => {
    "use strict";
    var t = e.i(271645),
      n = e.i(934620),
      r = Object.defineProperty,
      a = t[" useId ".trim().toString()] || (() => void 0),
      s = 0;
    function i(e) {
      let [r, i] = t.useState(a());
      return (
        (0, n.f)(() => {
          e || i((e) => e ?? String(s++));
        }, [e]),
        e || (r ? `radix-${r}` : "")
      );
    }
    (r(i, "name", { value: "useId", configurable: !0 }), e.s(["f", 0, i]));
  },
  296626,
  (e) => {
    "use strict";
    var t = e.i(271645),
      n = e.i(934620),
      r = Object.defineProperty,
      a = (e, t) => r(e, "name", { value: t, configurable: !0 });
    function s(e, n) {
      return t.useReducer((e, t) => n[e][t] ?? e, e);
    }
    a(s, "useStateMachine");
    var i = a((e) => {
      let { present: n, children: r } = e,
        a = o(n),
        s = "function" == typeof r ? r({ present: a.isPresent }) : t.Children.only(r),
        i = l(a.ref, d(s));
      return "function" == typeof r || a.isPresent ? t.cloneElement(s, { ref: i }) : null;
    }, "Presence");
    function o(e) {
      let [r, i] = t.useState(),
        o = t.useRef(null),
        u = t.useRef(e),
        l = t.useRef("none"),
        d = t.useRef(void 0),
        [f, m] = s(e ? "mounted" : "unmounted", {
          mounted: { UNMOUNT: "unmounted", ANIMATION_OUT: "unmountSuspended" },
          unmountSuspended: { MOUNT: "mounted", ANIMATION_END: "unmounted" },
          unmounted: { MOUNT: "mounted" },
        });
      return (
        t.useEffect(() => {
          "mounted" === f
            ? ((l.current = d.current ?? c(o.current)), (d.current = void 0))
            : (l.current = "none");
        }, [f]),
        (0, n.f)(() => {
          let t = o.current,
            n = u.current;
          if (n !== e) {
            let r = l.current,
              a = c(t);
            (e
              ? ((d.current = a), m("MOUNT"))
              : "none" === a || t?.display === "none"
                ? m("UNMOUNT")
                : n && r !== a
                  ? m("ANIMATION_OUT")
                  : m("UNMOUNT"),
              (u.current = e));
          }
        }, [e, m]),
        (0, n.f)(() => {
          if (r) {
            let e,
              t = r.ownerDocument.defaultView ?? window,
              n = a((n) => {
                let a = c(o.current).includes(CSS.escape(n.animationName));
                if (n.target === r && a && (m("ANIMATION_END"), !u.current)) {
                  let n = r.style.animationFillMode;
                  ((r.style.animationFillMode = "forwards"),
                    (e = t.setTimeout(() => {
                      "forwards" === r.style.animationFillMode && (r.style.animationFillMode = n);
                    })));
                }
              }, "handleAnimationEnd"),
              s = a((e) => {
                e.target === r && (l.current = c(o.current));
              }, "handleAnimationStart");
            return (
              r.addEventListener("animationstart", s),
              r.addEventListener("animationcancel", n),
              r.addEventListener("animationend", n),
              () => {
                (t.clearTimeout(e),
                  r.removeEventListener("animationstart", s),
                  r.removeEventListener("animationcancel", n),
                  r.removeEventListener("animationend", n));
              }
            );
          }
          m("ANIMATION_END");
        }, [r, m]),
        {
          isPresent: ["mounted", "unmountSuspended"].includes(f),
          ref: t.useCallback((e) => {
            if (e) {
              let t = getComputedStyle(e);
              ((o.current = t), (d.current = c(t)));
            } else o.current = null;
            i(e);
          }, []),
        }
      );
    }
    function u(e, t) {
      if ("function" == typeof e) return e(t);
      null != e && (e.current = t);
    }
    function l(...e) {
      let n = t.useRef(e);
      return (
        (n.current = e),
        t.useCallback((e) => {
          let t = n.current,
            r = !1,
            a = t.map((t) => {
              let n = u(t, e);
              return (r || "function" != typeof n || (r = !0), n);
            });
          if (r)
            return () => {
              for (let e = 0; e < a.length; e++) {
                let n = a[e];
                "function" == typeof n ? n() : u(t[e], null);
              }
            };
        }, [])
      );
    }
    function c(e) {
      return e?.animationName || "none";
    }
    function d(e) {
      let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get,
        n = t && "isReactWarning" in t && t.isReactWarning;
      return n
        ? e.ref
        : (n =
              (t = Object.getOwnPropertyDescriptor(e, "ref")?.get) &&
              "isReactWarning" in t &&
              t.isReactWarning)
          ? e.props.ref
          : e.props.ref || e.ref;
    }
    (a(o, "usePresence"),
      a(u, "setRef"),
      a(l, "useStableComposedRefs"),
      a(c, "getAnimationName"),
      a(d, "getElementRef"),
      e.s(["f", 0, i]));
  },
  635804,
  (e) => {
    "use strict";
    var t = e.i(271645),
      n = e.i(934620);
    function r(e) {
      let [r, a] = t.useState(void 0);
      return (
        (0, n.f)(() => {
          if (e) {
            a({ width: e.offsetWidth, height: e.offsetHeight });
            let t = new ResizeObserver((t) => {
              let n, r;
              if (!Array.isArray(t) || !t.length) return;
              let s = t[0];
              if ("borderBoxSize" in s) {
                let e = s.borderBoxSize,
                  t = Array.isArray(e) ? e[0] : e;
                ((n = t.inlineSize), (r = t.blockSize));
              } else ((n = e.offsetWidth), (r = e.offsetHeight));
              a({ width: n, height: r });
            });
            return (t.observe(e, { box: "border-box" }), () => t.unobserve(e));
          }
          a(void 0);
        }, [e]),
        r
      );
    }
    ((0, Object.defineProperty)(r, "name", { value: "useSize", configurable: !0 }),
      e.s(["f", 0, r]));
  },
  363178,
  (e) => {
    "use strict";
    var t = e.i(271645),
      n = (e, t, n, r, a, s, i, o) => {
        let u = document.documentElement,
          l = ["light", "dark"];
        function c(t) {
          var n;
          ((Array.isArray(e) ? e : [e]).forEach((e) => {
            let n = "class" === e,
              r = n && s ? a.map((e) => s[e] || e) : a;
            n
              ? (u.classList.remove(...r), u.classList.add(s && s[t] ? s[t] : t))
              : u.setAttribute(e, t);
          }),
            (n = t),
            o && l.includes(n) && (u.style.colorScheme = n));
        }
        if (r) c(r);
        else
          try {
            let e = localStorage.getItem(t) || n,
              r =
                i && "system" === e
                  ? window.matchMedia("(prefers-color-scheme: dark)").matches
                    ? "dark"
                    : "light"
                  : e;
            c(r);
          } catch (e) {}
      },
      r = ["light", "dark"],
      a = "(prefers-color-scheme: dark)",
      s = "u" < typeof window,
      i = t.createContext(void 0),
      o = { setTheme: (e) => {}, themes: [] },
      u = ["light", "dark"],
      l = ({
        forcedTheme: e,
        disableTransitionOnChange: n = !1,
        enableSystem: s = !0,
        enableColorScheme: o = !0,
        storageKey: l = "theme",
        themes: h = u,
        defaultTheme: p = s ? "system" : "light",
        attribute: v = "data-theme",
        value: b,
        children: y,
        nonce: g,
        scriptProps: E,
      }) => {
        let [w, S] = t.useState(() => d(l, p)),
          [k, O] = t.useState(() => ("system" === w ? m() : w)),
          C = b ? Object.values(b) : h,
          T = t.useCallback(
            (e) => {
              let t = e;
              if (!t) return;
              "system" === e && s && (t = m());
              let a = b ? b[t] : t,
                i = n ? f(g) : null,
                u = document.documentElement,
                l = (e) => {
                  "class" === e
                    ? (u.classList.remove(...C), a && u.classList.add(a))
                    : e.startsWith("data-") && (a ? u.setAttribute(e, a) : u.removeAttribute(e));
                };
              if ((Array.isArray(v) ? v.forEach(l) : l(v), o)) {
                let e = r.includes(p) ? p : null,
                  n = r.includes(t) ? t : e;
                u.style.colorScheme = n;
              }
              null == i || i();
            },
            [g],
          ),
          P = t.useCallback(
            (e) => {
              let t = "function" == typeof e ? e(w) : e;
              S(t);
              try {
                localStorage.setItem(l, t);
              } catch (e) {}
            },
            [w],
          ),
          N = t.useCallback(
            (t) => {
              (O(m(t)), "system" === w && s && !e && T("system"));
            },
            [w, e],
          );
        (t.useEffect(() => {
          let e = window.matchMedia(a);
          return (e.addListener(N), N(e), () => e.removeListener(N));
        }, [N]),
          t.useEffect(() => {
            let e = (e) => {
              e.key === l && (e.newValue ? S(e.newValue) : P(p));
            };
            return (
              window.addEventListener("storage", e),
              () => window.removeEventListener("storage", e)
            );
          }, [P]),
          t.useEffect(() => {
            T(null != e ? e : w);
          }, [e, w]));
        let L = t.useMemo(
          () => ({
            theme: w,
            setTheme: P,
            forcedTheme: e,
            resolvedTheme: "system" === w ? k : w,
            themes: s ? [...h, "system"] : h,
            systemTheme: s ? k : void 0,
          }),
          [w, P, e, k, s, h],
        );
        return t.createElement(
          i.Provider,
          { value: L },
          t.createElement(c, {
            forcedTheme: e,
            storageKey: l,
            attribute: v,
            enableSystem: s,
            enableColorScheme: o,
            defaultTheme: p,
            value: b,
            themes: h,
            nonce: g,
            scriptProps: E,
          }),
          y,
        );
      },
      c = t.memo(
        ({
          forcedTheme: e,
          storageKey: r,
          attribute: a,
          enableSystem: s,
          enableColorScheme: i,
          defaultTheme: o,
          value: u,
          themes: l,
          nonce: c,
          scriptProps: d,
        }) => {
          let f = JSON.stringify([a, r, o, e, l, u, s, i]).slice(1, -1);
          return t.createElement("script", {
            ...d,
            suppressHydrationWarning: !0,
            nonce: "u" < typeof window ? c : "",
            dangerouslySetInnerHTML: { __html: `(${n.toString()})(${f})` },
          });
        },
      ),
      d = (e, t) => {
        let n;
        if (!s) {
          try {
            n = localStorage.getItem(e) || void 0;
          } catch (e) {}
          return n || t;
        }
      },
      f = (e) => {
        let t = document.createElement("style");
        return (
          e && t.setAttribute("nonce", e),
          t.appendChild(
            document.createTextNode(
              "*,*::before,*::after{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}",
            ),
          ),
          document.head.appendChild(t),
          () => {
            (window.getComputedStyle(document.body),
              setTimeout(() => {
                document.head.removeChild(t);
              }, 1));
          }
        );
      },
      m = (e) => (e || (e = window.matchMedia(a)), e.matches ? "dark" : "light");
    e.s([
      "J",
      0,
      (e) =>
        t.useContext(i)
          ? t.createElement(t.Fragment, null, e.children)
          : t.createElement(l, { ...e }),
      "i",
      0,
      () => {
        var e;
        return null != (e = t.useContext(i)) ? e : o;
      },
    ]);
  },
  618566,
  (e, t, n) => {
    t.exports = e.r(976562);
  },
  400124,
  (e) => {
    "use strict";
    var t = e.i(271645);
    let n = [
        {
          id: "terracotta",
          label: "Terracotta",
          swatch: "oklch(0.57 0.17 38)",
          swatchDark: "oklch(0.68 0.16 40)",
        },
        {
          id: "signal",
          label: "Signal",
          swatch: "oklch(0.54 0.165 132)",
          swatchDark: "oklch(0.89 0.2 124)",
        },
        {
          id: "graphite",
          label: "Graphite",
          swatch: "oklch(0.3 0 0)",
          swatchDark: "oklch(0.95 0 0)",
        },
        {
          id: "ember",
          label: "Ember",
          swatch: "oklch(0.575 0.19 40)",
          swatchDark: "oklch(0.7 0.18 42)",
        },
        {
          id: "amber",
          label: "Amber",
          swatch: "oklch(0.76 0.16 72)",
          swatchDark: "oklch(0.8 0.15 76)",
        },
        {
          id: "moss",
          label: "Moss",
          swatch: "oklch(0.54 0.13 150)",
          swatchDark: "oklch(0.74 0.15 152)",
        },
        {
          id: "teal",
          label: "Teal",
          swatch: "oklch(0.54 0.1 195)",
          swatchDark: "oklch(0.76 0.11 190)",
        },
        {
          id: "rose",
          label: "Rose",
          swatch: "oklch(0.58 0.2 12)",
          swatchDark: "oklch(0.72 0.17 10)",
        },
      ],
      r = [
        { id: "neutral", label: "Neutral", hint: "Pure greys" },
        { id: "warm", label: "Warm", hint: "Paper and stone" },
        { id: "cool", label: "Cool", hint: "A hint of slate" },
      ],
      a = [
        { id: "sharp", label: "Sharp" },
        { id: "default", label: "Default" },
        { id: "round", label: "Round" },
      ],
      s = { accent: "terracotta", tone: "warm", radius: "default", motion: "full" },
      i = "nous-appearance",
      o = `(function(){try{var d=${JSON.stringify(s)};var s=JSON.parse(localStorage.getItem(${JSON.stringify(i)})||"{}");var e=document.documentElement;for(var k in d){e.setAttribute("data-"+k,typeof s[k]==="string"?s[k]:d[k])}}catch(_){}})()`,
      u = {
        accent: n.map((e) => e.id),
        tone: r.map((e) => e.id),
        radius: a.map((e) => e.id),
        motion: ["full", "reduced"],
      };
    function l(e) {
      let t = { ...s };
      if (!e || "object" != typeof e) return t;
      for (let n of Object.keys(u)) {
        let r = e[n];
        "string" == typeof r && u[n].includes(r) && (t[n] = r);
      }
      return t;
    }
    function c() {
      try {
        return l(JSON.parse(localStorage.getItem(i) || "{}"));
      } catch {
        return s;
      }
    }
    function d(e) {
      try {
        e ? localStorage.setItem(i, JSON.stringify(e)) : localStorage.removeItem(i);
      } catch {}
    }
    function f(e) {
      let t = document.documentElement;
      for (let [n, r] of Object.entries(e)) t.setAttribute(`data-${n}`, r);
    }
    let m = new Set(),
      h = null;
    function p(e) {
      m.add(e);
      let t = (t) => {
        (t.key === i || null === t.key) && (f((h = c())), e());
      };
      return (
        window.addEventListener("storage", t),
        () => {
          (m.delete(e), window.removeEventListener("storage", t));
        }
      );
    }
    let v = () => (h ??= c()),
      b = () => s;
    e.s([
      "ACCENTS",
      0,
      n,
      "RADII",
      0,
      a,
      "TONES",
      0,
      r,
      "appearanceScript",
      0,
      o,
      "useAppearance",
      0,
      function () {
        let e = (0, t.useSyncExternalStore)(p, v, b);
        return {
          appearance: e,
          set: (0, t.useCallback)((e) => {
            (f((h = l({ ...v(), ...e }))), d(h), m.forEach((e) => e()));
          }, []),
          reset: (0, t.useCallback)(() => {
            (f((h = s)), d(null), m.forEach((e) => e()));
          }, []),
        };
      },
    ]);
  },
  286001,
  (e) => {
    "use strict";
    var t = e.i(618566),
      n = e.i(271645);
    e.s([
      "PageBeacon",
      0,
      function () {
        let e = (0, t.usePathname)(),
          r = (0, n.useRef)(!0);
        return (
          (0, n.useEffect)(() => {
            let t = navigator;
            if (t.globalPrivacyControl || "1" === t.doNotTrack) return;
            let n = { p: e };
            if (r.current) {
              if (((r.current = !1), document.referrer))
                try {
                  n.r = new URL(document.referrer).origin;
                } catch {}
              let e = new URLSearchParams(location.search).get("utm_source");
              e && (n.s = e);
            }
            let a = JSON.stringify(n);
            try {
              t.sendBeacon?.("/api/t", new Blob([a], { type: "text/plain" })) ||
                fetch("/api/t", { method: "POST", body: a, keepalive: !0 }).catch(() => {});
            } catch {}
          }, [e]),
          null
        );
      },
    ]);
  },
  427423,
  (e) => {
    "use strict";
    var t = e.i(843476),
      n = e.i(363178);
    e.s([
      "ThemeProvider",
      0,
      function ({ children: e }) {
        return (0, t.jsx)(n.J, {
          attribute: "class",
          defaultTheme: "light",
          enableSystem: !0,
          disableTransitionOnChange: !0,
          children: e,
        });
      },
    ]);
  },
  713354,
  (e) => {
    "use strict";
    var t = e.i(843476),
      n = e.i(363178),
      r = e.i(846696),
      a = e.i(108164);
    e.s([
      "Toaster",
      0,
      ({ ...e }) => {
        let { theme: s = "system" } = (0, n.i)();
        return (0, t.jsx)(r.K, {
          theme: s,
          className: "toaster group",
          icons: {
            success: (0, t.jsx)(a.Id, { className: "size-4" }),
            info: (0, t.jsx)(a.QR, { className: "size-4" }),
            warning: (0, t.jsx)(a.eU, { className: "size-4" }),
            error: (0, t.jsx)(a.qb, { className: "size-4" }),
            loading: (0, t.jsx)(a.eN, { className: "size-4 animate-spin" }),
          },
          style: {
            "--normal-bg": "var(--popover)",
            "--normal-text": "var(--popover-foreground)",
            "--normal-border": "var(--border)",
            "--border-radius": "var(--radius)",
          },
          toastOptions: { classNames: { toast: "cn-toast" } },
          ...e,
        });
      },
    ]);
  },
]);
