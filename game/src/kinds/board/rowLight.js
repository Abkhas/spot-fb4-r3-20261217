import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, fittedText } from '../../geometry/index.js';

defineDiff({
  id: 'board.rowLight',
  label: 'row lights',
  family: 'board',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 2, '#1c1728');
    fillRoundRect(ctx, -w / 2 + 2, -h / 2 + 2, 3, h - 4, 1, changed ? '#4fb3a6' : '#f2c14e');
    fittedText(ctx, changed ? '23:10' : '23:40', w * 0.08, 0, w - 8, h * 0.55, 'monospace', '#f6e6c8');
  },
});
