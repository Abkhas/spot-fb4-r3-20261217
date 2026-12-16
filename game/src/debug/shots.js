// The four screenshot scenes, staged from fixed data so each capture is the same
// picture every time: ?shot=cover, codex, atlas, second (a second hunt).

import { slipsFor } from '../game/slips.js';
import { startRound } from '../game/run.js';
import { createClock } from '../core/clock.js';

export function stageShot(name, run) {
  if (name === 'cover') return { screen: 'cover', state: { run } };
  if (name === 'codex') return { screen: 'codex', state: { run } };
  if (name === 'atlas') return { screen: 'atlas', state: { run, page: 3 } };
  // A hunt mid-round, 30-50% found, with a rival entry struck in the log.
  startRound(run, 1);
  run.plate = 1287;
  run.clock = createClock('LAST CONNECTION', 105);
  const slips = slipsFor(run.plate);
  const found = Math.round(slips.length * 0.4);
  for (let i = 0; i < found; i += 1) run.found.push({ slot: i, number: i + 1 });
  run.pot = 1140;
  run.streak = 5;
  run.rivalFinds = 3;
  run.rivalDetail = 'mrs. haldane is hunting too';
  run.total = 2100;
  run.clock.tick(9);
  run.log = [
    { text: 'round 2: plate 1288 of 2592' },
    { text: '01. platform lamps  +100', mono: true },
    { text: '02. milk churn lid  +200', mono: true },
    { text: '03. clock hand  +300', mono: true },
    { text: '04. cat tail  +400', mono: true },
    { text: 'UV lamp  -10s', colour: '#a78bfa' },
    { text: '05. signal arm  +400', mono: true },
    { text: 'mrs. haldane found ticket stack', struck: true },
  ];
  run.uvActive = 0;
  return { screen: 'hunt', state: { run } };
}
