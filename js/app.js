/* ============================================================
   NEC MCQ App — app.js  (vanilla JS, no dependencies)
   ============================================================ */
(function () {
  'use strict';

  // ---------------------------------------------------------
  // Constants & state
  // ---------------------------------------------------------
  const PASS_MARK = 0.5; // 50% pass
  const STUDY_PAGE = 20; // questions rendered per "page" in study/bookmarks
  const MAX_HISTORY = 25;
  const LETTERS = ['A', 'B', 'C', 'D'];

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

  // ---------------------------------------------------------
  // Small utilities
  // ---------------------------------------------------------
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Inline SVG icon referencing the sprite in index.html.
  function icon(name, cls) {
    return (
      '<svg class="icon' +
      (cls ? ' ' + cls : '') +
      '" aria-hidden="true" focusable="false"><use href="#i-' +
      name +
      '"/></svg>'
    );
  }

  function lsGet(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw == null ? fallback : JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }
  function lsSet(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      /* storage full / disabled — fail silently */
    }
  }

  function chapterName(id) {
    const c = state.data.chapters.find((c) => c.id === id);
    return c ? c.name : 'Chapter ' + id;
  }

  function pct(n, d) {
    return d > 0 ? Math.round((n / d) * 100) : 0;
  }

  // Fisher–Yates shuffle (returns a new array)
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  let toastTimer = null;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.hidden = false;
    // force reflow so the transition runs
    void el.offsetWidth;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove('is-show');
      setTimeout(() => (el.hidden = true), 220);
    }, 2200);
  }

  // Promise-based confirm modal
  function confirmModal(title, body, confirmLabel) {
    return new Promise((resolve) => {
      const backdrop = $('#modalBackdrop');
      $('#modalTitle').textContent = title;
      $('#modalBody').textContent = body;
      const confirmBtn = $('#modalConfirm');
      const cancelBtn = $('#modalCancel');
      confirmBtn.textContent = confirmLabel || 'Confirm';
      const prevFocus = document.activeElement; // restore on close
      backdrop.hidden = false;

      function cleanup(result) {
        backdrop.hidden = true;
        confirmBtn.removeEventListener('click', onConfirm);
        cancelBtn.removeEventListener('click', onCancel);
        backdrop.removeEventListener('click', onBackdrop);
        document.removeEventListener('keydown', onKey);
        if (prevFocus && typeof prevFocus.focus === 'function') prevFocus.focus();
        resolve(result);
      }
      const onConfirm = () => cleanup(true);
      const onCancel = () => cleanup(false);
      const onBackdrop = (e) => {
        if (e.target === backdrop) cleanup(false);
      };
      // Escape closes; Tab is trapped between the two dialog buttons.
      const onKey = (e) => {
        if (e.key === 'Escape') {
          cleanup(false);
          return;
        }
        if (e.key === 'Tab') {
          const first = cancelBtn;
          const last = confirmBtn;
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          } else if (document.activeElement !== first && document.activeElement !== last) {
            e.preventDefault();
            first.focus();
          }
        }
      };
      confirmBtn.addEventListener('click', onConfirm);
      cancelBtn.addEventListener('click', onCancel);
      backdrop.addEventListener('click', onBackdrop);
      document.addEventListener('keydown', onKey);
      confirmBtn.focus();
    });
  }

  // ---------------------------------------------------------
  // Persistence-derived stats
  // ---------------------------------------------------------
  function saveStudy() {
    lsSet(LS.study, state.studyResults);
  }
  function saveBookmarks() {
    lsSet(LS.bookmarks, Array.from(state.bookmarks));
  }
  function saveHistory() {
    lsSet(LS.history, state.history);
  }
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

  // Toast + a burst of confetti.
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

  // Overall study stats from studyResults
  function overallStats() {
    let attempted = 0;
    let correct = 0;
    for (const qid in state.studyResults) {
      if (!state.byId.has(Number(qid))) continue; // ignore stale ids
      attempted++;
      if (state.studyResults[qid] === 1) correct++;
    }
    return { attempted, correct, wrong: attempted - correct };
  }

  // Per-chapter study stats
  function chapterStats(chapterId) {
    let attempted = 0;
    let correct = 0;
    for (const qid in state.studyResults) {
      const q = state.byId.get(Number(qid));
      if (!q || q.chapter !== chapterId) continue;
      attempted++;
      if (state.studyResults[qid] === 1) correct++;
    }
    return { attempted, correct };
  }

  // ---------------------------------------------------------
  // Routing
  // ---------------------------------------------------------
  const SCREENS = ['dashboard', 'study', 'test', 'bookmarks', 'test-run', 'results'];
  const TAB_FOR = {
    dashboard: 'dashboard',
    study: 'study',
    test: 'test',
    bookmarks: 'bookmarks',
    'test-run': 'test',
    results: 'test',
  };

  function show(screen) {
    SCREENS.forEach((s) => {
      const el = $('#screen-' + s);
      if (el) el.hidden = s !== screen;
    });
    // tab highlight
    $$('.tab').forEach((t) => {
      const on = t.dataset.screen === TAB_FOR[screen];
      if (on) t.setAttribute('aria-current', 'page');
      else t.removeAttribute('aria-current');
    });
    window.scrollTo(0, 0);

    if (screen === 'dashboard') renderDashboard();
    if (screen === 'study') renderStudy();
    if (screen === 'bookmarks') renderBookmarks();
    if (screen === 'test') renderTestSetup();
  }

  // Guard: leaving an in-progress test
  async function navigate(screen) {
    if (state.test && state.test.active && screen !== 'test-run') {
      const ok = await confirmModal(
        'Leave the test?',
        'Your current test is in progress and will be discarded. Continue?',
        'Leave test'
      );
      if (!ok) return;
      endTest(false);
    }
    show(screen);
  }

  // ---------------------------------------------------------
  // Theme
  // ---------------------------------------------------------
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    lsSet(LS.theme, theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#151b26' : '#3056d3');
  }
  function toggleTheme() {
    const cur = document.documentElement.getAttribute('data-theme');
    applyTheme(cur === 'dark' ? 'light' : 'dark');
  }

  // ---------------------------------------------------------
  // Question card rendering (shared: study, bookmarks, results review)
  // ---------------------------------------------------------
  // mode: 'study' | 'review'
  function questionCardHTML(q, opts) {
    opts = opts || {};
    const mode = opts.mode || 'study';
    const starred = state.bookmarks.has(q.id);
    const tagsHTML =
      `<span class="q-tag q-tag-ch">Ch ${q.chapter}</span>` +
      `<span class="q-tag">${esc(q.topic)}</span>`;

    let reviewFlag = '';
    if (mode === 'review') {
      const sel = opts.selectedIndex;
      if (sel == null || sel === -1) {
        reviewFlag = '<span class="review-flag is-skipped">Skipped</span>';
      } else if (sel === q.answerIndex) {
        reviewFlag = '<span class="review-flag is-correct">Correct</span>';
      } else {
        reviewFlag = '<span class="review-flag is-wrong">Wrong</span>';
      }
    }

    const openClass = mode === 'review' ? ' is-open' : '';
    // Skipped questions get a neutral border (matching the grey "Skipped" badge),
    // not a red "wrong" border, so the card chrome agrees with the badge.
    const sel = opts.selectedIndex;
    const isSkipped = sel == null || sel === -1;
    const cardStateClass =
      mode !== 'review' || isSkipped
        ? ''
        : sel === q.answerIndex
        ? ' review-correct'
        : ' review-wrong';

    return `
      <article class="q-card${openClass}${cardStateClass}" data-qid="${q.id}">
        <div class="q-head" ${mode === 'study' ? 'role="button" tabindex="0" aria-expanded="false" data-act="toggle-card"' : ''}>
          <div class="q-head-main">
            <div class="q-tags">${tagsHTML} ${reviewFlag}</div>
            <div class="q-stem">${esc(q.question)}</div>
          </div>
          <div class="q-head-actions">
            <button class="star-btn ${starred ? 'is-on' : ''}" data-act="star"
              aria-label="${starred ? 'Remove bookmark' : 'Bookmark this question'}"
              aria-pressed="${starred}" title="Bookmark">${icon('star')}</button>
            ${mode === 'study' ? '<span class="chevron" aria-hidden="true">' + icon('chevron-down') + '</span>' : ''}
          </div>
        </div>
        <div class="q-body">
          ${optionsHTML(q, opts)}
          <button class="reveal-toggle" data-act="reveal" aria-expanded="false">
            Show reasoning &amp; tip
          </button>
          <div class="explain">
            <div class="explain-block">
              <div class="explain-label">Reasoning</div>
              ${esc(q.reasoning)}
            </div>
            <div class="tip-callout">
              <div class="explain-label">Tip</div>
              <div class="explain-block">${esc(q.tip)}</div>
            </div>
          </div>
        </div>
      </article>`;
  }

  function optionsHTML(q, opts) {
    const mode = opts.mode || 'study';
    return (
      '<div class="opt-list">' +
      q.options
        .map((text, i) => {
          let cls = 'opt';
          let mark = '';
          let disabled = '';
          if (mode === 'review') {
            disabled = 'disabled';
            if (i === q.answerIndex) {
              cls += ' is-correct';
              mark = '<span class="opt-mark">' + icon('check') + 'correct</span>';
            } else if (i === opts.selectedIndex) {
              cls += ' is-wrong';
              mark = '<span class="opt-mark">' + icon('x') + 'your answer</span>';
            }
          }
          return (
            `<button class="${cls}" ${disabled} data-act="answer" data-i="${i}">` +
            `<span class="opt-letter">${LETTERS[i]}</span>` +
            `<span class="opt-text">${esc(text)}</span>${mark}</button>`
          );
        })
        .join('') +
      '</div>'
    );
  }

  // Apply answered styling to a card's options after a study answer
  function markStudyAnswer(card, q, chosen) {
    $$('.opt', card).forEach((btn) => {
      const i = Number(btn.dataset.i);
      btn.disabled = true;
      if (i === q.answerIndex) {
        btn.classList.add('is-correct');
        btn.insertAdjacentHTML('beforeend', '<span class="opt-mark">' + icon('check') + '</span>');
      } else if (i === chosen) {
        btn.classList.add('is-wrong');
        btn.insertAdjacentHTML('beforeend', '<span class="opt-mark">' + icon('x') + '</span>');
      }
    });
  }

  // ---------------------------------------------------------
  // Dashboard
  // ---------------------------------------------------------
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

  function renderDashboard() {
    renderSprint();
    const s = overallStats();
    const acc = pct(s.correct, s.attempted);

    $('#overallStats').innerHTML = [
      ['Attempted', s.attempted, ''],
      ['Correct', s.correct, 'is-correct'],
      ['Wrong', s.wrong, 'is-wrong'],
      ['Accuracy', acc + '%', 'is-accent'],
    ]
      .map(
        ([label, val, cls]) =>
          `<div class="stat ${cls}"><div class="stat-value">${val}</div>` +
          `<div class="stat-label">${label}</div></div>`
      )
      .join('');

    $('#overallProgressFill').style.width = acc + '%';
    $('#overallProgressBar').setAttribute('aria-valuenow', String(acc));
    $('#overallProgressCaption').textContent =
      s.attempted === 0
        ? 'No questions attempted yet — start in Study mode.'
        : `${s.correct} correct of ${s.attempted} attempted (${acc}% accuracy).`;

    // Chapter cards
    $('#chapterGrid').innerHTML = state.data.chapters
      .map((c) => {
        if (c.count === 0) {
          return `
            <div class="chapter-card is-empty">
              <div class="chapter-card-head">
                <div class="chapter-num">${c.id}</div>
                <div class="chapter-name">${esc(c.name)}</div>
              </div>
              <div class="chapter-meta">
                <span class="badge is-soon">Coming soon</span>
                <span>0 questions</span>
              </div>
            </div>`;
        }
        const cs = chapterStats(c.id);
        const a = pct(cs.correct, cs.attempted);
        const accLine =
          cs.attempted > 0
            ? `<div class="chapter-accuracy"><div class="chapter-meta">
                 <span>Accuracy: <strong>${a}%</strong></span>
                 <span>${cs.attempted}/${c.count} done</span></div>
                 <div class="mini-bar"><div class="mini-fill" style="width:${a}%"></div></div></div>`
            : `<div class="chapter-meta"><span>Not started</span></div>`;
        return `
          <button class="chapter-card" data-act="study-chapter" data-ch="${c.id}">
            <div class="chapter-card-head">
              <div class="chapter-num">${c.id}</div>
              <div class="chapter-name">${esc(c.name)}</div>
            </div>
            <div class="chapter-meta">
              <span class="badge">${c.count} questions</span>
            </div>
            ${accLine}
          </button>`;
      })
      .join('');

    // Crunch Kit: reflect mistake-bank size on the button
    const mc = CrunchLogic.mistakeCount(state.mistakes);
    const mb = $('#drillMistakesBtn');
    if (mb) {
      mb.lastChild.textContent = mc ? ` Fix mistakes (${mc})` : ' Fix mistakes';
      mb.disabled = mc === 0;
    }

    // Test history
    renderHistory();
  }

  function renderHistory() {
    const wrap = $('#testHistory');
    if (!state.history.length) {
      wrap.innerHTML =
        '<div class="empty-state">' +
        icon('clipboard', 'empty-icon') +
        '<p>No tests taken yet. Start a test to track your scores here.</p></div>';
      return;
    }
    wrap.innerHTML = state.history
      .map((h) => {
        const passCls = h.pass ? 'is-pass' : 'is-fail';
        const d = new Date(h.date);
        const dateStr = d.toLocaleString(undefined, {
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        });
        const chLabel =
          h.chapters && h.chapters.length === state.data.chapters.length
            ? 'All chapters'
            : `Ch ${(h.chapters || []).join(', ')}`;
        return `
          <div class="history-row">
            <div class="history-main">
              <div class="history-title">${h.correct}/${h.total} · ${h.pct}% · ${
          h.pass ? 'Pass' : 'Fail'
        }</div>
              <div class="history-sub">${dateStr} · ${esc(chLabel)}</div>
            </div>
            <div class="history-score ${passCls}">${h.pct}%</div>
          </div>`;
      })
      .join('');
  }

  // ---------------------------------------------------------
  // Study mode + Bookmarks
  // ---------------------------------------------------------
  function buildChapterSelect() {
    const sel = $('#studyChapter');
    const opts = ['<option value="all">All chapters</option>'];
    state.data.chapters.forEach((c) => {
      const label = `Ch ${c.id} — ${c.name}` + (c.count === 0 ? ' (0)' : ` (${c.count})`);
      const disabled = c.count === 0 ? 'disabled' : '';
      opts.push(`<option value="${c.id}" ${disabled}>${esc(label)}</option>`);
    });
    sel.innerHTML = opts.join('');
  }

  function filteredStudyQuestions() {
    const term = state.study.search.trim().toLowerCase();
    return state.data.questions.filter((q) => {
      if (state.study.chapter !== 'all' && q.chapter !== Number(state.study.chapter))
        return false;
      if (!term) return true;
      return (
        q.question.toLowerCase().includes(term) ||
        q.topic.toLowerCase().includes(term) ||
        q.options.some((o) => o.toLowerCase().includes(term))
      );
    });
  }

  // append: only render the newly revealed slice (Load more), so already-visible
  // cards don't replay their entrance animation. Search/filter use a full replace.
  function renderStudy(options) {
    const append = options && options.append;
    const list = filteredStudyQuestions();
    const shown = list.slice(0, state.study.page * STUDY_PAGE);
    const countEl = $('#studyCount');
    countEl.textContent = list.length
      ? `Showing ${shown.length} of ${list.length} question${list.length === 1 ? '' : 's'}`
      : '';

    const listEl = $('#studyList');
    if (!list.length) {
      listEl.innerHTML =
        '<div class="empty-state">' +
        icon('search', 'empty-icon') +
        '<p>No questions match your search or filter.</p></div>';
      $('#studyLoadMore').hidden = true;
      return;
    }
    if (append) {
      const start = (state.study.page - 1) * STUDY_PAGE;
      listEl.insertAdjacentHTML(
        'beforeend',
        shown
          .slice(start)
          .map((q) => questionCardHTML(q, { mode: 'study' }))
          .join('')
      );
    } else {
      listEl.innerHTML = shown.map((q) => questionCardHTML(q, { mode: 'study' })).join('');
    }
    $('#studyLoadMore').hidden = shown.length >= list.length;
  }

  function renderBookmarks() {
    const list = state.data.questions.filter((q) => state.bookmarks.has(q.id));
    $('#bookmarkCount').textContent = list.length
      ? `${list.length} bookmarked question${list.length === 1 ? '' : 's'}`
      : '';
    const el = $('#bookmarkList');
    el.innerHTML = list.length
      ? list.map((q) => questionCardHTML(q, { mode: 'study' })).join('')
      : '<div class="empty-state">' +
        icon('bookmark', 'empty-icon') +
        '<p>No bookmarks yet. Tap the star on any question to save it here.</p></div>';
  }

  // Shared interaction handler for study/bookmark question lists
  function onQuestionListClick(e) {
    const card = e.target.closest('.q-card');
    if (!card) return;
    const q = state.byId.get(Number(card.dataset.qid));
    if (!q) return;

    const actEl = e.target.closest('[data-act]');
    const act = actEl && actEl.dataset.act;

    if (act === 'star') {
      e.stopPropagation();
      toggleBookmark(q.id, actEl, card);
      return;
    }
    if (act === 'reveal') {
      const exp = $('.explain', card);
      const open = exp.classList.toggle('is-open');
      actEl.setAttribute('aria-expanded', String(open));
      actEl.textContent = open ? 'Hide reasoning & tip' : 'Show reasoning & tip';
      return;
    }
    if (act === 'answer') {
      handleStudyAnswer(card, q, Number(actEl.dataset.i));
      return;
    }
    if (act === 'toggle-card') {
      const open = card.classList.toggle('is-open');
      actEl.setAttribute('aria-expanded', String(open));
    }
  }

  function toggleBookmark(qid, btn, card) {
    let on;
    if (state.bookmarks.has(qid)) {
      state.bookmarks.delete(qid);
      on = false;
    } else {
      state.bookmarks.add(qid);
      on = true;
    }
    saveBookmarks();
    if (btn) {
      btn.classList.toggle('is-on', on);
      btn.setAttribute('aria-pressed', String(on));
      btn.setAttribute('aria-label', on ? 'Remove bookmark' : 'Bookmark this question');
    }
    toast(on ? 'Bookmarked' : 'Bookmark removed');
    // If we're on the bookmarks screen and removed one, drop the card.
    if (!on && card && !$('#screen-bookmarks').hidden) {
      card.remove();
      renderBookmarks();
    }
  }

  function handleStudyAnswer(card, q, chosen) {
    // Ignore if already answered (options disabled)
    if ($('.opt[disabled]', card)) return;
    markStudyAnswer(card, q, chosen);
    const correct = chosen === q.answerIndex;
    beep(correct);
    // Record first attempt only (existing behaviour)
    if (!(q.id in state.studyResults)) {
      state.studyResults[q.id] = correct ? 1 : 0;
      saveStudy();
    }
    // Crunch Kit: feed the mistake bank + daily activity every time.
    const res = recordAnswer(q.id, correct);
    if (res.graduated) card.classList.add('just-graduated');
  }

  // ---------------------------------------------------------
  // Test mode — setup
  // ---------------------------------------------------------
  function renderTestSetup() {
    const wrap = $('#testChapterChecks');
    wrap.innerHTML = state.data.chapters
      .map((c) => {
        const disabled = c.count === 0;
        return `
          <label class="check-row ${disabled ? 'is-disabled' : ''}">
            <input type="checkbox" value="${c.id}" ${disabled ? 'disabled' : 'checked'} />
            <span class="check-name">Ch ${c.id} — ${esc(c.name)}</span>
            <span class="check-count">${disabled ? 'soon' : c.count}</span>
          </label>`;
      })
      .join('');
    updateAvailHint();
  }

  function selectedTestChapters() {
    return $$('#testChapterChecks input:checked').map((i) => Number(i.value));
  }
  function selectedTestCount() {
    const active = $('#testCount .seg-btn.is-active');
    return active ? Number(active.dataset.count) : 25;
  }

  function availableForSelection() {
    const chs = selectedTestChapters();
    return state.data.questions.filter((q) => chs.includes(q.chapter)).length;
  }

  function updateAvailHint() {
    const avail = availableForSelection();
    const want = selectedTestCount();
    const hint = $('#testAvailHint');
    if (avail === 0) {
      hint.textContent = 'Select at least one chapter with questions.';
    } else if (want > avail) {
      hint.textContent = `Only ${avail} question${
        avail === 1 ? '' : 's'
      } available in your selection — the test will use all ${avail}.`;
    } else {
      hint.textContent = `${avail} questions available in your selection.`;
    }
  }

  // ---------------------------------------------------------
  // Test mode — running
  // ---------------------------------------------------------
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

  function startTimer() {
    const t = state.test;
    const el = $('#runTimer');
    el.hidden = false;
    updateTimerDisplay();
    t.tick = setInterval(() => {
      t.remaining--;
      updateTimerDisplay();
      if (t.remaining <= 0) {
        clearInterval(t.tick);
        toast("Time's up — submitting");
        submitTest();
      }
    }, 1000);
  }

  function updateTimerDisplay() {
    const t = state.test;
    const el = $('#runTimer');
    const s = Math.max(0, t.remaining);
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    const pad = (n) => String(n).padStart(2, '0');
    $('#runTimerText').textContent = h > 0 ? `${h}:${pad(m)}:${pad(sec)}` : `${m}:${pad(sec)}`;
    el.classList.toggle('is-warning', s <= 60);
  }

  function renderRunQuestion() {
    const t = state.test;
    const q = t.questions[t.current];
    const chosen = t.answers[t.current];

    $('#runProgress').textContent = `Q ${t.current + 1} of ${t.questions.length}`;
    $('#runProgressFill').style.width = pct(t.current + 1, t.questions.length) + '%';

    $('#runStage').innerHTML = `
      <div class="stage-tags q-tags">
        <span class="q-tag q-tag-ch">Ch ${q.chapter}</span>
        <span class="q-tag">${esc(q.topic)}</span>
      </div>
      <div class="stage-stem">${esc(q.question)}</div>
      <div class="opt-list">
        ${q.options
          .map(
            (text, i) =>
              `<button class="opt ${i === chosen ? 'is-selected' : ''}" aria-pressed="${
                i === chosen ? 'true' : 'false'
              }" data-i="${i}">` +
              `<span class="opt-letter">${LETTERS[i]}</span>` +
              `<span class="opt-text">${esc(text)}</span></button>`
          )
          .join('')}
      </div>`;

    $('#runPrev').disabled = t.current === 0;
    $('#runNext').disabled = t.current === t.questions.length - 1;
  }

  function renderPalette() {
    const t = state.test;
    $('#runPalette').innerHTML = t.questions
      .map((q, i) => {
        const answered = t.answers[i] !== -1 ? 'is-answered' : '';
        const current = i === t.current ? 'is-current' : '';
        return `<button class="pal-btn ${answered} ${current}" data-i="${i}">${i + 1}</button>`;
      })
      .join('');
  }

  function gotoQuestion(i) {
    const t = state.test;
    if (i < 0 || i >= t.questions.length) return;
    t.current = i;
    renderRunQuestion();
    renderPalette();
  }

  function selectAnswer(i) {
    const t = state.test;
    t.answers[t.current] = i;
    // update selected styling without full re-render
    $$('#runStage .opt').forEach((btn) => {
      const sel = Number(btn.dataset.i) === i;
      btn.classList.toggle('is-selected', sel);
      btn.setAttribute('aria-pressed', sel ? 'true' : 'false');
    });
    // update palette dot
    const pal = $(`#runPalette .pal-btn[data-i="${t.current}"]`);
    if (pal) pal.classList.add('is-answered');
  }

  async function submitTest() {
    const t = state.test;
    if (!t) return;
    const unanswered = t.answers.filter((a) => a === -1).length;
    if (unanswered > 0 && t.remaining !== 0) {
      const ok = await confirmModal(
        'Submit test?',
        `You have ${unanswered} unanswered question${
          unanswered === 1 ? '' : 's'
        }. Submit anyway?`,
        'Submit'
      );
      if (!ok) return;
    }
    finishTest();
  }

  function finishTest() {
    const t = state.test;
    if (t.tick) clearInterval(t.tick);

    let correct = 0;
    const byChapterMap = {};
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

    const total = t.questions.length;
    const percentage = pct(correct, total);
    const pass = correct / total >= PASS_MARK;

    const record = {
      date: new Date().toISOString(),
      total,
      correct,
      pct: percentage,
      pass,
      chapters: t.chapters.slice().sort((a, b) => a - b),
      byChapter: byChapterMap,
      // keep a light snapshot for the review list
      review: t.questions.map((q, i) => ({ id: q.id, selectedIndex: t.answers[i] })),
      durationSec: Math.round((Date.now() - t.startedAt) / 1000),
    };

    state.history.unshift(record);
    if (state.history.length > MAX_HISTORY) state.history.length = MAX_HISTORY;
    saveHistory();

    state.results.last = record;
    state.results.filter = 'all';
    t.active = false;
    state.test = null;

    renderResults(record);
    show('results');
    if (record.pass) celebrate();
  }

  // Discard the active test without scoring
  function endTest() {
    if (state.test && state.test.tick) clearInterval(state.test.tick);
    if (state.test) state.test.active = false;
    state.test = null;
  }

  // ---------------------------------------------------------
  // Results
  // ---------------------------------------------------------
  function renderResults(r) {
    const passCls = r.pass ? 'is-pass' : 'is-fail';
    const mins = Math.floor(r.durationSec / 60);
    const secs = r.durationSec % 60;
    $('#resultsSummary').innerHTML = `
      <div class="result-hero ${passCls}">
        ${icon(r.pass ? 'award' : 'alert', 'result-medal')}
        <div class="result-score">${r.correct} / ${r.total}</div>
        <div class="result-pct">${r.pct}% &middot; pass mark 50%</div>
        <div class="result-verdict">${icon(r.pass ? 'check' : 'x')}${r.pass ? 'PASS' : 'FAIL'}</div>
        <div class="result-sub">Time taken: ${mins}m ${secs}s · ${
      r.chapters.length === state.data.chapters.length
        ? 'all chapters'
        : 'chapters ' + r.chapters.join(', ')
    }</div>
      </div>`;

    // Per-chapter breakdown
    $('#resultsByChapter').innerHTML = Object.keys(r.byChapter)
      .map(Number)
      .sort((a, b) => a - b)
      .map((ch) => {
        const cb = r.byChapter[ch];
        const a = pct(cb.correct, cb.total);
        return `
          <div class="history-row">
            <div class="history-main">
              <div class="history-title">Ch ${ch} — ${esc(chapterName(ch))}</div>
              <div class="history-sub">${cb.correct} of ${cb.total} correct</div>
              <div class="breakdown-bar"><div class="breakdown-fill" style="width:${a}%"></div></div>
            </div>
            <div class="history-score ${a >= 50 ? 'is-pass' : 'is-fail'}">${a}%</div>
          </div>`;
      })
      .join('');

    renderReviewList();
  }

  function renderReviewList() {
    const r = state.results.last;
    if (!r) return;
    const onlyWrong = state.results.filter === 'wrong';
    const items = r.review.filter((rv) => {
      if (!onlyWrong) return true;
      // "wrong" includes both incorrect picks and skipped questions
      return rv.selectedIndex !== getQ(rv.id).answerIndex;
    });
    const el = $('#resultsReview');
    if (!items.length) {
      el.innerHTML =
        '<div class="empty-state">' +
        icon('check-circle', 'empty-icon') +
        '<p>No wrong answers — great job!</p></div>';
      return;
    }
    el.innerHTML = items
      .map((rv) => {
        const q = getQ(rv.id);
        return questionCardHTML(q, { mode: 'review', selectedIndex: rv.selectedIndex });
      })
      .join('');
  }

  function getQ(id) {
    return state.byId.get(Number(id));
  }

  // ---------------------------------------------------------
  // Reset progress
  // ---------------------------------------------------------
  async function resetProgress() {
    const ok = await confirmModal(
      'Reset all progress?',
      'This clears your study results, bookmarks, and test history on this device. This cannot be undone.',
      'Reset everything'
    );
    if (!ok) return;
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
    toast('Progress reset');
    renderDashboard();
  }

  // ---------------------------------------------------------
  // Event wiring
  // ---------------------------------------------------------
  function wireEvents() {
    // Header
    $('#themeToggle').addEventListener('click', toggleTheme);
    $('#brandHome').addEventListener('click', () => navigate('dashboard'));

    // Tabs
    $$('.tab').forEach((t) =>
      t.addEventListener('click', () => navigate(t.dataset.screen))
    );

    // Dashboard actions (event delegation)
    $('#screen-dashboard').addEventListener('click', (e) => {
      const actEl = e.target.closest('[data-act], [data-action]');
      if (!actEl) return;
      const action = actEl.dataset.action;
      const act = actEl.dataset.act;
      if (action === 'study-all') {
        state.study = { page: 1, chapter: 'all', search: '' };
        $('#studyChapter').value = 'all';
        $('#studySearch').value = '';
        navigate('study');
      } else if (action === 'test-mode') {
        navigate('test');
      } else if (action === 'bookmarks') {
        navigate('bookmarks');
      } else if (action === 'reset') {
        resetProgress();
      } else if (action === 'drill-weak') {
        drillWeak();
      } else if (action === 'drill-mistakes') {
        drillMistakes();
      } else if (act === 'study-chapter') {
        const ch = actEl.dataset.ch;
        state.study = { page: 1, chapter: ch, search: '' };
        $('#studyChapter').value = ch;
        $('#studySearch').value = '';
        navigate('study');
      }
    });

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

    // Study controls
    let searchTimer = null;
    $('#studySearch').addEventListener('input', (e) => {
      clearTimeout(searchTimer);
      const v = e.target.value;
      searchTimer = setTimeout(() => {
        state.study.search = v;
        state.study.page = 1;
        renderStudy();
      }, 180);
    });
    $('#studyChapter').addEventListener('change', (e) => {
      state.study.chapter = e.target.value;
      state.study.page = 1;
      renderStudy();
    });
    $('#studyLoadMore').addEventListener('click', () => {
      state.study.page++;
      renderStudy({ append: true });
    });

    // Question lists (study + bookmarks)
    $('#studyList').addEventListener('click', onQuestionListClick);
    $('#studyList').addEventListener('keydown', onQuestionListKey);
    $('#bookmarkList').addEventListener('click', onQuestionListClick);
    $('#bookmarkList').addEventListener('keydown', onQuestionListKey);

    // Test setup
    $('#testChapterChecks').addEventListener('change', updateAvailHint);
    $('#selectAllCh').addEventListener('click', () => {
      $$('#testChapterChecks input:not(:disabled)').forEach((i) => (i.checked = true));
      updateAvailHint();
    });
    $('#clearAllCh').addEventListener('click', () => {
      $$('#testChapterChecks input').forEach((i) => (i.checked = false));
      updateAvailHint();
    });
    $('#testCount').addEventListener('click', (e) => {
      const btn = e.target.closest('.seg-btn');
      if (!btn) return;
      $$('#testCount .seg-btn').forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-checked', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-checked', 'true');
      updateAvailHint();
    });
    $('#testTimerOn').addEventListener('change', (e) => {
      $('#testTimerMins').disabled = !e.target.checked;
    });
    $('#startTestBtn').addEventListener('click', startTest);

    // Test running
    $('#runStage').addEventListener('click', (e) => {
      const btn = e.target.closest('.opt');
      if (btn) selectAnswer(Number(btn.dataset.i));
    });
    $('#runPrev').addEventListener('click', () => gotoQuestion(state.test.current - 1));
    $('#runNext').addEventListener('click', () => gotoQuestion(state.test.current + 1));
    $('#runSubmit').addEventListener('click', submitTest);
    $('#runPalette').addEventListener('click', (e) => {
      const btn = e.target.closest('.pal-btn');
      if (btn) gotoQuestion(Number(btn.dataset.i));
    });

    // Results
    $('#reviewFilter').addEventListener('click', (e) => {
      const btn = e.target.closest('.seg-btn');
      if (!btn) return;
      $$('#reviewFilter .seg-btn').forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-checked', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-checked', 'true');
      state.results.filter = btn.dataset.filter;
      renderReviewList();
    });
    $('#resultsReview').addEventListener('click', onQuestionListClick);
    $('#screen-results').addEventListener('click', (e) => {
      const actEl = e.target.closest('[data-action]');
      if (!actEl) return;
      if (actEl.dataset.action === 'test-mode') navigate('test');
      if (actEl.dataset.action === 'dashboard') navigate('dashboard');
    });

    // Keyboard shortcuts during a test
    document.addEventListener('keydown', (e) => {
      if ($('#screen-test-run').hidden) return;
      if (e.target.matches('input, textarea, select')) return;
      if (['1', '2', '3', '4'].includes(e.key)) {
        selectAnswer(Number(e.key) - 1);
      } else if (e.key === 'ArrowLeft') {
        gotoQuestion(state.test.current - 1);
      } else if (e.key === 'ArrowRight') {
        gotoQuestion(state.test.current + 1);
      }
    });

    // Warn before closing tab during a test
    window.addEventListener('beforeunload', (e) => {
      if (state.test && state.test.active) {
        e.preventDefault();
        e.returnValue = '';
      }
    });
  }

  // Keyboard support for collapsible study cards
  function onQuestionListKey(e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const head = e.target.closest('[data-act="toggle-card"]');
    if (head) {
      e.preventDefault();
      const open = head.closest('.q-card').classList.toggle('is-open');
      head.setAttribute('aria-expanded', String(open));
    }
  }

  // ---------------------------------------------------------
  // Boot
  // ---------------------------------------------------------
  function hydrate(data) {
    state.data = data;
    state.byId = new Map(data.questions.map((q) => [q.id, q]));
    state.studyResults = lsGet(LS.study, {}) || {};
    state.bookmarks = new Set(lsGet(LS.bookmarks, []) || []);
    state.history = lsGet(LS.history, []) || [];
    state.mistakes = lsGet(LS.mistakes, {}) || {};
    state.dailyActivity = lsGet(LS.daily, {}) || {};
    state.examDate = lsGet(LS.examDate, '2026-07-05') || '2026-07-05';
    state.settings = Object.assign(
      { dailyGoal: 50, soundOn: false },
      lsGet(LS.settings, {}) || {}
    );

    $('#footerCount').textContent = data.total;
    buildChapterSelect();
    wireEvents();
    syncHeaderHeight();
    show('dashboard');
  }

  // Keep the desktop sticky nav positioned right below the header.
  function syncHeaderHeight() {
    const header = $('.app-header');
    if (!header) return;
    const set = () =>
      document.documentElement.style.setProperty('--header-h', header.offsetHeight + 'px');
    set();
    window.addEventListener('resize', set);
  }

  function showFatal(msg) {
    const main = $('#main');
    if (main)
      main.innerHTML =
        '<div class="empty-state">' +
        icon('alert', 'empty-icon') +
        '<p>' +
        esc(msg) +
        '</p></div>';
  }

  function boot() {
    if (window.NEC_DATA && Array.isArray(window.NEC_DATA.questions)) {
      hydrate(window.NEC_DATA);
      return;
    }
    // Fallback: fetch JSON (works when served over http://)
    fetch('data/questions.json')
      .then((r) => {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then(hydrate)
      .catch(() => {
        showFatal(
          'Could not load questions. Run "node scripts/parse-questions.js", then open via a local server (e.g. npx serve).'
        );
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
