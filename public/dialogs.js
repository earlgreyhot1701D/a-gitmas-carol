(function () {
  'use strict';

  const returnTargets = new WeakMap();
  const fallbackDialogs = new WeakSet();
  const focusableSelector =
    'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])';

  function focusable(dialog) {
    return Array.from(dialog.querySelectorAll(focusableSelector)).filter(
      (element) => !element.hidden && !element.closest('[hidden]')
    );
  }

  function restoreFocus(dialog) {
    const target = returnTargets.get(dialog);
    returnTargets.delete(dialog);
    if (target && target.isConnected) target.focus({ preventScroll: true });
  }

  function open(dialog, trigger) {
    if (!dialog || dialog.open) return;
    returnTargets.set(dialog, trigger || document.activeElement);
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
      dialog.setAttribute('aria-modal', 'true');
      dialog.classList.add('dialog-fallback-open');
      fallbackDialogs.add(dialog);
    }
    const initial = dialog.querySelector('[data-dialog-initial-focus]') || focusable(dialog)[0];
    if (initial) initial.focus();
    else dialog.focus();
  }

  function close(dialog) {
    if (!dialog || !dialog.open) return;
    if (typeof dialog.close === 'function') {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
      dialog.removeAttribute('aria-modal');
      dialog.classList.remove('dialog-fallback-open');
      fallbackDialogs.delete(dialog);
      restoreFocus(dialog);
    }
  }

  document.querySelectorAll('dialog').forEach((dialog) => {
    dialog.addEventListener('close', () => {
      dialog.removeAttribute('aria-modal');
      dialog.classList.remove('dialog-fallback-open');
      fallbackDialogs.delete(dialog);
      restoreFocus(dialog);
    });
  });

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-dialog-open]');
    if (trigger) {
      open(document.getElementById(trigger.dataset.dialogOpen), trigger);
      return;
    }
    const closeButton = event.target.closest('[data-dialog-close]');
    if (closeButton) close(closeButton.closest('dialog'));
  });

  document.addEventListener('keydown', (event) => {
    const dialog = Array.from(document.querySelectorAll('dialog[open]')).pop();
    if (!dialog) return;
    if (event.key === 'Escape' && fallbackDialogs.has(dialog)) {
      event.preventDefault();
      close(dialog);
      return;
    }
    if (event.key !== 'Tab') return;
    const elements = focusable(dialog);
    if (!elements.length) {
      event.preventDefault();
      dialog.focus();
      return;
    }
    const first = elements[0];
    const last = elements[elements.length - 1];
    if (
      event.shiftKey &&
      (document.activeElement === first || !dialog.contains(document.activeElement))
    ) {
      event.preventDefault();
      last.focus();
    } else if (
      !event.shiftKey &&
      (document.activeElement === last || !dialog.contains(document.activeElement))
    ) {
      event.preventDefault();
      first.focus();
    }
  });

  globalThis.GitmasDialogs = Object.freeze({ open, close });
})();
