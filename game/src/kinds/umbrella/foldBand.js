import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'umbrella.band',
  label: 'fold bands',
  family: 'umbrella',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -2, -h / 2, 4, h, 2, '#e8798a');
    fillRoundRect(ctx, -4, changed ? -h / 4 : h / 8, 8, 3, 1, '#f2c14e');
  },
});
