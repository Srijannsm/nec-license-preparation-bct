# NEC Crunch Kit Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a Mistake Bank, weak-spot drilling, and a sprint/motivation layer (exam countdown, daily goal ring, streak, confetti, sound) to the vanilla-JS NEC MCQ app so the final 4 days of study are more effective and more fun.

**Architecture:** Pure, side-effect-free logic (mistake-streak transitions, weak-spot selection, date/streak/goal math) lives in a new `js/crunch-logic.js` written as a UMD module — it attaches `window.CrunchLogic` for the browser (loaded via a plain `<script>` so `file://` keeps working) and `module.exports` for Node so it can be unit-tested with the built-in `node:test` runner (zero dependencies). All DOM wiring, rendering, persistence, and the confetti/sound effects go into the existing IIFE in `js/app.js`, calling into `CrunchLogic`. Markup additions go in `index.html`; styles in `css/styles.css`.

**Tech Stack:** Vanilla HTML/CSS/JS, no runtime dependencies. Tests use Node's built-in `node --test` (Node 18+). Existing `localStorage` persistence pattern (`lsGet`/`lsSet`).

## Global Constraints

- No runtime dependencies; the app must keep working when opened directly via `file://` (no ES modules, no bundler, no `import`/`export` keywords in browser-loaded files).
- All changes are additive: never remove or rewrite the existing `nec.theme`, `nec.studyResults`, `nec.bookmarks`, `nec.testHistory` keys or their read/write code.
- Read every new `localStorage` key defensively (absent → documented default).
- Pure logic (no `document`, `window`, `localStorage`, `Date.now()`, or `Math.random()`) goes in `js/crunch-logic.js`; anything touching those goes in `js/app.js`.
- `js/crunch-logic.js` must be loaded **before** `js/app.js` in `index.html`.
- Fixed constants (use these exact values): mistake graduation threshold = `2` consecutive correct; default daily goal = `50`; default exam date = `'2026-07-05'`; weak-spot drill size = `25`.
- Tests require Node 18+. Add and use the npm script `test` → `node --test tests/crunch-logic.test.js`.

---

### Task 1: Test harness + Mistake Bank logic

**Files:**
- Create: `js/crunch-logic.js`
- Create: `tests/crunch-logic.test.js`
- Modify: `package.json` (add `test` script)

**Interfaces:**
- Produces:
  - `updateMistakes(mistakes: object, qid: number|string, wasCorrect: boolean) -> object` — returns a NEW object (does not mutate input). Wrong answer sets `result[qid] = 0` (enter/reset). Correct answer on a tracked qid increments its streak; at streak `2` the qid is deleted (graduated). Correct answer on an untracked qid returns an unchanged clone.
  - `mistakeCount(mistakes: object) -> number` — number of qids currently in the bank (all present keys).
  - `mistakeIds(mistakes: object) -> number[]` — the banked qids as numbers.
- The module attaches these to `window.CrunchLogic` (browser) and `module.exports` (Node) via a UMD wrapper.

- [ ] **Step 1: Write the failing test**

Create `tests/crunch-logic.test.js`:

```js
'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const CL = require('../js/crunch-logic.js');

test('updateMistakes: wrong answer enters the bank with streak 0', () => {
  const out = CL.updateMistakes({}, 5, false);
  assert.deepEqual(out, { 5: 0 });
});

test('updateMistakes: wrong answer resets an existing streak to 0', () => {
  const out = CL.updateMistakes({ 5: 1 }, 5, false);
  assert.equal(out[5], 0);
});

test('updateMistakes: one correct increments streak but stays in bank', () => {
  const out = CL.updateMistakes({ 5: 0 }, 5, true);
  assert.equal(out[5], 1);
});

test('updateMistakes: two consecutive corrects graduate (remove) the qid', () => {
  const once = CL.updateMistakes({ 5: 0 }, 5, true); // -> {5:1}
  const twice = CL.updateMistakes(once, 5, true);     // -> {}
  assert.equal(5 in twice, false);
});

test('updateMistakes: correct on untracked qid is a no-op', () => {
  const out = CL.updateMistakes({ 5: 0 }, 9, true);
  assert.deepEqual(out, { 5: 0 });
});

test('updateMistakes: does not mutate the input object', () => {
  const input = { 5: 0 };
  CL.updateMistakes(input, 5, false);
  assert.deepEqual(input, { 5: 0 });
});

test('mistakeCount / mistakeIds', () => {
  const m = { 3: 0, 7: 1 };
  assert.equal(CL.mistakeCount(m), 2);
  assert.deepEqual(CL.mistakeIds(m).sort((a, b) => a - b), [3, 7]);
  assert.equal(typeof CL.mistakeIds(m)[0], 'number');
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `node --test tests/crunch-logic.test.js`
Expected: FAIL — `Cannot find module '../js/crunch-logic.js'`.

- [ ] **Step 3: Create the module with the UMD wrapper and Mistake Bank logic**

Create `js/crunch-logic.js`:

```js
/* ============================================================
   NEC Crunch Kit — crunch-logic.js
   Pure, dependency-free logic. NO document/window/localStorage/
   Date.now()/Math.random() in here — keep it unit-testable.
   Loaded in the browser as window.CrunchLogic (plain <script>,
   file:// safe) and required in Node tests via module.exports.
   ============================================================ */
