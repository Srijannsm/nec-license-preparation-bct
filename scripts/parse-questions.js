#!/usr/bin/env node
/**
 * parse-questions.js
 * -------------------
 * Reads the NEC question bank markdown and converts every valid question block
 * into a structured object, then writes data/questions.json.
 *
 * Question block format (line-prefixed, fixed field order):
 *
 *   ### Q{number}
 *   - chapter: {1-10}
 *   - topic: {short label}
 *   - question: {stem}
 *   - options:
 *     - A) ...
 *     - B) ...
 *     - C) ...
 *     - D) ...
 *   - answer: {A|B|C|D}
 *   - reasoning: {...}
 *   - tip: {...}
 *
 * Output object shape:
 *   { id, chapter, topic, question, options:[4], answerIndex:0-3, reasoning, tip }
 *
 * The script is tolerant of partial data: it parses whatever questions exist,
 * skips malformed/example blocks (e.g. the PARSING SCHEMA template), and never
 * assumes all 10 chapters or all 500 questions are present.
 *
 * Re-run any time after appending more questions to the markdown:
 *   node scripts/parse-questions.js
 */

'use strict';

const fs = require('fs');
const path = require('path');

// ---- Config -----------------------------------------------------------------

const ROOT = path.resolve(__dirname, '..');
const SOURCE_MD = path.join(ROOT, 'nec_500_questions.md');
const OUT_DIR = path.join(ROOT, 'data');
const OUT_JSON = path.join(OUT_DIR, 'questions.json');
// JS wrapper so the app also works when index.html is opened directly via
// file:// (where fetch() of a local .json is blocked by the browser).
const OUT_JS = path.join(OUT_DIR, 'questions.js');

// Chapter metadata is part of the exam spec, not derived from the data, so it
// lives here. Chapters with zero parsed questions still appear (UI handles 0).
const CHAPTERS = [
  { id: 1, name: 'Basic Electrical & Electronics' },
  { id: 2, name: 'Digital Logic & Microprocessor' },
  { id: 3, name: 'Programming Language & Its Applications' },
  { id: 4, name: 'Computer Organization & Embedded Systems' },
  { id: 5, name: 'Computer Networks & Network Security' },
  { id: 6, name: 'Theory of Computation & Computer Graphics' },
  { id: 7, name: 'Data Structures & Algorithms, DBMS & Operating Systems' },
  { id: 8, name: 'Software Engineering & OOAD' },
  { id: 9, name: 'Artificial Intelligence & Neural Networks' },
  { id: 10, name: 'Project Planning, Design & Implementation' },
];

const LETTER_TO_INDEX = { A: 0, B: 1, C: 2, D: 3 };

// ---- Parsing ----------------------------------------------------------------

/**
 * Split the markdown into raw blocks, one per "### Q..." heading.
 * Returns an array of { rawNumber, lines } where lines are the lines after the
 * heading up to (but not including) the next heading.
 */
function splitIntoBlocks(md) {
  const lines = md.split(/\r?\n/);
  const blocks = [];
  let current = null;

  for (const line of lines) {
    const headingMatch = /^###\s+Q(.+?)\s*$/.exec(line);
    if (headingMatch) {
      if (current) blocks.push(current);
      current = { rawNumber: headingMatch[1].trim(), lines: [] };
    } else if (current) {
      current.lines.push(line);
    }
  }
  if (current) blocks.push(current);
  return blocks;
}

/**
 * Strip stray control characters (e.g. accidental NUL bytes pasted from another
 * source) that have no legitimate place in these single-line text fields. This
 * keeps the generated JSON clean text and avoids silent "binary" corruption.
 * Tabs are collapsed to a space; \n and \r never appear in a single field value.
 */
function clean(str) {
  if (str == null) return str;
  return str.replace(/\t/g, ' ').replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '');
}

/**
 * Read a single-line "- field: value" entry from a block's lines.
 * Returns the trimmed value, or null if not present.
 */
function readField(lines, field) {
  const re = new RegExp('^-\\s*' + field + ':\\s*(.*)$');
  for (const line of lines) {
    const m = re.exec(line);
    if (m) return clean(m[1]).trim();
  }
  return null;
}

/**
 * Read the four options (A–D) from a block's lines.
 * Matches "  - A) text" with any leading whitespace. Returns array of 4 strings
 * indexed by A=0..D=3, or null if any are missing/empty.
 */
