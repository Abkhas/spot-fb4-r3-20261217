import { defineDiff } from '../../core/registry.js';
import { line, fillCircle } from '../../geometry/index.js';

defineDiff({
  id: 'rail.pointLever',
  label: 'point levers',
  family: 'rail',
  paint(ctx, { w, h, changed }) {
    line(ctx, -w / 2, h / 2, 0, h / 2, '#9aa3b5', 1.6);
    line(ctx, 0, h / 2, changed ? w / 3 : 0, changed ? 0 : -h / 2, '#f2c14e', 1.6);
    fillCircle(ctx, 0, h / 2, 1.6, '#171126');
  },
});
