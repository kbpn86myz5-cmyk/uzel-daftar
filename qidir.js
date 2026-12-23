// Qidiruv: lotincha ham, kirillcha ham, imlo xatosi bilan ham (Mourlat, мауерлат, stropilo)
const KIR = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'j', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'x', ц: 's', ч: 'ch', ш: 'sh', щ: 'sh', ъ: '', ы: 'i', ь: '', э: 'e', ю: 'yu', я: 'ya', ў: "o", қ: 'q', ғ: 'g', ҳ: 'h' };
// Bitta yozuvga keltirish: apostrofsiz, lotincha, qo'sh harfsiz
const tekis = s => s.toLowerCase().replace(/wi-fi|вай[- ]?фай/g, 'wifi').replace(/[‘’ʻʼ`´']/g, '').replace(/[а-яёўқғҳ]/g, c => KIR[c] ?? c).replace(/shch/g, 'sh').replace(/ts/g, 's').replace(/y([oeua])/g, '$1').replace(/w/g, 'v').replace(/y/g, 'i').replace(/([a-z])\1+/g, '$1');
const ozak = w => w.length > 4 ? w.replace(/(ga|da|ni|ning|lar|lari|[aioeu])$/, '') : w;
// a so'zi b so'zining boshiga necha harf farq bilan to'g'ri keladi (chegara: lim)
function farq(a, b, lim) {
  if (b.length < a.length - lim) return 9;
  b = b.slice(0, a.length + lim); let p = [...Array(b.length + 1).keys()], pp;
  for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) { c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) c[j] = Math.min(c[j], pp[j - 2] + 1); } pp = p; p = c; }
  return Math.min(...p.slice(Math.max(0, a.length - lim)));
}
let yozuvlar; // [turi, kalit, nomi, izohi, qiymati, nom matni, qolgan matn]
const indeks = () => yozuvlar ??= [
  ...TOPICS.flatMap(t => [['open', t.id, t.t, t.ru, '', t.t + ' ' + t.ru, t.q + ' ' + t.sum + ' ' + t.uz], ...t.v.map((v, j) => ['var', t.id + ':' + j, v.n, t.t, '', [v.c, v.n, v.ru].join(' '), [...v.L, v.why, v.when, ...v.d.flat(), v.tur, ...v.x.flat()].join(' ')])]),
  ...ATLAS.flatMap(a => [['sheet', a.id, a.t, 'Atlas', '', a.t + ' ' + a.ru, a.by + ' ' + a.src], ...a.i.map((x, j) => ['sheet', a.id + ':' + j, x[0], 'Atlas: ' + a.t, x[2], x[0] + ' ' + x[1], [x[2], x[4], x[7] ? x[7].tur + ' ' + x[7].d.flat().join(' ') : ''].join(' ')])]),
].map(e => [...e, tekis(e[5]), tekis(e[6])]);
// Natija: { nom: nomida bor, izoh: matnida bor, yaqin: imlosi o'xshash }
function qidir(q) {
  const w = tekis(q).split(/[^a-z0-9]+/).filter(Boolean).map(ozak), r = { nom: [], izoh: [], yaqin: [] };
  if (!w.length) return r;
  for (const e of indeks()) { const nom = w.every(x => e[7].includes(x)); if (nom) r.nom.push(e); else if (w.every(x => (e[7] + ' ' + e[8]).includes(x))) r.izoh.push(e); }
  if (r.nom.length) return r;
  const yaqin = [];
  for (const e of indeks()) { let s = 0; const so = e[7].split(/[^a-z0-9]+/); for (const x of w) { const lim = x.length > 5 ? 2 : x.length > 3 ? 1 : 0, d = Math.min(...so.map(y => farq(x, y, lim))); s = d <= lim && s < 9 ? s + d : 9; } if (s < 9) yaqin.push([s, e]); }
  r.yaqin = yaqin.sort((a, b) => a[0] - b[0]).filter(([s]) => s <= yaqin[0][0] + 1).map(x => x[1]).filter(e => !r.izoh.includes(e)); // eng yaqinlari
  return r;
}
