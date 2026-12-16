import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, fillCircle, polygon } from '../../geometry/index.js';

defineDiff({
  id: 'marker.postCap',
  label: 'post caps',
  family: 'marker',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -1.5, -h / 2 + 6, 3, h, 1, '#9aa3b5');
    if (changed) polygon(ctx, [[-5, -h / 2 + 6], [5, -h / 2 + 6], [0, -h / 2 - 2]], '#f2c14e');
    else fillCircle(ctx, 0, -h / 2 + 5, 4, '#f2c14e');
  },
});
