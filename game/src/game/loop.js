// The fixed-step clock: time advances in 1/60 s steps (several in a slow frame,
// none in a fast one), and the run's timers drain with it. A hidden tab's long
// stall is dropped, never replayed.

import { rivalTick } from './rival.js';

export const STEP = 1 / 60;
const MAX_FRAME = 0.25;

export function advance(run, dt) {
  let accumulator = dt;
  while (accumulator >= STEP) {
    run.clock.tick(STEP);
    if (run.uvActive > 0) run.uvActive = Math.max(0, run.uvActive - STEP);
    if (run.uvCooldown > 0) run.uvCooldown = Math.max(0, run.uvCooldown - STEP);
    if (!run.ended) rivalTick(run, STEP);
    accumulator -= STEP;
  }
  return accumulator;
}

export function clamped(elapsed) {
  return Math.min(elapsed, MAX_FRAME);
}
