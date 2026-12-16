import { defineDiff } from '../../core/registry.js';
import { line } from '../../geometry/index.js';

defineDiff({
  id: 'telegraph.wireSag',
  label: 'wire sags',
  family: 'telegraph',
  paint(ctx, { w, h, changed }) {
    ctx.strokeStyle = '#9aa3b5';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-w / 2, -h / 3);
    ctx.quadraticCurveTo(0, changed ? h / 3 : 0, w / 2, -h / 3);
    ctx.stroke();
    line(ctx, -w / 2, h / 3, w / 2, h / 3, '#5c3a26', 1.4);
  },
});
