(function () {
  'use strict';

  const form = document.getElementById('username-form');
  const input = document.getElementById('username');
  const error = document.getElementById('form-error');
  const sample = document.getElementById('sample-action');

  function normalize(value) {
    return value.trim().replace(/^@/, '');
  }

  function validLogin(value) {
    return /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?$/.test(value);
  }

  let pending = false;
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (pending) return;
    const login = normalize(input.value);
    if (!validLogin(login)) {
      error.textContent = 'Enter a valid GitHub username, or view the sample report.';
      input.focus();
      return;
    }
    pending = true;
    const submit = form.querySelector('button');
    submit.disabled = true;
    error.textContent = 'The spirits are opening the ledger…';
    try {
      const response = await fetch('/api/carol', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: login }),
        cache: 'no-store'
      });
      const model = await response.json();
      if (!response.ok) {
        const seconds = Number(response.headers.get('Retry-After'));
        error.textContent =
          (model.error || 'Please try again.') +
          (seconds > 0 ? ' Try again in ' + seconds + ' seconds.' : '');
        return;
      }
      if (model.login?.toLowerCase() !== login.toLowerCase() || !model.ghosts || !model.story) {
        throw Error();
      }
      const frame = document.createElement('iframe');
      frame.title = 'Your Gitmas report';
      frame.style.cssText =
        'position:fixed;inset:0;width:100%;height:100%;border:0;background:#090a0b;z-index:10';
      globalThis.carolReport = model;
      frame.src = '/report.html?fixture=live';
      document.body.replaceChildren(frame);
      document.title = 'Report | A Gitmas Carol';
      document.body.style.overflow = 'hidden';
      frame.focus();
    } catch {
      error.textContent = 'The ghosts could not reach GitHub. Please try again or view the sample.';
    } finally {
      pending = false;
      submit.disabled = false;
    }
  });

  sample.addEventListener('click', () => {
    location.href = '/report.html?fixture=sample';
  });
})();
