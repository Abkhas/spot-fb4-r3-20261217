import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'post.letter',
  label: 'letters',
  family: 'post',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 2, '#e8798a');
    fillRoundRect(ctx, -w / 3, -2, w / 3, 4, 1, '#f6e6c8');
    if (!changed) fillRoundRect(ctx, 0, -1, w / 3, 3, 1, '#f6e6c8');
  },
});
