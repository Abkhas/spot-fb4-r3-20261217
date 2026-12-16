import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'telegraph.batteryCells',
  label: 'battery cells',
  family: 'telegraph',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, h / 2 - 3, w, 3, 1, '#5c3a26');
    const n = changed ? 2 : 3;
    for (let i = 0; i < n; i += 1) fillRoundRect(ctx, -w / 3 + i * 6, h / 2 - 14, 5, 11, 1, i % 2 ? '#79c07a' : '#4fb3a6');
  },
});
