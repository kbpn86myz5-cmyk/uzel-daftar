// node test.js
const fs = require('fs'), assert = require('assert');
const src = ['axon.js', 'draw.js', 'data.js', 'umumiy.js', 'yangi.js', 'yangi2.js', 'yangi3.js', 'quiz.js', 'chizma.js', 'atlas1.js', 'atlas2.js', 'atlas3.js', 'atlas4.js', 'atlas5.js', 'nega.js', 'atlas.js', 'qidir.js'].map(f => fs.readFileSync(__dirname + '/' + f, 'utf8')).join('\n');
const { AXON, TOPICS, SECS, questions, pick, ATLAS, ASECS, atlasQ, truss, qidir, NEGA } = new Function(src + ';return{AXON,TOPICS,SECS,questions,pick,ATLAS,ASECS,atlasQ,truss,qidir,NEGA}')();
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
    assert((x.length === 7 || NEGA[a.id]) && x.every(Boolean) && /^[MHO]$/.test(x[3]) && !/\.$/.test(x[4]), at);
    assert(!/NaN|undefined|Infinity/.test(svg) && svg.length > 700, at + ': chizma');
    // yozuvlar rasm ichida: gorizontal yozuv chetdan chiqib kesilmasin
    for (const [, st, X, s] of svg.matchAll(/<text class="(?:dt|tx|tw)"(?: style="text-anchor:(\w+)")? x="([-\d.]+)" y="[-\d.]+">([^<]*)</g)) { const w = s.length * 5.1, l = st === 'start' ? +X : st === 'end' ? X - w : X - w / 2; assert(l > -4 && l + w < 346, `${at}: "${s}" ${Math.round(l)}..${Math.round(l + w)}`); }
  }
  for (const x of atlasQ(a, 99)) assert(x.o.length >= 3 && new Set(x.o).size === x.o.length, a.id + ' savol: ' + x.m[0]);
}
// tom qismlari: har birida tasnif va kamida ikkita o'lcham sababi
let k = 0;
for (const [id, g] of Object.entries(NEGA)) {
  const a = ATLAS.find(a => a.id === id); assert.deepEqual(Object.keys(g).sort(), a.i.map(x => x[0]).sort(), id);
  for (const [nom, z] of Object.entries(g)) { assert(z.tur && z.d.length >= 2, nom); for (const r of z.d) { k++; assert(r.length === 5 && r.every(Boolean) && /^[MHO]$/.test(r[2]) && !/\.$/.test(r[3]), nom + ': ' + r[0]); } }
}
// nega.js dagi hisoblar qayta tekshiriladi
const rad = d => d * Math.PI / 180, W = (b, h) => b * h * h / 6, sig = (M, w) => M * 1e6 / w, yaq = (a, b, e, s) => assert(Math.abs(a - b) <= e, `${s}: ${a}`);
yaq(4.5 * Math.tan(rad(35)), 3.15, .01, 'konyok'); yaq(4.5 / Math.cos(rad(35)), 5.5, .02, 'uzunlik'); yaq(5.2 / Math.cos(rad(35)), 6.35, .01, 'chiqish bilan');
yaq(1.8 * 4.5 ** 2 / 8 * 1e6 / W(50, 175), 17.9, .06, 'stropila'); yaq(sig(1.8 * 2.75 ** 2 / 8, W(50, 175)), 6.7, .05, 'tirgak bilan'); yaq(19.5 * .66, 12.9, .05, 'ruxsat');
const R = 1.8 * (2.25 + .7); yaq(R, 5.3, .05, 'reaksiya'); yaq(R * 1e3 / (350 * 150), .1, .005, 'mauerlat'); yaq(R * 1e3 / 3750, 1.4, .05, 'brussiz'); yaq(R * 1e3 / 50 / (4.5 * .66), 36, .5, 'tayanch'); yaq(.38 * .5 * 1.5 * 18, 5, .2, 'anker');
yaq(75 * Math.sin(rad(35)), 43, .1, "o'yiq"); yaq(175 / Math.cos(rad(35)), 214, .5, 'uch'); yaq(1.8 * 81 / 8 / 3.15, 5.8, .05, 'tortqi'); yaq((4.5 / 2.7) ** 2, 2.8, .05, 'yon progon');
yaq(3050 / 28.87, 106, .5, 'ustuncha'); yaq(3050 / 21.65, 141, .5, '75'); yaq(2430 / 28.87, 84, .5, 'tirgak'); yaq(2430 / 14.43, 168, .5, 'tirgak 50');
yaq(sig(1.8 * .56 ** 2 / 2, W(50, 100)), 3.4, .05, 'kobilka'); yaq(sig(1.2 * .56, W(50, 100)), 8.1, .05, 'usta'); yaq(sig(1.2 * .9 / 4, W(50, 50)), 13, .05, 'reyka');
yaq(Math.hypot(3.5, 3.5, 2.45), 5.52, .01, 'diagonal'); yaq(5.52 / (3.5 / Math.cos(rad(35))), 1.29, .01, 'nisbat'); yaq(750 / Math.cos(rad(35)), 916, .5, 'narojnik');
yaq(85 * Math.sin(rad(22)), 32, .3, 'cherepitsa'); yaq(75 * Math.sin(rad(30)), 37, .6, '30°'); yaq(Math.sqrt(2 * 9.81 * 32 / 1.25), 22.5, .5, 'shamol'); yaq(250 * Math.sin(rad(12)), 52, .1, 'profnastil'); yaq(150 * Math.sin(rad(12)), 31, .3, 'shifer');
for (const [u, d] of [[300, 6], [200, 12], [120, 15]]) yaq(u * Math.sin(rad(d)), 35, 7, 'bitum ' + u);
yaq(Math.sqrt(4 * 162 / Math.PI) * 10, 144, .5, 'quvur'); yaq(Math.sqrt(4 * 81 / Math.PI) * 10, 102, .5, 'ikki quvur'); yaq(Math.sqrt(4 * 150 / Math.PI) * 10, 140, 2, '100 m²'); yaq(4.5 * Math.sin(rad(35)), 2.6, .03, 'qor'); yaq(Math.atan(Math.tan(rad(35)) / Math.SQRT2) * 180 / Math.PI, 26, .5, 'endova');
// qidiruv: imlo xatosi va kirillcha
const bosh = q => { const r = qidir(q); return [...r.nom, ...r.yaqin].slice(0, 6).map(e => e[2]).join('|'); };
for (const [q, nom] of [['Mourlat', 'Mauerlat'], ['maurlat', 'Mauerlat'], ['мауерлат', 'Mauerlat'], ['МАУЭРЛАТ', 'Mauerlat'], ['mauerlat', 'Mauerlat'], ['stropilo', "Stropila oyog'i"], ['стропила', 'stropila'], ['obreshotka', 'Obreshyotka'], ['абрешетка', 'Obreshyotka'], ['kobylka', 'Kobilka'], ['lejin', 'Lejen'], ['cherepisa', 'cherepitsa'], ['шифер', 'Shifer'], ['ферма', 'erma'], ['перемычка', 'erem'], ['divan', 'ivan']]) assert(bosh(q).includes(nom), q + ' -> ' + bosh(q));
assert(!Object.values(qidir('qwrtzxv')).flat().length);
console.log(`Atlas: ${ATLAS.length} varaq, ${m} misol, tomda ${k} o'lcham sababi`);
console.log(`OK: ${TOPICS.length} mavzu, ${n} chizma, ${q} savol`);
