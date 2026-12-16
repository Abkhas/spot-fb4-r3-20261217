import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'window.mullion',
  label: 'window mullions',
  family: 'window',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 1, '#7fb3c9');
    fillRoundRect(ctx, -1, -h / 2, 2, h, 0, '#2b2233');
    if (!changed) fillRoundRect(ctx, -w / 2, -1, w, 2, 0, '#2b2233');
  },
});
