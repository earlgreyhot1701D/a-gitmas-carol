(function () {
  'use strict';
  const safeReferrer = !document.referrer || document.referrer === 'https://dev.to/';
  if (
    window.top !== window ||
    location.pathname !== '/' ||
    location.search ||
    location.hash ||
    !safeReferrer
  ) {
    return;
  }
  const script = document.createElement('script');
  script.src = '/_vercel/insights/script.js';
  script.referrerPolicy = 'no-referrer';
  document.head.append(script);
})();
