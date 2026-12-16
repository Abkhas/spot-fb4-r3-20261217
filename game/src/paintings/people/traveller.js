import { definePainting } from '../../core/registry.js';
import { fillRoundRect, fillCircle } from '../../geometry/index.js';

definePainting({
  id: 'people.traveller',
  family: 'people',
  paint(ctx, { w, h, mood, seed }) {
    const coat = [mood.wall, mood.rose, mood.teal, mood.wood][seed % 4];
    fillRoundRect(ctx, -w / 6, -h / 4, w / 3, h / 2, 3, coat);
    fillCircle(ctx, 0, -h / 3, w / 6, mood.cream);
    fillRoundRect(ctx, -w / 5, -h / 2 + 2, (w * 2) / 5, 2, 1, mood.rail);
    fillRoundRect(ctx, -w / 6, h / 4, w / 8, h / 6, 1, mood.rail);
    fillRoundRect(ctx, w / 24, h / 4, w / 8, h / 6, 1, mood.rail);
  },
});
