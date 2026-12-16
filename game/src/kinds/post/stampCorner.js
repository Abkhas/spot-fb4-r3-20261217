import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'post.stamp',
  label: 'letter stamps',
  family: 'post',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 1, '#f1e6d0');
    fillRoundRect(ctx, changed ? -w / 2 + 2 : w / 2 - 6, -h / 2 + 2, 4, 4, 1, '#e8798a');
    fillRoundRect(ctx, -w / 4, h / 4, w / 2, 1, 0.5, '#4a2f44');
  },
});
