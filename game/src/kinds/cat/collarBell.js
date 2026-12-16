import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, fillCircle } from '../../geometry/index.js';

defineDiff({
  id: 'cat.collar',
  label: 'collar bells',
  family: 'cat',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -2, w, 4, 2, '#e8798a');
    if (!changed) fillCircle(ctx, 0, 4, 2.2, '#f2c14e');
    else fillRoundRect(ctx, -2, 2, 4, 3, 1, '#f2c14e');
  },
});
