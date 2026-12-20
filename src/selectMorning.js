'use strict';
const { compose, choices } = require('./morning');

// Only a separately reviewed, no charge adapter may be injected.
// No environment variable alone can activate a provider.
async function selectMorning(report, adapter, remainingMs = 1500) {
  const fallback = () => compose(report);
  if (
    report.repoStatus !== 'complete' ||
    report.searchStatus !== 'complete' ||
    !adapter ||
    adapter.enabled !== true ||
    adapter.zeroCostVerified !== true ||
    !Number.isFinite(remainingMs) ||
    remainingMs < 100 ||
    typeof adapter.choose !== 'function'
  ) {
    return fallback();
  }
  const controller = new AbortController();
  let timer;
  try {
    const slots = choices(report).map((slot) => Object.keys(slot));
    const input = {
      instruction: [
        'Return only a JSON array of exactly four strings. No markdown. Edit a warm Victorian comedy about three spirits.',
        'Counts: Past repos, Present repos, marked files, Between repos. Select a coherent scene.',
        ...slots.map(
          (ids, i) =>
            'Item ' +
            (i + 1) +
            ' (' +
            ['setting', 'reading', 'joke', 'hopeful ending'][i] +
            '): choose ONE of ' +
            ids.join(' or ')
        ),
        'Example of correct order: ' + JSON.stringify(slots.map((s) => s[0]))
      ].join('\n'),
      year: report.year,
      coverage: [report.repoStatus, report.searchStatus],
      counts: ['past', 'present', 'future']
        .map((k) => report.ghosts[k].total)
        .concat(report.betweenCount),
      slots
    };
    if (
      !Number.isSafeInteger(input.year) ||
      !input.coverage.every((s) => ['complete', 'partial', 'unavailable'].includes(s)) ||
      !input.counts.every((n) => Number.isSafeInteger(n) && n >= 0)
    ) {
      return fallback();
    }
    const deadline = new Promise((resolve) => {
      timer = setTimeout(
        () => {
          controller.abort();
          resolve(null);
        },
        Math.min(1500, remainingMs)
      );
    });
    const raw = await Promise.race([adapter.choose(input, controller.signal), deadline]);
    if (controller.signal.aborted) return fallback();
    if (Array.isArray(raw)) {
      if (
        raw.length !== slots.length ||
        !raw.every((id) => typeof id === 'string' && id.length <= 180) ||
        JSON.stringify(raw).length > 180
      ) {
        return fallback();
      }
      return compose(report, raw);
    }
    if (typeof raw !== 'string' || raw.length > 180) return fallback();
    return compose(report, JSON.parse(raw));
  } catch {
    return fallback();
  } finally {
    clearTimeout(timer);
  }
}
module.exports = { selectMorning };
