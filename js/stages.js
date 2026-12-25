// Builds the 50 stages for any stream, age and difficulty from the units in streams/<stream>/units.js.
const TOP = 50, WORLD = 10;
const WORLDS = ['Warm up', 'Getting going', 'Stretch', 'Strong', 'Master'];
// Which units each difficulty draws on, relative to the child's age: [years ahead, first unit, last unit]. `base` is where the push starts.
const LEVELS = {
  medium: { name: 'Medium', about: age => `What age ${age} usually learns`, units: [[-1, 3, 6], [0, 0, 6]], base: 0 },
  intermediate: { name: 'Intermediate', about: age => `Age ${age}, then a year ahead`, units: [[0, 2, 6], [1, 0, 6]], base: 0 },
  expert: { name: 'Expert', about: () => 'One to two years ahead', units: [[1, 0, 6], [2, 0, 6]], base: 1 },
};
// Toddlers get fewer extra choices than older children.
const maxStep = age => age < 3 ? 1 : age < 5 ? 2 : 4;

// A challenge takes one question at a time from the nine stages before it; card games are capped at two, long tasks are left out.
const challenge = set => o => {
  const out = [], pool = shuffle(set.filter(u => !/^(paint|story)/.test(u.id))); let cards = 0;
  for (let i = 0; pool.length && out.length < o.n && i < 60; i++) {
    const u = pool[i % pool.length], q = u.make({ ...o, n: 1, tricky: o.trickyFor?.(u.id) || [] })[0];
    if (q.k === 'memory' && ++cards > 2) continue;
    if (i < 30 && out.some(x => x.key === q.key && x.skill === u.id)) continue;
    out.push({ ...q, skill: u.id });
  }
  return out;
};

const built = {};
// Units come back several times across the 50 stages, each time a step harder, while newer units keep joining in.
function stagesFor(stream, age, level) {
  const id = `${stream}-${age}-${level}`; if (built[id]) return built[id];
  const { units, base } = LEVELS[level], pool = units.flatMap(([ahead, a, b]) => (UNITS[stream][age + ahead] || []).slice(a, b));
  const slots = TOP - TOP / WORLD, turns = Math.ceil(slots / pool.length) + 1;
  const plan = pool.flatMap((u, i) => Array.from({ length: turns }, (_, k) => ({ u, k, at: i * 2 + k * pool.length * .9 + i * k * .01 }))).sort((a, b) => a.at - b.at).slice(0, slots);
  for (let i = 1; i < plan.length - 1; i++) if (plan[i].u === plan[i - 1].u) [plan[i], plan[i + 1]] = [plan[i + 1], plan[i]];
  const seen = {}, out = [];
  for (const { u: [skill, title, make], k } of plan) {
    const n = seen[title] = (seen[title] || 0) + 1;
    out.push({ id: skill, title: n > 1 ? `${title} (${n})` : title, make, step: Math.min(maxStep(age), base + Math.floor(k * .8)) });
    if (out.length % WORLD === WORLD - 1) out.push({ id: 'mix', title: out.length > 45 ? 'Grand challenge' : 'Challenge', make: challenge(out.slice(-9)), step: Math.min(maxStep(age), base + Math.floor(out.length / 15)), big: 1 });
  }
  return built[id] = out;
}
const activityName = key => { const [s, id] = key.split('.'); return SKILLS[s]?.[id] || id; };
