import { defineDiff } from '../../core/registry.js';
import { fillCircle, fittedText } from '../../geometry/index.js';

defineDiff({
  id: 'clock.roman',
  label: 'clock badges',
  family: 'clock',
  paint(ctx, { w, h, changed }) {
    fillCircle(ctx, 0, 0, Math.min(w, h) / 2 - 1, '#f2c14e');
    fittedText(ctx, changed ? '12' : 'XII', 0, 0, w - 4, h * 0.5, 'serif', '#171126');
  },
});
