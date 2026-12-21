'use strict';

const assert = require('node:assert/strict');
const { readFile } = require('node:fs/promises');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const root = join(__dirname, '..');
const read = (path) => readFile(join(root, path), 'utf8');

test('snowfall is mounted only on homepage and report with an accessible control', async () => {
  const home = await read('public/index.html');
  const report = await read('public/report.html');
  const exportPage = await read('public/export.html');
  const head = await read('partials/head.html');
  for (const html of [home, report]) {
    assert.match(html, /href="\/snowfall\.css"/);
    assert.match(html, /type="module" src="\/snowfall\.js"/);
    assert.match(html, /<button[^>]*class="snowfall-toggle"[^>]*data-snowfall-toggle/);
    assert.match(html, /aria-label="Pause snowfall"/);
  }
  assert.match(head, /href="\/snowfall\.css"/);
  assert.doesNotMatch(exportPage, /snowfall\.(?:css|js)|data-snowfall-toggle/);

  const styles = await read('public/snowfall.css');
  const script = await read('public/snowfall.js');
  assert.match(styles, /pointer-events:\s*none/);
  assert.match(styles, /position:\s*fixed/);
  assert.match(script, /setAttribute\(['"]aria-hidden['"],\s*['"]true['"]\)/);
});

test('snowfall distribution and density preserve the accessible controller safeguards', async () => {
  const source = await read('public/snowfall.js');
  const frames = new Map();
  let nextFrame = 0;
  let motionChanged;
  let visibilityChanged;
  let resizeHandler;
  let mobileQuery;
  let clicked;
  let randomCalls = 0;
  let particleDraws = 0;
  const drawnXs = [];
  const scriptedRandom = new Map([
    [0, 0.199],
    [1, 0.1],
    [2, 0.5],
    [9, 0.2],
    [10, 0.75]
  ]);
  const math = Object.create(Math);
  math.random = () => {
    const value = scriptedRandom.has(randomCalls) ? scriptedRandom.get(randomCalls) : 0.5;
    randomCalls += 1;
    return value;
  };
  const canvasContext = {
    setTransform() {},
    clearRect() {},
    beginPath() {},
    arc(x) {
      particleDraws += 1;
      drawnXs.push(x);
    },
    fill() {}
  };
  const canvas = {
    setAttribute() {},
    getContext() {
      return canvasContext;
    }
  };
  const control = {
    hidden: false,
    textContent: 'Pause snow',
    attributes: {},
    setAttribute(name, value) {
      this.attributes[name] = value;
    },
    addEventListener(name, listener) {
      if (name === 'click') {
        clicked = listener;
      }
    }
  };
  const motionQuery = {
    matches: false,
    addEventListener(name, listener) {
      if (name === 'change') {
        motionChanged = listener;
      }
    }
  };
  const document = {
    hidden: false,
    body: {
      prepend(element) {
        assert.equal(element, canvas);
      }
    },
    createElement(name) {
      assert.equal(name, 'canvas');
      return canvas;
    },
    querySelector(selector) {
      assert.equal(selector, '[data-snowfall-toggle]');
      return control;
    },
    addEventListener(name, listener) {
      if (name === 'visibilitychange') {
        visibilityChanged = listener;
      }
    }
  };
  const window = {
    innerWidth: 390,
    innerHeight: 844,
    devicePixelRatio: 1,
    matchMedia(query) {
      if (query.includes('prefers-reduced-motion')) {
        return motionQuery;
      }
      mobileQuery = { matches: true };
      return mobileQuery;
    },
    addEventListener(name, listener) {
      if (name === 'resize') {
        resizeHandler = listener;
      }
    }
  };

  vm.runInNewContext(source, {
    document,
    window,
    Math: math,
    requestAnimationFrame(callback) {
      const id = ++nextFrame;
      frames.set(id, callback);
      return id;
    },
    cancelAnimationFrame(id) {
      frames.delete(id);
    }
  });

  assert.equal(particleDraws, 11);
  assert.ok(Math.abs(drawnXs[0] - window.innerWidth * 0.12) < 1e-9);
  assert.equal(drawnXs[1], window.innerWidth * 0.75);
  particleDraws = 0;
  drawnXs.length = 0;
  window.innerWidth = 1440;
  window.innerHeight = 900;
  mobileQuery.matches = false;
  resizeHandler();
  assert.equal(particleDraws, 62);
  assert.equal(frames.size, 1);
  clicked();
  assert.equal(frames.size, 0);
  assert.equal(control.textContent, 'Resume snow');
  assert.equal(control.attributes['aria-label'], 'Resume snowfall');

  clicked();
  assert.equal(frames.size, 1);
  assert.equal(control.textContent, 'Pause snow');
  assert.equal(control.attributes['aria-label'], 'Pause snowfall');

  document.hidden = true;
  visibilityChanged();
  assert.equal(frames.size, 0);
  document.hidden = false;
  visibilityChanged();
  assert.equal(frames.size, 1);

  const [id, callback] = frames.entries().next().value;
  frames.delete(id);
  callback(1000);
  assert.equal(frames.size, 1);

  motionQuery.matches = true;
  motionChanged({ matches: true });
  assert.equal(frames.size, 0);
  assert.equal(control.hidden, true);
  motionQuery.matches = false;
  motionChanged({ matches: false });
  assert.equal(control.hidden, false);
  assert.equal(frames.size, 1);
});
