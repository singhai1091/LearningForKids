# Learning for Kids

An interactive learning site for children aged 1 to 10. You choose an age and a difficulty (Medium, Intermediate or Expert), and the game loads five streams: phonics, maths, English, writing and matching. Every stream has 50 stages for every age and difficulty.

## Run it

Open `index.html` in a browser, or run `npm start` and go to http://localhost:8000. There is nothing to install or build.

Progress is saved in the browser. When the page runs as a Claude artifact, it is also saved to the viewer's own account and read aloud in a Claude voice.

## Folders

```
index.html            loads everything below, in order
css/style.css         all styling
js/core.js            shared by every stream: word pictures, random helpers, question shapes
js/stages.js          builds the 50 stages for each age and difficulty
js/app.js             screens, saved progress, grown-ups view, and how each question is played
streams/
  phonics/
  maths/
  english/
  writing/
  matching/
tests/check-stages.js makes every stage and fails on any broken question
```

Every stream folder has the same two files:

| File | What it holds |
| --- | --- |
| `questions.js` | The words, sentences and sums, and the functions that turn them into questions |
| `units.js` | Six units for each year of age, and the skill names grown-ups see |

## How stages work

A **unit** is one kind of practice at one age, such as "Magic e" at age 7. Each difficulty draws on different units:

| Difficulty | Units it uses |
| --- | --- |
| Medium | The child's age, starting with some revision from the year before |
| Intermediate | The child's age, then a year ahead |
| Expert | One and two years ahead, with more wrong answers from the start |

`js/stages.js` spreads those units over 50 stages, in five groups of ten. Units come back several times, a step harder each time, so children keep practising while new units join in.

- Every tenth stage is a challenge that mixes the nine before it.
- Two stars out of three open the next stage.
- From age 3, three stars unlock a harder version of the stage. Three stars there win a crown.
- Each age and difficulty keeps its own place, stars and crowns.

Ages 11 and 12 in `units.js` are there for the harder choices at ages 9 and 10.

## Change or add content

- **Add a word:** edit its list in `streams/<stream>/units.js` or `questions.js`. A word shown as a picture also needs an entry in `PIC` in `js/core.js`.
- **Change a unit:** edit its line in `streams/<stream>/units.js`. A line is `[skill id, title, question maker]`. Keep six lines for each age.
- **Change what a difficulty means:** edit `LEVELS` in `js/stages.js`.
- **Keep skill ids and the order of units as they are where you can.** Saved progress is stored by skill id and stage number.

Run `npm test` after any change.
