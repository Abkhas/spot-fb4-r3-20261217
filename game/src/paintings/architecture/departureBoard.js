import { definePainting } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

definePainting({
  id: 'architecture.departureBoard',
  family: 'architecture',
  paint(ctx, { w, h, mood }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 2, mood.ceiling);
    for (let r = 0; r < 4; r += 1) {
      for (let c = 0; c < 5; c += 1) {
        fillRoundRect(ctx, -w / 2 + 3 + c * 8, -h / 2 + 3 + r * 6, 6, 4, 0.5, (r + c) % 3 ? mood.paper : mood.gold);
      }
    }
    fillRoundRect(ctx, -w / 2, h / 2 - 3, w, 3, 1, mood.goldDeep);
  },
});
