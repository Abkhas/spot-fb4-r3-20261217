import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'bench.waitingSign',
  label: 'waiting signs',
  family: 'bench',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 3, w, h * 0.66, 2, '#2b2233');
    fillRoundRect(ctx, -w / 3, -1, w / 2, 2, 1, '#f2c14e');
    if (!changed) fillRoundRect(ctx, -w / 3, 3, w / 3, 2, 1, '#f2c14e');
  },
});
