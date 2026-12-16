import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'board.blankTile',
  label: 'blank tiles',
  family: 'board',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 2, changed ? '#1c1728' : '#ffe9a8');
    if (!changed) {
      ctx.fillStyle = '#1c1728';
      ctx.font = `bold ${Math.round(h * 0.7)}px monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('X', 0, 0);
    }
  },
});