(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = factory();
  } else {
    root.CrunchLogic = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var MISTAKE_GRADUATE = 2; // consecutive corrects needed to leave the bank

  // ---- Mistake Bank ----------------------------------------
  function updateMistakes(mistakes, qid, wasCorrect) {
    var out = Object.assign({}, mistakes);
    var key = String(qid);
    if (wasCorrect) {
      if (key in out) {
        var next = out[key] + 1;
        if (next >= MISTAKE_GRADUATE) delete out[key];
        else out[key] = next;
      }
      // untracked + correct => nothing to do
    } else {
      out[key] = 0; // enter or reset
    }
    return out;
  }

  function mistakeCount(mistakes) {
    return Object.keys(mistakes || {}).length;
  }

  function mistakeIds(mistakes) {
    return Object.keys(mistakes || {}).map(Number);
  }

  return {
    MISTAKE_GRADUATE: MISTAKE_GRADUATE,
    updateMistakes: updateMistakes,
    mistakeCount: mistakeCount,
    mistakeIds: mistakeIds,
  };
});
```

- [ ] **Step 4: Add the npm test script**

Modify `package.json` — add a `test` entry to `scripts` (keep `parse` and `serve`):

```json
  "scripts": {
    "parse": "node scripts/parse-questions.js",
    "serve": "npx serve .",
    "test": "node --test tests/crunch-logic.test.js"
  },
```

- [ ] **Step 5: Run the test to verify it passes**

Run: `npm test`
Expected: PASS — all 7 tests pass.

- [ ] **Step 6: Commit** (only if the project is a git repo; this workspace is not — skip if `git status` errors)

```bash
git add js/crunch-logic.js tests/crunch-logic.test.js package.json
git commit -m "feat: mistake bank logic + node:test harness"
```

---

### Task 2: Weak-spot selection logic

**Files:**
- Modify: `js/crunch-logic.js` (add functions to the factory and its return object)
- Modify: `tests/crunch-logic.test.js` (append tests)

**Interfaces:**
- Consumes: nothing from other tasks.
- Produces:
  - `computeChapterAccuracy(questions: Q[], studyResults: {[qid]:0|1}) -> {[chapter]: {attempted, correct, accuracy}}` where `accuracy` is a 0–1 fraction (0 when unattempted).
  - `selectWeakSpotQuestions(questions: Q[], studyResults, mistakes, n: number) -> number[]` — deterministic, returns up to `n` qids ordered by priority tier (0 = in mistake bank, 1 = attempted-wrong, 2 = never attempted, 3 = attempted-correct), then by ascending chapter accuracy, then by original index. No randomness (the caller shuffles).
  - `Q` shape (existing): `{ id, chapter, topic, question, options, answerIndex, reasoning, tip }`.

- [ ] **Step 1: Write the failing tests**

Append to `tests/crunch-logic.test.js`:

```js
const QS = [
  { id: 1, chapter: 1 },
  { id: 2, chapter: 1 },
  { id: 3, chapter: 2 },
  { id: 4, chapter: 2 },
  { id: 5, chapter: 3 },
];

test('computeChapterAccuracy: fractions per chapter', () => {
  const acc = CL.computeChapterAccuracy(QS, { 1: 1, 2: 0, 3: 1 });
  assert.equal(acc[1].attempted, 2);
  assert.equal(acc[1].correct, 1);
  assert.equal(acc[1].accuracy, 0.5);
  assert.equal(acc[2].attempted, 1);
  assert.equal(acc[2].accuracy, 1);
  assert.equal(acc[3].accuracy, 0); // unattempted
});

test('selectWeakSpotQuestions: mistake-bank qids come first', () => {
  const ids = CL.selectWeakSpotQuestions(QS, {}, { 4: 0 }, 5);
  assert.equal(ids[0], 4);
});

test('selectWeakSpotQuestions: tier order bank > wrong > unseen > correct', () => {
  // q1 correct, q2 wrong, q3 unseen, q4 in bank, q5 unseen
  const ids = CL.selectWeakSpotQuestions(QS, { 1: 1, 2: 0 }, { 4: 0 }, 5);
  assert.equal(ids[0], 4);        // bank
  assert.equal(ids[1], 2);        // wrong
  assert.equal(ids[ids.length - 1], 1); // correct is last
});

test('selectWeakSpotQuestions: respects n limit', () => {
  const ids = CL.selectWeakSpotQuestions(QS, {}, {}, 2);
  assert.equal(ids.length, 2);
});

test('selectWeakSpotQuestions: within a tier, weaker chapter first', () => {
  // both unseen; ch2 accuracy 0 via a wrong sibling, ch1 accuracy 1 via a correct sibling
  const qs = [
    { id: 10, chapter: 1 }, { id: 11, chapter: 1 },
    { id: 20, chapter: 2 }, { id: 21, chapter: 2 },
  ];
  // id10 correct (ch1 acc=1), id20 wrong (ch2 acc=0); compare unseen id11 (ch1) vs id21 (ch2)
  const ids = CL.selectWeakSpotQuestions(qs, { 10: 1, 20: 0 }, {}, 4);
  const pos11 = ids.indexOf(11);
  const pos21 = ids.indexOf(21);
  assert.ok(pos21 < pos11, 'weaker chapter 2 unseen question should rank before chapter 1 unseen');
});
```

- [ ] **Step 2: Run the tests to verify they fail**

Run: `npm test`
Expected: FAIL — `CL.computeChapterAccuracy is not a function`.

- [ ] **Step 3: Implement the selection logic**

In `js/crunch-logic.js`, add these two functions inside the factory (after `mistakeIds`, before the `return`):

```js
  // ---- Weak-spot selection ---------------------------------
  function computeChapterAccuracy(questions, studyResults) {
    var acc = {};
    var i, q, r, c;
    for (i = 0; i < questions.length; i++) {
      q = questions[i];
      c = q.chapter;
      if (!acc[c]) acc[c] = { attempted: 0, correct: 0, accuracy: 0 };
      r = studyResults ? studyResults[q.id] : undefined;
      if (r === 0 || r === 1) {
        acc[c].attempted++;
        if (r === 1) acc[c].correct++;
      }
    }
    for (c in acc) {
      acc[c].accuracy = acc[c].attempted ? acc[c].correct / acc[c].attempted : 0;
    }
    return acc;
  }

  function selectWeakSpotQuestions(questions, studyResults, mistakes, n) {
    studyResults = studyResults || {};
    mistakes = mistakes || {};
    var acc = computeChapterAccuracy(questions, studyResults);
    function tier(q) {
      if (String(q.id) in mistakes) return 0;
      var r = studyResults[q.id];
      if (r === 0) return 1;          // attempted wrong
      if (r === undefined) return 2;  // never attempted
      return 3;                       // attempted correct
    }
    var scored = questions.map(function (q, idx) {
      return { id: q.id, t: tier(q), a: acc[q.chapter] ? acc[q.chapter].accuracy : 0, idx: idx };
    });
    scored.sort(function (x, y) {
      return (x.t - y.t) || (x.a - y.a) || (x.idx - y.idx);
    });
    return scored.slice(0, n).map(function (s) { return s.id; });
  }
