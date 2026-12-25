(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  981140,
  (e) => {
    "use strict";
    var t = Object.defineProperty,
      r = (e, r) => t(e, "name", { value: r, configurable: !0 }),
      n = !!("u" > typeof window && window.document && window.document.createElement);
    function l(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
      return r(function (r) {
        if ((e?.(r), !1 === n || !r || !r.defaultPrevented)) return t?.(r);
      }, "handleEvent");
    }
    function o(e) {
      if (!n) throw Error("Cannot access document outside of the DOM");
      return e?.ownerDocument ?? document;
    }
    function i(e) {
      return "IFRAME" === e.tagName;
    }
    (r(l, "composeEventHandlers"),
      r(function (e) {
        if (!n) throw Error("Cannot access window outside of the DOM");
        return e?.ownerDocument?.defaultView ?? window;
      }, "getOwnerWindow"),
      r(o, "getOwnerDocument"),
      r(function e(t, r = !1) {
        let { activeElement: n } = o(t);
        if (!n?.nodeName) return null;
        if (i(n) && n.contentDocument) return e(n.contentDocument.body, r);
        if (r) {
          let e = n.getAttribute("aria-activedescendant");
          if (e) {
            let t = o(n).getElementById(e);
            if (t) return t;
          }
        }
        return n;
      }, "getActiveElement"),
      r(i, "isFrame"),
      e.s(["f", 0, l]));
  },
  705844,
  (e) => {
    "use strict";
    e.s(["f", 0, !1]);
  },
  30030,
  (e) => {
    "use strict";
    var t = e.i(271645),
      r = e.i(843476),
      n = Object.defineProperty,
      l = (e, t) => n(e, "name", { value: t, configurable: !0 });
    function o(e, n = []) {
      let a = [];
      function s(n, o) {
        let i = t.createContext(o);
        i.displayName = n + "Context";
        let s = a.length;
        a = [...a, o];
        let c = l((n) => {
          let { scope: l, children: o, ...a } = n,
            c = l?.[e]?.[s] || i,
            u = t.useMemo(() => a, Object.values(a));
          return (0, r.jsx)(c.Provider, { value: u, children: o });
        }, "Provider");
        function u(r, l, a = {}) {
          let { optional: c = !1 } = a,
            f = l?.[e]?.[s] || i,
            d = t.useContext(f);
          if (d) return d;
          if (void 0 !== o) return o;
          if (!c) throw Error(`\`${r}\` must be used within \`${n}\``);
        }
        return ((c.displayName = n + "Provider"), l(u, "useContext"), [c, u]);
      }
      l(s, "createContext");
      let c = l(() => {
        let r = a.map((e) => t.createContext(e));
        return l(function (n) {
          let l = n?.[e] || r;
          return t.useMemo(() => ({ [`__scope${e}`]: { ...n, [e]: l } }), [n, l]);
        }, "useScope");
      }, "createScope");
      return ((c.scopeName = e), [s, i(c, ...n)]);
    }
    function i(...e) {
      let r = e[0];
      if (1 === e.length) return r;
      let n = l(() => {
        let n = e.map((e) => ({ useScope: e(), scopeName: e.scopeName }));
        return l(function (e) {
          let l = n.reduce((t, { useScope: r, scopeName: n }) => {
            let l = r(e)[`__scope${n}`];
            return { ...t, ...l };
          }, {});
          return t.useMemo(() => ({ [`__scope${r.scopeName}`]: l }), [l]);
        }, "useComposedScopes");
      }, "createScope");
      return ((n.scopeName = r.scopeName), n);
    }
    (l(function (e, n) {
      let o = t.createContext(n);
      o.displayName = e + "Context";
      let i = l((e) => {
        let { children: n, ...l } = e,
          i = t.useMemo(() => l, Object.values(l));
        return (0, r.jsx)(o.Provider, { value: i, children: n });
      }, "Provider");
      function a(r, l = {}) {
        let { optional: i = !1 } = l,
          s = t.useContext(o);
        if (s) return s;
        if (void 0 !== n) return n;
        if (!i) throw Error(`\`${r}\` must be used within \`${e}\``);
      }
      return ((i.displayName = e + "Provider"), l(a, "useContext"), [i, a]);
    }, "createContext"),
      l(o, "createContextScope"),
      l(i, "composeContextScopes"),
      e.s(["f", 0, o]));
  },
  248425,
  (e) => {
    "use strict";
    var t = e.i(271645),
      r = e.i(174080),
      n = e.i(991918),
      l = e.i(843476),
      o = Object.defineProperty,
      i = [
        "a",
        "button",
        "div",
        "form",
        "h2",
        "h3",
        "img",
        "input",
        "label",
        "li",
        "nav",
        "ol",
        "p",
        "select",
        "span",
        "svg",
        "ul",
      ].reduce((e, r) => {
        let o = (0, n.createSlot)(`Primitive.${r}`),
          i = t.forwardRef((e, t) => {
            let { asChild: n, ...i } = e;
            return (
              "u" > typeof window && (window[Symbol.for("radix-ui")] = !0),
              (0, l.jsx)(n ? o : r, { ...i, ref: t })
            );
          });
        return ((i.displayName = `Primitive.${r}`), { ...e, [r]: i });
      }, {});
    function a(e, t) {
      e && r.flushSync(() => e.dispatchEvent(t));
    }
    (o(a, "name", { value: "dispatchDiscreteCustomEvent", configurable: !0 }),
      e.s(["V", 0, i, "u", 0, a]));
  },
  991918,
  820783,
  (e) => {
    "use strict";
    var t = e.i(271645),
      r = Object.defineProperty,
      n = (e, t) => r(e, "name", { value: t, configurable: !0 });
    function l(e, t) {
      if ("function" == typeof e) return e(t);
      null != e && (e.current = t);
    }
    function o(...e) {
      return (t) => {
        let r = !1,
          n = e.map((e) => {
            let n = l(e, t);
            return (r || "function" != typeof n || (r = !0), n);
          });
        if (r)
          return () => {
            for (let t = 0; t < n.length; t++) {
              let r = n[t];
              "function" == typeof r ? r() : l(e[t], null);
            }
          };
      };
    }
    function i(...e) {
      return t.useCallback(o(...e), e);
    }
    (n(l, "setRef"),
      n(o, "composeRefs"),
      n(i, "useComposedRefs"),
      e.s(["Q", 0, o, "j", 0, i], 820783));
    var a = Object.defineProperty,
      s = (e, t) => a(e, "name", { value: t, configurable: !0 });
    function c(e) {
      let r = t.forwardRef((r, n) => {
        let { children: l, ...o } = r,
          a = null,
          s = !1,
          c = [];
        (w(l) && "function" == typeof A && (l = A(l._payload)),
          t.Children.forEach(l, (e) => {
            if (g(e)) {
              s = !0;
              let t = "child" in e.props ? e.props.child : e.props.children;
              (w(t) && "function" == typeof A && (t = A(t._payload)),
                (a = p(e, t)),
                c.push(a?.props?.children));
            } else c.push(e);
          }),
          a
            ? (a = t.cloneElement(a, void 0, c))
            : !s && 1 === t.Children.count(l) && t.isValidElement(l) && (a = l));
        let u = a ? m(a) : void 0,
          f = i(n, u);
        if (!a) {
          if (l || 0 === l) throw Error(s ? x(e) : v(e));
          return l;
        }
        let d = h(o, a.props ?? {});
        return (a.type !== t.Fragment && (d.ref = n ? f : u), t.cloneElement(a, d));
      });
      return ((r.displayName = `${e}.Slot`), r);
    }
    s(c, "createSlot");
    var u = c("Slot"),
      f = Symbol.for("radix.slottable");
    function d(e) {
      let t = s((e) => ("child" in e ? e.children(e.child) : e.children), "Slottable");
      return ((t.displayName = `${e}.Slottable`), (t.__radixId = f), t);
    }
    s(d, "createSlottable");
    var p = s((e, r) => {
      if ("child" in e.props) {
        let r = e.props.child;
        return t.isValidElement(r)
          ? t.cloneElement(r, void 0, e.props.children(r.props.children))
          : null;
      }
      return t.isValidElement(r) ? r : null;
    }, "getSlottableElementFromSlottable");
    function h(e, t) {
      let r = { ...t };
      for (let n in t) {
        let l = e[n],
          o = t[n];
        /^on[A-Z]/.test(n)
          ? l && o
            ? (r[n] = (...e) => {
                let t = o(...e);
                return (l(...e), t);
              })
            : l && (r[n] = l)
          : "style" === n
            ? (r[n] = { ...l, ...o })
            : "className" === n && (r[n] = [l, o].filter(Boolean).join(" "));
      }
      return { ...e, ...r };
    }
    function m(e) {
      let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get,
        r = t && "isReactWarning" in t && t.isReactWarning;
      return r
        ? e.ref
        : (r =
              (t = Object.getOwnPropertyDescriptor(e, "ref")?.get) &&
              "isReactWarning" in t &&
              t.isReactWarning)
          ? e.props.ref
          : e.props.ref || e.ref;
    }
    function g(e) {
      return (
        t.isValidElement(e) &&
        "function" == typeof e.type &&
        "__radixId" in e.type &&
        e.type.__radixId === f
      );
    }
    (s(h, "mergeProps"), s(m, "getElementRef"), s(g, "isSlottable"));
    var b = Symbol.for("react.lazy");
    function w(e) {
      return (
        null != e &&
        "object" == typeof e &&
        "$$typeof" in e &&
        e.$$typeof === b &&
        "_payload" in e &&
        y(e._payload)
      );
    }
    function y(e) {
      return "object" == typeof e && null !== e && "then" in e;
    }
    (s(w, "isLazyComponent"), s(y, "isPromiseLike"));
    var v = s(
        (e) =>
          `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`,
        "createSlotError",
      ),
      x = s(
        (e) =>
          `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`,
        "createSlottableError",
      ),
      A = t[" use ".trim().toString()];
    e.s(["Root", 0, u, "createSlot", 0, c, "createSlottable", 0, d], 991918);
  },
  369340,
  (e) => {
    "use strict";
    var t = e.i(271645),
      r = e.i(705844),
      n = e.i(934620),
      l = Object.defineProperty,
      o = t[" useEffectEvent ".trim().toString()],
      i = t[" useInsertionEffect ".trim().toString()];
    function a(e) {
      if ("function" == typeof o) return o(e);
      let r = t.useRef(() => {
        throw Error("Cannot call an event handler while rendering.");
      });
      return (
        "function" == typeof i
          ? i(() => {
              r.current = e;
            })
          : (0, n.f)(() => {
              r.current = e;
            }),
        t.useMemo(
          () =>
            (...e) =>
              r.current?.(...e),
          [],
        )
      );
    }
    l(a, "name", { value: "useEffectEvent", configurable: !0 });
    var s = Object.defineProperty,
      c = (e, t) => s(e, "name", { value: t, configurable: !0 }),
      u = t[" useInsertionEffect ".trim().toString()] || n.f;
    function f({ prop: e, defaultProp: n, onChange: l = c(() => {}, "onChange"), caller: o }) {
      let [i, a, s] = d({ defaultProp: n, onChange: l }),
        u = void 0 !== e,
        h = u ? e : i;
      if (r.f) {
        let r = t.useRef(void 0 !== e);
        t.useEffect(() => {
          let e = r.current;
          if (e !== u) {
            let t = u ? "controlled" : "uncontrolled";
            console.warn(
              `${o} is changing from ${e ? "controlled" : "uncontrolled"} to ${t}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`,
            );
          }
          r.current = u;
        }, [u, o]);
      }
      return [
        h,
        t.useCallback(
          (t) => {
            if (u) {
              let r = p(t) ? t(e) : t;
              r !== e && s.current?.(r);
            } else a(t);
          },
          [u, e, a, s],
        ),
      ];
    }
    function d({ defaultProp: e, onChange: r }) {
      let [n, l] = t.useState(e),
        o = t.useRef(n),
        i = t.useRef(r);
      return (
        u(() => {
          i.current = r;
        }, [r]),
        t.useEffect(() => {
          o.current !== n && (i.current?.(n), (o.current = n));
        }, [n, o]),
        [n, l, i]
      );
    }
    function p(e) {
      return "function" == typeof e;
    }
    (c(f, "useControllableState"), c(d, "useUncontrolledState"), c(p, "isFunction"));
    var h = Symbol("RADIX:SYNC_STATE");
    (c(function (e, n, l, o) {
      let { prop: i, defaultProp: s, onChange: c, caller: u } = n,
        f = void 0 !== i,
        d = a(c);
      if (r.f) {
        let e = t.useRef(void 0 !== i);
        t.useEffect(() => {
          let t = e.current;
          if (t !== f) {
            let e = f ? "controlled" : "uncontrolled";
            console.warn(
              `${u} is changing from ${t ? "controlled" : "uncontrolled"} to ${e}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`,
            );
          }
          e.current = f;
        }, [f, u]);
      }
      let p = [{ ...l, state: s }];
      o && p.push(o);
      let [m, g] = t.useReducer(
          (t, r) => {
            if (r.type === h) return { ...t, state: r.state };
            let n = e(t, r);
            return (f && !Object.is(n.state, t.state) && d(n.state), n);
          },
          ...p,
        ),
        b = m.state,
        w = t.useRef(b);
      t.useEffect(() => {
        w.current !== b && ((w.current = b), f || d(b));
      }, [b, w, f]);
      let y = t.useMemo(() => (void 0 !== i ? { ...m, state: i } : m), [m, i]);
      return (
        t.useEffect(() => {
          f && !Object.is(i, m.state) && g({ type: h, state: i });
        }, [i, m.state, f]),
        [y, g]
      );
    }, "useControllableStateReducer"),
      e.s(["f", 0, f], 369340));
  },
  934620,
  (e) => {
    "use strict";
    var t = e.i(271645),
      r = globalThis?.document ? t.useLayoutEffect : () => {};
    e.s(["f", 0, r]);
  },
  179862,
  (e) => {
    "use strict";
    let t,
      r,
      n,
      l,
      o,
      i,
      a,
      s,
      c,
      u,
      f,
      d,
      p,
      h,
      m = (e, t = 0) => {
        let r = new Int32Array(e.length);
        for (let n = 0; n < e.length; n++) r[n] = e.charCodeAt(n) - 48 - t;
        return r;
      },
      g = (e) => {
        let t = new Int32Array(e.length + 1);
        for (let r = 0; r < e.length; r++) t[r + 1] = t[r] + e[r];
        return t;
      },
      b = (e) => {
        let t = new Int32Array(e.length),
          r = 0;
        for (let n = 0; n < e.length; n++) {
          let l = e.charCodeAt(n) - 48;
          ((r += (l >>> 1) ^ -(1 & l)), (t[n] = r));
        }
        return t;
      },
      w = g(
        m(
          "E0500002005282000000002000150000020021820000011200000003022202000300004200120000200420001200021200301200010400162000010000220021010:2192001200220012000220012000200200200400010200040000000000400200108200110100000022010313000162002000020020012020080213000228200000000082000000000120002000120020020040101020300130001001010",
        ),
      ),
      y = g(
        m(
          ":11111111211111119311546544411119731869:671397415686432441111111111161114151214313433415:78311132233313187211117221449443411141111151152226611131111112212518142224214215421421542142424242516171151615616347111111111197911327451111111111111111111113134714133513411111311111111111111111111112444411111342312715245411117:3",
        ),
      ),
      v = (() => {
        let e = w.length - 1,
          t = new Int32Array(e);
        for (let r = e - 1; r >= 0; r--) {
          let e = 1,
            n = r + 1;
          for (let l = w[r]; l < w[r + 1]; l++) ((e += t[n]), (n += t[n]));
          t[r] = e;
        }
        let r = new Int32Array(w[e]),
          n = 0;
        for (let l = 0; l < e; l++) {
          let e = l + 1;
          for (let o = w[l]; o < w[l + 1]; o++) ((r[n++] = e), (e += t[e]));
        }
        return r;
      })(),
      x = m(
        "02000000000000900<=0?000B000F00F00ŏI0J0LNPRTVX0000]_a00000000000000000000000rst0000000zŏ00000000000ŏ0000000ŏ00000000000000000000000000000000000000000000000000000000000000Ë000000000000000000000Þ000000000000000000ð0000000ø0ùúûüýþÿĀāĂăĄąĆ000000000000000000000000000000000000000000ħ0ĨĪ00000000000000000000ļĽ00000Ŭ000000",
        1,
      ),
      A = g(m("123333359346463635126536711576")),
      C = m(
        "93203242332583253248325D>E?F@03263243255B:032523853:0325B:8GA032542H<C=12727B:0328432553;D>E?3257D>032585:0325B:;0328B:032",
      ),
      E = m(
        "012113445661666666789111:5;;;;;;;;444;;;:62999<1161=62>>?61:21@ABCD4446996:64E:::;:?::64:F114GHHIHHHHIHH1HH1HH1HHHHHH::EEJ4444::EE4444441691;644444114244444:;K6666555555555555555999666664444444444444444444444226?6:66644L9M?D:111::::6DE199",
      ),
      k = b(
        "020200202020020020020020020020200200200200200200200002020202001003040106000200200200200200200200200200200200200200200200200200200200200200200200200200200200020020020020020020002020200202002002002002002002002002002020002002020020200220200200200200200200200200200200020020020000200020002000200200200020020020002000200200200020020202002020202000200200020022000200200020020002002000200220002002000200W0Z00020020002002020002002000200g0j0002002000200200020020002002000200200020020002000200002000002002002002002000200020000200002002002002002002002020020020200200200200200200200200202020020020020020020020020002002002020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020002002002002002002000200200200200200200200200200020202020002000200020002002002002000020200200",
      ),
      I = (() => {
        let e = new Int32Array(319).fill(-1),
          t = b(
            "02422242:222222242224222242442222222422222244442242226224222426222422442462222422622222222626222462242622422622422424242422222222422222222242422222222222222222622442224222222222222224424442262222222222222222222226224222424242422224422422422222",
          ),
          r = b(
            "02222222222222222222202222222222222222222222221422222222222222222222222222222222222Y\\222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222221422222222222222222222222222222222222222Ŀł222222222222222222",
          );
        for (let n = 0; n < t.length; n++) e[t[n]] = r[n];
        return e;
      })(),
      S =
        "container |break-after- all auto avoid avoid-page column left page right|break-before- all auto avoid avoid-page column left page right|break-inside-a uto void void-column void-page|box-decoration- clone slice|box- border content| contents flow-root hidden table table-caption table-cell table-column table-column-group table-footer-group table-header-group table-row table-row-group| not-sr-only sr-only|float- end left none right start|clear- both end left none right start|isolat e ion-auto|overflow- auto clip hidden scroll visible|overflow-x- auto clip hidden scroll visible|overflow-y- auto clip hidden scroll visible|overscroll- auto contain none|overscroll-x- auto contain none|overscroll-y- auto contain none| absolute fixed relative static sticky| collapse invisible visible|justify- around baseline between center center-safe end end-safe evenly normal start stretch|justify-items- center center-safe end end-safe normal start stretch|justify-self- auto center center-safe end end-safe start stretch|items- baseline baseline-last center center-safe end end-safe start stretch|self- auto baseline baseline-last center center-safe end end-safe start stretch|place-content- around baseline between center center-safe end end-safe evenly start stretch|place-items- baseline center center-safe end end-safe start stretch|place-self- auto center center-safe end end-safe start stretch| antialiased subpixel-antialiased| italic not-italic|normal-nums |ordinal |slashed-zero | lining-nums oldstyle-nums| proportional-nums tabular-nums| diagonal-fractions stacked-fractions| no-underline overline| capitalize lowercase normal-case uppercase|truncate |whitespace- break-spaces normal nowrap pre pre-line pre-wrap|break- all keep normal words|wrap- anywhere break-word normal|hyphens- auto manual none|mix-blend- color color-burn color-dodge darken difference exclusion hard-light hue lighten luminosity multiply normal overlay plus-darker plus-lighter saturation screen soft-light|table- auto fixed|caption- bottom top|backface- hidden visible|appearance- auto none|scheme- dark light light-dark normal only-dark only-light|field-sizing- content fixed|pointer-events- auto none|resize  -none -x -y|snap- align-none center end start|snap- always normal|snap- both none x y|snap- mandatory proximity|touch- auto manipulation none|touch-pan- left right x|touch-pan- down up y|touch-pinch-zoom |select- all auto none text|forced-color-adjust- auto none| normal size| baseline bottom middle sub super text-bottom text-top top| bounce none ping pulse spin| auto square video| auto fr max min px|none | auto full px| fixed local scroll|clip- border content padding text|origin- border content padding| bottom bottom-left bottom-right center left left-bottom left-top right right-bottom right-top top top-left top-right| no-repeat repeat repeat-round repeat-space repeat-x repeat-y| auto contain cover| gradient-to-b gradient-to-bl gradient-to-br gradient-to-l gradient-to-r gradient-to-t gradient-to-tl gradient-to-tr none|blend- color color-burn color-dodge darken difference exclusion hard-light hue lighten luminosity multiply normal overlay saturation screen soft-light|to- b bl br l r t tl tr| auto dvh fit full lh lvh max min px screen svh| dashed dotted double hidden none solid| collapse separate|px |auto |full | content none strict| inline-size size|layout |paint |style | around baseline between center center-safe end end-safe evenly normal start stretch| alias all-scroll auto cell col-resize context-menu copy crosshair default e-resize ew-resize grab grabbing help move n-resize ne-resize nesw-resize no-drop none not-allowed ns-resize nw-resize nwse-resize pointer progress row-resize s-resize se-resize sw-resize text vertical-text w-resize wait zoom-in zoom-out| dashed dotted double solid wavy| auto from-font|reverse |initial | in in-out initial linear out| col col-reverse row row-reverse| nowrap wrap wrap-reverse| auto initial none| black bold extrabold extralight light medium normal semibold thin| condensed expanded extra-condensed extra-expanded normal semi-condensed semi-expanded ultra-condensed ultra-expanded|flow- col col-dense dense row row-dense| none subgrid| auto dvh dvw fit full lh lvh lvw max min px screen svh svw| block flex grid table| auto dvw fit full lvw max min px screen svw| loose none normal px relaxed snug tight|through |item | inside outside| decimal disc none| auto px| clip-border clip-content clip-fill clip-padding clip-stroke clip-view no-clip| add exclude intersect subtract| alpha luminance match|origin- border content fill padding stroke view|type- alpha luminance| circle ellipse| closest-corner closest-side farthest-corner farthest-side|at- bottom bottom-left bottom-right center left left-bottom left-top right right-bottom right-top top top-left top-right| dvh fit full lh lvh max min none px screen svh| auto dvh dvw fit full lh lvh lvw max min none px screen svh svw| dvw fit full lvw max min none px screen svw| auto dvh dvw fit full lvh lvw max min none prose px svh svw| auto dvh dvw fit full lvh lvw max min none px screen svh svw| contain cover fill none scale-down| first last none| distant dramatic midrange near none normal|inset | full none|3d | auto smooth|gutter- auto both stable| auto none thin| inner none| auto dvh dvw fit full lvh lvw max min px svh svw|base | center end justify left right start| clip ellipsis| balance nowrap pretty wrap| normal tight tighter wide wider widest| cpu gpu none| 3d flat| all colors none opacity shadow transform| discrete normal| full px| auto dvh dvw fit full lvh lvw max min px screen svh svw| auto contents scroll transform"
          .split("|")
          .map((e) => {
            let t = e.split(" "),
              r = t.shift();
            for (let e = 0; e < t.length; e++) t[e] = r + t[e];
            return t;
          }),
      z = b(
        "0000000000000000000000000000000000000000000000000000000000000262242:6@200000006:240B428:4422400002046044222426220026642642462026224222824220022400000000\\00N222422242222222224062242222222422226264222422222222222222442804222422222222222222222222220<4<0204260002444020204224422",
      ),
      M = b(
        "ɠ222222222222222222222222222222222222222222222222222222222222˕4222226>ʶ22ʷʺʷ2ʸʷ42ʴ2ʓ22>621422ɶ222ɹɼɷɺɷɺ22ɱ42222ɨ2ɧ26622ɘɓ244ƸƵ222]d24242ǖǓƚÄȫ2263ȨȥȨ2222222ǣ222222222222222222ǂƽ2ƾƵ2222222422222ƜƑ22222222222222222222144Ŧţ22Ţş222222222222222222222ĸ2ı68ĦģĦɡŰ4Ġ«®ĝ822ĔđĔ2ē2222622",
      ),
      j = b(
        "02222222222222222222222222222222222222222222222222222222222222222202022222222222EH2200IL021042222Y\\222IL0cf2e10j2222U00X202[^2y0000120|{~22:22|22222222222G000qOVI00000}2>40000B00000I¨©000¬00000000000000021M®­00°000000000000000000000222HGHa1º222¿2À2222ÉÌ000­°2±",
      ),
      N = new Int32Array(995),
      R = new Int32Array(995),
      $ = new Int32Array(995),
      O = "",
      H = new Int32Array(1038);
    {
      let e = new Map(),
        t = 0,
        r = 0;
      for (let n = 0; n < z.length; n++)
        for (let l of S[j[n]]) {
          let o = e.get(l);
          (void 0 === o &&
            ((o = t++), e.set(l, o), (H[2 * o] = O.length), (H[2 * o + 1] = l.length), (O += l)),
            (N[r] = z[n]),
            (R[r] = M[n]),
            ($[r] = o),
            r++);
        }
    }
    let D = b("0b2N:222@R>F@286¦2@H2D266226FB22B2>BD\\6N22222Z222D222p"),
      P = g(m("1::24444432:442:44:44>222222:44:4421322511111311111114")),
      _ = b(
        "24A;33N=C@H4A;33N=C@<27;83:;8393NQ:3NQʰ222ˉºŴŽ2R2=18cƴÅŇ=cĞÛC1ƈǝȈ:ħ25=11D3A@4=<1;1DEr25;11B3?<6;:371BCn9@7=<8192>2E121@9@EHE@9>2T25511<398454131<=V25511<398454131<=ƧNž2Đå242L222290000f22500ɛ000ǘ222",
      ),
      B = m("ĳ"),
      U = m("");
    var F,
      T = {
        GROUP_COUNT: 384,
        customValidatorNames: [],
        edgeStart: w,
        labelStart: y,
        labelText:
          "@containerabcdefghinlmoprstunderlineviawzccentlignnimatespectuto-colsrowsaglorightnessckdrop-sisbcontrastfiltergrayscalehue-rotateinvertopacityslurrightnessaturateepia-coniclinearpositionradialsizeockurrderttom-belrstxyespacing-xyaretoursorlnt-umnsendspantartainentrasteividerop-shadowurationcorationlay-xyasendillexontromlter-featuresstretchapr-xyayscaleidow-colsrowsue-rotatedentlinesetvert-beringsxyeshadoweiadingftnest-clamp-imageabein-lrstxyskx--b-coniclpositionrsizet-x-y-fromto-fromto-inearfromto-fromto-adialfromto-fromtofromtofromtofromtoblockhinlinew-screenesblockhinlinewbjectpacityrutlinederigin-offsetbelrstxyesrspective-originaceholderioghtng-offsettateundedw-xyz-belrstlreseslr-endspantartaturatecepiahizekewpace-taleroll-xyz-barmpbelrstxyesbelrstxyes-thumbrackadowrink-xyxyartrokeabextora-shadowpckingnsformitionlate-xyz-offsetill-changeoom",
        edgeTarget: v,
        nodeGroup: x,
        nodeVlist: I,
        vlistPat: A,
        vlistOps: C,
        vlistRef: E,
        vlistGroup: k,
        litAnchor: N,
        litGroup: R,
        litPool: $,
        poolOffsets: H,
        poolText: O,
        adjGid: D,
        adjStart: P,
        adjTgt: _,
        patGid: B,
        patTgt: U,
        postfixLookupGroups: m("1"),
        orderSensitiveModifiers:
          "* ** after backdrop before details-content file first-letter first-line marker placeholder selection",
      };
    let V = "line" in Error(),
      L = (e, t, r) => {
        let n = 0x811c9dc5;
        for (let l = t; l < r; l++) n = Math.imul(n ^ e.charCodeAt(l), 0x1000193);
        return n;
      },
      W = (e, t, r) => {
        let n = r - t,
          l = Math.imul(n, 0x9e3779b1) ^ e.charCodeAt(t);
        if (n > 3) {
          let o = n >> 2,
            i = n >> 1;
          l =
            Math.imul(
              (l = Math.imul(
                l ^ (e.charCodeAt(t + 1) << 8) ^ (e.charCodeAt(t + 2) << 16) ^ e.charCodeAt(t + o),
                0x85ebca6b,
              )) ^
                (e.charCodeAt(t + i) << 8) ^
                (e.charCodeAt(t + i + o) << 16) ^
                e.charCodeAt(r - 3),
              0xc2b2ae35,
            ) ^
            ((e.charCodeAt(r - 2) << 8) ^ (e.charCodeAt(r - 1) << 16));
          for (let n = t + 3, o = r - 4; n < t + 8 && n < o; n++, o--)
            l = Math.imul(l ^ e.charCodeAt(n) ^ (e.charCodeAt(o) << 8), 0x1000193);
        }
        return l ^ (l >>> 15);
      },
      G = (e, t) => {
        if (!e) return "";
        if ("string" == typeof e) return e;
        let r = "";
        if ("number" == typeof e.length && (!t || Array.isArray(e))) {
          for (let n = 0; n < e.length; n++) {
            let l = e[n];
            if (!l) continue;
            let o = "string" == typeof l ? l : G(l, t);
            o && (r && (r += " "), (r += o));
          }
          return r;
        }
        if (t) {
          if ("number" == typeof e) return "" + e;
          if ("object" == typeof e) for (let t in e) e[t] && (r && (r += " "), (r += t));
        }
        return r;
      },
      q = function () {
        return ((e, t) => {
          let r = "";
          for (let n = 0; n < e.length; n++) {
            let l = e[n];
            if (!l) continue;
            let o = "string" == typeof l ? l : G(l, t);
            o && (r && (r += " "), (r += o));
          }
          return r;
        })(arguments, !1);
      },
      K = ((e, t = {}) => {
        let {
            GROUP_COUNT: r,
            edgeStart: n,
            labelStart: l,
            labelText: o,
            edgeTarget: i,
            nodeGroup: a,
            nodeVlist: s,
            vlistPat: c,
            vlistOps: u,
            vlistRef: f,
            vlistGroup: d,
            litAnchor: p,
            litGroup: h,
            litPool: m,
            poolOffsets: g,
            poolText: b,
            adjGid: w,
            adjStart: y,
            adjTgt: v,
            patGid: x,
            patTgt: A,
            postfixLookupGroups: C,
            customValidatorNames: E,
            orderSensitiveModifiers: k,
          } = e,
          I = new Int32Array(r).fill(-1);
        for (let e = 0; e < w.length; e++) I[w[e]] = e;
        let S = 0;
        for (let e = 0; e + 1 < y.length; e++) {
          let t = y[e + 1] - y[e];
          t > S && (S = t);
        }
        let z = 32;
        for (; z < 2 * (1 + S + x.length); ) z <<= 1;
        let M = new Int32Array(f.length + 1);
        for (let e = 0; e < f.length; e++) M[e + 1] = M[e] + c[f[e] + 1] - c[f[e]];
        let j = new Uint8Array(r);
        for (let e = 0; e < C.length; e++) j[C[e]] = 1;
        let N = new Uint8Array(n.length - 1),
          R = 0,
          $ = !0;
        for (let e = 0; e < p.length; e++) {
          N[p[e]] = 1;
          let t = g[2 * m[e] + 1];
          t > R && (R = t);
          let r = b.charCodeAt(g[2 * m[e]]);
          (91 === r || 40 === r) && ($ = !1);
        }
        let O = 1;
        for (; O < 2 * p.length; ) O <<= 1;
        let H = new Int32Array(O).fill(-1);
        for (let e = 0; e < p.length; e++) {
          let t = g[2 * m[e]],
            r = (L(b, t, t + g[2 * m[e] + 1]) ^ Math.imul(p[e], 0x9e3779b1)) & (O - 1);
          for (; -1 !== H[r]; ) r = (r + 1) & (O - 1);
          H[r] = e;
        }
        let D = (e, t, r, n) => {
            let l = (L(t, r, n) ^ Math.imul(e, 0x9e3779b1)) & (O - 1),
              o = n - r;
            for (;;) {
              let n = H[l];
              if (-1 === n) return -1;
              if (p[n] === e && g[2 * m[n] + 1] === o) {
                let e = g[2 * m[n]],
                  l = !0;
                for (let n = 0; n < o; n++)
                  if (b.charCodeAt(e + n) !== t.charCodeAt(r + n)) {
                    l = !1;
                    break;
                  }
                if (l) return h[n];
              }
              l = (l + 1) & (O - 1);
            }
          },
          P = t.cacheSize ?? 8192,
          _ = t.prefix ?? e.prefix ?? "",
          B = "" === _ ? "" : _ + ":",
          U = B.length,
          F = (E ?? []).map((e) => {
            let t;
            if (!t) throw Error("cn: missing validator " + e);
            return t;
          }),
          T =
            /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
          G = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/,
          K = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
          Q =
            /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
          X = 0,
          Y = -1,
          Z = -1,
          J = -1,
          ee = -1,
          et = (e) =>
            (e >= 97 && e <= 122) || (e >= 65 && e <= 90) || (e >= 48 && e <= 57) || 95 === e,
          er = (e) => /\s/.test(String.fromCharCode(e)),
          en = (e, t, r) => {
            if (((X = 0), (Y = -1), r - t < 3)) return;
            let n = e.charCodeAt(t),
              l = e.charCodeAt(r - 1);
            if (91 === n && 93 === l) X = 1;
            else {
              if (40 !== n || 41 !== l) return;
              X = 2;
            }
            ((J = t + 1), (ee = r - 1));
            let o = t + 1;
            if (et(e.charCodeAt(o))) {
              for (o++; o < r - 1; ) {
                let t = e.charCodeAt(o);
                if (!et(t) && 45 !== t) break;
                o++;
              }
              o < r - 2 && 58 === e.charCodeAt(o) && ((Y = t + 1), (Z = o), (J = o + 1));
            }
          },
          el = (e, t, r, n) => {
            if (r - t !== n.length) return !1;
            for (let r = 0; r < n.length; r++)
              if (e.charCodeAt(t + r) !== n.charCodeAt(r)) return !1;
            return !0;
          },
          eo = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/,
          ei = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
          ea = (e) => !!e && !Number.isNaN(Number(e)),
          es = [1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2],
          ec =
            "length|number|number weight|family-name|position percentage|length size bg-size|image url|shadow|length|family-name|position percentage|length size bg-size|image url|shadow|number weight"
              .split("|")
              .map((e) => e.split(" ")),
          eu = [2, 3, 1, 0, 0, 0, 4, 5, 0, 0, 0, 0, 0, 1, 1],
          ef = (e, t, r, n) => {
            if (e >= 10) {
              if (e >= 25) return F[e - 25](t.slice(r, n));
              let l = e - 10;
              if (X !== es[l]) return !1;
              if (Y >= 0) {
                for (let e of ec[l]) if (el(t, Y, Z, e)) return !0;
                return !1;
              }
              switch (eu[l]) {
                case 0:
                  return !1;
                case 1:
                  return !0;
                case 2: {
                  let e = t.slice(J, ee);
                  return T.test(e) && !G.test(e);
                }
                case 3:
                  return ea(t.slice(J, ee));
                case 4:
                  return Q.test(t.slice(J, ee));
                default:
                  return K.test(t.slice(J, ee));
              }
            }
            switch (e) {
              case 0:
                return !0;
              case 1:
                return 0 === X;
              case 2:
                return 1 === X;
              case 3:
                return 2 === X;
              case 4:
                return eo.test(t.slice(r, n));
              case 5:
                return ea(t.slice(r, n));
              case 6: {
                let e = t.slice(r, n);
                return !!e && Number.isInteger(Number(e));
              }
              case 7:
                return n > r && 37 === t.charCodeAt(n - 1) && ea(t.slice(r, n - 1));
              case 8:
                return ei.test(t.slice(r, n));
              default:
                if (n - r < 11 || !el(t, r, r + 10, "@container")) return !1;
                if (47 === t.charCodeAt(r + 10)) return n - r >= 12;
                let l = t.charCodeAt(r + 11);
                return (
                  (115 === l && n - r >= 17 && el(t, r + 10, r + 16, "-size/")) ||
                  (110 === l && n - r >= 19 && el(t, r + 10, r + 18, "-normal/"))
                );
            }
          },
          ed = new Set("string" == typeof k ? k.split(" ") : k),
          ep = (e, t, r, n, l, o) => {
            let i = L(t, r, n) ^ (0x9e3779b9 * !!l),
              a = e.get(i);
            if (void 0 !== a)
              e: for (let e = 0; e < a.length; e++) {
                let o = a[e];
                if (o.imp === l && o.k.length === n - r) {
                  for (let e = 0; e < o.k.length; e++)
                    if (o.k.charCodeAt(e) !== t.charCodeAt(r + e)) continue e;
                  return o.id;
                }
              }
            else e.set(i, (a = []));
            let s = t.slice(r, n),
              c = o(s);
            return (a.push({ k: s, imp: l, id: c }), c);
          },
          eh = new Map(),
          em = new Map(),
          eg = 2,
          eb = (e, t) => {
            let r = [],
              n = 0,
              l = 0,
              o = 0;
            for (let t = 0; t < e.length; t++) {
              let i = e.charCodeAt(t);
              0 === n && 0 === l && 58 === i
                ? (r.push(e.slice(o, t)), (o = t + 1))
                : 91 === i
                  ? n++
                  : 93 === i
                    ? n--
                    : 40 === i
                      ? l++
                      : 41 === i && l--;
            }
            r.push(e.slice(o));
            let i = r[0];
            if (r.length > 1) {
              let e = [],
                t = [];
              for (let n of r)
                91 === n.charCodeAt(0) || ed.has(n)
                  ? (t.length && (e.push(...t.sort()), (t = [])), e.push(n))
                  : t.push(n);
              (t.length && e.push(...t.sort()), (i = e.join(":")));
            }
            let a = t ? i + " !" : i,
              s = em.get(a);
            return (void 0 === s && em.set(a, (s = eg++)), s);
          },
          ew = new Map(),
          ey = r,
          ev = r + 4096,
          ex = () => ey++,
          eA = new Int32Array(8192),
          eC = Array(8192).fill(null),
          eE = new Int32Array(8192),
          ek = new Int32Array(8192),
          eI = new Uint8Array(8192),
          eS = 0,
          ez = (e, t, r, n, l, o, i, a) => {
            let s = e;
            if (null !== eC[e])
              if (null === eC[1 | e]) s = 1 | e;
              else {
                if ((3 & eS++) != 0) return;
                s = e | ((eS >> 2) & 1);
              }
            ((eC[s] = t.slice(r, n)), (eA[s] = l), (eE[s] = o), (ek[s] = i), (eI[s] = a));
          },
          eM = 256,
          ej = [new Int32Array(256), new Int32Array(eM), new Int32Array(eM), new Int32Array(eM)],
          [eN, eR, e$, eO] = ej,
          eH = new Uint8Array(eM),
          eD = new Uint8Array(eM),
          eP = () => {
            ((eM *= 2),
              (ej = ej.map((e) => {
                let t = new Int32Array(eM);
                return (t.set(e), t);
              })),
              ([eN, eR, e$, eO] = ej));
            let e = new Uint8Array(eM);
            (e.set(eH), (eH = e), (eD = new Uint8Array(eM)));
          },
          e_ = 64,
          eB = new Int32Array(64),
          eU = new Int32Array(e_),
          eF = new Int32Array(r),
          eT = 2048,
          eV = 21,
          eL = new Float64Array(2048),
          eW = new Int32Array(eT),
          eG = 0,
          eq = (e, t) => {
            if (0 === e && t < r) return eF[t] === eG ? 1 : ((eF[t] = eG), 0);
            let n = 2097152 * e + t + 1,
              l = Math.imul(n, 0x9e3779b1) >>> eV;
            for (; eW[l] === eG; ) {
              if (eL[l] === n) return 1;
              l = (l + 1) & (eT - 1);
            }
            return ((eL[l] = n), (eW[l] = eG), 0);
          },
          eK = (e, t, r, n, l) => {
            if (r - t >= 2 && 91 === e.charCodeAt(t) && 93 === e.charCodeAt(r - 1)) {
              let n = -1;
              for (let l = t + 1; l < r - 1; l++)
                if (58 === e.charCodeAt(l)) {
                  n = l;
                  break;
                }
              return -1 === n || n === t + 1 ? -1 : ep(ew, e, t + 1, n, 0, ex);
            }
            if (n >= 0 && a[n] >= 0) return a[n];
            for (let t = l - 1; t >= 0; t--) {
              let n = eU[t];
              if (n > r) continue;
              let l = eB[t],
                o = r - n;
              if (1 === N[l] && o > 0 && o <= R) {
                let t = e.charCodeAt(n);
                if (!1 === $ || (91 !== t && 40 !== t)) {
                  let t = D(l, e, n, r);
                  if (t >= 0) return t;
                }
              }
              let i = s[l];
              if (i < 0) continue;
              let a = f[i],
                p = c[a],
                h = c[a + 1];
              if (p === h) continue;
              en(e, n, r);
              let m = M[i] - p;
              for (let t = p; t < h; t++) if (ef(u[t], e, n, r)) return d[m + t];
            }
            return -1;
          },
          eQ = (e) => {
            let t = e.length,
              a = 0,
              c = 0,
              u = !1;
            ((eg > 4096 || eh.size > 4096) &&
              ((eh = new Map()), (em = new Map()), (eg = 2), eC.fill(null)),
              ey > ev && ((ew = new Map()), (ey = r), eC.fill(null)));
            let f = 0;
            for (; f < t; ) {
              let d,
                p = e.charCodeAt(f);
              if (32 === p || (p >= 9 && p <= 13) || (p >= 160 && er(p))) {
                (32 !== p && (u = !0), f++);
                continue;
              }
              let h = f,
                m = 0;
              for (; f < t; ) {
                if ((p = e.charCodeAt(f)) <= 32) {
                  if (32 === p) break;
                  if (p >= 9 && p <= 13) {
                    u = !0;
                    break;
                  }
                } else if (p >= 160 && er(p)) {
                  u = !0;
                  break;
                }
                ((m = Math.imul(m ^ p, 0x1000193)), f++);
              }
              let g = f,
                b = g - h;
              a === eM && eP();
              let w = a++;
              ((eN[w] = h), (eR[w] = g), (c += b));
              let y = (m ^= Math.imul(b, 0x9e3779b1)) ^ (m >>> 15),
                v = 8190 & y;
              {
                let t = -1;
                if (
                  (eA[v] === y && null !== eC[v] && eC[v].length === b
                    ? (t = v)
                    : eA[1 | v] === y &&
                      null !== eC[1 | v] &&
                      eC[1 | v].length === b &&
                      (t = 1 | v),
                  t >= 0)
                ) {
                  let r = eC[t],
                    n = !0;
                  for (let t = 0; t < b; t++)
                    if (r.charCodeAt(t) !== e.charCodeAt(h + t)) {
                      n = !1;
                      break;
                    }
                  if (n) {
                    ((e$[w] = eE[t]), (eO[w] = ek[t]), (eH[w] = eI[t]));
                    continue;
                  }
                }
              }
              let x = h;
              if (0 !== U) {
                if (g - h <= U || !e.startsWith(B, h)) {
                  ((e$[w] = -1), ez(v, e, h, g, y, -1, 0, 0));
                  continue;
                }
                x = h + U;
              }
              let A = 0,
                C = 0,
                E = -1,
                k = -1;
              for (let t = x; t < g; t++) {
                let r = e.charCodeAt(t);
                if (0 === A && 0 === C) {
                  if (58 === r) {
                    E = t;
                    continue;
                  }
                  if (47 === r) {
                    k = t;
                    continue;
                  }
                }
                91 === r ? A++ : 93 === r ? A-- : 40 === r ? C++ : 41 === r && C--;
              }
              let I = E >= x ? E + 1 : x,
                S = I,
                z = g,
                M = !1,
                R = 0;
              z > S && 33 === e.charCodeAt(z - 1)
                ? ((M = !0), z--)
                : z > S && 33 === e.charCodeAt(S) && ((M = !0), S++, (R = 1));
              let $ = -1;
              k > I && ($ = k + R) >= z && ($ = -1);
              let O = S;
              z - S > 1 && 45 === e.charCodeAt(S) && (O = S + 1);
              let H = 0,
                D = 0,
                P = 0,
                _ = -1,
                F = 0;
              (s[0] >= 0 || 1 === N[0]) && ((eB[0] = 0), (eU[0] = O), (F = 1));
              let T = -1,
                V = 0;
              for (let t = O; t < z; t++)
                if ((t === $ && ((T = D < P ? -1 : H), (V = F)), -1 !== H)) {
                  let r = e.charCodeAt(t),
                    a = -1;
                  if (D < P) o.charCodeAt(D) === r ? ++D === P && (a = H = _) : (H = -1);
                  else {
                    let e = n[H],
                      t = n[H + 1],
                      s = -1;
                    for (let n = e; n < t; n++) {
                      let e = l[n];
                      if (o.charCodeAt(e) === r) {
                        l[n + 1] - e == 1
                          ? (a = s = i[n])
                          : ((D = e + 1), (P = l[n + 1]), (_ = i[n]), (s = H));
                        break;
                      }
                    }
                    H = s;
                  }
                  if (
                    a >= 0 &&
                    (s[a] >= 0 || 1 === N[a]) &&
                    t + 1 < z &&
                    45 === e.charCodeAt(t + 1)
                  ) {
                    if (F === e_) {
                      let e = new Int32Array((e_ *= 2));
                      (e.set(eB), (eB = e));
                      let t = new Int32Array(e_);
                      (t.set(eU), (eU = t));
                    }
                    ((eB[F] = a), (eU[F] = t + 2), F++);
                  }
                }
              $ === z && ((T = D < P ? -1 : H), (V = F));
              let L = D < P ? -1 : H,
                W = !1;
              if ($ >= 0)
                if (((W = !0), -1 !== (d = eK(e, S, $, T, V)) && d < r && j[d])) {
                  let t = eK(e, S, z, L, F);
                  -1 !== t && t !== d && ((d = t), (W = !1));
                } else -1 === d && ((d = eK(e, S, z, L, F)), (W = !1));
              else d = eK(e, S, z, L, F);
              let G = 0,
                q = 0;
              (-1 === d
                ? (e$[w] = -1)
                : ((q = +!!W),
                  (G = x >= E ? +!!M : ep(eh, e, x, E, +!!M, (e) => eb(e, M))),
                  (e$[w] = d),
                  (eH[w] = q),
                  (eO[w] = G)),
                ez(v, e, h, g, y, d, G, q));
            }
            if (0 === a) return "";
            if (1 === a) return 0 === eN[0] && eR[0] === t ? e : e.slice(eN[0], eR[0]);
            if (a * z > eT) {
              for (; a * z > eT; ) ((eT <<= 1), eV--);
              ((eL = new Float64Array(eT)), (eW = new Int32Array(eT)));
            }
            if (eg >= 2097152 || ey >= 2097152)
              throw Error("cn: too many distinct classes in one merge");
            0 == (eG = (eG + 1) | 0) && (eF.fill(0), eW.fill(0), (eG = 1));
            let d = !1;
            for (let e = a - 1; e >= 0; e--) {
              let t = e$[e];
              if (-1 === t) {
                eD[e] = 1;
                continue;
              }
              let n = eO[e];
              if (1 === eq(n, t)) {
                ((eD[e] = 0), (d = !0));
                continue;
              }
              if (((eD[e] = 1), t < r)) {
                let r = I[t];
                if (r >= 0) for (let e = y[r]; e < y[r + 1]; e++) eq(n, v[e]);
                if (1 & eH[e]) for (let e = 0; e < x.length; e++) x[e] === t && eq(n, A[e]);
              }
            }
            if (!d && !u && t === c + a - 1) return e;
            let p = "",
              h = 0;
            for (; h < a; ) {
              if (!eD[h]) {
                h++;
                continue;
              }
              let t = eN[h],
                r = eR[h],
                n = h + 1;
              for (; n < a && eD[n] && eN[n] === r + 1 && 32 === e.charCodeAt(r); )
                ((r = eR[n]), n++);
              (p.length > 0 && (p += " "), (p += e.slice(t, r)), (h = n));
            }
            return p;
          },
          eX = new Int32Array(32768),
          eY = 0,
          eZ = 1,
          eJ = Object.create(null),
          e0 = Object.create(null),
          e2 = new Map(),
          e1 = new Map(),
          e4 = 0,
          e3 = 0,
          e6 = () => {
            ((eY ^= 16384), (eZ = (eZ + 1) | 0), (e3 = 0));
          },
          e9 =
            0 === P
              ? eQ
              : V
                ? (e) => {
                    let t = e2.get(e);
                    return void 0 !== t
                      ? t
                      : ((e) => {
                          let t = e2.get(e);
                          if (void 0 !== t) return t;
                          let r = W(e, 0, e.length),
                            n = (16383 & r) + eY,
                            l = eX[n] === (r ^ eZ) || eX[16384 ^ n] === (r ^ (eZ - 1));
                          return l && void 0 !== (t = e1.get(e))
                            ? (e2.set(e, t), t)
                            : ((t = eQ(e)),
                              l
                                ? (e2.set(e, t),
                                  ++e4 > P && ((e4 = 0), (e1 = e2), (e2 = new Map()), e6()))
                                : ((eX[n] = r ^ eZ), ++e3 > 16384 && e6()),
                              t);
                        })(e);
                  }
                : (e) => {
                    let t = eJ[e];
                    if (void 0 !== t) return t;
                    let r = W(e, 0, e.length),
                      n = (16383 & r) + eY,
                      l = eX[n] === (r ^ eZ) || eX[16384 ^ n] === (r ^ (eZ - 1));
                    return l && void 0 !== (t = e0[e])
                      ? ((eJ[e] = t), t)
                      : ((t = eQ(e)),
                        l
                          ? ((eJ[e] = t),
                            ++e4 > P && ((e4 = 0), (e0 = eJ), (eJ = Object.create(null)), e6()))
                          : ((eX[n] = r ^ eZ), ++e3 > 16384 && e6()),
                        t);
                  };
        return {
          merge: function () {
            return 1 == arguments.length && "string" == typeof arguments[0]
              ? e9(arguments[0])
              : e9(q.apply(null, arguments));
          },
          mergeString: e9,
          seenBefore:
            0 === P
              ? () => !1
              : (e) => {
                  let t = W(e, 0, e.length),
                    r = (16383 & t) + eY;
                  return (
                    eX[r] === (t ^ eZ) ||
                    eX[16384 ^ r] === (t ^ (eZ - 1)) ||
                    ((eX[r] = t ^ eZ), ++e3 > 16384 && e6(), !1)
                  );
                },
          mergeUncached: eQ,
        };
      })(T),
      Q =
        ((F = K.mergeString),
        (t = void 0 === K ? () => !0 : K.seenBefore),
        (r = void 0 === K ? F : K.mergeUncached),
        (n = new Map()),
        (l = new Map()),
        (o = 0),
        (i = null),
        (a = null),
        (s = []),
        (c = []),
        (u = 0),
        (f = (e, t, r) => {
          null === a &&
            ((a = Array(4096).fill("")), (s = Array(4096).fill("")), (c = Array(4096).fill("")));
          let n = 4094 & W(e, 0, e.length);
          if (a[n] === e && s[n] === t) return c[n];
          if (a[1 | n] === e && s[1 | n] === t) return c[1 | n];
          let l = F(r ? t + " " + e : e),
            o = "" === a[n] ? n : n | ("" === a[1 | n] ? 1 : 1 & u++);
          return ((a[o] = e), (s[o] = t), (c[o] = l), l);
        }),
        (d = (e, t, r, n) => {
          let l = 0;
          if (t) {
            if (t !== e.a0) return !1;
            l = 1;
          }
          if (r) {
            if (r !== (0 === l ? e.a0 : e.a1)) return !1;
            l++;
          }
          if (n) {
            if (n !== (0 === l ? e.a0 : 1 === l ? e.a1 : e.a2)) return !1;
            l++;
          }
          return l === e.t;
        }),
        (p = (e, t) => {
          let r = e.a,
            n = 0;
          for (let e = 0; e < t.length; e++) {
            let l = t[e];
            if (l) {
              if (l !== r[n]) return !1;
              n++;
            }
          }
          return n === e.t;
        }),
        (h = (e, a) => {
          let s = e.length,
            c = null === i ? null : i.n;
          if (!a) {
            if (null !== c && p(c, e)) return ((i = c), c.r);
            if (null !== i && i !== c && p(i, e)) return i.r;
          }
          let u = "",
            d = -1,
            h = 0,
            m = !1;
          for (let t = 0; t < s; t++) {
            let r = e[t];
            if (r) {
              if ("string" != typeof r) {
                if (!(r = e[t] = G(r, !0))) continue;
                m = !0;
              }
              (d < 0 && ((u = r), (d = t)), h++);
            }
          }
          if (0 === h) return "";
          if (1 === h) return F(u);
          if (m) {
            if (null !== c && p(c, e)) return ((i = c), c.r);
            if (null !== i && i !== c && p(i, e)) return i.r;
          }
          let g = n.get(u);
          void 0 === g && void 0 !== (g = l.get(u)) && n.set(u, g);
          let b = null;
          if (void 0 !== g) {
            if (g.skip > 0) {
              (g.skip--, (i = null));
              let t = u;
              for (let r = d + 1; r < s; r++) {
                let n = e[r];
                n && (t += " " + n);
              }
              return f(t, "", !1);
            }
            let t = g.e;
            e: for (let r = 0; r < t.length; r++) {
              let n = t[r];
              if (n.t !== h) continue;
              let l = n.a,
                o = 1;
              for (let t = d + 1; t < s; t++) {
                let r = e[t];
                if (r && r !== l[o++]) continue e;
              }
              b = n;
              break;
            }
            null !== b && (g.miss = 0);
          }
          if (null === b) {
            let i = u,
              a = [u];
            for (let t = d + 1; t < s; t++) {
              let r = e[t];
              r && ((i += " " + r), a.push(r));
            }
            if (!t(i)) return r(i);
            ((b = { r: F(i), t: a.length, a0: a[0], a1: a[1], a2: a[2] ?? "", a, n: null }),
              void 0 === g
                ? n.set(u, (g = { e: [], miss: 0, skip: 0, at: 0 }))
                : ++g.miss > 16 && ((g.miss = 16), (g.skip = 1024), (g.e.length = 0), (g.at = 0)));
            let c = g.e;
            (c.length < 256 ? c.push(b) : ((c[g.at] = b), (g.at = (g.at + 1) & 255)),
              ++o > 1e3 && ((o = 0), (l = n), (n = new Map())));
          }
          return (null !== i && i !== b && (i.n = b), (i = b), b.r);
        }),
        function (e, t, r) {
          let l = arguments.length;
          if ((1 | l) == 3) {
            let o = i;
            if (null !== o) {
              let n = o.n;
              if (null !== n && d(n, e, t, r)) return ((i = n), n.r);
              if (o !== n && d(o, e, t, r)) return o.r;
            }
            if (2 === l && "string" == typeof t && "" !== t) {
              let r = n.get(e);
              if (void 0 !== r && r.skip > 0) return (r.skip--, (i = null), f(t, e, !0));
            }
            return h([e, t, r], !0);
          }
          if (1 === l)
            return "string" == typeof e ? F(e) : Array.isArray(e) ? h(e.slice(), !1) : F(G(e, !0));
          let o = i;
          if (null !== o) {
            let e = o.n;
            if (null !== e) {
              let t = e.a,
                r = 0,
                n = !0;
              for (let e = 0; e < l; e++) {
                let l = arguments[e];
                if (l) {
                  if (l !== t[r]) {
                    n = !1;
                    break;
                  }
                  r++;
                }
              }
              if (n && r === e.t) return ((i = e), e.r);
            }
            if (o !== e) {
              let e = o.a,
                t = 0,
                r = !0;
              for (let n = 0; n < l; n++) {
                let l = arguments[n];
                if (l) {
                  if (l !== e[t]) {
                    r = !1;
                    break;
                  }
                  t++;
                }
              }
              if (r && t === o.t) return o.r;
            }
          }
          let a = [];
          for (let e = 0; e < l; e++) a.push(arguments[e]);
          return h(a, !0);
        });
    (K.merge, e.s(["f", 0, Q], 179862));
  },
]);
