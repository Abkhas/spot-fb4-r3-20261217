// A stolen difference's mark: a dashed white ring with a red x inside, drawn
// where the rival took it. It stays for the rest of the plate, a small grudge.

import { line } from '../../geometry/index.js';

export function stolenRing(ctx, x, y, radius) {
  ctx.save();
  ctx.setLineDash([4, 4]);
  ctx.strokeStyle = '#f2f2ee';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
  const s = radius * 0.35;
  line(ctx, x - s, y - s, x + s, y + s, '#e8505a', 2.5);
  line(ctx, x + s, y - s, x - s, y + s, '#e8505a', 2.5);
}
