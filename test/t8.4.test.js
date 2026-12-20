const test = require('node:test');
const assert = require('node:assert/strict');
const { readFile } = require('node:fs/promises');
const vm = require('node:vm');
const { join } = require('node:path');

const root = join(__dirname, '..');

test('homepage retains its headline and CTA with the approved introductory copy', async () => {
  const html = await readFile(join(root, 'public', 'index.html'), 'utf8');
  assert.match(html, /Three ghosts\.<br>One year of code\./);
  assert.match(html, /Summon the ghosts/);
  assert.match(html, /View sample report/);
  assert.match(
    html,
    /Rediscover the projects you left behind, celebrate what you're building, and uncover the promises still hiding in your code\./
  );
  assert.match(
    html,
    /<p id="form-help">Public individual accounts only\. See About for privacy and AI details\.<\/p>/
  );
  assert.doesNotMatch(html, /<p id="form-help">[^<]*AI selection is off/);
  assert.doesNotMatch(html, /Your year on GitHub, recounted by three Christmas spirits/);
  const about = html.match(/<!-- gitmas:about -->([\s\S]*?)<!-- \/gitmas:about -->/);
  assert.ok(about);
  assert.match(about[1], /No AI service processes your report/);
  assert.match(about[1], /Only public repositories are examined/);
});

