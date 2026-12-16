import { definePainting } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

definePainting({
  id: 'things.bench',
  family: 'things',
  paint(ctx, { w, h, mood }) {
    for (let i = 0; i < 3; i += 1) fillRoundRect(ctx, -w / 2, -h / 3 + i * 5, w, 3, 1, mood.wood);
    fillRoundRect(ctx, -w / 2, h / 6, w, 4, 1, mood.wood);
    fillRoundRect(ctx, -w / 2 + 3, h / 6 + 4, 3, h / 3, 1, mood.rail);
    fillRoundRect(ctx, w / 2 - 6, h / 6 + 4, 3, h / 3, 1, mood.rail);
    fillRoundRect(ctx, -w / 2 + 3, -h / 3, 3, h / 3, 1, mood.rail);
    fillRoundRect(ctx, w / 2 - 6, -h / 3, 3, h / 3, 1, mood.rail);
  },
});
