import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, fillCircle } from '../../geometry/index.js';

defineDiff({
  id: 'window.frost',
  label: 'frost corners',
  family: 'window',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 1, '#3a4b57');
    const cx = changed ? w / 2 - 3 : -w / 2 + 3;
    fillCircle(ctx, cx, -h / 2 + 3, 4, 'rgba(220, 240, 255, 0.5)');
    fillCircle(ctx, cx, -h / 2 + 6, 2.4, 'rgba(220, 240, 255, 0.4)');
  },
});
