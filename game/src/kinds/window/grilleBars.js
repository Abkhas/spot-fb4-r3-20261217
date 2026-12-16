import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';
import { windowFrame } from '../parts/windowParts.js';

defineDiff({
  id: 'window.grille',
  label: 'grille bars',
  family: 'window',
  paint(ctx, { w, h, changed }) {
    windowFrame(ctx, w, h, '#4a3a5e', '#8a6034');
    const bars = changed ? 2 : 3;
    for (let i = 0; i < bars; i += 1) fillRoundRect(ctx, -w / 2 + (i * w) / Math.max(1, bars - 1), -h / 2, 1.5, h, 0, '#9aa3b5');
  },
});
