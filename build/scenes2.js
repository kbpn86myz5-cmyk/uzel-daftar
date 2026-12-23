// yangi.js dagi alohida sahnalar. Bu yerda yo'q konstruksiyalar auto.js orqali chiqadi
const { S, roof3, wall3 } = require('./scenes.js');
const M = {
  stropil: { 3: () => roof3([['br1', 30], ['wood', 50], ['memw', 6], ['ins', 200], ['mem', 6], ['plaster', 25]]) },
  pol: { 0: () => roof3([['floor', 15], ['screed', 60], ['xps', 100], ['mem', 6], ['rc', 100], ['gravel', 150, 'stone']]) },
  pardevor: {
    0: () => { const s = S(40, 22), H = 820, L = 950; s.b('plaster', 0, 0, 420, 12.5, H, L - 420).b('plaster', 12.5, 0, 300, 12.5, H, L - 300); for (const z of [30, 430, 830]) s.b('steel', 25, 20, z, 75, H - 40, 4).b('steel', 25, 20, z, 4, H - 40, 45).b('steel', 96, 20, z, 4, H - 40, 45); s.b('steel', 25, 0, 0, 75, 4, L).b('steel', 25, H - 4, 0, 75, 4, L).b('ins', 30, 24, 180, 65, H - 48, 246).b('ins', 30, 24, 480, 65, H - 48, 346).b('plaster', 100, 0, 150, 12.5, H, L - 150).b('plaster', 112.5, 0, 280, 12.5, H, L - 280);
      return s.n(1, 125, 300, 600, 40, 10).n(2, 60, 350, 180, -34, 30).n(3, 106, 0, 220, 20, -34); },
    1: () => wall3([['plaster', 15], ['brick', 120], ['plaster', 15]]), 2: () => wall3([['plaster', 8], ['block', 100], ['plaster', 8]]) },
  garaj: { 1: () => { const s = S(26, 46), D = 9000, u = Math.SQRT1_2; s.b('floor', -3600, 0, 0, 19600, 60, D);
    // o'z o'qida yotgan to'rtburchak (w, l) rejada 45 gradusga buriladi; y o'qi tomoshabinga
    const P = (x, a, b, w, l) => [[a, b], [a + w, b], [a + w, b + l], [a, b + l]].map(([p, q]) => [x + (p - q) * u, D - (p + q) * u]), box = (m, x, a, b, w, l, lo, hi) => s.p(m, 1, -hi, -lo, ...P(x, a, b, w, l));
    for (let i = 0; i < 5; i++) { const x = 4000 + i * 3535; box('white', x, -50, 0, 100, 5000, 0, 12); if (i === 4 || i === 1) continue; box('car', x, 350, 250, 1800, 4400, 250, 850); box('dark', x, 470, 1400, 1560, 2200, 850, 1380); box('car', x, 510, 1650, 1480, 1550, 1380, 1420); for (const [a, b] of [[350, 900], [1950, 900], [350, 3300], [1950, 3300]]) box('dark', x, a, b, 200, 620, 0, 620); }
    s.c('red', [13500, -40, D - 7000], [9000, -40, D - 7000], 70).c('red', [9000, -40, D - 7000], [9600, -40, D - 6500], 70).c('red', [9000, -40, D - 7000], [9600, -40, D - 7500], 70);
    return s.n(1, 4000 - 900, -1420, D - 2600, 0, -20).n(2, 7200, 0, D - 3300).n(3, 6500, 0, D - 7000); } },
  vitraj: { 2: () => { const s = S(34, 18), q = 1650; for (const x of [0, q + 10]) for (const y of [0, q + 10]) s.b('glass', x, y, 0, q - 10, q - 10, 20); const c = q + 0;
    for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) s.c('steel', [c, c, 260], [c + a * 150, c + b * 150, 90], 32).c('steel', [c + a * 150, c + b * 150, -14], [c + a * 150, c + b * 150, 130], 24).c('steel', [c + a * 150, c + b * 150, -18], [c + a * 150, c + b * 150, 0], 48);
    s.c('steel', [c, c, 200], [c, c, 420], 70).c('steel', [c, -100, 480], [c, 3400, 480], 80); for (const y of [0, 3300]) for (const a of [-1, 1]) s.c('steel', [c + a * 150, y, 40], [c, y, 480], 26); s.b('steel', c - 6, 0, 2, 12, 3300, 14).b('steel', 0, c - 6, 2, 3300, 12, 14);
    return s.n(1, 700, 700, 0).n(2, c + 60, c - 60, 150, 46, -30).n(3, c - 150, c + 150, -18, -34, 24).n(4, 2500, c, 0, 0, 34); } },
  zinatur: { 2: () => { const s = S(35, 32), n = 13, r = 960; s.b('floor', -1300, 0, -1300, 2600, 40, 2600).c('steel', [0, 0, 0], [0, -3500, 0], 60);
    const at = (i, q) => { const a = i * Math.PI / 6.5 - 2.2; return [q * Math.cos(a), q * Math.sin(a)]; }, up = i => -(i + 1) * 200;
    for (let i = 0; i < n; i++) { const p = [at(i, 60), ...[0, .25, .5, .75, 1].map(t => at(i + t, r)), at(i + 1, 60)]; s.p(i === n - 1 ? 'white' : 'wood', 1, up(i), up(i) + 45, ...p); const [x, z] = at(i + .5, r - 30), [a, b] = at(i + 1.5, r - 30); s.c('steel', [x, up(i), z], [x, up(i) - 900, z], 9); if (i < n - 1) s.c('dark', [x, up(i) - 900, z], [a, up(i + 1) - 900, b], 20); }
    const [a, b] = at(3.5, 600), [c, d] = at(2.5, 365); return s.n(1, 0, -3300, -60, 30, 0).n(2, a, up(3), b, -20, -24).n(3, c, up(2), d, 10, 34); } },
  fazo: {
    0: () => { const s = S(32, 20), h = 2100, q = 3000, N = 8, K = 6; s.b('soil', 0, 8000, 0, N * q, 500, K * q);
      for (let i = 0; i <= N; i++) for (let k = 0; k <= K; k++) { if (i < N) s.c('steel', [i * q, 0, k * q], [i * q + q, 0, k * q], 70); if (k < K) s.c('steel', [i * q, 0, k * q], [i * q, 0, k * q + q], 70); s.s('white', i * q, 0, k * q, 150); }
      for (let i = 0; i < N; i++) for (let k = 0; k < K; k++) { const x = (i + .5) * q, z = (k + .5) * q; s.s('dark', x, h, z, 170); if (i < N - 1) s.c('steel', [x, h, z], [x + q, h, z], 70); if (k < K - 1) s.c('steel', [x, h, z], [x, h, z + q], 70); for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) s.c('steel', [x, h, z], [(i + a) * q, 0, (k + b) * q], 50); }
      for (const x of [1.5, 6.5]) for (const z of [1.5, 4.5]) s.b('rcs', x * q - 250, h + 150, z * q - 250, 500, 8000 - h - 150, 500);
      return s.n(1, 4.5 * q, 0, 0, 0, -30).n(2, 3.5 * q, h, .5 * q, -20, 34).n(3, 6.25 * q, h / 2, .25 * q, 24, 44).n(4, 1.5 * q, 5500, 1.5 * q - 250); },
    1: () => { const s = S(30, 24), R = 19000, f = 9500, n = 24, Y = r => -f * (1 - (r / R) ** 2), P = (a, r) => [r * Math.cos(a), Y(r), r * Math.sin(a)]; s.c('rcs', [0, 6000, 0], [0, 6500, 0], 22500);
      for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI, b = (i + 1) / n * 2 * Math.PI, c = (a + b) / 2; for (let j = 0; j < 8; j++) s.c('steel', P(a, 2200 + (R - 2200) * j / 8), P(a, 2200 + (R - 2200) * (j + 1) / 8), 210); for (const r of [2200, 6400, 10600, 14800]) s.c('steel', P(a, r), P(b, r), r < 3000 ? 330 : 140); s.c('rcs', P(a, R), P(b, R), 620); s.b('rcs', R * Math.cos(a) - 400, 300, R * Math.sin(a) - 400, 800, 5700, 800); }
      s.c('glass', [0, -f - 100, 0], [0, -f + 150, 0], 2200); const u = -Math.PI / 2 - Math.PI / 12;
      return s.n(1, ...P(u, 12700), -36, 0).n(2, 0, -f + 100, -2200, 40, -26).n(3, ...P(-Math.PI / 2 + Math.PI / 12, R), 30, -26).n(4, R * Math.cos(-Math.PI / 2), 3500, R * Math.sin(-Math.PI / 2) - 400, 30, 10); } },
};
module.exports = M;
