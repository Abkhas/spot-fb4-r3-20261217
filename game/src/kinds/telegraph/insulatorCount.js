import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, fillCircle } from '../../geometry/index.js';

defineDiff({
  id: 'telegraph.insulatorCount',
  label: 'insulators',
  family: 'telegraph',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -1, -h / 2, 2, h, 1, '#5c3a26');
    fillRoundRect(ctx, -w / 2, -3, w, 2, 1, '#5c3a26');
    const n = changed ? 2 : 3;
    for (let i = 0; i < n; i += 1) fillCircle(ctx, -w / 3 + (i * w) / Math.max(1, n - 1) * 0.66, -5, 1.6, '#4fb3a6');
  },
});
