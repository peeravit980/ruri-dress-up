/* RuRi Dress Up — App State, Undo Stack & LocalStorage (build# ver 1.02) */
export const MODULE_VERSION = '1.02';

const STORAGE_KEY = 'ruri_dress_up_state_v1';
const MAX_UNDO = 25;

export const DEFAULT_BODY = Object.freeze({
  height: 1.0,      // 0.85 - 1.15
  width: 1.0,       // 0.82 - 1.22
  shoulder: 1.0,    // 0.85 - 1.22
  waist: 1.0,       // 0.80 - 1.25
  headScale: 1.0,   // 0.82 - 1.18
  legLength: 1.0    // 0.80 - 1.22
});

function detectDefaultLang() {
  try {
    const raw = (navigator.language || (navigator.languages && navigator.languages[0]) || 'en').toLowerCase();
    return raw.startsWith('th') ? 'th' : 'en';
  } catch {
    return 'en';
  }
}

export function createDefaultState() {
  return {
    lang: detectDefaultLang(),
    sfxEnabled: true,
    activeTab: 'body-skin',
    filterEnabled: false,
    filterGender: 'female',
    gender: 'nonbinary',
    body: { ...DEFAULT_BODY },
    colors: {
      skinId: 'skin_03',
      skinHex: '#FCE1CF',
      skinShadow: '#E8BFA7',
      blush: '#FFA8C0',
      hair: '#FF8FC4',
      eye: '#7C6CFF'
    },
    equipped: {
      eyes: 'eye_01',
      hair: 'hair_01',
      top: 'top_01',
      bottom: 'bot_01',
      sock: 'sock_01',
      shoe: 'shoe_01',
      bag: 'bag_01',
      background: 'bg_01'
    },
    animation: {
      category: 'animations-basic',
      id: 'basic_idle',
      playing: true,
      speed: 1,
      fxEnabled: true,
      fxId: 'fx_classic'
    }
  };
}

let state = loadSavedState();
const undoStack = [];
const listeners = new Set();

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function loadSavedState() {
  const base = createDefaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return base;
    const saved = JSON.parse(raw);
    return {
      ...base,
      ...saved,
      body: { ...base.body, ...(saved.body || {}) },
      colors: { ...base.colors, ...(saved.colors || {}) },
      equipped: { ...base.equipped, ...(saved.equipped || {}) },
      animation: { ...base.animation, ...(saved.animation || {}) }
    };
  } catch {
    return base;
  }
}

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function getState() {
  return state;
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function notify(reason = 'update') {
  persist();
  listeners.forEach((fn) => fn(state, reason));
}

export function updateState(mutator, { recordUndo = true, reason = 'update' } = {}) {
  if (recordUndo) {
    undoStack.push(deepClone(state));
    if (undoStack.length > MAX_UNDO) undoStack.shift();
  }
  mutator(state);
  notify(reason);
}

export function canUndo() {
  return undoStack.length > 0;
}

export function undo() {
  if (undoStack.length === 0) return false;
  state = undoStack.pop();
  notify('undo');
  return true;
}

export function resetBody() {
  updateState((s) => {
    s.body = { ...DEFAULT_BODY };
  }, { reason: 'body' });
}
