import { definePainting } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

definePainting({
  id: 'fittings.postbox',
  family: 'fittings',
  paint(ctx, { w, h, mood }) {
    fillRoundRect(ctx, -w / 3, -h / 3, (w * 2) / 3, h * 0.7, 3, mood.rose);
    fillRoundRect(ctx, -w / 4, -h / 6, w / 2, 3, 1, mood.rail);
    fillRoundRect(ctx, -w / 3, h / 3 - 3, (w * 2) / 3, 3, 1, mood.rose);
    fillRoundRect(ctx, w / 3 - 2, -h / 6, 3, h / 5, 1, mood.gold);
    fillRoundRect(ctx, -w / 5, h / 6, w / 2, 2, 1, mood.cream);
  },
});
