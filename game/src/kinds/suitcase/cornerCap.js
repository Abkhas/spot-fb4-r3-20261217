import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, polygon } from '../../geometry/index.js';

defineDiff({
  id: 'suitcase.cornerCap',
  label: 'corner caps',
  family: 'suitcase',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 2, '#8a5a3c');
    if (changed) fillRoundRect(ctx, -w / 2, -h / 2, 4, 4, 1, '#9aa3b5');
    else {
      polygon(ctx, [[-w / 2, -h / 2], [-w / 2 + 5, -h / 2], [-w / 2, -h / 2 + 5]], '#9aa3b5');
      polygon(ctx, [[w / 2, h / 2], [w / 2 - 5, h / 2], [w / 2, h / 2 - 5]], '#9aa3b5');
    }
  },
});
