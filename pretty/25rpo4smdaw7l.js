(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  341598,
  (e) => {
    "use strict";
    let a = {};
    e.s([
      "V",
      0,
      function (e, i) {
        a[e]?.forEach((e) => e(i));
      },
      "j",
      0,
      function (e, i) {
        let n = (a[e] ??= new Set());
        return (n.add(i), () => void n.delete(i));
      },
      "W",
      0,
      {
        swallowed: 0,
        returned: 0,
        letGo: !1,
        earthSeconds: 0,
        dark: 0,
        white: 0,
        year: null,
        sound: !1,
      },
    ]);
  },
  750547,
  (e) => {
    "use strict";
    let a = [
        [0, Math.log(15.2)],
        [0.08, Math.log(12.8)],
        [0.23, Math.log(3.6)],
        [0.32, Math.log(1)],
        [0.4, Math.log(0.17)],
        [0.49, -8.4],
        [0.59, -16.6],
        [0.64, -24],
        [0.7, -38.4],
        [1, -38.4],
      ],
      i = a.map((e, i) => {
        if (0 === i || i === a.length - 1) return 0;
        let n = (e[1] - a[i - 1][1]) / (e[0] - a[i - 1][0]),
          t = (a[i + 1][1] - e[1]) / (a[i + 1][0] - e[0]);
        return n * t <= 0 ? 0 : (2 * n * t) / (n + t);
      }),
      n = (e, a, i) => {
        let n = Math.min(1, Math.max(0, (i - e) / (a - e)));
        return n * n * (3 - 2 * n);
      },
      t = {
        turn: [0.27, 0.41],
        look: [0.415, 0.535],
        last: [0.575, 0.645],
        out: [0.625, 0.66],
        point: 0.965,
      },
      r = [
        [315576e8, "million years"],
        [0x1e187e0, "years"],
        [2629800, "months"],
        [86400, "days"],
        [3600, "hours"],
        [60, "minutes"],
      ];
    e.s([
      "T",
      0,
      t,
      "U",
      0,
      { t: 0, here: 0 },
      "q",
      0,
      function (e) {
        let n = 0;
        for (; n < a.length - 2 && e > a[n + 1][0]; ) n++;
        let [t, r] = a[n],
          [o, l] = a[n + 1],
          c = o - t,
          s = Math.min(1, Math.max(0, (e - t) / c)),
          m = s * s,
          d = m * s;
        return (
          r * (2 * d - 3 * m + 1) +
          i[n] * c * (d - 2 * m + s) +
          l * (3 * m - 2 * d) +
          i[n + 1] * c * (d - m)
        );
      },
      "y",
      0,
      (e) => Math.sqrt(1 + Math.exp(-e)),
      "k",
      0,
      n,
      "u",
      0,
      function (e) {
        for (let [a, i] of r)
          if (e >= 2 * a)
            return { text: `${Math.floor(e / a).toLocaleString("en")} ${i}`, one: !1 };
        let a = Math.max(1, Math.floor(e));
        return { text: 1 === a ? "one second" : `${a} seconds`, one: 1 === a };
      },
      "g",
      0,
      (e, a) => 0.25 * n(t.point, 1, e) + 0.75 * n(0, 0.22, a),
    ]);
  },
  495010,
  (e) => {
    "use strict";
    let a = { first: 1.7, span: 2.75, reach: 6.3, power: 0.72, give: 4.75, end: 7 },
      i = `
vec2 fall(vec2 p, float clock, float lean, float em, float rim){
  float r0 = max(length(p), 1e-3), u = r0 / em, far = min(u / ${a.reach.toFixed(4)}, 1.0);
  float into = ${a.first.toFixed(4)} + ${a.span.toFixed(4)} * pow(u / ${a.reach.toFixed(4)}, ${a.power.toFixed(4)}), takes = mix(0.8, 1.3, far);
  float x = clamp((clock - into + takes) / takes, 0.0, 1.0);
  float r = r0 * pow(max(1.0 - x * x, 0.0), 0.6667);
  r -= lean * em * 0.03 / (1.0 + u * u * 7.0);
  r = max(r, 0.0);
  // The nearer, the faster around: half a turn or so along the edge before it goes under.
  float near = pow(1.5 * rim / max(r, 0.55 * rim), 1.5) - pow(1.5 * rim / max(r0, 0.55 * rim), 1.5), turn = 1.7 * near * smoothstep(0.0, 0.25, x);
  float a = atan(p.y, p.x) + turn;
  return x > 0.0 || lean > 0.0 ? r * vec2(cos(a), sin(a)) : p;
}
`;
    e.s(["h", 0, a, "l", 0, i, "G", 0, (e) => a.first + a.span * Math.pow(e / a.reach, a.power)]);
  },
  531804,
  (e) => {
    "use strict";
    e.s([
      "K",
      0,
      function (e, a) {
        e && ("true" === e.dataset.drawn) !== a && (e.dataset.drawn = String(a));
      },
      "S",
      0,
      {
        opening: { section: null, line: null },
        ending: { section: null, line: null, dot: null, contact: null },
        letgo: { section: null, offer: null },
      },
    ]);
  },
  184387,
  (e, a, i) => {
    a.exports = JSON.parse(
      '{"count":34361,"vee":[{"name":"Rana","con":"Eridanus","ly":29.49,"mag":3.5,"ci":0.92,"dir":[0.55377,0.81522,-0.16958]},{"name":"32 Eridani","con":"Eridanus","ly":313.01,"mag":4.5,"ci":0.67,"dir":[0.52072,0.85217,-0.05155]},{"name":"Nu Tauri","con":"Taurus","ly":116.94,"mag":3.9,"ci":0.03,"dir":[0.48536,0.86806,0.10434]},{"name":"Mu Tauri","con":"Taurus","ly":455.53,"mag":4.3,"ci":-0.05,"dir":[0.43491,0.88711,0.15458]},{"name":"Aldebaran","con":"Taurus","ly":66.64,"mag":0.9,"ci":1.54,"dir":[0.3439,0.89497,0.28417]},{"name":"90 Tauri","con":"Taurus","ly":153.56,"mag":4.3,"ci":0.12,"dir":[0.34126,0.91467,0.21662]},{"name":"Tabit","con":"Orion","ly":26.32,"mag":3.2,"ci":0.48,"dir":[0.29915,0.94648,0.1212]},{"name":"Pi⁵ Orionis","con":"Orion","ly":1342.21,"mag":3.7,"ci":-0.18,"dir":[0.28271,0.95826,0.04258]},{"name":"Cursa","con":"Eridanus","ly":89.36,"mag":2.8,"ci":0.16,"dir":[0.2247,0.97039,-0.08866]},{"name":"Rigel","con":"Orion","ly":862.85,"mag":0.2,"ci":-0.03,"dir":[0.19505,0.97036,-0.14266]}],"yours":[{"name":"Alpha Centauri","con":"Centaurus","ly":4.32,"mag":0,"ci":0.71,"dir":[-0.37381,-0.31268,-0.87321]},{"name":"Barnard\'s Star","con":"Ophiuchus","ly":5.95,"mag":9.5,"ci":1.57,"dir":[-0.00953,-0.9966,0.08182]},{"name":"Wolf 359","con":"Leo","ly":7.8,"mag":13.5,"ci":2,"dir":[-0.95465,0.27154,0.12213]},{"name":"Lalande 21185","con":"Ursa Major","ly":8.31,"mag":7.5,"ci":1.5,"dir":[-0.78472,0.19806,0.58736]},{"name":"Sirius","con":"Canis Major","ly":8.6,"mag":-1.4,"ci":0.01,"dir":[-0.18746,0.93922,-0.28763]},{"name":"Ross 154","con":"Sagittarius","ly":9.69,"mag":10.4,"ci":1.51,"dir":[0.19729,-0.89318,-0.40412]},{"name":"Ran","con":"Eridanus","ly":10.49,"mag":3.7,"ci":0.88,"dir":[0.59043,0.79018,-0.16433]},{"name":"Procyon","con":"Canis Minor","ly":11.46,"mag":0.4,"ci":0.43,"dir":[-0.41811,0.90382,0.09107]},{"name":"Tau Ceti","con":"Cetus","ly":11.91,"mag":3.5,"ci":0.73,"dir":[0.86412,0.42178,-0.27459]},{"name":"Lacaille 8760","con":"Microscopium","ly":12.87,"mag":6.7,"ci":1.4,"dir":[0.59042,-0.50756,-0.62752]},{"name":"Krüger 60","con":"Cepheus","ly":13.05,"mag":9.6,"ci":1.61,"dir":[0.49193,-0.20882,0.84522]},{"name":"Wolf 1061","con":"Ophiuchus","ly":14,"mag":10.1,"ci":1.6,"dir":[-0.37219,-0.9019,-0.21921]},{"name":"Gliese 1","con":"Sculptor","ly":14.15,"mag":8.6,"ci":1.46,"dir":[0.79465,0.0187,-0.60678]},{"name":"Gliese 687","con":"Draco","ly":14.77,"mag":9.2,"ci":1.51,"dir":[-0.03788,-0.36716,0.92938]},{"name":"Gliese 674","con":"Ara","ly":14.81,"mag":9.4,"ci":1.55,"dir":[-0.09314,-0.67696,-0.7301]},{"name":"Gliese 412","con":"Ursa Major","ly":15.81,"mag":8.8,"ci":1.49,"dir":[-0.70464,0.17082,0.68869]},{"name":"Gliese 380","con":"Ursa Major","ly":15.89,"mag":6.6,"ci":1.33,"dir":[-0.5784,0.29669,0.75989]},{"name":"Keid","con":"Eridanus","ly":16.26,"mag":4.4,"ci":0.82,"dir":[0.43729,0.8894,-0.13317]},{"name":"Altair","con":"Aquila","ly":16.73,"mag":0.8,"ci":0.22,"dir":[0.45922,-0.87484,0.15416]},{"name":"Gliese 526","con":"Boötes","ly":17.58,"mag":8.5,"ci":1.44,"dir":[-0.86539,-0.43019,0.25699]},{"name":"Gliese 205","con":"Orion","ly":18.45,"mag":8,"ci":1.47,"dir":[0.12397,0.99021,-0.06414]},{"name":"Alsafi","con":"Draco","ly":18.77,"mag":4.7,"ci":0.79,"dir":[0.13629,-0.31973,0.93765]},{"name":"Guniibuu","con":"Ophiuchus","ly":19.35,"mag":4.3,"ci":0.86,"dir":[-0.1731,-0.87722,-0.4478]},{"name":"Achird","con":"Cassiopeia","ly":19.42,"mag":3.5,"ci":0.59,"dir":[0.52048,0.11323,0.84633]},{"name":"82 G. Eridani","con":"Eridanus","ly":19.71,"mag":4.3,"ci":0.71,"dir":[0.46977,0.55944,-0.68289]},{"name":"Delta Pavonis","con":"Pavo","ly":19.92,"mag":3.6,"ci":0.75,"dir":[0.21506,-0.3418,-0.91483]},{"name":"Gliese 784","con":"Telescopium","ly":20.22,"mag":8,"ci":1.43,"dir":[0.38887,-0.58815,-0.70913]},{"name":"Gliese 581","con":"Libra","ly":20.27,"mag":10.6,"ci":1.6,"dir":[-0.63879,-0.75756,-0.13437]},{"name":"Gliese 625","con":"Draco","ly":21.25,"mag":10.1,"ci":1.59,"dir":[-0.23405,-0.53449,0.81213]},{"name":"Gliese 892","con":"Cassiopeia","ly":21.35,"mag":5.6,"ci":1,"dir":[0.53094,-0.10979,0.84027]},{"name":"Xi Boötis","con":"Boötes","ly":21.89,"mag":4.5,"ci":0.72,"dir":[-0.6928,-0.64261,0.32723]},{"name":"Gliese 667","con":"Scorpius","ly":22.3,"mag":5.9,"ci":1.08,"dir":[-0.14596,-0.80615,-0.57343]},{"name":"Gliese 809","con":"Cepheus","ly":22.99,"mag":8.6,"ci":1.48,"dir":[0.32053,-0.33975,0.88421]},{"name":"268 G. Ceti","con":"Cetus","ly":23.42,"mag":5.8,"ci":0.92,"dir":[0.77132,0.62505,0.11991]},{"name":"Beta Hydri","con":"Hydrus","ly":24.33,"mag":2.8,"ci":0.62,"dir":[0.21924,0.02466,-0.97536]},{"name":"Vega","con":"Lyra","ly":25.04,"mag":0,"ci":0,"dir":[0.12509,-0.76941,0.62638]},{"name":"Fomalhaut","con":"Piscis Austrinus","ly":25.13,"mag":1.2,"ci":0.14,"dir":[0.83733,-0.23359,-0.49428]},{"name":"Gliese 382","con":"Sextans","ly":25.67,"mag":9.3,"ci":1.49,"dir":[-0.88968,0.45188,-0.06533]},{"name":"Chi Draconis","con":"Draco","ly":26.28,"mag":3.6,"ci":0.49,"dir":[0.02722,-0.29558,0.95493]},{"name":"Tabit","con":"Orion","ly":26.32,"mag":3.2,"ci":0.48,"dir":[0.29915,0.94648,0.1212]},{"name":"Mu Herculis","con":"Hercules","ly":27.11,"mag":3.4,"ci":0.75,"dir":[-0.05227,-0.88368,0.46516]},{"name":"Chara","con":"Canes Venatici","ly":27.53,"mag":4.2,"ci":0.59,"dir":[-0.74248,-0.11012,0.66076]},{"name":"Zeta Tucanae","con":"Tucana","ly":28.01,"mag":4.2,"ci":0.58,"dir":[0.42297,0.0371,-0.90538]},{"name":"Chi¹ Orionis","con":"Orion","ly":28.26,"mag":4.4,"ci":0.59,"dir":[0.02299,0.93775,0.34655]},{"name":"Gamma Leporis","con":"Lepus","ly":29.12,"mag":3.6,"ci":0.48,"dir":[0.06261,0.9221,-0.38185]},{"name":"Rana","con":"Eridanus","ly":29.49,"mag":3.5,"ci":0.92,"dir":[0.55377,0.81522,-0.16958]},{"name":"Gamma Pavonis","con":"Pavo","ly":30.21,"mag":4.2,"ci":0.49,"dir":[0.3267,-0.25884,-0.90899]},{"name":"Gliese 432","con":"Hydra","ly":31.18,"mag":6,"ci":0.81,"dir":[-0.83507,0.09333,-0.54217]},{"name":"61 Ursae Majoris","con":"Ursa Major","ly":31.35,"mag":5.3,"ci":0.72,"dir":[-0.82424,0.06831,0.56211]},{"name":"12 Ophiuchi","con":"Ophiuchus","ly":31.8,"mag":5.8,"ci":0.83,"dir":[-0.35662,-0.93337,-0.04056]},{"name":"Gliese 75","con":"Cassiopeia","ly":32.84,"mag":5.6,"ci":0.8,"dir":[0.39288,0.19962,0.89766]},{"name":"Alpha Mensae","con":"Mensa","ly":33.26,"mag":5.1,"ci":0.71,"dir":[-0.01174,0.26272,-0.9648]},{"name":"Pollux","con":"Gemini","ly":33.78,"mag":1.2,"ci":0.99,"dir":[-0.39152,0.79116,0.46988]},{"name":"Alula Australis","con":"Ursa Major","ly":33.97,"mag":4.3,"ci":0.59,"dir":[-0.83823,0.15465,0.52293]},{"name":"Zeta Herculis","con":"Hercules","ly":34.95,"mag":2.8,"ci":0.65,"dir":[-0.2868,-0.80196,0.52403]},{"name":"Zavijava","con":"Virgo","ly":35.65,"mag":3.6,"ci":0.52,"dir":[-0.9987,0.04057,0.0308]},{"name":"Denebola","con":"Leo","ly":35.88,"mag":2.1,"ci":0.09,"dir":[-0.96673,0.04618,0.2516]},{"name":"Arcturus","con":"Boötes","ly":36.72,"mag":0,"ci":1.24,"dir":[-0.78379,-0.52699,0.32858]},{"name":"Muphrid","con":"Boötes","ly":37.17,"mag":2.7,"ci":0.58,"dir":[-0.83254,-0.45526,0.31561]},{"name":"Porrima","con":"Virgo","ly":38.11,"mag":2.7,"ci":0.37,"dir":[-0.98321,-0.18072,-0.02529]},{"name":"Deneb Algedi","con":"Capricornus","ly":38.7,"mag":2.9,"ci":0.18,"dir":[0.80347,-0.52657,-0.27777]},{"name":"Lambda Serpentis","con":"Serpens","ly":39.54,"mag":4.4,"ci":0.6,"dir":[-0.5458,-0.82809,0.12798]},{"name":"Beta Trianguli Australis","con":"Triangulum Australe","ly":40.37,"mag":2.8,"ci":0.32,"dir":[-0.23179,-0.38253,-0.89439]},{"name":"Lambda Aurigae","con":"Auriga","ly":41.2,"mag":4.7,"ci":0.63,"dir":[0.13566,0.75281,0.64411]},{"name":"36 Ursae Majoris","con":"Ursa Major","ly":41.68,"mag":4.8,"ci":0.54,"dir":[-0.51747,0.21269,0.82885]},{"name":"Gliese 722","con":"Sagittarius","ly":42.67,"mag":5.9,"ci":0.67,"dir":[0.15761,-0.91985,-0.35921]},{"name":"Capella","con":"Auriga","ly":42.8,"mag":0.1,"ci":0.8,"dir":[0.1305,0.68232,0.71932]},{"name":"58 Eridani","con":"Eridanus","ly":43.3,"mag":5.5,"ci":0.63,"dir":[0.29719,0.90931,-0.29128]},{"name":"Theta Ursae Majoris","con":"Ursa Major","ly":43.96,"mag":3.2,"ci":0.48,"dir":[-0.49663,0.37131,0.78453]},{"name":"Titawin","con":"Andromeda","ly":44,"mag":4.1,"ci":0.54,"dir":[0.68414,0.30746,0.66138]},{"name":"Alshain","con":"Aquila","ly":44.68,"mag":3.7,"ci":0.86,"dir":[0.47918,-0.8706,0.11159]},{"name":"Iota Piscium","con":"Pisces","ly":44.73,"mag":4.1,"ci":0.51,"dir":[0.99138,-0.08695,0.09804]},{"name":"10 Tauri","con":"Taurus","ly":45.54,"mag":4.3,"ci":0.57,"dir":[0.58468,0.81123,0.00701]},{"name":"Chalawan","con":"Ursa Major","ly":45.87,"mag":5,"ci":0.62,"dir":[-0.7348,0.19872,0.64852]},{"name":"Errai","con":"Cepheus","ly":46,"mag":3.2,"ci":1.03,"dir":[0.21332,-0.01927,0.97679]},{"name":"Dalim","con":"Fornax","ly":46.43,"mag":3.8,"ci":0.54,"dir":[0.58509,0.65024,-0.48462]},{"name":"Talitha","con":"Ursa Major","ly":47.32,"mag":3.1,"ci":0.22,"dir":[-0.47113,0.47439,0.74363]},{"name":"Theta Boötis","con":"Boötes","ly":47.39,"mag":4,"ci":0.5,"dir":[-0.49783,-0.36569,0.7864]},{"name":"Psi Capricorni","con":"Capricornus","ly":47.87,"mag":4.1,"ci":0.43,"dir":[0.59949,-0.67703,-0.4269]},{"name":"Eta Leporis","con":"Lepus","ly":48.53,"mag":3.7,"ci":0.34,"dir":[0.01521,0.96946,-0.24476]},{"name":"Rasalhague","con":"Ophiuchus","ly":48.59,"mag":2.1,"ci":0.16,"dir":[-0.10654,-0.97024,0.21746]},{"name":"Alderamin","con":"Cepheus","ly":49.05,"mag":2.5,"ci":0.26,"dir":[0.35086,-0.29814,0.8877]},{"name":"19 Draconis","con":"Draco","ly":49.76,"mag":4.9,"ci":0.48,"dir":[-0.11586,-0.40421,0.9073]},{"name":"Cervantes","con":"Ara","ly":50.59,"mag":5.1,"ci":0.69,"dir":[-0.04272,-0.61646,-0.78622]},{"name":"Delta Aquilae","con":"Aquila","ly":50.64,"mag":3.4,"ci":0.32,"dir":[0.36393,-0.92984,0.05434]},{"name":"Castor","con":"Gemini","ly":50.87,"mag":1.6,"ci":0.03,"dir":[-0.3406,0.77777,0.52826]},{"name":"Helvetios","con":"Pegasus","ly":50.91,"mag":5.5,"ci":0.67,"dir":[0.90043,-0.25197,0.3546]},{"name":"Sigma Boötis","con":"Boötes","ly":51.64,"mag":4.5,"ci":0.36,"dir":[-0.67789,-0.54251,0.49614]},{"name":"Chi Herculis","con":"Hercules","ly":51.84,"mag":4.6,"ci":0.56,"dir":[-0.38916,-0.62688,0.67497]},{"name":"Gliese 332","con":"Lynx","ly":52.41,"mag":4,"ci":0.46,"dir":[-0.52874,0.52579,0.66631]},{"name":"Xi Pegasi","con":"Pegasus","ly":53.15,"mag":4.2,"ci":0.5,"dir":[0.92793,-0.30737,0.21086]},{"name":"Alpha Circini","con":"Circinus","ly":54.04,"mag":3.2,"ci":0.26,"dir":[-0.32105,-0.27544,-0.90612]},{"name":"Caph","con":"Cassiopeia","ly":54.74,"mag":2.3,"ci":0.38,"dir":[0.51238,0.02052,0.85851]},{"name":"39 Tauri","con":"Taurus","ly":55.24,"mag":5.9,"ci":0.62,"dir":[0.44474,0.81349,0.37475]},{"name":"Iota Horologii","con":"Horologium","ly":55.99,"mag":5.4,"ci":0.56,"dir":[0.4796,0.41163,-0.77495]},{"name":"Rho Coronae Borealis","con":"Corona Borealis","ly":56.21,"mag":5.4,"ci":0.61,"dir":[-0.41458,-0.7257,0.54907]},{"name":"Gamma Coronae Australis","con":"Corona Australis","ly":56.44,"mag":4.2,"ci":0.52,"dir":[0.22803,-0.76469,-0.6027]},{"name":"Xi Ophiuchi","con":"Ophiuchus","ly":56.6,"mag":4.4,"ci":0.39,"dir":[-0.15796,-0.9194,-0.36021]},{"name":"Tau⁶ Eridani","con":"Eridanus","ly":57.49,"mag":4.2,"ci":0.43,"dir":[0.50428,0.76804,-0.39474]},{"name":"Diadem","con":"Coma Berenices","ly":58.14,"mag":4.3,"ci":0.46,"dir":[-0.90944,-0.28669,0.3012]},{"name":"Zosma","con":"Leo","ly":58.43,"mag":2.6,"ci":0.13,"dir":[-0.91781,0.18628,0.3506]},{"name":"Menkent","con":"Centaurus","ly":58.82,"mag":2.1,"ci":1.01,"dir":[-0.68529,-0.42276,-0.593]},{"name":"Mu Virginis","con":"Virgo","ly":59.59,"mag":3.9,"ci":0.39,"dir":[-0.7537,-0.64978,-0.09859]},{"name":"Wasat","con":"Gemini","ly":60.47,"mag":3.5,"ci":0.37,"dir":[-0.31762,0.87121,0.37432]},{"name":"Psi Velorum","con":"Vela","ly":61.37,"mag":3.6,"ci":0.37,"dir":[-0.60498,0.46129,-0.64901]},{"name":"Gliese 159","con":"Eridanus","ly":61.42,"mag":5.4,"ci":0.52,"dir":[0.49009,0.87166,-0.00469]},{"name":"Gliese 262","con":"Gemini","ly":62.4,"mag":5.9,"ci":0.6,"dir":[-0.23849,0.8385,0.48995]},{"name":"Omicron Aquilae","con":"Aquila","ly":62.59,"mag":5.1,"ci":0.56,"dir":[0.45805,-0.87035,0.18079]},{"name":"110 Herculis","con":"Hercules","ly":62.65,"mag":4.2,"ci":0.48,"dir":[0.18533,-0.91786,0.35096]},{"name":"Mothallah","con":"Triangulum","ly":63.33,"mag":3.4,"ci":0.49,"dir":[0.76594,0.41191,0.49362]},{"name":"Tureis","con":"Puppis","ly":63.54,"mag":2.8,"ci":0.46,"dir":[-0.48142,0.77385,-0.41158]},{"name":"Larawag","con":"Scorpius","ly":63.71,"mag":2.3,"ci":1.14,"dir":[-0.24787,-0.78811,-0.56343]},{"name":"Nu² Canis Majoris","con":"Canis Major","ly":64.42,"mag":4,"ci":1.04,"dir":[-0.15046,0.93199,-0.32979]},{"name":"Gliese 297.1","con":"Carina","ly":65.17,"mag":4.7,"ci":0.44,"dir":[-0.25626,0.40609,-0.87717]},{"name":"Alpha Caeli","con":"Caelum","ly":65.77,"mag":4.4,"ci":0.34,"dir":[0.253,0.70044,-0.66736]},{"name":"Hamal","con":"Aries","ly":65.81,"mag":2,"ci":1.15,"dir":[0.77968,0.4833,0.39815]},{"name":"Aldebaran","con":"Taurus","ly":66.64,"mag":0.9,"ci":1.54,"dir":[0.3439,0.89497,0.28417]},{"name":"Gamma Doradus","con":"Dorado","ly":66.74,"mag":4.3,"ci":0.31,"dir":[0.27291,0.55971,-0.78246]},{"name":"Gliese 501.2","con":"Centaurus","ly":67.42,"mag":4.9,"ci":0.69,"dir":[-0.75139,-0.24434,-0.61295]},{"name":"71 Orionis","con":"Orion","ly":67.89,"mag":5.2,"ci":0.43,"dir":[-0.06116,0.94264,0.32815]},{"name":"Kappa Tucanae","con":"Tucana","ly":68.35,"mag":4.3,"ci":0.48,"dir":[0.34088,0.11698,-0.9328]},{"name":"Theta Draconis","con":"Draco","ly":68.61,"mag":4,"ci":0.53,"dir":[-0.25703,-0.45379,0.85323]},{"name":"Nu Octantis","con":"Octans","ly":69.14,"mag":3.7,"ci":1.01,"dir":[0.17963,-0.12407,-0.97588]},{"name":"Lambda Arae","con":"Ara","ly":69.96,"mag":4.8,"ci":0.42,"dir":[-0.05558,-0.64819,-0.75945]},{"name":"Epsilon Serpentis","con":"Serpens","ly":70.44,"mag":3.7,"ci":0.15,"dir":[-0.53266,-0.84272,0.07807]},{"name":"Zeta Leporis","con":"Lepus","ly":70.47,"mag":3.6,"ci":0.1,"dir":[0.05499,0.96516,-0.25582]},{"name":"Kappa Reticuli","con":"Reticulum","ly":70.72,"mag":4.7,"ci":0.41,"dir":[0.27795,0.36019,-0.89051]},{"name":"Kappa Fornacis","con":"Fornax","ly":71.64,"mag":5.2,"ci":0.61,"dir":[0.74353,0.53301,-0.40381]},{"name":"Alpha Hydri","con":"Hydrus","ly":71.79,"mag":2.9,"ci":0.29,"dir":[0.41358,0.23582,-0.8794]},{"name":"Aljanah","con":"Cygnus","ly":72.71,"mag":2.5,"ci":1.02,"dir":[0.5501,-0.62062,0.55876]},{"name":"Eta Scorpii","con":"Scorpius","ly":73.48,"mag":3.3,"ci":0.44,"dir":[-0.15099,-0.71268,-0.68505]},{"name":"Unukalhai","con":"Serpens","ly":73.96,"mag":2.6,"ci":1.17,"dir":[-0.55472,-0.82448,0.11191]},{"name":"Heze","con":"Virgo","ly":74.08,"mag":3.4,"ci":0.11,"dir":[-0.9158,-0.4015,-0.0104]},{"name":"Alphecca","con":"Corona Borealis","ly":75.05,"mag":2.2,"ci":0.03,"dir":[-0.52917,-0.71964,0.44955]},{"name":"Zubenelgenubi","con":"Libra","ly":75.8,"mag":2.8,"ci":0.15,"dir":[-0.70607,-0.65199,-0.27634]},{"name":"Alrakis","con":"Draco","ly":75.85,"mag":5.6,"ci":0.47,"dir":[-0.13733,-0.56468,0.8138]},{"name":"Zeta Serpentis","con":"Serpens","ly":76.81,"mag":4.6,"ci":0.39,"dir":[0.00211,-0.99792,-0.06436]},{"name":"Iota Leonis","con":"Leo","ly":77.21,"mag":4,"ci":0.42,"dir":[-0.97101,0.15412,0.18274]},{"name":"23 Ursae Majoris","con":"Ursa Major","ly":77.67,"mag":3.7,"ci":0.36,"dir":[-0.36124,0.27339,0.8915]},{"name":"Kaus Borealis","con":"Sagittarius","ly":78.18,"mag":2.8,"ci":1.02,"dir":[0.10995,-0.89645,-0.42928]},{"name":"Eta Indi","con":"Indus","ly":78.84,"mag":4.5,"ci":0.28,"dir":[0.4047,-0.4654,-0.78716]},{"name":"Regulus","con":"Leo","ly":79.3,"mag":1.4,"ci":-0.09,"dir":[-0.8645,0.45787,0.20735]},{"name":"Merak","con":"Ursa Major","ly":79.74,"mag":2.3,"ci":0.03,"dir":[-0.53592,0.13899,0.83275]},{"name":"Alsephina","con":"Vela","ly":80.55,"mag":1.9,"ci":0.04,"dir":[-0.38036,0.43485,-0.81623]},{"name":"Menkalinan","con":"Auriga","ly":81.11,"mag":1.9,"ci":0.08,"dir":[0.00145,0.70775,0.70646]},{"name":"Cebalrai","con":"Ophiuchus","ly":81.85,"mag":2.8,"ci":1.17,"dir":[-0.07182,-0.99423,0.07963]},{"name":"Alioth","con":"Ursa Major","ly":82.55,"mag":1.8,"ci":-0.02,"dir":[-0.54429,-0.13074,0.82865]},{"name":"Phecda","con":"Ursa Major","ly":83.18,"mag":2.4,"ci":0.04,"dir":[-0.59187,0.01594,0.80587]},{"name":"Mu Ceti","con":"Cetus","ly":84.06,"mag":4.3,"ci":0.31,"dir":[0.74032,0.64891,0.17561]},{"name":"Ankaa","con":"Phoenix","ly":84.72,"mag":2.4,"ci":1.08,"dir":[0.7347,0.08463,-0.67309]},{"name":"Terebellum","con":"Sagittarius","ly":84.76,"mag":4.7,"ci":0.75,"dir":[0.43408,-0.78439,-0.44306]},{"name":"Epsilon Cephei","con":"Cepheus","ly":85.45,"mag":4.2,"ci":0.28,"dir":[0.48793,-0.24054,0.83908]},{"name":"Mizar","con":"Ursa Major","ly":85.81,"mag":2.2,"ci":0.06,"dir":[-0.53654,-0.20576,0.8184]},{"name":"Seginus","con":"Boötes","ly":86.79,"mag":3,"ci":0.19,"dir":[-0.61818,-0.48331,0.61989]},{"name":"Algorab","con":"Corvus","ly":86.86,"mag":2.9,"ci":-0.01,"dir":[-0.95061,-0.12458,-0.28427]},{"name":"Wazn","con":"Columba","ly":87.18,"mag":3.1,"ci":1.15,"dir":[0.032,0.81076,-0.58451]},{"name":"Ascella","con":"Sagittarius","ly":88.2,"mag":2.6,"ci":0.06,"dir":[0.23394,-0.83491,-0.49819]},{"name":"Sabik","con":"Ophiuchus","ly":88.37,"mag":2.4,"ci":0.06,"dir":[-0.20679,-0.9401,-0.27102]},{"name":"Gacrux","con":"Crux","ly":88.56,"mag":1.6,"ci":1.6,"dir":[-0.53797,-0.07361,-0.83975]},{"name":"Cursa","con":"Eridanus","ly":89.36,"mag":2.8,"ci":0.16,"dir":[0.2247,0.97039,-0.08866]},{"name":"Algol","con":"Perseus","ly":89.92,"mag":2.1,"ci":0,"dir":[0.51465,0.55271,0.65547]},{"name":"Delta Muscae","con":"Musca","ly":90.9,"mag":3.6,"ci":1.19,"dir":[-0.30489,-0.08493,-0.94859]},{"name":"Kappa Ophiuchi","con":"Ophiuchus","ly":91.46,"mag":3.2,"ci":1.16,"dir":[-0.26504,-0.95038,0.1629]},{"name":"Athebyne","con":"Draco","ly":92.08,"mag":2.7,"ci":0.91,"dir":[-0.19401,-0.4357,0.87894]},{"name":"Biham","con":"Pegasus","ly":92.29,"mag":3.5,"ci":0.09,"dir":[0.88223,-0.45828,0.10796]},{"name":"5 Puppis","con":"Puppis","ly":93.27,"mag":5.5,"ci":0.48,"dir":[-0.44354,0.87101,-0.2112]},{"name":"Omega Andromedae","con":"Andromeda","ly":93.35,"mag":4.8,"ci":0.42,"dir":[0.65134,0.26202,0.71211]},{"name":"15 Ursae Majoris","con":"Ursa Major","ly":93.99,"mag":4.5,"ci":0.29,"dir":[-0.45584,0.42185,0.78374]},{"name":"111 Herculis","con":"Hercules","ly":94.24,"mag":4.3,"ci":0.15,"dir":[0.19356,-0.93015,0.31203]},{"name":"Praecipua","con":"Leo Minor","ly":94.87,"mag":3.8,"ci":1.04,"dir":[-0.79217,0.23724,0.5623]},{"name":"Taiyi","con":"Draco","ly":95.54,"mag":5.2,"ci":0.3,"dir":[-0.40355,-0.09964,0.90952]},{"name":"Diphda","con":"Cetus","ly":96.32,"mag":2,"ci":1.02,"dir":[0.93398,0.17981,-0.30879]},{"name":"Alpheratz","con":"Andromeda","ly":97.01,"mag":2.1,"ci":-0.04,"dir":[0.87327,0.03197,0.48619]},{"name":"Altais","con":"Draco","ly":97.42,"mag":3.1,"ci":0.99,"dir":[0.11832,-0.36119,0.92495]},{"name":"Alpha Indi","con":"Indus","ly":98.33,"mag":3.1,"ci":1,"dir":[0.43044,-0.52418,-0.73481]},{"name":"Xuange","con":"Boötes","ly":99.02,"mag":4.2,"ci":0.09,"dir":[-0.57433,-0.38879,0.72041]},{"name":"Ruchbah","con":"Cassiopeia","ly":99.41,"mag":2.7,"ci":0.16,"dir":[0.46204,0.18157,0.86807]},{"name":"Beta Circini","con":"Circinus","ly":99.65,"mag":4.1,"ci":0.09,"dir":[-0.33725,-0.39318,-0.85538]},{"name":"Omicron Gruis","con":"Grus","ly":100.36,"mag":5.5,"ci":0.41,"dir":[0.59927,-0.08793,-0.7957]},{"name":"Rotanev","con":"Delphinus","ly":100.88,"mag":3.6,"ci":0.43,"dir":[0.61408,-0.74793,0.25199]},{"name":"Alnair","con":"Grus","ly":101.01,"mag":1.7,"ci":-0.07,"dir":[0.60293,-0.3198,-0.73089]},{"name":"Edasich","con":"Draco","ly":101.2,"mag":3.3,"ci":1.17,"dir":[-0.32282,-0.40197,0.85686]},{"name":"Epsilon Librae","con":"Libra","ly":101.86,"mag":4.9,"ci":0.45,"dir":[-0.61847,-0.7651,-0.17918]},{"name":"Alpha Lacertae","con":"Lacerta","ly":102.6,"mag":3.8,"ci":0.03,"dir":[0.59173,-0.24121,0.7692]},{"name":"Gamma Ophiuchi","con":"Ophiuchus","ly":102.79,"mag":3.8,"ci":0.04,"dir":[-0.05274,-0.99749,0.04723]},{"name":"35 Draconis","con":"Draco","ly":103.57,"mag":5,"ci":0.52,"dir":[-0.01038,-0.22534,0.97422]},{"name":"Alkaid","con":"Ursa Major","ly":103.94,"mag":1.9,"ci":-0.1,"dir":[-0.58146,-0.2948,0.75829]},{"name":"Omega Piscium","con":"Pisces","ly":104.34,"mag":4,"ci":0.42,"dir":[0.99283,-0.00298,0.1195]},{"name":"Epsilon Pavonis","con":"Pavo","ly":105.08,"mag":4,"ci":-0.03,"dir":[0.14759,-0.25412,-0.95585]},{"name":"Xi Serpentis","con":"Serpens","ly":105.28,"mag":3.5,"ci":0.26,"dir":[-0.09414,-0.9595,-0.26553]},{"name":"Delta Andromedae","con":"Andromeda","ly":105.52,"mag":3.3,"ci":1.27,"dir":[0.84581,0.14658,0.51296]},{"name":"Algedi","con":"Capricornus","ly":105.83,"mag":3.6,"ci":0.88,"dir":[0.55307,-0.80432,-0.2172]}]}',
    );
  },
  249964,
  (e) => {
    "use strict";
    var a = e.i(184387),
      i = e.i(713041);
    let n = (e) => ({ ...e, name: e.name.replace("'", "’"), dir: (0, i.Q)(e.dir).normalize() }),
      t = a.default.count,
      r = a.default.vee.map(n),
      o = {
        found: new Float32Array(r.length),
        shine: new Float32Array(r.length),
        line: new Float32Array(r.length - 1),
        back: r.slice(1).map(() => !1),
        at: r.map(() => ({ x: -999, y: -999 })),
        hand: -1,
        over: -1,
        pointer: { x: 0, y: 0, here: !1 },
        names: [],
        stage: null,
        onFind: void 0,
        point(e) {
          o.over = e;
        },
        find(e, a) {
          (a && (o.hand = e),
            o.found[e] ||
              ((o.found[e] = 1),
              e > 0 && o.found[e - 1] && (o.back[e - 1] = !1),
              e < r.length - 1 && o.found[e + 1] && (o.back[e] = !0),
              o.onFind?.(e)));
        },
      },
      l = a.default.yours.map(n);
    function c(e = new Date()) {
      let a = e.getFullYear(),
        i = new Date(a, 0, 1).getTime();
      return a + (e.getTime() - i) / (new Date(a + 1, 0, 1).getTime() - i);
    }
    let s = (e) =>
        Math.max(0, e.mag - 1) +
        4 * (e.mag > 6) +
        (/^(Gliese|HD|HIP) /.test(e.name) ? 3 : 1.2 * !!/ /.test(e.name)),
      m = l[0];
    e.s([
      "e",
      0,
      m,
      "b",
      0,
      t,
      "r",
      0,
      r,
      "f",
      0,
      4,
      "D",
      0,
      o,
      "F",
      0,
      function (e, a = c()) {
        if (a - e < l[0].ly) return null;
        let i = l.filter((i) => Math.floor(a - i.ly) === e).sort((e, a) => s(e) - s(a)),
          n = a - e - 0.5,
          t = i[0] ?? l.reduce((e, a) => (Math.abs(a.ly - n) < Math.abs(e.ly - n) ? a : e));
        return { star: t, left: Math.floor(a - t.ly) };
      },
      "W",
      0,
      c,
      "g",
      0,
      { star: null, passing: 0, lift: 0, arrived: 0, onArrive: void 0, onLight: void 0 },
    ]);
  },
  713041,
  (e) => {
    "use strict";
    var a = e.i(190072);
    let i = (e, i) => {
        let n = (e * Math.PI) / 12,
          t = (i * Math.PI) / 180;
        return new a.cE(Math.cos(t) * Math.cos(n), Math.cos(t) * Math.sin(n), Math.sin(t));
      },
      n = (e, i) => {
        let n = e.clone().normalize(),
          t = new a.cE().crossVectors(n, i).normalize(),
          r = new a.cE().crossVectors(t, n);
        return new a.hm().set(n.x, r.x, t.x, n.y, r.y, t.y, n.z, r.z, t.z);
      },
      t = n(i(17.76, -28.94), i(20.6, 41)),
      r = n(new a.cE(-0.812, -0.296, -0.503), new a.cE(0.097, 0.782, -0.615)).multiply(
        t.transpose(),
      );
    e.s(["x", 0, r, "Q", 0, ([e, i, n]) => new a.cE(e, i, n).applyMatrix3(r)]);
  },
  322557,
  (e) => {
    e.v((a) =>
      Promise.all(
        ["static/chunks/2892tcr__wmyj.js", "static/chunks/0n76-cxl-oo9p.js"].map((a) => e.l(a)),
      ).then(() => a(636682)),
    );
  },
  660572,
  (e) => {
    "use strict";
    e.s([
      "f",
      0,
      ["opening", "hole", "nous", "motion", "stars", "yours", "letgo", "fall", "ending"],
    ]);
  },
  912365,
  (e) => {
    "use strict";
    let a = [
        ["V", "...-"],
        ["O", "---"],
        ["I", ".."],
        ["D", "-.."],
        ["Y", "-.--"],
        ["S", "..."],
      ],
      i = a.map(([e]) => e).join(""),
      n = [],
      t = [],
      r = 0;
    for (let [, e] of a) {
      for (let a of e) {
        let e = "-" === a ? 3 : 1;
        (n.push([r, r + e]), (r += e + 1));
      }
      (t.push(r - 1), (r += 2));
    }
    let o = r - 3 + 14;
    e.s([
      "c",
      0,
      i,
      "j",
      0,
      { time: 0, x: -1, light: 0, hit: 0, letters: [], small: [] },
      "V",
      0,
      function (e, a) {
        let i = (e / 0.35) % o,
          t = a / 0.35,
          r = 0;
        for (let [e, a] of n)
          i < e - t ||
            i > a + t ||
            (r = Math.max(
              r,
              Math.min(1, Math.max(0, (i - e) / t + 0.5)) *
                Math.min(1, Math.max(0, (a - i) / t + 0.5)),
            ));
        return r * r * (3 - 2 * r);
      },
      "S",
      0,
      (e) => {
        let a = (e / 0.35) % o;
        return t.reduce((e, i) => e + +(a >= i), 0);
      },
      "K",
      0,
      (e, a) => (a ? 1.15 : (e / 7.6) * Math.PI * 2),
    ]);
  },
  563801,
  (e) => {
    "use strict";
    let a = { video: null, paused: !1, loud: 0, changed: null };
    e.s([
      "w",
      0,
      a,
      "M",
      0,
      function (e, i, n) {
        let t = a.video;
        if (!t) return;
        i && "auto" !== t.preload && ((t.preload = "auto"), t.load());
        let r = document.fullscreenElement === t;
        (e > 0.02 || r) && !a.paused
          ? t.paused && !t.ended && t.readyState >= 2 && t.play().catch(() => {})
          : t.paused || r || t.pause();
        let o = t.muted || t.paused ? 0 : r ? 1 : e;
        ((a.loud += (o - a.loud) * Math.min(1, 4 * n)),
          t.muted || (t.volume = r ? 1 : Math.min(1, Math.max(0, e))));
      },
    ]);
  },
  563675,
  (e) => {
    "use strict";
    var a = e.i(341598),
      i = e.i(495010),
      n = e.i(531804),
      t = e.i(660572),
      r = e.i(912365),
      o = e.i(563801);
    let l = [
        29.135, 58.27, 87.307, 116.54, 146.83, 174.61, 196, 220, 261.63, 293.66, 349.23, 466.16,
      ],
      c = [
        [0.4, 0.8, 0.35, 0.45, 0, 0.16, 0, 0, 0.05, 0, 0, 0],
        [0.6, 1, 0.5, 0.5, 0, 0.2, 0, 0, 0.1, 0, 0.03, 0],
        [0.3, 0.85, 0.5, 0.3, 0.42, 0.3, 0, 0.2, 0.04, 0.12, 0, 0],
        [0.4, 0.7, 0.25, 0.4, 0, 0.26, 0, 0, 0.24, 0, 0.1, 0],
        [0.1, 0.4, 0.3, 0.3, 0, 0.3, 0, 0, 0.26, 0.2, 0.18, 0.05],
        [0.1, 0.42, 0, 0.24, 0.34, 0, 0.32, 0.08, 0, 0.3, 0, 0.1],
        [0.5, 0.75, 0.4, 0.25, 0, 0.14, 0, 0, 0, 0, 0, 0],
        [0.9, 1, 0.55, 0.4, 0, 0.12, 0, 0, 0.05, 0, 0, 0],
        [0.2, 0.6, 0.45, 0.5, 0.5, 0.42, 0, 0, 0.12, 0.34, 0.2, 0.1],
      ],
      s = [420, 520, 820, 640, 1500, 1150, 420, 300, 1900],
      m = [932.3, 1046.5, 1174.7, 1396.9, 1864.7, 2093],
      d = (e, a, i) => {
        let n = Math.min(1, Math.max(0, (i - e) / (a - e)));
        return n * n * (3 - 2 * n);
      };
    class u {
      param;
      glide;
      last;
      constructor(e, a) {
        ((this.param = e), (this.glide = a), (this.last = 0 / 0));
      }
      to(e, a, i = this.glide) {
        (Math.abs(e - this.last) <= 2e-5 + 0.004 * Math.abs(this.last) &&
          (0 !== e || 0 === this.last)) ||
          ((this.last = e), this.param.setTargetAtTime(e, a, i));
      }
    }
    function* h(e, a, i, n) {
      let t = e.createBuffer(2, Math.round(a * i), i);
      for (let e = 0; e < 2; e++) (n(t.getChannelData(e), i), yield);
      return t;
    }
    function g(e, a) {
      let i = Math.round(0.5 * a),
        n = new Float32Array(e.length + i),
        t = 0;
      for (let e = 0; e < n.length; e++) n[e] = t = 0.96 * t + (2 * Math.random() - 1) * 0.27;
      for (let a = 0; a < e.length; a++) {
        let t = Math.min(1, a / i);
        e[a] = n[a] * Math.sqrt(t) + (t < 1 ? n[e.length + a] * Math.sqrt(1 - t) : 0);
      }
    }
    function y(e, a) {
      let i = e.length,
        n = 0,
        t = 0.5,
        r = 0.5,
        o = 0;
      for (; n < i; ) {
        (n > o && ((r = Math.pow(Math.random(), 1.6)), (o = n + a * (0.02 + 0.13 * Math.random()))),
          (t += (r - t) * 0.12),
          (n += (-Math.log(1 - Math.random()) * a) / (90 + 1900 * t)));
        let l = Math.pow(Math.random(), 5),
          c = (0.05 + 0.6 * l) * (0.35 + 0.65 * t),
          s = a * (4e-4 + 0.0022 * Math.random() + 0.004 * l),
          m = 0.25 + 0.6 * Math.random(),
          d = Math.exp(-1 / s),
          u = 0,
          h = c;
        for (let a = 0, t = Math.floor(n); a < 4 * s; a++, h *= d)
          ((u += (2 * Math.random() - 1 - u) * m), (e[(t + a) % i] += u * h));
      }
    }
    function p(e, a) {
      let i = Math.exp(-1.25 / a),
        n = Math.exp(-1.5 / a),
        t = 0,
        r = 0,
        o = 1,
        l = 0.5;
      for (let c = 0; c < e.length; c++, o *= i, l *= n)
        ((t += (2 * Math.random() - 1 - t) * (0.04 + l)),
          (e[c] = t * Math.min(1, c / (0.06 * a)) * o * (1 - c / e.length)),
          (r += e[c] * e[c]));
      let c = 1 / Math.sqrt(r);
      for (let a = 0; a < e.length; a++) e[a] *= c;
    }
    class f {
      out;
      ctx;
      dry;
      wet;
      paper;
      noise;
      loops = [];
      notes = [];
      glass = [];
      k;
      time = 0;
      since = 1;
      before = { opening: -1, back: -1, swallowed: 0, white: 0 };
      rip = 0;
      next = 2;
      goes = [];
      constructor(e, a) {
        ((this.ctx = e), (this.noise = a.noise), (this.paper = a.paper));
        let i = (a, i) => {
            let n = e.createGain();
            return ((n.gain.value = a), i && n.connect(i), n);
          },
          n = (a, i, n, t) => {
            let r = e.createBiquadFilter();
            return ((r.type = a), (r.frequency.value = i), (r.Q.value = n), r.connect(t), r);
          },
          t = (a, i, n = 1) => {
            let t = e.createBufferSource();
            return (
              (t.buffer = a),
              (t.loop = !0),
              (t.playbackRate.value = n),
              t.connect(i),
              t.start(0, Math.random() * a.duration),
              this.loops.push(t),
              t
            );
          },
          r = (a, i, n, t = 0, r = 0) => {
            let o = e.createOscillator();
            return (
              n && o.setPeriodicWave(n),
              (o.frequency.value = a),
              (o.detune.value = t),
              o.connect(i, 0, r),
              o.start(),
              this.loops.push(o),
              o
            );
          },
          o = e.createWaveShaper(),
          c = new Float32Array(1025);
        for (let e = 0; e < c.length; e++) {
          let a = (e / 512 - 1) * 1.6;
          c[e] =
            0.5 > Math.abs(a)
              ? a
              : Math.sign(a) * (0.5 + 0.38 * Math.tanh((Math.abs(a) - 0.5) / 0.38));
        }
        ((o.curve = c), o.connect(e.destination));
        let s = e.createDynamicsCompressor();
        ((s.threshold.value = -16),
          (s.knee.value = 10),
          (s.ratio.value = 6),
          (s.attack.value = 0.012),
          (s.release.value = 0.35),
          s.connect(i(0.26, o)),
          (this.out = i(0, s)));
        let d = i(0.72, this.out),
          h = i(1, d),
          g = n("highpass", 27, 0.5, h),
          y = e.createConvolver();
        ((y.normalize = !1),
          (y.buffer = a.hall),
          y.connect(i(0.9, g)),
          (this.dry = i(1, g)),
          (this.wet = i(1, y)));
        let p = new Float32Array(14),
          f = new Float32Array(14);
        for (let e = 1; e < 14; e++)
          f[e] = Math.pow(e, -1.02) * (e % 2 ? 1 : 0.7) * (e % 3 ? 1 : -1);
        let w = e.createPeriodicWave(p, f),
          M = n("lowpass", 500, 0.4, this.dry),
          A = e.createConstantSource(),
          x = e.createConstantSource(),
          T = i(-1);
        (M.connect(i(0.55, this.wet)),
          (A.offset.value = x.offset.value = 0),
          x.connect(T),
          A.start(),
          x.start(),
          this.loops.push(A, x),
          l.forEach((a, n) => {
            let t = i(0, M),
              o = e.createChannelMerger(2);
            for (let e of (o.connect(t), [0, 1])) {
              let i = r(a, o, w, (e ? 1 : -1) * (2.2 + (n % 3)), e);
              (A.connect(i.detune), (e ? x : T).connect(i.detune));
            }
            this.notes.push({
              gain: new u(t.gain, 1.6),
              sway: 0.09 + ((0.618 * n) % 1) * 0.05,
              at: 2.4 * n,
            });
          }),
          m.forEach((e, a) => {
            let n = i(0, this.wet);
            (r(e * (1 + (Math.random() - 0.5) * 0.002), n),
              this.glass.push({
                gain: new u(n.gain, 0.5),
                sway: 0.31 + ((0.618 * a) % 1) * 0.23,
                at: 1.7 * a,
              }));
          }));
        let b = i(0, this.dry),
          C = n("bandpass", 260, 0.7, b);
        (b.connect(i(0.5, this.wet)), t(this.noise, C));
        let v = i(0, this.dry);
        t(this.noise, n("lowpass", 95, 0.8, v), 0.6);
        let k = i(0, this.dry);
        t(this.noise, n("lowpass", 340, 0.5, n("highpass", 150, 0.5, k)), 0.8);
        let G = i(0, this.wet);
        t(this.noise, n("highpass", 2600, 0.4, G));
        let S = i(0, this.dry),
          E = n("lowpass", 5200, 0.3, n("highpass", 260, 0.4, S));
        (S.connect(i(0.12, this.wet)), t(this.paper, E));
        let j = i(0, this.dry);
        t(this.paper, n("bandpass", 700, 0.6, j), 0.33);
        let P = e.createStereoPanner();
        (P.connect(this.dry), P.connect(i(0.6, this.wet)));
        let D = i(0, this.dry);
        (D.connect(i(0.35, this.wet)), r(58.27, D), r(116.54, i(0.5, D)), r(174.61, i(0.16, D)));
        let O = i(0, P);
        t(this.noise, n("bandpass", 420, 0.8, O), 1.3);
        let W = i(0, P);
        (r(698.46, W),
          W.connect(i(0.5, this.wet)),
          (this.k = {
            gate: new u(d.gain, 0.12),
            duck: new u(h.gain, 0.35),
            open: new u(M.frequency, 1.2),
            low: new u(A.offset, 0.5),
            apart: new u(x.offset, 1),
            air: new u(b.gain, 0.5),
            airAt: new u(C.frequency, 0.6),
            press: new u(v.gain, 0.6),
            hiss: new u(k.gain, 0.6),
            tear: new u(S.gain, 0.035),
            tearAt: new u(E.frequency, 0.1),
            creak: new u(j.gain, 0.12),
            beat: new u(D.gain, 0.09),
            sweep: new u(O.gain, 0.1),
            side: new u(P.pan, 0.1),
            morse: new u(W.gain, 0.018),
            light: new u(G.gain, 0.5),
          }));
      }
      follow(e, a) {
        let { k: i, before: n } = this,
          t = this.ctx.currentTime,
          r = e.near[3];
        ((this.time += a),
          (this.since += a),
          i.beat.to(0.3 * e.hit * r, t),
          i.sweep.to(0.2 * r * (0.12 + 0.88 * e.hit), t),
          i.side.to(0.7 * e.side, t),
          i.morse.to(0.011 * e.blink * r * r, t));
        let o = a > 0 ? Math.max(0, e.swallowed - n.swallowed) / a : 0;
        ((this.rip += (Math.min(1.5, o / 0.45) - this.rip) * Math.min(1, 14 * a)),
          this.rip < 0.002 && (this.rip = 0),
          i.tear.to(0.62 * this.rip * (1 - 0.55 * e.swallowed), t),
          i.tearAt.to(2400 + 5200 * this.rip * (1 - 0.7 * e.swallowed), t));
        let u = e.opening > 0 && e.swallowed < 0.4 ? d(1.2, 4.7, e.opening) : 0;
        i.creak.to(
          0.34 * u * (0.4 + 0.6 * Math.sin(5.3 * this.time) * Math.sin(2.1 * this.time)),
          t,
        );
        for (let a = 0; a < this.goes.length; a++)
          n.opening >= 0 &&
            n.opening < this.goes[a] &&
            e.opening >= this.goes[a] &&
            this.gulp(a / this.goes.length);
        for (let a = 0; a < this.goes.length; a++)
          w(n.back, e.back, 1.4 + 0.16 * a) && this.land(a);
        if (
          (w(n.back, e.back, 3.45) && this.stop(),
          n.swallowed < 0.12 && e.swallowed >= 0.12 && o < 5 && this.boom(0.5),
          (n.opening = e.opening),
          (n.back = e.back),
          (n.swallowed = e.swallowed),
          this.since < 0.05)
        )
          return;
        let h = this.since;
        this.since = 0;
        let g = e.dark > 0.97 ? 1 : e.dark;
        (i.gate.to(0.72 * (1 - g) * (1 - g), t), i.duck.to(1 - 0.93 * e.duck, t));
        let y = 0;
        for (let a = 0; a < c.length; a++) y += e.near[a];
        let p = e.near[0] * (1 - d(0.2, 1, e.swallowed)),
          f = (1 - 0.8 * p) * (1 - 0.55 * (e.near[8] * d(0.4, 1, e.back / 3.7))),
          M = d(0, 0.7, e.white),
          A = e.near[7] * d(0.02, 0.6, e.fall) * (g < 1 && e.white <= 0),
          x = 0;
        for (let a = 0; a < l.length; a++) {
          let i = 0;
          for (let n = 0; n < c.length; n++) i += c[n][a] * e.near[n];
          ((i /= Math.max(1, y)), e.white > 0 && (i = c[8][a] * d(0.05 * a, 0.4 + 0.05 * a, M)));
          let n = this.notes[a],
            r = 0.7 + 0.3 * Math.sin(this.time * n.sway * 6.28 + n.at);
          n.gain.to(0.105 * i * r * f * (1 + 0.35 * A), t);
        }
        for (let a = 0; a < s.length; a++) x += s[a] * e.near[a];
        ((x = (y > 0 ? x / y : 500) * (1 + 0.22 * Math.sin(0.11 * this.time))),
          e.white > 0 && (x = 300 + 1700 * M),
          i.open.to(x * (1 - 0.35 * A), t),
          i.low.to(-1700 * Math.pow(A, 1.7), t),
          i.apart.to(16 * A * A, t),
          i.press.to(0.5 * Math.pow(A, 1.4), t),
          i.hiss.to(0.16 * A * A, t),
          i.air.to((0.016 + 0.15 * e.flight) * (1 - p) * (1 - 0.6 * e.near[8]), t),
          i.airAt.to(170 + 420 * e.flight, t),
          i.light.to(0.05 * M * (1 - d(0.2, 2.2, e.back)), t));
        let T = e.near[4] + 0.6 * e.near[5];
        for (let e of this.glass) {
          let a =
            Math.sin(this.time * e.sway * 6.28 + e.at) *
            Math.sin(this.time * e.sway * 2.1 + 3 * e.at);
          e.gain.to(0.012 * T * Math.max(0, a) ** 2, t);
        }
        ((this.next -= h * Math.min(1, T)),
          this.next < 0 &&
            ((this.next = 0.9 + 2.6 * Math.random()),
            this.bell(
              m[Math.floor(Math.random() * m.length)],
              0.012 + 0.014 * Math.random(),
              1.6 * Math.random() - 0.8,
            )));
      }
      bell(e, a, i = 0) {
        let { ctx: n } = this,
          t = n.currentTime,
          r = n.createStereoPanner();
        for (let [n, o, l] of ((r.pan.value = i),
        r.connect(this.wet),
        r.connect(this.dry),
        [
          [1, 1, 1.6],
          [2.005, 0.22, 0.8],
          [3.01, 0.08, 0.35],
        ]))
          this.ping(e * n, e * n, a * o, 0.012, l, r, t);
      }
      ping(e, a, i, n, t, r, o, l = t) {
        let c = this.ctx.createOscillator(),
          s = this.ctx.createGain();
        (c.frequency.setValueAtTime(e, o),
          a !== e && c.frequency.exponentialRampToValueAtTime(a, o + l),
          s.gain.setValueAtTime(0, o),
          s.gain.linearRampToValueAtTime(i, o + n),
          s.gain.setTargetAtTime(0, o + n, t / 3),
          c.connect(s).connect(r),
          c.start(o),
          c.stop(o + n + 3 * t),
          (c.onended = () => s.disconnect()));
      }
      puff(e, a, i, n, t, r, o, l) {
        let c = this.ctx.createBufferSource(),
          s = this.ctx.createBiquadFilter(),
          m = this.ctx.createGain();
        ((c.buffer = e),
          (s.type = "bandpass"),
          (s.Q.value = 0.8),
          s.frequency.setValueAtTime(i, l),
          s.frequency.exponentialRampToValueAtTime(n, l + t + r),
          m.gain.setValueAtTime(0, l),
          m.gain.linearRampToValueAtTime(a, l + t),
          m.gain.setTargetAtTime(0, l + t, r / 3),
          c.connect(s).connect(m).connect(o),
          c.start(l, Math.random() * (e.duration - 2)),
          c.stop(l + t + 3 * r),
          (c.onended = () => m.disconnect()));
      }
      gulp(e) {
        let a = this.ctx.currentTime;
        (this.ping(150 - 40 * e, 44, 0.1 + 0.07 * e, 0.014, 0.42, this.dry, a, 0.3),
          this.ping(300 - 80 * e, 88, 0.032, 0.01, 0.2, this.dry, a, 0.2),
          this.puff(this.paper, 0.35, 1900, 300, 0.05, 0.16, this.dry, a),
          this.ping(116.54, 58.27, 0.05, 0.03, 0.7, this.wet, a, 0.5));
      }
      land(e) {
        let a = this.ctx.currentTime;
        (this.puff(this.paper, 0.4, 1500 - 60 * e, 500, 0.004, 0.07, this.dry, a),
          this.ping(210 - 7 * e, 120, 0.075, 0.004, 0.11, this.dry, a, 0.09));
      }
      stop() {
        let e = this.ctx.currentTime;
        for (let [a, i] of (this.puff(this.paper, 0.35, 900, 300, 0.004, 0.09, this.dry, e),
        [
          [116.54, 0.1],
          [233.08, 0.055],
          [349.23, 0.018],
          [466.16, 0.016],
        ]))
          for (let n of [this.dry, this.wet]) this.ping(a, a, i, 0.008, 2.4, n, e);
      }
      boom(e) {
        let a = this.ctx.currentTime;
        (this.ping(74, 36, 0.42 * e, 0.05, 1.8, this.dry, a, 1.4),
          this.ping(116.54, 58.27, 0.2 * e, 0.05, 1.6, this.wet, a, 1.4),
          this.puff(this.noise, 0.4 * e, 420, 70, 0.06, 1.5, this.wet, a));
      }
      release() {
        let e = this.ctx.currentTime;
        for (let [a, i, n] of [
          [349.23, 87.31, 0.045],
          [293.66, 73.42, 0.035],
          [174.61, 43.65, 0.05],
        ])
          for (let t of [this.dry, this.wet]) this.ping(a, i, n, 0.5, 6.5, t, e, 6);
        this.puff(this.noise, 0.06, 900, 160, 0.8, 4.5, this.wet, e);
      }
      dispose() {
        (this.loops.forEach((e) => e.stop()), this.out.disconnect());
      }
    }
    let w = (e, a, i) => e >= 0 && e < i && a >= i,
      M = {
        near: new Float32Array(t.f.length),
        fall: 0,
        opening: -1,
        back: -1,
        swallowed: 0,
        white: 0,
        dark: 0,
        flight: 0,
        hit: 0,
        side: 0,
        blink: 0,
        duck: 0,
      },
      A = (e) => Math.min(1, Math.max(0, e)),
      x,
      T,
      b,
      C = null,
      v = null,
      k = !1;
    function G() {
      if (!C) return;
      let e =
        a.W.dark > 0.5
          ? "dark"
          : a.W.swallowed < 0.6 || a.W.white > 0.7 || a.W.returned > 0
            ? "paper"
            : "space";
      C.dataset.over !== e && (C.dataset.over = e);
    }
    function S(e, a) {
      if (!x || !T) return;
      let { gain: i } = T.out,
        n = x.currentTime;
      (i.cancelScheduledValues(n),
        i.setValueAtTime(i.value, n),
        i.linearRampToValueAtTime(e, n + a));
    }
    function E(e) {
      (clearTimeout(b), (b = setTimeout(() => void x?.suspend(), 1e3 * e + 60)));
    }
    function j(e) {
      (clearTimeout(b), x && ("running" !== x.state && x.resume().catch(() => {}), S(1, e)));
    }
    e.s(
      [
        "w",
        0,
        function (e) {
          if ((G(), T && x && a.W.sound && "running" === x.state)) {
            for (let a = 0; a < t.f.length; a++) M.near[a] = e.near(t.f[a]);
            ((M.fall = e.at("fall")),
              (M.opening = (function (e) {
                let { section: t, line: r } = n.S.opening;
                if (!t || r?.dataset.drawn !== "true" || a.W.swallowed >= 1)
                  return a.W.swallowed >= 1 ? i.h.end : -1;
                if (a.W.swallowed > 0) return i.h.give + a.W.swallowed * (i.h.end - i.h.give);
                let o = -t.getBoundingClientRect().top / innerHeight,
                  l = Math.max(0, M.opening);
                return Math.min(
                  i.h.give,
                  l + e * (1 + (o > 0.9 ? 16 : 5 * Math.max(0, A(o / 0.7) * i.h.end - l))),
                );
              })(e.dt)),
              T.goes.length ||
                (T.goes = (function () {
                  let e = n.S.opening.line?.firstChild;
                  if (!(e instanceof Text) || !e.length) return [];
                  let a = document.createRange(),
                    t = parseFloat(getComputedStyle(e.parentElement).fontSize),
                    r = (i) => (a.setStart(e, i), a.setEnd(e, i + 1), a.getBoundingClientRect()),
                    o = r(e.length - 1);
                  return [...e.data.slice(0, -1)]
                    .flatMap((e, a) => (e.trim() ? [r(a)] : []))
                    .map((e) =>
                      (0, i.G)(Math.abs((e.left + e.right) / 2 - (o.left + o.right) / 2) / t),
                    )
                    .sort((e, a) => e - a);
                })()),
              (M.swallowed = a.W.swallowed),
              (M.back = a.W.returned > 0 ? 3.7 * a.W.returned : -1),
              (M.white = a.W.white),
              (M.dark = a.W.dark),
              (M.flight = A((Math.log10(Math.max(1, e.speed)) - 0.6) / 2)),
              (M.hit = e.calm ? 0 : r.j.hit),
              (M.side = e.calm || r.j.light <= 0 ? 0 : 2 * A(r.j.x) - 1),
              (M.blink = M.near[3] > 0 ? (0, r.V)(r.j.time, 0.06) : 0),
              (M.duck = o.w.loud),
              T.follow(M, e.dt),
              a.W.year !== v && null !== (v = a.W.year) && T.bell(1174.7, 0.05),
              a.W.letGo && !k && T.boom(0.8),
              (k = a.W.letGo));
          }
        },
        "d",
        0,
        function (e) {
          ((C = e), G());
          let i = () => {
              a.W.sound && (document.hidden ? (S(0, 0.12), E(0.12)) : j(0.8));
            },
            n = () => {
              a.W.sound && x && "running" !== x.state && !document.hidden && j(0.8);
            },
            t = [
              (0, a.j)("letgo", () => a.W.sound && T?.release()),
              (0, a.j)("secret", () => a.W.sound && T?.bell(466.16, 0.06)),
            ];
          return (
            document.addEventListener("visibilitychange", i),
            window.addEventListener("pointerup", n),
            () => {
              (document.removeEventListener("visibilitychange", i),
                window.removeEventListener("pointerup", n),
                t.forEach((e) => e()),
                clearTimeout(b),
                (C = null),
                (a.W.sound = !1),
                T?.dispose(),
                x?.close().catch(() => {}),
                (x = T = void 0));
            }
          );
        },
        "u",
        0,
        function (e) {
          (e &&
            !x &&
            (function e(i, n) {
              if (x !== i) return;
              let t = n.next();
              t.done
                ? ((T = new f(i, t.value)),
                  (v = a.W.year),
                  (k = a.W.letGo),
                  a.W.sound && !document.hidden && j(1.8))
                : setTimeout(e, 12, i, n);
            })(
              (x = new AudioContext({ latencyHint: "playback" })),
              (function* (e) {
                return {
                  hall: yield* h(e, 4.5, e.sampleRate, p),
                  noise: yield* h(e, 7, 16e3, g),
                  paper: yield* h(e, 4, 32e3, y),
                };
              })(x),
            ),
            (a.W.sound = e),
            e ? j(1.8) : (S(0, 0.7), E(0.7)),
            (0, a.V)("sound", e));
        },
      ],
      563675,
    );
  },
]);
