// The run: three internal rounds, each its own plate and its own named clock.
// A find fills the pot and grows the streak; a wrong tap or a UV reveal costs
// seconds; the rival finds on its own timer and its finds are struck from your
// log. BANK keeps the pot; CARRY risks it for the next find's 1.5x bonus.

import { createClock } from '../core/clock.js';
import { streakMultiplier, findValue, BLIND_TAP_PENALTY, UV_PENALTY } from '../rules/index.js';
import { KEYS, read, write } from '../core/storage.js';
import { SCALE } from '../core/scale.js';
import { slipsFor } from './slips.js';
import { addLog } from './log.js';
import { rivalTick } from './rival.js';

export const ROUNDS = 3;
export { rivalTick };

const RIVAL_NAMES = ['MRS. HALDANE', 'MR. OLLIVANT', 'THE INSPECTOR'];
const CLOCK_NAMES = ['NIGHT SERVICE', 'LAST CONNECTION', 'THE 11:47', 'FINAL WHISTLE'];

export function createRun() {
  const run = {
    round: 0,
    plate: 0,
    pot: 0,
    streak: 0,
    bestStreak: read(KEYS.bestStreak, 0),
    total: 0,
    found: [],
    rivalFinds: 0,
    rivalName: RIVAL_NAMES[0],
    rivalDetail: '',
    rivalTimer: 7,
    clock: createClock(CLOCK_NAMES[0], 90),
    uvActive: 0,
    uvCooldown: 0,
    loupeOn: false,
    loupe: null,
    hint: null,
    hintActive: false,
    hintStock: 3,
    stolen: [],
    wrongTap: null,
    log: [],
    ended: false,
    banked: 0,
  };
  startRound(run, 0);
  return run;
}

export function startRound(run, round) {
  run.round = round;
  const spread = Math.floor(SCALE.plates / ROUNDS);
  const drift = Math.floor(Date.now() / 60000) % spread;
  run.plate = ((spread * round + drift) % SCALE.plates + SCALE.plates) % SCALE.plates;
  run.found = [];
  run.rivalFinds = 0;
  run.rivalTimer = 7;
  run.pot = 0;
  run.streak = 0;
  run.uvActive = 0;
  run.uvCooldown = 0;
  run.loupeOn = false;
  run.loupe = null;
  run.hint = null;
  run.hintActive = false;
  run.stolen = [];
  run.wrongTap = null;
  run.ended = false;
  run.rivalName = RIVAL_NAMES[round % RIVAL_NAMES.length];
  run.rivalDetail = `${run.rivalName.toLowerCase()} is hunting too`;
  run.clock.reset(CLOCK_NAMES[round % CLOCK_NAMES.length], 90 + round * 15);
  addLog(run, `round ${round + 1}: plate ${String(run.plate + 1).padStart(4, '0')} of ${SCALE.plates}`);
}

export function diffCount(run) {
  return slipsFor(run.plate).length;
}

export function streakNow(run) {
  return streakMultiplier(run.streak);
}

export function tap(run, x, y) {
  if (run.ended) return 'ended';
  const slips = slipsFor(run.plate);
  let hit = -1;
  for (let i = 0; i < slips.length; i += 1) {
    const b = slips[i].box;
    if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) hit = i;
  }
  if (hit === -1) {
    run.streak = 0;
    run.wrongTap = { x, y };
    run.clock.penalty(BLIND_TAP_PENALTY);
    addLog(run, `blind tap  -${BLIND_TAP_PENALTY}s  streak lost`, { colour: '#e8798a' });
    return 'miss';
  }
  if (run.found.some((f) => f.slot === hit)) return 'again';
  const value = findValue(run.streak);
  run.streak += 1;
  run.wrongTap = null;
  if (run.hint === hit) {
    run.hint = null;
    run.hintActive = false;
  }
  run.pot += value;
  run.found.push({ slot: hit, number: run.found.length + 1 });
  addLog(run, `${String(run.found.length).padStart(2, '0')}. ${slips[hit].kind.label}  +${value}`, { mono: true });
  if (run.streak > run.bestStreak) {
    run.bestStreak = run.streak;
    write(KEYS.bestStreak, run.bestStreak);
  }
  if (run.found.length === slips.length) {
    run.ended = true;
    run.clock.stop();
    addLog(run, 'all found: bank it', { colour: '#f2c14e' });
    return 'complete';
  }
  return 'found';
}

export function useUv(run) {
  if (run.uvCooldown > 0 || run.ended) return false;
  run.uvActive = 4;
  run.uvCooldown = 8;
  run.clock.penalty(UV_PENALTY);
  addLog(run, `UV lamp  -${UV_PENALTY}s`, { colour: '#a78bfa' });
  return true;
}

export function useHint(run) {
  if (run.hintStock <= 0 || run.ended) return false;
  const found = new Set(run.found.map((f) => f.slot));
  const stolen = new Set(run.stolen);
  const free = slipsFor(run.plate).filter((s) => !found.has(s.slot) && !stolen.has(s.slot));
  if (!free.length) return false;
  run.hintStock -= 1;
  run.hint = free[0].slot;
  run.hintActive = true;
  run.clock.penalty(10);
  addLog(run, 'hint  -10s', { colour: '#a78bfa' });
  return true;
}

export function toggleLoupe(run) {
  run.loupeOn = !run.loupeOn;
  if (!run.loupeOn) run.loupe = null;
}

export function bank(run) {
  run.banked += run.pot;
  run.total += run.pot;
  addLog(run, `banked ${run.pot}`, { colour: '#4fb3a6' });
  run.ended = true;
  run.clock.stop();
}

export function carry(run) {
  addLog(run, `carrying ${run.pot} for 1.5x`, { colour: '#e8798a' });
  run.streak += 1;
  run.ended = true;
  run.clock.stop();
}
