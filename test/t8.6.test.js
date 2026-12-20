'use strict';

const assert = require('node:assert/strict');
const { readFile } = require('node:fs/promises');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const root = join(__dirname, '..');
const read = (path) => readFile(join(root, path), 'utf8');

function markerContent(html) {
  const startMarker = '<!-- gitmas:about -->';
  const endMarker = '<!-- /gitmas:about -->';
  const start = html.indexOf(startMarker);
  const end = html.indexOf(endMarker, start + startMarker.length);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  return html
    .slice(start + startMarker.length, end)
    .replace(/\r\n/g, '\n')
    .trim();
}

test('homepage and report expose compact navigation and a clean Home target', async () => {
  const home = await read('public/index.html');
  const report = await read('public/report.html');
  assert.match(home, /class="site-navigation home-navigation"/);
  assert.match(home, /About <span[^>]*>ⓘ<\/span>/);
  assert.match(report, /class="report-navigation"/);
  assert.match(report, /href="\/" target="_top"[^>]*>← Home<\/a>/);
  assert.match(report, /About <span[^>]*>ⓘ<\/span>/);
});

test('About dialog uses the shared partial and removes the footer disclosure', async () => {
  const partial = (await read('partials/about.html')).replace(/\r\n/g, '\n').trim();
  const home = await read('public/index.html');
  const report = await read('public/report.html');
  assert.equal(markerContent(home), partial);
  assert.equal(markerContent(report), partial);
  assert.match(partial, /^<dialog id="about-dialog"/);
  assert.match(partial, /data-dialog-close/);
  assert.doesNotMatch(partial, /<details\b|buy\s*me\s*a\s*coffee|donat(?:e|ion)/i);
  assert.match(partial, /<img[^>]+alt="Illustrated portrait of L\. Cordero"/);
});

test('both report Share actions open one dialog with the approved content', async () => {
  const html = await read('public/report.html');
  const sharing = await read('public/sharing.js');
  assert.equal((html.match(/data-dialog-open="share-dialog"/g) || []).length, 2);
  assert.match(html, /id="share-dialog"[^>]+aria-labelledby="share-title"/);
  assert.match(html, /<h2 id="share-title">Share your Carol<\/h2>/);
  assert.match(html, /id="share-preview"[^>]+title=/);
  for (const action of ['Download PNG', 'Share', 'Copy caption', 'Copy Gitmas link']) {
    assert.ok(html.includes(action), `Missing sharing action: ${action}`);
  }
  assert.match(html, /Your card includes public repository details\. Review it before sharing\./);
  assert.match(sharing, /Three ghosts inspected my GitHub repositories\./);
  assert.match(sharing, /Apparently, I have unfinished business\. 🎄👻/);
  assert.match(sharing, /https:\/\/gitmas\.lol/);
  assert.match(
    sharing,
    /A little Christmas preview of what your GitHub\\nghosts might have to say\. 🎄👻/
  );
  assert.match(html, /Sample report · fictional data/);
  assert.match(
    sharing,
    /This sample card contains fictional repository details, not your GitHub activity\./
  );
});

test('sharing preview reuses the fixed export renderer without drawing UI controls', async () => {
  const html = await read('public/export.html');
  const renderer = await read('public/export.js');
  const sharing = await read('public/sharing.js');
  assert.match(html, /width="1600" height="900"/);
  assert.match(renderer, /GitmasExport/);
  assert.match(renderer, /toBlob/);
  assert.match(renderer, /download\(\)/);
  assert.match(sharing, /\/export\.html\?fixture=/);
  assert.doesNotMatch(renderer, /Share my Carol|Copy caption|Copy Gitmas link/);
});

test('Christmas Morning actions follow the approved hierarchy', async () => {
  const html = await read('public/report.html');
  const start = html.indexOf('class="christmas-actions"');
  const end = html.indexOf('</div>', start);
  assert.notEqual(start, -1);
  const actions = html.slice(start, end);
  const share = actions.indexOf('Share my Carol ↗');
  const revisit = actions.indexOf('Revisit a project');
  const another = actions.indexOf('Try another username');
  assert.ok(share !== -1 && revisit > share && another > revisit);
});

