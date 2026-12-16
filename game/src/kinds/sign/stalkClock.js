import { defineDiff } from '../../core/registry.js';
import { line, fillCircle } from '../../geometry/index.js';

defineDiff({
  id: 'sign.stalkClock',
  label: 'stalk clocks',
  family: 'sign',
  paint(ctx, { w, h, changed }) {
    line(ctx, 0, h / 2, 0, 0, '#9aa3b5', 1.4);
    fillCircle(ctx, 0, -h / 4, Math.min(w, h) / 3, '#1c1728');
    fillCircle(ctx, 0, -h / 4, Math.min(w, h) / 3 - 2, '#f6e6c8');
    line(ctx, 0, -h / 4, 0, changed ? -h / 4 - 2 : -h / 4 - 4, '#171126', 1);
    line(ctx, 0, -h / 4, changed ? 3 : 2, -h / 4, '#171126', 1);
  },
});
