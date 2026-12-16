import { defineDiff } from '../../core/registry.js';
import { line, fillCircle } from '../../core/geometry.js';

defineDiff({
  id: 'window.bellCord',
  label: 'bell cords',
  family: 'window',
  paint(ctx, { w, h, changed }) {
    line(ctx, 0, -h / 2, 0, changed ? h / 4 : h / 2 - 4, '#f2c14e', 1.2);
    fillCircle(ctx, 0, changed ? h / 4 : h / 2 - 4, 2, '#f2c14e');
  },
});
