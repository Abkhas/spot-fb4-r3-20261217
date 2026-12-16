import { definePainting } from '../../core/registry.js';
import { fillRoundRect, fillCircle } from '../../geometry/index.js';

definePainting({
  id: 'people.vendor',
  family: 'people',
  paint(ctx, { w, h, mood }) {
    fillRoundRect(ctx, -w / 2, h / 4, w, h / 4, 1, mood.wood);
    fillRoundRect(ctx, -w / 2, h / 4, w, 2, 1, mood.gold);
    fillCircle(ctx, 0, -h / 8, w / 7, mood.cream);
    fillRoundRect(ctx, -w / 5, 0, (w * 2) / 5, h / 4, 2, mood.rose);
    fillRoundRect(ctx, -w / 3, h / 8, w / 8, 4, 1, mood.cream);
    fillRoundRect(ctx, w / 6, h / 8, w / 8, 4, 1, mood.cream);
  },
});
