// The hanging lamp, drawn around the origin: cord, shade, glass, glow. Lamp
// kinds change the shade, the cage, the bulb or the halo.

import { fillRoundRect, fillCircle, polygon } from '../../geometry/index.js';

export function lampCord(ctx, h, colour = '#3a3a44') {
  fillRoundRect(ctx, -1, -h / 2, 2, h / 3, 1, colour);
}

export function lampShade(ctx, w, colour = '#e8b04a') {
  polygon(ctx, [[-w / 4, 0], [w / 4, 0], [w / 6, -w / 6], [-w / 6, -w / 6]], colour);
}

export function lampGlass(ctx, colour = '#ffe6a8', r = 3) {
  fillCircle(ctx, 0, 4, r, colour);
}

export function lampGlow(ctx, colour = 'rgba(255, 220, 140, 0.35)', r = 9) {
  fillCircle(ctx, 0, 4, r, colour);
}
