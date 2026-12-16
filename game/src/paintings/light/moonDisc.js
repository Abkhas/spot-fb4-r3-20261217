import { definePainting } from '../../core/registry.js';
import { fillCircle } from '../../geometry/index.js';

definePainting({
  id: 'light.moonDisc',
  family: 'light',
  paint(ctx, { w, h, mood }) {
    const r = Math.min(w, h) / 3;
    fillCircle(ctx, 0, 0, r * 1.8, 'rgba(240, 235, 255, 0.08)');
    fillCircle(ctx, 0, 0, r * 1.3, 'rgba(240, 235, 255, 0.12)');
    fillCircle(ctx, 0, 0, r, mood.cream);
    fillCircle(ctx, r / 3, -r / 4, r / 6, 'rgba(180, 170, 200, 0.4)');
    fillCircle(ctx, -r / 4, r / 5, r / 8, 'rgba(180, 170, 200, 0.3)');
  },
});
