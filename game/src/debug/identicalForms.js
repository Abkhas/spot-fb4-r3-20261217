// Which kinds paint the same picture for both forms? Each slip is drawn twice
// on a recording stub canvas and the two call lists are compared; the report
// groups the offenders by kind id. Run: node game/src/debug/identicalForms.js

import '../boot.js';
import { buildSlips } from '../engine/index.js';
import { SCALE } from '../core/scale.js';

function recordingContext() {
  const calls = [];
  const handler = {
    get(target, prop) {
      if (prop === 'calls') return calls;
      if (prop === 'measureText') return (text) => ({ width: String(text).length * 6 });
      if (prop === 'createRadialGradient') return () => ({ addColorStop() {} });
      if (prop in target) return target[prop];
      return (...args) => calls.push([prop, args]);
    },
    set(target, prop, value) {
      target[prop] = value;
      calls.push([`set ${prop}`, [value]]);
      return true;
    },
  };
  return new Proxy({}, handler);
}

function drawn(slip, changed) {
  const ctx = recordingContext();
  ctx.translate(slip.box.x, slip.box.y);
  slip.kind.paint(ctx, { w: slip.box.w, h: slip.box.h, changed, flip: slip.flip, tone: slip.tone, seed: slip.slot * 31 + slip.box.x + slip.box.y });
  return ctx.calls.map(([op, args]) => `${op}:${JSON.stringify(args)}`).join('|');
}

const counts = {};
for (let plate = 0; plate < SCALE.plates; plate += 1) {
  for (const slip of buildSlips(plate)) {
    if (drawn(slip, false) === drawn(slip, true)) counts[slip.kind.id] = (counts[slip.kind.id] ?? 0) + 1;
  }
}
const rows = Object.entries(counts).sort((a, b) => b[1] - a[1]);
console.log(`kinds with identical forms: ${rows.length}`);
for (const [id, n] of rows) console.log(`  ${id}: ${n}`);
