// The rules front door: the run's numbers and what each decision is worth.
export { FIND_BASE, STREAK_BREAK_PENALTY, BLIND_TAP_PENALTY, UV_PENALTY, CARRY_BONUS } from './rewards.js';
export { streakMultiplier, findValue } from './streaks.js';
export { hitChance, blindTapEv } from './chances.js';
export { bankCarryOffer } from './bankcarry.js';