```

Then extend the `return` object to include them:

```js
  return {
    MISTAKE_GRADUATE: MISTAKE_GRADUATE,
    updateMistakes: updateMistakes,
    mistakeCount: mistakeCount,
    mistakeIds: mistakeIds,
    computeChapterAccuracy: computeChapterAccuracy,
    selectWeakSpotQuestions: selectWeakSpotQuestions,
  };
```

- [ ] **Step 4: Run the tests to verify they pass**

Run: `npm test`
Expected: PASS — all tests (Task 1 + Task 2) pass.

- [ ] **Step 5: Commit** (skip if not a git repo)

```bash
git add js/crunch-logic.js tests/crunch-logic.test.js
git commit -m "feat: weak-spot question selection logic"
```

---

### Task 3: Sprint date / streak / goal logic

**Files:**
- Modify: `js/crunch-logic.js` (add functions + extend return)
- Modify: `tests/crunch-logic.test.js` (append tests)

**Interfaces:**
- Produces:
  - `dateKey(date: Date) -> string` — local `'YYYY-MM-DD'`.
  - `daysLeft(examDateStr: string, today: Date) -> number` — whole days from `today` (date-only) until `examDateStr`, clamped at `0`.
  - `computeStreak(dailyActivity: {[dateKey]: number}, today: Date) -> number` — consecutive days with activity ending today (or yesterday if today has none yet — a grace day so the streak doesn't read 0 before you study today).
  - `goalProgress(dailyActivity, today: Date, goal: number) -> { count, goal, pct, met }` — `pct` capped at 100.

- [ ] **Step 1: Write the failing tests**

Append to `tests/crunch-logic.test.js`:

```js
test('dateKey formats local YYYY-MM-DD', () => {
  assert.equal(CL.dateKey(new Date(2026, 6, 1)), '2026-07-01'); // month is 0-based
  assert.equal(CL.dateKey(new Date(2026, 11, 5)), '2026-12-05');
});

test('daysLeft: 4 days from Jul 1 to Jul 5', () => {
  assert.equal(CL.daysLeft('2026-07-05', new Date(2026, 6, 1)), 4);
});

test('daysLeft: clamps to 0 in the past', () => {
  assert.equal(CL.daysLeft('2026-06-30', new Date(2026, 6, 1)), 0);
});

test('daysLeft: same day is 0', () => {
  assert.equal(CL.daysLeft('2026-07-01', new Date(2026, 6, 1)), 0);
});

test('computeStreak: counts consecutive active days incl. today', () => {
  const daily = { '2026-07-01': 5, '2026-06-30': 3, '2026-06-29': 1 };
  assert.equal(CL.computeStreak(daily, new Date(2026, 6, 1)), 3);
});

test('computeStreak: breaks on a gap', () => {
  const daily = { '2026-07-01': 5, '2026-06-29': 1 }; // 06-30 missing
  assert.equal(CL.computeStreak(daily, new Date(2026, 6, 1)), 1);
});

test('computeStreak: grace when today has no activity yet', () => {
  const daily = { '2026-06-30': 3, '2026-06-29': 1 }; // today (07-01) absent
  assert.equal(CL.computeStreak(daily, new Date(2026, 6, 1)), 2);
});

test('goalProgress: count, capped pct, met flag', () => {
  const daily = { '2026-07-01': 30 };
  const gp = CL.goalProgress(daily, new Date(2026, 6, 1), 50);
  assert.equal(gp.count, 30);
  assert.equal(gp.goal, 50);
  assert.equal(gp.pct, 60);
  assert.equal(gp.met, false);

  const gp2 = CL.goalProgress({ '2026-07-01': 80 }, new Date(2026, 6, 1), 50);
  assert.equal(gp2.pct, 100); // capped
  assert.equal(gp2.met, true);
});
```

- [ ] **Step 2: Run the tests to verify they fail**

Run: `npm test`
Expected: FAIL — `CL.dateKey is not a function`.

- [ ] **Step 3: Implement the date/streak/goal logic**

In `js/crunch-logic.js`, add inside the factory (after `selectWeakSpotQuestions`, before `return`):

```js
  // ---- Sprint: dates, streak, goal -------------------------
  function dateKey(date) {
    var y = date.getFullYear();
    var m = date.getMonth() + 1;
    var d = date.getDate();
    return y + '-' + (m < 10 ? '0' + m : m) + '-' + (d < 10 ? '0' + d : d);
  }

  function parseDateKey(str) {
    var p = String(str).split('-');
    return new Date(Number(p[0]), (Number(p[1]) || 1) - 1, Number(p[2]) || 1);
  }

  function daysLeft(examDateStr, today) {
    var e = parseDateKey(examDateStr);
    var t = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    var diff = Math.round((e.getTime() - t.getTime()) / 86400000);
    return diff > 0 ? diff : 0;
  }

  function computeStreak(dailyActivity, today) {
    dailyActivity = dailyActivity || {};
    var d = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    if (!(dailyActivity[dateKey(d)] > 0)) d.setDate(d.getDate() - 1); // grace for today
    var count = 0;
    while (dailyActivity[dateKey(d)] > 0) {
      count++;
      d.setDate(d.getDate() - 1);
    }
    return count;
  }

  function goalProgress(dailyActivity, today, goal) {
    dailyActivity = dailyActivity || {};
    var g = goal > 0 ? goal : 1;
    var count = dailyActivity[dateKey(today)] || 0;
    var pctv = Math.min(100, Math.round((count / g) * 100));
    return { count: count, goal: g, pct: pctv, met: count >= g };
  }
