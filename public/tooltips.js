(function (window) {
  'use strict';

  function install(document, view) {
    const wrappers = Array.from(document.querySelectorAll('[data-info-tooltip]'));
    let active = null;

    function parts(wrapper) {
      return {
        button: wrapper.querySelector('.info-button'),
        tooltip: wrapper.querySelector('[role="tooltip"]')
      };
    }

    function position(wrapper) {
      const { button, tooltip } = parts(wrapper);
      const viewportWidth = document.documentElement.clientWidth;
      tooltip.style.setProperty('--tooltip-viewport-width', `${viewportWidth}px`);
      const buttonRect = button.getBoundingClientRect();
      const tooltipRect = tooltip.getBoundingClientRect();
      const left = Math.min(
        Math.max(8, buttonRect.left + (buttonRect.width - tooltipRect.width) / 2),
        Math.max(8, viewportWidth - tooltipRect.width - 8)
      );
      const below = buttonRect.bottom + tooltipRect.height + 8 <= view.innerHeight;
      const top = below
        ? buttonRect.bottom + 8
        : Math.max(8, buttonRect.top - tooltipRect.height - 8);
      tooltip.style.left = `${left}px`;
      tooltip.style.top = `${top}px`;
    }

    function close(wrapper) {
      if (!wrapper) return;
      const { button, tooltip } = parts(wrapper);
      tooltip.hidden = true;
      button.setAttribute('aria-expanded', 'false');
      if (active === wrapper) active = null;
    }

    function open(wrapper) {
      if (active && active !== wrapper) close(active);
      const { button, tooltip } = parts(wrapper);
      tooltip.hidden = false;
      button.setAttribute('aria-expanded', 'true');
      active = wrapper;
      position(wrapper);
    }

    for (const wrapper of wrappers) {
      const button = parts(wrapper).button;
      wrapper.addEventListener('pointerenter', () => open(wrapper));
      wrapper.addEventListener('pointerleave', (event) => {
        if (event.pointerType === 'touch' || wrapper.contains(document.activeElement)) return;
        close(wrapper);
      });
      wrapper.addEventListener('focusin', () => open(wrapper));
      wrapper.addEventListener('focusout', (event) => {
        if (event.relatedTarget && wrapper.contains(event.relatedTarget)) return;
        if (wrapper.matches(':hover')) return;
        close(wrapper);
      });
      button.addEventListener('click', () => open(wrapper));
    }

    document.addEventListener('pointerdown', (event) => {
      if (active && !active.contains(event.target)) close(active);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || !active) return;
      const { button } = parts(active);
      close(active);
      button.focus();
    });
    view.addEventListener('resize', () => {
      if (active) position(active);
    });
    view.addEventListener(
      'scroll',
      () => {
        if (active) position(active);
      },
      true
    );
  }

  window.GitmasInfoTooltips = { install };
})(window);
