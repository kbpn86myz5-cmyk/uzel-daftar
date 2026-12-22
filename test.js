// node test.js
const fs = require('fs'), assert = require('assert');
const src = ['axon.js', 'draw.js', 'data.js', 'umumiy.js', 'quiz.js'].map(f => fs.readFileSync(__dirname + '/' + f, 'utf8')).join('\n');
const { AXON, TOPICS, SECS, questions, pick } = new Function(src + ';return{AXON,TOPICS,SECS,questions,pick}')();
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
    for (const r of v.d) assert(r.length === 4 && /^[MO]$/.test(r[2]), at + ' ' + r[0]);
  }
  for (const x of questions(t)) { q++; assert(x.o.length >= 2 && new Set(x.o).size === x.o.length, t.id + ': ' + x.q); }
}
assert.equal(pick(TOPICS).length, 8);
for (const f of fs.readFileSync(__dirname + '/sw.js', 'utf8').match(/FILES = \[(.*?)\]/)[1].match(/'([^']+)'/g)) assert(fs.existsSync(__dirname + '/' + f.slice(1, -1)), f);
console.log(`OK: ${TOPICS.length} mavzu, ${n} chizma, ${q} savol`);
