import { definePainting } from '../../core/registry.js';
import { fillRoundRect, fillCircle, line } from '../../geometry/index.js';

definePainting({
  id: 'fittings.clockStalk',
  family: 'fittings',
  paint(ctx, { w, h, mood, seed }) {
    fillRoundRect(ctx, -1.5, -h / 6, 3, h * 0.7, 1, mood.rail);
    const r = Math.min(w, h) / 3.4;
    fillCircle(ctx, -r / 2, -h / 4, r, mood.goldDeep);
    fillCircle(ctx, r / 2, -h / 4, r, mood.goldDeep);
    fillCircle(ctx, -r / 2, -h / 4, r - 2, mood.cream);
    fillCircle(ctx, r / 2, -h / 4, r - 2, mood.cream);
    const a = ((seed % 12) / 12) * Math.PI * 2;
    line(ctx, -r / 2, -h / 4, -r / 2 + Math.cos(a) * r * 0.6, -h / 4 + Math.sin(a) * r * 0.6, mood.rail, 1);
    line(ctx, r / 2, -h / 4, r / 2 + Math.cos(a) * r * 0.6, -h / 4 + Math.sin(a) * r * 0.6, mood.rail, 1);
  },
});
