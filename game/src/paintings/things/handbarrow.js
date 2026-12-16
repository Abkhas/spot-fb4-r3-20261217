import { definePainting } from '../../core/registry.js';
import { fillRoundRect, fillCircle } from '../../geometry/index.js';

definePainting({
  id: 'things.handbarrow',
  family: 'things',
  paint(ctx, { w, h, mood }) {
    fillRoundRect(ctx, -w / 3, h / 6, (w * 2) / 3, 4, 1, mood.wood);
    fillRoundRect(ctx, -w / 3, h / 6, 3, h / 3, 1, mood.woodDeep);
    fillCircle(ctx, -w / 3, h / 2, 4, mood.rail);
    fillRoundRect(ctx, w / 4, h / 8, w / 5, 3, 1, mood.wood);
    fillRoundRect(ctx, -w / 5, h / 6 - 10, w / 3, 10, 1, mood.wood);
    fillRoundRect(ctx, -w / 6, h / 6 - 18, w / 4, 8, 1, mood.goldDeep);
  },
});
