// Architecture: a door arch, a gate frame, a rail pair. Architecture paintings
// build from these so the carriage's structure reads the same everywhere.

import { fillRoundRect, strokeRoundRect, line, fillCircle } from '../../geometry/index.js';

export function doorArch(ctx, w, h, frame, glass) {
  fillRoundRect(ctx, -w / 2, -h / 3, w, h, 4, glass);
  strokeRoundRect(ctx, -w / 2, -h / 3, w, h, 4, frame, 2);
  fillCircle(ctx, 0, -h / 3 + 2, w / 2, frame);
}

export function gateFrame(ctx, w, h, colour) {
  strokeRoundRect(ctx, -w / 2, -h / 3, w, h, 2, colour, 2);
  line(ctx, 0, -h / 3, 0, h / 2 - h / 3, colour, 1.5);
}

export function railPair(ctx, w, h, colour) {
  line(ctx, -w / 2, h / 2 - 2, w / 2, h / 2 - 2, colour, 2);
  line(ctx, -w / 2, h / 2 - 6, w / 2, h / 2 - 6, colour, 1);
}
