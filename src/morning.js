'use strict';

const { reading } = require('./reading');
const { dialogue } = require('./scenes');
const plural = (n, one, many) => n + ' ' + (n === 1 ? one : many);
const repos = (n) => plural(n, 'repository', 'repositories');
const files = (n) => plural(n, 'file', 'files');
const beginnings = {
  carriage:
    'On Christmas morning a carriage stopped outside the house. Three spirits climbed down, followed by a ledger wearing a little scarf of its own.',
  breakfast:
    'On Christmas morning the three spirits gathered for breakfast. Past brought the ledger, Present brought the tea, and Yet to Come brought a very small pencil.',
  hearing:
    'At the stroke of eight on Christmas morning, the spirits convened an inquiry into the state of the ledger. The pudding was called as a witness.'
};
const endings = {
  leave:
    'The clock struck nine. Present wrapped tomorrow in brown paper and left it by the hearth. You may open it whenever you please.',
  page: 'Outside, the bells began to ring, first one, then half the town. There will be time enough for another page. You get to choose what goes on it.',
  rest: 'The spirits closed the book, drew up a fourth chair, and made room for you by the fire. Whatever you choose to make next, it can wait until after breakfast.'
};

function choices(report) {
  const {
    past: { total: p },
    present: { total: n },
    future: { total: f }
  } = report.ghosts;
  const partial =
    report.repoStatus !== 'complete' ||
    report.searchStatus !== 'complete' ||
    ![p, n, f].every(Number.isSafeInteger);
  let evidence, joke;
  if (partial) {
    evidence = {
      gap: 'A few pages were missing. Past put down the pen. “We shall confine ourselves,” he said, “to what we can actually see.”',
      fog: 'A bank of fog had swallowed part of the ledger. The spirits agreed that a blank space was no evidence of an empty year.'
    };
    joke = {
      foggy: 'The fog declined to provide a stack trace.',
      witness: 'The ledger exercised its right to remain silent.'
    };
  } else if (p + n + f === 0 && !report.betweenCount) {
    evidence = {
      quiet:
        'The three columns were quiet. Present looked up from the book. “There is considerably more to a year than a public ledger can hold.”',
      margins:
        'The spirits found no entries in their three columns. Past inspected the margins twice, on the excellent grounds that life often happens there.'
    };
    joke = {
      tea: 'For once, the only thing brewing was tea.',
      minutes: 'The minutes of the meeting fit on a biscuit.'
    };
  } else {
    const tally =
      '“Where shall I put my ' +
      repos(p) +
      '?” asked Past. “Beside my ' +
      repos(n) +
      ',” said Present. ';
    const marks =
      f === 0
        ? 'The search found no files bearing either mark.'
        : 'The search found ' + files(f) + ' with possible TODO or STUB marks.';
    const middle =
      report.betweenCount > 0 ? 'Between them sat ' + repos(report.betweenCount) + '. ' : '';
    evidence = {
      room: tally + middle + marks,
      dialogue:
        '“I have ' +
        repos(p) +
        ',” said Past. “And I have ' +
        repos(n) +
        ',” replied Present. ' +
        middle +
        marks,
      ledger:
        'The ledger held ' +
        repos(p) +
        ' for Past and ' +
        repos(n) +
        ' for Present. ' +
        middle +
        marks
    };
    joke = dialogue(p, n, f, report.betweenCount);
  }
  return [beginnings, evidence, joke, endings];
}

function compose(report, ids) {
  const slots = choices(report);
  const selected =
    Array.isArray(ids) &&
    ids.length === 4 &&
    new Set(ids).size === 4 &&
    slots.every((s, i) => typeof ids[i] === 'string' && Object.hasOwn(s, ids[i]));
  if (!selected) return reading(report);
  const [opening, observation, excerpt, end] = slots.map((slot, i) => slot[ids[i]]);
  return {
    paragraphs: [opening + ' ' + observation, excerpt + ' ' + end],
    excerpt,
    assisted: selected
  };
}
module.exports = { compose, choices };
