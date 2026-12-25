// Makes every stage of every stream, age and difficulty, and fails on any broken question.
// Run with: npm test
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
const files = [...fs.readFileSync(path.join(root, 'index.html'), 'utf8').matchAll(/<script src="([^"]+)"/g)].map(m => m[1]).filter(f => f !== 'js/app.js');
const { UNITS, LEVELS, stagesFor, STROKES, SKILLS, TOP, setStep } = new Function(files.map(f => fs.readFileSync(path.join(root, f), 'utf8')).join('\n') + ';return { UNITS, LEVELS, stagesFor, STROKES, SKILLS, TOP, setStep: v => { STEP = v; } }')();
const bad = new Set(); let made = 0, count = 0;
const face = o => JSON.stringify([o.t ?? o.e ?? o.many ?? o.dots, o.n, o.size]), noPicture = x => x?.e && /^[a-z]/i.test(x.e);
function check(at, q) {
  made++;
  if (/undefined|NaN|null,/.test(JSON.stringify(q).replace(/"show":null/g, ''))) bad.add(`${at}: broken value ${JSON.stringify(q)}`);
  if (noPicture(q.show) || q.opts?.some(noPicture)) bad.add(`${at}: word has no picture ${q.key}`);
  if (q.k === 'choice') {
    if (q.opts.filter(o => o.ok).length !== 1 || q.opts.length < 2) bad.add(`${at}: needs one right answer and one wrong`);
    if (new Set(q.opts.map(face)).size !== q.opts.length) bad.add(`${at}: repeated answer ${q.opts.map(face)}`);
  }
  if (q.k === 'build') { const tiles = [...q.tiles]; for (const p of q.parts) { const i = tiles.indexOf(p); if (i < 0) bad.add(`${at}: missing tile ${p}`); tiles.splice(i, 1); } }
  if (q.k === 'trace' && q.glyphs.some(g => !STROKES[g])) bad.add(`${at}: no stroke guide for ${q.key}`);
  if (q.k === 'memory') { const words = q.pairs.flat().map(x => x.t).filter(Boolean); if (q.pairs.length < 2) bad.add(`${at}: too few pairs`); if (new Set(words).size !== words.length) bad.add(`${at}: repeated card ${words}`); }
}
for (const s in UNITS) for (let age = 1; age <= 10; age++) for (const level in LEVELS) {
  const stages = stagesFor(s, age, level), where = `${s}, age ${age}, ${level}`;
  if (stages.length !== TOP) bad.add(`${where}: ${stages.length} stages, expected ${TOP}`);
  if (new Set(stages.map(x => x.title).filter(x => x !== 'Challenge')).size !== TOP - 4) bad.add(`${where}: repeated title`);
  stages.forEach((l, i) => {
    count++; const at = `${where}, stage ${i + 1} (${l.title})`;
    if (l.id !== 'mix' && !SKILLS[s][l.id]) bad.add(`${at}: skill ${l.id} has no name`);
    if (i && l.title.replace(/ \(\d+\)$/, '') === stages[i - 1].title.replace(/ \(\d+\)$/, '')) bad.add(`${at}: same as the stage before`);
    for (const step of [l.step, l.step + 2]) { setStep(step); for (const letters of ['small', 'big']) for (let k = 0; k < 2; k++) { const qs = l.make({ n: 8, letters, tricky: [], trickyFor: () => [] }); if (!qs.length) bad.add(`${at}: no questions`); qs.forEach(q => check(at, q)); } }
  });
}
if (bad.size) { console.error([...bad].slice(0, 40).join('\n'), `\n${bad.size} faults`); process.exit(1); }
console.log(`${count} stages, ${made} questions checked, no faults`);
