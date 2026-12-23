const test = require('node:test');
const assert = require('node:assert/strict');
const { readFile, access } = require('node:fs/promises');
const { join } = require('node:path');
const vm = require('node:vm');
const { openingFor } = require('../src/story');

const root = join(__dirname, '..');

test('sample and live reports use nonpersonal browser titles', async () => {
  const source = await readFile(join(root, 'public', 'report.js'), 'utf8');
  const sample = JSON.parse(await readFile(join(root, 'public', 'sample.json'), 'utf8'));
  for (const [fixture, expected] of [
    ['sample', 'Sample Report | A Gitmas Carol'],
    ['complete', 'Sample Report | A Gitmas Carol'],
    ['live', 'Report | A Gitmas Carol']
  ]) {
    const elements = new Map();
    const makeElement = () => ({
      style: {},
      append() {},
      replaceChildren() {},
      addEventListener() {}
    });
    const document = {
      title: 'initial',
      body: { dataset: {} },
      getElementById(id) {
        if (!elements.has(id)) elements.set(id, makeElement());
        return elements.get(id);
      },
      createElement: makeElement
    };
    const window = {
      parent: { carolReport: sample },
      GitmasInfoTooltips: { install() {} }
    };
    const errors = [];
    vm.runInNewContext(source, {
      document,
      window,
      location: { search: `?fixture=${fixture}` },
      URLSearchParams,
      URL,
      fetch: async () => ({ ok: true, json: async () => sample }),
      console: { error: (...args) => errors.push(args) },
      Date,
      Intl
    });
    await new Promise((resolve) => setImmediate(resolve));
    assert.deepEqual(errors, [], fixture);
    assert.equal(document.title, expected, fixture);
    assert.doesNotMatch(document.title, /sample-account/i);
  }
});

test('uses the approved two-sentence UTC opening in every fixture', async () => {
  for (const name of ['complete', 'empty', 'partial', 'unavailable']) {
    const model = JSON.parse(
      await readFile(join(root, 'public', 'fixtures', `${name}.json`), 'utf8')
    );
    assert.equal(
      model.story.opening,
      'On the fifteenth of December, three spirits came calling.\nBeing an account of the repositories of ' +
        `${model.login},\nin the year ${model.year}.`
    );
  }
});

test('only the complete empty fixture carries the future ghost zero-result dialogue', async () => {
  const empty = JSON.parse(await readFile(join(root, 'public', 'fixtures', 'empty.json'), 'utf8'));
  const partial = JSON.parse(
    await readFile(join(root, 'public', 'fixtures', 'partial.json'), 'utf8')
  );
  const unavailable = JSON.parse(
    await readFile(join(root, 'public', 'fixtures', 'unavailable.json'), 'utf8')
  );
  const dialogue = 'No TODOs. No STUBs. Either remarkable discipline or excellent concealment.';

  assert.equal(empty.searchStatus, 'complete');
  assert.equal(empty.ghosts.future.total, 0);
  assert.equal(empty.story.ghosts.future, dialogue);
  for (const model of [partial, unavailable]) {
    assert.notEqual(model.story.ghosts.future, dialogue);
  }

  const css = await readFile(join(root, 'public', 'report.css'), 'utf8');
  const dialogueStyles = css.match(/\.ghost-dialogue\s*\{([^}]*)\}/s)?.[1];
  assert.ok(dialogueStyles);
  assert.match(dialogueStyles, /line-height:\s*1\.25/);
  assert.doesNotMatch(dialogueStyles, /white-space:\s*nowrap/);
  assert.match(css, /@media \(max-width: 760px\)[\s\S]*?\.ghost-dialogue\s*\{\s*text-align: left;/);
});

test('opening helper generates English month and ordinal words from UTC date', () => {
  const model = {
    asOf: '2027-01-21T23:59:59.999Z',
    login: 'winter-builder',
    year: 2027
  };
  assert.equal(
    openingFor(model),
    'On the twenty-first of January, three spirits came calling.\nBeing an account of the repositories of winter-builder,\nin the year 2027.'
  );
});

test('report shell contains approved art, three ghosts and safe DOM hooks', async () => {
  const html = await readFile(join(root, 'public', 'report.html'), 'utf8');
  assert.match(html, /<h1>A Gitmas Carol<\/h1>/);
  assert.match(html, /Ghost of Commits Past/);
  assert.match(html, /Ghost of Commits Present/);
  assert.match(html, /Ghost of Commits Yet to Come/);
  assert.match(html, /How the ghosts decide/);
  assert.match(html, /A few pages are missing from the ledger/);
  assert.match(html, /Christmas Morning/);
  assert.match(html, /ghost-summary/);
  assert.match(html, /\/art\/past\.webp/);
  assert.match(html, /\/art\/present\.webp/);
  assert.match(html, /\/art\/future\.webp/);
  assert.match(html, /id="past"/);
  assert.match(html, /id="present"/);
  assert.match(html, /id="future"/);
});

test('report styles provide three columns, mobile stacking and visible keyboard focus', async () => {
  const css = await readFile(join(root, 'public', 'report.css'), 'utf8');
  assert.match(css, /repeat\(3, minmax\(0, 1fr\)\)/);
  assert.match(css, /@media \(max-width: 760px\)/);
  assert.match(css, /grid-template-columns: 1fr/);
  assert.match(css, /a:focus-visible/);
});

