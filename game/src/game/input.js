// Input: pointer and keys, in the canvas's own terms. The canvas is a fixed
// 1024x640 logical screen scaled to fit, so a pointer's client position is
// converted back to logical pixels before any hit test.

import { SCREEN, panelAt, panelOrigins } from '../ui/layout.js';
import { tap, useUv, useHint, toggleLoupe, bank, carry } from './run.js';

export function logical(event, canvas) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * SCREEN.width,
    y: ((event.clientY - rect.top) / rect.height) * SCREEN.height,
  };
}

/** Wire the canvas and window to the run and the screens; returns the screen getter/setter pair. */
export function bindInput({ canvas, run, screens, announce }) {
  canvas.addEventListener('pointerdown', (event) => {
    const p = logical(event, canvas);
    const screen = screens.get();
    if (screen === 'cover') {
      screens.set('hunt');
      announce('Hunt started.');
      return;
    }
    if (screen === 'hunt') {
      const panel = panelAt(p.x, p.y);
      if (panel === 1) {
        const origin = panelOrigins()[1];
        const result = tap(run, p.x - origin.x, p.y - origin.y);
        if (result === 'found' || result === 'complete') announce(`Found. Pot ${run.pot}.`);
        else if (result === 'miss') announce('Miss. Streak lost.');
      }
    }
    if (screen === 'atlas') screens.set('hunt');
  });

  canvas.addEventListener('pointermove', (event) => {
    if (!run.loupeOn || screens.get() !== 'hunt') {
      run.loupe = null;
      return;
    }
    const p = logical(event, canvas);
    const panel = panelAt(p.x, p.y);
    if (panel === -1) {
      run.loupe = null;
      return;
    }
    const origin = panelOrigins()[panel];
    run.loupe = { panel, plate: run.plate, px: p.x - origin.x, py: p.y - origin.y, sx: p.x, sy: p.y };
  });

  window.addEventListener('keydown', (event) => {
    const screen = screens.get();
    if (screen === 'cover' && (event.key === ' ' || event.key === 'Enter')) {
      screens.set('hunt');
      announce('Hunt started.');
    } else if (screen === 'hunt') {
      if (event.key === 'h' || event.key === 'H') useHint(run);
      else if (event.key === 'q' || event.key === 'Q') useUv(run);
      else if (event.key === 'l' || event.key === 'L') toggleLoupe(run);
      else if (event.key === 'b' || event.key === 'B') bank(run);
      else if (event.key === 'c' || event.key === 'C') carry(run);
      else if (event.key === 'a' || event.key === 'A') screens.set('atlas');
      else if (event.key === 'k' || event.key === 'K') screens.set('codex');
    } else if (event.key === 'Escape') {
      screens.set('hunt');
    }
  });
}
