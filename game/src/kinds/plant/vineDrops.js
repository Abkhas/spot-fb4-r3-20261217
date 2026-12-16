import { defineDiff } from '../../core/registry.js';
import { line, fillCircle } from '../../geometry/index.js';

defineDiff({
  id: 'plant.vine',
  label: 'vine drops',
  family: 'plant',
  paint(ctx, { w, h, changed }) {
    line(ctx, 0, -h / 2, 0, h / 2, '#4f7a3a', 1.2);
    const drops = changed ? 3 : 4;
    for (let i = 0; i < drops; i += 1) {
      fillCircle(ctx, i % 2 === 0 ? -2 : 2, -h / 2 + 3 + i * (h / (drops + 1)), 1.8, '#79c07a');
    }
  },
});
