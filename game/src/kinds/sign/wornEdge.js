import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../core/geometry.js';

defineDiff({
  id: 'sign.wornEdge',
  label: 'sign edges',
  family: 'sign',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 2, '#1c1728');
    fillRoundRect(ctx, -w / 2, -h / 2, w, 2, 1, changed ? '#f2c14e' : '#2b2233');
  },
});
