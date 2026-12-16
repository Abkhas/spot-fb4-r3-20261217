import { definePainting } from '../../core/registry.js';
import { fillRoundRect, fillCircle, line } from '../../geometry/index.js';

definePainting({
  id: 'architecture.turnstile',
  family: 'architecture',
  paint(ctx, { w, h, mood }) {
    fillRoundRect(ctx, -w / 3, h / 3, (w * 2) / 3, h / 4, 2, mood.rail);
    fillCircle(ctx, 0, h / 3, 3, mood.gold);
    line(ctx, 0, h / 3, -w / 3, 0, mood.steel, 1.6);
    line(ctx, 0, h / 3, w / 3, 0, mood.steel, 1.6);
    line(ctx, 0, h / 3, 0, -h / 4, mood.steel, 1.6);
    fillRoundRect(ctx, -w / 4, -h / 3, w / 2, h / 6, 1, mood.ceiling);
  },
});
