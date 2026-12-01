import { copyFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const from = join(dist, 'index.dev.html');
const to = join(dist, 'index.html');

if (!existsSync(from)) {
  console.error('dist/index.dev.html missing — run vite build first');
  process.exit(1);
}

copyFileSync(from, to);
const fallback = join(dist, '404.html');
copyFileSync(to, fallback);
console.log('Wrote dist/index.html and dist/404.html from index.dev.html');