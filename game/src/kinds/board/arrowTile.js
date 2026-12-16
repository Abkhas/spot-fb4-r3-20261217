import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, fittedText } from '../../geometry/index.js';

defineDiff({
  id: 'board.arrowTile',
  label: 'direction arrows',
  family: 'board',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 2, '#1c1728');
    fittedText(ctx, changed ? '\u2190' : '\u2192', 0, 0, w - 4, h * 0.75, 'sans-serif', '#ffe9a8');
  },
});
