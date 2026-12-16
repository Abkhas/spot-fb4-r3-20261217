import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'bench.arm',
  label: 'arm rests',
  family: 'bench',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, 0, w, 3, 1, '#8a5a3c');
    fillRoundRect(ctx, -w / 2, -h / 3, 3, h / 2, 1, '#2b2233');
    if (!changed) fillRoundRect(ctx, w / 2 - 3, -h / 3, 3, h / 2, 1, '#2b2233');
  },
});
