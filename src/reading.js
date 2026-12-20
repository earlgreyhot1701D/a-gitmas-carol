'use strict';

const readings = require('./readings.json');

function familyFor(repo, search, p, n, f, b) {
  if ([repo, search].includes('unavailable')) return 'unavailable';
  if (
    repo !== 'complete' ||
    search !== 'complete' ||
    ![p, n, f, b].every((v) => Number.isSafeInteger(v) && v >= 0)
  ) {
    return 'partial';
  }
  if (p + n + f + b === 0) return 'empty';
  if (f >= 8) return 'list';
  if (p >= 5 && p >= 2 * (n + b)) return 'workshop';
  if (n >= 5 && n >= 2 * (p + b)) return 'busy';
  if (p && n) return 'returning';
  return 'quiet';
}

function reading(report) {
  const { past, present, future } = report.ghosts;
  const totals = [past.total, present.total, future.total, report.betweenCount];
  const family = familyFor(report.repoStatus, report.searchStatus, ...totals);
  const key = [report.year, family, ...totals].join('/');
  let seed = 0;
  for (const letter of key) seed = (Math.imul(31, seed) + letter.charCodeAt(0)) >>> 0;
  const options = readings[family];
  const paragraphs = [...options[seed % options.length]];
  return { paragraphs, excerpt: paragraphs[1], assisted: false };
}

module.exports = { reading, familyFor };
