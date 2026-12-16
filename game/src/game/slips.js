// One plate's slips, built once and reused by every screen that shows it: the
// hunt, the log, the rival and the panel painter all read the same list.

import { buildSlips } from '../engine/index.js';

const cache = new Map();

export function slipsFor(plate) {
  if (!cache.has(plate)) cache.set(plate, buildSlips(plate));
  return cache.get(plate);
}
