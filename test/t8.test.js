const test = require('node:test');
const assert = require('node:assert/strict');
const { Readable } = require('node:stream');
const { validateCarolBody, createCarolHandler } = require('../api/carol');

function mockResponse() {
  return {
    statusCode: 200,
    headers: {},
    body: '',
    setHeader(name, value) {
      this.headers[name.toLowerCase()] = value;
    },
    end(body = '') {
      this.body = body;
    }
  };
}

test('rejects methods, media type and malformed input with no-store responses', async () => {
  const handler = createCarolHandler({
    allowLive: false,
    fetchImpl: async () => ({ ok: true, status: 200, json: async () => [] })
  });

  const getResponse = mockResponse();
  await handler({ method: 'GET', headers: {}, url: '/api/carol' }, getResponse);
  assert.equal(getResponse.statusCode, 405);
  assert.equal(getResponse.headers['cache-control'], 'no-store');

  const wrongMediaResponse = mockResponse();
  await handler({ method: 'POST', headers: { 'content-type': 'text/plain' } }, wrongMediaResponse);
  assert.equal(wrongMediaResponse.statusCode, 415);

  const malformedRequest = Readable.from([JSON.stringify({ username: 'bad name' })]);
  malformedRequest.method = 'POST';
  malformedRequest.headers = { 'content-type': 'application/json' };
  const malformedResponse = mockResponse();
  await handler(malformedRequest, malformedResponse);
  assert.equal(malformedResponse.statusCode, 400);
});

test('validates trimmed and @-prefixed individual logins', () => {
  assert.equal(validateCarolBody({ username: '  @octocat  ' }), 'octocat');
  assert.throws(() => validateCarolBody({ username: 'bad name' }), /valid individual/);
  assert.throws(() => validateCarolBody({}), /username/);
});

test('does not perform live work when allowLive is false', async () => {
  let calls = 0;
  const fetchImpl = async () => {
    calls += 1;
    return { ok: true, status: 200, json: async () => [] };
  };
  const handler = createCarolHandler({ allowLive: false, fetchImpl });
  const request = Readable.from([JSON.stringify({ username: 'octocat' })]);
  request.method = 'POST';
  request.headers = { 'content-type': 'application/json' };
  const response = mockResponse();
  await handler(request, response);
  assert.equal(response.statusCode, 503);
  assert.equal(calls, 0);
  assert.equal(response.headers['cache-control'], 'no-store');
});

test('live adapter produces a bounded public report with mocked fetch', async () => {
  let calls = 0;
  const fetchImpl = async (url) => {
    calls += 1;
    if (String(url).endsWith('/users/octocat')) {
      return { ok: true, json: async () => ({ login: 'octocat', type: 'User' }) };
    }
    if (String(url).includes('/users/octocat/repos')) {
      return { ok: true, status: 200, json: async () => [] };
    }
    return {
      ok: true,
      status: 200,
      json: async () => ({ items: [], incomplete_results: false, total_count: 0 })
    };
  };
  const handler = createCarolHandler({ allowLive: true, fetchImpl, reportYear: 2026 });
  const request = Readable.from([JSON.stringify({ username: 'octocat' })]);
  request.method = 'POST';
  request.headers = { 'content-type': 'application/json' };
  const response = mockResponse();
  await handler(request, response);
  assert.equal(response.statusCode, 200);
  const report = JSON.parse(response.body);
  assert.equal(report.login, 'octocat');
  assert.equal(report.repoStatus, 'complete');
  assert.equal(report.searchStatus, 'complete');
  assert.equal(calls, 2);
  assert.equal(response.headers['cache-control'], 'no-store');
});
