import { defineDiff } from '../../core/registry.js';
import { fillCircle, line } from '../../geometry/index.js';

defineDiff({
  id: 'clock.crack',
  label: 'face cracks',
  family: 'clock',
  paint(ctx, { w, h, changed }) {
    const r = Math.min(w, h) / 2 - 1;
    fillCircle(ctx, 0, 0, r, '#f6e6c8');
    if (changed) {
      line(ctx, -r * 0.6, -r * 0.4, r * 0.2, 0, '#171126', 0.8);
      line(ctx, r * 0.2, 0, r * 0.5, r * 0.5, '#171126', 0.8);
    }
    fillCircle(ctx, 0, 0, 1.4, '#171126');
  },
});
