import { defineDiff } from '../../core/registry.js';
import { line, fillCircle } from '../../geometry/index.js';

defineDiff({
  id: 'window.bellCord',
  label: 'bell cords',
  family: 'window',
  paint(ctx, { w, h, changed }) {
    line(ctx, 0, -h / 2, 0, h / 2 - 4, '#f2c14e', 1.2);
    fillCircle(ctx, 0, h / 2 - 4, changed ? 4 : 2, '#f2c14e');
    if (changed) fillCircle(ctx, 0, h / 2 - 4, 1.5, '#1c1728');
  },
});
