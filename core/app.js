/* RuRi Dress Up — Main App Controller (build# ver 1.07) */
import { APP_VERSION } from './version-manifest.js?v=1.07';
import { loadModule, getLoadedModule } from './module-loader.js?v=1.07';
import { getState, updateState, subscribe, undo, resetBody, DEFAULT_BODY } from './app-state.js?v=1.02';
import { ChibiRig, applyTokens, shadeColor } from './chibi-rig.js?v=1.03';
import { exportStagePng } from './export-png.js?v=1.01';

export const MODULE_VERSION = '1.07';

const HAIR_SWATCHES = [
  '#FF8FC4', '#FF6B9E', '#FFAE7A', '#FFE074',
  '#8CE3B8', '#7EC8FF', '#A799FF', '#D69EFF',
  '#FFFFFF', '#A89488', '#5B4339', '#342A3D'
];

const EYE_SWATCHES = [
  '#7C6CFF', '#FF72B6', '#56C4FF', '#58D39E',
  '#FFB347', '#F26B6B', '#A36BFF', '#5F4B42',
  '#2E2942', '#7B8CA6'
];

const TABS = [
  { id: 'body-skin', emoji: '🧬', i18n: 'tabBody' },
  { id: 'eyes', emoji: '👀', i18n: 'tabEyes' },
  { id: 'hair', emoji: '💇', i18n: 'tabHair' },
  { id: 'tops', emoji: '👕', i18n: 'tabTops' },
  { id: 'bottoms', emoji: '👖', i18n: 'tabBottoms' },
  { id: 'socks', emoji: '🧦', i18n: 'tabSocks' },
  { id: 'shoes', emoji: '👟', i18n: 'tabShoes' },
  { id: 'bags', emoji: '🎒', i18n: 'tabBags' },
  { id: 'backgrounds', emoji: '🖼️', i18n: 'tabBg' },
  { id: 'animations-basic', emoji: '😊', i18n: 'tabAnimBasic' },
  { id: 'animations-dance', emoji: '💃', i18n: 'tabAnimDance' },
  { id: 'save-slots', emoji: '💾', i18n: 'tabSaves' }
];

const EQUIP_MAP = {
  eyes: 'eyes',
  hair: 'hair',
  tops: 'top',
  bottoms: 'bottom',
  socks: 'sock',
  shoes: 'shoe',
  bags: 'bag',
  backgrounds: 'background'
};

const FILTERABLE_TABS = new Set(['eyes', 'hair', 'tops', 'bottoms', 'socks', 'shoes', 'bags']);

let i18nDict = null;
let monetizationMod = null;
let fxMod = null;
let sfxMod = null;
let pokiMod = null;
let hasUserInteracted = false;
let rig = null;
let toastTimer = null;

function playSound(kind = 'pop') {
  if (sfxMod && typeof sfxMod.playSfx === 'function') {
    sfxMod.playSfx(kind);
  }
}

function t(key) {
  const lang = getState().lang;
  if (!i18nDict) return key;
  return (i18nDict[lang] && i18nDict[lang][key]) || (i18nDict.en && i18nDict.en[key]) || key;
}

function showToast(message) {
  const el = document.getElementById('toast');
  el.textContent = message;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 2200);
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    navigator.serviceWorker.register(`./sw.js?v=${APP_VERSION}`).catch(() => {});
  }
}

function applyI18nLabels() {
  const state = getState();
  document.documentElement.lang = state.lang;
  document.getElementById('btnLang').textContent = state.lang === 'th' ? 'TH' : 'EN';
  document.getElementById('buildBadge').textContent = `ver ${APP_VERSION}`;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  const playLabel = document.getElementById('playPauseLabel');
  const playIcon = document.getElementById('playPauseIcon');
  playLabel.textContent = state.animation.playing ? t('pause') : t('play');
  playIcon.textContent = state.animation.playing ? '⏸' : '▶';

  const fxSelect = document.getElementById('fxStyleSelect');
  if (fxSelect && fxMod && Array.isArray(fxMod.ITEMS)) {
    fxSelect.innerHTML = fxMod.ITEMS
      .map((item) => `<option value="${item.id}">${item.icon} ${item.name[state.lang]}</option>`)
      .join('');
    fxSelect.value = state.animation.fxId || 'fx_classic';
  }

  const sfxEnabled = state.sfxEnabled !== false;
  const sfxBtn = document.getElementById('btnSfxToggle');
  const sfxIcon = document.getElementById('sfxIcon');
  if (sfxBtn && sfxIcon) {
    sfxIcon.textContent = sfxEnabled ? '🔊' : '🔇';
    sfxBtn.title = t(sfxEnabled ? 'sfxOn' : 'sfxOff');
    sfxBtn.setAttribute('aria-label', t(sfxEnabled ? 'sfxOn' : 'sfxOff'));
  }
  if (sfxMod && typeof sfxMod.setMuted === 'function') {
    sfxMod.setMuted(!sfxEnabled);
  }
}

