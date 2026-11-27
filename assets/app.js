(() => {
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.querySelector('#main-navigation');
  const closeMenu = () => {
    toggle?.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  };
  toggle?.addEventListener('click', () => {
    const opening = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(opening));
    document.body.classList.toggle('menu-open', opening);
  });
  menu?.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && document.body.classList.contains('menu-open')) {
      closeMenu();
      toggle.focus();
    }
  });
  const mobile = window.matchMedia('(max-width: 960px)');
  mobile.addEventListener('change', closeMenu);

  const dialog = document.querySelector('#cover-dialog');
  let previousFocus = null;
  document.querySelectorAll('[data-cover-preview]').forEach((button) => {
    button.addEventListener('click', () => {
      if (!dialog) return;
      previousFocus = button;
      dialog.showModal();
      document.body.classList.add('dialog-open');
    });
  });
  dialog?.querySelector('[data-close]')?.addEventListener('click', () => dialog.close());
  dialog?.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog?.addEventListener('close', () => {
    document.body.classList.remove('dialog-open');
    previousFocus?.focus();
  });
})();
