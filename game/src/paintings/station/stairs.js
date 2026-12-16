import { definePainting } from '../../core/registry.js';
import { fillRoundRect, polygon } from '../../geometry/index.js';

definePainting({
  id: 'station.stairs',
  family: 'station',
  paint(ctx, { w, h, mood, seed }) {
    const steps = 4 + (seed % 3);
    for (let i = 0; i < steps; i += 1) {
      const y = -h / 2 + (i * h) / steps;
      fillRoundRect(ctx, -w / 2 + i * 2, y, w - i * 4, h / steps, 0, i % 2 ? mood.tile : mood.floor);
    }
    polygon(ctx, [[-w / 2, h / 2 - 3], [w / 2, h / 2 - 3], [w / 2 - 4, h / 2], [-w / 2 + 4, h / 2]], mood.goldDeep);
  },
});
