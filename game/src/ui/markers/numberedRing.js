// A found difference's mark: a gold ring around the slip, with a small badge
// holding the find's number at the ring's upper right. Mirrored on both panels.

import { ring, fillCircle } from '../../geometry/index.js';

export function numberedRing(ctx, x, y, radius, number, colour = '#f2c14e') {
  ring(ctx, x, y, radius, colour, 4);
  const bx = x + radius * 0.7;
  const by = y - radius * 0.7;
  fillCircle(ctx, bx, by, 9, '#231a2e');
  ring(ctx, bx, by, 9, colour, 2);
  ctx.fillStyle = colour;
  ctx.font = 'bold 11px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(number), bx, by + 0.5);
}
