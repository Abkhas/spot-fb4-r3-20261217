// A headless probe for one question: does every slip's changed form actually
// draw something, and something different from its unchanged form? Each slip is
// painted twice on a stub canvas that records draw calls, and the two call lists
// are compared. Run: node game/src/debug/visible.js [plates]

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
      return true;
    },
  };
  return new Proxy({}, handler);
}

function paintCalls(slip, changed) {
  const ctx = recordingContext();
  ctx.save();
  ctx.translate(slip.box.x + slip.box.w / 2, slip.box.y + slip.box.h / 2);
  slip.kind.paint(ctx, { w: slip.box.w, h: slip.box.h, changed, flip: slip.flip, tone: slip.tone, seed: slip.slot * 31 + slip.box.x + slip.box.y });
  ctx.restore();
  return ctx.calls.map(([op, args]) => `${op}:${JSON.stringify(args)}`);
}

const plates = Number(process.argv[2] ?? SCALE.plates);
const blank = [];
const same = [];
for (let plate = 0; plate < plates; plate += 1) {
  for (const slip of buildSlips(plate)) {
    const left = paintCalls(slip, false);
    const right = paintCalls(slip, true);
    if (right.length === 0) blank.push(`${plate}:${slip.slot}:${slip.kind.id}`);
    else if (left.join('|') === right.join('|')) same.push(`${plate}:${slip.slot}:${slip.kind.id}`);
  }
}
console.log(`plates ${plates}`);
console.log(`blank changed forms ${blank.length}`);
console.log(`identical forms     ${same.length}`);
for (const line of [...blank, ...same].slice(0, 20)) console.log(`  ${line}`);
