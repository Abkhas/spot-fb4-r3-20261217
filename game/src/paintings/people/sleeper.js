import { definePainting } from '../../core/registry.js';
import { fillRoundRect, fillCircle } from '../../geometry/index.js';

definePainting({
  id: 'people.sleeper',
  family: 'people',
  paint(ctx, { w, h, mood }) {
    fillRoundRect(ctx, -w / 2, h / 4, w, 3, 1, mood.wood);
    fillRoundRect(ctx, -w / 3, h / 4 - h / 5, w / 2, h / 4, 3, mood.wall);
    fillCircle(ctx, w / 4, h / 4 - h / 8, w / 9, mood.cream);
    fillRoundRect(ctx, w / 4 - 4, h / 4 - h / 5, w / 3, 2, 1, mood.rail);
  },
});
