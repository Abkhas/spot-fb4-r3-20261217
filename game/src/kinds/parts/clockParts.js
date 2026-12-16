// The station clock face, drawn around the origin: case, ring, hands. Clock
// kinds change a hand, a numeral, a tick, the pendulum or the bell.

import { fillCircle, ring, line } from '../../geometry/index.js';

export function clockCase(ctx, r, face = '#f6ecd8', edge = '#8a6034') {
  fillCircle(ctx, 0, 0, r, face);
  ring(ctx, 0, 0, r, edge, 2);
}

export function clockTicks(ctx, r, colour = '#3a2a1c', count = 12) {
  for (let i = 0; i < count; i += 1) {
    const a = (Math.PI * 2 * i) / count;
    line(ctx, Math.cos(a) * (r - 2), Math.sin(a) * (r - 2), Math.cos(a) * (r - 4), Math.sin(a) * (r - 4), colour, 1);
  }
}

export function clockHands(ctx, r, minute, hour) {
  line(ctx, 0, 0, 0, -r * hour, '#231a2e', 2);
  line(ctx, 0, 0, minute * r * 0.8, -r * 0.5, '#231a2e', 1.5);
  fillCircle(ctx, 0, 0, 1.5, '#c04a4a');
}
