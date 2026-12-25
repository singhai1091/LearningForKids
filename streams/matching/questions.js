// Matching questions: find-the-same games and card pairs.
const memory = (n, make, ask = 'Find the pairs') => o => [{ k: 'memory', key: 'pairs', ask, pairs: make(Math.min(n + HARD * 2, 10), o) }];
const picWords = W('cat dog sun hat bus pig bed box fox fish frog star moon tree bee key car duck');
const samePic = ws => n => others(ws ? W(ws) : picWords, [], n).map(w => [e(w), e(w)].map(x => ({ ...x, quietWord: 1 })));
const wordPic = n => others(picWords, [], n).map(w => [{ ...e(w), quietWord: 1 }, t(w)]);
const caseLetters = n => others([...'abdefghkmnpqrty'], [], n).map(c => [t(c.toUpperCase()), t(c)]);
const dotNum = max => n => others([1, 2, 3, 4, 5, 6, 7, 8, 9].slice(0, max), [], n).map(x => [{ dots: x }, t(x)]);
const uniqueBy = (n, f) => { const m = new Map(); while (m.size < n) { const [q, r] = f(); if (!m.has(r)) m.set(r, q); } return [...m].map(([r, q]) => [t(q), t(r)]); };
const sumPairs = max => n => uniqueBy(n, () => { const a = between(1, max), b = between(1, max); return [`${a} + ${b}`, a + b]; });
const timesPairs = tables => n => uniqueBy(n, () => { const a = between(2, 10), b = pick(tables); return [`${a} × ${b}`, a * b]; });
const listPairs = l => n => shuffle(l).slice(0, n).map(([a, b]) => [t(a), t(b)]);
const rhymePairs = n => shuffle(RHYMES).slice(0, n).map(g => shuffle(g).slice(0, 2).map(w => e(w)));
const sameSame = (ws, wrong = 1) => o => draw(W(ws), o.n, o).map(w => choice(w, 'Find the same one', { ...e(w), hideWord: 1 }, e(w), wrongs(W(ws), [w], wrong).map(e), { noWords: 1, after: `Two the same: ${w}` }));
const letterPic = n => shuffle(W('apple ball dog egg fish goat hat lion moon nose pig sun tiger van zebra')).slice(0, n).map(w => [{ ...e(w), quietWord: 1 }, t(w[0])]);
const doubles = n => others([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], [], n).map(x => [t(`double ${x}`), t(x * 2)]);
const PAST = [['go','went'],['eat','ate'],['run','ran'],['see','saw'],['buy','bought'],['fly','flew'],['write','wrote'],['sing','sang'],['think','thought'],['catch','caught']];
const EQUAL = [['1/2','4/8'],['1/3','2/6'],['1/4','3/12'],['3/4','6/8'],['2/3','6/9'],['1/5','2/10'],['2/5','4/10']];
const CAPITALS = [['France','Paris'],['Japan','Tokyo'],['India','New Delhi'],['Egypt','Cairo'],['Italy','Rome'],['Kenya','Nairobi'],['Spain','Madrid'],['China','Beijing'],['Peru','Lima'],['Greece','Athens']];

/* ---------- harder pairs ---------- */
const HARD_SYN = [['enormous','gigantic'],['furious','enraged'],['ancient','old'],['fragile','delicate'],['peculiar','strange'],['vanish','disappear'],['generous','giving'],['weary','exhausted'],['courage','bravery'],['swift','rapid'],['silent','noiseless'],['wealthy','rich']];
const HARD_CAPITALS = [['Canada','Ottawa'],['Australia','Canberra'],['Brazil','Brasília'],['Turkey','Ankara'],['Norway','Oslo'],['Thailand','Bangkok'],['Portugal','Lisbon'],['Morocco','Rabat'],['Vietnam','Hanoi'],['Chile','Santiago'],['Poland','Warsaw'],['Iceland','Reykjavík']];
const PERCENT = [['50%','1/2'],['25%','1/4'],['75%','3/4'],['10%','1/10'],['20%','1/5'],['40%','2/5'],['60%','3/5'],['80%','4/5'],['30%','3/10'],['90%','9/10']];
const DECIMAL = [['0.5','1/2'],['0.25','1/4'],['0.75','3/4'],['0.1','1/10'],['0.2','1/5'],['0.4','2/5'],['0.6','3/5'],['0.8','4/5'],['0.3','3/10'],['0.9','9/10']];
const YOUNG = [['dog','puppy'],['cat','kitten'],['cow','calf'],['sheep','lamb'],['horse','foal'],['duck','duckling'],['frog','tadpole'],['goose','gosling'],['swan','cygnet'],['deer','fawn'],['eagle','eaglet'],['kangaroo','joey']];
const squares = n => others([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], [], n).map(x => [t(`${x} × ${x}`), t(x * x)]);
const rootPairs = n => shuffle(ROOTS).slice(0, n).map(([a, b]) => [t(a), t(b)]);
