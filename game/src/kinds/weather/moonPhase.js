import { defineDiff } from '../../core/registry.js';
import { fillCircle } from '../../geometry/index.js';

defineDiff({
  id: 'weather.moonPhase',
  label: 'moon phases',
  family: 'weather',
  paint(ctx, { w, h, changed }) {
    const r = Math.min(w, h) / 2.2;
    fillCircle(ctx, 0, 0, r, '#f6e6c8');
    if (changed) fillCircle(ctx, r * 0.5, -r * 0.2, r * 0.85, '#171126');
  },
});
