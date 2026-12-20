const test = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { request } = require('node:http');
const { join } = require('node:path');

const root = join(__dirname, '..');

function get(port, path) {
  return new Promise((resolve, reject) => {
    const req = request({ hostname: '127.0.0.1', port, path }, (response) => {
      const chunks = [];
      response.on('data', (chunk) => chunks.push(chunk));
      response.on('end', () => {
        resolve({
          statusCode: response.statusCode,
          headers: response.headers,
          body: Buffer.concat(chunks).toString('utf8')
        });
      });
    });
    req.on('error', reject);
    req.end();
  });
}

test('importing the local server does not start a listener', () => {
  const result = spawnSync(
    process.execPath,
    ['--input-type=module', '-e', "import('./scripts/local-server.mjs')"],
    { cwd: root, encoding: 'utf8', timeout: 3000 }
  );
  assert.equal(result.error, undefined, result.error?.message);
  assert.equal(result.status, 0, result.stderr);
});

test('serves the homepage and required static MIME types', async (t) => {
  const { createLocalServer } = await import('../scripts/local-server.mjs');
  const server = createLocalServer();
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  t.after(() => new Promise((resolve) => server.close(resolve)));

  const port = server.address().port;
  const home = await get(port, '/');
  assert.equal(home.statusCode, 200);
  assert.match(home.body, /<title>A Gitmas Carol \|/);

  for (const [path, expectedType] of [
    ['/fonts/Cinzel-Variable.ttf', 'font/ttf'],
    ['/favicon.ico', 'image/x-icon'],
    ['/site.webmanifest', 'application/manifest+json']
  ]) {
    const response = await get(port, path);
    assert.equal(response.statusCode, 200, path);
    assert.equal(response.headers['content-type'], expectedType, path);
  }
});

test('rejects encoded directory traversal outside public', async (t) => {
  const { createLocalServer } = await import('../scripts/local-server.mjs');
  const server = createLocalServer();
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  t.after(() => new Promise((resolve) => server.close(resolve)));

  const response = await get(server.address().port, '/..%2fapi%2fcarol.js');
  assert.equal(response.statusCode, 403);
  assert.equal(response.body, 'Forbidden');
});