test('dialog fallback supports Escape, focus containment and focus restoration', async () => {
  const source = await read('public/dialogs.js');
  const documentHandlers = {};
  const dialogHandlers = {};
  const attributes = {};
  let activeElement;
  const trigger = {
    isConnected: true,
    dataset: { dialogOpen: 'about-dialog' },
    focus() {
      activeElement = this;
    }
  };
  const first = {
    hidden: false,
    focus() {
      activeElement = this;
    },
    closest() {
      return null;
    }
  };
  const last = {
    hidden: false,
    focus() {
      activeElement = this;
    },
    closest() {
      return null;
    }
  };
  const dialog = {
    open: false,
    classList: { add() {}, remove() {} },
    addEventListener(name, handler) {
      dialogHandlers[name] = handler;
    },
    querySelector(selector) {
      return selector === '[data-dialog-initial-focus]' ? first : null;
    },
    querySelectorAll() {
      return [first, last];
    },
    setAttribute(name, value) {
      attributes[name] = value;
      if (name === 'open') this.open = true;
    },
    removeAttribute(name) {
      delete attributes[name];
      if (name === 'open') this.open = false;
    },
    focus() {
      activeElement = this;
    },
    close() {
      this.open = false;
      if (dialogHandlers.close) dialogHandlers.close();
    }
  };
  const closeButton = {
    closest() {
      return dialog;
    }
  };
  const document = {
    get activeElement() {
      return activeElement;
    },
    getElementById(id) {
      return id === 'about-dialog' ? dialog : null;
    },
    querySelectorAll(selector) {
      if (selector === 'dialog') return [dialog];
      return selector === 'dialog[open]' && dialog.open ? [dialog] : [];
    },
    addEventListener(name, handler) {
      documentHandlers[name] = handler;
    }
  };
  vm.runInNewContext(source, { document });

  documentHandlers.click({
    target: {
      closest(selector) {
        return selector === '[data-dialog-open]' ? trigger : null;
      }
    }
  });
  assert.equal(dialog.open, true);
  assert.equal(attributes['aria-modal'], 'true');
  assert.equal(document.activeElement, first);

  let prevented = false;
  documentHandlers.keydown({
    key: 'Tab',
    shiftKey: true,
    preventDefault() {
      prevented = true;
    }
  });
  assert.equal(prevented, true);
  assert.equal(document.activeElement, last);

  documentHandlers.keydown({
    key: 'Escape',
    preventDefault() {
      prevented = true;
    }
  });
  assert.equal(dialog.open, false);
  assert.equal(attributes['aria-modal'], undefined);
  assert.equal(document.activeElement, trigger);

  documentHandlers.click({
    target: {
      closest(selector) {
        return selector === '[data-dialog-close]' ? closeButton : null;
      }
    }
  });
  assert.equal(dialog.open, false);
});

