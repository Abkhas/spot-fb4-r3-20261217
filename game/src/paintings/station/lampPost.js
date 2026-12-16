import { definePainting } from '../../core/registry.js';
import { fillRoundRect, fillCircle } from '../../geometry/index.js';

definePainting({
  id: 'station.lampPost',
  family: 'station',
  paint(ctx, { w, h, mood }) {
    fillRoundRect(ctx, -1.5, -h / 2, 3, h, 1, mood.rail);
    fillCircle(ctx, 0, -h / 2 + 4, Math.min(w, h) / 3, 'rgba(255, 240, 200, 0.16)');
    fillCircle(ctx, 0, -h / 2 + 4, Math.min(w, h) / 5, mood.lampSoft);
    fillCircle(ctx, 0, -h / 2 + 4, Math.min(w, h) / 8, mood.lamp);
    fillRoundRect(ctx, -w / 4, h / 2 - 4, w / 2, 4, 1, mood.rail);
  },
});
