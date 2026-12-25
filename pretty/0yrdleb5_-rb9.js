(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  207670,
  (e) => {
    "use strict";
    e.s([
      "f",
      0,
      function () {
        for (var e, t, r = 0, n = "", i = arguments.length; r < i; r++)
          (e = arguments[r]) &&
            (t = (function e(t) {
              var r,
                n,
                i = "";
              if ("string" == typeof t || "number" == typeof t) i += t;
              else if ("object" == typeof t)
                if (Array.isArray(t)) {
                  var a = t.length;
                  for (r = 0; r < a; r++) t[r] && (n = e(t[r])) && (i && (i += " "), (i += n));
                } else for (n in t) t[n] && (i && (i += " "), (i += n));
              return i;
            })(e)) &&
            (n && (n += " "), (n += t));
        return n;
      },
    ]);
  },
  758298,
  (e) => {
    "use strict";
    var t = e.i(843476),
      r = e.i(482158);
    e.s([
      "default",
      0,
      function () {
        return (0, t.jsx)(r.f, { className: "min-h-dvh" });
      },
    ]);
  },
  482158,
  (e) => {
    "use strict";
    var t = e.i(843476),
      r = e.i(108164),
      n = e.i(519455),
      i = e.i(179862);
    e.s([
      "f",
      0,
      function ({ className: e }) {
        return (0, t.jsxs)("div", {
          role: "alert",
          className: (0, i.f)(
            "mx-auto flex min-h-[50vh] w-full max-w-md flex-col items-center justify-center px-4 text-center",
            e,
          ),
          children: [
            (0, t.jsx)("h1", {
              className: "text-xl font-semibold tracking-tight text-foreground",
              children: "Something went wrong",
            }),
            (0, t.jsx)("p", {
              className: "mt-2 text-sm leading-relaxed text-muted-foreground",
              children:
                "Your connection may have dropped, or we may have just updated Nous. Reload the page to carry on. If you had just pressed a button, check whether it went through before you press it again.",
            }),
            (0, t.jsxs)(n.f, {
              className: "mt-6",
              onClick: () => window.location.reload(),
              children: [(0, t.jsx)(r.V1, {}), "Reload"],
            }),
          ],
        });
      },
    ]);
  },
  519455,
  225913,
  752738,
  (e) => {
    "use strict";
    var t = e.i(843476),
      r = e.i(207670);
    let n = (e) => ("boolean" == typeof e ? `${e}` : 0 === e ? "0" : e),
      i = r.f,
      a = (e, t) => (r) => {
        var a;
        if ((null == t ? void 0 : t.variants) == null)
          return i(e, null == r ? void 0 : r.class, null == r ? void 0 : r.className);
        let { variants: o, defaultVariants: s } = t,
          d = Object.keys(o).map((e) => {
            let t = null == r ? void 0 : r[e],
              i = null == s ? void 0 : s[e];
            if (null === t) return null;
            let a = n(t) || n(i);
            return o[e][a];
          }),
          l =
            r &&
            Object.entries(r).reduce((e, t) => {
              let [r, n] = t;
              return (void 0 === n || (e[r] = n), e);
            }, {});
        return i(
          e,
          d,
          null == t || null == (a = t.compoundVariants)
            ? void 0
            : a.reduce((e, t) => {
                let { class: r, className: n, ...i } = t;
                return Object.entries(i).every((e) => {
                  let [t, r] = e;
                  return Array.isArray(r) ? r.includes({ ...s, ...l }[t]) : { ...s, ...l }[t] === r;
                })
                  ? [...e, r, n]
                  : e;
              }, []),
          null == r ? void 0 : r.class,
          null == r ? void 0 : r.className,
        );
      };
    e.s(["f", 0, a], 225913);
    var o = e.i(179862),
      s = e.i(991918);
    e.s(["f", 0, s], 752738);
    var s = s;
    let d = a(
      "group/button inline-flex shrink-0 items-center justify-center rounded-full border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
      {
        variants: {
          variant: {
            default: "bg-primary text-primary-foreground hover:bg-primary/80",
            outline:
              "border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
            secondary:
              "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
            ghost:
              "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
            destructive:
              "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
            link: "text-primary underline-offset-4 hover:underline",
          },
          size: {
            default:
              "h-8 gap-1.5 px-3.5 has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3",
            xs: "h-6 gap-1 px-2.5 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
            sm: "h-7 gap-1 px-3 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
            lg: "h-9 gap-1.5 rounded-[7px] px-4 [corner-shape:bevel] has-data-[icon=inline-end]:pr-3.5 has-data-[icon=inline-start]:pl-3.5",
            icon: "size-8",
            "icon-xs":
              "size-6 in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
            "icon-sm": "size-7 in-data-[slot=button-group]:rounded-lg",
            "icon-lg": "size-9",
          },
        },
        defaultVariants: { variant: "default", size: "default" },
      },
    );
    e.s(
      [
        "f",
        0,
        function ({
          className: e,
          variant: r = "default",
          size: n = "default",
          asChild: i = !1,
          ...a
        }) {
          let l = i ? s.Root : "button";
          return (0, t.jsx)(l, {
            "data-slot": "button",
            "data-variant": r,
            "data-size": n,
            className: (0, o.f)(d({ variant: r, size: n, className: e })),
            ...a,
          });
        },
      ],
      519455,
    );
  },
]);
