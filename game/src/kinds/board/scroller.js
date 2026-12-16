import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'board.scroller',
  label: 'board scrollers',
  family: 'board',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 2, '#1c1728');
    const rows = changed ? 2 : 3;
    for (let i = 0; i < rows; i += 1) {
      fillRoundRect(ctx, -w / 2 + 3, -h / 2 + 3 + i * 4, w - 6, 2, 1, i === 1 ? '#ffb454' : '#6f5a3a');
    }
  },
});
