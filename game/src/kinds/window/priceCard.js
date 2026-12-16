import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, fittedText } from '../../geometry/index.js';

defineDiff({
  id: 'window.priceCard',
  label: 'price cards',
  family: 'window',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 3, w, h * 0.66, 1, '#f1e6d0');
    fittedText(ctx, changed ? '\u00a32.40' : '\u00a32.20', 0, 0, w - 3, h * 0.4, 'serif', '#4a2f44');
  },
});
