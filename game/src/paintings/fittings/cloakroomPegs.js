import { definePainting } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

definePainting({
  id: 'fittings.cloakroomPegs',
  family: 'fittings',
  paint(ctx, { w, h, mood }) {
    fillRoundRect(ctx, -w / 2, -h / 4, w, 3, 1, mood.wood);
    const coats = [mood.wall, mood.rose, mood.teal];
    for (let i = 0; i < 3; i += 1) {
      const x = -w / 3 + i * (w / 3);
      fillRoundRect(ctx, x - 1, -h / 4 + 2, 2, 3, 1, mood.goldDeep);
      fillRoundRect(ctx, x - 5, -h / 4 + 5, 10, h / 3, 2, coats[i]);
    }
  },
});
