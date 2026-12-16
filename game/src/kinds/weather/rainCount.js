import { defineDiff } from '../../core/registry.js';
import { line } from '../../geometry/index.js';

defineDiff({
  id: 'weather.rainCount',
  label: 'rain drops',
  family: 'weather',
  paint(ctx, { w, h, changed }) {
    const drops = changed ? 3 : 4;
    for (let i = 0; i < drops; i += 1) {
      const x = -w / 2 + ((i + 0.5) * w) / drops;
      line(ctx, x, -h / 3, x - 1, h / 3, '#9fd8ff', 0.9);
    }
  },
});
