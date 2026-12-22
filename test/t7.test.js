const test = require('node:test');
const assert = require('node:assert/strict');
const { readFile, access } = require('node:fs/promises');
const vm = require('node:vm');
const { join } = require('node:path');

const root = join(__dirname, '..');

test('homepage presents prominent username entry and sample action', async () => {
  const html = await readFile(join(root, 'public', 'index.html'), 'utf8');
  assert.match(html, /GitHub username/);
  assert.match(html, /Summon the ghosts/);
  assert.match(html, /View sample report/);
  assert.match(html, /<label for="username"/);
  await access(join(root, 'public', 'home.css'));
  await access(join(root, 'public', 'home.js'));
});

test('mobile homepage reserves navigation space and scales the artwork and headline', async () => {
  const css = await readFile(join(root, 'public', 'home.css'), 'utf8');
  assert.match(css, /@media \(max-width: 760px\)[\s\S]*?padding: 56px 16px 16px/);
  assert.match(css, /width: min\(53vw, 242px\)/);
  assert.match(css, /max-width: 12\.8ch/);
  assert.match(
    css,
    /@media \(max-width: 760px\) and \(max-height: 660px\)[\s\S]*?padding-top: 56px/
  );
});

test('homepage validates, trims @ and supports the sample route', async () => {
  const js = await readFile(join(root, 'public', 'home.js'), 'utf8');
  assert.ok(js.includes("replace(/^@/, '')"));
  assert.match(js, /validLogin/);
  assert.doesNotMatch(js, /fixture=complete/);
  assert.match(js, /fixture=sample/);
  assert.ok(js.includes("fetch('/api/carol'"));
});

test('sample fixture is synthetic, dated and uses no live API', async () => {
  const sample = JSON.parse(await readFile(join(root, 'public', 'sample.json'), 'utf8'));
  assert.equal(sample.asOf, '2026-12-15T00:00:00.000Z');
  assert.equal(sample.login, 'sample-account');
  assert.equal(sample.repoStatus, 'complete');
  const js = await readFile(join(root, 'public', 'report.js'), 'utf8');
  assert.match(js, /\/sample\.json/);
  assert.match(js, /Sample report · 15 December 2026 UTC/);
});

