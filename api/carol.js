const { githubBudget } = require('../src/githubBudget');
const { productionEditor } = require('../src/productionEditor');
const { selectMorning } = require('../src/selectMorning');
const { fetchRepos } = require('../src/fetchRepos');
const { classifyRepos } = require('../src/classify');
const { scanStubs } = require('../src/scanStubs');
const { assembleReport } = require('../src/report');

const MAX_BODY_BYTES = 16384;
const DEFAULT_TIMEOUT_MS = 12000;
const LOGIN_PATTERN = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?$/;

function setNoStore(response) {
  response.setHeader('Cache-Control', 'no-store');
  response.setHeader('X-Robots-Tag', 'noindex');
}

function sendJson(response, status, body) {
  setNoStore(response);
  response.statusCode = status;
  response.setHeader('Content-Type', 'application/json; charset=utf-8');
  response.end(JSON.stringify(body));
}

function validateCarolBody(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw new TypeError('A JSON username object is required.');
  }
  if (typeof body.username !== 'string') {
    throw new TypeError('A GitHub username is required.');
  }
  const login = body.username.trim().replace(/^@/, '');
  if (!LOGIN_PATTERN.test(login)) {
    throw new TypeError('A valid individual GitHub username is required.');
  }
  return login;
}

async function readJsonBody(request) {
  if (request.body !== undefined) {
    const raw = request.body;
    const text =
      typeof raw === 'string' || Buffer.isBuffer(raw) ? String(raw) : JSON.stringify(raw);
    if (Buffer.byteLength(text) > MAX_BODY_BYTES) {
      throw new RangeError('Request body is too large.');
    }
    return JSON.parse(text);
  }
  let body = '';
  for await (const chunk of request) {
    body += chunk;
    if (Buffer.byteLength(body) > MAX_BODY_BYTES) {
      throw new RangeError('Request body is too large.');
    }
  }
  try {
    return JSON.parse(body);
  } catch {
    throw new SyntaxError('The request body must contain valid JSON.');
  }
}

function createCarolHandler({
  fetchImpl = globalThis.fetch,
  reportYear = 2026,
  token,
  allowLive = false,
  storyteller = null,
  timeoutMs = DEFAULT_TIMEOUT_MS
} = {}) {
  if (typeof fetchImpl !== 'function') {
    throw new TypeError('A fetch implementation is required.');
  }

  return async function handleCarolRequest(request, response) {
    setNoStore(response);

    if (request.method !== 'POST') {
      sendJson(response, 405, { error: 'Method not allowed.' });
      return;
    }
    const contentType = String(request.headers['content-type'] || '')
      .split(';')[0]
      .trim()
      .toLowerCase();
    if (contentType !== 'application/json') {
      sendJson(response, 415, { error: 'Content-Type must be application/json.' });
      return;
    }

    let login;
    try {
      login = validateCarolBody(await readJsonBody(request));
    } catch (error) {
      if (error instanceof RangeError) {
        sendJson(response, 413, { error: 'Request body is too large.' });
      } else {
        sendJson(response, 400, { error: 'Invalid JSON username request.' });
      }
      return;
    }

    if (!allowLive) {
      sendJson(response, 503, { error: 'Live reports are not available in this environment.' });
      return;
    }

    const controller = new AbortController();
    const startedAt = performance.now();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    const budget = githubBudget(fetchImpl, token, controller.signal);
    try {
      const safeFetch = budget.request;
      const account = await safeFetch('https://api.github.com/users/' + login);
      if (!account.ok) throw Error('Lookup failed');
      const user = await account.json();
      if (user.type !== 'User') {
        return sendJson(response, 422, { error: 'Enter an individual GitHub account.' });
      }
      if (typeof user.login !== 'string' || user.login.toLowerCase() !== login.toLowerCase()) {
        throw Error('Unexpected account');
      }
      login = user.login;
      const retrieval = await fetchRepos(login, {
        fetchImpl: safeFetch,
        signal: controller.signal
      });
      const repositoryReport = classifyRepos(retrieval, { reportYear, login });
      repositoryReport.searchAllowlist = retrieval.repositories
        .map((repository) => repository.full_name)
        .filter((fullName) => typeof fullName === 'string')
        .sort();
      const searchResult = await scanStubs(login, repositoryReport.searchAllowlist, {
        repositories: retrieval.repositories,
        fetchImpl: safeFetch,
        signal: controller.signal
      });
      const result = assembleReport({
        login,
        repositoryReport,
        searchResult
      });
      if (budget.retry) {
        response.setHeader('Retry-After', String(budget.retry));
      }
      if (budget.status === 429 && result.searchStatus !== 'complete') {
        result.warnings.push('GitHub limited this report. Please try again later.');
      }
      if (storyteller && !controller.signal.aborted) {
        const remaining = timeoutMs - (performance.now() - startedAt) - 100;
        Object.assign(
          result.story.christmasMorning,
          await selectMorning(result, storyteller, remaining)
        );
      }
      const publicResult = { ...result };
      delete publicResult.searchAllowlist;
      sendJson(response, 200, publicResult);
    } catch {
      if (controller.signal.aborted) {
        sendJson(response, 504, { error: 'The report request timed out.' });
      } else if (budget.status === 429) {
        if (budget.retry) {
          response.setHeader('Retry-After', String(budget.retry));
        }
        sendJson(response, 429, { error: 'GitHub is limiting requests. Please try again later.' });
      } else if (budget.status === 404) {
        sendJson(response, 404, { error: 'GitHub account not found.' });
      } else {
        sendJson(response, 502, { error: 'Unable to retrieve a public report.' });
      }
    } finally {
      clearTimeout(timer);
    }
  };
}

module.exports = function carol(request, response) {
  const token = process.env.GITHUB_TOKEN;
  return createCarolHandler({
    token,
    storyteller: productionEditor(process.env),
    allowLive: Boolean(token) && process.env.GITMAS_LIVE === '1'
  })(request, response);
};
module.exports.createCarolHandler = createCarolHandler;
module.exports.validateCarolBody = validateCarolBody;
module.exports.readJsonBody = readJsonBody;
