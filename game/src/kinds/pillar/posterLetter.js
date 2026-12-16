import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, fittedText } from '../../geometry/index.js';

defineDiff({
  id: 'pillar.poster',
  label: 'pillar posters',
  family: 'pillar',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 1, '#7d4f42');
    fillRoundRect(ctx, -w / 3, -h / 3, w * 0.5, h * 0.6, 1, '#f1e6d0');
    fittedText(ctx, changed ? 'N' : 'S', 0, 0, w / 2, h * 0.4, 'serif', '#4a2f44');
  },
});
