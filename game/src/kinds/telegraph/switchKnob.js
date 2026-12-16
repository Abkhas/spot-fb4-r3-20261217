import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, fillCircle } from '../../geometry/index.js';

defineDiff({
  id: 'telegraph.switchKnob',
  label: 'switch knobs',
  family: 'telegraph',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 3, -h / 3, w * 0.66, h * 0.66, 2, '#2b2233');
    fillRoundRect(ctx, -1.5, -h / 3 + 2, 3, h * 0.66 - 4, 1, '#9aa3b5');
    fillCircle(ctx, 0, changed ? -h / 6 : h / 6, 2.2, '#f2c14e');
  },
});
