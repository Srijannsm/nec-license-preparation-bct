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
      if (r === 0) return 1; // attempted wrong
      if (r === undefined) return 2; // never attempted
      return 3; // attempted correct
    }
    var scored = questions.map(function (q, idx) {
      return { id: q.id, t: tier(q), a: acc[q.chapter] ? acc[q.chapter].accuracy : 0, idx: idx };
    });
    scored.sort(function (x, y) {
      return x.t - y.t || x.a - y.a || x.idx - y.idx;
    });
    return scored.slice(0, n).map(function (s) {
      return s.id;
    });
  }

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
});
