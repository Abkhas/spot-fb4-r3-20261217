import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, fillCircle } from '../../geometry/index.js';

defineDiff({
  id: 'lamps.twin',
  label: 'twin lamp heads',
  family: 'lamps',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -2, -h / 2, 4, h, 2, '#2b2233');
    fillRoundRect(ctx, -w / 2, -h / 2, w, 8, 3, '#9aa3b5');
    fillCircle(ctx, -w * 0.25, -h / 2 + 4, 4, '#ffe9a8');
    fillCircle(ctx, w * 0.25, -h / 2 + 4, 4, changed ? '#4a3a44' : '#ffe9a8');
  },
});
