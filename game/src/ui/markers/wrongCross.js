// A wrong tap's mark: a red x, no ring. It fades after a moment so the panel
// returns to the hunt, but it is loud enough to regret.

import { line } from '../../geometry/index.js';

export function wrongCross(ctx, x, y, size = 9, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  line(ctx, x - size, y - size, x + size, y + size, '#e8505a', 3);
  line(ctx, x + size, y - size, x - size, y + size, '#e8505a', 3);
  ctx.restore();
}
