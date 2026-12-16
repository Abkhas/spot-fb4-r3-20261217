import { definePainting } from '../../core/registry.js';
import { fillRoundRect, polygon } from '../../geometry/index.js';

definePainting({
  id: 'station.beam',
  family: 'station',
  paint(ctx, { w, h, mood, seed }) {
    fillRoundRect(ctx, -w / 2, -h / 3, w, h / 2, 1, mood.beam);
    const n = 2 + (seed % 3);
    for (let i = 0; i < n; i += 1) {
      const x = -w / 2 + (i + 0.5) * (w / n);
      polygon(ctx, [[x - 4, h / 6], [x + 4, h / 6], [x, h / 6 + 5]], mood.goldDeep);
    }
  },
});
