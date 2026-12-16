import { definePainting } from '../../core/registry.js';
import { polygon, line, fillRoundRect } from '../../geometry/index.js';

definePainting({
  id: 'station.roof',
  family: 'station',
  paint(ctx, { w, h, mood }) {
    polygon(ctx, [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2 - 8, h / 2], [-w / 2 + 8, h / 2]], mood.ceiling);
    for (let x = -w / 2 + 8; x < w / 2 - 4; x += 9) line(ctx, x, -h / 2 + 2, x + 1, h / 2 - 2, mood.beam, 1.2);
    fillRoundRect(ctx, -w / 2, h / 2 - 3, w, 3, 1, mood.beam);
  },
});
