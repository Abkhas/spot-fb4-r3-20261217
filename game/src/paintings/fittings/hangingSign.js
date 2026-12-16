import { definePainting } from '../../core/registry.js';
import { fillRoundRect, line } from '../../geometry/index.js';

definePainting({
  id: 'fittings.hangingSign',
  family: 'fittings',
  paint(ctx, { w, h, mood, seed }) {
    line(ctx, -w / 3, -h / 2, -w / 3, -h / 6, mood.steel, 1);
    line(ctx, w / 3, -h / 2, w / 3, -h / 6, mood.steel, 1);
    fillRoundRect(ctx, -w / 2, -h / 6, w, h / 2, 2, mood.ceiling);
    fillRoundRect(ctx, -w / 2, -h / 6, w, 2, 1, mood.gold);
    const words = ['PLATFORM', 'EXIT', 'TICKETS', 'LEFT LUGGAGE', 'WAITING ROOM'];
    ctx.fillStyle = mood.cream;
    ctx.font = `bold ${Math.max(6, Math.round(h / 7))}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(words[seed % words.length], 0, h / 8);
  },
});
