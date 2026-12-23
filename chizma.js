// Atlas chizma vositasi. Koordinatalar mm da, y pastga; masshtab avtomatik tanlanadi va grafik masshtab bilan ko'rsatiladi.
// Sinf: k kesim konturi (qalin), ln ko'rinadigan chiziq, th ingichka, ax o'q, hd ko'rinmas (uzuq), rb armatura, ten cho'zilish, com siqilish
function D(w, h, o = {}) {
  const W = 340, L = o.l ?? 30, R = o.r ?? 18, T = o.t ?? 24, B = o.b ?? 30, k = Math.min((W - L - R) / w, (o.H ?? 236) / h);
  const ox = L + (W - L - R - w * k) / 2, X = v => +(ox + v * k).toFixed(1), Y = v => +(T + v * k).toFixed(1), s = [];
  const shape = (m, tag, c, flat) => {
    if (!m || m === 'w') return s.push(`<${tag} class="${c || 'ln'}" fill="${m ? 'var(--card)' : 'none'}"/>`);
    const [f, p] = MAT[m]; s.push(`<${tag} class="${c || 'k'}" fill="var(${f})"/>`); if (p && !flat) s.push(`<${tag} fill="url(#p-${p})"/>`);
  };
  const tf = d => { // yo'l: faqat katta harfli (mutlaq) buyruqlar, mm da
    const q = d.match(/[MLHVCQAZ]|-?\d*\.?\d+(?:e-?\d+)?/g), r = []; let c = '', i = 0;
    while (i < q.length) {
      if (/[A-Z]/.test(q[i])) { c = q[i++]; if (c === 'Z') { r.push('Z'); continue; } }
      const n = j => +q[i + j];
      if (c === 'H') { r.push('H' + X(n(0))); i++; } else if (c === 'V') { r.push('V' + Y(n(0))); i++; }
      else if (c === 'A') { r.push(`A${(n(0) * k).toFixed(2)} ${(n(1) * k).toFixed(2)} ${n(2)} ${n(3)} ${n(4)} ${X(n(5))} ${Y(n(6))}`); i += 7; }
      else { const m = { M: 1, L: 1, Q: 2, C: 3 }[c]; r.push(c + Array.from({ length: m }, (_, j) => X(n(2 * j)) + ' ' + Y(n(2 * j + 1))).join(' ')); i += 2 * m; }
    }
    return r.join('');
  };
  const g = {
    k, w, hh: h,
    r: (m, x, y, a, b, c) => { shape(m, `rect x="${X(x)}" y="${Y(y)}" width="${(a * k).toFixed(1)}" height="${(b * k).toFixed(1)}"`, c); return g; },
    p: (m, pt, c) => { shape(m, `polygon points="${pt.map(([x, y]) => X(x) + ',' + Y(y)).join(' ')}"`, c); return g; },
    c: (m, x, y, r, c) => { shape(m, `circle cx="${X(x)}" cy="${Y(y)}" r="${Math.max(.8, r * k).toFixed(1)}"`, c); return g; },
    e: (m, x, y, a, b, c) => { shape(m, `ellipse cx="${X(x)}" cy="${Y(y)}" rx="${(a * k).toFixed(1)}" ry="${(b * k).toFixed(1)}"`, c); return g; },
    d: (m, d, c) => { shape(m, `path fill-rule="evenodd" d="${tf(d)}"`, c); return g; },
    l: (x1, y1, x2, y2, c = 'ln') => { s.push(`<path class="${c}" d="M${X(x1)} ${Y(y1)}L${X(x2)} ${Y(y2)}"/>`); return g; },
    dot: (x, y, r = 2.2, c = 'rbd') => { s.push(`<circle class="${c}" cx="${X(x)}" cy="${Y(y)}" r="${r}"/>`); return g; },
    // kuch yoki yo'nalish strelkasi: uchi (x2, y2) da
    a: (x1, y1, x2, y2, c = 'ar') => { const p = X(x1), q = Y(y1), u = X(x2), v = Y(y2), n = Math.hypot(u - p, v - q) || 1, e = (u - p) / n, f = (v - q) / n; s.push(`<path class="${c}" d="M${p} ${q}L${(u - e * 5).toFixed(1)} ${(v - f * 5).toFixed(1)}"/><path class="${c}h" d="M${u} ${v}L${(u - e * 8 - f * 3).toFixed(1)} ${(v - f * 8 + e * 3).toFixed(1)}L${(u - e * 8 + f * 3).toFixed(1)} ${(v - f * 8 - e * 3).toFixed(1)}Z"/>`); return g; },
    // o'lcham: h(a, b, y, yozuv, siljish piksel); manfiy siljish tepaga
    h: (a, b, y, t, off = 0) => { const p = X(a), q = X(b), c = Y(y) + off, y0 = Y(y), sm = q - p < String(t).length * 5.4; s.push(`<path class="dl" d="${off ? `M${p} ${y0}V${c + Math.sign(off) * 3}M${q} ${y0}V${c + Math.sign(off) * 3}` : ''}M${p - 3} ${c}H${q + 3}M${p - 2.5} ${c + 2.5}l5-5M${q - 2.5} ${c + 2.5}l5-5"/><text class="dt" ${sm ? `style="text-anchor:start" x="${q + 6}" y="${c + 3.5}"` : `x="${(p + q) / 2}" y="${c - 3.5}"`}>${t}</text>`); return g; },
    v: (a, b, x, t, off = 0) => { const p = Y(a), q = Y(b), c = X(x) + off, x0 = X(x), sm = q - p < String(t).length * 5.4; s.push(`<path class="dl" d="${off ? `M${x0} ${p}H${c + Math.sign(off) * 3}M${x0} ${q}H${c + Math.sign(off) * 3}` : ''}M${c} ${p - 3}V${q + 3}M${c - 2.5} ${p + 2.5}l5-5M${c - 2.5} ${q + 2.5}l5-5"/>` + (sm ? `<text class="dt" style="text-anchor:${off < 0 ? 'end' : 'start'}" x="${c + (off < 0 ? -5 : 5)}" y="${(p + q) / 2 + 3.5}">${t}</text>` : `<text class="dt" transform="translate(${c - 3.5} ${(p + q) / 2}) rotate(-90)">${t}</text>`)); return g; },
    t: (x, y, t, an = 'middle', c = 'tx') => { s.push(`<text class="${c}" style="text-anchor:${an}" x="${X(x)}" y="${Y(y) + 3.5}">${t}</text>`); return g; },
    // yo'naltirib yozish: (x, y) yozuv joyi, (u, v) ko'rsatilgan nuqta
    n: (x, y, u, v, t) => { const rt = x >= u, tx = X(x); s.push(`<path class="dl" d="M${X(u)} ${Y(v)}L${tx} ${Y(y)}"/><circle class="ld" cx="${X(u)}" cy="${Y(v)}" r="1.6"/><text class="dt" style="text-anchor:${rt ? 'start' : 'end'}" x="${tx + (rt ? 3 : -3)}" y="${Y(y) + 3.5}">${t}</text>`); return g; },
    // uzilish belgisi
    br: (x, y, a, vert) => { const p = X(x), q = Y(y), n = a * k; s.push(`<path class="th" fill="none" d="${vert ? `M${p} ${q - 4}V${q + n / 2 - 4}l-4 2l8 4l-4 2V${q + n + 4}` : `M${p - 4} ${q}H${p + n / 2 - 4}l2-4l4 8l2-4H${p + n + 4}`}"/>`); return g; },
    raw: t => { s.push(t); return g; }, X, Y,
    iso: (faces, x, y, sc = 1, az = 35, el = 28) => { for (const f of proj(faces, az, el).f) { const pt = f.q.map(([u, v]) => [x + u * sc, y + v * sc]); shape(f.m, `polygon points="${pt.map(([u, v]) => X(u) + ',' + Y(v)).join(' ')}"`, f.c || 'is', 1); if (f.d > .01) s.push(`<polygon points="${pt.map(([u, v]) => X(u) + ',' + Y(v)).join(' ')}" fill="#1b1d20" opacity="${f.d.toFixed(2)}"/>`); } return g; },
    out: () => {
      const H = Math.round(T + h * k + B); let bar = '';
      if (!o.ns) { const n = [5, 10, 20, 50, 100, 200, 500, 1e3, 2e3, 5e3, 1e4, 2e4, 5e4].find(v => v * k >= 26) || 1e5, q = +(n * k).toFixed(1); bar = `<path class="dl" d="M8 ${H - 7}h${q}M8 ${H - 10}v6M${8 + q} ${H - 10}v6"/><path class="sb" d="M8 ${H - 7}h${q / 2}"/><text class="sc" x="${12 + q}" y="${H - 4}">${n < 1e3 ? n + ' mm' : n / 1e3 + ' m'}</text>`; }
      return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Chizma">${DEFS}${s.join('')}${bar}</svg>`;
    },
  };
  return g;
}
// 3D: yuzalar {m, p: [[x, y, z]...], two}, z tepaga. Parallel proyeksiya, uzoqdan yaqinga chiziladi
function proj(faces, az, el) {
  const a = az * Math.PI / 180, e = el * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), ce = Math.cos(e), se = Math.sin(e), f = [];
  const dir = [sa * ce, -ca * ce, se], lt = [-.35, -.55, .76]; // ko'z va yorug'lik yo'nalishi
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const F of faces) {
    const [A, B, C] = F.p, u = B.map((v, i) => v - A[i]), w = C.map((v, i) => v - A[i]); let n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
    const l = Math.hypot(...n) || 1; n = n.map(v => v / l); let vis = n[0] * dir[0] + n[1] * dir[1] + n[2] * dir[2];
    if (vis < 1e-6) { if (!F.two) continue; n = n.map(v => -v); }
    const q = F.p.map(([x, y, z]) => [x * ca + y * sa, -(z * ce + (-x * sa + y * ca) * se)]), dep = F.p.reduce((s, [x, y, z]) => s + x * dir[0] + y * dir[1] + z * dir[2], 0) / F.p.length;
    for (const [x, y] of q) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    f.push({ m: F.m, c: F.c, q, z: dep + (F.up || 0), d: Math.max(0, .42 * (1 - Math.max(0, n[0] * lt[0] + n[1] * lt[1] + n[2] * lt[2]))) });
  }
  f.sort((p, q) => p.z - q.z); for (const F of f) F.q = F.q.map(([x, y]) => [x - x0, y - y0]);
  return { f, w: x1 - x0, h: y1 - y0, at: ([x, y, z]) => [x * ca + y * sa - x0, -(z * ce + (-x * sa + y * ca) * se) - y0] };
}
const quad = (m, a, b, c, d, two) => ({ m, p: d ? [a, b, c, d] : [a, b, c], two });
const box3 = (m, x, y, z, a, b, c) => { const X = x + a, Y = y + b, Z = z + c; return [quad(m, [x, y, z], [X, y, z], [X, y, Z], [x, y, Z]), quad(m, [X, y, z], [X, Y, z], [X, Y, Z], [X, y, Z]), quad(m, [X, Y, z], [x, Y, z], [x, Y, Z], [X, Y, Z]), quad(m, [x, Y, z], [x, y, z], [x, y, Z], [x, Y, Z]), quad(m, [x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z])]; };
// Tekis ferma hisobi (kesma cho'zilsa +, siqilsa -). N: tugunlar, E: sterjenlar, F: {tugun: [fx, fy]}, S: [[tugun, 'x'|'y']...]
function truss(N, E, F, S) {
  const n = 2 * N.length, K = Array.from({ length: n }, () => new Float64Array(n + 1));
  for (const [i, j] of E) { const dx = N[j][0] - N[i][0], dy = N[j][1] - N[i][1], l = Math.hypot(dx, dy), c = dx / l, s = dy / l, a = [2 * i, 2 * i + 1, 2 * j, 2 * j + 1], b = [-c, -s, c, s]; for (let p = 0; p < 4; p++) for (let q = 0; q < 4; q++) K[a[p]][a[q]] += b[p] * b[q] / l; }
  for (const i in F) { K[2 * i][n] += F[i][0]; K[2 * i + 1][n] += F[i][1]; }
  for (const [i, a] of S) { const d = 2 * i + (a === 'y'); K[d].fill(0); K[d][d] = 1; }
  for (let i = 0; i < n; i++) { let p = i; for (let r = i; r < n; r++) if (Math.abs(K[r][i]) > Math.abs(K[p][i])) p = r; if (Math.abs(K[p][i]) < 1e-12) throw Error('mexanizm'); [K[i], K[p]] = [K[p], K[i]]; for (let r = 0; r < n; r++) if (r !== i && K[r][i]) { const f = K[r][i] / K[i][i]; for (let q = i; q <= n; q++) K[r][q] -= f * K[i][q]; } }
  const u = K.map((r, i) => r[n] / r[i]);
  return E.map(([i, j]) => { const dx = N[j][0] - N[i][0], dy = N[j][1] - N[i][1], l = Math.hypot(dx, dy); return (dx * (u[2 * j] - u[2 * i]) + dy * (u[2 * j + 1] - u[2 * i + 1])) / l / l; });
}
// Odam: old va yon ko'rinish, H bo'yli (1750 da chizilgan). x - o'rtasi, y - oyoq osti
const FRONT = 'M-46 -1535C-100 -1590 -92 -1750 0 -1750C92 -1750 100 -1590 46 -1535C55 -1518 45 -1505 42 -1490L46 -1448C110 -1425 190 -1420 218 -1370C240 -1300 250 -1160 262 -1090C276 -1000 288 -900 292 -800C292 -760 270 -735 254 -760C246 -830 232 -940 214 -1040L186 -1200C176 -1120 170 -1060 172 -1000C186 -900 186 -820 178 -720C172 -620 158 -520 160 -440C158 -330 138 -200 124 -90L150 -30C150 -5 60 -5 56 -30L54 -90C52 -200 44 -330 40 -450L8 -800H-8L-40 -450C-44 -330 -52 -200 -54 -90L-56 -30C-60 -5 -150 -5 -150 -30L-124 -90C-138 -200 -158 -330 -160 -440C-158 -520 -172 -620 -178 -720C-186 -820 -186 -900 -172 -1000C-170 -1060 -176 -1120 -186 -1200L-214 -1040C-232 -940 -246 -830 -254 -760C-270 -735 -292 -760 -292 -800C-288 -900 -276 -1000 -262 -1090C-250 -1160 -240 -1300 -218 -1370C-190 -1420 -110 -1425 -46 -1448L-42 -1490C-45 -1505 -55 -1518 -46 -1535Z';
const SIDE = 'M-70 -1560C-110 -1650 -80 -1750 10 -1750C80 -1748 100 -1690 96 -1650L118 -1600L98 -1585C98 -1545 84 -1525 40 -1525L38 -1470C90 -1430 118 -1330 116 -1250C120 -1130 104 -1060 104 -980C112 -900 100 -800 84 -700C70 -600 66 -520 62 -440C62 -330 40 -200 32 -90L130 -40C140 -10 130 0 110 0H-66C-78 -20 -70 -60 -62 -90C-90 -200 -86 -320 -62 -440C-74 -540 -104 -700 -118 -850C-124 -930 -98 -1000 -98 -1080C-124 -1180 -130 -1290 -104 -1380C-90 -1430 -66 -1460 -56 -1490Z';
const man = (g, x, y, H = 1750, side = 0, m = 'man', flip = 1) => { const f = H / 1750; return g.d(m, (side ? SIDE : FRONT).replace(/(-?\d+) (-?\d+)/g, (_, a, b) => (x + a * f * flip).toFixed(0) + ' ' + (y + b * f).toFixed(0)).replace(/H(-?\d+)/g, (_, a) => 'L' + (x + a * f * flip).toFixed(0) + ' ' + (y - (side ? 0 : 800 * f)).toFixed(0)), 'ln'); };
