// Boot and the one loop. The screen is a fixed 1024x640 logical canvas, scaled to
// fit the window; input is converted back to logical pixels. ?shot=cover|codex|
// atlas|second stages that screen instead of running the hunt, paints it twice
// and sets window.__shotReady for a screenshot.

import './boot.js';
import { SCREEN, panelAt, panelOrigins } from './ui/layout.js';
import { drawHunt } from './ui/hunt.js';
import { createRun, tap, useUv, toggleLoupe, bank, carry, ROUNDS } from './game/run.js';
import { drawCodex } from './ui/codex.js';
import { drawAtlas } from './ui/atlas.js';
import { drawCover } from './ui/cover.js';
import { stageShot } from './debug/shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');

function size() {
  const scale = Math.min(window.innerWidth / SCREEN.width, window.innerHeight / SCREEN.height);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.style.width = `${Math.floor(SCREEN.width * scale)}px`;
  canvas.style.height = `${Math.floor(SCREEN.height * scale)}px`;
  canvas.width = Math.round(SCREEN.width * dpr);
  canvas.height = Math.round(SCREEN.height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
size();
window.addEventListener('resize', size);

function logical(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * SCREEN.width,
    y: ((event.clientY - rect.top) / rect.height) * SCREEN.height,
  };
}

function runShot(name) {
  const run = createRun();
  const staged = stageShot(name, run);
  let painted = 0;
  function paint() {
    if (staged.screen === 'hunt') drawHunt(ctx, run);
    else if (staged.screen === 'codex') drawCodex(ctx, staged.state);
    else if (staged.screen === 'atlas') drawAtlas(ctx, staged.state);
    else drawCover(ctx, staged.state);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  const run = createRun();
  let screen = 'cover';
  let last = performance.now();

  function announce(text) {
    status.textContent = text;
  }

  canvas.addEventListener('pointerdown', (event) => {
    const p = logical(event);
    if (screen === 'cover') {
      screen = 'hunt';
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
    if (screen === 'atlas') screen = 'hunt';
  });

  canvas.addEventListener('pointermove', (event) => {
    if (!run.loupeOn || screen !== 'hunt') {
      run.loupe = null;
      return;
    }
    const p = logical(event);
    const panel = panelAt(p.x, p.y);
    if (panel === -1) {
      run.loupe = null;
      return;
    }
    const origin = panelOrigins()[panel];
    run.loupe = { panel, plate: run.plate, px: p.x - origin.x, py: p.y - origin.y, sx: p.x, sy: p.y };
  });

  window.addEventListener('keydown', (event) => {
    if (screen === 'cover' && (event.key === ' ' || event.key === 'Enter')) {
      screen = 'hunt';
      announce('Hunt started.');
    } else if (screen === 'hunt') {
      if (event.key === 'q' || event.key === 'Q') useUv(run);
      else if (event.key === 'l' || event.key === 'L') toggleLoupe(run);
      else if (event.key === 'b' || event.key === 'B') bank(run);
      else if (event.key === 'c' || event.key === 'C') carry(run);
      else if (event.key === 'a' || event.key === 'A') screen = 'atlas';
      else if (event.key === 'k' || event.key === 'K') screen = 'codex';
    } else if (event.key === 'Escape') {
      screen = 'hunt';
    }
  });

  let accumulator = 0;
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.25);
    last = now;
    accumulator += dt;
    while (accumulator >= 1 / 60) {
      run.clock.tick(1 / 60);
      if (run.uvActive > 0) run.uvActive -= 1 / 60;
      if (run.uvCooldown > 0) run.uvCooldown -= 1 / 60;
      accumulator -= 1 / 60;
    }
    if (screen === 'cover') drawCover(ctx, { run });
    else if (screen === 'hunt') drawHunt(ctx, run);
    else if (screen === 'atlas') drawAtlas(ctx, { run });
    else drawCodex(ctx, { run });
  }

  announce('The Night Train. Press Space or click to start.');
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
