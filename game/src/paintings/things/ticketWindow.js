import { definePainting } from '../../core/registry.js';
import { fillRoundRect, line } from '../../geometry/index.js';

definePainting({
  id: 'things.ticketWindow',
  family: 'things',
  paint(ctx, { w, h, mood }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 2, mood.woodDeep);
    fillRoundRect(ctx, -w / 3, -h / 3, (w * 2) / 3, h / 2, 2, mood.ceiling);
    fillRoundRect(ctx, -w / 3, -h / 3, (w * 2) / 3, h / 2, 2, 'rgba(255, 255, 255, 0.06)');
    for (let x = -w / 3 + 3; x < w / 3; x += 4) line(ctx, x, -h / 3, x, h / 6, mood.steel, 0.8);
    fillRoundRect(ctx, -w / 3, h / 6, (w * 2) / 3, 3, 0, mood.goldDeep);
    fillRoundRect(ctx, -w / 4, h / 4, w / 2, 4, 1, mood.cream);
  },
});
