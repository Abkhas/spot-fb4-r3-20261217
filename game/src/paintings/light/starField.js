import { definePainting } from '../../core/registry.js';
import { fillCircle } from '../../geometry/index.js';

definePainting({
  id: 'light.starField',
  family: 'light',
  paint(ctx, { w, h, mood, seed }) {
    for (let i = 0; i < 9; i += 1) {
      const x = -w / 2 + ((i * 37 + seed * 13) % w);
      const y = -h / 2 + ((i * 23 + seed * 7) % h);
      fillCircle(ctx, x, y, i % 3 === 0 ? 1.2 : 0.7, i % 2 ? mood.cream : mood.lampSoft);
    }
  },
});