```

Extend the `return` object to add the four public functions (keep the earlier ones):

```js
  return {
    MISTAKE_GRADUATE: MISTAKE_GRADUATE,
    updateMistakes: updateMistakes,
    mistakeCount: mistakeCount,
    mistakeIds: mistakeIds,
    computeChapterAccuracy: computeChapterAccuracy,
    selectWeakSpotQuestions: selectWeakSpotQuestions,
    dateKey: dateKey,
    daysLeft: daysLeft,
    computeStreak: computeStreak,
    goalProgress: goalProgress,
  };
```

- [ ] **Step 4: Run the tests to verify they pass**

Run: `npm test`
Expected: PASS — the full suite passes.

- [ ] **Step 5: Commit** (skip if not a git repo)

```bash
git add js/crunch-logic.js tests/crunch-logic.test.js
git commit -m "feat: sprint date/streak/goal logic"
```

---

### Task 4: State, persistence, and the answer-recording backbone

Wires `CrunchLogic` into `js/app.js`: loads the module, adds new state + `localStorage` keys, and adds one central `recordAnswer()` used by both study and test paths to update the Mistake Bank and daily activity. This has no visible UI yet; verification is via the browser console and `localStorage`.

**Files:**
- Modify: `index.html:410` (add `<script src="js/crunch-logic.js">` before `js/app.js`)
- Modify: `js/app.js` — `LS` (line 15–20), `state` (22–31), persistence helpers (near 167–175), `hydrate` (1125–1137), `handleStudyAnswer` (614–623), `finishTest` (821–863), `resetProgress` (946–961)

**Interfaces:**
- Consumes: `CrunchLogic.updateMistakes`, `mistakeCount`, `dateKey`, `goalProgress` (Tasks 1, 3).
- Produces (new functions available to later tasks, all inside the app.js IIFE):
  - `recordAnswer(qid: number, wasCorrect: boolean) -> { graduated: boolean }` — updates `state.mistakes` + `state.dailyActivity`, persists both, fires the daily-goal celebration on threshold crossing, and reports whether this answer graduated a banked question.
  - `bumpDailyActivity() -> void`
  - New state fields: `state.mistakes` (`{[qid]:streak}`), `state.dailyActivity` (`{[dateKey]:count}`), `state.settings` (`{dailyGoal, soundOn}`), `state.examDate` (string), `state.celebratedGoalKey` (transient string).
  - `celebrate(msg?: string) -> void` — placeholder in this task (shows a toast); Task 7 upgrades it to fire confetti.

- [ ] **Step 1: Load the logic module before app.js**

Modify `index.html` — the two script tags at the bottom (currently lines 410–411) become three:

```html
    <script src="data/questions.js"></script>
    <script src="js/crunch-logic.js"></script>
    <script src="js/app.js"></script>
```

- [ ] **Step 2: Add new localStorage keys**

Modify `js/app.js` `LS` object (lines 15–20) to add four keys:

```js
  const LS = {
    theme: 'nec.theme',
    study: 'nec.studyResults', // { [qid]: 0|1 }  (first attempt counts)
    bookmarks: 'nec.bookmarks', // [qid, ...]
    history: 'nec.testHistory', // [ {..}, ... ]
    mistakes: 'nec.mistakes', // { [qid]: streakSinceWrong }
    daily: 'nec.dailyActivity', // { 'YYYY-MM-DD': answeredCount }
    examDate: 'nec.examDate', // 'YYYY-MM-DD'
    settings: 'nec.settings', // { dailyGoal, soundOn }
  };
```

- [ ] **Step 3: Add new state fields**

Modify `js/app.js` `state` object (lines 22–31) — add fields after `results`:

```js
  const state = {
    data: null, // { total, chapters:[{id,name,count}], questions:[...] }
    byId: new Map(), // qid -> question
    studyResults: {}, // { qid: 0|1 }
    bookmarks: new Set(),
    history: [],
    study: { page: 1, chapter: 'all', search: '' },
    test: null, // active test session
    results: { filter: 'all', last: null },
    mistakes: {}, // { qid: streakSinceWrong }  (present => in bank)
    dailyActivity: {}, // { 'YYYY-MM-DD': answeredCount }
    settings: { dailyGoal: 50, soundOn: false },
    examDate: '2026-07-05',
    celebratedGoalKey: null, // transient: which day we already fired goal confetti for
  };
```

- [ ] **Step 4: Add persistence helpers + the recording backbone**

Modify `js/app.js` — after the existing `saveHistory` function (line 175), add:

```js
  function saveMistakes() {
    lsSet(LS.mistakes, state.mistakes);
  }
  function saveDaily() {
    lsSet(LS.daily, state.dailyActivity);
  }
  function saveSettings() {
    lsSet(LS.settings, state.settings);
  }
  function saveExamDate() {
    lsSet(LS.examDate, state.examDate);
  }

  // Placeholder celebration — Task 7 upgrades this to fire confetti.
  function celebrate(msg) {
    if (msg) toast(msg);
  }

  function bumpDailyActivity() {
    const key = CrunchLogic.dateKey(new Date());
    const prev = state.dailyActivity[key] || 0;
    const next = prev + 1;
    state.dailyActivity[key] = next;
    saveDaily();
    const goal = state.settings.dailyGoal;
    if (prev < goal && next >= goal && state.celebratedGoalKey !== key) {
      state.celebratedGoalKey = key;
      celebrate('Daily goal reached! 🎉');
    }
  }

  // Central hook for every graded answer (study + test).
  function recordAnswer(qid, wasCorrect) {
    const before = CrunchLogic.mistakeCount(state.mistakes);
    state.mistakes = CrunchLogic.updateMistakes(state.mistakes, qid, wasCorrect);
    saveMistakes();
    bumpDailyActivity();
    const after = CrunchLogic.mistakeCount(state.mistakes);
    return { graduated: wasCorrect && after < before };
  }
