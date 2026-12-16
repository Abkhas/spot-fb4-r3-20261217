// Fittings: a hanging chain, a case frame, a stand. Fittings paintings build
// from these so the wall furniture hangs the same in every plate.

import { fillRoundRect, strokeRoundRect, line } from '../../geometry/index.js';

export function hangingChain(ctx, h, colour) {
  for (let y = -h / 2; y < 0; y += 3) {
    line(ctx, 0, y, 0, y + 2, colour, 1.5);
  }
}

export function caseFrame(ctx, w, h, edge, glass) {
  fillRoundRect(ctx, -w / 2, -h / 2, w, h, 2, glass);
  strokeRoundRect(ctx, -w / 2, -h / 2, w, h, 2, edge, 2);
}

export function standFoot(ctx, w, h, colour) {
  fillRoundRect(ctx, -w / 2, h / 2 - 3, w, 3, 1, colour);
  fillRoundRect(ctx, -1.5, 0, 3, h / 2, 1, colour);
}
