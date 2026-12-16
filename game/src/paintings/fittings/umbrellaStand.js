import { definePainting } from '../../core/registry.js';
import { fillRoundRect, line } from '../../geometry/index.js';

definePainting({
  id: 'fittings.umbrellaStand',
  family: 'fittings',
  paint(ctx, { w, h, mood }) {
    fillRoundRect(ctx, -w / 4, h / 6, w / 2, h / 3, 2, mood.wood);
    fillRoundRect(ctx, -w / 4, h / 6, w / 2, 2, 1, mood.goldDeep);
    const colours = [mood.rose, mood.teal, mood.gold];
    for (let i = 0; i < 3; i += 1) {
      const x = -w / 6 + i * (w / 6);
      line(ctx, x, h / 6, x + (i - 1) * 2, -h / 3, mood.rail, 1.4);
      fillRoundRect(ctx, x + (i - 1) * 2 - 1.5, -h / 2, 3, h / 6, 1, colours[i]);
    }
  },
});
