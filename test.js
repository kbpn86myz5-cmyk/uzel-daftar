// node test.js
const fs = require('fs'), assert = require('assert');
const src = ['axon.js', 'draw.js', 'data.js', 'umumiy.js', 'yangi.js', 'yangi2.js', 'yangi3.js', 'quiz.js', 'chizma.js', 'atlas1.js', 'atlas2.js', 'atlas3.js', 'atlas4.js', 'atlas.js'].map(f => fs.readFileSync(__dirname + '/' + f, 'utf8')).join('\n');
const { AXON, TOPICS, SECS, questions, pick, ATLAS, ASECS, atlasQ, truss } = new Function(src + ';return{AXON,TOPICS,SECS,questions,pick,ATLAS,ASECS,atlasQ,truss}')();
assert.equal(new Set(TOPICS.map(t => t.id)).size, TOPICS.length);
let n = 0, q = 0;
for (const t of TOPICS) {
  assert(SECS[t.s] && t.q && t.sum && t.uz && t.ru && t.v.length >= 3 && t.z.length === 2, t.id);
  for (const v of t.v) {
    const svg = v.draw(), at = `${t.id} ${v.c}`; n++;
    assert(!/NaN|undefined/.test(svg), at);
    const nums = [...svg.matchAll(/class="num">.*?<text[^>]*>(\d+)</g)].map(m => +m[1]).sort((a, b) => a - b);
    assert.deepEqual(nums, v.L.map((_, i) => i + 1), at + ': raqamlar izohga mos emas');
    const key = t.id + t.v.indexOf(v);
    assert.deepEqual(AXON[key][1].map(x => x[0]).sort((a, b) => a - b), v.L.map((_, i) => i + 1), at + ': hajmli rasm raqamlari');
    for (const s of 'ak') assert(fs.statSync(`${__dirname}/img/${key}${s}.avif`).size > 1500, key + s);
    assert(v.why && v.when && v.src && v.ru && v.d.length, at);
    for (const r of v.d) assert(r.length === 4 && /^[MOH]$/.test(r[2]), at + ' ' + r[0]);
  }
  for (const x of questions(t)) { q++; assert(x.o.length >= 2 && new Set(x.o).size === x.o.length, t.id + ': ' + x.q); }
}
assert.equal(pick(TOPICS).length, 8);
for (const f of fs.readFileSync(__dirname + '/sw.js', 'utf8').match(/FILES = \[(.*?)\]/)[1].match(/'([^']+)'/g)) assert(fs.existsSync(__dirname + '/' + f.slice(1, -1)), f);
// ferma hisobi: 8 m, 4 panel, h = 2 m, har tugunda 1; o'rtadagi kesimdan belbog' kuchi M/h = 4/2 = 2
const N = [[0, 0], [2, 0], [4, 0], [6, 0], [8, 0], [2, -2], [4, -2], [6, -2]], F = truss(N, [[0, 1], [1, 2], [2, 3], [3, 4], [5, 6], [6, 7], [0, 5], [7, 4], [5, 1], [6, 2], [7, 3], [5, 2], [2, 7]], { 1: [0, 1], 2: [0, 1], 3: [0, 1] }, [[0, 'x'], [0, 'y'], [4, 'y']]);
assert(Math.abs(F[4] + 2) < 1e-6 && Math.abs(F[6] + 1.5 * Math.SQRT2) < 1e-6, 'ferma hisobi');
let m = 0;
assert.equal(new Set(ATLAS.map(a => a.id)).size, ATLAS.length);
for (const a of ATLAS) {
  assert(ASECS[a.s] && a.t && a.ru && a.by && a.src && a.i.length >= 5, a.id);
  assert.equal(new Set(a.i.map(x => x[0])).size, a.i.length, a.id + ': takror nom');
  for (const x of a.i) {
    m++; const at = a.id + ' ' + x[0], svg = x[6]();
    assert(x.length === 7 && x.every(Boolean) && /^[MHO]$/.test(x[3]) && !/\.$/.test(x[4]), at);
    assert(!/NaN|undefined|Infinity/.test(svg) && svg.length > 700, at + ': chizma');
    // yozuvlar rasm ichida: gorizontal yozuv chetdan chiqib kesilmasin
    for (const [, st, X, s] of svg.matchAll(/<text class="(?:dt|tx|tw)"(?: style="text-anchor:(\w+)")? x="([-\d.]+)" y="[-\d.]+">([^<]*)</g)) { const w = s.length * 5.1, l = st === 'start' ? +X : st === 'end' ? X - w : X - w / 2; assert(l > -4 && l + w < 346, `${at}: "${s}" ${Math.round(l)}..${Math.round(l + w)}`); }
  }
  for (const x of atlasQ(a, 99)) assert(x.o.length >= 3 && new Set(x.o).size === x.o.length, a.id + ' savol: ' + x.m[0]);
}
console.log(`Atlas: ${ATLAS.length} varaq, ${m} misol`);
console.log(`OK: ${TOPICS.length} mavzu, ${n} chizma, ${q} savol`);
