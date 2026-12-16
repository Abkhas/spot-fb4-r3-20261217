import { definePainting } from '../../core/registry.js';
import { fillRoundRect, line } from '../../geometry/index.js';

definePainting({
  id: 'station.wallTile',
  family: 'station',
  paint(ctx, { w, h, mood, seed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 1, mood.wall);
    const step = 8 + (seed % 3);
    for (let y = -h / 2 + step; y < h / 2; y += step) line(ctx, -w / 2, y, w / 2, y, mood.wallDeep, 0.8);
    for (let x = -w / 2 + step; x < w / 2; x += step) line(ctx, x, -h / 2, x, h / 2, mood.wallDeep, 0.8);
    fillRoundRect(ctx, -w / 2, h / 2 - 4, w, 4, 1, mood.molding);
  },
});
