import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, line } from '../../geometry/index.js';

defineDiff({
  id: 'post.flag',
  label: 'postbox flags',
  family: 'post',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 3, -h / 2, w * 0.66, h, 2, '#2b2233');
    line(ctx, w / 3, h / 4, w / 3, -h / 4, '#9aa3b5', 1.2);
    fillRoundRect(ctx, w / 3, changed ? -h / 4 : h / 8, 5, 3, 1, '#f2c14e');
  },
});
