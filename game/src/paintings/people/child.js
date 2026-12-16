import { definePainting } from '../../core/registry.js';
import { fillRoundRect, fillCircle, line } from '../../geometry/index.js';

definePainting({
  id: 'people.child',
  family: 'people',
  paint(ctx, { w, h, mood, seed }) {
    fillRoundRect(ctx, -w / 8, 0, w / 4, h / 3, 2, mood.teal);
    fillCircle(ctx, 0, -h / 8, w / 8, mood.cream);
    line(ctx, w / 8, 0, w / 4, -h / 3, mood.cream, 0.8);
    fillCircle(ctx, w / 4, -h / 3 - 2, 3.4, [mood.rose, mood.gold, mood.teal][seed % 3]);
    fillRoundRect(ctx, -w / 10, h / 3, w / 12, h / 6, 1, mood.rail);
    fillRoundRect(ctx, w / 30, h / 3, w / 12, h / 6, 1, mood.rail);
  },
});
