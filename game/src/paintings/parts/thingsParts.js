// Things: a shelf line, a cloth, a shadow. Things paintings build from these so
// luggage, benches and cats sit on the same floor with the same soft shadow.

import { fillRoundRect } from '../../geometry/index.js';

export function shelfLine(ctx, w, h, colour) {
  fillRoundRect(ctx, -w / 2, h / 3, w, 3, 1, colour);
}

export function clothDrape(ctx, w, h, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(-w / 3, -h / 6);
  ctx.quadraticCurveTo(0, h / 3, w / 3, -h / 6);
  ctx.quadraticCurveTo(0, h / 6, -w / 3, -h / 6);
  ctx.fill();
}

export function floorShadow(ctx, w, h, depth = 3) {
  fillRoundRect(ctx, -w / 3, h / 3, (w * 2) / 3, depth, 2, 'rgba(18, 12, 30, 0.3)');
}
