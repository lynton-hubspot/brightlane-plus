document.querySelectorAll('.cta-box-dialog').forEach(el => {
  const dialog = new window.ModalDialog.default(el);
  const timer = el.querySelector('.countdown-timer');
  const open = () => {
    dialog.open();
  };

  if (timer) {
    timer.dataset.active = false;
    el.addEventListener('dialog.close', () => {
      timer.dataset.active = false;
    });
    el.addEventListener('dialog.open', () => {
      timer.dataset.active = true;
    });
  }

  switch (el.dataset.type) {
    case 'scroll':
      const threshold = Number(el.dataset.scrollThreshold) / 100;
      const triggerScroll = () => {
        if (window.scrollY / document.documentElement.scrollHeight > threshold) {
          open();
          window.removeEventListener('scroll', triggerScroll);
        }
      };
      window.addEventListener('scroll', triggerScroll, { passive: true });
      break;
    case 'exit-intent':
      const triggerExit = event => {
        if (event.clientY < 50) {
          open();
          window.removeEventListener('mousemove', triggerExit);
        }
      };
      window.addEventListener('mousemove', triggerExit, { passive: true });
      break;
    case 'delay':
      setTimeout(() => {
        open();
      }, Number(el.dataset.delay));
  }
})
