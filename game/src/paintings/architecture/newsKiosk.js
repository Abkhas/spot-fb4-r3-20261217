import { definePainting } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

definePainting({
  id: 'architecture.newsKiosk',
  family: 'architecture',
  paint(ctx, { w, h, mood }) {
    fillRoundRect(ctx, -w / 2, -h / 4, w, h * 0.7, 2, mood.wood);
    fillRoundRect(ctx, -w / 2, -h / 4, w, 3, 1, mood.goldDeep);
    fillRoundRect(ctx, -w / 3, -h / 8, (w * 2) / 3, h / 5, 1, mood.ceiling);
    fillRoundRect(ctx, -w / 2, h / 2 - 8, w, 4, 1, mood.woodDeep);
    fillRoundRect(ctx, -w / 2 - 3, -h / 3, w + 6, 5, 1, mood.rose);
    fillRoundRect(ctx, -w / 4, h / 8, w / 4, 3, 1, mood.paper);
    fillRoundRect(ctx, w / 12, h / 8, w / 5, 3, 1, mood.paper);
  },
});
