import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'rail.rollerBearing',
  label: 'roller bearings',
  family: 'rail',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -2, w, 4, 1, '#5c6470');
    fillRoundRect(ctx, -3, -h / 2, 6, h, 2, '#9aa3b5');
    fillRoundRect(ctx, -1, -1, 2, 2, 1, changed ? '#f2c14e' : '#171126');
  },
});
