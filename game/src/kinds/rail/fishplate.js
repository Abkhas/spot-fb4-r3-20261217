import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'rail.fishplate',
  label: 'fishplates',
  family: 'rail',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -1.5, w, 3, 1, '#9aa3b5');
    fillRoundRect(ctx, changed ? w / 4 : -w / 4, -3, 4, 6, 1, '#5c6470');
  },
});
