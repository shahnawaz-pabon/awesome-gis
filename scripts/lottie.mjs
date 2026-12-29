/**
 * Generates the Lottie files in src/assets/lottie, so the artwork stays small,
 * editable and in the app's palette. Run: node scripts/lottie.mjs
 */
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const OUT = fileURLToPath(new URL("../src/assets/lottie/", import.meta.url));
const C = {
  teal: "#14b8a6", indigo: "#6366f1", violet: "#a78bfa", pink: "#e879f9", sky: "#38bdf8",
  amber: "#fbbf24", orange: "#fb923c", green: "#34d399", rose: "#fb7185", slate: "#94a3b8", cloud: "#cbd5e1", white: "#ffffff",
};
const rgb = (hex) => [1, 3, 5].map((i) => +(parseInt(hex.slice(i, i + 2), 16) / 255).toFixed(3)).concat(1);

/** Keyframes: A([0, v], [60, v], …). Plain values are static. */
const A = (...frames) => ({ frames });
const arr = (v) => (Array.isArray(v) ? v : [v]);
const prop = (v) =>
  v?.frames
    ? { a: 1, k: v.frames.map(([t, s]) => ({ t, s: arr(s), i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } })) }
    : { a: 0, k: v };
/** Constant-speed variant for rotations and travelling dots. */
const linear = (v) => {
  const p = prop(v);
  p.k.forEach((f) => Object.assign(f, { i: { x: [1], y: [1] }, o: { x: [0], y: [0] } }));
  return p;
};
const asProp = (v) => (v && typeof v === "object" && "a" in v && "k" in v ? v : prop(v));

const tr = ({ p = [0, 0], a = [0, 0], s = [100, 100], r = 0, o = 100 } = {}) => ({
  ty: "tr", p: asProp(p), a: asProp(a), s: asProp(s), r: asProp(r), o: asProp(o),
});
const g = (items, t) => ({ ty: "gr", it: [...items, tr(t)] });
const fill = (c, o = 100) => ({ ty: "fl", c: prop(rgb(c)), o: asProp(o), r: 1 });
const stroke = (c, w, o = 100) => ({ ty: "st", c: prop(rgb(c)), o: asProp(o), w: asProp(w), lc: 2, lj: 2 });
const dash = (c, w, on, off) => ({ ...stroke(c, w), d: [{ n: "d", v: prop(on) }, { n: "g", v: prop(off) }] });
const circle = (d, p = [0, 0]) => ({ ty: "el", p: prop(p), s: asProp(Array.isArray(d) || d?.frames ? d : [d, d]) });
const rect = (w, h, r = 0, p = [0, 0]) => ({ ty: "rc", p: prop(p), s: prop([w, h]), r: prop(r) });
const poly = (v, closed = true) => ({ ty: "sh", ks: prop({ v, i: v.map(() => [0, 0]), o: v.map(() => [0, 0]), c: closed }) });
const curve = (v, i, o, closed = false) => ({ ty: "sh", ks: prop({ v, i, o, c: closed }) });
const trim = (s, e) => ({ ty: "tm", s: asProp(s), e: asProp(e), o: prop(0), m: 1 });

let op = 120;
const layer = (nm, shapes, t = {}) => {
  const { ty: _ty, ...ks } = tr({ p: [100, 100], ...t });
  return { ddd: 0, ty: 4, nm, sr: 1, ks, ao: 0, shapes, ip: 0, op, st: 0, bm: 0 };
};
/** Layers are listed top → bottom, as in After Effects. */
const save = (nm, frames, build) => {
  op = frames;
  const layers = build().map((l, i) => ({ ...l, ind: i + 1 }));
  writeFileSync(`${OUT}${nm}.json`, JSON.stringify({ v: "5.7.4", fr: 60, ip: 0, op, w: 200, h: 200, nm, ddd: 0, assets: [], layers }));
};

