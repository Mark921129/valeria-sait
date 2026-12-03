import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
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

/** Абсолютные /assets/ — иначе на /portfolio/* ломается загрузка JS при обновлении страницы. */
function toTimewebHtml(srcPath) {
  return readFileSync(srcPath, 'utf8')
    .replace(/href="\.\/assets\//g, 'href="/assets/')
    .replace(/src="\.\/assets\//g, 'src="/assets/');
}

const publishHtml = (relativeName, srcPath) => {
  const fixed = toTimewebHtml(srcPath);
  const tmp = join(root, `.publish-${relativeName}.tmp`);
  writeFileSync(tmp, fixed);
  cpSync(tmp, join(root, relativeName), { force: true });
  cpSync(tmp, join(target, relativeName), { force: true });
  rmSync(tmp, { force: true });
};

publishHtml('index.html', builtHtml);

const dist404 = join(dist, '404.html');
if (existsSync(dist404)) {
  publishHtml('404.html', dist404);
}

rmSync(join(root, 'assets'), { recursive: true, force: true });
cpSync(join(dist, 'assets'), join(root, 'assets'), { recursive: true });

const uploadsSrc = join(root, 'public', 'assets', 'uploads');
const uploadsDest = join(root, 'assets', 'uploads');
if (existsSync(uploadsSrc)) {
  cpSync(uploadsSrc, uploadsDest, { recursive: true });
}
const siteUploads = join(target, 'assets', 'uploads');
if (existsSync(uploadsSrc)) {
  mkdirSync(join(target, 'assets'), { recursive: true });
  cpSync(uploadsSrc, siteUploads, { recursive: true });
}

writeFileSync(join(root, '.timeweb-static'), 'Prebuilt static; root index.html is production.\n');

for (const extra of ['font-comparison.html', 'color-comparison.html']) {
  const from = join(dist, extra);
  if (existsSync(from)) cpSync(from, join(root, extra));
}

const htaccess = join(dist, '.htaccess');
if (existsSync(htaccess)) {
  cpSync(htaccess, join(root, '.htaccess'));
  cpSync(htaccess, join(target, '.htaccess'));
}

const indexJs = readFileSync(join(root, 'index.html'), 'utf8').match(/src="(\/assets\/[^"]+\.js)"/);
if (indexJs) {
  const jsPath = join(root, ...indexJs[1].replace(/^\//, '').split('/'));
  if (!existsSync(jsPath)) {
    console.error(`Missing bundle: ${indexJs[1]}`);
    process.exit(1);
  }
}

console.log('Published: root index.html, assets/, site/');