```

- [ ] **Step 5: Load the new keys on boot**

Modify `js/app.js` `hydrate` (lines 1125–1137) — after the existing `state.history = ...` line, add:

```js
    state.mistakes = lsGet(LS.mistakes, {}) || {};
    state.dailyActivity = lsGet(LS.daily, {}) || {};
    state.examDate = lsGet(LS.examDate, '2026-07-05') || '2026-07-05';
    state.settings = Object.assign(
      { dailyGoal: 50, soundOn: false },
      lsGet(LS.settings, {}) || {}
    );
```

- [ ] **Step 6: Hook study answers**

Modify `js/app.js` `handleStudyAnswer` (lines 614–623) to record the answer and remember graduation for Task 5's animation:

```js
  function handleStudyAnswer(card, q, chosen) {
    // Ignore if already answered (options disabled)
    if ($('.opt[disabled]', card)) return;
    markStudyAnswer(card, q, chosen);
    const correct = chosen === q.answerIndex;
    // Record first attempt only (existing behaviour)
    if (!(q.id in state.studyResults)) {
      state.studyResults[q.id] = correct ? 1 : 0;
      saveStudy();
    }
    // Crunch Kit: feed the mistake bank + daily activity every time.
    const res = recordAnswer(q.id, correct);
    if (res.graduated) card.classList.add('just-graduated'); // styled in Task 5
  }
```

- [ ] **Step 7: Hook test/drill scoring**

Modify `js/app.js` `finishTest` (the `t.questions.forEach(...)` loop at lines 827–833) to record each answered question. Replace that loop with:

```js
    t.questions.forEach((q, i) => {
      const sel = t.answers[i];
      const isCorrect = sel === q.answerIndex;
      if (isCorrect) correct++;
      if (!byChapterMap[q.chapter]) byChapterMap[q.chapter] = { correct: 0, total: 0 };
      byChapterMap[q.chapter].total++;
      if (isCorrect) byChapterMap[q.chapter].correct++;
      // Crunch Kit: only graded (non-skipped) answers feed the bank + daily count.
      if (sel !== -1) recordAnswer(q.id, isCorrect);
    });
```

- [ ] **Step 8: Clear the new progress on reset**

Modify `js/app.js` `resetProgress` (lines 953–958) — after `state.history = [];` and its saves, also clear mistakes + daily activity (leave `examDate` and `settings` — those are config, not progress):

```js
    state.studyResults = {};
    state.bookmarks = new Set();
    state.history = [];
    state.mistakes = {};
    state.dailyActivity = {};
    state.celebratedGoalKey = null;
    saveStudy();
    saveBookmarks();
    saveHistory();
    saveMistakes();
    saveDaily();
```

- [ ] **Step 9: Manual verification**

Run: `npm run serve`, open the served URL. Then:
1. Open DevTools console. Go to **Study**, answer one question **wrong**. Run `localStorage.getItem('nec.mistakes')` → expect JSON with that qid mapped to `0`.
2. Run `localStorage.getItem('nec.dailyActivity')` → expect today's date key with count `1`.
3. Answer a few more; confirm the count climbs.
4. Take a short **Test** (10 questions), submit. Confirm `nec.dailyActivity` increased by the number you actually answered and `nec.mistakes` gained entries for wrong ones.
5. From the Dashboard, **Reset** → confirm `nec.mistakes` and `nec.dailyActivity` are back to `{}` / removed, while `nec.examDate` (if set) survives.
6. Confirm no console errors and existing study/test/bookmark flows still work.

- [ ] **Step 10: Commit** (skip if not a git repo)

```bash
git add index.html js/app.js
git commit -m "feat: wire crunch-logic, answer-recording backbone, persistence"
```

---

### Task 5: Mistake Bank + Weak-spot drills (launch from Dashboard)

Adds a shared custom-test launcher, the two drill actions, their Dashboard buttons, and the "just graduated" micro-animation.

**Files:**
- Modify: `js/app.js` — refactor `startTest` (675–710) to share `beginTest`; add `drillMistakes` / `drillWeak`; extend dashboard click delegation (977–1000)
- Modify: `index.html` — add drill buttons + mistake card container to `#screen-dashboard`
- Modify: `css/styles.css` — `.just-graduated` animation + drill button/card styles

**Interfaces:**
- Consumes: `recordAnswer` (Task 4), `CrunchLogic.mistakeIds`, `CrunchLogic.selectWeakSpotQuestions`, `CrunchLogic.mistakeCount` (Tasks 1–2), existing `shuffle`, `renderRunQuestion`, `renderPalette`, `startTimer`.
- Produces:
  - `beginTest(questions: Q[], chapters: number[], opts: {timerOn?, mins?, kind?}) -> void` — sets up `state.test` and shows the run screen. `kind` defaults to `'mock'`; drills pass `'drill'`.
  - `drillMistakes() -> void`, `drillWeak() -> void`.
- Note for Task 4's history: `finishTest` currently always pushes to history. Keep that (drill results in history are acceptable and low-volume for a 4-day sprint); do NOT change it here.

- [ ] **Step 1: Extract `beginTest` and reuse it from `startTest`**

Modify `js/app.js` — replace the body of `startTest` (lines 675–710) so it delegates to a new `beginTest`:

