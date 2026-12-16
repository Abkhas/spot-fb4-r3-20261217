// localStorage that never throws: a private window or a blocked store just keeps
// the session's numbers for the visit instead of breaking the game.

const memory = new Map();

function store() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function read(key, fallback) {
  const local = store();
  try {
    const raw = local ? local.getItem(key) : memory.get(key);
    return raw === null || raw === undefined ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function write(key, value) {
  const raw = JSON.stringify(value);
  const local = store();
  try {
    if (local) local.setItem(key, raw);
    else memory.set(key, raw);
  } catch {
    memory.set(key, raw);
  }
}

export const KEYS = {
  bestStreak: 'nighttrain.bestStreak',
  seenKinds: 'nighttrain.seenKinds',
  rounds: 'nighttrain.rounds',
  sound: 'nighttrain.sound',
};
