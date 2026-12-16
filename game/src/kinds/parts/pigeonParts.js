// The pigeon's body, drawn around the origin. Kinds change one part of it (a
// wing, the beak, a foot) so the difference is one detail, not a whole bird.

import { fillRoundRect, fillCircle, ellipse } from '../../geometry/index.js';

export function pigeonBody(ctx, w, h, tone = '#9aa3b5') {
  fillRoundRect(ctx, -w / 2, h / 2 - 4, w, 3, 1, '#8a5a3c');
  ellipse(ctx, 0, 0, w / 4, h / 5, tone);
  fillCircle(ctx, w / 5, -h / 8, w / 9, tone);
  fillCircle(ctx, w / 5 + 2, -h / 8 - 1, 1, '#171126');
}

export function pigeonWing(ctx, w, h, spread = 1) {
  ellipse(ctx, -w / 12, 0, (w / 6) * spread, h / 9, '#b8c2cc');
}

export function pigeonBeak(ctx, w, h, colour = '#e8a44a') {
  fillRoundRect(ctx, w / 5 + 3, -h / 8, 4, 2, 1, colour);
}

export function pigeonFoot(ctx, w, h, step = 2) {
  fillRoundRect(ctx, -step, h / 4, 2, 3, 1, '#d06a5a');
  fillRoundRect(ctx, step, h / 4, 2, 3, 1, '#d06a5a');
}
