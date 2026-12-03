import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const index = readFileSync(join(root, 'index.html'), 'utf8');
const refs = [...index.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)].map((m) => m[1]);

let failed = false;
for (const ref of refs) {
  const path = join(root, ref.slice(1));
  if (!existsSync(path)) {
    console.error('Missing:', ref);
    failed = true;
  }
}
if (failed) process.exit(1);
console.log(`OK: ${refs.length} asset refs in index.html`);