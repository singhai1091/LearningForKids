{
const app = document.getElementById('app'), live = document.getElementById('live');
const $ = (s, r = app) => r.querySelector(s), $$ = (s, r = app) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const SUBS = Object.keys(SUBJECTS), REDUCED = matchMedia('(prefers-reduced-motion:reduce)').matches;
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/* ---------- pictures ---------- */
const PETS = { fox: ['#f07b2c', '#fff'], bear: ['#9a6238', '#e6c49a'], panda: ['#fff', '#fff'], frog: ['#5bb847', '#d5f0b5'], rabbit: ['#e9dfe6', '#fff'], cat: ['#6f7ea8', '#e8ecf8'] };
function pet(kind, cls = 'av') {
  const [c, m] = PETS[kind] || PETS.fox, dark = kind === 'panda' ? '#2a2f45' : c;
  const ears = { fox: `<path d="M18 46L16 8L46 26ZM82 46L84 8L54 26Z" fill="${c}"/><path d="M23 32L22 18L35 26ZM77 32L78 18L65 26Z" fill="#fff"/>`, cat: `<path d="M18 46L18 10L46 26ZM82 46L82 10L54 26Z" fill="${c}"/><path d="M24 32L24 20L35 27ZM76 32L76 20L65 27Z" fill="#f3a9b8"/>`, rabbit: `<ellipse cx="34" cy="20" rx="10" ry="25" fill="${c}"/><ellipse cx="66" cy="20" rx="10" ry="25" fill="${c}"/><ellipse cx="34" cy="20" rx="4" ry="16" fill="#f3a9b8"/><ellipse cx="66" cy="20" rx="4" ry="16" fill="#f3a9b8"/>`, frog: `<circle cx="28" cy="28" r="15" fill="${c}"/><circle cx="72" cy="28" r="15" fill="${c}"/>` }[kind] || `<circle cx="22" cy="28" r="14" fill="${dark}"/><circle cx="78" cy="28" r="14" fill="${dark}"/>`;
  const ey = kind === 'frog' ? 28 : 52, ex = kind === 'frog' ? 22 : 17;
  return `<svg class="${cls}" viewBox="0 -6 100 106" aria-hidden="true">${ears}<ellipse cx="50" cy="58" rx="39" ry="36" fill="${c}"/>${kind === 'panda' ? '<ellipse cx="33" cy="53" rx="11" ry="13" fill="#2a2f45"/><ellipse cx="67" cy="53" rx="11" ry="13" fill="#2a2f45"/>' : ''}<ellipse cx="50" cy="73" rx="${kind === 'frog' ? 28 : 20}" ry="15" fill="${m}"/><circle cx="${50 - ex}" cy="${ey}" r="6.5" fill="${kind === 'panda' ? '#fff' : '#17213f'}"/><circle cx="${50 + ex}" cy="${ey}" r="6.5" fill="${kind === 'panda' ? '#fff' : '#17213f'}"/><circle cx="${52 - ex}" cy="${ey - 2}" r="2.2" fill="${kind === 'panda' ? '#17213f' : '#fff'}"/><circle cx="${52 + ex}" cy="${ey - 2}" r="2.2" fill="${kind === 'panda' ? '#17213f' : '#fff'}"/>${kind === 'frog' ? '' : '<ellipse cx="50" cy="66" rx="5.5" ry="4" fill="#17213f"/>'}<path d="M41 75Q50 84 59 75" fill="none" stroke="#17213f" stroke-width="3" stroke-linecap="round"/></svg>`;
}
const T = (x, y, s, f, str) => `<text x="${x}" y="${y}" font-family="Baloo 2,sans-serif" font-weight="800" font-size="${s}" fill="${f}" text-anchor="middle">${str}</text>`;
const ART = {
  phonics: `<ellipse cx="80" cy="140" rx="62" ry="9" fill="#0003"/><path d="M30 62V122C30 144 130 144 130 122V62Z" fill="#e2483a"/><path d="M96 62V139C116 137 130 131 130 122V62Z" fill="#b32c22"/><path d="M30 74L50 128L70 82L90 134L110 82L130 118" fill="none" stroke="#ffd98a" stroke-width="5" stroke-linejoin="round"/><path d="M30 116C30 140 130 140 130 116V126C130 146 30 146 30 126Z" fill="#ffc62e"/><ellipse cx="80" cy="60" rx="52" ry="19" fill="#ffc62e"/><ellipse cx="80" cy="57" rx="44" ry="14" fill="#fff6dd"/><path d="M58 52L20 10M102 52L140 10" stroke="#8a4b21" stroke-width="7" stroke-linecap="round"/><circle cx="60" cy="54" r="8" fill="#fff"/><circle cx="100" cy="54" r="8" fill="#fff"/>`,
  maths: `<ellipse cx="80" cy="140" rx="66" ry="9" fill="#0003"/><rect x="16" y="80" width="62" height="60" rx="10" fill="#2f66e8"/><path d="M62 80H68A10 10 0 0 1 78 90V130A10 10 0 0 1 68 140H62Z" fill="#1b459f"/><rect x="82" y="80" width="62" height="60" rx="10" fill="#e2483a"/><path d="M128 80H134A10 10 0 0 1 144 90V130A10 10 0 0 1 134 140H128Z" fill="#ad2b20"/><rect x="49" y="18" width="62" height="60" rx="10" fill="#ffc62e"/><path d="M95 18H101A10 10 0 0 1 111 28V68A10 10 0 0 1 101 78H95Z" fill="#d99a00"/>${T(39, 126, 46, '#fff', 1)}${T(105, 126, 46, '#fff', 2)}${T(72, 64, 46, '#17213f', 3)}`,
  english: `<ellipse cx="80" cy="140" rx="68" ry="9" fill="#0003"/><path d="M8 44C40 30 66 36 80 50C94 36 120 30 152 44V134C120 122 96 126 80 138C64 126 40 122 8 134Z" fill="#7a3fb5"/><path d="M16 34C42 24 66 30 80 44V128C64 116 42 114 16 122Z" fill="#fff"/><path d="M144 34C118 24 94 30 80 44V128C96 116 118 114 144 122Z" fill="#e6ebf7"/>${T(47, 88, 46, '#e2483a', 'A')}<path d="M94 58C106 52 120 51 132 54M94 76C106 70 120 69 132 72M94 94C106 88 120 87 132 90" fill="none" stroke="#6b7aa8" stroke-width="6" stroke-linecap="round"/>`,
  writing: `<ellipse cx="80" cy="140" rx="60" ry="9" fill="#0003"/><path d="M14 134C44 112 60 146 92 130" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/><g transform="rotate(38 80 74)"><rect x="60" y="-8" width="40" height="22" rx="9" fill="#f58ba3"/><rect x="60" y="8" width="40" height="13" fill="#c3ccdf"/><rect x="60" y="20" width="40" height="86" fill="#16b5a5"/><rect x="86" y="20" width="14" height="86" fill="#0c837a"/><rect x="60" y="20" width="10" height="86" fill="#6fdccf"/><path d="M60 106H100L80 146Z" fill="#ffdca8"/><path d="M73 132H87L80 146Z" fill="#17213f"/></g>`,
  matching: `<ellipse cx="80" cy="140" rx="60" ry="9" fill="#0003"/><g transform="rotate(-11 54 82)"><rect x="20" y="28" width="68" height="100" rx="13" fill="#fff"/><rect x="28" y="36" width="52" height="84" rx="8" fill="#ffe0ef"/><path d="M54 98C14 72 36 46 54 64C72 46 94 72 54 98Z" fill="#d83a90"/></g><g transform="rotate(10 108 84)"><rect x="74" y="30" width="68" height="100" rx="13" fill="#fff"/><rect x="82" y="38" width="52" height="84" rx="8" fill="#ffe0ef"/><path d="M108 100C68 74 90 48 108 66C126 48 148 74 108 100Z" fill="#d83a90"/></g>` };
const art = s => `<svg class="art" viewBox="0 0 160 150" aria-hidden="true">${ART[s]}</svg>`;
const star = on => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.8l3.1 6.5 7.1.9-5.2 5 1.3 7.1L12 17.8l-6.3 3.5L7 14.2 1.8 9.2l7.1-.9z" fill="${on ? '#ffc62e' : '#ffffff70'}" stroke="#17213f" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
const starRow = (n, cls = 'stars') => `<span class="${cls}" role="img" aria-label="${n} of 3 stars">${[1, 2, 3].map(i => star(i <= n)).join('')}</span>`;
const ic = d => `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const BACK = ic('M15 4L7 12L15 20'), LOCK = ic('M6 11H18V20H6ZM8.5 11V8a3.5 3.5 0 0 1 7 0V11'), EAR = ic('M4 9V15H8L13 19V5L8 9ZM17 9Q19 12 17 15M20 6Q24 12 20 18');
const CROWN = `<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M3 19L1.5 7L8 11.5L12 4L16 11.5L22.5 7L21 19Z" fill="#ffc62e" stroke="#17213f" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
const tree = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="2" rx="34" ry="7" fill="#0002"/><rect x="-6" y="-34" width="12" height="36" rx="4" fill="#8a5a34"/><circle cx="0" cy="-62" r="36" fill="var(--h4)"/><circle cx="-10" cy="-70" r="24" fill="var(--h3)"/><circle cx="-16" cy="-78" r="10" fill="var(--h2)"/></g>`;
const LAND = `<svg class="land" viewBox="0 0 1200 760" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="1050" cy="190" r="92" fill="var(--sun)" opacity=".25"/><circle cx="1050" cy="190" r="62" fill="var(--sun)"/><g fill="var(--cloud)"><path d="M150 190a30 30 0 0 1 54-20a40 40 0 0 1 74 8a24 24 0 0 1 8 46H162a20 20 0 0 1-12-34Z"/><path d="M740 226a20 20 0 0 1 36-12a28 28 0 0 1 50 6a17 17 0 0 1 4 32H748a14 14 0 0 1-8-26Z"/></g><path d="M0 330C130 210 260 260 380 320C520 200 660 210 800 320C940 230 1080 230 1200 310V760H0Z" fill="var(--h1)"/><path d="M0 420C200 320 380 380 560 420C780 330 980 350 1200 420V760H0Z" fill="var(--h2)"/>${tree(420, 402, .7)}${tree(610, 412, .8)}${tree(1010, 388, .75)}${tree(470, 408, .55)}<path d="M0 520C260 430 460 520 660 520C880 520 1000 450 1200 510V760H0Z" fill="var(--h3)"/><path d="M0 690C300 620 500 700 760 690C960 680 1060 650 1200 680V760H0Z" fill="var(--h4)"/>${[[120, 640], [300, 560], [520, 640], [740, 580], [960, 660], [1100, 560], [430, 700], [860, 720]].map(([x, y], i) => `<g transform="translate(${x} ${y})" fill="${['#fff', '#ffc62e', '#ff9ac0'][i % 3]}"><circle cx="0" cy="-6" r="5"/><circle cx="6" cy="0" r="5"/><circle cx="0" cy="6" r="5"/><circle cx="-6" cy="0" r="5"/><circle r="4" fill="#e2483a"/></g>`).join('')}</svg>`;

/* ---------- saved children ----------
   One record per child, kept in this browser and, when signed in, in the viewer's own private store. Newest copy wins. */
const LS = 'learning-path-v1';
let kids = [], active = null, gone = [];
const makeKid = (name, age, level, animal) => ({ id: 'c' + Date.now().toString(36) + rnd(1e6).toString(36), u: Date.now(), v: 3, name, age, level, pet: animal, stage: {}, plays: {}, on: [...SUBS], open: false, goal: age < 3 ? 1 : 3, len: age < 3 ? 4 : age < 5 ? 5 : 8, voice: true, letters: 'small', skills: {}, days: {}, missed: {}, stories: [] });
// Each age and difficulty keeps its own place: at = the next stage, won = stars and crowns = hard-mode wins, all by stream.
const playOf = k => { const p = (k.plays ||= {})[`${k.age}-${k.level}`] ||= {}; p.at ||= {}; p.won ||= {}; p.crowns ||= {}; for (const s of SUBS) p.at[s] ||= 1; return p; };
// Children saved before the 50 stages had one trail of levels, eight to each two years of age. Their place moves to the same point
// in the new stages, and stars move to the first stage that practises the same skill. The old fields stay in the record.
const OLD_SKILLS = {
  phonics: 'animals animals findanimal noises findnoise findanimal findanimal mix first first first cases cases starts rhyme mix build3 build3 middle build4 build4 rhyme build4 mix teams teams magic bossy long build5 build6 mix spelling build8 syllables parts ends spelling hardends mix chunks joined samesound roots clues tough build8 mix'.split(' '),
  maths: 'countme countme biglittle shapes findshape lots countme mix howmany howmany morefewer findshape picpattern howmany onemore mix sums10 sums10 frames bonds sums100 sums100 steps2 mix sums100 sums100 place missing groups times steps2 mix times times times sums1000 fractions equalfrac problems mix order decimals negatives percents area findx twostep mix'.split(' '),
  english: 'firstwords firstwords firstwords point point firstwords point mix listen colours feelings listen whichone riddles listen mix readword yesno sent3 sent3 plurals plurals readsent mix readsent opposites doing describing stops tense sent5 mix passages passages grammar homophones synonyms joining sent7 mix deep rich idioms wordclass trickygram sent10 deep mix'.split(' '),
  writing: 'paint lines1 paint lines1 paint lines1 lines1 mix lines2 letters1 letters1 letters1 nums1 nums1 letters1 mix letters2 letters2 nums2 words1 words2 type1 type1 mix words3 type1 type1 correct story1 type2 story1 mix type2 fix correct story2 typeclue story2 story2 mix fix typeclue storyopinion type3 storydescribe storyopinion story2 mix'.split(' '),
  matching: 'same same pairs2 same pairs2 same pairs4 mix pairs4 casepairs dots pairs4 casepairs same pairs4 mix wordpairs letterpic dots sumpairs wordpairs rhymepairs pairs6 mix opps doubles sumpairs rhymepairs timespairs past opps mix syns timespairs equalpairs young timespairs capitals syns mix syns percentpairs rootpairs decimalpairs squares timespairs capitals mix'.split(' '),
};
function upgrade(k) {
  if (k.v === 3) return k;
  k.v = 3; k.level = k.hard ? 'expert' : 'medium'; k.stage ||= {}; k.age ||= 5; const p = playOf(k), first = Math.floor((k.age - 1) / 2) * 8;
  for (const s of SUBS) {
    const lv = k.lv?.[s] || ((k.stage[s] || Math.ceil(k.age / 2)) - 1) * 8 + 1;
    p.at[s] = Math.min(46, Math.max(1, 1 + Math.floor((lv - 1 - first) / 8 * TOP)));
    const list = stagesFor(s, k.age, k.level);
    const carry = (skill, stars) => { const i = list.findIndex((x, i) => x.id === skill && !p.won[s]?.[i + 1]); if (i >= 0) { (p.won[s] ||= {})[i + 1] = stars; if (i + 1 >= p.at[s] && stars > 1) p.at[s] = Math.min(TOP, i + 2); } };
    if (k.won) for (const [n, stars] of Object.entries(k.won[s] || {})) carry(OLD_SKILLS[s]?.[n - 1], stars);
    else for (const [key, v] of Object.entries(k.skills || {})) if (key.startsWith(s + '.') && v.best) carry(key.split('.')[1], v.best);
  }
  return k;
}
const kid = () => kids.find(k => k.id === active);
function keepLocal() { try { localStorage.setItem(LS, JSON.stringify({ kids, active, gone })); } catch {} }
try { const s = JSON.parse(localStorage.getItem(LS) || '{}'); kids = (s.kids || []).map(upgrade); active = s.active || null; gone = s.gone || []; } catch {}
if (!kid()) active = kids[0]?.id || null;

let col = null, cloud = 'wait', timer = 0, busy = false; const dirty = new Set();
function save(k = kid()) { if (!k) return; k.u = Date.now(); dirty.add(k.id); keepLocal(); clearTimeout(timer); timer = setTimeout(push, 1200); }
async function push() {
  if (!col || busy) return; busy = true;
  try {
    for (const id of [...dirty]) { const k = kids.find(x => x.id === id); dirty.delete(id); if (!k) continue; try { const { synced, ...doc } = JSON.parse(JSON.stringify(k)); await col.doc(id).set(doc); k.synced = 1; cloud = 'on'; } catch { dirty.add(id); cloud = 'off'; break; } }
    for (const id of [...gone]) { try { await col.doc(id).delete(); gone = gone.filter(x => x !== id); } catch { break; } }
  } finally { busy = false; keepLocal(); }
}
addEventListener('visibilitychange', () => { if (document.hidden) push(); });
async function connect() {
  try {
    const [db, user] = await Promise.all([window.claude?.use('db'), window.claude?.use('user')]);
    const id = db && user && await user.id(); if (!id) { cloud = 'off'; return; }
    col = db.collection('data/users/' + id);
    col.onSnapshot(snap => {
      if (snap.metadata?.fromCache) return; cloud = 'on';
      const seen = new Set(); let changed = false;
      for (const d of snap.docs) { const k = JSON.parse(JSON.stringify(d.data())); if (!k.stage || !k.id || gone.includes(k.id)) continue; upgrade(k); seen.add(k.id); const i = kids.findIndex(x => x.id === k.id); k.synced = 1; if (i < 0) { kids.push(k); changed = true; } else if (k.u > kids[i].u) { kids[i] = k; changed = true; } else if (k.u < kids[i].u) dirty.add(k.id); else kids[i].synced = 1; }
      const before = kids.length; kids = kids.filter(k => seen.has(k.id) || !k.synced); changed ||= kids.length !== before;
      kids.forEach(k => { if (!seen.has(k.id)) dirty.add(k.id); });
      if (!kid()) active = kids[0]?.id || null;
      keepLocal(); if (dirty.size || gone.length) push();
      if (changed && ['home', 'setup', 'choose'].includes(V.v) && !document.activeElement?.matches('input')) { if (V.v === 'setup' && !V.add && kids.length) V = { v: 'choose' }; render(); }
    }, () => { cloud = 'off'; });
  } catch { cloud = 'off'; }
}

/* ---------- voice and chimes ---------- */
let voice = null, sayId = 0;
function say(text, force) {
  const k = kid(); if (!text || (!force && k && !k.voice)) return;
  const id = ++sayId; try { window.speechSynthesis?.cancel(); } catch {}
  const device = () => { if (id !== sayId || !window.speechSynthesis) return; const u = new SpeechSynthesisUtterance(text); u.rate = .85; u.lang = 'en-GB'; speechSynthesis.speak(u); };
  if (voice) voice.speak(text, { rate: .85, language: 'en' }).catch(e => { if (e?.code === 'not_granted') voice = null; if (e?.code !== 'viewer_stopped') device(); }); else device();
}
const hush = () => { sayId++; try { voice?.stop(); window.speechSynthesis?.cancel(); } catch {} };
let ac = null;
function chime(notes) { if (kid() && !kid().voice) return; try { ac ||= new (window.AudioContext || webkitAudioContext)(); ac.resume(); notes.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + i * .1; o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.14, s); g.gain.exponentialRampToValueAtTime(.001, s + .28); o.connect(g).connect(ac.destination); o.start(s); o.stop(s + .3); }); } catch {} }
const GOOD = [523, 659, 784], OOPS = [262, 233];

/* ---------- views ---------- */
let V = { v: kids.length ? 'choose' : 'setup' }, R = null;
const go = v => { hush(); V = v; if (v.v !== 'play') R = null; render(); scrollTo(0, 0); };
const act = (el, fn) => el && el.addEventListener('click', fn);
const won = (s, n, k = kid()) => playOf(k).won[s]?.[n] || 0, isOpen = (s, n, k = kid()) => k.open || n <= playOf(k).at[s] || won(s, n, k) > 0;
const stages = (s, k = kid()) => stagesFor(s, k.age, k.level), choiceName = k => `Age ${k.age} · ${LEVELS[k.level].name}`;
const todayRounds = k => k.days[dayKey()]?.r || 0;
function nextStop(k) { const today = k.days[dayKey()]?.s || {}; return [...k.on].sort((a, b) => (today[a] || 0) - (today[b] || 0) || SUBS.indexOf(a) - SUBS.indexOf(b))[0]; }
function render() {
  roadRO.disconnect();
  ({ home, setup, choose, subject, play, gate, adult })[V.v]();
}

function home() {
  const k = kid(); if (!k) { V = { v: 'setup' }; return setup(); }
  const next = nextStop(k), done = todayRounds(k);
  app.innerHTML = `<main class="home">${LAND}<div class="bar"><button class="pill who" id="who" aria-label="Change child">${pet(k.pet)}<span>${esc(k.name)}</span></button><button class="pill" id="pick" aria-label="Change age and difficulty">${choiceName(k)}</button><span class="sp"></span><button class="pill" id="adult">Grown-ups</button></div>
  <div class="hello"><h1>Where shall we go, ${esc(k.name)}?</h1><p class="today" aria-label="${done} of ${k.goal} games done today">${Array.from({ length: k.goal }, (_, i) => star(i < done)).join('')}<span>&nbsp;${done >= k.goal ? 'Today’s goal is done!' : `${done} of ${k.goal} games today`}</span></p></div>
  <div class="map"><svg class="road" aria-hidden="true"></svg>${k.on.map(s => `<button class="stop" data-s="${s}">${art(s)}${s === next ? pet(k.pet, 'me') : ''}<b>${SUBJECTS[s].name}</b><em>Stage ${playOf(k).at[s]} of ${TOP}</em></button>`).join('')}</div></main>`;
  $$('.stop').forEach(b => act(b, () => { say(SUBJECTS[b.dataset.s].name); const s = b.dataset.s; V = { v: 'subject', s }; render(); scrollTo(0, 0); }));
  act($('#who'), () => go({ v: 'choose' })); act($('#adult'), () => go({ v: 'gate' })); act($('#pick'), () => go({ v: 'choose' }));
  roadRO.observe($('.map'));
}
const roadRO = new ResizeObserver(() => {
  const m = $('.map'); if (!m) return; const w = m.clientWidth, h = m.clientHeight, stops = $$('.stop'), n = stops.length, tall = w < 700;
  const pts = stops.map((s, i) => { const f = n > 1 ? i / (n - 1) : .5; const x = tall ? (i % 2 ? .73 : .27) * w : (.12 + .76 * f) * w, y = tall ? (n > 1 ? 90 + f * (h - 185) : h / 2) : (i % 2 ? .3 : .64) * h; s.style.left = x + 'px'; s.style.top = y + 'px'; return [x, y + 42]; });
  const first = pts[0], last = pts.at(-1), all = tall ? [[w * .75, -10], ...pts, [w * .5, h + 60]] : [[-40, first[1] - 30], ...pts, [w + 40, last[1] - 50]];
  let d = `M${all[0]}`; for (let i = 1; i < all.length; i++) { const [a, b] = all[i - 1], [x, y] = all[i]; d += tall ? `C${a} ${(b + y) / 2} ${x} ${(b + y) / 2} ${x} ${y}` : `C${(a + x) / 2} ${b} ${(a + x) / 2} ${y} ${x} ${y}`; }
  $('.road').innerHTML = `<path d="${d}" fill="none" stroke="var(--edge)" stroke-width="${tall ? 46 : 62}"/><path d="${d}" fill="none" stroke="var(--road)" stroke-width="${tall ? 36 : 50}"/><path d="${d}" fill="none" stroke="var(--edge)" stroke-width="4" stroke-dasharray="2 20" stroke-linecap="round"/>`;
});

const ageButtons = age => `<div class="ages">${Array.from({ length: 10 }, (_, i) => `<button type="button" data-a="${i + 1}" aria-pressed="${age === i + 1}">${i + 1}</button>`).join('')}</div>`;
const levelButtons = (level, age, k) => `<div class="levels">${Object.entries(LEVELS).map(([id, l], i) => { const p = k?.plays?.[`${age}-${id}`], best = p ? Math.max(...SUBS.map(s => p.at?.[s] || 1)) : 0; return `<button type="button" data-l="${id}" aria-pressed="${level === id}"><span class="bars" aria-hidden="true">${[0, 1, 2].map(n => `<i class="${n <= i ? 'on' : ''}"></i>`).join('')}</span><strong>${l.name}</strong><small>${best > 1 ? `Reached stage ${best}` : l.about(age)}</small></button>`; }).join('')}</div>`;
function wireChoice(d, k) {
  const levels = () => { $('.levels').outerHTML = levelButtons(d.level, d.age, k); wire(); };
  const wire = () => $$('[data-l]').forEach(b => act(b, () => { d.level = b.dataset.l; press('[data-l]', b); }));
  $$('[data-a]').forEach(b => act(b, () => { d.age = +b.dataset.a; press('[data-a]', b); levels(); })); wire();
}
// A new child: age and difficulty first, then name and animal.
function setup() {
  const d = V.d ||= { name: '', age: 5, level: 'medium', pet: 'fox' };
  app.innerHTML = `<main class="home" style="justify-content:center">${LAND}<form class="setup"><h1>${V.add ? 'Add a child' : 'Choose an age to start'}</h1>
  <div><span class="lab">Age</span>${ageButtons(d.age)}</div><div><span class="lab">Difficulty</span>${levelButtons(d.level, d.age)}</div>
  <div><label for="kname">Name</label><input type="text" id="kname" maxlength="16" autocomplete="off" placeholder="First name or nickname" value="${esc(d.name)}"></div>
  <div><span class="lab">Animal friend</span><div class="pets">${petButtons(d.pet)}</div></div>
  <div class="row"><button class="go">Load my ${TOP} stages</button>${V.add ? '<button type="button" class="pill" id="cancel" style="background:var(--soft)">Back</button>' : ''}</div></form></main>`;
  $('#kname').addEventListener('input', e => d.name = e.target.value); wireChoice(d);
  $$('[data-p]').forEach(b => act(b, () => { d.pet = b.dataset.p; press('[data-p]', b); }));
  act($('#cancel'), () => go({ v: 'choose' }));
  $('form').addEventListener('submit', e => { e.preventDefault(); const k = makeKid(d.name.trim() || 'Explorer', d.age, d.level, d.pet); kids.push(k); active = k.id; save(k); go({ v: 'home' }); });
}
// A returning child: pick who is playing, the age and the difficulty, then load that game where they left it.
function choose() {
  const k = kid(); if (!k) { V = { v: 'setup' }; return setup(); }
  if (V.d?.id !== k.id) V.d = { id: k.id, age: k.age, level: k.level }; const d = V.d;
  app.innerHTML = `<main class="home" style="justify-content:center">${LAND}<form class="setup"><h1>Ready to play, ${esc(k.name)}?</h1>
  <div class="row">${kids.map(c => `<button type="button" class="pill who" data-k="${c.id}" aria-pressed="${c.id === k.id}" style="${c.id === k.id ? 'background:#2553cc;color:#fff' : 'background:var(--soft)'}">${pet(c.pet)}<span>${esc(c.name)}</span></button>`).join('')}<button type="button" class="pill" id="add" style="background:var(--soft)">Add a child</button></div>
  <div><span class="lab">Age</span>${ageButtons(d.age)}</div><div><span class="lab">Difficulty</span>${levelButtons(d.level, d.age, k)}</div>
  <div class="row"><button class="go">Load my ${TOP} stages</button></div></form></main>`;
  wireChoice(d, k);
  $$('[data-k]').forEach(b => act(b, () => { active = b.dataset.k; keepLocal(); render(); })); act($('#add'), () => go({ v: 'setup', add: 1 }));
  $('form').addEventListener('submit', e => { e.preventDefault(); if (k.age !== d.age || k.level !== d.level) { k.age = d.age; k.level = d.level; playOf(k); save(k); } go({ v: 'home' }); });
}
const petButtons = on => Object.keys(PETS).map(p => `<button type="button" data-p="${p}" aria-label="${p}" aria-pressed="${p === on}">${pet(p)}</button>`).join('');
const press = (sel, b) => $$(sel).forEach(x => x.setAttribute('aria-pressed', x === b));

function subject() {
  const { s } = V, k = kid(), p = playOf(k), list = stages(s), now = p.at[s], got = Object.values(p.won[s] || {}).reduce((a, b) => a + b, 0);
  app.innerHTML = `<main class="sub ${s}"><div class="bar"><button class="round" id="back" aria-label="Back to the map">${BACK}</button><span class="pill">${choiceName(k)}</span><span class="sp"></span><span class="pill">${star(true)}${got}</span></div><div class="intro">${art(s)}<div><h1>${SUBJECTS[s].name}</h1><p>Stage ${now} of ${TOP}: ${esc(list[now - 1].title)}</p><button class="go" id="now">Play stage ${now}</button></div></div>
  <div class="trails">${WORLDS.map((w, b) => `<section><h2>${w}</h2><ol start="${b * WORLD + 1}">${list.slice(b * WORLD, (b + 1) * WORLD).map((l, i) => { const n = b * WORLD + i + 1, open = isOpen(s, n), stars = won(s, n), crown = p.crowns[s]?.[n]; return `<li class="${n === now ? 'now' : ''} ${open ? '' : 'shut'} ${l.big ? 'boss' : ''}"><button data-n="${n}" ${open ? '' : 'disabled'} aria-label="Stage ${n}, ${esc(l.title)}${open ? `, ${stars} of 3 stars${crown ? ', crown won' : ''}` : ', not open yet'}"><span class="num">${n === now ? pet(k.pet) : ''}<b>${n}</b>${crown ? `<i class="crown">${CROWN}</i>` : ''}</span>${open ? starRow(stars) : `<span class="stars">${LOCK}</span>`}<small>${esc(l.title)}</small></button></li>`; }).join('')}</ol></section>`).join('')}</div></main>`;
  act($('#back'), () => go({ v: 'home' })); act($('#now'), () => startRound(s, now));
  $$('[data-n]').forEach(b => act(b, () => startRound(s, +b.dataset.n)));
}

/* ---------- a round ---------- */
function startRound(s, n, hard = false) {
  const k = kid(), l = stages(s)[n - 1], miss = id => Object.keys(k.missed[s + '.' + id] || {});
  STEP = l.step + (hard ? 2 : 0);
  R = { v: 3, s, n, hard, id: l.id, title: l.title, qs: l.make({ n: k.len + (hard ? 4 : 0), letters: k.letters, tricky: miss(l.id), trickyFor: miss }), i: 0, ok: [], miss: 0, t: Date.now() };
  go({ v: 'play' });
}
const Q = () => R.qs[R.i];
function show(x) {
  if (!x) return '';
  const many = (c, n, cut = n) => `<div class="many" style="grid-template-columns:repeat(${Math.min(5, n)},auto)">${Array.from({ length: n }, (_, i) => `<span class="${i >= cut ? 'off' : ''}">${c}</span>`).join('')}</div>`;
  if (x.passage) return `<p class="passage">${esc(x.passage)}</p>`;
  if (x.row || x.nums) return `<div class="trail">${(x.row || x.nums).map(c => `<span>${c}</span>`).join('')}<span class="q">?</span></div>`;
  if (x.frame) return `<div class="frame">${[0, 10].map(b => `<div>${Array.from({ length: 10 }, (_, i) => `<span>${b + i < x.frame ? '<i></i>' : ''}</span>`).join('')}</div>`).join('')}</div>`;
  if (x.groups) return `<div class="sets">${Array.from({ length: x.groups }, () => `<div>${many(x.pic, x.n)}</div>`).join('')}</div>`;
  if (x.frac) return `<div class="frac">${Array.from({ length: x.frac[1] }, (_, i) => `<i class="${i < x.frac[0] ? 'f' : ''}"></i>`).join('')}</div>`;
  if (x.op) return `${x.plus ? `<div class="row" style="justify-content:center;gap:28px">${many(x.pic, x.a)}${many(x.pic, x.b)}</div>` : many(x.pic, x.a, x.a - x.b)}<div class="gap">${x.op}</div>`;
  if (x.many) return many(x.many, x.n);
  if (x.dots) return `<span class="dots">${'<i></i>'.repeat(x.dots)}</span>`;
  if (x.e) return `<span class="pic"${x.size ? ` style="font-size:min(${x.size * 84}px,${x.size * 16}vw)"` : ''}>${x.e}</span>${x.gap ? `<span class="gap">${x.gap}</span>` : ''}`;
  return `<span class="glyph ${x.t.length > 9 ? 'long' : ''}">${esc(x.t)}</span>`;
}
const label = x => x.w || x.t || (x.n ? `${x.n}` : x.dots ? `${x.dots} dots` : '');
function play() {
  const q = Q();
  if (!q) return finish();
  const parts = { choice: qChoice, tap: qTap, count: qCount, build: qBuild, trace: qTrace, memory: qMemory, paint: qPaint, story: qStory, type: qType };
  app.innerHTML = `<main class="sub ${R.s}"><div class="bar" style="flex-wrap:nowrap"><button class="round" id="back" aria-label="Stop and go back">${BACK}</button><div class="prog" role="progressbar" aria-label="Round progress" aria-valuemin="0" aria-valuemax="${R.qs.length}" aria-valuenow="${R.i}"><i style="width:${R.i / R.qs.length * 100}%"></i></div><button class="round" id="hear" aria-label="Hear it again">${EAR}</button></div><div class="play" id="play"></div><div class="foot" id="foot"></div></main>`;
  act($('#back'), () => go({ v: 'subject', s: R.s }));
  act($('#hear'), () => say(q.say || q.ask, true));
  R.miss = 0; R.done = false; R.t = Date.now();
  parts[q.k](q, $('#play'));
  if (!q.quiet && q.k !== 'tap') say(q.say || q.ask);
}
// Called once a question is complete. First-try answers count as right.
function settle(q, { praise, right = R.miss === 0, part = 0, count = true, speak = true } = {}) {
  if (R.done) return; R.done = true;
  const k = kid(), d = k.days[dayKey()] ||= { q: 0, c: 0, r: 0, m: 0, s: {} };
  d.m = Math.round((d.m + Math.min(90, (Date.now() - R.t) / 1000) / 60) * 100) / 100;
  if (count) {
    R.ok.push(right ? 1 : part); d.q++; const key = `${R.s}.${q.skill || R.id}`; if (right) d.c++;
    const sk = k.skills[key] ||= { n: 0, c: 0 }; sk.n++; if (right) sk.c++;
    const m = k.missed[key] ||= {}; if (!right && !['pairs', 'story'].includes(q.key)) { m[q.key] = (m[q.key] || 0) + 1; } else if (m[q.key]) { if (--m[q.key] <= 0) delete m[q.key]; }
    const keys = Object.keys(m); if (keys.length > 12) delete m[keys[0]]; if (!keys.length || !Object.keys(m).length) delete k.missed[key];
  }
  const old = Object.keys(k.days).sort(); if (old.length > 90) delete k.days[old[0]];
  save(k); chime(GOOD); if (speak && q.after) say(q.after);
  $('#foot').innerHTML = `<p>${esc(praise || (right ? pick(['Yes!', 'You got it!', 'That’s right!', 'Super!']) : 'You worked it out!'))}</p><button class="go" id="next">Next</button>`;
  live.textContent = $('#foot p').textContent;
  act($('#next'), () => { R.i++; hush(); render(); }); $('#next').focus({ preventScroll: true });
  $('#next').scrollIntoView({ block: 'nearest', behavior: REDUCED ? 'auto' : 'smooth' });
}
const wrong = msg => { R.miss++; chime(OOPS); live.textContent = msg || 'Not that one. Try again.'; if (!R.done) $('#foot').innerHTML = `<p>${msg || 'Nearly! Try another.'}</p>`; };

function qChoice(q, box) {
  const opts = q.sort || q.inOrder ? [...q.opts].sort((a, b) => a.t - b.t) : q.opts;
  const list = q.long || opts.some(o => o.t && o.t.length > 12);
  box.innerHTML = `<h1>${esc(q.ask)}</h1>${q.show ? `<div class="show">${show(q.show)}${q.show.w && !q.show.hideWord ? `<span class="gap">${esc(q.show.w)}</span>` : ''}</div>` : ''}<div class="opts ${list ? 'list' : ''}">${opts.map((o, i) => `<button class="opt ${o.size ? 'even' : ''}" data-i="${i}" aria-label="${esc(label(o))}">${o.t ? esc(o.t) : show(o)}${o.w && !q.noWords ? `<small>${o.w}</small>` : ''}</button>`).join('')}</div>`;
  $$('.opt').forEach(b => act(b, () => { if (R.done || b.disabled) return; if (opts[b.dataset.i].ok) { b.classList.add('yes'); $$('.opt').forEach(x => x.disabled = true); settle(q); } else { b.classList.add('no'); b.disabled = true; wrong(); } }));
}
function qTap(q, box) {
  box.innerHTML = `<button class="toy" aria-label="${esc(q.text)}">${show(q.show)}</button><h1>${esc(q.text)}</h1>`;
  act($('.toy'), e => { const b = e.currentTarget; b.classList.remove('hit'); void b.offsetWidth; b.classList.add('hit'); say(q.say); if (!R.done) settle(q, { praise: 'Tap it again, or go on', count: false, speak: false }); });
}
function qCount(q, box) {
  let n = 0; box.innerHTML = `<h1>${q.ask}</h1><div class="countrow">${Array.from({ length: q.n }, (_, i) => `<button aria-label="Item ${i + 1}"><span class="pic">${q.show}</span></button>`).join('')}</div>`;
  $$('.countrow button').forEach(b => act(b, () => { if (b.querySelector('b')) return; b.insertAdjacentHTML('beforeend', `<b>${++n}</b>`); if (n === q.n) { say(`${n}! There ${n > 1 ? 'are' : 'is'} ${n}.`); settle(q, { praise: `${n}! You counted them all.`, count: false, speak: false }); } else say(String(n)); }));
}
function qBuild(q, box) {
  let at = 0; box.className = 'play' + (q.words ? ' words' : '');
  box.innerHTML = `<h1>${q.ask}</h1>${q.show ? `<div class="show">${show(q.show)}</div>` : ''}<div class="slots">${q.parts.map(() => '<span></span>').join('')}</div><div class="tiles">${q.tiles.map(x => `<button>${esc(x)}</button>`).join('')}</div>`;
  $$('.tiles button').forEach((b, i) => act(b, () => { if (R.done) return; if (q.tiles[i] === q.parts[at]) { const s = $$('.slots span')[at++]; s.textContent = q.tiles[i]; s.className = 'in'; b.disabled = true; if (q.words) say(q.tiles[i]); if (at === q.parts.length) settle(q); } else { b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); wrong('Not that one yet. What comes next?'); } }));
}
function qTrace(q, box) {
  const n = q.glyphs.length, k = kid(), near = R.hard ? 15 : k.age < 5 ? 26 : 20, strokes = q.glyphs.flatMap((g, i) => STROKES[g].map(d => ({ d, x: i * 100 })));
  box.innerHTML = `<h1>${esc(q.ask)}</h1><svg class="pad" id="pad" viewBox="0 -8 ${n * 100} 158" style="width:min(100%,${n > 1 ? n * 200 : 330}px);height:auto;max-height:58vh" role="img" aria-label="Tracing pad for ${esc(q.after)}"><path d="M0 100H${n * 100}M0 10H${n * 100}" stroke="#b9c6e4" stroke-width="1"/><path d="M0 50H${n * 100}" stroke="#b9c6e4" stroke-width="1" stroke-dasharray="4 4"/>${strokes.map(s => `<path transform="translate(${s.x})" d="${s.d}" stroke="#d9e0f0" stroke-width="13"/>`).join('')}${strokes.map(s => `<path class="ink" transform="translate(${s.x})" d="${s.d}" stroke="#0a776f" stroke-width="13" style="display:none"/>`).join('')}<circle id="goal" r="4.5" fill="none" stroke="#e2483a" stroke-width="2.5"/><circle id="dot" r="8" fill="#e2483a"/></svg><p id="tip">Start at the red dot and follow the grey line.</p><div class="row"><button class="pill" id="demo">Show me</button><button class="pill" id="again">Start again</button></div>`;
  const pad = $('#pad'), inks = $$('.ink'), dot = $('#dot'), goal = $('#goal'); let si = 0, pi = 0, pts = [], len = 0, down = false, off = false, demo = 0;
  const put = (c, p) => { c.setAttribute('cx', p[0]); c.setAttribute('cy', p[1]); };
  function load() { cancelAnimationFrame(demo); if (si >= strokes.length) return; const p = inks[si]; len = p.getTotalLength(); const m = Math.max(2, Math.ceil(len / 5)); pts = Array.from({ length: m + 1 }, (_, i) => { const a = p.getPointAtLength(len * i / m); return [a.x + strokes[si].x, a.y]; }); pi = 0; put(dot, pts[0]); put(goal, pts.at(-1)); ink(0); }
  function ink(f) { const p = inks[si]; p.style.display = f > 0 ? '' : 'none'; p.style.strokeDasharray = `${len * f} ${len + 20}`; }
  const at = e => { const r = pad.getScreenCTM().inverse(); const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(r); return [p.x, p.y]; };
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  function move(e) {
    if (!down || R.done) return; const p = at(e); let hit = false;
    for (let guard = 0; guard < 200; guard++) { let to = -1, bestD = near; for (let j = pi; j <= Math.min(pi + 4, pts.length - 1); j++) { const dd = dist(p, pts[j]); if (dd <= bestD) { bestD = dd; to = j; } } if (to < 0) break; hit = true; if (to <= pi) break; pi = to; }
    if (hit) { off = false; put(dot, pts[pi]); ink(pi / (pts.length - 1)); if (pi >= pts.length - 1) { si++; down = strokes[si] ? false : down; if (si >= strokes.length) { dot.remove(); goal.remove(); settle(q, { right: R.miss < 3, part: .6, praise: R.miss < 3 ? 'Beautiful writing!' : 'You finished it!' }); } else { load(); $('#tip').textContent = 'Lift, then start at the new red dot.'; } } }
    else if (!off && dist(p, pts[pi]) > near * 1.9) { off = true; R.miss++; $('#tip').textContent = 'Come back to the red dot and keep going.'; }
  }
  pad.addEventListener('pointerdown', e => { if (R.done) return; e.preventDefault(); cancelAnimationFrame(demo); ink(pi / (pts.length - 1)); put(dot, pts[pi]); try { pad.setPointerCapture(e.pointerId); } catch {} down = true; off = false; move(e); });
  pad.addEventListener('pointermove', e => { const c = e.getCoalescedEvents?.() || []; (c.length ? c : [e]).forEach(move); });
  ['pointerup', 'pointercancel'].forEach(n => pad.addEventListener(n, () => down = false));
  act($('#again'), () => { if (R.done) return; inks.forEach(p => p.style.display = 'none'); si = 0; load(); });
  act($('#demo'), () => { if (R.done) return; const t0 = performance.now(), from = pi, step = now => { const f = Math.min(1, (now - t0) / (len * 12)); put(dot, pts[Math.round(f * (pts.length - 1))]); ink(f); if (f < 1) demo = requestAnimationFrame(step); else demo = setTimeout(() => { if (!R?.done && pi === from && dot.isConnected) { put(dot, pts[pi]); ink(pi / (pts.length - 1)); } }, 500); }; cancelAnimationFrame(demo); demo = requestAnimationFrame(step); });
  load();
}
function face(x) { return x.e ? `<span><span class="pic">${x.e}</span>${x.w && !x.quietWord ? `<small>${x.w}</small>` : ''}</span>` : x.dots ? show(x) : `<span class="${x.t.length < 3 ? 'one' : ''}">${esc(x.t)}</span>`; }
function qMemory(q, box) {
  const cards = q.cards ||= shuffle(q.pairs.flatMap((p, i) => p.map(x => ({ x, i })))); let open = [], tries = 0, left = q.pairs.length, lock = false;
  const c = cards.length; box.innerHTML = `<h1>${q.ask}</h1><div class="cards ${c === 4 ? 'c2' : c === 6 ? 'c3' : c === 10 || c > 16 ? 'c5' : ''}">${cards.map((_, i) => `<button class="down" data-i="${i}" aria-label="Card ${i + 1}, face down"></button>`).join('')}</div>`;
  const bs = $$('.cards button'), shut = b => { b.className = 'down'; b.innerHTML = ''; b.setAttribute('aria-label', `Card ${+b.dataset.i + 1}, face down`); };
  bs.forEach(b => act(b, () => {
    if (lock || !b.classList.contains('down')) return; const { x, i } = cards[b.dataset.i];
    b.className = ''; b.innerHTML = face(x); b.setAttribute('aria-label', label(x)); if (x.w || x.t) say(label(x)); open.push([b, i]);
    if (open.length < 2) return; tries++; const [[a, p], [z, r]] = open; open = [];
    if (p === r) { [a, z].forEach(v => v.classList.add('got')); chime(GOOD); if (!--left) settle(q, { right: tries <= q.pairs.length * 2, part: .6, praise: `All ${q.pairs.length} pairs in ${tries} turns!` }); }
    else { lock = true; setTimeout(() => { shut(a); shut(z); lock = false; }, 1100); }
  }));
}
function qPaint(q, box) {
  const cols = ['#e2483a', '#ffc62e', '#2553cc', '#16a08f', '#d83a90', '#17213f'];
  const names = ['red', 'yellow', 'blue', 'green', 'pink', 'black'];
  box.innerHTML = `<h1>${q.ask}</h1><canvas class="pad" id="cv" aria-label="Painting"></canvas><div class="paints">${cols.map((c, i) => `<button class="sw" style="background:${c}" aria-label="${names[i]}" aria-pressed="${!i}"></button>`).join('')}<button class="pill" id="wipe">Clear</button></div>`;
  const cv = $('#cv'), x = cv.getContext('2d'); let c = cols[0]; const last = new Map(); cv.width = cv.clientWidth * 2; cv.height = cv.clientHeight * 2;
  const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height]; };
  const line = (a, b) => { x.strokeStyle = c; x.lineWidth = 46; x.lineCap = 'round'; x.beginPath(); x.moveTo(...a); x.lineTo(...b); x.stroke(); };
  cv.addEventListener('pointerdown', e => { e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch {} const p = pos(e); last.set(e.pointerId, p); line(p, [p[0] + .1, p[1]]); if (!R.done) settle(q, { praise: 'What lovely colours!', count: false }); });
  cv.addEventListener('pointermove', e => { const a = last.get(e.pointerId); if (!a) return; const p = pos(e); line(a, p); last.set(e.pointerId, p); });
  ['pointerup', 'pointercancel'].forEach(n => cv.addEventListener(n, e => last.delete(e.pointerId)));
  $$('.sw').forEach((b, i) => act(b, () => { c = cols[i]; press('.sw', b); say(names[i]); }));
  act($('#wipe'), () => x.clearRect(0, 0, cv.width, cv.height));
}
function qType(q, box) {
  const tidy = v => { v = v.trim().replace(/\s+/g, ' ').replace(/['‘`]/g, '’').replace(/"([^"]*)"/g, '“$1”'); return q.exact ? v : v.toLowerCase(); };
  const hide = n => [...q.ans].map((c, i) => c === ' ' ? '\u00a0' : i < n ? c : '_').join(q.exact ? '' : ' ');
  box.innerHTML = `<h1>${q.ask}</h1><div class="show">${show(q.show)}</div><form class="opts"><input type="text" class="typed ${q.exact ? 'wide' : ''}" id="typed" aria-label="${q.exact ? 'Type the sentence' : 'Type the word'}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"><button class="go">Check</button></form><p class="hint ${q.exact ? 'wide' : ''}" id="hint">${R.hard || q.exact ? '' : hide(0)}</p>`;
  $('#typed').focus({ preventScroll: true });
  $('form').addEventListener('submit', e => {
    e.preventDefault(); if (R.done) return; const v = tidy($('#typed').value); if (!v) return;
    if (v === q.ans) { $('#typed').disabled = true; $('#hint').textContent = q.ans; return settle(q); }
    wrong(q.exact ? 'Nearly! Check capitals, commas and marks.' : 'Nearly! Look at the clue and try again.');
    if (!R.hard || R.miss > 2) $('#hint').textContent = hide(R.miss * (q.exact ? 6 : 1)); $('#typed').select();
  });
}
function qStory(q, box) {
  q.text ??= q.start + ' ';
  box.innerHTML = `<div class="pic" aria-hidden="true">${q.pic}</div><h1>${esc(q.ask)}</h1><div class="story"><textarea id="tale" aria-label="Your story" maxlength="3000"></textarea><div class="chips" aria-label="Helper words">${q.help.map(w => `<button>${w}</button>`).join('')}</div><div class="row"><button class="go" id="keep">Keep my story</button><p id="wc"></p></div></div>`;
  const ta = $('#tale'), count = () => ta.value.trim().split(/\s+/).filter(Boolean).length, base = q.start.split(' ').length;
  const upd = () => { q.text = ta.value; const own = Math.max(0, count() - base); $('#keep').disabled = R.done || own < 3; $('#wc').textContent = own >= q.target ? `${own} words of your own. Wonderful!` : `${own} of ${q.target} words`; };
  ta.value = q.text; ta.addEventListener('input', upd); upd();
  $$('.chips button').forEach(b => act(b, () => { ta.value = ta.value.replace(/\s*$/, ' ') + b.textContent + ' '; upd(); ta.focus(); }));
  act($('#keep'), () => { const k = kid(); k.stories.unshift({ d: dayKey(), ask: q.ask, text: ta.value.trim() }); k.stories = k.stories.slice(0, 20); settle(q, { right: Math.max(0, count() - base) >= q.target, part: .6, praise: 'Your story is saved for your grown-up to read.', speak: false }); $('#keep').disabled = true; ta.disabled = true; });
}

