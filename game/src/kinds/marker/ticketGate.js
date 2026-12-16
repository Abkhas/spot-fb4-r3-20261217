import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'marker.ticketGate',
  label: 'gate arms',
  family: 'marker',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, h / 2 - 5, w, 5, 1, '#9aa3b5');
    fillRoundRect(ctx, -w / 2, -h / 2, 3, h, 1, '#9aa3b5');
    fillRoundRect(ctx, -w / 2 + 3, changed ? -2 : 0, w * 0.55, 3, 1, '#e8798a');
  },
});
