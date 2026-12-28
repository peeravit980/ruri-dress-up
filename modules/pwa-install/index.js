/* RuRi Dress Up — One-Step PWA Installer (Win 11 / Android / iOS) (build# ver 1.00) */
export const MODULE_VERSION = '1.00';

let deferredPrompt = null;

function isIos() {
  return /iphone|ipad|ipod/i.test(navigator.userAgent);
}

function isStandalone() {
  return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
}

export function initPwaInstall({ button, modal, onInstalled } = {}) {
  if (!button) return;

  if (isStandalone()) {
    button.classList.add('hidden');
    return;
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    button.classList.remove('hidden');
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    button.classList.add('hidden');
    if (typeof onInstalled === 'function') onInstalled();
  });

  button.addEventListener('click', async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const result = await deferredPrompt.userChoice;
      if (result && result.outcome === 'accepted') {
        button.classList.add('hidden');
      }
      deferredPrompt = null;
      return;
    }
    if (modal && (isIos() || !deferredPrompt)) {
      modal.classList.remove('hidden');
    }
  });
}
