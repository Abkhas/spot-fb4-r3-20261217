import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, fillCircle } from '../../geometry/index.js';

defineDiff({
  id: 'ticket.perforation',
  label: 'perforations',
  family: 'ticket',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 1, '#f1e6d0');
    for (let y = -h / 2 + 2; y < h / 2; y += changed ? 3 : 5) fillCircle(ctx, 0, y, 0.8, '#4a2f44');
  },
});
