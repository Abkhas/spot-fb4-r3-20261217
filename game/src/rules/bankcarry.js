// The BANK / CARRY offer: what each choice promises right now, with the exact
// stake. BANK keeps the pot. CARRY risks it: the next find pays 1.5x on the pot
// and the find together, and a lost streak loses the pot.

import { findValue } from './streaks.js';
import { CARRY_BONUS } from './rewards.js';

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
