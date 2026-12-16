import { definePainting } from '../../core/registry.js';
import { fillRoundRect, fillCircle, line } from '../../geometry/index.js';

definePainting({
  id: 'station.clockPost',
  family: 'station',
  paint(ctx, { w, h, mood, seed }) {
    fillRoundRect(ctx, -1.5, 0, 3, h / 2, 1, mood.rail);
    const r = Math.min(w, h) / 3;
    fillCircle(ctx, 0, -h / 6, r + 1.5, mood.goldDeep);
    fillCircle(ctx, 0, -h / 6, r, mood.cream);
    const hour = ((seed % 12) / 12) * Math.PI * 2;
    line(ctx, 0, -h / 6, Math.cos(hour) * r * 0.5, -h / 6 + Math.sin(hour) * r * 0.5, mood.rail, 1.4);
    line(ctx, 0, -h / 6, Math.cos(hour * 3) * r * 0.75, -h / 6 + Math.sin(hour * 3) * r * 0.75, mood.rail, 1);
  },
});
