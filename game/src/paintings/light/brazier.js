import { definePainting } from '../../core/registry.js';
import { fillRoundRect, polygon, fillCircle } from '../../geometry/index.js';

definePainting({
  id: 'light.brazier',
  family: 'light',
  paint(ctx, { w, h, mood }) {
    fillRoundRect(ctx, -1.5, 0, 3, h / 3, 1, mood.rail);
    polygon(ctx, [[-w / 3, 0], [w / 3, 0], [w / 4, h / 6], [-w / 4, h / 6]], mood.rail);
    fillCircle(ctx, -3, -1, 2, '#ff9a5a');
    fillCircle(ctx, 3, 0, 2.2, '#ffc46a');
    fillCircle(ctx, 0, -3, 1.8, '#ffe0a0');
    fillRoundRect(ctx, -w / 4, h / 3 - 3, w / 2, 3, 1, mood.goldDeep);
  },
});
