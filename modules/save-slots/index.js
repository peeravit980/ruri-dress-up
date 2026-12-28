/* RuRi Dress Up — Favorite Outfit Save Slots Module (build# ver 1.00) */
export const MODULE_VERSION = '1.00';

const SLOTS_KEY = 'ruri_dress_up_slots_v1';
const TOTAL_SLOTS = 6;

function readSlots() {
  try {
    const raw = localStorage.getItem(SLOTS_KEY);
    if (!raw) return Array(TOTAL_SLOTS).fill(null);
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return Array(TOTAL_SLOTS).fill(null);
    return Array.from({ length: TOTAL_SLOTS }, (_, i) => parsed[i] || null);
  } catch {
    return Array(TOTAL_SLOTS).fill(null);
  }
}

function writeSlots(slots) {
  try {
    localStorage.setItem(SLOTS_KEY, JSON.stringify(slots));
  } catch {
    // Ignore storage quota errors
  }
}

function buildSnapshot(state) {
  return {
    savedAt: new Date().toISOString(),
    gender: state.gender,
    body: { ...state.body },
    colors: { ...state.colors },
    equipped: { ...state.equipped },
    animation: { ...state.animation }
  };
}

function formatSavedTime(iso, lang) {
  try {
    const d = new Date(iso);
    return d.toLocaleString(lang === 'th' ? 'th-TH' : 'en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch {
    return iso ? iso.slice(0, 16).replace('T', ' ') : '';
  }
}

export function getSavedSlots() {
  return readSlots();
}

export function saveToSlot(index, state) {
  if (index < 0 || index >= TOTAL_SLOTS) return null;
  const slots = readSlots();
  slots[index] = buildSnapshot(state);
  writeSlots(slots);
  return slots[index];
}

export function deleteSlot(index) {
  if (index < 0 || index >= TOTAL_SLOTS) return;
  const slots = readSlots();
  slots[index] = null;
  writeSlots(slots);
}

export function renderSaveSlotsPanel({ container, state, t, onLoad, onSave, onDelete }) {
  const slots = readSlots();
  const header = document.createElement('div');
  header.className = 'section-card';
  header.innerHTML = `
    <div class="section-header">
      <h3 class="section-title">${t('savesTitle')}</h3>
    </div>
    <p class="slots-hint">${t('savesHint')}</p>
  `;
  container.appendChild(header);

  const grid = document.createElement('div');
  grid.className = 'slots-grid';

  slots.forEach((slot, idx) => {
    const card = document.createElement('div');
    card.className = `slot-card${slot ? ' filled' : ' empty'}`;

    const slotLabel = `${t('slotLabel')} ${idx + 1}`;
    if (slot) {
      const genderKey = slot.gender === 'male' ? 'genderMale' : slot.gender === 'female' ? 'genderFemale' : 'genderNonbinary';
      card.innerHTML = `
        <div class="slot-head">
          <strong>${slotLabel}</strong>
          <span class="slot-time">${formatSavedTime(slot.savedAt, state.lang)}</span>
        </div>
        <div class="slot-swatches">
          <span class="slot-dot" style="background:${slot.colors.skinHex}" title="Skin"></span>
          <span class="slot-dot" style="background:${slot.colors.hair}" title="Hair"></span>
          <span class="slot-dot" style="background:${slot.colors.eye}" title="Eye"></span>
          <span class="slot-meta">${t(genderKey)} · ${slot.equipped.top} + ${slot.equipped.bottom}</span>
        </div>
        <div class="slot-actions">
          <button type="button" class="mini-btn slot-load">${t('slotLoad')}</button>
          <button type="button" class="mini-btn slot-save">${t('slotOverwrite')}</button>
          <button type="button" class="mini-btn slot-del">${t('slotDelete')}</button>
        </div>
      `;
      card.querySelector('.slot-load').addEventListener('click', () => onLoad(slot, idx));
      card.querySelector('.slot-save').addEventListener('click', () => {
        saveToSlot(idx, state);
        if (onSave) onSave(idx);
      });
      card.querySelector('.slot-del').addEventListener('click', () => {
        deleteSlot(idx);
        if (onDelete) onDelete(idx);
      });
    } else {
      card.innerHTML = `
        <div class="slot-head">
          <strong>${slotLabel}</strong>
          <span class="slot-time">${t('slotEmpty')}</span>
        </div>
        <div class="slot-actions">
          <button type="button" class="mini-btn slot-save">${t('slotSave')}</button>
        </div>
      `;
      card.querySelector('.slot-save').addEventListener('click', () => {
        saveToSlot(idx, state);
        if (onSave) onSave(idx);
      });
    }

    grid.appendChild(card);
  });

  container.appendChild(grid);
}
