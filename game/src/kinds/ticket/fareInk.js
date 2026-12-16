import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, fittedText } from '../../geometry/index.js';

defineDiff({
  id: 'ticket.fareInk',
  label: 'fare inks',
  family: 'ticket',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 1, '#f1e6d0');
    fittedText(ctx, changed ? '9d' : '6d', 0, 0, w - 4, h * 0.6, 'monospace', '#4a2f44');
  },
});
