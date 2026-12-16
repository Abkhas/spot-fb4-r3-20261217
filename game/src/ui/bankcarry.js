// The BANK / CARRY decision in the footer: the pot is yours to keep, or you risk
// it on the next find for a 1.5x bonus, and lose it all if the next find is not
// made before the clock or the streak runs out. Both buttons state the exact
// stake and the exact loss.

import { fillRoundRect, fittedText } from '../geometry/index.js';
import { bankCarryBoxes } from './layout.js';
import { bankCarryOffer } from '../rules/index.js';
import { THEME, FONT } from './theme.js';

export function drawBankCarry(ctx, state) {
  const boxes = bankCarryBoxes();
  const offer = bankCarryOffer(state.pot, state.streak);
  const bank = { ...boxes.bank, title: 'BANK', line: `KEEP ${offer.bank}`, sub: 'safe, now', colour: THEME.teal };
  const carry = { ...boxes.carry, title: 'CARRY', line: `WIN ${offer.carryWin}`, sub: `or lose ${offer.carryLose}`, colour: THEME.rose };
  for (const b of [bank, carry]) {
    fillRoundRect(ctx, b.x, b.y, b.width, b.height, 8, THEME.ink);
    ctx.strokeStyle = b.colour;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(b.x, b.y, b.width, b.height, 8);
    ctx.stroke();
    fittedText(ctx, b.title, b.x + 12, b.y + 14, 60, 12, FONT.title, b.colour, 'left');
    fittedText(ctx, b.line, b.x + b.width - 12, b.y + 14, 130, 15, FONT.mono, THEME.cream, 'right');
    fittedText(ctx, b.sub, b.x + b.width - 12, b.y + 32, 130, 10, FONT.body, THEME.dim, 'right');
    fittedText(ctx, `[${b.title === 'BANK' ? 'B' : 'C'}]`, b.x + 12, b.y + 32, 40, 11, FONT.mono, b.colour, 'left');
  }

}
