import { definePainting } from '../../core/registry.js';
import { fillRoundRect, line, ellipse } from '../../geometry/index.js';

definePainting({
  id: 'fittings.wallPlanter',
  family: 'fittings',
  paint(ctx, { w, h, mood, seed }) {
    fillRoundRect(ctx, -w / 3, -h / 6, (w * 2) / 3, h / 3, 2, mood.wood);
    fillRoundRect(ctx, -w / 3, -h / 6, (w * 2) / 3, 2, 1, mood.goldDeep);
    for (let i = 0; i < 5; i += 1) {
      const x = -w / 4 + i * (w / 8) + (seed % 3);
      line(ctx, x, -h / 6, x + (i % 2 ? 3 : -3), -h / 3 - (i % 3) * 3, mood.leaf, 1.2);
      ellipse(ctx, x + (i % 2 ? 4 : -4), -h / 3 - (i % 3) * 3, 2.4, 1.4, mood.leaf);
    }
  },
});
