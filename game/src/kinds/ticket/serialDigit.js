import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, fittedText } from '../../geometry/index.js';

defineDiff({
  id: 'ticket.serial',
  label: 'serial digits',
  family: 'ticket',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 1, '#f1e6d0');
    fittedText(ctx, changed ? '7724' : '7721', 0, 0, w - 4, h * 0.42, 'monospace', '#4a2f44');
  },
});
