// Atlas bo'limlari, belgi izohi va savollari. Varaqlar: atlas1.js ... atlas4.js, chizish vositasi: chizma.js
const ASECS = { t: 'Konstruksiya turlari', x: "Xona, mebel va odam", r: 'Reja va harakat', m: 'Uy ichi va muhandislik tizimlari', f: 'Raqamlar: yuk va issiqlik' };
const TURI = { M: "Me'yor yoki standart", H: 'Hisoblangan', O: 'Odatiy yechim' };
// Savol: chizmaga qarab nomini yoki (num varaqda) qiymatini topish
const atlasQ = (a, n = 8) => shuffle(a.i).slice(0, n).map(m => {
  const j = a.i.indexOf(m), rest = shuffle(a.i.filter((y, k) => Math.abs(k - j) > (a.num ? 1 : 0)));
  return { a, m, kind: a.t, q: a.num ? `${m[0]}: ${{ xona: "eng kam o'lchami", yuk: 'foydali yuki', issiq: 'λ qiymati' }[a.id]} qancha?` : 'Bu qaysi biri?', o: a.num ? [...new Set([m[2], ...rest.map(y => y[2])])].slice(0, 4) : [m[0], ...rest.slice(0, 3).map(y => y[0])] };
});
