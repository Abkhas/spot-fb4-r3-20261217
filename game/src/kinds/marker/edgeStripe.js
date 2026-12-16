import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../core/geometry.js';

defineDiff({
  id: 'marker.edgeStripe',
  label: 'edge stripes',
  family: 'marker',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 1, '#3a2e28');
    fillRoundRect(ctx, -w / 2, -2, w, 3, 1, changed ? '#f6e6c8' : '#f2c14e');
  },
});
