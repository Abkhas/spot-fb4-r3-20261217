import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'marker.edgeStripe',
  label: 'edge stripes',
  family: 'marker',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 1, '#3a2e28');
    fillRoundRect(ctx, -w / 2, -2, w, changed ? 1.5 : 3, 1, '#f2c14e');
  },
});
