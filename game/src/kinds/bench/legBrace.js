import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'bench.brace',
  label: 'leg braces',
  family: 'bench',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, 4, 1, '#8a5a3c');
    fillRoundRect(ctx, -w / 2 + 2, -h / 2 + 4, 2, h - 4, 1, '#2b2233');
    fillRoundRect(ctx, w / 2 - 4, -h / 2 + 4, 2, h - 4, 1, '#2b2233');
    if (!changed) fillRoundRect(ctx, -w / 2 + 2, h / 2 - 2, w - 4, 2, 1, '#2b2233');
  },
});