function renderTabs() {
  const strip = document.getElementById('tabStrip');
  const active = getState().activeTab;
  strip.innerHTML = '';
  TABS.forEach((tab) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `tab-btn${active === tab.id ? ' active' : ''}`;
    btn.innerHTML = `<span class="tab-emoji">${tab.emoji}</span><span>${t(tab.i18n)}</span>`;
    btn.addEventListener('click', () => {
      playSound('pop');
      updateState((s) => { s.activeTab = tab.id; }, { recordUndo: false, reason: 'tab' });
    });
    strip.appendChild(btn);
  });
}

function renderFilterBar() {
  const state = getState();
  const bar = document.getElementById('filterBar');
  const isFilterable = FILTERABLE_TABS.has(state.activeTab);
  bar.classList.toggle('hidden', !isFilterable);
  if (!isFilterable) return;

  bar.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.classList.toggle('active', state.filterEnabled && state.filterGender === btn.dataset.filter);
  });
  document.getElementById('btnFilterOff').classList.toggle('active', !state.filterEnabled);
}

function getPreviewPalette() {
  const c = getState().colors;
  return {
    skin: c.skinHex,
    skinShadow: c.skinShadow || shadeColor(c.skinHex, -0.14),
    blush: c.blush || '#FFA8C0',
    hair: c.hair,
    hairShadow: shadeColor(c.hair, -0.18),
    hairHighlight: shadeColor(c.hair, 0.35),
    eye: c.eye,
    eyeDeep: shadeColor(c.eye, -0.35),
    eyeLight: shadeColor(c.eye, 0.45)
  };
}

