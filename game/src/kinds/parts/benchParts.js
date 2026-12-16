// The bench's slats and frame, drawn around the origin. Bench kinds swap one
// slat, one brace or one shadow under it.

import { fillRoundRect, line } from '../../geometry/index.js';

export function benchSlats(ctx, w, h, colour = '#8a5a3c') {
  for (let i = 0; i < 3; i += 1) {
    fillRoundRect(ctx, -w / 2, -h / 3 + i * (h / 6), w, h / 9, 1, colour);
  }
}

export function benchBrace(ctx, w, h, colour = '#4a3428') {
  line(ctx, -w / 3, -h / 6, -w / 3, h / 3, colour, 2);
  line(ctx, w / 3, -h / 6, w / 3, h / 3, colour, 2);
}

export function benchShadow(ctx, w, h, depth = 3) {
  fillRoundRect(ctx, -w / 2 + 2, h / 3 + 1, w - 4, depth, 2, 'rgba(20, 14, 34, 0.3)');
}
