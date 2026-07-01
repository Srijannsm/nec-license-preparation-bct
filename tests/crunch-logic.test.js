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
  const twice = CL.updateMistakes(once, 5, true); // -> {}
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
  assert.equal(ids[0], 4); // bank
  assert.equal(ids[1], 2); // wrong
  assert.equal(ids[ids.length - 1], 1); // correct is last
});

test('selectWeakSpotQuestions: respects n limit', () => {
  const ids = CL.selectWeakSpotQuestions(QS, {}, {}, 2);
  assert.equal(ids.length, 2);
});

test('selectWeakSpotQuestions: within a tier, weaker chapter first', () => {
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
