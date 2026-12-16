import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'post.parcel',
  label: 'parcel stacks',
  family: 'post',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, h / 2 - 6, w, 6, 1, '#8a5a3c');
    fillRoundRect(ctx, -w / 3, h / 2 - 12, w * 0.66, 6, 1, '#b9784a');
    if (!changed) fillRoundRect(ctx, -w / 4, h / 2 - 18, w / 2, 6, 1, '#e8798a');
  },
});