```js
  function beginTest(questions, chapters, opts) {
    opts = opts || {};
    state.test = {
      active: true,
      questions,
      answers: new Array(questions.length).fill(-1),
      current: 0,
      chapters,
      kind: opts.kind || 'mock',
      timerOn: !!opts.timerOn,
      remaining: opts.timerOn ? opts.mins * 60 : null,
      startedAt: Date.now(),
      tick: null,
    };
    show('test-run');
    renderRunQuestion();
    renderPalette();
    if (opts.timerOn) startTimer();
    else $('#runTimer').hidden = true;
  }

  function startTest() {
    const chapters = selectedTestChapters();
    if (!chapters.length) {
      toast('Pick at least one chapter');
      return;
    }
    const pool = state.data.questions.filter((q) => chapters.includes(q.chapter));
    if (!pool.length) {
      toast('No questions in that selection');
      return;
    }
    const want = Math.min(selectedTestCount(), pool.length);
    const questions = shuffle(pool).slice(0, want);

    const timerOn = $('#testTimerOn').checked;
    let mins = parseInt($('#testTimerMins').value, 10);
    if (!Number.isFinite(mins) || mins < 1) mins = 120;

    beginTest(questions, chapters, { timerOn, mins, kind: 'mock' });
  }

  function drillMistakes() {
    const qs = shuffle(
      CrunchLogic.mistakeIds(state.mistakes)
        .map((id) => state.byId.get(id))
        .filter(Boolean)
    );
    if (!qs.length) {
      toast('Nothing to fix — nice!');
      return;
    }
    const chapters = Array.from(new Set(qs.map((q) => q.chapter))).sort((a, b) => a - b);
    beginTest(qs, chapters, { timerOn: false, kind: 'drill' });
  }

  function drillWeak() {
    const ids = CrunchLogic.selectWeakSpotQuestions(
      state.data.questions,
      state.studyResults,
      state.mistakes,
      25
    );
    const qs = shuffle(ids.map((id) => state.byId.get(id)).filter(Boolean));
    if (!qs.length) {
      toast('No questions available to drill');
      return;
    }
    const chapters = Array.from(new Set(qs.map((q) => q.chapter))).sort((a, b) => a - b);
    beginTest(qs, chapters, { timerOn: false, kind: 'drill' });
  }
```

- [ ] **Step 2: Add the Dashboard drill buttons + mistake card to the markup**

Modify `index.html` — inside `#screen-dashboard`, insert this block immediately after the `<div class="action-row">…</div>` primary-actions block (after line 221, before `<h2 class="section-title">Chapters</h2>`):

```html
        <!-- Crunch Kit: drills -->
        <div class="drill-row">
          <button class="btn btn-primary" data-action="drill-weak">
            <svg class="icon" aria-hidden="true" focusable="false"><use href="#i-play" /></svg>
            Drill weak spots
          </button>
          <button class="btn btn-primary" id="drillMistakesBtn" data-action="drill-mistakes">
            <svg class="icon" aria-hidden="true" focusable="false"><use href="#i-alert" /></svg>
            Fix mistakes
          </button>
        </div>
```

- [ ] **Step 3: Wire the drill buttons in the dashboard delegation**

Modify `js/app.js` dashboard click handler (lines 977–1000) — add two branches inside the existing `if/else` chain (e.g. after the `reset` branch, before the `study-chapter` branch):

```js
      } else if (action === 'drill-weak') {
        drillWeak();
      } else if (action === 'drill-mistakes') {
        drillMistakes();
```

- [ ] **Step 4: Show the mistake count on the button + style everything**

Modify `js/app.js` `renderDashboard` (add near the end, before `renderHistory();` at line 443):

```js
    // Crunch Kit: reflect mistake-bank size on the button
    const mc = CrunchLogic.mistakeCount(state.mistakes);
    const mb = $('#drillMistakesBtn');
    if (mb) {
      mb.lastChild.textContent = mc ? ` Fix mistakes (${mc})` : ' Fix mistakes';
      mb.disabled = mc === 0;
    }
```

Note: `mb.lastChild` is the trailing text node after the `<svg>` — matches the markup in Step 2 (icon then text).

Add to `css/styles.css` (end of file):

```css
/* ===== Crunch Kit: drills ===== */
.drill-row {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-bottom: 1rem;
}
.drill-row .btn {
  flex: 1 1 12rem;
}
.drill-row .btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
@keyframes graduatePulse {
  0% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.5); }
  100% { box-shadow: 0 0 0 12px rgba(34, 197, 94, 0); }
}
.q-card.just-graduated {
  animation: graduatePulse 0.7s ease-out;
}
```

- [ ] **Step 5: Manual verification**

Run: `npm run serve`, open the app.
1. Answer several Study questions wrong → return to Dashboard → **Fix mistakes (N)** shows the count and is enabled.
2. Click **Fix mistakes** → a drill starts containing only those questions. Answer them all correctly, submit; run it again — the bank shrinks (each needs 2 correct to graduate). When empty, the button reads "Fix mistakes" and is disabled.
3. Click **Drill weak spots** → a 25-question test launches skewed to weak/unseen chapters (spot-check that questions from your lowest-accuracy or untouched chapters appear).
4. In Study, answer a banked question correctly enough to graduate it and confirm the green pulse animation plays on the card.
5. Confirm normal Test Mode still works.

- [ ] **Step 6: Commit** (skip if not a git repo)

```bash
git add index.html js/app.js css/styles.css
git commit -m "feat: mistake bank + weak-spot drills"
```

---

### Task 6: Sprint dashboard — countdown, goal ring, streak, settings

**Files:**
- Modify: `index.html` — add the sprint card to the top of `#screen-dashboard`
- Modify: `js/app.js` — add `renderSprint` + `ringHTML`; call `renderSprint()` from `renderDashboard`; add a `change` delegation on `#screen-dashboard` for the settings inputs
- Modify: `css/styles.css` — sprint card, countdown, ring styles