function readOptions(lines) {
  const opts = [null, null, null, null];
  const re = /^\s*-\s*([A-D])\)\s*(.*)$/;
  for (const line of lines) {
    const m = re.exec(line);
    if (m) {
      const idx = LETTER_TO_INDEX[m[1]];
      if (opts[idx] === null) opts[idx] = clean(m[2]).trim(); // first occurrence wins
    }
  }
  return opts.every((o) => o !== null && o !== '') ? opts : null;
}

/**
 * Convert one raw block to a structured question, or return null if it's not a
 * valid question (e.g. the schema template with placeholder values).
 */
function parseBlock(block, problems) {
  const id = parseInt(block.rawNumber, 10);
  const chapter = parseInt(readField(block.lines, 'chapter'), 10);
  const topic = readField(block.lines, 'topic');
  const question = readField(block.lines, 'question');
  const options = readOptions(block.lines);
  const answerLetterRaw = readField(block.lines, 'answer');
  const reasoning = readField(block.lines, 'reasoning');
  const tip = readField(block.lines, 'tip');

  const answerLetter = answerLetterRaw ? answerLetterRaw.trim().toUpperCase() : null;
  const answerIndex = answerLetter ? LETTER_TO_INDEX[answerLetter] : undefined;

  // The PARSING SCHEMA example uses placeholders like "### Q{globalNumber}" and
  // "- chapter: {1-10}" — these fail the numeric checks and are skipped so the
  // real data parses cleanly.
  const valid =
    Number.isInteger(id) &&
    Number.isInteger(chapter) &&
    chapter >= 1 &&
    chapter <= 10 &&
    topic &&
    question &&
    options &&
    answerIndex !== undefined &&
    reasoning &&
    tip;

  if (!valid) {
    problems.push(
      `Skipped block "Q${block.rawNumber}" (incomplete or template — ` +
        `chapter=${chapter}, answer=${answerLetterRaw}, options=${options ? 'ok' : 'missing'}).`
    );
    return null;
  }

  return { id, chapter, topic, question, options, answerIndex, reasoning, tip };
}

// ---- Main -------------------------------------------------------------------

function main() {
  if (!fs.existsSync(SOURCE_MD)) {
    console.error(`ERROR: source markdown not found at ${SOURCE_MD}`);
    process.exit(1);
  }

  const md = fs.readFileSync(SOURCE_MD, 'utf8');
  const blocks = splitIntoBlocks(md);
  const problems = [];

  const questions = blocks
    .map((b) => parseBlock(b, problems))
    .filter((q) => q !== null);

  // Stable, deterministic output order.
  questions.sort((a, b) => a.id - b.id);

  // Detect duplicate ids (would indicate a paste error in the markdown).
  const seen = new Set();
  for (const q of questions) {
    if (seen.has(q.id)) problems.push(`Duplicate question id Q${q.id}.`);
    seen.add(q.id);
  }

  // Per-chapter counts.
  const counts = {};
  for (const c of CHAPTERS) counts[c.id] = 0;
  for (const q of questions) counts[q.chapter] = (counts[q.chapter] || 0) + 1;

  const output = {
    generatedAt: new Date().toISOString(),
    total: questions.length,
    chapters: CHAPTERS.map((c) => ({ ...c, count: counts[c.id] || 0 })),
    questions,
  };

  if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });
  const json = JSON.stringify(output, null, 2);
  fs.writeFileSync(OUT_JSON, json + '\n', 'utf8');
  fs.writeFileSync(
    OUT_JS,
    '/* AUTO-GENERATED by scripts/parse-questions.js — do not edit by hand. */\n' +
      'window.NEC_DATA = ' +
      json +
      ';\n',
    'utf8'
  );

  // ---- Report ----
  console.log(
    `Parsed ${questions.length} question(s) -> ` +
      `${path.relative(ROOT, OUT_JSON)} & ${path.relative(ROOT, OUT_JS)}`
  );
  console.log('Per-chapter counts:');
  for (const c of output.chapters) {
    const label = c.count === 0 ? '0 (coming soon)' : String(c.count);
    console.log(`  Ch${String(c.id).padStart(2)} ${c.name}: ${label}`);
  }
  if (problems.length) {
    console.log(`\nNotes (${problems.length}):`);
    for (const p of problems) console.log(`  - ${p}`);
  }
}

main();
