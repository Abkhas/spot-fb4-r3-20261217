// The two tools and their buttons: the UV lamp (reveals the changed forms for a
// few seconds for -10s on the clock) and the loupe (2.2x under the pointer).

import { fillRoundRect, fittedText, fillCircle } from '../core/geometry.js';
import { THEME, FONT } from './theme.js';

export const TOOL_BUTTONS = [
  { id: 'uv', label: 'UV LAMP', cost: '-10s', key: 'Q' },
  { id: 'loupe', label: 'LOUPE', cost: '2.2x', key: 'L' },
];

export function drawTools(ctx, x, y, state) {
  TOOL_BUTTONS.forEach((tool, i) => {
    const bx = x + i * 96;
    const active = tool.id === 'uv' ? state.uvActive : state.loupeOn;
    fillRoundRect(ctx, bx, y, 88, 30, 6, active ? THEME.goldDeep : THEME.ink);
    ctx.strokeStyle = active ? THEME.gold : THEME.steel;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(bx, y, 88, 30, 6);
    ctx.stroke();
    fittedText(ctx, `${tool.label} ${tool.cost}`, bx + 44, y + 11, 80, 9, FONT.body, active ? THEME.cream : THEME.steel);
    fittedText(ctx, `[${tool.key}]`, bx + 44, y + 23, 80, 9, FONT.mono, active ? THEME.gold : THEME.dim);
    fillCircle(ctx, bx + 6, y + 6, 2, active ? THEME.gold : THEME.steel);
  });
}
