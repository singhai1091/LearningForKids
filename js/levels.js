// Turns each stream's trail into numbered levels and adds the mixed challenges.
const PER = 8, STAGE_IDS = [1, 2, 3, 4, 5, 6], TOP = PER * STAGE_IDS.length, stageOf = n => Math.ceil(n / PER), startLevel = age => (stageForAge(age) - 1) * PER + 1;
// A challenge takes one question at a time from the seven levels before it; card games are capped at two, long tasks are left out.
const challenge = set => o => {
  const out = []; let cards = 0;
  const pool = shuffle(set.filter(([id]) => !/^(paint|story)/.test(id)));
  for (let i = 0; out.length < o.n && i < 40; i++) { const [id, , make] = pool[i % pool.length]; const q = make({ ...o, n: 1, tricky: o.trickyFor?.(id) || [] })[0]; if (q.k === 'memory' && ++cards > 2) continue; if (out.some(x => x.key === q.key && x.skill === id) && i < 20) continue; out.push({ ...q, skill: id }); }
  return out;
};
const LEVELS = {};
for (const s in TRAILS) LEVELS[s] = TRAILS[s].flatMap((set, i) => [...set.map(([id, title, make]) => ({ id, title, make })), { id: 'mix', title: i === 5 ? 'Grand challenge' : 'Challenge', make: challenge(set), big: 1 }]);
const activityName = key => { const [s, id] = key.split('.'); return SKILLS[s]?.[id] || id; };
