import { defineDiff } from '../../core/registry.js';
import { line, fillCircle } from '../../geometry/index.js';
import { clockCase } from '../parts/clockParts.js';

defineDiff({
  id: 'clock.pendulum',
  label: 'pendulums',
  family: 'clock',
  paint(ctx, { w, h, changed }) {
    const x = changed ? -w / 3 : w / 3;
    line(ctx, 0, -h / 2, x, h / 2 - 3, '#f2c14e', 1.5);
    fillCircle(ctx, x, h / 2 - 3, 3.4, '#f2c14e');
    fillCircle(ctx, 0, -h / 2, 1.5, '#9aa3b5');
    clockCase(ctx, Math.min(w, h) / 3, '#2a2036', '#f2c14e');
  },
});
