import { definePainting } from '../../core/registry.js';
import { fillRoundRect, fillCircle } from '../../geometry/index.js';

definePainting({
  id: 'people.guard',
  family: 'people',
  paint(ctx, { w, h, mood }) {
    fillRoundRect(ctx, -w / 5, -h / 4, (w * 2) / 5, h / 2, 2, mood.rail);
    fillCircle(ctx, 0, -h / 3, w / 6, mood.cream);
    fillRoundRect(ctx, -w / 6, -h / 2 + 2, w / 3, 3, 1, mood.rail);
    fillRoundRect(ctx, w / 5, -h / 6, 2, h / 5, 1, mood.gold);
    fillCircle(ctx, w / 5 + 1, h / 6, 2.4, mood.lamp);
    fillRoundRect(ctx, -w / 6, h / 4, w / 6, h / 6, 1, mood.rail);
    fillRoundRect(ctx, w / 30, h / 4, w / 6, h / 6, 1, mood.rail);
  },
});
