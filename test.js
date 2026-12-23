// node test.js
const fs = require('fs'), assert = require('assert');
const src = ['axon.js', 'draw.js', 'data.js', 'umumiy.js', 'yangi.js', 'yangi2.js', 'yangi3.js', 'quiz.js', 'chizma.js', 'atlas1.js', 'atlas2.js', 'atlas3.js', 'atlas4.js', 'atlas5.js', 'atlas6.js', 'atlas7.js', 'atlas8.js', 'atlas9.js', 'nega.js', 'nega2.js', 'nega3.js', 'sabab.js', 'atlas.js', 'qidir.js'].map(f => fs.readFileSync(__dirname + '/' + f, 'utf8')).join('\n');
const { AXON, TOPICS, SECS, questions, pick, ATLAS, ASECS, atlasQ, truss, qidir, NEGA, SABAB } = new Function(src + ';return{AXON,TOPICS,SECS,questions,pick,ATLAS,ASECS,atlasQ,truss,qidir,NEGA,SABAB}')();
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
    assert(x[7] && x.every(Boolean) && /^[MHO]$/.test(x[3]) && !/\.$/.test(x[4]), at);
    assert(!/NaN|undefined|Infinity/.test(svg) && svg.length > 700, at + ': chizma');
    // yozuvlar rasm ichida: gorizontal yozuv chetdan chiqib kesilmasin
    for (const [, st, X, s] of svg.matchAll(/<text class="(?:dt|tx|tw)"(?: style="text-anchor:(\w+)")? x="([-\d.]+)" y="[-\d.]+">([^<]*)</g)) { const w = s.length * 5.1, l = st === 'start' ? +X : st === 'end' ? X - w : X - w / 2; assert(l > -4 && l + w < 346, `${at}: "${s}" ${Math.round(l)}..${Math.round(l + w)}`); }
  }
  for (const x of atlasQ(a, 99)) assert(x.o.length >= 3 && new Set(x.o).size === x.o.length, a.id + ' savol: ' + x.m[0]);
}
// tasnifi bor misollar: har birida tur va kamida ikkita o'lcham sababi
let k = 0;
for (const [id, g] of Object.entries(NEGA)) assert.deepEqual(Object.keys(g).sort(), ATLAS.find(a => a.id === id).i.map(x => x[0]).sort(), id);
for (const a of ATLAS) for (const x of a.i) if (x[7]) { const z = x[7], nom = a.id + ' ' + x[0]; assert(z.tur && !/\.$/.test(z.tur) && z.d.length >= 2, nom); for (const r of z.d) { k++; assert(r.length === 5 && r.every(Boolean) && /^[MHO]$/.test(r[2]) && !/\.$/.test(r[3]), nom + ': ' + r[0]); } }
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
// uy ichi va muhandislik tizimlari (atlas6–8)
const oq = (l, d) => l / 1e3 / (Math.PI * (d / 1e3) ** 2 / 4), db = x => 10 ** (-x / 10);
yaq(5000 * .0015, 7.5, .01, 'laminat'); yaq(3.4 * 20 / .2 / 60, 5.7, .1, 'suv toshishi'); yaq(32 * 230 / 1e3, 7.4, .05, 'plita'); yaq(2 * 20 * 16 * .0175 / 2.5, 4.5, .05, 'kuchlanish'); yaq(2 * 20 * 16 * .0175 / 1.5, 7.5, .05, 'kuchlanish 1,5');
yaq(18 * 150 * 1.2 / .5, 6500, 30, 'lyumen'); yaq(2 * 1.9 * Math.tan(rad(20)), 1.4, .02, 'nur'); yaq(1 / db(15), 32, .5, "g'isht"); yaq(1 / db(25), 316, .5, 'beton'); yaq(2 * Math.atan(.72 / 2.2) * 180 / Math.PI, 36, .5, 'ekran'); yaq(2 * Math.atan(.72 / 2.7) * 180 / Math.PI, 30, .5, 'ekran 2');
yaq(35.6 * 3, 107, .5, 'kirim'); yaq(60 / 3600 / .0196, .85, .01, 'kanal'); yaq(oq(400 / 3.6, 150), 6.3, .05, "so'rg'ich"); yaq(oq(400 / 3.6, 100), 14, .2, "so'rg'ich 100"); yaq(.335 * 107 * 20 * .8, 574, 2, 'rekuperator');
yaq(17.6 / .15, 117, .5, 'halqa'); yaq(6000 * 12e-6 * 20, 1.4, .05, 'styajka'); yaq(5 * 2.6 * .03, .39, .001, 'oyna'); yaq(8.7 * 2.7, 23.5, .05, 'oshxona'); yaq(4000 * Math.tan(rad(10)), 705, 1, "mo'ri");
yaq(oq(.12, 12), 1.06, .01, 'umivalnik'); yaq(oq(.25, 12), 2.2, .02, 'vanna'); yaq(oq(.25, 16), 1.24, .01, 'vanna 16'); yaq(80 * 45 / 25, 144, .1, 'boyler'); yaq(80 * 4.19 * 45 / 3600, 4.2, .05, 'boyler isishi'); yaq(.055 * 9810, 540, 1, 'sifon'); yaq(4 * .2 * 3, 2.4, .001, 'septik');
// nega2.js va nega3.js dagi hisoblar
const T = d => Math.tan(rad(d)), gr = x => x * 180 / Math.PI;
yaq(6 * T(12), 1.28, .01, 'bir nishab'); yaq(1 / Math.cos(rad(35)), 1.22, .005, 'yuza'); yaq(Math.sqrt(2 + T(35) ** 2) / Math.sqrt(1 + T(35) ** 2), 1.3, .01, 'qirra'); yaq(2.3 / T(65), 1.07, .01, 'mansard'); yaq(2.3 / T(35), 3.3, .02, 'mansard 35'); yaq(100 * .1 / 3.6, 2.8, .03, 'nov'); yaq(1 + (1 / 3) ** 2, 1.11, .01, 'gumbaz');
yaq(10 / 8, 1.25, .001, 'belbog'); yaq(15 / 8, 1.9, .03, 'belbog 15'); yaq(1 / Math.sin(rad(60)), 1.15, .01, 'raskos'); yaq(75 * 1.25 - 65, 29, .3, 'chok'); yaq((1e6 + 62500) / 500, 2125, .1, 'radius'); yaq(1 / 8 / .866, .144, .001, "o'tkir"); yaq(gr(Math.acos((Math.sqrt(5) - 1) / 2)), 52, .3, 'halqa');
yaq(50 * 150 ** 3 / 12 / 1e4, 1406, 1, 'taxta'); yaq(150 * 50 ** 3 / 12 / 1e4, 156, .5, 'yotiq taxta'); yaq(2 * 19.9 * 1.1 / (56.6 / .785), .61, .005, 'tokcha'); yaq(3 * (192 / 8) ** 2, 1700, 30, 'quti'); yaq(Math.PI * 25 ** 2, 1963, 1, 'doira'); yaq(Math.sqrt(Math.PI) * 250, 443, .5, 'doira tomoni'); yaq(3300 / 78, 42, .5, 'egiluvchanlik'); yaq(.38 ** 2 * 1500 * .8, 170, 4, "g'isht ustun");
for (const [w, h, c, r] of [[6, 3.3, 1, 1.14], [3, 3.3, .5, .74], [6, 1.65, .5, .52], [2.6, 3.3, .5, .81]]) yaq(c * Math.hypot(w, h) / w, r, .006, "bog'lov " + r);
for (const [t, k] of [[65, 30], [120, 51], [250, 103], [380, 154], [510, 205], [640, 256]]) yaq(t === 65 ? 1 / (.26 * .13) : 1 / (.26 * .075) * (t + 10) / 130, k, .8, "g'isht soni " + t);
yaq(gr(Math.atan(1 / 6)), 9.5, .05, 'dum'); yaq(gr(Math.atan(1 / 8)), 7.1, .05, 'dum 8'); yaq(Math.PI * .81 / 4, .64, .005, 'yoy'); yaq(Math.PI * .7 ** 2 / 2, .77, .005, 'ikki tavaqa'); yaq(Math.PI * 1.4 ** 2 / 4, 1.54, .005, '1400'); yaq(Math.PI * 1.8 / 4, 1.41, .01, 'aylanma');
yaq(17 * .295, 5, .02, 'marsh'); yaq(16 * .295 + 1.05, 5.8, .04, 'maydoncha'); yaq(8 * .295 + 2.1, 4.5, .05, 'ikki marsh'); yaq(Math.PI * 1.42 ** 2 / 4, 1.6, .02, 'aylanma zina'); yaq(222 * 1725 / 1200, 319, .5, 'egri'); yaq(3 / T(25.3), 6.4, .1, 'soya'); yaq(3 / T(72), 1, .03, 'yozgi soya');
yaq(Math.hypot(.7, 1.1), 1.3, .01, 'aravacha'); yaq(Math.hypot(2.1, 1), 2.33, .01, 'karavot'); yaq(100 * Math.sin(Math.atan(.05)), 5, .05, 'pandus'); yaq(3 / .18, 16.7, .05, 'rampa'); yaq(gr(Math.atan(1 / 1.75)), 29.7, .1, 'zina'); yaq(gr(Math.atan(.8)), 38.7, .1, 'ichki zina');
yaq(5 * .25 * 800 ** 4 / (384 * 2700 * 250 * 18 ** 3 / 12), 4, .15, 'polka'); yaq(1200 * 1450 / 1750, 1000, 8, 'ilgak'); yaq(4 * .8 * .8, 2.56, .001, 'balkon'); yaq(2 * 1.2 ** 2 / 2, 1.44, .001, 'balkon 2'); yaq((14 - 2.74) / 2, 5.6, .05, 'stol tennisi'); yaq((36.57 - 23.77) / 2, 6.4, .01, 'tennis'); yaq(20 / .7, 29, .5, "g'isht devor"); yaq(1.92 / .041, 47, .3, 'beton');
// atlas9.js dagi hisoblar
yaq(150 / 200, .75, .001, 'lenta eni'); yaq(.23 * Math.sqrt(4), .46, .001, 'muzlash'); yaq(2.38 * .4 * .58 * 2.4, 1.3, .03, 'ФБС massasi'); yaq(450 / 1.5 ** 2, 200, .1, 'ustun osti'); yaq(400 + 2 * 550, 1500, .1, 'piramida'); yaq(50 * 150 / 100, 75, .1, 'plita bosimi'); yaq(Math.PI * .0225 * 800, 57, .5, 'qoziq uchi'); yaq(Math.PI * .3 * 2.5 * 25, 59, .2, 'qoziq yoni');
yaq(18 * 2.5 / 3, 15, .01, 'grunt'); yaq(4 * Math.PI * .25 * 43.5, 137, .5, "belbog'"); yaq(.38 * .6 * 18, 4.1, .01, 'peremychka'); yaq(8 * 3 / .12 / 1e3, .2, .001, 'plita tayanchi'); yaq(120 / .075 / 1e3, 1.6, .001, "to'sin"); yaq(120 / .19 / 1e3, .63, .002, 'yostiq'); yaq(.07 * 2 * 60, 8, .5, 'PVX'); yaq(600 * 2.25 / 14 / 9.81, 10, .3, 'anker'); yaq(1855 * .57 / 1e3, 1.05, .01, "og'irlik markazi");
yaq(8 * Math.PI * 1, 25.1, .05, 'ustun armaturasi'); yaq(.16 * 14500 + 2.51e-3 * 435e3, 3400, 20, 'ustun'); yaq(435 / 4 / 2.63 * 1.56, 65, .6, 'ulash'); yaq(4 * .57 * .17 * 1050, 407, .5, 'teshilish'); yaq(270 * Math.tan(5 * Math.PI / 180), 24, .5, 'otliv'); yaq(900 + 2 * 50, 1000, .1, 'eshik');
// sabab.js: har variantda tasnif va kamida 2 yangi qator, takrorsiz
let sb = 0;
for (const t of TOPICS) { assert(SABAB[t.id].length === t.v.length, t.id); for (const v of t.v) { const nom = t.id + ' ' + v.c; assert(v.tur && !/\.$/.test(v.tur) && v.x.length >= 2, nom); const nomi = [...v.d, ...v.x].map(r => r[0]); assert(new Set(nomi).size === nomi.length, nom + ' takror'); for (const r of v.x) { sb++; assert(r.length === 5 && r.every(Boolean) && /^[MHO]$/.test(r[2]) && !/\.$/.test(r[3]), nom + ': ' + r[0]); } } }
assert(Object.keys(SABAB).length === TOPICS.length);
const arc = (l, f) => (l * l / 4 + f * f) / 2 / f;
for (const [a, b, e, n] of [[5 * (48 + .38 * 54), 340, 4, 'devor yuki'], [.2 * 216 / .4 ** 4, 1690, 10, 'diafragma'], [140, 10 * 12 + .8 * 25, .1, 'plita'], [.09 * 3500 + 480, 795, .1, 'qoziq'], [(.264 - 6 * Math.PI * .159 ** 2 / 4) / 1.2 * 2500, 300, 5, "bo'shliqli plita"], [6 * Math.PI * .159 ** 2 / 4 / .264, .45, .005, "bo'shliq"], [.105 * 2500, 260, 3, 'kompozit'],
  [10 * 576 / 8 / 2.4, 300, .1, 'ferma'], [720 / 1.6, 450, .1, 'ferma past'], [120 / Math.sin(rad(45)), 170, .5, 'raskos'], [arc(36, 6), 30, .01, 'arka radiusi'], [.23 * 7, 1.61, .001, 'Mt 49'], [.05 / .034, 1.5, .05, 'XPS'], [152 / 3048, .05, .001, 'yer nishabi'], [60 / 4.5, 13, .4, 'muzloq'], [Math.PI * .09 * 1000 / 3, 94, .4, 'grunt ustun'], [.1257 / 2.56, .05, .002, 'CFG'],
  [.15 / .045 + .38 / .7, 3.9, .03, 'devor R'], [3.9 * .7, 2.7, .04, "g'isht"], [.2 / .035, 5.7, .02, 'WDVS'], [1 / (.062 + .938 / 3.5), 3, .05, '2x6'], [38 / 610, .062, .001, 'ustun ulushi'], [.105 / .038, 2.8, .05, '105'], [.105 ** 2 * 5000, 55, .2, 'ustun'], [2.25 * 30, 68, .6, 'shisha'],
  [6 * .91 * 1.82, 9.9, .05, 'tatami'], [.16 * 470, 75, .3, 'CLT'], [gr(Math.atan(170 / 290)), 30.4, .05, 'zina DE'], [gr(Math.atan(196 / 254)), 37.7, .05, 'zina US'], [gr(Math.atan(230 / 150)), 56.9, .05, 'zina JP'], [gr(Math.atan(.5)), 26.6, .05, '1:2'], [2720 / 170, 16, .01, 'soni'], [15 * .29, 4.35, .001, 'marsh'], [Math.hypot(700, 1100), 1304, 1, 'diagonal'],
  [1 / (.26 * .13 * .075), 394, 1, "g'isht soni"], [1 / .405, 2.5, .04, "bog'lovchi"], [4.1 * 1.8 ** 2 / 8, 1.7, .05, 'peremychka'], [5 * 4.1 * 1500 ** 4 / (384 * 206e3 * 1.47e6), .9, .02, 'burchak'], [arc(1200, 150), 1275, .1, 'arka'], [10 * 1.44 / 1.2, 12, .01, 'itarish'],
  [5 * 1.5 * 4000 ** 4 / (384 * 1e4 * 33.33e6), 15, .1, 'stropila'], [1.5 * 16 / 8 / 333e-6 / 1e3, 9, .05, 'kuchlanish'], [1.5 * 64 / 22.4, 4.3, .02, 'tortqi'], [4 * T(35), 2.8, .01, '35°'], [4 * T(15), 1.07, .01, '15°'], [1.5 * 64 / 8 / 1.07, 11, .3, 'tortqi 15'], [1.5 * 81 / 8 / 3.15, 4.8, .03, 'ferma'], [(.16 / Math.cos(rad(30)) + .0835) * 2500, 670, 2, 'zina plitasi'], [2 * 4.5 * 14.2, 128, .3, 'kosour'], [9 * .241, 2.17, .001, 'aylanma'],
  [.354 * 73, 25.8, .05, 'quvur i'], [3000 / 25.8, 116, .4, 'sterjen'], [2 * 225 / 2 / Math.tan(Math.asin(1 / 1.45)), 236, .8, 'halqa'], [1 / Math.sin(rad(15)), 3.9, .04, 'vant'], [3.6 * 2.8 * .4, 4, .05, 'panel'], [gr(Math.atan(1 / 1.5)), 33.7, .05, 'qiyalik'], [gr(Math.atan(1 / .75)), 53.1, .05, 'qiyalik A'], [6 * 36 / 2, 108, .1, 'shpunt'], [.5 * 1.2 * 3 * 24 / 27, 1.6, .01, "sirg'alish"], [6 * 64 / 6, 64, .1, 'tirgak'],
  [1 / .15, 6.7, .04, 'quvur'], [1000 * 400 ** 3 / (48e4 * 100 * 28 ** 3 / 12), .7, .04, 'taxta'], [1.5 ** 3, 3.4, .03, 'taxta 600'], [160 * Math.sqrt(.1), 50, 1, 'suzuvchi'], [60 / 2, 30, .1, 'shift'], [60 / Math.sqrt(1.5), 49, .1, 'osma'], [60 / Math.sqrt(.5), 85, .2, 'osma 50'], [8 / (.17 + .12 / 1.92), 34, .5, 'balkon'], [8 / (.17 + .12 / .2), 10, .5, 'uzgich'], [4.5 * 9 / 4, 10, .2, 'balkon ustuni'],
  [1.12 * 3.3 ** 2 / 8, 1.5, .03, 'vitraj'], [1.5 * 3.3 * 60, 300, 4, 'modul'], [22.5, 23, .6, 'nuqta'], [.25 / 12, .021, .0002, 'nishab'], [(1820 - 1705) / 2, 58, .6, 'quti'], [.6 * 800 * 245 / 1250, 94, .2, 'bolt'], [Math.sqrt(1500 / 14500) * 1e3, 320, 3, 'baza'], [.015 * 800 * .21, 2.5, .03, 'gips'], [2.52 * 2.26, 5.7, .01, "bug'"], [40 / 6, 6.7, .04, 'tish'],
  [400 * 9.81 / 1.275 / 1e3, 3, .1, 'vanna'], [2.9 * 3.5, 10.2, .06, 'yotoq'], [5.6 * 4, 22, .5, 'orol'], [4.6 * 3.4, 15.6, .05, 'majlis'], [2.5 * 15.5 / 2, 19, .5, 'garaj'], [7.5 * Math.sin(rad(45)), 5.3, .01, 'qiya'], [3.54 * 13.6 / 2, 24, .1, 'qiya joy'], [1.1 * 1.4, 1.54, .001, 'lift'], [1.1 * 2.1, 2.31, .001, 'lift 2'], [1.4 * 2.4, 3.36, .001, 'lift 3']]) yaq(a, b, e, n);