function finish() {
  const k = kid(), { s, n } = R, total = R.ok.length, pct = total ? R.ok.reduce((a, b) => a + b, 0) / total : 1, stars = pct >= .8 ? 3 : pct >= .5 ? 2 : 1;
  if (!R.saved) {
    R.saved = 1; const p = playOf(k), w = p.won[s] ||= {}; w[n] = Math.max(w[n] || 0, stars); if (R.hard && stars === 3) { (p.crowns[s] ||= {})[n] = 1; R.crown = 1; }
    const d = k.days[dayKey()] ||= { q: 0, c: 0, r: 0, m: 0, s: {} }; d.r++; d.s[s] = (d.s[s] || 0) + 1;
    if (n === p.at[s] && stars >= 2) { if (n < TOP) { p.at[s] = n + 1; R.up = 1; } else R.all = 1; }
    save(k); chime([523, 659, 784, 1047]);
  }
  const done = todayRounds(k), first = R.ok.filter(x => x === 1).length, next = n < TOP && isOpen(s, n + 1, k), msg = R.all ? `You finished all ${TOP} ${SUBJECTS[s].name} stages!` : ['Good try!', 'Well done!', 'Brilliant!'][stars - 1];
  app.innerHTML = `<main class="sub ${s}"><div class="play end">${pet(k.pet)}<h1>${msg}</h1>${starRow(stars)}<p>${R.up ? `Stage ${n + 1} is open: ${esc(stages(s)[n].title)}` : stars < 2 ? 'Get two stars to open the next stage.' : total > 1 ? `${first} of ${total} on the first try` : `Stage ${n} done`}</p>${R.crown ? `<p class="row" style="justify-content:center">${CROWN} You won the crown for stage ${n}!</p>` : ''}${done === k.goal ? '<p>You finished today’s goal!</p>' : ''}<div class="row" style="justify-content:center">${next && stars > 1 ? `<button class="go" id="next">Stage ${n + 1}</button><button class="pill" id="more">Play again</button>` : '<button class="go" id="more">Play again</button>'}${k.age > 2 && !R.hard && stars === 3 ? `<button class="pill" id="hard">${CROWN} Try it harder</button>` : ''}<button class="pill" id="map">Back to the map</button></div></div></main>`;
  say(R.up ? `${msg} Stage ${n + 1} is open.` : msg); act($('#map'), () => go({ v: 'home' })); act($('#more'), () => startRound(s, n, R.hard)); act($('#hard'), () => startRound(s, n, true)); act($('#next'), () => startRound(s, n + 1));
  $('.go').focus({ preventScroll: true });
}

