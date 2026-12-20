const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = (name) => fs.readFileSync(path.join(root, name), 'utf8');

test('real sharing build preserves the homepage on repeated builds', (t) => {
  const cwd = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'gitmas-build-'));
  t.after(() => fs.rmSync(cwd, { recursive: true, force: true }));
  const manifestLink =
    '<link rel="manifest" href="/site.webmanifest" crossorigin="use-credentials">';
  assert.equal(read('partials/head.html').split(manifestLink).length, 2);
  assert.equal(read('public/index.html').split(manifestLink).length, 2);
  for (const file of [
    'scripts/share.mjs',
    'public/index.html',
    'partials/head.html',
    'partials/about.html'
  ]) {
    fs.mkdirSync(path.dirname(path.join(cwd, file)), { recursive: true });
    fs.copyFileSync(path.join(root, file), path.join(cwd, file));
  }
  function build() {
    require('node:child_process').execFileSync(
      process.execPath,
      ['scripts/share.mjs', 'https://gitmas.lol'],
      { cwd }
    );
    return fs.readFileSync(path.join(cwd, 'public/index.html'), 'utf8');
  }
  const html = build();
  assert.equal(build(), html);
  for (const token of [
    'charset="utf-8"',
    'name="viewport"',
    '/report.css',
    '/home.css',
    '/about.css',
    '<title>',
    manifestLink,
    'href="https://gitmas.lol/"',
    'property="og:image" content="https://gitmas.lol/social/GitmasSocial.png"',
    'name="twitter:image" content="https://gitmas.lol/social/GitmasSocial.png"',
    'https://clewlabs.org/',
    '/analytics.js'
  ]) {
    assert.equal(html.split(token).length, 2, token);
  }
  for (const [, url] of html.matchAll(/(?:src|href)="(\/[^"]+)"/g)) {
    assert.ok(fs.existsSync(path.join(root, 'public', url)), url);
  }
  for (const [file, url] of [
    ['robots.txt', 'https://gitmas.lol/sitemap.xml'],
    ['sitemap.xml', '<loc>https://gitmas.lol/</loc>']
  ]) {
    assert.ok(fs.readFileSync(path.join(cwd, 'public', file), 'utf8').includes(url));
  }
  for (const page of [html, read('public/index.html'), read('public/report.html')]) {
    assert.doesNotMatch(page, /buymeacoffee|buy me a coffee/i);
    assert.match(page, /Clew Labs/);
    assert.match(page, /No AI service processes your report/);
  }
});

test('Vercel upload allowlist excludes private roots and credential files', () => {
  const patterns = read('.vercelignore')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  assert.ok(patterns.includes('/*'));
  assert.deepEqual(patterns.filter((pattern) => /^![^/]+$/.test(pattern)).sort(), [
    '!api',
    '!partials',
    '!public',
    '!scripts',
    '!src'
  ]);
  for (const pattern of ['.env', '.env.*', '*.pem', '*.key']) {
    assert.ok(patterns.includes(pattern), pattern);
  }
});

test('analytics only loads for clean homepage visits', () => {
  function scripts(url, referrer = '', embedded = false) {
    const out = [];
    const document = {
      referrer,
      createElement: () => ({}),
      head: { append: (s) => out.push(s.src) }
    };
    const window = {};
    window.top = embedded ? {} : window;
    require('node:vm').runInNewContext(read('public/analytics.js'), {
      document,
      window,
      location: new URL(url, 'https://gitmas.lol')
    });
    return out;
  }
  assert.deepEqual(scripts('/'), ['/_vercel/insights/script.js']);
  assert.deepEqual(scripts('/', 'https://dev.to/'), ['/_vercel/insights/script.js']);
  assert.deepEqual(scripts('/', 'https://dev.to/Alice'), []);
  for (const url of ['/?login=Alice', '/#Alice', '/report.html', '/export.html', '/Alice']) {
    assert.deepEqual(scripts(url), []);
  }
  assert.deepEqual(scripts('/', 'https://example.org/Alice'), []);
  assert.deepEqual(scripts('/', '', true), []);
  for (const f of ['report', 'export']) {
    assert.doesNotMatch(read('public/' + f + '.html'), /analytics\.js|_vercel\/insights/);
  }
});
test('production AI cannot be enabled by flags or credentials alone', () => {
  const { productionEditor } = require('../src/productionEditor');
  for (const flag of [undefined, '0', '1', 'true']) {
    assert.equal(
      productionEditor({
        GITMAS_AI: flag,
        GITMAS_LIVE: '1',
        CLOUDFLARE_ACCOUNT_ID: 'a'.repeat(32),
        CLOUDFLARE_API_TOKEN: 'dummy'
      }),
      null
    );
  }
});
