import { definePainting } from '../../core/registry.js';
import { ellipse } from '../../geometry/index.js';

definePainting({
  id: 'light.fogDrift',
  family: 'light',
  paint(ctx, { w, h, seed }) {
    for (let i = 0; i < 3; i += 1) {
      const y = -h / 3 + i * (h / 3);
      ellipse(ctx, (i % 2 ? 1 : -1) * (seed % 5), y, w / 2, h / 6, `rgba(210, 215, 235, ${0.06 + i * 0.03})`);
    }
  },
});