**Interfaces:**
- Consumes: `CrunchLogic.daysLeft`, `goalProgress`, `computeStreak`, `mistakeCount` (Tasks 1, 3); `saveExamDate`, `saveSettings` (Task 4).
- Produces: `renderSprint() -> void`, `ringHTML(pct, count, goal, streak) -> string`.

- [ ] **Step 1: Add the sprint card markup**

Modify `index.html` — insert immediately after `<h1 id="dash-title" class="screen-title">Dashboard</h1>` (line 183), before the `<div class="stats-grid">`:

```html
        <!-- Crunch Kit: sprint card -->
        <div class="card sprint-card">
          <div class="sprint-top">
            <div class="countdown" id="examCountdown"></div>
            <div class="goal-ring" id="goalRing"></div>
          </div>
          <details class="sprint-settings">
            <summary>Sprint settings</summary>
            <div class="sprint-settings-body">
              <div class="field inline-field">
                <label for="examDateInput">Exam date</label>
                <input type="date" id="examDateInput" class="input input-sm" />
              </div>
              <div class="field inline-field">
                <label for="goalInput">Daily goal (questions)</label>
                <input type="number" id="goalInput" class="input input-sm" min="1" max="500" inputmode="numeric" />
              </div>
              <label class="switch-row">
                <input type="checkbox" id="soundToggle" />
                <span>Answer sounds (Study mode)</span>
              </label>
            </div>
          </details>
        </div>
```

- [ ] **Step 2: Implement `renderSprint` and `ringHTML`**

Modify `js/app.js` — add these functions just before `renderDashboard` (line 379):

```js
  function ringHTML(pctVal, count, goal, streak) {
    const R = 34;
    const C = 2 * Math.PI * R;
    const off = C * (1 - Math.min(100, pctVal) / 100);
    return (
      '<svg class="ring" viewBox="0 0 80 80" width="80" height="80" aria-hidden="true">' +
      '<circle class="ring-bg" cx="40" cy="40" r="' + R + '"></circle>' +
      '<circle class="ring-fg" cx="40" cy="40" r="' + R + '" ' +
      'stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '"></circle>' +
      '</svg>' +
      '<div class="ring-center"><div class="ring-count">' + count + '/' + goal + '</div>' +
      '<div class="ring-streak">🔥 ' + streak + 'd</div></div>'
    );
  }

  function renderSprint() {
    const today = new Date();
    const dleft = CrunchLogic.daysLeft(state.examDate, today);
    $('#examCountdown').innerHTML =
      '<div class="cd-num">' + dleft + '</div>' +
      '<div class="cd-label">day' + (dleft === 1 ? '' : 's') + ' to exam</div>';

    const gp = CrunchLogic.goalProgress(state.dailyActivity, today, state.settings.dailyGoal);
    const streak = CrunchLogic.computeStreak(state.dailyActivity, today);
    $('#goalRing').innerHTML = ringHTML(gp.pct, gp.count, gp.goal, streak);
    $('#goalRing').setAttribute('title', gp.count + ' of ' + gp.goal + ' answered today');

    // Settings inputs reflect current state
    $('#examDateInput').value = state.examDate;
    $('#goalInput').value = state.settings.dailyGoal;
    $('#soundToggle').checked = !!state.settings.soundOn;
  }
```

- [ ] **Step 3: Call `renderSprint` from the dashboard**

Modify `js/app.js` `renderDashboard` — add `renderSprint();` as the first line of the function body (right after `function renderDashboard() {`, before `const s = overallStats();`).

- [ ] **Step 4: Wire the settings inputs (change delegation)**

Modify `js/app.js` `wireEvents` — after the existing dashboard `click` listener block (after line 1000), add a `change` listener on the same stable container (the inputs are re-created each render, so delegate):

```js
    // Dashboard sprint settings (inputs are re-rendered, so delegate)
    $('#screen-dashboard').addEventListener('change', (e) => {
      if (e.target.id === 'examDateInput') {
        if (e.target.value) {
          state.examDate = e.target.value;
          saveExamDate();
          renderSprint();
        }
      } else if (e.target.id === 'goalInput') {
        const v = parseInt(e.target.value, 10);
        if (Number.isFinite(v) && v > 0) {
          state.settings.dailyGoal = v;
          saveSettings();
          renderSprint();
        }
      } else if (e.target.id === 'soundToggle') {
        state.settings.soundOn = e.target.checked;
        saveSettings();
      }
    });
```

- [ ] **Step 5: Style the sprint card**

Add to `css/styles.css` (end of file):

```css
/* ===== Crunch Kit: sprint card ===== */
.sprint-card {
  margin-bottom: 1rem;
}
.sprint-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}
.countdown {
  display: flex;
  flex-direction: column;
  line-height: 1;
}
.cd-num {
  font-size: 2.6rem;
  font-weight: 800;
  color: var(--accent, #3056d3);
}
.cd-label {
  font-size: 0.85rem;
  opacity: 0.75;
  margin-top: 0.25rem;
}
.goal-ring {
  position: relative;
  width: 80px;
  height: 80px;
  flex: 0 0 auto;
}
.ring-bg {
  fill: none;
  stroke: rgba(128, 128, 128, 0.22);
  stroke-width: 8;
}
.ring-fg {
  fill: none;
  stroke: var(--accent, #3056d3);
  stroke-width: 8;
  stroke-linecap: round;
  transform: rotate(-90deg);
  transform-origin: 50% 50%;
  transition: stroke-dashoffset 0.5s ease;
}
.ring-center {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}
.ring-count {
  font-size: 0.9rem;
  font-weight: 700;
}
.ring-streak {
  font-size: 0.7rem;
  opacity: 0.8;
}
.sprint-settings {
  margin-top: 0.75rem;
  font-size: 0.9rem;
}
.sprint-settings summary {
  cursor: pointer;
  opacity: 0.8;
}
.sprint-settings-body {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  margin-top: 0.6rem;
}
```

