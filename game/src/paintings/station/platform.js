import { definePainting } from '../../core/registry.js';
import { fillRoundRect, line, hatch } from '../../geometry/index.js';

definePainting({
  id: 'station.platform',
  family: 'station',
  paint(ctx, { w, h, mood, seed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 2, mood.floor);
    fillRoundRect(ctx, -w / 2, h / 2 - h * 0.22, w, h * 0.22, 1, mood.floorDeep);
    line(ctx, -w / 2, h / 2 - h * 0.24, w / 2, h / 2 - h * 0.24, mood.cream, 1);
    hatch(ctx, -w / 2, -h / 2, w, h * 0.6, 'rgba(255, 255, 255, 0.05)', 7 + (seed % 3), 0.7);
    fillRoundRect(ctx, -w / 2 + 3, h / 2 - h * 0.16, w - 6, 2, 1, mood.gold);
  },
});
