// Hajmli sahna kesim yoki rejaning o'zidan yasaladi (alohida sahna yozilmagan konstruksiyalar uchun)
const { S } = require('./scenes.js');
const inP = (pt, x, y) => { let c = false; for (let i = 0, j = pt.length - 1; i < pt.length; j = i++) { const [a, b] = pt[i], [e, f] = pt[j]; if ((b > y) !== (f > y) && x < (e - a) * (y - b) / (f - b) + a) c = !c; } return c; };
const has = (o, x, y, e = 0) => o[0] === 'B' ? x >= o[2] - e && x <= o[2] + o[4] + e && y >= o[3] - e && y <= o[3] + o[5] + e : o[0] === 'C' ? Math.hypot(x - o[2], y - o[3]) <= o[4] + e : inP(o.slice(2), x, y);
// Reja: narsalar poldan balandlikka ko'tariladi, rejaning pastki cheti tomoshabin tomonda
function fromPlan({ w, d, items, marks }, X = {}) {
  const s = S(X.az ?? 30, X.el ?? 48);
  s.b('floor', 0, 0, 0, w, 40, d);
  for (const [m, x, y, a, b, lo = 0, hi = 700] of items) m === 'round' ? s.c('wood', [x, -hi, d - y], [x, -lo, d - y], a) : s.b(m, x, -hi, d - y - b, a, hi - lo, b);
  marks.forEach(([x, y, dx = 0, dy = 0, h = 0], i) => { if (!h) for (const [m, a, b, c, e, , hi = 700] of items) if (m === 'round' ? Math.hypot(x - a, y - b) <= c : x >= a && x <= a + c && y >= b && y <= b + e) h = Math.max(h, hi); s.n(i + 1, x, -h, d - y, dx, dy); });
  return s;
}
// Kesim: X.D chuqurlik, X.z {material yoki tartib raqami: [[z, chuqurlik], ...]}
function fromCut(X, { ops, bars, N, k }) {
  const s = S(X.az ?? 35, X.el ?? 24), D = X.D, zs = (o, i) => (X.z || {})[i] || (X.z || {})[o[1]] || [[0, D]];
  ops.forEach((o, i) => { if (o[1] === 'air' && X.air === 0) return; for (const [z, d] of zs(o, i)) {
    if (o[0] === 'B') s.b(o[1] === 'air' ? 'dark' : o[1], o[2], o[3], z, o[4], o[5], d, o[1] === 'soil' ? X.soil ?? 0 : 0);
    else if (o[0] === 'C') s.c(o[1] === 'air' ? 'dark' : o[1], [o[2], o[3], o[1] === 'air' ? z - 3 / k : z], [o[2], o[3], z + (o[1] === 'air' ? 1 / k : d)], o[4]);
    else s.p(o[1], 2, z, z + d, ...o.slice(2)); } });
  for (const o of X.add || []) s.o.push(o);
  const z0 = (x, y) => { let r = null; ops.forEach((o, i) => { if (has(o, x, y, .5 / k)) for (const [z] of zs(o, i)) if (r === null || z < r) r = z; }); return r; };
  for (const [c, a, b, e, f] of bars) if (c === 'bar' || c === 'path' || c === 'thick' || c === 'hoop') { const z = Math.min(z0((a + e) / 2, (b + f) / 2) ?? 0, z0(a, b) ?? 1e9), r = { bar: 1.6, path: 1.4, thick: 1.4, hoop: 1 }[c] / k; s.c({ bar: 'bar', path: 'red', thick: 'dark', hoop: 'steel' }[c], [a, b, z - r], [e, f, z - r], r); }
  for (const [i, x, y, tx, ty] of N) { const a = tx ?? x, b = ty ?? y; s.n(i, a, b, z0(a, b) ?? 0, ...(tx === undefined ? [0, 0] : [Math.max(-46, Math.min(46, (x - tx) * k)), Math.max(-46, Math.min(46, (y - ty) * k))])); }
  return s;
}
module.exports = { auto: (v, last) => v.draw.plan ? fromPlan(v.draw.plan, v.X) : fromCut(v.X, last), fromCut, fromPlan };
