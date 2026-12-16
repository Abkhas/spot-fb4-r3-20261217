import { definePainting } from '../../core/registry.js';
import { fillRoundRect, polygon, ellipse } from '../../geometry/index.js';

definePainting({
  id: 'light.wallSconce',
  family: 'light',
  paint(ctx, { w, h, mood }) {
    fillRoundRect(ctx, -3, 0, 6, h / 4, 1, mood.goldDeep);
    ellipse(ctx, 0, 0, w / 4, h / 6, mood.gold);
    polygon(ctx, [[0, -h / 4], [3, -h / 12], [0, 0], [-3, -h / 12]], mood.lampSoft);
    polygon(ctx, [[0, -h / 5], [1.4, -h / 12], [0, -h / 20], [-1.4, -h / 12]], mood.lamp);
  },
});
