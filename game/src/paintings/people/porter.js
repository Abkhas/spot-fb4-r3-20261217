import { definePainting } from '../../core/registry.js';
import { fillRoundRect, fillCircle } from '../../geometry/index.js';

definePainting({
  id: 'people.porter',
  family: 'people',
  paint(ctx, { w, h, mood }) {
    fillRoundRect(ctx, -w / 4, -h / 6, w / 3, h / 2, 2, mood.wood);
    fillCircle(ctx, -w / 8, -h / 4, w / 7, mood.cream);
    fillRoundRect(ctx, -w / 4, -h / 3, w / 4, 2, 1, mood.rail);
    fillRoundRect(ctx, -w / 4, h / 3, w / 2, 3, 1, mood.rail);
    fillCircle(ctx, w / 8, h / 3 + 1, 2, mood.rail);
    fillCircle(ctx, w / 3, h / 3 + 1, 2, mood.rail);
    fillRoundRect(ctx, w / 12, h / 6, w / 6, h / 6, 1, mood.rose);
  },
});