const PIN = curve(
  [[0, 0], [-15, -26], [0, -42], [15, -26]],
  [[0, 0], [0, 10], [-9, 0], [0, -9]],
  [[0, 0], [0, -9], [9, 0], [0, 10]],
  true
);
const pin = (c, t) => layer("pin", [g([circle(11, [0, -26]), fill(C.white)]), g([PIN, fill(c)])], t);

/** One isometric slab: lit top face and two shaded sides. */
const slab = (c, t) =>
  layer("slab", [
    g([poly([[0, -26], [58, 0], [0, 26], [-58, 0]]), fill(c)]),
    g([poly([[-58, 0], [0, 26], [0, 36], [-58, 10]]), fill("#0f172a", 22)]),
    g([poly([[58, 0], [0, 26], [0, 36], [58, 10]]), fill("#0f172a", 42)]),
    g([poly([[-58, 0], [0, 26], [58, 0], [58, 10], [0, 36], [-58, 10]]), fill(c)]),
  ], t);

save("layers", 180, () => {
  const drop = (y, at) => ({
    p: A([0, [100, y - 70]], [at, [100, y - 70]], [at + 28, [100, y]], [140, [100, y]], [165, [100, y - 12]], [180, [100, y - 12]]),
    o: A([0, 0], [at, 0], [at + 16, 100], [160, 100], [178, 0]),
  });
  return [
    pin(C.rose, { p: A([0, [100, 0]], [66, [100, 0]], [92, [100, 72]], [102, [100, 62]], [112, [100, 72]], [180, [100, 72]]), o: A([0, 0], [66, 0], [76, 100], [160, 100], [178, 0]) }),
    slab(C.sky, drop(74, 48)), slab(C.violet, drop(98, 32)), slab(C.pink, drop(122, 16)), slab(C.teal, drop(146, 0)),
  ];
});

/** Outline of mainland Bangladesh, simplified from bd-divisions.geojson. */
const COUNTRY = [[2.1, 17.2], [6.2, 12.0], [6.9, 17.0], [11.5, 25.7], [16.9, 30.0], [21.1, 28.0], [25.4, 23.0], [31.4, 30.3], [36.2, 46.0], [35.0, 53.7], [39.2, 60.0], [42.6, 59.5], [46.9, 55.8], [52.2, 55.0], [52.0, 38.8], [50.2, 26.0], [46.9, 16.0], [44.7, 0.2], [36.6, 0.5], [36.6, 6.0], [32.7, 10.5], [34.1, 15.2], [27.9, 18.0], [25.6, 11.0], [18.8, 1.8], [22.2, -7.5], [29.5, -10.0], [32.1, -13.8], [36.0, -11.8], [37.6, -17.0], [44.9, -26.0], [49.2, -31.0], [39.6, -37.3], [29.8, -35.5], [21.1, -37.5], [14.4, -36.8], [2.7, -36.0], [-5.0, -38.3], [-11.7, -42.8], [-10.3, -47.8], [-12.1, -53.0], [-10.3, -56.0], [-15.8, -59.3], [-22.4, -57.8], [-27.0, -61.0], [-28.4, -67.0], [-31.6, -68.5], [-34.8, -65.0], [-41.4, -69.5], [-45.6, -63.0], [-49.5, -61.2], [-51.1, -53.0], [-44.9, -50.3], [-41.0, -45.5], [-34.6, -44.7], [-30.5, -39.5], [-32.5, -36.8], [-42.6, -37.8], [-43.5, -32.8], [-48.3, -31.5], [-53.4, -24.3], [-46.0, -17.3], [-37.1, -15.0], [-36.9, -5.3], [-40.3, -4.0], [-40.8, 1.3], [-35.5, 6.5], [-37.1, 11.2], [-32.7, 11.7], [-33.7, 18.3], [-30.9, 34.3], [-23.8, 37.0], [-25.0, 31.2], [-19.2, 23.2], [-17.6, 28.7], [-10.5, 31.5], [-10.8, 35.2], [-7.3, 37.5], [-3.4, 30.0], [0.0, 26.3]];

