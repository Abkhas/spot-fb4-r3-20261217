import { defineDiff } from '../../core/registry.js';
import { fillCircle } from '../../geometry/index.js';

defineDiff({
  id: 'marker.reflector',
  label: 'reflectors',
  family: 'marker',
  paint(ctx, { w, h, changed }) {
    fillCircle(ctx, 0, 0, Math.min(w, h) / 2 - 1, '#f2c14e');
    fillCircle(ctx, -2, 0, 1.8, '#fff2c4');
    if (!changed) fillCircle(ctx, 2, 0, 1.8, '#fff2c4');
  },
});
