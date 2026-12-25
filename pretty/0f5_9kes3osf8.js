(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  108164,
  (o) => {
    "use strict";
    var r = o.i(843476),
      e = o.i(271645);
    let t = {
        xmlns: "http://www.w3.org/2000/svg",
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        fill: "none",
      },
      n = (0, e.forwardRef)(
        (
          {
            color: o = "currentColor",
            size: r = 24,
            strokeWidth: n,
            absoluteStrokeWidth: C = !1,
            className: k = "",
            altIcon: s,
            showAlt: d = !1,
            icon: i,
            primaryColor: u,
            secondaryColor: c,
            disableSecondaryOpacity: L = !1,
            ...h
          },
          a,
        ) => {
          let p = void 0 !== n ? (C ? (24 * Number(n)) / Number(r) : n) : void 0,
            M = void 0 !== p ? { strokeWidth: p, stroke: "currentColor" } : {},
            l = { ref: a, ...t, width: r, height: r, color: u || o, className: k, ...M, ...h },
            y = [...(d && s ? s : i)]
              .sort(([, o], [, r]) => {
                let e = void 0 !== o.opacity;
                return void 0 !== r.opacity ? 1 : e ? -1 : 0;
              })
              .map(([r, t]) => {
                let n = void 0 !== t.opacity,
                  C = n && !L ? t.opacity : void 0,
                  k = c
                    ? {
                        ...(void 0 !== t.stroke
                          ? { stroke: n ? c : u || o }
                          : { fill: n ? c : u || o }),
                      }
                    : {};
                return (0, e.createElement)(r, { ...t, ...M, ...k, opacity: C, key: t.key });
              });
          return (0, e.createElement)("svg", l, y);
        },
      );
    function C(o, t) {
      let C = (0, e.forwardRef)(function ({ strokeWidth: e = 2, ...t }, C) {
        return (0, r.jsx)(n, { ref: C, icon: o, strokeWidth: e, "aria-hidden": "true", ...t });
      });
      return ((C.displayName = t), C);
    }
    n.displayName = "HugeiconsIcon";
    let k = C(
        [
          [
            "path",
            {
              d: "M12 21C7.75736 21 5.63604 21 4.31802 19.682C3 18.364 3 16.2426 3 12C3 7.75736 3 5.63604 4.31802 4.31802C5.63604 3 7.75736 3 12 3C16.2426 3 18.364 3 19.682 4.31802C21 5.63604 21 7.75736 21 12C21 16.2426 21 18.364 19.682 19.682C18.364 21 16.2426 21 12 21Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M7 14L9 12C9.40894 11.5911 9.61341 11.3866 9.83398 11.2773C10.2536 11.0693 10.7464 11.0693 11.166 11.2773C11.3866 11.3866 11.5911 11.5911 12 12L12 12C12.4089 12.4089 12.6134 12.6134 12.834 12.7227C13.2536 12.9307 13.7464 12.9307 14.166 12.7227C14.3866 12.6134 14.5911 12.4089 15 12L17 10",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
        ],
        "ActivityIcon",
      ),
      s = C(
        [
          [
            "path",
            {
              d: "M14.5 9C14.5 5.5 16.5 3.83333 16.5 3C16.5 2.44772 16.0523 2 15.5 2H8.5C7.94772 2 7.5 2.44772 7.5 3C7.5 3.83333 9.5 5.5 9.5 9C9.5 12.5 6 13 6 16C6 16.7606 6.19285 17.5936 6.46853 18.4163C7.01669 20.0522 7.29077 20.8702 8.07582 21.4351C8.86088 22 9.87366 22 11.8992 22H12.1008C14.1263 22 15.1391 22 15.9242 21.4351C16.7092 20.8702 16.9833 20.0522 17.5315 18.4163C17.8072 17.5936 18 16.7606 18 16C18 13 14.5 12.5 14.5 9Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M9 6H15",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
          [
            "path",
            {
              d: "M16.5 4H17.6207C18.3825 4 19 4.6175 19 5.37924C19 5.45959 18.9929 5.53979 18.979 5.61893L17.5 14",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "2",
            },
          ],
          [
            "path",
            {
              d: "M7.50006 4H6.37924C5.6175 4 5 4.6175 5 5.37924C5 5.45959 5.00702 5.53979 5.02099 5.61893L6.5 14",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "3",
            },
          ],
        ],
        "AmphoraIcon",
      ),
      d = C(
        [
          [
            "path",
            {
              d: "M9 17.3497C9 17.3497 15.9383 17.8924 16.9154 16.9154C17.8924 15.9383 17.3496 9 17.3496 9M16.5 16.5L6.5 6.5",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
        ],
        "ArrowDownRightIcon",
      ),
      i = C(
        [
          [
            "path",
            {
              d: "M5.5 12.002H19",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M10.9999 18.002C10.9999 18.002 4.99998 13.583 4.99997 12.0019C4.99996 10.4208 11 6.00195 11 6.00195",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
        ],
        "ArrowLeftIcon",
      ),
      u = C(
        [
          [
            "path",
            {
              d: "M18.5 12L4.99997 12",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M13 18C13 18 19 13.5811 19 12C19 10.4188 13 6 13 6",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
        ],
        "ArrowRightIcon",
      ),
      c = C(
        [
          [
            "path",
            {
              d: "M12 5.5V19",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M18 11C18 11 13.5811 5.00001 12 5C10.4188 4.99999 6 11 6 11",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
        ],
        "ArrowUpIcon",
      ),
      L = C(
        [
          [
            "path",
            {
              d: "M9 6.65032C9 6.65032 15.9383 6.10759 16.9154 7.08463C17.8924 8.06167 17.3496 15 17.3496 15M16.5 7.5L6.5 17.5",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
        ],
        "ArrowUpRightIcon",
      ),
      h = C(
        [
          [
            "path",
            {
              d: "M2.25 12C2.25 17.5228 6.72715 22 12.25 22C17.7728 22 22.25 17.5228 22.25 12C22.25 6.47715 17.7728 2 12.25 2C6.72715 2 2.25 6.47715 2.25 12Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M5.25 5L19.25 19",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
        ],
        "BanIcon",
      ),
      a = C(
        [
          [
            "path",
            {
              d: "M20 18.5011L18.349 7.93407C17.8603 4.80601 15.166 2.5 12 2.5C8.83398 2.5 6.13971 4.80601 5.65098 7.93407L4 18.5011",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M20 18.5C20 16.8431 16.4183 15.5 12 15.5C7.58172 15.5 4 16.8431 4 18.5C4 20.1569 7.58172 21.5 12 21.5C16.4183 21.5 20 20.1569 20 18.5Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
          [
            "path",
            {
              d: "M13 18.5H11",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "2",
            },
          ],
        ],
        "BellIcon",
      ),
      p = C(
        [
          [
            "path",
            {
              d: "M7.99978 3.5H6.60021C4.43183 3.5 3.34764 3.5 2.67399 4.17362C2.00034 4.84724 2.00029 5.93144 2.00021 8.09982L2 13.3998C1.99992 15.5684 1.99987 16.6526 2.67353 17.3263C3.34719 18 4.43146 18 6.6 18H8.95042C10.4329 18 11.7092 19.0464 11.9999 20.5V5.5C11.0556 4.24097 9.99989 3.5 7.99978 3.5Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M16.0001 3.5H17.3997C19.5681 3.5 20.6523 3.5 21.3259 4.17362C21.9996 4.84724 21.9996 5.93144 21.9997 8.09982L21.9999 13.3998C22 15.5684 22 16.6526 21.3264 17.3263C20.6527 18 19.5684 18 17.3999 18H15.0495C13.567 18 12.2907 19.0464 12 20.5V5.5C12.9443 4.24097 14 3.5 16.0001 3.5Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
        ],
        "BookOpenIcon",
      ),
      M = C(
        [
          [
            "path",
            {
              d: "M2.79289 21.2071C3.08579 21.5 3.55719 21.5 4.5 21.5H14.5C15.4428 21.5 15.9142 21.5 16.2071 21.2071M2.79289 21.2071C2.5 20.9142 2.5 20.4428 2.5 19.5V9.5C2.5 8.55719 2.5 8.08579 2.79289 7.79289M2.79289 21.2071L8.79289 15.2071M16.2071 21.2071C16.5 20.9142 16.5 20.4428 16.5 19.5V9.5C16.5 8.55719 16.5 8.08579 16.2071 7.79289M16.2071 21.2071L21.2071 16.2071C21.5 15.9142 21.5 15.4428 21.5 14.5V4.5C21.5 3.55719 21.5 3.08579 21.2071 2.79289M16.2071 7.79289C15.9142 7.5 15.4428 7.5 14.5 7.5H4.5C3.55719 7.5 3.08579 7.5 2.79289 7.79289M16.2071 7.79289L21.2071 2.79289M2.79289 7.79289L7.79289 2.79289C8.08579 2.5 8.55719 2.5 9.5 2.5H19.5C20.4428 2.5 20.9142 2.5 21.2071 2.79289M8.79289 15.2071C9.08579 15.5 9.55719 15.5 10.5 15.5H14M8.79289 15.2071C8.5 14.9142 8.5 14.4428 8.5 13.5V10.5",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
        ],
        "BoxIcon",
      ),
      l = C(
        [
          [
            "path",
            {
              d: "M8.64298 3.14559L6.93816 3.93362C4.31272 5.14719 3 5.75397 3 6.75C3 7.74603 4.31272 8.35281 6.93817 9.56638L8.64298 10.3544C10.2952 11.1181 11.1214 11.5 12 11.5C12.8786 11.5 13.7048 11.1181 15.357 10.3544L17.0618 9.56638C19.6873 8.35281 21 7.74603 21 6.75C21 5.75397 19.6873 5.14719 17.0618 3.93362L15.357 3.14559C13.7048 2.38186 12.8786 2 12 2C11.1214 2 10.2952 2.38186 8.64298 3.14559Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M20.788 11.0972C20.9293 11.2959 21 11.5031 21 11.7309C21 12.7127 19.6873 13.3109 17.0618 14.5072L15.357 15.284C13.7048 16.0368 12.8786 16.4133 12 16.4133C11.1214 16.4133 10.2952 16.0368 8.64298 15.284L6.93817 14.5072C4.31272 13.3109 3 12.7127 3 11.7309C3 11.5031 3.07067 11.2959 3.212 11.0972",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
          [
            "path",
            {
              d: "M20.3767 16.2661C20.7922 16.5971 21 16.927 21 17.3176C21 18.2995 19.6873 18.8976 17.0618 20.0939L15.357 20.8707C13.7048 21.6236 12.8786 22 12 22C11.1214 22 10.2952 21.6236 8.64298 20.8707L6.93817 20.0939C4.31272 18.8976 3 18.2995 3 17.3176C3 16.927 3.20778 16.5971 3.62334 16.2661",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "2",
            },
          ],
        ],
        "BoxesIcon",
      ),
      y = C(
        [
          [
            "path",
            {
              d: "M3.01309 4.99084C2.89323 6.05084 3.55249 8.42285 6.48923 8.42285",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M17.5951 8.38081C18.8357 8.57881 21.1132 7.49881 20.9957 5.00281",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
          [
            "path",
            {
              d: "M20.9928 20.9989C21.0528 19.9429 20.1777 17.5549 17.599 17.4229",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeWidth: "1.5",
              key: "2",
            },
          ],
          [
            "path",
            {
              d: "M6.45163 17.4708C5.65013 17.2308 3.01306 18.3348 3.01306 20.9988",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeWidth: "1.5",
              key: "3",
            },
          ],
          [
            "path",
            {
              d: "M9.3299 6.11884C9.35388 5.09884 9.84533 2.99884 12.0029 2.99884C13.9208 2.99884 14.5861 4.61884 14.676 6.11884M6.26131 9.41884C6.38118 8.63884 7.29216 6.81484 9.36586 6.63484C11.4635 6.55564 14.3403 6.58684 14.8797 6.67084C15.5869 6.73377 17.2951 7.43884 17.7506 9.41884C17.9124 10.4388 17.8285 11.8788 17.8524 12.7188C17.8165 13.5588 17.9207 15.2623 17.7565 16.1388C17.6367 17.0988 16.9894 18.4668 16.1024 19.3068C14.7838 20.7228 11.1639 22.2108 8.03534 19.4508C6.41713 17.8908 6.30925 16.3788 6.18939 15.7788C6.15725 15.4571 6.15875 13.8763 6.16541 12.3588C6.14144 11.046 6.17235 9.78063 6.26131 9.41884Z",
              stroke: "currentColor",
              strokeWidth: "1.5",
              key: "4",
            },
          ],
          [
            "path",
            {
              d: "M3.01306 12.8988H5.9498",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeWidth: "1.5",
              key: "5",
            },
          ],
          [
            "path",
            {
              d: "M20.9929 12.8988L18.1161 12.8988",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeWidth: "1.5",
              key: "6",
            },
          ],
          [
            "path",
            {
              d: "M12.0033 16.4988L12.0033 20.2788",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeWidth: "1.5",
              key: "7",
            },
          ],
        ],
        "BugIcon",
      ),
      W = C(
        [
          [
            "path",
            {
              d: "M16 2V6M8 2V6",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M13 4H11C7.22876 4 5.34315 4 4.17157 5.17157C3 6.34315 3 8.22876 3 12V14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22H13C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14V12C21 8.22876 21 6.34315 19.8284 5.17157C18.6569 4 16.7712 4 13 4Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
          [
            "path",
            {
              d: "M3 10H21",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "2",
            },
          ],
          [
            "path",
            {
              d: "M12.1258 14H12.0008M12.1258 18H12.0008M7.625 14H7.5M7.625 18H7.5M16.625 14H16.5M12.2508 14C12.2508 14.1381 12.1389 14.25 12.0008 14.25C11.8628 14.25 11.7508 14.1381 11.7508 14C11.7508 13.8619 11.8628 13.75 12.0008 13.75C12.1389 13.75 12.2508 13.8619 12.2508 14ZM12.2508 18C12.2508 18.1381 12.1389 18.25 12.0008 18.25C11.8628 18.25 11.7508 18.1381 11.7508 18C11.7508 17.8619 11.8628 17.75 12.0008 17.75C12.1389 17.75 12.2508 17.8619 12.2508 18ZM7.75 14C7.75 14.1381 7.63807 14.25 7.5 14.25C7.36193 14.25 7.25 14.1381 7.25 14C7.25 13.8619 7.36193 13.75 7.5 13.75C7.63807 13.75 7.75 13.8619 7.75 14ZM7.75 18C7.75 18.1381 7.63807 18.25 7.5 18.25C7.36193 18.25 7.25 18.1381 7.25 18C7.25 17.8619 7.36193 17.75 7.5 17.75C7.63807 17.75 7.75 17.8619 7.75 18ZM16.75 14C16.75 14.1381 16.6381 14.25 16.5 14.25C16.3619 14.25 16.25 14.1381 16.25 14C16.25 13.8619 16.3619 13.75 16.5 13.75C16.6381 13.75 16.75 13.8619 16.75 14Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "3",
            },
          ],
        ],
        "CalendarClockIcon",
      ),
      j = C(
        [
          [
            "path",
            {
              d: "M5 14L8.5 17.5L19 6.5",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
        ],
        "CheckIcon",
      ),
      H = C(
        [
          [
            "path",
            {
              d: "M18 9.00005C18 9.00005 13.5811 15 12 15C10.4188 15 6 9 6 9",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
        ],
        "ChevronDownIcon",
      ),
      Z = C(
        [
          [
            "path",
            {
              d: "M9.00005 6C9.00005 6 15 10.4189 15 12C15 13.5812 9 18 9 18",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
        ],
        "ChevronRightIcon",
      ),
      V = C(
        [
          [
            "path",
            {
              d: "M17.9998 15C17.9998 15 13.5809 9.00001 11.9998 9C10.4187 8.99999 5.99985 15 5.99985 15",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
        ],
        "ChevronUpIcon",
      ),
      I = C(
        [
          [
            "path",
            {
              d: "M18 14C18 14 13.5811 19 12 19C10.4188 19 6 14 6 14",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M18 9.99996C18 9.99996 13.5811 5.00001 12 5C10.4188 4.99999 6 10 6 10",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
        ],
        "ChevronsUpDownIcon",
      ),
      g = C(
        [
          [
            "path",
            {
              d: "M22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12Z",
              stroke: "currentColor",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M8 12.5L10.5 15L16 9",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
        ],
        "CircleCheckIcon",
      ),
      f = C(
        [
          [
            "path",
            {
              d: "M17 8L18.8398 9.85008C19.6133 10.6279 20 11.0168 20 11.5C20 11.9832 19.6133 12.3721 18.8398 13.1499L17 15",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M7 8L5.16019 9.85008C4.38673 10.6279 4 11.0168 4 11.5C4 11.9832 4.38673 12.3721 5.16019 13.1499L7 15",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
          [
            "path",
            {
              d: "M14.5 4L9.5 20",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "2",
            },
          ],
        ],
        "CodeIcon",
      ),
      w = C(
        [
          [
            "path",
            {
              d: "M7.5 14.5C7.5 11.2002 7.5 9.55025 8.52513 8.52513C9.55025 7.5 11.2002 7.5 14.5 7.5C17.7998 7.5 19.4497 7.5 20.4749 8.52513C21.5 9.55025 21.5 11.2002 21.5 14.5C21.5 17.7998 21.5 19.4497 20.4749 20.4749C19.4497 21.5 17.7998 21.5 14.5 21.5C11.2002 21.5 9.55025 21.5 8.52513 20.4749C7.5 19.4497 7.5 17.7998 7.5 14.5Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M7.5 16.5C6.10355 16.5 5.40533 16.5 4.84402 16.3036C3.83866 15.9518 3.0482 15.1613 2.69641 14.156C2.5 13.5947 2.5 12.8964 2.5 11.5V9.5C2.5 6.20017 2.5 4.55025 3.52513 3.52513C4.55025 2.5 6.20017 2.5 9.5 2.5H11.5C12.8964 2.5 13.5947 2.5 14.156 2.69641C15.1613 3.0482 15.9518 3.83866 16.3036 4.84402C16.5 5.40533 16.5 6.10355 16.5 7.5",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
        ],
        "CopyIcon",
      ),
      v = C(
        [
          [
            "path",
            {
              d: "M21.544 11.045C21.848 11.4713 22 11.6845 22 12C22 12.3155 21.848 12.5287 21.544 12.955C20.1779 14.8706 16.6892 19 12 19C7.31078 19 3.8221 14.8706 2.45604 12.955C2.15201 12.5287 2 12.3155 2 12C2 11.6845 2.15201 11.4713 2.45604 11.045C3.8221 9.12944 7.31078 5 12 5C16.6892 5 20.1779 9.12944 21.544 11.045Z",
              stroke: "currentColor",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15C13.6569 15 15 13.6569 15 12Z",
              stroke: "currentColor",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
        ],
        "EyeIcon",
      ),
      S = C(
        [
          [
            "path",
            {
              d: "M22 8C22 8 18 14 12 14C6 14 2 8 2 8",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M15 13.5L16.5 16",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
          [
            "path",
            {
              d: "M20 11L22 13",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "2",
            },
          ],
          [
            "path",
            {
              d: "M2 13L4 11",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "3",
            },
          ],
          [
            "path",
            {
              d: "M9 13.5L7.5 16",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "4",
            },
          ],
        ],
        "EyeOffIcon",
      ),
      R = C(
        [
          [
            "path",
            {
              d: "M7.42857 3.36201C11.3996 0.664089 17.136 2.12432 19.2301 6.41803M10.8571 21.9236C15.5839 22.5822 20 18.8952 20 14.2103V10.3333M7.42857 20.6058C5.35602 19.1977 4 16.8583 4 14.2103V9.75757C4 8.57285 4.27144 7.44988 4.75704 6.44444",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M16 13.8C16 16.1196 14.2091 18 12 18C9.79086 18 8 16.1196 8 13.8V10.2C8 9.55584 8.13811 8.94555 8.38493 8.4M12 6C14.2091 6 16 7.8804 16 10.2",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
          [
            "path",
            {
              d: "M12 10.5L12 13.5",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "2",
            },
          ],
        ],
        "FingerprintIcon",
      ),
      m = C(
        [
          [
            "path",
            {
              d: "M13.5 13L17 9M14 15C14 16.1046 13.1046 17 12 17C10.8954 17 10 16.1046 10 15C10 13.8954 10.8954 13 12 13C13.1046 13 14 13.8954 14 15Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M6 12C6 8.68629 8.68629 6 12 6C13.0929 6 14.1175 6.29218 15 6.80269",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
          [
            "path",
            {
              d: "M2.50006 12.0001C2.50006 7.52172 2.50006 5.28255 3.8913 3.8913C5.28255 2.50006 7.52172 2.50006 12.0001 2.50006C16.4784 2.50006 18.7176 2.50006 20.1088 3.8913C21.5001 5.28255 21.5001 7.52172 21.5001 12.0001C21.5001 16.4784 21.5001 18.7176 20.1088 20.1088C18.7176 21.5001 16.4784 21.5001 12.0001 21.5001C7.52172 21.5001 5.28255 21.5001 3.8913 20.1088C2.50006 18.7176 2.50006 16.4784 2.50006 12.0001Z",
              stroke: "currentColor",
              strokeWidth: "1.5",
              key: "2",
            },
          ],
        ],
        "GaugeIcon",
      );
    C(
      [
        [
          "path",
          {
            d: "M22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12Z",
            stroke: "currentColor",
            strokeWidth: "1.5",
            key: "0",
          },
        ],
        [
          "path",
          {
            d: "M20 5.69899C19.0653 5.76636 17.8681 6.12824 17.0379 7.20277C15.5385 9.14361 14.039 9.30556 13.0394 8.65861C11.5399 7.6882 12.8 6.11636 11.0401 5.26215C9.89313 4.70542 9.73321 3.19045 10.3716 2",
            stroke: "currentColor",
            strokeLinejoin: "round",
            strokeWidth: "1.5",
            key: "1",
          },
        ],
        [
          "path",
          {
            d: "M2 11C2.7625 11.6621 3.83046 12.2682 5.08874 12.2682C7.68843 12.2682 8.20837 12.7649 8.20837 14.7518C8.20837 16.7387 8.20837 16.7387 8.72831 18.2288C9.06651 19.1981 9.18472 20.1674 8.5106 21",
            stroke: "currentColor",
            strokeLinejoin: "round",
            strokeWidth: "1.5",
            key: "2",
          },
        ],
        [
          "path",
          {
            d: "M22 13.4523C21.1129 12.9411 20 12.7308 18.8734 13.5405C16.7177 15.0898 15.2314 13.806 14.5619 15.0889C13.5765 16.9775 17.0957 17.5711 14 22",
            stroke: "currentColor",
            strokeLinejoin: "round",
            strokeWidth: "1.5",
            key: "3",
          },
        ],
      ],
      "GlobeLockIcon",
    );
    let A = C(
        [
          [
            "circle",
            {
              cx: "12",
              cy: "12",
              r: "10",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M12 16V12",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
          [
            "path",
            {
              d: "M12.125 8.25H12M12.25 8.25C12.25 8.11193 12.1381 8 12 8C11.8619 8 11.75 8.11193 11.75 8.25C11.75 8.38807 11.8619 8.5 12 8.5C12.1381 8.5 12.25 8.38807 12.25 8.25Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "2",
            },
          ],
        ],
        "InfoIcon",
      ),
      x = C(
        [
          [
            "path",
            {
              d: "M15.5 14.5C18.8137 14.5 21.5 11.8137 21.5 8.5C21.5 5.18629 18.8137 2.5 15.5 2.5C12.1863 2.5 9.5 5.18629 9.5 8.5C9.5 9.38041 9.68962 10.2165 10.0303 10.9697L2.5 18.5V21.5H5.5V19.5H7.5V17.5H9.5L13.0303 13.9697C13.7835 14.3104 14.6196 14.5 15.5 14.5Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M17.5 6.5L16.5 7.5",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
        ],
        "KeyRoundIcon",
      ),
      P = C(
        [
          [
            "path",
            {
              d: "M14.5 7H9.5C6.21252 7 4.56878 7 3.46243 7.90796C3.25989 8.07418 3.07418 8.25989 2.90796 8.46243C2 9.56878 2 11.2125 2 14.5C2 17.7875 2 19.4312 2.90796 20.5376C3.07418 20.7401 3.25989 20.9258 3.46243 21.092C4.56878 22 6.21252 22 9.5 22H14.5C17.7875 22 19.4312 22 20.5376 21.092C20.7401 20.9258 20.9258 20.7401 21.092 20.5376C22 19.4312 22 17.7875 22 14.5C22 11.2125 22 9.56878 21.092 8.46243C20.9258 8.25989 20.7401 8.07418 20.5376 7.90796C19.4312 7 17.7875 7 14.5 7Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M12 7V5C12 4.44772 12.4477 4 13 4C13.5523 4 14 3.55228 14 3V2",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
          [
            "path",
            {
              d: "M7 12L8 12",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "2",
            },
          ],
          [
            "path",
            {
              d: "M11.5 12L12.5 12",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "3",
            },
          ],
          [
            "path",
            {
              d: "M16 12L17 12",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "4",
            },
          ],
          [
            "path",
            {
              d: "M7 17L17 17",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "5",
            },
          ],
        ],
        "KeyboardIcon",
      ),
      b = C(
        [
          [
            "path",
            {
              d: "M20.4999 16.5V8.5C20.4999 6.14298 20.4999 4.96447 19.7676 4.23223C19.0354 3.5 17.8569 3.5 15.4999 3.5H8.49988C6.14286 3.5 4.96434 3.5 4.23211 4.23223C3.49988 4.96447 3.49988 6.14298 3.49988 8.5V16.5",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M21.9841 20.5H2.01567C1.63273 20.5 1.38367 20.1088 1.55493 19.7764L3.49988 16.5H20.4999L22.4448 19.7764C22.6161 20.1088 22.367 20.5 21.9841 20.5Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
        ],
        "LaptopIcon",
      ),
      B = C(
        [
          [
            "path",
            {
              d: "M3.88884 9.66294C4.39329 10 5.09552 10 6.49998 10C7.90445 10 8.60668 10 9.11113 9.66294C9.32951 9.51702 9.51701 9.32952 9.66292 9.11114C9.99998 8.60669 9.99998 7.90446 9.99998 6.5C9.99998 5.09554 9.99998 4.39331 9.66292 3.88886C9.51701 3.67048 9.32951 3.48298 9.11113 3.33706C8.60668 3 7.90445 3 6.49998 3C5.09552 3 4.39329 3 3.88884 3.33706C3.67046 3.48298 3.48296 3.67048 3.33705 3.88886C2.99998 4.39331 2.99998 5.09554 2.99998 6.5C2.99998 7.90446 2.99998 8.60669 3.33705 9.11114C3.48296 9.32952 3.67046 9.51702 3.88884 9.66294Z",
              stroke: "currentColor",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M14.8888 9.66294C15.3933 10 16.0955 10 17.5 10C18.9044 10 19.6067 10 20.1111 9.66294C20.3295 9.51702 20.517 9.32952 20.6629 9.11114C21 8.60669 21 7.90446 21 6.5C21 5.09554 21 4.39331 20.6629 3.88886C20.517 3.67048 20.3295 3.48298 20.1111 3.33706C19.6067 3 18.9044 3 17.5 3C16.0955 3 15.3933 3 14.8888 3.33706C14.6705 3.48298 14.483 3.67048 14.337 3.88886C14 4.39331 14 5.09554 14 6.5C14 7.90446 14 8.60669 14.337 9.11114C14.483 9.32952 14.6705 9.51702 14.8888 9.66294Z",
              stroke: "currentColor",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
          [
            "path",
            {
              d: "M3.88884 20.6629C4.39329 21 5.09552 21 6.49998 21C7.90445 21 8.60668 21 9.11113 20.6629C9.32951 20.517 9.51701 20.3295 9.66292 20.1111C9.99998 19.6067 9.99998 18.9045 9.99998 17.5C9.99998 16.0955 9.99998 15.3933 9.66292 14.8889C9.51701 14.6705 9.32951 14.483 9.11113 14.3371C8.60668 14 7.90445 14 6.49998 14C5.09552 14 4.39329 14 3.88884 14.3371C3.67046 14.483 3.48296 14.6705 3.33705 14.8889C2.99998 15.3933 2.99998 16.0955 2.99998 17.5C2.99998 18.9045 2.99998 19.6067 3.33705 20.1111C3.48296 20.3295 3.67046 20.517 3.88884 20.6629Z",
              stroke: "currentColor",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "2",
            },
          ],
          [
            "path",
            {
              d: "M14.8888 20.6629C15.3933 21 16.0955 21 17.5 21C18.9044 21 19.6067 21 20.1111 20.6629C20.3295 20.517 20.517 20.3295 20.6629 20.1111C21 19.6067 21 18.9045 21 17.5C21 16.0955 21 15.3933 20.6629 14.8889C20.517 14.6705 20.3295 14.483 20.1111 14.3371C19.6067 14 18.9044 14 17.5 14C16.0955 14 15.3933 14 14.8888 14.3371C14.6705 14.483 14.483 14.6705 14.337 14.8889C14 15.3933 14 16.0955 14 17.5C14 18.9045 14 19.6067 14.337 20.1111C14.483 20.3295 14.6705 20.517 14.8888 20.6629Z",
              stroke: "currentColor",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "3",
            },
          ],
        ],
        "LayoutGridIcon",
      ),
      O = C(
        [
          [
            "path",
            {
              d: "M2 11.4C2 10.2417 2.24173 10 3.4 10H20.6C21.7583 10 22 10.2417 22 11.4V12.6C22 13.7583 21.7583 14 20.6 14H3.4C2.24173 14 2 13.7583 2 12.6V11.4Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M2 3.4C2 2.24173 2.24173 2 3.4 2H20.6C21.7583 2 22 2.24173 22 3.4V4.6C22 5.75827 21.7583 6 20.6 6H3.4C2.24173 6 2 5.75827 2 4.6V3.4Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
          [
            "path",
            {
              d: "M2 19.4C2 18.2417 2.24173 18 3.4 18H20.6C21.7583 18 22 18.2417 22 19.4V20.6C22 21.7583 21.7583 22 20.6 22H3.4C2.24173 22 2 21.7583 2 20.6V19.4Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeWidth: "1.5",
              key: "2",
            },
          ],
        ],
        "ListIcon",
      ),
      T = C(
        [
          [
            "path",
            {
              d: "M12 3V6",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M12 18V21",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
          [
            "path",
            {
              d: "M21 12L18 12",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeWidth: "1.5",
              key: "2",
            },
          ],
          [
            "path",
            {
              d: "M6 12L3 12",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeWidth: "1.5",
              key: "3",
            },
          ],
          [
            "path",
            {
              d: "M18.3635 5.63672L16.2422 7.75804",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeWidth: "1.5",
              key: "4",
            },
          ],
          [
            "path",
            {
              d: "M7.75804 16.2422L5.63672 18.3635",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeWidth: "1.5",
              key: "5",
            },
          ],
          [
            "path",
            {
              d: "M18.3635 18.3635L16.2422 16.2422",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeWidth: "1.5",
              key: "6",
            },
          ],
          [
            "path",
            {
              d: "M7.75804 7.75804L5.63672 5.63672",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeWidth: "1.5",
              key: "7",
            },
          ],
        ],
        "Loader2Icon",
      );
    C(
      [
        [
          "path",
          {
            d: "M12 14.5V17.5M13 14.5C13 15.0523 12.5523 15.5 12 15.5C11.4477 15.5 11 15.0523 11 14.5C11 13.9477 11.4477 13.5 12 13.5C12.5523 13.5 13 13.9477 13 14.5Z",
            stroke: "currentColor",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            strokeWidth: "1.5",
            key: "0",
          },
        ],
        [
          "path",
          {
            d: "M16.5 9V6.5C16.5 4.01472 14.4853 2 12 2C9.51471 2 7.49999 4.01472 7.49999 6.5V9",
            stroke: "currentColor",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            strokeWidth: "1.5",
            key: "1",
          },
        ],
        [
          "path",
          {
            d: "M4.2678 18.8447C4.49268 20.515 5.87612 21.8235 7.55965 21.9009C8.97627 21.966 10.4153 22 12 22C13.5847 22 15.0237 21.966 16.4403 21.9009C18.1239 21.8235 19.5073 20.515 19.7322 18.8447C19.8789 17.7547 20 16.6376 20 15.5C20 14.3624 19.8789 13.2453 19.7322 12.1553C19.5073 10.485 18.1239 9.17649 16.4403 9.09909C15.0237 9.03397 13.5847 9 12 9C10.4153 9 8.97627 9.03397 7.55965 9.09909C5.87612 9.17649 4.49268 10.485 4.2678 12.1553C4.12104 13.2453 3.99999 14.3624 3.99999 15.5C3.99999 16.6376 4.12104 17.7547 4.2678 18.8447Z",
            stroke: "currentColor",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            strokeWidth: "1.5",
            key: "2",
          },
        ],
      ],
      "LockIcon",
    );
    let D = C(
        [
          [
            "path",
            {
              d: "M15.5 8.04045C15.4588 6.87972 15.3216 6.15451 14.8645 5.58671C14.2114 4.77536 13.0944 4.52064 10.8605 4.01121L9.85915 3.78286C6.4649 3.00882 4.76777 2.6218 3.63388 3.51317C2.5 4.40454 2.5 6.1257 2.5 9.56803V14.432C2.5 17.8743 2.5 19.5955 3.63388 20.4868C4.76777 21.3782 6.4649 20.9912 9.85915 20.2171L10.8605 19.9888C13.0944 19.4794 14.2114 19.2246 14.8645 18.4133C15.3216 17.8455 15.4588 17.1203 15.5 15.9595",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M18.5 9.01172C18.5 9.01172 21.5 11.2212 21.5 12.0117C21.5 12.8023 18.5 15.0117 18.5 15.0117M21 12.0117H8.49998",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
        ],
        "LogOutIcon",
      ),
      U = C(
        [
          [
            "path",
            {
              d: "M2 6L8.91302 9.91697C11.4616 11.361 12.5384 11.361 15.087 9.91697L22 6",
              stroke: "currentColor",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M2.01577 13.4756C2.08114 16.5412 2.11383 18.0739 3.24496 19.2094C4.37608 20.3448 5.95033 20.3843 9.09883 20.4634C11.0393 20.5122 12.9607 20.5122 14.9012 20.4634C18.0497 20.3843 19.6239 20.3448 20.7551 19.2094C21.8862 18.0739 21.9189 16.5412 21.9842 13.4756C22.0053 12.4899 22.0053 11.5101 21.9842 10.5244C21.9189 7.45886 21.8862 5.92609 20.7551 4.79066C19.6239 3.65523 18.0497 3.61568 14.9012 3.53657C12.9607 3.48781 11.0393 3.48781 9.09882 3.53656C5.95033 3.61566 4.37608 3.65521 3.24495 4.79065C2.11382 5.92608 2.08114 7.45885 2.01576 10.5244C1.99474 11.5101 1.99475 12.4899 2.01577 13.4756Z",
              stroke: "currentColor",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
        ],
        "MailIcon",
      ),
      K = C(
        [
          [
            "path",
            {
              d: "M9 6V14H6C5.07003 14 4.60504 14 4.22354 13.8978C3.18827 13.6204 2.37962 12.8117 2.10222 11.7765C2 11.395 2 10.93 2 10C2 9.07003 2 8.60504 2.10222 8.22354C2.37962 7.18827 3.18827 6.37962 4.22354 6.10222C4.60504 6 5.07003 6 6 6H9Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M9 14L9.96466 18.8233C9.98816 18.9408 10 19.0604 10 19.1802V19.3411C10 20.2573 9.25728 21 8.34109 21C7.55885 21 6.8829 20.4536 6.719 19.6887L5.5 14",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
          [
            "path",
            {
              d: "M9 6H10C11.2982 6 12.5614 5.57893 13.6 4.8L15.747 3.18974C15.9112 3.06658 16.111 3 16.3162 3C16.7246 3 17.0909 3.25961 17.2088 3.65054C17.5537 4.79327 18 6.72718 18 10C18 13.2728 17.5537 15.2067 17.2088 16.3495C17.0909 16.7404 16.7246 17 16.3162 17C16.111 17 15.9112 16.9334 15.747 16.8103L13.6 15.2C12.5614 14.4211 11.2982 14 10 14H9V6Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "2",
            },
          ],
          [
            "path",
            {
              d: "M21 9.99996H22M20.5 6.00109L21.5 5.40637M20.5 14L21.5 14.6481",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "3",
            },
          ],
        ],
        "MegaphoneIcon",
      ),
      q = C(
        [
          [
            "path",
            {
              d: "M21.3 10.5C21.4311 11.1462 21.5 11.8151 21.5 12.5C21.5 18.0228 17.0228 22.5 11.5 22.5C5.97715 22.5 1.5 18.0228 1.5 12.5C1.5 6.97715 5.97715 2.5 11.5 2.5C12.1849 2.5 12.8538 2.56886 13.5 2.70004",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M19.494 1.5V7.5M22.5 4.494L16.5 4.494",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
          [
            "path",
            {
              d: "M7.5 15.5C8.41212 16.7144 9.86433 17.5 11.5 17.5C13.1357 17.5 14.5879 16.7144 15.5 15.5",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "2",
            },
          ],
          [
            "path",
            {
              d: "M15.125 8.887V9.41649M7.875 8.887V9.41649M8.25 9.25C8.25 8.83579 8.08211 8.5 7.875 8.5C7.66789 8.5 7.5 8.83579 7.5 9.25C7.5 9.66421 7.66789 10 7.875 10C8.08211 10 8.25 9.66421 8.25 9.25ZM15.5 9.25C15.5 8.83579 15.3321 8.5 15.125 8.5C14.9179 8.5 14.75 8.83579 14.75 9.25C14.75 9.66421 14.9179 10 15.125 10C15.3321 10 15.5 9.66421 15.5 9.25Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "3",
            },
          ],
        ],
        "SmilePlusIcon",
      ),
      E = C(
        [
          [
            "path",
            {
              d: "M21.9598 12.9919C21.6856 17.2342 18.3536 20.6134 14.1706 20.8915C13.4574 20.9389 12.7285 21.001 12 21.001C10.4054 21.001 8.95127 20.8637 7.44544 20.2902C7.44544 20.2902 5.56108 21.7589 3.69962 21.4587C3.31009 21.3959 3.11532 21.3644 3.00091 21.1343C2.8865 20.9042 3.00788 20.6756 3.25063 20.2185C3.65964 19.4483 3.92248 18.6737 3.80076 17.8306C3.73703 17.3892 3.50433 16.9974 3.27644 16.6136L3.26529 16.5948C2.62637 15.5188 2.12462 14.2975 2.04024 12.9919C1.98659 12.1617 1.98659 11.3019 2.04024 10.4717C2.31441 6.22935 5.64639 2.85011 9.8294 2.57205C11.2536 2.47738 12.7435 2.47719 14.1706 2.57205C18.3536 2.85011 21.6856 6.22935 21.9598 10.4717C22.0134 11.3019 22.0134 12.1617 21.9598 12.9919Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M8.75 14.501H15.25M8.75 9.50098H12.25",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
        ],
        "MessageSquareIcon",
      ),
      N = C(
        [
          [
            "path",
            {
              d: "M12 21.5C17.2467 21.5 21.5 17.2467 21.5 12C21.5 6.75329 17.2467 2.5 12 2.5C6.75329 2.5 2.5 6.75329 2.5 12C2.5 13.3377 2.66372 14.5604 3.1189 15.6954C3.81756 17.4374 3.68195 18.9241 2.5 20.5C3.86146 21.1644 5.86811 21.1419 7 20.0725C8.45323 20.9748 10.1636 21.5 12 21.5Z",
              stroke: "currentColor",
              strokeLinecap: "square",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M12.2 12.0002H12M7.69961 11.9999H7.49961M16.6996 11.9999H16.4996M12.4 12.0002C12.4 12.2212 12.2209 12.4002 12 12.4002C11.7791 12.4002 11.6 12.2212 11.6 12.0002C11.6 11.7793 11.7791 11.6002 12 11.6002C12.2209 11.6002 12.4 11.7793 12.4 12.0002ZM7.89961 11.9999C7.89961 12.2208 7.72052 12.3999 7.49961 12.3999C7.2787 12.3999 7.09961 12.2208 7.09961 11.9999C7.09961 11.7789 7.2787 11.5999 7.49961 11.5999C7.72052 11.5999 7.89961 11.7789 7.89961 11.9999ZM16.8996 11.9999C16.8996 12.2208 16.7205 12.3999 16.4996 12.3999C16.2787 12.3999 16.0996 12.2208 16.0996 11.9999C16.0996 11.7789 16.2787 11.5999 16.4996 11.5999C16.7205 11.5999 16.8996 11.7789 16.8996 11.9999Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
        ],
        "MessagesSquareIcon",
      );
    C(
      [
        [
          "path",
          {
            d: "M20 12L4 12",
            stroke: "currentColor",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            strokeWidth: "1.5",
            key: "0",
          },
        ],
      ],
      "MinusIcon",
    );
    let G = C(
        [
          [
            "path",
            {
              d: "M12 17H8C5.17157 17 3.75736 17 2.87868 16.1213C2 15.2426 2 13.8284 2 11V9C2 6.17157 2 4.75736 2.87868 3.87868C3.75736 3 5.17157 3 8 3H16C18.8284 3 20.2426 3 21.1213 3.87868C21.9466 4.70398 21.9968 6.00173 21.9998 8.5",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M16 14V18C16 19.4142 16 20.1213 16.4393 20.5607C16.8787 21 17.5858 21 19 21C20.4142 21 21.1213 21 21.5607 20.5607C22 20.1213 22 19.4142 22 18V14C22 12.5858 22 11.8787 21.5607 11.4393C21.1213 11 20.4142 11 19 11C17.5858 11 16.8787 11 16.4393 11.4393C16 11.8787 16 12.5858 16 14Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
          [
            "path",
            {
              d: "M10 21H8M10 21C10.8284 21 11.5 20.3284 11.5 19.5V17L12 17M10 21H12.5V17L12 17M12 17V21",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "2",
            },
          ],
        ],
        "MonitorSmartphoneIcon",
      ),
      X = C(
        [
          [
            "path",
            {
              d: "M21.5 14.0784C20.3003 14.7189 18.9301 15.0821 17.4751 15.0821C12.7491 15.0821 8.91792 11.2509 8.91792 6.52485C8.91792 5.06986 9.28105 3.69968 9.92163 2.5C5.66765 3.49698 2.5 7.31513 2.5 11.8731C2.5 17.1899 6.8101 21.5 12.1269 21.5C16.6849 21.5 20.503 18.3324 21.5 14.0784Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
        ],
        "MoonIcon",
      ),
      z = C(
        [
          [
            "path",
            {
              d: "M6.00449 12.5V12M18.0045 12.5V12M12.0045 12.5V12M7.00449 12.5C7.00449 11.9477 6.55677 11.5 6.00449 11.5C5.4522 11.5 5.00449 11.9477 5.00449 12.5C5.00449 13.0523 5.4522 13.5 6.00449 13.5C6.55677 13.5 7.00449 13.0523 7.00449 12.5ZM19.0045 12.5C19.0045 11.9477 18.5568 11.5 18.0045 11.5C17.4522 11.5 17.0045 11.9477 17.0045 12.5C17.0045 13.0523 17.4522 13.5 18.0045 13.5C18.5568 13.5 19.0045 13.0523 19.0045 12.5ZM13.0045 12.5C13.0045 11.9477 12.5568 11.5 12.0045 11.5C11.4522 11.5 11.0045 11.9477 11.0045 12.5C11.0045 13.0523 11.4522 13.5 12.0045 13.5C12.5568 13.5 13.0045 13.0523 13.0045 12.5Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
        ],
        "MoreHorizontalIcon",
      ),
      F = C(
        [
          [
            "path",
            {
              d: "M22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M14.9994 15L12 12.0003M12 12.0003L9 9M12 12.0003L9.00064 15M12 12.0003L15 9",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
        ],
        "OctagonXIcon",
      ),
      J = C(
        [
          [
            "path",
            {
              d: "M12 22C11.1818 22 10.4002 21.6698 8.83693 21.0095C4.94564 19.3657 3 18.5438 3 17.1613C3 16.7742 3 10.0645 3 7M12 22C12.8182 22 13.5998 21.6698 15.1631 21.0095C19.0544 19.3657 21 18.5438 21 17.1613V7M12 22L12 11.3548",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M8.32592 9.69138L5.40472 8.27785C3.80157 7.5021 3 7.11423 3 6.5C3 5.88577 3.80157 5.4979 5.40472 4.72215L8.32592 3.30862C10.1288 2.43621 11.0303 2 12 2C12.9697 2 13.8712 2.4362 15.6741 3.30862L18.5953 4.72215C20.1984 5.4979 21 5.88577 21 6.5C21 7.11423 20.1984 7.5021 18.5953 8.27785L15.6741 9.69138C13.8712 10.5638 12.9697 11 12 11C11.0303 11 10.1288 10.5638 8.32592 9.69138Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
          [
            "path",
            {
              d: "M6 12L8 13",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "2",
            },
          ],
          [
            "path",
            {
              d: "M17 4L7 9",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "3",
            },
          ],
        ],
        "PackageIcon",
      ),
      Q = C(
        [
          [
            "path",
            {
              d: "M22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C12.8417 22 14 22.1163 14 21C14 20.391 13.6832 19.9212 13.3686 19.4544C12.9082 18.7715 12.4523 18.0953 13 17C13.6667 15.6667 14.7778 15.6667 16.4815 15.6667C17.3334 15.6667 18.3334 15.6667 19.5 15.5C21.601 15.1999 22 13.9084 22 12Z",
              stroke: "currentColor",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "circle",
            {
              cx: "9.5",
              cy: "8.5",
              r: "1.5",
              stroke: "currentColor",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
          [
            "circle",
            {
              cx: "16.5",
              cy: "9.5",
              r: "1.5",
              stroke: "currentColor",
              strokeWidth: "1.5",
              key: "2",
            },
          ],
          [
            "path",
            {
              d: "M7.125 15H7M7.25 15C7.25 15.1381 7.13807 15.25 7 15.25C6.86193 15.25 6.75 15.1381 6.75 15C6.75 14.8619 6.86193 14.75 7 14.75C7.13807 14.75 7.25 14.8619 7.25 15Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "3",
            },
          ],
        ],
        "PaletteIcon",
      ),
      Y = C(
        [
          [
            "path",
            {
              d: "M2 12C2 8.31087 2 6.4663 2.81382 5.15877C3.1149 4.67502 3.48891 4.25427 3.91891 3.91554C5.08116 3 6.72077 3 10 3H14C17.2792 3 18.9188 3 20.0811 3.91554C20.5111 4.25427 20.8851 4.67502 21.1862 5.15877C22 6.4663 22 8.31087 22 12C22 15.6891 22 17.5337 21.1862 18.8412C20.8851 19.325 20.5111 19.7457 20.0811 20.0845C18.9188 21 17.2792 21 14 21H10C6.72077 21 5.08116 21 3.91891 20.0845C3.48891 19.7457 3.1149 19.325 2.81382 18.8412C2 17.5337 2 15.6891 2 12Z",
              stroke: "currentColor",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M9.5 3L9.5 21",
              stroke: "currentColor",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
          [
            "path",
            {
              d: "M5 7H6M5 10H6",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "2",
            },
          ],
        ],
        "PanelLeftIcon",
      ),
      $ = C(
        [
          [
            "path",
            {
              d: "M2 12C2 8.3109 2 6.46633 2.81382 5.1588C3.1149 4.67505 3.48891 4.2543 3.91891 3.91557C5.08116 3.00003 6.72077 3.00003 10 3.00003H14C17.2792 3.00003 18.9188 3.00003 20.0811 3.91557C20.5111 4.2543 20.8851 4.67505 21.1862 5.1588C22 6.46633 22 8.3109 22 12C22 15.6892 22 17.5337 21.1862 18.8413C20.8851 19.325 20.5111 19.7458 20.0811 20.0845C18.9188 21 17.2792 21 14 21H10C6.72077 21 5.08116 21 3.91891 20.0845C3.48891 19.7458 3.1149 19.325 2.81382 18.8413C2 17.5337 2 15.6892 2 12Z",
              stroke: "currentColor",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M14.5 3.00003L14.5 21",
              stroke: "currentColor",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
          [
            "path",
            {
              d: "M18 7.00006H19M18 10.0001H19",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "2",
            },
          ],
        ],
        "PanelRightCloseIcon",
      ),
      _ = C(
        [
          [
            "path",
            {
              d: "M22 12C22 8.25027 22 6.3754 21.0451 5.06107C20.7367 4.6366 20.3634 4.26331 19.9389 3.95491C18.6246 3 16.7497 3 13 3H11C7.25027 3 5.3754 3 4.06107 3.95491C3.6366 4.26331 3.26331 4.6366 2.95491 5.06107C2 6.3754 2 8.25027 2 12C2 15.7497 2 17.6246 2.95491 18.9389C3.26331 19.3634 3.6366 19.7367 4.06107 20.0451C5.3754 21 7.25027 21 11 21H13C16.7497 21 18.6246 21 19.9389 20.0451C20.3634 19.7367 20.7367 19.3634 21.0451 18.9389C22 17.6246 22 15.7497 22 12Z",
              stroke: "currentColor",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M14.5 3.5L14.5 20.5",
              stroke: "currentColor",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
          [
            "path",
            {
              d: "M19 7H17.5",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "2",
            },
          ],
          [
            "path",
            {
              d: "M19 11H17.5",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "3",
            },
          ],
          [
            "path",
            {
              d: "M8 10L9.22654 11.0572C9.74218 11.5016 10 11.7239 10 12C10 12.2761 9.74218 12.4984 9.22654 12.9428L8 14",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "4",
            },
          ],
        ],
        "PanelRightOpenIcon",
      ),
      oo = C(
        [
          [
            "path",
            {
              d: "M4 7C4 5.58579 4 4.87868 4.43934 4.43934C4.87868 4 5.58579 4 7 4C8.41421 4 9.12132 4 9.56066 4.43934C10 4.87868 10 5.58579 10 7V17C10 18.4142 10 19.1213 9.56066 19.5607C9.12132 20 8.41421 20 7 20C5.58579 20 4.87868 20 4.43934 19.5607C4 19.1213 4 18.4142 4 17V7Z",
              stroke: "currentColor",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M14 7C14 5.58579 14 4.87868 14.4393 4.43934C14.8787 4 15.5858 4 17 4C18.4142 4 19.1213 4 19.5607 4.43934C20 4.87868 20 5.58579 20 7V17C20 18.4142 20 19.1213 19.5607 19.5607C19.1213 20 18.4142 20 17 20C15.5858 20 14.8787 20 14.4393 19.5607C14 19.1213 14 18.4142 14 17V7Z",
              stroke: "currentColor",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
        ],
        "PauseIcon",
      ),
      or = C(
        [
          [
            "path",
            {
              d: "M16.4249 4.60509L17.4149 3.6151C18.2351 2.79497 19.5648 2.79497 20.3849 3.6151C21.205 4.43524 21.205 5.76493 20.3849 6.58507L19.3949 7.57506M16.4249 4.60509L9.76558 11.2644C9.25807 11.772 8.89804 12.4078 8.72397 13.1041L8 16L10.8959 15.276C11.5922 15.102 12.228 14.7419 12.7356 14.2344L19.3949 7.57506M16.4249 4.60509L19.3949 7.57506",
              stroke: "currentColor",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M18.9999 13.5C18.9999 16.7875 18.9999 18.4312 18.092 19.5376C17.9258 19.7401 17.7401 19.9258 17.5375 20.092C16.4312 21 14.7874 21 11.4999 21H11C7.22876 21 5.34316 21 4.17159 19.8284C3.00003 18.6569 3 16.7712 3 13V12.5C3 9.21252 3 7.56879 3.90794 6.46244C4.07417 6.2599 4.2599 6.07417 4.46244 5.90794C5.56879 5 7.21252 5 10.5 5",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
        ],
        "PencilIcon",
      ),
      oe = C(
        [
          [
            "path",
            {
              d: "M18.8906 12.846C18.5371 14.189 16.8667 15.138 13.5257 17.0361C10.296 18.8709 8.6812 19.7884 7.37983 19.4196C6.8418 19.2671 6.35159 18.9776 5.95624 18.5787C5 17.6139 5 15.7426 5 12C5 8.2574 5 6.3861 5.95624 5.42132C6.35159 5.02245 6.8418 4.73288 7.37983 4.58042C8.6812 4.21165 10.296 5.12907 13.5257 6.96393C16.8667 8.86197 18.5371 9.811 18.8906 11.154C19.0365 11.7084 19.0365 12.2916 18.8906 12.846Z",
              stroke: "currentColor",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
        ],
        "PlayIcon",
      ),
      ot = C(
        [
          [
            "path",
            {
              d: "M12 4V20M20 12H4",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
        ],
        "PlusIcon",
      ),
      on = C(
        [
          [
            "path",
            {
              d: "M16.5962 16.5962C14.0578 19.1346 9.94221 19.1346 7.40381 16.5962C4.8654 14.0578 4.8654 9.94221 7.40381 7.40381C8.92815 5.87946 11.0212 5.27051 13 5.57693",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M12 12L16.9497 7.05025C17.9829 6.01707 18.4995 5.50048 18.3867 4.75173C18.2739 4.00298 17.7382 3.7198 16.6667 3.15343C15.2736 2.41699 13.6855 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 10.5778 21.7031 9.22492 21.1679 8",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
        ],
        "RadarIcon",
      ),
      oC = C(
        [
          [
            "path",
            {
              d: "M6.21875 11.618L3.31189 11.2378C2.71644 11.1606 2.31883 10.5841 2.58348 10.0458C3.42523 8.33365 5.6195 6.35437 9.73988 6.68079M6.21875 11.618C7.27445 9.85426 8.57175 8.00435 9.73988 6.68079M6.21875 11.618L11.882 17.2812M9.73988 6.68079C13.4105 2.58986 17.1745 1.728 19.5937 2.06685C20.5508 2.2009 21.2991 2.94917 21.4332 3.90626C21.772 6.32551 20.9101 10.0895 16.8192 13.7601M11.882 17.2812L12.2622 20.1881C12.3394 20.7836 12.9159 21.1812 13.4542 20.9165C15.1664 20.0748 17.1456 17.8805 16.8192 13.7601M11.882 17.2812C13.6457 16.2255 15.4956 14.9282 16.8192 13.7601",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M17.5 8C17.5 6.89543 16.6046 6 15.5 6C14.3954 6 13.5 6.89543 13.5 8C13.5 9.10457 14.3954 10 15.5 10C16.6046 10 17.5 9.10457 17.5 8Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
          [
            "path",
            {
              d: "M4 22L8 18M4 17L5.5 15.5",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "2",
            },
          ],
        ],
        "RocketIcon",
      ),
      ok = C(
        [
          [
            "path",
            {
              d: "M20.0092 2V5.13219C20.0092 5.42605 19.6418 5.55908 19.4537 5.33333C17.6226 3.2875 14.9617 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
        ],
        "RefreshCwIcon",
      ),
      os = C(
        [
          [
            "path",
            {
              d: "M20.5 5.5H9.5C5.78672 5.5 3 8.18503 3 12",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M3.5 18.5H14.5C18.2133 18.5 21 15.815 21 12",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
          [
            "path",
            {
              d: "M18.5 3C18.5 3 21 4.84122 21 5.50002C21 6.15882 18.5 8 18.5 8",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "2",
            },
          ],
          [
            "path",
            {
              d: "M5.49998 16C5.49998 16 3.00001 17.8412 3 18.5C2.99999 19.1588 5.5 21 5.5 21",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "3",
            },
          ],
        ],
        "RotateCcwIcon",
      ),
      od = C(
        [
          [
            "path",
            {
              d: "M20.4999 14V10C20.4999 6.22876 20.4999 4.34315 19.3284 3.17157C18.1568 2 16.2712 2 12.4999 2H11.5C7.72883 2 5.84323 2 4.67166 3.17156C3.50008 4.34312 3.50007 6.22872 3.50004 9.99993L3.5 13.9999C3.49997 17.7712 3.49995 19.6568 4.67153 20.8284C5.8431 22 7.72873 22 11.5 22H12.4999C16.2712 22 18.1568 22 19.3284 20.8284C20.4999 19.6569 20.4999 17.7712 20.4999 14Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M8 7H16M8 12H16M8 17L12 17",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
        ],
        "ScrollTextIcon",
      ),
      oi = C(
        [
          [
            "path",
            {
              d: "M17 17L21 21",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19C15.4183 19 19 15.4183 19 11Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
        ],
        "SearchIcon",
      ),
      ou = C(
        [
          [
            "path",
            {
              d: "M17 17L21 21",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19C15.4183 19 19 15.4183 19 11Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
          [
            "path",
            {
              d: "M8 8L11 11M11 11L14 14M11 11L14 8M11 11L8 14",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "2",
            },
          ],
        ],
        "SearchXIcon",
      ),
      oc = C(
        [
          [
            "path",
            {
              d: "M21.0477 3.05293C18.8697 0.707363 2.48648 6.4532 2.50001 8.551C2.51535 10.9299 8.89809 11.6617 10.6672 12.1581C11.7311 12.4565 12.016 12.7625 12.2613 13.8781C13.3723 18.9305 13.9301 21.4435 15.2014 21.4996C17.2278 21.5892 23.1733 5.342 21.0477 3.05293Z",
              stroke: "currentColor",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M11.4999 12.5L14.9999 9",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
        ],
        "SendIcon",
      ),
      oL = C(
        [
          [
            "path",
            {
              d: "M15.5 12C15.5 13.933 13.933 15.5 12 15.5C10.067 15.5 8.5 13.933 8.5 12C8.5 10.067 10.067 8.5 12 8.5C13.933 8.5 15.5 10.067 15.5 12Z",
              stroke: "currentColor",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M21.011 14.0965C21.5329 13.9558 21.7939 13.8854 21.8969 13.7508C22 13.6163 22 13.3998 22 12.9669V11.0332C22 10.6003 22 10.3838 21.8969 10.2493C21.7938 10.1147 21.5329 10.0443 21.011 9.90358C19.0606 9.37759 17.8399 7.33851 18.3433 5.40087C18.4817 4.86799 18.5509 4.60156 18.4848 4.44529C18.4187 4.28902 18.2291 4.18134 17.8497 3.96596L16.125 2.98673C15.7528 2.77539 15.5667 2.66972 15.3997 2.69222C15.2326 2.71472 15.0442 2.90273 14.6672 3.27873C13.208 4.73448 10.7936 4.73442 9.33434 3.27864C8.95743 2.90263 8.76898 2.71463 8.60193 2.69212C8.43489 2.66962 8.24877 2.77529 7.87653 2.98663L6.15184 3.96587C5.77253 4.18123 5.58287 4.28891 5.51678 4.44515C5.45068 4.6014 5.51987 4.86787 5.65825 5.4008C6.16137 7.3385 4.93972 9.37763 2.98902 9.9036C2.46712 10.0443 2.20617 10.1147 2.10308 10.2492C2 10.3838 2 10.6003 2 11.0332V12.9669C2 13.3998 2 13.6163 2.10308 13.7508C2.20615 13.8854 2.46711 13.9558 2.98902 14.0965C4.9394 14.6225 6.16008 16.6616 5.65672 18.5992C5.51829 19.1321 5.44907 19.3985 5.51516 19.5548C5.58126 19.7111 5.77092 19.8188 6.15025 20.0341L7.87495 21.0134C8.24721 21.2247 8.43334 21.3304 8.6004 21.3079C8.76746 21.2854 8.95588 21.0973 9.33271 20.7213C10.7927 19.2644 13.2088 19.2643 14.6689 20.7212C15.0457 21.0973 15.2341 21.2853 15.4012 21.3078C15.5682 21.3303 15.7544 21.2246 16.1266 21.0133L17.8513 20.034C18.2307 19.8187 18.4204 19.711 18.4864 19.5547C18.5525 19.3984 18.4833 19.132 18.3448 18.5991C17.8412 16.6616 19.0609 14.6226 21.011 14.0965Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
        ],
        "SettingsIcon",
      ),
      oh = C(
        [
          [
            "path",
            {
              d: "M10 4H14C17.7712 4 19.6569 4 20.8284 5.17157C22 6.34315 22 8.22876 22 12C22 15.7712 22 17.6569 20.8284 18.8284C19.6569 20 17.7712 20 14 20H10C6.22876 20 4.34315 20 3.17157 18.8284C2 17.6569 2 15.7712 2 12C2 8.22876 2 6.34315 3.17157 5.17157C4.34315 4 6.22876 4 10 4Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M2.5 9H21.5",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
          [
            "path",
            {
              d: "M14 15L18 15",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "2",
            },
          ],
        ],
        "CreditCardIcon",
      ),
      oa = C(
        [
          [
            "path",
            {
              d: "M4 11V15C4 18.2998 4 19.9497 5.02513 20.9749C6.05025 22 7.70017 22 11 22H13C16.2998 22 17.9497 22 18.9749 20.9749C20 19.9497 20 18.2998 20 15V11",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M3 9C3 8.25231 3 7.87846 3.20096 7.6C3.33261 7.41758 3.52197 7.26609 3.75 7.16077C4.09808 7 4.56538 7 5.5 7H18.5C19.4346 7 19.9019 7 20.25 7.16077C20.478 7.26609 20.6674 7.41758 20.799 7.6C21 7.87846 21 8.25231 21 9C21 9.74769 21 10.1215 20.799 10.4C20.6674 10.5824 20.478 10.7339 20.25 10.8392C19.9019 11 19.4346 11 18.5 11H5.5C4.56538 11 4.09808 11 3.75 10.8392C3.52197 10.7339 3.33261 10.5824 3.20096 10.4C3 10.1215 3 9.74769 3 9Z",
              stroke: "currentColor",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
          [
            "path",
            {
              d: "M6 3.78571C6 2.79949 6.79949 2 7.78571 2H8.14286C10.2731 2 12 3.7269 12 5.85714V7H9.21429C7.43908 7 6 5.56091 6 3.78571Z",
              stroke: "currentColor",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "2",
            },
          ],
          [
            "path",
            {
              d: "M18 3.78571C18 2.79949 17.2005 2 16.2143 2H15.8571C13.7269 2 12 3.7269 12 5.85714V7H14.7857C16.5609 7 18 5.56091 18 3.78571Z",
              stroke: "currentColor",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "3",
            },
          ],
          [
            "path",
            {
              d: "M12 11L12 22",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "4",
            },
          ],
        ],
        "GiftIcon",
      ),
      op = C(
        [
          [
            "path",
            {
              d: "M22 12C22 17.5227 17.5229 22 12 22C6.47713 22 2 17.5227 2 12C2 6.47713 6.47713 2 12 2C17.5229 2 22 6.47713 22 12Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M16.5 12C16.5 14.4852 14.4853 16.5 12 16.5C9.51471 16.5 7.5 14.4852 7.5 12C7.5 9.51471 9.51471 7.5 12 7.5C14.4853 7.5 16.5 9.51471 16.5 12Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
          [
            "path",
            {
              d: "M12 2V22",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "2",
            },
          ],
        ],
        "SunMoonIcon",
      ),
      oM = C(
        [
          [
            "ellipse",
            {
              cx: "15.5",
              cy: "11",
              rx: "6.5",
              ry: "2",
              stroke: "currentColor",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M22 15.5C22 16.6046 19.0899 17.5 15.5 17.5C11.9101 17.5 9 16.6046 9 15.5",
              stroke: "currentColor",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
          [
            "path",
            {
              d: "M22 11V19.8C22 21.015 19.0899 22 15.5 22C11.9101 22 9 21.015 9 19.8V11",
              stroke: "currentColor",
              strokeWidth: "1.5",
              key: "2",
            },
          ],
          [
            "ellipse",
            {
              cx: "8.5",
              cy: "4",
              rx: "6.5",
              ry: "2",
              stroke: "currentColor",
              strokeWidth: "1.5",
              key: "3",
            },
          ],
          [
            "path",
            {
              d: "M6 11C4.10819 10.7698 2.36991 10.1745 2 9M6 16C4.10819 15.7698 2.36991 15.1745 2 14",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeWidth: "1.5",
              key: "4",
            },
          ],
          [
            "path",
            {
              d: "M6 21C4.10819 20.7698 2.36991 20.1745 2 19V4",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeWidth: "1.5",
              key: "5",
            },
          ],
          [
            "path",
            {
              d: "M15 6V4",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeWidth: "1.5",
              key: "6",
            },
          ],
        ],
        "CoinsIcon",
      ),
      ol = C(
        [
          [
            "path",
            {
              d: "M19.0001 13V14C19.0001 17.2998 19.0001 18.9497 17.9749 19.9749C16.9498 21 15.2999 21 12.0001 21H10.0001C6.70023 21 5.05031 21 4.02519 19.9749C3.00006 18.9497 3.00006 17.2998 3.00006 14V12C3.00006 8.70017 3.00006 7.05025 4.02519 6.02513C5.05031 5 6.70023 5 10.0001 5H11.0001",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M14 3H18C19.4142 3 20.1213 3 20.5607 3.43934C21 3.87868 21 4.58579 21 6V10M20 4L11 13",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
        ],
        "ShareIcon",
      ),
      oy = C(
        [
          [
            "path",
            {
              d: "M18.7088 3.49534C16.8165 2.55382 14.5009 2 12 2C9.4991 2 7.1835 2.55382 5.29116 3.49534C4.36318 3.95706 3.89919 4.18792 3.4496 4.91378C3 5.63965 3 6.34248 3 7.74814V11.2371C3 16.9205 7.54236 20.0804 10.173 21.4338C10.9067 21.8113 11.2735 22 12 22C12.7265 22 13.0933 21.8113 13.8269 21.4338C16.4576 20.0804 21 16.9205 21 11.2371L21 7.74814C21 6.34249 21 5.63966 20.5504 4.91378C20.1008 4.18791 19.6368 3.95706 18.7088 3.49534Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
        ],
        "ShieldIcon",
      ),
      oW = C(
        [
          [
            "path",
            {
              d: "M19.8598 15.8599C20.5537 14.5522 21 13.0186 21 11.2371L21 7.74821C21 6.34255 21 5.63972 20.5504 4.91385C20.1008 4.18797 19.6368 3.95712 18.7088 3.4954C16.8165 2.55388 14.5009 2.00006 12 2.00006C10.1475 2.00006 8.3966 2.30394 6.84414 2.8442M4.1416 4.14166C3.8764 4.33979 3.6614 4.57189 3.4496 4.91385C3 5.63972 3 6.34254 3 7.7482V11.2371C3 16.9205 7.54236 20.0804 10.173 21.4339C10.9067 21.8113 11.2735 22.0001 12 22.0001C12.7265 22.0001 13.0933 21.8113 13.8269 21.4339C15.0804 20.789 16.7679 19.734 18.1912 18.1913",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M2 2.00006L22 22.0001",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
        ],
        "ShieldOffIcon",
      ),
      oj = C(
        [
          [
            "path",
            {
              d: "M3 7H6",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M3 17H9",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
          [
            "path",
            {
              d: "M18 17L21 17",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "2",
            },
          ],
          [
            "path",
            {
              d: "M15 7L21 7",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "3",
            },
          ],
          [
            "path",
            {
              d: "M6 7C6 6.06812 6 5.60218 6.15224 5.23463C6.35523 4.74458 6.74458 4.35523 7.23463 4.15224C7.60218 4 8.06812 4 9 4C9.93188 4 10.3978 4 10.7654 4.15224C11.2554 4.35523 11.6448 4.74458 11.8478 5.23463C12 5.60218 12 6.06812 12 7C12 7.93188 12 8.39782 11.8478 8.76537C11.6448 9.25542 11.2554 9.64477 10.7654 9.84776C10.3978 10 9.93188 10 9 10C8.06812 10 7.60218 10 7.23463 9.84776C6.74458 9.64477 6.35523 9.25542 6.15224 8.76537C6 8.39782 6 7.93188 6 7Z",
              stroke: "currentColor",
              strokeWidth: "1.5",
              key: "4",
            },
          ],
          [
            "path",
            {
              d: "M12 17C12 16.0681 12 15.6022 12.1522 15.2346C12.3552 14.7446 12.7446 14.3552 13.2346 14.1522C13.6022 14 14.0681 14 15 14C15.9319 14 16.3978 14 16.7654 14.1522C17.2554 14.3552 17.6448 14.7446 17.8478 15.2346C18 15.6022 18 16.0681 18 17C18 17.9319 18 18.3978 17.8478 18.7654C17.6448 19.2554 17.2554 19.6448 16.7654 19.8478C16.3978 20 15.9319 20 15 20C14.0681 20 13.6022 20 13.2346 19.8478C12.7446 19.6448 12.3552 19.2554 12.1522 18.7654C12 18.3978 12 17.9319 12 17Z",
              stroke: "currentColor",
              strokeWidth: "1.5",
              key: "5",
            },
          ],
        ],
        "SlidersHorizontalIcon",
      ),
      oH = C(
        [
          [
            "ellipse",
            {
              cx: "12",
              cy: "5",
              rx: "8",
              ry: "3",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M4 12C4 13.3979 6.54955 14.5725 10 14.9055",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
          [
            "path",
            {
              d: "M14.5 16C15 15 16 13.5 18 13.5C20.2091 13.5 22 15.2909 22 17.5C22 19.7091 20.2091 21.5 18 21.5C16.8053 21.5 15.7329 20.9762 15 20.1458",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "2",
            },
          ],
          [
            "path",
            {
              d: "M12 22C7.58172 22 4 20.6569 4 19L4 5M20 5V10",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "3",
            },
          ],
          [
            "path",
            {
              d: "M17.0904 17.1176C17.5016 17.0677 17.7944 16.6939 17.7445 16.2827C17.6946 15.8715 17.3208 15.5787 16.9096 15.6286L17 16.3731L17.0904 17.1176ZM14.1936 16.3064L13.6633 16.8367H13.6633L14.1936 16.3064ZM14.9351 13.1125C14.9973 12.703 14.7156 12.3206 14.3061 12.2585C13.8966 12.1963 13.5142 12.478 13.4521 12.8875L14.1936 13L14.9351 13.1125ZM17 16.3731L16.9096 15.6286C16.4965 15.6787 15.9048 15.7387 15.3868 15.7486C15.1255 15.7536 14.908 15.7452 14.7515 15.7236C14.6733 15.7128 14.6303 15.7014 14.6139 15.6958C14.5884 15.687 14.6492 15.7013 14.724 15.7761L14.1936 16.3064L13.6633 16.8367C13.8183 16.9917 14.0007 17.0714 14.1297 17.1154C14.2678 17.1626 14.4125 17.1911 14.5465 17.2096C14.8147 17.2466 15.1207 17.254 15.4156 17.2483C16.0098 17.2369 16.6608 17.1698 17.0904 17.1176L17 16.3731ZM14.1936 16.3064L14.724 15.7761C14.8172 15.8693 14.8169 15.9411 14.7965 15.8588C14.7819 15.7999 14.7672 15.7017 14.7584 15.5597C14.741 15.2779 14.752 14.9163 14.7784 14.5426C14.8044 14.1738 14.8436 13.8152 14.8767 13.5472C14.8932 13.4136 14.908 13.3038 14.9186 13.2277C14.9238 13.1898 14.9281 13.1603 14.931 13.1407C14.9324 13.1308 14.9335 13.1235 14.9342 13.1187C14.9345 13.1164 14.9348 13.1146 14.9349 13.1136C14.935 13.1131 14.9351 13.1127 14.9351 13.1125C14.9351 13.1125 14.9351 13.1124 14.9351 13.1124C14.9351 13.1124 14.9351 13.1124 14.9351 13.1124C14.9351 13.1125 14.9351 13.1125 14.1936 13C13.4521 12.8875 13.4521 12.8876 13.4521 12.8876C13.4521 12.8877 13.452 12.8878 13.452 12.8879C13.452 12.888 13.452 12.8882 13.4519 12.8885C13.4519 12.889 13.4518 12.8897 13.4516 12.8906C13.4514 12.8923 13.451 12.8947 13.4505 12.8978C13.4496 12.9039 13.4483 12.9127 13.4467 12.924C13.4434 12.9467 13.4387 12.9793 13.4329 13.0207C13.4214 13.1033 13.4055 13.2211 13.388 13.3636C13.353 13.6474 13.3105 14.0337 13.2821 14.4371C13.254 14.8355 13.2378 15.2732 13.2613 15.6522C13.2729 15.8406 13.2956 16.0382 13.3406 16.2196C13.3797 16.3777 13.4611 16.6346 13.6633 16.8367L14.1936 16.3064Z",
              fill: "currentColor",
              key: "4",
            },
          ],
        ],
        "DatabaseBackupIcon",
      ),
      oZ = C(
        [
          [
            "path",
            {
              d: "M16.9504 12.1817C17.1981 12.814 16.5076 13.5726 15.1267 15.0899C13.6702 16.6902 12.9201 17.4904 12 17.5C11.0799 17.4904 10.3298 16.6902 8.87331 15.0899C7.49239 13.5726 6.80193 12.814 7.04964 12.1817C7.05868 12.1586 7.06851 12.1359 7.0791 12.1135C7.34928 11.542 8.24477 11.5029 10 11.5002V4.99998C10 4.53501 10 4.30253 10.0511 4.11179C10.1898 3.59414 10.5941 3.1898 11.1118 3.05111C11.3025 3 11.535 3 12 3C12.4649 3 12.6974 3 12.8882 3.05111C13.4058 3.1898 13.8102 3.59414 13.9489 4.11179C14 4.30253 14 4.53501 14 4.99998V11.5002C15.7552 11.5029 16.6507 11.542 16.9209 12.1135C16.9315 12.1359 16.9413 12.1586 16.9504 12.1817Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M5.00006 21H19.0001",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
        ],
        "DownloadIcon",
      ),
      oV = C(
        [
          [
            "path",
            {
              d: "M15 2L15.5387 4.39157C15.9957 6.42015 17.5798 8.00431 19.6084 8.46127L22 9L19.6084 9.53873C17.5798 9.99569 15.9957 11.5798 15.5387 13.6084L15 16L14.4613 13.6084C14.0043 11.5798 12.4202 9.99569 10.3916 9.53873L8 9L10.3916 8.46127C12.4201 8.00431 14.0043 6.42015 14.4613 4.39158L15 2Z",
              stroke: "currentColor",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M7 12L7.38481 13.7083C7.71121 15.1572 8.84275 16.2888 10.2917 16.6152L12 17L10.2917 17.3848C8.84275 17.7112 7.71121 18.8427 7.38481 20.2917L7 22L6.61519 20.2917C6.28879 18.8427 5.15725 17.7112 3.70827 17.3848L2 17L3.70827 16.6152C5.15725 16.2888 6.28879 15.1573 6.61519 13.7083L7 12Z",
              stroke: "currentColor",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
        ],
        "SparklesIcon",
      ),
      oI = C(
        [
          [
            "path",
            {
              d: "M2.5 12C2.5 7.52166 2.5 5.28249 3.89124 3.89124C5.28249 2.5 7.52166 2.5 12 2.5C16.4783 2.5 18.7175 2.5 20.1088 3.89124C21.5 5.28249 21.5 7.52166 21.5 12C21.5 16.4783 21.5 18.7175 20.1088 20.1088C18.7175 21.5 16.4783 21.5 12 21.5C7.52166 21.5 5.28249 21.5 3.89124 20.1088C2.5 18.7175 2.5 16.4783 2.5 12Z",
              stroke: "currentColor",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
        ],
        "SquareIcon",
      ),
      og = C(
        [
          [
            "path",
            {
              d: "M17 12C17 14.7614 14.7614 17 12 17C9.23858 17 7 14.7614 7 12C7 9.23858 9.23858 7 12 7C14.7614 7 17 9.23858 17 12Z",
              stroke: "currentColor",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M12 2V3.5M12 20.5V22M19.0708 19.0713L18.0101 18.0106M5.98926 5.98926L4.9286 4.9286M22 12H20.5M3.5 12H2M19.0713 4.92871L18.0106 5.98937M5.98975 18.0107L4.92909 19.0714",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
        ],
        "SunIcon",
      ),
      of = C(
        [
          [
            "path",
            {
              d: "M18.8516 16.3743L19.5 6H4.5L5.14839 16.3743C5.315 19.0401 5.39831 20.373 6.26426 21.1865C7.13021 22 8.46571 22 11.1367 22H12.8633C15.5343 22 16.8698 22 17.7357 21.1865C18.6017 20.373 18.685 19.0401 18.8516 16.3743Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M16 6H21M16 6L15.3778 4.34082C15.0007 3.33524 14.8122 2.83245 14.4402 2.50292C14.3213 2.39765 14.1904 2.3069 14.0501 2.2326C13.6109 2 13.074 2 12 2C10.926 2 10.3891 2 9.9499 2.2326C9.8096 2.3069 9.67865 2.39765 9.55982 2.50292C9.18783 2.83245 8.99928 3.33524 8.62219 4.34082L8 6M16 6H8M3 6H8",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
          [
            "path",
            {
              d: "M9.5 11V17M14.5 11V17",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "2",
            },
          ],
        ],
        "Trash2Icon",
      ),
      ow = C(
        [
          [
            "path",
            {
              d: "M13.9248 21H10.0752C5.44476 21 3.12955 21 2.27636 19.4939C1.42317 17.9879 2.60736 15.9914 4.97574 11.9985L6.90057 8.75333C9.17559 4.91778 10.3131 3 12 3C13.6869 3 14.8244 4.91777 17.0994 8.75332L19.0243 11.9985C21.3926 15.9914 22.5768 17.9879 21.7236 19.4939C20.8704 21 18.5552 21 13.9248 21Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M12 9V13",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
          [
            "path",
            {
              d: "M12.125 16.75H12M12.25 16.75C12.25 16.8881 12.1381 17 12 17C11.8619 17 11.75 16.8881 11.75 16.75C11.75 16.6119 11.8619 16.5 12 16.5C12.1381 16.5 12.25 16.6119 12.25 16.75Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "2",
            },
          ],
        ],
        "TriangleAlertIcon",
      ),
      ov = C(
        [
          [
            "path",
            {
              d: "M18.4995 20.5C18.2663 17.5685 15.8417 15.2477 12.808 15.0521L11.9995 15C11.7107 15.0076 11.4416 15.0178 11.1877 15.0298C8.18075 15.1723 5.7304 17.5974 5.49951 20.5",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M15.2495 9.25C15.2495 11.0449 13.7944 12.5 11.9995 12.5C10.2046 12.5 8.74952 11.0449 8.74952 9.25C8.74952 7.45507 10.2046 6 11.9995 6C13.7944 6 15.2495 7.45507 15.2495 9.25Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
          [
            "path",
            {
              d: "M5.50249 8.5C5.17908 7.99485 4.99158 7.39432 4.99158 6.75C4.99158 4.95507 6.44665 3.5 8.24157 3.5C8.68752 3.5 9.1125 3.58982 9.49939 3.75235",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "2",
            },
          ],
          [
            "path",
            {
              d: "M18.4963 8.5C18.8197 7.99485 19.0072 7.39432 19.0072 6.75C19.0072 4.95507 17.5521 3.5 15.7572 3.5C15.3113 3.5 14.8863 3.58982 14.4994 3.75235",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "3",
            },
          ],
          [
            "path",
            {
              d: "M22.0007 17.9996C21.8208 15.7374 19.9995 13.5 17.9995 13",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "4",
            },
          ],
          [
            "path",
            {
              d: "M1.99927 17.9996C2.17923 15.7374 4.00049 13.5 6.00049 13",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "5",
            },
          ],
        ],
        "UsersIcon",
      ),
      oS = C(
        [
          [
            "path",
            {
              d: "M14 14.8135V9.18646C14 6.04126 14 4.46866 13.0747 4.0773C12.1494 3.68593 11.0603 4.79793 8.88232 7.02192C7.75439 8.17365 7.11085 8.42869 5.50604 8.42869C4.10257 8.42869 3.40084 8.42869 2.89675 8.77262C1.85035 9.48655 2.00852 10.882 2.00852 12C2.00852 13.118 1.85035 14.5134 2.89675 15.2274C3.40084 15.5713 4.10257 15.5713 5.50604 15.5713C7.11085 15.5713 7.75439 15.8264 8.88232 16.9781C11.0603 19.2021 12.1494 20.3141 13.0747 19.9227C14 19.5313 14 17.9587 14 14.8135Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M17 9C17.6254 9.81968 18 10.8634 18 12C18 13.1366 17.6254 14.1803 17 15",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
          [
            "path",
            {
              d: "M20 7C21.2508 8.36613 22 10.1057 22 12C22 13.8943 21.2508 15.6339 20 17",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "2",
            },
          ],
        ],
        "VolumeIcon",
      ),
      oR = C(
        [
          [
            "path",
            {
              d: "M22 22L2 2",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M17 10C17.6296 10.7667 18 11.7054 18 12.7195C18 13.1635 17.929 13.593 17.7963 14",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
          [
            "path",
            {
              d: "M20 8C21.2508 9.22951 22 10.7952 22 12.5C22 13.9164 21.4829 15.2367 20.5906 16.348",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "2",
            },
          ],
          [
            "path",
            {
              d: "M14 14C14 17.1452 14 19.5313 13.074 19.9227C12.1481 20.3141 11.0583 19.2021 8.8787 16.9781C7.7499 15.8264 7.106 15.5713 5.5 15.5713C4.3879 15.5713 3.02749 15.7187 2.33706 14.6643C2 14.1496 2 13.4331 2 12C2 10.5669 2 9.85038 2.33706 9.33566C3.02749 8.28131 4.3879 8.42869 5.5 8.42869C6.60725 8.42869 7.3569 8.43869 7.96 7.96M14 9.5C14 6.3548 14.026 4.46866 13.1 4.0773C12.3292 3.75147 11.5323 4.46765 10 6",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "3",
            },
          ],
        ],
        "VolumeOffIcon",
      ),
      om = C(
        [
          [
            "path",
            {
              d: "M18.9991 19L5 5.00098",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "0",
            },
          ],
          [
            "path",
            {
              d: "M19 5L5.00092 18.999",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.5",
              key: "1",
            },
          ],
        ],
        "XIcon",
      );
    o.s(
      [
        "r1",
        0,
        k,
        "FC",
        0,
        s,
        "p3",
        0,
        d,
        "ZT",
        0,
        i,
        "yI",
        0,
        u,
        "eR",
        0,
        c,
        "du",
        0,
        L,
        "PC",
        0,
        h,
        "fU",
        0,
        a,
        "EA",
        0,
        p,
        "VX",
        0,
        M,
        "TR",
        0,
        l,
        "qy",
        0,
        y,
        "EH",
        0,
        W,
        "AW",
        0,
        j,
        "vL",
        0,
        H,
        "Oi",
        0,
        Z,
        "DS",
        0,
        V,
        "HS",
        0,
        I,
        "Id",
        0,
        g,
        "iX",
        0,
        f,
        "dr",
        0,
        oM,
        "LZ",
        0,
        w,
        "vA",
        0,
        oh,
        "ug",
        0,
        oH,
        "Me",
        0,
        oZ,
        "Vs",
        0,
        v,
        "Jm",
        0,
        S,
        "d5",
        0,
        R,
        "wK",
        0,
        m,
        "wF",
        0,
        oa,
        "QR",
        0,
        A,
        "TA",
        0,
        x,
        "G9",
        0,
        P,
        "IK",
        0,
        b,
        "vI",
        0,
        B,
        "Kt",
        0,
        O,
        "eN",
        0,
        T,
        "yL",
        0,
        D,
        "vo",
        0,
        U,
        "Vb",
        0,
        K,
        "DZ",
        0,
        E,
        "Dc",
        0,
        N,
        "_2",
        0,
        G,
        "LH",
        0,
        X,
        "hJ",
        0,
        z,
        "qb",
        0,
        F,
        "CA",
        0,
        J,
        "f8",
        0,
        Q,
        "Ho",
        0,
        Y,
        "cA",
        0,
        $,
        "d$",
        0,
        _,
        "gH",
        0,
        oo,
        "n8",
        0,
        or,
        "Ar",
        0,
        oe,
        "fi",
        0,
        ot,
        "za",
        0,
        on,
        "V1",
        0,
        ok,
        "Zp",
        0,
        oC,
        "ii",
        0,
        os,
        "Vr",
        0,
        od,
        "a4",
        0,
        oi,
        "mw",
        0,
        ou,
        "OY",
        0,
        oc,
        "Hz",
        0,
        oL,
        "Ab",
        0,
        ol,
        "Rt",
        0,
        oy,
        "N2",
        0,
        oW,
        "eP",
        0,
        oj,
        "FQ",
        0,
        q,
        "ul",
        0,
        oV,
        "ux",
        0,
        oI,
        "bJ",
        0,
        og,
        "Ct",
        0,
        op,
        "CB",
        0,
        of,
        "eU",
        0,
        ow,
        "ml",
        0,
        ov,
        "OD",
        0,
        oS,
        "qK",
        0,
        oR,
        "BM",
        0,
        om,
      ],
      108164,
    );
  },
]);
