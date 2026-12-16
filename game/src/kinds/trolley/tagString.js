import { defineDiff } from '../../core/registry.js';
import { line, fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'trolley.tag',
  label: 'luggage tags',
  family: 'trolley',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h * 0.6, 2, '#8a5a3c');
    const len = changed ? h * 0.2 : h * 0.4;
    line(ctx, 0, -h / 2 + h * 0.6, 0, -h / 2 + h * 0.6 + len, '#f6e6c8', 1);
    fillRoundRect(ctx, -3, -h / 2 + h * 0.6 + len, 6, 4, 1, '#f2c14e');
  },
});
