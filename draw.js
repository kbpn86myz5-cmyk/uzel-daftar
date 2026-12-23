// Chizma yordamchilari. Koordinatalar mm da, SVG ga masshtab bilan o'tadi
const MAT = { // rang, naqsh
  rc: ['--c-rc', 'rc'], brick: ['--c-br', 'diag'], block: ['--c-bl', 'diag2'], ins: ['--c-in', 'zig'], xps: ['--c-xp', 'cross'], soil: ['--c-so', 'soil'], frozen: ['--c-fr', 'cross'],
  gravel: ['--c-gr', 'dots'], wood: ['--c-wo', 'grain'], steel: ['--c-st'], mem: ['--c-me'], plaster: ['--c-pl', 'fine'], screed: ['--c-pl', 'fine'], air: ['--c-air'], water: ['--c-fr'], glass: ['--c-fr'], foam: ['--c-xp', 'fine'], sil: ['--c-bl', 'diag2'], eps: ['--c-in', 'cross'], osb: ['--c-wo', 'grain'], impr: ['--c-bl', 'dots'],
  earth: ['--c-so', 'soil'], dark2: ['--c-me'], bar2: ['--ai'], rcs2: ['--c-rc', 'rc'], br1: ['--c-br'], br2: ['--c-br', 'diag'], white: ['--c-pl'], seat: ['--c-xp'], floor: ['--c-air'], tile: ['--c-xp'], car: ['--c-st'], green: ['--c-gr', 'soil'], fire: ['--c-in', 'fine'], man: ['--c-st'], pit: ['--c-pi'],
};
const DEFS = `<defs>
<pattern id="p-diag" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V7"/></pattern>
<pattern id="p-diag2" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V10M3 0V10"/></pattern>
<pattern id="p-rc" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V14M4 2V5M9 8V11"/></pattern>
<pattern id="p-zig" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M0 0L5 10L10 0"/></pattern>
<pattern id="p-cross" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 0L8 8M8 0L0 8"/></pattern>
<pattern id="p-soil" width="18" height="12" patternUnits="userSpaceOnUse"><path d="M2 3H8M11 9H16"/></pattern>
<pattern id="p-dots" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r="1.6"/><circle cx="7" cy="7" r="1.2"/></pattern>
<pattern id="p-grain" width="12" height="6" patternUnits="userSpaceOnUse"><path d="M0 2Q6 0 12 2M0 5H12"/></pattern>
<pattern id="p-fine" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M1 1h1M4 4h1"/></pattern></defs>`;
function pen(w, h, y0 = 0) { // y0: noldan tepadagi qism, mm
  const PAD = 34, k = (360 - 2 * PAD) / w, X = v => +(PAD + v * k).toFixed(1), Y = v => +(PAD + (v + y0) * k).toFixed(1), o = [], ops = [], bars = [], N = [];
  pen.last = { k, PAD, ops, bars, N, y0, h: Math.round(2 * PAD + h * k) }; // build/build.js uchun
  const fill = (m, shape) => { const [c, p] = MAT[m]; o.push(`<${shape} fill="var(${c})" class="ln sh"/>`); if (p) o.push(`<${shape} class="sh" fill="url(#p-${p})"/>`); };
  const g = {
    r: (m, x, y, a, b) => { ops.push(['B', m, x, y, Math.max(1.6 / k, a), Math.max(1.6 / k, b)]); fill(m, `rect x="${X(x)}" y="${Y(y)}" width="${Math.max(1.6, a * k).toFixed(1)}" height="${Math.max(1.6, b * k).toFixed(1)}"`); return g; },
    p: (m, ...pt) => { ops.push(['P', m, ...pt]); fill(m, `polygon points="${pt.map(([x, y]) => X(x) + ',' + Y(y)).join(' ')}"`); return g; },
    c: (m, x, y, r) => { ops.push(['C', m, x, y, r]); fill(m, `circle cx="${X(x)}" cy="${Y(y)}" r="${(r * k).toFixed(1)}"`); return g; },
    ring: (x, y, r) => { o.push(`<circle cx="${X(x)}" cy="${Y(y)}" r="${(r * k).toFixed(1)}" class="dash"/>`); return g; },
    l: (x1, y1, x2, y2, cls = 'ln') => { bars.push([cls, x1, y1, x2, y2]); o.push(`<path d="M${X(x1)} ${Y(y1)}L${X(x2)} ${Y(y2)}" class="${cls}"/>`); return g; },
    t: (x, y, s, cls = '') => { o.push(`<text x="${X(x)}" y="${Y(y)}" class="${cls}">${s}</text>`); return g; },
    // o'lcham chiziqlari: off - mm emas, piksel
    dh: (x1, x2, y, s, off = 0) => { const a = X(x1), b = X(x2), c = Y(y) + off; o.push(`<path class="dim-l" d="M${a} ${c}H${b}M${a - 3} ${c + 3}l6-6M${b - 3} ${c + 3}l6-6"/><text class="dm" x="${(a + b) / 2}" y="${c - 5}">${s}</text>`); return g; },
    dv: (y1, y2, x, s, off = 0) => { const a = Y(y1), b = Y(y2), c = X(x) + off; o.push(`<path class="dim-l" d="M${c} ${a}V${b}M${c - 3} ${a + 3}l6-6M${c - 3} ${b + 3}l6-6"/><text class="dm" transform="translate(${c - 5} ${(a + b) / 2}) rotate(-90)">${s}</text>`); return g; },
    // raqamli belgi: (x, y) doira, (tx, ty) ko'rsatilgan joy
    n: (i, x, y, tx, ty) => { N.push([i, x, y, tx, ty]); if (tx !== undefined) o.push(`<path class="lead" d="M${X(x)} ${Y(y)}L${X(tx)} ${Y(ty)}"/><circle cx="${X(tx)}" cy="${Y(ty)}" r="2" class="dot"/>`); o.push(`<g class="num"><circle cx="${X(x)}" cy="${Y(y)}" r="9"/><text x="${X(x)}" y="${Y(y) + 4}">${i}</text></g>`); return g; },
    out: () => `<svg viewBox="0 0 360 ${Math.round(2 * PAD + h * k)}" role="img" aria-label="Kesim chizmasi">${DEFS}${o.join('')}</svg>`,
  };
  return g;
}
// Devor kesimi: ichkaridan (chap) tashqariga (o'ng). [material, qalinlik]
function wall(ls, studs) {
  const sum = ls.reduce((a, l) => a + l[1], 0), h = sum * .62, g = pen(sum, h * 1.25);
  let x = 0;
  ls.forEach(([m, t], i) => {
    g.r(m, x, 0, t, h);
    if (studs === i) for (const y of [h * .06, h * .74]) g.r('wood', x, y, t, h * .13);
    x += t;
  });
  x = 0; let last = -1e9;
  ls.forEach(([, t], i) => { const c = x + t / 2, bx = Math.max(c, last + sum * .075); g.n(i + 1, bx, h * 1.14, c, h * (i % 2 ? .52 : .6)); last = bx; x += t; });
  return g.dh(0, sum, 0, Math.round(sum) + ' mm', -8).t(0, h * 1.32, 'ichkari', 'st').t(sum, h * 1.32, 'tashqari', 'en').out();
}
// Tom kesimi: tepadan pastga
function roof(ls) {
  const sum = ls.reduce((a, l) => a + l[1], 0), w = sum * 1.25, g = pen(w, sum);
  let y = 0, last = -1e9;
  ls.forEach(([m, t]) => { g.r(m, 0, y, w * .84, t); y += t; });
  y = 0;
  ls.forEach(([, t], i) => { const c = y + t / 2, by = Math.max(c, last + w * .072); g.n(i + 1, w * .95, by, w * .74, c); last = by; y += t; });
  return g.dv(0, sum, 0, Math.round(sum) + ' mm', -8).out();
}
// Zina: s - ko'tarilish, a - eni
function stair(s, a) {
  const n = 5, g = pen(n * a + 250, n * s + 80), pt = [[0, n * s + 180]];
  for (let i = 0; i < n; i++) pt.push([i * a, (n - i) * s], [i * a, (n - i - 1) * s], [(i + 1) * a, (n - i - 1) * s]);
  pt.push([n * a, 200]);
  return g.p('rc', [0, n * s], ...pt.slice(1), [a * .5, n * s + 60]).dh(2 * a, 3 * a, 2 * s, a, -10).dv(2 * s, 3 * s, 2 * a, s, -8)
    .n(1, 3.5 * a, 1 * s - 60, 3.5 * a, 1 * s).n(2, 1 * a - 70, 3.4 * s, 1 * a, 3.5 * s).out();
}
// Temir-beton tugun: hoop - xomut qadami, zone - zichlangan uzunlik
function joint(hoop, zone) {
  const g = pen(2300, 1500);
  g.r('rc', 0, 0, 500, 1500).r('rc', 500, 450, 1800, 600);
  for (const y of [500, 1000]) g.l(60, y, 2300, y, 'bar');
  for (const x of [60, 440]) g.l(x, 0, x, 1500, 'bar');
  for (let x = 550; x <= 500 + zone; x += hoop) g.l(x, 500, x, 1000, 'hoop');
  for (let x = 500 + zone + 200; x < 2300; x += 200) g.l(x, 500, x, 1000, 'hoop');
  for (let y = 50; y < 1500; y += 100) g.l(60, y, 440, y, 'hoop');
  return g.dh(500, 500 + zone, 450, 'zich qism ' + zone, -8).dh(550, 550 + hoop, 1050, hoop, 22).dv(450, 1050, 2300, '600', 24)
    .n(1, 250, 750).n(2, 2050, 200, 1950, 500).n(3, 1100, 1350, 550 + hoop * 3, 900).n(4, 2050, 1350, 2100, 900).out();
}
// Eshik va aravacha: d - ochiq en, r - burilish joyi, sq - kvadratmi
function door(d, r, sq) {
  const w = 2300, g = pen(w, 2150), x = (w - d) / 2, cx = w / 2;
  g.r('brick', 0, 0, x, 180).r('brick', x + d, 0, x, 180).l(x, 180, x, 180 + d, 'thick');
  if (sq) g.l(cx - r / 2, 400, cx + r / 2, 400, 'dash').l(cx + r / 2, 400, cx + r / 2, 400 + r, 'dash').l(cx + r / 2, 400 + r, cx - r / 2, 400 + r, 'dash').l(cx - r / 2, 400 + r, cx - r / 2, 400, 'dash');
  else g.ring(cx, 400 + r / 2, r / 2);
  const y = 400 + r / 2 - 550;
  g.r('steel', cx - 330, y + 420, 90, 600).r('steel', cx + 240, y + 420, 90, 600).r('wood', cx - 230, y + 350, 460, 480).l(cx - 150, y + 350, cx - 150, y + 60, 'thick').l(cx + 150, y + 350, cx + 150, y + 60, 'thick');
  return g.dh(x, x + d, 0, d, -8).dh(cx - r / 2, cx + r / 2, 400 + r, (sq ? '' : 'Ø ') + r, 22).n(1, cx + d / 2 - 130, 90).n(2, cx + r / 2 + 160, 400 + r * .3, cx + r * (sq ? .5 : .46), 400 + r * .3).n(3, cx, y + 590).out();
}
// Reja: bitta tavsifdan ham reja, ham hajmli rasm chiqadi. items: [material, x, y, en, bo'y, past, tepa] (mm, balandlik poldan), marks: [x, y], dims: ['h' yoki 'v', a, b, joyi, yozuv, siljish]
const plan = (w, d, items, marks, dims = [], extra) => Object.assign(() => {
  const g = pen(w, d);
  for (const [m, x, y, a, b] of items) if (m === 'round') g.c('wood', x, y, a); else g.r(m, x, y, a, b);
  if (extra) extra(g);
  for (const [k, a, b, c, t, off] of dims) k === 'h' ? g.dh(a, b, c, t, off) : g.dv(a, b, c, t, off);
  marks.forEach(([x, y], i) => g.n(i + 1, x, y));
  return g.out();
}, { plan: { w, d, items, marks } });
