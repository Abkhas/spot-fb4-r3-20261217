import { defineDiff } from '../../core/registry.js';
import { line, fillCircle } from '../../geometry/index.js';

defineDiff({
  id: 'clock.hand',
  label: 'clock hands',
  family: 'clock',
  paint(ctx, { w, h, changed }) {
    fillCircle(ctx, 0, 0, Math.min(w, h) / 2 - 1, '#f6e6c8');
    line(ctx, 0, 0, 0, changed ? -Math.min(w, h) / 3 : -Math.min(w, h) / 4, '#171126', 1.5);
    fillCircle(ctx, 0, 0, 1.6, '#171126');
  },
});
