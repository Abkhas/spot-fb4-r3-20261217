import { definePainting } from '../../core/registry.js';
import { fillRoundRect, fillCircle } from '../../geometry/index.js';
import { lightHalo } from '../parts/lightParts.js';

definePainting({
  id: 'light.gasGlobe',
  family: 'light',
  paint(ctx, { w, h, mood }) {
    fillRoundRect(ctx, -1, -h / 4, 2, h / 4, 1, mood.rail);
    lightHalo(ctx, Math.min(w, h) / 6, 'rgba(255, 235, 190, 0.18)');
    fillCircle(ctx, 0, -h / 6, Math.min(w, h) / 4, 'rgba(255, 235, 190, 0.18)');
    fillCircle(ctx, 0, -h / 6, Math.min(w, h) / 6, mood.lampSoft);
    fillCircle(ctx, 0, -h / 6, Math.min(w, h) / 10, mood.lamp);
    fillRoundRect(ctx, -w / 6, -h / 4, w / 3, 2, 1, mood.goldDeep);
  },
});
