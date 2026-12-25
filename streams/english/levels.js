// The english trail: seven levels for each stage. js/levels.js adds a mixed challenge as every eighth.
// [skill id, level title, question maker]. Keep skill ids: saved progress is stored under them.
TRAILS.english = [
  // Ages 1–2
  [
    ['firstwords', 'Animal words', firstWords(ANIM)],
    ['firstwords', 'Food words', firstWords(FOOD)],
    ['firstwords', 'Things at home', firstWords(HOME)],
    ['point', 'Where is the animal?', pointTo(W(ANIM), 1)],
    ['point', 'Where is the food?', pointTo(W(FOOD), 1)],
    ['firstwords', 'Things that go', firstWords(GOES)],
    ['point', 'Where is it?', pointTo(W(HOME + ' ' + GOES), 1)],
  ],
  // Ages 3–4
  [
    ['listen', 'Find the animal', pointTo(W('lion octopus rabbit tiger zebra elephant penguin turtle monkey'), 2)],
    ['colours', 'Colours', findIn(COLS, w => `Find ${w}`)],
    ['feelings', 'Feelings', findIn(FEEL, w => `Who is ${w}?`)],
    ['listen', 'Listen and find', pointTo(W('kite moon umbrella train house cake guitar flower camera rainbow'), 2)],
    ['whichone', 'Which one?', whichOne()],
    ['riddles', 'Who am I?', riddles],
    ['listen', 'Pick from four', pointTo(W('kite moon umbrella house cake lion octopus rabbit tiger zebra'), 3)],
  ],
  // Ages 5–6
  [
    ['readword', 'Read words', readWord('cat dog pig fox hen bat ant sun hat bus bed box web map egg leg')],
    ['yesno', 'Yes or no?', yesNo],
    ['sent3', 'Three-word sentences', sentences(3)],
    ['sent3', 'Four-word sentences', sentences('four')],
    ['plurals', 'One and many: s', plurals(false)],
    ['plurals', 'One and many: es and odd ones', plurals(true)],
    ['readsent', 'Read a sentence', readSentence(0, 7)],
  ],
  // Ages 7–8
  [
    ['readsent', 'Longer sentences to read', readSentence(7, 14)],
    ['opposites', 'Opposites', opposites(4, 17)],
    ['doing', 'Doing words', doing],
    ['describing', 'Describing words', describing],
    ['stops', 'End the sentence', stops],
    ['tense', 'Now or yesterday?', grammar(TENSE)],
    ['sent5', 'Sentence builder', sentences(4)],
  ],
  // Ages 9–10
  [
    ['passages', 'Reading detective: facts', passages(true)],
    ['passages', 'Reading detective: stories', passages(false)],
    ['grammar', 'Which word fits?', grammar(GRAM)],
    ['homophones', 'Sound-alike words', grammar(HOMO)],
    ['synonyms', 'Same meaning', synonyms],
    ['joining', 'Joining words', grammar(JOIN)],
    ['sent7', 'Long sentences', sentences(5)],
  ],
  // Expert
  [
    ['deep', 'Read between the lines', deep],
    ['rich', 'Powerful words', rich],
    ['idioms', 'Sayings', idioms],
    ['wordclass', 'Word classes', wordClass],
    ['trickygram', 'Grammar that fools adults', grammar(TRICKY_GRAM)],
    ['sent10', 'Ten-word sentences', sentences(6)],
    ['deep', 'Read between the lines again', deep],
  ],
];

// Names shown to grown-ups for each skill. Some belong to older levels and stay for saved progress.
SKILLS.english = {
  firstwords: 'First words',
  point: 'Where is it?',
  listen: 'Listen and find',
  colours: 'Colours',
  feelings: 'Feelings',
  whichone: 'Which one?',
  riddles: 'Who am I?',
  readword: 'Read a word',
  yesno: 'Yes or no?',
  sent3: 'Little sentences',
  plurals: 'One and many',
  readsent: 'Read a sentence',
  opposites: 'Opposites',
  doing: 'Doing words',
  describing: 'Describing words',
  stops: 'End the sentence',
  tense: 'Now or yesterday?',
  sent5: 'Sentence builder',
  passages: 'Reading detective',
  grammar: 'Which word fits?',
  homophones: 'Sound-alike words',
  synonyms: 'Same meaning',
  joining: 'Joining words',
  sent7: 'Long sentences',
  deep: 'Read between the lines',
  rich: 'Powerful words',
  idioms: 'Sayings',
  wordclass: 'Word classes',
  trickygram: 'Harder grammar',
  sent10: 'Ten-word sentences',
};
