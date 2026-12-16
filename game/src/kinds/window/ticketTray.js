import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'window.tray',
  label: 'ticket trays',
  family: 'window',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, h / 2 - 4, w, 3, 1, '#8a5a3c');
    fillRoundRect(ctx, -w / 3, h / 2 - 8, w / 4, 4, 1, '#f1e6d0');
    if (!changed) fillRoundRect(ctx, w / 8, h / 2 - 8, w / 4, 4, 1, '#f1e6d0');
  },
});