test('report has distinct permanent support lines and accurate accessible tooltips', async () => {
  const html = await readFile(join(root, 'public', 'report.html'), 'utf8');
  const support = [
    'The projects you meant to return to.',
    'The work keeping your keyboard warm.',
    'The promises you left in your code.'
  ];
  for (const line of support) assert.ok(html.includes(line));
  for (const name of [
    'About Ghost of Commits Past',
    'About Ghost of Commits Present',
    'About Ghost of Commits Yet to Come',
    'About Between Ghosts'
  ]) {
    assert.ok(html.includes(`aria-label="${name}"`));
  }
  assert.equal((html.match(/role="tooltip"/g) || []).length, 4);
  assert.equal((html.match(/aria-describedby="tooltip-/g) || []).length, 4);
  assert.equal((html.match(/aria-controls="tooltip-/g) || []).length, 4);
  assert.equal((html.match(/aria-expanded="false"/g) || []).length, 4);
  assert.match(html, /more than 60 days ago, within this year's ledger/);
  assert.match(html, /updated within the past 30 days/);
  assert.match(html, /default branches and 100 results per marker/);
  assert.match(html, /last updated 31 to 60 days ago/);
});

test('tooltips support pointer, focus, click, Escape, outside dismissal and viewport placement', async () => {
  const source = await readFile(join(root, 'public', 'tooltips.js'), 'utf8');
  const listeners = (target) => {
    target.handlers = {};
    target.addEventListener = (name, handler) => {
      (target.handlers[name] ||= []).push(handler);
    };
    target.emit = (name, event = {}) => {
      for (const handler of target.handlers[name] || []) handler(event);
    };
  };
  const documentHandlers = {};
  const makeWrapper = () => {
    const wrapper = { hovered: false };
    listeners(wrapper);
    const button = {
      attributes: {},
      rect: { left: 292, right: 320, top: 560, bottom: 588, width: 28, height: 28 },
      setAttribute(name, value) {
        this.attributes[name] = value;
      },
      getBoundingClientRect() {
        return this.rect;
      },
      focus() {
        document.activeElement = this;
      }
    };
    listeners(button);
    const tooltip = {
      hidden: true,
      style: {
        setProperty(name, value) {
          this[name] = value;
        }
      },
      getBoundingClientRect() {
        return { width: 180, height: 72 };
      }
    };
    wrapper.querySelector = (selector) => (selector === '.info-button' ? button : tooltip);
    wrapper.contains = (target) => target === wrapper || target === button || target === tooltip;
    wrapper.matches = () => wrapper.hovered;
    wrapper.button = button;
    wrapper.tooltip = tooltip;
    return wrapper;
  };
  const wrapper = makeWrapper();
  const outside = {};
  const document = {
    activeElement: null,
    documentElement: { clientWidth: 305 },
    querySelectorAll() {
      return [wrapper];
    },
    addEventListener(name, handler) {
      documentHandlers[name] = handler;
    }
  };
  const windowHandlers = {};
  const window = {
    innerWidth: 320,
    innerHeight: 600,
    addEventListener(name, handler) {
      windowHandlers[name] = handler;
    }
  };
  vm.runInNewContext(source, { window });
  window.GitmasInfoTooltips.install(document, window);

  wrapper.emit('pointerenter');
  assert.equal(wrapper.tooltip.hidden, false);
  assert.equal(wrapper.button.attributes['aria-expanded'], 'true');
  assert.equal(wrapper.tooltip.style['--tooltip-viewport-width'], '305px');
  assert.equal(wrapper.tooltip.style.left, '117px');
  assert.equal(wrapper.tooltip.style.top, '480px');

  documentHandlers.keydown({ key: 'Escape' });
  assert.equal(wrapper.tooltip.hidden, true);
  assert.equal(wrapper.button.attributes['aria-expanded'], 'false');
  assert.equal(document.activeElement, wrapper.button);

  wrapper.button.emit('click');
  assert.equal(wrapper.tooltip.hidden, false);
  documentHandlers.pointerdown({ target: outside, pointerType: 'touch' });
  assert.equal(wrapper.tooltip.hidden, true);

  document.activeElement = null;
  wrapper.emit('pointerenter', { pointerType: 'touch' });
  wrapper.emit('pointerleave', { pointerType: 'touch' });
  assert.equal(wrapper.tooltip.hidden, false);
  wrapper.emit('pointerleave', { pointerType: 'mouse' });
  assert.equal(wrapper.tooltip.hidden, true);

  wrapper.hovered = false;
  wrapper.button.focus();
  wrapper.emit('focusin');
  assert.equal(wrapper.tooltip.hidden, false);
  wrapper.emit('focusout', { relatedTarget: null });
  assert.equal(wrapper.tooltip.hidden, true);

  wrapper.button.rect = { left: 10, right: 38, top: 10, bottom: 38, width: 28, height: 28 };
  wrapper.button.emit('click');
  document.documentElement.clientWidth = 375;
  window.innerWidth = 390;
  windowHandlers.resize();
  assert.equal(wrapper.tooltip.style.left, '8px');
  assert.equal(wrapper.tooltip.style['--tooltip-viewport-width'], '375px');
  assert.equal(wrapper.tooltip.style.top, '46px');
});

test('Christmas Morning uses approved copy and retains safe action and empty-state handling', async () => {
  const html = await readFile(join(root, 'public', 'report.html'), 'utf8');
  const js = await readFile(join(root, 'public', 'report.js'), 'utf8');
  const exportHtml = await readFile(join(root, 'public', 'export.html'), 'utf8');
  assert.match(html, /<h2 id="christmas-headline">Christmas Morning<\/h2>/);
  assert.match(
    html,
    /The best part of a second chance is that you get to choose what happens next\./
  );
  assert.match(js, /link\.textContent = 'Revisit a project'/);
  assert.match(js, /const href = safeGitHubHref\(action\.href\)/);
  assert.match(js, /christmasMorning\.alternative \|\| ''/);
  assert.doesNotMatch(html, /Return to the work/);
  assert.doesNotMatch(exportHtml, /info-tooltip|info-button|aria-describedby="tooltip-/);
});

test('tooltip styles retain the approved palette and provide focus, contrast and mobile sizing', async () => {
  const css = await readFile(join(root, 'public', 'report.css'), 'utf8');
  assert.match(css, /\.info-button:focus-visible/);
  assert.match(css, /border: 1px solid var\(--gold\)/);
  assert.match(css, /background: rgba\(20, 19, 17, 0\.98\)/);
  assert.match(css, /color: var\(--ivory\)/);
  assert.match(
    css,
    /max-width: min\(20rem, calc\(var\(--tooltip-viewport-width, 100vw\) - 16px\)\)/
  );
  assert.match(css, /@media \(max-width: 760px\)/);
  assert.match(css, /@media \(max-width: 360px\)/);
});
