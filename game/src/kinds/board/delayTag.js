import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, fittedText } from '../../geometry/index.js';

defineDiff({
  id: 'board.delayed',
  label: 'delay tags',
  family: 'board',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 2, changed ? '#e8798a' : '#4fb3a6');
    fittedText(ctx, changed ? 'LATE' : 'ON', 0, 0, w - 4, h * 0.6, 'monospace', '#171126');
  },
});
