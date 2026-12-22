const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const label = (t, v) => t.v.filter(x => x.c === v.c).length > 1 ? `${v.c}: ${v.n}` : v.c;
// Bir mavzuning hamma savollari. Birinchi javob doim to'g'ri, ekranda aralashtiriladi
function questions(t) {
  const out = t.z.map(([q, ...o]) => ({ t, kind: 'Nega?', q, o }));
  for (const v of t.v) {
    out.push({ t, v, kind: t.g ? 'Qaysi tur?' : 'Qaysi davlat?', q: t.g ? 'Bu konstruksiya qaysi turga kiradi?' : "Bu yechim qaysi davlatga xos?", o: [label(t, v), ...t.v.filter(x => x !== v).map(x => label(t, x))] });
    if (v.L.length > 2) v.L.forEach((name, i) => out.push({ t, v, hot: i + 1, kind: t.g ? 'Qismni toping' : 'Qatlamni toping', q: `${i + 1} raqami nimani ko'rsatyapti?`, o: [name, ...shuffle(v.L.filter(x => x !== name)).slice(0, 3)] }));
    const [what, val, , why] = v.d[0];
    const other = shuffle(t.v.filter(x => x !== v).flatMap(x => x.d.map(r => r[3]))).slice(0, 2);
    out.push({ t, v, kind: 'Nega bunday?', q: `${v.c}. ${what}: ${val}. Sababi nima?`, o: [why, ...other] });
  }
  return out;
}
// 8 savol: avval "nega" savollari, qolgani aralash
const pick = (ts, n = 8) => { const all = ts.flatMap(questions), why = shuffle(all.filter(x => x.kind === 'Nega?')).slice(0, 2); return shuffle([...why, ...shuffle(all.filter(x => !why.includes(x))).slice(0, n - why.length)]); };