// Logo: the country as three stacked map layers that fan out and settle, with a pin on Dhaka.
save("logo", 240, () => {
  const sheet = (c, gap) =>
    layer("sheet", [g([poly(COUNTRY), stroke(C.white, 2.5), fill(c)])], {
      p: A([0, [100, 92 + gap * 10]], [40, [100, 92 + gap * 16]], [90, [100, 92 + gap * 16]], [130, [100, 92 + gap * 10]], [240, [100, 92 + gap * 10]]),
    });
  const ripple = (at) =>
    layer("ripple", [g([circle(40), stroke(C.white, 5)])], {
      p: [102, 88], s: A([at, [0, 0]], [at + 55, [170, 85]], [240, [170, 85]]), o: A([0, 0], [at, 90], [at + 55, 0], [240, 0]),
    });
  return [
    pin(C.rose, { s: [135, 135], p: A([0, [102, 88]], [30, [102, 64]], [92, [102, 64]], [126, [102, 90]], [138, [102, 82]], [150, [102, 88]], [240, [102, 88]]) }),
    ripple(126), ripple(156),
    sheet("#0d9488", 0), sheet(C.sky, 1), sheet(C.indigo, 2),
  ];
});
{
  const d = (dy) => COUNTRY.map(([x, y], i) => `${i ? "L" : "M"}${x} ${+(y + dy).toFixed(1)}`).join("") + "Z";
  const sheets = [[20, C.indigo], [10, C.sky], [0, "#0d9488"]].map(([dy, c]) => `<path d="${d(dy)}" fill="${c}" stroke="#fff" stroke-width="3"/>`).join("");
  writeFileSync(
    fileURLToPath(new URL("../public/logo.svg", import.meta.url)),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-85 -80 170 170">${sheets}<path d="M2 0C2-15-24-25-24-42A26 26 0 0 1 28-42C28-25 2-15 2 0Z" fill="${C.rose}"/><circle cx="2" cy="-41" r="10" fill="#fff"/></svg>\n`
  );
}

save("route", 180, () => {
  const v = [[-62, 44], [-14, 4], [30, 26], [62, -34]];
  const path = () => curve(v, [[0, 0], [-26, 10], [-18, 6], [2, 26]], [[4, -34], [18, -8], [22, -8], [0, 0]]);
  const at = (i, t) => layer("stop", [g([circle(11), fill(C.white)]), g([circle(20), fill([C.teal, C.indigo, C.violet][i])])], {
    p: [100 + v[i][0], 100 + v[i][1]], s: A([t, [0, 0]], [t + 16, [120, 120]], [t + 26, [100, 100]], [180, [100, 100]]),
  });
  return [
    pin(C.rose, { p: A([0, [162, 40]], [92, [162, 40]], [112, [162, 66]], [180, [162, 66]]), o: A([0, 0], [92, 0], [100, 100], [180, 100]) }),
    at(0, 0), at(1, 34), at(2, 62),
    layer("line", [g([path(), trim(0, A([8, 0], [104, 100], [180, 100])), stroke(C.indigo, 6)])]),
    layer("ghost", [g([path(), dash(C.slate, 3, 1, 9)])], { o: 60 }),
  ];
});

save("compass", 240, () => [
  layer("hub", [g([circle(12), fill(C.white)])]),
  layer("needle", [g([poly([[0, -50], [12, 0], [-12, 0]]), fill(C.rose)]), g([poly([[0, 50], [12, 0], [-12, 0]]), fill(C.indigo)])], {
    r: A([0, -30], [60, 48], [100, 18], [150, 70], [200, -46], [240, -30]),
  }),
  layer("ticks", [0, 90, 180, 270].map((r) => g([rect(4, 12, 2, [0, -62]), fill(C.teal)], { r }))),
  layer("ring", [g([circle(150), stroke(C.teal, 6)]), g([circle(150), fill(C.teal, 10)])]),
]);

