/**
 * Полный цикл: сборка → publish в корень/site → коммит → push (Timeweb + GitHub Pages).
 */
import { execSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

function run(cmd, opts = {}) {
  execSync(cmd, { stdio: 'inherit', cwd: root, ...opts });
}

function runCapture(cmd) {
  return execSync(cmd, { cwd: root, encoding: 'utf8' }).trim();
}

const message = process.argv.slice(2).join(' ') || `deploy: ${new Date().toISOString().slice(0, 10)}`;

console.log('\n1/4 Build (Timeweb root /)');
run('npm run build:timeweb');

console.log('\n2/4 Publish → index.html, assets/, site/');
run('npm run publish:timeweb');

for (const file of ['index.html', 'site/index.html', 'site/index.dev.html']) {
  const path = join(root, file);
  if (existsSync(path) && readFileSync(path, 'utf8').includes('<<<<<<<')) {
    console.error(`Conflict markers in ${file} — fix before deploy.`);
    process.exit(1);
  }
}

console.log('\n3/4 Git commit');
run('git add index.html assets site .timeweb-static src package.json scripts/deploy.mjs');

try {
  run('git diff --staged --quiet');
  console.log('Nothing new to commit (static already matches).');
} catch {
  const safe = message.replace(/"/g, "'");
  run(`git commit -m "${safe}"`);
}

console.log('\n4/4 Push (Timeweb publish + GitHub Pages CI)');
process.env.GIT_EDITOR = 'true';
try {
  run('git pull --rebase origin main');
} catch {
  console.error('Rebase failed — resolve conflicts in index.html (keep newest assets/*.js hash), then: git rebase --continue && npm run deploy');
  process.exit(1);
}
run('git push origin main');

console.log('\n✓ Deploy push complete.');
console.log('  Timeweb:  https://mark921129-valeria-sait-1d60.twc1.net/');
console.log('  Pages:    https://mark921129.github.io/valeria-sait/');
console.log('  В браузере: Ctrl+F5 (жёсткое обновление).');