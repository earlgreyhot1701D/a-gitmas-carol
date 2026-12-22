(function () {
  'use strict';
  const trustedReferrers = new Set([
    'https://dev.to/',
    'https://github.com/',
    'https://www.google.com/',
    'https://www.bing.com/',
    'https://www.reddit.com/',
    'https://bsky.app/',
    'https://www.linkedin.com/',
    'https://news.ycombinator.com/',
    'https://en.wikipedia.org/',
    'https://x.com/',
    'https://t.co/',
    'https://www.facebook.com/'
  ]);

  function eligible() {
    if (
      window.top !== window ||
      location.pathname !== '/' ||
      location.search ||
      location.hash ||
      (document.referrer && !trustedReferrers.has(document.referrer)) ||
      document.querySelector('[data-flag-values]')
    ) {
      return false;
    }
    try {
      return localStorage.getItem('__va_attribution') === null;
    } catch {
      console.warn('Analytics disabled: browser storage is unavailable.');
      return false;
    }
  }

  if (!eligible() || window.va || window.vaq) return;
  window.va = function () {
    (window.vaq = window.vaq || []).push(arguments);
  };
  window.va('beforeSend', (event) => {
    if (
      !eligible() ||
      event.type !== 'pageview' ||
      event.url !== `${location.origin}/` ||
      (event.payload !== null && event.payload !== undefined) ||
      event.__cdp !== undefined
    ) {
      return null;
    }
    return event;
  });
  const script = document.createElement('script');
  script.src = '/_vercel/insights/script.js';
  script.referrerPolicy = 'no-referrer';
  document.head.append(script);
})();