save("trophy", 150, () => {
  const bits = [C.pink, C.sky, C.amber, C.green, C.violet, C.rose, C.teal, C.orange, C.indigo, C.sky, C.amber, C.pink];
  return [
    layer("star", [g([poly(Array.from({ length: 10 }, (_, i) => {
      const a = (i * Math.PI) / 5 - Math.PI / 2, r = i % 2 ? 7 : 16;
      return [+(Math.cos(a) * r).toFixed(1), +(Math.sin(a) * r).toFixed(1)];
    })), fill(C.white)])], { p: [100, 84], s: A([20, [0, 0]], [44, [125, 125]], [56, [100, 100]], [150, [100, 100]]) }),
    layer("cup", [
      g([curve([[-34, -40], [34, -40], [0, 30]], [[0, 0], [0, 0], [30, 0]], [[0, 0], [0, 44], [-30, 0]], true), fill(C.amber)]),
      g([circle(34, [-36, -20]), stroke(C.orange, 7)]), g([circle(34, [36, -20]), stroke(C.orange, 7)]),
      g([rect(10, 26, 0, [0, 40]), rect(48, 12, 5, [0, 56]), fill(C.orange)]),
    ], { p: A([0, [100, 124]], [24, [100, 98]], [36, [100, 104]], [150, [100, 104]]), s: A([0, [40, 40]], [24, [106, 106]], [36, [100, 100]], [150, [100, 100]]) }),
    ...bits.map((c, i) => {
      const a = (i / bits.length) * Math.PI * 2, x = Math.cos(a) * 88, y = Math.sin(a) * 78;
      return layer("bit", [g([i % 2 ? circle(8) : rect(9, 6, 1), fill(c)])], {
        p: A([14, [100, 96]], [64, [100 + x, 92 + y]], [150, [100 + x * 1.05, 122 + y]]),
        r: A([14, 0], [150, 260 + i * 30]), o: A([0, 0], [14, 0], [20, 100], [100, 100], [146, 0]),
      });
    }),
  ];
});

save("chart", 150, () => [
  layer("trend", [g([poly([[-56, 14], [-18, -14], [18, -2], [56, -52]], false), trim(0, A([40, 0], [96, 100], [150, 100])), stroke(C.rose, 6)])]),
  ...[[-54, 44, C.teal], [-18, 74, C.sky], [18, 60, C.violet], [54, 104, C.indigo]].map(([x, h, c], i) =>
    layer("bar", [g([rect(24, h, 6, [0, -h / 2]), fill(c)])], {
      p: [100 + x, 164], s: A([i * 8, [100, 0]], [i * 8 + 30, [100, 108]], [i * 8 + 42, [100, 100]], [130, [100, 100]], [150, [100, 92]]),
    })
  ),
]);

save("pen", 180, () => {
  const v = [[-50, 30], [-30, -44], [38, -50], [56, 24], [2, 54]];
  const stops = v.map((p, i) => [i * 24, [100 + p[0], 100 + p[1]]]);
  return [
    layer("cursor", [g([poly([[0, 0], [8, 26], [13, 15], [25, 12]]), fill(C.rose), stroke(C.white, 3)])], { p: A(...stops, [120, stops[0][1]], [180, stops[0][1]]) }),
    ...v.map((p, i) => layer("vertex", [g([circle(8), fill(C.white)]), g([circle(16), fill(C.amber)])], {
      p: [100 + p[0], 100 + p[1]], s: A([i * 24, [0, 0]], [i * 24 + 12, [125, 125]], [i * 24 + 20, [100, 100]], [180, [100, 100]]),
    })),
    layer("shape", [g([poly(v), trim(0, A([0, 0], [120, 100], [180, 100])), stroke(C.orange, 5)]), g([poly(v), fill(C.amber, A([110, 0], [140, 28], [180, 28]))])]),
  ];
});

