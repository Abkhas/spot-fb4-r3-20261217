import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, fittedText } from '../../geometry/index.js';

defineDiff({
  id: 'board.minutes',
  label: 'minutes counters',
  family: 'board',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 2, '#1c1728');
    fittedText(ctx, changed ? '04' : '14', 0, 0, w - 4, h * 0.7, 'monospace', '#ffb454');
  },
});
