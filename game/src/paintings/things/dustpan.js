import { definePainting } from '../../core/registry.js';
import { fillRoundRect, line, polygon } from '../../geometry/index.js';

definePainting({
  id: 'things.dustpan',
  family: 'things',
  paint(ctx, { w, h, mood }) {
    line(ctx, -w / 3, -h / 2, -w / 6, h / 4, mood.wood, 2);
    polygon(ctx, [[-w / 6 - 4, h / 4], [-w / 6 + 4, h / 4], [-w / 6 + 2, h / 2], [-w / 6 - 2, h / 2]], mood.gold);
    fillRoundRect(ctx, w / 8, h / 8, w / 3, h / 4, 2, mood.steel);
    fillRoundRect(ctx, w / 8, h / 8, w / 3, 3, 1, mood.rail);
  },
});
