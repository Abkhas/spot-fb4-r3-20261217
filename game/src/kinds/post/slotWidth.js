import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'post.slot',
  label: 'postbox slots',
  family: 'post',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 2, '#e8798a');
    fillRoundRect(ctx, -w / 4, -1.5, changed ? w / 3 : w / 2, 3, 1, '#171126');
    fillRoundRect(ctx, -w / 2, h / 2 - 4, w, 4, 1, '#8a5a3c');
  },
});
