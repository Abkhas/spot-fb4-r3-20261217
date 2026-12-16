import { definePainting } from '../../core/registry.js';
import { fillRoundRect, line } from '../../geometry/index.js';

definePainting({
  id: 'station.trackbed',
  family: 'station',
  paint(ctx, { w, h, mood }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 1, mood.gravel);
    const gap = Math.max(5, h / 4);
    for (let y = -h / 2 + gap; y < h / 2 - 2; y += gap) fillRoundRect(ctx, -w / 2, y, w, 2, 1, mood.sleeper);
    line(ctx, -w / 2, -h / 2 + 4, w / 2, -h / 2 + 4, mood.steel, 1.6);
    line(ctx, -w / 2, h / 2 - 6, w / 2, h / 2 - 6, mood.steel, 1.4);
  },
});
