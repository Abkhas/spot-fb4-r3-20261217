// A plate's slips: DIFFS_PER_PLATE boxes placed apart, each given the kind its
// plate cycles to, plus the per-slip flourishes (mirror, tone) that make the
// same kind read differently from plate to plate.

import { makeRng } from '../core/rng.js';
import { PANEL, DIFFS_PER_PLATE, plateDiffKinds, placeSlips, slipAt } from '../core/plate.js';
import { allDiffs } from '../core/registry.js';

export function buildSlips(plate) {
  const boxes = placeSlips(plate, DIFFS_PER_PLATE, 16);
  const kinds = allDiffs();
  const ids = plateDiffKinds(plate);
  return boxes.map((box, slot) => {
    const kind = kinds[ids[slot] % kinds.length];
    const rng = makeRng('slip-draw', plate, slot);
    return {
      slot,
      kind,
      box,
      flip: rng() < 0.3,
      tone: Math.floor(rng() * 3),
    };
  });
}

/** The area a plate's slips cover: what a blind tap's chance is measured against. */
export function slipArea(slips) {
  return slips.reduce((sum, slip) => sum + slip.box.w * slip.box.h, 0);
}

export function panelArea() {
  return PANEL.width * PANEL.height;
}

/** The slip under a tap in a panel's own coordinates, or -1. */
export function slipUnder(slips, x, y, slack = 0) {
  return slipAt(slips.map((slip) => slip.box), x, y, slack);
}
