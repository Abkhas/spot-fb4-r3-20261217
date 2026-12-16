// What a plate is worth: its identity for the audit, and the labels its finds
// are logged under.

import { plateDiffKinds } from '../core/plate.js';
import { fingerprint } from '../core/fingerprint.js';
import { buildSlips } from './slips.js';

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
