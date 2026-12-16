import { definePainting } from '../../core/registry.js';
import { fillRoundRect, line } from '../../geometry/index.js';

definePainting({
  id: 'architecture.litterBin',
  family: 'architecture',
  paint(ctx, { w, h, mood }) {
    fillRoundRect(ctx, -w / 4, -h / 3, w / 2, h * 0.7, 2, mood.wood);
    for (let x = -w / 4 + 2; x < w / 4; x += 4) line(ctx, x, -h / 3, x, h / 3, mood.woodDeep, 0.8);
    fillRoundRect(ctx, -w / 3, -h / 3, (w * 2) / 3, 3, 1, mood.goldDeep);
    fillRoundRect(ctx, -w / 4, h / 3, w / 2, 3, 1, mood.woodDeep);
  },
});
