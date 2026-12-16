import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, hatch } from '../../geometry/index.js';

defineDiff({
  id: 'window.screen',
  label: 'window screens',
  family: 'window',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 1, '#2b2233');
    const slide = changed ? w * 0.3 : 0;
    fillRoundRect(ctx, -w / 2 + slide, -h / 2, w / 2, h, 1, '#9aa3b5');
    hatch(ctx, -w / 2 + slide, -h / 2, w / 2, h, 'rgba(23, 17, 38, 0.5)', 2, 0.6);
  },
});
