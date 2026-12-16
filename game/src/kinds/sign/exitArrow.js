import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, fittedText } from '../../geometry/index.js';

defineDiff({
  id: 'sign.exitArrow',
  label: 'exit arrows',
  family: 'sign',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 2, '#1c1728');
    fittedText(ctx, changed ? '\u2190 EXIT' : 'EXIT \u2192', 0, 0, w - 4, h * 0.4, 'bold sans-serif', '#79c07a');
  },
});
