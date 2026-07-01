# Claude Code — Kickoff Prompt (start now with 150 questions)

> Put `nec_500_questions.md` in your project folder, open Claude Code there, and paste everything in the block below.

```
Build a mobile-first MCQ study + self-test web app for the Nepal Engineering Council (NEC) Computer Engineering license exam.

## DATA SOURCE
The questions live in `nec_500_questions.md` in this folder. The top of that file contains a strict PARSING SCHEMA — read it first. Each question is a block with these line-prefixed fields in order:
  ### Q{number}
  - chapter: {1-10}
  - topic: {short label}
  - question: {stem}
  - options:
    - A) ...
    - B) ...
    - C) ...
    - D) ...
  - answer: {A|B|C|D}
  - reasoning: {why correct is right / distractors wrong}
  - tip: {transferable rule for sibling questions}

Write a parser that reads this markdown and converts every question block into a structured object: { id, chapter, topic, question, options:[4], answerIndex:0-3, reasoning, tip }. Convert the answer LETTER to answerIndex (A=0,B=1,C=2,D=3). Save the parsed result to `data/questions.json` AND keep a small build/parse script (`scripts/parse-questions.js`) so I can re-run it whenever I add more questions to the markdown.

IMPORTANT: The file currently contains only 150 questions (Chapters 1–3 complete). I will append Chapters 4–10 later (up to 500 total), in the exact same format. So:
- Do NOT hardcode 500 or assume all chapters are present.
- The app must load whatever questions exist and work fine with partial data.
- Chapters with zero questions yet should still appear in the UI but show "Coming soon / 0 questions" instead of breaking.
- Re-running the parse script after I paste more questions must just work, with no code changes needed.

## TECH
Plain HTML + CSS + vanilla JS, building to static files that work by opening index.html (or a tiny `npx serve`). No backend, no database. Use localStorage for: progress (attempted/correct/wrong per chapter), bookmarked questions, test history, and theme choice. No paid APIs.

## EXAM CONTEXT
10 chapters, each equal weight. Real exam ≈ 100 MCQs, 2 hours, 50% pass mark, NO negative marking. Chapter names:
1 Basic Electrical & Electronics
2 Digital Logic & Microprocessor
3 Programming Language & Its Applications
4 Computer Organization & Embedded Systems
5 Computer Networks & Network Security
6 Theory of Computation & Computer Graphics
7 Data Structures & Algorithms, DBMS & Operating Systems
8 Software Engineering & OOAD
9 Artificial Intelligence & Neural Networks
10 Project Planning, Design & Implementation

## FEATURES / SCREENS
1) Dashboard: overall attempted/correct/wrong/accuracy + progress bar; a grid of 10 chapter cards (name, question count, your last accuracy); buttons: Study All, Test Mode, Bookmarked, Reset Progress (with confirm). Show recent test scores history.
2) Study Mode: collapsible question cards filtered by chapter or all. Tapping a card reveals 4 options; tapping an option marks it correct (green) / wrong (red) and highlights the correct one. A separate "Show reasoning & tip" toggle reveals the reasoning, plus the tip as a distinct highlighted callout (left border + subtle background). Star/bookmark icon per question. Keyword search box. Chapter filter. Pagination or lazy rendering so long lists stay smooth on mobile.
3) Test Mode: choose chapters (checkboxes, default all), question count (10/25/50/100), optional countdown timer (default 2h). Pull random shuffled questions; one-at-a-time with Next/Prev and a "Q n of N" indicator; answers hidden during the test. On submit or timeout: results screen with score, %, pass/fail vs 50%, per-chapter breakdown, and a review list showing correct answers + reasoning + tip, highlighting wrong ones. Save each attempt to localStorage.
4) Bookmarked: shows only starred questions in study-mode style.

## UI/UX (important)
- Mobile-first, fully responsive: single column on phones, large tap targets (≥44px), no horizontal scroll, sticky header; centered max-width container on desktop.
- Clean modern look: good typography, generous spacing, rounded cards, subtle borders/shadows, minimal clutter.
- Dark + light mode toggle, remembered in localStorage, default to prefers-color-scheme.
- Color semantics: green=correct, red=wrong, neutral accent=selected, distinct tip callout.
- Subtle transitions only (card expand, option select). Accessible: semantic HTML, aria labels, keyboard navigable, good contrast. Lightweight and fast.

## DELIVERABLES
- Runnable project + clear run instructions.
- The parse script + generated questions.json (from the current 150).
- README: structure, how to run, how to add more questions (paste into the .md, re-run the parse script), and how to deploy to GitHub Pages or Cloudflare Pages.
- Verify zero console errors and that the 150 questions load and all three modes work before declaring done.

Scaffold the project, write the parser, parse the current 150 questions, build the UI, then test end to end. Make reasonable choices and proceed without asking me questions.
```

## After it builds
- Run it the way the README says and test all three modes on your phone (or with your browser's mobile view).
- To add the rest later: I'll give you Chapters 4–10 in the same `.md` format. You paste them into `nec_500_questions.md`, then tell Claude Code: **"I appended more questions to the markdown — re-run the parse script and rebuild questions.json."** No other changes needed.
- Deploy free: push to GitHub → enable **GitHub Pages**, or drag the folder into **Cloudflare Pages** (which you've used before).

## Handy follow-up commands for Claude Code
- "Add a 'Weak Topics' view that ranks sub-topics (the `topic` field) by my lowest accuracy, so I know what to revise."
- "Add a daily streak / 'questions answered today' counter on the dashboard."
- "Make Test Mode able to retry only the questions I got wrong last time."
