import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'trolley.stripe',
  label: 'suitcase stripes',
  family: 'trolley',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 2, '#8a5a3c');
    if (changed) fillRoundRect(ctx, -1, -h / 2 + 1, 2, h - 2, 1, '#f6e6c8');
    else fillRoundRect(ctx, -w / 2 + 1, -1, w - 2, 2, 1, '#f6e6c8');
  },
});
