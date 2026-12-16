import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, fillCircle } from '../../geometry/index.js';

defineDiff({
  id: 'ticket.punch',
  label: 'punch holes',
  family: 'ticket',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 1, '#f1e6d0');
    fillCircle(ctx, changed ? w / 4 : -w / 4, 0, 2.4, '#4a2f44');
  },
});
