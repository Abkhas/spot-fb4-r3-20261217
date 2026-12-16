import { definePainting } from '../../core/registry.js';
import { fillRoundRect, line } from '../../geometry/index.js';

definePainting({
  id: 'fittings.ticketGrille',
  family: 'fittings',
  paint(ctx, { w, h, mood }) {
    fillRoundRect(ctx, -w / 2, -h / 3, w, h * 0.66, 3, mood.ceiling);
    for (let x = -w / 2 + 4; x < w / 2 - 2; x += 5) line(ctx, x, -h / 3 + 3, x, h / 3 - 3, mood.goldDeep, 1);
    fillRoundRect(ctx, -w / 2, h / 3 - 2, w, 3, 1, mood.gold);
  },
});
