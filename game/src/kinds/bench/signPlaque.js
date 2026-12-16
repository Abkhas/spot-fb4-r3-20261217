import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, fittedText } from '../../geometry/index.js';

defineDiff({
  id: 'bench.plaque',
  label: 'bench plaques',
  family: 'bench',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 3, w, h * 0.7, 2, '#b5852f');
    fittedText(ctx, changed ? 'M.K.' : 'A.S.', 0, 0, w - 4, h * 0.4, 'serif', '#171126');
  },
});
