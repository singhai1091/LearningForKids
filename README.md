# Learning for Kids

An interactive learning site for children aged 1 to 10. Each child follows a path with five streams: phonics, maths, English, writing and matching. Every stream has 48 levels.

## Run it

Open `index.html` in a browser, or run `npm start` and go to http://localhost:8000. There is nothing to install or build.

Progress is saved in the browser. When the page runs as a Claude artifact, it is also saved to the viewer's own account and read aloud in a Claude voice.

## Folders

```
index.html            loads everything below, in order
css/style.css         all styling
js/core.js            shared by every stream: word pictures, random helpers, question shapes
js/levels.js          numbers the levels and adds the mixed challenges
js/app.js             screens, saved progress, grown-ups view, and how each question is played
streams/
  phonics/
  maths/
  english/
  writing/
  matching/
tests/check-levels.js makes every level many times and fails on any broken question
```

Every stream folder has the same two files:

| File | What it holds |
| --- | --- |
| `questions.js` | The words, sentences and sums, and the functions that turn them into questions |
| `levels.js` | The order of the levels, and the skill names grown-ups see |

## How levels work

| Levels | Stage |
| --- | --- |
| 1–8 | Ages 1–2 |
| 9–16 | Ages 3–4 |
| 17–24 | Ages 5–6 |
| 25–32 | Ages 7–8 |
| 33–40 | Ages 9–10 |
| 41–48 | Expert |

- A child starts at the first level for their age. Two stars out of three open the next level.
- Every eighth level is a challenge that mixes the seven before it.
- From level 9 up, three stars unlock hard mode: four more questions, more wrong answers and fewer hints. Three stars there win a crown.

## Change or add content

- **Add a word to a level:** edit its list in `streams/<stream>/levels.js` or `questions.js`. A word shown as a picture also needs an entry in `PIC` in `js/core.js`.
- **Change a level:** edit its line in `streams/<stream>/levels.js`. A line is `[skill id, level title, question maker]`. Keep seven lines per stage.
- **Keep skill ids as they are.** Saved progress is stored under them.

Run `npm test` after any change.
