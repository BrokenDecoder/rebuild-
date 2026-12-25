(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  994951,
  (e) => {
    e.v({
      body: "_1AS5xa_body",
      clock: "_1AS5xa_clock",
      closer: "_1AS5xa_closer",
      computer: "_1AS5xa_computer",
      count: "_1AS5xa_count",
      fall: "_1AS5xa_fall",
      hold: "_1AS5xa_hold",
      hole: "_1AS5xa_hole",
      line: "_1AS5xa_line",
      nobody: "_1AS5xa_nobody",
      phone: "_1AS5xa_phone",
      said: "_1AS5xa_said",
      still: "_1AS5xa_still",
      true: "_1AS5xa_true",
      watch: "_1AS5xa_watch",
      words: "_1AS5xa_words",
    });
  },
  816048,
  (e) => {
    e.v({
      after: "-npciq_after",
      another: "-npciq_another",
      answer: "-npciq_answer",
      arrive: "-npciq_arrive",
      ask: "-npciq_ask",
      back: "-npciq_back",
      contact: "-npciq_contact",
      credit: "-npciq_credit",
      dot: "-npciq_dot",
      ending: "-npciq_ending",
      facts: "-npciq_facts",
      field: "-npciq_field",
      hold: "-npciq_hold",
      letgo: "-npciq_letgo",
      light: "-npciq_light",
      line: "-npciq_line",
      offer: "-npciq_offer",
      opening: "-npciq_opening",
      promise: "-npciq_promise",
      question: "-npciq_question",
      reach: "-npciq_reach",
      release: "-npciq_release",
      secret: "-npciq_secret",
      shape: "-npciq_shape",
      sheet: "-npciq_sheet",
      spat: "-npciq_spat",
    });
  },
  244701,
  (e) => {
    e.v({
      about: "_4NaaVa_about",
      answer: "_4NaaVa_answer",
      big: "_4NaaVa_big",
      end: "_4NaaVa_end",
      first: "_4NaaVa_first",
      input: "_4NaaVa_input",
      line: "_4NaaVa_line",
      name: "_4NaaVa_name",
      names: "_4NaaVa_names",
      notes: "_4NaaVa_notes",
      off: "_4NaaVa_off",
      on: "_4NaaVa_on",
      row: "_4NaaVa_row",
      run: "_4NaaVa_run",
      said: "_4NaaVa_said",
      small: "_4NaaVa_small",
      stage: "_4NaaVa_stage",
      stars: "_4NaaVa_stars",
      told: "_4NaaVa_told",
      where: "_4NaaVa_where",
      years: "_4NaaVa_years",
      yours: "_4NaaVa_yours",
    });
  },
  823878,
  (e) => {
    e.v({ canvas: "BJ6StG_canvas", root: "BJ6StG_root" });
  },
  39687,
  (e) => {
    "use strict";
    var t = e.i(843476),
      a = e.i(271645),
      n = e.i(341598),
      s = e.i(994951),
      r = e.i(750547);
    function l() {
      let e = (0, a.useRef)(null),
        l = (0, a.useRef)(null),
        o = (0, a.useRef)(null),
        i = (0, a.useRef)(null);
      return (
        (0, a.useEffect)(() => {
          let t = e.current;
          if (!t) return;
          let a = 0,
            s = (e, t) => {
              e && e.textContent !== t && (e.textContent = t);
            },
            d = () => {
              a = requestAnimationFrame(d);
              let e = (0, r.u)(r.U.here),
                t = (0, r.u)(n.W.earthSeconds);
              for (let a of (s(l.current, `You’ve been here for ${e.text}.`),
              s(o.current, `On Earth, ${t.text} ${t.one ? "has" : "have"} passed.`),
              i.current?.children ?? [])) {
                let [e, t] = r.T[a.dataset.when],
                  n = String(r.U.t > e && r.U.t < t);
                a.dataset.on !== n && (a.dataset.on = n);
              }
            },
            c = new IntersectionObserver(([e]) => {
              (cancelAnimationFrame(a), e.isIntersecting && d());
            });
          return (
            c.observe(t),
            () => {
              (c.disconnect(), cancelAnimationFrame(a));
            }
          );
        }, []),
        (0, t.jsxs)("section", {
          "data-chapter": "fall",
          className: s.default.fall,
          children: [
            (0, t.jsxs)("div", {
              className: s.default.closer,
              children: [
                (0, t.jsx)("h2", { className: s.default.line, children: "Let’s get closer." }),
                (0, t.jsx)("p", {
                  className: s.default.body,
                  children:
                    "Time slows down near a black hole. The lower we go, the faster everyone else gets old.",
                }),
              ],
            }),
            (0, t.jsx)("p", {
              className: s.default.still,
              children:
                "If you could hover just above its edge for a minute, centuries could go by on Earth, and the whole universe would shrink to one bright dot above you.",
            }),
            (0, t.jsx)("div", {
              ref: e,
              className: s.default.watch,
              children: (0, t.jsxs)("div", {
                className: s.default.clock,
                children: [
                  (0, t.jsxs)("div", {
                    ref: i,
                    className: s.default.said,
                    children: [
                      (0, t.jsx)("p", {
                        "data-when": "look",
                        children: "Look back. That little circle is the whole universe.",
                      }),
                      (0, t.jsx)("p", {
                        "data-when": "last",
                        children:
                          "The last light you can see is the glow the Big Bang left behind.",
                      }),
                    ],
                  }),
                  (0, t.jsxs)("p", {
                    className: s.default.count,
                    children: [
                      (0, t.jsx)("span", { ref: l, children: "You’ve been here for a moment." }),
                      (0, t.jsx)("span", { ref: o, children: "On Earth, a moment has passed." }),
                    ],
                  }),
                ],
              }),
            }),
            (0, t.jsx)("div", {
              className: s.default.nobody,
              children: (0, t.jsx)("p", {
                className: s.default.line,
                children: "Nobody knows what’s past this point.",
              }),
            }),
          ],
        })
      );
    }
    function o() {
      return (0, t.jsxs)("section", {
        "data-chapter": "hole",
        className: s.default.hole,
        children: [
          (0, t.jsx)("div", {
            className: s.default.hold,
            children: (0, t.jsxs)("div", {
              className: s.default.words,
              children: [
                (0, t.jsx)("h2", {
                  className: s.default.line,
                  children: "I design websites, sometimes do motion design, and I love coding.",
                }),
                (0, t.jsx)("p", {
                  className: s.default.body,
                  children: "This is where I collect the things I build.",
                }),
              ],
            }),
          }),
          (0, t.jsxs)("p", {
            className: s.default.true,
            children: [
              "By the way, the black hole isn’t a video. Your ",
              (0, t.jsx)("span", { className: s.default.computer, children: "computer" }),
              (0, t.jsx)("span", { className: s.default.phone, children: "phone" }),
              " is working out the path of every ray of light, right now.",
            ],
          }),
        ],
      });
    }
    var i = e.i(816048),
      d = e.i(531804);
    let c = [
      [315576e8, "million years", "million years"],
      [315576e4, "century", "centuries"],
      [0x1e187e0, "year", "years"],
      [2629800, "month", "months"],
      [86400, "day", "days"],
      [3600, "hour", "hours"],
      [60, "minute", "minutes"],
    ];
    function u() {
      let e = (0, a.useRef)(null),
        s = (0, a.useRef)(null),
        r = (0, a.useRef)(null),
        l = (0, a.useRef)(null),
        [o, u] = (0, a.useState)({ letGo: !1, away: "" }),
        [h, f] = (0, a.useState)(!1);
      return (
        (0, a.useEffect)(() => {
          let t = l.current;
          d.S.ending = { section: e.current, line: s.current, dot: r.current, contact: t };
          let a = new IntersectionObserver((e) => {
            e.some((e) => e.isIntersecting) &&
              u({
                letGo: n.W.letGo,
                away: (function (e) {
                  for (let [t, a, n] of c) {
                    if (e < t || ("century" === a && e < 10 * t)) continue;
                    let s = Math.round(e / t);
                    if ("million years" === a) return `${s.toLocaleString("en")} ${n}`;
                    return 1 === s
                      ? `${"hour" === a ? "an" : "a"} ${a}`
                      : `${s.toLocaleString("en")} ${n}`;
                  }
                  return "";
                })(n.W.earthSeconds),
              });
          });
          return (
            t && a.observe(t),
            () => {
              (a.disconnect(),
                (d.S.ending = { section: null, line: null, dot: null, contact: null }));
            }
          );
        }, []),
        (0, t.jsxs)("section", {
          ref: e,
          "data-chapter": "ending",
          className: i.default.ending,
          children: [
            (0, t.jsx)("div", { className: i.default.light, "aria-hidden": !0 }),
            (0, t.jsxs)("p", {
              ref: s,
              className: `${i.default.line} ${i.default.back}`,
              children: [
                "Hey, I’m void",
                (0, t.jsx)("button", {
                  ref: r,
                  type: "button",
                  className: i.default.dot,
                  "aria-label": "Do it again",
                  title: "Do it again",
                  onClick: function () {
                    ((0, n.V)("again", void 0),
                      e.current?.closest("[data-gl]")?.getAttribute("data-gl") !== "on" &&
                        scrollTo({ top: 0 }));
                  },
                  children: ".",
                }),
              ],
            }),
            (0, t.jsxs)("div", {
              ref: l,
              className: i.default.contact,
              children: [
                (0, t.jsx)("h2", {
                  className: i.default.ask,
                  children: "Got something in mind? Or just want to say hi?",
                }),
                (0, t.jsxs)("div", {
                  className: i.default.reach,
                  children: [
                    (0, t.jsxs)("p", {
                      children: [
                        (0, t.jsx)("a", {
                          href: "https://discord.com/users/1500320482220834938",
                          target: "_blank",
                          rel: "noopener noreferrer",
                          children: "Message me on Discord",
                        }),
                        ", that’s where I reply fastest.",
                      ],
                    }),
                    (0, t.jsxs)("p", {
                      children: [
                        "Start with the secret word so I know you’re not a bot:",
                        " ",
                        (0, t.jsx)("button", {
                          type: "button",
                          className: i.default.secret,
                          "data-shown": h || void 0,
                          "aria-label": h ? "VOIDYS" : "Show the secret word",
                          onClick: () => f(!0),
                          onFocus: () => f(!0),
                          children: "VOIDYS",
                        }),
                      ],
                    }),
                  ],
                }),
                (o.letGo || o.away) &&
                  (0, t.jsxs)("div", {
                    className: i.default.facts,
                    children: [
                      o.letGo &&
                        (0, t.jsx)("p", {
                          children: "Everything came back, except what you let go of.",
                        }),
                      o.away &&
                        (0, t.jsxs)("p", {
                          children: [
                            "While you were in there, about ",
                            o.away,
                            " went by on Earth.",
                          ],
                        }),
                    ],
                  }),
                (0, t.jsxs)("footer", {
                  className: i.default.credit,
                  children: [
                    (0, t.jsxs)("p", {
                      children: [
                        "Star data:",
                        " ",
                        (0, t.jsx)("a", {
                          href: "https://github.com/astronexus/HYG-Database",
                          target: "_blank",
                          rel: "noopener noreferrer",
                          children: "HYG Database",
                        }),
                        ",",
                        " ",
                        (0, t.jsx)("a", {
                          href: "https://creativecommons.org/licenses/by-sa/4.0/",
                          target: "_blank",
                          rel: "noopener noreferrer",
                          children: "CC BY-SA 4.0",
                        }),
                      ],
                    }),
                    (0, t.jsx)("p", {
                      children: (0, t.jsx)("a", {
                        href: "https://nousai.site",
                        children: "nousai.site",
                      }),
                    }),
                    (0, t.jsx)("p", {
                      suppressHydrationWarning: !0,
                      children: new Date().getFullYear(),
                    }),
                  ],
                }),
              ],
            }),
          ],
        })
      );
    }
    let h = /^\s*voidys\W*$/i;
    function f() {
      let e = (0, a.useId)(),
        n = (0, a.useRef)(null),
        s = (0, a.useRef)(null),
        r = (0, a.useRef)(null),
        [l, o] = (0, a.useState)(""),
        [c, u] = (0, a.useState)("ask");
      function f(e) {
        if ((e?.preventDefault(), "falling" === c)) return;
        if (!l.trim() || !r.current) return s.current?.focus();
        s.current?.blur();
        let t = () => {
          (o(""), u("gone"));
        };
        (u("falling"), n.current?.closest("[data-gl]")?.getAttribute("data-gl") !== "on")
          ? setTimeout(t, 1500)
          : (d.S.letgo.offer = {
              text: l,
              from: r.current,
              returns: h.test(l),
              gone: t,
              back: () => u("back"),
            });
      }
      return (
        (0, a.useEffect)(
          () => (
            (d.S.letgo.section = n.current),
            () => {
              d.S.letgo.section = d.S.letgo.offer = null;
            }
          ),
          [],
        ),
        (0, t.jsx)("section", {
          ref: n,
          "data-chapter": "letgo",
          className: i.default.letgo,
          "data-phase": c,
          children: (0, t.jsxs)("div", {
            className: i.default.hold,
            children: [
              (0, t.jsx)("h2", {
                className: i.default.question,
                children: "Anything you’d like to let go of?",
              }),
              (0, t.jsxs)("form", {
                className: i.default.offer,
                onSubmit: f,
                autoComplete: "off",
                inert: "falling" === c || "gone" === c,
                children: [
                  (0, t.jsxs)("label", {
                    className: i.default.field,
                    htmlFor: e,
                    children: [
                      (0, t.jsx)("span", {
                        className: "sr-only",
                        children: "What you’d like to let go of",
                      }),
                      (0, t.jsx)("textarea", {
                        ref: s,
                        id: e,
                        rows: 1,
                        maxLength: 80,
                        placeholder: "Type it here",
                        value: l,
                        onChange: (e) => {
                          (o(e.target.value.replace(/\s*\n\s*/g, " ")), "back" === c && u("ask"));
                        },
                        onKeyDown: function (e) {
                          "Enter" !== e.key ||
                            e.nativeEvent.isComposing ||
                            (e.preventDefault(), f());
                        },
                        autoComplete: "off",
                        autoCorrect: "off",
                        spellCheck: !1,
                        translate: "no",
                        "data-gramm": "false",
                        enterKeyHint: "go",
                        "aria-describedby": `${e}-promise`,
                      }),
                      (0, t.jsx)("span", {
                        ref: r,
                        className: i.default.shape,
                        "aria-hidden": !0,
                        children: l,
                      }),
                    ],
                  }),
                  (0, t.jsx)("button", {
                    type: "submit",
                    className: i.default.release,
                    children: "Let it go",
                  }),
                  (0, t.jsx)("p", {
                    id: `${e}-promise`,
                    className: i.default.promise,
                    children: "It stays on your screen. Nothing is sent or saved.",
                  }),
                ],
              }),
              (0, t.jsxs)("div", {
                className: i.default.answer,
                role: "status",
                children: [
                  "gone" === c &&
                    (0, t.jsxs)(t.Fragment, {
                      children: [
                        (0, t.jsx)("p", { className: i.default.question, children: "It’s gone." }),
                        (0, t.jsx)("button", {
                          type: "button",
                          className: i.default.another,
                          onClick: function () {
                            (u("ask"),
                              requestAnimationFrame(() => s.current?.focus({ preventScroll: !0 })));
                          },
                          children: "Something else?",
                        }),
                      ],
                    }),
                  "back" === c &&
                    (0, t.jsx)("p", {
                      className: i.default.spat,
                      children: "Huh. It doesn’t want that one.",
                    }),
                ],
              }),
            ],
          }),
        })
      );
    }
    function p() {
      let e = (0, a.useRef)(null),
        n = (0, a.useRef)(null);
      return (
        (0, a.useEffect)(
          () => (
            (d.S.opening = { section: e.current, line: n.current }),
            () => {
              d.S.opening = { section: null, line: null };
            }
          ),
          [],
        ),
        (0, t.jsx)("section", {
          ref: e,
          "data-chapter": "opening",
          className: i.default.opening,
          children: (0, t.jsxs)("div", {
            className: i.default.sheet,
            children: [
              (0, t.jsx)("h1", { ref: n, className: i.default.line, children: "Hey, I’m void." }),
              (0, t.jsx)("p", {
                className: i.default.after,
                children: "Well, that was the website. Scroll, there’s more behind it.",
              }),
            ],
          }),
        })
      );
    }
    var m = e.i(249964),
      g = e.i(244701);
    let x = [
      ["Royden So", "https://roydenso.com/"],
      ["Maxime Heckel", "https://maximeheckel.com/"],
      ["Topology", "https://topology.vc/"],
      ["Shopify Editions", "https://www.shopify.com/editions/spring2026"],
      ["MacBook Air", "https://www.apple.com/macbook-air/"],
      ["Jeen-Yuhs", "https://jeen-yuhs.com/"],
      ["Niccolò Miranda", "https://niccolomiranda.com/"],
      ["Too Much", "https://twomuch.studio/"],
      ["Aside", "https://aside.com/"],
      ["Dirtverse", "https://dirtverse.co/"],
    ];
    function y() {
      let e = (0, a.useRef)(null),
        [n, s] = (0, a.useState)(0),
        r = (0, a.useRef)(!1),
        l = n === (1 << x.length) - 1;
      return (
        (0, a.useEffect)(() => {
          let t = e.current;
          ((m.D.stage = t), (m.D.onFind = (e) => s((t) => t | (1 << e))));
          let a = (e) => {
              ((m.D.pointer.x = e.clientX), (m.D.pointer.y = e.clientY), (m.D.pointer.here = !0));
            },
            n = (e) => {
              ("pointerleave" === e.type || "mouse" !== e.pointerType) && (m.D.pointer.here = !1);
            },
            r = { passive: !0 };
          for (let e of (t?.addEventListener("pointerdown", a, r),
          t?.addEventListener("pointermove", a, r),
          ["pointerup", "pointercancel", "pointerleave"]))
            t?.addEventListener(e, n, r);
          return () => {
            for (let e of ((m.D.stage = null),
            (m.D.onFind = void 0),
            t?.removeEventListener("pointerdown", a),
            t?.removeEventListener("pointermove", a),
            ["pointerup", "pointercancel", "pointerleave"]))
              t?.removeEventListener(e, n);
          };
        }, []),
        (0, t.jsxs)("section", {
          "data-chapter": "stars",
          className: g.default.stars,
          children: [
            (0, t.jsxs)("div", {
              className: g.default.first,
              children: [
                (0, t.jsxs)("h2", {
                  className: g.default.big,
                  children: [
                    (0, t.jsx)("span", {
                      className: g.default.on,
                      children: "Every star here is real.",
                    }),
                    (0, t.jsx)("span", {
                      className: g.default.off,
                      children: "There should be stars here.",
                    }),
                  ],
                }),
                (0, t.jsxs)("p", {
                  className: g.default.line,
                  children: [
                    (0, t.jsxs)("span", {
                      className: g.default.on,
                      children: [
                        "All ",
                        m.b.toLocaleString("en-US"),
                        " of them, each in its real place and its real colour. I only painted the glow of the Milky Way.",
                      ],
                    }),
                    (0, t.jsxs)("span", {
                      className: g.default.off,
                      children: [
                        m.b.toLocaleString("en-US"),
                        " real ones, but this browser can’t draw them. Going outside tonight works too.",
                      ],
                    }),
                  ],
                }),
                (0, t.jsxs)("p", {
                  className: g.default.small,
                  children: [
                    "Star data:",
                    " ",
                    (0, t.jsx)("a", {
                      href: "https://github.com/astronexus/HYG-Database",
                      target: "_blank",
                      rel: "noreferrer",
                      children: "HYG Database",
                    }),
                    ",",
                    " ",
                    (0, t.jsx)("a", {
                      href: "https://creativecommons.org/licenses/by-sa/4.0/",
                      target: "_blank",
                      rel: "noreferrer",
                      children: "CC BY-SA 4.0",
                    }),
                  ],
                }),
              ],
            }),
            (0, t.jsx)("div", {
              className: g.default.run,
              children: (0, t.jsxs)("div", {
                ref: e,
                className: g.default.stage,
                children: [
                  (0, t.jsxs)("div", {
                    className: g.default.about,
                    children: [
                      (0, t.jsx)("p", {
                        className: g.default.line,
                        children:
                          "Nothing I make starts from zero. These are the sites I keep going back to, so I gave them a constellation.",
                      }),
                      (0, t.jsxs)("p", {
                        className: `${g.default.small} ${g.default.told} ${g.default.on}`,
                        children: [
                          (0, t.jsx)("span", {
                            "data-now": !l,
                            children:
                              "Go from star to star to draw it. Or keep scrolling, then I’ll do it.",
                          }),
                          (0, t.jsx)("span", {
                            "data-now": l,
                            children:
                              "It’s a V, for void. The stars were already there, I only added the lines.",
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, t.jsx)("ul", {
                    className: g.default.names,
                    children: x.map(([a, s], l) => {
                      let o;
                      return (0, t.jsx)(
                        "li",
                        {
                          children: (0, t.jsxs)("a", {
                            ref: (e) => {
                              m.D.names[l] = e;
                            },
                            className: g.default.name,
                            href: s,
                            target: "_blank",
                            rel: "noreferrer",
                            "data-side": l < m.f ? "left" : "right",
                            "data-found": ((n >> l) & 1) == 1,
                            onPointerDown: (e) => {
                              r.current =
                                "mouse" !== e.pointerType &&
                                !m.D.found[l] &&
                                "fixed" === getComputedStyle(e.currentTarget).position;
                            },
                            onClick: (e) => {
                              (r.current && e.preventDefault(), (r.current = !1));
                            },
                            onPointerEnter: () => m.D.point(l),
                            onPointerLeave: () => m.D.point(-1),
                            onFocus: () => {
                              let t;
                              return (
                                m.D.point(l),
                                m.D.find(l, !0),
                                void (
                                  (t = e.current?.parentElement) &&
                                  e.current?.dataset.show !== "1" &&
                                  e.current?.closest("[data-gl]")?.getAttribute("data-gl") ===
                                    "on" &&
                                  scrollTo({
                                    top:
                                      t.getBoundingClientRect().top + scrollY + 0.6 * innerHeight,
                                  })
                                )
                              );
                            },
                            onBlur: () => m.D.point(-1),
                            children: [
                              (0, t.jsx)("span", { children: a }),
                              (0, t.jsxs)("span", {
                                className: g.default.where,
                                "aria-hidden": !0,
                                children: [
                                  "on ",
                                  m.r[l].name,
                                  ", ",
                                  ((o = m.r[l].ly) < 100
                                    ? Math.round(o)
                                    : Number(o.toPrecision(2))
                                  ).toLocaleString("en-US"),
                                  " light years away",
                                ],
                              }),
                            ],
                          }),
                        },
                        a,
                      );
                    }),
                  }),
                ],
              }),
            }),
          ],
        })
      );
    }
    function v() {
      let e = (0, a.useRef)(null),
        s = (0, a.useRef)(null),
        r = (0, a.useRef)(null),
        l = (0, a.useRef)(null),
        o = (0, a.useRef)(0),
        [i, d] = (0, a.useState)(null),
        [c, u] = (0, a.useState)(null),
        [h, f] = (0, a.useState)(null),
        [p, x] = (0, a.useState)(!1),
        [y, v] = (0, a.useState)(!1),
        [j, w] = (0, a.useState)(!1),
        [_, b] = (0, a.useState)(!1),
        N = (t) => {
          let a = e.current?.closest("[data-gl]")?.getAttribute("data-gl") === "on",
            s = (function (e, t) {
              let a = new Date(),
                n = (0, m.F)(e, (0, m.W)(a)),
                s = a.getHours();
              if (!n) {
                let a = Math.floor(e + 0.5 + m.e.ly);
                return {
                  year: e,
                  star: m.e,
                  title: "Your light isn’t here yet.",
                  text: `${t ? "This is" : "Take"} ${m.e.name}, our nearest neighbours. Even from there, light needs more than four years to reach us. What left the year you were born is still on its way.`,
                  end: `It gets here around ${a}. Look up when it does, that one is yours.`,
                };
              }
              let { star: r, left: l } = n,
                o = r.ly < 20 ? r.ly.toFixed(1).replace(/\.0$/, "") : `about ${Math.round(r.ly)}`,
                i =
                  l === e
                    ? "the year you were born"
                    : l > e
                      ? "not long after you were born"
                      : "shortly before you were born",
                d =
                  r.mag > 9
                    ? " You’d need a telescope to see it yourself, so I turned it up."
                    : r.mag > 6
                      ? " You’d need binoculars to see it yourself, so I turned it up."
                      : "";
              return {
                year: e,
                star: r,
                title: `That’s ${r.name}.`,
                text: `It’s ${o} light years away, in the constellation ${r.con}. ${t ? "The light you’re seeing" : "The light you’d see if you looked up and found it"} left it around ${l}, ${i}.`,
                end: `It has been on its way ${l > e ? "almost " : ""}your whole life, and it got here ${s >= 18 || s < 6 ? "tonight" : "today"}.${d}`,
              };
            })(t, a);
          ((n.W.year = t),
            u(t),
            f((e) => (e?.year === t ? e : s)),
            m.g.star !== s.star && ((m.g.star = s.star), a && (x(!1), v(!1))),
            a || (x(!0), v(!0)));
        },
        S = (0, a.useRef)(N);
      ((0, a.useEffect)(() => {
        S.current = N;
      }),
        (0, a.useEffect)(() => {
          let t = matchMedia("(prefers-reduced-motion: reduce)");
          return (
            (l.current = (function (e) {
              let { box: t, row: a, first: n, last: s } = e,
                r = e.start,
                l = 0,
                o = e.start,
                i = "rest",
                d = 0,
                c = 0,
                u = !1,
                h = [];
              for (let e = 0; e < 12; e++) {
                let e = document.createElement("span");
                (a.append(e), h.push(e));
              }
              let f = (e) => Math.min(s, Math.max(n, e)),
                p = () => 2.62 * parseFloat(getComputedStyle(t).fontSize),
                m = p();
              function g() {
                for (let e = 0; e < h.length; e++) {
                  let t = Math.floor(r) - 2,
                    a = t + ((((e - t) % h.length) + h.length) % h.length),
                    l = h[e],
                    d = a - r,
                    c = a < n || a > s ? "" : String(a);
                  (l.textContent !== c && (l.textContent = c),
                    (l.style.transform = `translate3d(${(d * m).toFixed(2)}px,0,0)`));
                  let u = Math.max(0, 1 - Math.abs(d)),
                    f = d < 0 ? Math.max(0, 0.3 + 0.3 * d) : Math.max(0.05, 0.34 - 0.055 * d);
                  (l.style.setProperty("--near", u.toFixed(3)),
                    (l.style.opacity = (f + (1 - f) * u * u).toFixed(3)),
                    (l.dataset.now = String("rest" === i && a === o)));
                }
              }
              function x(t) {
                let a = Math.min(0.04, (t - c) / 1e3 || 1 / 60);
                if (((c = t), "thrown" === i))
                  ((r += l * a),
                    (l *= Math.exp(-(2.6 * a))),
                    (r < n || r > s) && (l *= Math.exp(-(20 * a))),
                    2.2 > Math.abs(l) && ((o = f(Math.round(r + 0.18 * l))), (i = "glide")));
                else if ("glide" === i) {
                  let t = e.calm() ? 60 : Math.abs(o - r) > 6 ? 5.5 : 11,
                    n = t * t * (o - r) - 2 * t * l;
                  ((l += n * a),
                    (r += l * a),
                    0.004 > Math.abs(o - r) &&
                      0.05 > Math.abs(l) &&
                      ((r = o), (l = 0), (i = "rest")));
                }
                (g(),
                  e.onMove(r, Math.abs(l)),
                  "rest" === i
                    ? ((d = 0), u && e.onRest(o), (u = !1))
                    : (d = requestAnimationFrame(x)));
              }
              let y = () => {
                  d || ((c = performance.now()), (d = requestAnimationFrame(x)));
                },
                v = 0,
                j = 0,
                w = -1,
                _ = [],
                b = (e) => {
                  e.button ||
                    w >= 0 ||
                    ((w = e.pointerId), (v = r), (j = e.clientX), (_ = [[e.timeStamp, e.clientX]]));
                },
                N = (a) => {
                  if (a.pointerId !== w) return;
                  if ("held" !== i) {
                    if (5 > Math.abs(a.clientX - j)) return;
                    (t.setPointerCapture(w),
                      (v = r + (a.clientX - j) / m),
                      (i = "held"),
                      (u = !0),
                      e.onHold(!0),
                      y());
                  }
                  for (
                    _.push([a.timeStamp, a.clientX]);
                    _.length > 2 && a.timeStamp - _[0][0] > 90;

                  )
                    _.shift();
                  let o = v - (a.clientX - j) / m;
                  (o < n && (o = n - Math.min(0.5, (n - o) * 0.25)),
                    o > s && (o = s + Math.min(0.5, (o - s) * 0.25)),
                    (l = 0),
                    (r = o));
                },
                S = (t) => {
                  if (t.pointerId !== w) return;
                  if (((w = -1), "held" !== i)) {
                    "pointerup" === t.type && e.onPress();
                    return;
                  }
                  let [a, n] = _[0],
                    [s, r] = _[_.length - 1];
                  ((l = Math.max(
                    -60,
                    Math.min(
                      60,
                      1.35 *
                        (l =
                          t.timeStamp - s > 60 || s - a < 8 ? 0 : (-(r - n) / m / (s - a)) * 1e3),
                    ),
                  )),
                    (i = "thrown"),
                    e.onHold(!1));
                };
              (t.addEventListener("pointerdown", b),
                t.addEventListener("pointermove", N),
                t.addEventListener("pointerup", S),
                t.addEventListener("pointercancel", S));
              let k = new ResizeObserver(() => {
                ((m = p()), g());
              });
              return (
                k.observe(t),
                g(),
                {
                  to(e) {
                    ((o = f(e)), (i = "glide"), (u = !0), y());
                  },
                  year: () => o,
                  dispose() {
                    (cancelAnimationFrame(d),
                      k.disconnect(),
                      t.removeEventListener("pointerdown", b),
                      t.removeEventListener("pointermove", N),
                      t.removeEventListener("pointerup", S),
                      t.removeEventListener("pointercancel", S),
                      a.replaceChildren());
                  },
                }
              );
            })({
              box: e.current,
              row: s.current,
              first: 1926,
              last: 2026,
              start: 2e3,
              calm: () => t.matches,
              onMove(e, t) {
                ((m.g.passing = Math.max(0.5, (0, m.W)() - e - 0.5)),
                  (m.g.lift = Math.min(1, 0.55 + 0.06 * t)),
                  clearTimeout(o.current));
              },
              onRest(e) {
                o.current = window.setTimeout(() => {
                  ((m.g.lift = 0), S.current(e));
                }, 420);
              },
              onPress() {
                (b(!0), r.current?.focus({ preventScroll: !0 }), d(""));
              },
              onHold(e) {
                (w(e),
                  e && (b(!0), d(null), document.activeElement === r.current && r.current?.blur()));
              },
            })),
            (m.g.onArrive = () => x(!0)),
            (m.g.onLight = () => v(!0)),
            () => {
              (clearTimeout(o.current),
                l.current?.dispose(),
                (m.g.onArrive = void 0),
                (m.g.onLight = void 0),
                (m.g.star = null),
                (m.g.lift = 0));
            }
          );
        }, []));
      let k = (e) => {
          (d(null), l.current?.to(e));
        },
        A = null !== i && 4 === i.length && (1926 > +i || +i > 2026),
        E = null !== h && p;
      return (0, t.jsx)("section", {
        "data-chapter": "yours",
        className: g.default.yours,
        children: (0, t.jsxs)("div", {
          className: g.default.stage,
          children: [
            (0, t.jsxs)("div", {
              className: g.default.said,
              children: [
                (0, t.jsx)("h2", {
                  className: g.default.big,
                  "data-now": !E,
                  id: "your-year",
                  children: "What year were you born?",
                }),
                (0, t.jsx)("div", {
                  className: g.default.answer,
                  "data-now": E,
                  children:
                    h &&
                    (0, t.jsxs)(t.Fragment, {
                      children: [
                        (0, t.jsx)("p", { className: g.default.big, children: h.title }),
                        (0, t.jsx)("p", { className: g.default.line, children: h.text }),
                        (0, t.jsx)("p", {
                          className: `${g.default.line} ${g.default.end}`,
                          "data-now": y,
                          children: h.end,
                        }),
                      ],
                    }),
                }),
              ],
            }),
            (0, t.jsx)("p", {
              className: "sr-only",
              "aria-live": "polite",
              children: h && `${h.title} ${h.text} ${h.end}`,
            }),
            (0, t.jsxs)("div", {
              children: [
                (0, t.jsxs)("div", {
                  ref: e,
                  className: g.default.years,
                  "data-held": j,
                  "data-typing": null !== i,
                  "data-pointer": _,
                  "data-picked": E,
                  children: [
                    (0, t.jsx)("div", { ref: s, className: g.default.row, "aria-hidden": !0 }),
                    (0, t.jsx)("input", {
                      ref: r,
                      className: g.default.input,
                      type: "text",
                      inputMode: "numeric",
                      autoComplete: "off",
                      enterKeyHint: "done",
                      maxLength: 4,
                      "aria-labelledby": "your-year",
                      "aria-describedby": "your-year-note",
                      placeholder: String(c ?? 2e3),
                      value: i ?? (null === c ? "" : String(c)),
                      onChange: (e) =>
                        ((e) => {
                          let t = e.replace(/\D/g, "").slice(0, 4);
                          if ((d(t), t.length < 4)) return;
                          let a = +t;
                          a >= 1926 && a <= 2026 && k(a);
                        })(
                          null === i ? e.target.value.replace(/\D/g, "").slice(-1) : e.target.value,
                        ),
                      onKeyDown: (e) => {
                        b(!1);
                        let t = {
                            ArrowUp: 1,
                            ArrowRight: 1,
                            ArrowDown: -1,
                            ArrowLeft: -1,
                            PageUp: 10,
                            PageDown: -10,
                          }[e.key],
                          a = l.current?.year() ?? 2e3;
                        if (t && !i) k(a + t);
                        else if ("Home" !== e.key || i)
                          if ("End" !== e.key || i)
                            if ("Enter" !== e.key || i)
                              if ("Escape" !== e.key) return;
                              else d(null);
                            else k(a);
                          else k(2026);
                        else k(1926);
                        e.preventDefault();
                      },
                      onBlur: () => d(null),
                    }),
                  ],
                }),
                (0, t.jsxs)("div", {
                  className: g.default.notes,
                  children: [
                    (0, t.jsx)("p", {
                      className: g.default.small,
                      id: "your-year-note",
                      children: A
                        ? "Any year from 1926 to 2026."
                        : "Drag the years, or type yours.",
                    }),
                    (0, t.jsx)("p", {
                      className: g.default.small,
                      children: "Your year stays on this page. It isn’t sent or saved.",
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      });
    }
    var j = e.i(912365),
      w = e.i(692763);
    let _ = "Motion design";
    function b() {
      let e = (0, a.useRef)(null),
        n = (0, a.useRef)(null),
        [s, r] = (0, a.useState)(!1),
        [l, o] = (0, a.useState)(() => Array(j.c.length).fill(!1)),
        i = l.every(Boolean);
      return (
        (0, a.useEffect)(
          () => (
            (j.j.letters = [...(e.current?.querySelectorAll("h2 [aria-hidden] span") ?? [])]),
            (j.j.small = [...(e.current?.querySelectorAll("[data-small]") ?? [])]),
            () => {
              ((j.j.letters = []), (j.j.small = []));
            }
          ),
          [],
        ),
        (0, a.useEffect)(() => {
          if (!s || i) return;
          let e = (0, j.S)(j.j.time),
            t = setInterval(() => {
              let t = e,
                a = (0, j.S)(j.j.time);
              (a > t && o((e) => e.map((e, n) => e || (n >= t && n < a))), (e = a));
            }, 100);
          return () => clearInterval(t);
        }, [s, i]),
        (0, t.jsxs)("section", {
          ref: e,
          "data-chapter": "motion",
          className: w.default.motion,
          "aria-labelledby": "voidy-motion",
          children: [
            (0, t.jsx)("div", {
              className: w.default.second,
              children: (0, t.jsxs)("div", {
                className: w.default.words,
                children: [
                  (0, t.jsxs)("h2", {
                    id: "voidy-motion",
                    children: [
                      (0, t.jsx)("span", { className: w.default.said, children: _ }),
                      (0, t.jsx)("span", {
                        "aria-hidden": !0,
                        children: [..._].map((e, a) => (0, t.jsx)("span", { children: e }, a)),
                      }),
                    ],
                  }),
                  (0, t.jsx)("p", {
                    "data-small": !0,
                    children: "The motion happens in code too. Most of it is timing.",
                  }),
                ],
              }),
            }),
            (0, t.jsx)("div", {
              className: w.default.third,
              children: (0, t.jsxs)("div", {
                className: w.default.star,
                children: [
                  (0, t.jsxs)("div", {
                    "data-small": !0,
                    children: [
                      (0, t.jsx)("p", {
                        children:
                          "This is a pulsar, a star as wide as a city that keeps time almost as well as an atomic clock.",
                      }),
                      (0, t.jsx)("p", { children: "It's also trying to tell you something." }),
                    ],
                  }),
                  s
                    ? (0, t.jsx)("p", {
                        className: w.default.letters,
                        "aria-hidden": !0,
                        children: [...j.c.toLowerCase()].map((e, a) =>
                          (0, t.jsx)(
                            "span",
                            { "data-on": l[a] || void 0, children: l[a] ? e : "" },
                            a,
                          ),
                        ),
                      })
                    : (0, t.jsx)("button", {
                        type: "button",
                        className: w.default.ask,
                        onClick: () => {
                          (r(!0), n.current?.focus({ preventScroll: !0 }));
                        },
                        children: "What is it saying?",
                      }),
                  (0, t.jsx)("p", {
                    ref: n,
                    className: w.default.told,
                    role: "status",
                    tabIndex: -1,
                    children: s
                      ? i
                        ? `It says ${j.c.toLowerCase()}, in Morse code. Hold on to that word.`
                        : "It's Morse code. Keep an eye on the star."
                      : "",
                  }),
                ],
              }),
            }),
          ],
        })
      );
    }
    var N = e.i(563801);
    function S() {
      let e = (0, a.useRef)(null),
        [n, s] = (0, a.useState)(!1),
        [r, l] = (0, a.useState)(!0);
      (0, a.useEffect)(() => {
        let t = e.current;
        if (!t) return;
        N.w.video = t;
        let a = () => {
            let e = document.fullscreenElement === t;
            ((t.controls = e), e || (N.w.paused = t.paused), s(N.w.paused));
          },
          n = () => l(t.muted);
        return (
          document.addEventListener("fullscreenchange", a),
          t.addEventListener("volumechange", n),
          () => {
            (document.removeEventListener("fullscreenchange", a),
              t.removeEventListener("volumechange", n),
              (N.w.video = null));
          }
        );
      }, []);
      let o = () => {
        ((N.w.paused = !N.w.paused),
          s(N.w.paused),
          N.w.paused ? e.current?.pause() : e.current?.play().catch(() => {}));
      };
      return (0, t.jsxs)("section", {
        "data-chapter": "nous",
        className: w.default.nous,
        "aria-labelledby": "voidy-nous",
        children: [
          (0, t.jsx)("div", {
            className: w.default.first,
            children: (0, t.jsxs)("div", {
              className: w.default.words,
              children: [
                (0, t.jsx)("h2", { id: "voidy-nous", children: "Nous" }),
                (0, t.jsx)("p", {
                  children:
                    "Most of my time goes into AI tools. Right now that's Nous, which puts a lot of AI models behind one simple app.",
                }),
                (0, t.jsx)("p", {
                  children: (0, t.jsx)("a", {
                    className: w.default.link,
                    href: "https://nousai.site",
                    children: "Open Nous",
                  }),
                }),
              ],
            }),
          }),
          (0, t.jsx)("div", {
            className: w.default.last,
            children: (0, t.jsxs)("div", {
              className: w.default.promo,
              children: [
                (0, t.jsx)("video", {
                  ref: e,
                  className: w.default.video,
                  src: "/voidy/nous-promo.mp4",
                  poster: "/voidy/nous-promo.jpg",
                  preload: "none",
                  width: 1280,
                  height: 720,
                  muted: !0,
                  loop: !0,
                  playsInline: !0,
                  controls: !1,
                  "aria-label": "The Nous promo, 42 seconds",
                }),
                (0, t.jsx)("p", {
                  children: "The satellite is playing the promo I made for it, in code.",
                }),
                (0, t.jsxs)("div", {
                  className: w.default.buttons,
                  children: [
                    (0, t.jsx)("button", {
                      type: "button",
                      onClick: () => {
                        let t = e.current;
                        t && ((t.muted = !t.muted), !t.muted && N.w.paused && o());
                      },
                      "aria-pressed": !r,
                      children: r ? "Turn on its sound" : "Turn off its sound",
                    }),
                    (0, t.jsx)("button", {
                      type: "button",
                      onClick: o,
                      children: n ? "Play" : "Pause",
                    }),
                    (0, t.jsx)("button", {
                      type: "button",
                      onClick: () => {
                        let t = e.current;
                        t &&
                          ((N.w.paused = !1),
                          s(!1),
                          (t.muted = !1),
                          (t.volume = 1),
                          t.play().catch(() => {}),
                          t.requestFullscreen
                            ? t.requestFullscreen().catch(() => {})
                            : t.webkitEnterFullscreen?.());
                      },
                      children: "Full screen",
                    }),
                  ],
                }),
              ],
            }),
          }),
        ],
      });
    }
    var k = e.i(563675);
    function A() {
      let e = (0, a.useRef)(null),
        [s, r] = (0, a.useState)(!1),
        [l, o] = (0, a.useState)("");
      return (
        (0, a.useEffect)(() => {
          if (!e.current) return;
          let t = (0, k.d)(e.current),
            a = (0, n.j)("sound", r);
          return () => {
            (a(), t());
          };
        }, []),
        (0, a.useEffect)(() => {
          if (!s || "told" === l) return;
          if ("now" === l) {
            let e = setTimeout(() => o("told"), 14e3);
            return () => clearTimeout(e);
          }
          let e = setInterval(() => {
            n.W.swallowed >= 1 && 0 === n.W.dark && 0 === n.W.white && o("now");
          }, 2500);
          return () => clearInterval(e);
        }, [s, l]),
        (0, t.jsxs)("div", {
          ref: e,
          className: w.default.sound,
          "data-over": "paper",
          children: [
            (0, t.jsxs)("button", {
              type: "button",
              onClick: () => (0, k.u)(!n.W.sound),
              children: [
                (0, t.jsxs)("svg", {
                  viewBox: "0 0 20 20",
                  width: "18",
                  height: "18",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "1.6",
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  "aria-hidden": !0,
                  children: [
                    (0, t.jsx)("path", {
                      d: "M3 7.8v4.4h2.6L9.4 15.5v-11L5.6 7.8Z",
                      fill: "currentColor",
                    }),
                    s
                      ? (0, t.jsx)("path", {
                          d: "M12.4 7.4a3.7 3.7 0 0 1 0 5.2M14.8 5a7 7 0 0 1 0 10",
                        })
                      : (0, t.jsx)("path", { d: "m12.8 7.9 4.2 4.2m0-4.2-4.2 4.2" }),
                  ],
                }),
                s ? "Turn sound off" : "Turn sound on",
              ],
            }),
            (0, t.jsx)("p", {
              role: "status",
              "data-on": "now" === l || void 0,
              children:
                "now" === l &&
                "That hum is a B flat. The black hole in the Perseus cluster really makes one, 57 octaves below middle C.",
            }),
          ],
        })
      );
    }
    var E = e.i(823878);
    e.s(
      [
        "Voyage",
        0,
        function () {
          let n = (0, a.useRef)(null),
            s = (0, a.useRef)(null),
            [r, i] = (0, a.useState)("loading");
          return (
            (0, a.useEffect)(() => {
              let t,
                a = !1;
              return (
                e
                  .A(322557)
                  .then(({ start: e }) => {
                    !a &&
                      n.current &&
                      s.current &&
                      (t = e(
                        s.current,
                        n.current,
                        () => i("on"),
                        () => i("off"),
                      ));
                  })
                  .catch(() => i("off")),
                () => {
                  ((a = !0), t?.());
                }
              );
            }, []),
            (0, t.jsxs)("main", {
              ref: n,
              className: E.default.root,
              "data-gl": r,
              children: [
                (0, t.jsx)("canvas", { ref: s, className: E.default.canvas, "aria-hidden": !0 }),
                (0, t.jsx)(p, {}),
                (0, t.jsx)(o, {}),
                (0, t.jsx)(S, {}),
                (0, t.jsx)(b, {}),
                (0, t.jsx)(y, {}),
                (0, t.jsx)(v, {}),
                (0, t.jsx)(f, {}),
                (0, t.jsx)(l, {}),
                (0, t.jsx)(u, {}),
                (0, t.jsx)(A, {}),
              ],
            })
          );
        },
      ],
      39687,
    );
  },
  692763,
  (e) => {
    e.v({
      ask: "ho_lAG_ask",
      buttons: "ho_lAG_buttons",
      first: "ho_lAG_first",
      last: "ho_lAG_last",
      letters: "ho_lAG_letters",
      link: "ho_lAG_link",
      motion: "ho_lAG_motion",
      nous: "ho_lAG_nous",
      promo: "ho_lAG_promo",
      said: "ho_lAG_said",
      second: "ho_lAG_second",
      sound: "ho_lAG_sound",
      star: "ho_lAG_star",
      third: "ho_lAG_third",
      told: "ho_lAG_told",
      video: "ho_lAG_video",
      words: "ho_lAG_words",
    });
  },
]);
