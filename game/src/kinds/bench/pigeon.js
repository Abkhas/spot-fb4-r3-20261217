import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, fillCircle } from '../../geometry/index.js';

defineDiff({
  id: 'bench.pigeon',
  label: 'pigeons',
  family: 'bench',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, h / 2 - 4, w, 3, 1, '#8a5a3c');
    if (changed) {
      fillCircle(ctx, 0, h / 2 - 7, 2.4, '#9aa3b5');
      fillRoundRect(ctx, -1, h / 2 - 5, 2, 2, 1, '#f2c14e');
    } else {
      fillCircle(ctx, 0, h / 2 - 8, 3, '#b8c2d0');
      fillCircle(ctx, 2.6, h / 2 - 9, 1.6, '#b8c2d0');
    }
  },
});
