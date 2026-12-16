import { definePainting } from '../../core/registry.js';
import { fillRoundRect, polygon, line } from '../../geometry/index.js';

definePainting({
  id: 'station.footbridge',
  family: 'station',
  paint(ctx, { w, h, mood }) {
    fillRoundRect(ctx, -w / 2, -h / 3, w, h / 3, 1, mood.beam);
    polygon(ctx, [[-w / 2, h / 6], [w / 2, h / 6], [w / 2 - 10, h / 3], [-w / 2 + 10, h / 3]], mood.rail);
    for (let x = -w / 2 + 4; x < w / 2; x += 6) line(ctx, x, -h / 3, x, h / 6, mood.rail, 1);
    fillRoundRect(ctx, -w / 2, -h / 3, w, 2, 1, mood.gold);
  },
});
