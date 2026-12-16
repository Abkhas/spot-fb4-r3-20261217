import { defineDiff } from '../../core/registry.js';
import { polygon } from '../../geometry/index.js';

defineDiff({
  id: 'weather.icicleCount',
  label: 'icicles',
  family: 'weather',
  paint(ctx, { w, h, changed }) {
    const n = changed ? 2 : 3;
    for (let i = 0; i < n; i += 1) {
      const x = -w / 3 + (i * w) / Math.max(1, n - 1) * 0.66;
      polygon(ctx, [[x - 1.4, -h / 2], [x + 1.4, -h / 2], [x, h / 4]], 'rgba(200, 230, 255, 0.7)');
    }
  },
});
