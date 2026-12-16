import { defineDiff } from '../../core/registry.js';
import { line, fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'clock.weight',
  label: 'clock weights',
  family: 'clock',
  paint(ctx, { w, h, changed }) {
    line(ctx, 0, -h / 2, 0, changed ? h / 2 - 8 : h / 2 - 2, '#9aa3b5', 1);
    fillRoundRect(ctx, -3, changed ? h / 2 - 10 : h / 2 - 4, 6, 6, 2, '#f2c14e');
  },
});
