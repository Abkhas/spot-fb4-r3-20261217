import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, fittedText } from '../../geometry/index.js';

defineDiff({
  id: 'sign.directionFinger',
  label: 'fingerposts',
  family: 'sign',
  paint(ctx, { w, h, changed }) {
    ctx.fillStyle = '#8a5a3c';
    ctx.beginPath();
    ctx.moveTo(-w / 2, -h / 2);
    ctx.lineTo(w / 2 - 6, -h / 2);
    ctx.lineTo(w / 2, 0);
    ctx.lineTo(w / 2 - 6, h / 2);
    ctx.lineTo(-w / 2, h / 2);
    ctx.closePath();
    ctx.fill();
    fittedText(ctx, changed ? 'DEPOT' : 'TOWN', -2, 0, w - 8, h * 0.4, 'bold sans-serif', '#171126');
  },
});
