// Syntax-checks every browser script in the project.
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
console.log(`OK: ${files.length} files passed the syntax check.`);
