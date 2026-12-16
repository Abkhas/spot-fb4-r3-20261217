// The difference engine. Each plate carries DIFFS_PER_PLATE slips; each slip is
// one named kind drawn at a spot. Both panels paint the same scene, then the
// right panel paints every slip again with its "changed" form, so a difference is
// exactly the pixels a kind draws and nothing else: the two panels are identical
// everywhere a slip is not.

import { makeRng } from '../core/rng.js';
import { PANEL, DIFFS_PER_PLATE, plateDiffKinds, placeSlips, slipAt } from '../core/plate.js';
import { allDiffs } from '../core/registry.js';
import { fingerprint } from '../core/fingerprint.js';

/**
 * A plate's slips, each a kind at a box, in drawing order. The boxes are placed
 * apart first, then each gets the kind its plate cycles to.
 */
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
      // A few slips are mirrored, so the same kind reads differently plate to plate.
      flip: rng() < 0.3,
      tone: Math.floor(rng() * 3),
    };
  });
}

/** Paint one slip: the left panel's form, or the right panel's changed one. */
export function paintSlip(ctx, slip, changed) {
  const { box, kind } = slip;
  ctx.save();
  ctx.translate(box.x + box.w / 2, box.y + box.h / 2);
  if (slip.flip) ctx.scale(-1, 1);
  kind.paint(ctx, {
    w: box.w,
    h: box.h,
    changed,
    flip: slip.flip,
    tone: slip.tone,
    seed: slip.slot * 31 + box.x + box.y,
  });
  ctx.restore();
}

/** The area a slip covers: what a blind tap's chance is measured against. */
export function slipArea(slips) {
  return slips.reduce((sum, slip) => sum + slip.box.w * slip.box.h, 0);
}

export function panelArea() {
  return PANEL.width * PANEL.height;
}

/**
 * Paint a whole panel of a plate: the scene, then (right panel only) every slip's
 * changed form. `scene` paints the station; `slips` is buildSlips(plate).
 */
export function paintPanel(ctx, scene, slips, side) {
  ctx.save();
  scene(ctx);
  if (side === 'right') {
    for (const slip of slips) paintSlip(ctx, slip, true);
  }
  ctx.restore();
}

/** The kind under a tap in the right panel, or -1. */
export function slipUnder(slips, x, y) {
  return slipAt(slips.map((slip) => slip.box), x, y);
}

/** What a slip's log line names, e.g. "signal lamps". */
export function slipLabel(slip) {
  return slip.kind.label;
}

/** A plate's identity, for the uniqueness audit: its recipe alone. */
export function plateFingerprint(plate) {
  return fingerprint({
    plate,
    kinds: plateDiffKinds(plate),
    boxes: buildSlips(plate).map((slip) => [slip.box.x, slip.box.y, slip.box.w, slip.box.h, slip.kind.id]),
  });
}
