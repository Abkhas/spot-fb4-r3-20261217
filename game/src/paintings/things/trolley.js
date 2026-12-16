import { definePainting } from '../../core/registry.js';
import { fillRoundRect, fillCircle } from '../../geometry/index.js';

definePainting({
  id: 'things.trolley',
  family: 'things',
  paint(ctx, { w, h, mood }) {
    fillRoundRect(ctx, -w / 3, -h / 4, (w * 2) / 3, h / 3, 2, mood.wood);
    fillRoundRect(ctx, -w / 3, h / 8, (w * 2) / 3, 2, 1, mood.goldDeep);
    fillCircle(ctx, -w / 4, h / 2 - 3, 3, mood.rail);
    fillCircle(ctx, w / 4, h / 2 - 3, 3, mood.rail);
    fillRoundRect(ctx, -w / 6, -h / 2 + 2, w / 3, h / 5, 2, mood.steel);
    fillRoundRect(ctx, -w / 8, -h / 2, w / 5, 2, 1, mood.rail);
    fillRoundRect(ctx, -w / 3 + 2, -h / 8, 5, 4, 1, mood.cream);
    fillRoundRect(ctx, -w / 3 + 10, -h / 8, 5, 4, 1, mood.cream);
    fillRoundRect(ctx, -w / 3 + 18, -h / 8, 5, 4, 1, mood.cream);
  },
});
