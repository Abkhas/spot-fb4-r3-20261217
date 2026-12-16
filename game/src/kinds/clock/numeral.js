import { defineDiff } from '../../core/registry.js';
import { fillCircle, fittedText } from '../../geometry/index.js';

defineDiff({
  id: 'clock.numeral',
  label: 'clock numerals',
  family: 'clock',
  paint(ctx, { w, h, changed }) {
    fillCircle(ctx, 0, 0, Math.min(w, h) / 2 - 1, '#f6e6c8');
    fittedText(ctx, changed ? 'IX' : 'VI', 0, 0, w - 4, h * 0.55, 'serif', '#171126');
  },
});
