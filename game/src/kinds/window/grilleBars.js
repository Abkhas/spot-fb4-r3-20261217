import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../core/geometry.js';

defineDiff({
  id: 'window.grille',
  label: 'grille bars',
  family: 'window',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 1, '#4a3a5e');
    const bars = changed ? 2 : 3;
    for (let i = 0; i < bars; i += 1) fillRoundRect(ctx, -w / 2 + (i * w) / Math.max(1, bars - 1), -h / 2, 1.5, h, 0, '#9aa3b5');
  },
});
