import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'marker.bufferStop',
  label: 'buffer stops',
  family: 'marker',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 2, changed ? '#e8798a' : '#f2c14e');
    if (!changed) fillRoundRect(ctx, -w / 2, -2, w, 4, 1, '#171126');
  },
});
