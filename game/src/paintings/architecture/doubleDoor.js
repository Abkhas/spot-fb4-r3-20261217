import { definePainting } from '../../core/registry.js';
import { fillRoundRect, fillCircle } from '../../geometry/index.js';

definePainting({
  id: 'architecture.doubleDoor',
  family: 'architecture',
  paint(ctx, { w, h, mood }) {
    fillRoundRect(ctx, -w / 3, -h / 2, (w * 2) / 3, h, 2, mood.woodDeep);
    fillRoundRect(ctx, -w / 3 + 2, -h / 2 + 2, w / 3 - 3, h - 4, 1, mood.wood);
    fillRoundRect(ctx, 1, -h / 2 + 2, w / 3 - 3, h - 4, 1, mood.wood);
    fillRoundRect(ctx, -w / 3 + 4, -h / 2 + 6, w / 3 - 7, h / 3, 1, mood.ceiling);
    fillRoundRect(ctx, 2, -h / 2 + 6, w / 3 - 7, h / 3, 1, mood.ceiling);
    fillCircle(ctx, -2, 0, 1.4, mood.gold);
    fillCircle(ctx, 2, 0, 1.4, mood.gold);
  },
});