/* ---------- grown-ups ---------- */
function gate() {
  V.a ||= between(12, 19); V.b ||= between(6, 9);
  app.innerHTML = `<main class="home" style="justify-content:center">${LAND}<form class="setup"><h1>For grown-ups</h1><div><label for="ans">What is ${V.a} × ${V.b}?</label><input type="text" id="ans" inputmode="numeric" autocomplete="off"></div><p id="no" role="status"></p><div class="row"><button class="go">Open</button><button type="button" class="pill" id="cancel" style="background:var(--soft)">Back to the map</button></div></form></main>`;
  $('#ans').focus(); act($('#cancel'), () => go({ v: 'home' }));
  $('form').addEventListener('submit', e => { e.preventDefault(); +$('#ans').value === V.a * V.b ? go({ v: 'adult' }) : $('#no').textContent = 'That is not it. Try again.'; });
}
function adult() {
  const k = kid(); if (!k) return go({ v: 'setup' });
  const y = scrollY, days = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return { name: d.toLocaleDateString('en', { weekday: 'short' }), full: d.toLocaleDateString('en', { weekday: 'long', day: 'numeric', month: 'long' }), ...(k.days[dayKey(d)] || { q: 0, c: 0, r: 0, m: 0 }) }; });
  const sum = f => days.reduce((a, d) => a + (d[f] || 0), 0), top = Math.max(1, ...days.map(d => d.r));
  const seg = (id, opts, cur) => `<div class="seg">${opts.map(([v, l]) => `<button data-set="${id}" data-v="${v}" aria-pressed="${String(v) === String(cur)}">${l}</button>`).join('')}</div>`;
  const missed = Object.entries(k.missed).filter(([, m]) => Object.keys(m).length).slice(-8).reverse();
  app.innerHTML = `<main class="adult"><div class="wrap"><div class="bar" style="padding-inline:0"><button class="round" id="back" aria-label="Back to the map" style="background:var(--paper);color:var(--ink)">${BACK}</button><h1>${esc(k.name)}’s progress</h1><span class="sp"></span><claude-share></claude-share></div>
  <div class="row">${kids.map(c => `<button class="pill who" data-k="${c.id}" aria-pressed="${c.id === k.id}" style="${c.id === k.id ? 'background:#2553cc;color:#fff' : ''}">${pet(c.pet)}<span>${esc(c.name)}</span></button>`).join('')}<button class="pill" id="add">Add a child</button></div>
  <div class="two"><section><h2>Last 7 days</h2><div class="figs"><div><b>${sum('r')}</b><span>games finished</span></div><div><b>${Math.round(sum('m'))}</b><span>minutes played</span></div><div><b>${sum('q') ? Math.round(sum('c') / sum('q') * 100) + '%' : '–'}</b><span>right first time</span></div></div>
  <div class="week" role="img" aria-label="Games finished each day: ${days.map(d => `${d.name} ${d.r}`).join(', ')}">${days.map(d => `<div title="${d.full}: ${d.r} games, ${Math.round(d.m)} minutes"><em style="font-style:normal">${d.r || ''}</em><span style="height:${d.r / top * 100}%"></span>${d.name}</div>`).join('')}</div><p class="note" style="margin-top:10px">Games finished each day</p></section>
  <section><h2>Subjects and stage</h2>${SUBS.map(s => { const sk = Object.entries(k.skills).filter(([key]) => key.startsWith(s + '.')).map(x => x[1]), n = sk.reduce((a, b) => a + b.n, 0), c = sk.reduce((a, b) => a + b.c, 0), p = n ? Math.round(c / n * 100) : 0; return `<div class="lv"><strong>${SUBJECTS[s].name}</strong><div class="mid"><div class="m"><i style="width:${p}%"></i></div><p>${n ? `${p}% right first time, ${n} answers` : 'No answers yet'}</p></div><select id="lv-${s}" data-lv="${s}" aria-label="${SUBJECTS[s].name} stage">${WORLDS.map((w, b) => `<optgroup label="${w}">${stages(s, k).slice(b * WORLD, (b + 1) * WORLD).map((l, i) => { const n = b * WORLD + i + 1; return `<option value="${n}" ${n === playOf(k).at[s] ? 'selected' : ''}>${n}. ${esc(l.title)}</option>`; }).join('')}</optgroup>`).join('')}</select></div>`; }).join('')}</section></div>
  <div class="two"><section><h2>Worth another go</h2>${missed.length ? missed.map(([key, m]) => `<p style="margin-bottom:4px"><strong>${esc(activityName(key))}</strong></p><p>${Object.keys(m).map(x => `<span class="tag">${esc(x)}</span>`).join('')}</p>`).join('') : '<p class="note">Anything missed on the first try is listed here and comes up more often until it is right.</p>'}</section>
  <section><h2>Stories</h2>${k.stories.length ? k.stories.map(x => `<div class="tale"><strong>${esc(x.ask)}</strong> <span class="note">${esc(x.d)}</span>\n${esc(x.text)}</div>`).join('') : '<p class="note">Stories written in the writing stages, from about age 6, are kept here.</p>'}</section></div>
  <section class="set"><h2 style="margin:0">Make it fit ${esc(k.name)}</h2><div class="two"><div class="set"><div><label for="ename">Name</label><input type="text" id="ename" maxlength="16" value="${esc(k.name)}"></div>
  <div><span class="lab">Age (each age and difficulty keeps its own place)</span><div class="ages">${Array.from({ length: 10 }, (_, i) => `<button data-set="age" data-v="${i + 1}" aria-pressed="${k.age === i + 1}">${i + 1}</button>`).join('')}</div></div>
  <div><span class="lab">Difficulty</span>${seg('level', Object.entries(LEVELS).map(([v, l]) => [v, l.name]), k.level)}</div>
  <div><span class="lab">Animal friend</span><div class="pets">${petButtons(k.pet)}</div></div>
  <div><span class="lab">Stops on the map</span><div class="seg">${SUBS.map(s => `<button data-on="${s}" aria-pressed="${k.on.includes(s)}">${SUBJECTS[s].name}</button>`).join('')}</div></div></div>
  <div class="set"><div><span class="lab">Games a day</span>${seg('goal', [1, 2, 3, 4, 5, 6].map(x => [x, x]), k.goal)}</div><div><span class="lab">Questions in a game</span>${seg('len', [4, 5, 8, 10].map(x => [x, x]), k.len)}</div>
  <div><span class="lab">Read questions aloud and play sounds</span>${seg('voice', [[true, 'On'], [false, 'Off']], k.voice)}</div><div><span class="lab">Stages open</span>${seg('open', [[false, 'One at a time'], [true, 'All at once']], !!k.open)}</div>
  <div><span class="lab">Letters</span>${seg('letters', [['small', 'Small: a b c'], ['big', 'Capitals: A B C']], k.letters)}</div></div></div>
  <p class="note">${k.age < 3 ? 'At this age, play side by side for a few minutes and name things together. ' : ''}${cloud === 'on' ? 'Progress is saved to your account and only you can see it.' : 'Progress is saved in this browser only right now.'}</p>
  <div id="danger"><button class="warn" id="del">Delete ${esc(k.name)} and all progress</button></div></section></div></main>`;
  scrollTo(0, y);
  act($('#back'), () => go({ v: 'home' })); act($('#add'), () => go({ v: 'setup', add: 1 }));
  $$('[data-k]').forEach(b => act(b, () => { active = b.dataset.k; keepLocal(); render(); }));
  $$('[data-lv]').forEach(x => x.addEventListener('change', () => { playOf(k).at[x.dataset.lv] = +x.value; save(k); }));
  $('#ename').addEventListener('input', e => { if (e.target.value.trim()) { k.name = e.target.value.trim(); save(k); } });
  $$('[data-p]').forEach(b => act(b, () => { k.pet = b.dataset.p; save(k); render(); }));
  $$('[data-on]').forEach(b => act(b, () => { const s = b.dataset.on, on = k.on.includes(s); if (on && k.on.length === 1) return; k.on = SUBS.filter(x => x === s ? !on : k.on.includes(x)); save(k); b.setAttribute('aria-pressed', !on); }));
  $$('[data-set]').forEach(b => act(b, () => { const f = b.dataset.set, v = b.dataset.v; k[f] = v === 'true' ? true : v === 'false' ? false : isNaN(v) ? v : +v; playOf(k); save(k); if (f === 'age' || f === 'level') render(); else press(`[data-set=${f}]`, b); }));
  act($('#del'), () => { $('#danger').innerHTML = `<div class="row"><strong>Delete everything for ${esc(k.name)}? This cannot be undone.</strong><button class="pill" id="yes" style="background:#b3261e;color:#fff">Delete</button><button class="pill" id="nope" style="background:var(--soft)">Keep</button></div>`; act($('#nope'), render); act($('#yes'), () => { kids = kids.filter(x => x !== k); gone.push(k.id); dirty.delete(k.id); active = kids[0]?.id || null; keepLocal(); push(); go({ v: kids.length ? 'adult' : 'setup' }); }); });
}

/* ---------- start ---------- */
function start(d) {
  if (d?.V && (kid() || d.V.v === 'setup')) { V = d.V; R = d.R || null; if (V.v === 'play' && R?.v !== 3) V = { v: 'home' }; }
  render(); connect(); window.claude?.use?.('tts').then(t => voice = t).catch(() => {});
}
const hot = window.claude?.hot; hot?.snapshot?.(() => ({ V, R }));
hot?.ready ? hot.ready(start) : start(hot?.data);
}