test('report header uses the approved desktop and mobile spacing', async () => {
  const css = await readFile(join(root, 'public', 'report.css'), 'utf8');
  assert.match(css, /\.username-year\s*\{\s*margin: 8px 0 0;/);
  assert.match(css, /\.share-report\s*\{\s*margin: 16px auto 24px;\s*\}/);
  assert.match(
    css,
    /@media \(max-width: 760px\)[\s\S]*?\.opening\s*\{\s*margin-bottom: 18px;\s*\}/
  );
  assert.match(
    css,
    /@media \(max-width: 760px\)[\s\S]*?\.share-report\s*\{\s*margin: 12px auto 18px;/
  );
  assert.match(
    css,
    /@media \(max-width: 760px\)[\s\S]*?\.ghost-summary\s*\{[^}]*border-top: 1px solid var\(--gold\);/
  );
  assert.match(css, /\.ghost-columns\s*\{[^}]*border-top: 1px solid var\(--gold\);/);
  assert.match(css, /@media \(max-width: 760px\)[\s\S]*?\.ghost-columns\s*\{[^}]*border-top: 0;/);
  assert.match(
    css,
    /@media \(max-width: 360px\)[\s\S]*?\.opening\s*\{\s*margin-bottom: 18px;\s*\}/
  );
  assert.match(
    css,
    /@media \(max-width: 360px\)[\s\S]*?\.share-report\s*\{\s*min-height: 40px;\s*margin: 12px auto 18px;/
  );
  assert.match(
    css,
    /@media \(max-width: 360px\)[\s\S]*?\.ghost-summary a\s*\{[^}]*padding-block: 0;[^}]*min-height: 44px;/
  );
  assert.match(css, /overflow-wrap: anywhere/);
  assert.match(css, /font-size: 16px/);
  assert.match(css, /clamp\(160px, 21vh, 190px\)/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
});

test('renderer rejects unsafe links and uses textContent-safe DOM writes', async () => {
  const js = await readFile(join(root, 'public', 'report.js'), 'utf8');
  assert.match(js, /textContent/);
  assert.doesNotMatch(js, /innerHTML|insertAdjacentHTML|eval\(/);
  assert.match(js, /parsed\.hostname !== 'github\.com'/);
  assert.match(js, /parsed\.protocol !== 'https:'/);
});

test('fixtures cover complete, empty, partial and unavailable report states', async () => {
  for (const name of ['complete', 'empty', 'partial', 'unavailable']) {
    const model = JSON.parse(
      await readFile(join(root, 'public', 'fixtures', `${name}.json`), 'utf8')
    );
    assert.equal(model.asOf, '2026-12-15T12:34:56.000Z');
    assert.ok(model.ghosts.past);
    assert.ok(model.ghosts.present);
    assert.ok(model.ghosts.future);
  }
});

test('approved WebP assets and local server entry exist', async () => {
  for (const name of ['past', 'present', 'future']) {
    await access(join(root, 'public', 'art', `${name}.webp`));
  }
  await access(join(root, 'scripts', 'local-server.mjs'));
});

test('Christmas Edition fonts are bundled locally with their licenses', async () => {
  for (const name of [
    'Cinzel-Variable.ttf',
    'Fraunces-Variable.ttf',
    'CormorantGaramond-Italic-Variable.ttf',
    'SourceSans3-Variable.ttf',
    'IBMPlexMono-Regular.ttf'
  ]) {
    await access(join(root, 'public', 'fonts', name));
  }
  for (const name of [
    'cinzel-OFL.txt',
    'fraunces-OFL.txt',
    'cormorantgaramond-OFL.txt',
    'sourcesans3-OFL.txt',
    'ibmplexmono-OFL.txt'
  ]) {
    await access(join(root, 'public', 'fonts', name));
  }
  const css = await readFile(join(root, 'public', 'report.css'), 'utf8');
  assert.match(css, /font-family: "Cinzel"/);
  assert.match(css, /font-family: "Fraunces"/);
  assert.match(css, /font-family: "Cormorant Garamond"/);
  assert.match(css, /font-family: "Source Sans 3"/);
  assert.match(css, /font-family: "IBM Plex Mono"/);
});

test('partial reporting uses one shared notice and no repeated incomplete dialogue', async () => {
  const html = await readFile(join(root, 'public', 'report.html'), 'utf8');
  const js = await readFile(join(root, 'public', 'report.js'), 'utf8');
  assert.match(
    html,
    /A few pages are missing from the ledger\. Here is what the spirits could recover\./
  );
  assert.match(js, /None found so far/);
  assert.match(js, /model\.repoStatus === 'partial' \|\| model\.repoStatus === 'unavailable'/);
  assert.match(js, /model\.searchStatus === 'partial' \|\| model\.searchStatus === 'unavailable'/);
  const partial = JSON.parse(
    await readFile(join(root, 'public', 'fixtures', 'partial.json'), 'utf8')
  );
  assert.equal(partial.ghosts.present.total, 0);
  assert.equal(partial.ghosts.present.status, 'partial');
});

test('unavailable reporting uses one shared notice and removes repeated missing-page dialogue', async () => {
  const js = await readFile(join(root, 'public', 'report.js'), 'utf8');
  assert.match(js, /The ledger is unavailable\. The spirits could not recover these pages\./);
  assert.match(js, /model\.repoStatus === 'partial' \|\| model\.repoStatus === 'unavailable'/);
  assert.match(js, /model\.searchStatus === 'partial' \|\| model\.searchStatus === 'unavailable'/);
});
