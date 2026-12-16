import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, fittedText } from '../../geometry/index.js';

defineDiff({
  id: 'suitcase.labelTag',
  label: 'case labels',
  family: 'suitcase',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 2, '#8a5a3c');
    fillRoundRect(ctx, -w / 4, -h / 4, w / 2, h / 2, 1, '#f1e6d0');
    fittedText(ctx, changed ? 'VIA' : 'EX', 0, 0, w / 2 - 2, h * 0.3, 'monospace', '#4a2f44');
  },
});
