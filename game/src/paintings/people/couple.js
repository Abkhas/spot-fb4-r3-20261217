import { definePainting } from '../../core/registry.js';
import { fillRoundRect, fillCircle } from '../../geometry/index.js';

definePainting({
  id: 'people.couple',
  family: 'people',
  paint(ctx, { w, h, mood }) {
    fillRoundRect(ctx, -w / 3, -h / 6, w / 4, h / 2, 2, mood.rose);
    fillCircle(ctx, -w / 4, -h / 3, w / 9, mood.cream);
    fillRoundRect(ctx, 0, -h / 4, w / 4, h / 2 + 4, 2, mood.wall);
    fillCircle(ctx, w / 7, -h / 3, w / 9, mood.cream);
    fillRoundRect(ctx, -w / 4, h / 2 - 2, w / 2, 2, 1, mood.shadow);
  },
});
