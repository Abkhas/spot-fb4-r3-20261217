// The blind tap's odds, from the real areas: a hit's chance is the share of the
// panel the differences cover, and its expected value is that chance times the
// seconds a find saves, minus the penalty for missing. Negative when thin.

import { BLIND_TAP_PENALTY } from './rewards.js';

export function hitChance(hitArea, panelArea) {
  return Math.min(1, hitArea / panelArea);
}

export function blindTapEv(hitArea, panelArea, findSeconds = 6) {
  const hit = hitChance(hitArea, panelArea);
  return hit * findSeconds - (1 - hit) * BLIND_TAP_PENALTY;
}
