'use strict';

// One request owns this closure. No visitor data or budgets shared between calls.
function githubBudget(fetchImpl, token, signal) {
  let used = 0,
    stopped = false,
    status = 0,
    retry = 0;
  async function request(url, options = {}) {
    signal.throwIfAborted();
    if (stopped || used >= 8) throw Error('Request budget exhausted');
    const target = new URL(url);
    if (target.origin !== 'https://api.github.com') throw Error('Unexpected origin');
    used++;
    const response = await fetchImpl(target, {
      ...options,
      signal,
      redirect: 'error',
      headers: {
        Accept: 'application/vnd.github+json',
        ...options.headers,
        ...(token ? { Authorization: 'Bearer ' + token } : {})
      }
    });
    signal.throwIfAborted();
    const header = (key) => response.headers?.get?.(key);
    const limited =
      header('x-ratelimit-remaining') === '0' ||
      response.status === 429 ||
      (response.status === 403 && header('retry-after'));
    if (limited) {
      stopped = true;
      status = 429;
      retry = Math.max(
        Number(header('retry-after')) || 0,
        Number(header('x-ratelimit-reset')) - Date.now() / 1000 || 0,
        0
      );
    } else if (!response.ok && response.status === 404) status = 404;
    return response;
  }
  return {
    request,
    get status() {
      return status;
    },
    get retry() {
      return Math.ceil(retry);
    }
  };
}
module.exports = { githubBudget };