test('sharing uses live copy, sample copy, capability gates and honest action feedback', async () => {
  const source = await read('public/sharing.js');

  function makeSharingHarness(fixture, canShare) {
    const handlers = {};
    const elements = new Map();
    for (const id of [
      'share-dialog',
      'share-preview',
      'download-png',
      'native-share',
      'copy-caption',
      'copy-link',
      'share-sample-label',
      'share-caption',
      'share-privacy',
      'share-status'
    ]) {
      elements.set(id, {
        hidden: id === 'native-share',
        disabled: false,
        textContent: '',
        attributes: {},
        addEventListener(name, handler) {
          handlers[`${id}:${name}`] = handler;
        },
        setAttribute(name, value) {
          this.attributes[name] = value;
        },
        removeAttribute(name) {
          delete this.attributes[name];
        }
      });
    }
    const preview = elements.get('share-preview');
    preview.contentWindow = {};
    preview.addEventListener = (name, handler) => {
      handlers[`preview:${name}`] = handler;
    };
    const downloads = [];
    preview.contentWindow.GitmasExport = {
      ready: Promise.resolve(true),
      async toBlob() {
        return { type: 'image/png' };
      },
      download(filename) {
        downloads.push(filename);
      }
    };
    let copied = '';
    const shared = [];
    class MockFile {
      constructor(parts, name, options) {
        this.name = name;
        this.type = options.type;
      }
    }
    const navigator = {
      canShare,
      async share(payload) {
        shared.push(payload);
      },
      clipboard: {
        async writeText(value) {
          copied = value;
        }
      }
    };
    const documentHandlers = {};
    const document = {
      body: { dataset: { reportFixture: fixture } },
      getElementById(id) {
        return elements.get(id);
      },
      addEventListener(name, handler) {
        documentHandlers[name] = handler;
      }
    };
    vm.runInNewContext(source, { document, navigator, File: MockFile, encodeURIComponent });
    return {
      elements,
      handlers,
      documentHandlers,
      navigator,
      downloads,
      shared,
      get copied() {
        return copied;
      }
    };
  }

  const live = makeSharingHarness('live', () => true);
  live.documentHandlers.click({
    target: {
      closest(selector) {
        return selector === '[data-dialog-open="share-dialog"]' ? {} : null;
      }
    }
  });
  assert.equal(live.elements.get('share-preview').src, '/export.html?fixture=live&embed=1');
  await live.handlers['preview:load']();
  assert.equal(live.elements.get('native-share').hidden, false);
  assert.equal(
    live.elements.get('share-caption').textContent,
    'Three ghosts inspected my GitHub repositories.\nApparently, I have unfinished business. 🎄👻\n\nSummon yours at https://gitmas.lol\n\n#AGitmasCarol'
  );
  assert.equal(
    live.elements.get('share-privacy').textContent,
    'Your card includes public repository details. Review it before sharing.'
  );
  await live.handlers['native-share:click']();
  assert.equal(live.shared.length, 1);
  assert.equal(live.shared[0].files[0].type, 'image/png');
  await live.handlers['copy-caption:click']();
  assert.equal(live.copied, live.elements.get('share-caption').textContent);
  await live.handlers['copy-link:click']();
  assert.equal(live.copied, 'https://gitmas.lol');

  live.navigator.clipboard.writeText = async () => {
    throw new Error('mock failure');
  };
  await live.handlers['copy-caption:click']();
  assert.match(live.elements.get('share-status').textContent, /Could not copy/);
  assert.equal(live.elements.get('share-status').attributes.role, 'alert');

  live.navigator.share = async () => {
    const error = new Error('cancelled');
    error.name = 'AbortError';
    throw error;
  };
  await live.handlers['native-share:click']();
  assert.equal(live.elements.get('share-status').textContent, '');

  await live.handlers['download-png:click']();
  assert.deepEqual(live.downloads, ['a-gitmas-carol.png']);

  const sample = makeSharingHarness('complete', () => false);
  sample.documentHandlers.click({
    target: {
      closest(selector) {
        return selector === '[data-dialog-open="share-dialog"]' ? {} : null;
      }
    }
  });
  await sample.handlers['preview:load']();
  assert.equal(sample.elements.get('native-share').hidden, true);
  assert.equal(sample.elements.get('share-sample-label').hidden, false);
  assert.equal(
    sample.elements.get('share-caption').textContent,
    'A little Christmas preview of what your GitHub\nghosts might have to say. 🎄👻\n\nSummon yours at https://gitmas.lol\n\n#AGitmasCarol'
  );
  assert.equal(
    sample.elements.get('share-privacy').textContent,
    'This sample card contains fictional repository details, not your GitHub activity.'
  );
  await sample.handlers['download-png:click']();
  assert.deepEqual(sample.downloads, ['a-gitmas-carol-sample.png']);
});
