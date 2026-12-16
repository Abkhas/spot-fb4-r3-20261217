import { definePainting } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

definePainting({
  id: 'things.milkChurn',
  family: 'things',
  paint(ctx, { w, h, mood }) {
    fillRoundRect(ctx, -w / 4, -h / 3, w / 2, h * 0.8, 3, mood.steel);
    fillRoundRect(ctx, -w / 5, -h / 2, (w * 2) / 5, h / 6, 2, mood.steel);
    fillRoundRect(ctx, -w / 3, h / 2 - 4, (w * 2) / 3, 4, 1, mood.wallDeep);
    fillRoundRect(ctx, -w / 4, 0, w / 2, 2, 1, mood.rail);
  },
});
