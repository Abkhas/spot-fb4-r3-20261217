import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, fittedText } from '../../geometry/index.js';

defineDiff({
  id: 'window.paneNumber',
  label: 'pane numbers',
  family: 'window',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 1, '#7fb3c9');
    fittedText(ctx, changed ? '7' : '4', 0, 0, w - 2, h * 0.8, 'bold sans-serif', '#171126');
  },
});
