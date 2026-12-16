import { defineDiff } from '../../core/registry.js';
import { fillCircle, line } from '../../geometry/index.js';

defineDiff({
  id: 'clock.tick',
  label: 'minute ticks',
  family: 'clock',
  paint(ctx, { w, h, changed }) {
    const r = Math.min(w, h) / 2 - 1;
    fillCircle(ctx, 0, 0, r, '#f6e6c8');
    for (let i = 0; i < 12; i += 1) {
      if (changed && i === 3) continue;
      const a = (i / 12) * Math.PI * 2;
      line(ctx, Math.cos(a) * (r - 3), Math.sin(a) * (r - 3), Math.cos(a) * (r - 1), Math.sin(a) * (r - 1), '#171126', 1);
    }
  },
});
