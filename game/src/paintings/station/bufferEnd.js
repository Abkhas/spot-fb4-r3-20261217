import { definePainting } from '../../core/registry.js';
import { fillRoundRect, fillCircle } from '../../geometry/index.js';

definePainting({
  id: 'station.bufferEnd',
  family: 'station',
  paint(ctx, { w, h, mood }) {
    fillRoundRect(ctx, -w / 2, h / 4, w, h / 4, 1, mood.rail);
    fillRoundRect(ctx, -w / 3, h / 2 - 4, w / 3, 4, 1, mood.wood);
    fillRoundRect(ctx, 0, h / 2 - 4, w / 3, 4, 1, mood.wood);
    fillCircle(ctx, -w / 4, h / 4 + 3, 2.4, mood.rose);
    fillCircle(ctx, w / 4, h / 4 + 3, 2.4, mood.rose);
    fillRoundRect(ctx, -w / 2, h / 4 - 2, w, 2, 1, mood.gold);
  },
});
