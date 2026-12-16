// Streaks: every find grows the streak, and the multiplier steps at fixed
// lengths: x1, x2 from a 2-find streak, x3 at 4, x4 at 6.

import { FIND_BASE } from './rewards.js';

export function streakMultiplier(streak) {
  if (streak >= 6) return 4;
  if (streak >= 4) return 3;
  if (streak >= 2) return 2;
  return 1;
}

export function findValue(streak) {
  return Math.round(FIND_BASE * streakMultiplier(streak));
}
