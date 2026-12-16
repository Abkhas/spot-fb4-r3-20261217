import { definePainting } from '../../core/registry.js';
import { fillRoundRect, fillCircle, line } from '../../geometry/index.js';

definePainting({
  id: 'people.dogWalker',
  family: 'people',
  paint(ctx, { w, h, mood }) {
    fillRoundRect(ctx, -w / 3, -h / 6, w / 4, h / 2, 2, mood.wall);
    fillCircle(ctx, -w / 4, -h / 3, w / 9, mood.cream);
    line(ctx, -w / 12, h / 4, 0, h / 3, mood.cream, 0.8);
    fillRoundRect(ctx, 0, h / 4, w / 5, h / 8, 2, mood.wood);
    fillCircle(ctx, w / 5, h / 4 + 1, 3, mood.wood);
    fillRoundRect(ctx, w / 12, h / 3 + 1, 2, h / 8, 1, mood.woodDeep);
    fillRoundRect(ctx, w / 5, h / 3 + 1, 2, h / 8, 1, mood.woodDeep);
  },
});
