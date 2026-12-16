import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'sign.wornEdge',
  label: 'sign edges',
  family: 'sign',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 2, '#1c1728');
    fillRoundRect(ctx, -w / 2, -h / 2, w, changed ? 4 : 1, 1, '#f2c14e');
  },
});
