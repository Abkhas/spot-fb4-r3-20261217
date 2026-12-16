// The carriage window, drawn around the origin: frame, glass, mullions, sill.
// Window kinds change a pane, a mullion, frost, a curtain tie or the tray.

import { fillRoundRect, strokeRoundRect, line } from '../../geometry/index.js';

export function windowFrame(ctx, w, h, glass = '#4a5a78', edge = '#8a6034') {
  fillRoundRect(ctx, -w / 2, -h / 2, w, h, 3, glass);
  strokeRoundRect(ctx, -w / 2, -h / 2, w, h, 3, edge, 2);
}

export function windowMullions(ctx, w, h, count = 2, colour = '#8a6034') {
  for (let i = 1; i <= count; i += 1) {
    const x = -w / 2 + (w * i) / (count + 1);
    line(ctx, x, -h / 2, x, h / 2, colour, 1.5);
  }
  line(ctx, -w / 2, 0, w / 2, 0, colour, 1.5);
}

export function windowSill(ctx, w, h, colour = '#6e4e34', depth = 3) {
  fillRoundRect(ctx, -w / 2 - 2, h / 2 - 1, w + 4, depth, 1, colour);
}
