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
process.env.VITE_BASE_PATH = '/';
run('npm run build:timeweb', { env: { ...process.env, VITE_BASE_PATH: '/' } });

console.log('\n2/4 Publish → index.html, assets/, site/');
run('npm run publish:timeweb');
run('node scripts/verify-static.mjs');

for (const file of ['index.html', 'site/index.html', 'site/index.dev.html']) {
  const path = join(root, file);
  if (existsSync(path) && readFileSync(path, 'utf8').includes('<<<<<<<')) {
    console.error(`Conflict markers in ${file} — fix before deploy.`);
    process.exit(1);
  }
}

console.log('\n3/4 Git commit');
run('git add index.html index.dev.html 404.html .htaccess assets site public/assets .timeweb-static src package.json scripts/deploy.mjs scripts/copy-index.mjs scripts/publish-timeweb.mjs scripts/import-maou-orders.py scripts/export-student-scans.py scripts/import-education-pdf.py scripts/import-kopiya-verna.py');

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
  console.error('Rebase conflict — пересобираем статику...');
  run('npm run publish:timeweb', { env: { ...process.env, VITE_BASE_PATH: '/' } });
  run('node scripts/verify-static.mjs');
  run('git add index.html 404.html .htaccess assets site');
  run('git rebase --continue');
}

run('npm run publish:timeweb');
run('git add index.html site/index.html site/index.dev.html');
try {
  run('git commit -m "chore: sync index.html after rebase [skip ci]"');
} catch {
  /* no changes */
}
run('git push origin main');

console.log('\n✓ Deploy push complete.');
console.log('  Timeweb:  https://mark921129-valeria-sait-1d60.twc1.net/');
console.log('  Pages:    https://mark921129.github.io/valeria-sait/');
console.log('  В браузере: Ctrl+F5 (жёсткое обновление).');