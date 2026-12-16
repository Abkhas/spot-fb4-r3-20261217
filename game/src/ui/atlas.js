// The atlas: a grid of miniature plates, each a real plate drawn small, so the
// scale is visible as a wall of stations rather than a number.

import { paintScene } from '../scene/compose.js';
import { fittedText } from '../geometry/index.js';
import { SCREEN } from './layout.js';
import { THEME, FONT } from './theme.js';
import { SCALE } from '../core/scale.js';

const CELL = 57;
const GAP = 6;
const COLS = 16;
const ROWS = 9;

export function drawAtlas(ctx, state = {}) {
  ctx.fillStyle = THEME.cardDeep;
  ctx.fillRect(0, 0, SCREEN.width, SCREEN.height);
  fittedText(ctx, `ATLAS  ${SCALE.plates} PLATES`, 40, 34, 460, 24, FONT.title, THEME.cream, 'left');
  const page = state.page ?? 0;
  const perPage = COLS * ROWS;
  const first = (page * perPage) % SCALE.plates;
  fittedText(ctx, `page ${page + 1} · showing ${String(first + 1).padStart(4, '0')}–${String(first + perPage).padStart(4, '0')} · each cell is a full station`, 520, 34, 460, 12, FONT.body, THEME.dim, 'left');
  const x0 = (SCREEN.width - (COLS * CELL + (COLS - 1) * GAP)) / 2;
  const y0 = 64;
  for (let i = 0; i < perPage; i += 1) {
    const plate = (first + i) % SCALE.plates;
    const col = i % COLS;
    const row = Math.floor(i / COLS);
    const x = x0 + col * (CELL + GAP);
    const y = y0 + row * (CELL + GAP);
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, CELL, CELL);
    ctx.clip();
    ctx.translate(x, y);
    ctx.scale(CELL / 458, CELL / 457);
    paintScene(ctx, plate);
    ctx.restore();
    ctx.strokeStyle = THEME.goldDeep;
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 0.5, y + 0.5, CELL - 1, CELL - 1);
  }
}
