// Light: a cone, a halo, a moon, a star. Light paintings build from these so
// every lamp in the station casts the same warm kind of glow.

import { fillCircle, polygon, star } from '../../geometry/index.js';

export function lightCone(ctx, w, h, colour) {
  polygon(ctx, [[-w / 6, -h / 2], [w / 6, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], colour);
}

export function lightHalo(ctx, r, colour) {
  fillCircle(ctx, 0, 0, r, colour);
  fillCircle(ctx, 0, 0, r * 0.6, colour);
}

export function moonDisc(ctx, r, colour, shade) {
  fillCircle(ctx, 0, 0, r, colour);
  fillCircle(ctx, r / 3, -r / 4, r * 0.85, shade);
}

export function starField(ctx, w, h, count, colour, rng) {
  for (let i = 0; i < count; i += 1) {
    star(ctx, (rng() - 0.5) * w, (rng() - 0.5) * h, 1 + rng() * 1.6, 4, colour);
  }
}
