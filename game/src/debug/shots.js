// The four screenshot scenes, staged from fixed data so each capture is the same
// picture every time: ?shot=cover (a mid-hunt frame at its best), codex, atlas,
// and second (another hunt on a different plate, deeper in the route).

import { slipsFor } from '../game/slips.js';
import { startRound } from '../game/run.js';
import { createClock } from '../core/clock.js';

function stageHunt(run, { round, plate, found, pot, streak, rivalFinds, total, log, hint, stolen, wrongTap, seconds }) {
  startRound(run, round);
  run.plate = plate;
  run.clock = createClock(round === 0 ? 'THE LAST STATION CLOCK' : 'LAST CONNECTION', seconds);
  const slips = slipsFor(run.plate);
  for (let i = 0; i < found; i += 1) {
    if (stolen && stolen.includes(i)) continue;
    run.found.push({ slot: i, number: run.found.length + 1 });
  }
  run.found = run.found.slice(0, found);
  run.stolen = stolen ?? [];
  run.pot = pot;
  run.streak = streak;
  run.rivalFinds = rivalFinds;
  run.rivalDetail = 'mrs. haldane is hunting too';
  run.total = total;
  run.hint = hint ?? null;
  run.hintActive = hint != null;
  run.hintStock = 2;
  run.wrongTap = wrongTap ?? null;
  run.rivalTimer = 4.2;
  run.clock.tick(seconds - Math.round(slips.length / 2));
  run.log = log;
  run.uvActive = 0;
}

export function stageShot(name, run) {
  if (name === 'cover') {
    stageHunt(run, {
      round: 0,
      plate: 618,
      found: 5,
      pot: 800,
      streak: 5,
      rivalFinds: 1,
      total: 0,
      hint: 6,
      stolen: [2],
      wrongTap: { x: 120, y: 360 },
      seconds: 113,
      log: [
        { text: 'round 1: plate 0619 of 2592' },
        { text: '01. platform lamps  +100', mono: true },
        { text: '02. milk churn lid  +200', mono: true },
        { text: '03. clock hand  +300', mono: true },
        { text: '04. cat tail  +400', mono: true },
        { text: 'mrs. haldane found ticket stack', struck: true },
      ],
    });
  } else if (name === 'second') {
    stageHunt(run, {
      round: 2,
      plate: 2190,
      found: 8,
      pot: 1620,
      streak: 8,
      rivalFinds: 2,
      total: 3240,
      hint: null,
      stolen: [1],
      wrongTap: null,
      seconds: 120,
      log: [
        { text: 'round 3: plate 2191 of 2592' },
        { text: '06. signal arm  +300', mono: true },
        { text: '07. bench slats  +400', mono: true },
        { text: '08. umbrella ribs  +400', mono: true },
        { text: 'mrs. haldane found postbox flags', struck: true },
      ],
    });
  } else if (name === 'codex') {
    return { screen: 'codex', state: { run } };
  } else if (name === 'atlas') {
    return { screen: 'atlas', state: { run, page: 3 } };
  }
  return { screen: 'hunt', state: { run } };
}
