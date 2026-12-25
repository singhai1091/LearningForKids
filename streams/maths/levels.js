// The maths trail: seven levels for each stage. js/levels.js adds a mixed challenge as every eighth.
// [skill id, level title, question maker]. Keep skill ids: saved progress is stored under them.
TRAILS.maths = [
  // Ages 1–2
  [
    ['countme', 'One and two', countWithMe(1, 2)],
    ['countme', 'One, two, three', countWithMe(1, 3)],
    ['biglittle', 'Big and little', bigLittle()],
    ['shapes', 'Say the shape', shapeTap],
    ['findshape', 'Find the shape', pointTo(SHAPES, 1)],
    ['lots', 'Lots or one', lots],
    ['countme', 'Count to five', countWithMe(3, 5)],
  ],
  // Ages 3–4
  [
    ['howmany', 'How many? Up to 3', howMany(3)],
    ['howmany', 'How many? Up to 5', howMany(5)],
    ['morefewer', 'More or fewer', moreFewer()],
    ['findshape', 'Shape hunt', pointTo(SHAPES, 2)],
    ['picpattern', 'Picture patterns', picPattern()],
    ['howmany', 'How many? Up to 10', howMany(10)],
    ['onemore', 'One more, one less', oneMore],
  ],
  // Ages 5–6
  [
    ['sums10', 'Add up to 10', sums(10, true)],
    ['sums10', 'Take away from 10', sums(10, false)],
    ['frames', 'Counters to 20', frames()],
    ['bonds', 'Make ten', bonds],
    ['sums100', 'Add up to 20', sums(20, true)],
    ['sums100', 'Take away from 20', sums(20, false)],
    ['steps2', 'Count in 2s, 5s and 10s', numPattern([2, 5, 10])],
  ],
  // Ages 7–8
  [
    ['sums100', 'Add up to 100', sums(100, true)],
    ['sums100', 'Take away from 100', sums(100, false)],
    ['place', 'Tens and ones', placeValue],
    ['missing', 'Missing numbers to 50', missing(50)],
    ['groups', 'Groups of', groups()],
    ['times', '2, 5 and 10 times tables', times([2, 5, 10], true)],
    ['steps2', 'Count in 3s, 4s and 6s', numPattern([3, 4, 6])],
  ],
  // Ages 9–10
  [
    ['times', '3, 4 and 6 times tables', times([3, 4, 6], true)],
    ['times', '7, 8, 9 and 12 times tables', times([7, 8, 9, 12], true)],
    ['times', 'Divide', times([3, 4, 6, 7, 8, 9], false)],
    ['sums1000', 'Sums to 1,000', o => (o.n < 2 ? sums(1000, true)(o) : [...sums(1000, true)({ ...o, n: Math.ceil(o.n / 2) }), ...sums(1000, false)({ ...o, n: Math.floor(o.n / 2) })])],
    ['fractions', 'Fractions', fractions()],
    ['equalfrac', 'Equal fractions', equalFractions],
    ['problems', 'Story problems', problems()],
  ],
  // Expert
  [
    ['order', 'Which part first?', order],
    ['decimals', 'Decimals', decimals],
    ['negatives', 'Below zero', negatives],
    ['percents', 'Percentages', percents],
    ['area', 'Area and perimeter', area],
    ['findx', 'Find x', findX],
    ['twostep', 'Two-step problems', twoStep],
  ],
];

// Names shown to grown-ups for each skill. Some belong to older levels and stay for saved progress.
SKILLS.maths = {
  countme: 'Count with me',
  biglittle: 'Big and little',
  shapes: 'Say the shape',
  findshape: 'Shapes',
  lots: 'Lots or one',
  howmany: 'How many?',
  morefewer: 'More or fewer',
  picpattern: 'Picture patterns',
  onemore: 'One more, one less',
  sums10: 'Sums to 10',
  frames: 'Counters to 20',
  bonds: 'Make ten',
  sums100: 'Sums to 100',
  steps2: 'Skip counting',
  place: 'Tens and ones',
  missing: 'Missing numbers',
  groups: 'Groups of',
  times: 'Times and divide',
  sums1000: 'Sums to 1,000',
  fractions: 'Fractions',
  equalfrac: 'Equal fractions',
  problems: 'Story problems',
  order: 'Order of operations',
  decimals: 'Decimals',
  negatives: 'Below zero',
  percents: 'Percentages',
  area: 'Area and perimeter',
  findx: 'Find x',
  twostep: 'Two-step problems',
  steps1: 'Counting in 1s and 2s',
};
