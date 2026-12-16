import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, polygon } from '../../geometry/index.js';

defineDiff({
  id: 'clock.hourglass',
  label: 'hourglass sands',
  family: 'clock',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, 2, 1, '#8a5a3c');
    fillRoundRect(ctx, -w / 2, h / 2 - 2, w, 2, 1, '#8a5a3c');
    polygon(ctx, [[-w / 3, -h / 2 + 2], [w / 3, -h / 2 + 2], [0, 0]], '#f2c14e');
    polygon(ctx, [[0, 0], [w / 3, h / 2 - 2], [-w / 3, h / 2 - 2]], '#f2c14e');
    if (changed) fillRoundRect(ctx, -w / 4, h / 2 - 5, w / 2, 3, 1, '#f2c14e');
  },
});
