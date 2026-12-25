// The writing trail: seven levels for each stage. js/levels.js adds a mixed challenge as every eighth.
// [skill id, level title, question maker]. Keep skill ids: saved progress is stored under them.
TRAILS.writing = [
  // Ages 1–2
  [
    ['paint', 'Finger paint', paint()],
    ['lines1', 'Across and down', lines('across down')],
    ['paint', 'Paint the rain', paint('Paint some rain')],
    ['lines1', 'Hills and bowls', lines('hill bowl')],
    ['paint', 'Paint a sun', paint('Paint a big sun')],
    ['lines1', 'Round and round', lines('round hill')],
    ['lines1', 'All the first lines', lines('across down hill bowl round')],
  ],
  // Ages 3–4
  [
    ['lines2', 'Waves and zigzags', lines('wave zigzag bowl')],
    ['letters1', 'Capitals: L T I H', letters('LTIH')],
    ['letters1', 'Capitals: E F A V', letters('EFAVW')],
    ['letters1', 'Capitals: O C D U', letters('OCDUX')],
    ['nums1', 'Numbers 1 2 3', digits('1 2 3')],
    ['nums1', 'Numbers 4 5 6', digits('4 5 6')],
    ['letters1', 'More capitals', letters('SGQBPRJKMNYZ')],
  ],
  // Ages 5–6
  [
    ['letters2', 'Small letters a to m', letters('abcdefghijklm')],
    ['letters2', 'Small letters n to z', letters('nopqrstuvwxyz')],
    ['nums2', 'Numbers 0 to 9', digits('0 1 2 3 4 5 6 7 8 9')],
    ['words1', 'Three-letter words', wordsTrace('cat dog sun hat pig bed fox map')],
    ['words2', 'Four-letter words', wordsTrace('frog star moon fish ship cake play jump')],
    ['type1', 'Spell three letters', typeIt('cat dog sun hat bus pig bed box fox map')],
    ['type1', 'Spell four letters', typeIt('frog drum star flag crab hand tent milk fish ship')],
  ],
  // Ages 7–8
  [
    ['words3', 'Five-letter words', wordsTrace('quick jumps world bring zebra happy')],
    ['type1', 'Spell words with teams', typeIt('sheep chair train boat moon tooth shark bird clock')],
    ['type1', 'Spell magic e words', typeIt('cake kite bike bone rose snake plane whale')],
    ['correct', 'Capitals and full stops', correct(false)],
    ['story1', 'Story: 10 words', story(4, 10)],
    ['type2', 'Spell six letters', typeIt('banana guitar rocket turtle rabbit carrot flower monkey pencil')],
    ['story1', 'Story: 20 words', story(4, 20)],
  ],
  // Ages 9–10
  [
    ['type2', 'Spell the longest words', typeIt('elephant butterfly computer umbrella dinosaur penguin strawberry crocodile')],
    ['fix', 'Fix the sentence', fix(4)],
    ['correct', 'Commas and speech marks', correct(true)],
    ['story2', 'Story: 30 words', story(5, 30)],
    ['typeclue', 'Spell from a clue', typeClue],
    ['story2', 'Story: 45 words', story(5, 45)],
    ['story2', 'Story: 60 words', story(5, 60)],
  ],
  // Expert
  [
    ['fix', 'Fix every mark', fix(6)],
    ['typeclue', 'Hard words from clues', typeClue],
    ['storyopinion', 'Give your opinion: 50 words', task('opinion', 50)],
    ['type3', 'Spell giant words', typeIt('helicopter caterpillar astronaut microscope telescope watermelon scorpion envelope')],
    ['storydescribe', 'Paint with words: 60 words', task('describe', 60)],
    ['storyopinion', 'Make your case: 80 words', task('opinion', 80)],
    ['story2', 'Story: 100 words', story(5, 100)],
  ],
];

// Names shown to grown-ups for each skill. Some belong to older levels and stay for saved progress.
SKILLS.writing = {
  paint: 'Finger paint',
  lines1: 'First lines',
  lines2: 'Lines and curves',
  letters1: 'Capital letters',
  nums1: 'Numbers 1 to 6',
  letters2: 'Small letters',
  nums2: 'Numbers 0 to 9',
  words1: 'Short words',
  words2: 'Four-letter words',
  type1: 'Spell it',
  words3: 'Neat handwriting',
  correct: 'Sentence check',
  story1: 'Short stories',
  type2: 'Harder spelling',
  fix: 'Fix the sentence',
  story2: 'Longer stories',
  typeclue: 'Spell from a clue',
  storyopinion: 'Giving an opinion',
  type3: 'Spell giant words',
  storydescribe: 'Describing',
  nums3: 'Two-digit numbers',
};
