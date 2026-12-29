/* RuRi Dress Up — Rewarded Ads & VIP Unlock Module (build# ver 1.01) */
export const MODULE_VERSION = '1.01';

const UNLOCK_KEY = 'ruri_dress_up_vip_unlocks_v1';

/* ~20% special items at the end of each category; ~80% remain free from the start */
export const VIP_ITEMS = new Set([
  'eye_31', 'eye_32', 'eye_33', 'eye_34', 'eye_35', 'eye_36',
  'hair_43', 'hair_44', 'hair_45', 'hair_46', 'hair_47', 'hair_48', 'hair_49', 'hair_50',
  'top_43', 'top_44', 'top_45', 'top_46', 'top_47', 'top_48', 'top_49', 'top_50',
  'bot_39', 'bot_40', 'bot_41', 'bot_42', 'bot_43', 'bot_44', 'bot_45',
  'sock_18', 'sock_19', 'sock_20',
  'shoe_22', 'shoe_23', 'shoe_24', 'shoe_25',
  'bag_17', 'bag_18', 'bag_19', 'bag_20',
  'bg_17', 'bg_18', 'bg_19', 'bg_20', 'bg_21',
  'basic_17', 'basic_18', 'basic_19', 'basic_20',
  'dance_24', 'dance_25', 'dance_26', 'dance_27', 'dance_28', 'dance_29', 'dance_30'
]);

let unlockedSet = loadUnlocked();
let countdownTimer = null;

function loadUnlocked() {
  try {
    const raw = localStorage.getItem(UNLOCK_KEY);
    if (!raw) return new Set();
    const list = JSON.parse(raw);
    return new Set(Array.isArray(list) ? list : []);
  } catch {
    return new Set();
  }
}

function persistUnlocked() {
  try {
    localStorage.setItem(UNLOCK_KEY, JSON.stringify([...unlockedSet]));
  } catch {
    // Ignore storage quota errors
  }
}

export function isVipItem(itemId) {
  return VIP_ITEMS.has(itemId);
}

export function isItemUnlocked(itemId) {
  return !VIP_ITEMS.has(itemId) || unlockedSet.has(itemId);
}

export function unlockItem(itemId) {
  if (!itemId) return;
  unlockedSet.add(itemId);
  persistUnlocked();
}

export function getUnlockedCount() {
  return unlockedSet.size;
}

/**
 * Attempt real H5 ad SDK first (Poki / CrazyGames / Google H5 Games Ads).
 * Returns true/false if a real SDK handled the break, or null to trigger fallback modal.
 */
async function tryExternalRewardedAd() {
  try {
    if (window.PokiSDK && typeof window.PokiSDK.rewardedBreak === 'function') {
      const ok = await window.PokiSDK.rewardedBreak();
      return Boolean(ok);
    }
    if (window.CrazyGames && window.CrazyGames.SDK && window.CrazyGames.SDK.ad && typeof window.CrazyGames.SDK.ad.requestAd === 'function') {
      return await new Promise((resolve) => {
        window.CrazyGames.SDK.ad.requestAd('rewarded', {
          adFinished: () => resolve(true),
          adError: () => resolve(false)
        });
      });
    }
    if (typeof window.adBreak === 'function') {
      return await new Promise((resolve) => {
        let rewarded = false;
        window.adBreak({
          type: 'reward',
          name: 'unlock_vip_item',
          beforeReward: (showAdFn) => showAdFn(),
          adViewed: () => { rewarded = true; },
          adDismissed: () => resolve(false),
          adBreakDone: () => resolve(rewarded)
        });
      });
    }
  } catch {
    return null;
  }
  return null;
}

export function openRewardUnlock({ item, lang, t, onUnlocked, onAdStart, onAdEnd }) {
  const modal = document.getElementById('rewardModal');
  const titleEl = document.getElementById('rewardModalTitle');
  const itemEl = document.getElementById('rewardItemName');
  const bodyEl = document.getElementById('rewardModalBody');
  const timerEl = document.getElementById('rewardTimer');
  const watchBtn = document.getElementById('btnWatchReward');
  const cancelBtn = document.getElementById('btnCancelReward');

  if (!modal || !watchBtn || !cancelBtn) {
    unlockItem(item.id);
    if (typeof onUnlocked === 'function') onUnlocked();
    return;
  }

  clearInterval(countdownTimer);
  if (typeof onAdStart === 'function') onAdStart();
  titleEl.textContent = t('vipTitle');
  itemEl.textContent = `🎬 ${item.name[lang] || item.name.en}`;
  bodyEl.textContent = t('vipBody');
  timerEl.textContent = '';
  timerEl.classList.add('hidden');
  watchBtn.disabled = false;
  cancelBtn.disabled = false;
  watchBtn.textContent = t('vipWatch');
  cancelBtn.textContent = t('vipCancel');
  modal.classList.remove('hidden');

  const cleanup = () => {
    clearInterval(countdownTimer);
    modal.classList.add('hidden');
    watchBtn.onclick = null;
    cancelBtn.onclick = null;
    if (typeof onAdEnd === 'function') onAdEnd();
  };

  cancelBtn.onclick = () => cleanup();

  watchBtn.onclick = async () => {
    watchBtn.disabled = true;
    const sdkResult = await tryExternalRewardedAd();
    if (sdkResult === true) {
      unlockItem(item.id);
      cleanup();
      if (typeof onUnlocked === 'function') onUnlocked();
      return;
    }
    if (sdkResult === false) {
      watchBtn.disabled = false;
      timerEl.classList.remove('hidden');
      timerEl.textContent = t('vipFailed');
      return;
    }

    // Fallback: 3-second simulated ad preview for local/GitHub Pages testing
    let remain = 3;
    cancelBtn.disabled = true;
    timerEl.classList.remove('hidden');
    timerEl.textContent = `${t('vipCountdown')} ${remain}s...`;
    watchBtn.textContent = `${remain}s`;

    countdownTimer = setInterval(() => {
      remain -= 1;
      if (remain > 0) {
        timerEl.textContent = `${t('vipCountdown')} ${remain}s...`;
        watchBtn.textContent = `${remain}s`;
      } else {
        clearInterval(countdownTimer);
        unlockItem(item.id);
        cleanup();
        if (typeof onUnlocked === 'function') onUnlocked();
      }
    }, 1000);
  };
}
