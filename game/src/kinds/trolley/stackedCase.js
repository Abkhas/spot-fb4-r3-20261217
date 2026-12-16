import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'trolley.stack',
  label: 'stacked cases',
  family: 'trolley',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, h / 2 - 8, w, 7, 2, '#8a5a3c');
    if (changed) fillRoundRect(ctx, -w / 2 + 2, h / 2 - 15, w - 4, 7, 2, '#e8798a');
    else fillRoundRect(ctx, -w / 2 + 2, -h / 2, w - 4, 6, 2, '#4fb3a6');
  },
});
