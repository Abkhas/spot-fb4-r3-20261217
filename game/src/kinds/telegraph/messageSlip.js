import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, fittedText } from '../../geometry/index.js';

defineDiff({
  id: 'telegraph.messageSlip',
  label: 'message slips',
  family: 'telegraph',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 1, '#f1e6d0');
    fittedText(ctx, changed ? 'ARRIVE' : 'DEPART', 0, 0, w - 3, h * 0.34, 'monospace', '#4a2f44');
  },
});