function buildItemPreviewSvg(tabId, item) {
  const p = getPreviewPalette();
  if (tabId === 'backgrounds') {
    return `<svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg">${item.svg || ''}</svg>`;
  }
  if (tabId === 'animations-basic' || tabId === 'animations-dance') {
    return `<div style="font-size:2rem;line-height:1">${item.icon || '✨'}</div>`;
  }
  let inner = '';
  let viewBox = '0 0 400 500';
  if (tabId === 'eyes') {
    viewBox = '136 142 128 70';
    inner = applyTokens(item.svg, p);
  } else if (tabId === 'hair') {
    viewBox = '96 66 208 220';
    inner = `${applyTokens(item.back || '', p)}${applyTokens(item.front || '', p)}`;
  } else if (tabId === 'tops') {
    viewBox = '118 226 164 115';
    inner = `${applyTokens(item.sleeveL || '', p)}${applyTokens(item.sleeveR || '', p)}${applyTokens(item.torso || '', p)}`;
  } else if (tabId === 'bottoms') {
    viewBox = '140 296 120 120';
    inner = `${applyTokens(item.legL || '', p)}${applyTokens(item.legR || '', p)}${applyTokens(item.hip || '', p)}`;
  } else if (tabId === 'socks') {
    viewBox = '155 340 90 90';
    inner = `${applyTokens(item.left || '', p)}${applyTokens(item.right || '', p)}`;
  } else if (tabId === 'shoes') {
    viewBox = '150 385 100 55';
    inner = `${applyTokens(item.left || '', p)}${applyTokens(item.right || '', p)}`;
  } else if (tabId === 'bags') {
    viewBox = '120 220 180 155';
    inner = `${applyTokens(item.back || '', p)}${applyTokens(item.front || '', p)}`;
  }
  return `<svg viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
}

function buildColorBar(titleKey, swatches, activeHex, onPick) {
  const wrap = document.createElement('div');
  wrap.className = 'section-card';
  wrap.innerHTML = `<div class="section-header"><h3 class="section-title">${t(titleKey)}</h3></div>`;
  const row = document.createElement('div');
  row.className = 'color-row';
  swatches.forEach((hex) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `swatch-btn${activeHex.toLowerCase() === hex.toLowerCase() ? ' active' : ''}`;
    btn.style.background = hex;
    btn.title = hex;
    btn.addEventListener('click', () => onPick(hex));
    row.appendChild(btn);
  });
  const pickerLabel = document.createElement('label');
  pickerLabel.className = 'color-picker-wrap';
  pickerLabel.innerHTML = `<input type="color" value="${activeHex}"/><span>${t('customColor')}</span>`;
  pickerLabel.querySelector('input').addEventListener('input', (e) => onPick(e.target.value));
  row.appendChild(pickerLabel);
  wrap.appendChild(row);
  return wrap;
}

async function renderPanelBody() {
  const state = getState();
  const body = document.getElementById('panelBody');
  const tabId = state.activeTab;

  let mod;
  try {
    mod = getLoadedModule(tabId);
    if (!mod) {
      body.innerHTML = `<div class="loading-box">${t('loading')}</div>`;
      mod = await loadModule(tabId);
    }
  } catch {
    body.innerHTML = `<div class="empty-box">${t('loadError')}</div>`;
    return;
  }

  // Abort render if user switched tab while loading
  if (getState().activeTab !== tabId) return;

  body.innerHTML = '';

  if (tabId === 'body-skin') {
    // 1. Gender Presets (3 Genders)
    const gCard = document.createElement('div');
    gCard.className = 'section-card';
    gCard.innerHTML = `<div class="section-header"><h3 class="section-title">${t('genderTitle')}</h3></div>`;
    const gGrid = document.createElement('div');
    gGrid.className = 'gender-grid';
    mod.GENDERS.forEach((g) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `gender-card${state.gender === g.id ? ' active' : ''}`;
      btn.innerHTML = `<span style="font-size:1.4rem">${g.emoji}</span><span>${g.name[state.lang]}</span>`;
      btn.addEventListener('click', () => {
        playSound('pop');
        updateState((s) => {
          s.gender = g.id;
          s.body = { ...s.body, ...g.bodyPreset };
        }, { reason: 'body' });
      });
      gGrid.appendChild(btn);
    });
    gCard.appendChild(gGrid);
    body.appendChild(gCard);

    // 2. 16 Skin Tones
    const sCard = document.createElement('div');
    sCard.className = 'section-card';
    sCard.innerHTML = `<div class="section-header"><h3 class="section-title">${t('skinToneTitle')} (${mod.SKIN_TONES.length})</h3></div>`;
    const sRow = document.createElement('div');
    sRow.className = 'color-row';
    mod.SKIN_TONES.forEach((tone) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `swatch-btn${state.colors.skinHex.toLowerCase() === tone.hex.toLowerCase() ? ' active' : ''}`;
      btn.style.background = tone.hex;
      btn.title = tone.name[state.lang];
      btn.addEventListener('click', () => {
        updateState((s) => {
          s.colors.skinId = tone.id;
          s.colors.skinHex = tone.hex;
          s.colors.skinShadow = tone.shadow;
          s.colors.blush = tone.blush;
        }, { reason: 'color' });
      });
      sRow.appendChild(btn);
    });
    const picker = document.createElement('label');
    picker.className = 'color-picker-wrap';
    picker.innerHTML = `<input type="color" value="${state.colors.skinHex}"/><span>${t('customColor')}</span>`;
    picker.querySelector('input').addEventListener('input', (e) => {
      updateState((s) => {
        s.colors.skinId = 'custom';
        s.colors.skinHex = e.target.value;
        s.colors.skinShadow = shadeColor(e.target.value, -0.16);
      }, { recordUndo: false, reason: 'color' });
    });
    sRow.appendChild(picker);
    sCard.appendChild(sRow);
    body.appendChild(sCard);

    // 3. Freeform Body Sliders (2-Layer Rig Proportion Layer)
    const bCard = document.createElement('div');
    bCard.className = 'section-card';
    const bHeader = document.createElement('div');
    bHeader.className = 'section-header';
    bHeader.innerHTML = `<h3 class="section-title">${t('bodySlidersTitle')}</h3>`;
    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'mini-btn';
    resetBtn.textContent = t('resetBody');
    resetBtn.addEventListener('click', () => {
      playSound('undo');
      resetBody();
    });
    bHeader.appendChild(resetBtn);
    bCard.appendChild(bHeader);

    const presetRow = document.createElement('div');
    presetRow.className = 'preset-row';
    presetRow.style.marginBottom = '10px';
    mod.BODY_PRESETS.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mini-btn';
      btn.textContent = p.name[state.lang];
      btn.addEventListener('click', () => {
        updateState((s) => { s.body = { ...DEFAULT_BODY, ...p.values }; }, { reason: 'body' });
      });
      presetRow.appendChild(btn);
    });
    bCard.appendChild(presetRow);

    const sliders = [
      { key: 'height', label: 'sliderHeight', min: 0.85, max: 1.15 },
      { key: 'width', label: 'sliderWidth', min: 0.82, max: 1.22 },
      { key: 'shoulder', label: 'sliderShoulder', min: 0.85, max: 1.22 },
      { key: 'waist', label: 'sliderWaist', min: 0.80, max: 1.25 },
      { key: 'headScale', label: 'sliderHead', min: 0.82, max: 1.18 },
      { key: 'legLength', label: 'sliderLegs', min: 0.80, max: 1.22 }
    ];
    const sList = document.createElement('div');
    sList.className = 'slider-list';
    sliders.forEach((sl) => {
      const item = document.createElement('div');
      item.className = 'slider-item';
      const val = state.body[sl.key];
      const pct = Math.round(val * 100);
      item.innerHTML = `
        <div class="slider-label">
          <span>${t(sl.label)}</span>
          <span class="slider-val">${pct}%</span>
        </div>
        <input type="range" min="${sl.min}" max="${sl.max}" step="0.01" value="${val}" />
      `;
      const input = item.querySelector('input');
      const valEl = item.querySelector('.slider-val');
      input.addEventListener('input', (e) => {
        const next = parseFloat(e.target.value);
        valEl.textContent = `${Math.round(next * 100)}%`;
        updateState((s) => { s.body[sl.key] = next; }, { recordUndo: false, reason: 'body-slider' });
      });
      sList.appendChild(item);
    });
    bCard.appendChild(sList);
    body.appendChild(bCard);
    return;
  }

  if (tabId === 'save-slots') {
    mod.renderSaveSlotsPanel({
      container: body,
      state,
      t,
      onLoad: (slot) => {
        playSound('save');
        updateState((s) => {
          s.gender = slot.gender || s.gender;
          s.body = { ...DEFAULT_BODY, ...(slot.body || {}) };
          s.colors = { ...s.colors, ...(slot.colors || {}) };
          s.equipped = { ...s.equipped, ...(slot.equipped || {}) };
          s.animation = { ...s.animation, ...(slot.animation || {}) };
        }, { reason: 'slot-load' });
        showToast(t('slotLoaded'));
      },
      onSave: () => {
        playSound('save');
        showToast(t('slotSaved'));
        renderPanelBody();
      },
      onDelete: () => {
        playSound('undo');
        showToast(t('slotDeleted'));
        renderPanelBody();
      }
    });
    return;
  }

  // Optional Hair / Eye Color Bar
  if (tabId === 'hair') {
    body.appendChild(buildColorBar('hairColorTitle', HAIR_SWATCHES, state.colors.hair, (hex) => {
      updateState((s) => { s.colors.hair = hex; }, { recordUndo: false, reason: 'color' });
    }));
  } else if (tabId === 'eyes') {
    body.appendChild(buildColorBar('eyeColorTitle', EYE_SWATCHES, state.colors.eye, (hex) => {
      updateState((s) => { s.colors.eye = hex; }, { recordUndo: false, reason: 'color' });
    }));
  }

  // Filter Items
  const allItems = mod.ITEMS || [];
  const filtered = FILTERABLE_TABS.has(tabId) && state.filterEnabled
    ? allItems.filter((it) => it.gender === state.filterGender || it.gender === 'nonbinary')
    : allItems;

  if (filtered.length === 0) {
    body.innerHTML += `<div class="empty-box">${t('noItems')}</div>`;
    return;
  }

  const grid = document.createElement('div');
  grid.className = 'item-grid';
  const equipKey = EQUIP_MAP[tabId];
  const isAnimTab = tabId === 'animations-basic' || tabId === 'animations-dance';

  filtered.forEach((item) => {
    const isUnlocked = !monetizationMod || monetizationMod.isItemUnlocked(item.id);
    const isActive = isAnimTab
      ? state.animation.category === tabId && state.animation.id === item.id
      : state.equipped[equipKey] === item.id;

    const card = document.createElement('button');
    card.type = 'button';
    card.className = `item-card${isActive ? ' active' : ''}${isUnlocked ? '' : ' locked'}`;
    const vipMarkup = isUnlocked ? '' : `<span class="item-tag vip">${t('vipTag')}</span>`;
    const tagMarkup = item.gender
      ? `<span class="item-tag ${item.gender}">${t(`tag_${item.gender}`)}</span>`
      : '';

    card.innerHTML = `
      ${vipMarkup}
      ${tagMarkup}
      <div class="item-preview">${buildItemPreviewSvg(tabId, item)}</div>
      <div class="item-name">${item.name[state.lang]}</div>
    `;

    const applyItem = () => {
      playSound(isAnimTab ? 'sparkle' : 'pop');
      if (isAnimTab) {
        updateState((s) => {
          s.animation.category = tabId;
          s.animation.id = item.id;
          s.animation.playing = true;
        }, { reason: 'anim' });
      } else {
        updateState((s) => {
          s.equipped[equipKey] = item.id;
        }, { reason: 'equip' });
      }
    };

    card.addEventListener('click', () => {
      if (!isUnlocked && monetizationMod) {
        monetizationMod.openRewardUnlock({
          item,
          lang: state.lang,
          t,
          onAdStart: () => {
            if (pokiMod && typeof pokiMod.notifyGameplayStop === 'function') pokiMod.notifyGameplayStop();
            if (sfxMod && typeof sfxMod.setMuted === 'function') sfxMod.setMuted(true);
          },
          onAdEnd: () => {
            if (sfxMod && typeof sfxMod.setMuted === 'function') sfxMod.setMuted(getState().sfxEnabled === false);
            if (hasUserInteracted && pokiMod && typeof pokiMod.notifyGameplayStart === 'function') pokiMod.notifyGameplayStart();
          },
          onUnlocked: () => {
            playSound('sparkle');
            showToast(t('vipUnlocked'));
            applyItem();
          }
        });
        return;
      }
      applyItem();
    });

    grid.appendChild(card);
  });

  body.appendChild(grid);
}

async function resolveEquippedAssets(state) {
  const [eyesM, hairM, topsM, bottomsM, socksM, shoesM, bagsM, bgM, animM, fxM] = await Promise.all([
    loadModule('eyes'),
    loadModule('hair'),
    loadModule('tops'),
    loadModule('bottoms'),
    loadModule('socks'),
    loadModule('shoes'),
    loadModule('bags'),
    loadModule('backgrounds'),
    loadModule(state.animation.category || 'animations-basic'),
    loadModule('fx').catch(() => null)
  ]);

  const pick = (mod, id) => mod.ITEMS.find((it) => it.id === id) || mod.ITEMS[0];
  return {
    eyes: pick(eyesM, state.equipped.eyes),
    hair: pick(hairM, state.equipped.hair),
    top: pick(topsM, state.equipped.top),
    bottom: pick(bottomsM, state.equipped.bottom),
    sock: pick(socksM, state.equipped.sock),
    shoe: pick(shoesM, state.equipped.shoe),
    bag: pick(bagsM, state.equipped.bag),
    background: pick(bgM, state.equipped.background),
    animation: pick(animM, state.animation.id),
    fx: fxM ? pick(fxM, state.animation.fxId || 'fx_classic') : null
  };
}

async function refreshStage() {
  const state = getState();
  const assets = await resolveEquippedAssets(state);
  rig.renderCharacter(state, assets);
  const chip = document.getElementById('stageAnimChip');
  if (assets.animation) {
    chip.textContent = `${assets.animation.icon || '✨'} ${assets.animation.name[state.lang]}`;
  }
}

async function randomizeOutfit() {
  const [bodyM, eyesM, hairM, topsM, bottomsM, socksM, shoesM, bagsM, bgM] = await Promise.all([
    loadModule('body-skin'),
    loadModule('eyes'),
    loadModule('hair'),
    loadModule('tops'),
    loadModule('bottoms'),
    loadModule('socks'),
    loadModule('shoes'),
    loadModule('bags'),
    loadModule('backgrounds')
  ]);
  const r = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const pickUnlocked = (arr) => {
    const pool = monetizationMod ? arr.filter((it) => monetizationMod.isItemUnlocked(it.id)) : arr;
    return r(pool.length > 0 ? pool : arr);
  };
  const skin = r(bodyM.SKIN_TONES);
  updateState((s) => {
    s.colors.skinId = skin.id;
    s.colors.skinHex = skin.hex;
    s.colors.skinShadow = skin.shadow;
    s.colors.blush = skin.blush;
    s.colors.hair = r(HAIR_SWATCHES);
    s.colors.eye = r(EYE_SWATCHES);
    s.equipped.eyes = pickUnlocked(eyesM.ITEMS).id;
    s.equipped.hair = pickUnlocked(hairM.ITEMS).id;
    s.equipped.top = pickUnlocked(topsM.ITEMS).id;
    s.equipped.bottom = pickUnlocked(bottomsM.ITEMS).id;
    s.equipped.sock = pickUnlocked(socksM.ITEMS).id;
    s.equipped.shoe = pickUnlocked(shoesM.ITEMS).id;
    s.equipped.bag = pickUnlocked(bagsM.ITEMS).id;
    s.equipped.background = pickUnlocked(bgM.ITEMS).id;
  }, { reason: 'random' });
  playSound('random');
  showToast(t('randomized'));
}

function bindGlobalControls() {
  const sfxBtnEl = document.getElementById('btnSfxToggle');
  if (sfxBtnEl) {
    sfxBtnEl.addEventListener('click', () => {
      updateState((s) => {
        s.sfxEnabled = s.sfxEnabled === false;
      }, { recordUndo: false, reason: 'sfx' });
      if (getState().sfxEnabled !== false) playSound('pop');
    });
  }

  document.getElementById('btnLang').addEventListener('click', () => {
    playSound('pop');
    updateState((s) => { s.lang = s.lang === 'th' ? 'en' : 'th'; }, { recordUndo: false, reason: 'lang' });
  });

  document.getElementById('btnUndo').addEventListener('click', () => {
    if (!undo()) showToast(t('nothingToUndo'));
    else playSound('undo');
  });

  document.getElementById('btnRandom').addEventListener('click', () => randomizeOutfit());

  document.getElementById('btnExport').addEventListener('click', async () => {
    const state = getState();
    const isTransparent = state.equipped.background === 'bg_04_transparent';
    try {
      await exportStagePng(document.getElementById('chibiStage'), { transparent: isTransparent });
      playSound('shutter');
      showToast(t('savedPng'));
    } catch {
      showToast(t('saveError'));
    }
  });

  document.getElementById('btnPlayPause').addEventListener('click', () => {
    updateState((s) => { s.animation.playing = !s.animation.playing; }, { recordUndo: false, reason: 'anim-ctl' });
  });

  document.querySelectorAll('.speed-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const spd = Number(btn.dataset.speed);
      document.querySelectorAll('.speed-btn').forEach((b) => b.classList.toggle('active', b === btn));
      updateState((s) => { s.animation.speed = spd; }, { recordUndo: false, reason: 'anim-ctl' });
    });
  });

  document.getElementById('btnFxToggle').addEventListener('click', (e) => {
    const btn = e.currentTarget;
    updateState((s) => {
      s.animation.fxEnabled = !s.animation.fxEnabled;
      btn.classList.toggle('active', s.animation.fxEnabled);
    }, { recordUndo: false, reason: 'anim-ctl' });
  });

  const fxSelectEl = document.getElementById('fxStyleSelect');
  if (fxSelectEl) {
    fxSelectEl.addEventListener('change', (e) => {
      const nextId = e.target.value;
      updateState((s) => {
        s.animation.fxId = nextId;
        s.animation.fxEnabled = true;
      }, { recordUndo: false, reason: 'anim-ctl' });
      const fxBtn = document.getElementById('btnFxToggle');
      if (fxBtn) fxBtn.classList.add('active');
    });
  }

  document.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      updateState((s) => {
        s.filterEnabled = true;
        s.filterGender = btn.dataset.filter;
      }, { recordUndo: false, reason: 'filter' });
    });
  });

  document.getElementById('btnFilterOff').addEventListener('click', () => {
    updateState((s) => {
      s.filterEnabled = false;
    }, { recordUndo: false, reason: 'filter' });
  });

  document.getElementById('btnCloseInstallModal').addEventListener('click', () => {
    document.getElementById('installModal').classList.add('hidden');
  });
}

async function init() {
  registerServiceWorker();
  const [i18nMod, monet, loadedFx, loadedSfx, loadedPoki] = await Promise.all([
    loadModule('i18n'),
    loadModule('monetization').catch(() => null),
    loadModule('fx').catch(() => null),
    loadModule('sfx').catch(() => null),
    loadModule('poki-sdk').catch(() => null)
  ]);
  i18nDict = i18nMod.DICT;
  monetizationMod = monet;
  fxMod = loadedFx;
  sfxMod = loadedSfx;
  pokiMod = loadedPoki;

  if (pokiMod && typeof pokiMod.initPoki === 'function') {
    await pokiMod.initPoki();
  }

  rig = new ChibiRig(document.getElementById('chibiStage'));
  bindGlobalControls();

  // First-interaction hook for Poki gameplayStart() + visibilitychange lifecycle
  const onFirstInput = () => {
    if (hasUserInteracted) return;
    hasUserInteracted = true;
    if (pokiMod && typeof pokiMod.notifyGameplayStart === 'function') {
      pokiMod.notifyGameplayStart();
    }
  };
  window.addEventListener('pointerdown', onFirstInput, { once: true });
  window.addEventListener('keydown', onFirstInput, { once: true });
  document.addEventListener('visibilitychange', () => {
    if (!pokiMod) return;
    if (document.hidden) {
      if (typeof pokiMod.notifyGameplayStop === 'function') pokiMod.notifyGameplayStop();
    } else if (hasUserInteracted && typeof pokiMod.notifyGameplayStart === 'function') {
      pokiMod.notifyGameplayStart();
    }
  });

  // Initialize One-Step PWA Installer module (hidden inside Poki iframe per Poki rules)
  const installBtn = document.getElementById('btnInstall');
  if (pokiMod && typeof pokiMod.isPokiEnvironment === 'function' && pokiMod.isPokiEnvironment()) {
    if (installBtn) installBtn.classList.add('hidden');
  } else {
    loadModule('pwa-install').then((pwaMod) => {
      pwaMod.initPwaInstall({
        button: installBtn,
        modal: document.getElementById('installModal'),
        onInstalled: () => showToast(t('installedOk'))
      });
    }).catch(() => {});
  }

  subscribe((state, reason) => {
    applyI18nLabels();
    if (reason === 'sfx') return;
    renderTabs();
    renderFilterBar();
    if (reason === 'anim-ctl') {
      rig.setPlaying(state.animation.playing);
      rig.setSpeed(state.animation.speed);
      if (fxMod && Array.isArray(fxMod.ITEMS)) {
        const fxItem = fxMod.ITEMS.find((it) => it.id === state.animation.fxId) || fxMod.ITEMS[0];
        if (fxItem) rig.setFxPreset(fxItem);
      }
      rig.setFxEnabled(state.animation.fxEnabled);
      return;
    }
    if (reason === 'body-slider') {
      rig.currentBody = { ...state.body };
      rig.applyPose(rig.elapsed);
      return;
    }
    refreshStage();
    renderPanelBody();
  });

  applyI18nLabels();
  renderTabs();
  renderFilterBar();
  await Promise.all([refreshStage(), renderPanelBody()]);
  if (pokiMod && typeof pokiMod.notifyLoadingFinished === 'function') {
    pokiMod.notifyLoadingFinished();
  }
}

init();
