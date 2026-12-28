// Build checks for the Grade 1 study & exam PWA.
// 1) Syntax-checks every browser script.
// 2) Loads the Grade 1 data registry and validates structure:
//    exactly 6 subjects / 44 chapters, complete notes per chapter,
//    and exams in all directions (8 T/F + 8 matching + 12 MCQ + 8 short/fill = 36).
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
const dataOrder = ['registry', 'maths', 'english', 'amharic', 'es', 'hpe', 'arts'];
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

    const p1 = ch.part1 || {};
    if (!isNonEmptyArray(p1.objectives) || p1.objectives.length < 3) errors.push(`${where}: part1.objectives weak.`);
    if (!isNonEmptyArray(p1.mainTopics) || p1.mainTopics.length < 3) errors.push(`${where}: part1.mainTopics weak.`);
    if (!isNonEmptyArray(p1.keyTerms) || p1.keyTerms.length < 3) errors.push(`${where}: part1.keyTerms weak.`);
    if (!isNonEmptyArray(p1.examHighlights) || p1.examHighlights.length < 3) errors.push(`${where}: part1.examHighlights weak.`);

    const p2 = ch.part2 || {};
    if (!isNonEmptyArray(p2.sections) || p2.sections.length < 3) errors.push(`${where}: part2.sections weak.`);
    if (!isNonEmptyArray(p2.reviewExercises) || p2.reviewExercises.length < 3) errors.push(`${where}: part2.reviewExercises weak.`);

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

if (errors.length) {
  console.error(`Data validation failed with ${errors.length} error(s):`);
  errors.slice(0, 50).forEach((e) => console.error(`- ${e}`));
  process.exit(1);
}

console.log(`OK: ${files.length} files passed the syntax check.`);
console.log(`OK: ${books.length} subjects, ${totalChapters} chapters, ${totalQuestions} exam questions validated (36 per chapter).`);
