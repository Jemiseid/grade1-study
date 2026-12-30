// Build checks for the Grade 1 study & exam PWA.
// 1) Syntax-checks every browser script.
// 2) Loads the Grade 1 data registry and validates structure:
//    exactly 6 subjects / 44 chapters, complete notes per chapter,
//    exams in all directions (8 T/F + 8 matching + 12 MCQ + 8 short/fill = 36),
//    and a complete "⭐ ወሳኝ የፈተና ነጥቦች" (exam focus) block for every chapter.
// 3) Makes sure the removed "የምዕራፉ አላማዎች" / "ቁልፍ ቃላት እና ትርጉማቸው" sections
//    never come back to the UI, CSS, print output, search or data.
// Run with: npm run build   (Vercel also runs this before publishing)
'use strict';
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const dirs = ['js', 'data'];
const files = ['service-worker.js'];
for (const dir of dirs) {
  for (const name of fs.readdirSync(path.join(root, dir))) {
    if (name.endsWith('.js')) files.push(path.join(dir, name));
  }
}

let failed = 0;
for (const file of files) {
  try {
    execFileSync(process.execPath, ['--check', path.join(root, file)], { stdio: 'pipe' });
  } catch (err) {
    failed++;
    process.stderr.write(`Syntax error in ${file}\n${err.stderr}\n`);
  }
}
if (failed) {
  console.error(`${failed} file(s) failed the syntax check.`);
  process.exit(1);
}

// ---- Data validation -----------------------------------------------------
global.window = global;
const dataOrder = ['registry', 'maths', 'english', 'amharic', 'es', 'hpe', 'arts', 'exam-focus'];
for (const name of dataOrder) {
  const code = fs.readFileSync(path.join(root, 'data', `${name}.js`), 'utf8');
  eval(code);
}

const errors = [];
const reg = global.GRADE1_APP;
if (!reg) {
  console.error('GRADE1_APP registry not found.');
  process.exit(1);
}
const books = reg.getAllBooks();
if (books.length !== 6) errors.push(`Expected 6 subjects, found ${books.length}.`);
if (reg.bonusBooks.length !== 0) errors.push(`Expected 0 bonus books, found ${reg.bonusBooks.length}.`);

const seenChapterIds = new Set();
let totalChapters = 0;
let totalQuestions = 0;

function isNonEmptyArray(v) { return Array.isArray(v) && v.length > 0; }

for (const book of books) {
  if (!book.id || !book.title) errors.push(`Book missing id/title: ${JSON.stringify(book.id)}`);
  if (!isNonEmptyArray(book.chapters)) {
    errors.push(`Book ${book.id} has no chapters.`);
    continue;
  }
  for (const ch of book.chapters) {
    totalChapters++;
    const where = `${book.id}/${ch.id || '(no id)'}`;
    if (seenChapterIds.has(ch.id)) errors.push(`Duplicate chapter id: ${ch.id}`);
    seenChapterIds.add(ch.id);
    if (ch.status !== 'ready') errors.push(`${where}: status is "${ch.status}", expected "ready".`);


    const p2 = ch.part2 || {};
    if (!isNonEmptyArray(p2.sections) || p2.sections.length < 3) errors.push(`${where}: part2.sections weak.`);
    if (!isNonEmptyArray(p2.reviewExercises) || p2.reviewExercises.length < 3) errors.push(`${where}: part2.reviewExercises weak.`);

    // ⭐ ወሳኝ የፈተና ነጥቦች — ለእያንዳንዱ ምዕራፍ የተሟላ መሆን አለበት።
    const ef = ch.examFocus || {};
    if (!isNonEmptyArray(ef.traps) || ef.traps.length < 3) errors.push(`${where}: examFocus.traps weak.`);
    if (!isNonEmptyArray(ef.defs) || ef.defs.length < 2) errors.push(`${where}: examFocus.defs weak.`);
    if (!isNonEmptyArray(ef.pairs) || ef.pairs.length < 2) errors.push(`${where}: examFocus.pairs weak.`);
    if (!isNonEmptyArray(ef.examples) || ef.examples.length < 1) errors.push(`${where}: examFocus.examples weak.`);
    if (!isNonEmptyArray(ef.tips) || ef.tips.length < 1) errors.push(`${where}: examFocus.tips weak.`);
    (ef.traps || []).forEach((t, i) => {
      if (!t || !t.not || !t.always) errors.push(`${where}: examFocus.traps[${i}] needs not/always.`);
      if (t && t.not === t.always) errors.push(`${where}: examFocus.traps[${i}] not == always.`);
    });
    ['defs', 'pairs', 'examples', 'tips'].forEach((key) => {
      (ef[key] || []).forEach((item, i) => {
        if (typeof item === 'string') {
          if (!item.trim()) errors.push(`${where}: examFocus.${key}[${i}] empty.`);
          return;
        }
        if (!item || !Object.keys(item).length) errors.push(`${where}: examFocus.${key}[${i}] empty.`);
      });
    });

    const p3 = ch.part3 || {};
    const tf = p3.trueFalse || [];
    const mc = p3.multipleChoice || [];
    const ma = (p3.matching && p3.matching.columnA) || [];
    const mb = (p3.matching && p3.matching.columnB) || [];
    const sa = p3.shortAnswer || [];
    const tq = tf.length + mc.length + ma.length + sa.length;
    totalQuestions += tq;
    if (tf.length < 8) errors.push(`${where}: trueFalse ${tf.length} (<8).`);
    if (ma.length < 8) errors.push(`${where}: matching ${ma.length} (<8).`);
    if (mc.length < 12) errors.push(`${where}: multipleChoice ${mc.length} (<12).`);
    if (sa.length < 8) errors.push(`${where}: shortAnswer ${sa.length} (<8).`);
    if (tq < 36) errors.push(`${where}: total questions ${tq} (<36).`);

    const bLetters = new Set(mb.map((b) => b.letter));
    if (bLetters.size !== mb.length) errors.push(`${where}: matching columnB duplicate letters.`);
    ma.forEach((a) => {
      if (!bLetters.has(a.correctMatch)) errors.push(`${where}: matching "${a.id}" bad correctMatch "${a.correctMatch}".`);
    });
    mc.forEach((q) => {
      if (!q.options || q.options.length !== 4) errors.push(`${where}: MCQ ${q.id} must have 4 options.`);
      else if (!q.options.some((o) => o.letter === q.answer)) errors.push(`${where}: MCQ ${q.id} answer "${q.answer}" not in options.`);
    });
    sa.forEach((s) => {
      if (!s.prompt && !s.question) errors.push(`${where}: SA ${s.id} missing prompt/question.`);
      if (!s.modelAnswer) errors.push(`${where}: SA ${s.id} missing modelAnswer.`);
      if (!isNonEmptyArray(s.acceptableAnswers)) errors.push(`${where}: SA ${s.id} missing acceptableAnswers.`);
    });
    tf.forEach((q) => {
      if (typeof q.answer !== 'boolean') errors.push(`${where}: TF ${q.id} answer is not boolean.`);
    });
  }
}

