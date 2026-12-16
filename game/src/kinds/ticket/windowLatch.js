import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'ticket.latch',
  label: 'window latches',
  family: 'ticket',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 1, '#8a5a3c');
    fillRoundRect(ctx, -1, changed ? 0 : -h / 2, 2, h / 2, 1, '#f2c14e');
    fillRoundRect(ctx, -4, changed ? 0 : -h / 2, 8, 3, 1, '#9aa3b5');
  },
});
