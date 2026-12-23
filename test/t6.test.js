const test = require('node:test');
const assert = require('node:assert/strict');
const { readFile, access } = require('node:fs/promises');
const { join } = require('node:path');
const vm = require('node:vm');

const root = join(__dirname, '..');

async function renderFixture(fixture) {
  const source = await readFile(join(root, 'public', 'export.js'), 'utf8');
  const calls = [];
  const context = {
    fillRect() {},
    fillText(text, x, y) {
      calls.push({ text, x, y, font: this.font });
    },
    measureText: (text) => ({ width: text.length * 10 }),
    beginPath() {},
    moveTo() {},
    lineTo() {},
    stroke() {},
    drawImage() {}
  };
  const button = { parentElement: {}, addEventListener() {} };
  const canvas = { getContext: () => context };
  const document = {
    getElementById: (id) => (id === 'export-canvas' ? canvas : button),
    fonts: { load: async () => {} },
    body: { classList: { toggle() {} } }
  };
  class Image {
    set src(value) {
      this.naturalWidth = 100;
      this.naturalHeight = 100;
      queueMicrotask(() => this.onload());
    }
  }
  const scope = {
    document,
    window: {},
    location: { search: `?fixture=${fixture}` },
    URLSearchParams,
    fetch: async () => ({
      ok: true,
      json: async () =>
        JSON.parse(await readFile(join(root, 'public', 'fixtures', `${fixture}.json`)))
    }),
    Image,
    Intl,
    Date
  };
  vm.runInNewContext(source, scope);
  assert.equal(await scope.GitmasExport.ready, true, fixture);
  return calls;
}

test('export shell presents a fixed 1600 by 900 canvas and download control', async () => {
  const html = await readFile(join(root, 'public', 'export.html'), 'utf8');
  assert.match(html, /width="1600" height="900"/);
  assert.match(html, /1600 × 900/);
  assert.match(html, /id="download-export"/);
  await access(join(root, 'public', 'export.js'));
});

test('export renderer uses fixtures only and includes gitmas.lol', async () => {
  const js = await readFile(join(root, 'public', 'export.js'), 'utf8');
  assert.match(js, /1600/);
  assert.match(js, /900/);
  assert.match(js, /\/fixtures\/\$\{selected\}\.json/);
  assert.match(js, /SAMPLE REPORT · 15 DECEMBER 2026 UTC/);
  assert.match(js, /gitmas\.lol/);
  assert.match(js, /toDataURL\('image\/png'\)/);
  assert.doesNotMatch(js, /innerHTML|eval\(/);
  assert.match(js, /540 72px "Cinzel"/);
  assert.match(js, /530 28px "Fraunces"/);
  assert.match(js, /550 28px "Cormorant Garamond"/);
  assert.match(js, /640 26px "Source Sans 3"/);
  assert.match(js, /400 18px "IBM Plex Mono"/);
});

test('report provides the shared local PNG preview from its sharing dialog', async () => {
  const html = await readFile(join(root, 'public', 'report.html'), 'utf8');
  const sharing = await readFile(join(root, 'public', 'sharing.js'), 'utf8');
  assert.match(html, /id="share-report"/);
  assert.match(html, /data-dialog-open="share-dialog"/);
  assert.match(sharing, /\/export\.html\?fixture=\$\{encodeURIComponent\(fixture\)\}&embed=1/);
});

test('export matches the reference composition and UTC date format', async () => {
  const js = await readFile(join(root, 'public', 'export.js'), 'utf8');
  assert.match(js, /const columnWidth = 496/);
  assert.match(js, /552/);
  assert.match(js, /1048/);
  assert.match(js, /containRect/);
  assert.match(js, /utcHumanDate/);
  assert.match(js, /month: 'short'/);
  assert.match(js, /context\.fillText\('gitmas\.lol', width - 56, 760\)/);
  assert.match(js, /context\.fillText\(`Between Ghosts/);
  assert.match(js, /context\.textAlign = 'right'/);
});

test('sample and live exports add bottom-left Clew Labs attribution without displacing existing copy', async () => {
  const source = await readFile(join(root, 'public', 'export.js'), 'utf8');
  const sample = JSON.parse(await readFile(join(root, 'public', 'sample.json'), 'utf8'));

  for (const fixture of ['sample', 'live']) {
    const calls = [];
    const context = {
      fillRect() {},
      fillText(text, x, y) {
        calls.push({ text, x, y, align: this.textAlign, color: this.fillStyle, font: this.font });
      },
      measureText: (text) => ({ width: text.length * 10 }),
      beginPath() {},
      moveTo() {},
      lineTo() {},
      stroke() {},
      drawImage() {}
    };
    const button = { parentElement: {}, addEventListener() {} };
    const canvas = { getContext: () => context };
    const document = {
      getElementById: (id) => (id === 'export-canvas' ? canvas : button),
      fonts: { load: async () => {} },
      body: { classList: { toggle() {} } }
    };
    class Image {
      set src(value) {
        this.naturalWidth = 100;
        this.naturalHeight = 100;
        queueMicrotask(() => this.onload());
      }
    }
    const scope = {
      document,
      window: { parent: { carolReport: sample } },
      location: { search: `?fixture=${fixture}` },
      URLSearchParams,
      fetch: async () => ({ ok: true, json: async () => sample }),
      Image,
      Intl,
      Date
    };
    vm.runInNewContext(source, scope);
    assert.equal(await scope.GitmasExport.ready, true, fixture);
    const attribution = calls.find((call) => call.text === 'clewlabs.org');
    assert.ok(attribution, fixture);
    assert.equal(attribution.x, 56);
    assert.equal(attribution.y, 890);
    assert.equal(attribution.align, 'left');
    assert.equal(attribution.color, '#D9B774');
    assert.match(attribution.font, /16px/);
    assert.ok(calls.some((call) => call.text.startsWith('Between Ghosts:')));
    assert.ok(calls.some((call) => call.text === 'gitmas.lol'));
    assert.ok(calls.some((call) => call.text === sample.story.christmasMorning.closing));
  }
});

test('complete zero-result export wraps the future ghost dialogue without moving the zero count', async () => {
  const calls = await renderFixture('empty');
  const dialogue = 'No TODOs. No STUBs. Either remarkable discipline or excellent concealment.';
  const wrappedCalls = calls.filter(
    (call) => call.x === 1296 && call.y >= 390 && call.y < 466 && call.font.includes('Cormorant')
  );
  assert.equal(wrappedCalls.map((call) => call.text).join(' '), dialogue);
  assert.ok(wrappedCalls.length > 1 && wrappedCalls.length <= 2);
  assert.ok(wrappedCalls.every((call) => call.text.length * 10 <= 432));
  assert.ok(wrappedCalls[0].y - 16 > 390 + 6);
  assert.ok(wrappedCalls[wrappedCalls.length - 1].y + 4 < 466 - 20);
  assert.deepEqual(
    wrappedCalls.map((call) => call.y),
    [414, 436]
  );
  assert.ok(calls.some((call) => call.text === '0 files' && call.y === 466));
  assert.ok(calls.some((call) => call.text === 'God bless us, every commit.'));
});

test('partial and unavailable exports do not display complete zero-result future dialogue', async () => {
  for (const fixture of ['partial', 'unavailable']) {
    const calls = await renderFixture(fixture);
    assert.equal(
      calls.some((call) =>
        call.text.includes(
          'No TODOs. No STUBs. Either remarkable discipline or excellent concealment.'
        )
      ),
      false,
      fixture
    );
  }
});
