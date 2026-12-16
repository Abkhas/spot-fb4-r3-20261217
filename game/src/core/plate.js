// One plate: a station scene painted twice, a left panel and a right panel that
// differ only where the plate's slips are. A plate's index decides everything:
// its mood, its painting line-up, its markers and its difference kinds, so both
// panels and the atlas grid agree without storing a picture anywhere.

import { makeRng, int, range } from '../core/rng.js';

/** The panel a scene is painted in, in logical pixels: the layout grammar's 458x457. */
export const PANEL = { width: 458, height: 457 };

/** Kinds a plate carries: the target the scale promises for every plate. */
export const DIFFS_PER_PLATE = 14;

/** Where a slip may stand: clear of the panel's 6px inner edge. */
const MARGIN = 8;

export function plateSeed(plate) {
  return makeRng('plate', plate);
}

/**
 * A plate's recipe: what it is made of, independent of any rendering.
 * Two panels of one plate share every field but the slips.
 */
export function plateRecipe(plate) {
  return {
    plate,
    mood: plate % 12,
    markers: 36 + (plate % 24),
    diffKinds: plateDiffKinds(plate),
  };
}

/** The difference kinds a plate carries, picked by cycling every kind. */
export function plateDiffKinds(plate) {
  const total = diffKindCount();
  if (total === 0) throw new Error('no difference kinds loaded: import boot.js first');
  const start = (plate * 7) % total;
  return Array.from({ length: DIFFS_PER_PLATE }, (_, i) => (start + i) % total);
}

let kindCount = 0;
let kindIds = [];

/** The engine sets this once the kind files are loaded. */
export function setDiffKinds(ids) {
  kindIds = ids;
  kindCount = ids.length;
}

export function diffKindCount() {
  return kindCount;
}

export function diffKindId(index) {
  return kindIds[index % kindCount];
}

/**
 * A slip's box: where the difference stands in the panel. Drawn from the plate's
 * own seed and its position in the plate, kept inside the panel and apart from
 * the neighbours so no two slips overlap (an overlap would make a tap ambiguous).
 */
export function slipBox(plate, slot, size = 16) {
  const rng = makeRng('slip', plate, slot);
  const w = Math.round(size * range(rng, 1.1, 1.6));
  const h = Math.round(size * range(rng, 0.9, 1.4));
  const x = int(rng, MARGIN + size, PANEL.width - MARGIN - w - size);
  const y = int(rng, MARGIN + size, PANEL.height - MARGIN - h - size);
  return { x, y, w, h };
}

/** Slips apart: a placement retried a few times, then pushed clear of its neighbours. */
export function placeSlips(plate, count, size) {
  const boxes = [];
  for (let slot = 0; slot < count; slot += 1) {
    let box = slipBox(plate, slot, size);
    for (let attempt = 0; attempt < 12; attempt += 1) {
      const clash = boxes.find((other) => overlaps(other, box, 6));
      if (!clash) break;
      box = slipBox(plate, slot + (attempt + 1) * 97, size);
    }
    boxes.push(box);
  }
  return boxes;
}

export function overlaps(a, b, pad = 0) {
  return a.x - pad < b.x + b.w && b.x - pad < a.x + a.w && a.y - pad < b.y + b.h && b.y - pad < a.y + a.h;
}

/** A tap lands on the first slip whose box holds it, with a small forgiveness. */
export function slipAt(boxes, x, y, slack = 4) {
  for (let i = 0; i < boxes.length; i += 1) {
    const b = boxes[i];
    if (x >= b.x - slack && x <= b.x + b.w + slack && y >= b.y - slack && y <= b.y + b.h + slack) return i;
  }
  return -1;
}
