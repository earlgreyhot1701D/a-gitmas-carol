(function () {
  'use strict';

  function text(id, value) {
    document.getElementById(id).textContent = value;
  }

  function safeGitHubHref(url) {
    try {
      const parsed = new URL(url);
      if (parsed.protocol !== 'https:' || parsed.hostname !== 'github.com') return null;
      if (parsed.username || parsed.password || parsed.port || parsed.search || parsed.hash) {
        return null;
      }
      return parsed.href;
    } catch {
      return null;
    }
  }

  function repositoryName(fullName) {
    const parts = fullName.split('/');
    return parts.length > 1 ? parts.slice(1).join('/') : fullName;
  }

  function countNoun(count, singular, plural) {
    return `${count} ${count === 1 ? singular : plural || `${singular}s`}`;
  }

  function countLabel(section, singular, plural) {
    if (section.total === null) return 'Count unavailable';
    if (section.status === 'partial' && section.total === 0) return 'None found so far';
    const amount = countNoun(section.total, singular, plural);
    return section.status === 'partial' ? `At least ${amount} found` : amount;
  }

  function summaryCount(section, singular, plural) {
    if (section.total === null) return 'Unknown';
    if (section.status === 'partial' && section.total === 0) return 'None found so far';
    if (section.status === 'partial') {
      return `At least ${countNoun(section.total, singular, plural)}`;
    }
    return countNoun(section.total, singular, plural);
  }

  function utcDate(value) {
    const date = new Date(value);
    return new Intl.DateTimeFormat('en-US', {
      timeZone: 'UTC',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }).format(date);
  }

  function relativeActivity(pushedAt, asOf) {
    const pushed = Date.parse(pushedAt);
    const snapshot = Date.parse(asOf);
    const days = Math.max(0, Math.floor((snapshot - pushed) / 86400000));
    if (days === 0) return 'Today';
    if (days === 1) return '1 day ago';
    return `${days} days ago`;
  }

  function renderRows(id, section, asOf, kind) {
    const list = document.getElementById(id);
    list.replaceChildren();
    for (const row of section.rows || []) {
      const item = document.createElement('li');
      const href = safeGitHubHref(row.url);
      if (href) {
        const link = document.createElement('a');
        link.href = href;
        link.textContent = repositoryName(row.fullName);
        item.append(link);
      } else {
        const name = document.createElement('span');
        name.textContent = repositoryName(row.fullName);
        name.style.fontFamily = 'system-ui, sans-serif';
        name.style.fontSize = '16px';
        name.style.fontWeight = '600';
        item.append(name);
      }
      const meta = document.createElement('span');
      meta.className = 'row-meta';
      if (kind === 'past') meta.textContent = `Last push ${utcDate(row.pushedAt)}`;
      if (kind === 'present') meta.textContent = relativeActivity(row.pushedAt, asOf);
      if (kind === 'future') {
        meta.textContent = row.marker || 'TODO';
        const path = document.createElement('span');
        path.className = 'file-path';
        path.textContent = row.path;
        item.append(path);
      }
      if (kind !== 'future') item.append(meta);
      else if (meta.textContent) item.append(meta);
      list.append(item);
    }
  }

  async function run() {
    window.GitmasInfoTooltips.install(document, window);
    const params = new URLSearchParams(location.search);
    const fixture = params.get('fixture') || 'complete';
    const allowed = new Set(['complete', 'empty', 'partial', 'unavailable', 'live', 'sample']);
    const selected = allowed.has(fixture) ? fixture : 'complete';
    document.title =
      selected === 'live' ? 'Report | A Gitmas Carol' : 'Sample Report | A Gitmas Carol';
    let model;
    if (selected === 'live') {
      model = window.parent.carolReport;
      if (!model) {
        location.replace('/');
        return;
      }
      window.carolReport = model;
    } else {
      const response = await fetch(
        selected === 'sample' ? '/sample.json' : `/fixtures/${selected}.json`
      );
      if (!response.ok) throw new Error('The local fixture could not be opened.');
      model = await response.json();
    }
    document.body.dataset.reportFixture = selected;
    const shareLabel = selected === 'live' ? 'Share my Carol ↗' : 'Share sample ↗';
    for (const id of ['share-report', 'share-morning']) {
      const button = document.getElementById(id);
      button.textContent = shareLabel;
      button.hidden = false;
    }

    function clearParentReport() {
      if (window.parent !== window) window.parent.carolReport = null;
    }
    document.getElementById('report-home').addEventListener('click', clearParentReport);
    document.getElementById('try-another-username').addEventListener('click', clearParentReport);

    const lines = model.story.opening.split('\n');
    text('opening-first', lines[0]);
    text('opening-second', '');
    text(
      'username-year',
      selected === 'sample'
        ? 'Sample report · 15 December 2026 UTC'
        : `${model.login} · ${model.year}`
    );
    text('snapshot', model.asOf);

    text(
      'past-dialogue',
      model.repoStatus === 'partial' || model.repoStatus === 'unavailable'
        ? ''
        : model.story.ghosts.past
    );
    text(
      'present-dialogue',
      model.repoStatus === 'partial' || model.repoStatus === 'unavailable'
        ? ''
        : model.story.ghosts.present
    );
    text(
      'future-dialogue',
      model.searchStatus === 'partial' || model.searchStatus === 'unavailable'
        ? ''
        : model.story.ghosts.future
    );
    text('past-count', countLabel(model.ghosts.past, 'repository', 'repositories'));
    text('present-count', countLabel(model.ghosts.present, 'repository', 'repositories'));
    text('future-count', countLabel(model.ghosts.future, 'file', 'files'));
    text('summary-past', summaryCount(model.ghosts.past, 'repository', 'repositories'));
    text('summary-present', summaryCount(model.ghosts.present, 'repository', 'repositories'));
    text('summary-future', summaryCount(model.ghosts.future, 'file', 'files'));
    text(
      'between',
      model.betweenCount === null
        ? 'Count unavailable'
        : ` ${countNoun(model.betweenCount, 'repository', 'repositories')}`
    );

    renderRows('past-list', model.ghosts.past, model.asOf, 'past');
    renderRows('present-list', model.ghosts.present, model.asOf, 'present');
    renderRows('future-list', model.ghosts.future, model.asOf, 'future');

    const truncations = [
      ['past', model.ghosts.past, 'repositories'],
      ['present', model.ghosts.present, 'repositories'],
      ['future', model.ghosts.future, 'files']
    ];
    for (const [key, section, plural] of truncations) {
      const element = document.getElementById(`${key}-truncated`);
      if (section.total !== null && section.total > section.rows.length) {
        const noun = section.total === 1 ? plural.slice(0, -1) : plural;
        element.textContent = `Showing ${section.rows.length} of ${section.total} ${noun}`;
        element.hidden = false;
      } else {
        element.hidden = true;
      }
    }

    const morning = model.story.christmasMorning;
    const epilogue = document.getElementById('epilogue');
    for (const passage of morning.paragraphs || []) {
      const paragraph = document.createElement('p');
      paragraph.textContent = passage;
      epilogue.append(paragraph);
    }
    document.getElementById('story-credit').hidden = morning.assisted !== true;
    text('christmas-alternative', model.story.christmasMorning.alternative || '');
    text('christmas-closing', model.story.christmasMorning.closing);

    const action = model.christmasMorning.action;
    if (action) {
      const link = document.getElementById('christmas-action');
      const href = safeGitHubHref(action.href);
      if (href) {
        link.href = href;
        link.textContent = 'Revisit a project';
        link.hidden = false;
      }
    }

    const partial = model.repoStatus === 'partial' || model.searchStatus === 'partial';
    const unavailable = model.repoStatus === 'unavailable' || model.searchStatus === 'unavailable';
    const sharedNotice = document.getElementById('partial-notice');
    sharedNotice.hidden = !(partial || unavailable);
    sharedNotice.textContent = unavailable
      ? 'The ledger is unavailable. The spirits could not recover these pages.'
      : 'A few pages are missing from the ledger. Here is what the spirits could recover.';
    text(
      'ledger-method-text',
      model.warnings.length
        ? model.warnings.join(' ') +
            ' Technical details are retained here. Marker totals are independent from repository totals.'
        : 'Public repository activity is classified from the UTC snapshot. Marker files are a conservative search heuristic, not a complete task count.'
    );
  }

  run().catch((error) => {
    console.error('Local report renderer failed', error);
    text('opening-first', 'The telegraph is silent.');
    text('opening-second', 'The local report could not be opened.');
  });
})();
