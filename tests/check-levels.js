// Makes every level many times over, in standard and hard mode, and fails on any broken question.
// Run with: npm test
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
const files = [...fs.readFileSync(path.join(root, 'index.html'), 'utf8').matchAll(/<script src="([^"]+)"/g)].map(m => m[1]).filter(f => f !== 'js/app.js');
const { LEVELS, STROKES, SKILLS, TOP, setHard } = new Function(files.map(f => fs.readFileSync(path.join(root, f), 'utf8')).join('\n') + ';return { LEVELS, STROKES, SKILLS, TOP, setHard: v => { HARD = v; } }')();
const bad = new Set(); let made = 0;
const face = o => JSON.stringify([o.t ?? o.e ?? o.many ?? o.dots, o.n, o.size]);
function check(at, q) {
  made++;
  if (/undefined|NaN|null,/.test(JSON.stringify(q).replace(/"show":null/g, ''))) bad.add(`${at}: broken value ${JSON.stringify(q)}`);
  if (q.k === 'choice') {
    if (q.opts.filter(o => o.ok).length !== 1 || q.opts.length < 2) bad.add(`${at}: needs one right answer and one wrong`);
    if (new Set(q.opts.map(face)).size !== q.opts.length) bad.add(`${at}: repeated answer ${q.opts.map(face)}`);
    if (q.opts.some(o => o.e && /^[a-z]/i.test(o.e)) || (q.show?.e && /^[a-z]/i.test(q.show.e))) bad.add(`${at}: word has no picture ${q.key}`);
  }
  if (q.k === 'build') { const tiles = [...q.tiles]; for (const p of q.parts) { const i = tiles.indexOf(p); if (i < 0) bad.add(`${at}: missing tile ${p}`); tiles.splice(i, 1); } if (q.show?.e && /^[a-z]/i.test(q.show.e)) bad.add(`${at}: word has no picture ${q.key}`); }
  if (q.k === 'type' && q.show.e && /^[a-z]/i.test(q.show.e)) bad.add(`${at}: word has no picture ${q.key}`);
  if (q.k === 'trace' && q.glyphs.some(g => !STROKES[g])) bad.add(`${at}: no stroke guide for ${q.key}`);
  if (q.k === 'memory') { const words = q.pairs.flat().map(x => x.t).filter(Boolean); if (new Set(words).size !== words.length) bad.add(`${at}: repeated card ${words}`); }
}
for (const s in LEVELS) {
  if (LEVELS[s].length !== TOP) bad.add(`${s}: ${LEVELS[s].length} levels, expected ${TOP}`);
  LEVELS[s].forEach((l, i) => {
    const at = `${s} ${i + 1} (${l.title})`;
    if (l.id !== 'mix' && !SKILLS[s][l.id]) bad.add(`${at}: skill ${l.id} has no name`);
    for (const hard of [0, 1]) { setHard(hard); for (let k = 0; k < 40; k++) for (const letters of ['small', 'big']) { const qs = l.make({ n: hard ? 12 : 8, letters, tricky: [], trickyFor: () => [] }); if (!qs.length) bad.add(`${at}: no questions`); qs.forEach(q => check(at, q)); } }
  });
}
if (bad.size) { console.error([...bad].slice(0, 40).join('\n')); process.exit(1); }
console.log(`${Object.keys(LEVELS).length * TOP} levels, ${made} questions checked, no faults`);
