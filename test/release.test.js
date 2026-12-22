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
  function build(origin = 'https://www.gitmas.lol') {
    require('node:child_process').execFileSync(process.execPath, ['scripts/share.mjs', origin], {
      cwd
    });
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
    'href="https://www.gitmas.lol/"',
    'property="og:url" content="https://www.gitmas.lol/"',
    'property="og:image" content="https://www.gitmas.lol/social/GitmasSocial.png"',
    'name="twitter:image" content="https://www.gitmas.lol/social/GitmasSocial.png"',
    'https://clewlabs.org/',
    '/analytics.js'
  ]) {
    assert.equal(html.split(token).length, 2, token);
  }
  for (const [, url] of html.matchAll(/(?:src|href)="(\/[^"]+)"/g)) {
    assert.ok(fs.existsSync(path.join(root, 'public', url)), url);
  }
  for (const [file, url] of [
    ['robots.txt', 'https://www.gitmas.lol/sitemap.xml'],
    ['sitemap.xml', '<loc>https://www.gitmas.lol/</loc>']
  ]) {
    assert.ok(fs.readFileSync(path.join(cwd, 'public', file), 'utf8').includes(url));
  }
  for (const page of [html, read('public/index.html'), read('public/report.html')]) {
    assert.doesNotMatch(page, /buymeacoffee|buy me a coffee/i);
    assert.match(page, /Clew Labs/);
    assert.match(page, /No AI service processes your report/);
  }
  assert.match(build('https://preview.example'), /href="https:\/\/preview\.example\/"/);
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

test('analytics trims trusted referrals to their origin and fails closed on attribution data', () => {
  function load(
    url,
    referrer = '',
    embedded = false,
    stored = null,
    storageFails = false,
    frozen = false
  ) {
    const out = [];
    const document = {
      referrer,
      createElement: () => ({}),
      head: { append: (s) => out.push(s.src) },
      querySelector: () => null
    };
    if (frozen) Object.freeze(document);
    const window = {};
    window.top = embedded ? {} : window;
    const location = new URL(url, 'https://gitmas.lol');
    const localStorage = {
      getItem: () => {
        if (storageFails) throw new Error('Storage unavailable');
        return stored;
      }
    };
    require('node:vm').runInNewContext(read('public/analytics.js'), {
      document,
      window,
      location,
      localStorage,
      URL,
      console: { warn() {} }
    });
    return { out, window, location, document, localStorage };
  }
  for (const referrer of [
    '',
    'https://dev.to/',
    'https://github.com/',
    'https://www.google.com/',
    'https://www.bing.com/',
    'https://www.reddit.com/',
    'https://news.ycombinator.com/'
  ]) {
    assert.deepEqual(load('/', referrer).out, ['/_vercel/insights/script.js'], referrer);
  }
  for (const [referrer, origin] of [
    ['https://dev.to/Alice', 'https://dev.to/'],
    ['https://github.com/Alice/repo/pull/6', 'https://github.com/'],
    ['https://user:password@github.com/', 'https://github.com/'],
    ['https://github.com/#Alice', 'https://github.com/'],
    ['https://www.google.com/?q=Alice', 'https://www.google.com/']
  ]) {
    const trimmed = load('/', referrer);
    assert.deepEqual(trimmed.out, ['/_vercel/insights/script.js'], referrer);
    assert.equal(trimmed.document.referrer, origin);
  }
  for (const referrer of [
    'https://alice.github.io/',
    'https://example.org/',
    'https://example.org/Alice',
    'http://github.com/',
    'http://github.com/Alice',
    'https://github.com.evil.example/',
    'https://github.com.evil.example/Alice',
    'https://gitmas.lol/report.html?fixture=live',
    'not a url'
  ]) {
    const rejected = load('/', referrer);
    assert.deepEqual(rejected.out, [], referrer);
    assert.equal(rejected.document.referrer, referrer);
  }
  assert.deepEqual(load('/', 'https://github.com/Alice', false, null, false, true).out, []);
  for (const url of ['/?login=Alice', '/#Alice', '/report.html', '/export.html', '/Alice']) {
    assert.deepEqual(load(url).out, []);
  }
  assert.deepEqual(load('/', '', true).out, []);
  assert.deepEqual(load('/', '', false, '{"userId":"Alice"}').out, []);
  assert.deepEqual(load('/', '', false, null, true).out, []);
  const active = load('/', 'https://github.com/');
  const [command, beforeSend] = active.window.vaq[0];
  assert.equal(command, 'beforeSend');
  const pageview = { type: 'pageview', url: 'https://gitmas.lol/' };
  assert.equal(beforeSend(pageview), pageview);
  assert.equal(beforeSend({ ...pageview, type: 'event' }), null);
  assert.equal(beforeSend({ ...pageview, payload: { username: 'Alice' } }), null);
  assert.equal(beforeSend({ ...pageview, __cdp: 'Alice' }), null);
  assert.equal(beforeSend({ ...pageview, url: 'https://gitmas.lol/?login=Alice' }), null);
  active.document.referrer = 'https://github.com/Alice';
  assert.equal(beforeSend(pageview), null);
  active.document.referrer = 'https://github.com/';
  active.localStorage.getItem = () => '{"userId":"Alice"}';
  assert.equal(beforeSend(pageview), null);
  active.localStorage.getItem = () => null;
  active.document.querySelector = () => ({});
  assert.equal(beforeSend(pageview), null);
  active.document.querySelector = () => null;
  active.location.hash = '#Alice';
  assert.equal(beforeSend(pageview), null);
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
