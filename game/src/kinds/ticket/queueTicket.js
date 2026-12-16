import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, fittedText } from '../../geometry/index.js';

defineDiff({
  id: 'ticket.queue',
  label: 'queue tickets',
  family: 'ticket',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 2, '#f1e6d0');
    fittedText(ctx, changed ? 'B17' : 'B11', 0, 0, w - 4, h * 0.6, 'monospace', '#4a2f44');
  },
});
