import { definePainting } from '../../core/registry.js';
import { fillRoundRect, polygon } from '../../geometry/index.js';

definePainting({
  id: 'station.awningStripe',
  family: 'station',
  paint(ctx, { w, h, mood, seed }) {
    const stripes = 4 + (seed % 4);
    for (let i = 0; i < stripes; i += 1) {
      const x = -w / 2 + (i * w) / stripes;
      polygon(ctx, [[x, -h / 2], [x + w / stripes, -h / 2], [x + w / stripes, h / 4], [x, h / 4]], i % 2 ? mood.cream : mood.rose);
    }
    polygon(ctx, [[-w / 2, h / 4], [-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 4], [-w / 2, h / 4]], 'rgba(0,0,0,0)');
    fillRoundRect(ctx, -w / 2, h / 4 - 1, w, 2, 1, mood.woodDeep);
  },
});
