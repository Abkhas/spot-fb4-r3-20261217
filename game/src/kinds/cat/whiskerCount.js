import { defineDiff } from '../../core/registry.js';
import { fillCircle, line } from '../../geometry/index.js';

defineDiff({
  id: 'cat.whiskers',
  label: 'whiskers',
  family: 'cat',
  paint(ctx, { w, h, changed }) {
    fillCircle(ctx, 0, 0, Math.min(w, h) / 3, '#d9a46a');
    const count = changed ? 2 : 3;
    for (let i = 0; i < count; i += 1) {
      const y = -2 + i * 2;
      line(ctx, 4, y, w / 2, y - 2, '#f6e6c8', 0.7);
      line(ctx, -4, y, -w / 2, y - 2, '#f6e6c8', 0.7);
    }
  },
});
