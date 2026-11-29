import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const target = join(root, 'site');

if (!existsSync(dist)) {
  console.error('dist/ not found — run vite build first (VITE_BASE_PATH=/)');
  process.exit(1);
}

rmSync(target, { recursive: true, force: true });
mkdirSync(target, { recursive: true });
cpSync(dist, target, { recursive: true });

const builtHtml = existsSync(join(dist, 'index.html'))
  ? join(dist, 'index.html')
  : join(dist, 'index.dev.html');
if (!existsSync(builtHtml)) {
  console.error('No index.html in dist');
  process.exit(1);
}
cpSync(builtHtml, join(root, 'index.html'));
rmSync(join(root, 'assets'), { recursive: true, force: true });
cpSync(join(dist, 'assets'), join(root, 'assets'), { recursive: true });

writeFileSync(join(root, '.timeweb-static'), 'Prebuilt static; root index.html is production.\n');

for (const extra of ['font-comparison.html', 'color-comparison.html']) {
  const from = join(dist, extra);
  if (existsSync(from)) cpSync(from, join(root, extra));
}

const previewDir = join(dist, 'teacher-preview');
if (existsSync(previewDir)) {
  cpSync(previewDir, join(root, 'teacher-preview'), { recursive: true });
}

console.log('Published: root index.html, assets/, site/');