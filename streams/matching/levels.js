// The matching trail: seven levels for each stage. js/levels.js adds a mixed challenge as every eighth.
// [skill id, level title, question maker]. Keep skill ids: saved progress is stored under them.
TRAILS.matching = [
  // Ages 1–2
  [
    ['same', 'Same animals', sameSame(ANIM)],
    ['same', 'Same food', sameSame(FOOD)],
    ['pairs2', 'Two animal pairs', memory(2, samePic(ANIM))],
    ['same', 'Same shapes', sameSame(SHAPES.join(' '))],
    ['pairs2', 'Two food pairs', memory(2, samePic(FOOD))],
    ['same', 'Pick from three', sameSame(HOME, 2)],
    ['pairs4', 'Three pairs', memory(3, samePic(GOES))],
  ],
  // Ages 3–4
  [
    ['pairs4', 'Animal pairs', memory(4, samePic(ANIM))],
    ['casepairs', 'Three letter pairs', memory(3, caseLetters, 'Match big and small letters')],
    ['dots', 'Dots to five', memory(4, dotNum(5), 'Match dots to numbers')],
    ['pairs4', 'Food pairs', memory(5, samePic(FOOD))],
    ['casepairs', 'Four letter pairs', memory(4, caseLetters, 'Match big and small letters')],
    ['same', 'Pick from four', sameSame(ANIM + ' ' + HOME, 3)],
    ['pairs4', 'Six pairs', memory(6, samePic())],
  ],
  // Ages 5–6
  [
    ['wordpairs', 'Five words and pictures', memory(5, wordPic, 'Match each word to its picture')],
    ['letterpic', 'Pictures and first letters', memory(6, letterPic, 'Match pictures to first letters')],
    ['dots', 'Dots to nine', memory(6, dotNum(9), 'Match dots to numbers')],
    ['sumpairs', 'Little sum pairs', memory(6, sumPairs(5), 'Match sums to answers')],
    ['wordpairs', 'Eight words and pictures', memory(8, wordPic, 'Match each word to its picture')],
    ['rhymepairs', 'Six rhyming pairs', memory(6, rhymePairs, 'Match words that rhyme')],
    ['pairs6', 'Eight picture pairs', memory(8, samePic())],
  ],
  // Ages 7–8
  [
    ['opps', 'Six opposites', memory(6, listPairs(OPP), 'Match the opposites')],
    ['doubles', 'Doubles', memory(8, doubles, 'Match doubles to answers')],
    ['sumpairs', 'Bigger sum pairs', memory(8, sumPairs(10), 'Match sums to answers')],
    ['rhymepairs', 'Eight rhyming pairs', memory(8, rhymePairs, 'Match words that rhyme')],
    ['timespairs', '2, 5 and 10 times pairs', memory(8, timesPairs([2, 5, 10]), 'Match sums to answers')],
    ['past', 'Now and yesterday', memory(8, listPairs(PAST), 'Match go with went, and so on')],
    ['opps', 'Ten opposites', memory(10, listPairs(OPP), 'Match the opposites')],
  ],
  // Ages 9–10
  [
    ['syns', 'Same meaning', memory(8, listPairs(SYN), 'Match words that mean the same')],
    ['timespairs', '3, 4 and 6 times pairs', memory(8, timesPairs([3, 4, 6]), 'Match sums to answers')],
    ['equalpairs', 'Equal fractions', memory(7, listPairs(EQUAL), 'Match equal fractions')],
    ['young', 'Animals and their young', memory(8, listPairs(YOUNG), 'Match each animal to its young')],
    ['timespairs', '7, 8 and 9 times pairs', memory(8, timesPairs([7, 8, 9]), 'Match sums to answers')],
    ['capitals', 'Countries and capitals', memory(8, listPairs(CAPITALS), 'Match countries to capital cities')],
    ['syns', 'Ten same meanings', memory(10, listPairs(SYN), 'Match words that mean the same')],
  ],
  // Expert
  [
    ['syns', 'Powerful words', memory(8, listPairs(HARD_SYN), 'Match words that mean the same')],
    ['percentpairs', 'Percentages and fractions', memory(8, listPairs(PERCENT), 'Match percentages to fractions')],
    ['rootpairs', 'Word roots', memory(8, rootPairs, 'Match each root to its meaning')],
    ['decimalpairs', 'Decimals and fractions', memory(8, listPairs(DECIMAL), 'Match decimals to fractions')],
    ['squares', 'Square numbers', memory(10, squares, 'Match sums to answers')],
    ['timespairs', 'Twenty cards of tables', memory(10, timesPairs([6, 7, 8, 9, 12]), 'Match sums to answers')],
    ['capitals', 'Harder capitals', memory(10, listPairs(HARD_CAPITALS), 'Match countries to capital cities')],
  ],
];

// Names shown to grown-ups for each skill. Some belong to older levels and stay for saved progress.
SKILLS.matching = {
  same: 'Same, same',
  pairs2: 'First pairs',
  pairs4: 'Picture pairs',
  casepairs: 'Letter pairs',
  dots: 'Dots and numbers',
  wordpairs: 'Word and picture',
  letterpic: 'First letters',
  sumpairs: 'Sum pairs',
  rhymepairs: 'Rhyming pairs',
  pairs6: 'Picture pairs',
  opps: 'Opposite pairs',
  doubles: 'Doubles',
  timespairs: 'Times table pairs',
  past: 'Now and yesterday',
  syns: 'Same meaning',
  equalpairs: 'Equal fractions',
  young: 'Animals and their young',
  capitals: 'Countries and capitals',
  percentpairs: 'Percentages and fractions',
  rootpairs: 'Word roots',
  decimalpairs: 'Decimals and fractions',
  squares: 'Square numbers',
};
