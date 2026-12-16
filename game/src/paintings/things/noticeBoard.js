import { definePainting } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

definePainting({
  id: 'things.noticeBoard',
  family: 'things',
  paint(ctx, { w, h, mood, seed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 2, mood.woodDeep);
    fillRoundRect(ctx, -w / 2 + 2, -h / 2 + 2, w - 4, h - 4, 1, mood.floorDeep);
    for (let i = 0; i < 5; i += 1) {
      const x = -w / 2 + 4 + ((i * 13 + seed) % (w - 12));
      const y = -h / 2 + 4 + ((i * 7) % (h - 12));
      fillRoundRect(ctx, x, y, 8, 6, 0.5, i % 2 ? mood.paper : mood.cream);
      fillRoundRect(ctx, x + 3, y + 1, 1.5, 1.5, 0.5, mood.rose);
    }
  },
});
