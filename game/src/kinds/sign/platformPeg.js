import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'sign.platformPeg',
  label: 'platform pegs',
  family: 'sign',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 2, '#2b2233');
    fillRoundRect(ctx, -w / 3, 0, 3, h / 2, 1, '#9aa3b5');
    fillRoundRect(ctx, w / 3 - 3, 0, 3, h / 2, 1, '#9aa3b5');
    if (!changed) fillRoundRect(ctx, -w / 3, h / 2 - 3, w * 0.66, 3, 1, '#f2c14e');
  },
});
