import { definePainting } from '../../core/registry.js';
import { fillRoundRect, line } from '../../geometry/index.js';

definePainting({
  id: 'fittings.timetableCase',
  family: 'fittings',
  paint(ctx, { w, h, mood }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 2, mood.rail);
    fillRoundRect(ctx, -w / 2 + 2, -h / 2 + 2, w - 4, h - 4, 1, mood.paper);
    for (let i = 0; i < 5; i += 1) line(ctx, -w / 2 + 5, -h / 2 + 6 + i * 5, w / 2 - 5, -h / 2 + 6 + i * 5, mood.wallDeep, 0.8);
    fillRoundRect(ctx, -w / 2 + 2, -h / 2 + 2, w - 4, 2, 1, mood.gold);
  },
});
