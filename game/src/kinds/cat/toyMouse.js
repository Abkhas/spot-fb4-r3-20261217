import { defineDiff } from '../../core/registry.js';
import { ellipse, line, fillCircle } from '../../geometry/index.js';

defineDiff({
  id: 'cat.mouse',
  label: 'toy mice',
  family: 'cat',
  paint(ctx, { w, h, changed }) {
    ellipse(ctx, -1, 2, w / 3, h / 4, '#9aa3b5');
    fillCircle(ctx, w / 3, 2, 2, '#9aa3b5');
    line(ctx, -w / 3, 2, -w / 2, changed ? -h / 4 : 2, '#9aa3b5', 1);
  },
});
