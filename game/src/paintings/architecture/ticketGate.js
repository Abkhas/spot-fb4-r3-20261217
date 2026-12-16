import { definePainting } from '../../core/registry.js';
import { fillRoundRect, fillCircle } from '../../geometry/index.js';

definePainting({
  id: 'architecture.ticketGate',
  family: 'architecture',
  paint(ctx, { w, h, mood }) {
    fillRoundRect(ctx, -w / 2, h / 6, w / 4, h / 3, 2, mood.rail);
    fillRoundRect(ctx, w / 4, h / 6, w / 4, h / 3, 2, mood.rail);
    fillRoundRect(ctx, -w / 4, h / 6 + 4, w / 2, 3, 1, mood.gold);
    fillCircle(ctx, -w / 4 + 4, h / 3, 1.4, mood.rose);
    fillRoundRect(ctx, -w / 3, -h / 4, w / 3, h / 3, 1, mood.ceiling);
    fillRoundRect(ctx, -w / 3 + 2, -h / 4 + 2, w / 3 - 4, 4, 1, mood.teal);
  },
});
