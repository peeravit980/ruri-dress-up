/* RuRi Dress Up — Poki SDK v2 Lifecycle Wrapper (build# ver 1.00) */
export const MODULE_VERSION = '1.00';

let initialized = false;
let loadingSent = false;
let isPlaying = false;

export function isPokiEnvironment() {
  try {
    if (window.PokiSDK) return true;
    const host = (window.location && window.location.hostname) || '';
    if (/poki\.(com|dev)|poki-gdn\.com/i.test(host)) return true;
    const params = new URLSearchParams(window.location ? window.location.search : '');
    return params.get('poki') === '1';
  } catch {
    return false;
  }
}

export async function initPoki() {
  if (initialized) return true;
  initialized = true;
  try {
    if (window.PokiSDK && typeof window.PokiSDK.init === 'function') {
      await window.PokiSDK.init().catch(() => {});
      return true;
    }
  } catch {
    // Gracefully continue when PokiSDK is absent or blocked
  }
  return false;
}

export function notifyLoadingFinished() {
  if (loadingSent) return;
  loadingSent = true;
  try {
    if (window.PokiSDK && typeof window.PokiSDK.gameLoadingFinished === 'function') {
      window.PokiSDK.gameLoadingFinished();
    }
  } catch {
    // Safe no-op outside Poki
  }
}

export function notifyGameplayStart() {
  if (isPlaying) return;
  isPlaying = true;
  try {
    if (window.PokiSDK && typeof window.PokiSDK.gameplayStart === 'function') {
      window.PokiSDK.gameplayStart();
    }
  } catch {
    // Safe no-op outside Poki
  }
}

export function notifyGameplayStop() {
  if (!isPlaying) return;
  isPlaying = false;
  try {
    if (window.PokiSDK && typeof window.PokiSDK.gameplayStop === 'function') {
      window.PokiSDK.gameplayStop();
    }
  } catch {
    // Safe no-op outside Poki
  }
}

export async function triggerCommercialBreak() {
  try {
    if (window.PokiSDK && typeof window.PokiSDK.commercialBreak === 'function') {
      await window.PokiSDK.commercialBreak();
      return true;
    }
  } catch {
    // Safe no-op outside Poki
  }
  return false;
}
