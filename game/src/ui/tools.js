// The tools and their prices: the UV lamp (-10s for a few seconds of revealed
// forms), the loupe (2.2x under the pointer), the hint (-10s for a dashed circle
// on one unfound slip) and the miss cost. Every price is printed on its pill,
// and every tool shows its stock, so nothing is a mystery tap.

import { fillRoundRect, fittedText, fillCircle } from '../geometry/index.js';
import { THEME, FONT } from './theme.js';

export const HINT_COST = 10;
export const MISS_COST = 5;

export const TOOL_BUTTONS = [
  { id: 'hint', label: 'HINT', cost: `-${HINT_COST}s`, key: 'H' },
  { id: 'uv', label: 'UV LAMP', cost: '-10s', key: 'Q' },
  { id: 'loupe', label: 'LOUPE', cost: '2.2x', key: 'L' },
];

export function drawTools(ctx, x, y, state) {
  TOOL_BUTTONS.forEach((tool, i) => {
    const bx = x + i * 96;
    const active = tool.id === 'uv' ? state.uvActive : tool.id === 'loupe' ? state.loupeOn : state.hintActive;
    const stock = tool.id === 'hint' ? (state.hintStock ?? 0) : 1;
    fillRoundRect(ctx, bx, y, 88, 30, 6, active ? THEME.goldDeep : THEME.ink);
    ctx.strokeStyle = active ? THEME.gold : THEME.steel;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(bx, y, 88, 30, 6);
    ctx.stroke();
    fittedText(ctx, `${tool.label} ${tool.cost}`, bx + 44, y + 11, 80, 9, FONT.body, active ? THEME.cream : THEME.steel);
    fittedText(ctx, `[${tool.key}] · ${stock}`, bx + 44, y + 23, 80, 9, FONT.mono, active ? THEME.gold : THEME.dim);
    fillCircle(ctx, bx + 6, y + 6, 2, active ? THEME.gold : THEME.steel);
  });
  const mx = x + TOOL_BUTTONS.length * 96;
  fillRoundRect(ctx, mx, y, 104, 30, 6, THEME.ink);
  ctx.strokeStyle = THEME.rose;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(mx, y, 104, 30, 6);
  ctx.stroke();
  fittedText(ctx, `MISS -${MISS_COST}s`, mx + 52, y + 11, 96, 9, FONT.body, THEME.rose);
  fittedText(ctx, 'STREAK BREAKS', mx + 52, y + 23, 96, 9, FONT.mono, THEME.dim);
}
