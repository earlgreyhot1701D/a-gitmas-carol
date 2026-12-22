'use strict';

const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');

const root = join(__dirname, '..');
const read = (path) => readFileSync(join(root, path), 'utf8');

function aboutContent(html) {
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

test('homepage and report About match the approved partial and stay collapsed', () => {
  const partial = read('partials/about.html').replace(/\r\n/g, '\n').trim();
  assert.equal(aboutContent(read('public/index.html')), partial);
  assert.equal(aboutContent(read('public/report.html')), partial);
  assert.doesNotMatch(partial, /<details\b[^>]*\bopen(?:\s|>)/i);
});

test('About keeps the approved privacy copy, creator details and no donations', () => {
  const about = read('partials/about.html');
  for (const phrase of [
    "I keep telling my repositories I'll come back. This Christmas, three ghosts came to check.",
    'Inspired by Charles Dickens, A Gitmas Carol is a Christmas gift for developers, an opportunity to rediscover old projects, celebrate recent work and revisit unfinished ideas.',
    'Your privacy',
    'No GitHub sign in required.',
    'Only public repositories are examined.',
    'Your story is selected from 24 handcrafted readings.',
    'No AI service processes your report.',
    'Vercel Web Analytics helps us understand homepage traffic.',
    'You decide whether to share your results.',
    'The ghosts have excellent manners.',
    'L. Cordero',
    'Creator of A Gitmas Carol',
    'https://clewlabs.org/'
  ]) {
    assert.ok(about.includes(phrase), `Missing approved About copy: ${phrase}`);
  }
  assert.match(about, /src="\/art\/author\.webp"[^>]*alt="Illustrated portrait of L\. Cordero"/);
  assert.doesNotMatch(about, /buy\s*me\s*a\s*coffee|donat(?:e|ion)/i);
  assert.doesNotMatch(about, /Shara/);
});

test('About explains provider metadata and limited analytics in the scrollable labeled dialog', () => {
  const about = read('partials/about.html');
  for (const phrase of [
    'A Gitmas Carol uses your GitHub username to retrieve public information from GitHub.',
    'Our application does not intentionally write your username or report contents to application logs.',
    'Our hosting provider, Vercel, may record your GitHub username in infrastructure request metadata when communicating with GitHub.',
    'We use limited homepage analytics to understand how visitors discover the site.',
    'Report and export pages are excluded from analytics.',
    'Selected referring websites may be recorded by origin without their full page paths.'
  ]) {
    assert.ok(about.includes(phrase), `Missing disclosure: ${phrase}`);
  }
  assert.match(about, /<dialog[^>]+aria-labelledby="about-title"/);
  assert.match(read('public/about.css'), /dialog\.site-dialog\s*\{[^}]*overflow:\s*auto/s);
});

test('author portrait is a compact WebP with the approved responsive gold frame', () => {
  const image = readFileSync(join(root, 'public/art/author.webp'));
  assert.equal(image.subarray(0, 4).toString('ascii'), 'RIFF');
  assert.equal(image.subarray(8, 12).toString('ascii'), 'WEBP');
  assert.ok(image.length < 150_000, 'WebP should remain optimized');

  const styles = read('public/about.css');
  assert.match(
    styles,
    /\.about-portrait\s*\{[^}]*width:\s*80px;[^}]*height:\s*80px;[^}]*border:\s*1px solid var\(--gold\);[^}]*border-radius:\s*50%/s
  );
  assert.match(
    styles,
    /@media\s*\(max-width:\s*600px\)[\s\S]*\.about-portrait\s*\{\s*width:\s*64px;\s*height:\s*64px;/
  );
});