console.log(`Mavzular: ${sb} yangi o'lcham sababi`);
// qidiruv: imlo xatosi va kirillcha
const bosh = q => { const r = qidir(q); return [...r.nom, ...r.yaqin].slice(0, 6).map(e => e[2]).join('|'); };
for (const [q, nom] of [['Mourlat', 'Mauerlat'], ['maurlat', 'Mauerlat'], ['мауерлат', 'Mauerlat'], ['МАУЭРЛАТ', 'Mauerlat'], ['mauerlat', 'Mauerlat'], ['stropilo', "Stropila oyog'i"], ['стропила', 'stropila'], ['obreshotka', 'Obreshyotka'], ['абрешетка', 'Obreshyotka'], ['kobylka', 'Kobilka'], ['lejin', 'Lejen'], ['cherepisa', 'cherepitsa'], ['шифер', 'Shifer'], ['ферма', 'erma'], ['перемычка', 'erem'], ['розетка', 'ozetka'], ['rozetka', 'ozetka'], ['плинтус', 'lintus'], ['вай-фай', 'Wi-Fi'], ['wifi', 'Wi-Fi'], ['выключатель', 'klyuchatel'], ['канализация', 'analizatsiya'], ['радиатор', 'adiator'], ['divan', 'ivan']]) assert(bosh(q).includes(nom), q + ' -> ' + bosh(q));
assert(!Object.values(qidir('qwrtzxv')).flat().length);
console.log(`Atlas: ${ATLAS.length} varaq, ${m} misol, ${k} o'lcham sababi`);
console.log(`OK: ${TOPICS.length} mavzu, ${n} chizma, ${q} savol`);