- [ ] **Step 6: Manual verification**

Run: `npm run serve`, open the app.
1. Dashboard shows "**4 days to exam**" (today is 2026-07-01; default exam 2026-07-05).
2. The ring shows `today's count / 50` and a 🔥 streak; answering questions and returning to the Dashboard advances the ring fill and count.
3. Open **Sprint settings**: change the exam date → countdown updates; change the daily goal → ring denominator updates; toggle sound → persists (verify `localStorage.getItem('nec.settings')`).
4. Reload the page → exam date, goal, and sound toggle persist.

- [ ] **Step 7: Commit** (skip if not a git repo)

```bash
git add index.html js/app.js css/styles.css
git commit -m "feat: sprint dashboard (countdown, goal ring, streak, settings)"
```

---

### Task 7: Delight — confetti, mock-pass/goal celebration, answer sound, feedback pulse

**Files:**
- Modify: `js/app.js` — upgrade `celebrate` to fire confetti; add `launchConfetti` + `beep`; fire confetti on mock pass; play sound on study answers
- Modify: `css/styles.css` — confetti canvas + study option feedback pulse

**Interfaces:**
- Consumes: `state.settings.soundOn` (Task 4), `celebrate` (Task 4), `finishTest` record (existing).
- Produces: `launchConfetti() -> void`, `beep(ok: boolean) -> void`. Upgrades `celebrate(msg?)` to call `launchConfetti()`.

- [ ] **Step 1: Add confetti + sound helpers and upgrade `celebrate`**

Modify `js/app.js` — replace the placeholder `celebrate` from Task 4 with the full version and add the two helpers next to it:

```js
  function celebrate(msg) {
    if (msg) toast(msg);
    launchConfetti();
  }

  function launchConfetti() {
    const canvas = document.createElement('canvas');
    canvas.className = 'confetti-canvas';
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    const colors = ['#3056d3', '#22c55e', '#f59e0b', '#ef4444', '#a855f7'];
    const N = 90;
    const parts = [];
    for (let i = 0; i < N; i++) {
      parts.push({
        x: canvas.width / 2 + (Math.random() - 0.5) * 120,
        y: canvas.height / 3,
        vx: (Math.random() - 0.5) * 10,
        vy: Math.random() * -9 - 4,
        size: 4 + Math.random() * 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.3,
      });
    }
    const start = Date.now();
    const DURATION = 1400;
    function frame() {
      const t = Date.now() - start;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      parts.forEach((p) => {
        p.vy += 0.35; // gravity
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, 1 - t / DURATION);
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      });
      if (t < DURATION) requestAnimationFrame(frame);
      else canvas.remove();
    }
    requestAnimationFrame(frame);
  }

  let audioCtx = null;
  function beep(ok) {
    if (!state.settings.soundOn) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = 'sine';
      o.frequency.value = ok ? 660 : 220;
      o.connect(g);
      g.connect(audioCtx.destination);
      const now = audioCtx.currentTime;
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.18, now + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
      o.start(now);
      o.stop(now + 0.2);
    } catch (e) {
      /* audio unavailable — ignore */
    }
  }
```

- [ ] **Step 2: Fire confetti when a mock is passed**

Modify `js/app.js` `finishTest` — after `renderResults(record);` and `show('results');` (around line 862), add:

```js
    if (record.pass) celebrate();
```

- [ ] **Step 3: Play a sound on each study answer**

Modify `js/app.js` `handleStudyAnswer` (updated in Task 4) — add a `beep(correct);` call right after `const correct = chosen === q.answerIndex;`:

```js
    const correct = chosen === q.answerIndex;
    beep(correct);
```

- [ ] **Step 4: Confetti canvas + study feedback pulse styles**

Add to `css/styles.css` (end of file):

```css
/* ===== Crunch Kit: delight ===== */
.confetti-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 9999;
}
@keyframes answerPop {
  0% { transform: scale(1); }
  40% { transform: scale(1.04); }
  100% { transform: scale(1); }
}
.opt-list .opt.is-correct,
.opt-list .opt.is-wrong {
  animation: answerPop 0.28s ease-out;
}
@media (prefers-reduced-motion: reduce) {
  .opt-list .opt.is-correct,
  .opt-list .opt.is-wrong,
  .q-card.just-graduated {
    animation: none;
  }
}
```

- [ ] **Step 5: Manual verification**

Run: `npm run serve`, open the app.
1. Take a short Test and score ≥ 50% → confetti bursts over the Results screen; score < 50% → no confetti.
2. In Sprint settings, set the daily goal low (e.g. 3), enable **Answer sounds**, then answer questions in Study: each answer plays a tone (higher = correct), and crossing the goal fires confetti + a "Daily goal reached!" toast once.
3. Disable sounds → no tones. Study option selection shows the subtle pop animation.
4. With OS "reduce motion" enabled, the pop/graduation animations are suppressed (confetti still allowed — it's opt-in via passing/goal).

- [ ] **Step 6: Commit** (skip if not a git repo)

```bash
git add js/app.js css/styles.css
git commit -m "feat: confetti, celebration, answer sound, feedback pulse"
```

---

## Notes for the implementer

- **Not a git repo:** this workspace is not currently under git, so the `git commit` steps will fail. Either skip them or run `git init` first. The plan is written so each task is still an independent, testable checkpoint without commits.
- **Load order matters:** `js/crunch-logic.js` must stay before `js/app.js` in `index.html`, or `CrunchLogic` will be undefined at boot.
- **`file://` vs `http://`:** the app works both ways (it falls back to `window.NEC_DATA`). `npm run serve` is the most reliable for manual verification.
- **Tests cover the risky logic** (streak transitions, weak-spot ranking, date math). UI/confetti/sound are verified manually — adding a DOM test harness is deliberately out of scope for the 4-day window.
