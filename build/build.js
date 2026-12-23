// node build/build.js [mavzu] : hamma rasm va axon.js ni qayta yasaydi (macOS: cc, sips)
const fs = require('fs'), os = require('os'), path = require('path'), { execFileSync, execFile } = require('child_process');
const root = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.join(root, f), 'utf8'), only = process.argv[2], spp = +process.argv[3] || 24;
const { TOPICS, pen } = new Function(rd('draw.js') + rd('data.js') + rd('umumiy.js') + rd('yangi.js') + rd('yangi2.js') + rd('yangi3.js') + ';return{TOPICS,pen}')(), SC = require('./scenes.js'), { auto } = require('./auto.js');
Object.assign(SC, require('./scenes2.js'));
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'uzel-')), bin = path.join(tmp, 'render');
execFileSync('cc', ['-O3', '-ffast-math', '-w', '-o', bin, path.join(__dirname, 'render.c'), '-lm']);
const K = 3, W = 360, axf = path.join(root, 'axon.js'), AX = fs.existsSync(axf) ? new Function(fs.readFileSync(axf, 'utf8') + ';return AXON')() : {}, jobs = [];
const FLATNAME = { water: 'glass', plaster: 'plaster', dark2: 'dark', bar2: 'bar', rcs2: 'rcs' };
for (const t of TOPICS) t.v.forEach((v, i) => {
  if (only && !only.split(',').includes(t.id)) return;
  const key = t.id + i; v.draw(); const { k, PAD, ops, h } = pen.last, last = pen.last;
  jobs.push([key + 'k', [W * K, h * K, 1 / (k * K), -PAD / k, -PAD / k - last.y0, 0, 0, 1e18, 1, 9].join(' ') + '\n' + ops.map(o => o[0] === 'P' ? `P ${FLATNAME[o[1]] || o[1]} 2 0 10 ${o.length - 2} ${o.slice(2).flat().join(' ')}` : o[0] === 'C' ? `C ${FLATNAME[o[1]] || o[1]} ${o[2]} ${o[3]} 0 ${o[2]} ${o[3]} 10 ${o[4]}` : `B ${FLATNAME[o[1]] || o[1]} ${o[2]} ${o[3]} 0 ${o[2] + o[4]} ${o[3] + o[5]} 10 0`).join('\n')]);
  const s = SC[t.id]?.[i] ? SC[t.id][i]() : auto(v, last), az = s.az * Math.PI / 180, el = s.el * Math.PI / 180, sa = Math.sin(az), ca = Math.cos(az), se = Math.sin(el), ce = Math.cos(el);
  const pr = (x, y, z) => [x * ca + z * sa, x * sa * se + y * ce - z * ca * se];
  const pts = [], bx = (a, b, c, d, e, f, r = 0) => { for (const x of [Math.min(a, d) - r, Math.max(a, d) + r]) for (const y of [Math.min(b, e) - r, Math.max(b, e) + r]) for (const z of [Math.min(c, f) - r, Math.max(c, f) + r]) pts.push(pr(x, y, z)); };
  let gy = -1e9;
  for (const o of s.o) {
    if (o[0] === 'P') { const [, , ax, a, b, , ...q] = o; for (let j = 0; j < q.length; j += 2) for (const c of [a, b]) { const p = ax === 2 ? [q[j], q[j + 1], c] : ax === 1 ? [q[j], c, q[j + 1]] : [c, q[j + 1], q[j]]; pts.push(pr(...p)); gy = Math.max(gy, p[1]); } }
    else if (o[0] === 'S') { bx(o[2], o[3], o[4], o[2], o[3], o[4], o[5]); }
    else { bx(...o.slice(2, 8), 0); gy = Math.max(gy, o[3], o[6]); }
  }
  const x0 = Math.min(...pts.map(p => p[0])), x1 = Math.max(...pts.map(p => p[0])), y0 = Math.min(...pts.map(p => p[1])), y1 = Math.max(...pts.map(p => p[1]));
  const M = 26, u = Math.max((x1 - x0) / (W - 2 * M), (y1 - y0) / 380), H = Math.round((y1 - y0) / u + 2 * M), ox = (x0 + x1) / 2 - W / 2 * u, oy = y0 - M * u, f = n => +n.toFixed(1); // u: bir birlikdagi mm
  AX[key] = [H, s.N.map(([n, x, y, z, dx, dy]) => { const [a, b] = pr(x, y, z), tx = (a - ox) / u, ty = (b - oy) / u, c = (q, m) => Math.min(m - 12, Math.max(12, q)); return dx || dy ? [n, f(c(tx + dx, W)), f(c(ty + dy, H)), f(tx), f(ty)] : [n, f(tx), f(ty)]; })];
  jobs.push([key + 'a', [W * K, H * K, u / K, ox, oy, az, el, gy, 0, spp].join(' ') + '\n' + s.o.map(o => [o[0], o[1] === 'water' ? 'blue' : FLATNAME[o[1]] || o[1], ...o.slice(2)].join(' ')).join('\n') + '\n' + s.N.map(n => 'N ' + n.slice(0, 4).join(' ')).join('\n')]);
});
const run = (c, a) => new Promise((ok, no) => execFile(c, a, (e, out) => e ? no(e) : ok(out)));
(async () => {
  const t0 = Date.now(), q = jobs.sort((a, b) => b[1].length * (b[0].endsWith('a') ? 9 : 1) - a[1].length * (a[0].endsWith('a') ? 9 : 1));
  await Promise.all(Array.from({ length: os.cpus().length }, async () => {
    for (let j; (j = q.shift());) { const [n, txt] = j, p = path.join(tmp, n); fs.writeFileSync(p + '.txt', txt); process.stdout.write((await run(bin, [p + '.txt', p + '.bmp'])).replace(tmp + '/', '')); await run('sips', ['-s', 'format', 'avif', '-s', 'formatOptions', '55', p + '.bmp', '--out', path.join(root, 'img', n + '.avif')]); }
  }));
  fs.writeFileSync(axf, "// build/build.js yasaydi: hajmli rasm balandligi va raqamlar o'rni\nconst AXON = " + JSON.stringify(AX) + ';\n');
  fs.rmSync(tmp, { recursive: true }); console.log(Math.round((Date.now() - t0) / 1000) + ' s');
})();
