import { defineDiff } from '../../core/registry.js';
import { line } from '../../geometry/index.js';

defineDiff({
  id: 'weather.sleetSlant',
  label: 'sleet slants',
  family: 'weather',
  paint(ctx, { w, h, changed }) {
    for (let i = 0; i < 4; i += 1) {
      const x = -w / 3 + i * (w / 6);
      line(ctx, x, -h / 3, changed ? x - 2 : x + 2, h / 3, '#cfe3ff', 0.8);
    }
  },
});
