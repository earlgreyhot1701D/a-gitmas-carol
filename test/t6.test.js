const test = require('node:test');
const assert = require('node:assert/strict');
const { readFile, access } = require('node:fs/promises');
const { join } = require('node:path');

const root = join(__dirname, '..');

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
