import { definePainting } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

definePainting({
  id: 'things.luggagePile',
  family: 'things',
  paint(ctx, { w, h, mood, seed }) {
    const n = 3 + (seed % 2);
    for (let i = 0; i < n; i += 1) {
      const ww = w - (i % 2 ? 10 : 2);
      fillRoundRect(ctx, -ww / 2, h / 2 - 6 - i * (h / 5), ww, h / 6, 2, [mood.wood, mood.rose, mood.teal, mood.wall][i % 4]);
      fillRoundRect(ctx, -ww / 2 + 1, h / 2 - 6 - i * (h / 5) + 1, 3, h / 6 - 2, 1, mood.goldDeep);
    }
  },
});