if (totalChapters !== 44) errors.push(`Expected 44 chapters, found ${totalChapters}.`);

const allData = JSON.stringify(books);
for (const needle of ['3ኛ ክፍል', 'Grade 3', 'ሰዓድ', 'Saad']) {
  if (allData.includes(needle)) errors.push(`Data still contains Grade-3 branding: ${needle}`);
}

// The removed chapter sections must never come back (UI, search, print/PDF, CSS, data).
const removedSections = [
  'የምዕራፉ አላማዎች',
  'ቁልፍ ቃላት እና ትርጉማቸው',
  'key-terms-grid',
  'key-term-box',
  'keyTerms',
  'chapterObjectives'
];
const filesToScan = [
  'index.html',
  'service-worker.js',
  'css/styles.css',
  'css/print.css',
  'js/app.js',
  'js/quiz-engine.js',
  'js/media-center.js',
  'js/auth.js',
  'js/storage-db.js'
].concat(dataOrder.map((name) => path.join('data', `${name}.js`)));
const scanText = {};
for (const file of filesToScan) {
  scanText[file] = fs.readFileSync(path.join(root, file), 'utf8');
}
for (const needle of removedSections) {
  if (allData.includes(needle)) errors.push(`Data still contains removed section: ${needle}`);
  for (const file of filesToScan) {
    if (scanText[file].includes(needle)) errors.push(`${file} still contains removed section/marker: ${needle}`);
  }
}

// Exam focus must be wired everywhere it is used.
const appJs = scanText['js/app.js'];
for (const hook of ['examFocus', 'renderExamFocus', 'buildExamFocusPrintHtml', 'ወሳኝ ነጥብ']) {
  if (!appJs.includes(hook)) errors.push(`js/app.js is missing the exam-focus hook: ${hook}`);
}
if (!scanText['index.html'].includes('data/exam-focus.js')) errors.push('index.html does not load data/exam-focus.js.');
if (!scanText['service-worker.js'].includes('./data/exam-focus.js')) errors.push('service-worker.js does not cache data/exam-focus.js.');

// Collapsible desktop sidebar must stay wired (topbar toggle, edge button, keyboard).
for (const hook of ['desktop-sidebar-toggle-btn', 'sidebar-edge-toggle', 'grade1_sidebar_collapsed_v1']) {
  if (!appJs.includes(hook)) errors.push(`js/app.js is missing the collapsible-sidebar hook: ${hook}`);
}
if (!scanText['index.html'].includes('desktop-sidebar-toggle-btn')) errors.push('index.html is missing the desktop sidebar toggle.');
if (!scanText['index.html'].includes('sidebar-edge-toggle')) errors.push('index.html is missing the sidebar edge toggle.');
if (!scanText['css/styles.css'].includes('.app-shell.sidebar-collapsed .sidebar')) errors.push('css/styles.css is missing the collapsed sidebar rules.');

if (errors.length) {
  console.error(`Data validation failed with ${errors.length} error(s):`);
  errors.slice(0, 50).forEach((e) => console.error(`- ${e}`));
  process.exit(1);
}

console.log(`OK: ${files.length} files passed the syntax check.`);
console.log(`OK: ${books.length} subjects, ${totalChapters} chapters, ${totalQuestions} exam questions validated (36 per chapter).`);
const focusApi = global.GRADE1_EXAM_FOCUS || { attached: 0, missing: [] };
console.log(`OK: ${focusApi.attached}/${totalChapters} chapters have ⭐ ወሳኝ የፈተና ነጥቦች (traps, definitions, distinctions, examples, memory tips).`);
