// The phonics trail: seven levels for each stage. js/levels.js adds a mixed challenge as every eighth.
// [skill id, level title, question maker]. Keep skill ids: saved progress is stored under them.
TRAILS.phonics = [
  // Ages 1–2
  [
    ['animals', 'Farm sounds', animals('cow duck sheep pig horse chick')],
    ['animals', 'More animal sounds', animals('dog cat lion snake bee frog')],
    ['findanimal', 'Who says that?', findAnimal('cow duck sheep pig dog cat')],
    ['noises', 'Noisy things', noises],
    ['findnoise', 'What makes that noise?', findNoise],
    ['findanimal', 'Wild sounds', findAnimal('lion snake bee frog horse chick')],
    ['findanimal', 'Pick from three', findAnimal('', 2)],
  ],
  // Ages 3–4
  [
    ['first', 'First sounds: s a t p m', firstSounds('sun apple tiger pig moon sock ant pear mouse')],
    ['first', 'First sounds: c d g h b', firstSounds('cat dog goat hat ball car duck horse bear')],
    ['first', 'First sounds: f l n r v z', firstSounds('fish lion nose rabbit van zebra fox leg')],
    ['cases', 'Letters A to M', bigSmall('abcdefghjkm')],
    ['cases', 'Letters N to Z', bigSmall('nopqrstuvwxyz')],
    ['starts', 'Find what starts with…', startsWith],
    ['rhyme', 'Rhyme time', rhymes(1)],
  ],
  // Ages 5–6
  [
    ['build3', 'Three letters: short a', build(W('cat hat map bat van'), 2)],
    ['build3', 'Three letters: e i o u', build(W('bed hen leg web pen pig dog box fox sun bus nut'), 2)],
    ['middle', 'Middle sounds', middles],
    ['build4', 'Four letters: fr, dr, st', build(FOUR, 2)],
    ['build4', 'Four letters: nd, lk, sk', build(FOUR_END, 2)],
    ['rhyme', 'Rhyme with four', rhymes(3)],
    ['build4', 'Four-letter builder', build([...FOUR, ...FOUR_END, ...W('lion duck fish ship moon tree')], 3)],
  ],
  // Ages 7–8
  [
    ['teams', 'Teams: sh, ch, th, ck, ng', teams('sh ch th ck ng')],
    ['teams', 'Teams: ee, oa, ai, oo', teams('ee oa ai oo')],
    ['magic', 'Magic e', magicE],
    ['bossy', 'Teams: ar, er, ir, or', bossy],
    ['long', 'Long vowels', longVowels('aeiou')],
    ['build5', 'Five-letter words', build(W('house snake train apple tiger bread sheep clock robot zebra spoon shark whale plane'), 3)],
    ['build6', 'Six-letter words', build(SIX, 3)],
  ],
  // Ages 9–10
  [
    ['spelling', 'Silent letters', spelling(true)],
    ['build8', 'Seven and eight letters', build(EIGHT, 3)],
    ['syllables', 'Up to four beats', syllables(4)],
    ['parts', 'Word starts', wordParts('un re dis mis im pre')],
    ['ends', 'Word endings', wordEnds],
    ['spelling', 'Tricky spellings', spelling(false)],
    ['hardends', 'Endings: tion, cian, ture', hardEnds],
  ],
  // Expert
  [
    ['chunks', 'Giant words, beat by beat', chunks],
    ['joined', 'Join and change', joined],
    ['samesound', 'Same sound, new spelling', sameSound],
    ['roots', 'Word roots', roots],
    ['clues', 'Clue words', clueWords],
    ['tough', 'Spellings that fool adults', tough],
    ['build8', 'Ten letters and more', build(W('elephant dinosaur butterfly crocodile strawberry helicopter caterpillar astronaut microscope telescope'), 4)],
  ],
];

// Names shown to grown-ups for each skill. Some belong to older levels and stay for saved progress.
SKILLS.phonics = {
  animals: 'Animal sounds',
  findanimal: 'Who says that?',
  noises: 'Noisy things',
  findnoise: 'What makes that noise?',
  first: 'First sounds',
  cases: 'Big and small letters',
  starts: 'Find what starts with',
  rhyme: 'Rhyme time',
  build3: 'Three-letter words',
  middle: 'Middle sounds',
  build4: 'Four-letter words',
  teams: 'Letter teams',
  magic: 'Magic e',
  bossy: 'ar, er, ir, or',
  long: 'Long vowels',
  build5: 'Longer words',
  build6: 'Six-letter words',
  spelling: 'Tricky spellings',
  build8: 'Long words',
  syllables: 'Syllables',
  parts: 'Word starts',
  ends: 'Word endings',
  hardends: 'Endings: tion, cian, ture',
  chunks: 'Words in beats',
  joined: 'Join and change',
  samesound: 'Same sound, new spelling',
  roots: 'Word roots',
  clues: 'Clue words',
  tough: 'Hardest spellings',
  last: 'Last sounds',
};
