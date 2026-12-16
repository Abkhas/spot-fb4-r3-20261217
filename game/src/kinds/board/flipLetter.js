import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, fittedText } from '../../geometry/index.js';

defineDiff({
  id: 'board.flipLetter',
  label: 'flip letters',
  family: 'board',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 2, '#1c1728');
    fittedText(ctx, changed ? 'K' : 'R', 0, 0, w - 3, h * 0.8, 'monospace', '#ffe9a8');
  },
});
