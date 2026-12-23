const { compose } = require('./morning');
const INCOMPLETE_LINE = 'A page is missing from the ledger.';
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December'
];

const NUMBER_WORDS = [
  'zeroth',
  'first',
  'second',
  'third',
  'fourth',
  'fifth',
  'sixth',
  'seventh',
  'eighth',
  'ninth',
  'tenth',
  'eleventh',
  'twelfth',
  'thirteenth',
  'fourteenth',
  'fifteenth',
  'sixteenth',
  'seventeenth',
  'eighteenth',
  'nineteenth',
  'twentieth',
  'twenty-first',
  'twenty-second',
  'twenty-third',
  'twenty-fourth',
  'twenty-fifth',
  'twenty-sixth',
  'twenty-seventh',
  'twenty-eighth',
  'twenty-ninth',
  'thirtieth',
  'thirty-first'
];

function openingFor(report) {
  const date = new Date(report.asOf);
  const day = date.getUTCDate();
  const month = MONTHS[date.getUTCMonth()];
  return `On the ${NUMBER_WORDS[day]} of ${month}, three spirits came calling.\nBeing an account of the repositories of ${report.login},\nin the year ${report.year}.`;
}

const DIALOGUE = {
  past: {
    zero: 'The shelves are quiet.',
    one: 'One volume rests on the shelf.',
    many: 'The ledger remembers.'
  },
  present: {
    zero: 'All is quiet in the workshop.',
    one: 'One lantern is lit.',
    many: (count) => `${count} repositories. One very busy lantern.`
  },
  future: {
    zero: 'No TODOs. No STUBs. Either remarkable discipline or excellent concealment.',
    one: 'One file awaits.',
    many: (count) => `${count} files bear the mark.`
  }
};

function dialogueFor(key, count, status) {
  if (status !== 'complete') return INCOMPLETE_LINE;
  if (count === 0) return DIALOGUE[key].zero;
  if (count === 1) return DIALOGUE[key].one;
  const many = DIALOGUE[key].many;
  return typeof many === 'function' ? many(count) : many;
}

function buildStory(report) {
  return {
    opening: openingFor(report),
    ghosts: {
      past: dialogueFor('past', report.ghosts.past.total, report.ghosts.past.status),
      present: dialogueFor('present', report.ghosts.present.total, report.ghosts.present.status),
      future: dialogueFor('future', report.ghosts.future.total, report.ghosts.future.status)
    },
    christmasMorning: {
      ...compose(report),
      headline: 'The future is not yet written.',
      closing: 'God bless us, every commit.',
      action: report.christmasMorning.action,
      alternative: report.christmasMorning.action ? null : 'Another reading is waiting.'
    }
  };
}

module.exports = { buildStory, openingFor, dialogueFor, INCOMPLETE_LINE };
