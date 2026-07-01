# NEC Computer Engineering — MCQ Study & Test App

A mobile-first, offline-friendly web app to **study** and **self-test** for the
Nepal Engineering Council (NEC) Computer Engineering license exam.

- Plain **HTML + CSS + vanilla JS** — no framework, no backend, no database.
- All progress (study results, bookmarks, test history, theme) is stored in your
  browser via **localStorage**.
- Works by simply opening `index.html`, or via a tiny static server.
- Designed for **partial data**: it loads whatever questions exist. Chapters with
  no questions yet show *“Coming soon”* instead of breaking.

> The exam: 10 equally-weighted chapters, ~100 MCQs, 2 hours, **50% pass mark,
> no negative marking**. The app mirrors these defaults.

---

## Quick start

### Option A — just open it
Double-click **`index.html`**. Questions are bundled in `data/questions.js`
(a small JS wrapper), so the app runs straight from the file system.

### Option B — run a local server (recommended)
A server avoids all `file://` quirks and is closest to how it will be deployed:

```bash
npx serve .
# then open the printed URL, e.g. http://localhost:3000
```

(Any static server works — `python -m http.server`, the VS Code “Live Server”
extension, etc.)

---

## Adding more questions

1. Open **`nec_500_questions.md`** and paste your new questions at the bottom,
   using the **exact same format** described in the file’s `PARSING SCHEMA`
   section. Each block looks like:

   ```
   ### Q151
   - chapter: 4
   - topic: Pipelining
   - question: ...
   - options:
     - A) ...
     - B) ...
     - C) ...
     - D) ...
   - answer: B
   - reasoning: ...
   - tip: ...
   ```

2. Re-run the parser:

   ```bash
   node scripts/parse-questions.js
   # or: npm run parse
   ```

3. Refresh the app. **No code changes needed** — new questions and newly-filled
   chapters appear automatically.

The parser is tolerant: it skips the schema example and any incomplete blocks,
de-duplicates by id, and prints a per-chapter count report. It never assumes all
10 chapters or all 500 questions are present.

---

## Project structure

```
NEC-mcq-app/
├── index.html              # App shell: header, tabs, all screens
├── css/
│   └── styles.css          # Mobile-first styles, light/dark themes
├── js/
│   └── app.js              # All app logic (router, study, test, storage)
├── data/
│   ├── questions.json      # Generated structured data (the deliverable format)
│   └── questions.js        # Generated JS wrapper (window.NEC_DATA) for file://
├── scripts/
│   └── parse-questions.js  # Markdown -> JSON/JS parser (re-runnable)
├── nec_500_questions.md    # SOURCE OF TRUTH — the question bank (you edit this)
├── package.json
└── README.md
```

### Parsed question shape

```jsonc
{
  "id": 1,
  "chapter": 1,
  "topic": "Kirchhoff's laws",
  "question": "According to KCL, the algebraic sum of currents at a node is:",
  "options": ["Maximum", "Zero", "Infinite", "Equal to voltage"],
  "answerIndex": 1,            // answer letter B -> index 1 (A=0,B=1,C=2,D=3)
  "reasoning": "KCL states ...",
  "tip": "KCL = current at a node sums to zero ..."
}
```

---

## Features

**Dashboard** — overall attempted / correct / wrong / accuracy with a progress
bar; a grid of 10 chapter cards (name, question count, your accuracy); quick
actions (Study All, Test Mode, Bookmarked, Reset Progress with confirmation);
and a recent test-score history.

**Study Mode** — collapsible question cards filtered by chapter or all. Tap a
card to reveal the four options; tap an option to see correct (green) / wrong
(red) with the right answer highlighted. A separate **Show reasoning & tip**
toggle reveals the explanation plus the tip in a distinct callout. Star to
bookmark, keyword search, chapter filter, and lazy “Load more” rendering for
smooth scrolling on mobile.

**Test Mode** — pick chapters (checkboxes, all by default), question count
(10 / 25 / 50 / 100), and an optional countdown timer (default 2h). Questions are
randomly shuffled and shown one at a time with Prev/Next, a “Q n of N” indicator,
and a question navigator. Answers stay hidden until you submit (or time runs
out). The results screen shows score, %, pass/fail vs 50%, a per-chapter
breakdown, and a full review with correct answers + reasoning + tip. Every
attempt is saved to history.

**Bookmarked** — all your starred questions in the same study-card style.

**Look & feel** — mobile-first and fully responsive (single column on phones,
centered max-width on desktop), large ≥44px tap targets, sticky header, rounded
cards with subtle shadows, light/dark mode (remembered, defaults to your OS
preference), semantic colors (green/red/accent + tip callout), subtle
transitions, semantic HTML with ARIA labels and keyboard navigation.

### Keyboard shortcuts (during a test)
- `1`–`4` — select option A–D
- `←` / `→` — previous / next question

---

## Resetting / data

All state lives under `nec.*` keys in `localStorage`:
`nec.theme`, `nec.studyResults`, `nec.bookmarks`, `nec.testHistory`.
Use **Reset Progress** on the dashboard (with confirmation) to clear everything,
or clear site data in your browser.

---

## Deploying

This is a fully static site — host the folder as-is.

### GitHub Pages
1. Push the project to a GitHub repo.
2. Repo **Settings → Pages**.
3. **Source:** *Deploy from a branch*; pick `main` and `/ (root)`; Save.
4. Your app is served at `https://<user>.github.io/<repo>/`.

   (Make sure `data/`, `css/`, `js/` are committed. No build step is required —
   `questions.json`/`questions.js` are committed artifacts.)

### Cloudflare Pages
1. **Create a project → Connect to Git** (or **Direct Upload** the folder).
2. Framework preset: **None**.
3. Build command: *(leave empty)*. Build output directory: `/` (root).
4. Deploy.

Because there’s no backend, no environment variables or functions are needed on
either platform.

---

## License

MIT.
