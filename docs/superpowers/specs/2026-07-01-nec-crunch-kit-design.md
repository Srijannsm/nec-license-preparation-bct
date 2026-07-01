# NEC Crunch Kit — Design Spec

- **Date:** 2026-07-01
- **Status:** Approved
- **Context:** Personal NEC (Nepal Engineering Council) Computer Engineering exam prep app. Exam is **2026-07-05** (4 days out). Goal: make the final-days study more effective *and* less of a slog.
- **Scope decision:** "Crunch Kit" — three high-ROI, fast-to-build features. Explicitly deferring the full gamification overhaul (see Non-Goals).

## Goals

Address the user's three stated pains for a 4-day crunch:
1. **Forgetting what was studied** → Mistake Bank + weak-spot drilling (stop re-studying what's already known; hammer what isn't).
2. **Inconsistent studying** → Sprint mode: daily goal ring, streak, exam countdown.
3. **Boredom/repetition** → Delight: confetti, snappier feedback, optional sound.

## Constraints

- Vanilla HTML/CSS/JS, **no dependencies**, must keep working over `file://` (no ES modules / bundler).
- All changes **additive** — must not break existing `nec.studyResults`, `nec.bookmarks`, `nec.testHistory`, or `nec.theme`.
- Reuse existing state (`state` object in `js/app.js`), the `show(screen)` router, and the existing test-run flow (`startTest` → `renderRunQuestion` → `submitTest` → `renderResults`).

## Data Model (new `localStorage` keys)

| Key | Shape | Meaning |
|-----|-------|---------|
| `nec.mistakes` | `{ [qid]: streak }` | Question enters on a wrong answer (`streak: 0`); correct answers bump `streak`; at **2** it graduates and is deleted. |
| `nec.dailyActivity` | `{ "YYYY-MM-DD": count }` | Every graded answer (study + test) increments today's count. |
| `nec.examDate` | ISO date string | Defaults to `2026-07-05`. Drives the countdown. |
| `nec.settings` | `{ dailyGoal: 50, soundOn: false }` | User-tunable. |

No migration needed; all keys are read defensively (absent → sensible default).

## Feature 1 — Mistake Bank ("Fix Your Mistakes")

- **Capture:** any wrong answer, in a study card *or* in test review, upserts the qid into `nec.mistakes` with `streak: 0`. A correct answer on a tracked question increments its `streak`; reaching `2` deletes it (graduated) with a small "Mastered ✓" micro-animation.
- **Dashboard card:** `Mistake Bank — N to fix` + **Drill mistakes** button.
- **Drill:** shuffled session over only the banked qids, reusing the existing test-run UI. Empty state: "Nothing to fix — nice."

## Feature 2 — Drill My Weak Spots

- Dashboard button **Drill weak spots** → builds an `N`-question set (default 25) and launches via the existing `startTest` flow.
- **Selection weighting (priority order):**
  1. Lowest-accuracy chapters first (from existing per-chapter accuracy computation).
  2. Never-attempted questions.
  3. Questions currently in the Mistake Bank.
- Fill up to `N`, shuffle, launch.

## Feature 3 — Sprint Mode + Delight

- **Exam countdown:** prominent "*N* days left" banner on the dashboard from `nec.examDate`.
- **Daily goal ring:** circular progress (today's answered count vs. `dailyGoal`), fills as you answer. Flame + "Day *X* streak" derived from consecutive active days in `nec.dailyActivity`.
- **Delight (all vanilla; one small canvas confetti function):**
  - Confetti on passing a mock and on hitting the daily goal.
  - Snappier answer feedback: subtle pulse/scale on the selected option (green correct / red wrong).
  - Optional short correct/wrong sound, **off by default**, toggled via `nec.settings.soundOn`.

## Architecture / Where It Lives

- New logic added to `js/app.js` in a clearly-commented **"Crunch Kit"** section (preserves the single-script, no-modules setup; avoids `file://` breakage).
- New screens/renders follow the existing `show()` + render-function pattern.
- `css/styles.css` gains a small block for the countdown banner, goal ring, graduation micro-animation, and confetti canvas.
- Answer-grading hooks (study + test) are the single integration point that feeds Mistake Bank *and* daily activity — implement once, call from both paths.

## Non-Goals (deferred until after the exam)

XP/levels, badges, leaderboards, spaced-repetition intervals, extra game modes (survival/rapid-fire/flashcards), push notifications/reminders, backend/accounts, question images.

## Success Criteria

- Wrong answers reliably appear in the Mistake Bank and graduate after 2 corrects.
- "Drill weak spots" produces a set skewed to low-accuracy chapters + unseen + banked questions.
- Dashboard shows correct days-left countdown and a daily ring that fills with activity.
- Confetti fires on mock pass and daily-goal completion; no regressions to existing study/test/bookmark flows; app still runs from `file://`.
