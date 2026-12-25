// Shared by every stream: word pictures, random helpers and the shapes a question can take.
// A question is plain data, so app.js can save and restore a level half way through.
const UNITS = {}, SKILLS = {}; // each stream's units.js adds its own units by age, and skill names
const rnd = n => Math.floor(Math.random() * n);
const between = (a, b) => a + rnd(b - a + 1);
const pick = a => a[rnd(a.length)];
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const PIC = { cat:'🐱', dog:'🐶', sun:'☀️', hat:'🎩', bus:'🚌', pig:'🐷', bed:'🛏️', box:'📦', fox:'🦊', hen:'🐔', bee:'🐝', key:'🔑', car:'🚗', egg:'🥚', ant:'🐜', web:'🕸️', map:'🗺️', bat:'🦇', leg:'🦵', nut:'🥜', van:'🚐', pen:'🖊️', apple:'🍎', ball:'⚽', fish:'🐟', goat:'🐐', jeans:'👖', kite:'🪁', lion:'🦁', moon:'🌙', nose:'👃', octopus:'🐙', rabbit:'🐰', tiger:'🐯', umbrella:'☂️', zebra:'🦓', frog:'🐸', drum:'🥁', tree:'🌳', star:'⭐', spoon:'🥄', balloon:'🎈', house:'🏠', mouse:'🐭', ring:'💍', king:'🤴', cake:'🎂', snake:'🐍', boat:'⛵', coat:'🧥', bread:'🍞', clock:'🕐', sock:'🧦', lock:'🔒', bell:'🔔', shell:'🐚', train:'🚆', rain:'🌧️', bear:'🐻', pear:'🍐', chair:'🪑', ship:'🚢', sheep:'🐑', shoe:'👟', cheese:'🧀', cherry:'🍒', chick:'🐤', tooth:'🦷', thumb:'👍', duck:'🦆', robot:'🤖', cow:'🐮', horse:'🐴', banana:'🍌', carrot:'🥕', flower:'🌻', butterfly:'🦋', elephant:'🐘', guitar:'🎸', dinosaur:'🦕', computer:'💻', rocket:'🚀', book:'📖', milk:'🥛', baby:'👶', hand:'✋', bike:'🚲', plane:'✈️', monkey:'🐵', strawberry:'🍓', grapes:'🍇', pizza:'🍕', helicopter:'🚁', caterpillar:'🐛', crocodile:'🐊', penguin:'🐧', turtle:'🐢', rainbow:'🌈', camera:'📷', knife:'🔪', orange:'🍊', crab:'🦀', flag:'🏁', sled:'🛷', plug:'🔌', clap:'👏', milk:'🥛', gift:'🎁', tent:'⛺', mask:'🎭', lamp:'💡', bone:'🦴', rose:'🌹', whale:'🐋', cube:'🧊', shark:'🦈', bird:'🐦', shirt:'👕', fork:'🍴', corn:'🌽', dolphin:'🐬', giraffe:'🦒', pencil:'✏️', volcano:'🌋', telescope:'🔭', microscope:'🔬', astronaut:'👩‍🚀', trophy:'🏆', bucket:'🪣', magnet:'🧲', hammer:'🔨', spider:'🕷️', lobster:'🦞', hamster:'🐹', parrot:'🦜', envelope:'✉️', calendar:'📅', scorpion:'🦂', avocado:'🥑', pineapple:'🍍', watermelon:'🍉', circle:'🔴', square:'🟦', triangle:'🔺', heart:'❤️', diamond:'🔷' };
const W = s => s.split(' ');
// Take n items, putting ones the child has missed before first, then the rest at random.
function draw(list, n, o, key = x => String(x)) {
  const mixed = shuffle(list);
  const hard = mixed.filter(x => o.tricky.includes(key(x))).slice(0, 2);
  const rest = mixed.filter(x => !hard.includes(x));
  const out = [...hard, ...rest];
  while (out.length < n) out.push(...shuffle(list));
  return shuffle(out.slice(0, n));
}
const others = (list, not, n) => shuffle([...new Set(list)].filter(x => !not.includes(x))).slice(0, n);
// How far a stage pushes its questions, set by app.js just before they are made. Each step adds one wrong answer, card pair or spare letter.
let STEP = 0;
const wrongs = (list, not, n) => others(list, not, n + STEP);
const e = w => ({ e: PIC[w] || w, w: PIC[w] ? w : '' });
const t = x => ({ t: String(x) });
function choice(key, ask, show, right, wrong, more = {}) {
  const opts = shuffle([right, ...wrong].map((o, i) => ({ ...o, ok: i === 0 })));
  return { k: 'choice', key: String(key), ask, show, opts, ...more };
}
function nearby(n, count = 2, step = 1, min = 0) {
  const near = [-3, -2, -1, 1, 2, 3, 4].map(d => n + d * step).filter(x => x >= min);
  return shuffle(near).slice(0, count + STEP);
}
const pickOf = (all, ws) => ws ? all.filter(a => W(ws).includes(a[0])) : all;
const cap = (c, o) => o.letters === 'big' ? c.toUpperCase() : c;
const pointTo = (list, n) => o => draw(list, o.n, o).map(w => choice(w, `Where is the ${w}?`, null, e(w), wrongs(list, [w], n).map(e), { noWords: 1, after: `The ${w}!` }));
const ANIM = 'cat dog pig fox fish frog bee duck cow lion rabbit tiger', FOOD = 'apple banana bread carrot cheese egg pear pizza milk grapes', HOME = 'ball book bed hat shoe key box chair clock spoon', GOES = 'car bus boat train plane bike rocket helicopter';
const tapWords = (list, line) => o => draw(list, o.n, o, x => x[0]).map(([w, x]) => ({ k: 'tap', key: w, show: e(w), text: line(w, x), say: line(w, x) }));
const SUBJECTS = {
  phonics: { name: 'Phonics', what: 'Hear sounds and build words' },
  maths: { name: 'Maths', what: 'Count, add and solve' },
  english: { name: 'English', what: 'Read words and make sentences' },
  writing: { name: 'Writing', what: 'Trace letters and tell stories' },
  matching: { name: 'Matching', what: 'Turn cards and find pairs' },
};
// Written questions with fixed answers. A row is [text shown, right answer, wrong answers...].
const quiz = (ask, rows, more = {}) => o => draw(rows, o.n, o, r => r[0] || r[1]).map(([text, right, ...bad]) => choice(text || right, ask, text ? { t: text } : null, t(right), bad.map(t), { after: right, ...more }));
