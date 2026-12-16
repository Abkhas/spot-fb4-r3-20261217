import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'marker.gapBoard',
  label: 'gap boards',
  family: 'marker',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 2, '#8a5a3c');
    fillRoundRect(ctx, -w / 2 + 2, -h / 2 + 2, changed ? w - 8 : w - 4, h - 4, 1, '#171126');
  },
});
