// The run's numbers: a find is worth a base times a streak multiplier, the pot
// can be banked or carried, and a blind tap's expected value is computed from
// the real areas and penalties, so the negative EV the panel states is the one
// the game plays.

export const FIND_BASE = 100;
export const STREAK_BREAK_PENALTY = 5;
export const BLIND_TAP_PENALTY = 5;
export const UV_PENALTY = 10;
export const CARRY_BONUS = 1.5;

/** x1, x2 from a 2-find streak, x3 at 4, x4 at 6. */
export function streakMultiplier(streak) {
  if (streak >= 6) return 4;
  if (streak >= 4) return 3;
  if (streak >= 2) return 2;
  return 1;
}

export function findValue(streak) {
  return Math.round(FIND_BASE * streakMultiplier(streak));
}

/**
 * The blind tap's expected value in seconds: hit probability is the share of the
 * panel the differences cover, a hit is worth `findSeconds` saved, a miss costs
 * the blind-tap penalty. Negative whenever the chances are that thin.
 */
export function blindTapEv(hitArea, panelArea, findSeconds = 6) {
  const hit = Math.min(1, hitArea / panelArea);
  return hit * findSeconds - (1 - hit) * BLIND_TAP_PENALTY;
}

export function hitChance(hitArea, panelArea) {
  return Math.min(1, hitArea / panelArea);
}

/** What banking and carrying each promise right now, with the exact loss. */
export function bankCarryOffer(pot, streak) {
  const next = findValue(streak + 1);
  return {
    pot,
    bank: pot,
    carryWin: Math.round((pot + next) * CARRY_BONUS),
    carryLose: pot,
    nextFind: next,
  };
}
