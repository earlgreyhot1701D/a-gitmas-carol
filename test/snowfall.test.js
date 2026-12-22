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
  const drawn = [];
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
    arc(x, y, radius) {
      particleDraws += 1;
      drawn.push({ x, y, radius, alpha: this.globalAlpha, blur: this.shadowBlur });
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

  assert.equal(particleDraws, 39);
  assert.ok(Math.abs(drawn[0].x - window.innerWidth * 0.12) < 1e-9);
  assert.equal(drawn[1].x, window.innerWidth * 0.75);
  assert.ok(drawn.every(({ radius }) => radius >= 0.5 && radius <= 2));
  assert.ok(drawn.some(({ blur }) => blur > 0));
  const firstParticle = drawn[0];
  particleDraws = 0;
  drawn.length = 0;
  window.innerWidth = 320;
  window.innerHeight = 568;
  resizeHandler();
  assert.equal(particleDraws, 35);
  assert.deepEqual(drawn[0], firstParticle);
  particleDraws = 0;
  drawn.length = 0;
  window.innerWidth = 390;
  window.innerHeight = 800;
  resizeHandler();
  assert.equal(particleDraws, 37);
  assert.deepEqual(drawn[0], firstParticle);
  particleDraws = 0;
  drawn.length = 0;
  window.innerWidth = 1440;
  window.innerHeight = 900;
  mobileQuery.matches = false;
  resizeHandler();
  assert.equal(particleDraws, 135);
  assert.ok(Math.abs(drawn[0].alpha - (firstParticle.alpha - 0.08)) < 1e-9);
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
  particleDraws = 0;
  const [nextId, nextCallback] = frames.entries().next().value;
  frames.delete(nextId);
  nextCallback(1016);
  assert.equal(particleDraws, 135);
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
