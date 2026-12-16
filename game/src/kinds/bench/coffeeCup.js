import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, fillCircle } from '../../geometry/index.js';

defineDiff({
  id: 'bench.cup',
  label: 'coffee cups',
  family: 'bench',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, h / 2 - 4, w, 3, 1, '#8a5a3c');
    fillRoundRect(ctx, -4, h / 2 - 12, 8, 8, 1, '#f6e6c8');
    fillCircle(ctx, 5, h / 2 - 8, 2.2, '#f6e6c8');
    if (!changed) fillRoundRect(ctx, -3, h / 2 - 11, 6, 3, 1, '#4a2f44');
  },
});
