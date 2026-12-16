// The rival: a named hunter on its own timer who finds slips too. Its finds are
// struck from your log and counted in its pill, so the hunt has a competitor.

import { slipsFor } from './slips.js';
import { addLog } from './log.js';

export function rivalTick(run, dt) {
  run.rivalTimer = (run.rivalTimer ?? 7) - dt;
  const total = slipsFor(run.plate).length;
  if (run.rivalTimer > 0 || run.rivalFinds >= total) return;
  run.rivalTimer = 6 + ((run.plate + run.rivalFinds) % 5);
  run.rivalFinds += 1;
  const taken = new Set(run.found.map((f) => f.slot));
  const free = slipsFor(run.plate).filter((s) => !taken.has(s.slot));
  if (free.length) {
    const slip = free[(run.rivalFinds * 7) % free.length];
    run.stolen.push(slip.slot);
    if (run.hint === slip.slot) {
      run.hint = null;
      run.hintActive = false;
    }
    addLog(run, `${run.rivalName.toLowerCase()} found ${slip.kind.label}`, { struck: true });
  }
}