save("print", 180, () => [
  layer("body", [g([circle(8, [40, -8]), fill(C.green)]), g([rect(124, 54, 12), fill(C.indigo)])], { p: [100, 92] }),
  layer("sheet", [
    g([poly([[-26, 30], [-8, 8], [6, 22], [16, 12], [28, 30]]), fill(C.teal)]), g([circle(11, [16, -8]), fill(C.amber)]),
    g([rect(82, 88, 5), fill(C.white), stroke(C.slate, 2.5)]),
  ], { p: A([0, [100, 70]], [70, [100, 142]], [150, [100, 142]], [180, [100, 70]]) }),
]);

const CLOUD = [circle(46, [-22, 4]), circle(62, [6, -8]), circle(42, [32, 8]), rect(74, 28, 14, [4, 14])];
const cloud = (c, t = {}) => layer("cloud", [g([...CLOUD, fill(c)])], { p: A([0, [94, 96]], [60, [106, 96]], [120, [94, 96]]), ...t });
const sun = (t) => layer("sun", [
  g([circle(62), fill(C.amber)]),
  g(Array.from({ length: 8 }, (_, i) => g([rect(7, 18, 3.5, [0, -54]), fill(C.orange)], { r: i * 45 })), { r: linear(A([0, 0], [120, 45])) }),
], t);
const drops = (c) => [-26, 2, 30].map((x, i) =>
  layer("drop", [g([rect(5, 16, 2.5), fill(c)], { r: 12 })], {
    p: linear(A([0, [102 + x, 126]], [i * 12, [102 + x, 126]], [i * 12 + 44, [94 + x, 172]], [i * 12 + 45, [102 + x, 126]], [i * 12 + 89, [94 + x, 172]], [120, [94 + x, 172]])),
    o: linear(A([0, 0], [i * 12, 100], [i * 12 + 44, 0], [i * 12 + 45, 100], [i * 12 + 89, 0], [120, 0])),
  })
);
save("weather-sun", 120, () => [sun()]);
save("weather-moon", 120, () => [
  ...[[146, 58], [160, 104], [128, 34]].map((p, i) => layer("star", [g([circle(8), fill(C.sky)])], { p, o: A([0, 20], [30 + i * 20, 100], [120, 20]) })),
  layer("moon", [g([curve([[18, -46], [18, 46], [-2, 0]], [[-50, 0], [-50, 0], [0, 26]].map((x, i) => (i === 1 ? [-62, 0] : i === 0 ? [-20, 12] : [0, 26])), [[-62, 0], [-20, -12], [0, -26]], true), fill(C.violet)])], { r: A([0, -6], [60, 6], [120, -6]) }),
]);
save("weather-partly", 120, () => [cloud(C.cloud, { p: A([0, [100, 114]], [60, [110, 114]], [120, [100, 114]]) }), sun({ p: [78, 78], s: [80, 80] })]);
save("weather-cloud", 120, () => [cloud(C.cloud), cloud(C.slate, { p: A([0, [122, 78]], [60, [112, 78]], [120, [122, 78]]), s: [70, 70] })]);
save("weather-rain", 120, () => [cloud(C.slate, { p: [98, 88] }), ...drops(C.sky)]);
save("weather-storm", 120, () => [
  cloud(C.slate, { p: [98, 82] }),
  layer("bolt", [g([poly([[6, -28], [-16, 6], [0, 6], [-8, 34], [18, -4], [2, -4]]), fill(C.amber)])], { p: [100, 134], o: A([0, 100], [30, 100], [36, 10], [44, 100], [80, 100], [86, 10], [92, 100], [120, 100]) }),
  ...drops(C.sky),
]);
save("weather-fog", 120, () => [
  ...[[0, 118], [1, 138], [2, 158]].map(([i, y]) => layer("bar", [g([rect(96 - i * 14, 9, 4.5), fill(C.slate)])], { p: A([0, [90 + i * 8, y]], [60, [112 - i * 8, y]], [120, [90 + i * 8, y]]) })),
  cloud(C.cloud, { p: [98, 74] }),
]);
