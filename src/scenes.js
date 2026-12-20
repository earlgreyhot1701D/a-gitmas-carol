'use strict';
const scenes = {
  archive: {
    shelves: 'Past asked for another shelf. Present suggested a smaller ledger.',
    library: '“A library!” cried Past. “I was told to bring a bookcase.”',
    luggage: 'Past charged the other spirits for excess baggage.'
  },
  workshop: {
    lanterns: 'Present lit the workshop. The sun applied for the afternoon off.',
    bells: 'The bells rang for breakfast. Present reviewed the pull request.',
    kettle: 'Present put the kettle on. It immediately opened a second branch.'
  },
  department: {
    later: 'The Department of Eventually has postponed its grand opening.',
    agenda: 'The motion to discuss procrastination was carried forward.',
    pencil: 'Yet to Come pencilled in a meeting with Eventually.'
  },
  flame: {
    candle: '“One light is ample,” said Present, “if we sit a little closer.”',
    wick: 'Present trimmed the wick. Past submitted a glowing review.'
  },
  tidy: {
    crumbs: 'Yet to Come searched the tablecloth and reported only crumbs.',
    receipt: '“No marks?” Past turned the ledger over and checked the back.'
  },
  between: {
    landing: 'The spirits met halfway up the stairs and declared it a destination.',
    pause: '“An interval,” said Present. “Precisely what the orchestra needs.”'
  },
  table: {
    toast: 'Present proposed a toast. Past requested a second reviewer.',
    butter: 'The toast was approved with one small change. More butter.',
    spoon: 'The silver spoon was missing. Past proposed a binary search.'
  }
};
function dialogue(p, n, f, b) {
  if (!p && !n && b) return scenes.between;
  if (f >= Math.max(3, n, p)) return scenes.department;
  if (n === 1 && !p) return scenes.flame;
  if (p >= Math.max(3, 2 * n)) return scenes.archive;
  if (n >= Math.max(3, 2 * p)) return scenes.workshop;
  if (!f) return scenes.tidy;
  return scenes.table;
}
module.exports = { dialogue };
