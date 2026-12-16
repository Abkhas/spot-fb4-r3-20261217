import { defineDiff } from '../../core/registry.js';
import { line, fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'trolley.strap',
  label: 'strap buckles',
  family: 'trolley',
  paint(ctx, { w, h, changed }) {
    line(ctx, -w / 2, 0, w / 2, 0, '#5c3a26', 2);
    fillRoundRect(ctx, changed ? w / 4 - 3 : -3, -3, 6, 6, 1, '#f2c14e');
    if (!changed) fillRoundRect(ctx, -w / 2 + 2, -2, 5, 4, 1, '#9aa3b5');
  },
});
