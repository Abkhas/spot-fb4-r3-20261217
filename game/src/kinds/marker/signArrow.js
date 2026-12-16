import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, fittedText } from '../../geometry/index.js';

defineDiff({
  id: 'marker.signArrow',
  label: 'sign arrows',
  family: 'marker',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 2, '#2b2233');
    fittedText(ctx, changed ? '\u2190' : '\u2192', 0, 0, w - 3, h * 0.7, 'sans-serif', '#f2c14e');
  },
});