test('homepage includes About, clewlabs, no donation links and guarded analytics hook', async () => {
  const html = await readFile(join(root, 'public', 'index.html'), 'utf8');
  assert.match(html, /About A Gitmas Carol/);
  assert.match(html, /https:\/\/clewlabs\.org\//);
  assert.doesNotMatch(html, /buymeacoffee\.com\/earlgreyhot1701d/);
  assert.match(html, /\/analytics\.js/);
  assert.doesNotMatch(html, /track\(|customEvent|gtag|GTM/);
});

test('behavior: submitted usernames stay out of report URLs and valid submit posts once and opens its own report', async () => {
  const js = await readFile(join(root, 'public', 'home.js'), 'utf8');
  let submitHandler;
  let sampleHandler;
  const location = { href: '' };
  const input = { value: '@octocat', focus() {} };
  const error = { textContent: '' };
  const form = {
    querySelector() {
      return {};
    },
    addEventListener(name, handler) {
      if (name === 'submit') submitHandler = handler;
    }
  };
  const sampleButton = {
    addEventListener(name, handler) {
      if (name === 'click') sampleHandler = handler;
    }
  };
  const document = {
    getElementById(id) {
      return {
        'username-form': form,
        username: input,
        'form-error': error,
        'sample-action': sampleButton
      }[id];
    }
  };
  const frame = { style: {}, focus() {} };
  document.createElement = () => frame;
  document.body = { style: {}, replaceChildren() {} };
  const calls = [];
  const ctx = {
    document,
    location,
    fetch: async (url, opts) => {
      calls.push([url, opts.method, opts.body]);
      return { ok: true, json: async () => ({ login: 'Octocat', ghosts: {}, story: {} }) };
    }
  };
  vm.runInNewContext(js, ctx);
  await Promise.all([1, 2].map(() => submitHandler({ preventDefault() {} })));
  assert.deepEqual(calls, [['/api/carol', 'POST', JSON.stringify({ username: 'octocat' })]]);
  assert.equal(frame.src, '/report.html?fixture=live');
  assert.equal(ctx.carolReport.login, 'Octocat');
  assert.equal(document.title, 'Report | A Gitmas Carol');
  assert.doesNotMatch(document.title, /octocat/i);
  assert.equal(location.href, '');
  assert.doesNotMatch(location.href, /octocat|username|login=/);
  sampleHandler();
  assert.equal(location.href, '/report.html?fixture=sample');
});

test('behavior: sample remains available after the live API is unavailable', async () => {
  const js = await readFile(join(root, 'public', 'home.js'), 'utf8');
  let submitHandler;
  let sampleHandler;
  const location = { href: '' };
  const input = { value: 'octocat', focus() {} };
  const error = { textContent: '' };
  const submit = { disabled: false };
  const form = {
    querySelector() {
      return submit;
    },
    addEventListener(name, handler) {
      if (name === 'submit') submitHandler = handler;
    }
  };
  const sampleButton = {
    addEventListener(name, handler) {
      if (name === 'click') sampleHandler = handler;
    }
  };
  const document = {
    getElementById(id) {
      return {
        'username-form': form,
        username: input,
        'form-error': error,
        'sample-action': sampleButton
      }[id];
    },
    body: { replaceChildren() {}, style: {} }
  };
  let calls = 0;
  const fetch = async () => {
    calls += 1;
    throw new Error('offline fixture');
  };
  vm.runInNewContext(js, { document, location, fetch });

  await submitHandler({ preventDefault() {} });
  assert.match(error.textContent, /could not reach GitHub.*view the sample/i);
  assert.equal(submit.disabled, false);
  sampleHandler();
  assert.equal(location.href, '/report.html?fixture=sample');
  assert.equal(calls, 1);
});

test('behavior: sample export requests /sample.json and identifies the dated sample', async () => {
  const js = await readFile(join(root, 'public', 'export.js'), 'utf8');
  let requestedUrl = '';
  const context = {
    fillStyle: '',
    font: '',
    textAlign: '',
    lineWidth: 0,
    fillRect() {},
    fillText() {},
    beginPath() {},
    moveTo() {},
    lineTo() {},
    stroke() {},
    drawImage() {},
    measureText(text) {
      return { width: String(text).length * 10 };
    },
    createLinearGradient() {
      return { addColorStop() {} };
    }
  };
  const canvas = {
    width: 1600,
    height: 900,
    getContext() {
      return context;
    },
    toDataURL() {
      return 'data:image/png;base64,AA';
    }
  };
  const download = { addEventListener() {}, hidden: false, parentElement: { hidden: false } };
  const document = {
    fonts: { load: async () => [] },
    body: { classList: { toggle() {} } },
    getElementById(id) {
      return id === 'export-canvas' ? canvas : download;
    },
    createElement() {
      return { href: '', download: '', click() {} };
    }
  };
  class MockImage {
    set src(value) {
      this.naturalWidth = 640;
      this.naturalHeight = 640;
      setImmediate(() => this.onload());
    }
  }
  const contextObject = {
    document,
    URLSearchParams,
    Image: MockImage,
    fetch: async (url) => {
      requestedUrl = String(url);
      return {
        ok: true,
        json: async () =>
          JSON.parse(require('node:fs').readFileSync(join(root, 'public', 'sample.json'), 'utf8'))
      };
    },
    location: { search: '?fixture=sample' },
    setTimeout,
    clearTimeout
  };
  vm.runInNewContext(js, contextObject);
  await new Promise((resolve) => setTimeout(resolve, 30));
  assert.equal(requestedUrl, '/sample.json');
  assert.equal(contextObject.getExportFixtureUrl('sample'), '/sample.json');
  assert.equal(contextObject.getExportFixtureUrl('complete'), '/fixtures/complete.json');
  assert.match(js, /SAMPLE REPORT · 15 DECEMBER 2026 UTC/);
});

test('sample report has an accessible homepage return and SHARING markers', async () => {
  const html = await readFile(join(root, 'public', 'report.html'), 'utf8');
  const index = await readFile(join(root, 'public', 'index.html'), 'utf8');
  assert.match(html, /id="report-home"[^>]+href="\/" target="_top"/);
  assert.match(html, /← Home/);
  assert.match(html, /<!-- gitmas:about -->[\s\S]*<!-- \/gitmas:about -->/);
  assert.match(index, /<!-- gitmas:head -->[\s\S]*<!-- \/gitmas:head -->/);
  assert.match(index, /<!-- gitmas:about -->[\s\S]*<!-- \/gitmas:about -->/);
});
