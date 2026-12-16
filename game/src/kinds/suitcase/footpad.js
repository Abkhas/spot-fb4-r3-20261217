import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'suitcase.footpad',
  label: 'case feet',
  family: 'suitcase',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 2, '#8a5a3c');
    const feet = changed ? 2 : 3;
    for (let i = 0; i < feet; i += 1) fillRoundRect(ctx, -w / 3 + (i * w) / Math.max(1, feet - 1) * 0.66, h / 2 - 2, 3, 2, 1, '#171126');
  },
});
