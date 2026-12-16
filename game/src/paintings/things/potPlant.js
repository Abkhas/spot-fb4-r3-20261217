import { definePainting } from '../../core/registry.js';
import { fillRoundRect, line } from '../../geometry/index.js';

definePainting({
  id: 'things.potPlant',
  family: 'things',
  paint(ctx, { w, h, mood, seed }) {
    fillRoundRect(ctx, -w / 5, h / 4, (w * 2) / 5, h / 3, 2, mood.wood);
    fillRoundRect(ctx, -w / 4, h / 4, w / 2, 3, 1, mood.woodDeep);
    const fronds = 5 + (seed % 3);
    for (let i = 0; i < fronds; i += 1) {
      const a = -Math.PI / 2 + (i - fronds / 2) * 0.3;
      const len = h / 3 + (i % 2) * 6;
      line(ctx, 0, h / 4, Math.cos(a) * len, h / 4 + Math.sin(a) * len, mood.leaf, 1.4);
      line(ctx, Math.cos(a) * len * 0.6, h / 4 + Math.sin(a) * len * 0.6, Math.cos(a) * len * 0.7 + 4, h / 4 + Math.sin(a) * len * 0.7, mood.leaf, 1);
    }
  },
});
