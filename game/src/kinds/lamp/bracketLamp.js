import { defineDiff } from '../../core/registry.js';
import { lampPost, lampGlass } from './lampShapes.js';

defineDiff({
  id: 'lamps.bracket',
  label: 'bracket lamps',
  family: 'lamps',
  paint(ctx, { w, h, changed }) {
    lampPost(ctx, w, h, '#2b2233', '#9aa3b5');
    ctx.strokeStyle = '#9aa3b5';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -h / 2 + 10);
    ctx.lineTo(changed ? -w * 0.3 : w * 0.3, -h / 2 + 10);
    ctx.stroke();
    lampGlass(ctx, changed ? -w * 0.3 : w * 0.3, -h / 2 + 10, 5, '#efc06a', '#fff2c4');
  },
});
